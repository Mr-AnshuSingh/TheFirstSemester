'use client';

import React from 'react';
import Image from 'next/image';
import { useTheme } from './ThemeProvider';

interface BrandLogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

/**
 * Application logo wrapper that adds a custom hand-drawn snow cap and frost
 * highlight onto /logo.svg whenever Winter Look is active (hidden in Paper & print).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 32,
  className = '',
  priority = false,
}) => {
  const { resolvedTheme } = useTheme();
  const isWinter = resolvedTheme === 'winter';

  return (
    <span className="relative inline-flex shrink-0 select-none">
      <Image
        src="/logo.svg"
        alt="The First Semester Logo"
        width={size}
        height={size}
        priority={priority}
        className={className}
      />
      {isWinter && (
        <svg
          aria-hidden="true"
          data-testid="logo-snow-cap"
          viewBox="0 0 64 26"
          fill="none"
          className="logo-snow-cap pointer-events-none absolute -top-[16%] -left-[3%] w-[106%] h-auto z-10 print:hidden"
        >
          {/* Pillowy snowbank contoured along the rounded-top tile of /logo.svg */}
          <path
            d="M 3 16 C 3 9, 9 4.5, 16 5 C 21 5.4, 24 2.5, 31 2.5 C 38 2.5, 42 5.2, 47 4.8 C 54 4.2, 61 9, 61 15.5 C 61 18.2, 58.6 19.6, 56.8 17.6 C 55.3 15.9, 53.5 19.8, 51.6 16.8 C 49.4 13.4, 46.8 14.2, 44.2 14.8 C 40.6 15.6, 38.4 12.2, 34.8 13 C 30.8 13.8, 28.4 16.6, 24.4 14.6 C 21.4 13.1, 18.8 14.8, 15.6 16.2 C 13.2 17.3, 11.4 14.5, 9.2 16.8 C 7.1 19, 3 18.5, 3 16 Z"
            fill="var(--snowcap-fill)"
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Tiny frost sparkle accent */}
          <path
            d="M 48 9.2 L 49 7.2 L 50 9.2 L 52 10.2 L 50 11.2 L 49 13.2 L 48 11.2 L 46 10.2 Z"
            fill="var(--blue)"
            opacity="0.72"
          />
        </svg>
      )}
    </span>
  );
};
