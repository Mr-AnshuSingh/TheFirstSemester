'use client';

import React, { useEffect, useRef } from 'react';
import { ResolvedTheme } from './ThemeProvider';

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

export interface SnowfallCanvasProps {
  enabled: boolean;
  intensity?: number;
  resolvedTheme: ResolvedTheme;
  prefersReducedMotion: boolean;
}

interface AvoidRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

function drawHandCutSnowflake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  angle: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const ex = cos * radius;
    const ey = sin * radius;
    ctx.moveTo(0, 0);
    ctx.lineTo(ex, ey);

    // Small V-tick crystal branch near outer third
    const bx = cos * radius * 0.58;
    const by = sin * radius * 0.58;
    const tickLen = radius * 0.32;
    const b1 = a + 0.58;
    const b2 = a - 0.58;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(b1) * tickLen, by + Math.sin(b1) * tickLen);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(b2) * tickLen, by + Math.sin(b2) * tickLen);
  }
  ctx.stroke();
  ctx.restore();
}

export const SnowfallCanvas: React.FC<SnowfallCanvasProps> = ({
  enabled,
  intensity = 100,
  resolvedTheme,
  prefersReducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);

  const clampedIntensity = Math.max(0, Math.min(100, intensity));
  const shouldAnimate = enabled && clampedIntensity > 0 && !prefersReducedMotion;

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const setWindowFlags = (running: boolean) => {
      if (typeof window !== 'undefined') {
        (window as unknown as { __snowLoopRunning?: boolean; __snowFrameCount?: number }).__snowLoopRunning =
          running;
        if (typeof (window as unknown as { __snowFrameCount?: number }).__snowFrameCount !== 'number') {
          (window as unknown as { __snowFrameCount?: number }).__snowFrameCount = 0;
        }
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
    let dpr = Math.min(1.5, window.devicePixelRatio || 1);

    const maxFlakes = () => {
      const cap = window.innerWidth < 640 ? 30 : 60;
      return Math.max(6, Math.round((cap * clampedIntensity) / 100));
    };

    const makeFlake = (randomY: boolean): SnowFlake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12,
      r: 3 + Math.random() * 4.5,
      vy: 22 + Math.random() * 24,
      vx: (Math.random() - 0.5) * 14,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.7,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.35,
    });

    let flakes: SnowFlake[] = Array.from({ length: maxFlakes() }, () => makeFlake(true));

    // Read flat snowflake colour from CSS variable once per theme mount
    const readFlakeColor = (): string => {
      const cs = getComputedStyle(document.documentElement);
      return (
        cs.getPropertyValue('--snow-flake').trim() ||
        cs.getPropertyValue('--dim').trim() ||
        cs.getPropertyValue('--ink').trim()
      );
    };
    let flakeColor = readFlakeColor();

    // Regions to keep flake-free (3D stage controls & text inputs)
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
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      cv.width = Math.round(width * dpr);
      cv.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = maxFlakes();
      if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      } else {
        while (flakes.length < target) flakes.push(makeFlake(true));
      }
      flakeColor = readFlakeColor();
      refreshAvoidRects();
    };

    resize();

    let last = performance.now();
    let avoidTick = 0;

    const tick = (now: number) => {
      if (document.hidden || !shouldAnimate) {
        rafRef.current = 0;
        setWindowFlags(false);
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      avoidTick = (avoidTick + 1) % 30;
      if (avoidTick === 0) {
        refreshAvoidRects();
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = flakeColor;
      ctx.lineWidth = 1.2;
      ctx.lineCap = 'round';

      const w = window as unknown as { __snowFrameCount?: number };
      w.__snowFrameCount = (w.__snowFrameCount || 0) + 1;

      // Below Full (<95%), snow cycles gently in showers with brief rests
      const showerCycle = (now / 1000) % 24;
      const inRest = clampedIntensity < 95 && showerCycle > 18;

      for (let idx = 0; idx < flakes.length; idx++) {
        const f = flakes[idx];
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

        if (inRest && idx % 3 !== 0) continue;

        // Do not draw flakes over 3D stage controls or text inputs
        let blocked = false;
        for (let i = 0; i < avoidRects.length; i++) {
          const r = avoidRects[i];
          if (f.x >= r.left && f.x <= r.right && f.y >= r.top && f.y <= r.bottom) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;

        ctx.globalAlpha = inRest ? f.alpha * 0.45 : f.alpha;
        drawHandCutSnowflake(ctx, f.x, f.y, f.r, f.angle);
      }
      ctx.globalAlpha = 1;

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
  }, [shouldAnimate, resolvedTheme, clampedIntensity]);

  if (!shouldAnimate) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="snowfall-canvas"
      data-snow-active="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[15] print:hidden"
    />
  );
};
