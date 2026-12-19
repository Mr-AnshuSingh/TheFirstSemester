'use client';

import React from 'react';
import { ResolvedTheme, TransitionPhase } from './ThemeProvider';

interface WinterTransitionOverlayProps {
  phase: TransitionPhase;
  targetTheme: ResolvedTheme | null;
}

const GRID_COLS = 8;
const GRID_ROWS = 6;

const PIXEL_CELLS = Array.from({ length: GRID_COLS * GRID_ROWS }, (_, idx) => {
  const row = Math.floor(idx / GRID_COLS);
  const col = idx % GRID_COLS;
  // Deterministic diagonal-wave stagger inspired by React Bits PixelTransition
  const diag = row + col;
  const jitter = ((idx * 17) % 5) * 14;
  return {
    idx,
    row,
    col,
    inDelayMs: diag * 22 + jitter,
    outDelayMs: (GRID_COLS + GRID_ROWS - diag) * 20 + jitter,
  };
});

const SHARDS = [
  { clip: 'polygon(0% 0%, 44% 0%, 36% 38%, 6% 46%)', tx: '-26vw', ty: '-22vh', rot: '-24deg', delay: '0ms' },
  { clip: 'polygon(44% 0%, 100% 0%, 92% 40%, 54% 34%)', tx: '24vw', ty: '-26vh', rot: '22deg', delay: '25ms' },
  { clip: 'polygon(6% 46%, 48% 36%, 42% 72%, 0% 82%)', tx: '-32vw', ty: '12vh', rot: '-18deg', delay: '35ms' },
  { clip: 'polygon(52% 34%, 94% 38%, 100% 78%, 56% 70%)', tx: '30vw', ty: '10vh', rot: '20deg', delay: '15ms' },
  { clip: 'polygon(0% 82%, 44% 70%, 38% 100%, 0% 100%)', tx: '-20vw', ty: '34vh', rot: '-28deg', delay: '45ms' },
  { clip: 'polygon(56% 70%, 100% 78%, 100% 100%, 48% 100%)', tx: '22vw', ty: '36vh', rot: '26deg', delay: '30ms' },
  { clip: 'polygon(34% 26%, 64% 24%, 58% 60%, 32% 58%)', tx: '-10vw', ty: '-34vh', rot: '32deg', delay: '10ms' },
  { clip: 'polygon(36% 56%, 62% 58%, 56% 92%, 34% 88%)', tx: '12vw', ty: '40vh', rot: '-30deg', delay: '40ms' },
];

const VEIL_BARS = [
  { left: '4%', width: '7%', delay: '0ms' },
  { left: '16%', width: '8%', delay: '50ms' },
  { left: '31%', width: '6.5%', delay: '25ms' },
  { left: '46%', width: '8.5%', delay: '65ms' },
  { left: '61%', width: '7%', delay: '15ms' },
  { left: '75%', width: '8%', delay: '45ms' },
  { left: '88%', width: '7%', delay: '30ms' },
];

/**
 * Combined React Bits PixelTransition block mosaic + Frost Fern / Ice-Shard Shatter
 * (for applying Winter) and Diagonal Pixel Melt + Paper Lift (for removing Winter).
 */
export const WinterTransitionOverlay: React.FC<WinterTransitionOverlayProps> = ({
  phase,
  targetTheme,
}) => {
  if (phase === 'idle') return null;

  const isApply = targetTheme === 'winter';
  const pixelFill = isApply ? 'var(--frost-ice)' : 'var(--thaw-pixel)';
  const pixelBorder = isApply ? 'var(--frost-crystal)' : 'var(--thaw-accent)';

  return (
    <div
      aria-hidden="true"
      data-testid="winter-transition-overlay"
      data-phase={phase}
      data-direction={isApply ? 'apply' : 'remove'}
      className="fixed inset-0 z-[70] pointer-events-none overflow-hidden print:hidden"
    >
      {phase === 'freezing' && (
        <div
          className="winter-anim-veil absolute inset-0 flex flex-col items-center justify-center"
          style={{ backgroundColor: isApply ? 'var(--frost-veil)' : 'var(--thaw-veil)' }}
        >
          {/* React Bits PixelTransition staggered mosaic grid */}
          <div
            className="absolute inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            }}
          >
            {PIXEL_CELLS.map((cell) => (
              <div
                key={cell.idx}
                className="winter-anim-pixel-in border"
                style={{
                  backgroundColor: pixelFill,
                  borderColor: pixelBorder,
                  opacity: 0.35,
                  animationDelay: `${cell.inDelayMs}ms`,
                }}
              />
            ))}
          </div>

          {/* Corner vector ornaments (Frost ferns for apply; notebook corner brackets for remove) */}
          {isApply && (
            <>
              <svg
                viewBox="0 0 180 180"
                className="winter-anim-fern absolute top-0 left-0 w-40 h-40 sm:w-56 sm:h-56"
                style={{ color: 'var(--frost-crystal)' }}
              >
                <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none">
                  <path d="M0 0 L150 150 M24 24 L80 8 M24 24 L8 80 M58 58 L122 36 M58 58 L36 122 M96 96 L152 78 M96 96 L78 152" />
                </g>
              </svg>
              <svg
                viewBox="0 0 180 180"
                className="winter-anim-fern absolute top-0 right-0 w-40 h-40 sm:w-56 sm:h-56 -scale-x-100"
                style={{ color: 'var(--frost-crystal)' }}
              >
                <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none">
                  <path d="M0 0 L150 150 M24 24 L80 8 M24 24 L8 80 M58 58 L122 36 M58 58 L36 122 M96 96 L152 78 M96 96 L78 152" />
                </g>
              </svg>
              <svg
                viewBox="0 0 180 180"
                className="winter-anim-fern absolute bottom-0 left-0 w-40 h-40 sm:w-56 sm:h-56 -scale-y-100"
                style={{ color: 'var(--frost-crystal)' }}
              >
                <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none">
                  <path d="M0 0 L150 150 M24 24 L80 8 M24 24 L8 80 M58 58 L122 36 M58 58 L36 122" />
                </g>
              </svg>
              <svg
                viewBox="0 0 180 180"
                className="winter-anim-fern absolute bottom-0 right-0 w-40 h-40 sm:w-56 sm:h-56 -scale-100"
                style={{ color: 'var(--frost-crystal)' }}
              >
                <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none">
                  <path d="M0 0 L150 150 M24 24 L80 8 M24 24 L8 80 M58 58 L122 36 M58 58 L36 122" />
                </g>
              </svg>
            </>
          )}

          {/* Center Emblem Card */}
          <div className="winter-anim-emblem relative z-10 flex flex-col items-center gap-3 px-6 py-5 rounded-2xl border-2 border-ink bg-paper shadow-sketchLg">
            {isApply ? (
              <svg
                viewBox="0 0 120 120"
                className="w-20 h-20 sm:w-24 sm:h-24"
                style={{ color: 'var(--frost-crystal)' }}
              >
                <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" fill="none">
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <g key={deg} transform={`rotate(${deg} 60 60)`}>
                      <line x1="60" y1="60" x2="60" y2="12" />
                      <path d="M48 30 L60 20 L72 30" />
                      <path d="M51 44 L60 36 L69 44" />
                    </g>
                  ))}
                  <circle cx="60" cy="60" r="9" fill="var(--paper)" />
                </g>
              </svg>
            ) : (
              <svg
                viewBox="0 0 120 120"
                className="w-20 h-20 sm:w-24 sm:h-24"
                style={{ color: 'var(--thaw-accent)' }}
              >
                <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" fill="none">
                  <circle cx="60" cy="60" r="22" fill="var(--surface-highlight)" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <line
                      key={deg}
                      x1="60"
                      y1="26"
                      x2="60"
                      y2="12"
                      transform={`rotate(${deg} 60 60)`}
                    />
                  ))}
                </g>
              </svg>
            )}
            <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-ink">
              {isApply ? 'APPLYING WINTER LOOK' : 'REMOVING WINTER LOOK'}
            </span>
          </div>
        </div>
      )}

      {phase === 'shattering' && (
        <div className="absolute inset-0">
          {/* PixelTransition staggered pixel clear */}
          <div
            className="absolute inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            }}
          >
            {PIXEL_CELLS.map((cell) => (
              <div
                key={cell.idx}
                className="winter-anim-pixel-out border"
                style={{
                  backgroundColor: pixelFill,
                  borderColor: pixelBorder,
                  animationDelay: `${cell.outDelayMs}ms`,
                }}
              />
            ))}
          </div>

          {isApply ? (
            <>
              {/* Breaking Ice Shards (Photo 5 look) */}
              {SHARDS.map((s, idx) => (
                <div
                  key={idx}
                  className="winter-anim-shard absolute inset-0 border-2"
                  style={
                    {
                      clipPath: s.clip,
                      backgroundColor: 'var(--frost-shard)',
                      borderColor: 'var(--frost-crystal)',
                      animationDelay: s.delay,
                      '--tx': s.tx,
                      '--ty': s.ty,
                      '--rot': s.rot,
                    } as React.CSSProperties
                  }
                />
              ))}

              {/* Dropping Vertical Frost Bars (Photo 6 look) */}
              {VEIL_BARS.map((bar, idx) => (
                <div
                  key={idx}
                  className="winter-anim-icicle absolute top-0 h-[78vh] rounded-b-full border-2"
                  style={{
                    left: bar.left,
                    width: bar.width,
                    backgroundColor: 'var(--frost-ice)',
                    borderColor: 'var(--frost-crystal)',
                    animationDelay: bar.delay,
                  }}
                />
              ))}
            </>
          ) : (
            /* Lifting Warm Paper Strips for Remove Winter Look */
            VEIL_BARS.map((bar, idx) => (
              <div
                key={idx}
                className="winter-anim-thaw-lift absolute bottom-0 h-[76vh] rounded-t-full border-2"
                style={{
                  left: bar.left,
                  width: bar.width,
                  backgroundColor: 'var(--thaw-pixel)',
                  borderColor: 'var(--thaw-accent)',
                  animationDelay: bar.delay,
                }}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};
