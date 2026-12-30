'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { AnimatedDiagramItem } from '@/data/animatedDiagrams';
import { DiagramParams } from '@/data/animatedDiagrams/palette';

interface AnimatedTopicDiagramProps {
  items: AnimatedDiagramItem[];
  title: string;
}

const CANVAS_W = 1000;
const CANVAS_H = 448;
const LOGICAL_H = 420;
const Y_PAD_TOP = 10;

export const AnimatedTopicDiagram: React.FC<AnimatedTopicDiagramProps> = ({ items, title }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [paramValues, setParamValues] = useState<DiagramParams>({});
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const isVisibleRef = useRef(true);
  const timeRef = useRef(1.1);

  useEffect(() => {
    setSelectedIdx(0);
  }, [items]);

  const activeItem = items[Math.min(selectedIdx, Math.max(0, items.length - 1))];

  const effectiveParams = useMemo<DiagramParams>(() => {
    const out: DiagramParams = {};
    if (activeItem?.controls) {
      for (const c of activeItem.controls) {
        out[c.id] = paramValues[c.id] ?? c.defaultValue;
      }
    }
    return out;
  }, [activeItem, paramValues]);

  const effectiveParamsRef = useRef<DiagramParams>(effectiveParams);
  effectiveParamsRef.current = effectiveParams;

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
      ctx.save();
      ctx.translate(0, Y_PAD_TOP);
      try {
        activeItem.draw(ctx, timeRef.current, CANVAS_W, LOGICAL_H, effectiveParamsRef.current);
      } finally {
        ctx.restore();
      }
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
  }, [activeItem, isPaused, effectiveParams]);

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

      {activeItem.controls && activeItem.controls.length > 0 && (
        <div className="no-print flex flex-wrap items-center gap-3 px-2 py-1.5 rounded border border-ink/15 bg-paper2/70 text-xs">
          {activeItem.controls.map((ctrl) => {
            const val = effectiveParams[ctrl.id] ?? ctrl.defaultValue;
            if (ctrl.type === 'toggle') {
              const isOn = val >= 0.5;
              return (
                <button
                  key={ctrl.id}
                  type="button"
                  onClick={() =>
                    setParamValues((prev) => ({ ...prev, [ctrl.id]: isOn ? 0 : 1 }))
                  }
                  className={`px-2.5 py-1 rounded border font-semibold transition-colors ${
                    isOn
                      ? 'border-accentTeal bg-accentTeal text-paper'
                      : 'border-ink/30 bg-paper text-ink hover:bg-paper3'
                  }`}
                >
                  {ctrl.label}: {isOn ? ctrl.onLabel || 'ON' : ctrl.offLabel || 'OFF'}
                </button>
              );
            }
            return (
              <label key={ctrl.id} className="flex items-center gap-2 font-medium text-ink">
                <span className="font-mono text-[11px] text-dim">{ctrl.label}:</span>
                <input
                  type="range"
                  min={ctrl.min ?? 0}
                  max={ctrl.max ?? 10}
                  step={ctrl.step ?? 1}
                  value={val}
                  onChange={(e) =>
                    setParamValues((prev) => ({
                      ...prev,
                      [ctrl.id]: Number(e.target.value),
                    }))
                  }
                  className="w-24 sm:w-28 accent-accentTeal cursor-pointer"
                />
                <span className="font-mono font-bold text-ink min-w-[42px]">
                  {val}
                  {ctrl.unit ? ` ${ctrl.unit}` : ''}
                </span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
};
