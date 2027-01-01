'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExperimentParams,
  ExperimentPlateSpec,
  ExperimentPointer,
} from '@/data/experimentPlates/types';

interface ExperimentPlateProps {
  spec: ExperimentPlateSpec;
}

export const ExperimentPlate: React.FC<ExperimentPlateProps> = ({ spec }) => {
  const initialParams = useMemo<ExperimentParams>(() => {
    const out: ExperimentParams = {};
    for (const c of spec.live.controls) {
      out[c.id] = c.defaultValue;
    }
    return out;
  }, [spec]);

  const [params, setParams] = useState<ExperimentParams>(initialParams);
  const [tracing, setTracing] = useState(false);
  const [activePart, setActivePart] = useState<string | null>(null);
  const [probeHtml, setProbeHtml] = useState<string>(spec.live.defaultProbeHtml);

  const mainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const profCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<ExperimentPointer | null>(null);
  const benchSvgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    setParams(initialParams);
    setTracing(false);
    setActivePart(null);
    pointerRef.current = null;
    setProbeHtml(spec.live.defaultProbeHtml);
  }, [spec, initialParams]);

  const benchSvgInner = useMemo(
    () => spec.bench.renderSvgInner(params),
    [spec.bench, params]
  );

  const modelSvgInner = useMemo(
    () => spec.model.renderSvgInner(params),
    [spec.model, params]
  );

  const tableData = useMemo(() => spec.live.computeTable(params), [spec.live, params]);

  // Attach hover/focus handlers cleanly to interactive .part elements inside bench SVG
  useEffect(() => {
    const svgEl = benchSvgRef.current;
    if (!svgEl) return;
    const partNodes = Array.from(svgEl.querySelectorAll<SVGGElement>('.part'));
    const cleanups: Array<() => void> = [];

    partNodes.forEach((node) => {
      const partKey = node.getAttribute('data-p');
      if (!partKey) return;
      const enter = () => setActivePart(partKey);
      const leave = () => setActivePart((cur) => (cur === partKey ? null : cur));
      const click = () => setActivePart((cur) => (cur === partKey ? null : partKey));

      node.addEventListener('mouseenter', enter);
      node.addEventListener('focus', enter);
      node.addEventListener('mouseleave', leave);
      node.addEventListener('blur', leave);
      node.addEventListener('click', click);

      cleanups.push(() => {
        node.removeEventListener('mouseenter', enter);
        node.removeEventListener('focus', enter);
        node.removeEventListener('mouseleave', leave);
        node.removeEventListener('blur', leave);
        node.removeEventListener('click', click);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [benchSvgInner]);

  // Repaint main live instrument & secondary profile plot
  const repaintCanvases = React.useCallback(() => {
    const mainCv = mainCanvasRef.current;
    const profCv = profCanvasRef.current;
    const dpr = Math.min(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1);

    if (mainCv) {
      const logicalW = 360;
      const logicalH =
        spec.live.canvasShape === 'circle' ? 360 : spec.live.canvasHeight ?? 260;
      const pxW = Math.round(logicalW * dpr);
      const pxH = Math.round(logicalH * dpr);
      if (mainCv.width !== pxW || mainCv.height !== pxH) {
        mainCv.width = pxW;
        mainCv.height = pxH;
      }
      const ctx = mainCv.getContext('2d');
      if (ctx) {
        const html = spec.live.renderMain(ctx, pxW, pxH, dpr, params, pointerRef.current);
        setProbeHtml(html || spec.live.defaultProbeHtml);
      }
    }

    if (profCv) {
      const PW = 360;
      const PH = 96;
      const pxPW = Math.round(PW * dpr);
      const pxPH = Math.round(PH * dpr);
      if (profCv.width !== pxPW || profCv.height !== pxPH) {
        profCv.width = pxPW;
        profCv.height = pxPH;
      }
      const pctx = profCv.getContext('2d');
      if (pctx) {
        pctx.save();
        pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        pctx.clearRect(0, 0, PW, PH);
        spec.live.renderSecondary(pctx, PW, PH, params);
        pctx.restore();
      }
    }
  }, [params, spec.live]);

  useEffect(() => {
    const id = requestAnimationFrame(repaintCanvases);
    return () => cancelAnimationFrame(id);
  }, [repaintCanvases]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cv = mainCanvasRef.current;
    if (!cv) return;
    const rc = cv.getBoundingClientRect();
    if (!rc.width || !rc.height) return;
    pointerRef.current = {
      x: ((e.clientX - rc.left) / rc.width) * cv.width,
      y: ((e.clientY - rc.top) / rc.height) * cv.height,
      w: cv.width,
      h: cv.height,
    };
    repaintCanvases();
  };

  const handlePointerLeave = () => {
    pointerRef.current = null;
    repaintCanvases();
  };

  const updateParam = (id: string, val: number) => {
    setParams((prev) => ({ ...prev, [id]: val }));
  };

  const noteHtml = activePart && spec.bench.parts[activePart]
    ? spec.bench.parts[activePart]
    : spec.bench.defaultNote;

  return (
    <article className="exp-plate" data-testid={`experiment-plate-${spec.id}`}>
      {/* Shared SVG marker & hatch definitions */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <pattern
            id={`hatch-${spec.id}`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="12"
              stroke="rgba(38,32,26,.55)"
              strokeWidth="1"
            />
          </pattern>
          <marker
            id={`ah-${spec.id}`}
            viewBox="0 0 8 8"
            refX="6.5"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="#D6951F" />
          </marker>
          <marker
            id={`ar-${spec.id}`}
            viewBox="0 0 8 8"
            refX="6.5"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="#B9501F" />
          </marker>
          <marker
            id={`ai-${spec.id}`}
            viewBox="0 0 8 8"
            refX="6.5"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="#26201A" />
          </marker>
        </defs>
      </svg>

      {/* Header */}
      <header>
        <div className="exp-over">
          <span>{spec.over}</span>
          <span className="exp-over-line" />
        </div>
        <div className="exp-title-row">
          <h3
            className="exp-h1"
            dangerouslySetInnerHTML={{ __html: spec.titleHtml }}
          />
          <div
            className="exp-emblem"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: spec.emblemSvg }}
          />
        </div>
        <p className="exp-dek">{spec.dek}</p>
        <div className="exp-hr2" />
      </header>

      {/* Section I — The Bench / Schematic */}
      <div className="exp-sec">
        <b>I</b>
        <span>{spec.bench.sectionTitle || 'THE BENCH'}</span>
        <span className="ln" />
        <span className="tag">{spec.bench.sectionTag || 'SCHEMATIC VIEW'}</span>
      </div>

      <figure className="exp-figblock">
        <span className="exp-figtab">{spec.bench.tabLabel}</span>
        <div className="exp-fig-scroll">
          <svg
            ref={benchSvgRef}
            className={tracing ? 'tracing' : ''}
            viewBox={spec.bench.viewBox}
            role="img"
            aria-label={spec.bench.sectionTitle || 'Experiment Bench Schematic'}
            dangerouslySetInnerHTML={{
              __html: benchSvgInner
                .replace(/url\(#hatch\)/g, `url(#hatch-${spec.id})`)
                .replace(/url\(#ah\)/g, `url(#ah-${spec.id})`)
                .replace(/url\(#ar\)/g, `url(#ar-${spec.id})`)
                .replace(/url\(#ai\)/g, `url(#ai-${spec.id})`),
            }}
          />
        </div>

        <div className="exp-cap-row">
          <figcaption dangerouslySetInnerHTML={{ __html: spec.bench.captionHtml }} />
          <button
            type="button"
            className="exp-trace-btn"
            aria-pressed={tracing}
            onClick={() => setTracing((t) => !t)}
          >
            {spec.bench.traceLabel || 'TRACE FLOW'} · <span className="st">{tracing ? 'ON' : 'OFF'}</span>
          </button>
        </div>
        <div
          className="exp-note-strip"
          aria-live="polite"
          dangerouslySetInnerHTML={{ __html: noteHtml }}
        />
      </figure>

      {/* Sections II & III — Geometry/Model + Live Instrument */}
      <div className="exp-band">
        {/* Left: Geometry / Circuit Model + Equations */}
        <div>
          <div className="exp-sec">
            <b>II</b>
            <span>{spec.model.sectionTitle}</span>
            <span className="ln" />
          </div>
          <figure className="exp-figblock">
            <span className="exp-figtab">{spec.model.tabLabel}</span>
            <div className="exp-fig-scroll f2">
              <svg
                viewBox={spec.model.viewBox}
                role="img"
                aria-label={spec.model.sectionTitle}
                dangerouslySetInnerHTML={{
                  __html: modelSvgInner
                    .replace(/url\(#hatch\)/g, `url(#hatch-${spec.id})`)
                    .replace(/url\(#ah\)/g, `url(#ah-${spec.id})`)
                    .replace(/url\(#ar\)/g, `url(#ar-${spec.id})`)
                    .replace(/url\(#ai\)/g, `url(#ai-${spec.id})`),
                }}
              />
            </div>
            <figcaption dangerouslySetInnerHTML={{ __html: spec.model.captionHtml }} />
          </figure>

          <div className="exp-eqs">
            {spec.model.equations.map((eq) => (
              <div className="exp-eq" key={eq.num}>
                <span className="no">{eq.num}</span>
                <p dangerouslySetInnerHTML={{ __html: eq.html }} />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Live Interactive Instrument + Plot + Table */}
        <div>
          <div className="exp-sec">
            <b>III</b>
            <span>{spec.live.sectionTitle}</span>
            <span className="ln" />
            <span className="tag">{spec.live.tag || 'INTERACTIVE'}</span>
          </div>
          <figure className="exp-figblock">
            <span className="exp-figtab">{spec.live.tabLabel}</span>
            <div className="exp-live-inner">
              <canvas
                ref={mainCanvasRef}
                className={`exp-field-canvas ${spec.live.canvasShape}`}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                aria-label={spec.live.sectionTitle}
              />
              <div
                className="exp-probe"
                aria-live="polite"
                dangerouslySetInnerHTML={{ __html: probeHtml }}
              />

              {spec.live.controls.map((ctrl) => {
                const cur = params[ctrl.id] ?? ctrl.defaultValue;
                const decimals = ctrl.step < 0.05 ? 2 : ctrl.step < 1 ? 1 : 0;
                const chipBg = ctrl.showColorChip ? ctrl.showColorChip(cur) : null;
                return (
                  <div className="exp-ctrl" key={ctrl.id}>
                    <div className="exp-ctrl-top">
                      <span>{ctrl.label}</span>
                      <span style={{ color: 'var(--plate-ink)', fontWeight: 600 }}>
                        {cur.toFixed(decimals)} {ctrl.unit}
                      </span>
                      {chipBg && (
                        <span className="exp-chip" style={{ background: chipBg }} />
                      )}
                    </div>
                    <div className="exp-slider-wrap">
                      <input
                        type="range"
                        min={ctrl.min}
                        max={ctrl.max}
                        step={ctrl.step}
                        value={cur}
                        aria-label={ctrl.label}
                        onChange={(e) => updateParam(ctrl.id, Number(e.target.value))}
                      />
                      {ctrl.markerPercent !== undefined && ctrl.markerLabel && (
                        <div
                          className="exp-marker"
                          style={{ left: `${ctrl.markerPercent}%` }}
                        >
                          <i />
                          <span>{ctrl.markerLabel}</span>
                        </div>
                      )}
                    </div>
                    {ctrl.presets && ctrl.presets.length > 0 && (
                      <div className="exp-presets">
                        <span className="pl">PRESETS</span>
                        {ctrl.presets.map((pre) => (
                          <button
                            key={pre.label}
                            type="button"
                            className={Math.abs(cur - pre.value) < 1e-6 ? 'on' : ''}
                            title={pre.title || pre.label}
                            onClick={() => updateParam(ctrl.id, pre.value)}
                          >
                            {pre.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="exp-mini-h">
                <span>{spec.live.secondaryTitleLeft}</span>
                <span>{spec.live.secondaryTitleRight}</span>
              </div>
              <canvas ref={profCanvasRef} className="exp-prof-canvas" />

              <div className="exp-dtab">
                <div className="hrow">
                  <span>{spec.live.tableHeaderLeft}</span>
                  <span dangerouslySetInnerHTML={{ __html: spec.live.tableHeaderRightHtml }} />
                </div>
                {tableData.rows.map((row, idx) => (
                  <div className="exp-drow" key={idx}>
                    <span className="nn">{row.label}</span>
                    <span
                      className="gg"
                      dangerouslySetInnerHTML={{ __html: row.glyphSvg || '' }}
                    />
                    <span className="dv">{row.value}</span>
                  </div>
                ))}
                <div className="exp-crow">
                  <span dangerouslySetInnerHTML={{ __html: tableData.summaryLeftHtml }} />
                  <span>{tableData.summaryRight}</span>
                </div>
              </div>
            </div>
            <figcaption dangerouslySetInnerHTML={{ __html: spec.live.captionHtml }} />
          </figure>
        </div>
      </div>

      {/* Explanatory Viva Footnotes */}
      <div className="exp-hr2" style={{ marginTop: 28 }} />
      <div className="exp-footnotes">
        {spec.footnotes.map((fn) => (
          <div className="exp-fn" key={fn.glyph}>
            <span className="gl">{fn.glyph}</span>
            <div>
              <h4 dangerouslySetInnerHTML={{ __html: fn.titleHtml }} />
              <p dangerouslySetInnerHTML={{ __html: fn.bodyHtml }} />
            </div>
          </div>
        ))}
      </div>

      <div className="exp-colo">
        <span>{spec.colophonLeft}</span>
        <span>{spec.colophonRight}</span>
      </div>
    </article>
  );
};
