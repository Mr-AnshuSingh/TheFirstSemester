'use client';

/**
 * Procedural WebGL-free textures, crack geometry, 3D ice shards, snow sprites,
 * and Catmull-Rom button snow-cap SVGs reverse-engineered from reanime.cz's
 * Christmas Frost system (100% offline-first, zero external CDN dependencies).
 */

export interface IceShardSpec {
  id: number;
  clipPath: string;
  polyPoints: string;
  dx: number;
  dy: number;
  dz: number;
  rx: number;
  ry: number;
  rz: number;
  delayMs: number;
  sheenAngle: number;
}

export interface SnowSprites {
  far: string;
  mid: string;
  near: string;
}

let cachedIceSheetUrl: string | null = null;
let cachedFrostUrl: string | null = null;
let cachedSnowSprites: SnowSprites | null = null;

function fnv1a(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawFernBranch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  length: number,
  depth: number,
  alpha: number
) {
  if (depth <= 0 || length < 5) return;
  const ex = x + Math.cos(angle) * length;
  const ey = y + Math.sin(angle) * length;

  ctx.save();
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.lineWidth = Math.max(0.6, depth * 0.65);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(ex, ey);
  ctx.stroke();
  ctx.restore();

  const subCount = 3;
  for (let i = 1; i <= subCount; i++) {
    const t = i / (subCount + 0.35);
    const sx = x + (ex - x) * t;
    const sy = y + (ey - y) * t;
    const subLen = length * (0.48 - t * 0.14);
    drawFernBranch(ctx, sx, sy, angle + 0.62, subLen, depth - 1, alpha * 0.85);
    drawFernBranch(ctx, sx, sy, angle - 0.62, subLen, depth - 1, alpha * 0.85);
  }
}

export function getIceSheetTexture(): string {
  if (cachedIceSheetUrl || typeof document === 'undefined') return cachedIceSheetUrl || '';
  const w = 720;
  const h = 450;
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');
  if (!ctx) return '';

  // Radial blue ice base matching reanime.cz frost palette
  const rg = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.72);
  rg.addColorStop(0, '#c4e3fb');
  rg.addColorStop(0.28, '#86c0f0');
  rg.addColorStop(0.56, '#4f96dc');
  rg.addColorStop(0.82, '#2868ba');
  rg.addColorStop(1, '#11428c');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, w, h);

  // Diagonal icy sheen bands (112deg)
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate((22 * Math.PI) / 180);
  const sheen = ctx.createLinearGradient(-w, 0, w, 0);
  sheen.addColorStop(0, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.32, 'rgba(255,255,255,0.16)');
  sheen.addColorStop(0.42, 'rgba(255,255,255,0.34)');
  sheen.addColorStop(0.55, 'rgba(255,255,255,0.08)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(-w, -h, w * 2, h * 2);
  ctx.restore();

  // Procedural frost ferns creeping from perimeter
  const rng = mulberry32(20261219);
  for (let i = 0; i < 22; i++) {
    const edge = i % 4;
    let bx = 0;
    let by = 0;
    let ang = 0;
    if (edge === 0) {
      bx = rng() * w;
      by = 0;
      ang = Math.PI / 2 + (rng() - 0.5) * 0.8;
    } else if (edge === 1) {
      bx = w;
      by = rng() * h;
      ang = Math.PI + (rng() - 0.5) * 0.8;
    } else if (edge === 2) {
      bx = rng() * w;
      by = h;
      ang = -Math.PI / 2 + (rng() - 0.5) * 0.8;
    } else {
      bx = 0;
      by = rng() * h;
      ang = (rng() - 0.5) * 0.8;
    }
    drawFernBranch(ctx, bx, by, ang, 75 + rng() * 90, 3, 0.24 + rng() * 0.14);
  }

  cachedIceSheetUrl = cv.toDataURL('image/jpeg', 0.86);
  return cachedIceSheetUrl;
}

export function getFrostCreepTexture(): string {
  if (cachedFrostUrl || typeof document === 'undefined') return cachedFrostUrl || '';
  const w = 640;
  const h = 400;
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');
  if (!ctx) return '';

  const rg = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.65);
  rg.addColorStop(0, 'rgba(207, 232, 255, 0.08)');
  rg.addColorStop(0.55, 'rgba(190, 224, 255, 0.42)');
  rg.addColorStop(1, 'rgba(232, 244, 255, 0.86)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, w, h);

  const rng = mulberry32(99173);
  for (let i = 0; i < 34; i++) {
    const corner = i % 4;
    const x = corner === 0 || corner === 2 ? rng() * w * 0.35 : w - rng() * w * 0.35;
    const y = corner === 0 || corner === 1 ? rng() * h * 0.35 : h - rng() * h * 0.35;
    const angle = Math.atan2(h / 2 - y, w / 2 - x) + (rng() - 0.5) * 0.7;
    drawFernBranch(ctx, x, y, angle, 60 + rng() * 95, 3, 0.45 + rng() * 0.25);
  }

  cachedFrostUrl = cv.toDataURL('image/png');
  return cachedFrostUrl;
}

export function getSnowSprites(): SnowSprites {
  if (cachedSnowSprites || typeof document === 'undefined') {
    return cachedSnowSprites || { far: '', mid: '', near: '' };
  }

  const buildLayer = (size: number, count: number, minR: number, maxR: number, seed: number): string => {
    const cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
    const ctx = cv.getContext('2d');
    if (!ctx) return '';

    const rng = mulberry32(seed);
    for (let i = 0; i < count; i++) {
      const x = rng() * size;
      const y = rng() * size;
      const r = minR + rng() * (maxR - minR);
      const alpha = 0.42 + rng() * 0.5;

      // Draw wrapped across edges so CSS repeating tile is 100% seamless
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          const px = x + ox;
          const py = y + oy;
          if (px < -r * 2 || px > size + r * 2 || py < -r * 2 || py > size + r * 2) continue;
          const grad = ctx.createRadialGradient(px, py, 0, px, py, r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.55, `rgba(220, 238, 255, ${alpha * 0.72})`);
          grad.addColorStop(1, 'rgba(200, 228, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    return cv.toDataURL('image/png');
  };

  cachedSnowSprites = {
    far: buildLayer(400, 56, 1.4, 2.7, 101),
    mid: buildLayer(520, 44, 2.4, 4.4, 202),
    near: buildLayer(720, 28, 3.8, 6.8, 303),
  };
  return cachedSnowSprites;
}

/**
 * Generates radial fracture web SVG path strings for the pre-shatter crack stage.
 */
export function buildCrackPaths(): { glowPath: string; finePath: string } {
  const cx = 500;
  const cy = 500;
  const rays = 12;
  const rng = mulberry32(4242);
  let glow = '';
  let fine = '';

  const ringPoints: [number, number][][] = [[], [], []];
  const ringRadii = [110, 240, 395];

  for (let i = 0; i < rays; i++) {
    const baseAngle = (i / rays) * Math.PI * 2 + (rng() - 0.5) * 0.16;
    let px = cx;
    let py = cy;
    let seg = `M ${cx} ${cy}`;

    for (let rIdx = 0; rIdx < ringRadii.length; rIdx++) {
      const dist = ringRadii[rIdx] + (rng() - 0.5) * 28;
      const jitterAng = baseAngle + (rng() - 0.5) * 0.14;
      const nx = Math.round(cx + Math.cos(jitterAng) * dist);
      const ny = Math.round(cy + Math.sin(jitterAng) * dist);
      seg += ` L ${nx} ${ny}`;
      ringPoints[rIdx].push([nx, ny]);
      px = nx;
      py = ny;
    }

    const endX = Math.round(cx + Math.cos(baseAngle) * 680);
    const endY = Math.round(cy + Math.sin(baseAngle) * 680);
    seg += ` L ${endX} ${endY}`;
    glow += seg + ' ';
    fine += seg + ' ';

    // Secondary fracture fork
    const forkAngle = baseAngle + (i % 2 === 0 ? 0.36 : -0.36);
    const fx = Math.round(px + Math.cos(forkAngle) * 115);
    const fy = Math.round(py + Math.sin(forkAngle) * 115);
    fine += `M ${px} ${py} L ${fx} ${fy} `;
  }

  for (const ring of ringPoints) {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      const seg = `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} `;
      glow += seg;
      fine += seg;
    }
  }

  return { glowPath: glow.trim(), finePath: fine.trim() };
}

const capUriCache = new Map<string, string>();
const MAX_CAP_CACHE = 240;

/**
 * Generates radial polygonal 3D ice shards covering a 100x100 viewport coordinate space.
 * Uses 8 clean radial plates (67% less overdraw on large smart boards while preserving shatter impact).
 */
export function buildIceShards(): IceShardSpec[] {
  const sectors = 8;
  const cx = 50;
  const cy = 50;
  const rng = mulberry32(7731);
  const shards: IceShardSpec[] = [];

  const innerRing: [number, number][] = [];
  const outerRing: [number, number][] = [];

  for (let i = 0; i < sectors; i++) {
    const a1 = (i / sectors) * Math.PI * 2 + (rng() - 0.5) * 0.16;
    const rInner = 19 + rng() * 9;
    innerRing.push([
      Number((cx + Math.cos(a1) * rInner).toFixed(1)),
      Number((cy + Math.sin(a1) * rInner).toFixed(1)),
    ]);
    outerRing.push([
      Number((cx + Math.cos(a1) * 86).toFixed(1)),
      Number((cy + Math.sin(a1) * 86).toFixed(1)),
    ]);
  }

  const pushShard = (pts: [number, number][], midAngle: number, speedScale: number, idx: number) => {
    const clipPath = `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(', ')})`;
    const polyPoints = pts.map(([x, y]) => `${x * 10},${y * 10}`).join(' ');
    const dist = (44 + rng() * 46) * speedScale;
    shards.push({
      id: idx,
      clipPath,
      polyPoints,
      dx: Math.round(Math.cos(midAngle) * dist),
      dy: Math.round(Math.sin(midAngle) * dist + 14),
      dz: Math.round(140 + rng() * 240),
      rx: Math.round((rng() - 0.5) * 85),
      ry: Math.round((rng() - 0.5) * 85),
      rz: Math.round((rng() - 0.5) * 65),
      delayMs: Math.round(rng() * 55),
      sheenAngle: Math.round(rng() * 180),
    });
  };

  for (let i = 0; i < sectors; i++) {
    const next = (i + 1) % sectors;
    const p1 = innerRing[i];
    const p2 = innerRing[next];
    const o1 = outerRing[i];
    const o2 = outerRing[next];
    const midAngle = ((i + 0.5) / sectors) * Math.PI * 2;

    if (i % 2 === 0) {
      pushShard([[cx, cy], p1, p2], midAngle, 1.15, shards.length);
    }
    pushShard([p1, o1, o2, p2], midAngle, 0.94, shards.length);
  }

  return shards;
}

/**
 * Generates (and caches) a seeded Catmull-Rom to cubic Bezier SVG snow-cap data URI
 * tailored to width w and rise.
 */
export function buildSnowCapDataUri(width: number, rise: number, seedKey: string): string {
  const w = Math.max(30, Math.round(width));
  const rRounded = Math.round(rise);
  const cacheKey = `${w}|${rRounded}|${seedKey}`;
  const hit = capUriCache.get(cacheKey);
  if (hit) return hit;

  const overhang = 5;
  const h = rRounded + overhang;
  const baseLine = rRounded + 0.8;
  const rng = mulberry32(fnv1a(seedKey));

  // Build rounded convex snow lobes along top edge (higher snow crest toward middle, tapering neatly at sides)
  const segments = Math.max(6, Math.min(12, Math.round(w / 20)));
  const topPts: [number, number][] = [];

  const phase = rng() * Math.PI;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = t * w;
    let y: number;
    if (i === 0 || i === segments) {
      y = baseLine;
    } else {
      const arch = Math.pow(Math.sin(t * Math.PI), 0.55) * (rRounded * 0.72);
      const pillows = Math.abs(Math.sin(t * Math.PI * 2.5 + phase)) * (rRounded * 0.22) * Math.sin(t * Math.PI);
      y = Math.max(1.1, Math.min(baseLine - 1.4, baseLine - arch - pillows));
    }
    topPts.push([Number(x.toFixed(1)), Number(y.toFixed(1))]);
  }

  // Smooth Catmull-Rom spline along convex upper snowbank pillows
  let d = `M 1.0 ${(baseLine + 1.4).toFixed(1)} Q 0.6 ${baseLine.toFixed(1)} ${topPts[0][0]} ${topPts[0][1]}`;
  for (let i = 0; i < topPts.length - 1; i++) {
    const p0 = topPts[Math.max(0, i - 1)];
    const p1 = topPts[i];
    const p2 = topPts[i + 1];
    const p3 = topPts[Math.min(topPts.length - 1, i + 2)];
    const cp1x = (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1);
    const cp1y = (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1);
    const cp2x = (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1);
    const cp2y = (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1);
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2[0]} ${p2[1]}`;
  }

  // Rounded right shoulder wrapping onto button top border
  d += ` Q ${(w - 0.6).toFixed(1)} ${baseLine.toFixed(1)} ${(w - 1.0).toFixed(1)} ${(baseLine + 1.4).toFixed(1)}`;

  // Gentle downward pillowy overhang gripping button top border
  const botSteps = Math.max(5, Math.min(9, Math.round(w / 28)));
  const botPts: [number, number][] = [];
  for (let j = botSteps; j >= 0; j--) {
    const u = j / botSteps;
    const bx = 1.4 + u * (w - 2.8);
    const taper = Math.sin(u * Math.PI);
    const dip = (j % 2 === 1 ? 2.1 : 0.9) * taper;
    const by = baseLine + 1.0 + dip;
    botPts.push([Number(bx.toFixed(1)), Number(by.toFixed(1))]);
  }
  for (let k = 0; k < botPts.length - 1; k++) {
    const b0 = botPts[k];
    const b1 = botPts[k + 1];
    const mx = ((b0[0] + b1[0]) / 2).toFixed(1);
    const my = ((b0[1] + b1[1]) / 2).toFixed(1);
    d += ` Q ${b0[0]} ${b0[1]} ${mx} ${my}`;
  }
  d += ` L ${botPts[botPts.length - 1][0]} ${botPts[botPts.length - 1][1]} Z`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".62" stop-color="#ffffff"/><stop offset="1" stop-color="#d4e6f6"/></linearGradient></defs><path d="${d}" fill="url(#g)" stroke="#4c6f93" stroke-opacity=".82" stroke-width="1.15" stroke-linejoin="round"/></svg>`;
  const uri = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  if (capUriCache.size >= MAX_CAP_CACHE) {
    const oldest = capUriCache.keys().next().value;
    if (oldest !== undefined) capUriCache.delete(oldest);
  }
  capUriCache.set(cacheKey, uri);
  return uri;
}
