import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadFormattedResume } from '../utils/resume';
import { MagneticButton } from './MagneticButton';
import { CircularStamp } from './CircularStamp';

export function ContactFooter() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative bg-[#111111] text-[#F1F0EC] overflow-x-clip">
      {/* Subtle jagged transition edge from editorial grid into footer */}
      <div className="w-full overflow-hidden leading-none bg-editorial-grid" aria-hidden="true">
        <svg
          viewBox="0 0 1440 52"
          className="w-full h-8 sm:h-12 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,28 L65,12 L135,34 L210,16 L285,38 L360,14 L440,32 L520,10 L605,34 L690,14 L775,38 L860,18 L945,32 L1030,12 L1115,36 L1200,16 L1285,34 L1370,14 L1440,26 L1440,52 L0,52 Z"
            fill="#111111"
          />
        </svg>
      </div>

      <div className="bg-dark-grid pt-20 lg:pt-28 pb-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Dramatic CTA Headline */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-white/15">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-display uppercase tracking-[0.14em] text-[#FF5733] mb-4">
                07. Let&apos;s Connect
              </p>
              <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.6rem,7.2vw,6.25rem)] text-white">
                <span className="block">Have an idea?</span>
                <span className="block mt-1 font-serif italic font-semibold normal-case text-[#FF5733]">
                  Let&apos;s build it.
                </span>
              </h2>
            </motion.div>

            {/* Rotating Stamp + Large Animated Arrow */}
            <div className="hidden lg:flex items-center gap-6 shrink-0">
              <CircularStamp
                variant="dark"
                size={112}
                text="OPEN TO BUILD · BENGALURU · "
              />
              <motion.a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send an email to Nithish Kumar A."
                animate={prefersReducedMotion ? undefined : { x: [0, 8, 0], y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center justify-center w-28 h-28 border border-white/25 text-white hover:bg-[#FF5733] hover:border-[#FF5733] transition-colors shrink-0"
              >
                <ArrowUpRight className="w-14 h-14 stroke-[1.5]" aria-hidden="true" />
              </motion.a>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-b border-white/15">
            <MagneticButton
              as="a"
              href={`mailto:${PROFILE.email}`}
              className="w-full inline-flex items-center justify-between gap-3 px-6 py-4 bg-[#FF5733] text-white font-display text-xs font-semibold uppercase tracking-[0.09em] hover:bg-white hover:text-[#111111] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send an Email</span>
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-between gap-3 px-6 py-4 bg-white/5 border border-white/20 text-white font-display text-xs font-semibold uppercase tracking-[0.09em] hover:bg-white hover:text-[#111111] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-between gap-3 px-6 py-4 bg-white/5 border border-white/20 text-white font-display text-xs font-semibold uppercase tracking-[0.09em] hover:bg-white hover:text-[#111111] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>Explore GitHub</span>
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              onClick={downloadFormattedResume}
              className="w-full inline-flex items-center justify-between gap-3 px-6 py-4 bg-[#7138D9] text-white font-display text-xs font-semibold uppercase tracking-[0.09em] hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
          </div>

          {/* Direct Contact Info Grid */}
          <div className="py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            <div>
              <span className="block text-[11px] font-display uppercase tracking-[0.12em] text-white/50 mb-2">
                Email
              </span>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-base text-white hover:text-[#FF5733] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 text-[11px] font-display uppercase tracking-[0.08em] text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FF5733]" />
                      <span className="text-[#FF5733]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <span className="block text-[11px] font-display uppercase tracking-[0.12em] text-white/50 mb-2">
                Phone
              </span>
              <a
                href={`tel:+91${PROFILE.phone}`}
                className="inline-flex items-center gap-2 font-display text-base text-white hover:text-[#FF5733] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FF5733]" aria-hidden="true" />
                <span>+91 {PROFILE.phone}</span>
              </a>
            </div>

            <div>
              <span className="block text-[11px] font-display uppercase tracking-[0.12em] text-white/50 mb-2">
                Based In
              </span>
              <p className="font-display text-base text-white">{PROFILE.location}</p>
            </div>
          </div>

          {/* Quiet Footer Bottom Bar + Back To Top */}
          <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
              <span className="font-display font-bold text-white">{PROFILE.monogram}</span>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} {PROFILE.name}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.education.institution}</span>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex items-center gap-2 font-display uppercase tracking-[0.1em] text-white/80 hover:text-[#FF5733] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <span className="w-8 h-8 border border-white/25 inline-flex items-center justify-center group-hover:border-[#FF5733] group-hover:bg-[#FF5733] group-hover:text-white transition-colors">
                <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
