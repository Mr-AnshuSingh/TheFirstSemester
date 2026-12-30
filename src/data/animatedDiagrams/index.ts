import { buildAnims as buildMathAnims } from './packs/mathPack.js';
import { buildAnims as buildPhyAnims } from './packs/phyPack.js';
import { buildAnims as buildCfetAnims } from './packs/cfetPack.js';
import { buildAnims as buildEicAnims } from './packs/eicPack.js';
import { buildAnims as buildBeeeAnims } from './packs/beeePack.js';
import { buildAnims as buildPpsAnims } from './packs/ppsPack.js';
import { buildAiAnims } from './aiAnims';
import { buildUhvAnims } from './uhvAnims';
import { buildLabAnims } from './labAnims';
import { CanvasAnimFn, DiagramControlSpec, getThemeCanvasPalette } from './palette';

export interface AnimatedDiagramItem {
  id: string;
  label: string;
  draw: CanvasAnimFn;
  controls?: DiagramControlSpec[];
}

const DIAGRAM_CONTROLS: Record<string, DiagramControlSpec[]> = {
  u1_kcl: [
    { id: 'vs', label: 'Source Vs', type: 'range', min: 6, max: 24, step: 6, defaultValue: 12, unit: 'V' },
  ],
  u2_phasors: [
    { id: 'phiDeg', label: 'Phase \u03c6', type: 'range', min: -60, max: 60, step: 15, defaultValue: 45, unit: '\u00b0' },
  ],
  u3_transformer: [
    { id: 'ratio', label: 'Turns N2/N1', type: 'range', min: 0.25, max: 2.0, step: 0.25, defaultValue: 0.5, unit: 'x' },
  ],
  u4_rectifier: [
    { id: 'filterOn', label: 'Filter Capacitor', type: 'toggle', defaultValue: 1, onLabel: 'ON', offLabel: 'OFF' },
  ],
  u5_gates: [
    { id: 'inA', label: 'Input A', type: 'toggle', defaultValue: 1, onLabel: '1', offLabel: '0' },
    { id: 'inB', label: 'Input B', type: 'toggle', defaultValue: 0, onLabel: '1', offLabel: '0' },
  ],
  u5_safety: [
    { id: 'fault', label: 'Earth Pit', type: 'toggle', defaultValue: 1, onLabel: 'Connected', offLabel: 'Open Fault' },
  ],
  u2_fiber: [
    { id: 'n1', label: 'Core Index n₁', type: 'range', min: 1.46, max: 1.62, step: 0.01, defaultValue: 1.50 },
    { id: 'n2', label: 'Cladding n₂', type: 'range', min: 1.40, max: 1.45, step: 0.01, defaultValue: 1.45 },
  ],
  u4_particlebox: [
    { id: 'n', label: 'Quantum Level n', type: 'range', min: 1, max: 4, step: 1, defaultValue: 2 },
  ],
  u3_maxlag: [
    { id: 'r', label: 'r = f_xx', type: 'range', min: -5, max: 5, step: 1, defaultValue: 4 },
    { id: 's', label: 's = f_xy', type: 'range', min: -4, max: 4, step: 1, defaultValue: 2 },
    { id: 't_yy', label: 't = f_yy', type: 'range', min: -5, max: 5, step: 1, defaultValue: 3 },
  ],
};

let cachedRegistry: Record<string, CanvasAnimFn> | null = null;

export function getAnimatedDiagramRegistry(): Record<string, CanvasAnimFn> {
  if (cachedRegistry) return cachedRegistry;
  cachedRegistry = {
    ...buildMathAnims(getThemeCanvasPalette),
    ...buildPhyAnims(getThemeCanvasPalette),
    ...buildCfetAnims(getThemeCanvasPalette),
    ...buildEicAnims(getThemeCanvasPalette),
    ...buildBeeeAnims(getThemeCanvasPalette),
    ...buildPpsAnims(getThemeCanvasPalette),
    ...buildAiAnims(getThemeCanvasPalette),
    ...buildUhvAnims(getThemeCanvasPalette),
    ...buildLabAnims(getThemeCanvasPalette),
  };
  return cachedRegistry;
}

function makeItems(entries: Array<[string, string]>): AnimatedDiagramItem[] {
  const reg = getAnimatedDiagramRegistry();
  return entries
    .filter(([id]) => Boolean(reg[id]))
    .map(([id, label]) => ({
      id,
      label,
      draw: reg[id],
      controls: DIAGRAM_CONTROLS[id],
    }));
}

/**
 * Resolves 1 or more matched live animated 2D canvas diagrams for EVERY topic & practical LE
 * across all 8 subjects + 3 practical labs (plus Classical AI Archive).
 */
export function resolveTopicAnimations(
  subjectId: string,
  unitIndex: number,
  topicTitle: string,
  options?: { isClassicalAiArchive?: boolean }
): AnimatedDiagramItem[] {
  const lower = topicTitle.toLowerCase();

  if (subjectId === 'beee') {
    if (unitIndex === 5) {
      if (lower.includes('power factor')) {
        return makeItems([
          ['lab_beee_rlc_cro', 'PF Bench & CRO'],
          ['u2_power', 'Power Triangle'],
        ]);
      }
      if (lower.includes('transformer')) {
        return makeItems([
          ['u3_transformer', 'Turns Ratio V1/V2'],
          ['lab_beee_rlc_cro', 'AC Bench'],
        ]);
      }
      if (lower.includes('machine') || lower.includes('induction') || lower.includes('dc')) {
        return makeItems([
          ['u3_dcmachine', 'DC Machine Cut-Section'],
          ['u3_induction', 'Induction Motor'],
        ]);
      }
      if (lower.includes('diode')) {
        return makeItems([
          ['u4_diode', 'P-N Diode V-I Bench'],
          ['lab_beee_ohms_bench', 'Circuit Bench'],
        ]);
      }
      if (lower.includes('rectifier')) {
        return makeItems([
          ['u4_rectifier', 'Half / Full-Wave & Filter'],
          ['lab_beee_rlc_cro', 'CRO Ripple Trace'],
        ]);
      }
      if (lower.includes('zener')) {
        return makeItems([
          ['u4_rectifier', 'Zener Regulation'],
          ['u4_diode', 'Reverse Breakdown'],
        ]);
      }
      if (lower.includes('bjt') || lower.includes('ce')) {
        return makeItems([
          ['u4_bjt', 'CE BJT Input/Output'],
          ['lab_beee_ohms_bench', 'Biasing Bench'],
        ]);
      }
      if (lower.includes('gate') || lower.includes('universal')) {
        return makeItems([
          ['u5_gates', 'Universal Gates Trainer'],
          ['u5_ics', '+5V Supply Rail'],
        ]);
      }
      if (lower.includes('cro')) {
        return makeItems([
          ['u5_ics', 'CRO Amplitude & Period'],
          ['lab_beee_rlc_cro', 'CRO Bench Trace'],
        ]);
      }
      if (lower.includes('cable') || lower.includes('fuse') || lower.includes('mcb') || lower.includes('earthing') || lower.includes('wiring') || lower.includes('megger')) {
        return makeItems([
          ['u5_safety', 'Fuse / MCB / Earthing Safety'],
          ['u5_ics', 'DMM Continuity & Earth Test'],
        ]);
      }
      return makeItems([
        ['lab_beee_ohms_bench', 'Ohm / KCL / KVL Bench'],
        ['u1_kcl', 'Live Circuit Loop'],
      ]);
    }
    if (unitIndex === 0) {
      if (lower.includes('active') || lower.includes('passive')) {
        return makeItems([
          ['u1_elements', 'Active vs Passive R, L, C'],
          ['u1_kcl', 'Series Loop Laws'],
        ]);
      }
      if (lower.includes('unilateral') || lower.includes('bilateral')) {
        return makeItems([
          ['u1_elements', 'Linear & Bilateral Rules'],
          ['u4_diode', 'Unilateral Diode Contrast'],
        ]);
      }
      if (lower.includes('ohm') || lower.includes('kirchhoff')) {
        return makeItems([
          ['u1_kcl', "Ohm's Law, KCL & KVL"],
          ['u1_elements', 'Elements Ref'],
        ]);
      }
      if (lower.includes('series') || lower.includes('source')) {
        return makeItems([
          ['u1_divider', 'Source Transformation & Series/Parallel'],
          ['u1_kcl', 'Live Loop Check'],
        ]);
      }
      if (lower.includes('mesh') || lower.includes('nodal')) {
        return makeItems([
          ['u1_meshnodal', 'Mesh & Nodal'],
          ['u1_kcl', 'KVL/KCL Setup'],
        ]);
      }
      return makeItems([
        ['u1_divider', 'Dividers, Source & Star-Delta'],
        ['u1_meshnodal', 'Mesh & Nodal'],
      ]);
    }
    if (unitIndex === 1) {
      if (lower.includes('phasor') || lower.includes('phase')) {
        return makeItems([
          ['u2_phasors', 'Phasor Lag/Lead Control'],
          ['u2_power', 'Impedance & Power'],
        ]);
      }
      if (lower.includes('three') || lower.includes('sequence')) {
        return makeItems([
          ['u2_threephase', 'Three-Phase Star & Delta'],
          ['u2_phasors', '120° Phasor Shift'],
        ]);
      }
      if (lower.includes('power') || lower.includes('admittance') || lower.includes('impedance')) {
        return makeItems([
          ['u2_power', 'Impedance & Power Triangle'],
          ['u2_phasors', 'AC Phasor Angle'],
        ]);
      }
      return makeItems([
        ['u2_acquant', 'RMS, Average & Form Factor'],
        ['u2_phasors', 'Sine Wave Projection'],
      ]);
    }
    if (unitIndex === 2) {
      if (lower.includes('dc')) return makeItems([['u3_dcmachine', 'DC Generator & Motor'], ['u3_emlaws', 'Faraday EMF']]);
      if (lower.includes('transformer') || lower.includes('e.m.f') || lower.includes('ratio') || lower.includes('regulation')) {
        return makeItems([['u3_transformer', 'Transformer Turns & Regulation'], ['u3_emlaws', 'Mutual Flux']]);
      }
      if (lower.includes('induction') || lower.includes('fractional')) {
        return makeItems([['u3_induction', '3-Phase Rotating Field & Slip'], ['u3_transformer', 'Transformer Core Link']]);
      }
      return makeItems([['u3_emlaws', 'Faraday, Lenz & Self/Mutual L'], ['u3_transformer', 'Core Flux Link']]);
    }
    if (unitIndex === 3) {
      if (lower.includes('bjt') || lower.includes('amplifier') || lower.includes('switch')) {
        return makeItems([['u4_bjt', 'BJT Modes, CE Amp & Switch'], ['u4_diode', 'Junction Carrier Check']]);
      }
      if (lower.includes('rectifier') || lower.includes('filter') || lower.includes('zener')) {
        return makeItems([['u4_rectifier', 'Rectifier, Filter & Zener'], ['u4_diode', 'P-N Diode V-I']]);
      }
      return makeItems([['u4_diode', 'P-N Junction & V-I Curve'], ['u4_rectifier', 'Rectifier Stage']]);
    }
    if (unitIndex === 4) {
      if (lower.includes('gate') || lower.includes('boolean') || lower.includes('number') || lower.includes('led')) {
        return makeItems([['u5_gates', 'Interactive Logic Gates & 7-Seg'], ['u5_ics', '7805 +5V Logic Rail']]);
      }
      if (lower.includes('7805') || lower.includes('7912') || lower.includes('multimeter') || lower.includes('cro') || lower.includes('integrated')) {
        return makeItems([['u5_ics', '7805/7912, DMM & CRO'], ['u4_rectifier', 'Regulator Supply Stage']]);
      }
      if (lower.includes('sensor') || lower.includes('transducer') || lower.includes('power')) {
        return makeItems([['u5_sensors', 'Sensors & Grid Layout'], ['u3_transformer', 'Step-Up/Down Transformers']]);
      }
      return makeItems([['u5_safety', 'Fuse, MCB, RCCB & Earthing'], ['u5_sensors', 'Power Safety Path']]);
    }
  }

  if (subjectId === 'phy') {
    if (unitIndex === 5) {
      return makeItems([
        ['lab_phy_bench', 'Physics Lab Apparatus'],
        ['u1_rings', "Newton's Rings"],
      ]);
    }
    if (unitIndex === 0) {
      if (lower.includes('newton') || lower.includes('michelson')) return makeItems([['u1_rings', "Newton's Rings & Michelson"]]);
      if (lower.includes('diffraction') || lower.includes('grating')) return makeItems([['u1_diffraction', 'Diffraction & Grating']]);
      if (lower.includes('rayleigh') || lower.includes('polar') || lower.includes('nicol')) return makeItems([['u1_polarization', 'Rayleigh & Polarization']]);
      return makeItems([['u1_interference', 'Thin-Film Interference']]);
    }
    if (unitIndex === 1) {
      if (lower.includes('fibre') || lower.includes('fiber') || lower.includes('tir') || lower.includes('acceptance')) {
        return makeItems([
          ['u2_fiber', 'Optical Fiber TIR & NA'],
          ['u2_fiberapps', 'Fiber Sensors & Loss'],
        ]);
      }
      if (lower.includes('ruby') || lower.includes('he') || lower.includes('semiconductor laser') || lower.includes('pumping')) {
        return makeItems([['u2_lasers', 'Ruby, He-Ne & Pumping']]);
      }
      return makeItems([['u2_einstein', 'Einstein A & B Coefficients']]);
    }
    if (unitIndex === 2) {
      if (lower.includes('magnetic')) return makeItems([['u3_magnetic', 'Dia, Para & Ferromagnets']]);
      if (lower.includes('maxwell') || lower.includes('poynting') || lower.includes('wave')) {
        return makeItems([['u3_maxwell', 'Maxwell & Poynting Vector']]);
      }
      return makeItems([['u3_gauss', 'Gauss Law & Dielectrics']]);
    }
    if (unitIndex === 3) {
      if (lower.includes('schr')) return makeItems([['u4_schrodinger', "Schrodinger Equation"]]);
      if (lower.includes('box')) return makeItems([['u4_particlebox', 'Particle in a 1D Box']]);
      if (lower.includes('barrier') || lower.includes('tunnel')) return makeItems([['u4_tunneling', 'Quantum Tunneling']]);
      return makeItems([['u4_debroglie', 'De Broglie & Uncertainty']]);
    }
    if (unitIndex === 4) {
      if (lower.includes('hall') || lower.includes('led') || lower.includes('photodiode')) return makeItems([['u5_hall', 'Hall Effect, LED & Photodiode']]);
      if (lower.includes('solar')) return makeItems([['u5_solar', 'Solar Cell V-I']]);
      if (lower.includes('nano')) return makeItems([['u5_nano', 'Nanomaterials & Confinement']]);
      return makeItems([['u5_bands', 'Energy Bands & Fermi Level']]);
    }
  }

  if (subjectId === 'math') {
    if (unitIndex === 0) {
      if (lower.includes('consist')) return makeItems([['u1_consist', 'System Consistency Rouché–Capelli']]);
      if (lower.includes('eigen') || lower.includes('cayley') || lower.includes('diagonal') || lower.includes('similar')) {
        return makeItems([['u1_eigen', 'Eigenvalues, C–H & Diagonalization']]);
      }
      if (lower.includes('quadratic') || lower.includes('canonical')) return makeItems([['u1_qform', 'Quadratic & Canonical Form']]);
      return makeItems([['u1_rank', 'Rank by Echelon & Normal Form']]);
    }
    if (unitIndex === 1) {
      if (lower.includes('rolle') || lower.includes('lagrange') || lower.includes('cauchy')) return makeItems([['u2_mvt', 'Rolle, Lagrange & Cauchy MVT']]);
      if (lower.includes('indeterminate') || lower.includes('hôpital') || lower.includes('hopital')) return makeItems([['u2_lhopital', "Indeterminate Forms & L'Hopital"]]);
      if (lower.includes('curvature') || lower.includes('tangent') || lower.includes('normal')) return makeItems([['u2_curvature', 'Tangents, Normals & Curvature']]);
      return makeItems([['u2_leibnitz', 'Leibnitz nth Derivative']]);
    }
    if (unitIndex === 2) {
      if (lower.includes('euler') || lower.includes('homogeneous')) return makeItems([['u3_euler', "Euler's Homogeneous Theorem"]]);
      if (lower.includes('taylor') || lower.includes('maclaurin')) return makeItems([['u3_taylor', "Taylor & Maclaurin Expansions"]]);
      if (lower.includes('maxima') || lower.includes('minima') || lower.includes('lagrange')) return makeItems([['u3_maxlag', 'Maxima/Minima & Lagrange']]);
      return makeItems([['u3_lcd', 'Limit, Continuity & Partial Deriv.']]);
    }
    if (unitIndex === 3) {
      if (lower.includes('leibnitz') || lower.includes('under the integral')) return makeItems([['u4_leibnizrule', 'Differentiation Under Integral']]);
      if (lower.includes('triple') || lower.includes('spherical') || lower.includes('cylindrical')) return makeItems([['u4_triple', 'Triple & Cylindrical/Spherical']]);
      if (lower.includes('beta') || lower.includes('gamma') || lower.includes('elliptic')) return makeItems([['u4_beta', 'Beta & Gamma Functions']]);
      return makeItems([['u4_double', 'Double Integrals & Polar Swap']]);
    }
    if (unitIndex === 4) {
      if (lower.includes('green') || lower.includes('stokes') || lower.includes('gauss')) return makeItems([['u5_theorems', 'Green, Stokes & Gauss Theorems']]);
      return makeItems([['u5_graddivcurl', 'Gradient, Divergence & Curl']]);
    }
  }

  if (subjectId === 'cfet') {
    if (unitIndex === 0) {
      if (lower.includes('von neumann') || lower.includes('cpu') || lower.includes('fetch')) return makeItems([['u1_vonneumann', 'Von Neumann Fetch-Decode-Execute']]);
      if (lower.includes('memory') || lower.includes('cache') || lower.includes('ram') || lower.includes('rom')) return makeItems([['u1_memory', 'Memory Hierarchy & Cache']]);
      if (lower.includes('motherboard') || lower.includes('bus') || lower.includes('io') || lower.includes('port')) return makeItems([['u1_board', 'Motherboard, Buses & I/O']]);
      if (lower.includes('compiler') || lower.includes('interpreter') || lower.includes('language')) return makeItems([['u1_languages', 'Compilers vs Interpreters']]);
      return makeItems([['u1_class', 'Computer Units & Generations']]);
    }
    if (unitIndex === 1) {
      if (lower.includes('complement') || lower.includes('arithmetic') || lower.includes('signed') || lower.includes('overflow')) return makeItems([['u2_binary', "Binary Arithmetic & 2's Complement"]]);
      if (lower.includes('ascii') || lower.includes('unicode') || lower.includes('utf')) return makeItems([['u2_ascii', 'ASCII, Unicode & Memory Coding']]);
      return makeItems([['u2_numsys', 'Number Bases & Conversions']]);
    }
    if (unitIndex === 2) {
      if (lower.includes('batch') || lower.includes('time-sharing') || lower.includes('real-time') || lower.includes('distributed')) return makeItems([['u3_ostypes', 'OS Classifications']]);
      if (lower.includes('process') || lower.includes('scheduling') || lower.includes('memory management') || lower.includes('file')) return makeItems([['u3_osfunctions', 'Process, Memory & File Mgmt']]);
      return makeItems([['u3_software', 'System Software & OS Objectives']]);
    }
    if (unitIndex === 3) {
      if (lower.includes('topology') || lower.includes('lan') || lower.includes('wan') || lower.includes('man')) return makeItems([['u4_topologies', 'LAN/WAN & Topologies']]);
      if (lower.includes('router') || lower.includes('switch') || lower.includes('hub') || lower.includes('wifi') || lower.includes('bluetooth')) return makeItems([['u4_devices', 'Devices & Wireless Stack']]);
      if (lower.includes('tcp') || lower.includes('ip') || lower.includes('http') || lower.includes('dns') || lower.includes('internet')) return makeItems([['u4_internet', 'TCP/IP, DNS & Client-Server']]);
      return makeItems([['u4_basics', 'Networking & Transmission Media']]);
    }
    if (unitIndex === 4) {
      if (lower.includes('cyber') || lower.includes('security') || lower.includes('cia') || lower.includes('malware')) return makeItems([['u5_cyber', 'CIA Triad & Cyber Security']]);
      if (lower.includes('ai') || lower.includes('ml') || lower.includes('machine')) return makeItems([['u5_aiml', 'AI & ML Foundations']]);
      if (lower.includes('block') || lower.includes('data') || lower.includes('big') || lower.includes('cloud')) return makeItems([['u5_blockdata', 'Cloud, Big Data & Blockchain']]);
      return makeItems([['u5_iot', 'IoT Sensors-to-Cloud Pipeline']]);
    }
  }

  if (subjectId === 'eic') {
    if (unitIndex === 0) {
      if (lower.includes('feature') || lower.includes('federal') || lower.includes('length')) return makeItems([['u1_features', 'Salient Features']]);
      if (lower.includes('preamble')) return makeItems([['u1_preamble', 'Preamble Keywords']]);
      return makeItems([['u1_history', 'Constituent Assembly & History']]);
    }
    if (unitIndex === 1) {
      if (lower.includes('duties') || lower.includes('51a')) return makeItems([['u2_duties', 'Fundamental Duties (51A)']]);
      return makeItems([['u2_rights', 'Fundamental Rights (Part III)']]);
    }
    if (unitIndex === 2) return makeItems([['u3_dpsp', 'DPSP & FR Balance']]);
    if (unitIndex === 3) return makeItems([['u4_governance', 'Parliament, Executive & States']]);
    if (unitIndex === 4) {
      if (lower.includes('amendment') && (lower.includes('42') || lower.includes('74') || lower.includes('86'))) {
        return makeItems([['u5_amendments', 'Key Amendments (42, 44, 86)']]);
      }
      return makeItems([['u5_amendproc', 'Art. 368 Amendment Procedure']]);
    }
  }

  if (subjectId === 'pps') {
    if (lower.includes('array') || lower.includes('matrix') || lower.includes('search') || lower.includes('sort')) {
      return makeItems([['u2_arrays', 'Arrays, Search, Sort & Matrices']]);
    }
    if (lower.includes('pointer') || lower.includes('string') || lower.includes('call by') || lower.includes('swap')) {
      return makeItems([['u2_pointers', 'Pointers, Strings & Memory']]);
    }
    if (lower.includes('recurs') || lower.includes('factorial') || lower.includes('fibonacci') || lower.includes('gcd')) {
      return makeItems([['u2_recursion', 'Recursion Call Stack']]);
    }
    if (lower.includes('struct') || lower.includes('union') || lower.includes('file')) {
      return makeItems([['u3_structs', 'Structures, Unions & Files']]);
    }
    if (lower.includes('class') || lower.includes('oop') || lower.includes('inherit') || lower.includes('poly') || lower.includes('exception')) {
      return makeItems([['u3_oop', 'C++ OOP & Inheritance']]);
    }
    if (lower.includes('loop') || lower.includes('pattern') || lower.includes('prime') || lower.includes('armstrong')) {
      return makeItems([['u1_loops', 'Loops & Iteration Trace']]);
    }
    if (lower.includes('if') || lower.includes('switch') || lower.includes('grade') || lower.includes('decision')) {
      return makeItems([['u1_decide', 'if-else & switch-case']]);
    }
    if (lower.includes('data type') || lower.includes('operator') || lower.includes('swap') || lower.includes('type')) {
      return makeItems([['u1_types', 'Data Types & Casting']]);
    }
    return makeItems([['u1_flow', 'Algorithm, Flowchart & Execution']]);
  }

  if (subjectId === 'uhv') {
    if (unitIndex === 0) {
      if (lower.includes('self-explor') || lower.includes('natural acceptance') || lower.includes('happiness') || lower.includes('prosperity')) {
        return makeItems([['uhv_self_exploration', 'Self-Exploration & Sukha/Suvidha']]);
      }
      return makeItems([['uhv_self_exploration', 'Value Education & Living']]);
    }
    if (unitIndex === 1) return makeItems([['uhv_self_body', 'Self ("I") & Body Co-existence']]);
    if (unitIndex === 2) return makeItems([['uhv_trust_respect', 'Trust, Respect & 9 Values']]);
    return makeItems([['uhv_nature_four_orders', 'Four Orders & Ethical Living']]);
  }

  if (subjectId === 'ai') {
    if (options?.isClassicalAiArchive) {
      if (unitIndex === 0) return makeItems([['ai_arch_peas', 'Agent–Environment & PEAS']]);
      if (unitIndex === 1) return makeItems([['ai_arch_search', 'BFS, DFS, A* & Alpha-Beta']]);
      return makeItems([
        ['ai_arch_logic_bayes', 'Logic, Bayes & Perceptron'],
        ['ai_arch_peas', 'Agents Reference'],
      ]);
    }
    // New BEU 100105 AI Units 1–5
    if (unitIndex === 0) {
      if (lower.includes('triad') || lower.includes('digitiz') || lower.includes('lifecycle') || lower.includes('pixel') || lower.includes('token')) {
        return makeItems([
          ['ai_triad', 'AI Triad & Digitized Data'],
          ['ai_paradigm', 'Deterministic vs Data-Driven'],
        ]);
      }
      return makeItems([['ai_paradigm', 'Deterministic vs Data-Driven AI']]);
    }
    if (unitIndex === 1) return makeItems([['ai_ml_paradigms', 'Learning Paradigms & Mistake Tradeoffs']]);
    if (unitIndex === 2) return makeItems([['ai_rtcf', 'LLMs, Hallucinations & RTCF Prompting']]);
    if (unitIndex === 3) return makeItems([['ai_dpi', "IndiaAI, Bhashini & DPI Cases"]]);
    return makeItems([['ai_responsible', 'Bias, Deepfakes, DPDP & Future AI']]);
  }

  return [];
}
