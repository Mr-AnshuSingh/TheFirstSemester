'use client';

import React, { useEffect, useRef } from 'react';

export interface SparkOrigin {
  id: number;
  x: number;
  y: number;
  tone: 'winter' | 'paper';
}

interface ClickSparkBurstProps {
  spark: SparkOrigin | null;
  prefersReducedMotion: boolean;
  onComplete: () => void;
}

/**
 * Adapted from React Bits ClickSpark pattern (zero dependencies):
 * draws crisp radial spark streaks outward from click coordinates with cubic ease-out.
 */
export const ClickSparkBurst: React.FC<ClickSparkBurstProps> = ({
  spark,
  prefersReducedMotion,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!spark || prefersReducedMotion) {
      if (spark) onComplete();
      return;
    }

    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = window.innerWidth;
    const height = window.innerHeight;
    cv.width = Math.round(width * dpr);
    cv.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cs = getComputedStyle(document.documentElement);
    const sparkColor =
      spark.tone === 'winter'
        ? cs.getPropertyValue('--frost-crystal').trim() || cs.getPropertyValue('--ink').trim()
        : cs.getPropertyValue('--thaw-accent').trim() || cs.getPropertyValue('--ink').trim();

    const sparkCount = 10;
    const duration = 420;
    const sparkRadius = 38;
    const sparkSize = 11;
    const start = performance.now();
    let rafId = 0;

    const easeOutCubic = (t: number) => t * (2 - t);

    const draw = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      ctx.clearRect(0, 0, width, height);

      const eased = easeOutCubic(progress);
      const distance = eased * sparkRadius;
      const lineLength = sparkSize * (1 - eased);

      ctx.strokeStyle = sparkColor;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 1 - progress * 0.85;

      for (let i = 0; i < sparkCount; i++) {
        const angle = (2 * Math.PI * i) / sparkCount;
        const x1 = spark.x + distance * Math.cos(angle);
        const y1 = spark.y + distance * Math.sin(angle);
        const x2 = spark.x + (distance + lineLength) * Math.cos(angle);
        const y2 = spark.y + (distance + lineLength) * Math.sin(angle);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (progress < 1) {
        rafId = requestAnimationFrame(draw);
      } else {
        onComplete();
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [spark, prefersReducedMotion, onComplete]);

  if (!spark || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="click-spark-canvas"
      className="fixed inset-0 w-full h-full pointer-events-none z-[75] print:hidden"
    />
  );
};
