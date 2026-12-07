import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Trustpilot?: {
      loadFromElement: (element: HTMLElement, forceReload?: boolean) => void;
    };
  }
}

interface TrustpilotWidgetProps {
  theme?: 'light' | 'dark';
  className?: string;
}

export const TrustpilotWidget: React.FC<TrustpilotWidgetProps> = ({
  theme = 'light',
  className = '',
}) => {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = widgetRef.current;
    if (!el) return;

    const initWidget = () => {
      if (window.Trustpilot && widgetRef.current) {
        window.Trustpilot.loadFromElement(widgetRef.current, true);
        return true;
      }
      return false;
    };

    if (initWidget()) return;

    // Wait for async TrustBox bootstrap script to finish loading
    let attempts = 0;
    const interval = window.setInterval(() => {
      attempts += 1;
      if (initWidget() || attempts >= 30) {
        window.clearInterval(interval);
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [theme]);

  return (
    <div className={className}>
      {/* TrustBox widget - Micro Combo */}
      <div
        ref={widgetRef}
        className="trustpilot-widget"
        data-locale="en-US"
        data-template-id="5419b6ffb0d04a076446a9af"
        data-businessunit-id="6938b8c8f444175f889926d8"
        data-style-height="20px"
        data-style-width="100%"
        data-theme={theme}
      >
        <a
          href="https://www.trustpilot.com/review/crownmoneymanagement.com.au"
          target="_blank"
          rel="noopener noreferrer"
          className={theme === 'dark' ? 'text-xs text-gray-300 underline hover:text-gold' : 'text-xs text-primary underline hover:text-gold'}
        >
          Trustpilot
        </a>
      </div>
      {/* End TrustBox widget */}
    </div>
  );
};
