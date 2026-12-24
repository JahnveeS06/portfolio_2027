import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION, IMAGES, SKILL_CATEGORIES } from '../../data/content';
import { ArchImageFrame, RevealHeading, SectionArchWrapper } from '../editorial/EditorialPrimitives';

gsap.registerPlugin(ScrollTrigger);

// Winding road SVG path in 900 x 260 coordinate space:
// Stop I (low left) -> rises toward center -> dips down at Stop II (center-low) -> rises to Stop III (upper right)
const ROAD_PATH = 'M 55 170 C 170 215, 250 110, 445 108 C 610 106, 680 185, 845 135';
const ROAD_NODES = [
  { x: 108, y: 176, label: 'I', placement: 'above' as const },
  { x: 445, y: 108, label: 'II', placement: 'below' as const },
  { x: 785, y: 147, label: 'III', placement: 'above' as const },
];

export function EducationSkillsSection() {
  const roadWrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const pathEl = pathRef.current;
    const progressEl = progressPathRef.current;
    const markerEl = markerRef.current;
    const wrapEl = roadWrapRef.current;
    if (!pathEl || !progressEl || !markerEl || !wrapEl) return;

    const totalLen = pathEl.getTotalLength();
    progressEl.style.strokeDasharray = `${totalLen}`;

    const setAtRatio = (ratio: number) => {
      const clamped = Math.max(0.03, Math.min(0.97, ratio));
      const pt = pathEl.getPointAtLength(totalLen * clamped);
      markerEl.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
      progressEl.style.strokeDashoffset = `${totalLen * (1 - clamped)}`;
    };

    if (prefersReducedMotion) {
      setAtRatio(0.94);
      return;
    }

    setAtRatio(0.08);

    const ctx = gsap.context(() => {
      const proxy = { t: 0.08 };
      gsap.to(proxy, {
        t: 0.94,
        ease: 'none',
        onUpdate: () => setAtRatio(proxy.t),
        scrollTrigger: {
          trigger: wrapEl,
          start: 'top 82%',
          end: 'bottom 38%',
          scrub: 0.65,
        },
      });
    }, roadWrapRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Organize the 8 labelled blocks into 4 compact periodic-table rows for 1366x650 fit
  const rows = [0, 1, 2, 3].map((rowIndex) =>
    SKILL_CATEGORIES.filter((cat) => cat.row === rowIndex)
  );

  return (
    <SectionArchWrapper
      id="education"
      bgClass="cream-section bg-[#F1E9DF] text-[#1A0708] editorial-grain-dark"
      archFill="#F1E9DF"
      zIndexClass="z-20"
      className="py-14 md:py-16"
    >
      {/* Strict contrast: ZERO gold text on cream background */}
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 lg:px-12">
        {/* Compact Top Header */}
        <div className="flex flex-col items-start justify-between gap-2 border-b border-[#1A0708]/15 pb-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5A121A] uppercase">
              Chapter One
            </p>
            <RevealHeading
              className="mt-1 text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] font-bold tracking-[0.02em] text-[#1A0708] uppercase"
              lines={[{ text: 'Education & Skills' }]}
            />
          </div>
          <p className="text-sm font-bold text-[#1A0708] md:text-[15px]">
            Scroll down to trace academic milestones
          </p>
        </div>

        {/* Road placed directly in top area alongside compact arch photo — ZERO wasted gap */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Desktop & Tablet Winding Road with Details ABOVE (Class 10), BELOW (Class 12), ABOVE (B.Tech) */}
          <div ref={roadWrapRef} className="hidden md:block lg:col-span-9">
            <div className="relative h-[430px] w-full">
              {/* Road SVG centered vertically */}
              <svg
                viewBox="0 0 900 260"
                className="pointer-events-none absolute top-1/2 left-0 w-full -translate-y-1/2 overflow-visible"
                aria-hidden="true"
              >
                {/* Faint guide track */}
                <path
                  ref={pathRef}
                  d={ROAD_PATH}
                  fill="none"
                  stroke="#1A0708"
                  strokeOpacity="0.18"
                  strokeWidth="3"
                  strokeDasharray="6 8"
                />
                {/* Active progress line */}
                <path
                  ref={progressPathRef}
                  d={ROAD_PATH}
                  fill="none"
                  stroke="#5A121A"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Static milestone circles I, II, III */}
                {ROAD_NODES.map((node) => (
                  <g key={node.label} transform={`translate(${node.x}, ${node.y})`}>
                    <circle r="15" fill="#F1E9DF" stroke="#1A0708" strokeWidth="2" />
                    <text
                      y="4.5"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="Playfair Display, serif"
                      fontStyle="italic"
                      fill="#1A0708"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}

                {/* Scroll-driven traveling marker */}
                <g ref={markerRef} transform="translate(108, 176)">
                  <circle r="19" fill="#5A121A" fillOpacity="0.18" />
                  <circle r="8.5" fill="#5A121A" stroke="#F1E9DF" strokeWidth="2.5" />
                </g>
              </svg>

              {/* Stop I: Class 10 — ABOVE the road */}
              <motion.article
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55 }}
                className="absolute top-3 left-[1%] w-[30%] max-w-[270px] rounded-[6px] border border-[#1A0708]/20 bg-[#F8F3EC] p-4 shadow-[0_10px_28px_rgba(26,7,8,0.08)]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-xl font-bold italic text-[#5A121A]">
                    {EDUCATION[0].milestone}
                  </span>
                  <span className="tabular-nums text-[11px] font-semibold tracking-[0.1em] text-[#451517]">
                    {EDUCATION[0].year}
                  </span>
                </div>
                <h3 className="mt-1 text-[13px] font-semibold leading-snug text-[#1A0708]">
                  {EDUCATION[0].title}
                </h3>
                <p className="mt-0.5 text-xs text-[#4A2B2E]">{EDUCATION[0].institution}</p>
                <p className="mt-1.5 text-xs font-bold text-[#5A121A]">{EDUCATION[0].score}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#4A2B2E]">
                  {EDUCATION[0].note}
                </p>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-7 left-[34%] h-7 w-px bg-[#5A121A]/50"
                />
              </motion.article>

              {/* Stop II: Class 12 — BELOW the road */}
              <motion.article
                initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="absolute bottom-3 left-1/2 w-[31%] max-w-[280px] -translate-x-1/2 rounded-[6px] border border-[#1A0708]/20 bg-[#F8F3EC] p-4 shadow-[0_10px_28px_rgba(26,7,8,0.08)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-7 left-1/2 h-7 w-px bg-[#5A121A]/50"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-xl font-bold italic text-[#5A121A]">
                    {EDUCATION[1].milestone}
                  </span>
                  <span className="tabular-nums text-[11px] font-semibold tracking-[0.1em] text-[#451517]">
                    {EDUCATION[1].year}
                  </span>
                </div>
                <h3 className="mt-1 text-[13px] font-semibold leading-snug text-[#1A0708]">
                  {EDUCATION[1].title}
                </h3>
                <p className="mt-0.5 text-xs text-[#4A2B2E]">{EDUCATION[1].institution}</p>
                <p className="mt-1.5 text-xs font-bold text-[#5A121A]">{EDUCATION[1].score}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#4A2B2E]">
                  {EDUCATION[1].note}
                </p>
              </motion.article>

              {/* Stop III: B.Tech — ABOVE the road */}
              <motion.article
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="absolute top-3 right-[1%] w-[32%] max-w-[290px] rounded-[6px] border border-[#5A121A]/35 bg-[#F8F3EC] p-4 shadow-[0_10px_28px_rgba(26,7,8,0.1)]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-xl font-bold italic text-[#5A121A]">
                    {EDUCATION[2].milestone}
                  </span>
                  <span className="tabular-nums text-[11px] font-semibold tracking-[0.1em] text-[#451517]">
                    {EDUCATION[2].year}
                  </span>
                </div>
                <h3 className="mt-1 text-[13px] font-semibold leading-snug text-[#1A0708]">
                  {EDUCATION[2].title}
                </h3>
                <p className="mt-0.5 text-xs text-[#4A2B2E]">{EDUCATION[2].institution}</p>
                <p className="mt-1.5 text-xs font-bold text-[#5A121A]">{EDUCATION[2].score}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#4A2B2E]">
                  {EDUCATION[2].note}
                </p>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-7 right-[36%] h-7 w-px bg-[#5A121A]/50"
                />
              </motion.article>
            </div>
          </div>

          {/* Mobile compact education timeline */}
          <div className="space-y-4 md:hidden">
            {EDUCATION.map((item) => (
              <div
                key={item.id}
                className="rounded-[6px] border border-[#1A0708]/20 bg-[#F8F3EC] p-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-xl font-bold italic text-[#5A121A]">
                    {item.milestone}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-[#451517]">
                    {item.year}
                  </span>
                </div>
                <h3 className="mt-1 text-sm font-semibold text-[#1A0708]">{item.title}</h3>
                <p className="text-xs text-[#4A2B2E]">{item.institution}</p>
                <p className="mt-1 text-xs font-bold text-[#5A121A]">{item.score}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A2B2E]">{item.note}</p>
              </div>
            ))}
          </div>

          {/* Compact Arch Study Photo beside the road */}
          <div className="flex justify-center lg:col-span-3 lg:justify-end">
            <div className="w-full max-w-[235px] lg:max-w-[255px]">
              <ArchImageFrame
                src={IMAGES.educationStudy}
                alt="Stack of vintage computer science books and fountain pen on a burgundy study desk"
                containerClassName="aspect-[3/4] w-full"
                parallaxOffset={12}
                frameBorderClass="border-[#1A0708]/25"
              />
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="my-10 h-px w-full bg-[#1A0708]/15" aria-hidden="true" />

        {/* PERIODIC TABLE OF SKILLS — All 37 skills visible at once, zero clicks/hovers/inner scroll */}
        <div id="skills" className="scroll-mt-[72px] pt-1">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-[clamp(1.65rem,2.7vw,2.25rem)] font-bold leading-tight tracking-[0.02em] text-[#1A0708] uppercase">
              Periodic Table <span className="italic font-semibold normal-case">of Skills</span>
            </h3>
            <p className="tabular-nums text-xs font-semibold tracking-[0.14em] text-[#451517] uppercase">
              8 Groups &nbsp;·&nbsp; 37 Elements
            </p>
          </div>

          {/* Desktop & Tablet Compact Periodic Table Layout (fits within 1366x650 below navbar) */}
          <div className="hidden space-y-2.5 lg:block">
            {rows.map((rowGroups, rowIdx) => {
              const totalCols = rowGroups.reduce((sum, g) => sum + g.colSpan, 0);
              let runningCol = 0;

              return (
                <div
                  key={rowIdx}
                  className="grid gap-3"
                  style={{
                    gridTemplateColumns: rowGroups
                      .map((g) => `minmax(0, ${g.colSpan}fr)`)
                      .join(' '),
                  }}
                >
                  {rowGroups.map((group) => {
                    const startCol = runningCol;
                    runningCol += group.colSpan;

                    return (
                      <section
                        key={group.id}
                        aria-label={group.label}
                        className="flex min-w-0 flex-col"
                      >
                        <div className="mb-1 flex items-center justify-between border-b border-[#451517]/25 pb-0.5">
                          <h4 className="text-[11px] font-semibold tracking-[0.13em] text-[#1A0708] uppercase">
                            {group.label}
                          </h4>
                          <span className="tabular-nums text-[10px] font-medium text-[#4A2B2E]">
                            {group.skills.length}
                          </span>
                        </div>

                        <div
                          className="grid flex-1 gap-1.5"
                          style={{
                            gridTemplateColumns: `repeat(${group.skills.length}, minmax(0, 1fr))`,
                          }}
                        >
                          {group.skills.map((skill, sIdx) => {
                            const colPos = startCol + sIdx;
                            const normalizedDiag =
                              rowIdx * 1.45 + (colPos / Math.max(totalCols, 1)) * 4.5;
                            // Diagonal wave finishes strictly under 1.5s (max delay 0.85s + 0.44s = 1.29s)
                            const delay = Math.min(0.85, normalizedDiag * 0.1);

                            return (
                              <motion.div
                                key={skill.number}
                                initial={
                                  prefersReducedMotion
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: 12 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 'some' }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.44,
                                  delay: prefersReducedMotion ? 0 : delay,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                style={{ backgroundColor: group.bg }}
                                className="flex min-h-[90px] flex-col justify-between rounded-[3px] border border-[#BFA062]/65 px-2 py-1.5 text-[#F1E9DF]"
                              >
                                <div className="flex items-start justify-between gap-1 leading-none">
                                  <span className="font-display text-[22px] font-bold leading-none tracking-[0.01em] text-[#F1E9DF]">
                                    {skill.symbol}
                                  </span>
                                  <span className="tabular-nums text-[10px] font-medium text-[#D8CBBB]/85">
                                    {skill.number}
                                  </span>
                                </div>
                                <span className="mt-1.5 text-[12px] font-normal leading-[1.18] text-[#F1E9DF] break-words">
                                  {skill.name}
                                </span>
                              </motion.div>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Mobile & Tablet: Compact 3-column labelled blocks scrolling naturally with the page */}
          <div className="space-y-4 lg:hidden">
            {SKILL_CATEGORIES.map((group, gIdx) => (
              <section key={group.id} aria-label={group.label}>
                <div className="mb-1.5 flex items-center justify-between border-b border-[#451517]/25 pb-1">
                  <h4 className="text-xs font-semibold tracking-[0.14em] text-[#1A0708] uppercase">
                    {group.label}
                  </h4>
                  <span className="tabular-nums text-[11px] font-medium text-[#4A2B2E]">
                    {group.skills.length}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-5">
                  {group.skills.map((skill, sIdx) => {
                    const delay = Math.min(0.85, (gIdx * 0.45 + sIdx * 0.14) * 0.25);
                    return (
                      <motion.div
                        key={skill.number}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 10 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.4,
                          delay: prefersReducedMotion ? 0 : delay,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ backgroundColor: group.bg }}
                        className="flex min-h-[82px] flex-col justify-between rounded-[3px] border border-[#BFA062]/65 p-2 text-[#F1E9DF]"
                      >
                        <div className="flex items-start justify-between gap-1 leading-none">
                          <span className="font-display text-lg font-bold leading-none text-[#F1E9DF]">
                            {skill.symbol}
                          </span>
                          <span className="tabular-nums text-[10px] text-[#D8CBBB]/85">
                            {skill.number}
                          </span>
                        </div>
                        <span className="mt-1.5 text-[12px] font-normal leading-[1.18] text-[#F1E9DF] break-words">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </SectionArchWrapper>
  );
}
