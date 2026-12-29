import { TopicDepth } from '@/types/syllabus';

export const PHY_UNIT1_DEPTH: Record<string, TopicDepth> = {
  'phy:1:0': {
    intuition:
      'Think of comparing a cheering stadium crowd versus an orchestra hitting one clean violin note in lockstep: both produce loud energy, yet only the synchronized violin maintains phase lock across an entire concert hall. Laser radiation differs from ordinary bulb glow across four pillars: extreme phase correlation (coherence), pinpoint spectral color (monochromaticity), minimal beam spreading (directionality), and towering focal irradiance.',
    definition:
      'Laser radiation achieves spatial and temporal coherence, narrow spectral line width, diffraction-limited angular spread, and exceptional brightness via stimulated optical amplification inside a resonant cavity.',
    keyResults: [
      {
        formula: '$$L_c = \\frac{c}{\\Delta\\nu} \\approx \\frac{\\lambda^2}{\\Delta\\lambda}, \\qquad \\tau_c = \\frac{1}{\\Delta\\nu}$$',
        condition: 'Coherence length $L_c$ and coherence time $\\tau_c$ across spectral width $\\Delta\\nu$ (or wavelength spread $\\Delta\\lambda$).',
        units: '$L_c$ in $\\text{m}$; $\\Delta\\nu$ in $\\text{Hz}$; $\\tau_c$ in $\\text{s}$',
      },
      {
        formula: '$$\\theta \\approx 1.22 \\frac{\\lambda}{d} \\quad (\\text{or } \\tfrac{2\\lambda}{\\pi w_0} \\text{ Gaussian waist}); \\qquad I_{\\text{focus}} \\sim \\frac{P}{\\pi (f\\theta/2)^2}$$',
        condition: 'Far-field angular divergence from output aperture $d$ explaining high focal intensity.',
        units: '$\\theta$ in $\\text{rad}$',
      },
    ],
    derivation: [
      'A continuous wave train of finite frequency bandwidth $\\Delta\\nu$ loses phase correlation once fastest and slowest Fourier components drift by half a cycle: $\\tau_c \\approx 1/\\Delta\\nu$.',
      'Multiplying coherence time by wave speed $c$ gives coherence length $L_c = c\\tau_c = c/\\Delta\\nu$.',
      'Differentiating $\\nu = c/\\lambda$ ignores minus sign to yield $|\\Delta\\nu| = (c/\\lambda^2)\\Delta\\lambda$; inserting this gives $L_c = \\lambda^2/\\Delta\\lambda$.',
      'Uniform phase across output diameter $d$ restricts spread solely to circular diffraction $\\theta \\approx 1.22\\lambda/d$, concentrating even modest milliwatts into tight focal spots.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Temporal coherence and bandwidth conversion',
        method: 'Convert between $\\Delta\\lambda$ and $\\Delta\\nu$ using $\\Delta\\nu = c\\Delta\\lambda/\\lambda^2$, then evaluate $L_c = c/\\Delta\\nu$.',
      },
      {
        pattern: 'Beam spot size across huge distances (Earth–Moon)',
        method: 'Multiply angular divergence $\\theta$ by propagation distance $D$ ($d_{\\text{spot}} = 2 D\\theta$ for full angular span or $D\\theta$ per convention stated).',
      },
    ],
    workedExample: {
      title: 'Coherence length and diffraction beam spread of a stabilized red laser',
      given: [
        'Red laser wavelength $\\lambda = 656\\text{ nm}$, narrow frequency linewidth $\\Delta\\nu = 1.5\\text{ MHz} = 1.5 \\times 10^6\\text{ Hz}$',
        'Exit aperture diameter $d = 2.0\\text{ mm} = 2.0 \\times 10^{-3}\\text{ m}$',
      ],
      steps: [
        'Evaluate coherence time: $\\tau_c = 1 / \\Delta\\nu = 1 / (1.5 \\times 10^6) \\approx 6.67 \\times 10^{-7}\\text{ s}$.',
        'Multiply by speed of light: coherence length $L_c = c\\tau_c = 3.0 \\times 10^8 / (1.5 \\times 10^6) = 200\\text{ m}$.',
        'Diffraction-limited angular divergence: $\\theta \\approx 1.22\\lambda / d = 1.22 \\times 6.56 \\times 10^{-7} / (2.0 \\times 10^{-3}) = 4.0016 \\times 10^{-4}\\text{ rad}$.',
      ],
      answer: 'Coherence length is $200\\text{ m}$ and diffraction divergence is $\\approx 4.00 \\times 10^{-4}\\text{ rad}$.',
    },
    commonMistakes: [
      {
        slip: 'Confusing temporal coherence with spatial coherence.',
        correction: 'Temporal coherence tracks phase memory along propagation ($L_c = c/\\Delta\\nu$); spatial coherence tracks phase uniformity sideways across the beam wavefront.',
      },
      {
        slip: 'Assuming laser intensity stays hazardous purely due to high total wattage.',
        correction: 'A tiny $1\\text{ mW}$ laser outshines a $100\\text{ W}$ bulb on the retina because low divergence focuses almost $100\\%$ of its power into a micron-sized spot.',
      },
    ],
    examAnswerSkeleton: [
      'List all four hallmarks: Directionality, Monochromaticity, Temporal/Spatial Coherence, High Brightness.',
      'Contrast spontaneous incoherent bulb wavelets against stimulated phase-locked laser photons.',
      'Quote $L_c = c/\\Delta\\nu = \\lambda^2/\\Delta\\lambda$ and beam spread $\\theta \\approx 1.22\\lambda/d$.',
    ],
    checkYourself: [
      {
        q: 'Why does a short coherence length foil holographic recording?',
        a: 'Reference and object path lengths must stay within $L_c$ across the 3D scene depth to preserve clear interference fringes.',
      },
      {
        q: 'Does passing a wider collimator aperture make a laser beam spread more or less?',
        a: 'Less—diffraction spread $\\theta \\propto \\lambda/d$ shrinks inversely as beam diameter $d$ widens.',
      },
    ],
  },

  'phy:1:1': {
    intuition:
      'Picture two terraces in an apartment building where electrons either hop upstairs by catching an exact energy photon (absorption), tumble downstairs at random moments emitting a random spark (spontaneous emission), or get nudged down by a passing resonant photon so both photons depart locked in step (stimulated emission). Balancing upward vs downward traffic inside an illuminated thermal box locked together three fundamental constants.',
    definition:
      'Einstein’s $A$ and $B$ coefficients quantify transition rates between two atomic energy states $E_1 < E_2$ via stimulated absorption ($B_{12}$), spontaneous emission ($A_{21}$), and stimulated emission ($B_{21}$).',
    keyResults: [
      {
        formula: '$$B_{12} = B_{21}, \\qquad \\frac{A_{21}}{B_{21}} = \\frac{8\\pi h \\nu^3}{c^3}$$',
        condition: 'Thermal equilibrium with blackbody energy density $\\rho(\\nu)$ and non-degenerate states ($g_1 = g_2$; if degenerate, $g_1 B_{12} = g_2 B_{21}$).',
        units: '$A_{21}$ in $\\text{s}^{-1}$; $B$ in $\\text{m}^3/(\\text{J}\\cdot\\text{s}^2)$',
      },
      {
        formula: '$$\\frac{R_{\\text{stim}}}{R_{\\text{spon}}} = \\frac{B_{21}\\,\\rho(\\nu)}{A_{21}} = \\frac{1}{e^{h\\nu / k_B T} - 1}$$',
        condition: 'Ratio inside thermal cavity at temperature $T$; shows stimulated emission stays negligible in visible optics at $300\\text{ K}$.',
        units: 'dimensionless rate ratio',
      },
    ],
    derivation: [
      'Consider $N_1$ lower-state and $N_2$ upper-state atoms bathed in isotropic radiation density $\\rho(\\nu)$ where $h\\nu = E_2 - E_1$.',
      'Upward absorption rate is $R_{12} = B_{12} N_1 \\rho(\\nu)$; downward total rate sums spontaneous and stimulated emissions: $R_{21} = [A_{21} + B_{21}\\rho(\\nu)] N_2$.',
      'In thermal equilibrium $R_{12} = R_{21}$, giving $\\rho(\\nu) = A_{21} / [B_{12}(N_1/N_2) - B_{21}]$.',
      'Insert Boltzmann ratio $N_1/N_2 = e^{h\\nu / k_B T}$: $\\rho(\\nu) = (A_{21}/B_{21}) / [(B_{12}/B_{21})e^{h\\nu/k_B T} - 1]$.',
      'Matching Planck’s blackbody law $\\rho(\\nu) = (8\\pi h\\nu^3/c^3) / (e^{h\\nu/k_B T} - 1)$ identically at all $T$ forces $B_{12} = B_{21}$ and $A_{21}/B_{21} = 8\\pi h\\nu^3/c^3$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Spontaneous vs stimulated ratio at temperature $T$',
        method: 'Evaluate $x = h\\nu / (k_B T) = hc / (\\lambda k_B T)$ first; compute $R_{\\text{spon}}/R_{\\text{stim}} = e^x - 1$.',
      },
      {
        pattern: 'Threshold temperature where stimulated equals spontaneous rate',
        method: 'Set $e^{h\\nu / k_B T} - 1 = 1 \\implies e^{h\\nu/k_B T} = 2 \\implies T = h\\nu / (k_B \\ln 2)$.',
      },
    ],
    workedExample: {
      title: 'Ratio of stimulated to spontaneous emission at IR telecom wavelength',
      given: [
        'Infrared transition at $\\lambda = 10.6\\ \\mu\\text{m}$ ($\\text{CO}_2$-band), thermal bath $T = 1000\\text{ K}$',
        'Constants: $hc / k_B = 1.4388 \\times 10^{-2}\\text{ m}\\cdot\\text{K}$ ($h = 6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $c = 3\\times 10^8\\text{ m/s}$, $k_B = 1.3806\\times 10^{-23}\\text{ J/K}$)',
      ],
      steps: [
        'Evaluate exponent $x = hc / (\\lambda k_B T) = (1.4388 \\times 10^{-2}) / (1.06 \\times 10^{-5} \\times 1000) \\approx 1.3574$.',
        'Compute ratio $R_{\\text{stim}} / R_{\\text{spon}} = 1 / (e^{1.3574} - 1)$.',
        'Evaluate $e^{1.3574} \\approx 3.886$, so $R_{\\text{stim}}/R_{\\text{spon}} = 1 / 2.886 \\approx 0.3465$ (spontaneous still exceeds stimulated by $2.89\\times$).',
      ],
      answer: 'At $10.6\\ \\mu\\text{m}$ and $1000\\text{ K}$, stimulated emission rate is $34.7\\%$ of the spontaneous emission rate.',
    },
    commonMistakes: [
      {
        slip: 'Omitting the spontaneous coefficient $A_{21}$ in the steady equilibrium balance equation.',
        correction: 'Without $A_{21}$, $\\rho(\\nu)$ collapses identically and cannot reproduce Planck’s blackbody spectrum.',
      },
      {
        slip: 'Forgetting the $\\nu^3$ scaling in $A_{21}/B_{21} = 8\\pi h\\nu^3/c^3$.',
        correction: 'Because $A \\propto \\nu^3 B$, ultraviolet and X-ray lasers demand violently stronger pumping than microwave masers.',
      },
    ],
    examAnswerSkeleton: [
      'Define all three optical processes with clear level-arrow diagrams.',
      'Write rate expressions using $A_{21}, B_{12}, B_{21}$ and equate upward/downward fluxes.',
      'Substitute Boltzmann’s ratio $N_1/N_2 = e^{h\\nu/k_B T}$ and match term-by-term with Planck’s law.',
      'Conclude why optical amplification demands $N_2 > N_1$ and huge $\\rho(\\nu)$ inside a resonator.',
    ],
    checkYourself: [
      {
        q: 'Why can stimulated emission yield coherent light even when $A_{21} \\gg B_{21}$?',
        a: 'Laser mirrors build enormous photon density $\\rho(\\nu)$ inside the cavity specifically at one axial mode, boosting $B_{21}\\rho(\\nu)$ vastly above random $A_{21}$.',
      },
      {
        q: 'Why was the microwave maser easier to build earlier than an X-ray laser?',
        a: 'Lower frequency $\\nu$ drops spontaneous loss fraction $A_{21}/B_{21} \\propto \\nu^3$ by many orders of magnitude.',
      },
    ],
  },

  'phy:1:2': {
    intuition:
      'In normal thermal rest, crowds jam the ground floor and only a stray few climb upstairs—so passing photons get gobbled up faster than they multiply. To turn matter into an optical amplifier instead of an absorber, a pump must hoist more atoms into a long-lived upper mezzanine (metastable state) than remain below, creating a temporary top-heavy crowd waiting to avalanche downward in unison.',
    definition:
      'Population inversion is the non-equilibrium condition $N_2 > N_1$ where higher-level occupancy exceeds lower-level occupancy, achieved by external pumping into a metastable state.',
    keyResults: [
      {
        formula: '$$\\frac{N_2}{N_1} = \\frac{g_2}{g_1} e^{-(E_2 - E_1)/(k_B T)} > 1 \\implies T_{\\text{eff}} < 0$$',
        condition: 'Effective "negative temperature" notation describing inverted non-equilibrium state; net gain requires $N_2 - (g_2/g_1)N_1 > 0$.',
        units: '$N_1, N_2$ in $\\text{m}^{-3}$',
      },
      {
        formula: '$$\\text{Metastable lifetime } \\tau_{\\text{meta}} \\sim 10^{-3}\\text{ s} \\gg \\tau_{\\text{ordinary}} \\sim 10^{-8}\\text{ s}$$',
        condition: 'Three-level requires pumping $> 50\\%$ of ground atoms; four-level starts with empty lower laser level ($N_1 \\approx 0$), lowering pump threshold.',
        units: 'lifetime $\\tau$ in seconds',
      },
    ],
    derivation: [
      'Net gain rate across an active slice goes as $d\\rho/dt \\propto B_{21}\\rho(\\nu)(N_2 - N_1)$ (non-degenerate levels).',
      'At thermal balance $N_2 = N_1 e^{-h\\nu/k_B T} < N_1$, forcing attenuation (Beer–Lambert absorption) rather than gain.',
      'In a two-level system illuminated optically ($B_{12} = B_{21}$), once $N_2$ reaches $50\\%$, upward absorption and downward stimulated emission equalize—proving two-level optical pumping can never exceed $N_2 = N_1$.',
      'Introducing a fast-decay upper pump band feeding a long-lived metastable reservoir ($\\tau \\sim \\text{ms}$) accumulates $N_2 > N_1$ continuously; placing the lower laser level cleanly above thermal ground level (four-level scheme) guarantees instant inversion with low threshold energy.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Boltzmann population ratio $N_2/N_1$ at room or furnace temperature',
        method: 'Evaluate $\\Delta E / (k_B T)$ accurately; verify $N_2/N_1 \\ll 1$ across visible photon gaps at ambient $T$.',
      },
      {
        pattern: 'Compare three-level vs four-level pump power demand',
        method: 'Explain quantitatively why lifting $< 5\\%$ of atoms beats ground population in a 4-level laser whereas $> 50\\%$ must move in a 3-level laser.',
      },
    ],
    workedExample: {
      title: 'Thermal equilibrium population ratio for red optical levels at 300 K',
      given: [
        'Atomic red transition $\\lambda = 650\\text{ nm}$ ($\\Delta E = hc/\\lambda$)',
        'Room temperature $T = 300\\text{ K}$ ($k_B T = 0.02585\\text{ eV}$)',
      ],
      steps: [
        'Photon transition gap: $\\Delta E = 1240\\text{ eV}\\cdot\\text{nm} / 650\\text{ nm} \\approx 1.908\\text{ eV}$.',
        'Dimensionless exponent: $\\Delta E / (k_B T) = 1.908 / 0.02585 \\approx 73.81$.',
        'Thermal ratio: $N_2 / N_1 = e^{-73.81} \\approx 8.8 \\times 10^{-33}$—practically zero upper-level occupation without external pumping.',
      ],
      answer: '$N_2/N_1 \\approx 8.8 \\times 10^{-33}$ at $300\\text{ K}$, proving external pumping is essential for inversion.',
    },
    commonMistakes: [
      {
        slip: 'Saying population inversion can be pumped optically using only two energy levels.',
        correction: 'Optical excitation across two levels saturates at $N_2 = N_1$ (infinite $T$) and can never push $N_2 > N_1$; at least three levels are required.',
      },
      {
        slip: 'Confusing negative effective temperature with sub-absolute-zero coldness.',
        correction: 'Negative $T_{\\text{eff}}$ signals an excited high-energy non-equilibrium state hotter than $+\\infty\\text{ K}$, not colder than $0\\text{ K}$.',
      },
    ],
    examAnswerSkeleton: [
      'Show thermal failure using $N_2/N_1 = e^{-\\Delta E/k_B T} \\ll 1$.',
      'Prove two-level optical saturation ($N_2 = N_1$ limit) and justify metastable states.',
      'Draw and contrast 3-level vs 4-level energy schemes, highlighting low-threshold continuous operation of 4-level.',
      'List standard pumping drivers: optical flashlamp, electric discharge, chemical, and forward-bias diode current.',
    ],
    checkYourself: [
      {
        q: 'Why does the lower laser level $E_1$ in a four-level laser clear out rapidly?',
        a: 'Rapid non-radiative decay drops atoms down to ground $E_0$, keeping $N_1 \\approx 0$ as long as $E_1 - E_0 \\gg k_B T$.',
      },
      {
        q: 'Give one pumping mechanism suited to gas lasers versus solid-state crystals.',
        a: 'Gas lasers (like He–Ne) typically use electrical glow discharges, whereas solid insulators (Ruby/Nd:YAG) use optical flashlamps or diode pumping.',
      },
    ],
  },

  'phy:1:3': {
    intuition:
      'Think of bowing a guitar string clamped tightly between two bridges: only exact integer half-wavelength standing waves survive interference, while every off-beat ripple cancels out. An optical resonator places two aligned mirrors around the gain medium so photons ping-pong dozens of times, amplifying only crystal-clear resonant wavelengths while ejecting stray angles sideways.',
    definition:
      'An optical resonator (Fabry–Pérot cavity) comprises two facing mirrors—one near-$100\\%$ reflective, one partially transmissive—enclosing an inverted active medium to sustain positive optical feedback.',
    keyResults: [
      {
        formula: '$$L = q \\frac{\\lambda}{2n}, \\qquad \\nu_q = q \\frac{c}{2nL}, \\qquad \\Delta\\nu_{\\text{FSR}} = \\frac{c}{2nL}$$',
        condition: 'Standing-wave longitudinal modes inside cavity length $L$ of refractive index $n$ ($n=1$ air/gas).',
        units: '$L$ in $\\text{m}$; $\\nu_q, \\Delta\\nu$ in $\\text{Hz}$; $q = 1, 2, \\dots$',
      },
      {
        formula: '$$G_{\\text{round}} = R_1 R_2 e^{2(g - \\alpha)L} \\ge 1 \\implies g_{\\text{th}} = \\alpha + \\frac{1}{2L}\\ln\\left(\\frac{1}{R_1 R_2}\\right)$$',
        condition: 'Oscillation threshold gain coefficient $g_{\\text{th}}$ overcoming distributed scatter loss $\\alpha$ and mirror output coupling.',
        units: '$g, \\alpha$ in $\\text{m}^{-1}$',
      },
    ],
    derivation: [
      'For round-trip wave amplitude to reinforce constructively after two bounces across mirror separation $L$, total round-trip phase advance $2kL = 2(2\\pi n L / \\lambda)$ must match $2\\pi q$.',
      'Solving yields resonance lengths $L = q\\lambda/(2n)$ and permitted discrete mode frequencies $\\nu_q = q c / (2nL)$.',
      'Subtracting consecutive mode numbers $(q+1)$ and $q$ yields constant free spectral range $\\Delta\\nu = c/(2nL)$.',
      'Requiring round-trip optical intensity amplification $R_1 R_2 \\exp[2(g - \\alpha)L]$ to reach unity sets the threshold lasing gain $g_{\\text{th}}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Longitudinal mode spacing & count inside Doppler gain profile',
        method: 'Calculate $\\Delta\\nu = c/(2nL)$ first, then divide gain-bandwidth FWHM $\\Delta\\nu_g$ by $\\Delta\\nu$ to count oscillating laser modes.',
      },
      {
        pattern: 'Threshold gain calculation from mirror reflectances',
        method: 'Insert $R_1, R_2$ (e.g. $0.99$ and $0.95$) and internal attenuation $\\alpha$ directly into $g_{\\text{th}} = \\alpha + \\ln(1/R_1R_2)/(2L)$.',
      },
    ],
    workedExample: {
      title: 'Longitudinal mode number and frequency spacing of a 30 cm air cavity',
      given: [
        'Plane-mirror cavity separation $L = 30\\text{ cm} = 0.30\\text{ m}$ in low-pressure gas ($n = 1.0$)',
        'Operating laser wavelength $\\lambda_0 = 600\\text{ nm} = 6.0 \\times 10^{-7}\\text{ m}$ ($\\nu_0 = 5.0 \\times 10^{14}\\text{ Hz}$)',
      ],
      steps: [
        'Compute cavity free spectral range: $\\Delta\\nu = c / (2nL) = 3.0 \\times 10^8 / (2 \\times 1.0 \\times 0.30) = 5.0 \\times 10^8\\text{ Hz} = 500\\text{ MHz}$.',
        'Determine standing-wave integer mode index: $q = 2nL / \\lambda_0 = 0.60 / (6.0 \\times 10^{-7}) = 1.0 \\times 10^6$.',
        'Find adjacent wavelength separation around $\\lambda_0$: $\\Delta\\lambda = \\lambda_0^2 / (2nL) = (6 \\times 10^{-7})^2 / 0.60 = 6.0 \\times 10^{-13}\\text{ m} = 0.60\\text{ pm}$.',
      ],
      answer: 'Longitudinal mode spacing is $500\\text{ MHz}$ ($0.60\\text{ pm}$) around mode order $q = 10^6$.',
    },
    commonMistakes: [
      {
        slip: 'Writing $c/(nL)$ instead of $c/(2nL)$ for cavity mode spacing.',
        correction: 'The wave completes a round trip of length $2L$, halving the spacing between modes to $c/(2nL)$.',
      },
      {
        slip: 'Forgetting that one cavity mirror must be partially transparent ($95\\%–99\\%$).',
        correction: 'Making both mirrors $100\\%$ reflective traps photons inside until internal heating kills the beam with zero usable output.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch active gain rod bounded by $R_1 \\approx 100\\%$ and $R_2 < 100\\%$ output coupler.',
      'Derive standing-wave frequency condition $\\nu_q = qc/(2nL)$ and mode step $\\Delta\\nu = c/(2nL)$.',
      'State threshold amplification rule ($\\text{gain} \\ge \\text{loss} + \\text{output}$).',
    ],
    checkYourself: [
      {
        q: 'Why are concave spherical mirrors often preferred over flat mirrors?',
        a: 'Curved mirrors refocus slightly off-axis rays back toward the optical axis, relaxing alignment tolerances and lowering diffraction loss.',
      },
      {
        q: 'What happens if the gain bandwidth is narrower than $\\Delta\\nu = c/(2nL)$?',
        a: 'Only a single longitudinal frequency fits under the gain threshold, enabling ultra-pure single-frequency operation.',
      },
    ],
  },

  'phy:1:4': {
    intuition:
      'Think of a synthetic pink ruby gemstone doped slightly with chromium ions, hugged tightly by a coiled xenon camera strobe inside a reflective cylinder. Each bright white flash jolts chromium ions high up into dual absorption bands; they slide instantly onto a resting shelf and wait until one stray red photon triggers a synchronized crimson laser burst from the ruby’s silvered end face.',
    definition:
      'The Ruby laser is a classic pulsed three-level solid-state laser using chromium-doped aluminum oxide ($\\text{Cr}^{3+} : \\text{Al}_2\\text{O}_3$) optically pumped by xenon flashlamp to emit deep red light at $694.3\\text{ nm}$.',
    keyResults: [
      {
        formula: '$$\\lambda = 694.3\\text{ nm} \\quad (R_1\\text{ line: } ^2E \\to ^4A_2\\text{ ground}), \\qquad \\tau_{\\text{meta}} \\approx 3\\text{ ms}$$',
        condition: 'Roughly $0.05\\%$ weight chromium oxide inside corundum rod; blue ($410\\text{ nm}$) and green ($550\\text{ nm}$) optical absorption bands.',
        units: 'Wavelength in $\\text{nm}$; lifetime in $\\text{ms}$',
      },
    ],
    derivation: [
      'Trace active $\\text{Cr}^{3+}$ ions: blue-green xenon strobe flashes lift ions from ground quartet $^4A_2$ up to broad absorption bands $^4F_1$ and $^4F_2$.',
      'Excited ions shed lattice phonons rapidly within $\\sim 10^{-7}\\text{ s}$, spilling silently without radiation onto metastable $^2E$ shelf ($\\tau \\approx 3\\text{ ms}$).',
      'Once flash intensity drives over half the chromium population out of ground $^4A_2$, inversion triggers stimulated emission at $694.3\\text{ nm}$ along the Fabry–Pérot coated ends.',
      'Because lasing ends straight on the heavily populated ground state $^4A_2$, threshold pump demand stays steep, forcing spiky millisecond pulsed output rather than continuous beams.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Photon energy & pulse photon count calculation',
        method: 'Compute single red photon energy $E_p = hc/\\lambda$ ($1.786\\text{ eV}$), then divide pulse energy (in $\\text{J}$) by $E_p$ in Joules.',
      },
      {
        pattern: 'Three-level efficiency & pulsed-spiking diagnosis',
        method: 'Explain thermally why ground-state terminal level requires $>50\\%$ pump fraction and causes heat buildup needing cooling.',
      },
    ],
    workedExample: {
      title: 'Photon count emitted per 1.43 J pulse of a 694.3 nm ruby laser',
      given: [
        'Ruby pulse wavelength $\\lambda = 694.3\\text{ nm} = 6.943 \\times 10^{-7}\\text{ m}$',
        'Total measured optical energy in one pulse $E_{\\text{pulse}} = 1.43\\text{ J}$ (pulse duration $0.5\\text{ ms}$)',
      ],
      steps: [
        'Single photon energy: $E_{\\text{ph}} = hc / \\lambda = (6.626 \\times 10^{-34} \\times 3.0 \\times 10^8) / (6.943 \\times 10^{-7}) \\approx 2.863 \\times 10^{-19}\\text{ J}$ ($\\approx 1.787\\text{ eV}$).',
        'Divide pulse energy by one photon: $N_{\\text{ph}} = 1.43 / (2.863 \\times 10^{-19}) \\approx 4.995 \\times 10^{18}\\text{ photons}$.',
        'Peak average pulse power: $P = E_{\\text{pulse}} / \\Delta t = 1.43 / (5.0 \\times 10^{-4}) = 2860\\text{ W}$.',
      ],
      answer: 'Each pulse emits $\\approx 5.0 \\times 10^{18}$ red photons at an average pulse power of $2.86\\text{ kW}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying aluminum oxide host ions do the lasing.',
        correction: 'The sapphire lattice ($\\text{Al}_2\\text{O}_3$) serves strictly as a rigid thermal crystal host; trace $\\text{Cr}^{3+}$ impurity ions provide all active optical transitions.',
      },
      {
        slip: 'Calling the Ruby laser a continuous-wave (CW) four-level source.',
        correction: 'Standard flashlamp-pumped ruby runs as a three-level pulsed laser requiring intense threshold flashes.',
      },
    ],
    examAnswerSkeleton: [
      'Specify active medium ($\\text{Al}_2\\text{O}_3$ with $0.05\\%$ $\\text{Cr}^{3+}$), helical xenon pump, and liquid cooling jacket.',
      'Draw the 3-level diagram: $^4A_2$ ground, $^4F_{1,2}$ pump bands, fast phonon step, $^2E$ metastable, $694.3\\text{ nm}$ transition.',
      'Explain why threshold $>50\\%$ makes output pulsed rather than continuous, and list medical/holography uses.',
    ],
    checkYourself: [
      {
        q: 'Why does the Ruby laser upper level yield an $R_1, R_2$ doublet near $694.3\\text{ nm}$?',
        a: 'Thermal Boltzmann equilibrium splits $^2E$ closely; the lower sub-level gives the dominant $694.3\\text{ nm}$ ($R_1$) laser line.',
      },
      {
        q: 'Why must the ruby rod be cooled between pulses?',
        a: 'Unabsorbed flashlamp heat plus non-radiative relaxation warms the crystal, broadening linewidth and degrading inversion.',
      },
    ],
  },

  'phy:1:5': {
    intuition:
      'Think of relay baton passing between a tough sprinter and a precision finisher: a high-voltage discharge first slams lightweight helium atoms up onto high long-lived rungs; whenever an excited helium atom bumps gently into a resting neon atom whose ladder rung happens to sit at almost the identical height, helium passes its entire stored excitation sideways to neon—producing a super-steady continuous red beam.',
    definition:
      'The Helium–Neon (He–Ne) laser is a low-power, four-level, electrically pumped continuous-wave gas laser operating on a $10:1$ He:Ne gas mix that emits a clean red line at $632.8\\text{ nm}$.',
    keyResults: [
      {
        formula: '$$\\lambda = 632.8\\text{ nm} \\quad (\\text{Ne } 3s_2 \\to 2p_4); \\qquad 1.15\\ \\mu\\text{m} \\ (2s \\to 2p), \\quad 3.39\\ \\mu\\text{m} \\ (3s \\to 3p)$$',
        condition: 'Total pressure $\\sim 1\\text{ torr}$ in $\\approx 10:1$ (or $7:1$) $\\text{He}:\\text{Ne}$ glass discharge tube with Brewster windows.',
        units: 'Wavelengths in $\\text{nm}$ / $\\mu\\text{m}$',
      },
    ],
    derivation: [
      'Free electrons accelerated in a DC discharge collide with abundant Helium ground atoms, lifting them to metastable singlet $2^1S$ ($20.61\\text{ eV}$) and triplet $2^3S$ ($19.81\\text{ eV}$) rungs.',
      'Resonant collisional energy transfer occurs when excited He strikes ground Ne, populating Ne $3s$ ($20.66\\text{ eV}$) and $2s$ ($19.77\\text{ eV}$) upper levels cleanly.',
      'Lower level Ne $2p$ empties swiftly via spontaneous decay to Ne $1s$ ($\\sim 10\\text{ ns}$), followed by wall diffusion back to ground—keeping lower laser population depleted.',
      'Cavity mirrors coated specifically for high reflectance at $632.8\\text{ nm}$ suppress competing infrared $3.39\\ \\mu\\text{m}$ oscillation and lock continuous red lasing.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Four-level photon energy & continuous power comparison',
        method: 'Compare quantum efficiency $\\eta_q = (E_{3s} - E_{2p}) / E_{3s} \\approx 1.96\\text{ eV} / 20.66\\text{ eV} \\approx 9.5\\%$, explaining milliwatt output vs tens of watts electrical input.',
      },
      {
        pattern: 'Role of Brewster-angle tube windows',
        method: 'End windows oriented at $\\tan\\theta_B = n_{\\text{glass}}$ transmit p-polarized components with zero reflection loss while turning output light purely linearly polarized.',
      },
    ],
    workedExample: {
      title: 'Quantum conversion ratio of the 632.8 nm He–Ne transition',
      given: [
        'Upper Neon $3s$ state lies $20.66\\text{ eV}$ above ground; lower $2p$ state lies $18.70\\text{ eV}$ above ground',
        'Optical output power $P_{\\text{out}} = 5.0\\text{ mW}$ from electrical tube input $P_{\\text{in}} = 25\\text{ W}$',
      ],
      steps: [
        'Laser transition drop: $\\Delta E = 20.66 - 18.70 = 1.96\\text{ eV}$ (check wavelength: $1240 / 1.96 \\approx 632.7\\text{ nm}$).',
        'Quantum limit efficiency of the optical step alone: $\\eta_q = 1.96 / 20.66 = 0.0949$ ($9.49\\%$).',
        'Overall wall-plug efficiency: $\\eta_{\\text{total}} = (5.0 \\times 10^{-3}\\text{ W}) / 25\\text{ W} = 2.0 \\times 10^{-4} = 0.02\\%$.',
      ],
      answer: 'Atomic quantum efficiency is $9.5\\%$ and total wall-plug efficiency is $0.02\\%$ (yielding high-purity CW beam).',
    },
    commonMistakes: [
      {
        slip: 'Saying Helium emits the red laser photon.',
        correction: 'Helium merely absorbs electrical impact energy and transfers excitation collisionally; Neon emits all $632.8\\text{ nm}$ laser photons.',
      },
      {
        slip: 'Assuming higher gas pressure automatically produces a stronger red He–Ne beam.',
        correction: 'Excessive pressure boosts de-exciting three-body collisions and speeds relaxation back to ground, quenching inversion.',
      },
    ],
    examAnswerSkeleton: [
      'Specify $10:1$ He:Ne mix at $\\sim 1\\text{ torr}$, DC discharge electrodes, and Brewster windows.',
      'Draw coupled 4-level diagram: He $2^1S/2^3S \\to$ Ne $3s/2s \\to$ Ne $2p \\to$ Ne $1s \\to$ wall quench.',
      'Quote $632.8\\text{ nm}$ red transition and explain why narrow bore aids Ne $1s$ wall relaxation.',
      'Contrast CW high coherence of He–Ne against high pulsed power of Ruby.',
    ],
    checkYourself: [
      {
        q: 'Why must the He–Ne plasma capillary bore remain narrow ($\\sim 1–2\\text{ mm}$)?',
        a: 'Long-lived lower Ne $1s$ atoms cannot radiate down to ground freely; they need frequent capillary-wall collisions to de-excite and keep terminal $2p$ clear.',
      },
      {
        q: 'How are $3.39\\ \\mu\\text{m}$ high-gain IR oscillations kept from starving the $632.8\\text{ nm}$ red output?',
        a: 'Dielectric mirrors reflect strongly around $633\\text{ nm}$ while letting $3.39\\ \\mu\\text{m}$ leak straight out (and prism dispersion/magnets also spoil IR gain).',
      },
    ],
  },

  'phy:1:6': {
    intuition:
      'Think of cramming a miniature forward-biased $p$–$n$ LED junction between two cleaved mirror-smooth crystal facets. Flooding heavy forward current packs electrons across the conduction cliff while crowding holes underneath; confined inside a direct-bandgap waveguide slit, bouncing photons trigger cascading electron–hole recombination right out the cleaved edges.',
    definition:
      'A semiconductor (diode) laser is a forward-biased heavily doped direct-bandgap $p$–$n$ (or double-heterostructure) junction whose cleaved crystal faces form a tiny Fabry–Pérot cavity emitting coherent light around $hc/E_g$.',
    keyResults: [
      {
        formula: '$$\\lambda \\approx \\frac{hc}{E_g} = \\frac{1.24}{E_g\\text{ (eV)}}\\ \\mu\\text{m}, \\qquad J_{\\text{th}} \\text{ drops sharply in heterojunctions}$$',
        condition: 'Direct-bandgap III–V compounds ($\\text{GaAs}, \\text{InGaAsP}, \\text{GaN}$) cleaved along natural crystal planes ($R \\approx 32\\%$ Fresnel reflection).',
        units: '$E_g$ in $\\text{eV}$; $\\lambda$ in $\\mu\\text{m}$',
      },
    ],
    derivation: [
      'Degenerately doping $p$ and $n$ semiconductors pushes Fermi levels inside the valence and conduction bands respectively.',
      'Applying forward bias near $V \\approx E_g/q$ flattens the barrier, injecting high electron/hole concentrations simultaneously into the ultra-thin active depletion/well zone (population inversion between band edges).',
      'Direct-bandgap momentum alignment ($k_e \\approx k_h$) converts recombination energy into photons of energy $h\\nu \\approx E_g$ rather than lattice heat.',
      'Cleaving opposing parallel facets perpendicular to the junction traps waves at Fresnel reflectance $R = [(n-1)/(n+1)]^2 \\approx 0.32$ (for GaAs $n \\approx 3.6$), triggering laser threshold once current exceeds $J_{\\text{th}}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Emission wavelength from semiconductor bandgap $E_g$',
        method: 'Divide $1240\\text{ eV}\\cdot\\text{nm}$ by $E_g$ in $\\text{eV}$ (or compute full SI $hc/(q E_g)$).',
      },
      {
        pattern: 'Cleaved facet Fresnel reflectance & mode spacing',
        method: 'Plug refractive index $n \\approx 3.5$ and cavity length $L \\sim 300\\ \\mu\\text{m}$ into $\\Delta\\lambda = \\lambda^2/(2 n L)$.',
      },
    ],
    workedExample: {
      title: 'Emission wavelength and longitudinal mode spacing of a GaAs diode laser',
      given: [
        'Active layer bandgap $E_g = 1.55\\text{ eV}$ ($1.55 \\times 1.602 \\times 10^{-19}\\text{ J}$), refractive index $n = 3.5$',
        'Cleaved cavity length $L = 400\\ \\mu\\text{m} = 4.0 \\times 10^{-4}\\text{ m}$',
      ],
      steps: [
        'Convert bandgap to wavelength using $hc = 1240\\text{ eV}\\cdot\\text{nm}$: $\\lambda = 1240 / 1.55 = 800\\text{ nm}$ (near-infrared).',
        'Calculate cleaved air–crystal facet reflectance: $R = [(3.5 - 1)/(3.5 + 1)]^2 = (2.5/4.5)^2 \\approx 0.309$ ($30.9\\%$).',
        'Compute cavity mode wavelength spacing: $\\Delta\\lambda = \\lambda^2 / (2nL) = (8.0 \\times 10^{-7})^2 / (2 \\times 3.5 \\times 4.0 \\times 10^{-4}) \\approx 2.29 \\times 10^{-10}\\text{ m} = 0.229\\text{ nm}$.',
      ],
      answer: 'Laser emits near $800\\text{ nm}$ with $\\approx 30.9\\%$ facet reflectance and $0.229\\text{ nm}$ cavity mode spacing.',
    },
    commonMistakes: [
      {
        slip: 'Saying silicon makes an efficient semiconductor laser.',
        correction: 'Silicon is an *indirect*-bandgap semiconductor where electron–hole recombination wastes energy as phonons instead of photons; lasers require direct-bandgap alloys like GaAs or GaN.',
      },
      {
        slip: 'Drawing an LED vs laser without showing cleaved mirror confinement and threshold current.',
        correction: 'Below threshold $I_{\\text{th}}$ a diode operates purely as an incoherent broad-beam LED; sharp narrowing begins strictly above $I_{\\text{th}}$.',
      },
    ],
    examAnswerSkeleton: [
      'Specify heavy doping ($p^+$–$n^+$ or double heterojunction), direct bandgap, and cleaved parallel mirrors.',
      'Explain population inversion in the active layer under forward bias ($qV \\ge E_g$).',
      'Draw Output-Light vs Current ($L$–$I$) curve highlighting spontaneous below $I_{\\text{th}}$ vs coherent above $I_{\\text{th}}$.',
      'Highlight compact size, direct GHz current modulation, and telecom/storage applications.',
    ],
    checkYourself: [
      {
        q: 'Why did double-heterojunction diodes slash threshold current by $100\\times$ over simple homojunctions?',
        a: 'Sandwiching a narrow-gap lower-velocity core traps both carriers inside potential barriers and light inside the higher-index waveguide simultaneously.',
      },
      {
        q: 'Why is an uncollimated diode laser beam shaped like a fan rather than a tight circular pencil?',
        a: 'Diffraction from a sub-micron thin active junction expands the beam vertically much faster than along the wider lateral stripe.',
      },
    ],
  },

  'phy:1:7': {
    intuition:
      'Think of firing marbles down a mirror-smooth water slide wrapped in dense matte padding: only marbles sliding at a shallow grazing angle bounce endlessly off the glossy wall and reach the exit intact, whereas any marble launched steeply bursts straight into the padding. Inside a glass optical fiber, the slight step from high-index core to slightly lower-index cladding acts as a lossless 100%-reflective barrier via total internal reflection.',
    definition:
      'An optical fiber guides light by total internal reflection inside a high-index core ($n_1$) surrounded by lower-index cladding ($n_2 < n_1$); Numerical Aperture ($\\text{NA} = \\sin\\theta_0$) sets the cone of capturable external rays.',
    keyResults: [
      {
        formula: '$$\\text{NA} = n_0\\sin\\theta_0 = \\sqrt{n_1^2 - n_2^2} = n_1\\sqrt{2\\Delta}, \\qquad \\Delta = \\frac{n_1 - n_2}{n_1}$$',
        condition: 'External medium $n_0$ ($n_0 = 1$ air), core index $n_1 > n_2$ cladding, small relative step $\\Delta \\ll 1$.',
        units: '$\\text{NA}, \\Delta$ dimensionless; acceptance angle $\\theta_0$ in degrees/rad',
      },
      {
        formula: '$$\\theta_c = \\sin^{-1}\\left(\\frac{n_2}{n_1}\\right) \\quad (\\text{core–cladding critical angle})$$',
        condition: 'Every guided meridional ray satisfies internal incidence $\\theta_i > \\theta_c$.',
        units: 'angle in degrees',
      },
    ],
    derivation: [
      'A ray entering the fiber center axis from outside medium $n_0$ at maximum acceptance angle $\\theta_0$ refracts into the core at angle $\\theta_1$: $n_0\\sin\\theta_0 = n_1\\sin\\theta_1$.',
      'Inside the core, this ray hits the core–cladding wall at internal incidence angle $90^\\circ - \\theta_1$; for grazing TIR, $90^\\circ - \\theta_1 = \\theta_c$, meaning $\\cos\\theta_1 = \\sin\\theta_c = n_2 / n_1$.',
      'Substitute $\\sin\\theta_1 = \\sqrt{1 - \\cos^2\\theta_1} = \\sqrt{1 - (n_2/n_1)^2}$ back into Snell’s equation: $n_0\\sin\\theta_0 = n_1\\sqrt{1 - n_2^2/n_1^2} = \\sqrt{n_1^2 - n_2^2}$.',
      'Factoring $(n_1 - n_2)(n_1 + n_2) \\approx (n_1\\Delta)(2n_1)$ for $n_1 \\approx n_2$ immediately gives $\\text{NA} \\approx n_1\\sqrt{2\\Delta}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $\\text{NA}$, acceptance cone $2\\theta_0$, and $\\theta_c$ in air or water',
        method: 'Always divide $\\sqrt{n_1^2 - n_2^2}$ by surrounding index $n_0$ before taking $\\arcsin$ if fiber end sits submerged in water ($n_0 = 1.33$).',
      },
      {
        pattern: 'Fractional index contrast $\\Delta$',
        method: 'Use exact $\\Delta = (n_1 - n_2)/n_1$ (or $(n_1^2 - n_2^2)/(2n_1^2)$); full acceptance cone angle is $2\\theta_0$.',
      },
    ],
    workedExample: {
      title: 'Numerical aperture, critical angle, and water-immersed acceptance angle',
      given: [
        'Silica core refractive index $n_1 = 1.50$, cladding refractive index $n_2 = 1.44$',
        'Fiber launches first in air ($n_0 = 1.00$), then immersed in water ($n_w = 1.33$)',
      ],
      steps: [
        'Compute $\\text{NA} = \\sqrt{n_1^2 - n_2^2} = \\sqrt{1.50^2 - 1.44^2} = \\sqrt{2.25 - 2.0736} = \\sqrt{0.1764} = 0.42$.',
        'Air acceptance half-angle: $\\theta_0 = \\sin^{-1}(0.42) \\approx 24.83^\\circ$ (full cone $2\\theta_0 \\approx 49.67^\\circ$).',
        'Water acceptance half-angle: $\\sin\\theta_w = \\text{NA} / n_w = 0.42 / 1.33 \\approx 0.3158 \\implies \\theta_w \\approx 18.41^\\circ$.',
        'Internal critical angle: $\\theta_c = \\sin^{-1}(1.44/1.50) = \\sin^{-1}(0.96) \\approx 73.74^\\circ$; $\\Delta = (1.50 - 1.44)/1.50 = 0.04$ ($4\\%$).',
      ],
      answer: '$\\text{NA} = 0.42$, $\\Delta = 4\\%$, $\\theta_c \\approx 73.74^\\circ$, $\\theta_{\\text{air}} \\approx 24.83^\\circ$, $\\theta_{\\text{water}} \\approx 18.41^\\circ$.',
    },
    commonMistakes: [
      {
        slip: 'Taking $\\theta_0 = \\sin^{-1}(\\text{NA})$ without dividing by $n_0$ when immersed in a liquid.',
        correction: 'The true definition reads $n_0\\sin\\theta_0 = \\sqrt{n_1^2 - n_2^2}$; immersion shrinks external acceptance angle.',
      },
      {
        slip: 'Confusing core–cladding critical angle ($\\theta_c$ measured from wall normal) with external acceptance angle ($\\theta_0$ measured from fiber axis).',
        correction: 'Draw both normal lines explicitly so $\\theta_c = \\sin^{-1}(n_2/n_1)$ and $\\theta_0 = \\sin^{-1}(\\text{NA}/n_0)$ stay distinct.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch cross-section: Core ($n_1$), Cladding ($n_2 < n_1$), Protective Jacket, launching ray at $\\theta_0$.',
      'Apply Snell’s law at launch face ($n_0\\sin\\theta_0 = n_1\\sin\\theta_1$) and TIR condition at wall ($\\sin\\theta_c = n_2/n_1$).',
      'Derive $\\text{NA} = \\sqrt{n_1^2 - n_2^2} = n_1\\sqrt{2\\Delta}$ and state full cone angle $2\\theta_0$.',
    ],
    checkYourself: [
      {
        q: 'Why is glass cladding needed around a glass core if bare glass-air already has higher index contrast?',
        a: 'Exposed core surfaces collect dust, scratches, and moisture that leak guided light immediately and make adjacent fibers cross-talk.',
      },
      {
        q: 'Does widening core diameter alone increase Numerical Aperture?',
        a: 'No—$\\text{NA}$ depends strictly on core and cladding indices ($n_1, n_2$), not geometric diameter.',
      },
    ],
  },

  'phy:1:8': {
    intuition:
      'Think of a multi-lane highway where sports cars hug the fast center divider while trucks weave wide zig-zags along the shoulders, arriving noticeably later even if they left at the same instant—blurring pulses into mud (modal dispersion). A Graded-Index fiber curves its refractive index like a parabolic bowl so outer paths speed up in lower-index glass to arrive in lockstep; shrinking the lane to one tiny core forces every photon onto a single track (Single-Mode).',
    definition:
      'Optical fibers are grouped by refractive profile and guided mode count into Step-Index Single-Mode (SMF), Step-Index Multimode (MMF), and Graded-Index Multimode (GRIN) via the normalized $V$-number.',
    keyResults: [
      {
        formula: '$$V = \\frac{2\\pi a}{\\lambda} \\text{NA} = \\frac{\\pi d}{\\lambda} \\sqrt{n_1^2 - n_2^2}$$',
        condition: 'Core radius $a$ (diameter $d = 2a$). Cutoff for single-mode operation ($LP_{01}$ only) is strictly $V < 2.405$.',
        units: '$a, \\lambda$ in $\\text{m}$; $V$ dimensionless',
      },
      {
        formula: '$$N_m \\approx \\frac{V^2}{2} \\quad (\\text{step-index MMF}); \\qquad N_m \\approx \\frac{V^2}{4} \\quad (\\text{parabolic GRIN})$$',
        condition: 'Approximate number of guided modes when $V \\gg 1$.',
        units: 'Mode count $N_m$',
      },
    ],
    derivation: [
      'Solving Maxwell’s cylindrical waveguide boundary conditions for $n_1 > n_2$ packs geometric core radius $a$, wavelength $\\lambda$, and index contrast $\\text{NA}$ into one normalized frequency $V = (2\\pi a / \\lambda)\\text{NA}$.',
      'Higher-order transverse modes ($LP_{11}$ etc.) turn evanescent and drop out below the first zero of Bessel $J_0(V) = 0$ at $V_c = 2.405$.',
      'In thick step-index cores ($V \\gg 2.405$, $d \\sim 50–62.5\\ \\mu\\text{m}$), roughly $V^2/2$ paths travel differing zig-zag lengths, introducing pulse broadening.',
      'Gradually tapering core index parabolically $n(r) = n_1[1 - 2\\Delta(r/a)^2]^{1/2}$ bends rays sinusoidally so outer higher-speed paths catch up to axial rays, cutting modal spread by $\\sim 100\\times$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating $V$-number and total guided modes',
        method: 'Watch radius $a$ vs diameter $d$: insert radius $a = d/2$ into $V = 2\\pi a\\,\\text{NA}/\\lambda$, check against $2.405$, and use $V^2/2$ when $V > 10$.',
      },
      {
        pattern: 'Maximum core radius for single-mode wavelength',
        method: 'Set $a_{\\max} = 2.405 \\lambda / (2\\pi \\text{NA})$ directly; wavelengths shorter than cutoff $\\lambda_c = 2\\pi a\\,\\text{NA}/2.405$ push the fiber multimode.',
      },
    ],
    workedExample: {
      title: 'Checking single-mode cutoff condition at 1.55 um vs 0.85 um',
      given: [
        'Silica fiber core radius $a = 3.5\\ \\mu\\text{m}$, numerical aperture $\\text{NA} = 0.15$',
        'Tested first at $\\lambda_1 = 1.55\\ \\mu\\text{m}$ and then at $\\lambda_2 = 0.85\\ \\mu\\text{m}$',
      ],
      steps: [
        'At $\\lambda_1 = 1.55\\ \\mu\\text{m}$: $V_1 = (2\\pi \\times 3.5 \\times 0.15) / 1.55 = 3.2987 / 1.55 \\approx 2.128$.',
        'Since $V_1 = 2.128 < 2.405$, the fiber supports strictly **single-mode** transmission at $1.55\\ \\mu\\text{m}$.',
        'At $\\lambda_2 = 0.85\\ \\mu\\text{m}$: $V_2 = 3.2987 / 0.85 \\approx 3.881 > 2.405$ (switches to **multimode** propagation).',
        'Cutoff wavelength $\\lambda_c = 2\\pi a\\,\\text{NA}/2.405 = 3.2987 / 2.405 \\approx 1.372\\ \\mu\\text{m}$.',
      ],
      answer: '$V_1 \\approx 2.13$ (single-mode at $1.55\\ \\mu\\text{m}$); $V_2 \\approx 3.88$ (multimode at $0.85\\ \\mu\\text{m}$); cutoff $\\lambda_c \\approx 1.37\\ \\mu\\text{m}$.',
    },
    commonMistakes: [
      {
        slip: 'Plugging core diameter $d$ where the formula demands core radius $a$.',
        correction: 'Doubling $a$ to $d$ exaggerates $V$ by $2\\times$ and mode count $N_m \\propto V^2$ by $4\\times$!',
      },
      {
        slip: 'Claiming Graded-Index fibers support only a single mode.',
        correction: 'GRIN fibers remain multimode ($d \\approx 50\\ \\mu\\text{m}$); their parabolic refractive gradient simply equalizes travel times among modes.',
      },
    ],
    examAnswerSkeleton: [
      'Contrast core diameter ($8–10\\ \\mu\\text{m}$ vs $50–200\\ \\mu\\text{m}$), index profile, dispersion, and bandwidth across SMF, Step-MMF, and GRIN.',
      'Draw step vs parabolic refractive profiles alongside ray trajectories.',
      'State $V = (2\\pi a/\\lambda)\\text{NA}$, threshold $V < 2.405$ for SMF, and $N_m \\approx V^2/2$ for step MMF.',
    ],
    checkYourself: [
      {
        q: 'Which fiber type dominates transoceanic submarine cables and why?',
        a: 'Single-mode step-index fiber, because eliminating intermodal dispersion pushes bandwidth-distance products past hundreds of kilometers cleanly.',
      },
      {
        q: 'Does using a longer wavelength increase or decrease the number of modes inside the same fiber?',
        a: 'Decreases—because $V \\propto 1/\\lambda$, longer wavelengths push fewer modes above cutoff.',
      },
    ],
  },

  'phy:1:9': {
    intuition:
      'Think of shouting down a foggy canyon: two effects dull your message—ambient mist dims volume exponentially with every meter (attenuation), while echoing canyon walls smear crisp syllables into overlapping blur (dispersion). Optical fibers minimize fog down to glass impurities and Rayleigh microscopic density ripples while managing material dispersion across low-loss wavelength windows.',
    definition:
      'Fiber propagation suffers optical power decay (attenuation $\\alpha$ in $\\text{dB/km}$ due to absorption, Rayleigh scattering $\\propto \\lambda^{-4}$, and bending losses) and temporal pulse broadening (intermodal, chromatic material, and waveguide dispersion).',
    keyResults: [
      {
        formula: '$$\\alpha = \\frac{10}{L} \\log_{10}\\!\\left(\\frac{P_{\\text{in}}}{P_{\\text{out}}}\\right) \\quad [\\text{dB/km}] \\iff P_{\\text{out}} = P_{\\text{in}} \\cdot 10^{-\\alpha L / 10}$$',
        condition: 'Steady attenuation rate $\\alpha$ across fiber span $L$ in kilometers; $3\\text{ dB}$ loss halves optical power.',
        units: '$\\alpha$ in $\\text{dB/km}$; $L$ in $\\text{km}$',
      },
      {
        formula: '$$\\text{Rayleigh loss } \\alpha_R \\propto \\lambda^{-4}, \\qquad \\Delta\\tau_{\\text{modal}} \\approx \\frac{n_1 L \\Delta}{c}$$',
        condition: 'Low-loss silica windows at $850\\text{ nm}$, $1310\\text{ nm}$ (zero material dispersion), and $1550\\text{ nm}$ ($\\approx 0.2\\text{ dB/km}$ minimum attenuation).',
        units: '$\\Delta\\tau$ in $\\text{s}$',
      },
    ],
    derivation: [
      'Differential optical attenuation obeys Beer–Lambert decay $dP/dz = -\\alpha_p P$, integrating to $P(L) = P_{\\text{in}} e^{-\\alpha_p L}$.',
      'Engineers switch from Nepers to logarithmic decibels via $\\text{Loss (dB)} = 10\\log_{10}(P_{\\text{in}}/P_{\\text{out}}) = 10\\alpha_p L \\log_{10} e \\approx 4.343\\alpha_p L$.',
      'Dividing by distance $L$ in kilometers isolates the specific attenuation coefficient $\\alpha = (10/L)\\log_{10}(P_{\\text{in}}/P_{\\text{out}})$.',
      'Simultaneously, pulse broadening $\\Delta\\tau = \\sqrt{\\Delta\\tau_{\\text{modal}}^2 + \\Delta\\tau_{\\text{chrom}}^2}$ restricts maximum bit rate approximately by $B_{\\max} \\lesssim 1 / (4\\Delta\\tau)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Attenuation rate $\\alpha$ or output power after $L\\text{ km}$',
        method: 'Evaluate $\\log_{10}(P_{\\text{in}}/P_{\\text{out}})$ carefully, multiply by $10/L$, or add discrete splice/connector losses in $\\text{dB}$ directly.',
      },
      {
        pattern: 'Intermodal pulse spread in step-index fiber',
        method: 'Compute maximum skew between axial ray time ($n_1 L / c$) and critical-angle zig-zag ray time ($n_1^2 L / (n_2 c)$) as $\\Delta\\tau \\approx n_1 L \\Delta / c$.',
      },
    ],
    workedExample: {
      title: 'Specific fiber attenuation across a 25 km optical link',
      given: [
        'Coupled laser input power $P_{\\text{in}} = 4.0\\text{ mW}$; measured receiver power $P_{\\text{out}} = 0.040\\text{ mW}$',
        'Total span length $L = 25\\text{ km}$',
      ],
      steps: [
        'Evaluate input-to-output power ratio: $P_{\\text{in}} / P_{\\text{out}} = 4.0 / 0.040 = 100$.',
        'Convert ratio into decibels: $\\text{Total Loss} = 10\\log_{10}(100) = 10 \\times 2 = 20\\text{ dB}$.',
        'Divide by link length $L = 25\\text{ km}$: $\\alpha = 20\\text{ dB} / 25\\text{ km} = 0.80\\text{ dB/km}$.',
      ],
      answer: 'Total link loss is $20\\text{ dB}$, corresponding to an attenuation coefficient of $0.80\\text{ dB/km}$.',
    },
    commonMistakes: [
      {
        slip: 'Using $20\\log_{10}(P_{\\text{in}}/P_{\\text{out}})$ instead of $10\\log_{10}$.',
        correction: 'Because optical power is already squared field intensity, use factor $10$ (factor $20$ applies solely to voltage or field amplitude).',
      },
      {
        slip: 'Neglecting bending threshold ($R_{\\text{bend}}$ too tight) as an attenuation mechanism.',
        correction: 'Sharp macro-bends exceed the critical reflection angle, spilling guided light steadily into the outer jacket.',
      },
    ],
    examAnswerSkeleton: [
      'Define attenuation $\\alpha = (10/L)\\log_{10}(P_{\\text{in}}/P_{\\text{out}})$ and note low-loss $1310/1550\\text{ nm}$ silica windows.',
      'Classify losses: Intrinsic ($\\text{OH}^-$ absorption, $\\lambda^{-4}$ Rayleigh scatter) vs Extrinsic (macro/micro-bending, splices).',
      'Classify dispersion: Intermodal (SMF removes it) vs Chromatic/Material ($n(\\lambda)$ depends on wavelength; finite source $\\Delta\\lambda$).',
    ],
    checkYourself: [
      {
        q: 'Why does silica fiber attenuation jump sharply around $1380\\text{ nm}$?',
        a: 'Trace trapped hydroxyl ($\\text{OH}^-$) ions absorb infrared light resonantly near $1380\\text{ nm}$ (the “water peak”).',
      },
      {
        q: 'Why can zero-chromatic-dispersion operation sit at $1310\\text{ nm}$ while lowest loss sits at $1550\\text{ nm}$?',
        a: 'Material dispersion flips sign cleanly near $1310\\text{ nm}$, whereas Rayleigh $\\lambda^{-4}$ scatter drops further at $1550\\text{ nm}$ right before infrared silica lattice absorption rises.',
      },
    ],
  },

  'phy:1:10': {
    intuition:
      'Think of an optical fiber doing double duty: not only is it an ultra-clean glass highway carrying gigabits across oceans completely immune to lightning and copper eavesdropping, but any pinch, stretch, or temperature drift bends its glass phase slightly—turning the fiber itself into an unpowered skin nerve along bridges, jet wings, and blood vessels.',
    definition:
      'Optical fibers serve both high-bandwidth EMI-immune telecommunication links/medical endoscopes and intrinsic or extrinsic optical sensors translating strain, pressure, temperature, or rotation into light phase, intensity, or Bragg wavelength shifts.',
    keyResults: [
      {
        formula: '$$\\Delta\\phi = \\frac{2\\pi}{\\lambda}(n\\,\\Delta L + L\\,\\Delta n), \\qquad \\lambda_B = 2 n_{\\text{eff}} \\Lambda \\quad (\\text{FBG sensor})$$',
        condition: 'Interferometric phase change across perturbed fiber span $L$; Fiber Bragg Grating shifts reflected peak linearly with axial strain $\\varepsilon$ or $\\Delta T$.',
        units: '$\\Delta\\phi$ in $\\text{rad}$; grating pitch $\\Lambda$ in $\\text{nm}$',
      },
    ],
    derivation: [
      'A monochromatic wave passing along core length $L$ accumulates optical phase $\\phi = (2\\pi / \\lambda) n L$.',
      'Small mechanical tension, acoustic vibration, or heating perturbs both physical length ($\\Delta L$) and refractive index via photo-elastic/thermo-optic effects ($\\Delta n$).',
      'Differentiating yields total phase shift $\\Delta\\phi = (2\\pi/\\lambda)(n\\,\\Delta L + L\\,\\Delta n)$, readable down to micro-radians inside a fiber Mach–Zehnder or Sagnac loop.',
      'Alternatively, periodic UV-written core gratings reflect one narrow Bragg peak $\\lambda_B = 2n_{\\text{eff}}\\Lambda$; stretching expands $\\Lambda$, directly shifting reflected wavelength.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Interferometric sensor phase change computation',
        method: 'Evaluate $\\Delta\\phi = (2\\pi / \\lambda)(n\\,\\Delta L + L\\,\\Delta n)$, paying close attention to opposite signs when photo-elastic $\\Delta n < 0$ opposes lengthening $+\\Delta L$.',
      },
      {
        pattern: 'System block flow of fiber optical communication link',
        method: 'Trace Information $\\to$ Coder/Driver $\\to$ LED/LD source $\\to$ Fiber + Repeaters $\\to$ PIN/APD Photodetector $\\to$ Amplifier/Decoder.',
      },
    ],
    workedExample: {
      title: 'Optical phase shift produced by axial elongation of a sensing fiber',
      given: [
        'Sensing fiber length $L = 10\\text{ m}$, core index $n = 1.46$, probe laser $\\lambda = 632.8\\text{ nm}$',
        'Axial stretch increases length by $\\Delta L = 1.0\\ \\mu\\text{m} = 1.0 \\times 10^{-6}\\text{ m}$ (neglecting photo-elastic $\\Delta n$ for first estimate)',
      ],
      steps: [
        'Optical phase formula without index shift reduces to $\\Delta\\phi = (2\\pi n / \\lambda) \\Delta L$.',
        'Plug values: $\\Delta\\phi = (2\\pi \\times 1.46 \\times 1.0 \\times 10^{-6}) / (6.328 \\times 10^{-7}) \\approx 9.1735 / 0.6328 \\approx 14.50\\text{ rad}$.',
        'Convert to complete interference fringes shifted ($2\\pi\\text{ rad}$ each): $N = \\Delta\\phi / (2\\pi) = 14.50 / 6.2832 \\approx 2.31\\text{ fringes}$.',
      ],
      answer: 'Even a $1\\ \\mu\\text{m}$ stretch across $10\\text{ m}$ shifts optical phase by $14.50\\text{ rad}$ ($\\approx 2.31$ bright fringes).',
    },
    commonMistakes: [
      {
        slip: 'Listing only internet cables and omitting active sensing & medical endoscopy.',
        correction: 'Exam questions routinely test both fiber-optic communication (EMI immunity, weight, bandwidth) and intensity/phase/FBG sensor working principles.',
      },
      {
        slip: 'Treating extrinsic and intrinsic fiber sensors as identical.',
        correction: 'In *intrinsic* sensors, the parameter directly modifies light inside the glass fiber itself; in *extrinsic* sensors, the fiber merely carries light to/from an external gap or transducer.',
      },
    ],
    examAnswerSkeleton: [
      'Draw the complete optical communication chain (Transmitter LED/LD $\\to$ Fiber $\\to$ Photodiode Receiver).',
      'Classify Fiber Optic Sensors: Intensity-modulated (microbend), Phase-modulated (Mach–Zehnder/Sagnac $\\Delta\\phi$), and Wavelength-encoded (FBG).',
      'Contrast engineering advantages: zero EMI, explosive-gas safety, massive bandwidth, tiny weight.',
    ],
    checkYourself: [
      {
        q: 'Why are optical fiber sensors preferred inside oil refineries and high-voltage transformers?',
        a: 'All-glass dielectric cables carry no electrical sparks and remain immune to severe electromagnetic interference.',
      },
      {
        q: 'How do medical endoscopes maintain an unbroken visual picture even around sharp bends?',
        a: 'Coherent bundles align thousands of micrometer fibers in identical spatial order at both input and viewing faces.',
      },
    ],
  },
};
