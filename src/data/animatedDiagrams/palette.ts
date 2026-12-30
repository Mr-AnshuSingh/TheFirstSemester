export interface CanvasPalette {
  paper: string;
  paper2: string;
  head: string;
  panel: string;
  panel2: string;
  stroke: string;
  purple: string;
  pfill: string;
  green: string;
  gfill: string;
  orange: string;
  ofill: string;
  dark: string;
  gray: string;
  red: string;
  amber: string;
}

export interface DiagramControlSpec {
  id: string;
  label: string;
  type: 'range' | 'toggle';
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number;
  unit?: string;
  onLabel?: string;
  offLabel?: string;
}

export type DiagramParams = Record<string, number>;

export type CanvasAnimFn = (
  ctx: CanvasRenderingContext2D,
  t: number,
  W: number,
  H: number,
  params?: DiagramParams
) => void;

function readRgbVar(style: CSSStyleDeclaration | null, name: string, fallback: string): string {
  if (!style) return fallback;
  const raw = style.getPropertyValue(name).trim();
  if (!raw) return fallback;
  return raw.replace(/\s+/g, ', ');
}

export function getThemeCanvasPalette(): CanvasPalette {
  const style =
    typeof window !== 'undefined' && typeof document !== 'undefined'
      ? window.getComputedStyle(document.documentElement)
      : null;

  const paperRgb = readRgbVar(style, '--paper-rgb', '246, 240, 225');
  const paper2Rgb = readRgbVar(style, '--paper2-rgb', '239, 231, 210');
  const inkRgb = readRgbVar(style, '--ink-rgb', '43, 42, 40');
  const dimRgb = readRgbVar(style, '--tw-dim-rgb', '85, 80, 70');
  const redRgb = readRgbVar(style, '--red-rgb', '158, 53, 18');
  const tealRgb = readRgbVar(style, '--teal-rgb', '30, 110, 103');
  const goldRgb = readRgbVar(style, '--gold-rgb', '184, 129, 11');
  const blueRgb = readRgbVar(style, '--blue-rgb', '44, 88, 144');
  const greenRgb = readRgbVar(style, '--green-rgb', '78, 122, 46');

  return {
    paper: `rgb(${paperRgb})`,
    paper2: `rgb(${paper2Rgb})`,
    head: `rgb(${blueRgb})`,
    stroke: `rgb(${blueRgb})`,
    panel: `rgba(${blueRgb}, 0.11)`,
    panel2: `rgba(${blueRgb}, 0.20)`,
    purple: `rgb(${redRgb})`,
    pfill: `rgba(${redRgb}, 0.10)`,
    green: `rgb(${tealRgb})`,
    gfill: `rgba(${tealRgb}, 0.12)`,
    orange: `rgb(${goldRgb})`,
    ofill: `rgba(${goldRgb}, 0.14)`,
    dark: `rgb(${inkRgb})`,
    gray: `rgb(${dimRgb})`,
    red: `rgb(${redRgb})`,
    amber: `rgb(${greenRgb})`,
  };
}

export function rrect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | null,
  stroke: string | null,
  lw = 1
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function text(
  ctx: CanvasRenderingContext2D,
  txt: string,
  x: number,
  y: number,
  size = 12,
  color = '#2b2a28',
  align: CanvasTextAlign = 'center',
  weight = 'normal'
) {
  ctx.font = `${weight} ${size}px Inter, system-ui, sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(txt, x, y);
}

export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = '#2b2a28',
  lw = 2,
  head = 8
) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
}

export function pulse(t: number, p = 2, ph = 0): number {
  return 0.5 + 0.5 * Math.sin((t / p) * Math.PI * 2 + ph);
}

export function dashLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  dash = [4, 3],
  lw = 1.5
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function sineWave(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  amp: number,
  len: number,
  cycles: number,
  color: string,
  lw = 2,
  phase = 0
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  for (let i = 0; i <= len; i++) {
    const yy = y0 + amp * Math.sin((i / len) * cycles * 2 * Math.PI + phase);
    if (i === 0) ctx.moveTo(x0 + i, yy);
    else ctx.lineTo(x0 + i, yy);
  }
  ctx.stroke();
}

export function movingDot(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t: number,
  color = '#b8810b',
  r = 5,
  period = 3
) {
  const k = (t / period) % 1;
  const x = x1 + (x2 - x1) * k;
  const y = y1 + (y2 - y1) * k;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circ(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string | null,
  stroke: string | null,
  lw = 1.5
) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}
