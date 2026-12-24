import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { EDUCATION, IMAGES, INTERNSHIPS, PROFILE, PROJECTS } from '../../data/content';
import { ArchImageFrame, FillButton, RevealHeading, SectionArchWrapper } from '../editorial/EditorialPrimitives';

interface HeroSectionProps {
  onViewProjects: () => void;
}

function downloadSampleResume() {
  const resumeHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${PROFILE.name} — Resume</title>
<style>
  body { font-family: Georgia, serif; max-width: 780px; margin: 48px auto; color: #1A0708; line-height: 1.55; padding: 0 24px; }
  h1 { font-size: 32px; margin: 0 0 4px; text-transform: uppercase; letter-spacing: 0.04em; }
  h2 { font-size: 13px; letter-spacing: 0.16em; text-transform: uppercase; border-bottom: 1px solid #BFA062; padding-bottom: 4px; margin-top: 28px; }
  p.meta { font-family: sans-serif; font-size: 13px; color: #4A2B2E; margin: 0 0 18px; }
  ul { margin: 8px 0 0 18px; font-family: sans-serif; font-size: 14px; }
  .item { margin-bottom: 14px; font-family: sans-serif; font-size: 14px; }
</style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <p class="meta">${PROFILE.role} · ${PROFILE.location} · ${PROFILE.email} · ${PROFILE.phone}</p>
  <p>${PROFILE.about}</p>
  <h2>Education</h2>
  ${EDUCATION.map(
    (e) =>
      `<div class="item"><strong>${e.title}</strong> — ${e.institution} (${e.year}) · ${e.score}<br/>${e.note}</div>`
  ).join('')}
  <h2>Experience</h2>
  ${INTERNSHIPS.map(
    (x) =>
      `<div class="item"><strong>${x.role}</strong>, ${x.company} (${x.period})<ul>${x.highlights
        .map((h) => `<li>${h}</li>`)
        .join('')}</ul></div>`
  ).join('')}
  <h2>Selected Projects</h2>
  ${PROJECTS.map(
    (p) =>
      `<div class="item"><strong>${p.title}</strong> (${p.category}, ${p.year}) — ${p.shortCaption}</div>`
  ).join('')}
  <p class="meta" style="margin-top:32px;">Sample portfolio resume generated client-side. Replace src/data/content.js or link your PDF resume file.</p>
</body>
</html>`;

  const blob = new Blob([resumeHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = PROFILE.resumeFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function HeroSection({ onViewProjects }: HeroSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgWordY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 95]
  );

  return (
    <SectionArchWrapper
      id="home"
      isFirst
      bgClass="bg-[#1A0708] text-[#F1E9DF] editorial-grain"
      archFill="#1A0708"
      zIndexClass="z-10"
      className="flex items-center overflow-x-clip pt-20 pb-16 md:pt-24 md:pb-20"
    >
      {/* Huge faint PORTFOLIO background word with gentle scroll parallax */}
      <motion.div
        ref={ref}
        aria-hidden="true"
        style={{ y: bgWordY }}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 select-none items-center justify-center overflow-hidden"
      >
        <span className="font-display text-[20vw] font-semibold leading-none tracking-[0.06em] text-[#F1E9DF]/[0.04] md:text-[17vw]">
          PORTFOLIO
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left: Bold Full Name in ALL CAPS, Role, About, Actions */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mb-4 text-[11px] font-medium tracking-[0.28em] text-[#BFA062] uppercase md:text-xs"
          >
            {PROFILE.role} &nbsp;·&nbsp; {PROFILE.location}
          </motion.p>

          {/* Bold, beautiful ALL CAPS full name — immediate mount reveal so it is never hidden */}
          <RevealHeading
            as="h1"
            immediate
            delay={0.1}
            className="text-[clamp(2.9rem,6.6vw,5.75rem)] leading-[0.98] font-bold tracking-[0.04em] text-[#F1E9DF] uppercase"
            lines={[
              { text: PROFILE.firstName.toUpperCase() },
              {
                text: PROFILE.lastName.toUpperCase(),
                italic: true,
                className: 'text-[#F1E9DF] tracking-[0.06em]',
              },
            ]}
          />

          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="my-5 h-px w-24 origin-left bg-[#BFA062]/80"
            aria-hidden="true"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="max-w-xl text-base leading-[1.7] font-light text-[#D8CBBB] md:text-[17px]"
          >
            {PROFILE.about}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <FillButton variant="gold" onClick={onViewProjects}>
              <span>View projects</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </FillButton>
            <FillButton variant="outline-cream" onClick={downloadSampleResume}>
              <Download className="h-3.5 w-3.5" />
              <span>Download resume</span>
            </FillButton>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#F1E9DF]/15 pt-4 text-xs tracking-[0.14em] text-[#D8CBBB]/85"
          >
            <span>{PROFILE.tagline}</span>
            <span aria-hidden="true" className="text-[#BFA062]">·</span>
            <span>Class of 2026</span>
          </motion.div>
        </div>

        {/* Right: Tall Arch Portrait with soft burgundy glow */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[385px]">
            <ArchImageFrame
              src={IMAGES.heroPortrait}
              alt={`Editorial portrait of ${PROFILE.name}`}
              loading="eager"
              withGlow
              parallaxOffset={18}
              containerClassName="aspect-[3/4] w-full"
              imgClassName="object-top"
              frameBorderClass="border-[#BFA062]/45"
            />
          </div>
        </div>
      </div>
    </SectionArchWrapper>
  );
}
