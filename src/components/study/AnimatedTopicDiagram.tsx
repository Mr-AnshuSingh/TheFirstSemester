'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { AnimatedDiagramItem } from '@/data/animatedDiagrams';

interface AnimatedTopicDiagramProps {
  items: AnimatedDiagramItem[];
  title: string;
}

const CANVAS_W = 1000;
const CANVAS_H = 420;

export const AnimatedTopicDiagram: React.FC<AnimatedTopicDiagramProps> = ({ items, title }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const isVisibleRef = useRef(true);
  const timeRef = useRef(1.1);

  useEffect(() => {
    setSelectedIdx(0);
  }, [items]);

  const activeItem = items[Math.min(selectedIdx, Math.max(0, items.length - 1))];

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!activeItem) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const drawFrame = () => {
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      activeItem.draw(ctx, timeRef.current, CANVAS_W, CANVAS_H);
    };

    drawFrame();

    if (reducedMotion || isPaused) {
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;
      if (isVisibleRef.current && document.visibilityState === 'visible') {
        timeRef.current += dt;
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Re-render cleanly whenever Paper <-> Winter data-theme changes
    const themeObserver = new MutationObserver(() => {
      drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
    };
  }, [activeItem, isPaused]);

  if (!activeItem) return null;

  return (
    <div
      ref={wrapRef}
      className="rounded-lg border border-ink/25 bg-paper p-2.5 space-y-2"
      data-testid="animated-2d-diagram"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {items.length > 1 ? (
            items.map((it, idx) => (
              <button
                key={it.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-2 py-0.5 text-xs font-semibold rounded border transition-colors ${
                  idx === selectedIdx
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/25 bg-paper2 text-dim hover:text-ink'
                }`}
              >
                {it.label}
              </button>
            ))
          ) : (
            <span className="text-xs font-mono font-semibold text-accentTeal uppercase tracking-wide">
              Live 2D · {activeItem.label}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          className="no-print inline-flex items-center gap-1 px-2 py-0.5 rounded border border-ink/30 bg-paper2 hover:bg-paper3 text-xs font-semibold text-ink"
          aria-label={isPaused ? 'Play live 2D animation' : 'Pause live 2D animation'}
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={CANVAS_W}
        height={CANVAS_H}
        role="img"
        aria-label={`${title} live animated 2D concept diagram`}
        className="w-full h-auto rounded border border-ink/15 bg-paper block"
      />
    </div>
  );
};
