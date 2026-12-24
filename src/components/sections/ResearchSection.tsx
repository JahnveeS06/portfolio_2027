import React, { useState } from 'react';
import { BookOpen, Check, Copy, ExternalLink, MousePointerClick } from 'lucide-react';
import { RESEARCH_PAPER } from '../../data/content';
import {
  ArchImageFrame,
  FillButton,
  RevealHeading,
  SectionArchWrapper,
} from '../editorial/EditorialPrimitives';

export function ResearchSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedDoi, setCopiedDoi] = useState(false);

  const handleCopyDoi = async () => {
    try {
      await navigator.clipboard.writeText(RESEARCH_PAPER.doi);
      setCopiedDoi(true);
      window.setTimeout(() => setCopiedDoi(false), 2000);
    } catch {
      setCopiedDoi(true);
      window.setTimeout(() => setCopiedDoi(false), 2000);
    }
  };

  return (
    <SectionArchWrapper
      id="research"
      bgClass="cream-section bg-[#F1E9DF] text-[#1A0708] editorial-grain-dark"
      archFill="#F1E9DF"
      zIndexClass="z-50"
      className="py-14 md:py-20"
    >
      {/* Strict contrast: NO gold text on cream */}
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-3 border-b border-[#1A0708]/15 pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5A121A] uppercase">
              Chapter Four &nbsp;·&nbsp; Publication
            </p>
            <RevealHeading
              className="mt-1 text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] font-bold tracking-[0.03em] text-[#1A0708] uppercase"
              lines={[{ text: 'Research' }]}
            />
          </div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#5A121A]/50 bg-[#F8F3EC] px-5 py-2 text-sm font-bold text-[#1A0708] md:text-[15px]">
            <MousePointerClick className="h-4 w-4 shrink-0 text-[#5A121A]" />
            <span>Click the journal cover below to open the book &amp; read the paper</span>
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Opening Journal Book */}
          <div className="lg:col-span-8">
            <div className="book-stage relative mx-auto w-full max-w-[760px]">
              {/* Book Container — reveals right interior page + swinging cover on desktop */}
              <div className="relative min-h-[430px] overflow-hidden rounded-[6px] border border-[#1A0708]/25 bg-[#F8F3EC] shadow-[0_24px_64px_rgba(26,7,8,0.16)] md:min-h-[460px]">
                {/* Interior Open Spread (underneath cover) */}
                <div className="grid min-h-[430px] grid-cols-1 md:min-h-[460px] md:grid-cols-12">
                  {/* Left interior spine summary (visible cleanly when open on desktop) */}
                  <div className="hidden flex-col justify-between border-r border-[#1A0708]/15 bg-[#EFE6DA] p-8 md:col-span-4 md:flex">
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.22em] text-[#451517] uppercase">
                        Monograph Details
                      </p>
                      <h4 className="mt-4 font-display text-xl italic leading-snug text-[#1A0708]">
                        {RESEARCH_PAPER.journal}
                      </h4>
                      <p className="mt-2 text-xs text-[#4A2B2E]">
                        {RESEARCH_PAPER.date} &nbsp;·&nbsp; {RESEARCH_PAPER.pages}
                      </p>

                      <div className="my-5 h-px w-12 bg-[#1A0708]/25" />

                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#1A0708] uppercase">
                        Key Findings
                      </p>
                      <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#4A2B2E]">
                        {RESEARCH_PAPER.highlights.map((h, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#5A121A]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="self-start text-[11px] font-medium tracking-[0.18em] text-[#451517] uppercase underline underline-offset-4 hover:text-[#1A0708]"
                    >
                      Close cover
                    </button>
                  </div>

                  {/* Right interior page: Abstract, Authors, DOI, Read paper */}
                  <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.16em] text-[#451517] uppercase">
                        <span>Abstract</span>
                        <button
                          type="button"
                          onClick={() => setIsOpen(false)}
                          className="underline underline-offset-4 md:hidden"
                        >
                          Close cover
                        </button>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-[#1A0708] sm:text-[26px]">
                        {RESEARCH_PAPER.title}
                      </h3>
                      <p className="mt-2 text-sm italic text-[#4A2B2E]">
                        {RESEARCH_PAPER.authors}
                      </p>
                      <p className="mt-1 text-xs text-[#4A2B2E] md:hidden">
                        {RESEARCH_PAPER.journal} · {RESEARCH_PAPER.date}
                      </p>

                      <div className="my-5 h-px w-full bg-[#1A0708]/15" />

                      <p className="text-[14px] leading-[1.8] text-[#1A0708]/90 sm:text-[15px]">
                        {RESEARCH_PAPER.abstract}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#4A2B2E]">
                        <span className="tabular-nums font-medium text-[#1A0708]">
                          DOI: {RESEARCH_PAPER.doi}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyDoi}
                          aria-label="Copy DOI"
                          className="inline-flex items-center gap-1 rounded-full border border-[#1A0708]/25 px-3 py-1 text-[11px] text-[#1A0708] transition-colors hover:bg-[#1A0708] hover:text-[#F1E9DF]"
                        >
                          {copiedDoi ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy DOI</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#1A0708]/15 pt-5">
                      <FillButton
                        variant="ink"
                        href={RESEARCH_PAPER.readUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Read paper</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </FillButton>
                      <span className="text-xs text-[#4A2B2E]">Sample publication record</span>
                    </div>
                  </div>
                </div>

                {/* Hinged Hardcover Journal Front Flap */}
                <div
                  className="book-cover-3d absolute inset-0 z-20 cursor-pointer"
                  style={{
                    transform: isOpen ? 'rotateY(-172deg)' : 'rotateY(0deg)',
                    pointerEvents: isOpen ? 'none' : 'auto',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    aria-expanded={isOpen}
                    className="book-cover-face flex h-full w-full flex-col justify-between bg-[#270B0F] p-8 text-left text-[#F1E9DF] shadow-[inset_14px_0_24px_rgba(0,0,0,0.45)] sm:p-12"
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-[#BFA062]/35 pb-4 text-[11px] tracking-[0.22em] text-[#D8CBBB] uppercase">
                      <span>{RESEARCH_PAPER.eyebrow}</span>
                      <span className="tabular-nums">{RESEARCH_PAPER.date}</span>
                    </div>

                    <div className="my-auto py-8">
                      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#BFA062]/60 text-[#BFA062]">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <h3 className="max-w-xl font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.18] text-[#F1E9DF]">
                        {RESEARCH_PAPER.title}
                      </h3>
                      <p className="mt-5 font-display text-lg italic text-[#D8CBBB]">
                        {RESEARCH_PAPER.authors}
                      </p>
                      <p className="mt-2 text-xs tracking-[0.12em] text-[#D8CBBB]/80">
                        {RESEARCH_PAPER.journal}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#BFA062]/45 pt-4 text-sm font-bold tracking-[0.16em] text-[#F1E9DF] uppercase md:text-[15px]">
                      <span>Click to open journal</span>
                      <span aria-hidden="true">→</span>
                    </div>
                  </button>

                  {/* Inside back cover face (visible during swing) */}
                  <div
                    aria-hidden="true"
                    className="book-cover-back absolute inset-0 bg-[#451517]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Photograph */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-[340px]">
              <ArchImageFrame
                src={RESEARCH_PAPER.photo}
                alt="Open academic monograph with reading glasses on deep wine linen"
                containerClassName="aspect-[3/3.8] w-full"
                parallaxOffset={16}
                frameBorderClass="border-[#1A0708]/25"
              />
            </div>
          </div>
        </div>
      </div>
    </SectionArchWrapper>
  );
}
