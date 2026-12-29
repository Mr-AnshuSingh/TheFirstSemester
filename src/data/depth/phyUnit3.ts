import { TopicDepth } from '@/types/syllabus';

export const PHY_UNIT3_DEPTH: Record<string, TopicDepth> = {
  'phy:3:0': {
    intuition:
      'Classical thermodynamics treated glowing hot cavity light like smooth continuous ocean waves spreading equally over all wavelengths, accidentally predicting infinite blinding UV light from a warm oven (the ultraviolet catastrophe). Planck healed physics overnight by insisting oscillating wall charges absorb and radiate energy strictly in discrete packets $E = h\\nu$: high-frequency ultraviolet packets cost so much energy that warm ovens rarely afford even one, shutting down high-frequency emission smoothly.',
    definition:
      'Planck’s quantum hypothesis states that electromagnetic cavity oscillators exchange energy only in integer multiples $E = nh\\nu$, resolving blackbody spectra, the photoelectric threshold, and Compton’s photon-momentum shift.',
    keyResults: [
      {
        formula: '$$E = n h \\nu = n \\frac{hc}{\\lambda}, \\qquad u(\\lambda)\\,d\\lambda = \\frac{8\\pi h c}{\\lambda^5 (e^{hc / (\\lambda k_B T)} - 1)}\\,d\\lambda$$',
        condition: 'Planck radiation law ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$); reduces to Wien’s law at short $\\lambda$ and Rayleigh–Jeans at long $\\lambda$.',
        units: '$u(\\lambda)$ in $\\text{J}/(\\text{m}^3\\cdot\\text{m})$',
      },
      {
        formula: '$$K_{\\max} = h\\nu - \\Phi, \\qquad \\Delta\\lambda = \\lambda\' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\phi)$$',
        condition: 'Einstein photoelectric emission (threshold $\\nu_0 = \\Phi/h$) and Compton photon scattering off stationary electron ($\\lambda_c = h/(m_e c) = 0.02426\\text{ \\AA}$).',
        units: '$K_{\\max}, \\Phi$ in $\\text{J}$ or $\\text{eV}$; $\\Delta\\lambda$ in $\\text{\\AA}$',
      },
    ],
    derivation: [
      'Equipartition theorem assigned every standing wave mode thermal average energy $k_B T$, making spectral density $8\\pi k_B T / \\lambda^4$ diverge as $\\lambda \\to 0$.',
      'Discretizing harmonic mode energies as $\\varepsilon_n = n h\\nu$ replaces the continuous average integral by Boltzmann-weighted discrete summation $\\langle \\varepsilon \\rangle = h\\nu / (e^{h\\nu/k_B T} - 1)$.',
      'Multiplying state density $8\\pi/\\lambda^4$ by $hc/(\\lambda(e^{hc/\\lambda k_B T}-1))$ cancels the UV divergence exponentially whenever $hc/\\lambda \\gg k_B T$.',
      'Einstein proved these energy packets behave as real free particles ($E = h\\nu, p = h/\\lambda$) via immediate cutoff frequency in photoemission, and Compton verified elastic energy–momentum conservation during X-ray electron recoil.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Photon energy, momentum, and flux in monochromatic beams',
        method: 'Evaluate $E_{\\text{ph}} = hc/\\lambda$ in Joules, $p = h/\\lambda$, and photon rate $N/t = P / E_{\\text{ph}}$.',
      },
      {
        pattern: 'Photoelectric stopping potential & Compton wavelength shift',
        method: 'Match $e V_s = hc/\\lambda - \\Phi$ cleanly in $\\text{eV}$ ($hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$); evaluate $\\Delta\\lambda = 0.02426(1 - \\cos\\phi)\\text{ \\AA}$.',
      },
    ],
    workedExample: {
      title: 'Photon energy, momentum, and emission rate of a 2.0 W green beam',
      given: [
        'Green monochromatic laser power $P = 2.0\\text{ W}$, wavelength $\\lambda = 500\\text{ nm} = 5.0 \\times 10^{-7}\\text{ m}$',
        '$h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $c = 3.0 \\times 10^8\\text{ m/s}$, $e = 1.602 \\times 10^{-19}\\text{ C}$',
      ],
      steps: [
        'Photon frequency: $\\nu = c/\\lambda = (3.0 \\times 10^8) / (5.0 \\times 10^{-7}) = 6.0 \\times 10^{14}\\text{ Hz}$.',
        'Single photon energy: $E_{\\text{ph}} = h\\nu = 6.626 \\times 10^{-34} \\times 6.0 \\times 10^{14} = 3.9756 \\times 10^{-19}\\text{ J} \\approx 2.482\\text{ eV}$.',
        'Photon momentum: $p = h/\\lambda = 6.626 \\times 10^{-34} / (5.0 \\times 10^{-7}) = 1.3252 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$.',
        'Photons emitted per second: $\\dot{N} = P / E_{\\text{ph}} = 2.0 / (3.9756 \\times 10^{-19}) \\approx 5.03 \\times 10^{18}\\text{ photons/s}$.',
      ],
      answer: 'Each photon carries $3.976\\times 10^{-19}\\text{ J}$ ($2.48\\text{ eV}$) and $1.325\\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$, streaming at $5.03\\times 10^{18}\\text{ s}^{-1}$.',
    },
    commonMistakes: [
      {
        slip: 'Raising incident light brightness to overcome a sub-threshold frequency in photoemission.',
        correction: 'Doubling intensity only raises photon count per second—electrons never eject unless each single photon meets $h\\nu > \\Phi$.',
      },
      {
        slip: 'Applying $E = \\frac{1}{2}mv^2$ or rest mass to photons.',
        correction: 'Photons have zero rest mass ($m_0 = 0$) yet carry nonzero relativistic momentum $p = E/c = h/\\lambda$.',
      },
    ],
    examAnswerSkeleton: [
      'Explain Rayleigh–Jeans UV catastrophe and Planck’s discrete oscillator energy $E = nh\\nu$.',
      'State photoelectric equation ($K_{\\max} = h\\nu - \\Phi$) and Compton wavelength shift formula.',
      'Summarize why classical Maxwell wave theory failed to explain blackbody falloff and instantaneous photoemission.',
    ],
    checkYourself: [
      {
        q: 'At what scattering angle $\\phi$ does Compton wavelength shift $\\Delta\\lambda$ reach double $\\lambda_c$?',
        a: 'At $\\phi = 180^\\circ$ (direct backscatter), $1 - \\cos 180^\\circ = 2$, maximizing $\\Delta\\lambda_{\\max} = 2h/(m_e c) \\approx 0.0485\\text{ \\AA}$.',
      },
      {
        q: 'Why does Compton shift escape notice with visible green light?',
        a: 'A fixed shift $\\Delta\\lambda \\sim 0.024\\text{ \\AA}$ is huge relative to $1\\text{ \\AA}$ X-rays ($\\approx 2.4\\%$) yet negligible beside $5000\\text{ \\AA}$ visible light.',
      },
    ],
  },

  'phy:3:1': {
    intuition:
      'If weightless light waves secretly carry particle momentum $p = h/\\lambda$, de Broglie turned nature’s symmetry mirror around: any bowling ball, proton, or electron speeding along with momentum $p$ must simultaneously travel guided by an associated matter wave of wavelength $\\lambda = h/p$. Baseball wavelengths are too tiny to ever diffract around a bat, yet fast crystal-accelerated electrons match atomic lattice spacings cleanly—bouncing into interference rings just like X-rays!',
    definition:
      'De Broglie’s matter-wave hypothesis assigns wave-like wavelength $\\lambda = h/p$ to every moving material particle, uniting wave diffraction (Davisson–Germer / G. P. Thomson) with quantized atomic orbits.',
    keyResults: [
      {
        formula: '$$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}, \\qquad \\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$$',
        condition: 'Non-relativistic electron accelerated from rest through potential $V$ ($v \\ll c$; apply relativistic $K(K + 2m_0 c^2)$ when $V > 10\\text{ kV}$).',
        units: '$\\lambda$ in $\\text{m}$ or $\\text{\\AA}$; $V$ in Volts',
      },
      {
        formula: '$$v_p = \\frac{\\omega}{k} = \\frac{E}{p}, \\qquad v_g = \\frac{d\\omega}{dk} = \\frac{dE}{dp} = v_{\\text{particle}}$$',
        condition: 'Wave-packet group velocity $v_g$ equals physical particle speed $v$, whereas superluminal phase velocity $v_p = c^2/v$ transports no signal.',
        units: '$v_p, v_g$ in $\\text{m/s}$',
      },
    ],
    derivation: [
      'Equate Einstein photon energy $E = pc$ to Planck’s relation $E = h\\nu = hc/\\lambda$ to get photon momentum $p = h/\\lambda$.',
      'De Broglie postulated universality for particles of rest mass $m$: $\\lambda = h / (mv)$.',
      'Accelerating charge $q$ across DC potential difference $V$ grants kinetic energy $K = qV = p^2 / (2m)$, yielding $p = \\sqrt{2mqV}$ and $\\lambda = h / \\sqrt{2mqV}$.',
      'Inserting electron mass $m_e = 9.109\\times 10^{-31}\\text{ kg}$ and charge $e = 1.602\\times 10^{-19}\\text{ C}$ collapses constants into $\\lambda_e = 1.227 / \\sqrt{V}\\text{ nm} = 12.27 / \\sqrt{V}\\text{ \\AA}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Non-relativistic vs high-voltage electron $\\lambda$',
        method: 'Below $5\\text{ kV}$ use $12.27/\\sqrt{V}\\text{ \\AA}$; for relativistic MV electrons use $\\lambda = hc / \\sqrt{K(K + 2 m_0 c^2)}$ ($m_0 c^2 = 0.511\\text{ MeV}$).',
      },
      {
        pattern: 'Same-energy vs same-velocity particle comparison (proton vs electron / thermal neutron)',
        method: 'Notice $\\lambda \\propto 1/\\sqrt{m}$ at equal kinetic energy ($K = \\frac{3}{2}k_B T$ thermal neutrons use $\\lambda = h/\\sqrt{3mk_B T}$).',
      },
    ],
    workedExample: {
      title: 'De Broglie wavelength of electrons and protons across 225 V',
      given: [
        'Accelerating potential difference $V = 225\\text{ V}$',
        'Electron charge/mass shortcut $12.27/\\sqrt{V}\\text{ \\AA}$; proton mass $m_p = 1.673 \\times 10^{-27}\\text{ kg}$',
      ],
      steps: [
        'Electron wavelength: $\\lambda_e = 12.27 / \\sqrt{225} = 12.27 / 15 = 0.818\\text{ \\AA} = 0.0818\\text{ nm}$.',
        'Proton kinetic energy: $K = eV = 225 \\times 1.602 \\times 10^{-19} = 3.6045 \\times 10^{-17}\\text{ J}$.',
        'Proton momentum: $p_p = \\sqrt{2 m_p K} = \\sqrt{2 \\times 1.673 \\times 10^{-27} \\times 3.6045 \\times 10^{-17}} \\approx 3.473 \\times 10^{-22}\\text{ kg}\\cdot\\text{m/s}$.',
        'Proton wavelength: $\\lambda_p = h / p_p = 6.626 \\times 10^{-34} / (3.473 \\times 10^{-22}) \\approx 1.908 \\times 10^{-12}\\text{ m} = 0.0191\\text{ \\AA}$.',
      ],
      answer: 'At $225\\text{ V}$, electron $\\lambda_e = 0.818\\text{ \\AA}$ ($42.9\\times$ longer than proton $\\lambda_p = 0.0191\\text{ \\AA}$).',
    },
    commonMistakes: [
      {
        slip: 'Applying $12.27 / \\sqrt{V}\\text{ \\AA}$ directly to protons, alpha particles, or neutrons.',
        correction: '$12.27/\\sqrt{V}$ embeds $m_e$ and $e$ strictly for electrons; heavy particles must use full $h/\\sqrt{2mK}$.',
      },
      {
        slip: 'Claiming single-frequency phase waves carry electron energy faster than light ($v_p = c^2/v > c$).',
        correction: 'Particles form localized wave packets traveling at *group velocity* $v_g = d\\omega/dk = v < c$.',
      },
    ],
    examAnswerSkeleton: [
      'Derive $\\lambda = h/(mv) = h/\\sqrt{2mK}$ and specialize electron shortcut $12.27/\\sqrt{V}\\text{ \\AA}$.',
      'Cite Davisson–Germer nickel crystal electron diffraction confirming $2d\\sin\\theta = n\\lambda$.',
      'Contrast phase velocity $v_p$ vs particle group velocity $v_g = v$, and show Bohr quantization $2\\pi r = n\\lambda$.',
    ],
    checkYourself: [
      {
        q: 'How do matter waves reproduce Bohr’s angular momentum quantization $L = n\\hbar$ immediately?',
        a: 'Preventing destructive interference along a closed circular orbit demands perimeter $2\\pi r = n\\lambda = nh/p$, rearranging cleanly to $pr = n\\hbar$.',
      },
      {
        q: 'Why can an electron microscope see single viruses whereas optical microscopes fail?',
        a: 'Kilovolt electrons reach picometer wavelengths far smaller than $400\\text{ nm}$ violet light, pushing Rayleigh’s limit below atomic scales.',
      },
    ],
  },

  'phy:3:2': {
    intuition:
      'Think of trying to judge both the exact pitch AND exact timing of a sharp snare-drum snap: a crisp millisecond click pinpoints timing cleanly yet smears frequency everywhere across the spectrum, whereas a pure single-note violin drone fixes pitch tightly only by stretching smoothly over seconds! Because every quantum particle is a finite Fourier wave packet, squeezing its position spread $\\Delta x$ automatically widens its momentum wave-number spectrum $\\Delta p_x$.',
    definition:
      'Heisenberg’s uncertainty principle states that conjugate observables cannot both possess arbitrarily sharp distributions simultaneously: $\\Delta x\\,\\Delta p_x \\ge \\hbar/2$ and $\\Delta E\\,\\Delta t \\ge \\hbar/2$.',
    keyResults: [
      {
        formula: '$$\\Delta x \\cdot \\Delta p_x \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}, \\qquad \\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}, \\qquad \\Delta L_z \\cdot \\Delta\\phi \\ge \\frac{\\hbar}{2}$$',
        condition: 'Exact Gaussian wave-packet standard deviations hit equality $\\hbar/2$; order-of-magnitude estimates often write $\\Delta x\\,\\Delta p \\sim h$.',
        units: '$\\hbar = h/(2\\pi) = 1.0546 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$',
      },
    ],
    derivation: [
      'Model a localized electron as a continuous wave packet spanning spatial width $\\Delta x$ built from spatial frequencies spanning $\\Delta k$.',
      'Fourier bandwidth theorem proves a Gaussian envelope obeys exact reciprocal uncertainty $\\Delta x\\,\\Delta k = 1/2$ (and general shapes satisfy $\\Delta x\\,\\Delta k \\ge 1/2$).',
      'Substituting de Broglie momentum relation $p_x = \\hbar k$ ($\\implies \\Delta p_x = \\hbar\\,\\Delta k$) yields $\\Delta x\\,\\Delta p_x \\ge \\hbar/2$.',
      'Applying identical time–frequency Fourier duality ($\\Delta t\\,\\Delta\\omega \\ge 1/2$) alongside $E = \\hbar\\omega$ gives $\\Delta E\\,\\Delta t \\ge \\hbar/2$, setting natural atomic spectral linewidths.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Minimum kinetic energy / speed uncertainty in narrow confinement',
        method: 'Set $\\Delta p_x = \\hbar / (2\\Delta x)$ (or read carefully if problem says $\\sim \\hbar$), then find $\\Delta v = \\Delta p_x / m$ or minimum kinetic energy $K_{\\min} \\approx (\\Delta p)^2 / (2m)$.',
      },
      {
        pattern: 'Ruling out free electrons inside an atomic nucleus ($r \\sim 10^{-14}\\text{ m}$)',
        method: 'Compute $\\Delta p$ across nuclear diameter, convert relativistic $E \\approx pc$ to $\\sim 10–100\\text{ MeV}$, far exceeding observed $2–4\\text{ MeV}$ beta-decay energies.',
      },
    ],
    workedExample: {
      title: 'Minimum speed spread of an atomic-scale confined electron',
      given: [
        'Electron localized within position uncertainty $\\Delta x = 0.20\\text{ nm} = 2.0 \\times 10^{-10}\\text{ m}$',
        '$\\hbar = 1.0546 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, electron rest mass $m_e = 9.109 \\times 10^{-31}\\text{ kg}$',
      ],
      steps: [
        'Minimum momentum spread: $\\Delta p_{\\min} = \\hbar / (2\\Delta x) = 1.0546 \\times 10^{-34} / (2 \\times 2.0 \\times 10^{-10}) = 2.6365 \\times 10^{-25}\\text{ kg}\\cdot\\text{m/s}$.',
        'Convert to minimum velocity uncertainty: $\\Delta v_{\\min} = \\Delta p_{\\min} / m_e = 2.6365 \\times 10^{-25} / (9.109 \\times 10^{-31}) \\approx 2.894 \\times 10^5\\text{ m/s}$.',
        'Estimate associated confinement energy: $E_{\\min} \\approx (\\Delta p_{\\min})^2 / (2 m_e) \\approx 3.816 \\times 10^{-20}\\text{ J} \\approx 0.238\\text{ eV}$.',
      ],
      answer: 'Minimum momentum uncertainty is $2.64\\times 10^{-25}\\text{ kg}\\cdot\\text{m/s}$ ($\\Delta v \\ge 2.89\\times 10^5\\text{ m/s}$).',
    },
    commonMistakes: [
      {
        slip: 'Explaining uncertainty merely as clumsy laboratory voltmeter or microscope disturbance.',
        correction: 'Even with zero measurement flaws, conjugate quantum wave properties forbid a state from holding exact $x$ and $p_x$ simultaneously.',
      },
      {
        slip: 'Confusing $\\Delta x \\cdot \\Delta p_y$ (orthogonal axes) with $\\Delta x \\cdot \\Delta p_x$.',
        correction: 'Position $x$ and *y-axis* momentum $p_y$ commute completely ($[x, p_y] = 0$), allowing arbitrarily sharp joint specification.',
      },
    ],
    examAnswerSkeleton: [
      'State mathematical inequalities for $(x, p_x)$ and $(E, t)$ using $\\hbar/2$.',
      'Show wave-packet Fourier proof ($\\Delta x\\,\\Delta k \\ge 1/2 \\implies \\Delta x\\,\\Delta p \\ge \\hbar/2$).',
      'Include two physical consequences: non-existence of electrons in nucleus, ground-state stability of hydrogen atom / zero-point harmonic energy.',
    ],
    checkYourself: [
      {
        q: 'Why does an unstable excited atom with a $10^{-8}\\text{ s}$ lifetime emit light over a fuzzy frequency range rather than one infinite-sharp line?',
        a: 'Finite lifetime $\\Delta t$ imposes energy spread $\\Delta E \\ge \\hbar/(2\\Delta t)$, broadening natural emission linewidth $\\Delta\\nu \\sim 1/(4\\pi\\Delta t)$.',
      },
      {
        q: 'Why does a confined ground-state hydrogen electron never spiral inward and collapse onto the proton?',
        a: 'Compressing orbital radius $\\Delta x \\to 0$ drives zero-point kinetic energy $p^2/2m \\propto 1/r^2$ upward faster than $-1/r$ Coulomb attraction falls.',
      },
    ],
  },

  'phy:3:3': {
    intuition:
      'While Schrödinger’s wave function $\\psi(x,t)$ itself carries complex phase ripples invisible to any ruler, Max Born decoded its physical scorekeeper: squaring its magnitude $|\\psi(x,t)|^2$ tracks the spatial probability density of catching the particle inside slice $dx$. Because the particle must turn up *somewhere* along space, the integrated area beneath $|\\psi|^2$ must lock cleanly to $1$, requiring $\\psi$ to behave smoothly without breaks or infinite spikes.',
    definition:
      'The quantum state wave function $\\psi(\\vec{r},t)$ is a complex single-valued continuous probability amplitude whose squared modulus $|\\psi|^2 = \\psi^*\\psi$ specifies positional probability density.',
    keyResults: [
      {
        formula: '$$P(a \\le x \\le b) = \\int_a^b |\\psi(x,t)|^2\\,dx, \\qquad \\int_{-\\infty}^{+\\infty} \\psi^*\\psi\\,dx = 1$$',
        condition: 'Born probabilistic interpretation and normalization integral ($|\\psi|^2$ carries dimension $L^{-1}$ in 1D, $L^{-3}$ in 3D).',
        units: 'Probability dimensionless; $|\\psi|^2$ in $\\text{m}^{-1}$ (1D) or $\\text{m}^{-3}$ (3D)',
      },
      {
        formula: '$$\\langle A \\rangle = \\int_{-\\infty}^{+\\infty} \\psi^* \\hat{A} \\psi\\,dx, \\qquad \\int_{-\\infty}^{+\\infty} \\psi_m^* \\psi_n\\,dx = \\delta_{mn}$$',
        condition: 'Expectation value of Hermitian observable $\\hat{A}$ and orthonormality between distinct eigenstates.',
        units: 'Units of observable $A$',
      },
    ],
    derivation: [
      'A single-particle localized state requires total likelihood across all coordinates to equal unity: $\\int |\\psi|^2 dV = 1$, forcing square-integrability and $\\psi \\to 0$ as $|r| \\to \\infty$.',
      'Four admissibility axioms apply: $\\psi$ must remain finite everywhere (avoid infinite density), single-valued (unique prediction per point), continuous, and possess continuous first derivative $\\partial\\psi/\\partial x$ wherever potential $V$ has no infinite delta spikes.',
      'Given unnormalized trial function $\\phi(x)$ solving the linear wave equation, scaling $\\psi = N\\phi$ leaves solutions valid while setting normalization factor $N = (\\int |\\phi|^2 dx)^{-1/2}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Normalizing piecewise or sinusoidal wavefunctions & zone probabilities',
        method: 'Integrate $N^2 \\int |\\phi(x)|^2 dx = 1$ over domain to determine $N$, then compute $\\int_a^b |\\psi(x)|^2 dx$ inside requested interval.',
      },
      {
        pattern: 'Classifying admissible vs invalid trial $\\psi(x)$ functions',
        method: 'Reject functions that diverge anywhere on the interval (e.g., $\\tan x$, $e^{+x^2}$ over $(0,\\infty)$), stay multi-valued, or break continuity.',
      },
    ],
    workedExample: {
      title: 'Normalizing an interval wavefunction and finding left-quarter probability',
      given: [
        'Unnormalized trial state $\\phi(x) = A \\sin\\!\\left(\\frac{2\\pi x}{L}\\right)$ confined inside $0 \\le x \\le L$ (zero elsewhere)',
      ],
      steps: [
        'Enforce unit total probability: $\\int_0^L A^2 \\sin^2\\!\\left(\\frac{2\\pi x}{L}\\right) dx = 1$.',
        'Use identity $\\sin^2 u = \\frac{1}{2}(1 - \\cos 2u)$: $\\int_0^L \\sin^2(2\\pi x/L)\\,dx = L/2$, forcing $A^2 (L/2) = 1 \\implies A = \\sqrt{2/L}$.',
        'Probability in leftmost quarter $0 \\le x \\le L/4$: $P = \\frac{2}{L}\\int_0^{L/4} \\frac{1 - \\cos(4\\pi x/L)}{2}\\,dx = \\frac{1}{L}\\left[x - \\frac{L}{4\\pi}\\sin\\frac{4\\pi x}{L}\\right]_0^{L/4}$.',
        'Because $\\sin(\\pi) = 0$ at $L/4$, $P = (L/4)/L = 0.25$ ($25\\%$, covering one full half-loop of the second harmonic).',
      ],
      answer: 'Normalization constant $A = \\sqrt{2/L}$, and probability in $[0, L/4]$ is exact $0.25$ ($25\\%$).',
    },
    commonMistakes: [
      {
        slip: 'Computing probability as $\\int \\psi(x)\\,dx$ without squaring modulus $|\\psi|^2$.',
        correction: 'Positive and negative lobes of $\\psi$ carry amplitude, never probability; integrate $\\psi^*\\psi = |\\psi|^2 \\ge 0$ always.',
      },
      {
        slip: 'Forgetting complex conjugation ($\\psi^*$) when $\\psi$ contains $e^{i(kx - \\omega t)}$.',
        correction: 'Always use $\\psi^*\\psi$: for $\\psi = A e^{i\\theta}$, $|\\psi|^2 = A^2 e^{-i\\theta}e^{+i\\theta} = A^2$, whereas $\\psi^2$ stays complex!',
      },
    ],
    examAnswerSkeleton: [
      'State Born probability density interpretation ($P = |\\psi|^2 dV$) and contrast amplitude $\\psi$ vs density $|\\psi|^2$.',
      'Write normalization equation $\\int_{-\\infty}^{\\infty} |\\psi|^2 dV = 1$ and orthogonal completeness.',
      'List all four boundary requirements (finite, single-valued, continuous $\\psi$ and $\\nabla\\psi$).',
    ],
    checkYourself: [
      {
        q: 'Why must $\\partial\\psi/\\partial x$ remain continuous across finite potential steps, yet display a sharp kink at an infinite wall?',
        a: 'Integrating Schrödinger’s PDE shows jumps in $\\psi\'$ demand infinite $V(x)$; any finite barrier leaves first slope unbroken.',
      },
      {
        q: 'Is an unnormalized free plane wave $e^{i(kx - \\omega t)}$ physically square-integrable over all space?',
        a: 'No—constant magnitude everywhere makes $\\int_{-\\infty}^{\\infty} dx = \\infty$, so real particles form localized wave packets instead.',
      },
    ],
  },

  'phy:3:4': {
    intuition:
      'Think of Schrödinger’s wave equation as the quantum analog of Newton’s $F = ma$: instead of tracking trajectories $(x(t), p(t))$, it steps the probability wave $\\Psi(x,t)$ forward cleanly using differential momentum ($-i\\hbar\\nabla$) and total mechanical energy ($i\\hbar\\partial_t = \\hat{T} + \\hat{V}$). When potential $V(x)$ stays static in time, spatial shape and pure harmonic clock rotation factor apart cleanly into the stationary eigenvalue law $\\hat{H}\\psi = E\\psi$.',
    definition:
      'The Schrödinger wave equations govern non-relativistic matter-wave dynamics: the time-dependent PDE evolves $\\Psi(\\vec{r},t)$ via energy operator $i\\hbar\\partial_t$, separating into time-independent $\\hat{H}\\psi = E\\psi$ for static potentials.',
    keyResults: [
      {
        formula: '$$i\\hbar \\frac{\\partial\\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\nabla^2\\Psi + V(\\vec{r},t)\\Psi \\quad (\\text{TDSE})$$',
        condition: 'Quantum operators: momentum $\\hat{p} = -i\\hbar\\nabla$, energy $\\hat{E} = i\\hbar\\partial/\\partial t$, Hamiltonian $\\hat{H} = \\hat{p}^2/(2m) + V$.',
        units: 'Each term carries dimension $\\text{Energy} \\times \\Psi$',
      },
      {
        formula: '$$\\nabla^2\\psi + \\frac{2m}{\\hbar^2}(E - V(\\vec{r}))\\psi = 0 \\iff \\hat{H}\\psi = E\\psi \\quad (\\text{TISE})$$',
        condition: 'Separation $\\Psi(\\vec{r},t) = \\psi(\\vec{r})e^{-iEt/\\hbar}$ holds strictly when $V(\\vec{r})$ is independent of time $t$.',
        units: '$E$ = stationary energy eigenvalue',
      },
    ],
    derivation: [
      'Start from monochromatic complex plane wave $\\Psi(x,t) = A e^{i(kx - \\omega t)} = A e^{i(px - Et)/\\hbar}$.',
      'Differentiate wrt space twice: $\\frac{\\partial^2\\Psi}{\\partial x^2} = -\\frac{p^2}{\\hbar^2}\\Psi$, isolating kinetic energy operator $-\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2} = \\frac{p^2}{2m}\\Psi$.',
      'Differentiate wrt time once: $\\frac{\\partial\\Psi}{\\partial t} = -\\frac{iE}{\\hbar}\\Psi \\implies i\\hbar\\frac{\\partial\\Psi}{\\partial t} = E\\Psi$.',
      'Generalizing classical energy conservation $E = p^2/(2m) + V$ gives the linear time-dependent equation; for $V(x)$ independent of $t$, inserting $\\Psi = \\psi(x)\\phi(t)$ separates variables: $\\phi(t) = e^{-iEt/\\hbar}$ and stationary equation $\\hat{H}\\psi = E\\psi$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verifying an eigenfunction & extracting its energy eigenvalue $E$',
        method: 'Apply $\\hat{H} = -(\\hbar^2/2m)d^2/dx^2 + V(x)$ directly onto $\\psi(x)$ and pull out scalar multiple $E\\psi(x)$.',
      },
      {
        pattern: 'Time evolution of stationary state superposition',
        method: 'Expand $\\Psi(x,t) = c_1\\psi_1(x)e^{-iE_1 t/\\hbar} + c_2\\psi_2(x)e^{-iE_2 t/\\hbar}$; interference frequency beats at $(E_2 - E_1)/\\hbar$.',
      },
    ],
    workedExample: {
      title: 'Computing eigenenergy of a free-electron cosine wave via TISE',
      given: [
        'Free electron ($V = 0$) described by stationary mode $\\psi(x) = C \\cos(k x)$ with $k = 5.0 \\times 10^9\\text{ m}^{-1}$',
        '$\\hbar = 1.0546 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $m_e = 9.109 \\times 10^{-31}\\text{ kg}$',
      ],
      steps: [
        'Differentiate twice: $d\\psi/dx = -Ck\\sin(kx)$, $d^2\\psi/dx^2 = -Ck^2\\cos(kx) = -k^2\\psi(x)$.',
        'Insert into stationary equation: $-\\frac{\\hbar^2}{2m_e}(-k^2\\psi) = E\\psi \\implies E = \\frac{\\hbar^2 k^2}{2m_e}$.',
        'Substitute numbers: $E = [(1.0546 \\times 10^{-34})^2 (5.0 \\times 10^9)^2] / (2 \\times 9.109 \\times 10^{-31}) \\approx 2.7805 \\times 10^{-49} / (1.8218 \\times 10^{-30}) \\approx 1.526 \\times 10^{-19}\\text{ J}$.',
        'Express in electron-volts: $E = 1.526 \\times 10^{-19} / 1.602 \\times 10^{-19} \\approx 0.953\\text{ eV}$.',
      ],
      answer: '$\\psi(x) = C\\cos(kx)$ is an energy eigenstate with $E = \\hbar^2 k^2/(2m_e) \\approx 0.953\\text{ eV}$.',
    },
    commonMistakes: [
      {
        slip: 'Inserting variable potential $V(x,t)$ into the time-independent equation $\\hat{H}\\psi = E\\psi$.',
        correction: 'Separation of variables fails if $V$ fluctuates in time—only static $V(\\vec{r})$ supports stationary energy eigenstates.',
      },
      {
        slip: 'Using real $\\cos(kx - \\omega t)$ instead of complex $e^{i(kx - \\omega t)}$ inside TDSE.',
        correction: 'The first-order imaginary factor $i\\hbar\\partial_t$ couples real and imaginary components symmetrically—real cosines violate the complex equation.',
      },
    ],
    examAnswerSkeleton: [
      'Derive TDSE systematically from plane wave $\\Psi = A e^{i(px - Et)/\\hbar}$ and $E = p^2/2m + V$.',
      'Identify linear differential momentum ($-i\\hbar\\nabla$) and energy ($i\\hbar\\partial_t$) operators.',
      'Separate space and time ($\\Psi = \\psi(\\vec{r})e^{-iEt/\\hbar}$) to arrive cleanly at TISE $\\nabla^2\\psi + \\frac{2m}{\\hbar^2}(E-V)\\psi = 0$.',
    ],
    checkYourself: [
      {
        q: 'Why is the probability density $|\\Psi(\\vec{r},t)|^2$ completely independent of time for a single stationary state?',
        a: 'Because $|\\psi(\\vec{r})e^{-iEt/\\hbar}|^2 = |\\psi(\\vec{r})|^2 |e^{-iEt/\\hbar}|^2 = |\\psi(\\vec{r})|^2$, dropping all time dependence.',
      },
      {
        q: 'Does a stationary state with zero average momentum ($p_x$ symmetric) mean zero kinetic energy?',
        a: 'No—standing waves balance equal $+k$ and $-k$ components so $\\langle p \\rangle = 0$ while $\\langle p^2/2m \\rangle > 0$.',
      },
    ],
  },

  'phy:3:5': {
    intuition:
      'Trap a particle inside a rigid 1D canyon of width $L$ with impenetrable vertical walls: because it can never step past $x = 0$ or $x = L$, its matter wave gets pinned at zero on both edges just like a plucked violin string! That single double-clamping condition snaps allowed energies into discrete quadratic rungs $E_n \\propto n^2$ and bans zero energy completely—the particle must jiggle permanently even at absolute zero.',
    definition:
      'A particle in an infinite 1D square well ($V=0$ on $(0,L)$, $V=\\infty$ outside) permits strictly standing-wave eigenstates $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$ with discrete energies $E_n = n^2 h^2/(8mL^2)$.',
    keyResults: [
      {
        formula: '$$E_n = \\frac{n^2 h^2}{8 m L^2} = n^2 E_1, \\qquad \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right) \\quad (n = 1, 2, 3, \\dots)$$',
        condition: 'Rigid infinite potential walls at $x = 0$ and $x = L$; $n = 0$ forbidden since $\\psi \\equiv 0$ everywhere.',
        units: '$E_n$ in $\\text{J}$ or $\\text{eV}$; $\\psi_n$ in $\\text{m}^{-1/2}$',
      },
    ],
    derivation: [
      'Outside $0 < x < L$, infinite barrier forces $\\psi(x) = 0$; continuity requires $\\psi(0) = \\psi(L) = 0$.',
      'Inside $(0,L)$ ($V = 0$), stationary equation reads $d^2\\psi/dx^2 + k^2\\psi = 0$ with $k = \\sqrt{2mE}/\\hbar$, solving to $\\psi(x) = A\\sin(kx) + B\\cos(kx)$.',
      'Boundary $\\psi(0) = 0$ eliminates $B = 0$; boundary $\\psi(L) = A\\sin(kL) = 0$ forces $kL = n\\pi$ ($n = 1, 2, 3, \\dots$, excluding $n=0$ which collapses probability).',
      'Substituting $k = n\\pi/L$ into $E = \\hbar^2 k^2/(2m)$ yields quantized $E_n = n^2 h^2/(8mL^2)$, and unit normalization $\\int_0^L A^2\\sin^2(n\\pi x/L)\\,dx = 1$ sets $A = \\sqrt{2/L}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Ground state energy $E_1$, excited state $E_n$, and transition photons',
        method: 'Evaluate $E_1 = h^2/(8mL^2)$ first, scale higher levels strictly as $n^2 E_1$, and find emitted photon energy $\\Delta E = (n_2^2 - n_1^2)E_1$.',
      },
      {
        pattern: 'Nodes, antinodes, and symmetric-zone probability inside box',
        method: 'Notice $n$-th level has $n$ peaks and $(n - 1)$ interior nodes; integrate $(2/L)\\sin^2(n\\pi x/L)$ directly over requested $[x_1, x_2]$.',
      },
    ],
    workedExample: {
      title: 'Ground energy, first excited gap, and emission line in a 0.50 nm quantum well',
      given: [
        'Electron trapped in 1D infinite well of width $L = 0.50\\text{ nm} = 5.0 \\times 10^{-10}\\text{ m}$',
        '$h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $m_e = 9.109 \\times 10^{-31}\\text{ kg}$, $e = 1.602 \\times 10^{-19}\\text{ C}$',
      ],
      steps: [
        'Ground energy $E_1 = h^2 / (8 m_e L^2) = (6.626 \\times 10^{-34})^2 / [8 \\times 9.109 \\times 10^{-31} \\times (5.0 \\times 10^{-10})^2]$.',
        'Compute numerator $4.3904 \\times 10^{-67}$ divided by denominator $1.8218 \\times 10^{-48}$: $E_1 \\approx 2.410 \\times 10^{-19}\\text{ J} \\approx 1.504\\text{ eV}$.',
        'First excited energy ($n = 2$): $E_2 = 2^2 E_1 = 4 \\times 1.504 = 6.016\\text{ eV}$.',
        'Photon emitted during $n = 2 \\to 1$ transition: $\\Delta E = E_2 - E_1 = 4.512\\text{ eV}$, corresponding to UV wavelength $\\lambda \\approx 1240 / 4.512 \\approx 275\\text{ nm}$.',
      ],
      answer: '$E_1 \\approx 1.504\\text{ eV}$ (zero-point energy), $E_2 \\approx 6.016\\text{ eV}$, emitting $\\approx 275\\text{ nm}$ photon.',
    },
    commonMistakes: [
      {
        slip: 'Allowing $n = 0$ so minimum particle energy inside the box equals zero.',
        correction: 'If $n = 0$, $\\psi_0(x) = 0$ everywhere—meaning no particle exists inside the box; Heisenberg uncertainty forces zero-point energy $E_1 > 0$.',
      },
      {
        slip: 'Saying $E_2$ equals twice $E_1$ ($2E_1$).',
        correction: 'Energies grow quadratically as $n^2$, making $E_2 = 4 E_1$ and $E_3 = 9 E_1$.',
      },
    ],
    examAnswerSkeleton: [
      'Write infinite-well boundary conditions $\\psi(0) = \\psi(L) = 0$ and internal TISE ($V=0$).',
      'Solve general oscillatory solution, eliminate $\\cos$ term, impose $kL = n\\pi$, and justify excluding $n=0$.',
      'Normalize $\\int_0^L |\\psi_n|^2 dx = 1$ to get $\\sqrt{2/L}\\sin(n\\pi x/L)$ and derive $E_n = n^2 h^2/(8mL^2)$.',
      'Sketch $\\psi_1, \\psi_2, \\psi_3$ beside $|\\psi_1|^2, |\\psi_2|^2, |\\psi_3|^2$ highlighting classical-vs-quantum peaks.',
    ],
    checkYourself: [
      {
        q: 'Why do everyday macroscopic marbles inside a 1-meter box appear to hold continuous zero energy?',
        a: 'Macroscopic $m \\cdot L^2$ makes $E_1 \\sim 10^{-66}\\text{ J}$, tiny beyond any thermal or mechanical probe.',
      },
      {
        q: 'Where is a ground-state ($n=1$) particle most likely found vs least likely found inside $(0, L)$?',
        a: 'Most likely right at center $x = L/2$; least likely ($0$) touching the rigid walls ($n=2$ reverses center to a node!).',
      },
    ],
  },

  'phy:3:6': {
    intuition:
      'Throw a tennis ball slowly against a brick wall and classical physics guarantees $100\\%$ bounce-back every single try. An electron hitting a narrow microscopic voltage barrier, however, behaves like an optical evanescent tail inside air: its oscillating wave switches inside the barrier into an exponentially shrinking tail, and if the wall stays thin enough that the tail still ripples faintly on the far side, the electron emerges whole—quantum tunneling!',
    definition:
      'Quantum tunneling is the non-zero probability $T$ for a particle with energy $E < V_0$ to penetrate a finite potential barrier of width $a$ via evanescent wavefunction decay $e^{-\\kappa x}$.',
    keyResults: [
      {
        formula: '$$T \\approx \\frac{16 E(V_0 - E)}{V_0^2} e^{-2\\kappa a} \\approx e^{-2\\kappa a}, \\qquad \\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}$$',
        condition: 'Rectangular barrier height $V_0 > E$ and thickness $a$ in the thick-opaque limit $\\kappa a \\gg 1$; unitarity guarantees $T + R = 1$.',
        units: '$\\kappa$ in $\\text{m}^{-1}$; $T, R$ dimensionless ($0 \\le T \\le 1$)',
      },
    ],
    derivation: [
      'Split space into Region I ($x < 0, V = 0$), barrier Region II ($0 \\le x \\le a, V = V_0 > E$), and transmitted Region III ($x > a, V = 0$).',
      'Regions I & III hold oscillatory plane waves $e^{\\pm ikx}$ ($k = \\sqrt{2mE}/\\hbar$), whereas negative kinetic term inside II ($E - V_0 < 0$) yields real exponentials $\\psi_{\\text{II}}(x) = C e^{\\kappa x} + D e^{-\\kappa x}$ with $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$.',
      'Matching both $\\psi$ and $d\\psi/dx$ continuously at boundaries $x = 0$ and $x = a$ links incoming flux against outgoing flux $|F|^2 / |A|^2$.',
      'When $\\kappa a > 1$, hyperbolic term $\\sinh^2(\\kappa a) \\approx \\frac{1}{4} e^{2\\kappa a}$ dominates exact transmission $T^{-1} = 1 + \\frac{V_0^2}{4E(V_0 - E)}\\sinh^2(\\kappa a)$, simplifying smoothly to $T \\propto e^{-2\\kappa a}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Exponential tunneling probability & width sensitivity',
        method: 'Evaluate $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$ cleanly in $\\text{m}^{-1}$, double product $2\\kappa a$, and compute $T \\approx e^{-2\\kappa a}$ (or include prefactor $16E(V_0 - E)/V_0^2$ when requested).',
      },
      {
        pattern: 'STM (Scanning Tunneling Microscope) atomic resolution principle',
        method: 'Explain that a $0.1\\text{ nm}$ tip-sample vacuum gap shift alters $e^{-2\\kappa a}$ tunneling current by roughly a full order of magnitude ($10\\times$).',
      },
    ],
    workedExample: {
      title: 'Tunneling probability across a 0.40 nm barrier and sensitivity to doubling width',
      given: [
        'Electron kinetic energy $E = 2.0\\text{ eV}$ incident on rectangular barrier $V_0 = 6.0\\text{ eV}$ ($V_0 - E = 4.0\\text{ eV}$)',
        'Barrier thickness $a_1 = 0.40\\text{ nm} = 4.0 \\times 10^{-10}\\text{ m}$, tested also at $a_2 = 0.80\\text{ nm}$',
      ],
      steps: [
        'Barrier excess in Joules: $V_0 - E = 4.0 \\times 1.602 \\times 10^{-19} = 6.408 \\times 10^{-19}\\text{ J}$.',
        'Decay constant: $\\kappa = \\sqrt{2 \\times 9.109 \\times 10^{-31} \\times 6.408 \\times 10^{-19}} / (1.0546 \\times 10^{-34}) \\approx 1.0805 \\times 10^{-24} / 1.0546 \\times 10^{-34} \\approx 1.0246 \\times 10^{10}\\text{ m}^{-1}$.',
        'At $a_1 = 0.40\\text{ nm}$: $2\\kappa a_1 = 2 \\times 1.0246 \\times 10^{10} \\times 4.0 \\times 10^{-10} = 8.197 \\implies T_1 \\approx e^{-8.197} \\approx 2.75 \\times 10^{-4}$ (prefactor $16(2)(4)/36 \\approx 3.56$ gives exact $\\approx 9.8 \\times 10^{-4}$).',
        'Doubling barrier thickness to $a_2 = 0.80\\text{ nm}$ doubles exponent to $16.394$, collapsing $e^{-2\\kappa a_2} \\approx 7.59 \\times 10^{-8}$ ($3600\\times$ drop!).',
      ],
      answer: '$\\kappa \\approx 1.025\\times 10^{10}\\text{ m}^{-1}$; $e^{-2\\kappa a} \\approx 2.75\\times 10^{-4}$ at $0.40\\text{ nm}$ ($T \\approx 9.8\\times 10^{-4}$ with prefactor), plunging by $\\sim 3600\\times$ at $0.80\\text{ nm}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying an electron slows down or holds negative kinetic energy permanently inside the barrier.',
        correction: 'Inside the barrier the wavefunction does not oscillate—any direct measurement trying to catch the electron inside imparts $> V_0 - E$ uncertainty; emerging particles retain full incoming energy $E$.',
      },
      {
        slip: 'Neglecting the prefactor $16 E(V_0 - E)/V_0^2$ when high-precision transmission (not exponential scaling alone) is tested.',
        correction: 'Check whether the problem asks for full $T = [16 E(V_0-E)/V_0^2]e^{-2\\kappa a}$ or exponential scaling factor $e^{-2\\kappa a}$ alone.',
      },
    ],
    examAnswerSkeleton: [
      'Divide geometry into Regions I, II ($V_0 > E$), and III; write oscillatory vs real exponential solutions.',
      'Highlight continuity matching of $\\psi$ and $\\psi\'$ at $x=0$ and $x=a$, contrasting classical zero transmission.',
      'Quote $\\kappa = \\sqrt{2m(V_0-E)}/\\hbar$, $T \\approx [16E(V_0-E)/V_0^2]e^{-2\\kappa a}$, and $T + R = 1$.',
      'List applications: Alpha nuclear decay, Esaki tunnel diode, and Scanning Tunneling Microscope (STM).',
    ],
    checkYourself: [
      {
        q: 'Why do light particles like electrons tunnel millions of times more readily than protons across identical barriers?',
        a: 'Decay constant $\\kappa \\propto \\sqrt{m}$, so a $1836\\times$ heavier proton increases exponent $2\\kappa a$ by $\\sim 43\\times$, crushing $e^{-2\\kappa a}$.',
      },
      {
        q: 'What does $T + R = 1$ guarantee physically at any barrier?',
        a: 'Particle probability conservation: every incident particle either reflects ($R$) or transmits ($T$) without vanishing.',
      },
    ],
  },
};
