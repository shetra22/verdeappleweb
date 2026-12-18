'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { VerdeLogoMark } from '@/components/Navbar';

type SupportModalKey = 'contact' | 'faqs' | 'privacy' | null;

const SUPPORT_CONTENT: Record<
  Exclude<SupportModalKey, null>,
  { title: string; subtitle: string; body: { heading: string; text: string }[] }
> = {
  contact: {
    title: 'Concierge & Inquiries',
    subtitle: 'Connect with the VERDÉ brand studio.',
    body: [
      {
        heading: 'Press & Private Tastings',
        text: 'For editorial features, hospitality partnerships, or bespoke event enquiries, reach our studio team via your configured brand contact channel.',
      },
      {
        heading: 'Hospitality & Retail',
        text: 'Configure your official studio email and telephone details in Footer.tsx before deploying to production.',
      },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    subtitle: 'Serving rituals and product presentation.',
    body: [
      {
        heading: 'How should VERDÉ Apple Juice be served?',
        text: 'We recommend chilling the bottle to 4°C–6°C prior to pouring so natural orchard aromatics and crisp acidity shine at their brightest.',
      },
      {
        heading: 'Why is VERDÉ bottled in emerald-tinted glass?',
        text: 'Sculpted glass preserves the tactile weight of a fine table beverage while framing the luminous golden-green juice inside.',
      },
      {
        heading: 'How do I complete an order?',
        text: 'Add your preferred format to the shopping bag on this page. Connect a payment and fulfilment provider when moving from static showcase to live storefront.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Transparent client-side data handling.',
    body: [
      {
        heading: 'Local Browser State',
        text: 'Items added to your shopping bag remain purely in your browser session. No payment details or personal checkout data are transmitted or stored.',
      },
      {
        heading: 'Newsletter Form',
        text: 'The newsletter form validates email formatting locally in your browser and does not transmit or store addresses without a connected mailing endpoint.',
      },
    ],
  },
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const [activeModal, setActiveModal] = useState<SupportModalKey>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="relative border-t border-verde-ivory/10 bg-gradient-to-b from-verde-emerald/40 via-verde-black to-verde-black px-6 md:px-12 lg:px-20 pt-20 pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-verde-ivory/10">
            {/* Column 1: Brand */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <VerdeLogoMark className="h-7 w-7" />
                <span className="text-2xl font-light tracking-[0.3em] text-verde-ivory">
                  VERDÉ
                </span>
              </div>
              <p className="text-xs uppercase tracking-[0.22em] text-verde-gold">
                Nature, Bottled to Perfection.
              </p>
              <p className="text-sm text-verde-ivory/65 font-light max-w-sm leading-relaxed">
                A luxury apple juice experience crafted around radiant
                golden-green clarity, chilled glass poise, and timeless orchard
                simplicity.
              </p>

              {/* Social Media Icons */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#our-story"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#our-story');
                  }}
                  aria-label="VERDÉ Instagram Showcase"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-verde-ivory/15 bg-verde-emerald/35 text-verde-ivory/75 hover:border-verde-gold/60 hover:text-verde-gold transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                  </svg>
                </a>
                <a
                  href="#ingredients"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#ingredients');
                  }}
                  aria-label="VERDÉ X Showcase"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-verde-ivory/15 bg-verde-emerald/35 text-verde-ivory/75 hover:border-verde-gold/60 hover:text-verde-gold transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M4 4l16 16" />
                    <path d="M20 4L4 20" />
                  </svg>
                </a>
                <a
                  href="#freshness"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#freshness');
                  }}
                  aria-label="VERDÉ Film Showcase"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-verde-ivory/15 bg-verde-emerald/35 text-verde-ivory/75 hover:border-verde-gold/60 hover:text-verde-gold transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="5.5" width="19" height="13" rx="3" />
                    <polygon points="10,9.5 15.5,12 10,14.5" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Explore */}
            <div className="lg:col-span-2 space-y-3.5">
              <span className="verde-eyebrow text-verde-gold block">
                Explore
              </span>
              <ul className="space-y-2.5 text-sm text-verde-ivory/75 font-light">
                <li>
                  <a
                    href="#our-story"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#our-story');
                    }}
                    className="hover:text-verde-ivory transition-colors"
                  >
                    Our Story
                  </a>
                </li>
                <li>
                  <a
                    href="#ingredients"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#ingredients');
                    }}
                    className="hover:text-verde-ivory transition-colors"
                  >
                    Ingredients
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#experience');
                    }}
                    className="hover:text-verde-ivory transition-colors"
                  >
                    Our Product
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Support */}
            <div className="lg:col-span-2 space-y-3.5">
              <span className="verde-eyebrow text-verde-gold block">
                Support
              </span>
              <ul className="space-y-2.5 text-sm text-verde-ivory/75 font-light">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('contact')}
                    className="hover:text-verde-ivory transition-colors text-left"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('faqs')}
                    className="hover:text-verde-ivory transition-colors text-left"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('privacy')}
                    className="hover:text-verde-ivory transition-colors text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <span className="verde-eyebrow text-verde-gold block">
                Newsletter
              </span>
              <p className="text-xs text-verde-ivory/65 font-light leading-relaxed">
                Preview seasonal VERDÉ announcements and orchard notes.
              </p>

              {subscribed ? (
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-verde-apple/40 bg-verde-apple/10 px-4 py-2.5 text-xs text-verde-apple">
                    <Check className="h-4 w-4 shrink-0" />
                    <span>Email validated locally.</span>
                  </div>
                  <p className="text-[11px] text-verde-ivory/50 leading-relaxed">
                    No mailing backend is connected in this static build, so no
                    address was stored remotely.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your email"
                      aria-label="Email address for VERDÉ newsletter"
                      className="flex-1 min-w-0 rounded-full border border-verde-ivory/15 bg-verde-emerald/30 px-4 py-2.5 text-xs text-verde-ivory placeholder:text-verde-ivory/35 focus:border-verde-gold focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-verde-ivory px-4 py-2.5 text-xs font-medium text-verde-black hover:bg-verde-gold transition-colors"
                    >
                      Subscribe
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {error && (
                    <p role="alert" className="text-xs text-amber-300">
                      {error}
                    </p>
                  )}
                  <p className="text-[11px] text-verde-ivory/45">
                    Validates format locally; connect a mailing service to store
                    subscribers.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-verde-ivory/50">
            <p>© 2026 VERDÉ. All Rights Reserved.</p>
            <p>Nature, Bottled to Perfection.</p>
          </div>
        </div>
      </footer>

      {/* Support Dialog Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="support-modal-title"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-verde-ivory/15 bg-verde-black/95 p-7 md:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-verde-ivory/10 pb-4">
                <div>
                  <h3
                    id="support-modal-title"
                    className="text-xl font-light text-verde-ivory"
                  >
                    {SUPPORT_CONTENT[activeModal].title}
                  </h3>
                  <p className="mt-1 text-xs text-verde-gold">
                    {SUPPORT_CONTENT[activeModal].subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close dialog"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-verde-ivory/15 text-verde-ivory/75 hover:text-verde-ivory"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {SUPPORT_CONTENT[activeModal].body.map((entry) => (
                  <div key={entry.heading}>
                    <h4 className="text-sm font-medium text-verde-ivory">
                      {entry.heading}
                    </h4>
                    <p className="mt-1 text-xs md:text-sm text-verde-ivory/70 font-light leading-relaxed">
                      {entry.text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
