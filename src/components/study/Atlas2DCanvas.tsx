'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Maximize2 } from 'lucide-react';
import { AtlasDiagramRef, drawAtlasScene } from '@/data/atlas2d';

const MOT_LABELS: Record<'loop' | 'once' | 'still', string> = {
  loop: 'LIVE',
  once: 'STEP',
  still: 'STATIC',
};

const MOT_BADGE_CLASSES: Record<'loop' | 'once' | 'still', string> = {
  loop: 'bg-accentTeal/15 text-accentTeal border-accentTeal/40',
  once: 'bg-gold/15 text-ink border-gold/50',
  still: 'bg-paper2 text-dim border-ink/25',
};

const SPEEDS = [0.5, 1, 1.5, 2] as const;

interface Atlas2DCanvasProps {
  diagram: AtlasDiagramRef;
  onOpenModal?: () => void;
  compact?: boolean;
}

export const Atlas2DCanvas: React.FC<Atlas2DCanvasProps> = ({
  diagram,
  onOpenModal,
  compact = false,
}) => {
  const { entry, seed } = diagram;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [playing, setPlaying] = useState<boolean>(true);
  const [speedIdx, setSpeedIdx] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);

  const playingRef = useRef<boolean>(true);
  const speedRef = useRef<number>(1);
  const timeRef = useRef<number>(0);
  const visibleRef = useRef<boolean>(true);
  const lastTsRef = useRef<number>(0);

  playingRef.current = playing;
  speedRef.current = SPEEDS[speedIdx];

  // Reset animation timeline whenever the diagram changes
  useEffect(() => {
    timeRef.current = 0;
    lastTsRef.current = 0;
    playingRef.current = true;
    setPlaying(true);
    setProgress(0);
  }, [diagram.id]);

  useEffect(() => {
    const cv = canvasRef.current;
    const host = containerRef.current;
    if (!cv || !host) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let rafId: number | null = null;
    let width = 600;
    let height = 360;
    let dpr = 1;

    const syncSize = () => {
      const rect = cv.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      width = rect.width;
      height = rect.height;
      cv.width = Math.round(width * dpr);
      cv.height = Math.round(height * dpr);
    };

    const showcaseT =
      entry.m === 'loop' ? 2.3 : entry.m === 'once' ? (entry.d || 9) + 0.5 : 1.1;

    const drawCurrent = (overrideT?: number) => {
      if (width <= 0 || height <= 0) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const tVal =
        overrideT !== undefined
          ? overrideT
          : !visibleRef.current && timeRef.current === 0
          ? showcaseT
          : timeRef.current;
      drawAtlasScene(ctx, width, height, entry, tVal, seed, 8);
    };

    const finishThreshold = entry.m === 'once' ? (entry.d || 9) + 0.6 : 1.2;

    const tick = (ts: number) => {
      rafId = null;
      if (!visibleRef.current || document.hidden) return;

      const dt = lastTsRef.current ? Math.min(0.05, (ts - lastTsRef.current) / 1000) : 0;
      lastTsRef.current = ts;

      if (playingRef.current) {
        timeRef.current += dt * speedRef.current;
        if (entry.m === 'once') {
          const frac = Math.min(1, timeRef.current / (entry.d || 9));
          setProgress(Math.round(frac * 100));
          if (timeRef.current >= finishThreshold) {
            timeRef.current = finishThreshold;
            playingRef.current = false;
            setPlaying(false);
          }
        } else if (entry.m === 'still' && timeRef.current >= 1.2) {
          timeRef.current = 1.2;
          playingRef.current = false;
          setPlaying(false);
        }
      }

      drawCurrent();

      if (playingRef.current && (entry.m === 'loop' || timeRef.current < finishThreshold)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (rafId === null && visibleRef.current && !document.hidden) {
        lastTsRef.current = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    syncSize();

    const ro = new ResizeObserver(() => {
      syncSize();
      if (visibleRef.current) drawCurrent();
    });
    ro.observe(cv);

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = Boolean(entries[0]?.isIntersecting);
        if (visibleRef.current) {
          drawCurrent();
          if (playingRef.current) scheduleTick();
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { rootMargin: '250px 0px', threshold: 0.01 }
    );
    io.observe(host);

    return () => {
      ro.disconnect();
      io.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [entry, seed, playing]);

  const handleRestart = () => {
    timeRef.current = 0;
    lastTsRef.current = performance.now();
    playingRef.current = true;
    setProgress(0);
    setPlaying(true);
  };

  const handlePlayToggle = () => {
    const doneOnce = entry.m === 'once' && timeRef.current >= (entry.d || 9) + 0.55;
    const doneStill = entry.m === 'still' && timeRef.current >= 1.15;
    if (!playing && (doneOnce || doneStill)) {
      handleRestart();
      return;
    }
    const next = !playing;
    playingRef.current = next;
    lastTsRef.current = performance.now();
    setPlaying(next);
  };

  return (
    <div
      ref={containerRef}
      className="rounded-lg border-[1.5px] border-ink bg-paper overflow-hidden shadow-xs"
    >
      {/* Compact Atlas Control Header */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 bg-paper2/80 border-b border-ink/20 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold border ${
              MOT_BADGE_CLASSES[entry.m]
            }`}
          >
            {MOT_LABELS[entry.m]}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {entry.m !== 'still' && (
            <>
              <button
                type="button"
                onClick={handlePlayToggle}
                className="px-2 py-0.5 rounded border border-ink/30 bg-paper hover:bg-gold/20 text-ink font-mono text-[11px] inline-flex items-center gap-1"
                title={playing ? 'Pause animation' : 'Play animation'}
                aria-label={playing ? 'Pause 2D diagram animation' : 'Play 2D diagram animation'}
              >
                {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="p-1 rounded border border-ink/30 bg-paper hover:bg-gold/20 text-ink"
                title="Replay from beginning"
                aria-label="Restart 2D diagram"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
                className="px-1.5 py-0.5 rounded border border-ink/30 bg-paper hover:bg-gold/20 text-ink font-mono text-[11px] font-bold"
                title="Cycle animation speed"
              >
                {SPEEDS[speedIdx]}×
              </button>
            </>
          )}
          {onOpenModal && (
            <button
              type="button"
              onClick={onOpenModal}
              className="px-2 py-0.5 rounded border border-ink/30 bg-paper hover:bg-gold/20 text-ink font-mono text-[11px] font-semibold inline-flex items-center gap-1"
              title="Open fullscreen 2D diagram"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Zoom</span>
            </button>
          )}
        </div>
      </div>

      {/* 1000x600 Virtual Coordinate Live Canvas */}
      <div
        onClick={onOpenModal}
        className={`relative w-full aspect-[5/3] bg-paper ${onOpenModal ? 'cursor-zoom-in' : ''}`}
      >
        <canvas
          ref={canvasRef}
          aria-label={`Animated 2D diagram for ${diagram.topicTitle}`}
          className="w-full h-full block"
        />
      </div>

      {/* Step Progress Bar for 'once' Figures */}
      {entry.m === 'once' && (
        <div className="h-1 bg-ink/10 w-full">
          <div
            className="h-full bg-accentRed transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Formula + Caption Footer */}
      {!compact && (entry.fm || entry.cap) && (
        <div className="px-3 py-2 bg-paper2/60 border-t border-ink/20 space-y-1">
          {entry.fm && (
            <div className="text-xs font-mono font-bold text-accentRed break-words">
              {entry.fm}
            </div>
          )}
          {entry.cap && (
            <p className="text-xs sm:text-sm font-sans text-ink/85 leading-snug">
              {entry.cap}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Lightweight zero-loop 2D Atlas snapshot canvas for AI Tutor & Topic thumbnails.
 */
export const Atlas2DThumbnailCanvas: React.FC<{ diagram: AtlasDiagramRef }> = ({ diagram }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const renderThumb = () => {
      const rect = cv.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(rect.width * dpr);
      cv.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const showcaseT =
        diagram.entry.m === 'loop'
          ? 2.3
          : diagram.entry.m === 'once'
          ? (diagram.entry.d || 9) + 0.5
          : 1.1;
      drawAtlasScene(ctx, rect.width, rect.height, diagram.entry, showcaseT, diagram.seed, 4);
    };

    renderThumb();
    const ro = new ResizeObserver(renderThumb);
    ro.observe(cv);
    return () => ro.disconnect();
  }, [diagram]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`2D diagram thumbnail for ${diagram.topicTitle}`}
      className="w-full h-full block"
    />
  );
};
