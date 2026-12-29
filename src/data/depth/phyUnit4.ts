import { TopicDepth } from '@/types/syllabus';

export const PHY_UNIT4_DEPTH: Record<string, TopicDepth> = {
  'phy:4:0': {
    intuition:
      'Imagine an apartment tower with crowded ground floors (Valence Band) and an empty rooftop promenade (Conduction Band): in metals, the promenade overlaps right into the ground floor so tenants wander freely as current; in insulators, a huge multi-story locked chasm ($E_g > 5\\text{ eV}$) blocks anyone from climbing up; semiconductors sit right in the middle across a modest $0.7–2\\text{ eV}$ stairstep that subtle heat, light, or trace impurities can unlock smoothly.',
    definition:
      'Solids classify by forbidden energy bandgap $E_g$ between highest filled valence states ($E_V$) and empty conduction states ($E_C$) into Metals ($E_g \\le 0$), Semiconductors ($E_g \\approx 0.7–2\\text{ eV}$), and Insulators ($E_g > 5\\text{ eV}$).',
    keyResults: [
      {
        formula: '$$E_g(\\text{Metal}) \\approx 0\\text{ eV}, \\qquad E_g(\\text{Ge}) = 0.67\\text{ eV}, \\qquad E_g(\\text{Si}) = 1.12\\text{ eV}, \\qquad E_g(\\text{Insulator}) > 5\\text{ eV}$$',
        condition: 'Room temperature ($300\\text{ K}$) band gaps; semiconductors exhibit negative resistance temperature coefficient ($d\\rho/dT < 0$).',
        units: 'Bandgap $E_g$ in electron-volts ($\\text{eV}$)',
      },
    ],
    derivation: [
      'When $N$ isolated atoms compress into a crystalline solid, discrete atomic energy shells split into quasi-continuous energy bands containing $2N$ states each separated by forbidden gaps (Kronig–Penney periodic lattice potential).',
      'In alkali or monovalent metals, either the outer band stays half-full or filled valence and empty conduction bands overlap directly ($E_g \\le 0$), offering free acceleration under infinitesimal voltage.',
      'In diamond/glass insulators, an exact filled valence band sits $> 5\\text{ eV}$ ($\\gg k_B T \\approx 0.026\\text{ eV}$) below empty conduction levels, preventing thermal carrier excitation.',
      'In Si ($1.12\\text{ eV}$) or GaAs ($1.42\\text{ eV}$), ambient thermal energy breaks measurable covalent bonds exponentially, letting conductivity surge sharply with warming.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Comparing temperature dependence of resistivity in Copper vs Silicon',
        method: 'Heating copper increases lattice phonon collisions ($\\mu$ falls, $\\rho$ rises); heating silicon explodes carrier count $n_i \\propto e^{-E_g/2k_B T}$ far faster than mobility falls, dropping $\\rho$.',
      },
      {
        pattern: 'Optical transparency cutoff via crystal bandgap',
        method: 'Photons with $hc/\\lambda < E_g$ pass straight through unabsorbed; calculate absorption edge $\\lambda_{\\text{edge}} = 1240/E_g\\text{ nm}$.',
      },
    ],
    workedExample: {
      title: 'Thermal excitation Boltzmann ratio across Si vs Diamond bandgaps',
      given: [
        'Room temperature $T = 300\\text{ K}$ ($k_B T = 0.02585\\text{ eV}$)',
        'Silicon gap $E_{g,\\text{Si}} = 1.12\\text{ eV}$ vs Diamond gap $E_{g,\\text{C}} = 5.50\\text{ eV}$',
      ],
      steps: [
        'Carrier generation scales as $e^{-E_g / (2 k_B T)}$ (where $2 k_B T = 0.0517\\text{ eV}$ at $300\\text{ K}$).',
        'For Silicon: exponent $1.12 / 0.0517 \\approx 21.66 \\implies e^{-21.66} \\approx 3.9 \\times 10^{-10}$.',
        'For Diamond: exponent $5.50 / 0.0517 \\approx 106.38 \\implies e^{-106.38} \\approx 6.3 \\times 10^{-47}$—virtually zero free carriers compared to Silicon!',
      ],
      answer: 'A $4.9\\times$ wider gap cuts thermal carrier factor by $\\sim 10^{37}\\times$, turning diamond an insulator.',
    },
    commonMistakes: [
      {
        slip: 'Saying electrons in a filled valence band conduct current if an electric field pulls hard enough.',
        correction: 'In a completely full band, every $+k$ velocity state is permanently canceled by an occupied $-k$ partner—net current equals zero until carriers jump into empty states.',
      },
      {
        slip: 'Claiming metals conduct solely because they carry extra protons or low atomic mass.',
        correction: 'Conduction stems entirely from unfilled states lying immediately at the Fermi level inside the band picture.',
      },
    ],
    examAnswerSkeleton: [
      'Explain Kronig–Penney energy band formation from discrete atomic orbitals.',
      'Draw side-by-side energy band diagrams for Metal (overlap/half-full), Semiconductor ($\\sim 1\\text{ eV}$ gap), and Insulator ($> 5\\text{ eV}$).',
      'Contrast carrier density ($n$), temperature coefficient ($\\alpha$), and typical optical/electrical behavior.',
    ],
    checkYourself: [
      {
        q: 'Why is pure window glass ($\\text{SiO}_2$, $E_g \\approx 9\\text{ eV}$) optically transparent while silicon is metallic-gray?',
        a: 'Visible photons ($1.8–3.1\\text{ eV}$) lack enough energy to jump glass’s $9\\text{ eV}$ bandgap and pass through, whereas silicon absorbs every visible photon across its $1.12\\text{ eV}$ gap.',
      },
      {
        q: 'At absolute zero ($0\\text{ K}$), what does a pure undoped intrinsic semiconductor behave like?',
        a: 'A perfect insulator, because zero thermal energy exists to excite electrons from valence to conduction band.',
      },
    ],
  },

  'phy:4:1': {
    intuition:
      'Pure crystal silicon breaks matching pairs: every thermal jump leaves one free conduction electron ($n$) and one positively acting empty seat called a hole ($p$), locking $n = p = n_i$. Slipping in trace Phosphorus ($5$ valence electrons) adds huge floods of extra mobile electrons ($n$-type) without creating holes—yet the busy crowd bumps into and recombines nearly all stray holes so the product $np = n_i^2$ stays rigidly constant!',
    definition:
      'Intrinsic semiconductors hold equal electron and hole counts ($n = p = n_i$), whereas extrinsic doping adds pentavalent donors ($n$-type) or trivalent acceptors ($p$-type) obeying mass-action law $np = n_i^2$.',
    keyResults: [
      {
        formula: '$$n \\cdot p = n_i^2, \\qquad \\sigma = q(n\\mu_n + p\\mu_p)$$',
        condition: 'Thermal equilibrium non-degenerate semiconductor; charge neutrality demands $n + N_a^- = p + N_d^+$.',
        units: '$n, p, n_i$ in $\\text{m}^{-3}$ (or $\\text{cm}^{-3}$); $\\sigma$ in $\\text{S/m}$ ($(\\Omega\\cdot\\text{m})^{-1}$)',
      },
      {
        formula: '$$n \\approx N_d, \\ p = \\frac{n_i^2}{N_d} \\ (n\\text{-type}); \\qquad p \\approx N_a, \\ n = \\frac{n_i^2}{N_a} \\ (p\\text{-type})$$',
        condition: 'Complete room-temperature ionization when $N_d, N_a \\gg n_i$.',
        units: '$N_d, N_a$ in $\\text{m}^{-3}$',
      },
    ],
    derivation: [
      'In thermal equilibrium, electron–hole pair generation rate $G(T)$ equals direct recombination rate $R = \\alpha_r n p$.',
      'Since undoped silicon has $n = p = n_i$, balancing $G(T) = \\alpha_r n_i^2$ reveals $n \\cdot p = n_i^2$ holds at that $T$ even after doping shifts $n$ vs $p$ wildly.',
      'Adding pentavalent Group-V impurity (P, As, Sb) releases its fifth weakly bound electron ($\\sim 0.045\\text{ eV}$ below $E_C$) at room temperature, giving $n \\approx N_d$ and pushing holes down to $p = n_i^2/N_d$.',
      'Trivalent Group-III dopants (B, Al, Ga, In) accept valence electrons to create mobile holes $p \\approx N_a$; total drift conductivity sums both streams via $\\sigma = q(n\\mu_n + p\\mu_p)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Minority density & total conductivity after donor/acceptor doping',
        method: 'Assign majority density ($n \\approx N_d$ or $p \\approx N_a$), compute minority via $n_i^2 / N_{\\text{dopant}}$, and sum $\\sigma = q(n\\mu_n + p\\mu_p)$ using SI units carefully!',
      },
      {
        pattern: 'Compensated semiconductor ($N_d$ and $N_a$ both present)',
        method: 'Subtract net difference first ($|N_d - N_a|$ dictates net $n$- or $p$-type majority before applying $np = n_i^2$).',
      },
    ],
    workedExample: {
      title: 'Majority/minority concentration and conductivity of P-doped Silicon',
      given: [
        'Silicon ($n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$) doped with donor concentration $N_d = 3.0 \\times 10^{22}\\text{ m}^{-3}$',
        'Mobilities $\\mu_n = 0.14\\text{ m}^2/(\\text{V}\\cdot\\text{s})$, $\\mu_p = 0.048\\text{ m}^2/(\\text{V}\\cdot\\text{s})$',
      ],
      steps: [
        'Since $N_d \\gg n_i$, majority electron concentration $n \\approx N_d = 3.0 \\times 10^{22}\\text{ m}^{-3}$.',
        'By Law of Mass Action: minority hole concentration $p = n_i^2 / n = (1.5 \\times 10^{16})^2 / (3.0 \\times 10^{22}) = 2.25 \\times 10^{32} / (3.0 \\times 10^{22}) = 7.5 \\times 10^9\\text{ m}^{-3}$.',
        'Check negligible hole contribution ($p \\ll n$): conductivity $\\sigma \\approx q n \\mu_n = 1.602 \\times 10^{-19} \\times 3.0 \\times 10^{22} \\times 0.14 = 672.84\\text{ S/m}$ (resistivity $\\rho = 1/\\sigma \\approx 1.49\\ \\text{m}\\Omega\\cdot\\text{m}$).',
      ],
      answer: '$n = 3.0\\times 10^{22}\\text{ m}^{-3}$, minority $p = 7.5\\times 10^9\\text{ m}^{-3}$, conductivity $\\sigma \\approx 672.8\\text{ S/m}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying an $n$-type semiconductor carries net negative electrical charge.',
        correction: 'Both $n$- and $p$-type wafers are completely electrically neutral overall—every free donor electron matches a stationary ionized $+N_d^+$ atomic core!',
      },
      {
        slip: 'Mixing up $\\text{cm}^{-3}$ concentrations with $\\text{m}^{-3}$ mobilities.',
        correction: 'Note $1\\text{ cm}^{-3} = 10^6\\text{ m}^{-3}$; convert ALL densities and mobilities cleanly into SI meters before multiplying.',
      },
    ],
    examAnswerSkeleton: [
      'Define intrinsic ($n = p = n_i$) and sketch covalent bond breaking + hole concept.',
      'Compare $n$-type (Group V donors, donor level near $E_C$) vs $p$-type (Group III acceptors, level near $E_V$).',
      'Quote mass action $np = n_i^2$ and electrical neutrality, finishing with $\\sigma = q(n\\mu_n + p\\mu_p)$.',
    ],
    checkYourself: [
      {
        q: 'Why is electron mobility $\\mu_n$ noticeably faster than hole mobility $\\mu_p$ in nearly all semiconductors?',
        a: 'Conduction-band electrons typically carry lighter effective mass $m_e^* < m_h^*$ than strongly bound valence-band hole states.',
      },
      {
        q: 'If equal donor and acceptor concentrations ($N_d = N_a$) co-exist in Silicon, what happens?',
        a: 'Donors cancel acceptors directly, leaving effective carrier densities pinned back at intrinsic $n = p = n_i$ (though ionized impurity scattering cuts mobility).',
      },
    ],
  },

  'phy:4:2': {
    intuition:
      'Think of two forces crowding shoppers through a store: *Drift* is an inclined tilted floor sliding every shopper smoothly down the electric field voltage gradient; *Diffusion* is an overcrowded perfume display pushing people randomly away from jammed high-density corners toward empty aisles even with zero voltage tilt! Einstein linked both rates neatly through thermal jitter voltage $k_B T / q$, while the Fermi function tracks which energy shelves stay occupied.',
    definition:
      'Semiconductor transport sums field-driven Drift current ($q n \\mu E$) and concentration-gradient Diffusion current ($q D\\,dn/dx$), tied together by Einstein’s relation $D/\\mu = k_B T/q$ and Fermi–Dirac occupancy $f(E)$.',
    keyResults: [
      {
        formula: '$$J_n = q n \\mu_n E + q D_n \\frac{dn}{dx}, \\qquad J_p = q p \\mu_p E - q D_p \\frac{dp}{dx}$$',
        condition: 'Total electron and hole current densities (notice $+\\frac{dn}{dx}$ for negative electron flow down gradient, $-\\frac{dp}{dx}$ for positive holes).',
        units: '$J$ in $\\text{A/m}^2$; $D$ in $\\text{m}^2/\\text{s}$; $\\mu$ in $\\text{m}^2/(\\text{V}\\cdot\\text{s})$',
      },
      {
        formula: '$$\\frac{D_n}{\\mu_n} = \\frac{D_p}{\\mu_p} = \\frac{k_B T}{q} = V_T, \\qquad f(E) = \\frac{1}{1 + e^{(E - E_F)/(k_B T)}}$$',
        condition: 'Thermal voltage $V_T \\approx 25.85\\text{ mV}$ at $300\\text{ K}$; Fermi level $E_F$ shifts toward $E_C$ in $n$-type and toward $E_V$ in $p$-type.',
        units: '$k_B T / q$ in Volts',
      },
    ],
    derivation: [
      'In a zero-net-current inhomogeneous crystal in thermal equilibrium ($J_n = 0$), internal built-in electric field balances electron diffusion: $q n \\mu_n E + q D_n (dn/dx) = 0$.',
      'Since potential energy shifts conduction band edge $E_C(x) = -q V(x)$ while electric field obeys $E = -dV/dx = (1/q)dE_C/dx$, Boltzmann distribution $n(x) = N_C e^{-(E_C(x)-E_F)/k_B T}$ differentiates to $dn/dx = -\\frac{n}{k_B T}\\frac{dE_C}{dx} = -\\frac{qnE}{k_B T}$.',
      'Substituting back into $n\\mu_n E + D_n(-qnE/k_B T) = 0$ cancels $nE$, proving Einstein’s relation $D_n / \\mu_n = k_B T / q$.',
      'For Fermi–Dirac occupancy $f(E) = [1 + e^{(E-E_F)/k_B T}]^{-1}$, exactly $E = E_F$ yields $f(E_F) = 1/2$ for all $T > 0\\text{ K}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Einstein diffusion coefficient $D$ from mobility $\\mu$ (and vice versa)',
        method: 'Evaluate thermal voltage $V_T = k_B T / q = T / 11605\\text{ V}$ cleanly, then multiply $D = \\mu V_T$.',
      },
      {
        pattern: 'Fermi occupancy probability at energy $\\Delta E$ above or below $E_F$',
        method: 'Compute exponent $(E - E_F)/(k_B T)$ in $\\text{eV}$; notice symmetry $f(E_F + \\Delta E) = 1 - f(E_F - \\Delta E)$.',
      },
    ],
    workedExample: {
      title: 'Electron diffusion constant and Fermi probability at 300 K',
      given: [
        'Room temperature $T = 300\\text{ K}$ ($V_T = k_B T / q = 0.02585\\text{ V}$), electron mobility $\\mu_n = 0.12\\text{ m}^2/(\\text{V}\\cdot\\text{s})$',
        'Energy state located $\\Delta E = 3 k_B T = 0.07755\\text{ eV}$ above the Fermi level $E_F$',
      ],
      steps: [
        'Apply Einstein relation: $D_n = \\mu_n V_T = 0.12 \\times 0.02585 = 3.102 \\times 10^{-3}\\text{ m}^2/\\text{s} = 31.02\\text{ cm}^2/\\text{s}$.',
        'Evaluate Fermi occupancy at $E - E_F = +3 k_B T$: $f(E) = 1 / (1 + e^3) = 1 / (1 + 20.0855) \\approx 0.04743$ ($4.74\\%$).',
        'By particle–hole symmetry, at $3 k_B T$ below $E_F$, empty hole probability is identical: $1 - f = 0.04743$ ($f = 95.26\\%$).',
      ],
      answer: 'Diffusion constant $D_n = 3.102 \\times 10^{-3}\\text{ m}^2/\\text{s}$ and Fermi probability at $E_F + 3k_B T$ is $4.74\\%$.',
    },
    commonMistakes: [
      {
        slip: 'Saying Fermi level $E_F$ in an intrinsic silicon wafer sits *exactly* mid-gap at any temperature.',
        correction: 'Only if effective densities $N_C = N_V$ (equal effective masses); generally $E_F = \\frac{E_C + E_V}{2} + \\frac{3}{4}k_B T\\ln(m_h^*/m_e^*)$ shifts slightly near $T > 0$.',
      },
      {
        slip: 'Writing both electron and hole diffusion currents with the same algebraic sign.',
        correction: 'Negative electrons drifting along $-dn/dx$ yield positive current $+q D_n\\,dn/dx$, whereas positive holes give $-q D_p\\,dp/dx$.',
      },
    ],
    examAnswerSkeleton: [
      'Contrast Drift (electric field $\\vec{E}$) vs Diffusion (concentration gradient $dn/dx$) and write $J_{\\text{total}}$.',
      'Derive Einstein relation $D/\\mu = k_B T / q$ from zero-current equilibrium balance.',
      'Write Fermi–Dirac law $f(E) = [1 + e^{(E-E_F)/k_B T}]^{-1}$ and sketch how $E_F$ moves upward in $n$-type and downward in $p$-type.',
    ],
    checkYourself: [
      {
        q: 'What does $f(E_F)$ equal at any finite temperature $T > 0$?',
        a: 'Always $1/2$ ($50\\%$ chance of occupation whenever an allowed state exists at $E = E_F$).',
      },
      {
        q: 'What happens to diffusion coefficient $D$ if temperature triples at fixed mobility?',
        a: 'By $D = \\mu k_B T / q$, $D$ triples proportionally (thermal jitter drives faster spatial spreading).',
      },
    ],
  },

  'phy:4:3': {
    intuition:
      'Run a $p$–$n$ junction diode backward (reverse bias) in total darkness and its wide stripped depletion valley leaks almost zero current. Shine light above bandgap energy straight into that valley and every absorbed photon splits a neutral bond into an electron–hole pair that gets swept violently out by the built-in field—turning reverse leakage directly proportional to optical brightness!',
    definition:
      'A photodiode is a reverse-biased (or zero-biased) $p$–$n$ / $p$–$i$–$n$ junction detector converting incident above-bandgap optical power linearly into reverse photocurrent $I_L = \\mathcal{R} P_{\\text{opt}}$.',
    keyResults: [
      {
        formula: '$$I_{\\text{total}} = I_0\\left(e^{qV / (\\eta k_B T)} - 1\\right) - I_L, \\qquad \\mathcal{R} = \\frac{I_L}{P_{\\text{opt}}} = \\frac{\\eta_{\\text{ext}} q \\lambda}{hc} \\ [\\text{A/W}]$$',
        condition: 'Operated strictly in third quadrant (reverse bias $V < 0$) for high speed and linearity; cutoff requires $\\lambda \\le hc/E_g$.',
        units: 'Responsivity $\\mathcal{R}$ in $\\text{A/W}$; quantum efficiency $0 \\le \\eta_{\\text{ext}} \\le 1$',
      },
    ],
    derivation: [
      'Reverse biasing widens the charge-free depletion region (especially across a thick lightly doped intrinsic layer in a PIN photodiode), raising both light capture volume and junction RC speed.',
      'Photons of energy $h\\nu \\ge E_g$ create $\\eta_{\\text{ext}}(P_{\\text{opt}}/h\\nu)$ electron–hole pairs per second inside or within one diffusion length of the junction.',
      'The strong reverse electric field sweeps electrons toward $n$-side and holes toward $p$-side, driving reverse photocurrent $I_L = q\\eta_{\\text{ext}}P_{\\text{opt}}/(h\\nu)$ independently of reverse voltage (above punch-through).',
      'Dividing $I_L$ by $P_{\\text{opt}}$ isolates responsivity $\\mathcal{R} = \\eta_{\\text{ext}} q\\lambda / (hc) \\approx \\eta_{\\text{ext}} \\lambda(\\mu\\text{m}) / 1.24$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Photocurrent, responsivity $\\mathcal{R}$, and quantum efficiency $\\eta$',
        method: 'Evaluate $\\mathcal{R} = \\eta \\lambda(\\mu\\text{m}) / 1.24$ quickly or convert via SI $q/(h\\nu)$, then multiply by incident optical power $P_{\\text{opt}}$.',
      },
      {
        pattern: 'Long-wavelength cutoff $\\lambda_{\\max}$ of Si vs InGaAs detectors',
        method: 'Use $\\lambda_c = 1240 / E_g\\text{ nm}$ ($1.1\\ \\mu\\text{m}$ Silicon stops working cleanly at $1.55\\ \\mu\\text{m}$ telecom fibers, requiring InGaAs $E_g \\approx 0.75\\text{ eV}$).',
      },
    ],
    workedExample: {
      title: 'Photocurrent and responsivity of a PIN detector at 800 nm',
      given: [
        'Incident near-IR laser power $P_{\\text{opt}} = 2.0\\text{ mW}$ at wavelength $\\lambda = 800\\text{ nm} = 0.80\\ \\mu\\text{m}$',
        'External quantum efficiency $\\eta_{\\text{ext}} = 0.75$ ($75\\%$)',
      ],
      steps: [
        'Photon energy: $h\\nu = 1.24\\text{ eV}\\cdot\\mu\\text{m} / 0.80\\ \\mu\\text{m} = 1.55\\text{ eV}$.',
        'Responsivity: $\\mathcal{R} = \\eta_{\\text{ext}} q / (h\\nu) = 0.75 / 1.55\\text{ V} \\approx 0.4839\\text{ A/W}$ (check shortcut: $0.75 \\times 0.80 / 1.24 = 0.4839\\text{ A/W}$).',
        'Generated reverse photocurrent: $I_L = \\mathcal{R} P_{\\text{opt}} = 0.4839\\text{ A/W} \\times 2.0 \\times 10^{-3}\\text{ W} \\approx 0.968\\text{ mA}$.',
      ],
      answer: 'Detector responsivity is $\\approx 0.484\\text{ A/W}$, delivering $0.968\\text{ mA}$ linear reverse photocurrent.',
    },
    commonMistakes: [
      {
        slip: 'Connecting a high-speed photodiode in forward bias instead of reverse bias.',
        correction: 'Forward bias drowns the tiny microamp/milliamp photocurrent beneath exponential forward diode conduction and inflates diffusion capacitance.',
      },
      {
        slip: 'Using Silicon photodiodes for $1550\\text{ nm}$ fiber receivers.',
        correction: 'At $1550\\text{ nm}$, photon energy ($0.80\\text{ eV}$) falls below Silicon’s $1.12\\text{ eV}$ bandgap—Si turns blind and transparent.',
      },
    ],
    examAnswerSkeleton: [
      'Draw reverse-biased $p$–$n$ / $p$–$i$–$n$ symbol, depletion region, and third-quadrant illuminated $I$–$V$ family.',
      'Explain drift separation of photogenerated $e$–$h$ pairs and define dark current vs $I_L$.',
      'Derive responsivity $\\mathcal{R} = \\eta q\\lambda/(hc)$ and explain PIN vs Avalanche (APD) gain.',
    ],
    checkYourself: [
      {
        q: 'Why does an intrinsic ($i$) layer inside a PIN photodiode make it both faster and more efficient?',
        a: 'A wide un-doped drift zone absorbs almost every photon inside the high field while thickening plate separation lowers junction capacitance $C = \\varepsilon A / W$.',
      },
      {
        q: 'What is "dark current" in a photodiode?',
        a: 'Small reverse leakage $I_0$ flowing via thermally generated carriers even in complete darkness—setting the detector noise floor.',
      },
    ],
  },

  'phy:4:4': {
    intuition:
      'Think of a tiny control valve gating a massive water main: a thin central **Base** slice separates a heavily packed carrier **Emitter** from a wider reverse-biased **Collector** drain. Dripping a tiny control trickle of Base current lowers the Emitter cliff just enough to pour massive floods of carriers straight across the microscopic Base wall—where $98\\%–99\\%$ miss recombining and tumble cleanly down the Collector, multiplying small signals dozens of times!',
    definition:
      'A Bipolar Junction Transistor (BJT, NPN or PNP) sandwiches a thin lightly doped Base between heavy Emitter and moderate Collector to amplify base current via forward-active minority diffusion.',
    keyResults: [
      {
        formula: '$$I_E = I_B + I_C, \\qquad I_C = \\alpha I_E + I_{CBO} = \\beta I_B + (1 + \\beta)I_{CBO}$$',
        condition: 'Active mode (EB forward biased, CB reverse biased); current gains $\\alpha = I_C/I_E < 1$ and $\\beta = \\alpha / (1 - \\alpha) \\gg 1$.',
        units: 'Currents in $\\text{mA}/\\mu\\text{A}$; $\\alpha, \\beta$ dimensionless',
      },
    ],
    derivation: [
      'Enforce Kirchoff node conservation across the three transistor terminals: $I_E = I_B + I_C$.',
      'In forward-active NPN mode, emitter injects electrons into the thin $p$-base; fraction $\\alpha \\approx 0.98–0.995$ diffuses across untouched into the reverse-biased collector, while remaining tiny $(1 - \\alpha)$ fraction recombines inside the base or back-injects as holes.',
      'Substituting $I_C = \\alpha I_E$ into $I_E = I_B + I_C$ gives $I_B = (1 - \\alpha)I_E$.',
      'Dividing $I_C / I_B$ derives common-emitter DC gain $\\beta = \\alpha / (1 - \\alpha)$ (and inversely $\\alpha = \\beta / (1 + \\beta)$), plus amplified collector leakage $I_{CEO} = (1 + \\beta)I_{CBO}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Converting between $\\alpha$, $\\beta$, and terminal currents ($I_E, I_B, I_C$)',
        method: 'Apply exact rational identities $\\beta = \\alpha/(1 - \\alpha)$ and $\\alpha = \\beta/(1 + \\beta)$; check $I_E = I_C + I_B$ explicitly on every step.',
      },
      {
        pattern: 'Distinguishing Cutoff, Active, and Saturation operating modes',
        method: 'Both reverse = Cutoff (OFF); EB forward + CB reverse = Active (Amplifier); Both forward = Saturation (ON closed switch).',
      },
    ],
    workedExample: {
      title: 'Computing beta, collector current, and emitter current from common-base gain',
      given: [
        'Silicon NPN transistor in forward-active mode with $\\alpha = 0.98$ and negligible leakage ($I_{CBO} \\approx 0$)',
        'Input base control current $I_B = 50\\ \\mu\\text{A}$',
      ],
      steps: [
        'Common-emitter current gain: $\\beta = \\alpha / (1 - \\alpha) = 0.98 / (1 - 0.98) = 0.98 / 0.02 = 49$.',
        'Collector output current: $I_C = \\beta I_B = 49 \\times 50\\ \\mu\\text{A} = 2450\\ \\mu\\text{A} = 2.45\\text{ mA}$.',
        'Emitter total current: $I_E = I_C + I_B = 2.45\\text{ mA} + 0.05\\text{ mA} = 2.50\\text{ mA}$ (verify: $I_C/I_E = 2.45/2.50 = 0.98$).',
      ],
      answer: '$\\beta = 49$, collector current $I_C = 2.45\\text{ mA}$, and emitter current $I_E = 2.50\\text{ mA}$.',
    },
    commonMistakes: [
      {
        slip: 'Drawing Emitter, Base, and Collector doping levels identical.',
        correction: 'Emitter must be *heavily* doped ($n^{++}$), Base razor-thin & *lightly* doped ($p$), and Collector widest & moderately doped for thermal dissipation.',
      },
      {
        slip: 'Applying $I_C = \\beta I_B$ blindly when the circuit pushes the transistor into Saturation.',
        correction: 'Once $V_{CE}$ collapses around $0.2\\text{ V}$, increasing $I_B$ further cannot raise $I_C$ beyond external load limit $V_{CC}/R_C$.',
      },
    ],
    examAnswerSkeleton: [
      'Draw NPN/PNP sandwich doping profile + circuit symbol and explain why base stays thin and light.',
      'Explain active biasing (EB forward, CB reverse) and electron injection/collection physics.',
      'Derive $\\beta = \\alpha / (1 - \\alpha)$ cleanly from $I_E = I_B + I_C$, and summarize Active/Cutoff/Saturation.',
    ],
    checkYourself: [
      {
        q: 'Why does swapping Emitter and Collector leads of a real BJT drop gain sharply instead of working identically?',
        a: 'Collectors have lower doping and broader area than emitters, crushing reverse-mode emitter injection efficiency.',
      },
      {
        q: 'Why does $I_{CBO}$ double roughly every $10^\\circ\\text{C}$ rise and threaten thermal runaway?',
        a: 'Higher temperature grows minority leakage $(1+\\beta)I_{CBO}$, raising $I_C$, which dissipates more $V_{CE}I_C$ heat in a destructive positive feedback loop if unstabilized.',
      },
    ],
  },

  'phy:4:5': {
    intuition:
      'Reverse a solar cell in principle: push forward current across a direct-bandgap $p$–$n$ cliff so crowded electrons spill across into holes and drop straight down the bandgap elevator $E_g$—releasing every lost step of energy cleanly as a colored photon rather than lattice heat! Picking different alloy recipes ($\\text{GaAs}, \\text{GaAsP}, \\text{InGaN}$) dials bandgap stair height from infrared remotes straight to brilliant blue LEDs.',
    definition:
      'A Light Emitting Diode (LED) is a forward-biased direct-bandgap $p$–$n$ junction converting injected electrical energy into incoherent spontaneous light around $\\lambda \\approx hc / E_g$.',
    keyResults: [
      {
        formula: '$$\\lambda \\approx \\frac{hc}{E_g} \\approx \\frac{1.24}{E_g\\text{ (eV)}}\\ \\mu\\text{m}, \\qquad \\eta_{\\text{ext}} = \\frac{\\Phi_{\\text{out}}/h\\nu}{I/q}$$',
        condition: 'Direct-bandgap semiconductors ($\\text{GaAs}, \\text{InP}, \\text{GaN}$); forward threshold knee turns on near $V_F \\approx E_g/q$.',
        units: '$\\lambda$ in $\\mu\\text{m}$ or $\\text{nm}$; $P_{\\text{opt}}$ in $\\text{mW}$',
      },
    ],
    derivation: [
      'Forward biasing ($V > 0$) lowers built-in junction barrier, flooding conduction electrons from $n$ into $p$ and holes from $p$ into $n$ across the active depletion region.',
      'Radiative recombination occurs when conduction minimum sits directly above valence maximum in crystal momentum ($E$–$k$ vertical transition in direct-bandgap III–V alloys), conserving momentum directly with negligible phonon waste.',
      'Each radiative event radiates photon energy $h\\nu \\approx E_g$ ($\\lambda \\approx 1240/E_g\\text{ nm}$) spontaneously in all directions.',
      'Domed epoxy encapsulation raises extraction efficiency by curbing total internal reflection at high-index crystal–air interfaces.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Color wavelength and turn-on forward voltage from semiconductor $E_g$',
        method: 'Evaluate $\\lambda = 1240/E_g\\text{ nm}$ directly (red $\\approx 1.9\\text{ eV}$, green $\\approx 2.3\\text{ eV}$, blue $\\approx 2.7–3.4\\text{ eV}$ explaining higher forward $V_F$ of blue/white LEDs).',
      },
      {
        pattern: 'Emitted optical power from forward current and $\\eta_{\\text{ext}}$',
        method: 'Compute $P_{\\text{opt}} = \\eta_{\\text{ext}} (I / q) h\\nu = \\eta_{\\text{ext}} \\cdot I \\cdot (E_g/q)$.',
      },
    ],
    workedExample: {
      title: 'Emission color and optical output power of a GaAsP red-orange LED',
      given: [
        'Direct-bandgap semiconductor alloy with $E_g = 1.98\\text{ eV}$',
        'Forward operating current $I = 20\\text{ mA}$, external quantum efficiency $\\eta_{\\text{ext}} = 10\\%$ ($0.10$)',
      ],
      steps: [
        'Emission wavelength: $\\lambda = 1240\\text{ eV}\\cdot\\text{nm} / 1.98\\text{ eV} \\approx 626.3\\text{ nm}$ (bright orange-red visible band).',
        'Electron injection rate: $\\dot{N}_e = I / q = (2.0 \\times 10^{-2}\\text{ A}) / (1.602 \\times 10^{-19}\\text{ C}) \\approx 1.248 \\times 10^{17}\\text{ electrons/s}$.',
        'Radiated external optical power: $P_{\\text{opt}} = \\eta_{\\text{ext}} I (E_g/q) = 0.10 \\times 0.020 \\times 1.98 = 3.96 \\times 10^{-3}\\text{ W} = 3.96\\text{ mW}$.',
      ],
      answer: 'LED radiates around $\\approx 626\\text{ nm}$ with $\\approx 3.96\\text{ mW}$ optical output power.',
    },
    commonMistakes: [
      {
        slip: 'Explaining Silicon or Germanium as LED materials.',
        correction: 'Silicon ($1.12\\text{ eV}$) and Germanium ($0.67\\text{ eV}$) have *indirect* bandgaps that dump recombination energy into crystal vibration heat instead of light.',
      },
      {
        slip: 'Confusing monochromatic LED emission with coherent laser light.',
        correction: 'Standard LEDs emit via spontaneous incoherent recombination ($\\Delta\\lambda \\sim 30–50\\text{ nm}$ linewidth) and lack resonant optical mirrors.',
      },
    ],
    examAnswerSkeleton: [
      'Explain electroluminescence via forward-biased minority injection + direct radiative recombination.',
      'Sketch direct vs indirect $E$–$k$ band structures to justify GaAs/GaN over Si/Ge.',
      'Quote $\\lambda = hc/E_g$, contrast LED vs Diode Laser, and explain how blue GaN + yellow phosphor generates white light.',
    ],
    checkYourself: [
      {
        q: 'Why does a white/blue LED require $\\sim 3.0–3.4\\text{ V}$ while a standard red LED lights cleanly around $\\sim 1.9\\text{ V}$?',
        a: 'Turning on barrier injection requires forward voltage comparable to $E_g/q$, which scales upward for shorter blue/UV photons.',
      },
      {
        q: 'How are modern solid-state white LED bulbs constructed?',
        a: 'A high-efficiency blue InGaN chip ($\\sim 450\\text{ nm}$) excites a broad yellow Ce:YAG phosphor dome, mixing complementary blue + yellow into balanced white light.',
      },
    ],
  },

  'phy:4:6': {
    intuition:
      'Picture marching river swimmers swept downstream across a strong side current: a perpendicular magnetic field pushes *all* moving charges toward the same riverbank regardless of sign! Because negatively charged electrons pack against that far wall while positively charged holes pack there in a $p$-type wafer, touching voltmeter leads across the opposite banks measures an instant transverse Hall voltage whose polarity exposes majority-carrier sign immediately.',
    definition:
      'The Hall effect creates a transverse electric field $E_H$ and measurable Hall voltage $V_H$ across a current-carrying conductor or semiconductor placed perpendicular to a magnetic field $\\vec{B}$.',
    keyResults: [
      {
        formula: '$$V_H = \\frac{R_H B I}{t}, \\qquad R_H = \\frac{E_y}{J_x B_z} = \\begin{cases} -\\dfrac{1}{n q} & (n\\text{-type electrons}) \\\\[6pt] +\\dfrac{1}{p q} & (p\\text{-type holes}) \\end{cases}$$',
        condition: 'Slab thickness $t$ along magnetic field $\\vec{B}$; drift mobility follows directly from $\\mu_H = \\sigma |R_H|$.',
        units: '$R_H$ in $\\text{m}^3/\\text{C}$; $V_H$ in Volts; $t$ in meters',
      },
    ],
    derivation: [
      'Align bar current $I_x = J_x w t$ along $+x$, magnetic flux density $B_z$ along $+z$, width $w$ along $y$, and thickness $t$ along $z$.',
      'Moving charge carriers ($q$, drift speed $v_d$) experience transverse Lorentz push $q v_d B_z$ sideways across width $w$, accumulating charges on opposing $y$-faces until electrostatic transverse field $E_H = V_H/w$ balances magnetic pull: $q E_H = q v_d B_z$.',
      'Substitute current density $J_x = n q v_d = I / (w t)$ to solve $E_H = \\frac{I B}{n q w t}$ (with $-1$ for negative electron deflection direction).',
      'Multiplying $E_H$ by bar width $w$ cancels $w$ neatly, leaving $V_H = B I / (n q t) = R_H B I / t$ with Hall coefficient $R_H = \\pm 1/(nq)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Determining carrier polarity ($n$ vs $p$), density, and mobility from $V_H$',
        method: 'Sign of $R_H = V_H t / (I B)$ tells majority type ($-$ = electron, $+$ = hole); invert density via $n = 1/(q|R_H|)$ and compute $\\mu = |R_H|/\\rho$.',
      },
      {
        pattern: 'Gaussmeter magnetic flux probe calibration',
        method: 'Fix constant probe current $I$ inside calibrated Hall chip ($R_H/t$ known) so unknown $B$ reads linearly off $V_H$.',
      },
    ],
    workedExample: {
      title: 'Evaluating Hall coefficient and majority carrier density of a p-type bar',
      given: [
        'Semiconductor bar thickness $t = 0.40\\text{ mm} = 4.0 \\times 10^{-4}\\text{ m}$ carrying $I = 20\\text{ mA}$ in $B = 0.60\\text{ T}$',
        'Measured transverse Hall voltage $V_H = +24\\text{ mV}$, bar electrical conductivity $\\sigma = 500\\text{ S/m}$',
      ],
      steps: [
        'Hall coefficient: $R_H = (V_H \\cdot t) / (I \\cdot B) = (+24 \\times 10^{-3} \\times 4.0 \\times 10^{-4}) / (20 \\times 10^{-3} \\times 0.60) = (9.6 \\times 10^{-6}) / 0.012 = +8.0 \\times 10^{-4}\\text{ m}^3/\\text{C}$.',
        'Positive sign confirms majority **holes ($p$-type semiconductor)**.',
        'Carrier concentration: $p = 1 / (q R_H) = 1 / (1.602 \\times 10^{-19} \\times 8.0 \\times 10^{-4}) \\approx 7.80 \\times 10^{21}\\text{ m}^{-3}$.',
        'Hole Hall mobility: $\\mu_p = \\sigma R_H = 500 \\times 8.0 \\times 10^{-4} = 0.40\\text{ m}^2/(\\text{V}\\cdot\\text{s})$.',
      ],
      answer: '$R_H = +8.0\\times 10^{-4}\\text{ m}^3/\\text{C}$ ($p$-type), $p \\approx 7.80\\times 10^{21}\\text{ m}^{-3}$, mobility $\\mu_p = 0.40\\text{ m}^2/(\\text{V}\\cdot\\text{s})$.',
    },
    commonMistakes: [
      {
        slip: 'Inserting slab width $w$ along $y$ into $V_H = R_H B I / t$ instead of thickness $t$ parallel to $\\vec{B}$.',
        correction: 'Width $w$ cancels out algebraically between $E_H = V_H/w$ and $J_x = I/(w t)$—only thickness $t$ along $\\vec{B}$ survives!',
      },
      {
        slip: 'Confusing why Copper displays microvolt Hall readings while Silicon yields tens of millivolts.',
        correction: 'Copper holds $\\sim 10^{29}\\text{ m}^{-3}$ electrons ($R_H \\propto 1/n$ tiny), whereas lightly doped Silicon yields $10^7\\times$ larger $R_H$ and measurable mV signals.',
      },
    ],
    examAnswerSkeleton: [
      'Draw 3D rectangular slab showing axes $I_x, B_z, V_H$ along $y$ (width $w$, thickness $t$).',
      'Equate magnetic Lorentz force $qv_d B$ to electrostatic Hall force $qE_H$.',
      'Derive $V_H = R_H B I / t$, state $R_H = \\mp 1/(nq)$, and derive $\\mu = \\sigma|R_H|$.',
    ],
    checkYourself: [
      {
        q: 'Why can Hall probes work cleanly as brushless DC motor speed and ABS wheel sensors?',
        a: 'Every passing magnet pole flips transverse $V_H$ cleanly with zero mechanical contact wear or spark risk.',
      },
      {
        q: 'What does a near-zero Hall coefficient indicate inside a semiconductor?',
        a: 'Ambiguous mixed conduction where nearly canceling electron and hole Hall pushes offset ($R_H \\propto (p\\mu_p^2 - n\\mu_n^2)$).',
      },
    ],
  },

  'phy:4:7': {
    intuition:
      'Think of an unpowered $p$–$n$ photovoltaic junction as a sun-lit battery: sunlight splits bound electrons and holes across its wide junction cliff, pushing electrons onto the $n$-side and holes onto the $p$-side to build open-circuit voltage $V_{oc}$ with no external power needed! Drawing maximum electrical power picks the sweet-spot rectangle $(V_m, I_m)$ nestled tightly beneath the fourth-quadrant $I$–$V$ curve—whose rectangular tightness is measured by Fill Factor.',
    definition:
      'A solar cell is an unbiased large-area $p$–$n$ photovoltaic junction generating electrical power directly into an external load when sunlight exceeds $E_g$, characterized by $V_{oc}, I_{sc}$, Fill Factor, and conversion efficiency $\\eta$.',
    keyResults: [
      {
        formula: '$$\\text{FF} = \\frac{P_{\\max}}{V_{oc} I_{sc}} = \\frac{V_m I_m}{V_{oc} I_{sc}}, \\qquad \\eta = \\frac{P_{\\max}}{P_{\\text{in}}} = \\frac{V_{oc} I_{sc} \\,\\text{FF}}{I_{\\text{solar}} A} \\times 100\\%$$',
        condition: 'Fourth-quadrant power-generating operation ($V > 0, I_{\\text{net}} = I_L - I_{\\text{diode}}$); Silicon single-junction Shockley–Queisser theoretical cap $\\approx 33\\%$.',
        units: '$\\text{FF}, \\eta$ dimensionless (or $\\%$); $I_{\\text{solar}} \\approx 1000\\text{ W/m}^2$ AM1.5',
      },
      {
        formula: '$$V_{oc} = \\frac{\\eta_d k_B T}{q}\\ln\\!\\left(\\frac{I_L}{I_0} + 1\\right)$$',
        condition: 'Setting net output current zero ($I = 0$) caps $V_{oc} < E_g/q$ ($\\approx 0.6–0.7\\text{ V}$ for crystalline Si).',
        units: '$V_{oc}$ in Volts',
      },
    ],
    derivation: [
      'Superposing light-generated reverse current $I_L$ against normal dark diode injection writes $I_{\\text{load}} = I_L - I_0(e^{qV/(\\eta_d k_B T)} - 1)$.',
      'At short circuit ($V = 0$), diode forward current drops to zero, delivering maximum current $I_{sc} = I_L$ at zero voltage (zero power).',
      'At open circuit ($I_{\\text{load}} = 0$), voltage maximizes at $V_{oc} = \\frac{\\eta_d k_B T}{q}\\ln(I_L/I_0 + 1)$ (again zero power).',
      'Maximum Power Point Tracking selects load resistance $R_L = V_m / I_m$ maximizing area $P_{\\max} = V_m I_m$, where quality Fill Factor measures ratio $V_m I_m / (V_{oc} I_{sc})$ (typically $0.70–0.85$ for good Si).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing Fill Factor, $P_{\\max}$, and cell conversion efficiency $\\eta$',
        method: 'Evaluate $P_{\\text{in}} = \\text{Irradiance (W/m}^2\\text{)} \\times \\text{Area (m}^2\\text{)}$ carefully (convert $\\text{cm}^2 \\to 10^{-4}\\text{ m}^2$), compute $\\text{FF}$, and divide $P_{\\max}/P_{\\text{in}}$.',
      },
      {
        pattern: 'Optimal semiconductor choice around $1.1–1.4\\text{ eV}$',
        method: 'Balance twin losses: overly wide $E_g$ lets sub-gap red/IR photons escape unused, whereas overly narrow $E_g$ thermalizes high-energy blue photons and drops $V_{oc}$.',
      },
    ],
    workedExample: {
      title: 'Fill factor and conversion efficiency of a 4.0 cm² solar cell',
      given: [
        'Cell active area $A = 4.0\\text{ cm}^2 = 4.0 \\times 10^{-4}\\text{ m}^2$ under $1000\\text{ W/m}^2$ AM1.5 sunlight',
        'Measured parameters: $V_{oc} = 0.65\\text{ V}$, $I_{sc} = 120\\text{ mA}$, maximum power point $V_m = 0.52\\text{ V}, I_m = 100\\text{ mA}$',
      ],
      steps: [
        'Incident solar optical power: $P_{\\text{in}} = 1000\\text{ W/m}^2 \\times 4.0 \\times 10^{-4}\\text{ m}^2 = 0.40\\text{ W} = 400\\text{ mW}$.',
        'Maximum extracted electrical power: $P_{\\max} = V_m I_m = 0.52\\text{ V} \\times 100\\text{ mA} = 52\\text{ mW}$.',
        'Fill Factor: $\\text{FF} = P_{\\max} / (V_{oc} I_{sc}) = 52 / (0.65 \\times 120) = 52 / 78 = 2/3 \\approx 0.667$ ($66.7\\%$).',
        'Overall power conversion efficiency: $\\eta = (P_{\\max} / P_{\\text{in}}) \\times 100\\% = (52 / 400) \\times 100\\% = 13.0\\%$.',
      ],
      answer: 'Fill Factor is $0.667$ ($66.7\\%$), maximum output is $52\\text{ mW}$, and conversion efficiency is $13.0\\%$.',
    },
    commonMistakes: [
      {
        slip: 'Taking ideal power as $V_{oc} \\times I_{sc}$ directly.',
        correction: '$V_{oc}$ happens strictly at zero current and $I_{sc}$ at zero voltage—delivered power cannot exceed $\\text{FF} \\cdot V_{oc} I_{sc}$.',
      },
      {
        slip: 'Supplying external battery voltage across a solar cell during normal generation.',
        correction: 'Solar cells require zero external bias—illuminated junction separates photocarriers spontaneously into an external resistor load.',
      },
    ],
    examAnswerSkeleton: [
      'Draw structural diagram ($n^+$ top finger grid, anti-reflective layer, $p$-base) and fourth-quadrant power $I$–$V$ curve.',
      'Explain photon pair creation, built-in barrier separation, and $V_{oc}$ vs $I_{sc}$.',
      'Define Fill Factor ($V_m I_m / V_{oc} I_{sc}$) and efficiency ($P_{\\max}/P_{\\text{in}}$), noting Si $1.1\\text{ eV}$ near peak efficiency.',
    ],
    checkYourself: [
      {
        q: 'Why does a solar panel carry a thin grid of narrow fingers rather than a solid top metal sheet?',
        a: 'A solid top sheet would reflect all sunlight—narrow fingers collect lateral current while leaving over $90\\%$ of Silicon exposed to photons.',
      },
      {
        q: 'How does heating a silicon solar cell outdoors on a hot roof affect efficiency?',
        a: 'Reverse dark saturation $I_0$ surges exponentially with temperature, pulling $V_{oc}$ downward faster than tiny $I_{sc}$ gains and cutting net efficiency.',
      },
    ],
  },

  'phy:4:8': {
    intuition:
      'Step down the ruler past millimeter raindrops ($10^{-3}\\text{ m}$) and red blood cells ($10^{-5}\\text{ m}$) into the $1–100\\text{ nm}$ corridor ($10^{-9}\\text{ m}$, spanning just $3–300$ atoms wide). Here matter sits suspended right at the boundary where continuous classical bulk rules give way to discrete atomic surface domination and electron wave confinement—making identical gold or carbon atoms glow ruby-red or outperform steel.',
    definition:
      'Nanoscience investigates phenomena and engineering structures holding at least one physical dimension between $1\\text{ nm}$ and $100\\text{ nm}$ ($1\\text{ nm} = 10^{-9}\\text{ m} = 10\\text{ \\AA}$), via Top-Down carving or Bottom-Up self-assembly.',
    keyResults: [
      {
        formula: '$$1\\text{ nm} = 10^{-9}\\text{ m} = 10\\text{ \\AA}, \\qquad \\text{Scale regime: } 1\\text{ nm} \\le L \\le 100\\text{ nm}$$',
        condition: 'Threshold scale comparable to electron de Broglie wavelength ($\\lambda_F \\sim 1–10\\text{ nm}$) and exciton Bohr radius ($a_B$).',
        units: 'Length in nanometers ($\\text{nm}$)',
      },
    ],
    derivation: [
      'Two fundamental thresholds meet simultaneously inside $1–100\\text{ nm}$: first, boundary atom fraction rises from $< 10^{-6}$ in bulk blocks to $20\\%–80\\%$ on nanoparticles.',
      'Second, spatial size drops down toward semiconductor exciton Bohr radii ($2–20\\text{ nm}$), quantizing formerly continuous energy bands into size-tuned discrete levels.',
      'Fabrication divides into **Top-Down** physical carving from bulk (ball milling, UV/electron lithography, laser ablation) and **Bottom-Up** chemical/atomic construction (sol-gel, chemical vapor deposition CVD, molecular self-assembly).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Comparing Top-Down vs Bottom-Up synthesis strategies',
        method: 'Contrast mechanical/lithographic scaling down (fast industrial patterning, surface defects) vs atomic/chemical nucleation up (high purity, tight $<10\\text{ nm}$ uniformity, scalability limits).',
      },
      {
        pattern: 'Surface-atom percentage estimation on spherical nanoparticles',
        method: 'Approximate surface-shell thickness $\\Delta R \\approx 0.3\\text{ nm}$ relative to sphere volume: fraction $\\approx 3\\Delta R / R$.',
      },
    ],
    workedExample: {
      title: 'Fraction of reactive surface atoms inside a 6 nm gold sphere',
      given: [
        'Spherical gold nanoparticle of diameter $D = 6.0\\text{ nm}$ ($R = 3.0\\text{ nm}$)',
        'Gold atomic monolayer shell thickness $\\Delta R \\approx 0.29\\text{ nm}$',
      ],
      steps: [
        'Outer shell volume for thin layer $\\Delta R \\ll R$: $V_{\\text{shell}} \\approx 4\\pi R^2\\Delta R$ (exact $\\frac{4}{3}\\pi[R^3 - (R-\\Delta R)^3]$).',
        'Approximate fraction of atoms sitting directly on the surface: $f_{\\text{surf}} \\approx 1 - (1 - \\Delta R/R)^3 \\approx 1 - (1 - 0.29/3.0)^3$.',
        'Evaluate: $1 - (0.9033)^3 = 1 - 0.7371 \\approx 0.263$ ($26.3\\%$ of ALL atoms sit exposed at the surface, vs $\\approx 0.00003\\%$ on a $6\\text{ mm}$ gold bead!).',
      ],
      answer: 'Roughly $26.3\\%$ of atoms in a $6\\text{ nm}$ particle occupy outer reactive surfaces.',
    },
    commonMistakes: [
      {
        slip: 'Saying nanotechnology simply miniaturizes identical bulk physics proportionally.',
        correction: 'Below $\\sim 100\\text{ nm}$, new rules dominate: gold melts hundreds of degrees cooler, copper turns brittle/strong differently, and quantum confinement shifts optical absorption.',
      },
      {
        slip: 'Confusing micrometer ($10^{-6}\\text{ m}$) microelectronics with nanometer ($10^{-9}\\text{ m}$) scale.',
        correction: 'One nanometer is $1000\\times$ smaller than a micrometer ($10\\text{ \\AA}$ across).',
      },
    ],
    examAnswerSkeleton: [
      'Define nanoscale ($1–100\\text{ nm}$) cleanly with conversion ($1\\text{ nm} = 10^{-9}\\text{ m} = 10\\text{ \\AA}$).',
      'Explain twin physical drivers: surface dominance + quantum confinement.',
      'Compare Top-Down (lithography, ball milling) vs Bottom-Up (sol-gel, CVD) methods with clean flowchart.',
    ],
    checkYourself: [
      {
        q: 'Which fabrication route dominates modern $3\\text{ nm}$ transistor processor chips—Top-Down or Bottom-Up?',
        a: 'Top-Down extreme-ultraviolet (EUV) photolithography and atomic-layer etching/deposition dominate IC fabrication.',
      },
      {
        q: 'Why can nanoscale silver dressings sterilize wounds far better than massive silver plates?',
        a: 'Immense surface-to-volume exposure floods bacteria with rapid silver-ion release at tiny silver mass.',
      },
    ],
  },

  'phy:4:9': {
    intuition:
      'Dice one $1\\text{ cm}$ sugar cube into quadrillions of $10\\text{ nm}$ dust specks: total weight and sugar volume never change by one microgram, yet freshly sliced exterior faces explode outward by a million times! Simultaneously, squeezing conduction electrons inside nanometer cages pushes discrete quantum-well rungs apart ($\\Delta E_g \\propto 1/R^2$), turning yellow bulk CdSe red, orange, green, or blue purely by shrinking particle diameter.',
    definition:
      'Nanomaterials diverge sharply from bulk solids due to surging Surface-Area-to-Volume ratio ($\\propto 1/L$), altered melting points/catalysis, enhanced mechanical strength (Hall–Petch), and quantum-confined bandgap widening ($\\Delta E_g \\propto 1/R^2$).',
    keyResults: [
      {
        formula: '$$\\frac{A}{V} = \\frac{6}{a} \\ (\\text{cube}), \\qquad \\frac{A}{V} = \\frac{3}{R} \\ (\\text{sphere}), \\qquad \\Delta E_g \\approx \\frac{\\hbar^2\\pi^2}{2\\mu R^2} \\propto \\frac{1}{R^2}$$',
        condition: 'Brus-model quantum confinement shift ($1/\\mu = 1/m_e^* + 1/m_h^*$) widens bandgap as particle radius $R$ shrinks below exciton Bohr radius.',
        units: '$A/V$ in $\\text{m}^{-1}$; $\\Delta E_g$ in $\\text{J}$ or $\\text{eV}$',
      },
    ],
    derivation: [
      'A cube of edge $a$ has area $6a^2$ and volume $a^3$, giving $A/V = 6/a$; subdividing $1\\text{ m}$ cube into $n^3$ sub-cubes of size $a = 1/n$ preserves total volume $1\\text{ m}^3$ while scaling total surface area by $n$.',
      'Because surface atoms carry missing chemical bonds ("dangling bonds"), high surface energy lowers nanoparticle melting temperature ($T_m$ drops sharply as $1/R$) and multiplies catalytic activity.',
      'Solving a 3D spherical quantum box of radius $R$ assigns zero-point electron confinement kinetic energy $\\hbar^2\\pi^2/(2m_e^* R^2)$ plus hole kinetic energy $\\hbar^2\\pi^2/(2m_h^* R^2)$.',
      'Thus effective bandgap shifts blue-ward: $E_g(\\text{nano}) = E_g(\\text{bulk}) + \\frac{\\hbar^2\\pi^2}{2\\mu R^2}$ (minus weak $1/R$ Coulomb attraction).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Total surface area amplification after subdividing a macro-cube into nanocubes',
        method: 'Total mass/volume stays fixed, so surface area multiplies by exact ratio $a_{\\text{initial}} / a_{\\text{nano}}$ (e.g. $1\\text{ cm} / 10\\text{ nm} = 10^6\\times$).',
      },
      {
        pattern: 'Optical color shift direction upon shrinking quantum dot size',
        method: 'Smaller radius $R$ widens $\\Delta E_g \\propto 1/R^2$, raising emitted photon energy $E_g$ and shifting glow toward shorter blue wavelengths!',
      },
    ],
    workedExample: {
      title: 'Surface-area amplification when subdividing a 1.0 cm cube into 10 nm cubes',
      given: [
        'Solid bulk metal cube edge $a_1 = 1.0\\text{ cm} = 10^{-2}\\text{ m}$',
        'Divided completely into uniform nanocubes of edge $a_2 = 10\\text{ nm} = 10^{-8}\\text{ m}$',
      ],
      steps: [
        'Initial surface-to-volume ratio: $(A/V)_1 = 6 / 10^{-2}\\text{ m} = 600\\text{ m}^{-1}$ (surface area $6.0 \\times 10^{-4}\\text{ m}^2$).',
        'Number of nanocubes fitting inside $1.0\\text{ cm}^3$: $N = (a_1 / a_2)^3 = (10^{-2} / 10^{-8})^3 = (10^6)^3 = 10^{18}\\text{ cubes}$.',
        'Final ratio: $(A/V)_2 = 6 / 10^{-8}\\text{ m} = 6.0 \\times 10^8\\text{ m}^{-1}$, boosting total exterior surface area across the exact same volume to $600\\text{ m}^2$ (area of a basketball court!).',
      ],
      answer: 'Surface-to-volume ratio jumps $10^6\\times$ (from $600\\text{ m}^{-1}$ to $6\\times 10^8\\text{ m}^{-1}$), creating $600\\text{ m}^2$ from one $1\\text{ cm}$ cube.',
    },
    commonMistakes: [
      {
        slip: 'Saying smaller nanoparticles glow *redder* because smaller implies less energy.',
        correction: 'Particle-in-a-box $E \\propto 1/R^2$ works inversely: **smaller** radius forces **higher** energy, pushing emission toward **blue** (larger dots look redder)!',
      },
      {
        slip: 'Assuming gold nanoparticles stay inert yellow like gold jewelry.',
        correction: 'Nanoscale gold ($\\sim 5–20\\text{ nm}$) melts hundreds of degrees cooler, shows vivid ruby-red plasmon absorption, and catalyzes CO oxidation cleanly.',
      },
    ],
    examAnswerSkeleton: [
      'Derive cube & sphere $A/V$ scaling ($6/a$ and $3/R$) showing massive interfacial expansion at constant mass.',
      'Explain **Quantum Confinement**: discrete energy rungs and $\\Delta E_g \\propto 1/R^2$ bandgap blue-shift.',
      'Contrast melting-point depression, superparamagnetism, optical plasmonics, and mechanical hardening against bulk.',
    ],
    checkYourself: [
      {
        q: 'Which glows blue under UV excitation—a $2\\text{ nm}$ CdSe quantum dot or a $6\\text{ nm}$ CdSe quantum dot?',
        a: 'The $2\\text{ nm}$ quantum dot glows blue because stronger spatial confinement drives its bandgap higher than the $6\\text{ nm}$ red-glowing dot.',
      },
      {
        q: 'Why does nanocrystalline gold melt near $\\sim 300^\\circ\\text{C}$ instead of bulk $1064^\\circ\\text{C}$?',
        a: 'High fraction of weakly coordinated surface atoms vibrates free at much lower thermal energy.',
      },
    ],
  },

  'phy:4:10': {
    intuition:
      'Think of classifying nano-objects strictly by how many spatial directions stay *free* ($> 100\\text{ nm}$) rather than trapped inside the $< 100\\text{ nm}$ quantum box! Lock all three dimensions inside $< 100\\text{ nm}$ so zero free directions remain and you get a **0D Quantum Dot**; stretch along one wire axis ($1$ free direction) for **1D Nanowires/CNTs**; flatten into an atomic sheet ($2$ free planes) for **2D Graphene**; stack all three $> 100\\text{ nm}$ (built from nano-grains) for **3D Nanocomposites**.',
    definition:
      'Nanomaterials classify by the number of unconfined macroscopic spatial axes into **0D** (Quantum Dots, all 3 axes $< 100\\text{ nm}$), **1D** (Nanowires/Nanotubes), **2D** (Graphene/Nanolayers), and **3D** (Bulk Nanostructures).',
    keyResults: [
      {
        formula: '$$0\\text{D}: d_{x,y,z} < 100\\text{ nm}, \\quad 1\\text{D}: d_{x,y} < 100\\text{ nm}, \\quad 2\\text{D}: d_z < 100\\text{ nm}, \\quad 3\\text{D}: \\text{all } d > 100\\text{ nm}$$',
        condition: 'Confinement count increases from $3$ axes in 0D ("artificial atoms") down to $2$ in 1D and $1$ in 2D, reshaping Electronic Density of States $g(E)$.',
        units: 'Dimension threshold: $100\\text{ nm}$',
      },
    ],
    derivation: [
      'Dimensionality counts *unconfined degrees of electron freedom*: $3\\text{D}$ bulk lets carriers glide along $x,y,z$ with smooth parabolic density of states $g(E) \\propto E^{1/2}$.',
      'Squeezing thickness $d_z < 100\\text{ nm}$ leaves $2$ free axes ($2\\text{D}$ Quantum Well / Graphene), creating flat staircase Density of States steps.',
      'Confining two cross-axes ($1\\text{D}$ Carbon Nanotube / ZnO Nanowire) restricts motion to one wire path, concentrating states into sharp $E^{-1/2}$ spikes.',
      'Trapping all three coordinates ($0\\text{D}$ Quantum Dot / $\\text{C}_{60}$ fullerene) collapses energy spectra into discrete atomic-like delta needles.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Classifying examples cleanly across 0D, 1D, 2D, and 3D',
        method: '0D = Quantum Dots, $\\text{C}_{60}$ buckyballs; 1D = SWCNT/MWCNT nanotubes, Si nanowires; 2D = Graphene sheet, $\\text{MoS}_2$ monolayer, thin quantum wells; 3D = nanostructured bulk alloys, dendrimers.',
      },
      {
        pattern: 'Matching Electronic Density of States $g(E)$ curves to dimensionality',
        method: '3D smooth $\\sqrt{E}$; 2D staircase plateaus; 1D sawtooth $1/\\sqrt{E}$ peaks; 0D discrete sharp delta spikes.',
      },
    ],
    workedExample: {
      title: 'Classifying Carbon allotropes and semiconductor structures by dimensionality',
      given: [
        'Structure A: $4\\text{ nm}$ spherical CdS crystal; Structure B: carbon tube of $2\\text{ nm}$ diameter and $5\\ \\mu\\text{m}$ length',
        'Structure C: single-atom-thick carbon sheet of width $1\\text{ mm} \\times 1\\text{ mm}$',
      ],
      steps: [
        'Structure A confines $x, y, z$ below $100\\text{ nm}$ ($4\\text{ nm}$ sphere) $\\implies$ **0D Quantum Dot** (0 unconfined macroscopic axes).',
        'Structure B stays nanometer-thin radially ($2\\text{ nm} < 100\\text{ nm}$) while stretching $5000\\text{ nm} > 100\\text{ nm}$ axially $\\implies$ **1D Carbon Nanotube** (1 free axis).',
        'Structure C stays $0.34\\text{ nm}$ thin out-of-plane while extending millimeters along $x$ and $y$ $\\implies$ **2D Graphene Nanosheet** (2 free axes).',
      ],
      answer: 'A is **0D** (all 3 confined), B is **1D** (2 confined, 1 extended), and C is **2D** (1 confined, 2 extended).',
    },
    commonMistakes: [
      {
        slip: 'Saying "0D" means an object literally has zero size or zero volume.',
        correction: 'Every real nanoparticle occupies 3D space—the number (0D/1D/2D) strictly counts how many dimensions *exceed* the $100\\text{ nm}$ nanoscale limit.',
      },
      {
        slip: 'Placing graphene inside 3D because visible flakes look macroscopically wide.',
        correction: 'One single $0.34\\text{ nm}$ atomic thickness along $z$ locks electrons out-of-plane, classifying graphene strictly as **2D**.',
      },
    ],
    examAnswerSkeleton: [
      'Define Pokropivny/Gleier classification rule (counting unconfined $>100\\text{ nm}$ axes: 0D, 1D, 2D, 3D).',
      'Give concrete structures and properties for each class (Dots, CNTs/Nanowires, Graphene/Wells, Nanocomposites).',
      'Sketch Electronic Density of States $g(E)$ evolution from parabolic 3D to discrete 0D delta lines.',
    ],
    checkYourself: [
      {
        q: 'Why is a Quantum Dot nicknamed an "artificial atom"?',
        a: 'Three-dimensional confinement quantizes electron energies into discrete sharp atom-like shells adjustable cleanly by changing crystal radius.',
      },
      {
        q: 'Contrast Single-Walled vs Multi-Walled Carbon Nanotubes (SWCNT vs MWCNT).',
        a: 'SWCNT rolls one graphene honeycomb sheet into a $1–2\\text{ nm}$ tube (metallic or semiconducting by chirality), whereas MWCNT nests multiple concentric tubes like Russian dolls.',
      },
    ],
  },
};
