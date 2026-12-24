import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  MousePointerClick,
  X,
} from 'lucide-react';
import { PROJECTS } from '../../data/content';
import {
  EditorialImage,
  ProjectVisualPlate,
  RevealHeading,
  SectionArchWrapper,
} from '../editorial/EditorialPrimitives';

type Project = (typeof PROJECTS)[number];

interface ProjectsSectionProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

export function ProjectsSection({ onModalStateChange }: ProjectsSectionProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const selectedIndex = PROJECTS.findIndex((p) => p.slug === selectedSlug);
  const selectedProject: Project | null = selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  const openProject = useCallback((slug: string) => {
    setSelectedSlug(slug);
    setCopiedLink(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('project', slug);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors in restricted contexts
    }
  }, []);

  const closeProject = useCallback(() => {
    setSelectedSlug(null);
    setCopiedLink(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors in restricted contexts
    }
  }, []);

  const stepProject = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex < 0) return;
      const nextIdx = (selectedIndex + direction + PROJECTS.length) % PROJECTS.length;
      const nextSlug = PROJECTS[nextIdx].slug;
      setSelectedSlug(nextSlug);
      setCopiedLink(false);
      if (modalScrollRef.current) {
        modalScrollRef.current.scrollTop = 0;
      }
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('project', nextSlug);
        window.history.replaceState({}, '', url.toString());
      } catch {
        // Ignore
      }
    },
    [selectedIndex]
  );

  // Open project directly if URL includes ?project=<slug>
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get('project');
      if (slug && PROJECTS.some((p) => p.slug === slug)) {
        setSelectedSlug(slug);
      }
    } catch {
      // Ignore
    }
  }, []);

  // Scroll modal content back to the top whenever the active project changes
  useEffect(() => {
    if (!selectedSlug) return;
    if (modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0;
    }
    const rafId = requestAnimationFrame(() => {
      if (modalScrollRef.current) {
        modalScrollRef.current.scrollTop = 0;
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [selectedSlug]);

  // Notify centralized Lenis/scroll lock controller strictly on open/close transitions
  useEffect(() => {
    const isOpen = Boolean(selectedProject);
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      onModalStateChange?.(true);
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      onModalStateChange?.(false);
    }
  }, [selectedProject, onModalStateChange]);

  useEffect(() => {
    return () => {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        onModalStateChange?.(false);
      }
    };
  }, [onModalStateChange]);

  // Keyboard navigation while modal is open
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
      if (e.key === 'ArrowRight') stepProject(1);
      if (e.key === 'ArrowLeft') stepProject(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject, closeProject, stepProject]);

  const handleCopyShareLink = async () => {
    if (!selectedProject) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('project', selectedProject.slug);
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  return (
    <SectionArchWrapper
      id="projects"
      bgClass="bg-[#270B0F] text-[#F1E9DF] editorial-grain"
      archFill="#270B0F"
      zIndexClass="z-40"
      className="py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-3 border-b border-[#BFA062]/20 pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#BFA062] uppercase">
              Chapter Three &nbsp;·&nbsp; Selected Works
            </p>
            <RevealHeading
              className="mt-1 text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] font-bold tracking-[0.03em] text-[#F1E9DF] uppercase"
              lines={[{ text: 'Projects' }]}
            />
          </div>
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[#F1E9DF] md:text-[15px]">
            <MousePointerClick className="h-4 w-4 shrink-0 text-[#BFA062]" />
            <span>Click any card to open its full case study &amp; architecture diagram</span>
          </p>
        </div>

        {/* 4 Tall Image Cards with Title & Category at Bottom */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => openProject(project.slug)}
              data-cursor="expand"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative aspect-[3/4.35] w-full overflow-hidden rounded-[6px] border border-[#BFA062]/25 text-left transition-colors duration-300 hover:border-[#BFA062]"
            >
              <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                <ProjectVisualPlate
                  plateStyle={project.plateStyle}
                  src={project.image}
                  alt={`${project.title} — ${project.category}`}
                  imgClassName={project.imagePosition}
                />
              </div>

              {/* Measured readability scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0708]/95 via-[#1A0708]/35 to-transparent"
              />

              {/* Subtle index top-left */}
              <span className="tabular-nums absolute top-5 left-5 text-[11px] tracking-[0.22em] text-[#BFA062]">
                {project.index}
              </span>
              <span className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#F1E9DF]/30 text-[#F1E9DF] opacity-80 transition-all duration-300 group-hover:border-[#BFA062] group-hover:bg-[#BFA062] group-hover:text-[#1A0708] group-hover:opacity-100">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>

              {/* Bottom Title & Category */}
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] tracking-[0.2em] text-[#D8CBBB] uppercase">
                  {project.category} &nbsp;·&nbsp; {project.year}
                </p>
                <h3 className="mt-2 font-display text-2xl italic leading-tight text-[#F1E9DF] md:text-[26px]">
                  {project.title}
                </h3>
                <div className="mt-4 h-px w-0 bg-[#BFA062] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Expanded Editorial Case Study Pop-Up Modal — Portaled to document.body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedProject.title} case study`}
                className="fixed inset-0 z-[9000] flex items-center justify-center bg-[#120405]/88 p-0 backdrop-blur-md sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={closeProject}
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex h-[100dvh] w-full flex-col overflow-hidden rounded-none border-0 bg-[#270B0F] shadow-[0_32px_90px_rgba(0,0,0,0.68)] sm:h-auto sm:max-h-[calc(100dvh-48px)] sm:max-w-5xl sm:rounded-[8px] sm:border sm:border-[#BFA062]/45"
                >
                  {/* Fixed Modal Header */}
                  <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#BFA062]/25 bg-[#1A0708]/95 px-5 py-3.5 pt-[max(0.875rem,env(safe-area-inset-top))] md:px-8 md:py-4">
                <div className="flex min-w-0 items-center gap-3 text-xs tracking-[0.18em] text-[#D8CBBB] uppercase">
                  <span className="tabular-nums text-[#BFA062]">
                    {selectedProject.index}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span className="truncate">{selectedProject.category}</span>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#BFA062]/45 px-3.5 text-[11px] tracking-[0.14em] text-[#F1E9DF] uppercase transition-colors hover:border-[#BFA062] hover:bg-[#BFA062]/15"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#BFA062]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Share link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={closeProject}
                    aria-label="Close project modal"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#BFA062]/45 text-[#F1E9DF] transition-colors hover:bg-[#BFA062] hover:text-[#1A0708]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Interior Dossier */}
              <div
                ref={modalScrollRef}
                data-lenis-prevent
                style={{ overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' }}
                className="modal-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-7 md:px-10 md:py-10"
              >
                {/* Hero Band */}
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <p className="text-[11px] tracking-[0.24em] text-[#BFA062] uppercase">
                      Case Study &nbsp;·&nbsp; {selectedProject.year}
                    </p>
                    <h2 className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] italic leading-[1.06] text-[#F1E9DF]">
                      {selectedProject.title}
                    </h2>
                    <p className="mt-4 text-base leading-[1.75] text-[#D8CBBB]">
                      {selectedProject.overview}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#BFA062] bg-[#BFA062] px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#1A0708] uppercase transition-colors hover:bg-[#F1E9DF] hover:border-[#F1E9DF]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#F1E9DF]/45 px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#F1E9DF] uppercase transition-colors hover:bg-[#F1E9DF] hover:text-[#1A0708]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <div className="aspect-[4/3.6] overflow-hidden rounded-[6px] border border-[#BFA062]/30">
                      <ProjectVisualPlate
                        plateStyle={selectedProject.plateStyle}
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        imgClassName={selectedProject.imagePosition}
                      />
                    </div>
                  </div>
                </div>

                {/* Problem & My Role */}
                <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#F1E9DF]/15 pt-10 md:grid-cols-2">
                  <div>
                    <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                      Problem
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.75] text-[#F1E9DF]/90">
                      {selectedProject.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                      My Role
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.75] text-[#F1E9DF]/90">
                      {selectedProject.role}
                    </p>
                  </div>
                </div>

                {/* Architecture Diagram */}
                <div className="mt-12 border-t border-[#F1E9DF]/15 pt-10">
                  <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                    Architecture Diagram
                  </h3>
                  <p className="mt-2 text-sm text-[#D8CBBB]">
                    {selectedProject.architecture.caption}
                  </p>

                  <div className="mt-6 rounded-[6px] border border-[#BFA062]/30 bg-[#1A0708]/75 p-6">
                    <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:justify-between">
                      {selectedProject.architecture.nodes.map((node, i) => (
                        <React.Fragment key={node.id}>
                          <div className="flex-1 rounded-[4px] border border-[#BFA062]/40 bg-[#270B0F] px-4 py-3.5 text-center">
                            <p className="font-display text-base italic text-[#F1E9DF]">
                              {node.title}
                            </p>
                            <p className="mt-1 text-[11px] tracking-[0.06em] text-[#D8CBBB]/85">
                              {node.sub}
                            </p>
                          </div>
                          {i < selectedProject.architecture.nodes.length - 1 && (
                            <div
                              aria-hidden="true"
                              className="flex items-center justify-center text-[#BFA062]"
                            >
                              <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
                            </div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Process & Features */}
                <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#F1E9DF]/15 pt-10 md:grid-cols-2">
                  <div>
                    <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                      Process
                    </h3>
                    <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#F1E9DF]/90">
                      {selectedProject.process.map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="tabular-nums font-display italic text-[#BFA062]">
                            0{i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                      Key Features
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F1E9DF]/90">
                      {selectedProject.features.map((feat, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#BFA062]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Challenges & Tech Stack */}
                <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#F1E9DF]/15 pt-10 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                      Technical Challenges
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.75] text-[#F1E9DF]/90">
                      {selectedProject.challenges}
                    </p>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                      Tech Stack
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#BFA062]/40 px-3.5 py-1.5 text-xs text-[#F1E9DF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Results Strip */}
                <div className="mt-12 border-t border-[#F1E9DF]/15 pt-10">
                  <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                    Results &amp; Impact
                  </h3>
                  <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {selectedProject.results.map((r, i) => (
                      <div key={i} className="border-t border-[#BFA062]/35 pt-4">
                        <p className="tabular-nums font-display text-3xl italic text-[#F1E9DF]">
                          {r.metric}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#D8CBBB]">
                          {r.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Screenshots Gallery */}
                <div className="mt-12 border-t border-[#F1E9DF]/15 pt-10">
                  <h3 className="text-[11px] font-medium tracking-[0.24em] text-[#BFA062] uppercase">
                    Visual Studies &amp; Screenshots
                  </h3>
                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {selectedProject.screenshots.map((shot, i) => (
                      <figure key={i}>
                        <div className="aspect-[16/10] overflow-hidden rounded-[6px] border border-[#BFA062]/25">
                          <EditorialImage src={shot.image} alt={shot.caption} />
                        </div>
                        <figcaption className="mt-2 text-xs text-[#D8CBBB]/85">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>

              {/* Fixed Footer: Previous / Next Project */}
              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#BFA062]/25 bg-[#1A0708]/95 px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] md:px-8 md:py-4">
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#D8CBBB] uppercase transition-colors hover:text-[#BFA062]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="tabular-nums text-[11px] tracking-[0.2em] text-[#D8CBBB]/70">
                  {selectedProject.index} / 0{PROJECTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#D8CBBB] uppercase transition-colors hover:text-[#BFA062]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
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
