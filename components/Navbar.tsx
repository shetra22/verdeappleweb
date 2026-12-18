'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function VerdeLogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Leaf */}
      <path
        d="M19.5 8.5C19.5 5.2 22.4 2.8 25.8 3C25.9 6.3 23.1 8.8 19.5 8.5Z"
        fill="url(#verdeLeafGrad)"
      />
      {/* Stem */}
      <path
        d="M18 10.5C18 8.2 18.6 6.2 19.8 4.8"
        stroke="#C9A45C"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Sculpted Apple Silhouette */}
      <path
        d="M18 12.2C15.2 10.6 11.1 11.1 9.1 14.3C6.8 18 7.8 24.4 11.4 28.4C13.2 30.4 15.2 31.1 16.9 30.5C17.6 30.2 18.4 30.2 19.1 30.5C20.8 31.1 22.8 30.4 24.6 28.4C28.2 24.4 29.2 18 26.9 14.3C24.9 11.1 20.8 10.6 18 12.2Z"
        stroke="url(#verdeAppleGrad)"
        strokeWidth="1.6"
        fill="rgba(18, 61, 43, 0.45)"
      />
      {/* Specular Dew Drop */}
      <circle cx="13.5" cy="17.2" r="1.4" fill="#F5F3E9" fillOpacity="0.65" />
      <defs>
        <linearGradient
          id="verdeAppleGrad"
          x1="8"
          y1="11"
          x2="28"
          y2="31"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#78B957" />
          <stop offset="0.55" stopColor="#C9A45C" />
          <stop offset="1" stopColor="#F5F3E9" />
        </linearGradient>
        <linearGradient
          id="verdeLeafGrad"
          x1="19"
          y1="3"
          x2="26"
          y2="9"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#78B957" />
          <stop offset="1" stopColor="#C9A45C" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-verde-apple via-verde-gold to-verde-ivory"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-3">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all duration-500 backdrop-blur-xl ${
            scrolled
              ? 'bg-verde-emerald/75 border border-verde-ivory/15 shadow-2xl'
              : 'bg-transparent border border-transparent'
          }`}
        >
          {/* Custom SVG Apple Logo + Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="flex items-center gap-2.5 group"
          >
            <VerdeLogoMark className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
            <span className="text-lg sm:text-xl font-light tracking-[0.3em] text-verde-ivory">
              VERDÉ
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="text-xs uppercase tracking-[0.22em] text-verde-ivory/80 hover:text-verde-gold transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-verde-ivory/15 bg-verde-black/45 hover:border-verde-gold/45 px-3 py-1.5 text-xs font-medium text-verde-ivory transition-all duration-300"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-verde-gold" />
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-verde-apple px-1 text-[10px] font-semibold text-verde-black">
                {cartCount}
              </span>
            </button>

            <a
              href="#buy-now"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#buy-now');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-verde-apple/40 bg-verde-emerald/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-verde-ivory transition-all duration-300 hover:border-verde-gold/60 hover:bg-gradient-to-r hover:from-verde-forest hover:to-verde-apple hover:text-verde-black hover:shadow-verde-glow"
            >
              Discover VERDÉ
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-verde-ivory/15 bg-verde-emerald/55 text-verde-ivory"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="mt-2 rounded-2xl verde-glass p-5 lg:hidden"
            >
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      className="block rounded-xl px-3 py-2.5 text-sm uppercase tracking-[0.22em] text-verde-ivory/85 hover:bg-verde-forest/40 hover:text-verde-gold transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-verde-ivory/10">
                <a
                  href="#buy-now"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('#buy-now');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-verde-forest via-verde-apple to-verde-gold py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-verde-black"
                >
                  Discover VERDÉ
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
