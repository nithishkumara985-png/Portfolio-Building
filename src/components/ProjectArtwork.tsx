import { useState } from 'react';
import { Film, Image as ImageIcon } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

interface ProjectArtworkProps {
  projectId: string;
  compact?: boolean;
  className?: string;
}

/**
 * Displays actual uploaded screenshots / demo video whenever available,
 * and falls back cleanly to illustrative editorial artwork for projects
 * without uploaded captures (e.g., To-Do List Web Application).
 */
export function ProjectArtwork({ projectId, compact = false, className = '' }: ProjectArtworkProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const project = PROJECTS.find((p) => p.id === projectId);
  const media = project?.media ?? [];
  const primary = media[0];

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  // --- SMART PARKING: Real Auto-Playing Muted Hardware Prototype Video ---
  if (projectId === 'smart-parking' && primary?.type === 'video' && !failedSrcs[primary.src]) {
    return (
      <div className={`relative w-full h-full bg-[#111111] overflow-hidden ${className}`}>
        <video
          src={primary.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={primary.alt}
          onError={() => markFailed(primary.src)}
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-[#111111]/30"
        />
        <div
          className={`pointer-events-none absolute bottom-0 left-0 right-0 flex items-center justify-between text-white ${
            compact ? 'px-2.5 py-1.5 text-[8px]' : 'px-4 py-3 text-[11px]'
          } font-display uppercase tracking-[0.08em]`}
        >
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Film className={compact ? 'w-2.5 h-2.5 text-[#FF5733]' : 'w-3.5 h-3.5 text-[#FF5733]'} />
            <span>{compact ? 'Demo Video' : 'Working Hardware Demo'}</span>
          </span>
          {!compact && <span className="text-white/75">MP4 · Click to watch</span>}
        </div>
      </div>
    );
  }

  // --- IKO: Real Mobile Screen + Launcher Icon Editorial Composition ---
  if (projectId === 'iko' && media.length >= 2 && !failedSrcs[media[0].src]) {
    const screen = media[0];
    const icon = media[1];
    return (
      <div
        className={`relative w-full h-full bg-[#111111] text-white overflow-hidden flex items-center justify-between ${
          compact ? 'p-3 gap-2' : 'p-6 sm:p-8 gap-6'
        } ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, #7138D9 1px, transparent 1px), linear-gradient(to bottom, #7138D9 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative z-10 flex flex-col justify-between h-full min-w-0 flex-1">
          <div className="flex items-center gap-3">
            {!failedSrcs[icon.src] && (
              <img
                src={icon.src}
                alt={icon.alt}
                referrerPolicy="no-referrer"
                onError={() => markFailed(icon.src)}
                className={`${
                  compact ? 'w-8 h-8' : 'w-12 h-12 sm:w-14 sm:h-14'
                } rounded-xl object-cover border border-white/20 shrink-0`}
              />
            )}
            {!compact && (
              <div className="text-[11px] font-display uppercase tracking-[0.1em] text-[#B794FF]">
                Flutter · Dart
              </div>
            )}
          </div>

          <div className="my-auto py-2">
            <div className={`font-display font-bold leading-none ${compact ? 'text-lg' : 'text-3xl sm:text-4xl'}`}>
              IKO
            </div>
            {!compact && (
              <p className="mt-2 font-serif italic text-base text-white/80 leading-snug">
                Gamified life operating system.
              </p>
            )}
          </div>

          {!compact && (
            <div className="inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-[0.08em] text-white/70">
              <ImageIcon className="w-3.5 h-3.5 text-[#FF5733]" />
              <span>2 App Captures</span>
            </div>
          )}
        </div>

        {/* Crisp framed actual mobile onboarding screenshot */}
        <div
          className={`relative z-10 h-full shrink-0 bg-white rounded-[18px] p-1 border-2 border-white/25 paper-frame overflow-hidden ${
            compact ? 'aspect-[9/19]' : 'aspect-[9/19]'
          }`}
        >
          <img
            src={screen.src}
            alt={screen.alt}
            referrerPolicy="no-referrer"
            onError={() => markFailed(screen.src)}
            className="w-full h-full object-cover object-top rounded-[14px]"
          />
        </div>
      </div>
    );
  }

  // --- RESUMMA / TASKFLOW / IPL BOOKING: Real Crisp Screenshots ---
  if (primary?.type === 'image' && !failedSrcs[primary.src]) {
    const isResumma = projectId === 'resumma';
    const isIpl = projectId === 'ipl-booking';
    const bgClass = isResumma ? 'bg-[#12110E]' : isIpl ? 'bg-[#162138]' : 'bg-[#0B1020]';

    return (
      <div className={`relative w-full h-full ${bgClass} overflow-hidden ${className}`}>
        <img
          src={primary.src}
          alt={primary.alt}
          referrerPolicy="no-referrer"
          onError={() => markFailed(primary.src)}
          className="w-full h-full object-cover object-top"
        />

        {/* Subtle bottom contrast scrim only for clean unboxed metadata */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#111111]/85 via-[#111111]/35 to-transparent"
        />
        <div
          className={`pointer-events-none absolute bottom-0 left-0 right-0 flex items-center justify-between text-white font-display uppercase tracking-[0.08em] ${
            compact ? 'px-2.5 py-1.5 text-[8px]' : 'px-4 py-3 text-[11px]'
          }`}
        >
          <span className="truncate font-semibold">{project?.shortTitle}</span>
          {!compact && media.length > 1 && (
            <span className="inline-flex items-center gap-1.5 text-white/80 shrink-0">
              <ImageIcon className="w-3.5 h-3.5 text-[#FF5733]" />
              <span className="tabular-nums">{media.length} Screenshots</span>
            </span>
          )}
          {!compact && media.length === 1 && (
            <span className="text-white/75 shrink-0">App Screenshot</span>
          )}
        </div>
      </div>
    );
  }

  // --- TO-DO APP (no uploaded screenshot yet): Truthfully labeled illustrative editorial artwork ---
  return (
    <div
      className={`relative w-full h-full bg-white text-[#111111] border border-[#D9D7D0] overflow-hidden flex flex-col justify-between ${
        compact ? 'p-3' : 'p-6 md:p-7'
      } ${className}`}
    >
      <div className={`flex items-center justify-between uppercase tracking-wider text-[#111111]/55 ${compact ? 'text-[9px]' : 'text-[11px]'}`}>
        <span>Web App · To-Do List</span>
        {!compact && <span>Illustrative concept</span>}
      </div>

      <div className={`my-auto space-y-2.5 ${compact ? 'py-1' : 'py-4'}`}>
        <div className="border-b-2 border-[#111111] pb-2 flex items-center justify-between text-xs text-[#111111]/50">
          <span>Search tasks...</span>
          <span className="text-[10px] uppercase tracking-wider text-[#111111] font-semibold">
            Pending / Done
          </span>
        </div>
        {[
          { text: 'Build CRUD operations with Supabase', done: true },
          { text: 'Add instant task search filtering', done: true },
          { text: 'Display pending & completed stats', done: false },
        ].map((row) => (
          <div
            key={row.text}
            className="flex items-center gap-3 py-1.5 border-b border-[#ECEAE4] text-xs md:text-sm"
          >
            <span
              className={`w-4 h-4 shrink-0 border flex items-center justify-center text-[10px] ${
                row.done
                  ? 'bg-[#111111] border-[#111111] text-white'
                  : 'border-[#111111]/40'
              }`}
            >
              {row.done ? '✓' : ''}
            </span>
            <span className={row.done ? 'line-through text-[#111111]/45' : 'text-[#111111]'}>
              {row.text}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] font-medium text-[#111111]/65">
        <span>React · JavaScript · Supabase</span>
        <span className="text-[#FF5733]">Responsive</span>
      </div>
    </div>
  );
}
