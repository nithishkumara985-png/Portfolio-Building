import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  X,
} from 'lucide-react';
import { ProjectItem, PROJECTS } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudyModal({ project, onClose, onSelectProject }: CaseStudyModalProps) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);

  useEffect(() => {
    setActiveMediaIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  const mediaItems = project?.media ?? [];
  const activeMedia = mediaItems[activeMediaIdx] ?? mediaItems[0];

  const handlePrevMedia = () => {
    setActiveMediaIdx((i) => (i - 1 + mediaItems.length) % mediaItems.length);
  };

  const handleNextMedia = () => {
    setActiveMediaIdx((i) => (i + 1) % mediaItems.length);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#111111]/85 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="min-h-screen sm:min-h-0 sm:my-8 max-w-5xl mx-auto bg-[#F1F0EC] text-[#111111] border border-[#D9D7D0]"
          >
            {/* Top Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F1F0EC]/95 backdrop-blur-md border-b border-[#D9D7D0]">
              <div className="flex items-center gap-3 text-xs font-display uppercase tracking-[0.08em] text-[#111111]/70">
                <span className="font-semibold text-[#111111] tabular-nums">
                  Case Study {project.index}
                </span>
                <span aria-hidden="true">/</span>
                <span className="truncate max-w-[180px] sm:max-w-none">
                  {project.categories.join(' · ')}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111111] text-white text-xs font-display uppercase tracking-[0.08em] hover:bg-[#FF5733] transition-colors cursor-pointer"
                aria-label="Close case study"
              >
                <span>Close</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 lg:p-12 space-y-12">
              {/* Header & Meta */}
              <div>
                <h2
                  id="case-study-title"
                  className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.05] text-[#111111]"
                >
                  {project.title}
                </h2>
                <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#111111]/80 max-w-[54ch]">
                  {project.tagline}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 pt-5 border-t border-[#D9D7D0] text-xs font-display uppercase tracking-[0.06em]">
                  <div>
                    <span className="text-[#111111]/50 block mb-0.5">Technologies</span>
                    <span className="text-[#111111] font-medium">
                      {project.technologies.join(' · ')}
                    </span>
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:ml-auto inline-flex items-center gap-2 px-5 py-2.5 bg-[#7138D9] text-white font-semibold hover:bg-[#111111] transition-colors"
                    >
                      <span>Open Live Deployment</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#111111] text-[#111111] font-semibold hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Real Project Media Gallery / Video Player (falls back to ProjectArtwork if no media uploaded) */}
              <figure className="space-y-4">
                {activeMedia ? (
                  <>
                    <div className="relative aspect-[16/9] w-full bg-[#111111] overflow-hidden paper-frame border border-[#D9D7D0] flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        {activeMedia.type === 'video' ? (
                          <motion.video
                            key={activeMedia.src}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            src={activeMedia.src}
                            controls
                            playsInline
                            preload="metadata"
                            aria-label={activeMedia.alt}
                            className="w-full h-full object-contain bg-[#111111]"
                          />
                        ) : (
                          <motion.img
                            key={activeMedia.src}
                            initial={{ opacity: 0, scale: 0.985 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            src={activeMedia.src}
                            alt={activeMedia.alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain bg-[#111111]"
                          />
                        )}
                      </AnimatePresence>

                      {/* Prev / Next arrows for multi-image galleries */}
                      {mediaItems.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={handlePrevMedia}
                            aria-label="Previous screenshot"
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#111111]/85 text-white border border-white/25 inline-flex items-center justify-center hover:bg-[#FF5733] hover:border-[#FF5733] transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMedia}
                            aria-label="Next screenshot"
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#111111]/85 text-white border border-white/25 inline-flex items-center justify-center hover:bg-[#FF5733] hover:border-[#FF5733] transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Caption + slide count */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#111111]/70">
                      <span className="inline-flex items-center gap-2">
                        {activeMedia.type === 'video' && (
                          <Film className="w-3.5 h-3.5 text-[#FF5733]" aria-hidden="true" />
                        )}
                        <span>{activeMedia.caption}</span>
                      </span>
                      {mediaItems.length > 1 && (
                        <span className="font-display tabular-nums uppercase tracking-[0.08em] text-[#111111]/55">
                          0{activeMediaIdx + 1} / 0{mediaItems.length}
                        </span>
                      )}
                    </div>

                    {/* Thumbnail Selector Strip */}
                    {mediaItems.length > 1 && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        {mediaItems.map((item, idx) => {
                          const isSelected = idx === activeMediaIdx;
                          return (
                            <button
                              key={item.src}
                              type="button"
                              onClick={() => setActiveMediaIdx(idx)}
                              aria-label={`View media ${idx + 1}: ${item.caption}`}
                              className={`relative w-24 sm:w-28 aspect-[16/10] overflow-hidden border-2 bg-[#111111] transition-all cursor-pointer ${
                                isSelected
                                  ? 'border-[#FF5733] opacity-100 scale-[1.03]'
                                  : 'border-[#D9D7D0] opacity-65 hover:opacity-100'
                              }`}
                            >
                              {item.type === 'video' ? (
                                <div className="w-full h-full flex items-center justify-center text-white">
                                  <Film className="w-5 h-5 text-[#FF5733]" />
                                </div>
                              ) : (
                                <img
                                  src={item.src}
                                  alt={item.alt}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover object-top"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="aspect-[16/9] w-full overflow-hidden paper-frame border border-[#D9D7D0]">
                    <ProjectArtwork projectId={project.id} />
                  </div>
                )}

                <figcaption className="text-xs text-[#111111]/55 leading-relaxed pt-1">
                  {project.caseStudy.visualNote}
                </figcaption>
              </figure>

              {/* 1. Introduction */}
              <section className="max-w-3xl">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5733] mb-3">
                  01. Project Introduction
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-[#111111]/85">
                  {project.caseStudy.introduction}
                </p>
              </section>

              {/* 2 & 3. Problem / Proposed Solution */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-[#D9D7D0]">
                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]/60 mb-3">
                    02. Problem Statement
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#111111]/85">
                    {project.caseStudy.problemStatement}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#7138D9] mb-3">
                    03. Proposed Solution
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#111111]/85">
                    {project.caseStudy.proposedSolution}
                  </p>
                </div>
              </section>

              {/* 4. Key Features & 5. Development Process */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5733] mb-4">
                    04. Key Features
                  </h3>
                  <ul className="space-y-3 text-sm sm:text-base text-[#111111]/85">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#FF5733] shrink-0"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] mb-4">
                    05. Development Process
                  </h3>
                  <ol className="space-y-3 text-sm sm:text-base text-[#111111]/85">
                    {project.caseStudy.developmentProcess.map((step, i) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="font-display text-xs font-semibold tabular-nums text-[#111111]/45 mt-1 shrink-0">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              {/* 6 & 7. Challenges / Results & Learnings */}
              <section className="bg-[#111111] text-[#F1F0EC] p-6 sm:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5733] mb-4">
                    06. Challenges Faced
                  </h3>
                  <ul className="space-y-3 text-sm sm:text-base text-[#F1F0EC]/85">
                    {project.caseStudy.challengesFaced.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span aria-hidden="true" className="text-[#FF5733] font-bold">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#B794FF] mb-4">
                    07. Results &amp; Learnings
                  </h3>
                  <ul className="space-y-3 text-sm sm:text-base text-[#F1F0EC]/85">
                    {project.caseStudy.resultsAndLearnings.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span aria-hidden="true" className="text-[#B794FF] font-bold">
                          →
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Prev / Next Navigation */}
              {prevProject && nextProject && (
                <div className="pt-6 border-t border-[#D9D7D0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="group inline-flex items-center gap-3 text-left py-2 hover:text-[#FF5733] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-1" />
                    <div>
                      <span className="block text-[10px] font-display uppercase tracking-[0.1em] text-[#111111]/50">
                        Previous
                      </span>
                      <span className="font-display font-semibold text-sm sm:text-base">
                        {prevProject.shortTitle}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="group inline-flex items-center justify-end gap-3 text-right py-2 hover:text-[#FF5733] transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="block text-[10px] font-display uppercase tracking-[0.1em] text-[#111111]/50">
                        Next Project
                      </span>
                      <span className="font-display font-semibold text-sm sm:text-base">
                        {nextProject.shortTitle}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
