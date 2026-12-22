import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Globe, BarChart3, Cpu } from 'lucide-react';
import { TECH_GROUPS, TechGroup } from '../data/portfolioData';

function getGroupIcon(id: string) {
  switch (id) {
    case 'core-cs':
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    case 'web-dev':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'data-ml':
      return <BarChart3 className="w-5 h-5" aria-hidden="true" />;
    case 'iot':
    default:
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
  }
}

function getGroupClasses(group: TechGroup) {
  switch (group.accent) {
    case 'purple':
      return {
        surface: 'bg-[#111111] text-[#F1F0EC] border-[#111111]',
        index: 'text-[#B794FF]',
        iconBox: 'bg-[#7138D9] text-white',
        divider: 'border-white/15',
        subtext: 'text-[#F1F0EC]/70',
        itemHover: 'hover:bg-white/5 hover:border-[#7138D9]',
        itemDetail: 'text-[#F1F0EC]/60',
      };
    case 'orange':
      return {
        surface: 'bg-[#FF5733] text-white border-[#FF5733]',
        index: 'text-white/85',
        iconBox: 'bg-[#111111] text-white',
        divider: 'border-white/25',
        subtext: 'text-white/85',
        itemHover: 'hover:bg-white/10 hover:border-white',
        itemDetail: 'text-white/80',
      };
    case 'ink':
    default:
      return {
        surface: 'bg-white text-[#111111] border-[#D9D7D0]',
        index: 'text-[#FF5733]',
        iconBox: 'bg-[#F1F0EC] text-[#111111]',
        divider: 'border-[#E5E3DC]',
        subtext: 'text-[#111111]/70',
        itemHover: 'hover:bg-[#F8F7F4] hover:border-[#111111]',
        itemDetail: 'text-[#111111]/60',
      };
  }
}

export function TechStackSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="stack" className="bg-[#F1F0EC] border-t border-[#D9D7D0] py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div>
            <p className="text-xs font-display uppercase tracking-[0.14em] text-[#FF5733] mb-3">
              03. Capabilities
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.2rem,5vw,4.25rem)] text-[#111111]">
              Tools of my{' '}
              <span className="font-serif italic font-semibold normal-case">trade.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#111111]/70 max-w-[44ch]">
            A practical stack spanning core computer science, modern web engineering, data science
            libraries, and embedded IoT prototyping.
          </p>
        </div>

        {/* Four Visually Distinct Skill Groups (zero fake percentages) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TECH_GROUPS.map((group, idx) => {
            const styles = getGroupClasses(group);
            return (
              <motion.article
                key={group.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`border p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${styles.surface}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-current/15">
                    <div>
                      <span
                        className={`block text-[11px] font-display font-semibold uppercase tracking-[0.14em] tabular-nums mb-2 ${styles.index}`}
                      >
                        Group {group.index}
                      </span>
                      <h3 className="font-display font-bold text-2xl tracking-[-0.02em] leading-tight">
                        {group.title}
                      </h3>
                    </div>
                    <div
                      className={`w-11 h-11 shrink-0 flex items-center justify-center ${styles.iconBox}`}
                    >
                      {getGroupIcon(group.id)}
                    </div>
                  </div>

                  <p className={`mt-4 text-sm leading-relaxed ${styles.subtext}`}>
                    {group.subtitle}
                  </p>
                </div>

                <ul className={`mt-7 border-t ${styles.divider}`}>
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 px-2 -mx-2 border-b ${styles.divider} transition-colors duration-200 ${styles.itemHover}`}
                    >
                      <span className="font-display font-semibold text-sm sm:text-[15px]">
                        {item.name}
                      </span>
                      <span className={`text-xs sm:text-[13px] ${styles.itemDetail}`}>
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
