import { TopicDepth } from '@/types/syllabus';

export const BEEE_UNIT2_DEPTH: Record<string, TopicDepth> = {
  'beee:2:0': {
    intuition:
      'Move a loop of copper wire past a magnet—or vary the current inside a nearby coil—and nature fights the flux change by inducing electromotive force (Faraday’s law + Lenz’s conservation opposition). Conversely, push steady current down a wire inside a magnetic field and it kicks sideways perpendicularly (Ampere–Lorentz motor force), linking electrical generators and motors as reverse sides of one law.',
    definition:
      'Electromagnetic induction generates EMF proportional to time rate of flux-linkage change ($e = -N\\,d\\Phi/dt$, Lenz opposition), while magnetic force acts on moving conductors ($F = BIl\\sin\\theta$) obeying Ampere/Fleming orientation rules.',
    keyResults: [
      {
        formula: '$$e = -N\\frac{d\\Phi}{dt} \\quad (\\text{Faraday–Lenz}), \\qquad e = B l v \\sin\\theta \\ (\\text{dynamic EMF}), \\qquad F = B I l \\sin\\theta$$',
        condition: 'Fleming’s **Right-Hand** rule maps Generator induced EMF ($B, v, I$); Fleming’s **Left-Hand** rule maps Motor force ($B, I, F$).',
        units: '$\\Phi$ in Webers ($\\text{Wb}$); $B$ in Tesla ($\\text{T}$); $F$ in Newtons ($\\text{N}$)',
      },
    ],
    derivation: [
      'Magnetomotive force drives flux around magnetic circuit reluctance $\\mathcal{R} = l / (\\mu_0 \\mu_r A)$ via Hopkinson’s analog $\\Phi = NI / \\mathcal{R}$.',
      'Whenever flux $\\Phi(t)$ threading $N$ turns varies—statically by alternating coil current ($e = -N\\,d\\Phi/dt$, transformer) or dynamically by sweeping wire length $l$ at speed $v$ across $B$ ($e = Blv\\sin\\theta$, generator)—induced EMF opposes the change (Lenz’s minus sign).',
      'Conversely, passing current $I$ along length $l$ tilted by angle $\\theta$ to $B$ produces mechanical motor thrust $F = BIl\\sin\\theta$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Average induced EMF from coil flux change $\\Delta\\Phi / \\Delta t$',
        method: 'Evaluate $|e| = N|\\Phi_2 - \\Phi_1| / \\Delta t$ (watch coil reversal from $+\\Phi$ to $-\\Phi$: net $|\Delta\\Phi| = 2\\Phi$!).',
      },
      {
        pattern: 'Motional EMF & magnetic force on sliding rails',
        method: 'Compute $e = Blv$, circuit current $I = e/R$, opposing force $F = BIl$, and verify mechanical power $Fv$ matches Joule electrical power $I^2 R$.',
      },
    ],
    workedExample: {
      title: 'Coil EMF induction and transverse Lorentz force on a conductor',
      given: [
        'Part A: $200$-turn coil sees flux drop smoothly from $0.040\\text{ Wb}$ to $0.010\\text{ Wb}$ in $0.050\\text{ s}$',
        'Part B: Straight bar of length $l = 0.50\\text{ m}$ carrying $I = 12\\text{ A}$ perpendicular to $B = 0.80\\text{ T}$',
      ],
      steps: [
        'Part A flux change: $\\Delta\\Phi = 0.010 - 0.040 = -0.030\\text{ Wb}$ over $\\Delta t = 0.050\\text{ s}$.',
        'Faraday induced EMF magnitude: $e = -N(\\Delta\\Phi/\\Delta t) = -200(-0.030 / 0.050) = +120.0\\text{ V}$.',
        'Part B motor force ($\\theta = 90^\\circ, \\sin\\theta = 1$): $F = B I l \\sin 90^\\circ = 0.80 \\times 12 \\times 0.50 = 4.80\\text{ N}$.',
      ],
      answer: 'Induced coil EMF is $120\\text{ V}$, and transverse force on the conductor is $4.80\\text{ N}$.',
    },
    commonMistakes: [
      {
        slip: 'Swapping Fleming’s Left-Hand (Motor) and Right-Hand (Generator) rules.',
        correction: 'Mnemonic: **G**enerator starts with **R**ight (`G` = Right? Think "**R**ight hand gives Current/EMF output", "**L**eft hand gives **L**orentz mechanical motion/Motor").',
      },
      {
        slip: 'Computing $\\Delta\\Phi = 0$ when a coil flips $180^\\circ$ inside uniform $B$.',
        correction: 'Flipping $+\\Phi$ to $-\\Phi$ doubles change magnitude to $|\\Delta\\Phi| = 2\\Phi = 2BA$!',
      },
    ],
    examAnswerSkeleton: [
      'State Faraday’s two laws and Lenz’s energy-conservation law.',
      'Contrast Statically Induced EMF (constant coil, time-varying $\\vec{B}$) vs Dynamically Induced EMF ($Blv\\sin\\theta$).',
      'Compare magnetic circuit parameters (MMF, Flux, Reluctance $\\mathcal{R}$) vs Ohm/DC circuit.',
    ],
    checkYourself: [
      {
        q: 'If flux threading a coil holds constant at a huge $10\\text{ Wb}$ with zero change, what EMF induces?',
        a: 'Zero volts—induced EMF depends solely on *rate of change* $d\\Phi/dt$, never steady flux magnitude.',
      },
      {
        q: 'How does Lenz’s law preserve energy conservation?',
        a: 'Induced currents always push against the motion or magnet change creating them, forcing mechanical work input to supply electrical energy.',
      },
    ],
  },

  'beee:2:1': {
    intuition:
      'Think of inductance like electrical flywheel inertia: a coil resists sudden current jumps by generating a self-induced kickback voltage $L(di/dt)$ proportionally across its own turns (Self-Inductance). Place a second coil nearby so some fraction $k$ of those magnetic field loops thread through it too, and shaking current in coil 1 induces voltage cleanly inside isolated coil 2 without wires touching (Mutual Inductance $M = k\\sqrt{L_1 L_2}$).',
    definition:
      'Self-inductance ($L$) measures a coil’s opposition to changes in its own current via stored magnetic flux, while Mutual Inductance ($M$) quantifies magnetic flux coupling between two adjacent coils via coefficient $k = M/\\sqrt{L_1 L_2}$.',
    keyResults: [
      {
        formula: '$$L = \\frac{N\\Phi}{I} = \\frac{\\mu_0 \\mu_r N^2 A}{l}, \\qquad M = \\frac{N_2 \\Phi_{12}}{I_1} = k\\sqrt{L_1 L_2} \\quad (0 \\le k \\le 1)$$',
        condition: 'Solenoid of $N$ turns, core area $A$, magnetic path length $l$; aiding series $L_{\\text{eq}} = L_1 + L_2 + 2M$, opposing $L_1 + L_2 - 2M$.',
        units: '$L, M$ in Henries ($\\text{H}$); coupling $k$ dimensionless',
      },
    ],
    derivation: [
      'A current $I$ in an $N$-turn solenoid drives flux $\\Phi = NI / \\mathcal{R} = \\mu N A I / l$; multiplying by turns $N$ gives flux linkage $N\\Phi = (\\mu N^2 A / l) I$, identifying $L = \\mu N^2 A / l$.',
      'Differentiating $\\lambda = L i$ gives self-induced back EMF $e_L = -L\\,di/dt$.',
      'If fraction $k$ of coil 1’s flux links coil 2, $\\Phi_{12} = k\\Phi_1$, giving $M = N_2(k N_1\\Phi_1/N_1)/I_1$; multiplying reciprocal definitions $M^2 = k^2 L_1 L_2$ proves $M = k\\sqrt{L_1 L_2}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $L$, $M$, coupling $k$, and mutually induced voltage $e_2 = M\\,di_1/dt$',
        method: 'Evaluate $M = k\\sqrt{L_1 L_2}$ cleanly in matched Henries/millihenries, then multiply by ramp rate $|\\Delta I_1/\\Delta t|$.',
      },
      {
        pattern: 'Determining $M$ from aiding vs opposing series-coil measurements',
        method: 'Measure $L_{\\text{aid}}$ and $L_{\\text{opp}}$: $M = (L_{\\text{aid}} - L_{\\text{opp}}) / 4$.',
      },
    ],
    workedExample: {
      title: 'Mutual inductance and secondary EMF between coupled coils',
      given: [
        'Coupled coils $L_1 = 90\\text{ mH}$ and $L_2 = 40\\text{ mH}$ with coupling coefficient $k = 0.80$',
        'Primary current ramps uniformly at $di_1 / dt = 250\\text{ A/s}$',
      ],
      steps: [
        'Mutual inductance: $M = k\\sqrt{L_1 L_2} = 0.80\\sqrt{90\\text{ mH} \\times 40\\text{ mH}} = 0.80\\sqrt{3600} = 0.80 \\times 60\\text{ mH} = 48\\text{ mH}$.',
        'Mutually induced EMF magnitude across open secondary: $|e_2| = M (di_1/dt) = 0.048\\text{ H} \\times 250\\text{ A/s} = 12.0\\text{ V}$.',
        'Series aiding equivalent inductance: $L_{\\text{aid}} = 90 + 40 + 2(48) = 226\\text{ mH}$; series opposing: $L_{\\text{opp}} = 90 + 40 - 96 = 34\\text{ mH}$.',
      ],
      answer: '$M = 48\\text{ mH}$, induced secondary EMF $|e_2| = 12.0\\text{ V}$, aiding $226\\text{ mH}$ vs opposing $34\\text{ mH}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying $L$ scales linearly with turns $N$ instead of $N^2$.',
        correction: 'Doubling turns doubles *both* core flux and linkages per turn—multiplying inductance $4\\times$ ($L \\propto N^2$).',
      },
      {
        slip: 'Obtaining coupling coefficient $k > 1$.',
        correction: 'Flux linking a second coil can never exceed $100\\%$ of source flux ($M \\le \\sqrt{L_1 L_2}$ strictly).',
      },
    ],
    examAnswerSkeleton: [
      'Define self vs mutual inductance mathematically from flux linkages.',
      'Derive $L = \\mu N^2 A / l$ and $M = k\\sqrt{L_1 L_2}$.',
      'Show aiding/opposing dot convention ($L_1 + L_2 \\pm 2M$) and stored magnetic energy $\\frac{1}{2}LI^2$.',
    ],
    checkYourself: [
      {
        q: 'Why must coupled coils orient with $k$ close to $1.0$ inside transformers, yet $k \\approx 0$ inside decoupled RF stages?',
        a: 'Transformers seek maximal efficient energy transfer across an iron core ($k \\approx 0.98–0.99$), whereas independent RF chokes place coils orthogonally ($90^\\circ$) to zero out unwanted crosstalk ($M = 0$).',
      },
      {
        q: 'Does changing coil current affect ideal air-core inductance $L$?',
        a: 'No—inductance $L$ is a purely geometric and permeability property, independent of current until iron cores magnetically saturate.',
      },
    ],
  },

  'beee:2:2': {
    intuition:
      'Spin conductors through a stationary stator magnetic field and each winding naturally flips alternating $+\\leftrightarrow -$ voltage twice every revolution! A DC machine straps a rotating segmented copper split-ring **Commutator** right onto the shaft, mechanically flipping coil leads back upright every half-turn so external brushes tap smooth DC out of an internally AC rotor (Generator) or steer incoming DC endlessly around to drive constant torque (Motor).',
    definition:
      'A DC machine uses stationary field poles, rotating slotted armature coils, and a mechanical commutator-brush rectifier to convert between mechanical shaft torque and direct current electrical power.',
    keyResults: [
      {
        formula: '$$E = \\frac{P \\Phi Z N}{60 A}, \\qquad V = E_b + I_a R_a\\ (\\text{Motor}), \\qquad E_g = V + I_a R_a\\ (\\text{Generator})$$',
        condition: 'Poles $P$, total conductors $Z$, flux/pole $\\Phi$ ($\\text{Wb}$), speed $N$ ($\\text{rpm}$); **Lap** parallel paths $A = P$ (high current), **Wave** $A = 2$ (high voltage).',
        units: '$E, V$ in $\\text{V}$; Torque $T_a = 0.159\\,\\Phi Z I_a (P/A)\\ [\\text{N}\\cdot\\text{m}]$',
      },
    ],
    derivation: [
      'During one revolution ($60/N$ seconds), each rotor conductor slices total pole flux $P\\Phi$, inducing average voltage $P\\Phi N / 60$ per conductor.',
      'Arranging $Z$ total conductors evenly into $A$ parallel armature circuits puts $Z/A$ conductors in series per path, fixing total terminal EMF $E = \\frac{P\\Phi Z N}{60 A}$.',
      'In a motor driven by $V$, $V = E_b + I_a R_a$; multiplying by $I_a$ separates input $VI_a = I_a^2 R_a + E_b I_a$, where back-EMF power $E_b I_a = \\omega T_a$ converts directly to mechanical torque $T_a \\propto \\Phi I_a$ and speed $N \\propto (V - I_a R_a)/\\Phi$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'EMF calculation with Lap ($A=P$) vs Wave ($A=2$) winding',
        method: 'Always double-check winding type ("lap" $\\implies A = P$, "wave" $\\implies A = 2$; simplex) before plugging into $E = P\\Phi Z N / (60 A)$.',
      },
      {
        pattern: 'Classifying Series, Shunt, and Compound motor roles',
        method: 'Shunt ($N$ nearly constant) = lathes/fans; Series ($T \\propto I_a^2$ huge starting torque, dangerous no-load overspeed!) = cranes/traction; Compound = presses/elevators.',
      },
    ],
    workedExample: {
      title: 'Generated EMF of a 4-pole wave-wound armature and shunt motor back-EMF',
      given: [
        'Part A: $4$-pole DC generator ($P = 4$), wave wound ($A = 2$), $Z = 600$ armature conductors, $\\Phi = 25\\text{ mWb}$, driven at $N = 900\\text{ rpm}$',
        'Part B: Shunt motor at $V = 250\\text{ V}$, $R_a = 0.50\\ \\Omega$, drawing armature current $I_a = 40\\text{ A}$',
      ],
      steps: [
        'Part A generated EMF: $E_g = (P \\Phi Z N) / (60 A) = (4 \\times 0.025 \\times 600 \\times 900) / (60 \\times 2) = 54000 / 120 = 450.0\\text{ V}$.',
        'Part B motor back EMF: $E_b = V - I_a R_a = 250 - (40 \\times 0.50) = 250 - 20 = 230.0\\text{ V}$.',
        'Developed mechanical power: $P_{\\text{mech}} = E_b I_a = 230 \\times 40 = 9200\\text{ W}$ ($9.20\\text{ kW}$).',
      ],
      answer: 'Wave generator produces $450\\text{ V}$; shunt motor develops $230\\text{ V}$ back-EMF and $9.20\\text{ kW}$ armature power.',
    },
    commonMistakes: [
      {
        slip: 'Running a DC **Series** motor completely unloaded without mechanical coupling.',
        correction: 'At near-zero load current ($I_a \\to 0$), field flux $\\Phi \\propto I_a$ collapses, driving $N \\propto 1/\\Phi$ violently upward to mechanical destruction!',
      },
      {
        slip: 'Thinking currents inside actual armature copper wires flow strictly DC without reversing.',
        correction: 'Armature windings ALWAYS carry alternating AC internally—only the segmented commutator + fixed carbon brushes rectify external output into DC.',
      },
    ],
    examAnswerSkeleton: [
      'List construction parts (Yoke, Field Poles + Shoes, Slotted Laminated Armature, Copper Commutator, Carbon Brushes) and roles.',
      'Derive $E = P\\Phi Z N / (60A)$ specifying Lap vs Wave $A$.',
      'Classify Shunt, Series, Compound ($I_L = I_a \\pm I_{\\text{sh}}$) with speed–torque suitability.',
    ],
    checkYourself: [
      {
        q: 'Why does a large DC motor need a starting rheostat (3-point/4-point starter)?',
        a: 'At standstill $N = 0 \\implies E_b = 0$, so direct line voltage across tiny $R_a$ ($< 1\\ \\Omega$) would drive destructive $I_a = V/R_a$ surge current.',
      },
      {
        q: 'Why is the armature core laminated out of thin silicon steel disks?',
        a: 'Rotating conductors cut stationary flux continually, inducing core eddy currents unless high-resistivity insulated laminations break eddy loops.',
      },
    ],
  },

  'beee:2:3': {
    intuition:
      'Step-up electrical grids carry megawatts at hundreds of kilovolts so tiny current keeps $I^2 R$ line heat minimal, then step safely down to $230\\text{ V}$ right outside homes. A transformer accomplishes this effortlessly with zero moving parts: AC primary current shakes alternating flux around a laminated silicon-steel magnetic loop, inducing scaled voltage cleanly across an isolated secondary coil ($V_2/V_1 = N_2/N_1$) while inversely scaling current.',
    definition:
      'A single-phase transformer is a static electromagnetic machine coupling two isolated windings via mutual core flux to step AC voltage up or down at constant frequency with near-unit efficiency.',
    keyResults: [
      {
        formula: '$$\\frac{E_2}{E_1} = \\frac{V_2}{V_1} = \\frac{N_2}{N_1} = \\frac{I_1}{I_2} = K, \\qquad Z_{\\text{reflected}}\' = \\frac{Z_L}{K^2} = \\left(\\frac{N_1}{N_2}\\right)^2 Z_L$$',
        condition: 'Transformation ratio $K = N_2/N_1$ ($K > 1$ step-up, $K < 1$ step-down); never connect a transformer across steady DC!',
        units: 'Turns dimensionless; reflected impedance in $\\Omega$',
      },
    ],
    derivation: [
      'Connecting primary $N_1$ to AC $V_1$ drives alternating magnetizing flux $\\Phi(t) = \\Phi_m\\sin\\omega t$ inside high-permeability silicon-steel laminations.',
      'Common core flux links both coils simultaneously ($e_1 = -N_1 d\\Phi/dt, e_2 = -N_2 d\\Phi/dt$), locking $E_2/E_1 = N_2/N_1 = K$.',
      'Equal input–output ideal VA ($V_1 I_1 = V_2 I_2$) forces inverse current scaling $I_1/I_2 = K$ and impedance matching $Z_1 = V_1/I_1 = (N_1/N_2)^2 (V_2/I_2) = Z_L / K^2$.',
      'Core structures use **Core-type** (coils wrapped onto twin outer vertical limbs—suited to high voltage) and **Shell-type** (sandwiched coils inside central limb surrounded by twin return yokes—superior short-circuit bracing).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Turns, primary/secondary currents, and reflected load impedance',
        method: 'Evaluate $K = V_2/V_1$, invert for current ratio ($I_1 = K I_2$), and reflect resistance via $R_L\' = R_L / K^2$.',
      },
      {
        pattern: 'Comparing Core-type vs Shell-type structural cooling and flux paths',
        method: 'Core-type has single magnetic loop and exposed outer HV windings (easier cooling/insulation); Shell-type has parallel double magnetic path with sandwiched windings (low leakage reactance).',
      },
    ],
    workedExample: {
      title: 'Ideal current scaling and reflected impedance in a 10 kVA step-down unit',
      given: [
        'Single-phase $10\\text{ kVA}$, $2000\\text{ V} / 200\\text{ V}$, $50\\text{ Hz}$ step-down transformer',
        'Pure resistive secondary load $R_L = 4.0\\ \\Omega$ drawing rated output at $200\\text{ V}$',
      ],
      steps: [
        'Transformation ratio: $K = V_2 / V_1 = 200 / 2000 = 0.10$ ($a = N_1/N_2 = 10$).',
        'Rated secondary load current: $I_2 = V_2 / R_L = 200 / 4.0 = 50.0\\text{ A}$ ($S = 200\\times 50 = 10\\text{ kVA}$).',
        'Ideal primary line current: $I_1 = K I_2 = 0.10 \\times 50.0 = 5.0\\text{ A}$ ($2000\\times 5 = 10\\text{ kVA}$ matched!).',
        'Secondary load impedance referred to primary terminals: $R_L\' = R_L / K^2 = 4.0 / (0.10)^2 = 400.0\\ \\Omega$ (check: $V_1 / I_1 = 2000 / 5 = 400\\ \\Omega$).',
      ],
      answer: '$K = 0.10$, $I_2 = 50\\text{ A}$, $I_1 = 5.0\\text{ A}$, reflected primary load resistance $R_L\' = 400\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Wiring a transformer across a DC battery assuming steady current steps voltage up/down.',
        correction: 'Steady DC gives $d\\Phi/dt = 0$, inducing zero counter-EMF ($E_1 = 0$); huge $V_{\\text{DC}}/R_{\\text{winding}}$ burns primary copper within seconds!',
      },
      {
        slip: 'Dividing $Z_L$ by $K$ instead of $K^2$ when referring impedance across turns.',
        correction: 'Both voltage ($\\div K$) and current ($\\times K$) scale, multiplying impedance ratio by $1/K^2 = (N_1/N_2)^2$.',
      },
    ],
    examAnswerSkeleton: [
      'Explain power transmission necessity ($P_{\\text{loss}} = I^2R \\propto 1/V^2$) and mutual-induction principle.',
      'Contrast Core-type vs Shell-type laminated CRGO silicon-steel cores.',
      'Verify $V_2/V_1 = N_2/N_1 = I_1/I_2$ and $Z_L\' = Z_L / K^2$, plus why DC burns primaries.',
    ],
    checkYourself: [
      {
        q: 'Why is the transformer core stacked from thin insulated CRGO silicon-steel sheets rather than solid forged iron?',
        a: 'Insulation slices stop circulating eddy currents, while silicon boosts electrical resistivity and narrows hysteresis heat loss.',
      },
      {
        q: 'When secondary load current doubles, how does primary current instantly rise in response?',
        a: 'Secondary flux briefly opposes core flux, dipping counter-EMF $E_1$ slightly so primary draws extra cancelling current instantaneously to hold $\\Phi_m$ invariant!',
      },
    ],
  },

  'beee:2:4': {
    intuition:
      'Think of deriving the exact RMS voltage generated per turn of copper wrapped around a transformer core excited by smooth sinusoidal flux $\\Phi = \\Phi_m\\sin(\\omega t)$: differentiation turns $\\sin$ into $\\cos$, picking up amplitude $\\omega \\Phi_m = 2\\pi f\\Phi_m$. Dividing peak $2\\pi f \\Phi_m$ by $\\sqrt{2}$ yields the famous universal transformer constant $\\frac{2\\pi}{\\sqrt{2}} \\approx 4.44$, locking $E_{\\text{rms}} = 4.44 f N \\Phi_m$ cleanly!',
    definition:
      'The transformer EMF equation $E = 4.44 f N \\Phi_m$ links RMS induced winding voltage directly to supply frequency $f$, winding turns $N$, and peak magnetic core flux $\\Phi_m = B_m A_c$.',
    keyResults: [
      {
        formula: '$$E_1 = 4.44\\,f N_1 \\Phi_m, \\qquad E_2 = 4.44\\,f N_2 \\Phi_m, \\qquad \\Phi_m = B_m A_{\\text{net}}$$',
        condition: 'Pure sinusoidal AC excitation ($4.44 = \\sqrt{2}\\pi$); net steel core area $A_{\\text{net}} = k_{\\text{stack}} A_{\\text{gross}}$ ($k_s \\approx 0.90–0.95$).',
        units: '$E$ in $\\text{V}$, $f$ in $\\text{Hz}$, $\\Phi_m$ in $\\text{Wb}$, $B_m$ in $\\text{T}$',
      },
    ],
    derivation: [
      'Let sinusoidal core flux vary as $\\phi(t) = \\Phi_m\\sin(\\omega t)$ where $\\omega = 2\\pi f$.',
      'Instantaneous induced EMF in $N$ turns follows $e(t) = -N\\frac{d\\phi}{dt} = -N\\omega\\Phi_m\\cos(\\omega t) = 2\\pi f N \\Phi_m \\sin(\\omega t - \\frac{\\pi}{2})$.',
      'Peak induced voltage equals $E_m = 2\\pi f N \\Phi_m$ (lagging core flux by $90^\\circ$).',
      'Dividing by $\\sqrt{2}$ for RMS converts $E_{\\text{rms}} = \\frac{2\\pi}{\\sqrt{2}} f N \\Phi_m = \\sqrt{2}\\pi f N \\Phi_m \\approx 4.4429 f N \\Phi_m$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Solving $N_1, N_2$, peak flux $\\Phi_m$, or core cross-section $A_c$',
        method: 'Evaluate $\\Phi_m = E_1 / (4.44 f N_1)$ first (using turns-per-volt $N_1/E_1$), divide by allowable steel saturation $B_m$ ($\\sim 1.1–1.5\\text{ T}$) to find net steel area $A_{\\text{net}}$.',
      },
      {
        pattern: 'Effect of halving supply frequency $f$ at constant voltage $V$',
        method: 'Since $\\Phi_m \\propto V/f$, halving frequency at full rated voltage *doubles* flux $B_m$, driving severe core saturation and overheating—keep constant $V/f$!',
      },
    ],
    workedExample: {
      title: 'Computing core flux and induced winding EMFs from cross-section & B_max',
      given: [
        'Single-phase $50\\text{ Hz}$ transformer with primary turns $N_1 = 400$ and secondary turns $N_2 = 100$',
        'Net steel core cross-section $A_c = 50\\text{ cm}^2 = 5.0 \\times 10^{-3}\\text{ m}^2$, allowable peak flux density $B_m = 1.20\\text{ T}$',
      ],
      steps: [
        'Peak magnetic flux in core: $\\Phi_m = B_m A_c = 1.20\\text{ T} \\times 5.0 \\times 10^{-3}\\text{ m}^2 = 6.0 \\times 10^{-3}\\text{ Wb} = 6.0\\text{ mWb}$.',
        'Primary induced RMS EMF: $E_1 = 4.44 f N_1 \\Phi_m = 4.44 \\times 50 \\times 400 \\times 0.006 = 532.8\\text{ V}$.',
        'Secondary induced RMS EMF: $E_2 = E_1 (N_2 / N_1) = 532.8 \\times (100/400) = 133.2\\text{ V}$ (volts per turn $E/N = 1.332\\text{ V/turn}$).',
      ],
      answer: '$\\Phi_m = 6.0\\text{ mWb}$, primary $E_1 = 532.8\\text{ V}$, secondary $E_2 = 133.2\\text{ V}$ ($1.332\\text{ V/turn}$).',
    },
    commonMistakes: [
      {
        slip: 'Inserting gross core frame width $\\times$ depth without applying stacking factor (~0.90) when specified.',
        correction: 'Insulating varnish gaps leave steel area smaller than outer stack geometry ($A_{\\text{net}} = \\text{stacking factor} \\times A_{\\text{gross}}$).',
      },
      {
        slip: 'Plugging RMS flux instead of *peak* flux $\\Phi_m$ into $E = 4.44 f N \\Phi_m$.',
        correction: 'The $4.44$ constant already folds peak-to-RMS $1/\\sqrt{2}$ division—always multiply by *peak* flux $\\Phi_m = B_m A_c$.',
      },
    ],
    examAnswerSkeleton: [
      'Assume sinusoidal flux $\\phi = \\Phi_m\\sin(2\\pi f t)$ and differentiate $e = -N\\,d\\phi/dt$.',
      'Show maximum $E_m = 2\\pi f N \\Phi_m$, divide by $\\sqrt{2}$ to prove $4.4429 \\approx 4.44$.',
      'Verify identical Volts-per-turn ($E_1/N_1 = E_2/N_2$) and $B_m A_{\\text{net}}$ area calculation.',
    ],
    checkYourself: [
      {
        q: 'If both primary and secondary turns hold identical EMF per turn ($4.44 f \\Phi_m$), why does the secondary wire gauge look much thicker in a step-down transformer?',
        a: 'Low-voltage secondaries carry proportionately higher current ($I_2 = I_1 N_1/N_2$), requiring heavier copper cross-section.',
      },
      {
        q: 'What happens if a $60\\text{ Hz}$ transformer connects to a $50\\text{ Hz}$ supply of identical voltage?',
        a: 'Lower $f$ forces $20\\%$ higher peak flux $\\Phi_m$, pushing magnetizing current and core iron loss upward (needs slight voltage derating or extra turns).',
      },
    ],
  },

  'beee:2:5': {
    intuition:
      'Unplug every appliance on a secondary transformer line and terminal voltage sits tall at rated $V_{2,\\text{NL}}$. Switch heavy factory motors onto it and current rushing through winding copper resistance $R_{02}$ plus magnetic leakage reactance $X_{02}$ consumes a slice of pressure before reaching outlets—sagging $V_{2,\\text{FL}}$ downward! Voltage regulation grades how tightly that voltage holds steady from empty to full load, flipping positive for resistive/lagging loads and surprisingly negative on leading capacitors!',
    definition:
      'Transformer ratios link terminal voltages and currents inversely via turns $N_1/N_2$, while **Voltage Regulation** measures percentage secondary terminal drop from no-load to full-load at constant primary input.',
    keyResults: [
      {
        formula: '$$\\%\\text{Reg} = \\frac{V_{2,\\text{NL}} - V_{2,\\text{FL}}}{V_{2,\\text{NL}}} \\times 100\\% \\approx \\frac{I_2 (R_{02}\\cos\\phi_2 \\pm X_{02}\\sin\\phi_2)}{V_{2,\\text{NL}}} \\times 100\\%$$',
        condition: 'Use **$+$** for lagging power factor, **$-$** for leading power factor; zero regulation occurs when $\\tan\\phi_2 = R_{02}/X_{02}$ (leading!).',
        units: 'Percentage ($\\%$); $R_{02}, X_{02}$ referred to secondary in $\\Omega$',
      },
      {
        formula: '$$R_{02} = R_2 + K^2 R_1, \\qquad X_{02} = X_2 + K^2 X_1 \\qquad \\left(K = \\frac{N_2}{N_1}\\right)$$',
        condition: 'Combined equivalent impedance referred onto secondary side; maximum regulation occurs at $\\tan\\phi_2 = X_{02}/R_{02}$ (lagging).',
        units: 'Ohms ($\\Omega$)',
      },
    ],
    derivation: [
      'Draw secondary-referred approximate equivalent circuit fed by open-circuit EMF $E_2 = V_{2,\\text{NL}}$ through series $R_{02} + j X_{02}$ delivering $I_2$ at angle $\\mp\\phi_2$ to terminal $V_{2,\\text{FL}}$.',
      'Projecting phasor sum $\\mathbf{E}_2 = \\mathbf{V}_2 + I_2(R_{02} + j X_{02})\\angle(\\mp\\phi_2)$ onto horizontal reference $\\mathbf{V}_2$ cancels tiny perpendicular quadratic term, leaving drop $\\Delta V \\approx I_2(R_{02}\\cos\\phi_2 + X_{02}\\sin\\phi_2)$ for lagging load.',
      'Reversing load current ahead by $+\\phi_2$ (capacitive leading) flips reactive drop sign to $-X_{02}\\sin\\phi_2$; whenever $X_{02}\\sin\\phi_2 = R_{02}\\cos\\phi_2$ ($\\tan\\phi_2 = R_{02}/X_{02}$), terminal voltage holds *exact* zero regulation ($V_{\\text{FL}} = V_{\\text{NL}}$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $\\%$ regulation at unity, lagging, and leading power factors',
        method: 'Evaluate $\\%R = I_2 R_{02}/E_2$ and $\\%X = I_2 X_{02}/E_2$, then compute $\\%\\text{Reg} = \\%R\\cos\\phi \\pm \\%X\\sin\\phi$ cleanly!',
      },
      {
        pattern: 'Power factor producing Zero Regulation vs Maximum Regulation',
        method: 'Zero reg: leading pf at $\\tan\\phi = R_{02}/X_{02}$; Max reg: lagging pf at $\\tan\\phi = X_{02}/R_{02}$ ($\\%\\text{Reg}_{\\max} = I_2 Z_{02}/V_{2,\\text{NL}}$).',
      },
    ],
    workedExample: {
      title: 'Transformer voltage regulation at 0.80 lagging vs 0.80 leading power factors',
      given: [
        'Secondary no-load voltage $V_{2,\\text{NL}} = 400\\text{ V}$, rated full-load current $I_2 = 25\\text{ A}$',
        'Total secondary-referred copper resistance $R_{02} = 0.30\\ \\Omega$ and leakage reactance $X_{02} = 0.40\\ \\Omega$',
      ],
      steps: [
        'Compute $\\cos\\phi_2 = 0.80 \\implies \\sin\\phi_2 = \\sqrt{1 - 0.80^2} = 0.60$.',
        'Resistive component $I_2 R_{02} \\cos\\phi_2 = 25 \\times 0.30 \\times 0.80 = 6.0\\text{ V}$; reactive component $I_2 X_{02} \\sin\\phi_2 = 25 \\times 0.40 \\times 0.60 = 6.0\\text{ V}$.',
        'At **$0.80$ lagging**: total voltage drop $= 6.0 + 6.0 = 12.0\\text{ V} \\implies \\%\\text{Reg} = (12.0 / 400) \\times 100\\% = +3.00\\%$ ($V_{\\text{FL}} = 388\\text{ V}$).',
        'At **$0.80$ leading**: drop $= 6.0 - 6.0 = 0.0\\text{ V} \\implies \\%\\text{Reg} = 0.00\\%$ (zero regulation! Notice $\\tan\\phi = 0.60/0.80 = 0.75 = R_{02}/X_{02} = 0.30/0.40$).',
      ],
      answer: 'Regulation is $+3.00\\%$ at $0.80$ lagging ($V_{\\text{FL}} = 388\\text{ V}$) and hits exact $0.00\\%$ zero regulation at $0.80$ leading.',
    },
    commonMistakes: [
      {
        slip: 'Using $R_{02}/X_{02}$ for BOTH maximum regulation and zero regulation.',
        correction: 'Remember: **Zero** reg requires leading $\\tan\\phi = R_{02}/X_{02}$, whereas **Maximum** positive sag occurs lagging when $\\tan\\phi = X_{02}/R_{02}$!',
      },
      {
        slip: 'Putting $V_{\\text{FL}}$ in the denominator of "Regulation Down" without distinguishing IEEE/IEC convention.',
        correction: 'Standard percentage regulation down puts no-load voltage $E_2 = V_{2,\\text{NL}}$ in the denominator.',
      },
    ],
    examAnswerSkeleton: [
      'Define Voltage Regulation mathematically and draw phasor diagram showing $V_{2,\\text{FL}}$ + $I_2 R_{02}$ + $j I_2 X_{02} = E_2$.',
      'Derive approximate drop $I_2(R_{02}\\cos\\phi_2 \\pm X_{02}\\sin\\phi_2)$.',
      'Specify conditions for zero regulation ($\\tan\\phi = R_{02}/X_{02}$ leading) and maximum regulation ($\\tan\\phi = X_{02}/R_{02}$ lagging).',
    ],
    checkYourself: [
      {
        q: 'Does lower percentage regulation (say $1.5\\%$ vs $6\\%$) indicate a better or worse transformer?',
        a: 'Far better! Closer to $0\\%$ means terminal voltage barely sags between idle and peak factory load.',
      },
      {
        q: 'Why can full-load terminal voltage $V_{\\text{FL}}$ occasionally rise *above* no-load $V_{\\text{NL}}$?',
        a: 'Under strongly leading capacitive loads ($X_{02}\\sin\\phi_2 > R_{02}\\cos\\phi_2$), Ferranti-like phase advance produces *negative* voltage regulation.',
      },
    ],
  },

  'beee:2:6': {
    intuition:
      'Imagine sweeping a handheld horseshoe magnet around a spinning aluminum soup pan: you never touch the pan, yet changing magnetic field lines drag swirling eddy currents inside the metal whose own magnetic field chases your spinning magnet smoothly around! A 3-phase induction motor creates that rotating stator field purely electrically at synchronous speed $N_s = 120f/P$, dragging the rotor slightly behind at slip $s$—because catching exact $N_s$ would kill relative cutting and zero out torque!',
    definition:
      'Induction motors accelerate a rotor via electromagnetic stator-induced rotor currents chasing a stator field spinning at synchronous speed $N_s = 120f/P$, operating strictly below $N_s$ at fractional slip $s = (N_s - N)/N_s$.',
    keyResults: [
      {
        formula: '$$N_s = \\frac{120 f}{P}\\ [\\text{rpm}], \\qquad s = \\frac{N_s - N}{N_s}, \\qquad N = N_s(1 - s), \\qquad f_r = s f$$',
        condition: 'Slip $s = 1$ at locked-rotor standstill ($f_r = f$), typical full-load running slip $s \\approx 2\\%–5\\%$; single-phase needs an auxiliary start winding/capacitor because twin opposing pulsating waves cancel at $N=0$.',
        units: '$N_s, N$ in $\\text{rpm}$; $f, f_r$ in $\\text{Hz}$; $s$ dimensionless',
      },
    ],
    derivation: [
      'Three stator windings spaced $120^\\circ$ physically and fed by $120^\\circ$-shifted AC currents establish constant-amplitude rotating magnetic flux revolving at $N_s = 120 f / P$ rpm.',
      'By Faraday induction, stator flux slices rotor cage bars at relative slip speed $(N_s - N)$, inducing currents at slip frequency $f_r = P(N_s - N)/120 = s f$.',
      'Lenz’s law dictates rotor torque pushes in the *exact* rotation direction of stator flux to shrink relative flux cutting.',
      'Single-phase stators generate strictly pulsating field along one axis—equivalent via **Double-Revolving Field Theory** to twin equal half-fields spinning opposite at $\\pm N_s$ yielding zero net standstill torque until a phase-split auxiliary capacitor/start winding biases rotation one way.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing poles $P$, synchronous speed $N_s$, slip $s$, and rotor frequency $f_r$',
        method: 'Evaluate $N_s = 120f/P$ first ($50\\text{ Hz}$ grid: $2P \\to 3000$, $4P \\to 1500$, $6P \\to 1000$, $8P \\to 750\\text{ rpm}$), find slip $s = (N_s - N)/N_s$, then $f_r = s f$.',
      },
      {
        pattern: 'Diagnosing why 3-phase starts itself while 1-phase requires start capacitor',
        method: 'State $120^\\circ$ 3-phase true rotating flux vs single-phase zero standstill net torque per Double Revolving Field theory.',
      },
    ],
    workedExample: {
      title: 'Synchronous speed, slip percentage, and rotor frequency of a 6-pole 50 Hz motor',
      given: [
        '$3$-phase, $6$-pole ($P = 6$) squirrel-cage induction motor energized from $f = 50\\text{ Hz}$ mains',
        'Tachometer reads shaft speed $N = 960\\text{ rpm}$ under rated load',
      ],
      steps: [
        'Synchronous field speed: $N_s = 120 f / P = (120 \\times 50) / 6 = 1000\\text{ rpm}$.',
        'Fractional running slip: $s = (N_s - N) / N_s = (1000 - 960) / 1000 = 40 / 1000 = 0.040$ ($4.0\\%$).',
        'Rotor induced current frequency: $f_r = s \\cdot f = 0.040 \\times 50\\text{ Hz} = 2.0\\text{ Hz}$ (at standstill $s=1, f_r = 50\\text{ Hz}$).',
      ],
      answer: 'Synchronous speed $N_s = 1000\\text{ rpm}$, full-load slip $s = 4.0\\%$, rotor frequency $f_r = 2.0\\text{ Hz}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying an unloaded 3-phase induction motor accelerates right up to exact $N = N_s$ ($s = 0$).',
        correction: 'If $N = N_s$, relative cutting speed drops to zero, inducing zero rotor current and zero torque—friction always sustains tiny positive no-load slip ($\\sim 0.3\\%$).',
      },
      {
        slip: 'Inserting pole *pairs* ($P/2$) into $120f/P$.',
        correction: 'Standard formula $120f/P$ uses **total** poles $P$ ($2, 4, 6, 8\\dots$); pole-pair form reads $60f/p$.',
      },
    ],
    examAnswerSkeleton: [
      'Contrast 3-phase RMF self-starting vs single-phase Double-Revolving Field (requires split-phase/capacitor start).',
      'Compare Squirrel-Cage (rugged, zero slip rings) vs Slip-Ring/Wound Rotor (external start resistance).',
      'Write $N_s = 120f/P$, $s = (N_s - N)/N_s$, $f_r = sf$, and explain why $N < N_s$.',
    ],
    checkYourself: [
      {
        q: 'How do you reverse the spinning direction of a 3-phase vs a single-phase capacitor motor?',
        a: 'Swap *any two* of the three supply leads on a 3-phase motor; swap *only* either the main or auxiliary winding leads relative to the other on a 1-phase motor.',
      },
      {
        q: 'What does a centrifugal switch do once a capacitor-start 1-phase motor reaches $\\sim 75\\%$ speed?',
        a: 'Clicks open the intermittent electrolytic starting capacitor and start coil cleanly so the main running winding continues smoothly.',
      },
    ],
  },

  'beee:2:7': {
    intuition:
      'Compare massive 3-phase industrial workhorses spinning factory lathes and water pumps ($80\\%$ of world industrial motion!) against compact **Fractional Horsepower (FHP)** single-phase motors ($< 1\\text{ HP} = 746\\text{ W}$) powering ceiling fans, refrigerators, vacuum blenders, and printer steppers—matching exact torque shape, speed stiffness, and start method cleanly to everyday machines.',
    definition:
      'Motor application matching pairs machine load torque curves with 3-phase Squirrel-Cage/Slip-Ring induction motors ($>1\\text{ HP}$) or single-phase FHP capacitor/shaded-pole/universal motors ($<746\\text{ W}$).',
    keyResults: [
      {
        formula: '$$1\\text{ HP} = 746\\text{ W}, \\qquad T_{\\text{start}} \\propto I_m I_a \\sin\\alpha, \\qquad P_{\\text{out}} = \\eta\\,P_{\\text{in}} = \\frac{2\\pi N T_{\\text{shaft}}}{60}$$',
        condition: 'Maximizing auxiliary phase shift $\\alpha \\to 90^\\circ$ via start/run capacitors maximizes starting torque per amp.',
        units: 'Power in $\\text{W}$ / $\\text{HP}$; Shaft torque in $\\text{N}\\cdot\\text{m}$',
      },
    ],
    derivation: [
      'Split-phase FHP motors align a low-resistance main winding and high-resistance auxiliary start coil $\\sim 30^\\circ$ apart; inserting a series capacitor expands phase shift $\\alpha$ close to $90^\\circ$ ($T_{\\text{start}} \\propto I_m I_a\\sin\\alpha$).',
      'Permanent Split Capacitor (PSC) motors leave a small paper/film capacitor wired permanently for quiet ceiling-fan efficiency; Capacitor-Start-Capacitor-Run pairs a hefty starting electrolytic + steady run capacitor for compressor loads.',
      'Shaded-pole motors wrap one notched copper ring around half a pole tip for cheap low-torque fans ($5–50\\text{ W}$); AC/DC Universal series motors run high speed ($>10{,}000\\text{ rpm}$) in kitchen mixers and drills.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Selecting motor type for named real-world load',
        method: 'Ceiling fan = PSC 1-ph IM; Refrigerator compressor = Cap-Start Cap-Run; Mixer/drill = Universal motor; Toy clock/microwave fan = Shaded-pole; Elevator/crane = 3-ph Slip-Ring; Industrial pump/lathe = 3-ph Squirrel Cage.',
      },
      {
        pattern: 'Shaft output horsepower, current, and motor efficiency calculation',
        method: 'Convert $\\text{HP} \\to 746\\text{ W}$ first, divide by $\\eta$ to get input electrical watts $P_{\\text{in}}$, then solve $I = P_{\\text{in}} / (V\\cos\\phi)$ (or $\\sqrt{3} V_L\\cos\\phi$).',
      },
    ],
    workedExample: {
      title: 'Input electrical current and shaft torque of a 0.75 HP workshop motor',
      given: [
        'Single-phase $0.75\\text{ HP}$ ($1\\text{ HP} = 746\\text{ W}$) FHP capacitor-run bench grinder running at $1425\\text{ rpm}$',
        'Operates from $230\\text{ V}$, $50\\text{ Hz}$ mains at full-load efficiency $\\eta = 80\\%$ ($0.80$) and power factor $\\cos\\phi = 0.85$',
      ],
      steps: [
        'Mechanical shaft power: $P_{\\text{out}} = 0.75 \\times 746 = 559.5\\text{ W}$.',
        'Electrical input power: $P_{\\text{in}} = P_{\\text{out}} / \\eta = 559.5 / 0.80 = 699.375\\text{ W}$.',
        'Supply line current: $I = P_{\\text{in}} / (V\\cos\\phi) = 699.375 / (230 \\times 0.85) = 699.375 / 195.5 \\approx 3.577\\text{ A}$.',
        'Shaft torque: $T_{\\text{sh}} = (60 P_{\\text{out}}) / (2\\pi N) = (60 \\times 559.5) / (2\\pi \\times 1425) = 33570 / 8953.54 \\approx 3.75\\text{ N}\\cdot\\text{m}$.',
      ],
      answer: 'Draws $3.58\\text{ A}$ ($699.4\\text{ W}$) to deliver $0.75\\text{ HP}$ ($559.5\\text{ W}$) at $3.75\\text{ N}\\cdot\\text{m}$ shaft torque.',
    },
    commonMistakes: [
      {
        slip: 'Applying $\\eta$ on output power ($P_{\\text{in}} = \\eta P_{\\text{out}}$) instead of dividing ($P_{\\text{in}} = P_{\\text{out}}/\\eta$).',
        correction: 'Motors always consume *more* electrical watts from the wall than mechanical watts exiting the shaft: $P_{\\text{in}} > P_{\\text{out}}$!',
      },
      {
        slip: 'Claiming FHP motors work on constant DC.',
        correction: 'Only the **Universal** commutator series motor works on both AC and DC; induction FHP motors (PSC, Split-phase, Shaded-pole) require AC alternating flux strictly.',
      },
    ],
    examAnswerSkeleton: [
      'Define Fractional Horsepower ($< 1\\text{ HP} = 746\\text{ W}$) and compare industrial 3-phase vs household FHP.',
      'Tabulate FHP motors: Split-Phase, Capacitor-Start, PSC (ceiling fan), Shaded-Pole, Universal, Stepper/BLDC.',
      'Relate starting capacitor phase shift $\\sin\\theta$ to starting torque and appliance choice.',
    ],
    checkYourself: [
      {
        q: 'Why can a $50\\text{ Hz}$ ceiling fan still spin slower/faster via a fan regulator?',
        a: 'Modern TRIAC electronic dimmers or capacitor-tap regulators drop applied terminal voltage to slide down the torque–speed curve gently at high slip.',
      },
      {
        q: 'Which motor exceeds synchronous $3000\\text{ rpm}$ at $50\\text{ Hz}$ without an electronic inverter?',
        a: 'Universal (AC series commutator) motor—because commutator switching ignores line frequency and reaches $8{,}000–20{,}000\\text{ rpm}$ in food blenders and vacuum cleaners.',
      },
    ],
  },
};
