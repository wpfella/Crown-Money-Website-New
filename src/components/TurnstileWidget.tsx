import React, { useEffect, useRef, useState } from 'react';

interface TurnstileRenderOptions {
  sitekey: string;
  theme?: 'light' | 'dark' | 'auto';
  size?: 'normal' | 'compact' | 'flexible';
  action?: string;
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-api-script';
const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let cachedSiteKeyPromise: Promise<string> | null = null;
let cachedScriptPromise: Promise<TurnstileApi | null> | null = null;

function getTurnstileSiteKey(): Promise<string> {
  const metaEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  const envKey = metaEnv?.VITE_TURNSTILE_SITE_KEY?.trim();
  if (envKey) {
    return Promise.resolve(envKey);
  }

  if (!cachedSiteKeyPromise) {
    cachedSiteKeyPromise = fetch('/api/turnstile-config', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => (typeof data?.siteKey === 'string' ? data.siteKey.trim() : ''))
      .catch(() => {
        cachedSiteKeyPromise = null;
        return '';
      });
  }

  return cachedSiteKeyPromise;
}

function loadTurnstileScript(): Promise<TurnstileApi | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.turnstile) return Promise.resolve(window.turnstile);

  if (!cachedScriptPromise) {
    cachedScriptPromise = new Promise<TurnstileApi | null>((resolve) => {
      const waitForGlobal = () => {
        let attempts = 0;
        const poll = () => {
          if (window.turnstile) {
            resolve(window.turnstile);
            return;
          }
          attempts += 1;
          if (attempts >= 50) {
            cachedScriptPromise = null;
            resolve(null);
            return;
          }
          window.setTimeout(poll, 100);
        };
        poll();
      };

      const existing = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
      if (existing) {
        waitForGlobal();
        return;
      }

      const script = document.createElement('script');
      script.id = TURNSTILE_SCRIPT_ID;
      script.src = TURNSTILE_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = waitForGlobal;
      script.onerror = () => {
        cachedScriptPromise = null;
        resolve(null);
      };
      document.head.appendChild(script);
    });
  }

  return cachedScriptPromise;
}

export interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
  onStatusChange?: (enabled: boolean) => void;
  resetKey?: number;
  theme?: 'light' | 'dark' | 'auto';
  size?: 'normal' | 'compact' | 'flexible';
  action?: string;
  className?: string;
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({
  onVerify,
  onExpire,
  onError,
  onStatusChange,
  resetKey = 0,
  theme = 'light',
  size = 'normal',
  action,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const initialResetKeyRef = useRef<number>(resetKey);
  const [siteKey, setSiteKey] = useState<string>('');

  const callbacksRef = useRef({ onVerify, onExpire, onError, onStatusChange });
  callbacksRef.current = { onVerify, onExpire, onError, onStatusChange };

  useEffect(() => {
    let active = true;
    getTurnstileSiteKey().then((resolvedKey) => {
      if (!active) return;
      setSiteKey(resolvedKey);
      callbacksRef.current.onStatusChange?.(Boolean(resolvedKey));
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!siteKey) return;
    let active = true;

    loadTurnstileScript().then((turnstile) => {
      if (!active || !turnstile || !containerRef.current) return;
      if (widgetIdRef.current) {
        try {
          turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors if already removed
        }
        widgetIdRef.current = null;
      }

      widgetIdRef.current = turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme,
        size,
        ...(action ? { action } : {}),
        callback: (token: string) => {
          callbacksRef.current.onVerify(token);
        },
        'expired-callback': () => {
          callbacksRef.current.onVerify('');
          callbacksRef.current.onExpire?.();
        },
        'error-callback': () => {
          callbacksRef.current.onVerify('');
          callbacksRef.current.onError?.();
        },
      });
    });

    return () => {
      active = false;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
      }
      widgetIdRef.current = null;
    };
  }, [siteKey, theme, size, action]);

  useEffect(() => {
    if (resetKey === initialResetKeyRef.current) return;
    initialResetKeyRef.current = resetKey;
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
        callbacksRef.current.onVerify('');
      } catch {
        // Ignore reset errors if widget unmounted
      }
    }
  }, [resetKey]);

  if (!siteKey) return null;

  return <div ref={containerRef} className={className} />;
};
