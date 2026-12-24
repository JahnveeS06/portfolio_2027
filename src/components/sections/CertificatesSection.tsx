import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MousePointerClick, X } from 'lucide-react';
import { CERTIFICATE_FILTERS, CERTIFICATES, IMAGES } from '../../data/content';
import { RevealHeading, SectionArchWrapper } from '../editorial/EditorialPrimitives';

type Cert = (typeof CERTIFICATES)[number];

interface CertificatesSectionProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

// Exact percentage coordinates for 8 realistic frames hanging across the wide upper burgundy living room wall
// Kept neatly above the sofa (top: 6%–54%), clear of the left floor lamp (left >= 13%) and right plant (right <= 83%)
const WALL_LAYOUT: Record<
  string,
  { left: string; top: string; width: string; height: string; rotate?: number }
> = {
  'cert-1': { left: '15%', top: '7%', width: '16%', height: '24%', rotate: -0.4 },
  'cert-2': { left: '33%', top: '7%', width: '21%', height: '20%', rotate: 0.3 },
  'cert-3': { left: '56%', top: '8%', width: '14%', height: '21%', rotate: -0.2 },
  'cert-4': { left: '72%', top: '9%', width: '13%', height: '19%', rotate: 0.4 },
  'cert-5': { left: '16%', top: '34%', width: '15%', height: '20%', rotate: 0.3 },
  'cert-6': { left: '33%', top: '30%', width: '14%', height: '23%', rotate: -0.3 },
  'cert-7': { left: '49%', top: '32%', width: '20%', height: '21%', rotate: 0.2 },
  'cert-8': { left: '71%', top: '31%', width: '14%', height: '22%', rotate: -0.4 },
};

export function CertificatesSection({ onModalStateChange }: CertificatesSectionProps) {
  const [filter, setFilter] = useState('All');
  const [activeCert, setActiveCert] = useState<Cert | null>(null);
  const wasOpenRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const isOpen = Boolean(activeCert);
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      onModalStateChange?.(true);
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      onModalStateChange?.(false);
    }
  }, [activeCert, onModalStateChange]);

  useEffect(() => {
    return () => {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        onModalStateChange?.(false);
      }
    };
  }, [onModalStateChange]);

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCert]);

  return (
    <SectionArchWrapper
      id="certificates"
      bgClass="bg-[#1A0708] text-[#F1E9DF] editorial-grain"
      archFill="#1A0708"
      zIndexClass="z-[60]"
      className="py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-12">
        {/* Compact Header + Topic Filters */}
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#BFA062] uppercase">
              Chapter Five &nbsp;·&nbsp; Gallery Wall
            </p>
            <RevealHeading
              className="mt-1 text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] font-bold tracking-[0.03em] text-[#F1E9DF] uppercase"
              lines={[{ text: 'Certificates' }]}
            />
            <p className="mt-2.5 inline-flex items-center gap-2 text-sm font-bold text-[#F1E9DF] md:text-[15px]">
              <MousePointerClick className="h-4 w-4 shrink-0 text-[#BFA062]" />
              <span>Click any framed certificate hanging on the wall to enlarge &amp; verify</span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter certificates by topic"
            className="flex flex-wrap gap-2"
          >
            {CERTIFICATE_FILTERS.map((topic) => {
              const selected = filter === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(topic)}
                  className={`rounded-full border px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    selected
                      ? 'border-[#BFA062] bg-[#BFA062] text-[#1A0708]'
                      : 'border-[#BFA062]/35 text-[#D8CBBB] hover:border-[#BFA062] hover:text-[#F1E9DF]'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop & Tablet: REALISTIC LIVING ROOM WALL with Certificates Hanging Above the Sofa */}
        <div className="mt-8 hidden md:block">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px] border border-[#BFA062]/35 bg-[#1A0708] shadow-[0_28px_72px_rgba(0,0,0,0.65)]">
            <img
              src={IMAGES.livingRoomWall}
              alt="Moody burgundy living room with brass floor lamp, walnut chair, cream sofa, and fiddle-leaf plant"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />

            {/* Subtle soft ambient shadow over upper wall so gold frames pop realistically */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-[#1A0708]/35 via-transparent to-transparent"
            />

            {/* Hanging Framed Certificates on the Living Room Wall */}
            {CERTIFICATES.map((cert, idx) => {
              const pos = WALL_LAYOUT[cert.id];
              const matchesFilter = filter === 'All' || cert.category === filter;

              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  data-cursor="expand"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: matchesFilter ? 1 : 0.24, y: 0 }}
                  animate={{
                    opacity: matchesFilter ? 1 : 0.22,
                    scale: matchesFilter ? 1 : 0.96,
                    rotate: pos.rotate || 0,
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { scale: 1.07, zIndex: 30, rotate: 0 }
                  }
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  style={{
                    left: pos.left,
                    top: pos.top,
                    width: pos.width,
                    height: pos.height,
                  }}
                  className="group absolute z-10 flex flex-col justify-between rounded-[2px] border-[2.5px] border-[#BFA062] bg-[#F6EFE6] p-[5%] text-left text-[#1A0708] shadow-[0_14px_26px_rgba(0,0,0,0.68),0_2px_6px_rgba(0,0,0,0.5)] transition-shadow hover:border-[#E2C887] hover:shadow-[0_22px_38px_rgba(0,0,0,0.8)]"
                  aria-label={`Inspect ${cert.title} certificate`}
                >
                  {/* Tiny brass nail pin above frame */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#BFA062] shadow-sm"
                  />
                  {/* Inner thin mat rule */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[6%] border border-[#BFA062]/55"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-1 text-[0.52vw] font-semibold tracking-[0.14em] text-[#5A121A] uppercase lg:text-[7.5px]">
                    <span className="truncate">{cert.category}</span>
                    <span>{cert.tag}</span>
                  </div>

                  <div className="relative z-10 my-auto py-1 text-center">
                    <p className="line-clamp-3 font-display text-[clamp(8px,0.92vw,13.5px)] font-bold italic leading-tight text-[#1A0708]">
                      {cert.title}
                    </p>
                    <p className="mt-1 truncate text-[clamp(6.5px,0.66vw,9.5px)] text-[#4A2B2E]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="relative z-10 border-t border-[#1A0708]/15 pt-1 text-center text-[clamp(6px,0.6vw,8.5px)] font-semibold tracking-[0.14em] text-[#5A121A] uppercase">
                    {cert.date}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Mobile View: Compact Living Room Preview + Scroll-free Legible Framed Cards */}
        <div className="mt-6 md:hidden">
          <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-[6px] border border-[#BFA062]/40">
            <img
              src={IMAGES.livingRoomWall}
              alt="Moody burgundy living room wall"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 flex h-[60%] items-center justify-center p-4 text-center">
              <span className="rounded-[2px] border-2 border-[#BFA062] bg-[#F6EFE6]/95 px-5 py-2.5 font-display text-base font-bold italic text-[#1A0708] shadow-lg">
                Tap any certificate below to view
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {CERTIFICATES.filter((c) => filter === 'All' || c.category === filter).map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveCert(cert)}
                className="flex min-h-[145px] flex-col justify-between rounded-[2px] border-2 border-[#BFA062] bg-[#F6EFE6] p-3.5 text-left text-[#1A0708] shadow-lg"
              >
                <div className="flex items-center justify-between text-[9px] font-semibold tracking-[0.12em] text-[#5A121A] uppercase">
                  <span>{cert.category}</span>
                  <span>{cert.tag}</span>
                </div>
                <p className="my-2 font-display text-sm font-bold italic leading-snug text-[#1A0708]">
                  {cert.title}
                </p>
                <p className="text-[10px] text-[#4A2B2E]">{cert.date}</p>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-5 text-xs tracking-[0.08em] text-[#D8CBBB]/75">
          All certificates displayed on the wall are marked SAMPLE placeholders editable inside
          src/data/content.js.
        </p>
      </div>

      {/* Enlarged Certificate Lightbox — Portaled to document.body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCert && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${activeCert.title} certificate details`}
                className="fixed inset-0 z-[9000] flex items-center justify-center bg-[#120405]/88 p-0 backdrop-blur-md sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCert(null)}
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex h-[100dvh] w-full flex-col overflow-hidden rounded-none border-0 bg-[#F6EFE6] text-[#1A0708] shadow-2xl sm:h-auto sm:max-h-[calc(100dvh-48px)] sm:max-w-xl sm:border-[4px] sm:border-[#BFA062]"
                >
                  {/* Fixed Header */}
                  <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#BFA062]/45 bg-[#F6EFE6] px-5 py-3.5 pt-[max(0.875rem,env(safe-area-inset-top))] sm:px-7">
                    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#5A121A] uppercase">
                      <span>{activeCert.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeCert.tag}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveCert(null)}
                      aria-label="Close certificate lightbox"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1A0708]/35 bg-[#F6EFE6] text-[#1A0708] transition-colors hover:bg-[#1A0708] hover:text-[#F1E9DF]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Scrollable Content */}
                  <div
                    data-lenis-prevent
                    style={{ overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' }}
                    className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7"
                  >
                    <div className="border border-[#BFA062] bg-[#FBF7F2] p-6 md:p-9">
                      <h3 className="font-display text-3xl font-bold italic leading-tight text-[#1A0708]">
                        {activeCert.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-[#4A2B2E]">
                        {activeCert.issuer} &nbsp;·&nbsp; {activeCert.date}
                      </p>

                      <div className="my-5 h-px w-full bg-[#BFA062]/60" />

                      <p className="text-[15px] leading-[1.7] text-[#1A0708]/90">
                        {activeCert.note}
                      </p>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#1A0708]/15 pt-4">
                        <span className="tabular-nums text-[11px] font-medium tracking-[0.14em] text-[#4A2B2E]">
                          {activeCert.credentialId}
                        </span>
                        <a
                          href={activeCert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#5A121A] uppercase hover:underline"
                        >
                          <span>Verify credential</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </SectionArchWrapper>
  );
}
