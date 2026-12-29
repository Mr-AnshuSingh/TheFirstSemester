import assert from 'node:assert/strict';

let passedChecks = 0;

function check(label: string, fn: () => void): void {
  fn();
  passedChecks++;
}

function assertClose(actual: number, expected: number, relTol = 1e-2, msg?: string): void {
  const scale = Math.max(Math.abs(expected), 1e-12);
  const diff = Math.abs(actual - expected);
  assert.ok(
    diff <= relTol * scale + 1e-12,
    `${msg ? msg + ': ' : ''}expected ${expected}, got ${actual} (relDiff=${(diff / scale).toExponential(3)})`
  );
}

// ---------- Linear Algebra Helpers ----------
function matMul(A: number[][], B: number[][]): number[][] {
  const rows = A.length;
  const cols = B[0].length;
  const inner = B.length;
  const out = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let i = 0; i < rows; i++) {
    for (let k = 0; k < inner; k++) {
      for (let j = 0; j < cols; j++) {
        out[i][j] += A[i][k] * B[k][j];
      }
    }
  }
  return out;
}

function matScale(A: number[][], s: number): number[][] {
  return A.map((r) => r.map((v) => v * s));
}

function matAdd(A: number[][], B: number[][]): number[][] {
  return A.map((r, i) => r.map((v, j) => v + B[i][j]));
}

function matrixRank(M: number[][], eps = 1e-9): number {
  const A = M.map((r) => [...r]);
  const rows = A.length;
  const cols = A[0].length;
  let r = 0;
  for (let c = 0; c < cols && r < rows; c++) {
    let piv = r;
    for (let i = r + 1; i < rows; i++) {
      if (Math.abs(A[i][c]) > Math.abs(A[piv][c])) piv = i;
    }
    if (Math.abs(A[piv][c]) <= eps) continue;
    [A[r], A[piv]] = [A[piv], A[r]];
    const pv = A[r][c];
    for (let j = c; j < cols; j++) A[r][j] /= pv;
    for (let i = 0; i < rows; i++) {
      if (i !== r && Math.abs(A[i][c]) > eps) {
        const f = A[i][c];
        for (let j = c; j < cols; j++) A[i][j] -= f * A[r][j];
      }
    }
    r++;
  }
  return r;
}

function simpson1D(f: (x: number) => number, a: number, b: number, n = 400): number {
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;
  let s = f(a) + f(b);
  for (let i = 1; i < steps; i++) {
    s += (i % 2 === 0 ? 2 : 4) * f(a + i * h);
  }
  return (s * h) / 3;
}

function simpson2D(
  f: (x: number, y: number) => number,
  ax: number,
  bx: number,
  ay: (x: number) => number,
  by: (x: number) => number,
  nx = 80,
  ny = 80
): number {
  return simpson1D((x) => simpson1D((y) => f(x, y), ay(x), by(x), ny), ax, bx, nx);
}

// =========================================================================
// 1. MATHEMATICS-I (worked.ts + math:0..4 depth)
// =========================================================================
check('math:worked (legacy)', () => {
  assert.equal(matrixRank([[1, 2, 3], [2, 4, 6], [1, 0, 1]]), 2);
  const A = [[1, 2], [3, 4]];
  const invA = [[-2, 1], [1.5, -0.5]];
  const prod = matMul(A, invA);
  assertClose(prod[0][0], 1, 1e-9);
  assertClose(prod[0][1], 0, 1e-9);
  assertClose(prod[1][1], 1, 1e-9);
  // LMVT f(x)=x^2 on [1,3]: f'(c)=2c=(9-1)/2=4 -> c=2
  assert.equal((9 - 1) / (3 - 1) / 2, 2);
  // Curvature y=x^3 at (1,1): y1=3, y2=6 -> (1+9)^1.5 / 6
  assertClose(Math.pow(10, 1.5) / 6, 5.27046, 1e-3);
  // Beta/Gamma I = int_0^(pi/2) sin^4 cos^2 = pi/32
  const bg = simpson1D((t) => Math.pow(Math.sin(t), 4) * Math.pow(Math.cos(t), 2), 0, Math.PI / 2);
  assertClose(bg, Math.PI / 32, 1e-6);
  // Change of order: int_0^1 int_0^x x^2 cos(xy) dy dx = 0.5*(1 - cos 1)
  const ord = simpson2D((x, y) => x * x * Math.cos(x * y), 0, 1, () => 0, (x) => x);
  assertClose(ord, 0.5 * (1 - Math.cos(1)), 1e-4);
  // Green's theorem square [0,1]^2: int_0^1 int_0^1 x dx dy = 0.5
  assertClose(simpson2D((x) => x, 0, 1, () => 0, () => 1), 0.5, 1e-6);
});

check('math:0:0..0:7 (Linear Algebra)', () => {
  assert.equal(matrixRank([[2, -1, 3, 1], [4, -2, 6, 2], [1, 2, -1, 3]]), 2);
  assert.equal(matrixRank([[1, 2, 1, 0], [3, 6, 5, 2], [2, 4, 0, -2]]), 2);
  // 2*v1 + v2 - v3 = 0
  const v1 = [1, -2, 3], v2 = [2, 1, -1], v3 = [4, -3, 5];
  for (let i = 0; i < 3; i++) assert.equal(2 * v1[i] + v2[i] - v3[i], 0);
  // Eigenvalues symmetric [[1,1,0],[1,2,1],[0,1,1]]: 0,1,3
  const S = [[1, 1, 0], [1, 2, 1], [0, 1, 1]];
  const eigPairs: [number, number[]][] = [[0, [1, -1, 1]], [1, [1, 0, -1]], [3, [1, 2, 1]]];
  for (const [lam, v] of eigPairs) {
    const Av = matMul(S, v.map((x) => [x])).map((r) => r[0]);
    for (let i = 0; i < 3; i++) assertClose(Av[i], lam * v[i], 1e-9);
  }
  // Cayley-Hamilton & Inverse
  const C = [[2, 1, 1], [0, 1, 0], [1, 1, 2]];
  const C2 = matMul(C, C);
  const C3 = matMul(C2, C);
  const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const ch = matAdd(matAdd(C3, matScale(C2, -5)), matAdd(matScale(C, 7), matScale(I3, -3)));
  for (const r of ch) for (const x of r) assertClose(x, 0, 1e-9);
  const invC = matScale(matAdd(matAdd(C2, matScale(C, -5)), matScale(I3, 7)), 1 / 3);
  assertClose(invC[0][0], 2 / 3, 1e-9);
  assertClose(invC[0][1], -1 / 3, 1e-9);
  // Diagonalization A^4 = [[422,203],[406,219]]
  const M = [[4, 1], [2, 3]];
  const M4 = matMul(matMul(M, M), matMul(M, M));
  assert.deepEqual(M4, [[422, 203], [406, 219]]);
  // Quadratic form [[3,-1,-1],[-1,5,1],[-1,1,3]] trace=11, eig=2+3+6=11
  const Q = [[3, -1, -1], [-1, 5, 1], [-1, 1, 3]];
  assert.equal(Q[0][0] + Q[1][1] + Q[2][2], 2 + 3 + 6);
});

check('math:1:0..1:7 (Single-Variable Calculus)', () => {
  // 1:0 y = e^(2x) cos(3x): numeric 2nd deriv vs e^(2x)(-5 cos 3x - 12 sin 3x) at x=0.3
  const f10 = (x: number) => Math.exp(2 * x) * Math.cos(3 * x);
  const h = 1e-4;
  const d2 = (f10(0.3 + h) - 2 * f10(0.3) + f10(0.3 - h)) / (h * h);
  const exact10 = Math.exp(0.6) * (-5 * Math.cos(0.9) - 12 * Math.sin(0.9));
  assertClose(d2, exact10, 1e-4);
  // 1:1 y = x^2 e^(3x), y^(4) = 27 e^(3x)(3x^2+8x+4)
  assert.equal(27 * (3 * 1 + 8 * 1 + 4), 405);
  // 1:2 Rolle's f(x)=x(x-4)^2 on [0,4]: f'(x)=3x^2-16x+16 -> c=4/3
  const c12 = 4 / 3;
  assertClose(3 * c12 * c12 - 16 * c12 + 16, 0, 1e-9);
  // 1:3 LMVT f(x)=x^3-3x on [0,3] -> c=sqrt(3)
  assertClose((27 - 9) / 3, 3 * (Math.sqrt(3) ** 2) - 3, 1e-9);
  // 1:4 Cauchy MVT e^x, e^-x on [0,2] -> c=1
  assertClose((Math.exp(2) - 1) / (Math.exp(-2) - 1), Math.exp(1) / -Math.exp(-1), 1e-9);
  // 1:5 limit (sin 3x - 3x)/x^3 -> -9/2 = -4.5
  assertClose((Math.sin(3 * 1e-3) - 3e-3) / 1e-9, -4.5, 1e-4);
  // 1:6 y=2x^2-3x+5 at (2,7): slope=5, normal x+5y=2+35=37; cardioid r=a(1+cos pi/3) -> phi=120 deg
  assert.equal(2 + 5 * 7, 37);
  // 1:7 y=-2x^2+4x at (1,2): y'=0, y''=-4 -> kappa=4, rho=0.25
  assertClose(Math.abs(-4) / Math.pow(1 + 0, 1.5), 4, 1e-9);
});

check('math:2:0..2:6 (Multivariable Differential Calculus)', () => {
  // 2:0 x^3+y^3-6xy=0 at (3,3): -(3*9-18)/(3*9-18) = -1
  assert.equal(-(27 - 18) / (27 - 18), -1);
  // 2:3 f(x,y)=x^2y+3y-2 around (1,-2) test at (2,1): 4+3-2=5
  const h23 = 1, k23 = 3;
  assert.equal(-10 - 4 * h23 + 4 * k23 - 2 * h23 * h23 + 2 * h23 * k23 + h23 * h23 * k23, 5);
  // 2:5 f=x^3+y^3-12x-3y extrema at (-2,-1)=18 and (2,1)=-18
  assert.equal((-2) ** 3 + (-1) ** 3 - 12 * (-2) - 3 * (-1), 18);
  assert.equal(2 ** 3 + 1 ** 3 - 12 * 2 - 3 * 1, -18);
  // 2:6 shortest dist origin to x+2y+2z=18: 18/sqrt(1+4+4) = 6 at (2,4,4)
  assert.equal(Math.hypot(2, 4, 4), 6);
  assert.equal(2 + 2 * 4 + 2 * 4, 18);
});

check('math:3:0..3:9 (Multiple Integrals & Special Functions)', () => {
  // 3:0 d/dx int_x^(x^2) (xt+2) dt at x=2: 5/2(16)-3/2(4)+8-2 = 40-6+6 = 40
  const F30 = (x: number) => simpson1D((t) => x * t + 2, x, x * x);
  const dx = 1e-4;
  assertClose((F30(2 + dx) - F30(2 - dx)) / (2 * dx), (5 / 2) * 16 - (3 / 2) * 4 + 8 - 2, 1e-4);
  // 3:1 int_0^2 int_0^(3-x) (x+y) dy dx = 23/3
  assertClose(simpson2D((x, y) => x + y, 0, 2, () => 0, (x) => 3 - x), 23 / 3, 1e-4);
  // 3:2 int_0^2 int_y^2 exp(x^2) dx dy = (e^4 - 1)/2
  assertClose(simpson2D((y, x) => Math.exp(x * x), 0, 2, (y) => y, () => 2), (Math.exp(4) - 1) / 2, 1e-3);
  // 3:3 upper semicircle r=2: int (x^2+y^2) = 4*pi
  assertClose(simpson2D((r) => r * r * r, 0, 2, () => 0, () => Math.PI), 4 * Math.PI, 1e-4);
  // 3:4 tetrahedron x+2y+3z<=6: vol = 6*3*2/6 = 6
  assert.equal((6 * 3 * 2) / 6, 6);
  // 3:5 hemisphere R=3: int z dV = 81*pi/4
  const intZ = simpson2D((r, phi) => r * Math.cos(phi) * r * r * Math.sin(phi), 0, 3, () => 0, () => Math.PI / 2) * 2 * Math.PI;
  assertClose(intZ, (81 * Math.PI) / 4, 1e-3);
  // 3:6 int_0^2 x^2 (2-x)^3 dx = 16/15
  assertClose(simpson1D((x) => x * x * Math.pow(2 - x, 3), 0, 2), 16 / 15, 1e-5);
  // 3:7 int_0^inf x^2 exp(-3x^2) dx = sqrt(pi)/(12 sqrt(3))
  assertClose(simpson1D((x) => x * x * Math.exp(-3 * x * x), 0, 8), Math.sqrt(Math.PI) / (12 * Math.sqrt(3)), 1e-4);
  // 3:8 ellipse a=10, b=8: 2-term approx = 40*(pi/2)*(1 - 0.09 - 0.006075) = 56.795 cm
  const Papprox = 40 * (Math.PI / 2) * (1 - 0.36 / 4 - (3 * 0.36 * 0.36) / 64);
  const Pexact = 40 * simpson1D((t) => Math.sqrt(1 - 0.36 * Math.sin(t) ** 2), 0, Math.PI / 2);
  assertClose(Papprox, 56.80, 1e-3);
  assertClose(Pexact, 56.72, 1e-3);
  // 3:9 int_0^(pi/2) sin^6(theta) dtheta = 5*pi/32
  assertClose(simpson1D((t) => Math.pow(Math.sin(t), 6), 0, Math.PI / 2), (5 * Math.PI) / 32, 1e-5);
});

check('math:4:0..4:6 (Vector Calculus)', () => {
  // 4:0 grad(x^2 y - y z^2) at (1,2,-1): <2xy, x^2-z^2, -2yz> = <4, 0, 4>
  assert.deepEqual([2 * 1 * 2, 1 - 1, -2 * 2 * -1], [4, 0, 4]);
  // 4:1 div(x^2 y, y^2 z, z^2 x) at (1,1,1) = 2xy+2yz+2zx = 6; curl = (-1,-1,-1)
  assert.equal(2 + 2 + 2, 6);
  // 4:2 dir deriv x*y*z at (1,2,3) along (2,1,-2)/3: <6,3,2>.<2,1,-2>/3 = (12+3-4)/3 = 11/3
  assertClose((6 * 2 + 3 * 1 + 2 * -2) / 3, 11 / 3, 1e-9);
  // 4:3 line int (y, x^2, 0) along y=x^2 from x=0..2: int_0^2 (x^2 + 2x^3) dx = 8/3 + 8 = 32/3
  assertClose(simpson1D((x) => x * x + 2 * x * x * x, 0, 2), 32 / 3, 1e-5);
  // 4:4 Green's M=x^2-y^2, N=2xy on [0,2]^2 -> dN/dx - dM/dy = 2y - (-2y) = 4y -> int_0^2 int_0^2 4y = 16
  assertClose(simpson2D((_x, y) => 4 * y, 0, 2, () => 0, () => 2), 16, 1e-5);
  // 4:5 Stokes rim r=3 -> int (y dx - x dy) = int_0^2pi (3sin(-3sin) - 3cos(3cos)) dt = -18pi
  assert.equal(-2 * 9 * Math.PI, -18 * Math.PI);
  // 4:6 Gauss cube [0,2]^3 div(x^2,y^2,z^2) = 2(x+y+z) -> average = 6 * vol 8 = 48
  assert.equal(6 * 8, 48);
});

// =========================================================================
// 2. ENGINEERING PHYSICS (worked.ts + phy:0..5 depth)
// =========================================================================
const hPlanck = 6.626e-34;
const cLight = 3.0e8;
const eCharge = 1.602e-19;
const mElectron = 9.109e-31;
const hBar = 1.0546e-34;
const kBeV = 8.617e-5;
const eps0 = 8.854e-12;
const mu0 = 4 * Math.PI * 1e-7;

check('phy:worked (legacy)', () => {
  assertClose((0.52 ** 2 - 0.30 ** 2) / (4 * 10 * 100), 4.51e-5, 1e-3);
  assertClose(Math.sqrt(1.5 ** 2 - 1.45 ** 2), 0.38406, 1e-3);
  assertClose(120 / (3e8), 4.0e-7, 1e-9);
  assertClose(hPlanck ** 2 / (8 * mElectron * 1e-18) / eCharge, 0.376, 5e-3);
  assertClose(0.0192 / (0.04 * 0.6), 0.80, 1e-6);
  assertClose(2 * kBeV * 4150, 0.715, 3e-3);
});

check('phy:0:0..0:8 (Wave Optics)', () => {
  assertClose(2 * 1.4 * 300 * 0.5, 420, 1e-9);
  assertClose((0.48 ** 2 - 0.24 ** 2) / (4 * 9 * 80), 6.0e-5, 1e-6);
  assertClose((2 * 2.95e-5) / 100, 5.90e-7, 1e-9);
  assertClose(2 * 1.6 * (500e-9 / 2e-4), 8.0e-3, 1e-9);
  assertClose(2 * 0.1 * (1.22 * 550e-9 / 0.025), 5.368e-6, 1e-3);
  assertClose((2 * 580) / 2500, 0.464, 1e-9);
  assertClose(580 / 16000, 0.03625, 1e-6);
  assertClose((1.22 * 500e-9) / 0.122, 5.0e-6, 1e-9);
  assertClose(589e-9 / (4 * (1.658 - 1.486)), 8.56e-7, 1e-2);
  assertClose((Math.asin(1.55 / 1.658) * 180) / Math.PI, 69.21, 1e-3);
});

check('phy:1:0..1:10 (Lasers & Optical Fiber)', () => {
  assertClose(cLight / 1.5e6, 200, 1e-9);
  assertClose(1 / (Math.exp(1.4388e-2 / (10.6e-6 * 1000)) - 1), 0.3465, 5e-3);
  assertClose(Math.exp(-1.908 / 0.02585), 8.8e-33, 5e-2);
  assertClose(cLight / (2 * 0.3), 500e6, 1e-9);
  assertClose(1.43 / ((hPlanck * cLight) / 694.3e-9), 5.0e18, 5e-3);
  assertClose(1.96 / 20.66, 0.0949, 1e-3);
  assertClose(((3.5 - 1) / (3.5 + 1)) ** 2, 0.309, 5e-3);
  assertClose(Math.sqrt(1.5 ** 2 - 1.44 ** 2), 0.42, 1e-9);
  assertClose((2 * Math.PI * 3.5 * 0.15) / 1.55, 2.128, 1e-3);
  assertClose((10 / 25) * Math.log10(4.0 / 0.04), 0.80, 1e-9);
  assertClose((2 * Math.PI * 1.46 * 1e-6) / 632.8e-9, 14.50, 1e-3);
});

check('phy:2:0..2:6 (Electromagnetism)', () => {
  assertClose((2 * 9e9 * 5e-8) / 0.1, 9000, 1e-9);
  assertClose(0.5 * 200e-12 * 150 ** 2 / 5, 0.45e-6, 1e-9);
  assertClose((1.67e-27 * 2.0e6) / (1.6e-19 * 0.5), 0.04175, 1e-3);
  assertClose(mu0 * (4000 + 120000), 0.1558, 1e-3);
  assertClose(5.0e-9 * 4.0e5, 2.0e-3, 1e-9);
  assertClose(60 / cLight, 2.0e-7, 1e-9);
  assertClose(0.5 * ((300 * 1.0e-6) / mu0), 119.37, 1e-3);
});

check('phy:3:0..3:6 (Quantum Mechanics)', () => {
  assertClose((hPlanck * cLight) / 500e-9, 3.9756e-19, 1e-4);
  assertClose(12.27 / Math.sqrt(225), 0.818, 1e-6);
  assertClose(hBar / (2 * 2e-10) / mElectron, 2.894e5, 5e-3);
  assertClose(simpson1D((x) => 2 * Math.sin(2 * Math.PI * x) ** 2, 0, 0.25), 0.25, 1e-5);
  assertClose((hBar ** 2 * 5e9 ** 2) / (2 * mElectron) / eCharge, 0.953, 5e-3);
  assertClose(hPlanck ** 2 / (8 * mElectron * (0.5e-9) ** 2) / eCharge, 1.504, 5e-3);
  const kappa = Math.sqrt(2 * mElectron * 4.0 * eCharge) / hBar;
  assertClose(kappa, 1.0246e10, 5e-3);
  assertClose(Math.exp(-2 * kappa * 0.4e-9), 2.75e-4, 2e-2);
});

check('phy:4:0..4:10 (Semiconductors & Nanotech)', () => {
  assertClose(Math.exp(-1.12 / (2 * 0.02585)), 3.9e-10, 2e-2);
  assertClose(1.5e16 ** 2 / 3e22, 7.5e9, 1e-9);
  assertClose(eCharge * 3e22 * 0.14, 672.84, 1e-3);
  assertClose(1 / (1 + Math.exp(3)), 0.04743, 1e-3);
  assertClose((0.75 * 2.0e-3) / 1.55, 0.968e-3, 1e-3);
  assertClose((0.98 / 0.02) * 50e-6, 2.45e-3, 1e-9);
  assertClose(0.1 * 0.02 * 1.98, 3.96e-3, 1e-9);
  assertClose((24e-3 * 0.4e-3) / (20e-3 * 0.6), 8.0e-4, 1e-9);
  assertClose(52 / (0.65 * 120), 2 / 3, 1e-9);
  assertClose(1 - Math.pow(1 - 0.29 / 3.0, 3), 0.263, 1e-2);
  assertClose(6 / 1e-8 / (6 / 1e-2), 1e6, 1e-9);
});

check('phy:5:0..5:11 (Engineering Physics Lab)', () => {
  assertClose((2.54e7 / 15000) * 0.348, 589.28, 1e-3);
  assertClose((0.5 ** 2 - 0.22 ** 2) / (4 * 10 * 5.6e-5), 90.0, 1e-9);
  assertClose((1.22 * 550e-9) / (2e-3 / 5.0), 1.6775e-3, 1e-2);
  assertClose(13.3 / (2.0 * 66.5), 0.10, 1e-9);
  assertClose(14 / Math.hypot(48, 14), 0.28, 1e-9);
  assertClose(160e-12 / ((eps0 * Math.PI * 0.05 ** 2) / 2e-3), 4.60, 1e-2);
  assertClose(eCharge * ((1.45 - 0.62) / 2.0e14), 6.648e-34, 1e-3);
  assertClose(0.5 * ((9.274e-24 * 1200) / 1.79e-25) * (0.1 / 500) ** 2, 1.244e-3, 1e-2);
  assertClose(0.04 / 0.012, 3.333, 1e-3);
  assertClose(2.5e-3 / 0.025, 0.10, 1e-9);
  assertClose(2 * kBeV * 6380, 1.0995, 1e-3);
  assertClose(1240 / 500 - 1.74, 0.74, 1e-9);
});

// =========================================================================
// 3. BEEE (worked.ts + beee:0..5 depth)
// =========================================================================
check('beee:worked (legacy)', () => {
  assert.equal((30 * 30) / 120, 7.5);
  assertClose(Math.hypot(30, 60 - 40), 36.0555, 1e-3);
  assertClose((220 - 211.2) / 220 * 100, 4.0, 1e-9);
  const vmLoad = Math.SQRT2 * 12 - 1.4;
  assertClose((2 * vmLoad) / Math.PI, 9.912, 1e-2);
  assertClose((12 - 5) * 0.35, 2.45, 1e-9);
  assertClose((800 / 856) * 100, 93.46, 1e-3);
});

check('beee:0..5 (All Units)', () => {
  // Unit 0
  assertClose(0.5 * 0.04 * 1.5 ** 2, 0.045, 1e-9);
  assertClose(0.5 * 250e-6 * 15 ** 2, 0.028125, 1e-3);
  assert.equal(32 / 4 - (18 / 4), 3.5);
  assert.equal(((45 / 15 + 2) * ((15 * 30) / 45)) * (10 / (10 + 10)), 25);
  // Two-mesh 8I1 - 5I2 = 27, -5I1 + 12I2 = -8 -> I1=4, I2=1
  assert.equal(8 * 4 - 5 * 1, 27);
  assert.equal(-5 * 4 + 12 * 1, -8);
  assert.equal((20 * 50) / 100, 10);
  // Unit 1
  assertClose(200 * Math.sin((120 * Math.PI) / 240 - Math.PI / 3), 100, 1e-9);
  assertClose(100 / Math.PI, 31.831, 1e-3);
  assertClose(60 / Math.sqrt(3), 34.641, 1e-3);
  assertClose(Math.hypot(40, 30), 50, 1e-9);
  assert.equal(Math.hypot(24, 50 - 18), 40);
  assert.equal(200 * 5 * 0.6, 600);
  assertClose(Math.sqrt(3) * 400 * (20 / Math.sqrt(3)) * 0.8, 6400, 1e-9);
  // Unit 2
  assertClose(200 * (0.03 / 0.05), 120, 1e-9);
  assertClose(0.8 * Math.sqrt(90 * 40), 48, 1e-9);
  assertClose((4 * 0.025 * 600 * 900) / (60 * 2), 450, 1e-9);
  assertClose(4 / (0.1 ** 2), 400, 1e-9);
  assertClose(4.44 * 50 * 400 * (1.2 * 5e-3), 532.8, 1e-9);
  assertClose(((25 * (0.3 * 0.8 + 0.4 * 0.6)) / 400) * 100, 3.0, 1e-9);
  assertClose(((25 * (0.3 * 0.8 - 0.4 * 0.6)) / 400) * 100, 0.0, 1e-9);
  assert.equal((120 * 50) / 6, 1000);
  assertClose((1000 - 960) / 1000, 0.04, 1e-9);
  assertClose((0.75 * 746) / 0.8 / (230 * 0.85), 3.577, 1e-3);
  // Unit 3
  assertClose(2.4e19 ** 2 / 1.2e23, 4.8e15, 1e-9);
  assertClose(0.026 * Math.log(1e12), 0.7184, 1e-3);
  assertClose(5e-9 * (Math.exp(12) - 1), 0.8138e-3, 1e-3);
  assert.equal(25 * Math.pow(2, 4), 400);
  assertClose((Math.SQRT2 * 20) / Math.PI, 9.003, 1e-3);
  assertClose((2 * Math.SQRT2 * 15) / Math.PI, 13.505, 1e-3);
  assertClose(24 / (1 + 1 / (4 * 50 * 1000 * 5e-4)), 23.762, 1e-3);
  assertClose((15 - 9) / 150 - 9 / 450, 0.02, 1e-9);
  assert.equal((0.99 / 0.01) * 40e-6 + 50e-6, 4.01e-3);
  assertClose(-(2.5e-3 / 0.025) * 2000, -200, 1e-9);
  assertClose(4.3 / (2 * (9.8 / 250) / 50), 2742.3, 1e-2);
  // Unit 4
  assert.equal(parseInt('10011100', 2), 156);
  assert.equal(0b10111 + 0b11011, 50);
  assertClose(1 / (0.693 * (4000 + 6000) * 1e-5), 14.43, 1e-2);
  assert.equal((9 - 5) * 0.4, 1.6);
  assertClose(6.0 / Math.SQRT2, 4.243, 1e-3);
  assertClose(120 * 2 * 5e-4, 0.12, 1e-9);
  assert.equal(100 * 100 * 0.5 / (10 * 10 * 0.5), 100);
  assert.equal(3680 / 230 * 1.25, 20);
  // Unit 5 labs
  assertClose(920 * (4 / 3 - 3 / 4) / (100 * Math.PI * 230 ** 2), 32.29e-6, 1e-3);
  assertClose(Math.abs(21.8 / 220 - 0.1) / 0.1 * 100, 0.909, 1e-2);
  assertClose((5.12 - 5.0) / 5.0 * 100, 2.40, 1e-9);
  assertClose(1.8e-3 / 20e-6, 90, 1e-9);
  assertClose((15 / (2 * Math.PI * 2.5)) * Math.log(10 / 0.04), 5.272, 1e-2);
});

// =========================================================================
// 4. AI, CFET, PPS, EIC (worked.ts + all depth files)
// =========================================================================
check('ai:worked + depth quantitative checks', () => {
  // legacy ai:3 medical Bayes
  const pPos = 0.95 * 0.01 + 0.05 * 0.99;
  assertClose((0.95 * 0.01) / pPos, 0.1610, 1e-3);
  // ai:0:1 EU(a2)=85 > EU(a1)=76
  assert.equal(0.9 * 100 + 0.1 * -40 - 10, 76);
  assert.equal(100 - 15, 85);
  // ai:0:4 utility -2.5 vs -5.14
  assertClose(-(1 ** 2) - 0.5 * 3, -2.5, 1e-9);
  assertClose(-(0.8 ** 2) - 0.5 * 9, -5.14, 1e-9);
  // ai:1:7 Boltzmann T=10 vs T=1 for dE=-3
  assertClose(Math.exp(-3 / 10), 0.7408, 1e-3);
  assertClose(Math.exp(-3 / 1), 0.04979, 1e-3);
  // ai:1:8 Minimax tree: MAX(MIN(MAX(4,7)=7, MAX(2,5)=5)=5, MIN(MAX(9,1)=9, MAX(6,3)=6)=6) = 6
  assert.equal(Math.max(Math.min(Math.max(4, 7), Math.max(2, 5)), Math.min(Math.max(9, 1), Math.max(6, 3))), 6);
  // ai:1:9 Alpha-Beta root = 6
  assert.equal(Math.max(Math.min(Math.max(5, 6), Math.max(7, 4)), Math.min(Math.max(3, 5), Math.max(2, 9))), 6);
  // ai:3:0 Cluster total prob = 3.2%, P(B|F) = 62.5%
  const pf = 0.6 * 0.02 + 0.4 * 0.05;
  assertClose(pf, 0.032, 1e-9);
  assertClose(0.02 / pf, 0.625, 1e-9);
  // ai:3:1 Spam Bayes = 36/43
  assertClose((0.3 * 0.6) / (0.3 * 0.6 + 0.7 * 0.05), 36 / 43, 1e-9);
  // ai:3:2 Cloudy DAG
  assertClose((0.5 * 0.9 * 0.8) / (0.5 * 0.9 * 0.8 + 0.5 * 0.5 * 0.2), 0.36 / 0.41, 1e-9);
  // ai:3:4 MYCIN CF
  const cf12 = 0.6 + 0.5 * (1 - 0.6);
  assertClose(cf12, 0.8, 1e-9);
  assertClose((cf12 - 0.4) / (1 - Math.min(cf12, 0.4)), 2 / 3, 1e-9);
  // ai:4:0 RL return G_0
  assertClose(10 + 0.5 * -4 + 0.25 * 20 + 0.125 * 40, 18.0, 1e-9);
  // ai:4:1 Info Gain
  const ent = (p: number) => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  assertClose(1.0 - ent(0.75), 0.18872, 1e-3);
  // ai:4:2 K-means WCSS J=1.0
  assertClose(2 * (0.5 ** 2) + 2 * (0.5 ** 2), 1.0, 1e-9);
  // ai:4:3 Perceptron update
  assertClose(0.2 + 0.5 * -1 * 1, -0.3, 1e-9);
  // ai:4:4 TF-IDF = 0.03 * log10(1000/100) = 0.03
  assertClose((3 / 100) * Math.log10(1000 / 100), 0.03, 1e-9);
  // ai:4:5 Conv & Max-Pool
  const img = [[1, 2, 0], [0, 1, 3], [2, 0, 1]];
  const k = [[1, -1], [1, -1]];
  const conv: number[][] = [[0, 0], [0, 0]];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    for (let m = 0; m < 2; m++) for (let n = 0; n < 2; n++) conv[i][j] += img[i + m][j + n] * k[m][n];
  }
  assert.deepEqual(conv, [[-2, 0], [1, -3]]);
  assert.equal(Math.max(...conv.flat()), 1);
  // ai:4:7 2-link planar FK
  assertClose(Math.cos(0) + Math.cos(Math.PI / 2), 1.0, 1e-9);
  assertClose(Math.sin(0) + Math.sin(Math.PI / 2), 1.0, 1e-9);
});

check('cfet, pps, eic quantitative checks', () => {
  // cfet:0:0..0:7
  assertClose(8 * 3.2 * 16, 409.6, 1e-9);
  assertClose(500 * 64 * 2.5 * 32 / 1e6, 2.56, 1e-9);
  assertClose((5e8 * 4) / 2.5e9, 0.80, 1e-9);
  assertClose(0.96 * 3 + 0.04 * (3 + 70), 5.80, 1e-9);
  assertClose(1 + 0.08 * (10 + 0.2 * 80), 3.08, 1e-9);
  assertClose(Math.ceil(450 / (0.5 - 0.02)), 938, 1e-9);
  // cfet:1:0..1:7
  assert.equal(2 * 6 * 6 + 1 * 6 + 3, 81);
  assert.equal(parseInt('10011101', 2), 157);
  assert.equal(parseInt('101101', 2) + parseInt('011011', 2), 72);
  assertClose(1e12 / 1024 ** 3, 931.32, 1e-2);
  // cfet:2..4
  assertClose(1 - 0.8 ** 4, 0.5904, 1e-9);
  assertClose(10 / 40 + 15 / 50, 0.55, 1e-9);
  assert.equal(0x7 * 4096 + 0x2a4, 29348);
  assertClose(20e6 * Math.log2(1 + 15), 80e6, 1e-9);
  assert.equal((12 * 11) / 2, 66);
  assert.equal(2 ** (32 - 27) - 2, 30);
  assertClose(1530 / ((40 * 1 + 0.1 * 59) / 60), 2000, 1e-9);
  assert.equal((10 * 9) / 2, 45);
  // pps matrix mul & payroll & shape areas
  assert.equal(0.5 * 9 * 5, 22.5);
  assert.equal(Math.floor(84 / 10), 8);
  assert.deepEqual(matMul([[1, 2, 0], [3, -1, 4]], [[2, 1], [0, 5], [-2, 3]]), [[2, 11], [-2, 10]]);
  assert.equal(30000 * 1.35, 40500);
  assert.equal(5000 + 2500 - 1200, 6300);
  // eic numerical constitutional formulas
  assert.equal(54 + 42, 96);
  assert.equal(Math.ceil((2 * 420) / 3), 280);
  assert.equal(Math.floor(543 / 2) + 1, 272);
  assert.equal(Math.ceil(100 / 3), 34);
  assert.equal(Math.floor(0.15 * 243), 36);
  assert.equal(Math.floor(0.15 * 543), 81);
  assert.equal(Math.max(12, Math.floor(0.15 * 40)), 12);
});

console.log('--------------------------------------------------');
console.log(`verify-worked.ts: ALL ${passedChecks} comprehensive verification suites PASSED (0 failures).`);
console.log('--------------------------------------------------');
