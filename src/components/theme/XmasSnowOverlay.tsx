'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from './ThemeProvider';

export interface XmasSnowOverlayProps {
  enabled: boolean;
  intensity: number;
  arriving: boolean;
  prefersReducedMotion: boolean;
}

interface SnowFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  angle: number;
  spin: number;
  phase: number;
  alpha: number;
}

interface AvoidRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

function detectConstrainedDisplay(width: number): boolean {
  if (typeof window === 'undefined') return false;
  const coarse =
    typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 8 : 8;
  const mem =
    typeof navigator !== 'undefined'
      ? ((navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8)
      : 8;
  return (width >= 1600 && coarse) || width >= 2200 || cores <= 4 || mem <= 4;
}

function buildCrystalStamp(color: string, dpr: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const logical = 32;
  const px = Math.round(logical * dpr);
  const stamp = document.createElement('canvas');
  stamp.width = px;
  stamp.height = px;
  const sctx = stamp.getContext('2d');
  if (!sctx) return null;

  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sctx.translate(logical / 2, logical / 2);
  sctx.strokeStyle = color;
  sctx.lineWidth = 1.35;
  sctx.lineCap = 'round';

  const radius = 12;
  sctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const ex = cos * radius;
    const ey = sin * radius;
    sctx.moveTo(0, 0);
    sctx.lineTo(ex, ey);

    const bx = cos * radius * 0.58;
    const by = sin * radius * 0.58;
    const tickLen = radius * 0.32;
    const b1 = a + 0.58;
    const b2 = a - 0.58;
    sctx.moveTo(bx, by);
    sctx.lineTo(bx + Math.cos(b1) * tickLen, by + Math.sin(b1) * tickLen);
    sctx.moveTo(bx, by);
    sctx.lineTo(bx + Math.cos(b2) * tickLen, by + Math.sin(b2) * tickLen);
  }
  sctx.stroke();
  return stamp;
}

/**
 * Restored hand-cut crystal snowflake <canvas> overlay:
 * crisp 6-branch hand-drawn crystal flakes rendered from an offscreen stamp,
 * intensity-driven count & shower cycles, smart-board DPR/FPS throttling,
 * avoid-region masking over inputs/#tools, and zero DOM/filter overhead.
 */
export const XmasSnowOverlay: React.FC<XmasSnowOverlayProps> = ({
  enabled,
  intensity,
  arriving,
  prefersReducedMotion,
}) => {
  const { resolvedTheme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const arrivingRef = useRef<boolean>(arriving);
  arrivingRef.current = arriving;

  const [showerActive, setShowerActive] = useState<boolean>(true);

  const clamped = Math.max(0, Math.min(100, intensity));
  const active = enabled && clamped > 0 && !prefersReducedMotion;
  const isFull = clamped >= 100;
  const isConstrained = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return detectConstrainedDisplay(window.innerWidth);
  }, []);

  const { showerMs, restMs } = useMemo(() => {
    const e = Math.max(0.01, Math.min(0.99, clamped / 100));
    const sMs = Math.round((8000 + 5000 * e) / 50) * 50;
    const rMs = Math.round(4500 + 16000 * Math.pow(1 - e, 1.4));
    return { showerMs: sMs, restMs: rMs };
  }, [clamped]);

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

  const shouldAnimate = active && (isFull || showerActive);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as unknown as {
      __snowLoopRunning?: boolean;
      __snowMode?: string;
      __snowFrameCount?: number;
    };
    w.__snowMode = !active ? 'none' : isFull ? 'always' : 'showers';
    if (!shouldAnimate) {
      w.__snowLoopRunning = false;
      if (typeof w.__snowFrameCount !== 'number') w.__snowFrameCount = 0;
    }
  }, [active, isFull, shouldAnimate]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const setWindowFlags = (running: boolean) => {
      if (typeof window !== 'undefined') {
        const w = window as unknown as { __snowLoopRunning?: boolean; __snowFrameCount?: number };
        w.__snowLoopRunning = running;
        if (typeof w.__snowFrameCount !== 'number') w.__snowFrameCount = 0;
      }
    };

    const clearCanvas = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
    };

    if (!shouldAnimate) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      clearCanvas();
      setWindowFlags(false);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let constrained = detectConstrainedDisplay(width) || isConstrained;
    let dpr = constrained ? 1 : Math.min(1.25, window.devicePixelRatio || 1);

    const calcMaxFlakes = () => {
      const ratio = clamped / 100;
      const boost = arrivingRef.current && !constrained ? 8 : 0;
      if (width < 640) return Math.round(8 + ratio * 18) + boost;
      if (constrained) return Math.round(10 + ratio * 16);
      return Math.round(12 + ratio * 38) + boost;
    };

    const makeFlake = (randomY: boolean): SnowFlake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12,
      r: 4 + Math.random() * 4.5,
      vy: 22 + Math.random() * 24,
      vx: (Math.random() - 0.5) * 14,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.7,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.34 + Math.random() * 0.34,
    });

    let flakes: SnowFlake[] = Array.from({ length: calcMaxFlakes() }, () => makeFlake(true));

    const readFlakeColor = (): string => {
      const cs = getComputedStyle(document.documentElement);
      return (
        cs.getPropertyValue('--snow-flake').trim() ||
        cs.getPropertyValue('--dim').trim() ||
        cs.getPropertyValue('--ink').trim()
      );
    };
    let flakeColor = readFlakeColor();
    let stamp = buildCrystalStamp(flakeColor, dpr);

    let avoidRects: AvoidRect[] = [];
    const refreshAvoidRects = () => {
      const nodes = document.querySelectorAll('#tools, input, textarea, select, [contenteditable="true"]');
      const next: AvoidRect[] = [];
      nodes.forEach((node) => {
        const rect = (node as HTMLElement).getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          next.push({
            left: rect.left - 8,
            top: rect.top - 8,
            right: rect.right + 8,
            bottom: rect.bottom + 8,
          });
        }
      });
      avoidRects = next;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      constrained = detectConstrainedDisplay(width) || isConstrained;
      dpr = constrained ? 1 : Math.min(1.25, window.devicePixelRatio || 1);
      cv.width = Math.round(width * dpr);
      cv.height = Math.round(height * dpr);
      const target = calcMaxFlakes();
      if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      } else {
        while (flakes.length < target) flakes.push(makeFlake(true));
      }
      flakeColor = readFlakeColor();
      stamp = buildCrystalStamp(flakeColor, dpr);
      refreshAvoidRects();
    };

    resize();

    let last = performance.now();
    let lastDraw = 0;
    let avoidTick = 0;
    const minFrameMs = constrained ? 32 : 0; // ~30fps cap on smart boards / low-GPU screens

    const tick = (now: number) => {
      if (document.hidden || !shouldAnimate) {
        rafRef.current = 0;
        setWindowFlags(false);
        return;
      }

      if (minFrameMs > 0 && now - lastDraw < minFrameMs) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;

      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      avoidTick = (avoidTick + 1) % 45;
      if (avoidTick === 0) {
        refreshAvoidRects();
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const w = window as unknown as { __snowFrameCount?: number };
      w.__snowFrameCount = (w.__snowFrameCount || 0) + 1;

      for (const f of flakes) {
        f.phase += dt * 1.4;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.phase) * 9) * dt;
        f.angle += f.spin * dt;

        if (f.y > height + 14) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x < -14) f.x = width + 14;
        if (f.x > width + 14) f.x = -14;

        let blocked = false;
        for (let i = 0; i < avoidRects.length; i++) {
          const r = avoidRects[i];
          if (f.x >= r.left && f.x <= r.right && f.y >= r.top && f.y <= r.bottom) {
            blocked = true;
            break;
          }
        }
        if (blocked || !stamp) continue;

        const size = f.r * 2.2;
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.drawImage(stamp, -size / 2, -size / 2, size, size);
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (document.hidden || rafRef.current) return;
      last = performance.now();
      setWindowFlags(true);
      rafRef.current = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
        setWindowFlags(false);
      } else if (shouldAnimate) {
        flakeColor = readFlakeColor();
        stamp = buildCrystalStamp(flakeColor, dpr);
        startLoop();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    startLoop();

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      clearCanvas();
      setWindowFlags(false);
    };
  }, [shouldAnimate, resolvedTheme, clamped, isConstrained]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="snowfall-canvas"
      data-snow-active="true"
      data-snow-mode={isFull ? 'always' : 'showers'}
      className="fixed inset-0 w-full h-full pointer-events-none z-[15] print:hidden"
    />
  );
};
