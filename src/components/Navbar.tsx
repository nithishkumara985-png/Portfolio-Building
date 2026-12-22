import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'stack', label: 'STACK', href: '#stack' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + window.innerHeight * 0.3;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(id);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-12 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text monogram */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', 'home')}
          className={`pointer-events-auto font-display text-lg font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 px-3 py-2 rounded-full transition-colors ${
            scrolled ? 'bg-white/90 backdrop-blur-md border border-[#D9D7D0]' : 'bg-transparent'
          }`}
          aria-label="Nithish Kumar A. — Back to top"
        >
          {PROFILE.monogram}
        </a>

        {/* Zone 2: Floating rounded navigation pill (desktop) */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#D9D7D0] shadow-[0_6px_24px_-10px_rgba(17,17,17,0.12)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                className={`relative px-4 py-1.5 rounded-full text-[11px] font-display font-medium tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-white' : 'text-[#111111]/75 hover:text-[#111111]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#111111] rounded-full z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA button (desktop) + mobile menu toggle */}
        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact', 'contact')}
            className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FF5733] text-white text-[11px] font-display font-semibold tracking-[0.08em] whitespace-nowrap shrink-0 hover:bg-[#e14928] transition-colors"
          >
            <span>LET&apos;S CONNECT</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 border border-[#D9D7D0] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="pointer-events-auto md:hidden mt-3 max-w-[1440px] mx-auto bg-white border border-[#D9D7D0] rounded-2xl p-4 shadow-[0_18px_40px_-14px_rgba(17,17,17,0.18)]"
          >
            <div className="flex flex-col divide-y divide-[#ECEAE4]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`flex items-center justify-between py-3 px-2 font-display text-sm font-medium tracking-[0.06em] ${
                      isActive ? 'text-[#FF5733]' : 'text-[#111111]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-xs font-body text-[#111111]/60">Current</span>}
                  </a>
                );
              })}
            </div>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact', 'contact')}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#111111] text-white font-display text-xs font-semibold tracking-[0.08em] hover:bg-[#FF5733] transition-colors"
            >
              <span>LET&apos;S CONNECT</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
