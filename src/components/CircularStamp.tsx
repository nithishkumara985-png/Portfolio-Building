import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CircularStampProps {
  text?: string;
  variant?: 'dark' | 'light';
  size?: number;
  className?: string;
}

export function CircularStamp({
  text = 'AI · ML · DEV · BENGALURU · ',
  variant = 'dark',
  size = 112,
  className = '',
}: CircularStampProps) {
  const prefersReducedMotion = useReducedMotion();
  const pathId = useId();

  const strokeColor = variant === 'dark' ? 'rgba(241,240,236,0.35)' : 'rgba(17,17,17,0.28)';
  const textColor = variant === 'dark' ? '#F1F0EC' : '#111111';
  const centerFill = variant === 'dark' ? '#111111' : '#F1F0EC';

  return (
    <div
      style={{ width: size, height: size }}
      aria-hidden="true"
      className={`relative select-none pointer-events-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>

        {/* Subtle stamp backing circle */}
        <circle cx="60" cy="60" r="56" fill={centerFill} fillOpacity="0.9" stroke={strokeColor} strokeWidth="1" />
        <circle cx="60" cy="60" r="30" fill="none" stroke={strokeColor} strokeWidth="1" strokeDasharray="3 3" />

        <text
          fill={textColor}
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="2.35"
          fontFamily="Space Grotesk, sans-serif"
          textLength="264"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text.toUpperCase()}
          </textPath>
        </text>
      </motion.svg>

      {/* Fixed center emblem */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="w-2.5 h-2.5 bg-[#FF5733] rotate-45 block" />
      </div>
    </div>
  );
}
