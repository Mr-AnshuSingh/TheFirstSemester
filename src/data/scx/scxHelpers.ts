// @ts-nocheck
import {
  COL,
  PI,
  sin,
  cos,
  sqrt,
  abs,
  exp,
  pow,
  lerp,
  v3,
  plane,
  axes,
} from '@/components/canvas/Builder';
import { DrawOptions, SceneBuilderAPI, Vec3 } from '@/types/syllabus';

export { COL, PI, sin, cos, sqrt, abs, exp, pow, lerp, v3, plane, axes };

export const nd = (B: SceneBuilderAPI, p: Vec3, l: string, c = COL.teal, r = 0.3, o: DrawOptions = {}) => {
  B.D(p, r, { f: c });
  if (l) B.T(p, l, Object.assign({ sz: 19, b: 1, dy: -24 }, o));
};

export const ringPts = (n: number, r: number, c: Vec3 = [0, 0, 0], pl = 'z'): Vec3[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * PI + PI / 2;
    return pl === 'z'
      ? [c[0] + cos(a) * r, c[1] + sin(a) * r, c[2]]
      : [c[0] + cos(a) * r, c[1], c[2] + sin(a) * r];
  });

export const bx = (B: SceneBuilderAPI, p: Vec3, sz: Vec3, l: string, c = COL.gold, o: DrawOptions = {}) => {
  B.X(p, sz, { f: c, a: 0.28 });
  if (l) B.T([p[0], p[1], p[2] + sz[2] / 2 + 0.05], l, Object.assign({ sz: 19, b: 1 }, o));
};

export const tpos = (i: number): Vec3 => {
  const d = Math.floor(Math.log2(i));
  const k = i - (1 << d);
  const n = 1 << d;
  return [((k + 0.5) / n) * 10 - 5, 3 - d * 2, 0];
};

export const zig = (B: SceneBuilderAPI, x0: number, x1: number, y: number, z: number, n: number, a: number, o: DrawOptions) => {
  const p: Vec3[] = [[x0, y, z]];
  for (let i = 0; i < n; i++) p.push([x0 + ((x1 - x0) * (i + 0.5)) / n, y + (i % 2 ? -a : a), z]);
  p.push([x1, y, z]);
  B.L(p, o);
};

export const sineW = (B: SceneBuilderAPI, x0: number, x1: number, y: number, A: number, k: number, ph: number, o: DrawOptions) =>
  B.F((x) => [x, y + A * sin(k * x + ph), 0], x0, x1, Object.assign({ seg: 100 }, o));

export const lab = (B: SceneBuilderAPI, p: Vec3, t: string, o: DrawOptions = {}) =>
  B.T(p, t, Object.assign({ sz: 20, b: 1 }, o));

export function ribbon(B: SceneBuilderAPI, fn: (x: number) => number, x0: number, x1: number, d = 0.8, o: DrawOptions = {}) {
  const n = 26;
  for (let i = 0; i < n; i++) {
    const xa = x0 + ((x1 - x0) * i) / n;
    const xb = x0 + ((x1 - x0) * (i + 1)) / n;
    B.P(
      [
        [xa, fn(xa), 0],
        [xb, fn(xb), 0],
        [xb, fn(xb), -d],
        [xa, fn(xa), -d],
      ],
      { f: o.f || COL.teal, a: 0.13, nostroke: true }
    );
  }
  B.F((x) => [x, fn(x), 0], x0, x1, { c: o.c || COL.ink, w: 2.6 });
  B.F((x) => [x, fn(x), -d], x0, x1, { c: o.c || COL.ink, w: 1.2, d: [5, 4] });
}

export function gam(x: number): number {
  if (x < 0.5) return PI / (sin(PI * x) * gam(1 - x));
  x -= 1;
  const c = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  let a = c[0];
  const t = x + 7.5;
  for (let i = 1; i < 9; i++) a += c[i] / (x + i);
  return sqrt(2 * PI) * pow(t, x + 0.5) * exp(-t) * a;
}

export const arc = (B: SceneBuilderAPI, c: Vec3, r: number, a0: number, a1: number, o: DrawOptions) =>
  B.F((a) => [c[0] + cos(a) * r, c[1] + sin(a) * r, c[2]], a0, a1, o);

export function cylx(B: SceneBuilderAPI, x0: number, x1: number, r: number, o: DrawOptions = {}) {
  const n = 16;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * PI;
    const a1 = ((i + 1) / n) * 2 * PI;
    B.P(
      [
        [x0, cos(a0) * r, sin(a0) * r],
        [x1, cos(a0) * r, sin(a0) * r],
        [x1, cos(a1) * r, sin(a1) * r],
        [x0, cos(a1) * r, sin(a1) * r],
      ],
      Object.assign({ a: 0.16, nostroke: true }, o)
    );
  }
  B.C([x0, 0, 0], r, Object.assign({ n: 'x' }, o, { f: null }));
  B.C([x1, 0, 0], r, Object.assign({ n: 'x' }, o, { f: null }));
}

export function plot(B: SceneBuilderAPI, o: Vec3, w: number, h: number, xl: string, yl: string, t0?: string) {
  B.A([o[0], o[1], o[2]], [o[0] + w, o[1], o[2]], { c: COL.ink, w: 2 });
  B.A([o[0], o[1], o[2]], [o[0], o[1] + h, o[2]], { c: COL.ink, w: 2 });
  B.T([o[0] + w, o[1] - 0.35, o[2]], xl, { sz: 18 });
  B.T([o[0] - 0.2, o[1] + h + 0.35, o[2]], yl, { sz: 18 });
  if (t0) B.T([o[0] + w / 2, o[1] + h + 0.5, o[2]], t0, { b: 1, sz: 22 });
}

export const rnd = (n: number): number => {
  let a = n * 9301 + 49297;
  a = (a * 233280 + 7) % 233280;
  return a / 233280;
};

export const pil = (B: SceneBuilderAPI, x: number, h: number, _l: string, c: string) => {
  B.X([x, h / 2 - 2, 0], [0.9, h, 0.9], { f: c, a: 0.35 });
};
