'use client';

import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  Builder,
  CanvasPalette,
  DEFAULT_CANVAS_PALETTE,
  PrimitiveItem,
  DynamicCallback,
} from './Builder';
import {
  buildPaperGridOffscreen,
  readThemeCanvasPalette,
  renderSceneFrame,
} from './renderSceneStep';
import { SceneDefinition, SvgDiagram } from '@/types/syllabus';
import { SvgDiagramViewer, UnitDiagramItem } from '@/components/study/SvgDiagramViewer';
import { StageErrorBoundary } from './StageErrorBoundary';
import { Zap } from 'lucide-react';

export interface NotebookCanvas3DProps {
  scene: SceneDefinition;
  subjectShortName: string;
  unitIndex: number;
  totalUnits: number;
  unitTitle: string;
  mode?: '3d' | '2d';
  onModeChange?: (nextMode: '3d' | '2d') => void;
  step: number;
  onStepChange: (nextStep: number) => void;
  camera?: { yaw: number; pitch: number; zoom: number };
  onCameraChange?: (nextCamera: { yaw: number; pitch: number; zoom: number }) => void;
  sliderValues?: Record<string, number>;
  onSliderValuesChange?: (nextValues: Record<string, number>) => void;
  diagramIndex?: number;
  onDiagramIndexChange?: (nextIdx: number) => void;
  unitDiagrams?: UnitDiagramItem[];
  diagrams?: SvgDiagram[];
  batterySaver?: boolean;
  onToggleBatterySaver?: () => void;
  initialSpin?: boolean;
  initialPlaying?: boolean;
  initialZoom?: number;
}

export const NotebookCanvas3D: React.FC<NotebookCanvas3DProps> = ({
  scene,
  subjectShortName,
  unitIndex,
  totalUnits,
  unitTitle,
  mode = '3d',
  onModeChange,
  step,
  onStepChange,
  camera,
  onCameraChange,
  sliderValues,
  onSliderValuesChange,
  diagramIndex = 0,
  onDiagramIndexChange,
  unitDiagrams = [],
  diagrams = [],
  batterySaver = false,
  onToggleBatterySaver,
  initialSpin = false,
  initialPlaying = true,
  initialZoom = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Fallback for diagrams if unitDiagrams is empty
  const activeDiagrams = useMemo<UnitDiagramItem[]>(() => {
    if (unitDiagrams.length > 0) return unitDiagrams;
    if (diagrams.length > 0) {
      return diagrams.map((dg, i) => ({
        title: `${subjectShortName} Diagram #${i + 1}`,
        svg: dg.svg,
        caption: dg.c,
      }));
    }
    return [];
  }, [unitDiagrams, diagrams, subjectShortName]);

  const [playing, setPlaying] = useState<boolean>(initialPlaying);
  const [showHint, setShowHint] = useState<boolean>(true);
  const [slidersOpen, setSlidersOpen] = useState<boolean>(true);
  const [redrawMode, setRedrawMode] = useState<boolean>(false);
  const [canvasError, setCanvasError] = useState<string | null>(null);

  // Controlled mode state
  const stageMode = mode;
  const handleModeChange = useCallback(
    (nextMode: '3d' | '2d') => {
      onModeChange?.(nextMode);
    },
    [onModeChange]
  );

  // Keep latest callbacks in refs so RAF loop and listeners never tear down during drag/pinch
  const onCameraChangeRef = useRef(onCameraChange);
  onCameraChangeRef.current = onCameraChange;
  const handleModeChangeRef = useRef(handleModeChange);
  handleModeChangeRef.current = handleModeChange;
  const cameraCommitTimerRef = useRef<number | null>(null);

  // Keyboard shortcut D / d to toggle 3D and 2D mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'd' || e.key === 'D') {
        const target = e.target as HTMLElement | null;
        if (
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target?.getAttribute('contenteditable') === 'true'
        ) {
          return;
        }
        e.preventDefault();
        handleModeChange(stageMode === '3d' ? '2d' : '3d');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stageMode, handleModeChange]);

  // Mutable engine state stored in ref to avoid re-creating RAF loop on every frame
  const engineRef = useRef<{
    yaw: number;
    pitch: number;
    zoom: number;
    idle: number;
    time: number;
    last: number;
    step: number;
    stepT: number;
    spin: boolean;
    playing: boolean;
    drag: { x: number; y: number } | null;
    pinchDist: number | null;
    W: number;
    H: number;
    dpr: number;
    unit: number;
    ofsY: number;
    bg: HTMLCanvasElement | null;
    stat: PrimitiveItem[];
    dyns: DynamicCallback[];
    scene: SceneDefinition;
    params: Record<string, number>;
  }>({
    yaw: camera?.yaw ?? scene.cam?.yaw ?? -0.55,
    pitch: camera?.pitch ?? scene.cam?.pitch ?? 0.3,
    zoom: camera?.zoom ?? scene.cam?.zoom ?? initialZoom,
    idle: 0,
    time: 0,
    last: 0,
    step: 0,
    stepT: 0,
    spin: initialSpin,
    playing: initialPlaying,
    drag: null,
    pinchDist: null,
    W: 100,
    H: 100,
    dpr: 1,
    unit: 40,
    ofsY: 0,
    bg: null,
    stat: [],
    dyns: [],
    scene,
    params: {},
  });

  const scheduleCameraSync = useCallback((immediate = false) => {
    if (cameraCommitTimerRef.current !== null) {
      window.clearTimeout(cameraCommitTimerRef.current);
      cameraCommitTimerRef.current = null;
    }
    const flush = () => {
      const eng = engineRef.current;
      onCameraChangeRef.current?.({ yaw: eng.yaw, pitch: eng.pitch, zoom: eng.zoom });
    };
    if (immediate) {
      flush();
    } else {
      cameraCommitTimerRef.current = window.setTimeout(flush, 250);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (cameraCommitTimerRef.current !== null) {
        window.clearTimeout(cameraCommitTimerRef.current);
      }
    };
  }, []);

  // Keep camera state synced without clobbering active drag/touch gestures
  useEffect(() => {
    const eng = engineRef.current;
    if (!camera || eng.drag) return;
    if (
      Math.abs(eng.yaw - camera.yaw) > 0.001 ||
      Math.abs(eng.pitch - camera.pitch) > 0.001 ||
      Math.abs(eng.zoom - camera.zoom) > 0.001
    ) {
      eng.yaw = camera.yaw;
      eng.pitch = camera.pitch;
      eng.zoom = camera.zoom;
    }
  }, [camera]);

  // Build static/dynamic primitives ONLY when scene changes (prevents 60fps fade flicker and rebuild lag)
  const initialStepRef = useRef(step);
  initialStepRef.current = step;
  const initialCamRef = useRef(camera);
  initialCamRef.current = camera;
  const initialSlidersRef = useRef(sliderValues);
  initialSlidersRef.current = sliderValues;

  useEffect(() => {
    const B = new Builder(scene.steps);
    scene.build(B);
    const eng = engineRef.current;
    eng.scene = scene;
    eng.stat = B.items;
    eng.dyns = B.dyns;
    const cam = initialCamRef.current;
    if (!cam) {
      eng.yaw = scene.cam?.yaw ?? -0.55;
      eng.pitch = scene.cam?.pitch ?? 0.3;
      eng.zoom = scene.cam?.zoom ?? 1;
    } else {
      eng.yaw = cam.yaw;
      eng.pitch = cam.pitch;
      eng.zoom = cam.zoom;
    }
    eng.idle = 0;
    eng.step = initialStepRef.current;
    eng.stepT = performance.now();

    const initParams: Record<string, number> = {};
    if (scene.params) {
      for (const p of scene.params) {
        initParams[p.id] = initialSlidersRef.current?.[p.id] ?? p.defaultVal;
      }
    }
    eng.params = initParams;
  }, [scene]);

  useEffect(() => {
    if (sliderValues) {
      engineRef.current.params = sliderValues;
    }
  }, [sliderValues]);

  useEffect(() => {
    engineRef.current.step = Math.max(0, Math.min(scene.steps.length - 1, step));
    engineRef.current.stepT = performance.now();
  }, [step, scene.steps.length]);

  useEffect(() => {
    engineRef.current.playing = playing;
  }, [playing]);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  const resetView = useCallback(() => {
    const eng = engineRef.current;
    const newYaw = eng.scene.cam?.yaw ?? -0.55;
    const newPitch = eng.scene.cam?.pitch ?? 0.3;
    const newZoom = eng.scene.cam?.zoom ?? 1;
    eng.yaw = newYaw;
    eng.pitch = newPitch;
    eng.zoom = newZoom;
    eng.idle = 0;
    scheduleCameraSync(true);
  }, [scheduleCameraSync]);

  const handleZoom = useCallback(
    (factor: number) => {
      const eng = engineRef.current;
      const newZoom = Math.max(0.45, Math.min(3.2, eng.zoom * factor));
      eng.zoom = newZoom;
      eng.idle = 0;
      scheduleCameraSync(false);
    },
    [scheduleCameraSync]
  );

  // Canvas Drawing & Lifecycle (Single Loop, ResizeObserver, Battery Saver)
  const rafIdRef = useRef<number>(0);
  const isLoopActiveRef = useRef<boolean>(false);
  const isOffscreenRef = useRef<boolean>(false);
  const lastFrameTimeRef = useRef<number>(0);
  const drawErrorCountRef = useRef<number>(0);
  const paletteCacheRef = useRef<{ theme: string; palette: CanvasPalette }>({
    theme: '',
    palette: DEFAULT_CANVAS_PALETTE,
  });

  // Track mount count once per component lifecycle (must stay 1 across theme switches)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).__3dCanvasMountCount = ((window as any).__3dCanvasMountCount || 0) + 1;
    }
  }, []);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const getPalette = (): CanvasPalette => {
      const theme = document.documentElement.getAttribute('data-theme') || 'paper';
      if (paletteCacheRef.current.theme === theme) {
        return paletteCacheRef.current.palette;
      }
      const palette = readThemeCanvasPalette();
      paletteCacheRef.current = { theme, palette };
      return palette;
    };

    // Non-compounding backing-store measurement
    const rebuildPaperBackground = () => {
      const eng = engineRef.current;
      const r = cv.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return; // Ignore 0x0

      const dpr = batterySaver ? 1 : Math.min(2, window.devicePixelRatio || 1);
      eng.W = Math.max(10, r.width);
      eng.H = Math.max(10, r.height);
      eng.dpr = dpr;

      cv.width = Math.round(eng.W * dpr);
      cv.height = Math.round(eng.H * dpr);

      // Non-compounding backing-store transformation
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pal = getPalette();
      eng.bg = buildPaperGridOffscreen(eng.W, eng.H, dpr, pal);
      // Slight vertical offset so 3D figure clears top-right tools HUD cleanly
      eng.ofsY = -Math.round(Math.min(14, Math.max(6, eng.H * 0.02)));

      // Update test hook info
      if (typeof window !== 'undefined') {
        (window as any).__3dCanvasWidth = cv.width;
        (window as any).__3dCanvasHeight = cv.height;
      }
    };

    const drawFrame = () => {
      try {
        const pal = getPalette();
        const eng = engineRef.current;
        eng.unit = Math.min(eng.W / 14.5, eng.H / 9.2) * eng.zoom;
        const fade = Math.min(1, (performance.now() - eng.stepT) / 450);

        renderSceneFrame({
          ctx,
          W: eng.W,
          H: eng.H,
          dpr: eng.dpr,
          bg: eng.bg,
          pal,
          scene: eng.scene,
          stat: eng.stat,
          dyns: eng.dyns,
          step: eng.step,
          yaw: eng.yaw,
          pitch: eng.pitch,
          zoom: eng.zoom,
          ofsY: eng.ofsY,
          time: eng.time,
          idle: eng.idle,
          fade,
          params: eng.params,
        });

        drawErrorCountRef.current = 0;
      } catch (err) {
        drawErrorCountRef.current += 1;
        if (drawErrorCountRef.current >= 3) {
          setCanvasError('Repeated canvas drawing error. Switched to 2D Exam Sketchbook.');
          handleModeChangeRef.current?.('2d');
        }
      }
    };

    // Single rAF Loop with pausing & battery saver
    const loop = (now: number) => {
      if (stageMode === '2d' || document.hidden || isOffscreenRef.current) {
        isLoopActiveRef.current = false;
        if (typeof window !== 'undefined') {
          (window as any).__3dLoopActiveCount = 0;
        }
        return;
      }

      // 30 FPS Cap when Battery Saver is enabled
      if (batterySaver) {
        if (now - lastFrameTimeRef.current < 32) {
          rafIdRef.current = requestAnimationFrame(loop);
          return;
        }
      }
      lastFrameTimeRef.current = now;

      const eng = engineRef.current;
      if (!eng.last) eng.last = now;
      const dt = Math.min(0.06, (now - eng.last) / 1000);
      eng.last = now;

      if (eng.playing) eng.time += dt;
      if (!eng.drag) eng.idle += dt;
      if (eng.spin && !eng.drag) {
        eng.yaw += dt * 0.35;
      }
      drawFrame();

      rafIdRef.current = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (isLoopActiveRef.current) return;
      if (stageMode === '2d' || document.hidden || isOffscreenRef.current) return;
      isLoopActiveRef.current = true;
      engineRef.current.last = performance.now();
      if (typeof window !== 'undefined') {
        (window as any).__3dLoopActiveCount = 1;
      }
      rafIdRef.current = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      isLoopActiveRef.current = false;
      if (typeof window !== 'undefined') {
        (window as any).__3dLoopActiveCount = 0;
      }
    };

    rebuildPaperBackground();
    drawFrame();
    startLoop();

    // Touch event variables for multi-touch pinch zoom & 1-finger rotate
    let touchStartDist: number | null = null;
    let touchStartZoom = 1;

    // Dedicated Touch Event Listeners (iOS Safari, Android Chrome, touchscreens)
    const onTouchStart = (e: TouchEvent) => {
      engineRef.current.idle = 0;
      if (e.touches.length === 1) {
        // Single finger: rotate model
        engineRef.current.drag = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        touchStartDist = null;
      } else if (e.touches.length >= 2) {
        // Two fingers: initialize pinch-to-zoom
        engineRef.current.drag = null;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        touchStartDist = Math.hypot(dx, dy);
        touchStartZoom = engineRef.current.zoom;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      engineRef.current.idle = 0;
      const eng = engineRef.current;
      const drag = eng.drag;
      if (e.touches.length === 1 && drag) {
        e.preventDefault();
        eng.yaw += (e.touches[0].clientX - drag.x) * 0.008;
        eng.pitch = Math.max(-1.35, Math.min(1.35, eng.pitch + (e.touches[0].clientY - drag.y) * 0.006));
        eng.drag = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length >= 2 && touchStartDist && touchStartDist > 0) {
        e.preventDefault();
        engineRef.current.drag = null;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const currentDist = Math.hypot(dx, dy);
        if (currentDist > 0) {
          const ratio = currentDist / touchStartDist;
          const nextZoom = Math.max(0.45, Math.min(3.2, touchStartZoom * ratio));
          engineRef.current.zoom = nextZoom;
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        // Finger lifted, 1 finger left: resume drag
        engineRef.current.drag = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        touchStartDist = null;
      } else if (e.touches.length === 0) {
        engineRef.current.drag = null;
        touchStartDist = null;
        scheduleCameraSync(true);
      }
    };

    // Pointer Event Listeners (strictly mouse / pen)
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      engineRef.current.drag = { x: e.clientX, y: e.clientY };
      engineRef.current.idle = 0;
      try {
        cv.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const eng = engineRef.current;
      if (!eng.drag) return;
      eng.yaw += (e.clientX - eng.drag.x) * 0.008;
      eng.pitch = Math.max(-1.35, Math.min(1.35, eng.pitch + (e.clientY - eng.drag.y) * 0.006));
      eng.drag = { x: e.clientX, y: e.clientY };
      eng.idle = 0;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      engineRef.current.drag = null;
      scheduleCameraSync(true);
      try {
        if (cv.hasPointerCapture(e.pointerId)) {
          cv.releasePointerCapture(e.pointerId);
        }
      } catch {}
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const eng = engineRef.current;
      const nextZoom = Math.max(0.45, Math.min(3.2, eng.zoom * Math.exp(-e.deltaY * 0.0012)));
      eng.zoom = nextZoom;
      eng.idle = 0;
      scheduleCameraSync(false);
    };

    // Attach listeners
    cv.addEventListener('touchstart', onTouchStart, { passive: false });
    cv.addEventListener('touchmove', onTouchMove, { passive: false });
    cv.addEventListener('touchend', onTouchEnd);
    cv.addEventListener('touchcancel', onTouchEnd);
    cv.addEventListener('pointerdown', onPointerDown);
    cv.addEventListener('pointermove', onPointerMove);
    cv.addEventListener('pointerup', onPointerUp);
    cv.addEventListener('pointercancel', onPointerUp);
    cv.addEventListener('wheel', onWheel, { passive: false });

    // ResizeObserver & immediate redraw after canvas resize (avoids blank frames on reparent/battery-saver)
    const onResize = () => {
      rebuildPaperBackground();
      if (stageMode === '3d') {
        drawFrame();
      }
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(cv);
    window.addEventListener('resize', onResize);

    // Page visibility change handler
    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (stageMode === '3d') {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // IntersectionObserver to pause loop when scrolled off-screen
    const intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      isOffscreenRef.current = !entry.isIntersecting;
      if (!entry.isIntersecting) {
        stopLoop();
      } else if (stageMode === '3d' && !document.hidden) {
        startLoop();
      }
    });
    intersectionObserver.observe(cv);

    // Theme attribute observer: updates cached palette & redraws within 1 frame without remounting
    const themeObserver = new MutationObserver(() => {
      paletteCacheRef.current.theme = '';
      rebuildPaperBackground();
      drawFrame();
      if (typeof window !== 'undefined') {
        (window as any).__3dCanvasLastTheme = document.documentElement.getAttribute('data-theme') || 'paper';
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      stopLoop();
      themeObserver.disconnect();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      cv.removeEventListener('pointerdown', onPointerDown);
      cv.removeEventListener('pointermove', onPointerMove);
      cv.removeEventListener('pointerup', onPointerUp);
      cv.removeEventListener('pointercancel', onPointerUp);
      cv.removeEventListener('wheel', onWheel);
      cv.removeEventListener('touchstart', onTouchStart);
      cv.removeEventListener('touchmove', onTouchMove);
      cv.removeEventListener('touchend', onTouchEnd);
    };
  }, [stageMode, batterySaver, scheduleCameraSync]);

  // Synchronize window test hooks for Playwright tests
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).__3dCanvasReady = true;
      (window as any).__3dLoopActiveCount = stageMode === '3d' && isLoopActiveRef.current ? 1 : 0;
      (window as any).__3dCanvasWidth = canvasRef.current?.width || 0;
      (window as any).__3dCanvasHeight = canvasRef.current?.height || 0;
      (window as any).__3dLastStep = step;
      (window as any).__3dMode = stageMode;
      (window as any).__3dSliderValues = engineRef.current.params;
    }
  }, [stageMode, step, sliderValues]);

  const labStepIndex = scene.steps.findIndex(
    (s) =>
      s.t.toLowerCase().includes('live parameter lab') ||
      s.t.toLowerCase().includes('live:') ||
      s.t.toLowerCase().includes('live ')
  );
  const isLabStep = labStepIndex !== -1 ? step === labStepIndex : true;

  return (
    <StageErrorBoundary onFallbackTo2D={() => handleModeChange('2d')}>
      <section id="stage" ref={containerRef} className="h-full">
        {/* Error Notice if Repeated Canvas Errors occur */}
        {canvasError && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 bg-[var(--surface-highlight)] border border-accentGold text-ink text-xs px-3 py-1 rounded shadow flex items-center gap-2">
            <span>{canvasError}</span>
            <button
              type="button"
              onClick={() => setCanvasError(null)}
              className="font-bold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Viewport: Renders both 3D Canvas (NEVER unmounted) and 2D Viewer without layout shift */}
        <div id="stage-viewport">
          {/* Persistent 3D Canvas (double-click to reset view) */}
          <canvas
            ref={canvasRef}
            id="cv"
            onDoubleClick={resetView}
            aria-label={`Interactive 3D diagram for ${unitTitle}`}
            style={{
              visibility: stageMode === '3d' ? 'visible' : 'hidden',
              pointerEvents: stageMode === '3d' ? 'auto' : 'none',
            }}
          />

          {/* 3D Title Overlay (screen-reader only so canvas stays clean without corner text) */}
          <div id="ovt" className="sr-only">
            <span className="k">
              {subjectShortName} · UNIT {unitIndex + 1} OF {totalUnits}
            </span>
            <h1>{unitTitle}</h1>
          </div>

          {/* 3D Interaction Hint */}
          <div
            id="hint"
            style={{
              opacity: stageMode === '3d' && showHint ? 1 : 0,
              visibility: stageMode === '3d' ? 'visible' : 'hidden',
              pointerEvents: 'none',
            }}
          >
            drag to turn · dbl-click to reset
          </div>

          {/* Persistent 2D SVG Diagram Viewer (overlaid when mode === '2d') */}
          <div
            style={{
              visibility: stageMode === '2d' ? 'visible' : 'hidden',
              pointerEvents: stageMode === '2d' ? 'auto' : 'none',
            }}
            className="absolute inset-0 w-full h-full"
          >
            <SvgDiagramViewer
              diagrams={activeDiagrams}
              subjectShortName={subjectShortName}
              activeIdx={diagramIndex}
              onSelectDiagram={(idx) => onDiagramIndexChange?.(idx)}
              onSwitchTo3D={() => handleModeChange('3d')}
              redrawMode={redrawMode}
              onToggleRedrawMode={() => setRedrawMode((r) => !r)}
            />
          </div>

          {/* Stage Tools Toolbar */}
          <div id="tools">
            {/* Segmented Control 3D | 2D with aria-pressed */}
            <div
              className="flex items-center rounded-full border-[1.5px] border-ink bg-paper p-0.5 shadow-sm"
              role="group"
              aria-label="Stage view mode"
            >
              <button
                type="button"
                onClick={() => handleModeChange('3d')}
                aria-pressed={stageMode === '3d'}
                title="Switch to 3D Canvas (Shortcut: D)"
                className={`px-3 py-1 text-xs font-hand font-bold rounded-full transition-colors ${
                  stageMode === '3d' ? 'bg-ink text-paper' : 'text-dim hover:text-ink'
                }`}
              >
                3D
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('2d')}
                aria-pressed={stageMode === '2d'}
                title="Switch to 2D Exam Sketchbook (Shortcut: D)"
                className={`px-3 py-1 text-xs font-hand font-bold rounded-full transition-colors ${
                  stageMode === '2d' ? 'bg-ink text-paper' : 'text-dim hover:text-ink'
                }`}
              >
                2D
              </button>
            </div>

            {/* 3D-Exclusive Playback & Zoom Controls */}
            {stageMode === '3d' && (
              <>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause animation' : 'Play animation'}
                  title="Pause or play motion"
                  className={`tl ${!playing ? 'on' : ''}`}
                >
                  {playing ? (
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5v14M16 5v14" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24">
                      <path d="M7 4l13 8-13 8z" />
                    </svg>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(1.2)}
                  aria-label="Zoom in"
                  className="tl"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(1 / 1.2)}
                  aria-label="Zoom out"
                  className="tl"
                >
                  −
                </button>
              </>
            )}
          </div>
        </div>

        {/* Live Parameter Dock (3D mode with scene parameters) */}
        {stageMode === '3d' && scene.params && scene.params.length > 0 ? (
          <div id="live-dock">
            {isLabStep ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-1 border-b border-dashed border-ink/30">
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-accentRed fill-current" />
                    <span className="text-xs font-mono font-bold tracking-[0.14em] uppercase text-accentRed">
                      LIVE EXPERIMENT PARAMETERS (STEP {labStepIndex + 1})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const reset: Record<string, number> = {};
                        scene.params?.forEach((p) => {
                          reset[p.id] = p.defaultVal;
                        });
                        engineRef.current.params = reset;
                        onSliderValuesChange?.(reset);
                      }}
                      className="text-xs font-mono text-dim hover:text-ink underline decoration-dashed transition-colors"
                      title="Reset sliders to defaults"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlidersOpen((o) => !o)}
                      className="text-xs font-mono text-dim hover:text-ink px-1.5 py-0.5 rounded border border-ink/30"
                      title={slidersOpen ? 'Collapse sliders' : 'Expand sliders'}
                    >
                      {slidersOpen ? '▲ Collapse' : '▼ Expand'}
                    </button>
                  </div>
                </div>
                {slidersOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {scene.params.map((p) => {
                      const val = (sliderValues && sliderValues[p.id]) ?? p.defaultVal;
                      return (
                        <div key={p.id} className="flex flex-col gap-1">
                          <div className="flex justify-between items-baseline text-sm">
                            <label htmlFor={`param-${p.id}`} className="font-semibold text-ink font-sans text-sm">
                              {p.label}
                            </label>
                            <span className="font-bold text-accentRed text-sm font-mono">
                              {typeof val === 'number' && Number.isInteger(p.step) ? val : val.toFixed(2)} {p.unit}
                            </span>
                          </div>
                          <input
                            id={`param-${p.id}`}
                            type="range"
                            min={p.min}
                            max={p.max}
                            step={p.step}
                            value={val}
                            onChange={(e) => {
                              const num = parseFloat(e.target.value);
                              const nextParams = {
                                ...(engineRef.current.params || {}),
                                [p.id]: num,
                              };
                              engineRef.current.params = nextParams;
                              onSliderValuesChange?.(nextParams);
                            }}
                            className="w-full accent-ink cursor-pointer h-2 bg-ink/15 rounded-full"
                          />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : labStepIndex !== -1 ? (
              <div className="flex items-center justify-between text-sm py-0.5">
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-accentRed animate-pulse fill-current" />
                  <span className="font-sans text-sm font-semibold text-ink">
                    Interactive Live Lab on <strong>Step {labStepIndex + 1}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onStepChange(labStepIndex)}
                  className="btn py-1 px-3 text-xs font-sans font-bold text-accentRed hover:text-white hover:bg-accentRed transition-all"
                >
                  Jump to Lab →
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
    </StageErrorBoundary>
  );
};
