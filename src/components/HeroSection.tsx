import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { ProjectArtwork } from './ProjectArtwork';

interface HeroSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  heroReady?: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ onSelectProject, heroReady = true }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [isDeckFanned, setIsDeckFanned] = useState(false);

  // Controls the "emerge from behind portrait -> swing forward to overlap" z-layer handoff
  const [frontLayers, setFrontLayers] = useState({
    resumma: false,
    smartParking: false,
    taskflow: false,
  });

  const sectionRef = useRef<HTMLElement>(null);

  // Pointer-driven 3D parallax values
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.6 });

  // Portrait subtle 3D tilt
  const portraitRotateY = useTransform(smoothX, [-1, 1], [-7, 7]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [6, -6]);
  const portraitShiftX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const portraitShiftY = useTransform(smoothY, [-1, 1], [-6, 6]);

  // Layered card parallax depths
  const resummaParallaxX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const resummaParallaxY = useTransform(smoothY, [-1, 1], [-16, 16]);
  const parkingParallaxX = useTransform(smoothX, [-1, 1], [20, -20]);
  const parkingParallaxY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const taskflowParallaxX = useTransform(smoothX, [-1, 1], [16, -16]);
  const taskflowParallaxY = useTransform(smoothY, [-1, 1], [14, -14]);

  // Scroll-linked dramatic depth drift
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const scrollResummaX = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const scrollResummaRotate = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const scrollParkingX = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const scrollParkingRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const scrollTaskflowY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const scrollStarRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scrollOrangeY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setFrontLayers({ resumma: true, smartParking: true, taskflow: true });
      return;
    }
    if (!heroReady) return;

    const timers = [
      window.setTimeout(() => setFrontLayers((s) => ({ ...s, resumma: true })), 780),
      window.setTimeout(() => setFrontLayers((s) => ({ ...s, smartParking: true })), 960),
      window.setTimeout(() => setFrontLayers((s) => ({ ...s, taskflow: true })), 1140),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [prefersReducedMotion, heroReady]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setIsDeckFanned(false);
  };

  const resummaProject = PROJECTS.find((p) => p.id === 'resumma')!;
  const smartParkingProject = PROJECTS.find((p) => p.id === 'smart-parking')!;
  const taskflowProject = PROJECTS.find((p) => p.id === 'taskflow')!;

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const shouldAnimate = prefersReducedMotion || heroReady;

  const headlineLines = [
    {
      key: 'line-1',
      content: <span className="block">I turn ideas</span>,
    },
    {
      key: 'line-2',
      content: (
        <span className="block mt-1">
          <span className="text-outline-ink">into</span>{' '}
          <span className="relative inline-block font-serif italic font-semibold normal-case tracking-[-0.02em] text-[#FF5733] lg:text-[#111111]">
            intelligent
            {/* Hand-drawn animated ink accent underline */}
            <svg
              viewBox="0 0 280 18"
              fill="none"
              aria-hidden="true"
              className="absolute left-0 -bottom-1 sm:-bottom-2 w-full h-3 sm:h-4 text-[#FF5733] overflow-visible"
            >
              <motion.path
                d="M2 13 C 62 4, 152 16, 276 6"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : shouldAnimate
                    ? { pathLength: 1, opacity: 1 }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={{ duration: 0.9, delay: 0.68, ease: EASE_OUT_EXPO }}
              />
            </svg>
          </span>
        </span>
      ),
    },
    {
      key: 'line-3',
      content: <span className="block mt-1">systems.</span>,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-editorial-grid pt-28 sm:pt-32 lg:pt-36 pb-24 lg:pb-32 overflow-x-clip"
    >
      {/* Subtle geometric registration crosshairs */}
      <Plus
        aria-hidden="true"
        className="hidden lg:block absolute top-28 left-8 w-4 h-4 text-[#111111]/35 stroke-[1.5]"
      />
      <Plus
        aria-hidden="true"
        className="hidden lg:block absolute top-28 right-8 w-4 h-4 text-[#111111]/35 stroke-[1.5]"
      />
      <Plus
        aria-hidden="true"
        className="hidden lg:block absolute bottom-16 left-8 w-4 h-4 text-[#111111]/35 stroke-[1.5]"
      />
      <Plus
        aria-hidden="true"
        className="hidden lg:block absolute bottom-16 right-8 w-4 h-4 text-[#111111]/35 stroke-[1.5]"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 relative">
        {/* Bold vertical orange geometric accent block slamming in from top */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: scrollOrangeY }}
          initial={prefersReducedMotion ? false : { scaleY: 0, opacity: 0.6 }}
          animate={
            prefersReducedMotion
              ? undefined
              : shouldAnimate
              ? { scaleY: 1, opacity: 1 }
              : { scaleY: 0, opacity: 0.6 }
          }
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="hidden md:block absolute top-2 lg:top-0 left-[54%] lg:left-[56%] w-24 lg:w-36 h-[78%] bg-[#FF5733] origin-top z-0"
        />

        {/* Quiet top editorial metadata strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={
            prefersReducedMotion
              ? undefined
              : shouldAnimate
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 12 }
          }
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#D9D7D0] pb-4 mb-10 lg:mb-14 text-xs text-[#111111]/75 font-display tracking-[0.06em] uppercase"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[#111111]">{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.shortIdentity}</span>
          </div>
          <div className="flex items-center gap-x-3">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">/</span>
            <span className="tabular-nums">REVA University · Sem 03</span>
          </div>
        </motion.div>

        {/* Main Asymmetric Editorial Split */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* Left: Oversized Display Headline & Intro */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h1 className="font-display font-bold text-[#111111] uppercase tracking-[-0.04em] leading-[0.94] text-[clamp(2.6rem,6.4vw,5.75rem)]">
              {headlineLines.map((line, i) => (
                <span key={line.key} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? false : { y: '108%', opacity: 0 }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : shouldAnimate
                        ? { y: '0%', opacity: 1 }
                        : { y: '108%', opacity: 0 }
                    }
                    transition={{
                      duration: 0.78,
                      delay: 0.06 + i * 0.11,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    {line.content}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : shouldAnimate
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.65, delay: 0.4, ease: EASE_OUT_EXPO }}
              className="mt-7 max-w-[54ch] text-base sm:text-lg leading-relaxed text-[#111111]/80 font-body"
            >
              Artificial Intelligence and Machine Learning undergraduate exploring the intersection of
              technology, creativity and real-world problem solving.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : shouldAnimate
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.65, delay: 0.52, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => scrollToSection('#work')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#111111] text-white font-display text-xs font-semibold tracking-[0.09em] uppercase hover:bg-[#FF5733] transition-colors cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection('#about')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent text-[#111111] border border-[#111111] font-display text-xs font-semibold tracking-[0.09em] uppercase hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                <span>More About Me</span>
              </MagneticButton>
            </motion.div>

            {/* Scroll indicator + quiet index line */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : shouldAnimate
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.6, delay: 0.68 }}
              className="mt-12 lg:mt-16 flex items-center gap-4 text-xs font-display tracking-[0.08em] uppercase text-[#111111]/65"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="inline-flex items-center gap-2 hover:text-[#FF5733] transition-colors cursor-pointer"
              >
                <motion.span
                  animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex"
                >
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </motion.span>
                <span>Scroll to explore</span>
              </button>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">05 Selected Projects</span>
            </motion.div>
          </div>

          {/* Right: 3D Stage where Cards Erupt from Behind Portrait, Spin & Fan Wider on Hover */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              onMouseEnter={() => {
                if (!prefersReducedMotion) setIsDeckFanned(true);
              }}
              onMouseLeave={() => setIsDeckFanned(false)}
              style={
                prefersReducedMotion
                  ? undefined
                  : { perspective: 1200, y: scrollPortraitY }
              }
              className="relative w-full max-w-[400px] sm:max-w-[420px]"
            >
              {/* Orbiting editorial starburst geometric accent emerging behind top-left */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { rotate: scrollStarRotate }}
                initial={
                  prefersReducedMotion
                    ? false
                    : { scale: 0, opacity: 0, rotate: -180, x: 90, y: 70 }
                }
                animate={
                  prefersReducedMotion
                    ? undefined
                    : shouldAnimate
                    ? { scale: isDeckFanned ? 1.15 : 1, opacity: 1, rotate: 0, x: isDeckFanned ? -14 : 0, y: isDeckFanned ? -10 : 0 }
                    : { scale: 0, opacity: 0, rotate: -180, x: 90, y: 70 }
                }
                transition={{ duration: 0.9, delay: shouldAnimate ? 0.35 : 0, ease: EASE_OUT_EXPO }}
                className="hidden sm:block absolute -top-9 -left-10 w-16 h-16 z-0 pointer-events-none"
              >
                <motion.svg
                  viewBox="0 0 64 64"
                  className="w-full h-full text-[#111111]"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                >
                  <path
                    d="M32 2 L37 22 L54 10 L42 27 L62 32 L42 37 L54 54 L37 42 L32 62 L27 42 L10 54 L22 37 L2 32 L22 27 L10 10 L27 22 Z"
                    fill="currentColor"
                  />
                  <circle cx="32" cy="32" r="5" fill="#FF5733" />
                </motion.svg>
              </motion.div>

              {/* Offset architectural border frame expanding behind portrait */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { opacity: 0, x: 0, y: 0, rotate: 0 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : shouldAnimate
                    ? { opacity: 1, x: isDeckFanned ? 18 : 14, y: isDeckFanned ? 18 : 14, rotate: isDeckFanned ? 2.5 : 1.5 }
                    : { opacity: 0, x: 0, y: 0, rotate: 0 }
                }
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                className="absolute inset-0 border-2 border-[#111111] bg-[#111111]/5 z-0 pointer-events-none"
              />

              {/* Mobile orange block accent */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : shouldAnimate
                    ? { scaleY: 1 }
                    : { scaleY: 0 }
                }
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                className="md:hidden absolute -top-4 -left-4 w-20 h-28 bg-[#FF5733] origin-top z-0"
              />

              {/* Animated radial shockwave ring behind portrait when cards erupt */}
              {!prefersReducedMotion && shouldAnimate && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.55, opacity: 0 }}
                  animate={{ scale: [0.55, 1.32], opacity: [0, 0.4, 0] }}
                  transition={{ duration: 1.15, delay: 0.48, ease: 'easeOut' }}
                  className="hidden sm:block absolute inset-4 rounded-full border-2 border-[#FF5733] z-0 pointer-events-none"
                />
              )}

              {/* === HERO PORTRAIT (stays at z-20 so cards visibly burst out from behind it!) === */}
              <motion.figure
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX: portraitRotateX,
                        rotateY: portraitRotateY,
                        x: portraitShiftX,
                        y: portraitShiftY,
                        transformStyle: 'preserve-3d',
                      }
                }
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.86, y: 28, rotate: -2 }
                }
                animate={
                  prefersReducedMotion
                    ? undefined
                    : shouldAnimate
                    ? { opacity: 1, scale: isDeckFanned ? 1.02 : 1, y: 0, rotate: 0 }
                    : { opacity: 0, scale: 0.86, y: 28, rotate: -2 }
                }
                transition={{ duration: 0.78, delay: shouldAnimate ? 0.1 : 0, ease: EASE_OUT_EXPO }}
                className="relative z-20 bg-white p-2.5 sm:p-3 border border-[#D9D7D0] paper-frame will-change-transform"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#2C3E55]">
                  {portraitFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#111111] text-[#F1F0EC] p-6 text-center">
                      <span className="font-display text-4xl font-bold">{PROFILE.monogram}</span>
                      <span className="mt-2 text-xs text-[#F1F0EC]/70">{PROFILE.name}</span>
                    </div>
                  ) : (
                    <motion.img
                      src={PROFILE.portrait}
                      alt="Portrait of Nithish Kumar A., Artificial Intelligence and Machine Learning undergraduate"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      initial={prefersReducedMotion ? false : { scale: 1.12 }}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : shouldAnimate
                          ? { scale: 1 }
                          : { scale: 1.12 }
                      }
                      transition={{ duration: 1.15, delay: 0.14, ease: EASE_OUT_EXPO }}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between text-[11px] font-display uppercase tracking-[0.06em] text-[#111111]/70">
                  <span>{PROFILE.name}</span>
                  <span>Bengaluru, IN</span>
                </figcaption>
              </motion.figure>

              {/* === FLOATING CARD 1: RESUMMA — Bursts from behind, fans wider on hover === */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: resummaParallaxX,
                        y: resummaParallaxY,
                        zIndex: frontLayers.resumma ? 30 : 10,
                      }
                }
                className="hidden sm:block absolute -left-16 lg:-left-24 bottom-12 w-48 h-30 pointer-events-auto"
              >
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: scrollResummaX, rotate: scrollResummaRotate }
                  }
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          x: isDeckFanned && frontLayers.resumma ? -32 : 0,
                          y: isDeckFanned && frontLayers.resumma ? -14 : 0,
                          rotate: isDeckFanned && frontLayers.resumma ? -10 : 0,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <motion.button
                    type="button"
                    onClick={() => onSelectProject(resummaProject)}
                    aria-label="Open Resumma case study"
                    initial={
                      prefersReducedMotion
                        ? false
                        : {
                            x: 190,
                            y: -140,
                            scale: 0.42,
                            rotate: 38,
                            rotateY: -55,
                            opacity: 0,
                          }
                    }
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : shouldAnimate
                        ? {
                            x: [190, -22, 0],
                            y: [-140, 14, 0],
                            scale: [0.42, 1.07, 1],
                            rotate: [38, -16, -5],
                            rotateY: [-55, 10, 0],
                            opacity: [0, 1, 1],
                          }
                        : {
                            x: 190,
                            y: -140,
                            scale: 0.42,
                            rotate: 38,
                            rotateY: -55,
                            opacity: 0,
                          }
                    }
                    transition={{
                      duration: 1.08,
                      delay: shouldAnimate ? 0.42 : 0,
                      times: [0, 0.62, 1],
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: 0, scale: 1.09, y: -8, transition: { duration: 0.22 } }
                    }
                    className="block w-full h-full text-left paper-frame border-2 border-[#111111] cursor-pointer overflow-hidden shadow-[0_24px_48px_-14px_rgba(17,17,17,0.35)] will-change-transform"
                  >
                    <motion.div
                      className="w-full h-full"
                      animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                      transition={{
                        duration: 5.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 1.6,
                      }}
                    >
                      <ProjectArtwork projectId="resumma" compact />
                    </motion.div>
                  </motion.button>
                </motion.div>
              </motion.div>

              {/* === FLOATING CARD 2: SMART PARKING — Bursts from behind, fans wider on hover === */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: parkingParallaxX,
                        y: parkingParallaxY,
                        zIndex: frontLayers.smartParking ? 30 : 10,
                      }
                }
                className="hidden sm:block absolute -right-10 lg:-right-14 -top-8 w-44 h-28 pointer-events-auto"
              >
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: scrollParkingX, rotate: scrollParkingRotate }
                  }
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          x: isDeckFanned && frontLayers.smartParking ? 32 : 0,
                          y: isDeckFanned && frontLayers.smartParking ? -18 : 0,
                          rotate: isDeckFanned && frontLayers.smartParking ? 11 : 0,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <motion.button
                    type="button"
                    onClick={() => onSelectProject(smartParkingProject)}
                    aria-label="Open Smart Parking case study"
                    initial={
                      prefersReducedMotion
                        ? false
                        : {
                            x: -175,
                            y: 165,
                            scale: 0.4,
                            rotate: -44,
                            rotateY: 60,
                            opacity: 0,
                          }
                    }
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : shouldAnimate
                        ? {
                            x: [-175, 24, 0],
                            y: [165, -16, 0],
                            scale: [0.4, 1.08, 1],
                            rotate: [-44, 18, 6],
                            rotateY: [60, -12, 0],
                            opacity: [0, 1, 1],
                          }
                        : {
                            x: -175,
                            y: 165,
                            scale: 0.4,
                            rotate: -44,
                            rotateY: 60,
                            opacity: 0,
                          }
                    }
                    transition={{
                      duration: 1.12,
                      delay: shouldAnimate ? 0.58 : 0,
                      times: [0, 0.62, 1],
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: 0, scale: 1.09, y: -8, transition: { duration: 0.22 } }
                    }
                    className="block w-full h-full text-left paper-frame border-2 border-[#111111] cursor-pointer overflow-hidden shadow-[0_24px_48px_-14px_rgba(17,17,17,0.35)] will-change-transform"
                  >
                    <motion.div
                      className="w-full h-full"
                      animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
                      transition={{
                        duration: 5.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 1.9,
                      }}
                    >
                      <ProjectArtwork projectId="smart-parking" compact />
                    </motion.div>
                  </motion.button>
                </motion.div>
              </motion.div>

              {/* === FLOATING CARD 3: TASKFLOW — Bursts from behind, fans wider on hover === */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: taskflowParallaxX,
                        y: taskflowParallaxY,
                        zIndex: frontLayers.taskflow ? 30 : 10,
                      }
                }
                className="hidden sm:block absolute -right-12 lg:-right-16 -bottom-10 w-44 h-28 pointer-events-auto"
              >
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: scrollTaskflowY }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          x: isDeckFanned && frontLayers.taskflow ? 28 : 0,
                          y: isDeckFanned && frontLayers.taskflow ? 20 : 0,
                          rotate: isDeckFanned && frontLayers.taskflow ? 10 : 0,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <motion.button
                    type="button"
                    onClick={() => onSelectProject(taskflowProject)}
                    aria-label="Open TaskFlow case study"
                    initial={
                      prefersReducedMotion
                        ? false
                        : {
                            x: -165,
                            y: -155,
                            scale: 0.38,
                            rotate: -52,
                            rotateX: 40,
                            opacity: 0,
                          }
                    }
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : shouldAnimate
                        ? {
                            x: [-165, 22, 0],
                            y: [-155, 16, 0],
                            scale: [0.38, 1.06, 1],
                            rotate: [-52, 16, 7],
                            rotateX: [40, -10, 0],
                            opacity: [0, 1, 1],
                          }
                        : {
                            x: -165,
                            y: -155,
                            scale: 0.38,
                            rotate: -52,
                            rotateX: 40,
                            opacity: 0,
                          }
                    }
                    transition={{
                      duration: 1.15,
                      delay: shouldAnimate ? 0.74 : 0,
                      times: [0, 0.64, 1],
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: 0, scale: 1.09, y: -8, transition: { duration: 0.22 } }
                    }
                    className="block w-full h-full text-left paper-frame border-2 border-[#111111] cursor-pointer overflow-hidden shadow-[0_24px_48px_-14px_rgba(17,17,17,0.32)] will-change-transform"
                  >
                    <motion.div
                      className="w-full h-full"
                      animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                      transition={{
                        duration: 6.1,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 2.2,
                      }}
                    >
                      <ProjectArtwork projectId="taskflow" compact />
                    </motion.div>
                  </motion.button>
                </motion.div>
              </motion.div>

              {/* Mobile fanned project teaser row */}
              <div className="sm:hidden mt-8 grid grid-cols-3 gap-3 relative z-30">
                {[
                  { proj: resummaProject, initRot: -18, endRot: -3, delay: 0.35 },
                  { proj: smartParkingProject, initRot: 12, endRot: 2, delay: 0.48 },
                  { proj: taskflowProject, initRot: 22, endRot: -2, delay: 0.6 },
                ].map(({ proj, initRot, endRot, delay }) => (
                  <motion.button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    aria-label={`Open ${proj.shortTitle} case study`}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { y: -120, scale: 0.4, rotate: initRot, opacity: 0 }
                    }
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : shouldAnimate
                        ? { y: 0, scale: 1, rotate: endRot, opacity: 1 }
                        : { y: -120, scale: 0.4, rotate: initRot, opacity: 0 }
                    }
                    transition={{ duration: 0.9, delay: shouldAnimate ? delay : 0, ease: EASE_OUT_EXPO }}
                    className="aspect-[4/3] overflow-hidden border border-[#111111] paper-frame cursor-pointer"
                  >
                    <ProjectArtwork projectId={proj.id} compact />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
