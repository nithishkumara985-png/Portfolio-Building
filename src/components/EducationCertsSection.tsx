import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, Maximize2, X } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem, PROFILE } from '../data/portfolioData';

export function EducationCertsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedCert]);

  const featuredCert = CERTIFICATIONS.find((c) => Boolean(c.image)) ?? CERTIFICATIONS[0];
  const otherCerts = CERTIFICATIONS.filter((c) => c.id !== featuredCert.id);

  return (
    <section
      id="learning"
      className="bg-editorial-grid border-t border-[#D9D7D0] py-20 lg:py-28 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Heading */}
        <div className="mb-14 lg:mb-16">
          <p className="text-xs font-display uppercase tracking-[0.14em] text-[#FF5733] mb-3">
            04. Credentials
          </p>
          <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.2rem,5vw,4.25rem)] text-[#111111]">
            The learning{' '}
            <span className="font-serif italic font-semibold normal-case">journey.</span>
          </h2>
        </div>

        {/* Education Highlight Band */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="bg-[#111111] text-[#F1F0EC] p-7 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-display uppercase tracking-[0.14em] text-[#FF5733] block mb-2.5">
              Undergraduate Degree
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] leading-tight text-white">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-2 text-base text-[#F1F0EC]/80">
              {PROFILE.education.institution}, {PROFILE.education.location}
            </p>
          </div>
          <div className="lg:text-right shrink-0">
            <span className="font-serif italic text-xl sm:text-2xl text-[#F1F0EC]">
              {PROFILE.education.status}
            </span>
          </div>
        </motion.div>

        {/* Certifications Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Featured Verified Uploaded Certificate (NPTEL / IIT Madras) */}
          <div className="lg:col-span-7" style={{ perspective: 1200 }}>
            <motion.article
              initial={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 36, rotateX: 16, rotateY: -6, scale: 0.95 }
              }
              whileInView={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }
              }
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="bg-white border border-[#D9D7D0] p-5 sm:p-6 paper-frame will-change-transform"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-display uppercase tracking-[0.08em] text-[#111111]/60 mb-4">
                <span className="font-semibold text-[#111111]">Verified Certificate Scan</span>
                <span className="tabular-nums">{featuredCert.date}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(featuredCert)}
                className="group relative block w-full overflow-hidden border border-[#D9D7D0] bg-[#F8F7F4] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#FF5733]"
                aria-label={`View full-size certificate for ${featuredCert.title}`}
              >
                {imgFailed || !featuredCert.image ? (
                  <div className="aspect-[16/11] flex flex-col items-center justify-center p-8 text-center">
                    <Award className="w-8 h-8 text-[#FF5733] mb-3" />
                    <span className="font-display font-semibold text-base text-[#111111]">
                      {featuredCert.title}
                    </span>
                    <span className="text-xs text-[#111111]/60 mt-1">{featuredCert.issuer}</span>
                  </div>
                ) : (
                  <img
                    src={featuredCert.image}
                    alt={featuredCert.imageAlt ?? featuredCert.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  />
                )}

                {/* Subtle diagonal paper-luster sheen sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-[135%] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[linear-gradient(115deg,transparent_25%,rgba(255,255,255,0.48)_50%,transparent_75%)]"
                />

                <div className="absolute bottom-3 right-3 bg-[#111111]/90 text-white px-3 py-1.5 text-[11px] font-display uppercase tracking-[0.08em] inline-flex items-center gap-1.5 group-hover:bg-[#FF5733] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Certificate</span>
                </div>
              </button>

              <div className="mt-5">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111111] tracking-[-0.015em]">
                  {featuredCert.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#111111]/75">{featuredCert.issuer}</p>
                <p className="mt-2.5 text-sm text-[#111111]/75 leading-relaxed">
                  {featuredCert.detail}
                </p>
                {featuredCert.breakdown && (
                  <p className="mt-3 pt-3 border-t border-[#ECEAE4] text-xs text-[#111111]/65 tabular-nums flex flex-wrap gap-x-3 gap-y-1">
                    <span>{featuredCert.breakdown}</span>
                    <span aria-hidden="true">·</span>
                    <span>Roll No: {featuredCert.rollNo}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredCert.credits}</span>
                  </p>
                )}
              </div>
            </motion.article>
          </div>

          {/* Additional Listed Certifications (authentic typographic records — no fake scans) */}
          <div className="lg:col-span-5 divide-y divide-[#D9D7D0] border-y border-[#D9D7D0] bg-white/60">
            {otherCerts.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="p-5 sm:p-6 hover:bg-white transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 text-[11px] font-display uppercase tracking-[0.08em] text-[#7138D9] font-semibold">
                    <span>{cert.code ?? 'Program'}</span>
                    <span aria-hidden="true" className="text-[#111111]/30">
                      ·
                    </span>
                    <span className="text-[#111111]/60 font-medium tabular-nums">{cert.date}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View details for ${cert.title}`}
                    className="text-[#111111]/60 hover:text-[#FF5733] transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="mt-2 font-display font-bold text-lg text-[#111111] leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-[#111111]/75">{cert.issuer}</p>
                <p className="mt-2 text-xs text-[#111111]/60 leading-relaxed">{cert.detail}</p>
              </motion.article>
            ))}

            <div className="p-5 sm:p-6 text-xs text-[#111111]/55 leading-relaxed">
              Only the original NPTEL certificate scan was attached for display. Additional
              completed IBM SkillsBuild and Wadhwani Foundation credentials are listed accurately
              as text records without fabricated certificate graphics.
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-[#111111]/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#F1F0EC] text-[#111111] border border-[#D9D7D0] overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#D9D7D0] bg-white">
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm sm:text-base truncate">
                    {selectedCert.title}
                  </p>
                  <p className="text-xs text-[#111111]/65 truncate">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111111] text-white text-xs font-display uppercase tracking-[0.08em] hover:bg-[#FF5733] transition-colors shrink-0 cursor-pointer"
                  aria-label="Close certificate preview"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-8">
                {selectedCert.image ? (
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.imageAlt ?? selectedCert.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto border border-[#D9D7D0] bg-white"
                  />
                ) : (
                  <div className="bg-white border border-[#D9D7D0] p-8 sm:p-10 text-center">
                    <span className="text-xs font-display uppercase tracking-[0.14em] text-[#7138D9] font-semibold">
                      {selectedCert.code ?? 'Completed Certification'}
                    </span>
                    <h4 className="mt-3 font-display font-bold text-2xl text-[#111111]">
                      {selectedCert.title}
                    </h4>
                    <p className="mt-2 text-base text-[#111111]/75">{selectedCert.issuer}</p>
                    <p className="mt-1 text-sm text-[#111111]/60 tabular-nums">
                      Completed: {selectedCert.date}
                    </p>
                    <p className="mt-5 text-sm text-[#111111]/75 max-w-md mx-auto leading-relaxed">
                      {selectedCert.detail}
                    </p>
                    <p className="mt-6 text-xs text-[#111111]/50">
                      Original certificate scan not attached yet. Available upon request.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
