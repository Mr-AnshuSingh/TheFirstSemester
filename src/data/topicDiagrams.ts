import { DiagramRef, TopicDiagramMap } from '@/types/syllabus';

/* ---------- Compact Hand-Drawn Diagram Builders (360 x 200 SVG Canvas) ---------- */
const S = (b: string) =>
  `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" role="img" class="w-full h-auto">${b}</svg>`;
const L = (a: number, b: number, c: number, d: number, k = 'l') =>
  `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="${k}"/>`;
const LA = (a: number, b: number, c: number, d: number, k = 'a') =>
  `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="${k}" marker-end="url(#ar)"/>`;
const R = (x: number, y: number, w: number, h: number, k = 'l', rx = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${k}"/>`;
const C = (x: number, y: number, r: number, k = 'l') =>
  `<circle cx="${x}" cy="${y}" r="${r}" class="${k}"/>`;
const P = (d: string, k = 'l', extra = '') =>
  `<path d="${d}" class="${k}" ${extra}/>`;
const escT = (s: string) =>
  String(s).replace(/&(?!(lt|gt|amp);)/g, '&amp;').replace(/</g, '&lt;');
const TH = (x: number, y: number, s: string, an = 'middle') =>
  `<text x="${x}" y="${y}" class="tlarge" font-size="14" text-anchor="${an}">${escT(s)}</text>`;
const T = (x: number, y: number, s: string, k = 't', an = 'start') =>
  `<text x="${x}" y="${y}" class="${k}" text-anchor="${an}">${escT(s)}</text>`;

export const TOPIC_DIAGRAMS: TopicDiagramMap = {
  // Brief: Teaches how the osculating circle hugs a curve inside the concave side with radius rho = 1/kappa centered along the inward normal.
  'math:1:7': [
    {
      svg: S(
        TH(180, 22, 'Osculating Circle & Radius of Curvature') +
          L(28, 172, 332, 172, 'd') +
          L(42, 34, 42, 184, 'd') +
          P('M 55 152 Q 165 24 318 148', 'l') +
          C(176, 126, 42, 'a') +
          L(105, 88, 252, 88, 'd') +
          LA(176, 126, 176, 84, 'a') +
          C(176, 84, 3.5, 'fa') +
          C(176, 126, 3.5, 'fa') +
          T(176, 72, 'P(x, y)', 'ta', 'middle') +
          T(224, 79, 'Tangent line', 't', 'start') +
          T(224, 114, 'rho = 1/kappa', 'ta', 'start') +
          T(176, 144, 'Center (alpha, beta)', 't', 'middle') +
          T(176, 188, 'Steeper bend shrinks osculating radius rho', 't', 'middle')
      ),
      caption: 'Osculating circle tangent to a curve along the inward normal showing curvature radius.',
    },
  ],

  // Brief: Teaches radial scaling along cones through the origin behind Euler's homogeneous theorem.
  'math:2:1': [
    {
      svg: S(
        TH(180, 22, 'Radial Scaling Symmetry in Euler Homogeneous Surfaces') +
          L(38, 168, 326, 168, 'd') +
          L(58, 36, 58, 182, 'd') +
          LA(58, 168, 152, 114, 'l') +
          LA(152, 114, 246, 60, 'a') +
          C(58, 168, 3.5, 'fa') +
          C(152, 114, 4, 'fa') +
          C(246, 60, 4, 'fa') +
          P('M 96 66 Q 152 114 212 152', 'd') +
          P('M 142 36 Q 246 60 296 124', 'a') +
          T(52, 184, 'O', 't', 'end') +
          T(148, 129, '(x, y)', 't', 'start') +
          T(252, 56, '(t x, t y)', 'ta', 'start') +
          T(236, 140, 'f(t x, t y) = t^n f(x, y)', 'ta', 'middle') +
          T(186, 188, 'x f_x + y f_y = n f tracks radial slope', 't', 'middle')
      ),
      caption: 'Radial ray dilation mapping homogeneous function values across level contours.',
    },
  ],

  // Brief: Teaches why flipping dy dx to dx dy over a curved corner unlocks non-elementary integrands.
  'math:3:2': [
    {
      svg: S(
        TH(180, 22, 'Swapping Double Integral Strips Across y = x') +
          R(22, 38, 148, 142, 'd') +
          L(38, 162, 154, 162, 'l') +
          L(44, 52, 44, 168, 'l') +
          P('M 44 162 L 132 74 L 44 74 Z', 'fa') +
          L(66, 98, 108, 98, 'a') +
          T(96, 54, 'Order dx dy (horizontal)', 'ta', 'middle') +
          T(96, 134, 'x = y to 2', 't', 'middle') +
          R(190, 38, 148, 142, 'd') +
          L(206, 162, 322, 162, 'l') +
          L(212, 52, 212, 168, 'l') +
          P('M 212 162 L 300 74 L 300 162 Z', 'fa') +
          L(256, 162, 256, 118, 'a') +
          T(264, 54, 'Order dy dx (vertical)', 'ta', 'middle') +
          T(264, 174, 'y = 0 to x frees e^(x^2)', 't', 'middle')
      ),
      caption: 'Switching from horizontal to vertical strips across the line y = x over the exact same triangle.',
    },
  ],

  // Brief: Teaches why interior microscopic circulation loops cancel edge-by-edge to leave only the boundary loop in Green's theorem.
  'math:4:4': [
    {
      svg: S(
        TH(180, 22, 'Internal Curl Cancellation Leaving Outer Boundary') +
          R(72, 48, 108, 56, 'l', 0) +
          R(180, 48, 108, 56, 'l', 0) +
          R(72, 104, 108, 56, 'l', 0) +
          R(180, 104, 108, 56, 'l', 0) +
          LA(108, 56, 144, 56, 'a') +
          LA(216, 56, 252, 56, 'a') +
          LA(180, 96, 180, 62, 'l') +
          LA(174, 62, 174, 96, 'a') +
          T(126, 82, 'cell curl', 't', 'middle') +
          T(234, 82, 'cell curl', 't', 'middle') +
          T(126, 136, 'counterclockwise', 't', 'middle') +
          T(234, 136, 'shared edges cancel', 'ta', 'middle') +
          T(180, 184, 'Sum of interior curl fluxes = boundary circulation C', 't', 'middle')
      ),
      caption: 'Adjacent counterclockwise sub-cells cancel along shared interior edges, leaving outer boundary circulation.',
    },
  ],

  // Brief: Teaches that Stokes theorem holds across any curved open dome spanning boundary curve C.
  'math:4:5': [
    {
      svg: S(
        TH(180, 22, 'Stokes Dome Surface Anchored on Closed Rim C') +
          P('M 76 138 Q 180 28 284 138', 'a') +
          P('M 76 138 A 104 28 0 0 0 284 138', 'l') +
          P('M 76 138 A 104 28 0 0 1 284 138', 'd') +
          LA(180, 60, 180, 34, 'a') +
          C(180, 98, 16, 'l') +
          LA(168, 165, 204, 165, 'a') +
          T(192, 46, 'unit normal n', 'ta', 'start') +
          T(180, 90, 'curl F', 't', 'middle') +
          T(180, 186, 'Rim C (right-hand orientation matches n)', 't', 'middle')
      ),
      caption: 'Open curved hemisphere anchored on closed boundary rim C orienting surface curl flux.',
    },
  ],

  // Brief: Teaches reflected thin-film pi phase flip on outer boundary vs non-flipped internal bounce.
  'phy:0:0': [
    {
      svg: S(
        TH(180, 22, 'Thin-Film Stokes Phase Shift & Path Difference') +
          L(24, 78, 336, 78, 'l') +
          L(24, 138, 336, 138, 'l') +
          T(36, 66, 'Air (mu = 1)', 't', 'start') +
          T(36, 112, 'Film (mu, thickness t)', 't', 'start') +
          T(36, 158, 'Air (mu = 1)', 't', 'start') +
          LA(78, 40, 140, 78, 'l') +
          LA(140, 78, 204, 40, 'a') +
          LA(140, 78, 174, 138, 'l') +
          LA(174, 138, 212, 78, 'l') +
          LA(212, 78, 276, 40, 'l') +
          T(208, 36, 'R1 (pi flip)', 'ta', 'start') +
          T(278, 36, 'R2 (no flip)', 't', 'start') +
          T(250, 112, 'Delta = 2 mu t cos r +/- lambda/2', 'ta', 'middle') +
          T(180, 186, 'Net pi phase gap turns n*lambda dark in reflection', 't', 'middle')
      ),
      caption: 'Ray splitting in an unsupported thin film highlighting the top-surface half-wave phase flip.',
    },
  ],

  // Brief: Teaches Rayleigh criterion where central Airy peak A overlaps the first diffraction zero of B.
  'phy:0:6': [
    {
      svg: S(
        TH(180, 22, 'Rayleigh Resolution Limit: Central Peak on First Null') +
          L(26, 156, 334, 156, 'l') +
          P('M 40 156 Q 92 152 132 54 Q 172 152 214 156', 'l') +
          P('M 132 156 Q 172 152 214 54 Q 254 152 318 156', 'a') +
          P('M 120 58 Q 173 108 226 58', 'd') +
          L(132, 48, 132, 166, 'd') +
          L(214, 48, 214, 166, 'd') +
          LA(132, 168, 214, 168, 'a') +
          T(132, 42, 'Peak A', 't', 'middle') +
          T(214, 42, 'Peak B', 'ta', 'middle') +
          T(173, 186, 'theta_min = 1.22 lambda / D (26.5% saddle dip)', 't', 'middle')
      ),
      caption: 'Overlapping Airy diffraction curves separated at the Rayleigh angular limit.',
    },
  ],

  // Brief: Teaches why a diagonal Canada balsam interface rejects the O-ray via TIR while passing the polarized E-ray.
  'phy:0:8': [
    {
      svg: S(
        TH(180, 22, 'Nicol Prism Polarization via Selective TIR') +
          P('M 66 56 L 266 56 L 294 140 L 94 140 Z', 'l') +
          L(94, 140, 266, 56, 'a') +
          LA(26, 98, 90, 98, 'l') +
          LA(90, 98, 184, 88, 'l') +
          LA(184, 88, 326, 88, 'a') +
          LA(90, 98, 152, 108, 'l') +
          LA(152, 108, 168, 140, 'd') +
          T(180, 44, 'Calcite (68 deg face)', 't', 'middle') +
          T(318, 76, 'E-ray (passes)', 'ta', 'end') +
          T(192, 128, 'O-ray TIR (69.2 deg)', 't', 'start') +
          T(180, 170, 'Balsam: mu_o (1.658) > mu_b (1.55) > mu_e (1.486)', 'ta', 'middle') +
          T(180, 188, 'Blackened bottom absorbs rejected O-ray cleanly', 't', 'middle')
      ),
      caption: 'Split calcite prism using a resin film to total-internally reflect ordinary rays.',
    },
  ],

  // Brief: Compares 3-level high-threshold Ruby pumping against low-threshold 4-level He-Ne lasing.
  'phy:1:4': [
    {
      svg: S(
        TH(180, 22, 'Three-Level vs Four-Level Population Inversion') +
          L(44, 158, 152, 158, 'l') +
          L(44, 102, 152, 102, 'a') +
          L(44, 52, 152, 52, 'l') +
          LA(64, 158, 64, 54, 'l') +
          LA(108, 52, 108, 100, 'd') +
          LA(134, 102, 134, 156, 'a') +
          T(98, 44, '3-Level (Ruby)', 'ta', 'middle') +
          T(98, 174, 'Ground terminal (>50% pump)', 't', 'middle') +
          L(208, 158, 316, 158, 'l') +
          L(208, 126, 316, 126, 'l') +
          L(208, 86, 316, 86, 'a') +
          L(208, 52, 316, 52, 'l') +
          LA(226, 158, 226, 54, 'l') +
          LA(272, 86, 272, 124, 'a') +
          LA(296, 126, 296, 156, 'd') +
          T(262, 44, '4-Level (He-Ne)', 'ta', 'middle') +
          T(262, 174, 'Fast drain keeps N1 ~ 0', 't', 'middle')
      ),
      caption: 'Energy-level comparison showing why four-level lasers achieve continuous inversion easily.',
    },
  ],

  // Brief: Teaches how external acceptance angle maps through Snell refraction onto core-cladding critical TIR.
  'phy:1:7': [
    {
      svg: S(
        TH(180, 22, 'Optical Fiber Acceptance Cone & Core TIR') +
          R(106, 54, 218, 92, 'd', 0) +
          R(106, 76, 218, 48, 'fa', 0) +
          L(26, 100, 334, 100, 'd') +
          LA(34, 62, 106, 100, 'a') +
          LA(106, 100, 178, 76, 'a') +
          LA(178, 76, 270, 124, 'a') +
          L(34, 138, 106, 100, 'd') +
          T(58, 52, 'theta_0', 'ta', 'middle') +
          T(178, 66, 'theta_i > theta_c', 'ta', 'middle') +
          T(242, 92, 'Core n1', 't', 'middle') +
          T(242, 138, 'Cladding n2 < n1', 't', 'middle') +
          T(180, 184, 'NA = sin(theta_0) = sqrt(n1^2 - n2^2)', 'ta', 'middle')
      ),
      caption: 'Meridional light launch cone entering high-index fiber core beyond critical boundary angle.',
    },
  ],

  // Brief: Teaches wave oscillation outside a barrier transitioning to exponential decay inside and reduced amplitude past exit.
  'phy:3:6': [
    {
      svg: S(
        TH(180, 22, 'Quantum Barrier Exponential Tunneling Decay') +
          R(146, 54, 68, 102, 'fa', 0) +
          L(26, 156, 334, 156, 'l') +
          P('M 34 114 Q 54 74 74 114 T 114 114 T 146 96', 'l') +
          P('M 146 96 Q 174 128 214 138', 'a') +
          P('M 214 138 Q 226 124 238 138 T 262 138 T 286 138 T 310 138', 'a') +
          T(84, 48, 'Region I (E < V0)', 't', 'middle') +
          T(180, 48, 'Barrier width a', 'ta', 'middle') +
          T(276, 48, 'Transmitted T', 'ta', 'middle') +
          T(180, 108, 'exp(-kappa x)', 'ta', 'middle') +
          T(180, 184, 'Probability transmission T approx exp(-2 kappa a)', 't', 'middle')
      ),
      caption: 'Wavefunction oscillation before the barrier, exponential decay inside, and non-zero transmission outside.',
    },
  ],

  // Brief: Connects Impedance triangle (R, X, Z) geometrically via I^2 scaling directly to AC Power triangle (P, Q, S).
  'beee:1:4': [
    {
      svg: S(
        TH(180, 22, 'Impedance Triangle Scaled by I^2 into Power Triangle') +
          L(38, 146, 148, 146, 'l') +
          L(148, 146, 148, 68, 'a') +
          L(38, 146, 148, 68, 'l') +
          T(92, 160, 'Resistance R', 't', 'middle') +
          T(154, 110, 'X = X_L - X_C', 'ta', 'start') +
          T(84, 98, '|Z|', 't', 'end') +
          LA(168, 108, 198, 108, 'a') +
          T(183, 98, 'x I^2', 'ta', 'middle') +
          L(214, 146, 324, 146, 'l') +
          L(324, 146, 324, 68, 'a') +
          L(214, 146, 324, 68, 'l') +
          T(269, 160, 'Active P (W)', 't', 'middle') +
          T(330, 110, 'Q (VAr)', 'ta', 'start') +
          T(256, 98, 'S (VA)', 't', 'end') +
          T(180, 186, 'Power Factor pf = cos phi = R / |Z| = P / S', 't', 'middle')
      ),
      caption: 'Similar right triangles linking AC series impedance components to active, reactive, and apparent power.',
    },
  ],

  // Brief: Contrasts how inductive lagging drops sink terminal V2 downward while leading capacitance compensates toward zero regulation.
  'beee:2:5': [
    {
      svg: S(
        TH(180, 22, 'Transformer Regulation Phasors: Lag vs Lead PF') +
          LA(36, 134, 112, 134, 'l') +
          LA(112, 134, 144, 118, 'l') +
          LA(144, 118, 128, 72, 'a') +
          LA(36, 134, 128, 72, 'd') +
          T(72, 150, 'V2 (Lag)', 't', 'middle') +
          T(94, 92, 'E2 > V2', 'ta', 'end') +
          T(94, 168, '+Reg (sags)', 't', 'middle') +
          LA(194, 134, 270, 134, 'l') +
          LA(270, 134, 302, 150, 'l') +
          LA(302, 150, 270, 108, 'a') +
          LA(194, 134, 270, 108, 'd') +
          T(232, 150, 'V2 (Lead)', 't', 'middle') +
          T(272, 98, 'E2 can < V2', 'ta', 'middle') +
          T(264, 168, '0 or Negative Reg', 'ta', 'middle') +
          T(180, 188, 'Zero voltage sag arises when tan phi = R02 / X02 leading', 't', 'middle')
      ),
      caption: 'Secondary phasor alignment showing resistive and reactive voltage drops under lagging vs leading loads.',
    },
  ],

  // Brief: Contrasts why a Center-Tap non-conducting diode blocks 2*Vm while a Bridge distributes Vm evenly.
  'beee:3:5': [
    {
      svg: S(
        TH(180, 22, 'Full-Wave Peak Inverse Voltage: 2*Vm vs Vm') +
          R(24, 42, 148, 124, 'd') +
          L(44, 68, 44, 142, 'l') +
          L(44, 68, 110, 68, 'l') +
          L(44, 142, 110, 142, 'l') +
          L(44, 105, 144, 105, 'd') +
          C(82, 68, 7, 'a') +
          C(82, 142, 7, 'l') +
          T(98, 56, 'Center-Tap (CT)', 'ta', 'middle') +
          T(98, 92, 'OFF diode sees 2*Vm', 't', 'middle') +
          T(98, 158, 'Max PIV = 2 V_m', 'ta', 'middle') +
          R(188, 42, 148, 124, 'd') +
          P('M 262 64 L 306 105 L 262 146 L 218 105 Z', 'a') +
          T(262, 56, '4-Diode Bridge', 'ta', 'middle') +
          T(262, 108, 'Bridge (no CT)', 't', 'middle') +
          T(262, 158, 'Max PIV = 1 V_m', 'ta', 'middle') +
          T(180, 188, 'Half reverse stress makes 4-diode bridges standard', 't', 'middle')
      ),
      caption: 'Circuit stress comparison explaining double Peak Inverse Voltage in center-tapped windings vs bridges.',
    },
  ],

  // Brief: Teaches how fluctuating supply current splits cleanly between Zener shunt Iz and steady load IL.
  'beee:3:7': [
    {
      svg: S(
        TH(180, 22, 'Zener Shunt Regulation: Surplus Current Bypass') +
          L(36, 152, 322, 152, 'l') +
          L(52, 66, 94, 66, 'l') +
          R(94, 56, 62, 20, 'l', 2) +
          L(156, 66, 286, 66, 'l') +
          L(52, 66, 52, 152, 'l') +
          L(194, 66, 194, 152, 'a') +
          L(286, 66, 286, 152, 'l') +
          R(276, 94, 20, 36, 'l', 2) +
          P('M 182 108 L 206 108 L 194 92 Z', 'fa') +
          L(180, 90, 208, 90, 'a') +
          T(52, 54, '+ V_in', 't', 'middle') +
          T(125, 48, 'R_S (I_S)', 't', 'middle') +
          T(242, 108, 'I_Z absorbs', 'ta', 'middle') +
          T(242, 122, 'swing', 'ta', 'middle') +
          T(286, 54, 'V_L = V_Z', 'ta', 'middle') +
          T(180, 182, 'As long as V_th >= V_Z, I_S = I_Z + I_L holds V_L steady', 't', 'middle')
      ),
      caption: 'Shunt regulator node where varying supply excess diverts through the reverse Zener branch.',
    },
  ],

  // Brief: Contrasts pure Greedy h(n) sprint against A* balanced g(n)+h(n) contour path around dead-end barriers.
  'ai:1:4': [
    {
      svg: S(
        TH(180, 22, 'Greedy h(n) Trap vs Optimal A* f(n) = g(n) + h(n)') +
          R(170, 56, 18, 92, 'fa', 2) +
          C(56, 102, 8, 'l') +
          C(304, 102, 8, 'a') +
          P('M 64 102 L 166 102', 'd') +
          T(116, 92, 'Greedy trapped', 't', 'middle') +
          P('M 64 98 Q 160 28 296 98', 'a') +
          T(180, 44, 'A* g + h detours optimally', 'ta', 'middle') +
          T(56, 126, 'Start S', 't', 'middle') +
          T(304, 126, 'Goal G', 'ta', 'middle') +
          T(180, 184, 'Past cost g(n) + admissible h(n) guarantees lowest total cost', 't', 'middle')
      ),
      caption: 'Concave barrier illustrating how A* balances accumulated path cost against heuristic goal pull.',
    },
  ],

  // Brief: Teaches why observing a collider child creates statistical coupling ("Explaining Away") between independent roots.
  'ai:3:2': [
    {
      svg: S(
        TH(180, 22, 'Bayesian Collider Explaining-Away Coupling') +
          R(44, 46, 102, 34, 'l', 8) +
          R(214, 46, 102, 34, 'l', 8) +
          R(128, 120, 104, 36, 'a', 8) +
          LA(108, 80, 162, 120, 'a') +
          LA(252, 80, 198, 120, 'a') +
          T(95, 67, 'Burglary (B)', 't', 'middle') +
          T(265, 67, 'Earthquake (E)', 't', 'middle') +
          T(180, 142, 'Alarm = ON', 'ta', 'middle') +
          L(146, 62, 214, 62, 'd') +
          T(180, 56, 'Coupled given A!', 'ta', 'middle') +
          T(180, 184, 'Independent roots compete once shared child A is observed', 't', 'middle')
      ),
      caption: 'Directed v-structure illustrating how observing a common effect couples independent causal variables.',
    },
  ],

  // Brief: Teaches why one line fails XOR separation while two hidden perceptron lines carve out a valid diagonal strip.
  'ai:4:3': [
    {
      svg: S(
        TH(180, 22, 'Why XOR Fails Single Perceptron & Needs Hidden Layer') +
          R(24, 42, 144, 122, 'd') +
          C(54, 142, 6, 'l') +
          C(138, 66, 6, 'l') +
          C(54, 66, 6, 'fa') +
          C(138, 142, 6, 'fa') +
          L(38, 124, 152, 84, 'd') +
          T(96, 158, '1 line cannot split XOR', 't', 'middle') +
          R(192, 42, 144, 122, 'd') +
          C(222, 142, 6, 'l') +
          C(306, 66, 6, 'l') +
          C(222, 66, 6, 'fa') +
          C(306, 142, 6, 'fa') +
          L(206, 100, 268, 44, 'a') +
          L(254, 140, 322, 82, 'a') +
          T(264, 161, '2 hidden lines isolate strip', 'ta', 'middle') +
          T(180, 188, 'Non-linear ReLU/Sigmoid hidden units solve non-separable data', 't', 'middle')
      ),
      caption: 'Feature space contrast comparing linear separation impossibility against a two-unit hidden band.',
    },
  ],

  // Brief: Teaches inverse triangle trade-off across speed, size, and cost in computer memory hierarchy.
  'cfet:0:2': [
    {
      svg: S(
        TH(180, 22, 'Computer Memory Hierarchy: Speed vs Capacity Trade-off') +
          P('M 180 40 L 82 162 L 278 162 Z', 'l') +
          L(152, 74, 208, 74, 'a') +
          L(132, 102, 228, 102, 'l') +
          L(108, 132, 252, 132, 'l') +
          T(180, 66, 'CPU Registers', 'ta', 'middle') +
          T(180, 92, 'SRAM Cache (L1/L2)', 't', 'middle') +
          T(180, 120, 'Main RAM (DRAM)', 't', 'middle') +
          T(180, 152, 'SSD / NVMe / HDD Storage', 't', 'middle') +
          LA(48, 152, 48, 52, 'a') +
          T(42, 106, 'Faster', 'ta', 'end') +
          LA(312, 52, 312, 152, 'l') +
          T(318, 106, 'Larger', 't', 'start') +
          T(180, 186, 'Caches bridge fast CPU registers and slow gigabyte DRAM', 't', 'middle')
      ),
      caption: 'Hierarchical memory pyramid illustrating reciprocal access-speed and storage-capacity scaling.',
    },
  ],

  // Brief: Maps complete 5-state process lifecycle including why I/O completion returns to Ready rather than Running.
  'cfet:2:5': [
    {
      svg: S(
        TH(180, 22, 'Five-State Operating System Process Lifecycle') +
          R(18, 80, 56, 30, 'l', 6) +
          R(100, 80, 62, 30, 'a', 6) +
          R(194, 80, 64, 30, 'a', 6) +
          R(284, 80, 64, 30, 'l', 6) +
          R(146, 136, 72, 30, 'l', 6) +
          LA(74, 95, 100, 95, 'l') +
          LA(162, 95, 194, 95, 'a') +
          LA(258, 95, 284, 95, 'l') +
          P('M 220 80 Q 178 52 136 80', 'd') +
          LA(226, 110, 200, 136, 'l') +
          LA(156, 136, 132, 110, 'a') +
          T(46, 99, 'New', 't', 'middle') +
          T(131, 99, 'Ready', 'ta', 'middle') +
          T(226, 99, 'Running', 'ta', 'middle') +
          T(316, 99, 'Exit', 't', 'middle') +
          T(182, 155, 'Waiting', 't', 'middle') +
          T(180, 60, 'timer tick', 't', 'middle') +
          T(180, 186, 'Completed I/O enters Ready queue before CPU dispatch', 't', 'middle')
      ),
      caption: 'Five-state OS scheduler transition map highlighting the Waiting-to-Ready I/O return.',
    },
  ],

  // Brief: Teaches synchronized sequence-number handshaking before sending TCP application data.
  'cfet:3:9': [
    {
      svg: S(
        TH(180, 22, 'TCP Reliable Three-Way Handshake Sequence') +
          L(92, 52, 92, 166, 'l') +
          L(268, 52, 268, 166, 'l') +
          T(92, 44, 'Client', 'ta', 'middle') +
          T(268, 44, 'Server', 'ta', 'middle') +
          LA(92, 68, 266, 92, 'a') +
          LA(268, 98, 94, 122, 'l') +
          LA(92, 128, 266, 152, 'a') +
          T(180, 72, '1. SYN (seq = x)', 'ta', 'middle') +
          T(180, 102, '2. SYN-ACK (x+1, y)', 't', 'middle') +
          T(180, 132, '3. ACK (y + 1)', 'ta', 'middle') +
          T(180, 186, 'Established bidirectional reliable stream begins', 't', 'middle')
      ),
      caption: 'Timeline ladder showing SYN, SYN-ACK, and ACK synchronization between TCP endpoints.',
    },
  ],

  // Brief: Teaches conscious Self interacting with material Body through Sanyam regulation rather than equating Body with Self.
  'uhv:1:2': [
    {
      svg: S(
        TH(180, 22, 'Conscious Self (I) Guiding the Physical Body') +
          R(26, 48, 126, 102, 'a', 10) +
          R(208, 48, 126, 102, 'l', 10) +
          LA(152, 78, 208, 78, 'a') +
          LA(208, 122, 152, 122, 'l') +
          T(89, 72, 'Self (I) - Conscious', 'ta', 'middle') +
          T(89, 96, 'Desire / Thought', 't', 'middle') +
          T(89, 118, 'Need: Trust, Respect', 't', 'middle') +
          T(271, 72, 'Body - Material', 't', 'middle') +
          T(271, 96, 'Physico-Chemical', 't', 'middle') +
          T(271, 118, 'Need: Food, Rest', 't', 'middle') +
          T(180, 68, 'Instructions', 'ta', 'middle') +
          T(180, 140, 'Sensations', 't', 'middle') +
          T(180, 184, 'Self acts as Seer, Doer, Enjoyer via Sanyam over Body', 't', 'middle')
      ),
      caption: 'Co-existence model contrasting qualitative conscious needs with physical bodily instrumentation.',
    },
  ],

  // Brief: Visualizes call stack unwinding so students see why missing a base case overflows stack frames.
  'pps:2:0': [
    {
      svg: S(
        TH(180, 22, 'Recursion Call Stack Push and Unwind Trace') +
          R(36, 46, 116, 26, 'l', 4) +
          R(36, 80, 116, 26, 'l', 4) +
          R(36, 114, 116, 26, 'a', 4) +
          T(94, 63, 'fact(3) waits', 't', 'middle') +
          T(94, 97, 'fact(2) waits', 't', 'middle') +
          T(94, 131, 'fact(1) -> base 1', 'ta', 'middle') +
          LA(168, 56, 168, 128, 'l') +
          LA(194, 128, 194, 56, 'a') +
          T(178, 154, 'Unwind returns', 'ta', 'middle') +
          R(226, 46, 108, 26, 'a', 4) +
          R(226, 80, 108, 26, 'l', 4) +
          R(226, 114, 108, 26, 'l', 4) +
          T(280, 63, '3 * 2 = 6', 'ta', 'middle') +
          T(280, 97, '2 * 1 = 2', 't', 'middle') +
          T(280, 131, 'base = 1', 't', 'middle') +
          T(180, 186, 'LIFO call frames preserve per-call local parameters', 't', 'middle')
      ),
      caption: 'Stack memory frames winding downward to the base condition and returning multiplied values upward.',
    },
  ],

  // Brief: Teaches choosing exact Article 32/226 prerogative writ cleanly by grievance signature.
  'eic:1:0': [
    {
      svg: S(
        TH(180, 22, 'Constitutional Prerogative Writs Decision Guide') +
          R(18, 44, 156, 30, 'a', 5) +
          R(186, 44, 156, 30, 'l', 5) +
          R(18, 86, 156, 30, 'l', 5) +
          R(186, 86, 156, 30, 'a', 5) +
          R(72, 128, 216, 30, 'l', 5) +
          T(96, 63, 'Detention -> Habeas Corpus', 'ta', 'middle') +
          T(264, 63, 'Duty Refusal -> Mandamus', 't', 'middle') +
          T(96, 105, 'Pending Stay -> Prohibition', 't', 'middle') +
          T(264, 105, 'Quash Order -> Certiorari', 'ta', 'middle') +
          T(180, 147, 'Public Office Right -> Quo Warranto', 't', 'middle') +
          T(180, 186, 'Art. 32 guarantees direct Supreme Court Fundamental Right remedy', 't', 'middle')
      ),
      caption: 'Diagnostic mapping of citizen grievance types to the five constitutional prerogative writs.',
    },
  ],
};

export function getExtraTopicDiagrams(
  subjectId: string,
  unitIndex: number,
  topicIndex: number
): DiagramRef[] {
  return TOPIC_DIAGRAMS[`${subjectId}:${unitIndex}:${topicIndex}`] ?? [];
}
