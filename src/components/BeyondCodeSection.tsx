import { motion, useReducedMotion } from 'framer-motion';
import { Dumbbell, Compass, Puzzle, Cpu } from 'lucide-react';
import { BEYOND_CODE_ITEMS } from '../data/portfolioData';

function renderPolaroidGraphic(id: string) {
  switch (id) {
    case 'fitness':
      return (
        <div className="w-full h-full bg-[#FF5733] text-white flex flex-col items-center justify-center p-5 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, #FFFFFF 1.5px, transparent 0)',
              backgroundSize: '18px 18px',
            }}
          />
          <Dumbbell className="w-10 h-10 relative stroke-[1.75]" aria-hidden="true" />
          <span className="relative mt-3 font-serif italic text-xl">Consistency</span>
        </div>
      );
    case 'places':
      return (
        <div className="w-full h-full bg-[#111111] text-[#F1F0EC] flex flex-col items-center justify-center p-5 relative overflow-hidden">
          <svg
            viewBox="0 0 180 120"
            className="absolute inset-0 w-full h-full opacity-20"
            aria-hidden="true"
          >
            <path d="M0 95 Q45 45 90 78 T180 42" fill="none" stroke="#FF5733" strokeWidth="2" />
            <circle cx="90" cy="78" r="4" fill="#FF5733" />
          </svg>
          <Compass className="w-10 h-10 relative stroke-[1.75] text-[#FF5733]" aria-hidden="true" />
          <span className="relative mt-3 font-serif italic text-xl">New horizons</span>
        </div>
      );
    case 'puzzles':
      return (
        <div className="w-full h-full bg-[#7138D9] text-white flex flex-col items-center justify-center p-5 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <Puzzle className="w-10 h-10 relative stroke-[1.75]" aria-hidden="true" />
          <span className="relative mt-3 font-serif italic text-xl">Logic &amp; play</span>
        </div>
      );
    case 'learning':
    default:
      return (
        <div className="w-full h-full bg-[#F1F0EC] text-[#111111] border border-[#D9D7D0] flex flex-col items-center justify-center p-5 relative overflow-hidden">
          <Cpu className="w-10 h-10 relative stroke-[1.75] text-[#111111]" aria-hidden="true" />
          <span className="relative mt-3 font-serif italic text-xl">Always curious</span>
        </div>
      );
  }
}

export function BeyondCodeSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-editorial-grid border-t border-[#D9D7D0] py-20 lg:py-24 overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 lg:mb-14">
          <div>
            <p className="text-xs font-display uppercase tracking-[0.14em] text-[#FF5733] mb-3">
              06. Personal Scrapbook
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2rem,4.5vw,3.75rem)] text-[#111111]">
              When I&apos;m not{' '}
              <span className="font-serif italic font-semibold normal-case">coding.</span>
            </h2>
          </div>
          <p className="text-sm text-[#111111]/65 max-w-[38ch]">
            A few habits and interests that keep ideas fresh beyond the terminal.
          </p>
        </div>

        {/* Polaroid-Inspired Collage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-start">
          {BEYOND_CODE_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={prefersReducedMotion ? undefined : { rotate: 0, y: -6 }}
              className={`bg-white p-3.5 pb-6 border border-[#D9D7D0] paper-frame transition-transform duration-300 ${item.rotation} ${
                idx % 2 === 1 ? 'lg:mt-8' : ''
              }`}
            >
              {/* Small tape accent */}
              <div
                aria-hidden="true"
                className="w-14 h-3 bg-[#D9D7D0]/65 mx-auto -mt-5 mb-2 -rotate-1"
              />
              <div className="aspect-[4/3] w-full overflow-hidden">
                {renderPolaroidGraphic(item.id)}
              </div>
              <figcaption className="mt-4 px-1">
                <h3 className="font-display font-bold text-base text-[#111111]">{item.title}</h3>
                <p className="mt-1 font-serif italic text-sm leading-snug text-[#111111]/70">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
