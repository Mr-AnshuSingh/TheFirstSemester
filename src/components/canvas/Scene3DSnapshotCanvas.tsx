'use client';

import React, { useEffect, useRef } from 'react';
import { SceneDefinition } from '@/types/syllabus';
import {
  buildPaperGridOffscreen,
  buildSceneForRender,
  readThemeCanvasPalette,
  renderSceneFrame,
} from './renderSceneStep';

interface Scene3DSnapshotCanvasProps {
  scene: SceneDefinition;
  step: number;
  params?: Record<string, number>;
  label: string;
}

/**
 * Zero-loop static 3D snapshot canvas rendered once per mount / resize / theme change.
 * Displays the authentic hand-drawn 3D diagram for secondary topic cards without
 * spawning extra animation loops, and swaps to the interactive canvas on click.
 */
export const Scene3DSnapshotCanvas: React.FC<Scene3DSnapshotCanvasProps> = ({
  scene,
  step,
  params = {},
  label,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let built: ReturnType<typeof buildSceneForRender> | null = null;
    const mergedParams: Record<string, number> = {};
    if (scene.params) {
      for (const p of scene.params) {
        mergedParams[p.id] = params[p.id] ?? p.defaultVal;
      }
    }

    let isNearViewport = typeof IntersectionObserver === 'undefined';
    let hasDrawnOnce = false;

    const drawSnapshot = () => {
      if (!isNearViewport && !hasDrawnOnce) return;
      const r = cv.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (!built) {
        built = buildSceneForRender(scene);
      }
      hasDrawnOnce = true;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = Math.max(10, r.width);
      const H = Math.max(10, r.height);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      const pal = readThemeCanvasPalette();
      const bg = buildPaperGridOffscreen(W, H, dpr, pal);
      renderSceneFrame({
        ctx,
        W,
        H,
        dpr,
        bg,
        pal,
        scene,
        stat: built.stat,
        dyns: built.dyns,
        step,
        yaw: scene.cam?.yaw ?? -0.55,
        pitch: scene.cam?.pitch ?? 0.3,
        zoom: scene.cam?.zoom ?? 1,
        ofsY: 0,
        time: 0.4,
        idle: 0,
        fade: 1,
        params: mergedParams,
        topClearance: 8,
        bottomClearance: 8,
      });
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                isNearViewport = true;
                drawSnapshot();
              }
            },
            { rootMargin: '350px 0px' }
          )
        : null;
    io?.observe(cv);

    if (isNearViewport) {
      drawSnapshot();
    }
    const ro = new ResizeObserver(drawSnapshot);
    ro.observe(cv);
    const mo = new MutationObserver(() => {
      if (hasDrawnOnce) drawSnapshot();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => {
      io?.disconnect();
      ro.disconnect();
      mo.disconnect();
    };
  }, [scene, step, params]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`3D diagram preview for ${label}`}
      className="w-full h-full block"
    />
  );
};
