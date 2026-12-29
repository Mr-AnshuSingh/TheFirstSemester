import { TopicDepth } from '@/types/syllabus';

export const BEEE_UNIT1_DEPTH: Record<string, TopicDepth> = {
  'beee:1:0': {
    intuition:
      'Think of alternating current like a piston sliding rhythmically back and forth inside an engine cylinder rather than flowing steadily down one pipe. Every complete cycle reverses electron push symmetrically, tracing sinusoidal voltage $v(t) = V_m\\sin(\\omega t + \\phi)$ where peak height $V_m$ sets amplitude, angular rate $\\omega = 2\\pi f$ sets how fast the cycle spins, and shift angle $\\phi$ records where the wave starts at clock zero.',
    definition:
      'An alternating sinusoidal waveform repeats periodically with period $T$, frequency $f = 1/T$, angular frequency $\\omega = 2\\pi f$, peak value $V_m$, and initial phase angle $\\phi$.',
    keyResults: [
      {
        formula: '$$v(t) = V_m \\sin(\\omega t + \\phi), \\qquad \\omega = 2\\pi f = \\frac{2\\pi}{T}, \\qquad f = \\frac{1}{T}$$',
        condition: 'India grid runs $f = 50\\text{ Hz}$ ($T = 20\\text{ ms}$, $\\omega = 100\\pi \\approx 314.16\\text{ rad/s}$); North America uses $60\\text{ Hz}$.',
        units: '$f$ in Hertz ($\\text{Hz}$); $\\omega$ in $\\text{rad/s}$; $T$ in $\\text{s}$',
      },
    ],
    derivation: [
      'Rotating a single-turn coil at constant angular speed $\\omega$ inside uniform magnetic field $B$ sweeps flux $\\Phi(t) = B A \\cos(\\omega t)$.',
      'By Faraday’s law $e = -d\\Phi/dt = \\omega B A \\sin(\\omega t) = V_m\\sin(\\omega t)$, explaining physically why AC power grids follow smooth pure sinusoids.',
      'Adding horizontal offset angle $\\phi$ ($v(t) = V_m\\sin(\\omega t + \\phi)$) captures whether a signal crosses upward zero early ($\\phi > 0$, leading) or delayed ($\\phi < 0$, lagging).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Reading $V_m, f, T, \\omega, \\phi$ and evaluating instantaneous $v(t_0)$',
        method: 'Match coefficients directly against $V_m\\sin(2\\pi f t + \\phi)$ and watch degrees vs radians carefully inside $\\sin(\\dots)$!',
      },
      {
        pattern: 'Time for first occurrence of peak or specified voltage',
        method: 'Set $\\omega t + \\phi = \\sin^{-1}(v/V_m)$ in **radians** before dividing by $\\omega$.',
      },
    ],
    workedExample: {
      title: 'Extracting AC waveform parameters and instantaneous value at t = 1/240 s',
      given: [
        'Sinusoidal voltage equation $v(t) = 200 \\sin\\!\\left(120\\pi t - \\frac{\\pi}{3}\\right)\\text{ V}$',
      ],
      steps: [
        'Compare directly with $V_m\\sin(\\omega t + \\phi)$: peak $V_m = 200\\text{ V}$, $\\omega = 120\\pi\\text{ rad/s}$, phase $\\phi = -\\pi/3\\text{ rad} = -60^\\circ$ (lagging).',
        'Frequency $f = \\omega/(2\\pi) = 120\\pi / (2\\pi) = 60\\text{ Hz}$, time period $T = 1/60 \\approx 16.67\\text{ ms}$.',
        'At $t = 1/240\\text{ s}$: angle $= 120\\pi(1/240) - \\pi/3 = \\pi/2 - \\pi/3 = \\pi/6\\text{ rad} = 30^\\circ$.',
        'Evaluate instantaneous voltage: $v(1/240) = 200\\sin(30^\\circ) = 200 \\times 0.5 = 100\\text{ V}$.',
      ],
      answer: '$V_m = 200\\text{ V}$, $f = 60\\text{ Hz}$, $T = 16.67\\text{ ms}$, $\\phi = -60^\\circ$, and $v = 100\\text{ V}$ at $t = 1/240\\text{ s}$.',
    },
    commonMistakes: [
      {
        slip: 'Mixing degrees and radians inside $V_m\\sin(\\omega t + \\phi)$, such as evaluating $\\sin(100\\pi t + 30)$ with $30$ treated as radians.',
        correction: '$\\omega t$ evaluates in radians; convert phase angle $\\phi$ from degrees to radians (or $\\omega t$ to degrees) before adding!',
      },
      {
        slip: 'Quoting cycle peak $V_m$ as the peak-to-peak voltage $V_{pp}$.',
        correction: 'Peak-to-peak spans from bottom crest to top crest ($V_{pp} = 2 V_m$).',
      },
    ],
    examAnswerSkeleton: [
      'Define AC alternating cycle vs pulsating DC, period $T$, frequency $f = 1/T$, angular velocity $\\omega = 2\\pi f$.',
      'Compare sine, square, sawtooth, and triangular periodic waves mathematically.',
      'Highlight sinusoidal advantage: preserves shape under differentiation, integration, and transformer coupling.',
    ],
    checkYourself: [
      {
        q: 'Why does AC power transmission favor pure sine waves rather than square waves?',
        a: 'Derivatives and integrals of sines stay single-frequency sines with zero harmonic transformer eddy heating or interference.',
      },
      {
        q: 'If a $50\\text{ Hz}$ waveform crosses zero heading upward at $t = 0$, at what instant does it first reach negative peak $-V_m$?',
        a: 'Three-quarters of a period later: $t = \\frac{3}{4}T = \\frac{3}{4}(20\\text{ ms}) = 15\\text{ ms}$.',
      },
    ],
  },

  'beee:1:1': {
    intuition:
      'Ask what "230 V" at a wall socket really means when the voltage swings from $+325\\text{ V}$ down through zero to $-325\\text{ V}$ fifty times every second! Averaging symmetric half-cycles gives zero net current, so engineers ask: what steady DC voltage warms a toaster coil identically over one full cycle? That quadratic heat average defines the RMS value ($V_m/\\sqrt{2}$), whereas rectifier DC gauges care about half-cycle mean amplitude ($2V_m/\\pi$).',
    definition:
      'The RMS (effective) value of periodic AC equals the equivalent DC magnitude delivering identical resistor heat over one period, while Average value tracks half-cycle mean area (for symmetric AC).',
    keyResults: [
      {
        formula: '$$V_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T [v(t)]^2\\,dt} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707 V_m \\ (\\text{sine})$$',
        condition: 'Universal definition holds for arbitrary shape; $V_m/\\sqrt{2}$ applies solely to pure sinusoids.',
        units: 'Volts ($\\text{V}$) or Amperes ($\\text{A}$)',
      },
      {
        formula: '$$V_{\\text{avg}} = \\frac{2}{T}\\int_0^{T/2} v(t)\\,dt = \\frac{2V_m}{\\pi} \\approx 0.637 V_m \\ (\\text{sine half-cycle})$$',
        condition: 'For asymmetric waves (rectified DC or pulses), average strictly over the full period $T$.',
        units: 'Volts ($\\text{V}$)',
      },
    ],
    derivation: [
      'Instantaneous power in load $R$ is $p(t) = [i(t)]^2 R = I_m^2 R \\sin^2(\\omega t)$.',
      'Equating average AC heating $I_{\\text{rms}}^2 R = \\frac{1}{2\\pi}\\int_0^{2\\pi} I_m^2 R \\sin^2\\theta\\,d\\theta$ gives $I_{\\text{rms}}^2 = \\frac{I_m^2}{2\\pi}\\int_0^{2\\pi} \\frac{1 - \\cos 2\\theta}{2}\\,d\\theta = \\frac{I_m^2}{2}$, yielding $I_{\\text{rms}} = I_m / \\sqrt{2}$.',
      'Full-cycle mean of a symmetric sine cancels to zero, so standard AC convention integrates positive half-cycle: $I_{\\text{avg}} = \\frac{1}{\\pi}\\int_0^\\pi I_m\\sin\\theta\\,d\\theta = \\frac{I_m}{\\pi}[-\\cos\\pi + \\cos 0] = \\frac{2 I_m}{\\pi}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'RMS & Average of non-sinusoidal piecewise waveforms (pulse, trapezoid, half-wave)',
        method: 'Integrate area directly over $0..T$ for full-cycle average; integrate squared segments over $0..T$, divide by $T$, then take square root for RMS.',
      },
      {
        pattern: 'Combined DC + AC RMS superposition',
        method: 'Orthogonal harmonics satisfy $I_{\\text{rms}} = \\sqrt{I_{\\text{DC}}^2 + I_{1,\\text{rms}}^2 + I_{2,\\text{rms}}^2}$ (never add DC and RMS magnitudes arithmetically!).',
      },
    ],
    workedExample: {
      title: 'RMS and Average values of a half-wave vs full-wave rectified 100 V peak sinusoid',
      given: [
        'Sinusoidal transformer secondary peak $V_m = 100\\text{ V}$',
        'Tested across ideal half-wave rectification vs full-wave rectification',
      ],
      steps: [
        'Half-wave conducts only on $[0, \\pi]$: full-cycle average $V_{\\text{dc,HW}} = \\frac{1}{2\\pi}\\int_0^\\pi 100\\sin\\theta\\,d\\theta = 100 / \\pi \\approx 31.83\\text{ V}$.',
        'Half-wave squared average runs across half period: $V_{\\text{rms,HW}} = \\sqrt{\\frac{1}{2\\pi}\\int_0^\\pi 100^2\\sin^2\\theta\\,d\\theta} = \\frac{V_m}{2} = 50.0\\text{ V}$.',
        'Full-wave doubles active pulses per cycle: $V_{\\text{dc,FW}} = 2V_m/\\pi = 200/\\pi \\approx 63.66\\text{ V}$, and $V_{\\text{rms,FW}} = V_m/\\sqrt{2} \\approx 70.71\\text{ V}$.',
      ],
      answer: 'Half-wave: $V_{\\text{avg}} \\approx 31.83\\text{ V}, V_{\\text{rms}} = 50.0\\text{ V}$; Full-wave: $V_{\\text{avg}} \\approx 63.66\\text{ V}, V_{\\text{rms}} \\approx 70.71\\text{ V}$.',
    },
    commonMistakes: [
      {
        slip: 'Taking half-wave RMS as $V_m / \\sqrt{2}$ instead of $V_m / 2$.',
        correction: 'Averaging squared half-waves over full period $2\\pi$ keeps active integral over $\\pi$ only, halving mean square from $V_m^2/2$ to $V_m^2/4$ ($\\implies V_m/2$).',
      },
      {
        slip: 'Using $0.707 V_m$ on square or triangular waveforms.',
        correction: '$0.707$ is strictly for pure sines: symmetric square has $V_{\\text{rms}} = V_m$, symmetric triangle has $V_{\\text{rms}} = V_m / \\sqrt{3}$.',
      },
    ],
    examAnswerSkeleton: [
      'Define RMS mathematically from Joule heating equivalence and average value from charge transfer area.',
      'Derive $V_{\\text{rms}} = V_m/\\sqrt{2}$ and $V_{\\text{avg}} = 2V_m/\\pi$ explicitly using $\\sin^2\\theta = \\frac{1 - \\cos 2\\theta}{2}$.',
      'Compare pure sine, half-wave rectified, full-wave rectified, and square wave values.',
    ],
    checkYourself: [
      {
        q: 'Which meters read true RMS vs average-responding scaled by $1.11$?',
        a: 'Moving-iron and true-RMS digital meters sense heating/squared signals; cheap PMMC rectifier multimeters measure average and scale by $1.11$ (accurate only on pure sines!).',
      },
      {
        q: 'Why does a standard Indian $230\\text{ V}$ appliance insulation need to survive $> 325\\text{ V}$ continuously?',
        a: 'Rated $230\\text{ V}$ is RMS—instantaneous crests hit $\\sqrt{2} \\times 230 \\approx 325.3\\text{ V}$ twice per cycle.',
      },
    ],
  },

  'beee:1:2': {
    intuition:
      'Form factor ($k_f = V_{\\text{rms}}/V_{\\text{avg}}$) measures waveform *peakedness*: a flat square brick spreads energy uniformly so RMS equals average ($k_f = 1.00$), whereas tall skinny lightning spikes pack heating energy ($\\text{RMS}$) far above flat mean area ($k_f > 1.5$). Peak factor ($k_p = V_m/V_{\\text{rms}}$) measures stress margin between insulation voltage limits ($V_m$) and effective delivered work ($V_{\\text{rms}}$).',
    definition:
      'Form factor ($k_f = V_{\\text{rms}} / V_{\\text{avg}}$) converts between average and RMS readings, while Peak/Crest factor ($k_p = V_m / V_{\\text{rms}}$) quantifies peak insulation stress relative to RMS.',
    keyResults: [
      {
        formula: '$$k_f = \\frac{V_{\\text{rms}}}{V_{\\text{avg}}} = \\frac{\\pi}{2\\sqrt{2}} \\approx 1.11 \\ (\\text{sine}), \\qquad k_p = \\frac{V_m}{V_{\\text{rms}}} = \\sqrt{2} \\approx 1.414 \\ (\\text{sine})$$',
        condition: 'Pure symmetric sinusoid; both factors drop identically to $1.00$ for symmetric square waves.',
        units: 'Dimensionless waveform ratios',
      },
    ],
    derivation: [
      'For pure sine wave, substitute $V_{\\text{rms}} = V_m/\\sqrt{2}$ and half-cycle $V_{\\text{avg}} = 2V_m/\\pi$.',
      'Divide cleanly: $k_f = (V_m/\\sqrt{2}) / (2V_m/\\pi) = \\pi / (2\\sqrt{2}) \\approx 3.14159 / 2.82843 \\approx 1.1107$.',
      'Compute Peak (Crest) factor: $k_p = V_m / (V_m/\\sqrt{2}) = \\sqrt{2} \\approx 1.4142$.',
      'For symmetric triangular wave ($V_{\\text{rms}} = V_m/\\sqrt{3}, V_{\\text{avg}} = V_m/2$), $k_f = 2/\\sqrt{3} \\approx 1.155$ and $k_p = \\sqrt{3} \\approx 1.732$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $k_f$ and $k_p$ for triangular, half-wave, and trapezoidal waves',
        method: 'Evaluate piecewise RMS and Average separately first, then divide cleanly to avoid mixing $1.11$ sine shortcuts onto non-sines.',
      },
    ],
    workedExample: {
      title: 'Form factor and Peak factor of a symmetric triangular voltage wave',
      given: [
        'Symmetric alternating triangular waveform oscillating linearly between $+60\\text{ V}$ and $-60\\text{ V}$ ($V_m = 60\\text{ V}$)',
      ],
      steps: [
        'Exploit linear symmetry over one quarter-cycle $v(t) = V_m(t / T_q)$: half-cycle mean height of a triangle is half peak: $V_{\\text{avg}} = V_m / 2 = 60 / 2 = 30.0\\text{ V}$.',
        'Square mean over $[0,1]$: $\\int_0^1 u^2\\,du = 1/3$, yielding $V_{\\text{rms}} = V_m / \\sqrt{3} = 60 / 1.73205 \\approx 34.64\\text{ V}$.',
        'Form Factor: $k_f = V_{\\text{rms}} / V_{\\text{avg}} = (1/\\sqrt{3}) / (1/2) = 2 / \\sqrt{3} \\approx 1.155$.',
        'Peak Factor: $k_p = V_m / V_{\\text{rms}} = \\sqrt{3} \\approx 1.732$.',
      ],
      answer: '$V_{\\text{avg}} = 30.0\\text{ V}$, $V_{\\text{rms}} \\approx 34.64\\text{ V}$, $k_f \\approx 1.155$, $k_p \\approx 1.732$.',
    },
    commonMistakes: [
      {
        slip: 'Swapping numerator and denominator in Form Factor or Peak Factor.',
        correction: 'Both ratios place the higher value on top so $k_f \\ge 1$ and $k_p \\ge 1$ (since $V_m \\ge V_{\\text{rms}} \\ge V_{\\text{avg}}$ on continuous periodic waves).',
      },
      {
        slip: 'Confusing Crest factor with Ripple factor.',
        correction: 'Crest factor ($V_m/V_{\\text{rms}}$) measures peak shock; Ripple factor ($\\sqrt{(V_{\\text{rms}}/V_{\\text{dc}})^2 - 1} = \\sqrt{k_f^2 - 1}$) measures AC hum riding atop DC.',
      },
    ],
    examAnswerSkeleton: [
      'Define $k_f = V_{\\text{rms}}/V_{\\text{avg}}$ and $k_p = V_m/V_{\\text{rms}}$ with exact engineering significance (meter scaling & insulation safety).',
      'Derive $1.11$ and $1.414$ for pure sine; tabulate sine, square ($1.0, 1.0$), triangle ($1.155, 1.732$), half-wave ($1.571, 2.0$).',
    ],
    checkYourself: [
      {
        q: 'If a non-sinusoidal computer PSU current spike shows Peak Factor $k_p = 3.2$, why do neutral wires overheat?',
        a: 'Sharp narrow pulses deliver huge RMS heating current for modest apparent load average, requiring oversized cabling and breaker derating.',
      },
      {
        q: 'Can Form Factor $k_f$ ever fall strictly below $1.0$?',
        a: 'No—by Cauchy–Schwarz inequality, root-mean-square always equals or exceeds mean magnitude ($k_f = 1.0$ solely for constant flat DC or symmetric square).',
      },
    ],
  },

  'beee:1:3': {
    intuition:
      'Adding shifted sine waves like $30\\sin(\\omega t + 25^\\circ) + 50\\sin(\\omega t - 40^\\circ)$ by trig identities is tedious misery. Freeze the spinning frequency clock at $\\omega$ and represent every sine simply as an arrow (Phasor) fixed at its RMS length and starting angle $\\theta$: adding shifted AC waves turns instantly into basic 2D vector tip-to-tail triangles ($a + jb$), while **CIVIL** locks phase sense—in a **C**apacitor **I** leads **V**, while **V** leads **I** in **L**.',
    definition:
      'A phasor represents a constant-frequency sinusoid as a complex rotating-reference vector $\\mathbf{V} = V\\angle\\theta = V(\\cos\\theta + j\\sin\\theta) = V_x + jV_y$ ($j = \\sqrt{-1}$) supporting rapid polar/rectangular circuit arithmetic.',
    keyResults: [
      {
        formula: '$$\\mathbf{V} = V\\angle\\theta = V_x + j V_y \\iff V = \\sqrt{V_x^2 + V_y^2}, \\quad \\theta = \\operatorname{atan2}(V_y, V_x)$$',
        condition: 'Rectangular ($a + jb$) excels at addition/subtraction; Polar ($M\\angle\\theta$) excels at multiplication/division ($Z = V/I$).',
        units: 'Magnitude $V$ (RMS by AC power convention); angle in degrees/rad',
      },
      {
        formula: '$$\\mathbf{V}_R = I R \\ (0^\\circ), \\qquad \\mathbf{V}_L = j X_L \\mathbf{I} \\ (+90^\\circ), \\qquad \\mathbf{V}_C = -j X_C \\mathbf{I} \\ (-90^\\circ)$$',
        condition: 'Steady-state AC element laws ($X_L = \\omega L$, $X_C = 1/(\\omega C)$); pure $R$ holds zero phase lag.',
        units: 'Reactances $X_L, X_C$ in $\\Omega$',
      },
    ],
    derivation: [
      'Euler’s formula writes $V_m\\sin(\\omega t + \\theta) = \\operatorname{Im}(V_m e^{j\\theta} e^{j\\omega t})$.',
      'Across a linear circuit at single frequency $\\omega$, factor $e^{j\\omega t}$ cancels identically from every node KCL and loop KVL equation, leaving constant complex RMS phasors $\\mathbf{V} = (V_m/\\sqrt{2})\\angle\\theta$.',
      'Since $d/dt$ brings down factor $+j\\omega$, inductor law $v = L\\,di/dt$ turns algebraically into $\\mathbf{V}_L = j\\omega L \\mathbf{I}$ ($V_L$ leads $I$ by $+90^\\circ$), while capacitor $i = C\\,dv/dt$ turns into $\\mathbf{V}_C = \\frac{1}{j\\omega C}\\mathbf{I} = -j X_C \\mathbf{I}$ ($I$ leads $V_C$ by $+90^\\circ$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Phasor addition & division across AC branches',
        method: 'Convert polar vectors into rectangular $(x + jy)$ before summing/subtracting; convert into polar $M\\angle\\theta$ before dividing $\\mathbf{I} = \\mathbf{V}/\\mathbf{Z}$.',
      },
      {
        pattern: 'Quadrant correction when finding angle $\\theta = \\tan^{-1}(y/x)$',
        method: 'Whenever real component $x < 0$ (Quadrants II or III), add or subtract $180^\\circ$ to calculator $\\tan^{-1}(y/x)$ so vector points in the true quadrant!',
      },
    ],
    workedExample: {
      title: 'Resultant sum and quotient of two quadrature AC phasors',
      given: [
        'Series coil voltages $\\mathbf{V}_1 = 40\\angle 0^\\circ\\text{ V}$ and $\\mathbf{V}_2 = 30\\angle 90^\\circ\\text{ V}$',
        'Circuit current phasor $\\mathbf{I} = 2.5\\angle -16.87^\\circ\\text{ A}$',
      ],
      steps: [
        'Convert to rectangular coordinates: $\\mathbf{V}_1 = 40 + j0\\text{ V}$, $\\mathbf{V}_2 = 0 + j30\\text{ V}$.',
        'Sum resultant supply voltage: $\\mathbf{V} = \\mathbf{V}_1 + \\mathbf{V}_2 = 40 + j30\\text{ V}$.',
        'Convert resultant back to polar: $|V| = \\sqrt{40^2 + 30^2} = \\sqrt{2500} = 50.0\\text{ V}$, $\\theta = \\tan^{-1}(30/40) \\approx 36.87^\\circ$.',
        'Compute circuit impedance via polar division: $\\mathbf{Z} = \\mathbf{V} / \\mathbf{I} = (50\\angle 36.87^\\circ) / (2.5\\angle -16.87^\\circ) = 20\\angle 53.74^\\circ\\ \\Omega$.',
      ],
      answer: '$\\mathbf{V} = 40 + j30\\text{ V} = 50\\angle 36.87^\\circ\\text{ V}$; impedance $\\mathbf{Z} = 20\\angle 53.74^\\circ\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Adding AC RMS voltmeter readings arithmetically across resistor and inductor ($V_{\\text{total}} = V_R + V_L$).',
        correction: '$V_R$ and $V_L$ sit $90^\\circ$ out of phase, so $V = \\sqrt{V_R^2 + V_L^2}$—arithmetic addition fails completely!',
      },
      {
        slip: 'Multiplying two phasor vectors inside rectangular form wrong or mixing $\\cos$ and $\\sin$ phasor references in the same equation.',
        correction: 'Keep one fixed reference (all $\\sin(\\omega t + \\theta)$ or all $\\cos(\\omega t + \\theta)$) before setting angles.',
      },
    ],
    examAnswerSkeleton: [
      'Define phasor representation and clarify why only equal-frequency sinusoids add via phasors.',
      'Explain Lead ($\\phi > 0$, counterclockwise), Lag ($\\phi < 0$, clockwise), and In-phase with time-domain + phasor diagrams.',
      'Present polar–rectangular conversions and mnemonic **CIVIL** for $R, L, C$ phase shifts.',
    ],
    checkYourself: [
      {
        q: 'Can you add a $50\\text{ Hz}$ voltage phasor and a $150\\text{ Hz}$ third-harmonic phasor on the same stationary diagram?',
        a: 'No—relative phase shifts continuously at difference frequency $100\\text{ Hz}$, invalidating single static phasor addition.',
      },
      {
        q: 'Across a series RC branch, if $V_R = 12\\text{ V}$ and $V_C = 16\\text{ V}$, what is the supply RMS voltage?',
        a: '$V = \\sqrt{12^2 + 16^2} = 20\\text{ V}$ ($3:4:5$ quadrature phasor triangle).',
      },
    ],
  },

  'beee:1:4': {
    intuition:
      'Think of apparent AC power ($S = VI$, $\\text{VA}$) like ordering a mug of frothy espresso: useful active power ($P = VI\\cos\\phi$, $\\text{W}$) is the hot coffee turning motors and heating lamps, while reactive power ($Q = VI\\sin\\phi$, $\\text{VAr}$) is the sloshing foam bouncing magnetizing energy back and forth each half-cycle without net work—yet filling copper cables anyway! Tightening power factor $\\cos\\phi = P/S \\to 1$ slims wasteful $I^2R$ grid heating.',
    definition:
      'Impedance $\\mathbf{Z} = R + jX$ (reciprocal admittance $\\mathbf{Y} = G + jB$) opposes AC current flow, forming right-angled Impedance and Power triangles governed by power factor $\\cos\\phi = P/S$.',
    keyResults: [
      {
        formula: '$$\\mathbf{Z} = R + j(X_L - X_C), \\qquad |Z| = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad \\mathbf{Y} = \\frac{1}{\\mathbf{Z}} = G + jB$$',
        condition: 'Inductive when $X_L > X_C$ ($\\phi > 0$, current lags $V$); Capacitive when $X_C > X_L$; Series Resonance at $X_L = X_C$ ($f_r = \\frac{1}{2\\pi\\sqrt{LC}}$).',
        units: '$Z, R, X$ in $\\Omega$; $Y, G, B$ in Siemens ($\\text{S}$)',
      },
      {
        formula: '$$S = VI\\ [\\text{VA}], \\qquad P = VI\\cos\\phi\\ [\\text{W}], \\qquad Q = VI\\sin\\phi\\ [\\text{VAr}], \\qquad S^2 = P^2 + Q^2$$',
        condition: 'Power factor $\\text{pf} = \\cos\\phi = R/|Z| = P/S$ always includes "lagging" or "leading" label.',
        units: '$P$ in $\\text{W}$, $Q$ in $\\text{VAr}$, $S$ in $\\text{VA}$',
      },
    ],
    derivation: [
      'Take current $\\mathbf{I} = I\\angle 0^\\circ$ as reference across series $R$-$L$-$C$; voltage drops sum $\\mathbf{V} = I[R + j(X_L - X_C)] = I\\mathbf{Z}$, fixing impedance triangle hypotenuse $|Z| = \\sqrt{R^2 + X^2}$ and phase $\\phi = \\tan^{-1}(X/R)$.',
      'Scaling every side of that triangle by $I^2$ converts resistor voltage to Active Power $P = I^2 R = VI\\cos\\phi$, reactance drop to Reactive Power $Q = I^2 X = VI\\sin\\phi$, and total voltage to Apparent Power $S = I^2 |Z| = VI$.',
      'When $X_L = X_C$, inductive and capacitive voltages cancel completely ($\\mathbf{V}_L + \\mathbf{V}_C = 0$), leaving minimum impedance $Z = R$, maximum current $V/R$, and unity power factor $\\cos\\phi = 1$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Solving series $RLC$ circuit ($Z, I, \\text{pf}, P, Q, S$) & resonance frequency',
        method: 'Evaluate $X_L = 2\\pi f L$ and $X_C = 1/(2\\pi f C)$ first, form $X = X_L - X_C$, compute $|Z| = \\sqrt{R^2 + X^2}$, then draw power triangle.',
      },
      {
        pattern: 'Parallel AC branches using Admittance $Y = Y_1 + Y_2$',
        method: 'Note conductance $G = R/(R^2 + X^2)$ is *NOT* $1/R$ unless $X = 0$! Convert $\\mathbf{Y} = 1/\\mathbf{Z}$ carefully in complex algebra.',
      },
    ],
    workedExample: {
      title: 'Impedance, current, and power triangle in an inductive series RLC branch',
      given: [
        'AC supply $V = 200\\text{ V}$ at $50\\text{ Hz}$ feeding series $R = 24\\ \\Omega$, $X_L = 50\\ \\Omega$, $X_C = 18\\ \\Omega$',
      ],
      steps: [
        'Net series reactance: $X = X_L - X_C = 50 - 18 = +32\\ \\Omega$ (inductive).',
        'Circuit impedance magnitude: $|Z| = \\sqrt{24^2 + 32^2} = \\sqrt{576 + 1024} = 40.0\\ \\Omega$; current $I = V/|Z| = 200 / 40 = 5.0\\text{ A}$.',
        'Power factor: $\\cos\\phi = R/|Z| = 24/40 = 0.60\\text{ lagging}$ ($\\sin\\phi = 32/40 = 0.80$, $\\phi = +53.13^\\circ$).',
        'Power triangle: Apparent $S = 200 \\times 5 = 1000\\text{ VA}$, Active $P = S\\cos\\phi = 600\\text{ W}$ ($= I^2 R$), Reactive $Q = S\\sin\\phi = 800\\text{ VAr}$.',
      ],
      answer: '$Z = 40\\ \\Omega$, $I = 5.0\\text{ A}$, $\\text{pf} = 0.60\\text{ lagging}$, $P = 600\\text{ W}$, $Q = 800\\text{ VAr}$, $S = 1000\\text{ VA}$.',
    },
    commonMistakes: [
      {
        slip: 'Taking conductance $G = 1/R$ inside $\\mathbf{Y} = 1/(R + jX)$.',
        correction: 'Complex conjugate rationalizing gives $G = \\frac{R}{R^2 + X^2}$ and susceptance $B = \\frac{-X}{R^2 + X^2}$!',
      },
      {
        slip: 'Reporting numerical $\\cos\\phi = 0.8$ without specifying lagging or leading.',
        correction: 'By convention, lagging pf signifies an inductive load (current trails voltage); leading pf signifies capacitive load—marks are docked when omitted.',
      },
    ],
    examAnswerSkeleton: [
      'Draw Impedance Triangle ($R, X, |Z|$) alongside Voltage and Power Triangles ($P, Q, S$).',
      'Quote $Z = R + j(X_L - X_C)$, $\\mathbf{Y} = G + jB$, $P = VI\\cos\\phi$, $Q = VI\\sin\\phi$, $S = VI$.',
      'Explain Series Resonance ($f_r = 1/(2\\pi\\sqrt{LC})$, $Q$-factor voltage magnification) and economic penalty of low pf.',
    ],
    checkYourself: [
      {
        q: 'At series resonance $X_L = X_C$, can individual voltages $V_L$ and $V_C$ exceed supply voltage $V$?',
        a: 'Yes! By quality factor $Q_r$, $V_L = V_C = Q_r V \\gg V$ because $V_L$ and $V_C$ stand $180^\\circ$ opposite and cancel externally.',
      },
      {
        q: 'Does a pure capacitor or pure inductor consume any average active watts over a cycle?',
        a: 'Zero watts ($\\cos 90^\\circ = 0$): energy stored during one quarter-cycle returns $100\\%$ to the source on the next.',
      },
    ],
  },

  'beee:1:5': {
    intuition:
      'Rather than pumping city power down two heavy oscillating pulses that drop to zero twice per cycle like single-phase lamps flickering, imagine three equally spaced pistons firing $120^\\circ$ apart onto one crankshaft! Their combined instantaneous three-phase power stays completely smooth and constant, three wires deliver far more power using half the copper of three separate pairs, and balanced return currents cancel cleanly to zero!',
    definition:
      'A three-phase AC supply comprises three identical sinusoidal voltages equal in magnitude and frequency but displaced sequentially by $120^\\circ$ ($2\\pi/3\\text{ rad}$), summing instantaneously to zero in balanced operation.',
    keyResults: [
      {
        formula: '$$v_R = V_m\\sin(\\omega t), \\quad v_Y = V_m\\sin(\\omega t - 120^\\circ), \\quad v_B = V_m\\sin(\\omega t - 240^\\circ)$$',
        condition: 'Standard $R$–$Y$–$B$ positive phase sequence; instantaneous algebraic sum $v_R + v_Y + v_B \\equiv 0$ identically at every instant $t$.',
        units: 'Volts ($\\text{V}$)',
      },
      {
        formula: '$$P_{\\text{inst}}(t) = 3 V_{\\text{ph}} I_{\\text{ph}} \\cos\\phi = \\text{constant (zero double-frequency pulsation)}$$',
        condition: 'Balanced linear three-phase load guarantees ripple-free mechanical motor torque.',
        units: 'Watts ($\\text{W}$)',
      },
    ],
    derivation: [
      'Place three identical stator armature coils geometrically $120^\\circ$ apart around an alternator; rotating one uniform $2$-pole rotor generates equal peak EMFs spaced by $\\pm 120^\\circ$.',
      'Expand phasor sum $1\\angle 0^\\circ + 1\\angle -120^\\circ + 1\\angle -240^\\circ = 1 + (-\\frac{1}{2} - j\\frac{\\sqrt{3}}{2}) + (-\\frac{1}{2} + j\\frac{\\sqrt{3}}{2}) = 0$.',
      'Because instantaneous neutral return current sums zero ($i_R + i_Y + i_B = 0$), three conductors do the job of six wires, slashing line copper mass up to $25\\%$ at identical power and voltage loss.',
      'Summing instantaneous powers $v_R i_R + v_Y i_Y + v_B i_B$ cancels all $\\cos(2\\omega t)$ ripples symmetrically, giving constant power without torsional vibration.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verifying instantaneous voltage or current sum across 3 phases',
        method: 'Evaluate $v_R + v_Y + v_B$ numerically at arbitrary time $\\omega t$ or expand $\\sin(\\omega t \\mp 120^\\circ)$ via trig sum identities to verify zero.',
      },
      {
        pattern: 'Engineering comparison: 3-phase vs single-phase systems',
        method: 'List copper savings, constant non-pulsating torque, self-starting rotating magnetic field in motors, higher kVA frame rating, and simple Star–Delta dual voltage access ($415\\text{ V}/240\\text{ V}$).',
      },
    ],
    workedExample: {
      title: 'Instantaneous phase voltages and zero return-neutral proof at wt = 30 deg',
      given: [
        'Balanced $R$–$Y$–$B$ three-phase alternator output with phase peak $V_m = 200\\text{ V}$',
        'Sample instant $\\omega t = 30^\\circ$',
      ],
      steps: [
        'Red phase: $v_R = 200\\sin(30^\\circ) = 200(0.5) = +100.0\\text{ V}$.',
        'Yellow phase ($120^\\circ$ behind $R$): $v_Y = 200\\sin(30^\\circ - 120^\\circ) = 200\\sin(-90^\\circ) = -200.0\\text{ V}$.',
        'Blue phase ($240^\\circ$ behind $R$): $v_B = 200\\sin(30^\\circ - 240^\\circ) = 200\\sin(-210^\\circ) = 200(+0.5) = +100.0\\text{ V}$.',
        'Sum all three lines: $v_R + v_Y + v_B = +100.0 - 200.0 + 100.0 = 0\\text{ V}$.',
      ],
      answer: '$v_R = +100\\text{ V}$, $v_Y = -200\\text{ V}$, $v_B = +100\\text{ V}$, proving instantaneous sum is identically $0\\text{ V}$.',
    },
    commonMistakes: [
      {
        slip: 'Explaining that single-phase power cannot run electric motors efficiently or smoothly.',
        correction: 'Even single-phase fans work using auxiliary phase-splitters; 3-phase naturally creates a smooth rotating magnetic field directly without capacitors or start switches.',
      },
      {
        slip: 'Confusing line-to-line RMS voltage ($415\\text{ V}$) with line-to-neutral phase voltage ($240\\text{ V}$).',
        correction: 'Line-to-line voltage combines two $120^\\circ$-shifted phases vectorially: $V_{RY} = \\sqrt{3} V_R$.',
      },
    ],
    examAnswerSkeleton: [
      'Define balanced three-phase waveforms ($0^\\circ, -120^\\circ, -240^\\circ$) with both time-domain and phasor diagrams.',
      'Prove $v_R + v_Y + v_B = 0$ mathematically.',
      'Enumerate $5$ key industrial advantages: rotating field, constant torque/power, copper savings, higher rating per frame, dual distribution voltage.',
    ],
    checkYourself: [
      {
        q: 'If a single-phase home load connects across Red wire and Neutral wire in a 415 V Star feeder, what voltage does it receive?',
        a: '$415 / \\sqrt{3} \\approx 240\\text{ V}$ standard domestic supply.',
      },
      {
        q: 'Does instantaneous 3-phase power pulsate at $2f$ like single-phase AC?',
        a: 'No—balanced 3-phase instantaneous power stays completely flat and constant over the entire AC cycle.',
      },
    ],
  },

  'beee:1:6': {
    intuition:
      'Think of Star ($Y$) and Delta ($\\Delta$) like series-neutral vs direct cross-wire connections across the same three coils. In **Star**, two opposite coils connect nose-to-tail across any pair of outer wires ($120^\\circ$ apart), stretching line voltage by $\\sqrt{3}$ while keeping coil current identical to wire current ($I_L = I_{\\text{ph}}$). In **Delta**, each coil sits directly across two line wires ($V_L = V_{\\text{ph}}$) while every node splits current $\\sqrt{3}\\times$ ($I_L = \\sqrt{3}I_{\\text{ph}}$)—yet total power equation $\\sqrt{3} V_L I_L \\cos\\phi$ stays amazingly identical!',
    definition:
      'Phase sequence sets the chronological order ($R$–$Y$–$B$) coils peak; balanced loads draw equal currents at equal phase angles across all phases, obeying Star ($V_L = \\sqrt{3}V_{\\text{ph}}, I_L = I_{\\text{ph}}$) and Delta ($V_L = V_{\\text{ph}}, I_L = \\sqrt{3}I_{\\text{ph}}$) relations.',
    keyResults: [
      {
        formula: '$$\\text{Star } (Y):\\ V_L = \\sqrt{3}V_{\\text{ph}}, \\ I_L = I_{\\text{ph}} \\qquad \\text{Delta } (\\Delta):\\ V_L = V_{\\text{ph}}, \\ I_L = \\sqrt{3}I_{\\text{ph}}$$',
        condition: 'Balanced 3-phase voltages/impedances ($|Z_R| = |Z_Y| = |Z_B|$); identical Delta load draws $3\\times$ the power of Star on the same line.',
        units: '$V_L, V_{\\text{ph}}$ in $\\text{V}$; $I_L, I_{\\text{ph}}$ in $\\text{A}$',
      },
      {
        formula: '$$P = \\sqrt{3}\\,V_L I_L \\cos\\phi, \\qquad Q = \\sqrt{3}\\,V_L I_L \\sin\\phi, \\qquad S = \\sqrt{3}\\,V_L I_L$$',
        condition: 'Universal balanced 3-phase formula applies to **BOTH** Star and Delta ($\\phi$ = impedance angle between *phase* $V_{\\text{ph}}$ and *phase* $I_{\\text{ph}}$!).',
        units: '$P$ in $\\text{W}$, $Q$ in $\\text{VAr}$, $S$ in $\\text{VA}$',
      },
    ],
    derivation: [
      'In Star ($Y$), neutral meets all coil starts; line voltage $\\mathbf{V}_{RY} = \\mathbf{V}_R - \\mathbf{V}_Y = V_{\\text{ph}}(1\\angle 0^\\circ - 1\\angle -120^\\circ) = \\sqrt{3}V_{\\text{ph}}\\angle 30^\\circ$, proving $V_L = \\sqrt{3}V_{\\text{ph}}$ leading phase by $30^\\circ$, while wire connects straight into coil ($I_L = I_{\\text{ph}}$).',
      'In Delta ($\\Delta$), coils bridge directly across lines ($V_L = V_{\\text{ph}}$); KCL at wire junction gives $\\mathbf{I}_R = \\mathbf{I}_{RY} - \\mathbf{I}_{BR} = \\sqrt{3} I_{\\text{ph}}\\angle -30^\\circ$.',
      'Evaluating $3 V_{\\text{ph}} I_{\\text{ph}}\\cos\\phi$ gives $3(V_L/\\sqrt{3})I_L\\cos\\phi = \\sqrt{3} V_L I_L \\cos\\phi$ in Star and $3 V_L (I_L/\\sqrt{3})\\cos\\phi = \\sqrt{3}V_L I_L\\cos\\phi$ in Delta identically.',
      'Reversing ANY two supply wires reverses phase sequence ($R$–$B$–$Y$), reversing motor rotation; unbalanced loads create non-zero neutral current $\\mathbf{I}_N = \\mathbf{I}_R + \\mathbf{I}_Y + \\mathbf{I}_B \\neq 0$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Star-vs-Delta 3-phase line/phase voltages, currents, and total power',
        method: 'Establish $V_{\\text{ph}}$ first ($V_L/\\sqrt{3}$ for Star, $V_L$ for Delta), divide by $|Z_{\\text{ph}}|$ to get $I_{\\text{ph}}$, apply $\\phi = \\tan^{-1}(X/R)$ from phase impedance, then compute $\\sqrt{3} V_L I_L \\cos\\phi$.',
      },
      {
        pattern: 'Unbalanced 4-wire Star neutral current & open-neutral shift',
        method: 'Solve each phase branch $\\mathbf{I}_k = \\mathbf{V}_k / \\mathbf{Z}_k$ cleanly as complex vectors, then add $\\mathbf{I}_N = -(\\mathbf{I}_R + \\mathbf{I}_Y + \\mathbf{I}_B)$ in rectangular form.',
      },
    ],
    workedExample: {
      title: 'Balanced Star load current and 3-phase power vs Delta equivalent',
      given: [
        'Balanced $400\\text{ V}$, $50\\text{ Hz}$ 3-phase supply feeding Star-connected coils with $Z_{\\text{ph}} = 16 + j12\\ \\Omega$ each',
      ],
      steps: [
        'Phase impedance magnitude: $|Z_{\\text{ph}}| = \\sqrt{16^2 + 12^2} = 20.0\\ \\Omega$, $\\cos\\phi = R/|Z| = 16/20 = 0.80\\text{ lagging}$.',
        'Star phase voltage: $V_{\\text{ph}} = V_L / \\sqrt{3} = 400 / \\sqrt{3} \\approx 230.94\\text{ V}$.',
        'Phase & line current: $I_L = I_{\\text{ph}} = V_{\\text{ph}} / |Z_{\\text{ph}}| = (400/\\sqrt{3}) / 20 = 20/\\sqrt{3} \\approx 11.55\\text{ A}$.',
        'Total 3-phase active power: $P_Y = \\sqrt{3} V_L I_L \\cos\\phi = \\sqrt{3}(400)(20/\\sqrt{3})(0.80) = 400 \\times 20 \\times 0.80 = 6400\\text{ W}$ ($6.40\\text{ kW}$, $S = 8.0\\text{ kVA}$, $Q = 4.8\\text{ kVAr}$).',
        'Reconnecting identical coils in Delta raises phase voltage to $400\\text{ V}$, tripling power to $P_\\Delta = 3 P_Y = 19.2\\text{ kW}$.',
      ],
      answer: 'Star: $V_{\\text{ph}} \\approx 230.9\\text{ V}$, $I_L = I_{\\text{ph}} \\approx 11.55\\text{ A}$, $P = 6.40\\text{ kW}$ ($0.80\\text{ lag}$); in Delta $P$ triples to $19.2\\text{ kW}$.',
    },
    commonMistakes: [
      {
        slip: 'Measuring power factor angle $\\phi$ between *line* voltage $\\mathbf{V}_L$ and *line* current $\\mathbf{I}_L$ instead of *phase* voltage/current.',
        correction: 'Star line voltage leads phase voltage by $30^\\circ$—always compute $\\cos\\phi$ strictly from the load coil’s own impedance $R/|Z_{\\text{ph}}|$!',
      },
      {
        slip: 'Using $3 V_L I_L \\cos\\phi$ instead of $\\sqrt{3} V_L I_L \\cos\\phi$.',
        correction: 'Factor $3$ multiplies *phase* ($3 V_{\\text{ph}} I_{\\text{ph}}$); replacing one phase by $V_L/\\sqrt{3}$ drops $3/\\sqrt{3} = \\sqrt{3}$.',
      },
    ],
    examAnswerSkeleton: [
      'Define phase sequence ($R$–$Y$–$B$ vs $R$–$B$–$Y$) and balanced vs unbalanced loads.',
      'Derive Star $V_L = \\sqrt{3}V_{\\text{ph}}$ and Delta $I_L = \\sqrt{3}I_{\\text{ph}}$ via phasor subtraction.',
      'Prove universal $P = \\sqrt{3}V_L I_L \\cos\\phi$ and explain Two-Wattmeter measurement ($W_1 + W_2 = P$, $\\tan\\phi = \\sqrt{3}(W_1 - W_2)/(W_1 + W_2)$).',
    ],
    checkYourself: [
      {
        q: 'Why do Star–Delta motor starters start heavy 3-phase induction motors in Star before switching to Delta?',
        a: 'Starting in Star slashes phase voltage by $1/\\sqrt{3}$, cutting excessive inrush line starting current to strictly $1/3$ of Delta direct-on-line!',
      },
      {
        q: 'In an unbalanced 4-wire Star system, what risks arise if the Neutral wire accidentally breaks?',
        a: 'Imbalance shifts neutral voltage off center—starving heavy phases with undervoltage while blowing light-phase appliances with dangerous overvoltage up to $400\\text{ V}$!',
      },
    ],
  },
};
