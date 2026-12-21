import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Phone, Mail, Facebook, Instagram, Linkedin, Youtube, Twitter, Menu, X, ChevronRight, FileText, Send, MessageSquare, TrendingUp, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getLeadSourceData } from '../utils/urlTracker';
import {
  safeLocalStorageGet,
  safeLocalStorageSet,
  sanitizeUrl,
  openSafeExternalResource,
} from '../utils/security';
import { TrustpilotWidget } from './TrustpilotWidget';
import { TurnstileWidget } from './TurnstileWidget';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Header = ({ onChatToggle, onBookToggle }: { onChatToggle: () => void; onBookToggle: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; path: string; external?: boolean; onClick?: () => void }[] = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Success Stories', path: '/success-stories' },
    { name: 'Podcast', path: '/podcast' },
    { name: 'Contact', path: '/contact' },
  ];

  const toolLinks = [
    { name: 'All Calculators', path: '/tools' },
    { name: 'Mortgage Reduction', path: '/mortgage-reduction-calculator' },
    { name: 'Rent vs Buy', path: '/tools/rent-vs-buy' },
    { name: 'Net Worth', path: '/tools/net-worth' },
    { name: 'Debt Recycling', path: '/tools/debt-recycling' },
    { name: 'Budget Planner', path: '/tools/budget' },
    { name: 'Redraw & Offset Withdrawal', path: '/tools/withdrawal-impact' },
    { name: 'Cost of Spending From Redraw', path: '/tools/wishlist-impact' },
  ];

  const clientLogins = [
    { name: 'Origin', path: 'https://online.originmms.com.au/ib/crown' },
    { name: 'Advantedge', path: 'https://mortgage.advantedge.com.au/StarNet/UserAccount/Login' },
    { name: 'Well Nigh', path: 'https://crownmoney.emms.net.au/security/login' },
    { name: 'Wealth Portal', path: 'https://myprosperity.com.au/accounts/signin?cobrand=crownmoney' },
  ];

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a href="tel:1300882981" className="flex items-center hover:text-accent transition-colors">
              <Phone size={14} className="mr-2" />
              1300 882 981
            </a>
            <a href="mailto:admin@crown.money" className="flex items-center hover:text-accent transition-colors">
              <Mail size={14} className="mr-2" />
              admin@crown.money
            </a>
          </div>
          <div className="flex items-center space-x-6">
            {/* Client Logins in Top Bar */}
            <div className="relative group">
              <button className="flex items-center text-xs font-semibold tracking-wide uppercase text-white/90 hover:text-accent transition-colors whitespace-nowrap">
                Client Logins
                <ChevronRight size={13} className="ml-1 rotate-90" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60] border border-gray-100">
                {clientLogins.map((login) => (
                  <a
                    key={login.name}
                    href={login.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    {login.name}
                  </a>
                ))}
              </div>
            </div>
            <div className="h-3.5 w-px bg-white/20" />
            <div className="flex items-center space-x-4">
              <a href="https://www.facebook.com/CrownMoneyManagement" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on Facebook" className="hover:text-accent transition-colors"><Facebook size={16} /></a>
              <a href="https://www.instagram.com/crownmoneyofficial/" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on Instagram" className="hover:text-accent transition-colors"><Instagram size={16} /></a>
              <a href="https://twitter.com/Crown_Money" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on X (Twitter)" className="hover:text-accent transition-colors"><Twitter size={16} /></a>
              <a href="https://www.linkedin.com/company/crown-money" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on LinkedIn" className="hover:text-accent transition-colors"><Linkedin size={16} /></a>
              <a href="https://www.youtube.com/@crownmoneyAU" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on YouTube" className="hover:text-accent transition-colors"><Youtube size={16} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={cn(
        "w-full z-50 transition-all duration-300 fixed",
        isScrolled ? "top-0 bg-white shadow-md py-3" : "top-0 md:top-9 bg-white py-4"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center gap-4">
          <Link to="/" className="flex items-center shrink-0 mr-2 xl:mr-6">
            <img 
              src="https://storage.googleapis.com/crown_money/Logo%20%26%20Icon/header-logo.svg" 
              alt="Crown Money" 
              width={180}
              height={48}
              className="h-10 xl:h-12 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-7">
            <Link to="/" className={cn("text-sm font-medium hover:text-primary transition-colors whitespace-nowrap", location.pathname === "/" ? "text-primary font-semibold" : "text-gray-600")}>Home</Link>
            <Link to="/about" className={cn("text-sm font-medium hover:text-primary transition-colors whitespace-nowrap", location.pathname === "/about" ? "text-primary font-semibold" : "text-gray-600")}>About Us</Link>
            <Link to="/how-it-works" className={cn("text-sm font-medium hover:text-primary transition-colors whitespace-nowrap", location.pathname === "/how-it-works" ? "text-primary font-semibold" : "text-gray-600")}>How It Works</Link>
            
            {/* Tools Dropdown */}
            <div className="relative group">
              <Link
                to="/tools"
                className={cn(
                  "text-sm font-medium hover:text-primary transition-colors flex items-center whitespace-nowrap",
                  location.pathname.startsWith('/tools') || location.pathname === '/mortgage-reduction-calculator' ? "text-primary font-semibold" : "text-gray-600"
                )}
              >
                Tools
                <ChevronRight size={14} className="ml-1 rotate-90" />
              </Link>
              <div className="absolute top-full left-0 mt-2 w-60 bg-white shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 border border-gray-100">
                {toolLinks.map((tool) => (
                  <Link
                    key={tool.name}
                    to={tool.path}
                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/success-stories" className={cn("text-sm font-medium hover:text-primary transition-colors whitespace-nowrap", location.pathname.startsWith("/success-stories") ? "text-primary font-semibold" : "text-gray-600")}>Success Stories</Link>
            <Link to="/reviews" className={cn("text-sm font-medium hover:text-primary transition-colors whitespace-nowrap", location.pathname === "/reviews" ? "text-primary font-semibold" : "text-gray-600")}>Reviews</Link>

            {/* Guides, Blog & Podcast Dropdown */}
            <div className="relative group">
              <Link
                to="/guides"
                className={cn(
                  "text-sm font-medium hover:text-primary transition-colors flex items-center whitespace-nowrap",
                  location.pathname.startsWith("/guides") || location.pathname.startsWith("/blog") ? "text-primary font-semibold" : "text-gray-600"
                )}
              >
                Guides &amp; Blog
                <ChevronRight size={14} className="ml-1 rotate-90" />
              </Link>
              <div className="absolute top-full left-0 mt-2 w-60 bg-white shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 border border-gray-100">
                <Link
                  to="/blog"
                  className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                >
                  Blog
                </Link>
                <Link
                  to="/guides"
                  className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                >
                  Mortgage Reduction Guides
                </Link>
                <a
                  href="https://open.spotify.com/show/56u7gA4oHUb9h47iyd8uLs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors"
                >
                  <span>Crown Money Podcast</span>
                  <ExternalLink size={13} className="text-gray-400" />
                </a>
              </div>
            </div>

            <Link to="/contact" className={cn("text-sm font-medium hover:text-primary transition-colors whitespace-nowrap", location.pathname === "/contact" ? "text-primary font-semibold" : "text-gray-600")}>Contact</Link>

            <button
              onClick={onBookToggle}
              className="bg-gold text-primary px-5 xl:px-6 py-2.5 rounded-full text-sm font-bold hover:bg-opacity-90 transition-all shadow-md whitespace-nowrap shrink-0 ml-1"
            >
              Book Free Session
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-primary"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="flex flex-col p-4 space-y-4">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 text-gray-600">Home</Link>
                <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 text-gray-600">About Us</Link>
                <Link to="/how-it-works" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 text-gray-600">How It Works</Link>
                
                <div className="py-2">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Calculators & Tools</p>
                  <div className="grid grid-cols-1 gap-2">
                    {toolLinks.map((tool) => (
                      <Link
                        key={tool.name}
                        to={tool.path}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-sm text-gray-600 py-1"
                      >
                        {tool.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link to="/success-stories" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 text-gray-600">Success Stories</Link>
                <Link to="/reviews" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 text-gray-600">Reviews</Link>
                <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 text-gray-600">Blog</Link>
                <Link to="/guides" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 text-gray-600">Guides</Link>
                <a 
                  href="https://open.spotify.com/show/56u7gA4oHUb9h47iyd8uLs" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium py-2 text-gray-600"
                >
                  Podcast
                </a>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 text-gray-600">Contact</Link>
                
                <div className="py-2 border-t border-gray-50">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Client Logins</p>
                  <div className="grid grid-cols-2 gap-2">
                    {clientLogins.map((login) => (
                      <a
                        key={login.name}
                        href={login.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-600 py-1"
                      >
                        {login.name}
                      </a>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    onBookToggle();
                    setIsMenuOpen(false);
                  }}
                  className="bg-gold text-primary px-6 py-4 rounded-xl text-center font-bold shadow-lg"
                >
                  Book Your Free Strategy Session
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

const Footer = ({ onBookToggle, onRatesToggle }: { onBookToggle: () => void; onRatesToggle: () => void }) => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/">
            <img 
              src="https://storage.googleapis.com/crown_money/Logo%20%26%20Icon/Crown%20Money%20Cropped%20Logo.png" 
              alt="Crown Money" 
              width={200}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-16 w-auto"
            />
          </Link>
          <p className="text-gray-300 text-sm leading-relaxed">
            Crown Money Management is Australia’s leading specialist in debt reduction and money management. Helping homeowners pay off mortgages faster and build wealth.
          </p>
          <div className="space-y-3">
            <a href="tel:1300882981" className="flex items-center text-sm hover:text-accent transition-colors">
              <Phone size={16} className="mr-3 text-gold" />
              1300 882 981
            </a>
            <a href="mailto:admin@crown.money" className="flex items-center text-sm hover:text-accent transition-colors">
              <Mail size={16} className="mr-3 text-gold" />
              admin@crown.money
            </a>
            <p className="text-xs text-gray-300 leading-relaxed pt-1">
              Level 19, 180 Lonsdale Street, Melbourne VIC 3000.
            </p>
          </div>
          <button
            onClick={onBookToggle}
            className="bg-gold text-primary px-6 py-2 rounded-full text-xs font-bold hover:bg-opacity-90 transition-all shadow-lg"
          >
            Book Your Free Strategy Session
          </button>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Quick Links</h2>
          <ul className="space-y-3 text-sm text-gray-300">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
            <li><Link to="/tools" className="hover:text-white transition-colors">Calculators & Tools</Link></li>
            <li><Link to="/mortgage-reduction-calculator" className="hover:text-white transition-colors">Mortgage Reduction Calculator</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            <li><Link to="/guides" className="hover:text-white transition-colors">Mortgage Reduction Guides</Link></li>
            <li><Link to="/success-stories" className="hover:text-white transition-colors">Success Stories</Link></li>
            <li><Link to="/reviews" className="hover:text-white transition-colors">Client Reviews</Link></li>
            <li>
              <a 
                href="https://open.spotify.com/show/56u7gA4oHUb9h47iyd8uLs" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-white transition-colors"
              >
                Podcast
              </a>
            </li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Legal & Transparency</h2>
          <ul className="space-y-3 text-sm text-gray-300">
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li>
              <button onClick={onRatesToggle} className="hover:text-white transition-colors text-left">
                Maximum Rates and Fees
              </button>
            </li>
            <li><Link to="/guides/crown-money-fees-suitability-and-results-explained" className="hover:text-white transition-colors">Fees, Suitability & Results Methodology</Link></li>
            <li><Link to="/target-market-determinations" className="hover:text-white transition-colors">Target Market Determinations</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Follow Us</h2>
          <div className="flex space-x-4 mb-8">
            <a href="https://www.facebook.com/CrownMoneyManagement" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on Facebook" className="bg-white/10 p-3 rounded-full hover:bg-gold hover:text-primary transition-all"><Facebook size={20} /></a>
            <a href="https://www.instagram.com/crownmoneyofficial/" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on Instagram" className="bg-white/10 p-3 rounded-full hover:bg-gold hover:text-primary transition-all"><Instagram size={20} /></a>
            <a href="https://twitter.com/Crown_Money" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on X (Twitter)" className="bg-white/10 p-3 rounded-full hover:bg-gold hover:text-primary transition-all"><Twitter size={20} /></a>
            <a href="https://www.linkedin.com/company/crown-money" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on LinkedIn" className="bg-white/10 p-3 rounded-full hover:bg-gold hover:text-primary transition-all"><Linkedin size={20} /></a>
            <a href="https://www.youtube.com/@crownmoneyAU" target="_blank" rel="noopener noreferrer" aria-label="Crown Money on YouTube" className="bg-white/10 p-3 rounded-full hover:bg-gold hover:text-primary transition-all"><Youtube size={20} /></a>
          </div>
          <div className="mb-6">
            <TrustpilotWidget theme="dark" />
          </div>
          <p className="text-xs text-gray-300 mb-4">
            Crown Money Management is a trading name of Crown Lending Pty. Ltd. (ACN 119 504 862) as trustee for the Crown Lending Unit Trust · ABN 23 389 248 852 · Australian Credit Licence (ACL) Number 388 279 · MFAA Full Member
          </p>
          <p className="text-xs text-gray-300 mb-4">
            <a 
              href="https://storage.googleapis.com/crown_money/Website/License%20%26%20Legal/Crown%20Lending%20ASIC%20ACL.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors underline underline-offset-4"
            >
              View Australian Credit Licence (ACL)
            </a>
          </p>
          <p className="text-xs text-gray-300">
            © {new Date().getFullYear()} Crown Lending Pty. Ltd. All rights reserved.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-white/10">
        <p className="text-[10px] text-gray-300 leading-relaxed uppercase">
          THIS INFORMATION IS GENERAL IN NATURE AND DOES NOT TAKE INTO ACCOUNT YOUR PERSONAL FINANCIAL SITUATION. IT IS FOR EDUCATIONAL PURPOSES ONLY, AND DOES NOT CONSTITUTE FORMAL FINANCIAL OR PERSONAL ADVICE. YOU SHOULD CONSIDER THE APPROPRIATENESS OF THE ADVICE TO YOUR OWN SITUATION AND NEEDS BEFORE TAKING ANY ACTION. IT SHOULD NOT BE RELIED UPON FOR THE PURPOSES OF ENTERING INTO ANY LEGAL OR FINANCIAL COMMITMENTS.
        </p>
      </div>
    </footer>
  );
};

const FloatingCTA = ({ onBookToggle }: { onBookToggle: () => void }) => {
  return (
    <>
      {/* Desktop Floating CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-8 right-8 z-50 hidden md:block"
      >
        <button 
          onClick={onBookToggle}
          className="bg-gold text-primary px-8 py-4 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform flex items-center space-x-2"
        >
          <Phone size={20} />
          <span>Book Your Free Strategy Session</span>
        </button>
      </motion.div>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-[60] md:hidden bg-white border-t border-gray-100 p-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={onBookToggle}
          className="w-full bg-gold text-primary py-4 rounded-xl font-bold shadow-lg flex items-center justify-center space-x-2"
        >
          <TrendingUp size={20} />
          <span>Book Your Free Strategy Session</span>
        </button>
      </div>
    </>
  );
};

const Chatbot = ({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (val: boolean) => void }) => {
  const [messages, setMessages] = useState<{ text: string, isBot: boolean }[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Lead capture state
  const [hasSentWebhook, setHasSentWebhook] = useState(false);
  const [showDirectForm, setShowDirectForm] = useState(false);
  const [directName, setDirectName] = useState("");
  const [directEmail, setDirectEmail] = useState("");
  const [directPhone, setDirectPhone] = useState("");
  const [directHoneypot, setDirectHoneypot] = useState("");
  const [directSubmitted, setDirectSubmitted] = useState(false);
  const [directError, setDirectError] = useState("");
  const [isSubmittingDirect, setIsSubmittingDirect] = useState(false);
  const [chatTurnstileToken, setChatTurnstileToken] = useState("");
  const [chatTurnstileEnabled, setChatTurnstileEnabled] = useState(false);
  const [chatTurnstileResetKey, setChatTurnstileResetKey] = useState(0);

  // Load history & webhook status on mount
  useEffect(() => {
    const defaultGreeting = [{ text: "Hi! I'm the Crown Money AI assistant. How can I help you today?", isBot: true }];
    const saved = safeLocalStorageGet('crown_chat_history');
    if (saved && saved !== "undefined") {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const validMessages = parsed
            .filter(
              (m): m is { text: string; isBot: boolean } =>
                Boolean(m) && typeof m.text === 'string' && typeof m.isBot === 'boolean'
            )
            .slice(-40)
            .map((m) => ({ text: m.text.slice(0, 4000), isBot: m.isBot }));
          setMessages(validMessages.length > 0 ? validMessages : defaultGreeting);
        } else {
          setMessages(defaultGreeting);
        }
      } catch (e) {
        console.error("Failed to parse chat history:", e);
        setMessages(defaultGreeting);
      }
    } else {
      setMessages(defaultGreeting);
    }

    const webhookSent = safeLocalStorageGet('crown_chat_webhook_sent');
    if (webhookSent === 'true') {
      setHasSentWebhook(true);
    }
  }, []);

  // Save history on change
  useEffect(() => {
    if (messages.length > 0) {
      safeLocalStorageSet('crown_chat_history', JSON.stringify(messages.slice(-40)));
    }
  }, [messages]);

  // Extract contact details from chat messages
  const extractContactDetails = (msgs: { text: string; isBot: boolean }[]) => {
    let email = '';
    let phone = '';
    let name = '';

    const userMessages = msgs.filter(m => !m.isBot).map(m => m.text);
    const combinedText = userMessages.join(' ');

    // 1. Extract Email
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const emailMatch = combinedText.match(emailRegex);
    if (emailMatch) {
      email = emailMatch[0];
    }

    // 2. Extract Phone (Australian formats and general 10 digit)
    const phoneRegex = /(?:\+?61|0)[2-478](?:[ -]?\d){8}\b/;
    const phoneMatch = combinedText.match(phoneRegex);
    if (phoneMatch) {
      phone = phoneMatch[0].replace(/[^0-9+]/g, '');
    } else {
      const generalPhoneRegex = /\b0\d{9}\b|\b\d{10}\b/;
      const genMatch = combinedText.match(generalPhoneRegex);
      if (genMatch) {
        phone = genMatch[0];
      }
    }

    // 3. Extract Name using patterns
    const namePatterns = [
      /my name is\s+([A-Za-z]{2,}(?:\s+[A-Za-z]{2,})?)/i,
      /i am\s+([A-Za-z]{2,}(?:\s+[A-Za-z]{2,})?)/i,
      /this is\s+([A-Za-z]{2,}(?:\s+[A-Za-z]{2,})?)/i,
      /call me\s+([A-Za-z]{2,}(?:\s+[A-Za-z]{2,})?)/i,
      /names\s+([A-Za-z]{2,}(?:\s+[A-Za-z]{2,})?)/i,
      /i'm\s+([A-Za-z]{2,}(?:\s+[A-Za-z]{2,})?)/i,
      /im\s+([A-Za-z]{2,}(?:\s+[A-Za-z]{2,})?)/i
    ];

    for (const pattern of namePatterns) {
      const match = combinedText.match(pattern);
      if (match && match[1]) {
        const candidate = match[1].trim();
        const firstWord = candidate.split(' ')[0].toLowerCase();
        const stopWords = ['a', 'the', 'an', 'looking', 'interested', 'here', 'just', 'not', 'very', 'happy', 'ready', 'eager', 'fine', 'good', 'well', 'new', 'trying', 'seeking', 'working', 'sure', 'ok', 'yes', 'no', 'hi', 'hello', 'please', 'thanks', 'thank'];
        if (!stopWords.includes(firstWord)) {
          name = candidate;
          break;
        }
      }
    }

    if (!name && email && phone) {
      name = "Interested Client";
    }

    return { email, phone, name };
  };

  // Send lead details via validated server-side /api/lead proxy
  const sendLeadToZapier = async (
    leadName: string,
    leadEmail: string,
    leadPhone: string,
    currentMsgs: { text: string; isBot: boolean }[],
    token: string
  ): Promise<boolean> => {
    try {
      const formattedChat = currentMsgs.map(m => `${m.isBot ? 'Bot' : 'User'}: ${m.text}`).join('\n');
      const sourceData = getLeadSourceData();
      
      const payload = {
        type: 'chat_lead',
        name: leadName,
        email: leadEmail,
        phone: leadPhone,
        message: formattedChat,
        turnstileToken: token,
        ...sourceData
      };

      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        setChatTurnstileToken('');
        setChatTurnstileResetKey((k) => k + 1);
        return false;
      }

      setHasSentWebhook(true);
      setChatTurnstileToken('');
      safeLocalStorageSet('crown_chat_webhook_sent', 'true');
      return true;
    } catch (err) {
      console.error('Error sending chatbot lead:', err);
      setChatTurnstileToken('');
      setChatTurnstileResetKey((k) => k + 1);
      return false;
    }
  };

  // Monitor messages for auto-extraction
  useEffect(() => {
    if (messages.length === 0 || hasSentWebhook) return;
    if (chatTurnstileEnabled && !chatTurnstileToken) return;

    const { name, email, phone } = extractContactDetails(messages);
    if (name && email && phone) {
      let active = true;
      sendLeadToZapier(name, email, phone, messages, chatTurnstileToken).then((ok) => {
        if (!active || !ok) return;
        // Post system confirmation to user only after verified submission succeeds
        setMessages(prev => [...prev, {
          text: `✨ **System Notification:** Thank you, ${name}! I've successfully sent your details (Email: ${email}, Phone: ${phone}) to our strategy specialists, along with our discussion context. We will be in touch shortly!`,
          isBot: true
        }]);
      });
      return () => {
        active = false;
      };
    }
  }, [messages, hasSentWebhook, chatTurnstileEnabled, chatTurnstileToken]);

  // Handle manual callback request submission
  const handleDirectFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDirectError('');
    if (directHoneypot) return;
    if (!directName.trim() || !directEmail.trim() || !directPhone.trim()) return;
    if (chatTurnstileEnabled && !chatTurnstileToken) {
      setDirectError('Please complete the security check below before submitting.');
      return;
    }

    setIsSubmittingDirect(true);
    try {
      const formattedChat = messages.map(m => `${m.isBot ? 'Bot' : 'User'}: ${m.text}`).join('\n');
      const sourceData = getLeadSourceData();
      const payload = {
        type: 'chat_lead',
        name: directName.trim(),
        email: directEmail.trim(),
        phone: directPhone.trim(),
        message: formattedChat || "Form request without prior chat history.",
        _honeypot: directHoneypot,
        turnstileToken: chatTurnstileToken,
        ...sourceData
      };

      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setDirectError(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to submit callback request. Please try again.'
        );
        setChatTurnstileToken('');
        setChatTurnstileResetKey((k) => k + 1);
        return;
      }

      setDirectSubmitted(true);
      setHasSentWebhook(true);
      setChatTurnstileToken('');
      safeLocalStorageSet('crown_chat_webhook_sent', 'true');

      // Add bot message
      setMessages(prev => [...prev, {
        text: `✨ **System Notification:** Thanks ${directName.trim()}! Your callback request has been logged successfully. One of our Senior Debt Strategy Specialists will call you shortly on **${directPhone.trim()}**!`,
        isBot: true
      }]);

      setTimeout(() => {
        setShowDirectForm(false);
        setDirectSubmitted(false);
      }, 4000);
    } catch (err) {
      console.error("Error submitting manual callback request:", err);
      setDirectError('Network error. Please try again.');
      setChatTurnstileToken('');
      setChatTurnstileResetKey((k) => k + 1);
    } finally {
      setIsSubmittingDirect(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    const userMsg = trimmedInput.slice(0, 1500);
    const historySnapshot = messages.slice(-10);
    setMessages([...messages, { text: userMsg, isBot: false }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: historySnapshot,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const errMsg =
          typeof data?.error === 'string'
            ? data.error
            : "I'm sorry, I'm having a bit of trouble connecting right now. Please try again or book a call with our team!";
        setMessages((prev) => [...prev, { text: errMsg, isBot: true }]);
        return;
      }

      const responseText =
        typeof data?.reply === 'string' && data.reply.trim()
          ? data.reply
          : "I'm sorry, I couldn't generate a response. Please try again or book a call with our team!";

      setMessages((prev) => [...prev, { text: responseText, isBot: true }]);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages(prev => [...prev, { text: "I'm sorry, I'm having a bit of trouble connecting right now. Please try again or book a call with our team!", isBot: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl w-80 md:w-96 overflow-hidden border border-gray-100 mb-4"
          >
            <div className="bg-primary p-4 text-white flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center font-bold text-primary">C</div>
                <span className="font-bold">Crown AI Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close AI assistant"><X size={20} /></button>
            </div>

            {/* Callback Request Form Area */}
            {showDirectForm ? (
              <div className="bg-gradient-to-br from-[#1D093B] to-[#2A154B] p-4 text-white border-b border-white/10 transition-all duration-300">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Request Specialist Callback</h3>
                  <button onClick={() => setShowDirectForm(false)} className="text-gray-300 hover:text-white text-xs">Close</button>
                </div>
                {directSubmitted ? (
                  <div className="text-xs text-center text-emerald-400 py-3 font-medium">
                    ✓ Thank you! Your callback request has been sent to our team.
                  </div>
                ) : (
                  <form onSubmit={handleDirectFormSubmit} className="space-y-2">
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={directHoneypot}
                        onChange={(e) => setDirectHoneypot(e.target.value)}
                      />
                    </div>
                    <input 
                      type="text" 
                      aria-label="Your Name"
                      placeholder="Your Name" 
                      maxLength={100}
                      value={directName}
                      onChange={(e) => setDirectName(e.target.value)}
                      required
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                    <input 
                      type="email" 
                      aria-label="Your Email"
                      placeholder="Your Email * (required)" 
                      maxLength={254}
                      value={directEmail}
                      onChange={(e) => setDirectEmail(e.target.value)}
                      required
                      aria-required="true"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                    <input 
                      type="tel" 
                      aria-label="Your Phone Number"
                      placeholder="Your Phone Number" 
                      maxLength={30}
                      value={directPhone}
                      onChange={(e) => setDirectPhone(e.target.value)}
                      required
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                    {directError && (
                      <p className="text-[11px] text-amber-300 font-medium">{directError}</p>
                    )}
                    <button 
                      type="submit" 
                      disabled={isSubmittingDirect}
                      className="w-full bg-[#D4AF37] hover:bg-amber-500 text-[#2A154B] font-bold py-1.5 rounded-lg text-xs transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmittingDirect ? 'Submitting...' : 'Submit Callback Request'}
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <button 
                onClick={() => setShowDirectForm(true)}
                className="w-full bg-[#F1EAF8] hover:bg-amber-100 border-b border-gray-100 py-2.5 text-center text-xs text-primary font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                Prefer a callback? Leave details here
              </button>
            )}

            <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
              <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl text-[10px] text-amber-800 leading-tight mb-2">
                DISCLAIMER: This AI assistant provides general information only and is not a substitute for professional financial advice. For personalised guidance, please book a call with our experts.
              </div>
              {messages.map((msg, idx) => (
                <div key={idx} className={cn("flex", msg.isBot ? "justify-start" : "justify-end")}>
                  <div className={cn(
                    "max-w-[85%] p-3 rounded-2xl text-sm break-words [overflow-wrap:anywhere]",
                    msg.isBot ? "bg-white text-gray-700 shadow-sm" : "bg-primary text-white"
                  )}>
                    {msg.isBot ? (
                      <div className="markdown-body">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          urlTransform={(url) => sanitizeUrl(url)}
                          components={{
                            a: ({ href, children }) => {
                              const safeHref = sanitizeUrl(href);
                              if (!safeHref) return <span>{children}</span>;
                              const isExternal = !safeHref.startsWith('/');
                              return (
                                <a
                                  href={safeHref}
                                  target={isExternal ? '_blank' : undefined}
                                  rel={isExternal ? 'noopener noreferrer' : undefined}
                                >
                                  {children}
                                </a>
                              );
                            },
                          }}
                        >
                          {msg.text}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      msg.text
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-700 shadow-sm p-3 rounded-2xl text-sm flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary/30 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary/30 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-primary/30 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    <span className="text-[10px] text-gray-500 ml-2">Thinking...</span>
                  </div>
                </div>
              )}
            </div>
            {!hasSentWebhook && (
              <div className="px-4 pt-2 bg-white border-t border-gray-100">
                <TurnstileWidget
                  action="chat_lead"
                  theme="light"
                  size="flexible"
                  resetKey={chatTurnstileResetKey}
                  onVerify={(token) => {
                    setChatTurnstileToken(token);
                    if (directError) setDirectError('');
                  }}
                  onExpire={() => setChatTurnstileToken('')}
                  onError={() => setChatTurnstileToken('')}
                  onStatusChange={setChatTurnstileEnabled}
                />
              </div>
            )}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex space-x-2">
              <input 
                type="text" 
                aria-label="Type your message to Crown AI Assistant"
                maxLength={1500}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..." 
                className="flex-grow px-4 py-2 rounded-xl border border-gray-200 outline-none focus:border-primary text-sm"
                disabled={isLoading}
              />
              <button type="submit" aria-label="Send message" className="bg-primary text-white p-2 rounded-xl hover:bg-opacity-90 transition-all disabled:opacity-50" disabled={isLoading}>
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI chat assistant" : "Open AI chat assistant"}
        className="bg-primary text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

interface LayoutProps {
  children: React.ReactNode;
}

const EXIT_POPUP_STORAGE_KEY = 'crown_exit_popup_shown';
const HEALTH_CHECK_PDF_URL = 'https://storage.googleapis.com/crown_money/Website/Resources/20%20Minutes%20Financial%20Health%20Check.pdf';

const ExitPopup = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(() => {
    return safeLocalStorageGet(EXIT_POPUP_STORAGE_KEY) === 'true';
  });
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileEnabled, setTurnstileEnabled] = useState(false);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const isExcludedPage =
    location.pathname.startsWith('/contact') ||
    location.pathname === '/error' ||
    location.pathname === '/completed';

  useEffect(() => {
    if (isExcludedPage && isVisible) {
      setIsVisible(false);
    }
  }, [isExcludedPage, isVisible]);

  useEffect(() => {
    if (isExcludedPage || hasShown) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown && safeLocalStorageGet(EXIT_POPUP_STORAGE_KEY) !== 'true') {
        safeLocalStorageSet(EXIT_POPUP_STORAGE_KEY, 'true');
        setHasShown(true);
        setIsVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown, isExcludedPage]);

  if (isExcludedPage) {
    return null;
  }

  const handleClose = () => {
    safeLocalStorageSet(EXIT_POPUP_STORAGE_KEY, 'true');
    setHasShown(true);
    setIsVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (honeypot) return;
    const cleanFirstName = firstName.trim();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanFirstName) return;
    if (turnstileEnabled && !turnstileToken) {
      setErrorMessage('Please complete the security verification before continuing.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      safeLocalStorageSet(EXIT_POPUP_STORAGE_KEY, 'true');
      setHasShown(true);
      const sourceData = getLeadSourceData();
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          type: 'exit_popup',
          firstName: cleanFirstName, 
          email: cleanEmail, 
          _honeypot: honeypot,
          turnstileToken,
          ...sourceData 
        }),
      });
      
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setErrorMessage(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to submit right now. Please try again.'
        );
        setTurnstileToken('');
        setTurnstileResetKey((k) => k + 1);
        return;
      }

      setIsSubmitted(true);
      setTurnstileToken('');
      openSafeExternalResource(HEALTH_CHECK_PDF_URL);
      setTimeout(() => {
        setIsVisible(false);
      }, 3000);
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('Network error. Please try again.');
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-8 md:p-12 max-w-xl w-full relative shadow-2xl"
          >
            <button 
              onClick={handleClose}
              aria-label="Close popup"
              className="absolute top-4 right-4 text-gray-500 hover:text-primary transition-colors"
            >
              <X size={24} />
            </button>
            <div className="text-center">
              <div className="bg-accent w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText size={40} className="text-primary" />
              </div>
              <h2 className="text-3xl font-display font-bold text-primary mb-4">Wait! Don't Miss Out</h2>
              <p className="text-gray-600 mb-8">
                Get access to our <span className="font-bold text-primary">20 Minutes Financial Health Check</span> and see how you can save $100k+ in interest.
              </p>
              {isSubmitted ? (
                <div className="space-y-3 py-4">
                  <div className="text-green-600 font-bold">
                    Success! Opening your health check...
                  </div>
                  <a
                    href={HEALTH_CHECK_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline hover:text-gold"
                  >
                    Click here if your PDF did not open automatically <ExternalLink size={14} />
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <input 
                    type="text" 
                    aria-label="First Name"
                    maxLength={100}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name" 
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 outline-none focus:border-primary"
                    required
                  />
                  <input 
                    type="email" 
                    aria-label="Email Address"
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email * (required)" 
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 outline-none focus:border-primary"
                    required
                    aria-required="true"
                  />
                  <TurnstileWidget
                    action="exit_popup"
                    theme="light"
                    size="flexible"
                    resetKey={turnstileResetKey}
                    onVerify={(token) => {
                      setTurnstileToken(token);
                      if (errorMessage) setErrorMessage('');
                    }}
                    onExpire={() => setTurnstileToken('')}
                    onError={() => setTurnstileToken('')}
                    onStatusChange={setTurnstileEnabled}
                    className="flex justify-center"
                  />
                  {errorMessage && (
                    <p className="text-red-600 text-xs font-semibold">{errorMessage}</p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? 'Submitting...' : 'Get My Health Check'}
                  </button>
                </form>
              )}
              <p className="mt-6 text-xs text-gray-500">
                We respect your privacy. No spam, ever.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const BookMeetingModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close booking modal"
              className="absolute top-4 right-4 text-gray-500 hover:text-primary transition-colors"
            >
              <X size={24} />
            </button>
            <div className="text-center space-y-6">
              <h2 className="text-2xl font-display font-bold text-primary">Book Your Free Strategy Session</h2>
              <p className="text-gray-600 font-medium">Please fill out our enquiry form to get started. You can book your calendar time directly on our website immediately after.</p>
              <div className="grid grid-cols-1 gap-4">
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="bg-gold text-primary py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center justify-center space-x-2 shadow-lg"
                >
                  <TrendingUp size={20} />
                  <span>Go to Contact Form</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const RatesAndFeesModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close rates and fees modal"
              className="absolute top-4 right-4 text-gray-500 hover:text-primary transition-colors"
            >
              <X size={24} />
            </button>
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-display font-bold text-primary mb-1">Maximum Rates and Fees</h2>
                <p className="text-sm text-gray-500 mb-2">Standard schedule of fees</p>
                <a 
                  href="https://storage.googleapis.com/crown_money/Website/Resources/Origin%20Rates%20(Effective%2011May26)%20-%20HOP.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-gold font-bold underline underline-offset-2 transition-colors"
                >
                  Rate Card <ExternalLink size={12} />
                </a>
              </div>
              
              <div className="space-y-4">
                <div className="border-b border-gray-100 pb-4">
                  <h3 className="font-bold text-primary mb-3">Upfront Fees</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Application Fee</span>
                      <span className="font-bold text-primary">$660</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Legal Fee</span>
                      <span className="font-bold text-primary">$500</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Valuation Fee</span>
                      <span className="font-bold text-primary">$302.50</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Settlement Fee</span>
                      <span className="font-bold text-primary">$150</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-bold text-primary mb-3">Ongoing Fees</h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Annual Fee</span>
                    <span className="font-bold text-primary">$395/yr</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl text-[10px] text-gray-400 leading-tight space-y-2">
                <p>Fees are subject to change and may vary based on specific product selection and individual circumstances.</p>
                <p>We offer many different custom solutions to help clients achieve their goals. The above maximum rates and fees are applicable to the loans; however, there are many other services available that may be in addition to this <a href="https://storage.googleapis.com/crown_money/Website/Resources/Origin%20Rates%20(Effective%2011May26)%20-%20HOP.pdf" target="_blank" rel="noopener noreferrer" className="underline font-bold text-primary hover:text-gold">rate card</a>.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import { Helmet } from 'react-helmet-async';

export const Layout = ({ children }: LayoutProps) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isRatesModalOpen, setIsRatesModalOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const isLandingPage = location.pathname === '/pay-off-mortgage';

  if (isLandingPage) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Helmet>
          <link rel="icon" type="image/png" href="https://storage.googleapis.com/crown_money/Logo%20%26%20Icon/favicon.png" />
        </Helmet>
        <main className="flex-grow">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <link rel="icon" type="image/png" href="https://storage.googleapis.com/crown_money/Logo%20%26%20Icon/favicon.png" />
      </Helmet>
      <Header 
        onChatToggle={() => setIsChatOpen(!isChatOpen)} 
        onBookToggle={() => navigate('/contact')}
      />
      <main className="flex-grow pt-16 md:pt-20">
        {children}
      </main>
      <Footer 
        onBookToggle={() => navigate('/contact')} 
        onRatesToggle={() => setIsRatesModalOpen(true)}
      />
      <FloatingCTA onBookToggle={() => navigate('/contact')} />
      <Chatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      <ExitPopup />
      <BookMeetingModal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} />
      <RatesAndFeesModal isOpen={isRatesModalOpen} onClose={() => setIsRatesModalOpen(false)} />
    </div>
  );
};
