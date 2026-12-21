import React, { useState } from 'react';
import { CheckCircle, ExternalLink } from 'lucide-react';
import { TurnstileWidget } from './TurnstileWidget';
import { getLeadSourceData } from '../utils/urlTracker';
import { openSafeExternalResource } from '../utils/security';

const HEALTH_CHECK_PDF_URL = "https://storage.googleapis.com/crown_money/Website/Resources/20%20Minutes%20Financial%20Health%20Check.pdf";

export const Newsletter = () => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileEnabled, setTurnstileEnabled] = useState(false);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const resources = [
    { title: "20 Minutes Financial Health Check", url: "https://storage.googleapis.com/crown_money/Website/Resources/20%20Minutes%20Financial%20Health%20Check.pdf" },
    { title: "7 Easy Ways to Boost Your Cashflow", url: "https://storage.googleapis.com/crown_money/Website/Resources/Crown-Money-eBook_7-Easy-Ways-to-Boost-Cashflow.pdf" },
    { title: "Top 10 tips for Kids Savings", url: "https://storage.googleapis.com/crown_money/Website/Resources/Top%2010%20Tips%20for%20Kids%20Savings.pdf" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!firstName.trim()) {
      setErrorMessage('Please enter your first name.');
      return;
    }

    if (!email.trim()) {
      setErrorMessage('Email address is mandatory.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    
    if (honeypot) {
      return;
    }

    if (turnstileEnabled && !turnstileToken) {
      setErrorMessage('Please complete the security verification before signing up.');
      return;
    }

    setIsLoading(true);
    try {
      const sourceData = getLeadSourceData();
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          type: 'newsletter',
          firstName: firstName.trim(), 
          email: email.trim(),
          _honeypot: honeypot,
          turnstileToken,
          ...sourceData
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTurnstileToken('');
        openSafeExternalResource(HEALTH_CHECK_PDF_URL);
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMessage(
          typeof data?.error === 'string'
            ? data.error
            : 'Submission failed. Please try again.'
        );
        setTurnstileToken('');
        setTurnstileResetKey((k) => k + 1);
      }
    } catch (error) {
      setErrorMessage('An error occurred. Please try again.');
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
      console.error('Error signing up for newsletter:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-crown-lavender rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                Get Expert Financial Resources <span className="text-gold">Delivered To Your Inbox</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Sign up for our newsletter to access these exclusive resources and stay updated with the latest financial strategies.
              </p>
              <div className="space-y-4 mb-8">
                {resources.map((res, idx) => (
                  <a 
                    key={idx} 
                    href={res.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-primary font-medium hover:text-gold transition-colors"
                  >
                    <CheckCircle size={20} className="text-gold" />
                    <span>{res.title}</span>
                  </a>
                ))}
              </div>
              
              {isSubmitted ? (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 flex items-center space-x-4">
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-primary">Thank you for signing up!</p>
                    <p className="text-sm text-gray-600">Your resource is opening in a new tab.</p>
                    <a
                      href={HEALTH_CHECK_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary underline hover:text-gold mt-1"
                    >
                      Download 20 Minutes Financial Health Check PDF <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input 
                      type="text" 
                      aria-label="First Name"
                      maxLength={100}
                      placeholder="First Name *" 
                      className="flex-grow px-6 py-4 rounded-full border-2 border-primary/5 focus:border-primary outline-none transition-all"
                      required
                      aria-required="true"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      disabled={isLoading}
                    />
                    <input 
                      type="email" 
                      aria-label="Email Address"
                      maxLength={254}
                      placeholder="Enter your email * (required)" 
                      className={`flex-grow px-6 py-4 rounded-full border-2 ${errorMessage ? 'border-red-500' : 'border-primary/5'} focus:border-primary outline-none transition-all`}
                      required
                      aria-required="true"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      disabled={isLoading}
                    />
                  </div>
                  <TurnstileWidget
                    action="newsletter"
                    theme="light"
                    resetKey={turnstileResetKey}
                    onVerify={(token) => {
                      setTurnstileToken(token);
                      if (errorMessage) setErrorMessage('');
                    }}
                    onExpire={() => setTurnstileToken('')}
                    onError={() => setTurnstileToken('')}
                    onStatusChange={setTurnstileEnabled}
                    className="pt-1"
                  />
                  {errorMessage && (
                    <p className="text-red-600 text-xs font-bold px-4">{errorMessage}</p>
                  )}
                  <button 
                    type="submit"
                    disabled={isLoading}
                    className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg disabled:opacity-50 w-full sm:w-auto self-start cursor-pointer"
                  >
                    {isLoading ? 'Signing Up...' : 'Sign Up Now'}
                  </button>
                </form>
              )}
            </div>
            <div className="hidden lg:block">
              <img 
                src="https://storage.googleapis.com/crown_money/Website/Images/Newsletter_Crown.png" 
                alt="Crown Money Financial Resources Newsletter - Get expert debt reduction and mortgage strategy tips" 
                width={600}
                height={450}
                loading="lazy"
                decoding="async"
                className="rounded-3xl shadow-2xl rotate-3"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold/10 rounded-full"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/5 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};
