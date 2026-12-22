'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { getSnowSprites } from './winterEffects';

export interface XmasSnowOverlayProps {
  enabled: boolean;
  intensity: number;
  arriving: boolean;
  prefersReducedMotion: boolean;
}

/**
 * DOM parallax 3-layer snow overlay mirroring reanime.cz XmasSnow:
 * tilted wind layers (4deg / 8deg / 12deg), post-shatter entrance flurry,
 * and automatic shower cycles with rests below 100% intensity.
 */
export const XmasSnowOverlay: React.FC<XmasSnowOverlayProps> = ({
  enabled,
  intensity,
  arriving,
  prefersReducedMotion,
}) => {
  const [sprites, setSprites] = useState<{ far: string; mid: string; near: string } | null>(null);
  const [showerActive, setShowerActive] = useState<boolean>(true);

  const clamped = Math.max(0, Math.min(100, intensity));
  const active = enabled && clamped > 0 && !prefersReducedMotion;
  const isFull = clamped >= 100;
  const isDeep = clamped >= 60;
  const isThin = clamped < 20;

  const { showerMs, restMs, peak } = useMemo(() => {
    const e = Math.max(0.01, Math.min(0.99, clamped / 100));
    const sMs = Math.round((7000 + 5000 * e) / 50) * 50;
    const rMs = Math.round(5000 + 18000 * Math.pow(1 - e, 1.4));
    const pVal = (0.55 + 0.45 * (clamped / 100)).toFixed(2);
    return { showerMs: sMs, restMs: rMs, peak: pVal };
  }, [clamped]);

  // Generate seamless offline snow textures once when enabled
  useEffect(() => {
    if (!active) return;
    setSprites(getSnowSprites());
  }, [active]);

  // Update verification flags for Playwright & diagnostics
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as unknown as {
      __snowLoopRunning?: boolean;
      __snowMode?: string;
      __snowFrameCount?: number;
    };
    w.__snowLoopRunning = active;
    w.__snowMode = !active ? 'none' : isFull ? 'always' : 'showers';
    if (active) {
      w.__snowFrameCount = (w.__snowFrameCount || 0) + 1;
    }
  }, [active, isFull, showerActive]);

  // Shower cycle timer when intensity < 100%
  useEffect(() => {
    if (!active || isFull) {
      setShowerActive(true);
      return;
    }
    setShowerActive(true);
    let t: number;
    let alive = true;

    const scheduleNext = (currentlyOn: boolean) => {
      t = window.setTimeout(
        () => {
          if (!alive) return;
          const next = !currentlyOn;
          setShowerActive(next);
          scheduleNext(next);
        },
        currentlyOn ? showerMs : restMs
      );
    };

    scheduleNext(true);
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, [active, isFull, showerMs, restMs]);

  if (!active || !sprites) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="snowfall-canvas"
      data-snow-active="true"
      data-snow-mode={isFull ? 'always' : 'showers'}
      className={[
        'xs',
        isDeep ? 'xs-deep' : '',
        isThin ? 'xs-thin' : '',
        !isFull ? 'xs-showers' : '',
        !isFull && showerActive ? 'xs-on' : '',
        arriving ? 'xmas-arrive-layer' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={
        {
          '--xs-far': `url("${sprites.far}")`,
          '--xs-mid': `url("${sprites.mid}")`,
          '--xs-near': `url("${sprites.near}")`,
          '--xs-len': `${showerMs}ms`,
          '--xs-peak': peak,
        } as React.CSSProperties
      }
    >
      <div className="xs-veil">
        <div className="xs-tilt xs-tilt-a">
          <div className="xs-fall xs-far" />
        </div>
        <div className="xs-tilt xs-tilt-b">
          <div className="xs-fall xs-mid" />
          <div className="xs-fall xs-flurry" />
        </div>
        <div className="xs-tilt xs-tilt-c">
          <div className="xs-fall xs-near" />
        </div>
      </div>
    </div>
  );
};
