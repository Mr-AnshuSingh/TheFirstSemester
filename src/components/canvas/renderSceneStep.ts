import {
  Builder,
  CanvasPalette,
  DEFAULT_CANVAS_PALETTE,
  DynamicCallback,
  PrimitiveItem,
  resolveCanvasColor,
  cos,
  sin,
  PI,
} from './Builder';
import { SceneDefinition, Vec3 } from '@/types/syllabus';

export interface ProjectedEntity {
  it: PrimitiveItem;
  pp: [number, number, number, number][];
  d: number;
  adjX?: number;
  adjY?: number;
  adjSz?: number;
}

export function readThemeCanvasPalette(): CanvasPalette {
  const styles = getComputedStyle(document.documentElement);
  const read = (v: string, fb: string) => styles.getPropertyValue(v).trim() || fb;
  return {
    ink: read('--canvas-ink', DEFAULT_CANVAS_PALETTE.ink),
    red: read('--canvas-red', DEFAULT_CANVAS_PALETTE.red),
    teal: read('--canvas-teal', DEFAULT_CANVAS_PALETTE.teal),
    gold: read('--canvas-gold', DEFAULT_CANVAS_PALETTE.gold),
    blue: read('--canvas-blue', DEFAULT_CANVAS_PALETTE.blue),
    green: read('--canvas-green', DEFAULT_CANVAS_PALETTE.green),
    gray: read('--canvas-gray', DEFAULT_CANVAS_PALETTE.gray),
    pink: read('--canvas-pink', DEFAULT_CANVAS_PALETTE.pink),
    paper: read('--canvas-paper', DEFAULT_CANVAS_PALETTE.paper),
    dotGrid: read('--canvas-dot', DEFAULT_CANVAS_PALETTE.dotGrid),
    spec: read('--canvas-spec', DEFAULT_CANVAS_PALETTE.spec),
  };
}

export function buildPaperGridOffscreen(
  width: number,
  height: number,
  dpr: number,
  pal: CanvasPalette
): HTMLCanvasElement {
  const b = document.createElement('canvas');
  b.width = Math.round(width * dpr);
  b.height = Math.round(height * dpr);
  const c = b.getContext('2d');
  if (c) {
    c.scale(dpr, dpr);
    c.fillStyle = pal.paper;
    c.fillRect(0, 0, width, height);
    c.fillStyle = pal.dotGrid;
    for (let x = 18; x < width; x += 26) {
      for (let y = 18; y < height; y += 26) {
        c.fillRect(x, y, 1.6, 1.6);
      }
    }
  }
  return b;
}

export function buildSceneForRender(scene: SceneDefinition): {
  stat: PrimitiveItem[];
  dyns: DynamicCallback[];
} {
  const b = new Builder(scene.steps);
  scene.build(b);
  return { stat: b.items, dyns: b.dyns };
}

export interface RenderSceneFrameParams {
  ctx: CanvasRenderingContext2D;
  W: number;
  H: number;
  dpr: number;
  bg: HTMLCanvasElement | null;
  pal: CanvasPalette;
  scene: SceneDefinition;
  stat: PrimitiveItem[];
  dyns: DynamicCallback[];
  step: number;
  yaw: number;
  pitch: number;
  zoom: number;
  ofsY: number;
  time: number;
  idle: number;
  fade: number;
  params: Record<string, number>;
}

export function renderSceneFrame({
  ctx,
  W,
  H,
  dpr,
  bg,
  pal,
  scene,
  stat,
  dyns,
  step,
  yaw,
  pitch,
  zoom,
  ofsY,
  time,
  idle,
  fade,
  params,
}: RenderSceneFrameParams): void {
  const unit = Math.min(W / 14.5, H / 9.2) * zoom;
  const sway = idle > 2.2 ? 0.2 * sin((idle - 2.2) * 0.5) : 0;
  const yw = yaw + sway;
  const cy = cos(yw);
  const sy = sin(yw);
  const cp = cos(pitch);
  const sp = sin(pitch);

  const proj = (p: Vec3): [number, number, number, number] => {
    const x = p[0];
    const y = p[1] - (scene.cam?.cy || 0);
    const z = p[2];
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const D = 18;
    const dep = D - z2;
    const sc = D / Math.max(2, dep);
    return [W / 2 + x1 * sc * unit, H / 2 - ofsY - y2 * sc * unit, dep, sc];
  };

  const rough = (pts: number[][], seed: number, amp: number): [number, number][] => {
    const r: [number, number][] = [[pts[0][0], pts[0][1]]];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      const d = Math.hypot(x1 - x0, y1 - y0);
      const n = Math.max(1, Math.round(d / 26));
      for (let j = 1; j <= n; j++) {
        r.push([x0 + ((x1 - x0) * j) / n, y0 + ((y1 - y0) * j) / n]);
      }
    }
    let s = 0;
    return r.map((q, i) => {
      if (i) s += Math.hypot(q[0] - r[i - 1][0], q[1] - r[i - 1][1]);
      const a = r[Math.max(0, i - 1)];
      const b = r[Math.min(r.length - 1, i + 1)];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1;
      const o = (sin(s * 0.06 + seed) + 0.6 * sin(s * 0.17 + seed * 1.7)) * amp;
      return [q[0] - (dy / l) * o, q[1] + (dx / l) * o];
    });
  };

  const tracePath = (pts: [number, number][], close?: boolean) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    const l = pts[pts.length - 1];
    ctx.lineTo(l[0], l[1]);
    if (close) ctx.closePath();
  };

  const stroke = (
    pp: number[][],
    it: PrimitiveItem,
    w: number,
    col: string,
    lite: boolean,
    close?: boolean
  ) => {
    const spArr = pp.map((p) => [p[0], p[1]]);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(it.o.d ? it.o.d.map((v) => v) : []);
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    tracePath(rough(spArr, it.id * 1.31, 1.2), close);
    ctx.stroke();
    if (!lite && w >= 1.6) {
      ctx.globalAlpha *= 0.5;
      ctx.lineWidth = w * 0.5;
      tracePath(rough(spArr, it.id * 2.7 + 4, 1.7), close);
      ctx.stroke();
      ctx.globalAlpha /= 0.5;
    }
    ctx.setLineDash([]);
  };

  const drawItem = (e: ProjectedEntity, lite: boolean) => {
    const it = e.it;
    const o = it.o;
    const pp = e.pp;
    const col = resolveCanvasColor(o.c, pal, 'ink');
    const zs = Math.max(0.75, Math.min(1.4, Math.sqrt(zoom)));

    if (it.k === 'L') {
      stroke(pp, it, (o.w || 2.2) * zs, col, lite, false);
    } else if (it.k === 'A') {
      const [p, q] = pp;
      const dx = q[0] - p[0];
      const dy = q[1] - p[1];
      const l = Math.hypot(dx, dy);
      if (l < 2) return;
      const ux = dx / l;
      const uy = dy / l;
      const hl = Math.min(13 * zs, l * 0.6);
      const bx = q[0] - ux * hl;
      const by = q[1] - uy * hl;
      stroke([p, [bx, by]], it, (o.w || 2.4) * zs, col, lite, false);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(q[0], q[1]);
      ctx.lineTo(bx - uy * hl * 0.42, by + ux * hl * 0.42);
      ctx.lineTo(bx + uy * hl * 0.42, by - ux * hl * 0.42);
      ctx.closePath();
      ctx.fill();
    } else if (it.k === 'P') {
      const spArr = pp.map((p) => [p[0], p[1]]);
      if (o.f) {
        const alpha = typeof o.a === 'number' ? o.a : 0.2;
        ctx.globalAlpha *= alpha;
        ctx.fillStyle = resolveCanvasColor(o.f, pal, 'ink');
        ctx.beginPath();
        spArr.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha /= alpha;
      }
      if (!o.nostroke) {
        stroke(pp.concat([pp[0]]), it, (o.w || 1.5) * zs, col, true, true);
      }
    } else if (it.k === 'D') {
      const sc = pp[0][3];
      const r = Math.max(3, (it.r || 3) * sc * unit);
      const f = resolveCanvasColor(o.f, pal, 'ink');
      ctx.fillStyle = f;
      ctx.globalAlpha *= 0.88;
      ctx.beginPath();
      ctx.arc(pp[0][0], pp[0][1], r, 0, 2 * PI);
      ctx.fill();
      ctx.globalAlpha /= 0.88;
      const ring: number[][] = [];
      for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * 2 * PI;
        ring.push([pp[0][0] + cos(a) * r, pp[0][1] + sin(a) * r, 0]);
      }
      stroke(ring, it, 1.4, pal.ink, true, true);
      ctx.fillStyle = pal.spec;
      ctx.beginPath();
      ctx.arc(pp[0][0] - r * 0.3, pp[0][1] - r * 0.3, r * 0.22, 0, 2 * PI);
      ctx.fill();
    }
  };

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (bg) {
    ctx.drawImage(bg, 0, 0);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const rawItems: PrimitiveItem[] = [];
  for (const it of stat) {
    if (it.only ? it.step === step : it.step <= step) {
      rawItems.push(it);
    }
  }
  if (dyns.length > 0) {
    for (const d of dyns) {
      if (!(d.only ? d.step === step : d.step <= step)) continue;
      const dB = new Builder(scene.steps);
      dB.idBase = 10000 + d.step * 500;
      dB.step = d.step;
      dB.only = d.only;
      d.fn(time, dB, params);
      for (const it of dB.items) {
        it.step = d.step;
        it.only = d.only;
        rawItems.push(it);
      }
    }
  }

  const lite = rawItems.length > 900;
  const list: ProjectedEntity[] = [];
  const texts: ProjectedEntity[] = [];

  for (const it of rawItems) {
    const pp = it.pts.map((p) => proj(p));
    let d = 0;
    for (const p of pp) d += p[2];
    d /= pp.length || 1;
    const e: ProjectedEntity = { it, pp, d };
    if (it.k === 'T') texts.push(e);
    else list.push(e);
  }

  list.sort((a, b) => b.d - a.d);

  for (const e of list) {
    const a = e.it.step === step && step > 0 ? fade : 1;
    ctx.globalAlpha = a;
    drawItem(e, lite);
  }
  ctx.globalAlpha = 1;

  interface TextLabelLayout {
    e: ProjectedEntity;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
    sz: number;
  }
  const textLabels: TextLabelLayout[] = [];
  const zs = Math.max(0.85, Math.min(1.25, Math.sqrt(zoom))) * Math.min(1, Math.max(0.6, W / 760));
  for (const e of texts) {
    if (e.pp[0]) {
      const pt = e.pp[0];
      const sz = (e.it.o?.sz || 19) * zs;
      const str = e.it.str || '';
      const estWidth = str.length * sz * 0.52;
      const estHeight = sz * 1.15;
      let left = pt[0] + (e.it.o?.dx || 0);
      const top = pt[1] + (e.it.o?.dy || 0) - estHeight / 2;

      if (e.it.o?.a === 'center' || !e.it.o?.a) left -= estWidth / 2;
      else if (e.it.o?.a === 'right') left -= estWidth;

      left = Math.max(10, Math.min(W - estWidth - 10, left));
      const clampedTop = Math.max(10, Math.min(H - estHeight - 10, top));

      textLabels.push({
        e,
        minX: left,
        maxX: left + estWidth,
        minY: clampedTop,
        maxY: clampedTop + estHeight,
        sz,
      });
    }
  }

  for (let iter = 0; iter < 12; iter++) {
    let anyOverlap = false;
    for (let i = 0; i < textLabels.length; i++) {
      for (let j = i + 1; j < textLabels.length; j++) {
        const a = textLabels[i];
        const b = textLabels[j];
        const dx = (a.minX + a.maxX) / 2 - (b.minX + b.maxX) / 2;
        const dy = (a.minY + a.maxY) / 2 - (b.minY + b.maxY) / 2;
        const overlapX = (a.maxX - a.minX + b.maxX - b.minX) / 2 - Math.abs(dx);
        const overlapY = (a.maxY - a.minY + b.maxY - b.minY) / 2 - Math.abs(dy);

        if (overlapX > 0 && overlapY > 0) {
          anyOverlap = true;
          if (overlapX < overlapY && Math.abs(dx) > 0.5) {
            const shiftX = overlapX / 2 + 1.2;
            const dirX = dx >= 0 ? 1 : -1;
            a.minX += shiftX * dirX;
            a.maxX += shiftX * dirX;
            b.minX -= shiftX * dirX;
            b.maxX -= shiftX * dirX;
          } else {
            const shiftY = overlapY / 2 + 1.2;
            const dirY = dy >= 0 ? 1 : -1;
            a.minY += shiftY * dirY;
            a.maxY += shiftY * dirY;
            b.minY -= shiftY * dirY;
            b.maxY -= shiftY * dirY;
          }
        }
      }
    }
    if (!anyOverlap) break;
  }

  for (const l of textLabels) {
    const align = l.e.it.o?.a || 'center';
    l.e.adjX = align === 'center' ? (l.minX + l.maxX) / 2 : align === 'right' ? l.maxX : l.minX;
    l.e.adjY = (l.minY + l.maxY) / 2;
    l.e.adjSz = l.sz;
  }

  for (const e of texts) {
    const it = e.it;
    const a = it.step === step && step > 0 ? fade : 1;
    ctx.globalAlpha = a;
    const [x, y] = e.pp[0];
    const o = it.o;
    const sz = e.adjSz || (o.sz || 19) * zs;
    ctx.font = `${o.b ? 700 : 500} ${sz}px Caveat, "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`;
    ctx.textAlign = (o.a as CanvasTextAlign) || 'center';
    ctx.textBaseline = 'middle';
    const tx = (e.adjX ?? x) + (o.dx || 0);
    const ty = (e.adjY ?? y) + (o.dy || 0);

    ctx.lineWidth = 5;
    ctx.strokeStyle = pal.paper;
    ctx.lineJoin = 'round';
    ctx.strokeText(it.str || '', tx, ty);

    ctx.fillStyle = resolveCanvasColor(o.c, pal, 'ink');
    ctx.fillText(it.str || '', tx, ty);
  }
  ctx.globalAlpha = 1;
}
