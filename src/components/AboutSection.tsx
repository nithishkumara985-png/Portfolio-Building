import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import { CircularStamp } from './CircularStamp';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="relative bg-[#111111] text-[#F1F0EC] overflow-x-clip">
      {/* Torn-paper edge transition from warm off-white grid into stark black section */}
      <div className="w-full overflow-hidden leading-none bg-editorial-grid" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          className="w-full h-10 sm:h-14 lg:h-[72px] block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,42 L38,28 L76,46 L118,22 L162,38 L210,18 L258,44 L305,26 L354,50 L402,20 L452,36 L508,14 L560,42 L612,24 L668,48 L724,18 L778,38 L830,22 L884,46 L940,16 L996,40 L1054,20 L1110,44 L1164,18 L1220,38 L1278,24 L1334,48 L1390,26 L1440,36 L1440,72 L0,72 Z"
            fill="#111111"
          />
        </svg>
      </div>

      {/* Subtle marquee ribbon echoing editorial portfolio dividers */}
      <div
        aria-hidden="true"
        className="border-y border-white/15 py-3 overflow-hidden select-none text-[11px] font-display uppercase tracking-[0.22em] text-white/55"
      >
        <div className="animate-marquee flex items-center gap-10">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-10 whitespace-nowrap pr-10">
              <span>Artificial Intelligence</span>
              <span className="text-[#FF5733]">✦</span>
              <span>Machine Learning</span>
              <span className="text-[#7138D9]">✦</span>
              <span>Software Development</span>
              <span className="text-[#FF5733]">✦</span>
              <span>Data Science</span>
              <span className="text-[#7138D9]">✦</span>
              <span>IoT Prototyping</span>
              <span className="text-[#FF5733]">✦</span>
              <span>Bengaluru, India</span>
              <span className="text-[#7138D9]">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Two-Column About Layout */}
      <div className="bg-dark-grid py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left Column: Heading, Intro, Statement, Editorial Portrait */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-8"
            >
              <div>
                <p className="text-xs font-display uppercase tracking-[0.14em] text-[#FF5733] mb-3">
                  01. Profile
                </p>
                <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.98] text-[clamp(2.2rem,4.6vw,4rem)] text-white">
                  Behind the{' '}
                  <span className="font-serif italic font-semibold normal-case text-[#F1F0EC]">
                    code.
                  </span>
                </h2>
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#F1F0EC]/85 max-w-[58ch] font-body">
                {PROFILE.summary}
              </p>

              {/* Editorial Portrait Composition */}
              <div className="flex flex-col sm:flex-row gap-6 items-start pt-2">
                <div className="relative w-44 sm:w-48 shrink-0">
                  <div
                    aria-hidden="true"
                    className="absolute -top-2 -left-2 w-full h-full border border-[#FF5733]"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#1e1e1e] group">
                    {imgFailed ? (
                      <div className="w-full h-full flex items-center justify-center text-[#F1F0EC] font-display text-2xl font-bold">
                        {PROFILE.monogram}
                      </div>
                    ) : (
                      <img
                        src={PROFILE.portrait}
                        alt="Nithish Kumar A. monochrome editorial portrait"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover object-top grayscale contrast-110 transition-[filter,transform] duration-500 group-hover:grayscale-0 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <CircularStamp
                    variant="dark"
                    size={92}
                    text="AI · ML · DEV · BENGALURU · "
                    className="hidden sm:block absolute -bottom-8 -right-10 z-20"
                  />
                </div>

                <blockquote className="flex-1 pt-1">
                  <span className="block text-[11px] font-display uppercase tracking-[0.14em] text-[#F1F0EC]/55 mb-2.5">
                    Personal Statement
                  </span>
                  <p className="font-serif italic text-lg sm:text-xl leading-relaxed text-white">
                    &ldquo;{PROFILE.personalStatement}&rdquo;
                  </p>
                  <footer className="mt-3 text-xs font-display uppercase tracking-[0.08em] text-[#FF5733]">
                    — {PROFILE.name}
                  </footer>
                </blockquote>
              </div>
            </motion.div>

            {/* Right Column: Structured Info Rows */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 lg:pt-10 divide-y divide-white/15 border-y border-white/15"
            >
              {/* Education */}
              <div className="py-7">
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5733]">
                    Education
                  </h3>
                  <span className="text-xs text-[#F1F0EC]/60 tabular-nums">
                    {PROFILE.education.status}
                  </span>
                </div>
                <p className="font-display text-xl font-semibold text-white">
                  {PROFILE.education.degree}
                </p>
                <p className="mt-1 text-sm text-[#F1F0EC]/75">
                  {PROFILE.education.institution}, {PROFILE.education.location}
                </p>
              </div>

              {/* Current Learning Focus */}
              <div className="py-7">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#B794FF] mb-3.5">
                  Current Learning Focus
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-base text-[#F1F0EC]/85">
                  {PROFILE.learningFocus.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 bg-[#7138D9] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Interests */}
              <div className="py-7">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5733] mb-3">
                  Technical Interests
                </h3>
                <p className="text-sm sm:text-base text-[#F1F0EC]/85 leading-relaxed">
                  {PROFILE.technicalInterests.join('  ·  ')}
                </p>
              </div>

              {/* Personal Interests */}
              <div className="py-7">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#F1F0EC]/65 mb-3">
                  Personal Interests
                </h3>
                <p className="text-sm sm:text-base text-[#F1F0EC]/85 leading-relaxed">
                  {PROFILE.personalInterests.join('  ·  ')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom jagged transition back to warm off-white */}
      <div className="w-full overflow-hidden leading-none bg-editorial-grid" aria-hidden="true">
        <svg
          viewBox="0 0 1440 48"
          className="w-full h-8 sm:h-10 lg:h-12 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L1440,0 L1440,18 L1380,34 L1320,12 L1255,38 L1190,18 L1120,32 L1050,14 L980,40 L908,16 L840,34 L770,10 L695,36 L625,18 L555,38 L480,14 L410,32 L340,16 L270,38 L200,12 L130,36 L65,16 L0,30 Z"
            fill="#111111"
          />
        </svg>
      </div>
    </section>
  );
}
