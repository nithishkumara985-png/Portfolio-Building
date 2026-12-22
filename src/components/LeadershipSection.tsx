import { motion, useReducedMotion } from 'framer-motion';
import { LEADERSHIP_STORY } from '../data/portfolioData';

export function LeadershipSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-white border-t border-[#D9D7D0] py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Heading + Highlighted Story */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-display uppercase tracking-[0.14em] text-[#FF5733] mb-3">
              05. Leadership &amp; Initiative
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.2rem,4.8vw,4rem)] text-[#111111]">
              More than{' '}
              <span className="font-serif italic font-semibold normal-case">just code.</span>
            </h2>

            <blockquote className="mt-8 p-7 sm:p-8 bg-[#F1F0EC] border border-[#D9D7D0]">
              <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#111111]">
                &ldquo;{LEADERSHIP_STORY.quote}&rdquo;
              </p>
              <footer className="mt-4 text-xs font-display uppercase tracking-[0.1em] text-[#FF5733] font-semibold">
                Blood Donation Initiative · Community Leadership
              </footer>
            </blockquote>
          </motion.div>

          {/* Right: Editorial Trait Matrix */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 lg:pt-12">
            {LEADERSHIP_STORY.highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="pt-5 border-t border-[#111111]"
              >
                <span className="text-[11px] font-display font-semibold tabular-nums text-[#FF5733]">
                  0{idx + 1}
                </span>
                <h3 className="mt-1.5 font-display font-bold text-lg text-[#111111]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]/75">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
