import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, PROFILE } from '../../data/content';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const handleClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[120] transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#BFA062]/20 bg-[#1A0708]/92 backdrop-blur-md'
            : 'border-b border-[#F1E9DF]/10 bg-[#1A0708]/75 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:h-[70px] md:px-8 lg:px-10">
          {/* Brand Monogram Wordmark */}
          <button
            type="button"
            onClick={() => handleClick('home')}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left focus-visible:outline-[#BFA062]"
            aria-label="Scroll to Home"
          >
            <span className="font-display text-lg italic tracking-wide text-[#F1E9DF] md:text-xl">
              {PROFILE.firstName}
            </span>
          </button>

          {/* Desktop 7-section sticky tabs with gliding thin gold oval */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
          >
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleClick(section.id)}
                  className={`relative whitespace-nowrap shrink-0 rounded-full px-3 py-1.5 text-[11px] font-normal tracking-[0.14em] uppercase transition-colors duration-200 xl:px-3.5 ${
                    isActive
                      ? 'text-[#F1E9DF]'
                      : 'text-[#D8CBBB]/80 hover:text-[#F1E9DF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavOval"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#BFA062]"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 320, damping: 32 }
                      }
                    />
                  )}
                  <span className="relative z-10">{section.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#BFA062]/45 text-[#F1E9DF] transition-colors hover:border-[#BFA062] hover:bg-[#BFA062]/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Thin gold scroll progress line */}
        <motion.div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#BFA062]"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        />
      </header>

      {/* Full-screen mobile editorial menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#1A0708] px-7 pt-24 pb-10 lg:hidden"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="flex flex-col gap-1 border-t border-[#BFA062]/20 pt-6">
              {NAV_SECTIONS.map((section, idx) => {
                const isActive = activeSection === section.id;
                return (
                  <motion.button
                    key={section.id}
                    type="button"
                    onClick={() => handleClick(section.id)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                    className={`flex items-baseline justify-between border-b border-[#F1E9DF]/10 py-3.5 text-left ${
                      isActive ? 'text-[#BFA062]' : 'text-[#F1E9DF]'
                    }`}
                  >
                    <span className="font-display text-2xl italic">{section.label}</span>
                    <span className="tabular-nums text-[11px] tracking-[0.2em] text-[#D8CBBB]/70">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="flex items-center justify-between text-xs tracking-[0.14em] text-[#D8CBBB]/80">
              <span>{PROFILE.location}</span>
              <a href={`mailto:${PROFILE.email}`} className="underline underline-offset-4">
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
