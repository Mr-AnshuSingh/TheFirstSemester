import { TopicDepth } from '@/types/syllabus';

export const BEEE_UNIT3_DEPTH: Record<string, TopicDepth> = {
  'beee:3:0': {
    intuition:
      'Pure silicon shares all four valence electrons symmetrically across covalent bonds, creating tiny equal trickle populations of thermal electrons and empty bonding vacancies (holes). Slipping just one part per million of pentavalent Phosphorus injects billions of loose fifth electrons ($n$-type), whereas trivalent Boron introduces eager vacant seats ($p$-type)—letting engineers tune electrical conductivity across ten orders of magnitude cleanly.',
    definition:
      'Intrinsic semiconductors are pure crystals obeying $n = p = n_i$, while extrinsic doping adds Group-V donors ($n$-type) or Group-III acceptors ($p$-type) obeying mass-action equilibrium $n p = n_i^2$.',
    keyResults: [
      {
        formula: '$$n\\cdot p = n_i^2, \\qquad \\sigma = q(n\\mu_n + p\\mu_p), \\qquad n \\approx N_d \\ (n\\text{-type}) \\text{ or } p \\approx N_a \\ (p\\text{-type})$$',
        condition: 'Thermal equilibrium non-degenerate doping ($N_d, N_a \\gg n_i$); note overall net charge stays neutral ($n + N_a^- = p + N_d^+$).',
        units: '$n, p, n_i$ in $\\text{m}^{-3}$; $\\sigma$ in $\\text{S/m}$',
      },
    ],
    derivation: [
      'Breaking covalent bonds generates pairs at temperature-dependent rate $G(T)$, balanced in equilibrium by recombination rate $R = \\alpha_r n p$, fixing $n p = n_i^2$.',
      'Pentavalent donors (P, As, Sb) create shallow energy levels $\\sim 0.045\\text{ eV}$ beneath $E_C$, ionizing virtually $100\\%$ at $300\\text{ K}$ so $n \\approx N_d$ and $p = n_i^2/N_d \\ll n$.',
      'Trivalent acceptors (B, Ga, In) create levels $\\sim 0.045\\text{ eV}$ above $E_V$, releasing free valence holes $p \\approx N_a$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Minority concentration & doped resistivity $\\rho = 1/\\sigma$',
        method: 'Set majority equal to dopant ($p \\approx N_a$ or $n \\approx N_d$), compute minority via $n_i^2/N$, and evaluate $\\sigma \\approx q N \\mu_{\\text{majority}}$ in consistent SI meters.',
      },
    ],
    workedExample: {
      title: 'Minority density and conductivity of Boron-doped p-type Germanium',
      given: [
        'Pure Germanium intrinsic density $n_i = 2.4 \\times 10^{19}\\text{ m}^{-3}$ doped with acceptor $N_a = 1.2 \\times 10^{23}\\text{ m}^{-3}$',
        'Room-temperature mobilities $\\mu_p = 0.18\\text{ m}^2/(\\text{V}\\cdot\\text{s})$, $\\mu_n = 0.38\\text{ m}^2/(\\text{V}\\cdot\\text{s})$',
      ],
      steps: [
        'Because $N_a \\gg n_i$, majority hole density $p \\approx N_a = 1.2 \\times 10^{23}\\text{ m}^{-3}$.',
        'Minority electron density via mass action: $n = n_i^2 / N_a = (2.4 \\times 10^{19})^2 / (1.2 \\times 10^{23}) = 5.76 \\times 10^{38} / (1.2 \\times 10^{23}) = 4.8 \\times 10^{15}\\text{ m}^{-3}$.',
        'Since $p\\mu_p \\gg n\\mu_n$, total conductivity $\\sigma \\approx q p \\mu_p = 1.602 \\times 10^{-19} \\times 1.2 \\times 10^{23} \\times 0.18 \\approx 3460.3\\text{ S/m}$ ($\\rho \\approx 0.289\\ \\text{m}\\Omega\\cdot\\text{m}$).',
      ],
      answer: 'Majority $p = 1.2\\times 10^{23}\\text{ m}^{-3}$, minority $n = 4.8\\times 10^{15}\\text{ m}^{-3}$, conductivity $\\approx 3460\\text{ S/m}$.',
    },
    commonMistakes: [
      {
        slip: 'Claiming an $n$-type crystal holds negative static charge or a $p$-type holds positive charge.',
        correction: 'Doped wafers replace neutral lattice atoms with neutral impurity atoms—total electron count still equals total nuclear protons ($0$ net charge).',
      },
      {
        slip: 'Adding dopants increases *both* electrons and holes simultaneously.',
        correction: 'Higher majority density accelerates recombination, sharply *suppressing* minority carrier population ($n p = n_i^2$).',
      },
    ],
    examAnswerSkeleton: [
      'Contrast Intrinsic ($n = p = n_i$, negative temp coefficient) vs Extrinsic ($n$-type donor Group-V vs $p$-type acceptor Group-III).',
      'Quote Law of Mass Action $np = n_i^2$, neutrality $n + N_a^- = p + N_d^+$, and $\\sigma = q(n\\mu_n + p\\mu_p)$.',
    ],
    checkYourself: [
      {
        q: 'Why does Germanium show far larger leakage current than Silicon at identical room temperature?',
        a: 'Ge has a narrower bandgap ($0.67\\text{ eV}$ vs Si $1.12\\text{ eV}$), giving $n_i$ roughly $1500\\times$ higher at $300\\text{ K}$.',
      },
      {
        q: 'If intrinsic silicon warms up sharply, how does resistance move?',
        a: 'Resistance falls rapidly because $n_i(T)$ explodes exponentially upward across covalent bond breaking.',
      },
    ],
  },

  'beee:3:1': {
    intuition:
      'Fuse a hole-rich $p$-wafer cleanly against an electron-rich $n$-wafer in one continuous crystal: boundary electrons diffuse into $p$ and holes diffuse into $n$, immediately recombining and leaving behind bare motionless $+N_d^+$ and $-N_a^-$ atomic cores stripped of free carriers! That uncovered **Depletion Layer** creates a built-in electric fence ($V_0 \\approx 0.7\\text{ V}$ Si) stopping further majority migration automatically at equilibrium.',
    definition:
      'A $p$–$n$ junction diode joins adjacent $p$- and $n$-doped regions within a single crystal, forming a mobile-carrier-free space-charge depletion barrier of built-in voltage $V_0 = V_T\\ln(N_a N_d/n_i^2)$.',
    keyResults: [
      {
        formula: '$$V_0 = V_T \\ln\\!\\left(\\frac{N_a N_d}{n_i^2}\\right), \\qquad W = W_p + W_n = \\sqrt{\\frac{2\\varepsilon V_0}{q}\\left(\\frac{1}{N_a} + \\frac{1}{N_d}\\right)}$$',
        condition: 'Unbiased step junction at thermal voltage $V_T = kT/q \\approx 26\\text{ mV}$ at $300\\text{ K}$; depletion reaches deeper into the *more lightly doped* side ($N_a x_p = N_d x_n$).',
        units: '$V_0$ in $\\text{V}$; knee cut-in $V_\\gamma \\approx 0.7\\text{ V}$ (Si), $0.3\\text{ V}$ (Ge)',
      },
    ],
    derivation: [
      'Concentration gradient pushes electrons $n \\to p$ and holes $p \\to n$, exposing immobile $+qN_d$ ions on $n$ and $-qN_a$ ions on $p$ to create built-in opposing field $E_0$.',
      'At zero external bias, drift current equals diffusion current ($q n\\mu_n E + q D_n\\,dn/dx = 0$), integrating across the depletion boundary into built-in contact potential $V_0 = (k_B T/q)\\ln(N_a N_d/n_i^2)$.',
      'By overall charge equality $N_a W_p = N_d W_n$, heavy doping on one side concentrates depletion nearly $100\\%$ into the lightly doped side.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Built-in barrier voltage $V_0$ and depletion extension ratio $W_p/W_n$',
        method: 'Evaluate $V_0 = 0.026\\ln(N_a N_d/n_i^2)$ carefully in matching $\\text{cm}^{-3}$ or $\\text{m}^{-3}$, and note ratio $W_p/W_n = N_d/N_a$.',
      },
    ],
    workedExample: {
      title: 'Built-in contact potential and depletion width split in Silicon diode',
      given: [
        'Abrupt Silicon $p$–$n$ junction ($n_i = 1.5 \\times 10^{10}\\text{ cm}^{-3}$) with $N_a = 1.5 \\times 10^{17}\\text{ cm}^{-3}$ and $N_d = 1.5 \\times 10^{15}\\text{ cm}^{-3}$',
        'Room temperature thermal voltage $V_T = 26\\text{ mV} = 0.026\\text{ V}$',
      ],
      steps: [
        'Evaluate doping product ratio: $(N_a N_d) / n_i^2 = (1.5 \\times 10^{17} \\times 1.5 \\times 10^{15}) / (2.25 \\times 10^{20}) = 2.25 \\times 10^{32} / (2.25 \\times 10^{20}) = 1.0 \\times 10^{12}$.',
        'Built-in potential: $V_0 = 0.026\\text{ V} \\times \\ln(10^{12}) = 0.026 \\times 12\\ln(10) = 0.026 \\times 27.631 \\approx 0.718\\text{ V}$.',
        'Space-charge penetration ratio: $W_n / W_p = N_a / N_d = 100 / 1$ ($99\\%$ of depletion thickness extends into the lighter $n$-side).',
      ],
      answer: 'Built-in potential $V_0 \\approx 0.718\\text{ V}$; depletion width lies $100\\times$ deeper in the lighter $n$-region.',
    },
    commonMistakes: [
      {
        slip: 'Connecting a multimeter directly across an unpowered $p$–$n$ diode expecting to measure $+0.7\\text{ V}$ terminal EMF.',
        correction: 'Equal and opposite metal–semiconductor contact potentials at the diode end-leads cancel internal $V_0$ cleanly so open terminal voltage reads exact $0.00\\text{ V}$!',
      },
      {
        slip: 'Saying depletion region contains excess mobile charges.',
        correction: 'Its very name ("depletion") means *depleted of mobile electrons and holes*, holding purely fixed ionized crystal cores.',
      },
    ],
    examAnswerSkeleton: [
      'Explain diffusion vs drift formation of immobile space-charge depletion zone and built-in barrier $V_0$.',
      'Draw schematic symbol (Anode $p \\to$ Cathode $n$), doping diagram, and asymmetric $W_p vs W_n$ ions.',
      'Quote $V_0 = V_T\\ln(N_a N_d/n_i^2)$ and explain why open voltmeter reads zero.',
    ],
    checkYourself: [
      {
        q: 'In an asymmetrical $p^+$–$n$ step diode, which side carries almost the entire depletion layer?',
        a: 'The lightly doped $n$-side ($W_n = (N_a/N_d) W_p$), preventing premature breakdown and tailoring junction capacitance.',
      },
      {
        q: 'Does heating a diode slightly raise or lower its internal $V_0$ barrier?',
        a: 'Lowers it ($\\approx -2\\text{ mV}/^\\circ\\text{C}$) because $n_i^2$ inside $\\ln(N_a N_d / n_i^2)$ surges faster than linear $T$ in $V_T$.',
      },
    ],
  },

  'beee:3:2': {
    intuition:
      'Connecting battery $+$ to $p$-anode and $-$ to $n$-cathode (**Forward Bias**) pushes majority carriers directly inward, squashing the depletion fence thinner until voltages cross knee $V_\\gamma$ ($0.7\\text{ V}$ Si) and massive current surges exponentially! Flipping the battery backward (**Reverse Bias**) pulls majority carriers away from the junction, widening the barren depletion insulator until only tiny thermal minority leakage $I_0$ dribbles past.',
    definition:
      'Forward bias lowers the $p$–$n$ potential hill for exponential majority injection whereas reverse bias raises the barrier allowing minuscule saturation drift $I_0$, governed uniformly by Shockley’s diode equation.',
    keyResults: [
      {
        formula: '$$I = I_0\\left(e^{V / (\\eta V_T)} - 1\\right), \\qquad V_T = \\frac{k_B T}{q} \\approx 26\\text{ mV}\\ (300\\text{ K})$$',
        condition: 'Diode forward voltage $V > 0$ makes exponential dominate; reverse $V < -0.1\\text{ V}$ leaves steady $I \\approx -I_0$ until breakdown ($\\eta = 1$ Ge, $\\eta \\approx 1–2$ Si).',
        units: '$I$ in $\\text{A}$ (forward $\\text{mA}$, reverse $\\text{nA}/\\mu\\text{A}$)',
      },
    ],
    derivation: [
      'Applying forward voltage $+V$ reduces barrier height from $V_0$ down to $(V_0 - V)$, multiplying thermally energetic carriers able to surmount the lowered wall by Boltzmann factor $e^{V/(\\eta V_T)}$.',
      'Subtracting constant reverse drift leakage $-I_0$ gives Shockley’s law $I = I_0(e^{V/(\\eta V_T)} - 1)$.',
      'Differentiating yields small-signal dynamic forward resistance $r_d = \\frac{dV}{dI} \\approx \\frac{\\eta V_T}{I}$, shrinking from kilohms below knee down to just ohms at milliamp conduction.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating forward diode current from Shockley law & dynamic resistance $r_d$',
        method: 'Evaluate exponent $V/(\\eta V_T)$ carefully in matched Volts/mV; remember reverse $V < -4V_T$ drops $e^x < 0.02$ so $I \\approx -I_0$.',
      },
      {
        pattern: 'Piecewise linear diode circuit analysis (DC load resistor)',
        method: 'Assume conducting diode drops constant $0.7\\text{ V}$ (Si) or $0.3\\text{ V}$ (Ge) when forward driven above knee, verify $I > 0$; else treat as open switch ($I = 0$).',
      },
    ],
    workedExample: {
      title: 'Shockley diode forward current and dynamic resistance at 300 K',
      given: [
        'Silicon diode ($\\eta = 2$, $V_T = 26\\text{ mV}$) with reverse saturation leakage $I_0 = 5.0\\text{ nA}$',
        'Forward bias $V = +0.624\\text{ V}$ applied across diode',
      ],
      steps: [
        'Compute thermal exponent: $V / (\\eta V_T) = 0.624 / (2 \\times 0.026) = 0.624 / 0.052 = 12.0$.',
        'Evaluate Shockley exponential: $e^{12.0} \\approx 162{,}754.8$, so $I = 5.0 \\times 10^{-9} \\times (162{,}754.8 - 1) \\approx 8.138 \\times 10^{-4}\\text{ A} \\approx 0.814\\text{ mA}$.',
        'Dynamic AC junction resistance at this Q-point: $r_d = \\eta V_T / I = 0.052 / (8.138 \\times 10^{-4}) \\approx 63.9\\ \\Omega$.',
      ],
      answer: 'Forward diode current is $0.814\\text{ mA}$ with dynamic small-signal resistance $r_d \\approx 63.9\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Saying depletion capacitance shrinks under reverse bias without noticing its use as a Varactor!',
        correction: 'Wider reverse depletion $W$ *decreases* junction capacitance $C_j = \\varepsilon A / W$ cleanly with $-V$, forming electronic voltage-tuned Varactor capacitors.',
      },
      {
        slip: 'Neglecting diffusion capacitance $C_d$ in high-frequency forward switching.',
        correction: 'Stored minority charges lag sudden turn-off (reverse recovery time $t_{rr}$), slowing standard rectifier diodes above tens of kHz.',
      },
    ],
    examAnswerSkeleton: [
      'Draw Forward vs Reverse biasing battery polarity and barrier height / depletion-width change.',
      'Sketch complete $V$–$I$ curve highlighting knee voltage $V_\\gamma$, leakage $I_0$, and reverse breakdown.',
      'State Shockley’s equation $I = I_0(e^{V/(\\eta V_T)} - 1)$ and compare $C_j$ vs $C_d$.',
    ],
    checkYourself: [
      {
        q: 'Which junction capacitance dominates under Reverse bias vs Forward bias?',
        a: 'Space-charge transition capacitance ($C_j = \\varepsilon A/W$) dominates reverse bias; charge-storage diffusion capacitance ($C_d \\propto I$) dominates heavy forward bias.',
      },
      {
        q: 'What does an ideal Silicon diode behave as in DC approximation when $V_{\\text{source}} = 10\\text{ V}$ in series with $1\\text{ k}\\Omega$ forward?',
        a: 'A $0.7\\text{ V}$ constant drop, sending $(10 - 0.7)/1\\text{ k}\\Omega = 9.3\\text{ mA}$ forward.',
      },
    ],
  },

  'beee:3:3': {
    intuition:
      'Heating a diode pushes opposite swings: in forward bias, thermal energy helps carriers hop the barrier earlier (dropping forward knee voltage by $\\sim 2.5\\text{ mV}/^\\circ\\text{C}$), while in reverse bias thermal pair generation doubles reverse leakage $I_0$ roughly every $+10^\\circ\\text{C}$! Push reverse voltage even higher past the limit and either intense narrow-junction quantum **Zener** tunneling ($< 5\\text{ V}$) or colliding high-speed electron cascades (**Avalanche** $> 6\\text{ V}$) snap reverse current nearly vertical.',
    definition:
      'Semiconductor junctions exhibit exponential thermal leakage growth ($I_0$ doubles every $10^\\circ\\text{C}$), negative forward voltage drift ($-2.5\\text{ mV}/^\\circ\\text{C}$), and reversible reverse breakdown via Zener or Avalanche mechanisms.',
    keyResults: [
      {
        formula: '$$I_0(T_2) = I_0(T_1)\\cdot 2^{(T_2 - T_1)/10}, \\qquad \\frac{dV_F}{dT} \\approx -2.5\\text{ mV}/^\\circ\\text{C}$$',
        condition: 'Rule-of-thumb thermal drift at constant forward current $I_F$; explains both thermistor diode sensors and thermal runaway hazards.',
        units: 'Temperature $T$ in $^\\circ\\text{C}$ or $\\text{K}$',
      },
    ],
    derivation: [
      'Reverse saturation current scales roughly proportional to $n_i^2 \\propto e^{-E_g / (k_B T)}$; near $300\\text{ K}$ in Silicon ($1.12\\text{ eV}$), differentiating gives $\\sim +7\\%$ rise per $^\\circ\\text{C}$, compounding nicely to doubling ($1.072^{10} \\approx 2.0$) every $10^\\circ\\text{C}$ step.',
      'In **Zener breakdown** (heavy doping, razor-thin depletion $< 10\\text{ nm}$, electric field $> 10^8\\text{ V/m}$), valence electrons tunnel directly across the forbidden gap ($V_Z < 5\\text{ V}$, negative temperature coeff).',
      'In **Avalanche breakdown** (moderate doping, wider depletion, $V_{BR} > 6\\text{ V}$), accelerated minority electrons knock lattice electrons loose in multiplying impact cascades (positive temperature coeff because lattice phonon vibrations shorten free path as $T$ rises!).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing reverse saturation current $I_0$ after a temperature rise',
        method: 'Count $10^\\circ\\text{C}$ steps ($\\Delta T / 10$) carefully and scale $I_0(T_2) = I_0(T_1)\\cdot 2^{\\Delta T / 10}$.',
      },
      {
        pattern: 'Comparing Zener vs Avalanche physical mechanism and temperature sign',
        method: 'Zener ($< 5\\text{ V}$): heavy doping + quantum tunneling + negative $TC$; Avalanche ($> 6\\text{ V}$): light doping + impact ionization + positive $TC$; $5–6\\text{ V}$ cancels near zero $TC$!',
      },
    ],
    workedExample: {
      title: 'Reverse leakage current surge and forward knee shift after 40 C heating',
      given: [
        'Silicon diode has $I_0 = 25\\text{ nA}$ and forward drop $V_F = 0.72\\text{ V}$ at ambient $T_1 = 25^\\circ\\text{C}$',
        'Heated inside closed enclosure to $T_2 = 65^\\circ\\text{C}$ ($\\Delta T = +40^\\circ\\text{C}$, temperature drift $-2.5\\text{ mV}/^\\circ\\text{C}$)',
      ],
      steps: [
        'Number of $10^\\circ\\text{C}$ doubling steps: $(65 - 25) / 10 = 4$.',
        'Heated reverse saturation current: $I_0(65^\\circ\\text{C}) = 25\\text{ nA} \\times 2^4 = 25 \\times 16 = 400\\text{ nA} = 0.40\\ \\mu\\text{A}$.',
        'Forward knee drop shift: $\\Delta V_F = -2.5\\text{ mV}/^\\circ\\text{C} \\times 40^\\circ\\text{C} = -100\\text{ mV} = -0.10\\text{ V}$.',
        'New forward voltage at fixed current: $V_F(65^\\circ\\text{C}) = 0.72 - 0.10 = 0.62\\text{ V}$.',
      ],
      answer: 'Reverse leakage surges $16\\times$ to $400\\text{ nA}$ while forward drop falls to $0.62\\text{ V}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying reverse breakdown permanently burns out a Zener diode whenever it enters breakdown.',
        correction: 'Zener and avalanche breakdowns are completely *non-destructive and reversible* provided an external series resistor keeps power $V_Z I_Z$ below thermal rating!',
      },
      {
        slip: 'Attributing impact ionization to low-voltage ($3.3\\text{ V}$) Zener diodes.',
        correction: 'Carriers need $> 5\\text{ V}$ across mean free path to break Si bonds cleanly—below $5\\text{ V}$ strictly Zener quantum tunneling dominates.',
      },
    ],
    examAnswerSkeleton: [
      'State both temperature effects ($dV_F/dT \\approx -2.5\\text{ mV}/^\\circ\\text{C}$ and $I_0$ doubling every $10^\\circ\\text{C}$).',
      'Draw comparison table contrasting **Zener** vs **Avalanche** across doping, depletion width, breakdown voltage, mechanism, and temperature coefficient.',
      'Mention temperature-compensated $5.6\\text{ V}$ reference diodes where both coefficients cancel near zero.',
    ],
    checkYourself: [
      {
        q: 'Why does a $5.6\\text{ V}$ Zener diode show nearly zero voltage drift with temperature?',
        a: 'Around $5.6\\text{ V}$, negative Zener tunneling coefficient balances positive Avalanche lattice-scattering coefficient cleanly!',
      },
      {
        q: 'How can an ordinary forward diode act as a simple linear digital thermometer?',
        a: 'Driving constant $1\\text{ mA}$ forward current makes junction voltage fall smoothly at $\\approx -2\\text{ to }-2.5\\text{ mV}/^\\circ\\text{C}$ over $-50^\\circ\\text{C}$ to $+150^\\circ\\text{C}$.',
      },
    ],
  },

  'beee:3:4': {
    intuition:
      'Think of placing a single spring-loaded swing gate in front of an oscillating river: every positive forward surge pushes open cleanly to charge your bucket, while every negative surge slams the gate shut—dumping half the entire wave completely idle! That gives a cheap DC output of $V_m/\\pi \\approx 31.8\\%$ peak with heavy ripple ($\\gamma = 1.21$) and capped efficiency ($40.6\\%$).',
    definition:
      'A half-wave rectifier passes strictly one half-cycle of AC sinusoid through a single diode into load resistor $R_L$, yielding pulsating DC with peak inverse voltage $\\text{PIV} = V_m$ and ripple factor $\\gamma = 1.21$.',
    keyResults: [
      {
        formula: '$$V_{\\text{dc}} = \\frac{V_m}{\\pi} \\approx 0.318 V_m, \\qquad V_{\\text{rms}} = \\frac{V_m}{2}, \\qquad \\gamma = 1.21, \\qquad \\eta_{\\max} = 40.6\\%, \\qquad \\text{PIV} = V_m$$',
        condition: 'Ideal diode ($R_f = 0, V_\\gamma = 0$); with finite diode forward resistance $R_f$, $I_{\\text{dc}} = \\frac{I_m}{\\pi}$ where $I_m = \\frac{V_m}{R_f + R_L}$ and $\\eta = \\frac{40.6\\%}{1 + R_f/R_L}$.',
        units: 'Ripple freq $f_{\\text{out}} = f_{\\text{in}}$ ($50\\text{ Hz}$); $\\gamma, \\eta$ dimensionless',
      },
    ],
    derivation: [
      'Integrating positive sinusoidal pulse $V_m\\sin\\theta$ over complete cycle $2\\pi$: $V_{\\text{dc}} = \\frac{1}{2\\pi}\\int_0^\\pi V_m\\sin\\theta\\,d\\theta = \\frac{V_m}{2\\pi}[-\\cos\\pi + \\cos 0] = \\frac{V_m}{\\pi}$.',
      'Root-mean-square over $2\\pi$: $V_{\\text{rms}} = \\sqrt{\\frac{1}{2\\pi}\\int_0^\\pi V_m^2\\sin^2\\theta\\,d\\theta} = \\frac{V_m}{2}$.',
      'Rectification efficiency $\\eta = \\frac{P_{\\text{dc}}}{P_{\\text{ac}}} = \\frac{(V_m/\\pi)^2/R_L}{(V_m/2)^2/R_L} = \\frac{4}{\\pi^2} \\approx 0.4053$ ($40.6\\%$ ideal cap!).',
      'Ripple factor $\\gamma = \\sqrt{(V_{\\text{rms}}/V_{\\text{dc}})^2 - 1} = \\sqrt{(\\pi/2)^2 - 1} = \\sqrt{2.4674 - 1} \\approx 1.211$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $V_{\\text{dc}}, I_{\\text{dc}}, V_{\\text{rms}}, P_{\\text{dc}}, \\eta$, and PIV from secondary RMS voltage',
        method: 'First multiply transformer secondary RMS rating by $\\sqrt{2}$ to obtain peak $V_m$! Never confuse transformer $V_{\\text{rms,ac}}$ with peak $V_m$ or load $V_{\\text{rms,rectified}}$.',
      },
    ],
    workedExample: {
      title: 'DC output, load power, and efficiency of a 20 V rms half-wave rectifier',
      given: [
        'Transformer secondary delivers $V_{2,\\text{rms}} = 20.0\\text{ V}$ ($50\\text{ Hz}$) through ideal diode ($R_f = 0$) into $R_L = 500\\ \\Omega$',
      ],
      steps: [
        'Secondary AC peak voltage: $V_m = \\sqrt{2} \\times 20.0 \\approx 28.284\\text{ V}$ (also equals minimum diode **PIV rating** $= 28.3\\text{ V}$).',
        'DC average voltage: $V_{\\text{dc}} = V_m / \\pi = 28.284 / \\pi \\approx 9.003\\text{ V}$; DC load current $I_{\\text{dc}} = 9.003 / 500 \\approx 18.01\\text{ mA}$.',
        'Load RMS voltage: $V_{\\text{rms,load}} = V_m / 2 = 28.284 / 2 = 14.142\\text{ V}$.',
        'Check power & efficiency: $P_{\\text{dc}} = 9.003^2 / 500 = 0.1621\\text{ W}$; $P_{\\text{ac}} = 14.142^2 / 500 = 0.4000\\text{ W} \\implies \\eta = 0.1621/0.4000 = 40.53\\%$.',
      ],
      answer: '$V_{\\text{dc}} \\approx 9.00\\text{ V}$, $I_{\\text{dc}} \\approx 18.0\\text{ mA}$, $P_{\\text{dc}} = 162.1\\text{ mW}$, $\\eta = 40.5\\%$, $\\text{PIV} = 28.3\\text{ V}$.',
    },
    commonMistakes: [
      {
        slip: 'Inserting secondary RMS rating directly as $V_m$ into $V_m / \\pi$.',
        correction: 'Transformer specifications ALWAYS quote RMS AC—multiply by $\\sqrt{2}$ first to obtain peak $V_m$!',
      },
      {
        slip: 'Quoting half-wave output ripple frequency as $2f = 100\\text{ Hz}$.',
        correction: 'Only one pulse passes per AC period, keeping ripple frequency identical to mains ($f_r = f = 50\\text{ Hz}$).',
      },
    ],
    examAnswerSkeleton: [
      'Draw step-down transformer, single series diode, and $R_L$ with input/output waveforms.',
      'Derive $V_{\\text{dc}} = V_m/\\pi$, $V_{\\text{rms}} = V_m/2$, $\\eta_{\\max} = 40.6\\%$, and $\\gamma = 1.21$.',
      'State TUF ($0.287$), ripple freq $f$, $\\text{PIV} = V_m$, and transformer DC core saturation drawback.',
    ],
    checkYourself: [
      {
        q: 'Why does transformer utilization factor (TUF) stay poor ($0.287$) in half-wave rectifiers?',
        a: 'Unidirectional DC current flowing continuously through the secondary core partially magnetizes/saturates transformer iron and wastes alternate half-cycles.',
      },
      {
        q: 'If input frequency is $60\\text{ Hz}$, what is the fundamental ripple frequency across a half-wave load resistor?',
        a: '$60\\text{ Hz}$ (one pulse every $1/60\\text{ s}$).',
      },
    ],
  },

  'beee:3:5': {
    intuition:
      'Instead of letting the negative half-wave slam shut idle, route it right-side-up around the positive side using either two diodes anchored onto a center-tapped transformer or four diodes arranged like a clever one-way diamond **Bridge**: now twice as many pulses hit the load per second ($2f = 100\\text{ Hz}$), doubling DC voltage ($2V_m/\\pi$), doubling maximum efficiency ($81.2\\%$), and slashing ripple down to $0.482$!',
    definition:
      'Full-wave rectifiers invert both half-cycles into unidirectional pulses via a 2-diode center-tapped transformer ($\\text{PIV} = 2V_m$) or a 4-diode Bridge ($\\text{PIV} = V_m$, zero center-tap needed).',
    keyResults: [
      {
        formula: '$$V_{\\text{dc}} = \\frac{2V_m}{\\pi} \\approx 0.637 V_m, \\qquad V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}}, \\qquad \\gamma = 0.482, \\qquad \\eta_{\\max} = 81.2\\%$$',
        condition: 'Fundamental output ripple doubles to $2f$ ($100\\text{ Hz}$ on $50\\text{ Hz}$ mains); PIV equals **$2 V_m$** (Center-Tap) vs **$V_m$** (Bridge).',
        units: 'Volts ($\\text{V}$), dimensionless efficiency/ripple',
      },
    ],
    derivation: [
      'Both half-cycles deliver positive current in the exact same load direction, doubling average integral: $V_{\\text{dc}} = \\frac{1}{\\pi}\\int_0^\\pi V_m\\sin\\theta\\,d\\theta = \\frac{2V_m}{\\pi}$.',
      'Mean-square matches symmetric AC heating identically: $V_{\\text{rms}} = V_m / \\sqrt{2}$.',
      'Efficiency doubles to $\\eta = (2/\\pi)^2 / (1/2) = 8/\\pi^2 \\approx 0.8106$ ($\\approx 81.2\\%$ ideal); ripple drops to $\\sqrt{(\\pi / 2\\sqrt{2})^2 - 1} \\approx 0.482$.',
      'During positive half-cycle in Center-Tap, conducting diode puts $+V_m$ at top of load while bottom coil swings to $-V_m$, forcing non-conducting diode to withstand total $2 V_m$ inverse voltage (Bridge conducts two diodes in series so each reverse pair holds only $1 V_m$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Comparing Center-Tap vs Bridge (PIV, transformer rating, diode forward drops)',
        method: 'Center-tap uses half winding voltage per pulse (higher PIV $2V_m$, $1$ diode drop $0.7\\text{ V}$); Bridge uses simpler 2-wire secondary, half PIV ($V_m$), higher TUF ($0.812$), at cost of $2$ diode drops ($1.4\\text{ V}$).',
      },
    ],
    workedExample: {
      title: 'Center-tapped full-wave rectifier DC output and reverse PIV voltage',
      given: [
        'Center-tapped transformer rated $15\\text{ V}\\text{–}0\\text{–}15\\text{ V}$ RMS ($50\\text{ Hz}$), ideal diodes feeding $R_L = 200\\ \\Omega$',
      ],
      steps: [
        'Peak voltage per half-winding (center to either end): $V_m = \\sqrt{2} \\times 15.0 \\approx 21.213\\text{ V}$.',
        'DC output voltage: $V_{\\text{dc}} = 2 V_m / \\pi = (2 \\times 21.213) / \\pi \\approx 13.505\\text{ V}$.',
        'DC load current: $I_{\\text{dc}} = 13.505 / 200 \\approx 67.53\\text{ mA}$; output ripple frequency $f_{\\text{ripple}} = 2 \\times 50 = 100\\text{ Hz}$.',
        'Center-Tap Peak Inverse Voltage on off diode: $\\text{PIV} = 2 V_m = 42.43\\text{ V}$ (notice a Bridge for identical $15\\text{ V}$ requires only $\\text{PIV} = 21.2\\text{ V}$!).',
      ],
      answer: '$V_{\\text{dc}} \\approx 13.51\\text{ V}$, $I_{\\text{dc}} \\approx 67.5\\text{ mA}$, ripple $100\\text{ Hz}$, **Center-Tap PIV** $= 42.4\\text{ V}$.',
    },
    commonMistakes: [
      {
        slip: 'Stating Center-Tap full-wave PIV as $V_m$ instead of $2 V_m$.',
        correction: 'The non-conducting diode sits bridged across BOTH ends of the secondary coil ($+V_m$ to $-V_m$), seeing $2 V_m$ total!',
      },
      {
        slip: 'Forgetting to subtract TWO diode knee drops ($1.4\\text{ V}$ for Si) in low-voltage Bridge rectifiers.',
        correction: 'At any instant inside a Bridge rectifier, current flows through *two* series diodes, trimming $V_m$ down by $2 \\times 0.7\\text{ V} = 1.4\\text{ V}$ when $V_m$ is small.',
      },
    ],
    examAnswerSkeleton: [
      'Draw both Center-Tap (2 diodes) and Bridge (4 diodes, highlight active pairs in $+$ and $-$ halves) circuits.',
      'Derive $V_{\\text{dc}} = 2V_m/\\pi$, $V_{\\text{rms}} = V_m/\\sqrt{2}$, $\\eta = 81.2\\%$, $\\gamma = 0.482$.',
      'Tabulate HWR vs Center-Tap FWR vs Bridge FWR across diodes, PIV, TUF ($0.287, 0.693, 0.812$), and $f_{\\text{ripple}}$.',
    ],
    checkYourself: [
      {
        q: 'Why is the 4-diode Bridge strongly preferred in practical adapters even though it uses two extra diodes?',
        a: 'Diodes cost pennies compared to heavy copper center-tapped transformers, and Bridge cuts PIV in half while using the transformer core symmetrically ($\\text{TUF} = 0.812$).',
      },
      {
        q: 'What happens to a Bridge rectifier output if one single diode fails open-circuit?',
        a: 'The opposing half-cycle path breaks, quietly turning the circuit into a $50\\text{ Hz}$ half-wave rectifier with double ripple!',
      },
    ],
  },

  'beee:3:6': {
    intuition:
      'Raw rectifier pulses still plunge clear down to zero every cycle like flickering headlights. Place a bulky **Shunt Capacitor** across the load: during rising peaks, the capacitor drinks up charge rapidly, then as the rectified wave drops away, the diode slams shut and the capacitor gently feeds steady current to the load resistor until the next peak tops it back up—flattening noisy 48% hum into razor-smooth $< 1\%$ DC.',
    definition:
      'A rectifier filter smooths pulsating DC by exploiting frequency-selective storage in shunt capacitors ($X_C \\ll R_L$, blocking AC ripple) and series inductors ($X_L \\gg R_L$, opposing current surges).',
    keyResults: [
      {
        formula: '$$V_{r(\\text{p-p})} \\approx \\frac{I_{\\text{dc}}}{2 f C}, \\qquad V_{\\text{dc}} \\approx V_m - \\frac{I_{\\text{dc}}}{4 f C} = \\frac{V_m}{1 + \\frac{1}{4 f C R_L}}, \\qquad \\gamma_{\\text{FW}} \\approx \\frac{1}{4\\sqrt{3} f C R_L}$$',
        condition: 'Full-wave capacitor-input filter ($C$ in Farads, $f$ mains frequency, load $R_L C \\gg 1/(2f)$); double denominator factors ($2f, 4\\sqrt{3}f$ instead of $f, 2\\sqrt{3}f$) reflect halved ripple period $1/(2f)$.',
        units: '$V_r$ in Volts; $C$ in Farads (or $\\mu\\text{F}$)',
      },
    ],
    derivation: [
      'Assume capacitor charges smoothly up to peak $V_m$ and discharges nearly linearly across interval $T_r \\approx 1/(2f)$ (full-wave) at steady load current $I_{\\text{dc}}$.',
      'Peak-to-peak sawtooth ripple drop obeys $\\Delta Q = I_{\\text{dc}} T_r = C\\,V_{r(\\text{p-p})}$, solving immediately to $V_{r(\\text{p-p})} = I_{\\text{dc}} / (2 f C)$.',
      'Average sawtooth level sits halfway below peak crest: $V_{\\text{dc}} = V_m - V_{r(\\text{p-p})}/2 = V_m - I_{\\text{dc}}/(4fC)$.',
      'RMS value of a zero-mean triangle/sawtooth ripple equals peak-to-peak divided by $2\\sqrt{3}$ ($V_{r,\\text{rms}} = V_{r(\\text{p-p})}/2\\sqrt{3}$), yielding $\\gamma = V_{r,\\text{rms}}/V_{\\text{dc}} \\approx 1 / (4\\sqrt{3} f C R_L)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing filter $C$ for target ripple $\\gamma$ or peak-to-peak hum $V_{r(\\text{p-p})}$',
        method: 'Watch **Half-wave** ($2\\sqrt{3} f C R_L$) vs **Full-wave** ($4\\sqrt{3} f C R_L$) and always keep load current $I_{\\text{dc}} = V_{\\text{dc}}/R_L$ consistent!',
      },
      {
        pattern: 'Comparing Capacitor, Series Inductor, LC, and $\\pi$-Filter trade-offs',
        method: 'C-filter boosts DC voltage ($\\to V_m$) best for *light/high-$R_L$* loads; L-filter stabilizes high load current; $\\pi$-filter ($C$-$L$-$C$) combines high $V_{\\text{dc}}$ with ultra-low ripple.',
      },
    ],
    workedExample: {
      title: 'DC level and ripple factor of a 500 uF full-wave capacitor filter',
      given: [
        'Full-wave $50\\text{ Hz}$ bridge feeding $R_L = 1000\\ \\Omega$ with peak rectified crest $V_m = 24.0\\text{ V}$',
        'Shunt electrolytic filter capacitor $C = 500\\ \\mu\\text{F} = 5.0 \\times 10^{-4}\\text{ F}$',
      ],
      steps: [
        'Evaluate dimensionless time constant: $4 f R_L C = 4 \\times 50 \\times 1000 \\times 5.0 \\times 10^{-4} = 100$.',
        'Smoothed DC voltage: $V_{\\text{dc}} = V_m / (1 + \\frac{1}{4 f R_L C}) = 24.0 / (1 + 0.01) = 24.0 / 1.01 \\approx 23.76\\text{ V}$ ($I_{\\text{dc}} = 23.76\\text{ mA}$).',
        'Peak-to-peak sawtooth ripple: $V_{r(\\text{p-p})} = I_{\\text{dc}} / (2 f C) = 0.02376 / (2 \\times 50 \\times 5.0 \\times 10^{-4}) = 0.02376 / 0.05 = 0.475\\text{ V}$.',
        'Ripple factor: $\\gamma = 1 / (4\\sqrt{3} f C R_L) = 1 / (100\\sqrt{3}) \\approx 0.00577$ ($0.58\\%$—cut nearly $84\\times$ below unfiltered $0.482$!).',
      ],
      answer: '$V_{\\text{dc}} \\approx 23.76\\text{ V}$, peak-to-peak ripple $0.475\\text{ V}$, and ripple factor drops to $0.00577$ ($0.58\\%$).',
    },
    commonMistakes: [
      {
        slip: 'Raising filter capacitor $C$ toward infinite microfarads assuming zero downside.',
        correction: 'Huge capacitors shorten conduction interval into sharp brief spikes, blasting huge peak surge currents through transformer diodes and demanding larger surge-rated diodes (and bleeder resistors)!',
      },
      {
        slip: 'Ignoring PIV doubling inside a half-wave shunt capacitor filter.',
        correction: 'With $C$ holding $+V_m$ steady while transformer swings to $-V_m$, even a **half-wave** rectifier with $C$-filter sees **$2 V_m$ PIV**!',
      },
    ],
    examAnswerSkeleton: [
      'Explain why filters pass DC ($0\\text{ Hz}$) and attenuate AC ($f/2f$) using reactance contrast ($X_C \\propto 1/f, X_L \\propto f$).',
      'Draw Full-wave C-filter circuit, capacitor charge/discharge waveform, and linear sawtooth approximation.',
      'Derive $V_{\\text{dc}}, V_{r(\\text{p-p})}, \\gamma$, and compare C, L, LC, and CLC ($\\pi$) filters.',
    ],
    checkYourself: [
      {
        q: 'What happens to ripple percentage in a simple shunt C-filter if load current suddenly increases ($R_L$ drops)?',
        a: 'Capacitor drains faster between peaks, increasing ripple amplitude $\\gamma \\propto 1/R_L$ and sagging DC voltage downward.',
      },
      {
        q: 'Why does a capacitor-filtered half-wave rectifier double diode stress to $2 V_m$ PIV?',
        a: 'Charged capacitor anchors cathode at $+V_m$ while transformer secondary swings anode down to $-V_m$.',
      },
    ],
  },

  'beee:3:7': {
    intuition:
      'Unregulated transformer DC still rises and falls whenever grid voltage wobbles or circuit load changes. Drop a special **Zener Diode** backward across the load behind a series resistor $R_S$: whenever excess supply current threatens to raise load voltage above $V_Z$, the Zener quietly sinks every stray milliamp straight to ground—locking load voltage rock steady at $V_Z$ across wide input/load swings!',
    definition:
      'A Zener shunt voltage regulator exploits sharp reversible reverse breakdown to pin load voltage constant at $V_Z$ by absorbing excess supply current variations across series dropping resistor $R_S$.',
    keyResults: [
      {
        formula: '$$I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = I_Z + I_L, \\qquad I_L = \\frac{V_Z}{R_L}, \\qquad P_{Z,\\max} = V_Z I_{Z,\\max}$$',
        condition: 'Regulation holds ONLY while Zener stays strictly inside active breakdown window $I_{Z,\\min} \\le I_Z \\le I_{Z,\\max}$ AND Thevenin open voltage exceeds $V_Z$.',
        units: '$I$ in $\\text{mA}$, $P_Z$ in $\\text{mW}$, $R_S$ in $\\Omega$',
      },
    ],
    derivation: [
      'Before checking regulation, test open-Zener Thevenin load voltage: $V_{\\text{th}} = V_{\\text{in}} \\frac{R_L}{R_S + R_L}$.',
      'If $V_{\\text{th}} < V_Z$, the Zener stays cut off ($I_Z = 0$) and unregulated output simply sits at $V_{\\text{th}}$.',
      'Once $V_{\\text{th}} \\ge V_Z$, Zener conducts locking $V_L = V_Z$, fixing total current through $R_S$ at $I_S = (V_{\\text{in}} - V_Z)/R_S$, load current $I_L = V_Z/R_L$, and shunt leftover $I_Z = I_S - I_L$.',
      'Worst-case $R_S$ design limits max heat at $(V_{\\text{in,max}}, I_{L,\\min})$ and prevents dropout at $(V_{\\text{in,min}}, I_{L,\\max})$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Checking whether Zener regulates ($V_{\\text{th}}$ test) & computing $I_Z, P_Z$',
        method: 'ALWAYS verify $V_{\\text{in}} R_L / (R_S + R_L) \\ge V_Z$ first! Only then lock $V_L = V_Z$ and solve $I_Z = I_S - I_L$.',
      },
      {
        pattern: 'Allowable input $V_{\\text{in}}$ range or minimum safe $R_L$',
        method: 'Minimum $V_{\\text{in}}$ sets $I_Z = I_{Z,\\min}$ (or $0$); maximum $V_{\\text{in}}$ sets $I_Z = I_{Z,\\max} = P_{Z,\\max}/V_Z$.',
      },
    ],
    workedExample: {
      title: 'Zener shunt current, power, and minimum safe load resistance',
      given: [
        'Nominal $V_Z = 9.0\\text{ V}$ Zener ($P_{Z,\\max} = 450\\text{ mW}$, knee $I_{Z,\\min} = 2.0\\text{ mA}$) fed by $V_{\\text{in}} = 15.0\\text{ V}$ through $R_S = 150\\ \\Omega$',
        'Nominal load resistance $R_L = 450\\ \\Omega$',
      ],
      steps: [
        'Open-circuit Thevenin check: $V_{\\text{th}} = 15.0 \\times 450 / (150 + 450) = 15.0 \\times 0.75 = 11.25\\text{ V} > 9.0\\text{ V} \\implies$ **Zener is ON**!',
        'Fixed supply current through $R_S$: $I_S = (15.0 - 9.0) / 150 = 6.0 / 150 = 40.0\\text{ mA}$.',
        'Load current: $I_L = 9.0 / 450 = 20.0\\text{ mA}$; Zener shunts remainder $I_Z = 40.0 - 20.0 = 20.0\\text{ mA}$ ($P_Z = 9\\times 20\\text{ mA} = 180\\text{ mW} < 450\\text{ mW}$).',
        'Minimum regulated load $R_{L,\\min}$ occurs when $I_L$ drains down to $I_{Z,\\min}$: $I_{L,\\max} = 40 - 2 = 38\\text{ mA} \\implies R_{L,\\min} = 9.0 / 0.038 \\approx 236.8\\ \\Omega$.',
      ],
      answer: '$V_L = 9.0\\text{ V}$, $I_S = 40\\text{ mA}$, $I_L = 20\\text{ mA}$, $I_Z = 20\\text{ mA}$ ($180\\text{ mW}$), regulates cleanly down to $R_{L,\\min} \\approx 237\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Assuming $V_L = V_Z$ unconditionally without testing if $V_{\\text{th}} > V_Z$.',
        correction: 'If load $R_L$ gets too small (heavy current), voltage divider $V_{\\text{in}} R_L/(R_S+R_L)$ falls below $V_Z$ and the Zener drops completely out of regulation!',
      },
      {
        slip: 'Connecting Zener diode in series with the load or forward-biased instead of parallel reverse-biased.',
        correction: 'Shunt regulation places Zener cathode ($+$) directly across the positive load rail in parallel.',
      },
    ],
    examAnswerSkeleton: [
      'Draw Zener shunt schematic ($V_{\\text{in}} \\to R_S \\to [\\text{Zener} \\parallel R_L]$) noting reverse orientation.',
      'Explain Line Regulation (varying $V_{\\text{in}}$ absorbed by $I_Z$) and Load Regulation (varying $I_L$ compensated by $I_Z$).',
      'Show $V_{\\text{th}}$ test, $I_S = I_Z + I_L$, and safe power limit $I_{Z,\\max} = P_Z/V_Z$.',
    ],
    checkYourself: [
      {
        q: 'When load resistor $R_L$ is completely unplugged (open circuit), what happens inside a Zener regulator?',
        a: 'All supply current $I_S$ surges directly into the Zener ($I_Z = I_S$)—making no-load operation the hottest worst-case thermal check!',
      },
      {
        q: 'What if a Zener diode is accidentally soldered backward (forward-biased)?',
        a: 'It stops regulating at $V_Z$ and clamps load voltage down at $\\approx 0.7\\text{ V}$ like an ordinary silicon rectifier diode.',
      },
    ],
  },

  'beee:3:8': {
    intuition:
      'Think of a Bipolar Junction Transistor as two back-to-back junctions sharing one razor-thin central street called the **Base**: forward-bias the heavily packed **Emitter** doorstep so millions of carriers flood into the narrow Base, where $99\\%$ miss the few available opposite partners and shoot straight across into the waiting reverse-biased **Collector** waterfall! Controlling that tiny $1\\%$ Base exit stream effortlessly steers $100\\times$ larger Collector river flow.',
    definition:
      'NPN and PNP BJTs are current-controlled three-terminal devices using forward-biased Emitter–Base injection and reverse-biased Collector–Base sweep across an ultra-thin lightly doped Base for current amplification ($\\beta = I_C/I_B$).',
    keyResults: [
      {
        formula: '$$I_E = I_B + I_C, \\qquad I_C = \\alpha I_E + I_{CBO} = \\beta I_B + (1+\\beta)I_{CBO}, \\qquad \\beta = \\frac{\\alpha}{1 - \\alpha}$$',
        condition: 'Forward-active mode ($V_{BE} \\approx 0.7\\text{ V}$ Si, $V_{CB} > 0$ for NPN); typical $\\alpha \\in [0.95, 0.995]$, $\\beta \\in [20, 300]$.',
        units: 'Currents in $\\text{mA}/\\mu\\text{A}$; gains dimensionless',
      },
    ],
    derivation: [
      'KCL around the transistor package gives $I_E = I_C + I_B$ identically across every mode.',
      'In active mode, Emitter heavily doped ($n^{++}$) ensures Emitter injection efficiency $\\gamma \\approx 1$ while ultra-thin lightly doped $p$-Base guarantees transport factor $\\approx 0.99$, making $\\alpha = I_C/I_E < 1$.',
      'Substituting $I_C = \\alpha I_E$ gives $I_B = (1 - \\alpha)I_E$, linking $\\beta = I_C / I_B = \\alpha / (1 - \\alpha)$ and $\\alpha = \\beta / (1 + \\beta)$.',
      'Reverse leakage $I_{CEO} = (1 + \\beta)I_{CBO}$ reveals why common-emitter stages amplify leakage thermally along with signal!',
    ],
    standardProblemTypes: [
      {
        pattern: 'Solving $I_E, I_B, I_C, \\alpha, \\beta$, and thermal leakage $I_{CEO}$',
        method: 'Switch fluently via $\\beta = \\alpha/(1-\\alpha)$, remember $I_E$ is ALWAYS largest ($I_E = I_C + I_B$), and include $(1+\\beta)I_{CBO}$ if leakage is non-zero.',
      },
    ],
    workedExample: {
      title: 'Evaluating emitter current and amplified leakage in a practical NPN BJT',
      given: [
        'NPN transistor with DC common-base current gain $\\alpha = 0.99$ and CB reverse saturation leakage $I_{CBO} = 0.50\\ \\mu\\text{A}$',
        'Base current supplied is $I_B = 40.0\\ \\mu\\text{A}$',
      ],
      steps: [
        'Common-emitter gain: $\\beta = \\alpha / (1 - \\alpha) = 0.99 / 0.01 = 99$.',
        'Amplified CE leakage current: $I_{CEO} = (1 + \\beta) I_{CBO} = 100 \\times 0.50\\ \\mu\\text{A} = 50.0\\ \\mu\\text{A} = 0.050\\text{ mA}$.',
        'Total collector current: $I_C = \\beta I_B + I_{CEO} = (99 \\times 40.0\\ \\mu\\text{A}) + 50.0\\ \\mu\\text{A} = 3960 + 50 = 4010\\ \\mu\\text{A} = 4.01\\text{ mA}$.',
        'Emitter total current: $I_E = I_C + I_B = 4.01\\text{ mA} + 0.04\\text{ mA} = 4.05\\text{ mA}$.',
      ],
      answer: '$\\beta = 99$, leakage $I_{CEO} = 50\\ \\mu\\text{A}$, $I_C = 4.01\\text{ mA}$, $I_E = 4.05\\text{ mA}$.',
    },
    commonMistakes: [
      {
        slip: 'Drawing NPN and PNP arrow arrows backward.',
        correction: 'Mnemonic: the **Emitter arrow always points in positive current flow** — "**N**ot **P**ointing i**N**" (points *out* for NPN) vs "**P**oints i**N** **P**ermanently" (points *in* for PNP)!',
      },
      {
        slip: 'Confusing why the word "Bipolar" applies to BJTs.',
        correction: 'Current conduction inside BJTs simultaneously involves *both* carrier polarities (electrons and holes), unlike unipolar MOSFETs.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch NPN & PNP layer diagrams (Emitter $++$, thin Base light, wide Collector moderate) + circuit symbols.',
      'Explain active-bias mechanism ($EB$ forward, $CB$ reverse) and arrow convention.',
      'Derive $\\beta = \\alpha/(1-\\alpha)$ and $I_{CEO} = (1+\\beta)I_{CBO}$, comparing CB, CE, CC topologies.',
    ],
    checkYourself: [
      {
        q: 'Which terminal handles the widest silicon area inside a power BJT?',
        a: 'The Collector—absorbing almost full $V_{CE} I_C$ Joule heating across its reverse-biased space-charge drop.',
      },
      {
        q: 'Which BJT configuration is best suited as a high-input-impedance buffer ($A_v \\approx 1$)?',
        a: 'Common-Collector (Emitter Follower): near-unity voltage gain with zero phase flip, high $Z_{\\text{in}}$, and low $Z_{\\text{out}}$.',
      },
    ],
  },

  'beee:3:9': {
    intuition:
      'Think of Common-Emitter as the Swiss-Army workhorse of electronics: feed small AC millivolts onto the Base while emitter sits AC-grounded cleanly through a bypass capacitor—that tiny Base nudge swings collector current $\\beta$ times harder up and down load $R_C$, turning positive input crests into amplified *downward* troughs ($180^\\circ$ inverted!) because bigger collector drop steals voltage from $V_{CE} = V_{CC} - I_C R_C$.',
    definition:
      'The Common-Emitter (CE) amplifier couples input between Base and grounded Emitter while taking amplified, $180^\\circ$ phase-inverted output across Collector and Emitter with simultaneous voltage, current, and power gain.',
    keyResults: [
      {
        formula: '$$A_v = \\frac{v_{\\text{out}}}{v_{\\text{in}}} = -\\frac{\\beta R_{L,\\text{ac}}}{r_{\\text{in}}} = -g_m R_{L,\\text{ac}}, \\qquad A_i \\approx \\beta, \\qquad A_p = |A_v| A_i$$',
        condition: 'Small-signal active Q-point ($g_m = I_{CQ}/V_T$, $r_{\\text{in}} \\approx h_{ie} = \\beta/g_m$); load $R_{L,\\text{ac}} = R_C \\parallel R_L$; minus sign marks $180^\\circ$ inversion.',
        units: 'Dimensionless gains ($A_p\\text{ in dB} = 10\\log_{10} A_p$)',
      },
    ],
    derivation: [
      'Voltage-divider biasing ($R_1, R_2, R_E$) pins stable Q-point ($I_{CQ}, V_{CEQ}$) cleanly in the active center regardless of $\\beta$ variation.',
      'Input coupling capacitor $C_{\\text{in}}$ passes pure AC $v_b$ while blocking DC bias shift; emitter bypass $C_E$ shorts AC at Emitter to ground so full $v_b$ drops across $r_{\\pi} = \\beta V_T / I_{CQ}$.',
      'Small signal variation $i_b = v_{\\text{in}} / r_\\pi$ triggers collector AC swing $i_c = \\beta i_b = g_m v_{\\text{in}}$ pulled *out* of collector resistor $R_{L,\\text{ac}} = R_C \\parallel R_L$, yielding $v_{\\text{out}} = -i_c R_{L,\\text{ac}} = -g_m R_{L,\\text{ac}} v_{\\text{in}}$.',
      'Thus CE achieves BOTH high voltage gain ($A_v \\sim -100$) AND high current gain ($A_i \\sim \\beta$), maximizing power gain $A_p$ ($30–45\\text{ dB}$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'DC Q-point + small-signal voltage, current, and power gain calculation',
        method: 'Find $I_{CQ}$ first via voltage-divider DC analysis, get $g_m = I_{CQ}/25\\text{ mV}$, compute AC parallel load $R_C \\parallel R_L$, and solve $A_v = -g_m(R_C \\parallel R_L)$!',
      },
      {
        pattern: 'Checking clipping limits & Q-point midpoint placement',
        method: 'Symmetric unclipped swing requires setting quiescent $V_{CEQ} \\approx V_{CC}/2$ along DC load line $V_{CC} = V_{CE} + I_C(R_C + R_E)$.',
      },
    ],
    workedExample: {
      title: 'Small-signal voltage gain, power gain, and phase of a CE stage',
      given: [
        'CE silicon amplifier biased at $I_{CQ} = 2.5\\text{ mA}$ ($V_T = 25\\text{ mV}$), transistor $\\beta = 100$',
        'Collector resistor $R_C = 3.0\\text{ k}\\Omega$ coupled directly to external load $R_L = 6.0\\text{ k}\\Omega$ ($C_E$ bypasses $R_E$ cleanly)',
      ],
      steps: [
        'Transconductance: $g_m = I_{CQ} / V_T = 2.5\\text{ mA} / 25\\text{ mV} = 0.10\\text{ A/V}$ (equivalently $r_\\pi = \\beta / g_m = 100 / 0.10 = 1.0\\text{ k}\\Omega$).',
        'AC effective collector load: $R_{\\text{ac}} = R_C \\parallel R_L = (3.0 \\times 6.0) / (3.0 + 6.0) = 2.0\\text{ k}\\Omega$.',
        'Voltage gain: $A_v = -g_m R_{\\text{ac}} = -0.10 \\times 2000 = -200$ ($180^\\circ$ phase inverted!).',
        'Assuming negligible $R_1\\parallel R_2$ shunting, current gain $A_i \\approx \\beta (\\frac{R_C}{R_C + R_L}) = 100/3 \\approx 33.3$ (unloaded $100$), power gain $|A_p| = 200 \\times 33.33 = 6667$ ($\\approx 38.2\\text{ dB}$).',
      ],
      answer: '$g_m = 0.10\\text{ S}$, $r_\\pi = 1.0\\text{ k}\\Omega$, $A_v = -200$ ($180^\\circ$ flip), and loaded power gain $\\approx 6667$ ($38.2\\text{ dB}$).',
    },
    commonMistakes: [
      {
        slip: 'Leaving bypass capacitor $C_E$ out or ignoring external $R_L$ in $R_C \\parallel R_L$.',
        correction: 'Removing $C_E$ inserts unbypassed emitter degeneration $(1+\\beta)R_E$, dropping $|A_v|$ sharply down toward $-R_C/R_E$ (useful only if linearization trades gain cleanly)!',
      },
      {
        slip: 'Forgetting the negative sign (or $180^\\circ$ shift) in CE voltage gain.',
        correction: 'CE is the ONLY basic BJT configuration producing $180^\\circ$ output-to-input voltage phase inversion; CB and CC hold $0^\\circ$.',
      },
    ],
    examAnswerSkeleton: [
      'Draw full voltage-divider biased CE stage labeling $R_1, R_2, R_C, R_E, C_{\\text{in}}, C_{\\text{out}}, C_E$.',
      'Explain role of every resistor and capacitor + DC vs AC load lines.',
      'Derive $A_v = -\\beta R_{\\text{ac}}/r_{\\text{in}}$ and explain $180^\\circ$ phase inversion cleanly.',
    ],
    checkYourself: [
      {
        q: 'Why does connecting coupling capacitor $C_E$ dramatically jump AC voltage gain without altering DC Q-point?',
        a: 'Capacitors stay open-circuit to DC bias (preserving stable $R_E$ thermal feedback) while shorting AC emitter ground so zero AC voltage drops across $R_E$.',
      },
      {
        q: 'What distortion appears if Q-point $V_{CEQ}$ sits too close to cutoff ($V_{CC}$) vs saturation ($0.2\\text{ V}$)?',
        a: 'Too close to cutoff clips positive collector output peaks (negative base cycles); too close to saturation flattens negative output troughs.',
      },
    ],
  },

  'beee:3:10': {
    intuition:
      'Forget delicate linear midpoint biasing when driving motors, LEDs, or relays with digital $0/5\\text{ V}$ pins: jam the BJT hard between extreme walls! Drive $I_B = 0$ ($\\le 0.4\\text{ V}$) and the transistor locks **Cutoff (Open Switch)** dropping full $V_{CC}$ at zero current; flood base current well past $I_{C,\\text{sat}}/\\beta$ and it slams into **Saturation (Closed Switch)** collapsing $V_{CE}$ to $\\approx 0.2\\text{ V}$ so the transistor wastes minimal heat!',
    definition:
      'Operating a BJT as an electronic switch alternates cleanly between **Cut-off** (OFF: both junctions reverse/zero-biased, $I_C \\approx 0, V_{CE} = V_{CC}$) and **Saturation** (ON: both junctions forward-biased, $I_B \\ge I_{C,\\text{sat}}/\\beta$, $V_{CE} \\approx 0.2\\text{ V}$).',
    keyResults: [
      {
        formula: '$$\\text{OFF (Cut-off): } I_B = 0,\\ V_{CE} = V_{CC}; \\qquad \\text{ON (Saturation): } I_{C,\\text{sat}} = \\frac{V_{CC} - V_{CE,\\text{sat}}}{R_C},\\ I_B \\ge \\text{ODF}\\cdot\\frac{I_{C,\\text{sat}}}{\\beta_{\\min}}$$',
        condition: 'Use overdrive factor $\\text{ODF} \\approx 2–5$ guaranteeing full deep saturation despite temperature or unit-to-unit $\\beta$ spread ($V_{CE,\\text{sat}} \\approx 0.2\\text{ V}$, $V_{BE,\\text{sat}} \\approx 0.7\\text{ V}$).',
        units: '$I_B, I_C$ in $\\text{mA}$; $R_B, R_C$ in $\\Omega$',
      },
    ],
    derivation: [
      'Along DC load line $V_{CE} = V_{CC} - I_C R_C$, Cut-off sits at bottom-right intercept ($I_C = 0, V_{CE} = V_{CC} \\implies P_D = 0\\text{ W}$).',
      'As $V_{\\text{in}}$ rises above $0.7\\text{ V}$, $I_C = \\beta I_B$ climbs until collector drops to $V_{CE,\\text{sat}} \\approx 0.2\\text{ V}$ (Collector–Base junction turns forward-biased by $0.5\\text{ V}$!), locking ceiling load current at $I_{C,\\text{sat}} = (V_{CC} - 0.2)/R_C$.',
      'Choosing base resistor $R_B = (V_{\\text{ctrl}} - 0.7)/I_B$ with $I_B \\ge 2(I_{C,\\text{sat}}/\\beta_{\\min})$ keeps power loss tiny ($V_{CE,\\text{sat}} I_C \\approx 0.2\\,I_C$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Designing base resistor $R_B$ for digital logic driving relay/LED load',
        method: 'Calculate $I_{C,\\text{sat}} = (V_{CC} - V_{CE,\\text{sat}})/R_C$, divide by minimum $\\beta$, double for safe $2\\times$ overdrive, then find $R_B \\le (V_{\\text{logic}} - 0.7)/I_B$.',
      },
    ],
    workedExample: {
      title: 'Designing base drive resistance to saturate a 10 V relay switch',
      given: [
        'Relay coil load $R_C = 250\\ \\Omega$ powered by $V_{CC} = 10.0\\text{ V}$ switched via NPN ($V_{CE,\\text{sat}} = 0.2\\text{ V}$, $V_{BE} = 0.7\\text{ V}$, $\\beta_{\\min} = 50$)',
        'Microcontroller logic pin drives $+5.0\\text{ V}$ high; target $2\\times$ saturation overdrive factor',
      ],
      steps: [
        'Maximum relay coil current in ON state: $I_{C,\\text{sat}} = (10.0 - 0.2) / 250 = 9.8 / 250 = 39.2\\text{ mA}$.',
        'Threshold base current to reach saturation edge: $I_{B,\\min} = I_{C,\\text{sat}} / \\beta_{\\min} = 39.2\\text{ mA} / 50 = 0.784\\text{ mA}$.',
        'Apply $2\\times$ overdrive safety margin: $I_B = 2 \\times 0.784 = 1.568\\text{ mA}$.',
        'Maximum allowable base resistor: $R_{B,\\max} = (V_{\\text{logic}} - V_{BE}) / I_B = (5.0 - 0.7) / 0.001568 = 4.3 / 0.001568 \\approx 2742\\ \\Omega$ (select standard $2.2\\text{ k}\\Omega$!).',
      ],
      answer: '$I_{C,\\text{sat}} = 39.2\\text{ mA}$, $I_B = 1.57\\text{ mA}$ ($2\\times$ overdrive), use $R_B \\le 2.74\\text{ k}\\Omega$ (pick $2.2\\text{ k}\\Omega$).',
    },
    commonMistakes: [
      {
        slip: 'Applying $I_C = \\beta I_B$ even after $I_C$ hits saturation limit $(V_{CC} - 0.2)/R_C$.',
        correction: 'Once saturated, $\\beta$ equation ceases to hold—collector current stops climbing regardless of extra base drive, collapsing effective forced $\\beta = I_C/I_B < \\beta_{\\text{active}}$!',
      },
      {
        slip: 'Forgetting a flyback freewheeling diode across inductive relay or DC motor coils.',
        correction: 'Snapping switch current rapidly off generates lethal $-L\\,di/dt$ inductive spikes that punch through $V_{CEO}$ breakdown unless clamped across the coil.',
      },
    ],
    examAnswerSkeleton: [
      'Draw grounded-emitter BJT switch with $R_B$, $R_C$ load, flyback diode note, and DC load line showing Q-points **A (Cutoff)** and **B (Saturation)**.',
      'Explain why Active midpoint wastes massive heat ($V_{CC}^2 / 4R_C$) while Cutoff & Saturation dissipate tiny power.',
      'Derive saturation design inequality $I_B > I_{C,\\text{sat}}/\\beta_{\\min}$ cleanly.',
    ],
    checkYourself: [
      {
        q: 'Why does placing a transistor into deep saturation slow high-speed turn-off switching?',
        a: 'Excess base minority holes pile up across the collector junction ($t_s$ storage delay), requiring brief discharge before collector cuts off (why Schottky clamps speed up TTL logic!).',
      },
      {
        q: 'What is the logical NOT function built by wiring a saturated BJT switch with load $R_C$?',
        a: 'A basic RTL Inverter: $+5\\text{ V}$ in drives output low ($\\sim 0.2\\text{ V}$), $0\\text{ V}$ in cuts off leaving output high ($+V_{CC}$)!',
      },
    ],
  },
};
