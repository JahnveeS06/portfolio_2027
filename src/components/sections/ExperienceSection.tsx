import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MousePointerClick, X } from 'lucide-react';
import { FORAGE_SIMULATIONS, INTERNSHIPS } from '../../data/content';
import { EditorialImage, RevealHeading, SectionArchWrapper } from '../editorial/EditorialPrimitives';

type ForageItem = (typeof FORAGE_SIMULATIONS)[number];

interface ExperienceSectionProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

export function ExperienceSection({ onModalStateChange }: ExperienceSectionProps) {
  const [fanned, setFanned] = useState(false);
  const [selectedSim, setSelectedSim] = useState<ForageItem | null>(null);
  const wasOpenRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const isOpen = Boolean(selectedSim);
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      onModalStateChange?.(true);
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      onModalStateChange?.(false);
    }
  }, [selectedSim, onModalStateChange]);

  useEffect(() => {
    return () => {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        onModalStateChange?.(false);
      }
    };
  }, [onModalStateChange]);

  useEffect(() => {
    if (!selectedSim) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSim(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedSim]);

  return (
    <SectionArchWrapper
      id="experience"
      bgClass="bg-[#1A0708] text-[#F1E9DF] editorial-grain"
      archFill="#1A0708"
      zIndexClass="z-30"
      className="py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-3 border-b border-[#BFA062]/20 pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#BFA062] uppercase">
              Chapter Two &nbsp;·&nbsp; Internships &amp; Practice
            </p>
            <RevealHeading
              className="mt-1 text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] font-bold tracking-[0.03em] text-[#F1E9DF] uppercase"
              lines={[{ text: 'Experience' }]}
            />
          </div>
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[#F1E9DF] md:text-[15px]">
            <MousePointerClick className="h-4 w-4 shrink-0 text-[#BFA062]" />
            <span>Scroll down for Forage virtual simulations</span>
          </p>
        </div>

        {/* Two alternating image and text blocks for major internships */}
        <div className="mt-10 space-y-14 md:mt-12 md:space-y-16">
          {INTERNSHIPS.map((role, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={role.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#BFA062]/25">
                    <EditorialImage
                      src={role.image}
                      alt={`${role.company} engineering environment`}
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0708]/65 via-transparent to-transparent"
                    />
                    <span className="tabular-nums absolute bottom-4 left-5 text-[11px] tracking-[0.22em] text-[#F1E9DF]/90 uppercase">
                      0{idx + 1} &nbsp;·&nbsp; {role.location}
                    </span>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <p className="tabular-nums text-xs tracking-[0.2em] text-[#BFA062] uppercase">
                    {role.period}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-[#F1E9DF]">
                    {role.role}
                  </h3>
                  <p className="mt-1 font-display text-xl italic text-[#D8CBBB]">
                    {role.company}
                  </p>
                  <p className="mt-5 text-[15px] leading-[1.75] font-light text-[#D8CBBB]">
                    {role.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#F1E9DF]/15 pt-5 text-sm leading-relaxed text-[#F1E9DF]/90">
                    {role.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#BFA062]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-xs tracking-[0.14em] text-[#D8CBBB]/80">
                    {role.stack.join(' · ')}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Hairline Divider */}
        <div className="my-14 h-px w-full bg-[#BFA062]/20" aria-hidden="true" />

        {/* Virtual Job Simulations — Forage Fanned Card Stack */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-2 text-[11px] font-medium tracking-[0.26em] text-[#BFA062] uppercase">
              Forage Certificates &nbsp;·&nbsp; Sample
            </p>
            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.08] text-[#F1E9DF]">
              Virtual Job <span className="italic font-semibold">Simulations</span>
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] font-light text-[#D8CBBB]">
              Self-paced engineering and security case simulations mirroring workflows at global
              financial and consulting teams.
            </p>
            <div className="mt-4 inline-flex items-start gap-2.5 rounded-[6px] border border-[#BFA062]/55 bg-[#270B0F]/85 px-4 py-3 text-sm font-bold leading-relaxed text-[#F1E9DF] md:text-[15px]">
              <MousePointerClick className="mt-1 h-4 w-4 shrink-0 text-[#BFA062]" />
              <span>
                How to view: Hover or click the card stack to fan out, then click any certificate
                card to open it full size.
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFanned((prev) => !prev)}
              className="mt-6 block rounded-full border border-[#BFA062]/65 px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F1E9DF] uppercase transition-colors hover:bg-[#BFA062] hover:text-[#1A0708]"
            >
              {fanned ? 'Stack cards' : 'Click to spread cards'}
            </button>
          </div>

          <div className="lg:col-span-7">
            <div
              onMouseEnter={() => setFanned(true)}
              onMouseLeave={() => setFanned(false)}
              className="relative mx-auto flex min-h-[340px] w-full max-w-[660px] items-center justify-center sm:min-h-[360px]"
            >
              {FORAGE_SIMULATIONS.map((sim, idx) => {
                // Stacked vs fanned geometry
                const offsetIdx = idx - 1; // -1, 0, 1
                const restRotate = offsetIdx * 4.5;
                const restX = offsetIdx * 18;
                const restY = Math.abs(offsetIdx) * 8;

                const fanRotate = offsetIdx * 11;
                const fanX = offsetIdx * 145;
                const fanY = Math.abs(offsetIdx) * 18;

                const isSpread = fanned;

                return (
                  <motion.button
                    key={sim.id}
                    type="button"
                    onClick={() => {
                      if (!fanned) {
                        setFanned(true);
                      } else {
                        setSelectedSim(sim);
                      }
                    }}
                    aria-label={`Open ${sim.issuer} ${sim.title} certificate`}
                    style={{
                      backgroundColor: sim.accent,
                      zIndex: isSpread ? idx + 1 : idx === 1 ? 3 : idx + 1,
                    }}
                    animate={{
                      rotate: prefersReducedMotion ? 0 : isSpread ? fanRotate : restRotate,
                      x: prefersReducedMotion ? offsetIdx * 12 : isSpread ? fanX : restX,
                      y: prefersReducedMotion ? 0 : isSpread ? fanY : restY,
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { y: (isSpread ? fanY : restY) - 18, scale: 1.03 }
                    }
                    transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                    className="group absolute flex h-[280px] w-[225px] flex-col justify-between rounded-[6px] border border-[#BFA062]/55 p-6 text-left shadow-[0_24px_60px_rgba(0,0,0,0.52)] transition-colors hover:border-[#BFA062] sm:h-[300px] sm:w-[245px]"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-[#BFA062]/25 pb-3">
                      <span className="text-[10px] tracking-[0.2em] text-[#BFA062] uppercase">
                        {sim.tag}
                      </span>
                      <span className="tabular-nums text-[10px] tracking-[0.14em] text-[#D8CBBB]/80">
                        0{idx + 1}
                      </span>
                    </div>

                    <div>
                      <p className="text-[11px] tracking-[0.12em] text-[#D8CBBB]/85 uppercase">
                        {sim.issuer}
                      </p>
                      <h4 className="mt-2 font-display text-xl italic leading-snug text-[#F1E9DF]">
                        {sim.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F1E9DF]/15 pt-3 text-[11px] text-[#D8CBBB]/85">
                      <span>{sim.date}</span>
                      <span className="tracking-[0.12em] text-[#BFA062] uppercase group-hover:underline">
                        View
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
            <p className="mt-3 text-center text-sm font-bold tracking-[0.06em] text-[#F1E9DF] lg:hidden">
              Tap once to spread, tap a card to open full size
            </p>
          </div>
        </div>
      </div>

      {/* Full-size Forage Certificate Modal — Portaled to document.body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedSim && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedSim.issuer} certificate`}
                className="fixed inset-0 z-[9000] flex items-center justify-center bg-[#1A0708]/88 p-0 backdrop-blur-md sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSim(null)}
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex h-[100dvh] w-full flex-col overflow-hidden rounded-none border-0 bg-[#270B0F] shadow-2xl sm:h-auto sm:max-h-[calc(100dvh-48px)] sm:max-w-xl sm:rounded-[6px] sm:border sm:border-[#BFA062]"
                >
                  {/* Fixed Header */}
                  <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#BFA062]/25 bg-[#1A0708]/95 px-5 py-3.5 pt-[max(0.875rem,env(safe-area-inset-top))] sm:px-7">
                    <span className="text-[11px] tracking-[0.22em] text-[#BFA062] uppercase">
                      {selectedSim.platform}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedSim(null)}
                      aria-label="Close certificate preview"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#BFA062]/45 text-[#F1E9DF] transition-colors hover:bg-[#BFA062] hover:text-[#1A0708]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Scrollable Body */}
                  <div
                    data-lenis-prevent
                    style={{ overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' }}
                    className="modal-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:p-8"
                  >
                    <div className="border border-[#BFA062]/35 p-6 md:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.22em] text-[#BFA062] uppercase">
                        <span>{selectedSim.issuer}</span>
                        <span>{selectedSim.tag}</span>
                      </div>
                      <h4 className="mt-5 font-display text-3xl italic text-[#F1E9DF]">
                        {selectedSim.title}
                      </h4>
                      <p className="mt-1 text-sm tracking-[0.08em] text-[#D8CBBB]">
                        Issued by {selectedSim.issuer} &nbsp;·&nbsp; {selectedSim.date}
                      </p>

                      <div className="my-6 h-px w-full bg-[#BFA062]/30" />

                      <p className="text-[15px] leading-relaxed text-[#F1E9DF]/90">
                        {selectedSim.summary}
                      </p>

                      <p className="mt-5 text-xs tracking-[0.12em] text-[#D8CBBB]/85">
                        {selectedSim.skills.join(' · ')}
                      </p>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#F1E9DF]/15 pt-5">
                        <span className="tabular-nums text-[11px] tracking-[0.14em] text-[#D8CBBB]/75">
                          ID: {selectedSim.code}
                        </span>
                        <a
                          href={selectedSim.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] text-[#BFA062] uppercase hover:underline"
                        >
                          <span>Verify on Forage</span>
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
