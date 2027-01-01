export type ExperimentParams = Record<string, number>;

export interface ExperimentPointer {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ExperimentPreset {
  label: string;
  value: number;
  title?: string;
}

export interface ExperimentControl {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit: string;
  markerPercent?: number;
  markerLabel?: string;
  showColorChip?: (val: number) => string;
  presets?: ExperimentPreset[];
}

export interface ExperimentEquation {
  num: string;
  html: string;
}

export interface ExperimentTableRow {
  label: string;
  glyphSvg?: string;
  value: string;
}

export interface ExperimentFootnote {
  glyph: string;
  titleHtml: string;
  bodyHtml: string;
}

export interface ExperimentPlateSpec {
  id: string;
  over: string;
  titleHtml: string;
  dek: string;
  emblemSvg: string;
  bench: {
    sectionTitle?: string;
    sectionTag?: string;
    tabLabel: string;
    viewBox: string;
    renderSvgInner: (params: ExperimentParams) => string;
    parts: Record<string, string>;
    defaultNote: string;
    traceLabel?: string;
    captionHtml: string;
  };
  model: {
    sectionTitle: string;
    tabLabel: string;
    viewBox: string;
    renderSvgInner: (params: ExperimentParams) => string;
    captionHtml: string;
    equations: ExperimentEquation[];
  };
  live: {
    sectionTitle: string;
    tabLabel: string;
    tag?: string;
    canvasShape: 'circle' | 'rect';
    canvasHeight?: number;
    defaultProbeHtml: string;
    controls: ExperimentControl[];
    renderMain: (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      dpr: number,
      params: ExperimentParams,
      pointer: ExperimentPointer | null
    ) => string;
    secondaryTitleLeft: string;
    secondaryTitleRight: string;
    renderSecondary: (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      params: ExperimentParams
    ) => void;
    tableHeaderLeft: string;
    tableHeaderRightHtml: string;
    computeTable: (params: ExperimentParams) => {
      rows: ExperimentTableRow[];
      summaryLeftHtml: string;
      summaryRight: string;
    };
    captionHtml: string;
  };
  footnotes: [ExperimentFootnote, ExperimentFootnote];
  colophonLeft: string;
  colophonRight: string;
}

export const PLATE_INK = '#26201A';
export const PLATE_SOFT = '#6F6452';
export const PLATE_RULE = '#C7BBA0';
export const PLATE_GOLD = '#D6951F';
export const PLATE_RUST = '#B9501F';
export const PLATE_DEEP = '#9C6B0E';
export const PLATE_PAPER = '#F3EDDF';
export const PLATE_PAPER2 = '#EDE4CF';
export const PLATE_WASH = '#E7DCC2';
export const PLATE_TEAL = '#1E6E67';
export const PLATE_BLUE = '#2C5890';

export function wl2rgb(w: number): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;
  if (w < 440) {
    r = (440 - w) / 60;
    b = 1;
  } else if (w < 490) {
    g = (w - 440) / 50;
    b = 1;
  } else if (w < 510) {
    g = 1;
    b = (510 - w) / 20;
  } else if (w < 580) {
    r = (w - 510) / 70;
    g = 1;
  } else if (w < 645) {
    r = 1;
    g = (645 - w) / 65;
  } else {
    r = 1;
  }
  const m = Math.max(r, g, b, 1e-3);
  const G = 0.72;
  return [
    Math.round(Math.pow(r / m, G) * 255),
    Math.round(Math.pow(g / m, G) * 255),
    Math.round(Math.pow(b / m, G) * 255),
  ];
}

export function wlCss(w: number): string {
  const [r, g, b] = wl2rgb(w);
  return `rgb(${r},${g},${b})`;
}

export function ringGaugeSvg(normRadius: number, strokeColor: string): string {
  const r = Math.max(1.5, Math.min(10.8, normRadius * 11)).toFixed(2);
  return `<svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11" fill="none" stroke="rgba(38,32,26,0.28)" stroke-width="1" stroke-dasharray="2 2"/><circle cx="13" cy="13" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="1.6"/></svg>`;
}

export function barGlyphSvg(frac: number, fillColor = PLATE_GOLD): string {
  const w = Math.max(2, Math.min(22, Math.round(frac * 22)));
  return `<svg width="26" height="14" viewBox="0 0 26 14"><rect x="1" y="3" width="24" height="8" rx="1.5" fill="none" stroke="rgba(38,32,26,0.32)" stroke-width="1"/><rect x="2" y="4" width="${w}" height="6" rx="1" fill="${fillColor}"/></svg>`;
}

export function drawArchivalAxes(
  ctx: CanvasRenderingContext2D,
  padL: number,
  padT: number,
  padR: number,
  padB: number,
  W: number,
  H: number,
  xLbl: string,
  yLbl: string
): void {
  ctx.strokeStyle = 'rgba(38,32,26,0.55)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(padL, padT);
  ctx.lineTo(padL, H - padB);
  ctx.lineTo(W - padR, H - padB);
  ctx.stroke();

  ctx.fillStyle = PLATE_SOFT;
  ctx.font = '9px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(yLbl, padL + 4, padT + 8);
  ctx.textAlign = 'right';
  ctx.fillText(xLbl, W - padR, H - padB + 12);
}
