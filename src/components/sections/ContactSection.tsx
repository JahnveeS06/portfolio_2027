import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { IMAGES, PROFILE } from '../../data/content';
import {
  EditorialImage,
  FillButton,
  RevealHeading,
  SectionArchWrapper,
} from '../editorial/EditorialPrimitives';

interface ContactSectionProps {
  onBackToTop: () => void;
}

export function ContactSection({ onBackToTop }: ContactSectionProps) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email, and message before sending.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setStatus('sending');

    // =========================================================================
    // CONNECT FORMSPREE HERE:
    // Replace the simulated timeout below with a real POST request to your
    // Formspree endpoint, e.g.:
    //
    // const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //   body: JSON.stringify(form),
    // });
    // if (!response.ok) {
    //   setError('Unable to send right now. Please try emailing directly.');
    //   setStatus('idle');
    //   return;
    // }
    // =========================================================================

    await new Promise((resolve) => window.setTimeout(resolve, 650));
    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <SectionArchWrapper
      id="contact"
      bgClass="bg-[#451517] text-[#F1E9DF] editorial-grain"
      archFill="#451517"
      zIndexClass="z-[70]"
      className="flex flex-col justify-between pt-14 pb-10 md:pt-20 md:pb-12"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Heading, round avatar + availability, direct details */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#BFA062] uppercase">
              Chapter Six &nbsp;·&nbsp; Contact
            </p>
            <RevealHeading
              className="mt-1 text-[clamp(2.4rem,5vw,4.15rem)] leading-[1.03] font-bold tracking-[0.02em] text-[#F1E9DF] uppercase"
              lines={[
                { text: "Let's Create" },
                { text: 'Something', italic: true },
              ]}
            />

            {/* Small round photo + "Available for opportunities" */}
            <div className="mt-9 flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#BFA062]/70 p-0.5">
                <div className="h-full w-full overflow-hidden rounded-full">
                  <EditorialImage
                    src={IMAGES.heroPortrait}
                    alt={PROFILE.name}
                    imgClassName="object-top"
                  />
                </div>
              </div>
              <div>
                <p className="font-display text-lg italic text-[#F1E9DF]">
                  {PROFILE.availability}
                </p>
                <p className="text-xs tracking-[0.12em] text-[#D8CBBB]">
                  Internships, Graduate Roles &amp; Research
                </p>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="mt-10 space-y-4 border-t border-[#F1E9DF]/20 pt-8 text-sm text-[#F1E9DF]/90">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 transition-colors hover:text-[#BFA062]"
              >
                <Mail className="h-4 w-4 text-[#BFA062]" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 transition-colors hover:text-[#BFA062]"
              >
                <Phone className="h-4 w-4 text-[#BFA062]" />
                <span className="tabular-nums">{PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#BFA062]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#BFA062]/50 px-4 text-[11px] tracking-[0.16em] text-[#F1E9DF] uppercase transition-colors hover:bg-[#BFA062] hover:text-[#1A0708]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#BFA062]/50 px-4 text-[11px] tracking-[0.16em] text-[#F1E9DF] uppercase transition-colors hover:bg-[#BFA062] hover:text-[#1A0708]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right: Editorial Form with Envelope Fold & Fly Away Success State */}
          <div className="lg:col-span-7">
            <div className="relative min-h-[430px] overflow-hidden rounded-[6px] border border-[#BFA062]/35 bg-[#270B0F]/65 p-7 backdrop-blur-sm sm:p-10">
              <AnimatePresence mode="wait">
                {status !== 'sent' ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[11px] tracking-[0.2em] text-[#D8CBBB] uppercase"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="mt-2 w-full border-b border-[#F1E9DF]/30 bg-transparent py-2.5 text-[15px] text-[#F1E9DF] placeholder:text-[#D8CBBB]/45 focus:border-[#BFA062] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] tracking-[0.2em] text-[#D8CBBB] uppercase"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-2 w-full border-b border-[#F1E9DF]/30 bg-transparent py-2.5 text-[15px] text-[#F1E9DF] placeholder:text-[#D8CBBB]/45 focus:border-[#BFA062] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-[11px] tracking-[0.2em] text-[#D8CBBB] uppercase"
                      >
                        Subject (Optional)
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Project inquiry, internship, or research note"
                        className="mt-2 w-full border-b border-[#F1E9DF]/30 bg-transparent py-2.5 text-[15px] text-[#F1E9DF] placeholder:text-[#D8CBBB]/45 focus:border-[#BFA062] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[11px] tracking-[0.2em] text-[#D8CBBB] uppercase"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Write a brief note about what you are building..."
                        className="mt-2 w-full resize-none border-b border-[#F1E9DF]/30 bg-transparent py-2.5 text-[15px] leading-relaxed text-[#F1E9DF] placeholder:text-[#D8CBBB]/45 focus:border-[#BFA062] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs text-[#F1E9DF] underline decoration-[#BFA062] underline-offset-4">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <FillButton type="submit" variant="gold">
                        <span>{status === 'sending' ? 'Sending...' : 'Send message'}</span>
                        <Send className="h-3.5 w-3.5" />
                      </FillButton>
                      <span className="text-sm font-bold tracking-[0.02em] text-[#F1E9DF] md:text-[15px]">
                        Click send to watch the envelope fold &amp; fly (Formspree-ready)
                      </span>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex min-h-[350px] flex-col items-center justify-center py-8 text-center"
                  >
                    {/* Animated Folding & Flying Envelope */}
                    <div className="relative h-40 w-56">
                      <motion.div
                        initial={prefersReducedMotion ? false : { y: 0, x: 0, rotate: 0, scale: 1, opacity: 1 }}
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : {
                                y: [0, 0, -18, -160],
                                x: [0, 0, 14, 150],
                                rotate: [0, 0, -6, -24],
                                scale: [1, 0.98, 0.92, 0.6],
                                opacity: [1, 1, 1, 0],
                              }
                        }
                        transition={{
                          duration: 2.1,
                          times: [0, 0.38, 0.56, 1],
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative mx-auto h-32 w-48"
                        style={{ perspective: 900 }}
                      >
                        {/* Letter sliding inside */}
                        <motion.div
                          initial={prefersReducedMotion ? false : { y: -26, opacity: 1 }}
                          animate={prefersReducedMotion ? undefined : { y: 6, opacity: 0.25 }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-4 top-2 h-20 rounded-[2px] border border-[#1A0708]/15 bg-[#F1E9DF]"
                        />

                        {/* Envelope Body */}
                        <svg
                          viewBox="0 0 200 130"
                          className="relative z-10 h-full w-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.4)]"
                        >
                          <rect
                            x="4"
                            y="14"
                            width="192"
                            height="112"
                            rx="4"
                            fill="#F1E9DF"
                            stroke="#BFA062"
                            strokeWidth="1.5"
                          />
                          <polyline
                            points="4,14 100,76 196,14"
                            fill="none"
                            stroke="#451517"
                            strokeOpacity="0.28"
                            strokeWidth="1.2"
                          />
                          <polyline
                            points="4,126 76,68"
                            fill="none"
                            stroke="#451517"
                            strokeOpacity="0.2"
                            strokeWidth="1"
                          />
                          <polyline
                            points="196,126 124,68"
                            fill="none"
                            stroke="#451517"
                            strokeOpacity="0.2"
                            strokeWidth="1"
                          />
                        </svg>

                        {/* Folding Top Flap */}
                        <motion.svg
                          viewBox="0 0 200 76"
                          initial={prefersReducedMotion ? { rotateX: 0 } : { rotateX: 165 }}
                          animate={{ rotateX: 0 }}
                          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                          className="absolute top-[14px] left-0 z-20 w-full"
                        >
                          <polygon
                            points="4,0 196,0 100,66"
                            fill="#E6DACA"
                            stroke="#BFA062"
                            strokeWidth="1.2"
                          />
                          {/* Wax seal dot */}
                          <circle cx="100" cy="54" r="9" fill="#5A121A" stroke="#BFA062" strokeWidth="1" />
                        </motion.svg>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 1.05 }}
                    >
                      <h3 className="font-display text-3xl italic text-[#F1E9DF]">
                        Note dispatched
                      </h3>
                      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#D8CBBB]">
                        Thank you for reaching out. Your message has been simulated as sent—connect
                        Formspree in ContactSection.tsx to receive live emails.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="mt-7 rounded-full border border-[#BFA062]/55 px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F1E9DF] uppercase transition-colors hover:bg-[#BFA062] hover:text-[#1A0708]"
                      >
                        Send another note
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Footer & Back to top */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-[#F1E9DF]/20 pt-7 sm:flex-row">
          <p className="text-xs tracking-[0.14em] text-[#D8CBBB]/85">
            © 2026 {PROFILE.name} &nbsp;·&nbsp; {PROFILE.location}
          </p>

          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#BFA062]/50 px-5 py-2 text-[11px] font-medium tracking-[0.18em] text-[#F1E9DF] uppercase transition-colors hover:bg-[#BFA062] hover:text-[#1A0708]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>
    </SectionArchWrapper>
  );
}
