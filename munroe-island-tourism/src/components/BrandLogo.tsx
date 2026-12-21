import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { brochureConfig } from '../config/brochureConfig';

interface BrandLogoProps {
  className?: string;
  loading?: 'eager' | 'lazy';
  /** Enables a gentle floating 3D elevation on featured cover placement */
  interactive3D?: boolean;
}

/**
 * Renders the HD transparent 3D sculpted emerald-and-gold Meadows of Mundro
 * brand logo without GPU 3D-rotation raster blur.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'w-11 h-14',
  loading = 'eager',
  interactive3D = false,
}) => {
  const { logoUrl, name } = brochureConfig.business;
  const [webpFailed, setWebpFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  if (!logoUrl) {
    return (
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 shrink-0 text-[#0E4D3B]"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M4 21C9 24.5 23 24.5 28 21C24.5 26.5 19.5 28 16 28C12.5 28 7.5 26.5 4 21Z"
          fill="currentColor"
        />
        <path
          d="M16 5C13 9 11.5 13 11.5 18.5M16 5C19 9 20.5 13 20.5 18.5M16 5V19"
          stroke="#B48A3E"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const dotIdx = logoUrl.lastIndexOf('.');
  const webpSrc = dotIdx !== -1 ? `${logoUrl.slice(0, dotIdx)}.webp` : logoUrl;
  const activeSrc = webpFailed ? logoUrl : webpSrc;
  const shouldFloat = interactive3D && !prefersReducedMotion;

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
    >
      <motion.span
        animate={shouldFloat ? { y: [0, -4, 0] } : undefined}
        transition={
          shouldFloat
            ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className="block w-full h-full"
      >
        <img
          src={activeSrc}
          alt={`${name} logo`}
          loading={loading}
          decoding="sync"
          fetchPriority={loading === 'eager' ? 'high' : 'auto'}
          onError={() => setWebpFailed(true)}
          className={`w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(14,77,59,0.22)] ${
            webpFailed ? 'invert mix-blend-multiply' : ''
          }`}
        />
      </motion.span>
    </span>
  );
};
