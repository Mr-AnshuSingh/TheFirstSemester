import { TopicDepth } from '@/types/syllabus';
import { BEEE_UNIT1_DEPTH } from './beeeUnit1';
import { BEEE_UNIT2_DEPTH } from './beeeUnit2';
import { BEEE_UNIT3_DEPTH } from './beeeUnit3';
import { BEEE_UNIT4_DEPTH } from './beeeUnit4';
import { BEEE_UNIT5_DEPTH } from './beeeUnit5';

export const BEEE_DEPTH: Record<string, TopicDepth> = {
  // =========================================================================
  // UNIT 0: Basic Electrical Circuits (beee:0:0 – beee:0:7)
  // =========================================================================
  'beee:0:0': {
    intuition:
      'Every electrical circuit is built from elements that either inject energy into the network or absorb, store, and release it. Picture a municipal water loop: a powered booster pump represents an active source pushing fluid uphill, while a narrow valve acts as a resistor turning pressure drop into heat. A heavy inline paddlewheel plays the role of an inductor that opposes abrupt changes in flow speed, and a stretchy rubber accumulator bladder mirrors a capacitor that cushions sudden swings in water pressure. Understanding which components supply net energy and which merely dissipate or temporarily hold it lets you predict transient spikes as well as steady DC behavior.',
    definition:
      'Active elements (such as independent/dependent voltage and current sources, operational amplifiers, and transistors when biased) can deliver net average electrical power to an external circuit over a cycle. Passive elements cannot generate net energy: a resistor ($R$) strictly dissipates electrical power as heat, whereas an ideal inductor ($L$) and ideal capacitor ($C$) store energy in magnetic and electric fields respectively without net dissipation over a full periodic cycle.',
    keyResults: [
      {
        formula: '$v_R(t) = i(t) R, \\quad p_R(t) = i^2(t) R = \\frac{v_R^2(t)}{R}$',
        condition: 'Ideal linear time-invariant resistor',
        units: '$v_R$ in $\\text{V}$, $i$ in $\\text{A}$, $R$ in $\\Omega$, $p_R$ in $\\text{W}$',
      },
      {
        formula: '$v_L(t) = L\\frac{di}{dt}, \\quad w_L(t) = \\frac{1}{2} L i^2(t)$',
        condition: 'Ideal inductor; acts as a short circuit ($v_L = 0$) in steady DC',
        units: '$L$ in $\\text{H}$, $w_L$ in $\\text{J}$',
      },
      {
        formula: '$i_C(t) = C\\frac{dv}{dt}, \\quad w_C(t) = \\frac{1}{2} C v^2(t)$',
        condition: 'Ideal capacitor; acts as an open circuit ($i_C = 0$) in steady DC',
        units: '$C$ in $\\text{F}$, $w_C$ in $\\text{J}$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Active vs. passive classification from power sign',
        method:
          'Compute $p = v \\cdot i$ using passive sign convention (current entering the positive terminal). Positive $p$ indicates absorption (passive behavior); sustained negative $p$ indicates energy delivery (active behavior).',
      },
      {
        pattern: 'DC steady-state stored energy in RLC networks',
        method:
          'Replace every ideal inductor with a short circuit and every ideal capacitor with an open circuit, solve the remaining resistive network for $I_L$ and $V_C$, and evaluate $w_L = \\frac{1}{2}L I_L^2$ and $w_C = \\frac{1}{2}C V_C^2$.',
      },
      {
        pattern: 'Instantaneous terminal response from piecewise waveforms',
        method:
          'Differentiate linear current ramps for $v_L = L\\,di/dt$ or integrate current pulses for capacitor voltage $v_C(t) = v_C(0) + \\frac{1}{C}\\int_0^t i(\\tau)\\,d\\tau$.',
      },
    ],
    workedExample: {
      title: 'DC Steady-State Energy in a Series-Parallel RLC Network',
      given: [
        'Ideal DC battery $V_s = 24\\ \\text{V}$',
        'Series branch containing $R_1 = 6\\ \\Omega$ and inductor $L = 40\\ \\text{mH}$',
        'Load resistor $R_2 = 10\\ \\Omega$ connected in parallel with capacitor $C = 250\\ \\mu\\text{F}$ across the output',
      ],
      steps: [
        'At DC steady state, $\\frac{di}{dt} = 0$ so the $40\\ \\text{mH}$ inductor behaves as a short circuit ($0\\ \\Omega$), and $\\frac{dv}{dt} = 0$ so the $250\\ \\mu\\text{F}$ capacitor acts as an open circuit.',
        'Total loop resistance seen by the $24\\ \\text{V}$ active battery is $R_{\\text{eq}} = R_1 + R_2 = 6 + 10 = 16\\ \\Omega$.',
        'Steady inductor current is $I_L = \\frac{24}{16} = 1.50\\ \\text{A}$, and steady capacitor voltage equals the drop across $R_2$: $V_C = 1.50 \\times 10 = 15.0\\ \\text{V}$.',
        'Compute magnetic energy: $w_L = \\frac{1}{2} L I_L^2 = 0.5 \\times 0.040 \\times (1.50)^2 = 0.045\\ \\text{J} = 45.0\\ \\text{mJ}$.',
        'Compute electrostatic energy: $w_C = \\frac{1}{2} C V_C^2 = 0.5 \\times (250 \\times 10^{-6}) \\times (15.0)^2 = 0.028125\\ \\text{J} \\approx 28.13\\ \\text{mJ}$.',
        'Check power conservation: battery delivers $P_{\\text{del}} = 24 \\times 1.50 = 36.0\\ \\text{W}$, matching heat dissipated in $R_1$ and $R_2$: $(1.50)^2(6 + 10) = 36.0\\ \\text{W}$.',
      ],
      answer:
        '$I_L = 1.50\\ \\text{A}$, $V_C = 15.0\\ \\text{V}$, $w_L = 45.0\\ \\text{mJ}$, $w_C = 28.13\\ \\text{mJ}$ (active source supplies $36.0\\ \\text{W}$)',
    },
    commonMistakes: [
      {
        slip: 'Treating capacitors as short circuits and inductors as open circuits at DC steady state.',
        correction:
          'At constant DC, $dv/dt = 0 \\implies i_C = 0$ (open circuit), while $di/dt = 0 \\implies v_L = 0$ (short circuit). Only instantaneous switching ($t = 0^+$) opposes jumps in $v_C$ and $i_L$.',
      },
      {
        slip: 'Classifying a transformer or step-up passive network as an active element because voltage increases.',
        correction:
          'A transformer raises voltage only by lowering current proportionally ($V_1 I_1 \\approx V_2 I_2$); average output power never exceeds input power, so it is strictly passive.',
      },
      {
        slip: 'Forgetting to convert $\\text{mH}$ ($10^{-3}\\ \\text{H}$) or $\\mu\\text{F}$ ($10^{-6}\\ \\text{F}$) before computing energy.',
        correction:
          'Always convert $L$ to Henries ($\\text{H}$) and $C$ to Farads ($\\text{F}$) so $w_L$ and $w_C$ evaluate cleanly in Joules ($\\text{J}$).',
      },
    ],
    examAnswerSkeleton: [
      'Define active elements (capable of net energy delivery, e.g., sources, biased amplifiers) vs. passive elements (dissipative $R$ or lossless storage $L, C$).',
      'Write terminal voltage-current laws: $v_R = iR$, $v_L = L\\,di/dt$, and $i_C = C\\,dv/dt$.',
      'State energy expressions $w_L = \\frac{1}{2}L i^2$ and $w_C = \\frac{1}{2}C v^2$ with SI units ($\\text{J}, \\text{H}, \\text{F}$).',
      'Highlight continuity constraints: inductor current cannot jump instantaneously; capacitor voltage cannot jump instantaneously.',
      'Summarize steady-state DC equivalents: $L \\to$ short circuit, $C \\to$ open circuit.',
    ],
    checkYourself: [
      {
        q: 'Why can an ideal $100\\ \\mu\\text{F}$ capacitor never deliver net positive average energy over an infinite interval?',
        a: 'Because it can only return the exact energy previously stored in its electric field ($w_C = \\frac{1}{2}Cv^2 \\ge 0$); total energy absorbed from $t = -\\infty$ to $t$ can never become negative.',
      },
      {
        q: 'What voltage appears across an ideal $20\\ \\text{mH}$ inductor carrying a steady DC current of $4\\ \\text{A}$?',
        a: 'Zero Volts ($0\\ \\text{V}$), because $\\frac{di}{dt} = 0$ for constant DC current.',
      },
    ],
  },

  'beee:0:1': {
    intuition:
      'Not all circuit parts treat forward and reverse currents equally, nor do they scale smoothly when you double the applied voltage. A bare copper wire behaves like a two-way street where reversing battery polarity simply reverses the same current magnitude—that is bilateral behavior. A diode, by contrast, works like a spring-loaded turnstile that spins freely one way and locks hard the other way, making it unilateral. Meanwhile, linearity asks whether scaling and combining inputs produces the exact scaled sum of outputs, just as a calibrated steel spring stretches twice as far under double weight unlike a rubber band that stiffens near its limit.',
    definition:
      'A bilateral element exhibits identical voltage-current magnitude characteristics when terminal polarity is reversed ($Z(+V) = Z(-V)$), whereas a unilateral element displays different conduction properties in opposite directions. A linear element obeys both homogeneity ($f(k x) = k f(x)$) and additivity ($f(x_1 + x_2) = f(x_1) + f(x_2)$), yielding a straight-line $v$–$i$ graph through the origin; a nonlinear element violates superposition.',
    keyResults: [
      {
        formula: '$f(a x_1 + b x_2) = a f(x_1) + b f(x_2)$',
        condition: 'Superposition criterion for a linear circuit element',
        units: 'Consistent input/output units ($\\text{V}, \\text{A}$)',
      },
      {
        formula: '$i(-v) = -i(+v) \\implies |Z(+V)| = |Z(-V)|$',
        condition: 'Bilateral symmetry condition around the origin',
        units: '$Z$ in $\\Omega$',
      },
      {
        formula: '$R_{\\text{static}} = \\frac{V}{I}, \\quad r_{\\text{dynamic}} = \\frac{dV}{dI}$',
        condition: 'For a linear resistor through the origin, $R_{\\text{static}} = r_{\\text{dynamic}}$ everywhere',
        units: '$\\Omega$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Testing an algebraic $v$–$i$ law for linearity',
        method:
          'Check whether $v(0) = 0$ and verify $v(a i_1 + b i_2) = a v(i_1) + b v(i_2)$. Any constant offset (e.g., $v = 4i + 2$) or power term ($i^2$) breaks linearity.',
      },
      {
        pattern: 'Classifying real components across the four quadrants',
        method:
          'Inspect whether flipping $(v, i) \\to (-v, -i)$ keeps the curve identical (bilateral) and whether the plot is a straight line through $(0,0)$ (linear).',
      },
      {
        pattern: 'Computing static vs. dynamic resistance of a nonlinear element',
        method:
          'Evaluate $V/I$ at the operating point for DC static resistance, and differentiate $dV/dI$ locally for small-signal AC dynamic resistance.',
      },
    ],
    workedExample: {
      title: 'Linearity, Bilateral Check & Dynamic Resistance of Nonlinear Elements',
      given: [
        'Element A: $v_A = 4i + 2\\ (\\text{V})$',
        'Element B: $i_B = 0.5 v_B^2\\ (\\text{A})$ evaluated at $v_B = 4\\ \\text{V}$',
      ],
      steps: [
        'Test Element A for homogeneity: at $i = 1\\ \\text{A}$, $v_A(1) = 6\\ \\text{V}$. Doubling current to $i = 2\\ \\text{A}$ gives $v_A(2) = 10\\ \\text{V} \\neq 2 \\times 6\\ \\text{V}$. Thus Element A is nonlinear.',
        'Test Element A for bilateral symmetry: at $i = -1\\ \\text{A}$, $v_A(-1) = -2\\ \\text{V}$, whose magnitude $2\\ \\text{V} \\neq 6\\ \\text{V}$. Thus Element A is also unilateral.',
        'Test Element B: at $v_B = 4\\ \\text{V}$, $i_B = 0.5(4)^2 = 8.0\\ \\text{A}$, whereas $i_B(-4) = +8.0\\ \\text{A} \\neq -8.0\\ \\text{A}$, so Element B is nonlinear and unilateral.',
        'Compute static resistance of Element B at $v_B = 4\\ \\text{V}$: $R_{\\text{static}} = \\frac{v_B}{i_B} = \\frac{4}{8} = 0.50\\ \\Omega$.',
        'Differentiate $i_B$ to obtain dynamic conductance $\\frac{di_B}{dv_B} = v_B = 4\\ \\text{S}$, giving dynamic resistance $r_d = \\frac{1}{4} = 0.25\\ \\Omega$.',
      ],
      answer:
        'Both Element A and Element B are nonlinear and unilateral; for Element B at $4\\ \\text{V}$, $R_{\\text{static}} = 0.50\\ \\Omega$ while $r_d = 0.25\\ \\Omega$',
    },
    commonMistakes: [
      {
        slip: 'Assuming any straight-line $v$–$i$ graph (such as $v = m i + c$ with $c \\neq 0$) represents a linear element.',
        correction:
          'A linear circuit element must pass strictly through $(0,0)$ so that zero input yields zero response and scaling by $k$ scales output by $k$.',
      },
      {
        slip: 'Applying superposition theorem to circuits containing diodes or saturated iron-core inductors.',
        correction:
          'Superposition is valid exclusively for linear networks; nonlinear unilateral elements like p-n diodes must be solved with load-line or piecewise models.',
      },
    ],
    examAnswerSkeleton: [
      'Define bilateral ($|Z(+V)| = |Z(-V)|$, e.g., $R, L, C$) vs. unilateral (direction-dependent, e.g., diode, BJT).',
      'Define linear (satisfies homogeneity and additivity; straight line through origin) vs. nonlinear (curved or offset $v$–$i$ plot).',
      'Give concrete component examples for each pair: linear-bilateral ($R$), nonlinear-bilateral (varistor/incandescent filament), nonlinear-unilateral (diode).',
      'Contrast $R_{\\text{static}} = V/I$ and $r_d = dV/dI$ on nonlinear curves.',
      'Note that mesh, nodal, and superposition methods apply directly only to linear networks.',
    ],
    checkYourself: [
      {
        q: 'Can an element be nonlinear yet still bilateral? Give an example.',
        a: 'Yes. An incandescent tungsten lamp filament or a symmetrical Zener/MOV varistor has identical behavior in both directions ($i(-v) = -i(v)$), yet its $v$–$i$ curve bends with temperature or voltage.',
      },
      {
        q: 'Why does a practical diode fail the bilateral test?',
        a: 'Forward bias ($+0.7\\ \\text{V}$) yields milliamperes to amperes of current, whereas reverse bias ($-0.7\\ \\text{V}$) passes only microamperes or nanoamperes of leakage.',
      },
    ],
  },

  'beee:0:2': {
    intuition:
      'Think of electric charge flowing through wires like traffic moving along city intersections and closed ring roads. At any roundabout, cars cannot pile up indefinitely or vanish into thin air—the total vehicles entering every second must equal the total vehicles leaving, which is Kirchhoff’s current law. Likewise, if you drive a complete loop around town and return to your starting garage, your net change in elevation above sea level must be exactly zero—climbs up hills balance descents down valleys, which is Kirchhoff’s voltage law. Combined with Ohm’s law linking pressure drop to flow through each street, these two conservation rules solve every resistive network.',
    definition:
      'Ohm’s law states that the voltage across a linear metallic conductor at constant temperature is directly proportional to the current through it ($V = I R$). Kirchhoff’s Current Law (KCL) expresses conservation of charge: the algebraic sum of currents meeting at any node is zero ($\\sum I_k = 0$). Kirchhoff’s Voltage Law (KVL) expresses conservation of energy: the algebraic sum of potential rises and drops around any closed loop is zero ($\\sum V_k = 0$).',
    keyResults: [
      {
        formula: '$V = I R \\iff I = G V, \\quad G = \\frac{1}{R}$',
        condition: 'Ohmic conductor at steady temperature',
        units: '$V$ in $\\text{V}$, $I$ in $\\text{A}$, $R$ in $\\Omega$, $G$ in $\\text{S}$',
      },
      {
        formula: '$\\sum_{k=1}^{n} I_k = 0 \\iff \\sum I_{\\text{in}} = \\sum I_{\\text{out}}$',
        condition: 'KCL at any lumped circuit node or closed Gaussian surface',
        units: '$\\text{A}$',
      },
      {
        formula: '$\\sum_{k=1}^{m} V_k = 0 \\iff \\sum E_{\\text{rise}} = \\sum I R_{\\text{drop}}$',
        condition: 'KVL around any closed path in a lumped circuit',
        units: '$\\text{V}$',
      },
    ],
    derivation: [
      'Charge conservation at a node of negligible volume demands zero net charge accumulation: $\\frac{dq_{\\text{node}}}{dt} = 0$. Since current is $i_k = \\frac{dq_k}{dt}$, summing incoming positive and outgoing negative rates yields $\\sum_{k=1}^n i_k = 0$ (KCL).',
      'In an electrostatic or quasi-static lumped circuit, electric potential $V$ is single-valued at every node. Traversing a closed loop $1 \\to 2 \\to \\dots \\to m \\to 1$ sums potential differences $(V_2 - V_1) + (V_3 - V_2) + \\dots + (V_1 - V_m) = 0$.',
      'Interpreting each potential step as work per unit charge ($V = W/q$), net work done carrying a unit test charge around a closed loop is zero: $\\sum V_{\\text{rise}} - \\sum V_{\\text{drop}} = 0$ (KVL).',
      'For any passive resistive branch $k$, substituting Ohm’s law $V_k = I_k R_k$ couples KVL and KCL into linear simultaneous equations solvable for every branch current and node potential.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Single-loop KVL with multiple sources and resistors',
        method:
          'Assign one clockwise current $I$, sum source rises ($+V_s$ when exiting $+$) and drops ($-I R$), set to zero, and solve for $I$.',
      },
      {
        pattern: 'Multi-branch circuit with one main junction',
        method:
          'Assign unknown potential $V_A$ at the junction, write KCL currents leaving $A$ via Ohm’s law, solve for $V_A$, and back-check every loop using KVL.',
      },
      {
        pattern: 'Current check at a super-boundary enclosing a subnetwork',
        method:
          'Draw a closed surface around an entire subsystem; KCL guarantees total entering current equals total leaving current across the boundary.',
      },
    ],
    workedExample: {
      title: 'Solving a Three-Branch DC Network with KCL, KVL, and Ohm’s Law',
      given: [
        'Battery $E_1 = 32\\ \\text{V}$ feeds junction $A$ through series resistor $R_1 = 4\\ \\Omega$',
        'Branch 2 connects junction $A$ to reference ground through $R_2 = 8\\ \\Omega$',
        'Branch 3 connects junction $A$ to reference ground through $R_3 = 8\\ \\Omega$ in series with opposing battery $E_2 = 8\\ \\text{V}$ (positive terminal toward $A$)',
      ],
      steps: [
        'Apply KCL at junction $A$ (letting $V_A$ be the potential of $A$ with respect to ground): $\\frac{V_A - 32}{4} + \\frac{V_A}{8} + \\frac{V_A - 8}{8} = 0$.',
        'Multiply throughout by $8$: $2(V_A - 32) + V_A + (V_A - 8) = 0 \\implies 4 V_A - 72 = 0 \\implies V_A = 18.0\\ \\text{V}$.',
        'Use Ohm’s law to evaluate all branch currents: $I_1 = \\frac{32 - 18}{4} = 3.50\\ \\text{A}$ entering $A$, $I_2 = \\frac{18}{8} = 2.25\\ \\text{A}$ leaving $A$, and $I_3 = \\frac{18 - 8}{8} = 1.25\\ \\text{A}$ leaving $A$.',
        'Verify KCL at node $A$: $I_{\\text{out}} = 2.25 + 1.25 = 3.50\\ \\text{A} = I_1$.',
        'Verify KVL around outer loop ($E_1 \\to R_1 \\to R_3 \\to E_2$): $32 - 4(3.50) - 8(1.25) - 8 = 32 - 14 - 10 - 8 = 0\\ \\text{V}$.',
      ],
      answer:
        '$V_A = 18.0\\ \\text{V}$, $I_1 = 3.50\\ \\text{A}$ (from $32\\ \\text{V}$ source), $I_2 = 2.25\\ \\text{A}$ (down $R_2$), $I_3 = 1.25\\ \\text{A}$ (charging $8\\ \\text{V}$ source)',
    },
    commonMistakes: [
      {
        slip: 'Taking current through a resistor as $V_{\\text{node}}/R$ even when a battery sits in that branch.',
        correction:
          'Subtract the source potential properly: current flowing away from node $A$ through $R_3$ toward $+E_2$ is $(V_A - E_2)/R_3$, not $V_A/R_3$.',
      },
      {
        slip: 'Applying Ohm’s law blindly to components like Zener diodes or incandescent filaments at varying temperature.',
        correction:
          'Ohm’s law holds strictly for linear materials at constant temperature; nonlinear devices exhibit changing $V/I$ ratios as heating or junction bias shifts.',
      },
      {
        slip: 'Inconsistent KVL sign convention—mixing up potential rises and drops halfway around a loop.',
        correction:
          'Mark $+$ and $-$ polarity on every element according to assumed current direction before writing the KVL sum, and record $+\\Delta V$ for $-$ to $+$ transitions and $-\\Delta V$ for $+$ to $-$ transitions.',
      },
    ],
    examAnswerSkeleton: [
      'State Ohm’s law ($V = I R$ at constant temperature) and define electrical resistance in Ohms ($\\Omega$).',
      'State KCL ($\\sum I = 0$ at any node) and identify its physical basis: conservation of electric charge.',
      'State KVL ($\\sum V = 0$ around any closed loop) and identify its physical basis: conservation of energy.',
      'Illustrate sign conventions cleanly on a labeled loop and junction.',
      'Note limitations: lumped-parameter circuits where wavelength $\\gg$ physical circuit size; Ohm’s law limited to linear isothermal elements.',
    ],
    checkYourself: [
      {
        q: 'What does a negative numerical answer for a loop current tell you after applying KVL?',
        a: 'The magnitude is completely correct, and the actual physical current flows opposite to the direction initially drawn on the circuit diagram.',
      },
      {
        q: 'Why can KCL fail at ultra-high microwave frequencies on an open antenna wire?',
        a: 'At wavelengths comparable to wire length, charge accumulates locally along distributed capacitance, violating the lumped-node approximation.',
      },
    ],
  },

  'beee:0:3': {
    intuition:
      'Series resistors act like a single narrow single-lane highway where every vehicle must squeeze through each bottleneck in turn, so resistances add directly and current stays identical. Parallel resistors behave like opening multiple toll booths side by side—each extra lane lowers overall congestion and splits the incoming traffic while sharing the exact same entry-to-exit pressure. Source transformation lets you trade an inconvenient battery-plus-series-resistor for an equivalent current-pump-plus-parallel-resistor (or vice versa) whenever doing so merges neighboring branches at a glance.',
    definition:
      'Elements in series carry identical current and add their resistances ($R_s = \\sum R_k$). Elements in parallel share the same two terminal nodes, experience identical voltage, and add their conductances ($1/R_p = \\sum 1/R_k$). Source transformation replaces a practical voltage source ($V_s$ in series with $R$) by an electrically indistinguishable practical current source ($I_s = V_s / R$ in parallel with the same $R$) at the external terminals.',
    keyResults: [
      {
        formula: '$R_s = R_1 + R_2 + \\dots + R_n$',
        condition: 'Resistors carrying the exact same current with no branching node between them',
        units: '$\\Omega$',
      },
      {
        formula: '$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} \\implies R_p = \\frac{R_1 R_2}{R_1 + R_2}$',
        condition: 'Two resistors sharing both end nodes',
        units: '$\\Omega$',
      },
      {
        formula: '$I_s = \\frac{V_s}{R}, \\quad V_s = I_s R \\quad (\\text{same } R \\text{ preserved})$',
        condition: 'Practical source equivalence ($0 < R < \\infty$); arrow of $I_s$ points toward $+$ terminal of $V_s$',
        units: '$V_s$ in $\\text{V}$, $I_s$ in $\\text{A}$, $R$ in $\\Omega$',
      },
    ],
    derivation: [
      'Consider a practical voltage source ($V_s$ in series with $R$) connected to an arbitrary load terminal pair $a$–$b$. With terminals open ($I_{\\text{load}} = 0$), open-circuit voltage is $V_{\\text{oc}} = V_s$; with terminals shorted ($V_{ab} = 0$), short-circuit current is $I_{\\text{sc}} = V_s / R$.',
      'Next examine current generator $I_s$ shunted by resistance $R_p$. Open-circuiting $a$–$b$ drives all $I_s$ across $R_p$, establishing $V_{\\text{oc}} = I_s R_p$; shorting $a$–$b$ sinks all $I_s$ past the shunt, yielding $I_{\\text{sc}} = I_s$.',
      'Matching both open-circuit voltage and short-circuit current requires $I_s = V_s / R$ and $R_p = R$ ($I_s$ arrow pointing toward the former positive terminal of $V_s$).',
      'Since any linear passive load obeys $V_{ab} = V_{\\text{oc}} - I_{\\text{load}} R$, both circuits produce identical terminal voltage and load current for every possible load.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Ladder reduction of mixed series-parallel networks',
        method:
          'Start from the end farthest from the source, combine strictly adjacent series or parallel pairs, and collapse step by step.',
      },
      {
        pattern: 'Multi-source consolidation via source transformation',
        method:
          'Convert voltage-series branches into current-parallel branches, sum parallel current sources algebraically, combine parallel resistors, then convert back to a single series loop if desired.',
      },
      {
        pattern: 'Internal power vs. external terminal equivalence check',
        method:
          'Remember that source transformation preserves external load current and voltage, NOT internal heat dissipated inside the source resistor.',
      },
    ],
    workedExample: {
      title: 'Multi-Source Reduction via Sequential Source Transformation',
      given: [
        'Branch 1: $V_s = 45\\ \\text{V}$ in series with $R_1 = 15\\ \\Omega$ (positive terminal upward)',
        'Branch 2 (parallel across same nodes): $R_2 = 30\\ \\Omega$',
        'Branch 3 (parallel across same nodes): upward current source $I_2 = 2.0\\ \\text{A}$',
        'External load resistor $R_L = 10\\ \\Omega$ connected across the output terminals',
      ],
      steps: [
        'Transform Branch 1 ($45\\ \\text{V}$ series $15\\ \\Omega$) into an equivalent current source: $I_1 = \\frac{45}{15} = 3.0\\ \\text{A}$ pointing upward, in parallel with $R_1 = 15\\ \\Omega$.',
        'Combine the two parallel upward current sources: $I_{\\text{net}} = I_1 + I_2 = 3.0 + 2.0 = 5.0\\ \\text{A}$ upward.',
        'Combine the two parallel source resistances: $R_p = \\frac{15 \\times 30}{15 + 30} = \\frac{450}{45} = 10.0\\ \\Omega$.',
        'Transform $(5.0\\ \\text{A} \\parallel 10.0\\ \\Omega)$ back into a single practical voltage source: $V_{\\text{eq}} = 5.0 \\times 10.0 = 50.0\\ \\text{V}$ in series with $R_{\\text{eq}} = 10.0\\ \\Omega$.',
        'Reconnect $R_L = 10\\ \\Omega$: load current $I_L = \\frac{50.0}{10.0 + 10.0} = 2.50\\ \\text{A}$ and load voltage $V_L = 2.50 \\times 10 = 25.0\\ \\text{V}$.',
      ],
      answer: '$I_L = 2.50\\ \\text{A}$, $V_L = 25.0\\ \\text{V}$ across the $10\\ \\Omega$ load',
    },
    commonMistakes: [
      {
        slip: 'Attempting to transform an ideal voltage source ($R = 0$) or ideal current source ($R = \\infty$).',
        correction:
          'Source transformation applies strictly when a finite nonzero series resistance (for $V_s$) or finite nonzero parallel resistance (for $I_s$) accompanies the source.',
      },
      {
        slip: 'Inverting the current-source arrow direction relative to the battery polarity.',
        correction:
          'Aim the equivalent current source arrow strictly toward whichever terminal node carries the replaced battery’s $+$ polarity.',
      },
      {
        slip: 'Forgetting to take the reciprocal at the end of $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$.',
        correction:
          'Always invert the sum of conductances—and remember $R_p$ must always be strictly smaller than the smallest individual branch resistor.',
      },
    ],
    examAnswerSkeleton: [
      'Contrast series ($I$ identical, $R_s = \\sum R_k$) vs. parallel ($V$ identical, $1/R_p = \\sum 1/R_k$) circuits.',
      'Explain ideal vs. practical voltage and current sources using internal series/parallel resistance.',
      'Draw the source transformation pair showing $I_s = V_s / R$ with preserved $R$ and matching arrow/polarity.',
      'Demonstrate terminal equivalence via open-circuit voltage $V_{\\text{oc}}$ and short-circuit current $I_{\\text{sc}}$.',
      'State the limitation: internal source dissipation is not identical before and after transformation.',
    ],
    checkYourself: [
      {
        q: 'If a $12\\ \\text{V}$ battery with $0.5\\ \\Omega$ internal resistance is converted to a current source, what are $I_s$ and $R_p$?',
        a: '$I_s = 12 / 0.5 = 24\\ \\text{A}$ in parallel with $R_p = 0.5\\ \\Omega$.',
      },
      {
        q: 'Why can two ideal unequal voltage sources ($10\\ \\text{V}$ and $12\\ \\text{V}$) never be connected directly in parallel?',
        a: 'Parallel nodes require a unique potential difference; clamping $10\\ \\text{V}$ across $12\\ \\text{V}$ violates KVL and drives theoretically infinite circulating current.',
      },
    ],
  },

  'beee:0:4': {
    intuition:
      'Instead of tracking dozens of separate branch currents and solving huge equations, mesh analysis shrinks the unknown count down to one circulating loop current per empty windowpane of a planar circuit. Imagine tracing a closed pencil loop inside each open pane of a window frame: any wire on the outer edge carries only one loop current, while a shared divider rail carries the difference between its two neighboring pane currents. Writing KVL around each pane gives a clean, symmetric resistance matrix you can solve in seconds.',
    definition:
      'Mesh analysis applies Kirchhoff’s Voltage Law to each independent mesh (a loop containing no interior sub-loops) of a planar network using fictitious circulating mesh currents ($I_1, I_2, \\dots, I_n$). Branch currents are then linear combinations of the adjacent mesh currents.',
    keyResults: [
      {
        formula: '$\\begin{bmatrix} R_{11} & -R_{12} \\\\ -R_{21} & R_{22} \\end{bmatrix} \\begin{bmatrix} I_1 \\\\ I_2 \\end{bmatrix} = \\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix}$',
        condition: 'Two-mesh planar circuit with all mesh currents chosen clockwise and only independent voltage sources',
        units: '$R_{ij}$ in $\\Omega$, $I_k$ in $\\text{A}$, $V_k$ in $\\text{V}$',
      },
      {
        formula: '$I_{\\text{shared}} = I_1 - I_2$',
        condition: 'Current through branch shared between Mesh 1 (downward) and Mesh 2 (upward) for clockwise loops',
        units: '$\\text{A}$',
      },
      {
        formula: '$I_{\\text{right}} - I_{\\text{left}} = I_s \\quad (\\text{supermesh constraint})$',
        condition: 'When an independent current source $I_s$ lies inside a shared branch between two meshes',
        units: '$\\text{A}$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Standard two- or three-mesh resistive network',
        method:
          'Assign clockwise currents $I_1, I_2, \\dots$, build diagonal self-resistances ($+\\sum R_{\\text{mesh}}$) and off-diagonal mutual terms ($-R_{\\text{shared}}$), put net clockwise voltage rises on the RHS, and solve via Cramer’s rule or elimination.',
      },
      {
        pattern: 'Supermesh when a current source sits between two meshes',
        method:
          'Relate the two mesh currents to the source value ($I_2 - I_1 = I_s$), mentally open the current-source branch to form one combined supermesh loop, and write one KVL equation around it.',
      },
      {
        pattern: 'Mesh with a peripheral current source',
        method:
          'Set the outer mesh current directly equal to $\\pm I_s$ without writing KVL for that loop, saving an equation immediately.',
      },
    ],
    workedExample: {
      title: 'Two-Mesh Circuit with Opposing Sources and Shared Resistor',
      given: [
        'Mesh 1 (left): $V_1 = 27\\ \\text{V}$ source (driving clockwise), $R_1 = 3\\ \\Omega$, shared resistor $R_{\\text{sh}} = 5\\ \\Omega$',
        'Mesh 2 (right): shared resistor $R_{\\text{sh}} = 5\\ \\Omega$, $R_2 = 7\\ \\Omega$, and $V_2 = 8\\ \\text{V}$ source opposing clockwise $I_2$',
      ],
      steps: [
        'Assign clockwise mesh currents $I_1$ (Mesh 1) and $I_2$ (Mesh 2).',
        'Write KVL for Mesh 1: $27 - 3 I_1 - 5(I_1 - I_2) = 0 \\implies 8 I_1 - 5 I_2 = 27$.',
        'Write KVL for Mesh 2: $-5(I_2 - I_1) - 7 I_2 - 8 = 0 \\implies -5 I_1 + 12 I_2 = -8$.',
        'Compute system determinant: $\\Delta = (8)(12) - (-5)(-5) = 96 - 25 = 71$.',
        'Evaluate numerator determinants: $\\Delta_1 = (27)(12) - (-8)(-5) = 324 - 40 = 284$, so $I_1 = \\frac{284}{71} = 4.00\\ \\text{A}$; $\\Delta_2 = (8)(-8) - (-5)(27) = -64 + 135 = 71$, so $I_2 = \\frac{71}{71} = 1.00\\ \\text{A}$.',
        'Shared branch current downward $= I_1 - I_2 = 4.00 - 1.00 = 3.00\\ \\text{A}$; power in $R_{\\text{sh}} = (3.00)^2 \\times 5 = 45.0\\ \\text{W}$.',
      ],
      answer:
        '$I_1 = 4.00\\ \\text{A}$, $I_2 = 1.00\\ \\text{A}$, downward current in shared $5\\ \\Omega$ resistor $= 3.00\\ \\text{A}$ ($45.0\\ \\text{W}$ dissipated)',
    },
    commonMistakes: [
      {
        slip: 'Trying to write KVL through a branch containing a current source whose terminal voltage is unknown.',
        correction:
          'Never write KVL across a current source; either use a supermesh equation or transform the current source with a parallel resistor first.',
      },
      {
        slip: 'Writing $-5 I_2$ for Mesh 1 but forgetting the symmetrical $-5 I_1$ in Mesh 2, or forgetting to include $R_{\\text{sh}}$ inside $R_{22}$.',
        correction:
          'In passive reciprocal networks with uniform clockwise loops, the resistance matrix $[R]$ must be symmetric ($R_{12} = R_{21}$) with positive diagonal entries ($R_{11}, R_{22} > 0$).',
      },
    ],
    examAnswerSkeleton: [
      'Define a mesh (smallest independent window loop of a planar circuit) and assign clockwise loop currents $I_1, I_2, \\dots, I_n$.',
      'Formulate KVL around each mesh, distinguishing self-resistance ($R_{kk}$) and shared mutual resistance ($-R_{jk}$).',
      'Write the standard matrix form $[R][I] = [V]$ and highlight symmetry for purely passive networks.',
      'Explain the supermesh rule when an interior branch holds a current source.',
      'Compute physical branch currents as $I_{\\text{branch}} = I_j - I_k$ on shared limbs.',
    ],
    checkYourself: [
      {
        q: 'Can mesh analysis be used on a non-planar 3D wire bridge where branches cross without a node?',
        a: 'No. Standard mesh analysis requires a planar graph with non-overlapping window meshes; non-planar networks use nodal analysis or general loop analysis.',
      },
      {
        q: 'If Mesh 1 has $4\\ \\Omega$ and $6\\ \\Omega$ resistors while Mesh 2 shares the $6\\ \\Omega$ resistor plus an $8\\ \\Omega$ resistor, what is the $2 \\times 2$ $[R]$ matrix?',
        a: '$R_{11} = 10\\ \\Omega$, $R_{22} = 14\\ \\Omega$, and $R_{12} = R_{21} = -6\\ \\Omega$.',
      },
    ],
  },

  'beee:0:5': {
    intuition:
      'While mesh analysis revolves around loop currents, nodal analysis fixes one node as a sea-level reference ("ground") and measures the electrical elevation of every other junction in Volts. Once you know the altitude of every hilltop node, water—or electric current—flows downhill through every connecting resistor at a rate equal to height difference divided by resistance. At each ungrounded node, KCL enforces that total current pouring downhill out through resistors balances any external current pumped in.',
    definition:
      'Nodal analysis selects one reference (datum) node at $0\\ \\text{V}$ and assigns unknown potentials $V_1, V_2, \\dots, V_{n-1}$ to the remaining non-reference nodes. Writing KCL at every non-reference node via Ohm’s law yields the conductance matrix system $[G][V] = [I]$.',
    keyResults: [
      {
        formula: '$\\begin{bmatrix} G_{11} & -G_{12} \\\\ -G_{21} & G_{22} \\end{bmatrix} \\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix} = \\begin{bmatrix} I_1 \\\\ I_2 \\end{bmatrix}$',
        condition: 'Two non-reference nodes with passive conductances $G = 1/R$ and independent current sources',
        units: '$G_{ij}$ in $\\text{S}$, $V_k$ in $\\text{V}$, $I_k$ in $\\text{A}$',
      },
      {
        formula: '$G_{kk} = \\sum_{\\text{connected to } k} \\frac{1}{R}, \\quad G_{jk} = \\sum_{\\text{between } j,k} \\frac{1}{R}$',
        condition: 'Inspection rule for passive resistive networks without dependent sources',
        units: '$\\text{S}$ ($\\Omega^{-1}$)',
      },
      {
        formula: '$V_a - V_b = V_s \\quad (\\text{supernode constraint})$',
        condition: 'Voltage source $V_s$ connected directly between two non-reference nodes $a$ and $b$',
        units: '$\\text{V}$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Two- or three-node circuit driven by current sources',
        method:
          'Pick the bottom rail with the most branches as ground, write KCL sums of leaving branch currents equal to entering source currents, and solve for node voltages.',
      },
      {
        pattern: 'Circuit with grounded voltage source',
        method:
          'If a voltage source connects directly between node $k$ and reference ground, set $V_k = \\pm V_s$ immediately—no KCL equation is required at node $k$.',
      },
      {
        pattern: 'Supernode with floating voltage source between two nodes',
        method:
          'Write $V_+ - V_- = V_s$, draw one closed supernode boundary enclosing both nodes and the voltage source, and write one combined KCL equation leaving that boundary.',
      },
    ],
    workedExample: {
      title: 'Two-Node Conductance Matrix Solution',
      given: [
        'Reference node (bottom rail) at $0\\ \\text{V}$',
        'Node 1: $I_1 = 5.0\\ \\text{A}$ entering, $R_1 = 6\\ \\Omega$ to ground, coupling resistor $R_{12} = 4\\ \\Omega$ to Node 2',
        'Node 2: $I_2 = 3.0\\ \\text{A}$ entering, $R_2 = 2\\ \\Omega$ to ground',
      ],
      steps: [
        'Write KCL leaving Node 1: $\\frac{V_1}{6} + \\frac{V_1 - V_2}{4} = 5 \\implies \\left(\\frac{1}{6} + \\frac{1}{4}\\right) V_1 - \\frac{1}{4} V_2 = 5$.',
        'Multiply by $12$ to clear fractions: $5 V_1 - 3 V_2 = 60$.',
        'Write KCL leaving Node 2: $\\frac{V_2 - V_1}{4} + \\frac{V_2}{2} = 3 \\implies -\\frac{1}{4} V_1 + \\frac{3}{4} V_2 = 3$.',
        'Multiply by $4$: $-V_1 + 3 V_2 = 12$.',
        'Add both equations to eliminate $V_2$: $(5 V_1 - 3 V_2) + (-V_1 + 3 V_2) = 60 + 12 \\implies 4 V_1 = 72 \\implies V_1 = 18.0\\ \\text{V}$.',
        'Substitute into $-18 + 3 V_2 = 12 \\implies 3 V_2 = 30 \\implies V_2 = 10.0\\ \\text{V}$.',
        'Current flowing from Node 1 to Node 2 through $R_{12}$: $I_{12} = \\frac{18.0 - 10.0}{4} = 2.00\\ \\text{A}$.',
      ],
      answer: '$V_1 = 18.0\\ \\text{V}$, $V_2 = 10.0\\ \\text{V}$, current from Node 1 to Node 2 $= 2.00\\ \\text{A}$',
    },
    commonMistakes: [
      {
        slip: 'Applying $V_1/R$ directly at a node wired to a voltage source instead of using a supernode or known potential.',
        correction:
          'A voltage source supplies whatever current is needed; if grounded, fix that node potential directly, and if ungrounded between two nodes, treat both nodes as one supernode.',
      },
      {
        slip: 'Dropping the negative sign on mutual conductance $-G_{12}$ or misreading entering vs. leaving current signs.',
        correction:
          'Stick to one template: (sum of currents leaving node via resistors) $=$ (sum of independent currents entering node).',
      },
    ],
    examAnswerSkeleton: [
      'Choose a datum/reference node ($0\\ \\text{V}$) and label $N - 1$ unknown node voltages $V_1, \\dots, V_{N-1}$.',
      'Apply KCL + Ohm’s law at every non-reference node to assemble $[G][V] = [I]$.',
      'State special-case shortcuts: grounded voltage sources fix node potentials directly; ungrounded voltage sources form supernodes.',
      'Highlight advantages over mesh analysis: works cleanly on non-planar circuits and minimizes equations when nodes $<$ meshes.',
      'Recover any branch current or power via $I_{jk} = (V_j - V_k)/R_{jk}$.',
    ],
    checkYourself: [
      {
        q: 'In a circuit with 5 nodes (including ground) and 4 meshes, which method needs fewer simultaneous equations if there are no voltage sources?',
        a: 'Both require 4 equations ($5 - 1 = 4$ node equations vs. 4 mesh equations); if one branch has a grounded voltage source, nodal analysis drops to just 3 equations.',
      },
      {
        q: 'What happens to the conductance matrix $[G]$ if a branch resistor between Node 1 and Node 2 is doubled?',
        a: 'Only $G_{11}$, $G_{22}$, and the coupling conductance $G_{12}$ decrease by half of that branch’s original conductance $1/R_{12}$.',
      },
    ],
  },

  'beee:0:6': {
    intuition:
      'Think of voltage and current dividers as two opposite ways nature splits electrical quantities. In a single series chain, the biggest obstacle demands the largest push—so a resistor takes a share of the total voltage proportional to its own resistance (Voltage Divider). At a parallel fork, however, flow takes the path of least resistance—so the branch with the smaller resistor captures the larger fraction of incoming current, which is why the two-branch current divider places the opposite resistor in the numerator!',
    definition:
      'The Voltage Divider Rule (VDR) gives the drop across one resistor in a series string carrying identical current as the source voltage times the ratio of that resistor to the total series resistance. The Current Divider Rule (CDR) gives the current in one parallel branch sharing identical voltage as the incoming current times the ratio of its branch conductance to the total parallel conductance.',
    keyResults: [
      {
        formula: '$V_k = V_{\\text{total}} \\left(\\frac{R_k}{R_1 + R_2 + \\dots + R_n}\\right)$',
        condition: 'Series resistors carrying the exact same current (unloaded tap)',
        units: '$V$ in $\\text{V}$, $R$ in $\\Omega$',
      },
      {
        formula: '$I_1 = I_{\\text{total}} \\left(\\frac{R_2}{R_1 + R_2}\\right), \\quad I_2 = I_{\\text{total}} \\left(\\frac{R_1}{R_1 + R_2}\\right)$',
        condition: 'Two-branch parallel fork only (opposite resistor in numerator)',
        units: '$I$ in $\\text{A}$, $R$ in $\\Omega$',
      },
      {
        formula: '$I_k = I_{\\text{total}} \\left(\\frac{G_k}{G_1 + G_2 + \\dots + G_n}\\right) = I_{\\text{total}} \\left(\\frac{R_{\\text{eq}}}{R_k}\\right)$',
        condition: 'General CDR valid for $n \\ge 2$ parallel branches ($G_k = 1/R_k$)',
        units: '$G$ in $\\text{S}$, $I$ in $\\text{A}$',
      },
    ],
    derivation: [
      'For $n$ resistors in series across $V_{\\text{total}}$, KCL gives identical current $I = \\frac{V_{\\text{total}}}{R_1 + \\dots + R_n}$. Multiplying by $R_k$ yields VDR: $V_k = I R_k = V_{\\text{total}}\\frac{R_k}{R_{\\text{series}}}$.',
      'For $n$ resistors in parallel receiving $I_{\\text{total}}$, common voltage is $V = I_{\\text{total}} R_{\\text{eq}} = \\frac{I_{\\text{total}}}{\\sum G_j}$. Branch current $I_k = \\frac{V}{R_k} = I_{\\text{total}} \\frac{R_{\\text{eq}}}{R_k} = I_{\\text{total}}\\frac{G_k}{\\sum G_j}$.',
      'For two parallel branches ($n = 2$), substituting $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$ into $I_1 = I_{\\text{total}}\\frac{R_{\\text{eq}}}{R_1}$ cancels $R_1$, leaving $I_1 = I_{\\text{total}}\\frac{R_2}{R_1 + R_2}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Unloaded potentiometer or resistive voltage tap',
        method: 'Apply $V_k = V_{\\text{total}} \\frac{R_k}{R_{\\text{total}}}$ directly when no external load draws current from the tap.',
      },
      {
        pattern: 'Loaded voltage divider',
        method:
          'First replace the tapped resistor and external load $R_L$ with $R_p = R_{\\text{lower}} \\parallel R_L$, then apply VDR using $R_p$ rather than $R_{\\text{lower}}$ alone.',
      },
      {
        pattern: 'Three-branch parallel current split',
        method:
          'Do NOT use the 2-branch opposite-resistor trick; compute $R_{\\text{eq}}$ first and apply $I_k = I_{\\text{total}} (R_{\\text{eq}}/R_k)$ or use conductances $G_k / \\sum G$.',
      },
    ],
    workedExample: {
      title: 'Combined Series-Parallel Voltage and Current Division',
      given: [
        'DC source $V_s = 36\\ \\text{V}$',
        'Series input resistor $R_1 = 4\\ \\Omega$ feeding a parallel pair $R_2 = 12\\ \\Omega$ and $R_3 = 24\\ \\Omega$',
      ],
      steps: [
        'Combine parallel branches $R_2$ and $R_3$: $R_p = \\frac{12 \\times 24}{12 + 24} = \\frac{288}{36} = 8.0\\ \\Omega$.',
        'Apply VDR across $R_1$ and $R_p$: $V_p = 36 \\times \\frac{8.0}{4 + 8.0} = 24.0\\ \\text{V}$, and $V_{R1} = 36 \\times \\frac{4}{12} = 12.0\\ \\text{V}$.',
        'Total source current entering the parallel node is $I_{\\text{total}} = \\frac{36}{4 + 8} = 3.00\\ \\text{A}$.',
        'Apply CDR between $R_2$ and $R_3$: $I_2 = 3.00 \\times \\frac{24}{12 + 24} = 2.00\\ \\text{A}$, and $I_3 = 3.00 \\times \\frac{12}{12 + 24} = 1.00\\ \\text{A}$.',
        'Cross-check: $I_2 + I_3 = 3.00\\ \\text{A}$, and $I_2 R_2 = 2.00 \\times 12 = 24.0\\ \\text{V} = V_p$.',
      ],
      answer: '$V_{R1} = 12.0\\ \\text{V}$, $V_p = 24.0\\ \\text{V}$, $I_2 = 2.00\\ \\text{A}$, $I_3 = 1.00\\ \\text{A}$',
    },
    commonMistakes: [
      {
        slip: 'Putting the target branch’s own resistor $R_1$ in the numerator of $I_1 = I_{\\text{total}} \\frac{R_1}{R_1 + R_2}$.',
        correction:
          'In two-branch current division, the OTHER resistor sits in the numerator because the smaller resistor must carry the larger current.',
      },
      {
        slip: 'Extending the two-branch opposite-resistor rule to three parallel resistors ($I_1 \\neq I_{\\text{total}} \\frac{R_2 + R_3}{R_1+R_2+R_3}$).',
        correction:
          'For three or more parallel branches, always use $I_k = I_{\\text{total}} \\frac{R_{\\text{eq}}}{R_k}$ or conductances $G_k / \\sum G_j$.',
      },
    ],
    examAnswerSkeleton: [
      'State VDR ($V_k = V_{\\text{total}} R_k / \\sum R$) and its strict requirement: same current through all series elements.',
      'Derive VDR briefly from Ohm’s law and series equivalent resistance.',
      'State both the 2-branch CDR ($I_1 = I_{\\text{total}} R_2 / (R_1 + R_2)$) and the general conductance form ($I_k = I_{\\text{total}} G_k / \\sum G$).',
      'Highlight loading effect when connecting an external load across a divider tap.',
      'Verify with quick sanity checks: $\\sum V_k = V_{\\text{total}}$ and $\\sum I_k = I_{\\text{total}}$.',
    ],
    checkYourself: [
      {
        q: 'If $10\\ \\text{A}$ enters three parallel resistors $2\\ \\Omega, 3\\ \\Omega$, and $6\\ \\Omega$, how much flows in the $3\\ \\Omega$ branch?',
        a: '$R_{\\text{eq}} = (1/2 + 1/3 + 1/6)^{-1} = 1\\ \\Omega$, so $I_{3\\Omega} = 10 \\times (1 / 3) = 3.33\\ \\text{A}$.',
      },
      {
        q: 'A $10\\ \\text{V}$ divider uses two $10\\ \\text{k}\\Omega$ resistors to make $5\\ \\text{V}$. What happens if a $10\\ \\text{k}\\Omega$ load is attached across the bottom resistor?',
        a: 'The bottom parallel equivalent drops to $5\\ \\text{k}\\Omega$, pulling the output voltage down to $10 \\times \\frac{5}{10 + 5} = 3.33\\ \\text{V}$.',
      },
    ],
  },

  'beee:0:7': {
    intuition:
      'Bridge networks—like a Wheatstone bridge with a diagonal galvanometer—trap you because no two resistors are purely in series or strictly in parallel. Star–delta transformation acts like a geometric shape-shifter for three-terminal resistor triangles: it lets you swap a closed triangle (Delta, $\\Delta$) for an equivalent three-spoked hub (Star, $Y$), or vice versa, without altering voltages or currents anywhere outside those three terminals. Once the triangle flips into a Y-hub, stubborn bridge branches instantly line up into ordinary series-parallel pairs.',
    definition:
      'Star ($Y$) and Delta ($\\Delta$) transformations are exact algebraic equivalences between three resistors connected to a common central node ($R_a, R_b, R_c$) and three resistors forming a closed loop across terminals $a, b, c$ ($R_{ab}, R_{bc}, R_{ca}$) such that terminal-to-terminal resistances match identically.',
    keyResults: [
      {
        formula: '$R_a = \\frac{R_{ab} R_{ca}}{R_{ab} + R_{bc} + R_{ca}}, \\quad R_b = \\frac{R_{ab} R_{bc}}{\\Sigma R_\\Delta}, \\quad R_c = \\frac{R_{bc} R_{ca}}{\\Sigma R_\\Delta}$',
        condition: 'Delta-to-Star ($\\Delta \\to Y$): product of adjacent $\\Delta$ arms divided by sum of all three $\\Delta$ arms',
        units: '$\\Omega$',
      },
      {
        formula: '$R_{ab} = R_a + R_b + \\frac{R_a R_b}{R_c} = \\frac{R_a R_b + R_b R_c + R_c R_a}{R_c}$',
        condition: 'Star-to-Delta ($Y \\to \\Delta$): pairwise sum of products divided by opposite star arm',
        units: '$\\Omega$',
      },
      {
        formula: '$R_\\Delta = 3 R_Y \\iff R_Y = \\frac{R_\\Delta}{3}$',
        condition: 'Balanced network ($R_{ab} = R_{bc} = R_{ca} = R_\\Delta$, $R_a = R_b = R_c = R_Y$)',
        units: '$\\Omega$',
      },
    ],
    derivation: [
      'Measure resistance between terminals $a$ and $b$ with terminal $c$ open. In Star, $R_{ab(Y)} = R_a + R_b$. In Delta, $R_{ab}$ is in parallel with $(R_{bc} + R_{ca})$, giving $R_{ab(\\Delta)} = \\frac{R_{ab}(R_{bc} + R_{ca})}{R_{ab} + R_{bc} + R_{ca}}$.',
      'Equating terminal resistances across all three pairs $(a,b)$, $(b,c)$, and $(c,a)$ creates three equations: (1) $R_a + R_b = \\frac{R_{ab}(R_{bc}+R_{ca})}{\\Sigma R_\\Delta}$, (2) $R_b + R_c = \\frac{R_{bc}(R_{ca}+R_{ab})}{\\Sigma R_\\Delta}$, (3) $R_c + R_a = \\frac{R_{ca}(R_{ab}+R_{bc})}{\\Sigma R_\\Delta}$.',
      'Compute $[(1) + (3) - (2)] / 2$: all $R_b, R_c$ cancel on the left, leaving $R_a = \\frac{R_{ab} R_{ca}}{R_{ab} + R_{bc} + R_{ca}}$ (and cyclically for $R_b, R_c$).',
      'Multiply pairwise: $R_a R_b + R_b R_c + R_c R_a = \\frac{R_{ab} R_{bc} R_{ca}(R_{ab}+R_{bc}+R_{ca})}{(\\Sigma R_\\Delta)^2} = \\frac{R_{ab} R_{bc} R_{ca}}{\\Sigma R_\\Delta}$. Dividing by $R_c = \\frac{R_{bc} R_{ca}}{\\Sigma R_\\Delta}$ immediately isolates $R_{ab} = \\frac{R_a R_b + R_b R_c + R_c R_a}{R_c}$.',
      'Setting $R_{ab} = R_{bc} = R_{ca} = R_\\Delta$ in the $\\Delta \\to Y$ formula yields $R_Y = \\frac{R_\\Delta^2}{3 R_\\Delta} = \\frac{R_\\Delta}{3}$, proving $R_\\Delta = 3 R_Y$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Unbalanced Wheatstone bridge equivalent resistance',
        method:
          'Convert either the top or bottom $\\Delta$ triangle into its equivalent $Y$, collapse the resulting series branches, combine parallel arms, and add the remaining star arm.',
      },
      {
        pattern: 'Balanced 3-terminal $\\Delta$ or $Y$ scaling',
        method:
          'Apply $R_Y = R_\\Delta / 3$ or $R_\\Delta = 3 R_Y$ directly to eliminate tedious arithmetic.',
      },
      {
        pattern: 'Verifying a conversion via round-trip check',
        method:
          'Confirm every star resistor is smaller than its enclosing delta arms and verify $R_{ab} = \\frac{\\sum R_i R_j}{R_c}$ recovers the original triangle.',
      },
    ],
    workedExample: {
      title: 'Unbalanced Delta-to-Star Conversion & Round-Trip Verification',
      given: [
        'Delta arms: $R_{ab} = 20\\ \\Omega$, $R_{bc} = 30\\ \\Omega$, $R_{ca} = 50\\ \\Omega$',
      ],
      steps: [
        'Sum the three Delta resistances: $\\Sigma R_\\Delta = 20 + 30 + 50 = 100\\ \\Omega$.',
        'Compute star arm $R_a$ (between the two arms touching node $a$): $R_a = \\frac{R_{ab} R_{ca}}{\\Sigma R_\\Delta} = \\frac{20 \\times 50}{100} = 10.0\\ \\Omega$.',
        'Compute star arm $R_b$: $R_b = \\frac{R_{ab} R_{bc}}{\\Sigma R_\\Delta} = \\frac{20 \\times 30}{100} = 6.0\\ \\Omega$.',
        'Compute star arm $R_c$: $R_c = \\frac{R_{bc} R_{ca}}{\\Sigma R_\\Delta} = \\frac{30 \\times 50}{100} = 15.0\\ \\Omega$.',
        'Verify by reversing $Y \\to \\Delta$: $N = R_a R_b + R_b R_c + R_c R_a = (10)(6) + (6)(15) + (15)(10) = 60 + 90 + 150 = 300\\ \\Omega^2$.',
        'Recover Delta arms: $R_{ab} = \\frac{300}{15} = 20\\ \\Omega$, $R_{bc} = \\frac{300}{10} = 30\\ \\Omega$, $R_{ca} = \\frac{300}{6} = 50\\ \\Omega$.',
      ],
      answer: 'Equivalent Star arms: $R_a = 10.0\\ \\Omega$, $R_b = 6.0\\ \\Omega$, $R_c = 15.0\\ \\Omega$',
    },
    commonMistakes: [
      {
        slip: 'Dividing by the wrong opposite star arm in $Y \\to \\Delta$ (e.g., dividing by $R_a$ when computing $R_{ab}$).',
        correction:
          'To find $R_{ab}$ between terminals $a$ and $b$, always divide the pairwise sum $(R_a R_b + R_b R_c + R_c R_a)$ by the OPPOSITE star resistor $R_c$.',
      },
      {
        slip: 'Forgetting that the central star node $n$ is purely virtual and cannot serve as an external connection point.',
        correction:
          'Keep external loads attached strictly at terminals $a, b, c$; never tap an external source into the mathematical center node created by $\\Delta \\to Y$.',
      },
      {
        slip: 'Confusing $R_\\Delta = 3 R_Y$ with $R_Y = 3 R_\\Delta$.',
        correction:
          'Remember Delta arms sit in parallel paths, so they must be LARGER ($3\\times$) than the Star arms ($R_\\Delta = 3 R_Y$).',
      },
    ],
    examAnswerSkeleton: [
      'Draw side-by-side labeled $Y$ ($R_a, R_b, R_c$) and $\\Delta$ ($R_{ab}, R_{bc}, R_{ca}$) networks sharing terminals $a, b, c$.',
      'Equate open-terminal resistance $R_{ab}, R_{bc}, R_{ca}$ between the two configurations.',
      'Present the $\\Delta \\to Y$ equations (adjacent product over sum) and $Y \\to \\Delta$ equations (pairwise sum over opposite arm).',
      'State and prove the balanced identity $R_\\Delta = 3 R_Y$.',
      'Note primary application: reducing bridge networks and 3-phase balanced loads.',
    ],
    checkYourself: [
      {
        q: 'If three $18\\ \\Omega$ resistors form a balanced Delta, what is each resistor in the equivalent Star?',
        a: '$R_Y = R_\\Delta / 3 = 18 / 3 = 6\\ \\Omega$.',
      },
      {
        q: 'Which two Delta resistors enter the numerator when solving for star arm $R_b$?',
        a: 'The two arms directly tied to terminal $b$: $R_{ab}$ and $R_{bc}$.',
      },
    ],
  },
  ...BEEE_UNIT1_DEPTH,
  ...BEEE_UNIT2_DEPTH,
  ...BEEE_UNIT3_DEPTH,
  ...BEEE_UNIT4_DEPTH,
  ...BEEE_UNIT5_DEPTH,
};
