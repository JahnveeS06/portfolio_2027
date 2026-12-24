import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_SECTIONS } from './data/content';
import { Loader } from './components/layout/Loader';
import { CustomCursor } from './components/layout/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { EducationSkillsSection } from './components/sections/EducationSkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ResearchSection } from './components/sections/ResearchSection';
import { CertificatesSection } from './components/sections/CertificatesSection';
import { ContactSection } from './components/sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState(NAV_SECTIONS[0].id);
  const lenisRef = useRef<Lenis | null>(null);
  const openModalCountRef = useRef(0);
  const savedScrollYRef = useRef(0);

  // Initialize Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scrollspy: update active navbar oval tab continuously while scrolling
  useEffect(() => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    const updateActive = () => {
      // Do not disturb active tab while a modal is open and scroll is locked
      if (openModalCountRef.current > 0) return;

      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) {
        current = ids[ids.length - 1];
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Centralized modal scroll lock: stops Lenis, locks html & body, and restores exact scrollY on close
  const handleModalStateChange = useCallback((isOpen: boolean) => {
    if (isOpen) {
      if (openModalCountRef.current === 0) {
        savedScrollYRef.current = window.scrollY;
        lenisRef.current?.stop();
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
      }
      openModalCountRef.current += 1;
    } else {
      openModalCountRef.current = Math.max(0, openModalCountRef.current - 1);
      if (openModalCountRef.current === 0) {
        const restoreY = savedScrollYRef.current;
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        window.scrollTo({ top: restoreY, behavior: 'auto' });
        if (lenisRef.current) {
          lenisRef.current.start();
          lenisRef.current.scrollTo(restoreY, { immediate: true });
        }
      }
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#1A0708] text-[#F1E9DF]">
      <Loader />
      <CustomCursor />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection onViewProjects={() => handleNavigate('projects')} />
        <EducationSkillsSection />
        <ExperienceSection onModalStateChange={handleModalStateChange} />
        <ProjectsSection onModalStateChange={handleModalStateChange} />
        <ResearchSection />
        <CertificatesSection onModalStateChange={handleModalStateChange} />
        <ContactSection onBackToTop={handleBackToTop} />
      </main>
    </div>
  );
}
