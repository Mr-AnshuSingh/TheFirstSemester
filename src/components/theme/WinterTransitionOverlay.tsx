'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { ResolvedTheme, TransitionPhase } from './ThemeProvider';
import {
  buildCrackPaths,
  buildIceShards,
  getFrostCreepTexture,
  getIceSheetTexture,
} from './winterEffects';

export interface WinterTransitionOrigin {
  ox: string;
  oy: string;
}

interface WinterTransitionOverlayProps {
  phase: TransitionPhase;
  targetTheme: ResolvedTheme | null;
  origin?: WinterTransitionOrigin | null;
}

interface GustSpec {
  id: number;
  gx: string;
  gy: string;
  gd: string;
  gt: string;
}

interface GlintSpec {
  id: number;
  angle: string;
  dist: string;
  delay: string;
  size: string;
}

const GUST_SPECS: GustSpec[] = Array.from({ length: 34 }, (_, i) => {
  const row = (i * 29 + 11) % 94;
  const col = (i * 19 + 7) % 85;
  const delay = ((i * 53) % 750) + 180;
  const len = 80 + ((i * 37) % 160);
  return {
    id: i,
    gx: `${col}%`,
    gy: `${3 + row}%`,
    gd: `${delay}ms`,
    gt: `${len}px`,
  };
});

const GLINT_SPECS: GlintSpec[] = Array.from({ length: 26 }, (_, i) => {
  const deg = Math.round((i / 26) * 360 + ((i * 17) % 14));
  const dist = 120 + ((i * 43) % 340);
  const delay = (i * 11) % 140;
  const size = 10 + ((i * 7) % 12);
  return {
    id: i,
    angle: `${deg}deg`,
    dist: `${dist}px`,
    delay: `${delay}ms`,
    size: `${size}px`,
  };
});

const CAPTION_LETTERS = 'WINTER LOOK'.split('');

/**
 * Full-viewport Freeze & Shatter / Rounded-Curtain Thaw transition overlay
 * reverse-engineered from reanime.cz's XmasSwitchOverlay choreography.
 */
export const WinterTransitionOverlay: React.FC<WinterTransitionOverlayProps> = ({
  phase,
  targetTheme,
  origin,
}) => {
  const [stripCount, setStripCount] = useState<number>(24);

  const iceUrl = useMemo(() => {
    if (phase === 'idle') return '';
    return getIceSheetTexture();
  }, [phase]);

  const frostUrl = useMemo(() => {
    if (phase === 'idle' || targetTheme !== 'winter') return '';
    return getFrostCreepTexture();
  }, [phase, targetTheme]);

  const cracks = useMemo(() => buildCrackPaths(), []);
  const shards = useMemo(() => buildIceShards(), []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncCols = () => {
      setStripCount(window.innerWidth < 700 ? 13 : 24);
    };
    syncCols();
    window.addEventListener('resize', syncCols);
    return () => window.removeEventListener('resize', syncCols);
  }, []);

  if (phase === 'idle' || !targetTheme) {
    return null;
  }

  const rootVars = {
    '--xo-ox': origin?.ox || '50%',
    '--xo-oy': origin?.oy || '24px',
  } as React.CSSProperties;

  if (targetTheme === 'paper') {
    const mid = (stripCount - 1) / 2;
    return (
      <div
        aria-hidden="true"
        data-testid="winter-transition-overlay"
        data-phase={phase}
        data-target={targetTheme}
        className="xo xo-melt"
        style={rootVars}
      >
        <div
          className="xo-strips"
          style={{ gridTemplateColumns: `repeat(${stripCount}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: stripCount }, (_, i) => {
            const norm = mid > 0 ? Math.abs(i - mid) / mid : 0;
            const dropDelayMs = 490 + Math.round((1 - norm) * 210 + (i % 3) * 35);
            const dropDurMs = 1120 + (i % 4) * 90;
            return (
              <div
                key={i}
                className="xo-strip xo-ice"
                style={
                  {
                    backgroundImage: iceUrl ? `url("${iceUrl}")` : undefined,
                    '--xo-strip-delay': `${dropDelayMs}ms`,
                    '--xo-strip-dur': `${dropDurMs}ms`,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </div>
      </div>
    );
  }

  const isCracking = phase === 'cracking' || phase === 'shattering';
  const isShattering = phase === 'shattering';

  return (
    <div
      aria-hidden="true"
      data-testid="winter-transition-overlay"
      data-phase={phase}
      data-target={targetTheme}
      className={[
        'xo',
        'xo-run',
        isCracking ? 'xo-cracking' : '',
        isShattering ? 'xo-shatter' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={rootVars}
    >
      <div className="xo-ring" />
      <div className="xo-ring xo-ring-b" />
      <div className="xo-wash" />

      {frostUrl && (
        <>
          <div className="xo-band xo-band-a" style={{ backgroundImage: `url("${frostUrl}")` }} />
          <div className="xo-band xo-band-b" style={{ backgroundImage: `url("${frostUrl}")` }} />
          <div className="xo-band xo-band-c" style={{ backgroundImage: `url("${frostUrl}")` }} />
        </>
      )}

      <div className="xo-gust">
        {GUST_SPECS.map((g) => (
          <i
            key={g.id}
            style={
              {
                '--gx': g.gx,
                '--gy': g.gy,
                '--gd': g.gd,
                '--gt': g.gt,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div
        className="xo-cover xo-ice"
        style={{ backgroundImage: iceUrl ? `url("${iceUrl}")` : undefined }}
      />

      <div className="xo-center">
        <svg
          className="xo-crystal"
          viewBox="0 0 120 120"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="60,48 70.4,54 70.4,66 60,72 49.6,66 49.6,54" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 60 60)`}>
              <line x1="60" y1="60" x2="60" y2="10" />
              <polyline points="48,27 60,36 72,27" />
              <polyline points="52,17 60,23 68,17" />
            </g>
          ))}
        </svg>
        <div className="xo-caption">
          {CAPTION_LETTERS.map((ch, idx) => (
            <span
              key={idx}
              style={{ '--ci': idx } as React.CSSProperties}
              className={ch === ' ' ? 'xo-space' : undefined}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>
      </div>

      <svg
        className={['xo-cracks', isCracking ? 'xo-cracks-grow' : ''].filter(Boolean).join(' ')}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <path className="xo-crack-glow" d={cracks.glowPath} />
        <path className="xo-crack-fine" d={cracks.finePath} />
      </svg>

      <div className="xo-flash" />

      <div className="xo-glints">
        {GLINT_SPECS.map((g) => (
          <i
            key={g.id}
            style={
              {
                '--ga': g.angle,
                '--gr': g.dist,
                '--gd': g.delay,
                '--gs': g.size,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="xo-sheet">
        {shards.map((s) => (
          <div
            key={s.id}
            className="xo-shard xo-ice"
            style={
              {
                clipPath: s.clipPath,
                backgroundImage: iceUrl ? `url("${iceUrl}")` : undefined,
                '--sx': `${s.dx}vw`,
                '--sy': `${s.dy}vh`,
                '--sz': `${s.dz}px`,
                '--rx': `${s.rx}deg`,
                '--ry': `${s.ry}deg`,
                '--rz': `${s.rz}deg`,
                '--sd': `${s.delayMs}ms`,
              } as React.CSSProperties
            }
          >
            <svg className="xo-shard-edge" viewBox="0 0 1000 1000" preserveAspectRatio="none">
              <polygon points={s.polyPoints} />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};
