import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionArchWrapperProps {
  id: string;
  bgClass: string;
  archFill: string;
  zIndexClass: string;
  className?: string;
  isFirst?: boolean;
  children: React.ReactNode;
}

/**
 * Each section rises over the previous one with a curved arch top edge
 * that smoothly flattens as the section arrives in the viewport.
 */
export function SectionArchWrapper({
  id,
  bgClass,
  archFill,
  zIndexClass,
  className = '',
  isFirst = false,
  children,
}: SectionArchWrapperProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const archCapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isFirst || prefersReducedMotion) return;
    const sectionEl = sectionRef.current;
    const capEl = archCapRef.current;
    if (!sectionEl || !capEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        capEl,
        { scaleY: 1 },
        {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 98%',
            end: 'top 18%',
            scrub: 0.65,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isFirst, prefersReducedMotion]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative min-h-screen w-full ${bgClass} ${zIndexClass} ${className}`}
    >
      {!isFirst && (
        <div
          ref={archCapRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-[52px] left-0 right-0 h-[54px] origin-bottom overflow-hidden will-change-transform md:-top-[86px] md:h-[88px]"
        >
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="block h-full w-full"
          >
            <path
              d="M0,120 Q720,-42 1440,120 L1440,120 L0,120 Z"
              fill={archFill}
            />
          </svg>
        </div>
      )}
      {children}
    </section>
  );
}

interface RevealHeadingProps {
  lines: Array<{ text: string; italic?: boolean; className?: string }>;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Editorial Playfair Display heading that reveals line by line reliably.
 * Uses immediate mount animation for above-the-fold hero headings and
 * viewport amount="some" so headings are never stuck invisible.
 */
export function RevealHeading({
  lines,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: RevealHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={`font-display ${className}`} style={{ textWrap: 'balance' }}>
      {lines.map((line, i) => {
        const animTarget = { y: '0%', opacity: 1 };
        const initialProps = prefersReducedMotion
          ? animTarget
          : { y: '100%', opacity: 0 };

        return (
          <span key={i} className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className={`block will-change-transform ${line.italic ? 'italic' : ''} ${line.className || ''}`}
              initial={initialProps}
              animate={immediate ? animTarget : undefined}
              whileInView={immediate ? undefined : animTarget}
              viewport={immediate ? undefined : { once: true, amount: 'some' }}
              transition={{
                duration: 0.72,
                delay: delay + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {line.text}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

/**
 * Resilient editorial image with dark burgundy fallback gradient.
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackTitle,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-[#270B0F] via-[#451517] to-[#1A0708] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 rounded-full border border-[#BFA062]/50" />
          <span className="font-display text-sm italic text-[#F1E9DF]/80">
            {fallbackTitle || alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#270B0F] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

interface ArchImageFrameProps {
  src: string;
  alt: string;
  containerClassName?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  parallaxOffset?: number;
  withGlow?: boolean;
  frameBorderClass?: string;
}

/**
 * Arch-shaped editorial photograph frame with upward unveil & gentle parallax.
 */
export function ArchImageFrame({
  src,
  alt,
  containerClassName = '',
  imgClassName = '',
  loading = 'lazy',
  parallaxOffset = 24,
  withGlow = false,
  frameBorderClass = 'border-[#BFA062]/40',
}: ArchImageFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-parallaxOffset, parallaxOffset]
  );

  return (
    <div ref={wrapRef} className={`relative ${containerClassName}`}>
      {withGlow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 -z-10 rounded-full opacity-75 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(90,18,26,0.92) 0%, rgba(69,21,23,0.45) 45%, rgba(26,7,8,0) 72%)',
          }}
        />
      )}
      <motion.div
        className="arch-frame relative h-full w-full overflow-hidden border border-transparent"
        initial={
          prefersReducedMotion
            ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
            : { opacity: 0.4, clipPath: 'inset(14% 0% 0% 0%)' }
        }
        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          style={{ y }}
          className="h-[112%] w-full -translate-y-[6%] will-change-transform"
        >
          <EditorialImage src={src} alt={alt} loading={loading} imgClassName={imgClassName} />
        </motion.div>
      </motion.div>
      {/* Delicate offset hairline arch rule */}
      <div
        aria-hidden="true"
        className={`arch-frame pointer-events-none absolute -inset-2.5 border ${frameBorderClass}`}
      />
    </div>
  );
}

interface FillButtonProps {
  children: React.ReactNode;
  variant?: 'gold' | 'outline-cream' | 'ink' | 'outline-ink';
  onClick?: () => void;
  href?: string;
  download?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

/**
 * Editorial button with crisp sliding background fill on hover.
 */
export function FillButton({
  children,
  variant = 'gold',
  onClick,
  href,
  download,
  type = 'button',
  className = '',
  target,
  rel,
  ariaLabel,
}: FillButtonProps) {
  const styles = {
    gold: {
      base: 'border-[#BFA062] text-[#1A0708] bg-[#BFA062]',
      fill: 'bg-[#F1E9DF]',
      hoverText: 'group-hover:text-[#1A0708]',
    },
    'outline-cream': {
      base: 'border-[#F1E9DF]/55 text-[#F1E9DF] bg-transparent',
      fill: 'bg-[#F1E9DF]',
      hoverText: 'group-hover:text-[#1A0708]',
    },
    ink: {
      base: 'border-[#1A0708] text-[#F1E9DF] bg-[#1A0708]',
      fill: 'bg-[#5A121A]',
      hoverText: 'group-hover:text-[#F1E9DF]',
    },
    'outline-ink': {
      base: 'border-[#1A0708]/55 text-[#1A0708] bg-transparent',
      fill: 'bg-[#1A0708]',
      hoverText: 'group-hover:text-[#F1E9DF]',
    },
  }[variant];

  const common = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border px-7 py-3 text-xs font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors duration-300 ${styles.base} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 ${styles.fill}`}
      />
      <span className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-300 ${styles.hoverText}`}>
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        className={common}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={common}>
      {inner}
    </button>
  );
}

/**
 * Bespoke dark burgundy architectural plates for projects without standalone photographs.
 */
export function ProjectVisualPlate({
  plateStyle,
  src,
  alt,
  imgClassName = '',
}: {
  plateStyle: string;
  src: string;
  alt: string;
  imgClassName?: string;
}) {
  if (plateStyle === 'photo' && src) {
    return <EditorialImage src={src} alt={alt} imgClassName={imgClassName} />;
  }

  if (plateStyle === 'topography') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#2E0A0E] via-[#451517] to-[#1A0708]"
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 400 560" className="h-full w-full opacity-80" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="monsoonGlow" cx="50%" cy="42%" r="55%">
              <stop offset="0%" stopColor="#BFA062" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#5A121A" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#1A0708" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="560" fill="url(#monsoonGlow)" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <path
              key={i}
              d={`M ${-20 + i * 10} ${110 + i * 36} Q 140 ${70 + i * 28}, 220 ${190 + i * 22} T 430 ${150 + i * 34}`}
              fill="none"
              stroke="#BFA062"
              strokeOpacity={0.18 + (i % 3) * 0.14}
              strokeWidth={i === 3 ? 1.5 : 0.85}
            />
          ))}
          {/* Transit corridor nodes */}
          {[
            [92, 180],
            [180, 240],
            [260, 198],
            [312, 290],
            [205, 345],
            [122, 300],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={idx === 1 ? 11 : 6} fill="none" stroke="#BFA062" strokeOpacity="0.55" strokeWidth="1" />
              <circle cx={cx} cy={cy} r={2.8} fill="#F1E9DF" />
            </g>
          ))}
          <polyline
            points="92,180 180,240 260,198 312,290 205,345 122,300 180,240"
            fill="none"
            stroke="#F1E9DF"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle cx="200" cy="230" r="142" fill="none" stroke="#BFA062" strokeOpacity="0.2" strokeWidth="0.8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A0708] via-[#5A121A] to-[#270B0F]"
      role="img"
      aria-label={alt}
    >
      <svg viewBox="0 0 400 560" className="h-full w-full opacity-85" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="atelierGlow" cx="50%" cy="40%" r="52%">
            <stop offset="0%" stopColor="#BFA062" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#451517" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#1A0708" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="560" fill="url(#atelierGlow)" />
        {/* Fine architectural arches & astrolabe rings */}
        <path
          d="M 85 450 L 85 200 A 115 115 0 0 1 315 200 L 315 450"
          fill="none"
          stroke="#BFA062"
          strokeOpacity="0.48"
          strokeWidth="1"
        />
        <path
          d="M 118 450 L 118 210 A 82 82 0 0 1 282 210 L 282 450"
          fill="none"
          stroke="#F1E9DF"
          strokeOpacity="0.26"
          strokeWidth="0.85"
        />
        <circle cx="200" cy="215" r="145" fill="none" stroke="#BFA062" strokeOpacity="0.22" strokeWidth="0.7" />
        <circle cx="200" cy="215" r="105" fill="none" stroke="#BFA062" strokeOpacity="0.32" strokeDasharray="2 6" strokeWidth="0.9" />
        <line x1="60" y1="215" x2="340" y2="215" stroke="#BFA062" strokeOpacity="0.24" strokeWidth="0.7" />
        <line x1="200" y1="42" x2="200" y2="430" stroke="#BFA062" strokeOpacity="0.24" strokeWidth="0.7" />
        <text
          x="200"
          y="256"
          textAnchor="middle"
          fill="#F1E9DF"
          fillOpacity="0.9"
          fontSize="118"
          fontFamily="Playfair Display, Georgia, serif"
          fontStyle="italic"
        >
          Aa
        </text>
      </svg>
    </div>
  );
}
