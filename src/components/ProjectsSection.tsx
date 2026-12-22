import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const prefersReducedMotion = useReducedMotion();

  const counts = useMemo(() => {
    const map: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      'AI / ML': 0,
      'Web Development': 0,
      'Data Science': 0,
      IoT: 0,
      Applications: 0,
    };
    for (const project of PROJECTS) {
      for (const cat of project.categories) {
        map[cat] = (map[cat] ?? 0) + 1;
      }
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const getLayoutSpan = (projectId: string, _index: number, isAll: boolean) => {
    if (!isAll) return 'md:col-span-6';
    switch (projectId) {
      case 'resumma':
        return 'lg:col-span-7';
      case 'taskflow':
        return 'lg:col-span-5 lg:mt-14';
      case 'iko':
        return 'lg:col-span-5';
      case 'smart-parking':
        return 'lg:col-span-7 lg:-mt-6';
      case 'ipl-booking':
      default:
        return 'lg:col-span-8 lg:col-start-3 lg:mt-6';
    }
  };

  const getAspectClass = (projectId: string, isAll: boolean) => {
    if (!isAll) return 'aspect-[16/10]';
    switch (projectId) {
      case 'resumma':
        return 'aspect-[16/10]';
      case 'taskflow':
        return 'aspect-[4/3]';
      case 'iko':
        return 'aspect-[4/3]';
      case 'smart-parking':
        return 'aspect-[16/9]';
      case 'ipl-booking':
        return 'aspect-[16/9]';
      default:
        return 'aspect-[16/10]';
    }
  };

  return (
    <section id="work" className="bg-editorial-grid py-20 lg:py-28 overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Section Header + Halvo-inspired Filter Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-20 border-b border-[#D9D7D0] pb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-display uppercase tracking-[0.14em] text-[#FF5733] mb-3">
              02. Selected Work
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.4rem,5.2vw,4.5rem)] text-[#111111]">
              Ideas made{' '}
              <span className="font-serif italic font-semibold normal-case text-[#111111]">
                real.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#111111]/75 max-w-[54ch] font-body">
              A collection of projects, experiments and applications built through curiosity and
              problem-solving.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="lg:col-span-5 flex flex-wrap lg:justify-end gap-x-4 gap-y-2"
          >
            {PROJECT_FILTERS.map((category) => {
              const isActive = activeFilter === category;
              const isPurple = category === 'AI / ML' || category === 'Data Science';
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`relative px-3 py-1.5 text-xs font-display font-medium uppercase tracking-[0.07em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 z-0 ${
                        isPurple ? 'bg-[#7138D9]' : 'bg-[#111111]'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <sup
                    className={`relative z-10 ml-1 text-[9px] tabular-nums ${
                      isActive ? 'text-white/80' : 'text-[#111111]/45'
                    }`}
                  >
                    {counts[category]}
                  </sup>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Project Gallery */}
        <AnimatePresence mode="wait">
          {filteredProjects.length === 0 ? (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="py-16 px-6 sm:px-10 bg-white border border-[#D9D7D0] text-center max-w-2xl mx-auto"
            >
              <p className="text-xs font-display uppercase tracking-[0.14em] text-[#7138D9] mb-3">
                Data Science Track
              </p>
              <h3 className="font-display text-2xl font-bold text-[#111111]">
                Standalone Data Science projects are in progress.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                My current Data Science foundation is documented through my IBM SkillsBuild
                certifications in Python, Data Analysis, and Data Visualization — and research paper
                comprehension in Resumma under AI / ML.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href="#learning"
                  className="px-5 py-2.5 bg-[#7138D9] text-white font-display text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#5b29b8] transition-colors"
                >
                  View Certifications
                </a>
                <button
                  type="button"
                  onClick={() => setActiveFilter('All')}
                  className="px-5 py-2.5 border border-[#111111] text-[#111111] font-display text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  Show All Projects
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-10 items-start"
            >
              {filteredProjects.map((project, idx) => {
                const isAll = activeFilter === 'All';
                const accentColor =
                  project.accent === 'purple'
                    ? 'text-[#7138D9]'
                    : project.accent === 'orange'
                    ? 'text-[#FF5733]'
                    : 'text-[#111111]';

                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col ${getLayoutSpan(project.id, idx, isAll)}`}
                  >
                    {/* Project Index + Name FIRST */}
                    <div className="mb-4 flex flex-col">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-display uppercase tracking-[0.08em] text-[#111111]/60">
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold tabular-nums ${accentColor}`}>
                            {project.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.categories.join(' / ')}</span>
                        </div>
                        {project.featured && (
                          <span className="text-[#7138D9] font-semibold">Featured Project</span>
                        )}
                      </div>

                      <div className="mt-1.5 flex items-start justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left cursor-pointer"
                        >
                          <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-[26px] tracking-[-0.02em] leading-tight text-[#111111] transition-transform duration-300 group-hover:translate-x-1.5">
                            {project.title}
                          </h3>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Open ${project.shortTitle} details`}
                          className="mt-1 shrink-0 w-9 h-9 inline-flex items-center justify-center border border-[#111111]/25 text-[#111111] group-hover:bg-[#111111] group-hover:text-white group-hover:border-[#111111] transition-colors cursor-pointer"
                        >
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    {/* Project Image / Demo Video SECOND */}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className={`relative w-full text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#FF5733] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isAll
                          ? project.rotationClass === '-rotate-1'
                            ? 'lg:-rotate-1'
                            : project.rotationClass === 'rotate-1'
                            ? 'lg:rotate-1'
                            : project.rotationClass === '-rotate-2'
                            ? 'lg:-rotate-2'
                            : 'lg:rotate-2'
                          : ''
                      } group-hover:rotate-0 group-hover:-translate-y-1`}
                      aria-label={`Read case study for ${project.title}`}
                    >
                      <div
                        className={`relative w-full overflow-hidden paper-frame ${getAspectClass(
                          project.id,
                          isAll
                        )}`}
                      >
                        <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
                          <ProjectArtwork projectId={project.id} />
                        </div>

                        {/* Subtle hover label */}
                        <div className="pointer-events-none absolute top-4 right-4 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-[#111111] text-white px-3 py-1.5 text-[10px] font-display font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-1.5">
                          <span>View Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                      </div>
                    </button>

                    {/* Description + Tech stack line below image */}
                    <div className="mt-4 flex flex-col">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#111111]/75 max-w-[60ch]">
                        {project.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[#D9D7D0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#111111]/65 font-display">
                        <span>{project.technologies.join('  ·  ')}</span>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.06em] text-[#7138D9] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
