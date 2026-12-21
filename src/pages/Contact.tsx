import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Phone, Mail, MapPin, CheckCircle, MessageSquare, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { SEO } from '../components/SEO';
import { TurnstileWidget } from '../components/TurnstileWidget';
import { getLeadSourceData } from '../utils/urlTracker';
import { safeJsonLd } from '../utils/security';

const formatPhoneForOnceHub = (phone: string): string => {
  if (!phone) return '';
  // Remove all spaces, hyphens, parenthesis and non-digits
  let cleaned = phone.replace(/[^\d+]/g, '');
  
  // Strip '+61' if present
  if (cleaned.startsWith('+61')) {
    cleaned = cleaned.substring(3);
  } else if (cleaned.startsWith('61') && cleaned.length > 9) {
    // Strip '61' if it looks like a country code (length > 9 to avoid local numbers starting with 61)
    cleaned = cleaned.substring(2);
  }
  
  // Strip leading '0' (e.g. from 0412345678 -> 412345678)
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  
  return cleaned;
};

export const Contact = () => {
  const [step, setStep] = useState(1);
  const [formState, setFormState] = useState({
    firstName: '',
    email: '',
    mobile: '',
    postcode: '',
    message: '',
    howDidYouHear: '',
    referralSource: '',
    otherSource: '',
    existingClientDetails: '',
    _honeypot: '' // Honeypot field
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileEnabled, setTurnstileEnabled] = useState(false);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  React.useEffect(() => {
    if (isSubmitted) {
      // Build OnceHub URL with parameters
      const formattedPhone = formatPhoneForOnceHub(formState.mobile);
      
      const params = new URLSearchParams({
        name: formState.firstName,
        email: formState.email,
        
        // Primary OnceHub mobile phone mappings
        your_mobile_phone: formattedPhone,
        'your-mobile-phone': formattedPhone,
        mobile_phone: formattedPhone,
        
        // Backups / general phone mappings
        phone: formattedPhone,
        mobile: formattedPhone
      });
      
      // Update browser URL query string without reloading so OnceHub can read the parameters
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState(null, '', newUrl);

      // Load OnceHub embed script dynamically
      const scriptId = 'oncehub-embed-script';
      let script = document.getElementById(scriptId) as HTMLScriptElement | null;
      
      if (script) {
        script.remove();
      }
      
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://cdn.oncehub.com/cal/embed.js';
      script.type = 'text/javascript';
      script.async = true;
      document.body.appendChild(script);
    }
  }, [isSubmitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    
    // Honeypot check
    if (formState._honeypot) {
      console.log('Spam detected');
      return;
    }

    if (!formState.email || !formState.email.trim()) {
      setEmailError('Email address is mandatory');
      return;
    }

    if (!validateEmail(formState.email.trim())) {
      setEmailError('Please enter a valid email address');
      return;
    }

    if (turnstileEnabled && !turnstileToken) {
      setSubmitError('Please complete the security verification before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      const sourceData = getLeadSourceData();
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          ...formState,
          turnstileToken,
          ...sourceData
        }),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        setTurnstileToken('');
      } else {
        const data = await response.json().catch(() => ({}));
        setSubmitError(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to submit your enquiry right now. Please try again.'
        );
        setTurnstileToken('');
        setTurnstileResetKey((k) => k + 1);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('Network error while submitting your enquiry. Please try again.');
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Crown Money | Free Mortgage Strategy Session",
    "description": "Book a free mortgage reduction strategy session with Crown Money. Call 1300 882 981 or visit our Australian office to pay off your home loan faster.",
    "mainEntity": {
      "@type": "FinancialService",
      "name": "Crown Money Management (Crown Lending Pty Ltd)",
      "telephone": "1300 882 981",
      "email": "admin@crown.money",
      "url": "https://crownmoney.com.au",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Level 19, 180 Lonsdale Street",
        "addressLocality": "Melbourne",
        "addressRegion": "VIC",
        "postalCode": "3000",
        "addressCountry": "AU"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "1300 882 981",
        "contactType": "customer service",
        "areaServed": "AU",
        "availableLanguage": "English"
      }
    }
  };

  return (
    <div className="pt-10">
      <SEO
        title="Contact Crown Money | Free Mortgage Strategy Session"
        description="Book a free mortgage reduction strategy session with Crown Money. Call 1300 882 981 or visit our Australian office to pay off your home loan faster."
        keywords="contact Crown Money, book strategy call, mortgage broker contact, financial advice Australia, debt reduction consultation, mortgage reduction experts"
      />
      <Helmet>
        <script type="application/ld+json">
          {safeJsonLd(contactSchema)}
        </script>
      </Helmet>
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Contact Our Mortgage Reduction Specialists</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to pay off your home loan in half the time? Book your free 1-on-1 strategy session with our licensed Australian mortgage specialists.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-display font-bold text-primary mb-6">Contact Information & Australian Office</h2>
                <p className="text-gray-600 mb-10">
                  Whether you have a question about our Home Ownership Programme (HOP), want to compare your current offset account, or are ready to book your free discovery session, our team is here to help homeowners across Australia.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-accent p-4 rounded-2xl text-primary shadow-sm">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Call Us (Australia-Wide)</p>
                      <a href="tel:1300882981" className="text-xl font-bold text-primary hover:text-gold transition-colors">1300 882 981</a>
                      <p className="text-xs text-gray-500 mt-1">Monday – Friday: 8:30am – 5:30pm AEST/AWST</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-accent p-4 rounded-2xl text-primary shadow-sm">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Email Us</p>
                      <a href="mailto:admin@crown.money" className="text-xl font-bold text-primary hover:text-gold transition-colors">admin@crown.money</a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-accent p-4 rounded-2xl text-primary shadow-sm">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Head Office & National Service</p>
                      <p className="text-base font-bold text-primary">Level 19, 180 Lonsdale Street, Melbourne VIC 3000.</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Video & phone strategy sessions available Australia-wide across Melbourne (VIC), Sydney (NSW), Brisbane (QLD), Adelaide (SA) & Perth (WA).
                      </p>
                      <p className="text-xs text-gray-500 mt-2 font-medium">
                        Crown Money Management is a trading name of Crown Lending Pty. Ltd. (ACN 119 504 862) as trustee for the Crown Lending Unit Trust · ABN 23 389 248 852 · Australian Credit Licence (ACL) Number 388 279
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-crown-lavender p-8 rounded-3xl border border-primary/5">
                <h3 className="text-xl font-bold text-primary mb-4">What happens in your free strategy session?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="text-gold" size={18} />
                    <span className="text-gray-700">100% free 1-on-1 discovery & mortgage audit</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="text-gold" size={18} />
                    <span className="text-gray-700">Personalised interest & years-saved projection on your loan</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="text-gold" size={18} />
                    <span className="text-gray-700">Transparent breakdown of eligibility, loan structure, and fees</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="text-gold" size={18} />
                    <span className="text-gray-700">Zero obligation and zero impact on your credit file</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className={`bg-white rounded-3xl shadow-2xl border border-gray-100 relative overflow-hidden transition-all duration-300 ${isSubmitted ? 'p-4 md:p-6 lg:p-8' : 'p-8 md:p-12'}`}>
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-primary mb-2">Enquiry Sent Successfully!</h3>
                    <p className="text-gray-600 text-sm max-w-md mx-auto">
                      Please select a convenient date and time below to schedule your free mortgage strategy call directly on our booking calendar.
                    </p>
                  </div>

                  {/* Inline OnceHub booking calendar widget */}
                  <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden shadow-inner mt-4">
                    <div 
                      data-oh-booking-calendar-id="BKC-P96YYPDY6X" 
                      style={{ minWidth: '320px', height: '700px' }}
                      className="w-full"
                    />
                  </div>

                  <div className="text-center pt-2">
                    <button 
                      onClick={() => {
                        setIsSubmitted(false);
                        // Clear the query params from browser URL on resetting
                        window.history.replaceState(null, '', window.location.pathname);
                        setFormState({
                          firstName: '',
                          email: '',
                          mobile: '',
                          postcode: '',
                          message: '',
                          howDidYouHear: '',
                          referralSource: '',
                          otherSource: '',
                          existingClientDetails: '',
                          _honeypot: ''
                        });
                      }}
                      className="text-primary/70 hover:text-gold text-sm font-bold transition-colors inline-flex items-center space-x-1"
                    >
                      <span>← Send another enquiry</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-8">
                  <h3 className="text-2xl font-display font-bold text-primary">Send an Enquiry</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot field */}
                    <div className="hidden">
                      <input 
                        type="text" 
                        name="_honeypot" 
                        value={formState._honeypot} 
                        onChange={(e) => setFormState({...formState, _honeypot: e.target.value})} 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">First Name</label>
                      <input 
                        type="text" 
                        required
                        maxLength={100}
                        className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-gray-50/50"
                        placeholder="Your name"
                        value={formState.firstName}
                        onChange={(e) => setFormState({...formState, firstName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Email Address <span className="text-red-500">*</span></label>
                      <input 
                        type="email" 
                        required
                        maxLength={254}
                        aria-required="true"
                        className={`w-full px-5 py-4 rounded-xl border ${emailError ? 'border-red-500' : 'border-gray-200'} focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-gray-50/50`}
                        placeholder="your@email.com (required)"
                        value={formState.email}
                        onChange={(e) => {
                          setFormState({...formState, email: e.target.value});
                          if (emailError) setEmailError('');
                        }}
                      />
                      {emailError && <p className="text-red-500 text-xs font-bold mt-1">{emailError}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Mobile</label>
                      <input 
                        type="tel" 
                        required
                        maxLength={30}
                        className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-gray-50/50"
                        placeholder="0400 000 000"
                        value={formState.mobile}
                        onChange={(e) => setFormState({...formState, mobile: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Postcode</label>
                      <input 
                        type="text" 
                        required
                        maxLength={10}
                        className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-gray-50/50"
                        placeholder="e.g. 2000"
                        value={formState.postcode}
                        onChange={(e) => setFormState({...formState, postcode: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2 relative">
                      <label className="text-sm font-bold text-gray-700">How did you hear about us?</label>
                      <div className="relative">
                        <select 
                          required
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-gray-50/50 appearance-none cursor-pointer"
                          value={formState.howDidYouHear}
                          onChange={(e) => setFormState({...formState, howDidYouHear: e.target.value})}
                        >
                          <option value="" disabled>Select an option</option>
                          <option value="Google">Google</option>
                          <option value="Facebook">Facebook</option>
                          <option value="YouTube">YouTube</option>
                          <option value="ChatGPT">ChatGPT</option>
                          <option value="Claude">Claude</option>
                          <option value="Referral">Referral</option>
                          <option value="Existing Client">Existing Client</option>
                          <option value="Word of Mouth">Word of Mouth</option>
                          <option value="Other">Other</option>
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                          <ArrowRight className="rotate-90" size={18} />
                        </div>
                      </div>
                    </div>

                    {formState.howDidYouHear === 'Referral' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-2"
                      >
                        <label className="text-sm font-bold text-gray-700">Who referred you?</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-gray-50/50"
                          placeholder="Name of person who referred you"
                          value={formState.referralSource}
                          onChange={(e) => setFormState({...formState, referralSource: e.target.value})}
                        />
                      </motion.div>
                    )}

                    {formState.howDidYouHear === 'Other' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-2"
                      >
                        <label className="text-sm font-bold text-gray-700">Please specify</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-gray-50/50"
                          placeholder="How did you hear about us?"
                          value={formState.otherSource}
                          onChange={(e) => setFormState({...formState, otherSource: e.target.value})}
                        />
                      </motion.div>
                    )}

                    {formState.howDidYouHear === 'Existing Client' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-2"
                      >
                        <label className="text-sm font-bold text-gray-700">Existing Client Details</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none bg-gray-50/50"
                          placeholder="Existing client's name and/or email"
                          value={formState.existingClientDetails}
                          onChange={(e) => setFormState({...formState, existingClientDetails: e.target.value})}
                        />
                      </motion.div>
                    )}

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Message (Optional)</label>
                      <textarea 
                        rows={4}
                        maxLength={2500}
                        className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none resize-none bg-gray-50/50"
                        placeholder="How can we help?"
                        value={formState.message}
                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                      ></textarea>
                    </div>
                    <TurnstileWidget
                      action="contact"
                      theme="light"
                      size="flexible"
                      resetKey={turnstileResetKey}
                      onVerify={(token) => {
                        setTurnstileToken(token);
                        if (submitError) setSubmitError('');
                      }}
                      onExpire={() => setTurnstileToken('')}
                      onError={() => {
                        setTurnstileToken('');
                        setSubmitError('Security verification could not load. Please refresh and try again.');
                      }}
                      onStatusChange={setTurnstileEnabled}
                    />
                    {submitError && (
                      <p className="text-red-600 text-sm font-semibold">{submitError}</p>
                    )}
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gold text-primary py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl flex items-center justify-center space-x-2 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                      <Send size={18} />
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
