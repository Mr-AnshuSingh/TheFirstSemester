import { TopicDepth } from '@/types/syllabus';

export const BEEE_UNIT5_DEPTH: Record<string, TopicDepth> = {
  'beee:5:0': {
    intuition:
      'In Lab LE-1 you sweep a DC bench voltage across a color-coded resistor and record milliamps: rather than trusting a single $(V, I)$ ratio that exaggerates meter zero-error, plotting $V$ on the X-axis and $I$ on the Y-axis gives a crisp straight line through the origin whose inverse slope $\\Delta V / \\Delta I$ pins true resistance cleanly while verifying active batteries vs passive $R, L, C$ behavior.',
    definition:
      'Experiment LE-1 identifies polarized vs non-polarized active/passive parts and verifies linear proportionality $V = I R$ at steady temperature from measured $V$–$I$ characteristic slopes.',
    keyResults: [
      {
        formula: '$$R = \\frac{\\Delta V}{\\Delta I} = \\frac{1}{\\text{Slope}(I\\text{ vs }V)}, \\qquad R_{\\text{color}} = (d_1 d_2)\\times 10^{d_3}\\ \\pm\\text{tol}\\%$$',
        condition: '4-band color code (`BBROYGBVGW`: 0–9); keep resistor current moderate so self-heating never skews linearity.',
        units: '$R$ in $\\Omega$',
      },
    ],
    derivation: [
      'Visually sort DC sources/OP-amps/transistors (active) vs wire-wound resistors, electrolytic/ceramic caps, and inductors (passive).',
      'Connect $0–15\\text{ V}$ variable DC power supply, series milliammeter, and parallel voltmeter across known resistor $R$.',
      'Step voltage upward across $6–8$ readings, plot $I$ vs $V$, verify straight-line origin passage, and compute $R = \\Delta V / \\Delta I$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Decoding 4-band resistor markings & verifying $V$–$I$ slope',
        method: 'Map first two digits + multiplier zero count (Black=0..Grey=8) and check measured $\\Delta V/\\Delta I$ sits inside $\\pm 5\\%$ Gold tolerance band.',
      },
    ],
    workedExample: {
      title: 'Resistance extraction from linear V–I plot and color-band check',
      given: [
        '4-band resistor marked **Orange–Black–Brown–Gold**',
        'Two clean bench plot readings: $(V_1 = 3.00\\text{ V}, I_1 = 10.0\\text{ mA})$ and $(V_2 = 7.50\\text{ V}, I_2 = 25.0\\text{ mA})$',
      ],
      steps: [
        'Decode color bands: Orange ($3$), Black ($0$), Brown ($\\times 10^1$), Gold ($\\pm 5\\%$) $\\implies 300\\ \\Omega \\pm 5\\%$ ($285–315\\ \\Omega$).',
        'Compute reciprocal slope: $R_{\\text{meas}} = \\Delta V / \\Delta I = (7.50 - 3.00) / [(25.0 - 10.0) \\times 10^{-3}] = 4.50 / 0.015 = 300.0\\ \\Omega$.',
        'Confirms strict linear Ohmic compliance inside manufacturer tolerance.',
      ],
      answer: 'Measured $R = 300.0\\ \\Omega$, matching Orange–Black–Brown ($300\\ \\Omega \\pm 5\\%$).',
    },
    commonMistakes: [
      {
        slip: 'Wiring the ammeter in parallel across the resistor instead of in series.',
        correction: 'Low-resistance ammeters act as dead short circuits across parallel nodes—blowing internal protection fuses immediately!',
      },
      {
        slip: 'Inserting electrolytic capacitors backward on DC.',
        correction: 'Reverse DC polarity heats dielectric oxide until vented capacitor ruptures.',
      },
    ],
    examAnswerSkeleton: [
      'List active vs passive specimen features and 4-band resistor color mnemonic.',
      'Draw ammeter-series, voltmeter-parallel test schematic.',
      'Compute $R = \\Delta V/\\Delta I$ from straight-line plot and cite Joule heating caveat.',
    ],
    checkYourself: [
      {
        q: 'Why does a filament incandescent lamp fail straight-line Ohm verification over wide voltage?',
        a: 'Tungsten filament heats past $2500\\text{ K}$, raising resistance several-fold continuously as voltage climbs.',
      },
      {
        q: 'Decode **Brown–Black–Red–Gold**.',
        a: '$1, 0 \\times 10^2 = 1000\\ \\Omega = 1.0\\text{ k}\\Omega \\pm 5\\%$.',
      },
    ],
  },

  'beee:5:1': {
    intuition:
      'In Lab LE-2 you build a breadboard 2-loop resistive bridge fed by a DC source, measure every node voltage and branch milliamp with a DMM, and confirm on real copper: currents entering every junction balance currents leaving within instrument tolerance (KCL), and drops around every loop return cleanly to supply EMF (KVL).',
    definition:
      'Experiment LE-2 verifies Kirchhoff’s Current Law ($\\sum I = 0$) at breadboard junctions and Voltage Law ($\\sum V = 0$) around closed resistive meshes.',
    keyResults: [
      {
        formula: '$$\\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\ (\\text{KCL}), \\qquad \\sum_{\\text{loop}} V_k = 0 \\ (\\text{KVL})$$',
        condition: 'Verify polarities strictly before summing: watch ammeter polarity and break each branch momentarily to insert the series DMM.',
        units: '$I$ in $\\text{mA}$; $V$ in $\\text{V}$',
      },
    ],
    derivation: [
      'Wire series loop ($R_1, R_2, R_3$ across $V_s$): measure $V_s, V_1, V_2, V_3$ sequentially and check $|V_s - (V_1 + V_2 + V_3)| < 1\\%$.',
      'Wire parallel fork ($R_1 \\parallel R_2 \\parallel R_3$): break total lead and individual branches in turn to verify $I_{\\text{total}} = I_1 + I_2 + I_3$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Percentage discrepancy check between theoretical & measured node currents',
        method: 'Compare ideal KVL/KCL calculation against DMM readings noting finite ammeter internal shunt drop ($\\sim 1\\ \\Omega$).',
      },
    ],
    workedExample: {
      title: 'KCL junction balance and KVL loop sum verification on DC breadboard',
      given: [
        'Two-mesh resistor network fed by $V_s = 12.00\\text{ V}$ with measured branch drops around loop 1: $V_{R1} = 4.50\\text{ V}$, $V_{R2} = 7.48\\text{ V}$',
        'Shared junction shows incoming $I_1 = 2.40\\text{ mA}$ splitting into outgoing $I_2 = 0.85\\text{ mA}$ and measured $I_3 = 1.54\\text{ mA}$',
      ],
      steps: [
        'KVL Loop check: $\\sum V_{\\text{drop}} = 4.50 + 7.48 = 11.98\\text{ V}$ vs supply $12.00\\text{ V}$ (discrepancy $0.02\\text{ V} \\approx 0.17\\%$ lead/ammeter drop!).',
        'KCL Node check: theoretical $I_3 = I_1 - I_2 = 2.40 - 0.85 = 1.55\\text{ mA}$ vs measured $1.54\\text{ mA}$ ($0.65\\%$ tolerance error!).',
      ],
      answer: 'Measured loop residual $0.17\\%$ and node error $0.65\\%$ verify KVL and KCL cleanly.',
    },
    commonMistakes: [
      {
        slip: 'Measuring resistor resistance while power supply stays switched ON in the breadboard.',
        correction: 'Power OFF and lift one resistor leg clear of the circuit before reading ohms, or external paths skew values wildly!',
      },
      {
        slip: 'Neglecting ammeter burden resistance during low-ohm branch current probing.',
        correction: 'Cheap milliamp ranges insert $1–10\\ \\Omega$ fuse+shunt resistance in series, subtly lowering branch current unless compensated.',
      },
    ],
    examAnswerSkeleton: [
      'Draw series KVL loop and parallel KCL star-junction schematic with ammeter/voltmeter placement.',
      'Tabulate measured vs theoretical voltages/currents cleanly and explain $\\%\\text{error}$ sources.',
    ],
    checkYourself: [
      {
        q: 'Why must a branch be physically broken open to measure DC current while voltage simply probes across?',
        a: 'Ammeters insert low resistance in *series* to funnel full branch current through the meter; voltmeters bridge high resistance in *parallel* across potential difference.',
      },
      {
        q: 'If KVL fails to sum near zero around one loop during lab check, what is the likeliest wiring fault?',
        a: 'Loose breadboard contact gap, flipped voltmeter polarity sign, or unrecorded source sag.',
      },
    ],
  },

  'beee:5:2': {
    intuition:
      'Connect an inductive fluorescent ballast choke or small induction fan to AC mains and watch current lag behind voltage (power factor $\\sim 0.5–0.6$) on the Wattmeter: now switch static shunt capacitors across the supply line! Leading capacitor current cancels lagging magnetizing coil current directly right at the load, pulling supply current dramatically *downward* while Wattmeter real watts stay untouched!',
    definition:
      'Experiment LE-3 connects variable AC shunt capacitors across an inductive $R$–$L$ load to raise power factor toward unity, cutting apparent VA and supply line current without altering active power.',
    keyResults: [
      {
        formula: '$$C = \\frac{P(\\tan\\phi_1 - \\tan\\phi_2)}{\\omega V^2}, \\qquad I_C = V\\omega C, \\qquad \\vec{I}_{\\text{supply}} = \\vec{I}_L + \\vec{I}_C$$',
        condition: 'Compute load $\\cos\\phi_1 = W / (V I)$ before connecting capacitors; do NOT over-compensate into heavy leading pf ($\\cos\\phi_2 = 0.8–0.95$ lag avoids voltage rise).',
        units: '$C$ in Farads / $\\mu\\text{F}$; $W$ (Wattmeter) in Watts',
      },
    ],
    derivation: [
      'Measure $V$, initial current $I_1$, and active wattmeter reading $W$ on pure $R$–$L$ choke coil; calculate $\\cos\\phi_1 = W/(VI_1)$ and $\\phi_1$.',
      'Switch known AC capacitor bank steps across load terminals and watch line ammeter reading $I$ fall cleanly to a minimum at unity pf ($\\cos\\phi = 1, I = W/V$) while $W$ holds constant.',
      'Target capacitor computes from canceling reactive VAR difference $Q_c = P(\\tan\\phi_1 - \\tan\\phi_2) = V^2\\omega C$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Calculating required $\\mu\\text{F}$ bank to boost pf from $\\cos\\phi_1$ to $\\cos\\phi_2$',
        method: 'Evaluate $\\tan\\phi_1 = \\tan(\\cos^{-1}\\text{pf}_1)$ and $\\tan\\phi_2$, compute $Q_c = P(\\tan\\phi_1 - \\tan\\phi_2)$, then $C = Q_c / (2\\pi f V^2)$.',
      },
    ],
    workedExample: {
      title: 'Shunt capacitor sizing to improve inductive load pf from 0.60 to 0.80 lag',
      given: [
        'Inductive choke load connected to $V = 230\\text{ V}$, $50\\text{ Hz}$ mains draws Wattmeter power $P = 920\\text{ W}$ at $\\text{pf}_1 = 0.60\\text{ lagging}$',
        'Goal: raise power factor to $\\text{pf}_2 = 0.80\\text{ lagging}$ via parallel AC capacitor',
      ],
      steps: [
        'Initial initial angle: $\\cos\\phi_1 = 0.60 \\implies \\sin\\phi_1 = 0.80 \\implies \\tan\\phi_1 = 4/3 \\approx 1.3333$. Initial current $I_1 = 920 / (230\\times 0.60) = 6.67\\text{ A}$.',
        'Target angle: $\\cos\\phi_2 = 0.80 \\implies \\sin\\phi_2 = 0.60 \\implies \\tan\\phi_2 = 3/4 = 0.75$.',
        'Reactive power supplied by capacitor: $Q_c = P(\\tan\\phi_1 - \\tan\\phi_2) = 920(1.3333 - 0.75) = 920(7/12) \\approx 536.67\\text{ VAr}$.',
        'Required capacitance: $C = Q_c / (2\\pi f V^2) = 536.67 / (100\\pi \\times 230^2) = 536.67 / 16{,}619{,}025 \\approx 32.29\\ \\mu\\text{F}$ (supply current drops from $6.67\\text{ A}$ to $5.00\\text{ A}$!).',
      ],
      answer: 'Adding $C \\approx 32.3\\ \\mu\\text{F}$ trims line current $25\\%$ from $6.67\\text{ A}$ to $5.00\\text{ A}$ while delivering identical $920\\text{ W}$.',
    },
    commonMistakes: [
      {
        slip: 'Inserting electrolytic *DC* polarized capacitors onto $230\\text{ V}$ AC mains.',
        correction: 'DC electrolytic capacitors explode violently on AC! Use strictly **non-polarized AC oil/MPP film** motor-run capacitors rated $\\ge 440\\text{ V}_{\\text{AC}}$.',
      },
      {
        slip: 'Connecting power-factor capacitors *in series* instead of *in parallel* across load terminals.',
        correction: 'Series $C$ raises coil voltage dangerously by series resonance instead of reducing supply line current!',
      },
    ],
    examAnswerSkeleton: [
      'Draw AC Wattmeter (current coil in series, pressure coil across line) + Voltmeter + Ammeter + parallel $C$-bank schematic.',
      'Sketch phasor diagram showing $I_C$ canceling lagging quadrature $I_L\\sin\\phi_1$ to shorten resultant line current.',
      'Derive $C = P(\\tan\\phi_1 - \\tan\\phi_2)/(\\omega V^2)$ cleanly.',
    ],
    checkYourself: [
      {
        q: 'Why does Wattmeter reading stay practically unchanged when shunt capacitors raise pf?',
        a: 'Ideal capacitors draw zero active watts; active heater/load power $P$ stays constant while utility current losses fall.',
      },
      {
        q: 'How is an AC capacitor discharged safely after lab switch-off?',
        a: 'Bleed stored charge through an insulated high-wattage bleed resistor before handling terminals—never short with bare screwdrivers.',
      },
    ],
  },

  'beee:5:3': {
    intuition:
      'Feed variable AC from an autotransformer variac into a single-phase transformer with open secondary, step primary input $V_1$ steadily, and read open-circuit $V_2$ directly: plotting $V_2$ vs $V_1$ gives turns ratio $K = N_2/N_1$; loading the secondary then proves $I_1 / I_2 \\approx K$ cleanly as core magnetizing current remains tiny.',
    definition:
      'Experiment LE-4 measures no-load voltage ratio $V_2/V_1$ and loaded current ratio $I_1/I_2$ across autotransformer taps on a single-phase transformer to verify turns ratio $K = N_2/N_1$.',
    keyResults: [
      {
        formula: '$$K = \\frac{V_2}{V_1} = \\frac{N_2}{N_1} \\approx \\frac{I_1}{I_2}, \\qquad \\%\\text{Error} = \\frac{|K_{\\text{meas}} - K_{\\text{rated}}|}{K_{\\text{rated}}} \\times 100\\%$$',
        condition: 'Keep secondary strictly open-circuit when verifying true EMF turns ratio so internal $I_2 Z_{02}$ drop stays zero.',
        units: 'Dimensionless ratio $K$',
      },
    ],
    derivation: [
      'Dial variac smoothly upward from $0\\text{ V}$ to $100\\%$ rated primary ($V_1$ across $50–230\\text{ V}$) recording open-circuit $V_2$ cleanly.',
      'Calculate $K_{\\text{meas}} = V_2 / V_1$ at each point and compare average against nameplate $N_2/N_1$.',
      'Connect resistive lamp load onto secondary to verify $I_1$ scales proportional to $K I_2$ plus tiny no-load magnetizing current $I_0$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating ratio error & polarity dot test',
        method: 'Compare $V_2/V_1$ against rated $K$; in polarity test, jumper one primary-secondary side: reading $V_{\\text{sum}} = V_1 - V_2$ proves *subtractive* polarity, $V_1 + V_2$ proves *additive*.',
      },
    ],
    workedExample: {
      title: 'Turns ratio error check on a 220 V / 22 V single-phase transformer',
      given: [
        'Nameplate rated single-phase step-down unit $220\\text{ V} / 22\\text{ V}$ (rated $K_{\\text{rated}} = 0.100$)',
        'Open-circuit test reads $V_1 = 220.0\\text{ V}$ and secondary $V_2 = 21.80\\text{ V}$',
      ],
      steps: [
        'Measured turns ratio: $K_{\\text{meas}} = V_2 / V_1 = 21.80 / 220.0 \\approx 0.09909$.',
        'Compute ratio deviation error: $\\%\\text{Error} = (|0.09909 - 0.1000| / 0.1000) \\times 100\\% = (0.00091 / 0.1000) \\times 100\\% = 0.91\\%$.',
      ],
      answer: 'Measured ratio $K \\approx 0.0991$, matching nameplate $0.100$ within $0.91\\%$ tolerance.',
    },
    commonMistakes: [
      {
        slip: 'Leaving secondary shorted or loaded while attempting to measure exact *no-load* turns ratio.',
        correction: 'Load current drops $I_2 Z_{02}$ across copper windings, pulling terminal $V_2$ lower than true induced ratio $E_2/E_1$!',
      },
      {
        slip: 'Switching variac ON while set at $230\\text{ V}$ maximum.',
        correction: 'Always start variac knob strictly at **ZERO** before energizing to prevent huge core inrush current surges.',
      },
    ],
    examAnswerSkeleton: [
      'Draw Variac $\\to$ Ammeter/Voltmeter $\\to$ Transformer Primary $\\to$ Open/Loaded Secondary schematic.',
      'Explain why no-load ratio equals exact turns ratio $N_2/N_1$ and define subtractive vs additive polarity.',
      'Verify $\\%\\text{Error}$ formula and $I_1/I_2$ current proportionality under load.',
    ],
    checkYourself: [
      {
        q: 'Why does primary current remain small (nonzero $I_0 \\sim 2–5\\%$) even when the secondary hangs completely open?',
        a: 'No-load current supplies magnetizing flux ($I_m$) plus core hysteresis/eddy iron losses ($I_w$).',
      },
      {
        q: 'Why can zero current exist inside an ideal transformer core while real steel gets warm?',
        a: 'Alternating flux causes domain hysteresis friction and tiny eddy currents inside laminated silicon-steel cores.',
      },
    ],
  },

  'beee:5:4': {
    intuition:
      'Peeling away the cast-iron shell of real lab cutaway models reveals instantly why DC and AC machines look different inside: a **DC Machine** holds stationary outer magnet field poles around a slotted copper rotor wired directly into a bright segmented **Commutator + Carbon Brushes**; an **Induction Motor** ditches brushes completely—wrapping stationary AC stator slots around an aluminum **Squirrel-Cage** rotor whose shorted end-rings spin purely by magnetic induction!',
    definition:
      'Experiment LE-5 inspects open cut-section models of DC machines (Yoke, Poles, Armature, Commutator, Brushes) and AC Induction motors (Stator, Squirrel-Cage / Wound Rotor, Bearings) to map magnetic flux paths and mechanical parts.',
    keyResults: [
      {
        formula: '$$\\text{DC Machine: } \\text{Yoke} + \\text{Field Poles} + \\text{Armature} + \\text{Commutator}; \\qquad \\text{IM: } 3\\phi\\text{ Stator} + \\text{Skewed Cage Rotor}$$',
        condition: 'Skewing squirrel-cage rotor copper/aluminum bars by one slot pitch kills magnetic cogging hum and stops slot locking at standstill.',
        units: 'Component architecture & flux mapping',
      },
    ],
    derivation: [
      'Inspect DC cut-section: outer cast-steel Yoke returns magnetic flux cleanly; laminated pole shoes hold DC field coils; rotating silicon-steel Armature core carries copper lap/wave coils into hard-drawn copper Commutator bars riding stationary spring carbon brushes.',
      'Inspect 3-phase Squirrel-Cage Induction cut-section: slotted laminated stator holds $120^\\circ$-distributed AC coils creating rotating magnetic field; rugged die-cast aluminum rotor bars cast with integral cooling fan blades end-short cleanly via twin rings—zero slip rings or sparking brushes!',
    ],
    standardProblemTypes: [
      {
        pattern: 'Identifying part functions & comparing DC vs Induction construction',
        method: 'Pinpoint exact roles (e.g. Commutator = mechanical rectifier; Skewed rotor bars = stop magnetic cogging; Fan vanes = cooling; Cooling fins = outer heat dissipation).',
      },
    ],
    workedExample: {
      title: 'Mechanical air-gap flux path and copper commutator inspection check',
      given: [
        '4-pole DC shunt machine cut-section ($2\\text{ mm}$ uniform radial air-gap, $4$ carbon brush holders)',
        '4-pole 3-phase Squirrel-Cage IM cut-section ($36$ stator slots, $28$ skewed die-cast rotor bars)',
      ],
      steps: [
        'Stator slots per pole in the IM equal $36 / 4 = 9$ slots/pole ($3$ slots per pole per phase!).',
        'Rotor bar count ($28$) differs deliberately from stator ($36$) AND bars sit skewed ($\\approx 1$ slot pitch) to eliminate dead-spot magnetic cogging lockup and smooth torque ripple.',
        'In the DC model, $4$ brush sets spaced $90^\\circ$ mechanically tap the segmented commutator where mica insulation separates adjacent copper bars.',
      ],
      answer: 'Stator holds $3\\text{ slots/pole/phase}$; $28$ skewed rotor bars prevent cogging lockup against $36$ stator teeth.',
    },
    commonMistakes: [
      {
        slip: 'Saying DC machine field poles are wound only on the rotating shaft while armature sits on the outer shell.',
        correction: 'Classical DC machines put **stationary Field Poles** outside and the **rotating Armature + Commutator** inside—whereas large 3-phase alternators flip that around (rotating DC rotor poles, stationary high-voltage stator)!',
      },
      {
        slip: 'Confusing wound slip-rings (continuous brass rings) with slotted copper DC commutators.',
        correction: 'Continuous insulated **Slip Rings** keep rotor AC as AC; segmented **Commutators** rectify/switch current cleanly into DC.',
      },
    ],
    examAnswerSkeleton: [
      'List all DC cut-section components with functions (Yoke, Poles/Shoes, Armature laminations, Commutator segments + Mica, Carbon Brushes).',
      'List 3-phase Induction components (Cast ribbed Frame, Stator core/coils, Air-gap, Skewed Squirrel-Cage vs Wound Rotor + Slip Rings, Shaft bearings).',
      'Explain why Squirrel-Cage rotor bars run skewed and brushless.',
    ],
    checkYourself: [
      {
        q: 'Why do squirrel-cage induction motors cost far less to maintain than DC machines?',
        a: 'Zero sliding copper commutator segments or wearing carbon brushes eliminates mechanical sparking, dust, and periodic brush replacement.',
      },
      {
        q: 'Why are copper commutator segments separated by thin **Mica** sheets slightly undercut?',
        a: 'Mica insulates adjacent coils reliably while softer wearing avoids scraping carbon brushes down unevenly.',
      },
    ],
  },

  'beee:5:5': {
    intuition:
      'Step bench DC slowly from $0\\text{ V}$ up past $0.7\\text{ V}$ across a $1\\text{N}4007$ silicon diode protected by a series $1\\text{ k}\\Omega$ resistor: below $0.5\\text{ V}$ the milliammeter sits dead near zero; crossing $0.7\\text{ V}$ shoots current steeply upward so a single static reading misses the sharp curve—extracting dynamic tangent resistance $r_d = \\Delta V_F / \\Delta I_F$ tells real AC signal impedance cleanly.',
    definition:
      'Experiment LE-6 plots first-quadrant forward and third-quadrant reverse $V$–$I$ curves of a $p$–$n$ diode, measuring knee cut-in voltage $V_\\gamma$, static resistance $r_s = V_F/I_F$, and dynamic slope resistance $r_d = \\Delta V_F/\\Delta I_F$.',
    keyResults: [
      {
        formula: '$$r_s = \\frac{V_F}{I_F}, \\qquad r_d = \\frac{\\Delta V_F}{\\Delta I_F}, \\qquad V_\\gamma(\\text{Si}) \\approx 0.7\\text{ V},\\ V_\\gamma(\\text{Ge}) \\approx 0.3\\text{ V}$$',
        condition: 'Keep voltmeter directly across diode in forward mode (low impedance test) and swap meters appropriately for reverse microamp leakage.',
        units: '$r_s, r_d$ in $\\Omega$',
      },
    ],
    derivation: [
      'Wire $0–3\\text{ V}$ fine supply through safety $1\\text{ k}\\Omega$ resistor into diode Anode and milliammeter in forward test circuit.',
      'Step supply smoothly in $0.05\\text{ V}$ steps once current passes $0.5\\text{ mA}$, tabulating $V_F$ vs $I_F$ up to $30\\text{ mA}$.',
      'Draw smooth curve, project steep linear tangent down to $V_F$ axis for cut-in $V_\\gamma$, and pick a small steep interval ($\\Delta V_F, \\Delta I_F$) for dynamic $r_d$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating both $r_s$ (DC) and $r_d$ (AC tangent) from experimental bench data',
        method: 'Pick exact Q-point $(V_F, I_F)$ for $r_s = V_F/I_F$, and take finite interval slope $\\Delta V_F / \\Delta I_F$ strictly along the steep linear branch above knee for $r_d$.',
      },
    ],
    workedExample: {
      title: 'Computing static vs dynamic forward resistance on a lab diode plot',
      given: [
        'Measured Silicon $1\\text{N}4007$ points: $(0.70\\text{ V}, 12.0\\text{ mA})$ and $(0.74\\text{ V}, 28.0\\text{ mA})$',
      ],
      steps: [
        'Static DC resistance at $28.0\\text{ mA}$: $r_s = V_F / I_F = 0.74 / 0.028 \\approx 26.43\\ \\Omega$.',
        'Dynamic incremental AC resistance across interval: $r_d = \\Delta V_F / \\Delta I_F = (0.74 - 0.70) / [(28.0 - 12.0) \\times 10^{-3}] = 0.040 / 0.016 = 2.50\\ \\Omega$.',
        'Notice $r_d \\ll r_s$ because above the knee small voltage changes produce huge current jumps!',
      ],
      answer: 'Static $r_s \\approx 26.4\\ \\Omega$ whereas small-signal dynamic slope $r_d = 2.50\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Driving bench voltage directly across a bare diode without a series limiting resistor.',
        correction: 'Diode resistance collapses to $< 2\\ \\Omega$ above $0.8\\text{ V}$—even $2\\text{ V}$ unprotected destroys junction and meter instantly!',
      },
      {
        slip: 'Measuring diode forward drop in reverse polarity on a fine milliammeter expecting current.',
        correction: 'Wait until switching to microammeter range in reverse bias (keep reverse voltage safely well below $V_{BR}$!).',
      },
    ],
    examAnswerSkeleton: [
      'Draw forward & reverse test benches with meters and protective resistor.',
      'Sketch complete $V$–$I$ characteristic marking $V_\\gamma$ and $r_d = \\Delta V_F / \\Delta I_F$.',
      'Compare Silicon vs Germanium cut-in knees and leakage.',
    ],
    checkYourself: [
      {
        q: 'Which resistance matters when computing small AC ripple loss riding atop DC bias—static $r_s$ or dynamic $r_d$?',
        a: 'Dynamic $r_d = \\Delta V_F / \\Delta I_F$, tracking local AC chord slope around the operating Q-point.',
      },
      {
        q: 'How can a digital multimeter Diode-Test beep test check a $p$–$n$ diode instantly out of circuit?',
        a: 'Displays $\\sim 0.5–0.7\\text{ V}$ forward (red probe Anode, black Cathode) and `OL` open circuit reversed.',
      },
    ],
  },

  'beee:5:6': {
    intuition:
      'Plug a center-tap transformer feeding both Half-Wave and Bridge rectifiers into twin bench DMMs—reading DC average voltage on the **DC-Volt** dial AND residual AC ripple simultaneously on the **AC-Volt** dial—then clip an electrolytic capacitor cleanly across the load resistor and watch ripple reading crash downward from over $120\\%$ down below $1\\%$ on your bench!',
    definition:
      'Experiment LE-7 compares unfiltered vs capacitor-filtered Half-Wave and Full-Wave rectifiers experimentally by reading $V_{\\text{dc}}$ and $V_{\\text{ac}}$ to compute measured ripple factor $\\gamma = V_{\\text{ac}}/V_{\\text{dc}}$.',
    keyResults: [
      {
        formula: '$$\\gamma_{\\text{meas}} = \\frac{V_{\\text{ac}}}{V_{\\text{dc}}}, \\qquad \\text{Theoretical: } \\gamma_{\\text{HWR}} = 1.21,\\ \\gamma_{\\text{FWR}} = 0.482,\\ \\gamma_{C\\text{-filt}} = \\frac{1}{4\\sqrt{3}fCR_L}$$',
        condition: 'Use AC-coupled true-RMS voltmeter (blocks DC component cleanly!) when reading AC ripple voltage $V_{\\text{ac}}$ across $R_L$.',
        units: 'Volts ($\\text{V}$); $\\gamma$ dimensionless',
      },
    ],
    derivation: [
      'Build Half-Wave rectifier feeding $R_L = 1\\text{ k}\\Omega$, record $V_{\\text{dc}}$ and AC-coupled $V_{\\text{ac}}$ without capacitor, confirming $\\gamma = V_{\\text{ac}}/V_{\\text{dc}} \\approx 1.21$.',
      'Clip $470\\ \\mu\\text{F}$ electrolytic capacitor (`+` to cathode/load high side!) across $R_L$: watch $V_{\\text{dc}}$ climb smoothly toward $V_m$ while $V_{\\text{ac}}$ drops dramatically.',
      'Reconfigure into 4-diode Full-Wave Bridge and verify unfiltered $\\gamma \\approx 0.482$ plus doubly smooth filtered output.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $\\gamma$ directly from bench AC & DC voltmeter readings',
        method: 'Divide AC-coupled ripple reading directly by DC voltmeter reading ($\\gamma = V_{\\text{ac}}/V_{\\text{dc}}$); verify agreement with $1.21$ (HWR) or $0.482$ (FWR).',
      },
    ],
    workedExample: {
      title: 'Experimental ripple factor comparison on Half-Wave, Bridge, and Filtered output',
      given: [
        'Measured rectifier outputs on $1\\text{ k}\\Omega$ load ($V_m \\approx 15.7\\text{ V}$):',
        'HWR raw: $V_{\\text{dc}} = 5.00\\text{ V}, V_{\\text{ac}} = 6.05\\text{ V}$; Bridge raw: $V_{\\text{dc}} = 10.00\\text{ V}, V_{\\text{ac}} = 4.82\\text{ V}$; Bridge + $C$: $V_{\\text{dc}} = 15.30\\text{ V}, V_{\\text{ac}} = 0.15\\text{ V}$',
      ],
      steps: [
        'Unfiltered Half-Wave ripple factor: $\\gamma_{\\text{HWR}} = 6.05 / 5.00 = 1.21$ (matches theory $1.21$!).',
        'Unfiltered Bridge ripple factor: $\\gamma_{\\text{Bridge}} = 4.82 / 10.00 = 0.482$ (matches theory $0.482$ cleanly!).',
        'With $470\\ \\mu\\text{F}$ shunt capacitor filter: $\\gamma_{\\text{filt}} = 0.15 / 15.30 \\approx 0.0098$ ($0.98\\%$ ripple, raising DC level by $+53\\%$).',
      ],
      answer: 'Measured ripple shrinks cleanly from $1.21$ (HWR) $\\to 0.482$ (Bridge) $\\to 0.0098$ ($0.98\\%$ with filter capacitor).',
    },
    commonMistakes: [
      {
        slip: 'Inserting electrolytic filter capacitor polarity backward on the rectifier output.',
        correction: 'Negative `-` stripe MUST connect to ground/return; reversed high ripple AC heats electrolyte rapidly until explosion!',
      },
      {
        slip: 'Reading total $V_{\\text{rms}}$ directly instead of AC-only $V_{\\text{ac}}$ without subtracting $V_{\\text{dc}}^2$.',
        correction: 'If meter measures true total $V_{\\text{rms}}$ without DC-blocking cap, always compute $\\gamma = \\sqrt{(V_{\\text{rms}}/V_{\\text{dc}})^2 - 1}$!',
      },
    ],
    examAnswerSkeleton: [
      'Draw HWR + Bridge circuits with optional $C$/$\\pi$-filter toggle switch and CRO observation points.',
      'Tabulate measured $V_{\\text{dc}}, V_{\\text{ac}}$, and $\\gamma = V_{\\text{ac}}/V_{\\text{dc}}$ before and after filtering.',
      'Sketch CRO traces cleanly (single pulses, double pulses, flat sawtooth filtered DC).',
    ],
    checkYourself: [
      {
        q: 'Why does connecting a CRO simultaneously across the secondary and load sometimes short out half a Bridge rectifier?',
        a: 'Both CRO BNC shields tie permanently to earth ground! Clipping Probe-1 ground onto transformer terminal and Probe-2 ground onto bridge `-` shorts a lower bridge diode cleanly—always use differential probe or single-channel ground carefully!',
      },
      {
        q: 'What happens to $V_{\\text{dc}}$ immediately after connecting the filter capacitor to a rectifier?',
        a: 'DC meter jumps upward nearly to peak $V_m$ (roughly $+50\\%$ higher in full wave, $+200\\%$ in half wave) since peaks charge the capacitor continuously.',
      },
    ],
  },

  'beee:5:7': {
    intuition:
      'Dial your DC bench supply unevenly from $8\\text{ V}$ up to $15\\text{ V}$ (**Line Regulation**) and change load potentiometers wildly from open-circuit down to heavy load (**Load Regulation**) across a $5.1\\text{ V}$ Zener shunt circuit: watching the load voltmeter barely budge by a few tens of millivolts verifies Zener regulation strength quantitatively!',
    definition:
      'Experiment LE-8 measures output stability of a Zener shunt regulator under changing input voltage ($\\%\\text{Line Reg}$) and changing output load resistance ($\\%\\text{Load Reg}$).',
    keyResults: [
      {
        formula: '$$\\%\\text{Line Reg} = \\frac{\\Delta V_{\\text{out}}}{\\Delta V_{\\text{in}}}\\times 100\\%, \\qquad \\%\\text{Load Reg} = \\frac{V_{\\text{NL}} - V_{\\text{FL}}}{V_{\\text{FL}}}\\times 100\\%$$',
        condition: 'Closer to $0\\%$ signifies ideal rock-steady voltage regulation; keep $R_L$ strictly large enough that $V_{\\text{th}} > V_Z$.',
        units: 'Percentages ($\\%$)',
      },
    ],
    derivation: [
      'Line Regulation test: fix $R_L$ steady (say $1\\text{ k}\\Omega$), sweep $V_{\\text{in}}$ from $V_Z + 2\\text{ V}$ up to $15\\text{ V}$, and record small residual $\\Delta V_{\\text{out}}$ caused by Zener dynamic slope resistance $r_z$.',
      'Load Regulation test: hold $V_{\\text{in}}$ fixed at $12\\text{ V}$, read unloaded $V_{\\text{NL}}$, then connect decade load box $R_L$ stepping down safely to rated full load $V_{\\text{FL}}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating Line and Load regulation figures from experimental Zener tables',
        method: 'Calculate $\\Delta V_{\\text{out}}/\\Delta V_{\\text{in}}$ across linear Zener active range ($V_{\\text{in}} > V_{\\text{cutoff}}$) and $(V_{\\text{NL}} - V_{\\text{FL}})/V_{\\text{FL}}$ cleanly.',
      },
    ],
    workedExample: {
      title: 'Computing experimental Line and Load regulation percentages on a 5.1 V Zener bench test',
      given: [
        'Line run (fixed load): $V_{\\text{in}}$ sweeps $8.0\\text{ V} \\to 14.0\\text{ V}$, output rises slightly $5.04\\text{ V} \\to 5.10\\text{ V}$',
        'Load run (fixed $V_{\\text{in}} = 12\\text{ V}$): open-circuit $V_{\\text{NL}} = 5.12\\text{ V}$ sags to $V_{\\text{FL}} = 5.00\\text{ V}$ at rated full load',
      ],
      steps: [
        'Line regulation over $\\Delta V_{\\text{in}} = 6.0\\text{ V}$: $\\Delta V_{\\text{out}} = 5.10 - 5.04 = 0.06\\text{ V} \\implies \\%\\text{Line Reg} = (0.06 / 6.0) \\times 100\\% = 1.00\\%$ ($10\\text{ mV/V}$).',
        'Load regulation drop: $V_{\\text{NL}} - V_{\\text{FL}} = 5.12 - 5.00 = 0.12\\text{ V}$.',
        'Percentage Load Regulation: $(0.12 / 5.00) \\times 100\\% = 2.40\\%$.',
      ],
      answer: 'Measured **Line Regulation** is $1.00\\%$ ($10\\text{ mV/V}$) and **Load Regulation** is $2.40\\%$.',
    },
    commonMistakes: [
      {
        slip: 'Dropping decade load resistance $R_L$ all the way toward $0\\ \\Omega$ assuming $V_L$ stays at $5.1\\text{ V}$.',
        correction: 'Once $I_L$ drains below the $V_{\\text{th}} = V_Z$ knee threshold, Zener shuts completely OFF and voltage collapses straight along divider $R_L/(R_S + R_L)$!',
      },
      {
        slip: 'Omitting series current-limiting resistor $R_S$.',
        correction: 'Hooking a Zener diode directly across a stiff DC power supply draws destructive short-circuit breakdown current once $V_{\\text{in}} > V_Z$!',
      },
    ],
    examAnswerSkeleton: [
      'Draw regulated test bench ($V_{\\text{in}}$, $R_S$, reverse Zener, switchable $R_L$, voltmeters, milliammeter).',
      'Plot $V_{\\text{out}}$ vs $V_{\\text{in}}$ showing pre-knee linear ramp transitioning into flat Zener plateau.',
      'Write exact Line and Load regulation equations.',
    ],
    checkYourself: [
      {
        q: 'Why does output voltage still creep up a few millivolts during the Zener Line Regulation test instead of staying mathematically flat?',
        a: 'Real Zener junctions possess tiny non-zero dynamic breakdown resistance $r_z \\sim 5–15\\ \\Omega$, adding tiny $\\Delta I_Z \\cdot r_z$ rise.',
      },
      {
        q: 'Which value represents a tighter voltage regulator: Load Reg $= 0.5\\%$ or Load Reg $= 5\\%$?',
        a: '$0.5\\%$—smaller percentage means voltage stays much closer to constant under heavy load swings.',
      },
    ],
  },

  'beee:5:8': {
    intuition:
      'On the Common-Emitter lab board you steer two independent potentiometers: first hold $V_{CE}$ fixed while sweeping Base voltage $V_{BE}$ gently past $0.7\\text{ V}$ to record the diode-like **Input Characteristic** (slope gives $r_i$); next pin constant steps of Base microamps ($20, 40, 60\\ \\mu\\text{A}$) while sweeping Collector $V_{CE}$ upward to trace flat horizontal current shelves (**Output Characteristic**) whose vertical step spacing yields exact current gain $\\beta$!',
    definition:
      'Experiment LE-9 measures BJT Common-Emitter static Input ($I_B$ vs $V_{BE}$ at fixed $V_{CE}$) and Output ($I_C$ vs $V_{CE}$ at fixed $I_B$) curves to compute $r_i$, $r_o$, and DC/AC $\\beta$.',
    keyResults: [
      {
        formula: '$$r_i = \\left.\\frac{\\Delta V_{BE}}{\\Delta I_B}\\right|_{V_{CE}}, \\qquad r_o = \\left.\\frac{\\Delta V_{CE}}{\\Delta I_C}\\right|_{I_B}, \\qquad \\beta_{\\text{ac}} = \\left.\\frac{\\Delta I_C}{\\Delta I_B}\\right|_{V_{CE}}$$',
        condition: 'Input curves mirror forward diode curves shifted slightly by Early voltage; output curves show steep Saturation ($V_{CE} < 0.3\\text{ V}$), nearly flat Active ($\\Delta I_C$ tracks $\\beta\\Delta I_B$), and Cut-off ($I_B = 0$).',
        units: '$r_i, r_o$ in $\\text{k}\\Omega$; $\\beta$ dimensionless',
      },
    ],
    derivation: [
      'Input run: fix $V_{CE} = 5\\text{ V}$, dial $V_{BB}$ slowly past $0.55\\text{ V}$, record $(V_{BE}, I_B)$ in microamps, and calculate chord slope $r_i = \\Delta V_{BE}/\\Delta I_B$ ($\\sim 1–3\\text{ k}\\Omega$).',
      'Output run: adjust $V_{BB}$ to hold $I_B = 20\\ \\mu\\text{A}$, sweep $V_{CE}$ from $0\\text{ V}$ to $10\\text{ V}$ recording $I_C$ (mA); repeat cleanly for $I_B = 40, 60, 80\\ \\mu\\text{A}$.',
      'Slice vertically at constant $V_{CE} = 5\\text{ V}$ across two curves ($40 \\to 60\\ \\mu\\text{A}$) to compute current gain $\\beta = \\Delta I_C / \\Delta I_B$, and measure gentle upward active slope for $r_o = \\Delta V_{CE}/\\Delta I_C$ ($\\sim 20–100\\text{ k}\\Omega$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Extracting $r_i, r_o$, and $\\beta$ cleanly from CE characteristic graphs',
        method: 'Align units carefully! Watch Base current in **microamps** ($\\mu\\text{A} = 10^{-6}\\text{ A}$) vs Collector current in **milliamps** ($\\text{mA} = 10^{-3}\\text{ A}$)!',
      },
    ],
    workedExample: {
      title: 'Extracting beta and CE input/output resistances from bench curve families',
      given: [
        'At fixed $V_{CE} = 5.0\\text{ V}$: $I_B = 40\\ \\mu\\text{A} \\to I_C = 3.20\\text{ mA}$; $I_B = 60\\ \\mu\\text{A} \\to I_C = 5.00\\text{ mA}$ (while $V_{BE}$ shifts $0.68\\text{ V} \\to 0.72\\text{ V}$)',
        'Along fixed $I_B = 40\\ \\mu\\text{A}$ curve: $I_C$ drifts gently from $3.20\\text{ mA}$ at $V_{CE} = 5.0\\text{ V}$ to $3.30\\text{ mA}$ at $V_{CE} = 9.0\\text{ V}$',
      ],
      steps: [
        'AC current gain: $\\beta = \\Delta I_C / \\Delta I_B = (5.00 - 3.20)\\text{ mA} / (60 - 40)\\ \\mu\\text{A} = 1.80 \\times 10^{-3} / (20 \\times 10^{-6}) = 90$.',
        'Dynamic input resistance: $r_i = \\Delta V_{BE} / \\Delta I_B = (0.72 - 0.68)\\text{ V} / (20 \\times 10^{-6}\\text{ A}) = 0.040 / 2.0 \\times 10^{-5} = 2000\\ \\Omega = 2.0\\text{ k}\\Omega$.',
        'Dynamic output resistance: $r_o = \\Delta V_{CE} / \\Delta I_C = (9.0 - 5.0)\\text{ V} / [(3.30 - 3.20) \\times 10^{-3}\\text{ A}] = 4.0 / (1.0 \\times 10^{-4}) = 40{,}000\\ \\Omega = 40\\text{ k}\\Omega$.',
      ],
      answer: '$\\beta = 90$, dynamic input resistance $r_i = 2.0\\text{ k}\\Omega$, output resistance $r_o = 40\\text{ k}\\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Forgetting microamp-to-milliamp conversion ($1000\\times$) when dividing $\\Delta I_C$ by $\\Delta I_B$.',
        correction: '$\\text{mA} / \\mu\\text{A}$ carries an automatic $\\times 10^3$ scale—leaving units unscaled turns $\\beta = 90$ into impossible $\\beta = 0.09$!',
      },
      {
        slip: 'Drawing flat zero-slope active curves ignoring slight Early-effect upward tilt.',
        correction: 'Widening collector depletion shrinks effective Base width slightly with higher $V_{CE}$, sloping real CE output curves mildly upward ($r_o < \\infty$).',
      },
    ],
    examAnswerSkeleton: [
      'Draw CE characteristic bench trainer with Base $0–5\\text{ V}$ + $\\mu\\text{A}$ meter and Collector $0–15\\text{ V}$ + $\\text{mA}$ meter.',
      'Sketch labeled Input ($V_{BE}$ vs $I_B$) and Output ($V_{CE}$ vs $I_C$) families marking Cutoff, Active, and Saturation zones.',
      'Write exact $r_i, r_o, \\beta$ partial derivative slopes.',
    ],
    checkYourself: [
      {
        q: 'Why do Output curves require fixing $I_B$ constant *each time* $V_{CE}$ rises during the sweep?',
        a: 'Slightly rising $V_{CE}$ nudges $I_B$ downward slightly via Early effect, requiring fine Base adjustment to stay on the constant-$I_B$ curve.',
      },
      {
        q: 'What does a $0.7\\text{ V}$ sharp vertical rise on the Input curve tell you?',
        a: 'The Base–Emitter junction behaves like a forward Silicon diode turned ON around $0.7\\text{ V}$.',
      },
    ],
  },

  'beee:5:9': {
    intuition:
      'Snap a single **14-pin DIP IC 7400** (Quad 2-input NAND) or **IC 7402** (Quad 2-input NOR) into a digital trainer kit, feed Pin 14 strictly $+5\\text{ V}$ and Pin 7 Ground, and jumper its four spare NAND cells together with patch wires: in 5 minutes you watch LEDs light up exact **NOT**, **AND**, **OR**, **NOR**, and **XOR** truth tables using only *one* part number!',
    definition:
      'Experiment LE-10 verifies IC 7400 (Quad 2-input NAND) and IC 7402 (Quad 2-input NOR) DIP pinouts and builds NOT, AND, OR, and XOR logic truth tables on a digital trainer.',
    keyResults: [
      {
        formula: '$$\\text{IC 7400 (NAND): Pin 14}=V_{CC}(+5\\text{V}),\\ \\text{Pin 7}=\\text{GND}; \\quad \\text{Gate 1}: (1,2)\\to 3,\\ \\text{Gate 2}: (4,5)\\to 6$$',
        condition: '**Watch IC 7402 (NOR) inverted pinout trap!** Inside 7402, Gate 1 OUTPUT sits at Pin 1 (`1` = out, `2,3` = inputs), opposite 7400 (`1,2` = inputs, `3` = out)!',
        units: 'TTL logic LOW `0` $\\le 0.8\\text{ V}$, HIGH `1` $\\ge 2.0\\text{ V}$',
      },
    ],
    derivation: [
      'Locate semicircular notch at top of DIP-14 package; count pins counterclockwise from Pin 1 (top-left) down to Pin 7 (`GND`) and back up Pin 8 to Pin 14 (`+5 V`).',
      'Test **NOT** (`1` gate: short Pin 1–2 input $\\to$ LED on Pin 3); **AND** (`2` gates: Pin 3 feeds joined Pins 4–5 $\\to$ Pin 6); **OR** (`3` gates: two NOTs feed a 3rd NAND); **XOR** (`4` gates using one full 7400 chip!).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping DIP-14 pins cleanly for universal realizations',
        method: 'Verify notch orientation first (`Pin 14 = +5V, Pin 7 = GND`), check **7400** (`in,in,out`) vs **7402** (`out,in,in`), and confirm every stage intermediate LED!',
      },
    ],
    workedExample: {
      title: 'Pin-by-pin wiring of an OR gate on a single IC 7400 Quad NAND chip',
      given: [
        'Digital trainer with $+5\\text{ V}$ toggle switches $A, B$, LED indicator $Y$, and single **IC 7400** (Gates: `(1,2)->3`, `(4,5)->6`, `(9,10)->8`, `(12,13)->11`)',
      ],
      steps: [
        'Supply power first: wire Pin 14 to $+5.0\\text{ V}$ rail and Pin 7 cleanly to `GND`.',
        'Invert $A$ on Gate 1: tie Pins `1` & `2` together to switch $A$; Pin `3` outputs $\\overline{A}$.',
        'Invert $B$ on Gate 2: tie Pins `4` & `5` together to switch $B$; Pin `6` outputs $\\overline{B}$.',
        'Combine inverted lines on Gate 3: jump Pin `3` $\\to$ Pin `9` and Pin `6` $\\to$ Pin `10`; read Pin `8` on indicator LED: $Y = \\overline{\\overline{A}\\cdot\\overline{B}} = A + B$ (`0` LED off ONLY for `0,0`)!',
      ],
      answer: 'Uses 3 of 4 NAND gates on one IC 7400 (`1+2->3`, `4+5->6`, `(3->9, 6->10)->8`) to implement clean OR.',
    },
    commonMistakes: [
      {
        slip: 'Wiring **IC 7402 (NOR)** identically to **IC 7400 (NAND)** (`1,2 -> 3`).',
        correction: 'On IC 7402, Pin `1` is Gate 1 **OUTPUT** while Pins `2,3` are inputs—backwards wiring fights outputs cleanly with zero functioning logic!',
      },
      {
        slip: 'Forgetting Pin 14 (`+5 V`) or Pin 7 (`GND`) power jumpers.',
        correction: 'TTL chips give random false readings unless explicit $V_{CC}$ and Ground rails are energized cleanly.',
      },
    ],
    examAnswerSkeleton: [
      'Draw top-view DIP-14 pinouts of IC 7400 and IC 7402 marking Pin 1 notch, Pin 7 GND, Pin 14 $+5\\text{ V}$.',
      'Draw exact NAND-only & NOR-only logic schematics for NOT, AND, OR, XOR.',
      'Tabulate verified TTL truth tables.',
    ],
    checkYourself: [
      {
        q: 'How many total IC 7400 chips are required to build a complete 2-input XOR gate in the lab?',
        a: 'Just **ONE** IC 7400 chip, because XOR needs exactly $4$ 2-input NAND gates and IC 7400 houses $4$ gates internally!',
      },
      {
        q: 'What happens in standard TTL (74xx) if an input pin is left unplugged floating in air?',
        a: 'Floating TTL emitter inputs tend to read as logic HIGH (`1`), though noisy floating pins should ALWAYS be strapped explicitly to HIGH or LOW.',
      },
    ],
  },

  'beee:5:10': {
    intuition:
      'Dial two knobs on a lab Cathode Ray Oscilloscope—**Volts/Div** (vertical amplifier zoom) and **Time/Div** (horizontal sweep speed)—until a steady glowing trace fills $4–6$ squares nicely: counting graticule boxes converts immediately into peak voltage, RMS voltage, period, and frequency, while flipping to **X–Y mode** spins twin sinusoids into stationary **Lissajous** ellipses that expose unknown phase angle $\\phi$ or frequency ratio directly!',
    definition:
      'Experiment LE-11 measures AC/DC signal amplitude, frequency, and phase shift on a CRO via timebase graticule scaling and dual-channel Lissajous X–Y figures.',
    keyResults: [
      {
        formula: '$$V_{\\text{p-p}} = N_y\\times (\\text{V/div}), \\qquad f = \\frac{1}{N_x\\times (\\text{s/div})}, \\qquad \\sin\\phi = \\frac{y_1}{y_2}\\ (1:1\\text{ ellipse})$$',
        condition: 'Verify small fine-trim **CAL** red knobs stay clicked all the way to calibrated detent—uncalibrated turns ruin voltage/time readings!',
        units: '$y_1$ = center Y-intercept, $y_2$ = maximum peak Y-amplitude of X–Y ellipse',
      },
    ],
    derivation: [
      'Before probing unknowns, clip probe onto built-in $1\\text{ kHz}$ $2\\text{ V}_{\\text{pp}}$ square calibrator jack to verify crisp compensation and calibrated scaling.',
      'Connect function generator sine/square wave to CH-1 (DC-coupled first to verify zero offset), adjust `V/div` & `Time/div`, and compute $V_{\\text{rms}} = V_{\\text{p-p}}/(2\\sqrt{2})$ and $f = 1/T$.',
      'Feed phase-shifted twin signals of equal frequency onto CH-1 (X) and CH-2 (Y) in X–Y mode, center the tilted ellipse squarely on origin crosshairs, measure vertical intercept span $2y_1$ and max span $2y_2$, and compute $\\phi = \\sin^{-1}(y_1/y_2)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'CRO reading + Lissajous phase angle and frequency ratio determination',
        method: 'Count horizontal vs vertical tangent contacts on multi-loop Lissajous figures ($f_Y / f_X = n_{\\text{horiz}}/n_{\\text{vert}}$), or measure $y_1/y_2$ strictly on centered $1:1$ ellipse.',
      },
    ],
    workedExample: {
      title: 'Extracting phase angle from centered CRO Lissajous ellipse',
      given: [
        'Two equal-frequency $2\\text{ kHz}$ RC-shifted sine signals centered squarely in X–Y CRO mode',
        'Ellipse crosses vertical Y-axis at $y_1 = \\pm 1.50\\text{ div}$ while maximum ellipse height reaches $y_2 = \\pm 3.00\\text{ div}$ (major axis tilted in Quadrants I–III)',
      ],
      steps: [
        'Compute ratio $\\sin\\phi = y_1 / y_2 = 1.50 / 3.00 = 0.500$.',
        'Take inverse sine: $\\phi = \\sin^{-1}(0.500) = 30.0^\\circ$ (acute tilt across Quadrants I & III confirms $0^\\circ < \\phi < 90^\\circ$; Quadrant II–IV tilt gives $180^\\circ - 30^\\circ = 150^\\circ$!).',
        'Verify at $10\\text{ kHz}$? Wait frequency stays $2\\text{ kHz}$ because stationary $1:1$ ellipse forms strictly when $f_Y = f_X$.',
      ],
      answer: 'Phase shift between CH-X and CH-Y signals is $30.0^\\circ$ (acute Quadrants I–III orientation).',
    },
    commonMistakes: [
      {
        slip: 'Leaving the red variable `CAL` vernier knob slightly rotated off its clicked locked stop.',
        correction: 'Uncalibrated vernier attenuates displayed amplitude silently by up to $2.5\\times$, invalidating every quantitative division reading!',
      },
      {
        slip: 'Confusing Quadrant I–III ellipse ($30^\\circ$) with Quadrant II–IV ($150^\\circ$).',
        correction: 'Major tilt upward-right indicates $0^\\circ \\le \\phi < 90^\\circ$; tilt upward-left indicates $90^\\circ < \\phi \\le 180^\\circ$ ($\\sin^{-1}$ alone cannot separate them!).',
      },
    ],
    examAnswerSkeleton: [
      'List CRO front-panel controls (`V/div`, `Time/div`, `Trigger`, `AC/DC/GND`, `X–Y`).',
      'Show sample division-to-$V_{\\text{rms}}$ and frequency equations.',
      'Sketch Lissajous shapes ($0^\\circ$ straight line, $45^\\circ$ tilted ellipse, $90^\\circ$ circle, $2:1$ figure-8) alongside $\\sin\\phi = y_1/y_2$.',
    ],
    checkYourself: [
      {
        q: 'What Lissajous figure appears on screen when $\\phi = 0^\\circ$ vs $\\phi = 180^\\circ$ at equal amplitude?',
        a: 'A crisp straight diagonal line tilted $+45^\\circ$ for $0^\\circ$ (in phase) or $-45^\\circ$ for $180^\\circ$ (exact antiphase).',
      },
      {
        q: 'What does pressing the input `GND` switch on a CRO channel achieve?',
        a: 'Disconnects signal internally and pins beam cleanly to zero-volt reference so you can position your baseline centerline!',
      },
    ],
  },

  'beee:5:11': {
    intuition:
      'Open the utility store bin in Lab LE-12 and tell apart **Single-Core Solid Wire** (stiff wall conduit wiring) from **Multi-Strand Flexible Cable** (bending appliance cords) and **Armoured Underground Cable** (steel-tape protected trench feed), matching **SWG wire gauge** and insulation voltage ratings directly against sacrificial **Rewirable Kit-Kat Fuses**, **Glass Cartridge Fuses**, and industrial **HRC Fuses** with IEC conductor colors.',
    definition:
      'Experiment LE-12 classifies wires and cables by conductor material (Cu/Al), stranding, insulation (PVC/XLPE), SWG cross-section, and color code (**Red/Brown** Live, **Black/Blue** Neutral, **Green-Yellow** Earth) alongside fuse current-time types.',
    keyResults: [
      {
        formula: '$$\\text{India/IEC Color Code: Live = Red/Brown}, \\quad \\text{Neutral = Black/Blue}, \\quad \\text{Earth = Green / Green-Yellow}$$',
        condition: 'Larger cross-sectional area ($\\text{mm}^2$) lowers **SWG gauge number** inversely (e.g. $1.5\\text{ mm}^2$ lights vs $4.0\\text{ mm}^2$ AC/geyser power); multi-strand flex resists metal fatigue.',
        units: 'Area in $\\text{mm}^2$; Fuses in Amperes ($\\text{A}$)',
      },
    ],
    derivation: [
      'Measure bare conductor diameter via micrometer or circular **Standard Wire Gauge (SWG)** wheel, checking $A = \\pi d^2/4$ (or single strand $\\times n$ strands) against continuous ampacity charts.',
      'Compare **HRC (High Rupturing Capacity) Fuses** (quartz sand inside ceramic tube snuffs huge $80\\text{ kA}$ short arcs safely without exploding) against open **Kit-Kat Rewirable Fuses** (tinned copper or lead-tin element prone to aging oxidation and accidental oversizing).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Matching conductor gauge ($\\text{mm}^2$) & fuse rating to circuit load',
        method: 'Lights/fans (`5–6 A`): $1.0–1.5\\text{ mm}^2$ Cu; Wall power sockets (`16 A`): $2.5\\text{ mm}^2$; Geyser/AC (`20–32 A`): $4.0–6.0\\text{ mm}^2$ Cu.',
      },
    ],
    workedExample: {
      title: 'Checking stranded conductor cross-section and matching fuse ampacity',
      given: [
        'Flexible appliance cord built from $n = 30$ fine annealed copper strands each of diameter $d = 0.25\\text{ mm}$',
        'Safe continuous PVC conduit ampacity $\\approx 9\\text{ A/mm}^2$',
      ],
      steps: [
        'Single strand cross-section: $A_1 = \\frac{\\pi}{4}(0.25\\text{ mm})^2 = 0.7854 \\times 0.0625 \\approx 0.04909\\text{ mm}^2$.',
        'Total effective copper area: $A_{\\text{total}} = 30 \\times 0.04909 \\approx 1.473\\text{ mm}^2$ (nominal **$1.5\\text{ mm}^2$ flexible cord**).',
        'Rated safe continuous load capacity: $\\approx 1.5 \\times 9\\text{ A} = 13.5\\text{ A}$ $\\implies$ pair safely with a $10\\text{ A}$ cartridge fuse (never $32\\text{ A}$!).',
      ],
      answer: 'Cord equals nominal $1.5\\text{ mm}^2$ Cu ($13.5\\text{ A}$ max); protect with $10\\text{ A}$ fuse.',
    },
    commonMistakes: [
      {
        slip: 'Assuming higher SWG gauge numbers (like `30 SWG`) carry *thicker* wire than `14 SWG`.',
        correction: 'Wire gauge scales **inversely** (counts drawing passes): `14 SWG` is thick heavy rod ($2.03\\text{ mm}$), whereas `30 SWG` is hair-thin wire ($0.315\\text{ mm}$)!',
      },
      {
        slip: 'Rewiring a blown Kit-Kat fuse carrier with thicker random copper wire.',
        correction: 'Oversized fuse metal turns the fuse carrier into an un-tripped heater while buried building wires melt first.',
      },
    ],
    examAnswerSkeleton: [
      'Classify cables cleanly: PVC insulated, XLPE heavy underground, Armoured steel-tape/wire cable, and Flexible multi-strand cords.',
      'Quote IEC color codes cleanly and SWG / $\\text{mm}^2$ load ratings.',
      'Compare Rewirable Kit-Kat vs Cartridge Glass vs Ceramic Sand-filled **HRC** fuses.',
    ],
    checkYourself: [
      {
        q: 'Why does an HRC cartridge fuse handle $80\\text{ kA}$ short circuits silently while an open rewirable fuse flashes dangerously?',
        a: 'Internal quartz-silica sand inside the sealed ceramic body absorbs arc energy chemically into non-conducting fulgurite glass instantaneously.',
      },
      {
        q: 'Why use multi-strand copper wire for laptop chargers instead of solid core?',
        a: 'Repeated bending fractures solid single copper conductors rapidly by work hardening, whereas fine twisted strands distribute bend stress smoothly.',
      },
    ],
  },

  'beee:5:12': {
    intuition:
      'Cut open demonstration breakers in Lab LE-13 to watch how an **MCB** fights BOTH gentle long overloads and explosive dead shorts inside one compact latch: sustained $1.4\\times$ current slowly bends a bimetallic tongue until the toggle snaps ($2–60\\text{ s}$); sudden $10\\times$ short-circuit spike blasts a solenoid plunger instantly in $< 10\\text{ ms}$ across arc-chute plates while **MCCBs** scale that up for heavy factory panels.',
    definition:
      'Experiment LE-13 examines sacrificial fuse melting ($I^2t$) alongside electromechanical MCB ($\\le 100\\text{ A}$) and heavy industrial MCCB ($100–2500\\text{ A}$) inverse-time thermal-magnetic tripping mechanics.',
    keyResults: [
      {
        formula: '$$t_{\\text{thermal}} \\propto \\frac{1}{I^2} \\ (\\text{inverse overload}); \\qquad t_{\\text{magnetic}} < 10\\text{ ms} \\ (\\text{Type B: } 3–5\\,I_n,\\ C:\\ 5–10\\,I_n,\\ D:\\ 10–20\\,I_n)$$',
        condition: 'Type B fits lighting/resistive circuits; **Type C** handles inductive motors/ACs with startup inrush cleanly without nuisance trips.',
        units: 'Trip delay in $\\text{s}/\\text{ms}$; breaking capacity in $\\text{kA}$',
      },
    ],
    derivation: [
      'Trace internal MCB path: Line Terminal $\\to$ Bimetallic Strip (Thermal Overload) $\\to$ Magnetic Coil + Plunger (Instant Short-Circuit) $\\to$ Fixed/Moving Silver Contacts $\\to$ Copper Arc Chute Splitter Plates $\\to$ Load Terminal.',
      'Pass controlled overload test currents via high-current variac injector ($1.5 I_n, 2 I_n, 5 I_n$) and plot exact inverse-time tripping curve ($t$ drops sharply as $I$ rises).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Selecting Type B vs C vs D MCB curves & distinguishing MCB vs MCCB',
        method: 'Heater/lamps = Type B (`3–5 In`); Fan/AC/Motors = Type C (`5–10 In`); X-ray/Welding transformers = Type D (`10–20 In`); Factory mains $>100\\text{ A}$ adjustable = MCCB.',
      },
    ],
    workedExample: {
      title: 'Selecting MCB curve type and computing magnetic instant-trip thresholds',
      given: [
        'Workshop `20 A` rated MCB feeding an inductive bench drill pulling momentary $6\\times$ starting surge ($120\\text{ A}$ for $0.2\\text{ s}$)',
        'Compare **Type B** (magnetic trip $3–5 I_n$) vs **Type C** (magnetic trip $5–10 I_n$)',
      ],
      steps: [
        'For `20 A` **Type B**: magnetic instant window spans $3\\times 20 = 60\\text{ A}$ to $5\\times 20 = 100\\text{ A}$. Drill’s $120\\text{ A}$ startup surge exceeds $100\\text{ A}$ $\\implies$ trips immediately every startup!',
        'For `20 A` **Type C**: magnetic instant window sits at $5\\times 20 = 100\\text{ A}$ up to $10\\times 20 = 200\\text{ A}$.',
        'A Type C `20 A` MCB holds cleanly through brief $120\\text{ A}$ motor start while still tripping fast thermally on prolonged overloads or magnetically above $200\\text{ A}$ faults.',
      ],
      answer: 'Use **20 A Type C MCB**: ignores normal $120\\text{ A}$ motor start inrush while snapping cleanly on short circuits $> 200\\text{ A}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying an MCB operates purely on magnetic coils or solely on bimetallic strips.',
        correction: 'Dual thermal-magnetic action is key: bimetallic handles sustained moderate overloads cleanly while magnetic plunger trips dead shorts in $<10\\text{ ms}$.',
      },
      {
        slip: 'Trying to force-hold an internal tripping MCB lever closed onto an active fault.',
        correction: 'Quality MCBs feature **Trip-Free** linkage—internal latch releases and breaks contacts even if an operator holds the handle physically UP!',
      },
    ],
    examAnswerSkeleton: [
      'Draw cutaway internal MCB diagram labeling Bimetal strip, Magnetic coil, Moving contact, Toggle latch, and Arc chute plates.',
      'Sketch Inverse-Time $t$ vs $I$ trip characteristic identifying Thermal curve ($\\propto 1/I^2$) and Magnetic vertical wall.',
      'Compare Fuse, MCB, and MCCB across range, adjustable dials, breaking kA, and reset ability.',
    ],
    checkYourself: [
      {
        q: 'What happens inside the **Arc Chute** copper/steel plates when an MCB breaks $6000\\text{ A}$?',
        a: 'Magnetic blowout pushes the hot plasma arc upward across split insulated steel fins, slicing one bright arc into dozens of small stretched cooler gaps that extinguish at next AC zero crossing!',
      },
      {
        q: 'Why can standard home MCBs fail catastrophically right downstream of a $500\\text{ kVA}$ factory transformer?',
        a: 'Short-circuit fault current can hit $25–50\\text{ kA}$, welding light residential $6/10\\text{ kA}$ MCB contacts permanently closed—requiring an **MCCB** ($36–100\\text{ kA}$ breaking capacity)!',
      },
    ],
  },

  'beee:5:13': {
    intuition:
      'Step outside beside the electrical lab earth pit to trace actual underground installation construction: drive a perforated $38\\text{ mm}$ GI pipe vertically down $2.5–3\\text{ m}$ wrapped in alternating packed blankets of **moist salt and charcoal**, terminate thick copper/GI earthing lead firmly onto the laboratory main busbar, and measure real soil pit resistance via Plate and Pipe approximations.',
    definition:
      'Experiment LE-14 constructs and inspects standard Pipe, Plate, and Chemical earthing pits and models electrode-to-earth resistance from soil resistivity $\\rho$ and pit dimensions.',
    keyResults: [
      {
        formula: '$$R_{\\text{plate}} = \\frac{\\rho}{4}\\sqrt{\\frac{\\pi}{A}}, \\qquad R_{\\text{pipe}} = \\frac{\\rho}{2\\pi l}\\ln\\!\\left(\\frac{4l}{d}\\right)$$',
        condition: 'Effective length $l$, outer pipe diameter $d$, plate face area $A$, treated soil resistivity $\\rho$ ($\\Omega\\cdot\\text{m}$); connect twin parallel pits to halve resistance!',
        units: '$R$ in $\\Omega$; $\\rho$ in $\\Omega\\cdot\\text{m}$; dimensions in $\\text{m}$',
      },
    ],
    derivation: [
      'A buried vertical electrode spreads fault current outward radially through soil shells; integrating spherical/cylindrical shell resistances $dR = \\rho\\,dr / (2\\pi r l)$ produces logarithmic $R_{\\text{pipe}} = \\frac{\\rho}{2\\pi l}\\ln(4l/d)$.',
      'Pouring salt+charcoal collar around the buried pipe enlarges effective radius and slashes local soil $\\rho$ down several-fold, keeping earth resistance reliably below $2–5\\ \\Omega$ year-round.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Estimating buried Pipe/Plate pit earth resistance & troubleshooting high $R_e$',
        method: 'Apply logarithmic $R_{\\text{pipe}}$ carefully in meters; if single pit exceeds target $5\\ \\Omega$, deepen electrode ($l$), add water/salt treatment, or parallel twin spaced pits ($d_{\\text{sep}} > 2l$).',
      },
    ],
    workedExample: {
      title: 'Computing vertical GI pipe earth resistance from soil resistivity and dimensions',
      given: [
        'Galvanized Iron earth pipe length $l = 2.50\\text{ m}$ and outer diameter $d = 0.040\\text{ m}$ ($40\\text{ mm}$)',
        'Moist charcoal-salt treated clay soil resistivity $\\rho = 15.0\\ \\Omega\\cdot\\text{m}$',
      ],
      steps: [
        'Geometric logarithm term: $4 l / d = (4 \\times 2.50) / 0.040 = 10.0 / 0.040 = 250$, giving $\\ln(250) \\approx 5.5215$.',
        'Pre-factor: $\\rho / (2\\pi l) = 15.0 / (2\\pi \\times 2.50) = 15.0 / 15.708 \\approx 0.9549\\ \\Omega$.',
        'Pipe earth resistance: $R_{\\text{pipe}} = 0.9549 \\times 5.5215 \\approx 5.27\\ \\Omega$ (wiring two spaced $2.5\\text{ m}$ pipes in parallel drops resistance cleanly to $\\approx 2.6\\ \\Omega < 5\\ \\Omega$!).',
      ],
      answer: 'Single $2.5\\text{ m}$ pipe gives $R \\approx 5.27\\ \\Omega$; two parallel pits lower earth resistance comfortably to $\\approx 2.6\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Driving twin parallel earth electrodes barely $30\\text{ cm}$ apart.',
        correction: 'Closely bunched pipes overlap soil voltage zones and fail to halve resistance—space parallel earth pits at least **twice electrode length ($\\ge 5\\text{ m}$)** apart!',
      },
      {
        slip: 'Omitting protective galvanized conduit/PVC sleeve where the bare copper earth lead crosses rocky soil or brickwork.',
        correction: 'Mechanical damage snapping an earth strip hides silently until a fatal fault happens!',
      },
    ],
    examAnswerSkeleton: [
      'Draw full Pipe Earthing diagram labeling funnel, cast-iron box, $38\\text{ mm}$ perforated GI pipe, charcoal+salt concentric beds, and GI clamp.',
      'Write both $R_{\\text{pipe}}$ and $R_{\\text{plate}}$ equations alongside practical reduction strategies (parallel pits, bentonite/marconite backfill, deeper bore).',
    ],
    checkYourself: [
      {
        q: 'Why is the upper section of a GI earth pipe perforated with $12\\text{ mm}$ staggered holes?',
        a: 'Allows periodic poured water from the funnel to seep outward evenly into the surrounding charcoal and salt collar.',
      },
      {
        q: 'Why do rocky mountain hill stations switch from charcoal-salt to **Bentonite / Chemical Earthing**?',
        a: 'Bentonite holds moisture ten times better without leaching away on steep rock grades and resists metal corrosion longer than bare salt.',
      },
    ],
  },

  'beee:5:14': {
    intuition:
      'Step onto a wooden domestic wiring practice board in Lab LE-15 to wire a ceiling bulb and ceiling fan with rotary speed regulator safely: power enters through the **Phase (Red) MCB** into the **Single-Pole Switches**, feeds straight out to lamp and series **Fan Regulator $\\to$ Fan**, and returns uninterrupted down a clean unbroken **Neutral (Black)** busbar—never switching Neutral!',
    definition:
      'Experiment LE-15 designs and tests domestic single-phase lighting and fan sub-circuit wiring enforcing Phase-only switching, upstream MCB/fuse protection, series regulator control, and continuous Neutral return.',
    keyResults: [
      {
        formula: '$$\\text{Safe Chain: Phase (Live)} \\to \\text{MCB/Fuse} \\to \\text{Switch} \\to [\\text{Regulator}] \\to \\text{Load} \\to \\text{Neutral}$$',
        condition: 'Never wire switches or fuses in Neutral; check continuity & zero short-circuit via **Test Lamp** or Ohmmeter BEFORE energizing wall mains!',
        units: 'Lighting/Fan sub-circuit limit: $\\le 10$ points or $800\\text{ W}$ per $6\\text{ A}$ sub-circuit (IS 732)',
      },
    ],
    derivation: [
      'Route Phase wire from incoming distribution board through $6\\text{ A}$ SP MCB across switch common busbar.',
      'Bridge switch outputs separately: Switch-1 feeds lamp holder central terminal (outer Edison screw collar ties strictly to Neutral so bulb changes remain finger-safe!), while Switch-2 feeds series electronic/step fan regulator into fan stator lead.',
      'Complete return path directly from load neutrals cleanly onto common Neutral block without switches.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing wiring board schematics (2-way staircase switching + lamp/fan)',
        method: 'Trace live-to-switch-to-load path continuously; check that flipping switch OFF isolates load metal terminals completely at $0\\text{ V}$ to ground.',
      },
    ],
    workedExample: {
      title: 'Checking safe lamp-holder & series fan-regulator sub-circuit load current',
      given: [
        'Domestic wiring panel running at $230\\text{ V}$, $50\\text{ Hz}$ containing two $15\\text{ W}$ LED bulbs and one $75\\text{ W}$ ceiling fan ($\\cos\\phi = 0.85$)',
        'Protected by one `6 A` Type-B Phase MCB downstream of a `30 mA` RCCB',
      ],
      steps: [
        'Lamp branch apparent draw ($\\cos\\phi \\approx 0.90$): $I_{\\text{lamps}} = (2 \\times 15) / (230 \\times 0.90) \\approx 0.145\\text{ A}$.',
        'Fan branch current: $I_{\\text{fan}} = 75 / (230 \\times 0.85) \\approx 0.384\\text{ A}$.',
        'Total circuit draw $\\approx 0.53\\text{ A} \\ll 6.0\\text{ A}$ MCB limit (plenty of safe room under the $800\\text{ W}$ / $10$-point IS lighting sub-circuit ceiling!).',
      ],
      answer: 'Circuit draws $\\approx 0.53\\text{ A}$; wire switches, MCB, and fan regulator strictly in the **Phase** line leaving Neutral solid.',
    },
    commonMistakes: [
      {
        slip: 'Wiring the fan regulator in *parallel* across the fan instead of in *series* with the Phase switch.',
        correction: 'Parallel regulators short Phase straight to Neutral across lower taps, blowing the MCB instantaneously!',
      },
      {
        slip: 'Switching the **Neutral** wire leaving live $230\\text{ V}$ sitting permanently at the ceiling fixture.',
        correction: 'Even with wall switch toggled OFF, touching bulb sockets while cleaning or changing lamps gives a lethal $230\\text{ V}$ shock to an earthed ladder!',
      },
    ],
    examAnswerSkeleton: [
      'Draw crisp Phase/Neutral/Earth schematic connecting MCB $\\to$ Switch $\\to$ Lamp & Switch $\\to$ Regulator $\\to$ Fan.',
      'Explain Series Continuity Test-Lamp verification before mains turn-on.',
      'State IS 732 sub-circuit limit ($800\\text{ W}$ / $10$ points lighting vs $3000\\text{ W}$ power) and Phase-switching safety rule.',
    ],
    checkYourself: [
      {
        q: 'Why must the central bottom pin of an Edison screw lamp socket connect to **Switched Live**, while the threaded outer metal sleeve connects to **Neutral**?',
        a: 'If human fingers brush the exposed metal screw while screwing in a bulb, connecting the sleeve to Neutral protects against accidental shock.',
      },
      {
        q: 'How do modern electronic TRIAC/Capacitor fan regulators outshine bulky old wire-wound resistor regulators?',
        a: 'Capacitive/phase-cut electronic regulators drop speed efficiently without wasting $20–30\\text{ W}$ burning hot inside switchboards.',
      },
    ],
  },

  'beee:5:15': {
    intuition:
      'An ordinary $9\\text{ V}$ ohmmeter lies cheerfully when testing faulty motors or wet house cables—tiny pinholes inside cracked PVC stay silent until $230\\text{ V}$ jumps across! Turning the crank (or pushing **TEST**) on a **Megger** injects a steady $500–1000\\text{ V}$ DC stress test to expose failing insulation ($< 1\\text{ M}\\Omega$), while a 4-terminal **Earth Tester** injects safe AC across temporary auxiliary spikes `C` & `P` to read true soil pit resistance without chemical polarization error.',
    definition:
      'Experiment LE-16 operates a high-voltage DC **Megger** to certify motor/cable insulation resistance ($\\ge 1\\text{ M}\\Omega$) and a **Fall-of-Potential Earth Tester** (`E–P–C` auxiliary spikes) to measure true earth pit resistance $R_e$.',
    keyResults: [
      {
        formula: '$$R_{\\text{ins}} \\ge 1.0\\text{ M}\\Omega\\ (\\text{or } > 1\\text{ M}\\Omega\\text{ per kV}), \\qquad R_{\\text{earth}} = \\frac{V_{E\\text{–}P}}{I_{E\\text{–}C}}\\ \\text{with } P \\text{ at } 61.8\\% \\text{ distance } E\\to C$$',
        condition: 'Turn off main supply and isolate sensitive electronics (VFDs/PCBs!) completely before applying $500\\text{ V}$ Megger voltage.',
        units: 'Insulation in Megaohms ($\\text{M}\\Omega$); Earth pit in Ohms ($\\Omega$)',
      },
    ],
    derivation: [
      'Megger internals pair a hand-driven DC generator (or inverter) feeding opposing crossed deflection + control moving coils in the same magnetic field, reading direct quotient $V/I$ independently of exact cranking RPM.',
      'For **Earth Resistance**, drive auxiliary current spike `C` far out ($25–50\\text{ m}$ clear of pit hemispherical zone!) and move potential spike `P` along the straight line between `E` and `C` (checking $50\\%, 61.8\\%, 70\\%$ positions until resistance plateaus flat!).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verifying IEEE/IE Rule 48 insulation threshold & 61.8% Earth Tester rule',
        method: 'Reject any cable/motor showing $R_{\\text{ins}} < (V_{\\text{kV}} + 1)\\text{ M}\\Omega$ or $1\\text{ M}\\Omega$ minimum; verify flat plateau around $61.8\\%$ `E–C` span removes overlapping resistance cones.',
      },
    ],
    workedExample: {
      title: 'Certifying 415 V motor insulation and reading Fall-of-Potential earth pit curve',
      given: [
        '$500\\text{ V}$ Megger clips across isolated $415\\text{ V}$ motor stator winding (`L`) and bare frame (`E`) reading $R_{\\text{ins}} = 120\\text{ M}\\Omega$',
        'Earth Tester places current spike `C` at $30.0\\text{ m}$ and sweeps potential probe `P`: $15\\text{ m} \\to 3.1\\ \\Omega$, $18.5\\text{ m} \\to 3.2\\ \\Omega$, $21.5\\text{ m} \\to 3.2\\ \\Omega$',
      ],
      steps: [
        'Minimum statutory motor rule at $415\\text{ V}$: $R_{\\min} = (0.415 + 1.0) \\approx 1.42\\text{ M}\\Omega$ (or baseline $1\\text{ M}\\Omega$). Measured $120\\text{ M}\\Omega \\gg 1.42\\text{ M}\\Omega \\implies$ **Healthy dry insulation**!',
        'Verify $61.8\\%$ Earth rule spacing: $0.618 \\times 30.0\\text{ m} = 18.54\\text{ m}$.',
        'Readings at $50\\%, 61.8\\%, 72\\%$ sit stably on a flat plateau near $3.2\\ \\Omega < 5\\ \\Omega$ domestic target $\\implies$ **Earth pit certified**!',
      ],
      answer: 'Motor insulation ($120\\text{ M}\\Omega$) passes cleanly; Fall-of-Potential $61.8\\%$ plateau confirms $R_{\\text{earth}} = 3.2\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Applying a $500/1000\\text{ V}$ Megger straight across digital electronics, LED drivers, or microcontroller boards.',
        correction: '$500\\text{ V}$ DC punches straight through delicate $5\\text{ V}/3.3\\text{ V}$ MOSFET gates and varistors—disconnect all solid-state loads before meggering!',
      },
      {
        slip: 'Driving an Earth Tester using pure DC instead of internal reversed/AC current.',
        correction: 'Steady DC electrolyzes wet soil chemicals around spikes, generating galvanic polarization battery voltages that ruin resistance accuracy!',
      },
    ],
    examAnswerSkeleton: [
      'Sketch Megger crossed-coil ohmmeter ($500/1000\\text{ V}$ DC, Line/Earth/Guard terminals) and state $1\\text{ M}\\Omega$ minimum.',
      'Sketch 3-point Fall-of-Potential (`E`, `P` at $61.8\\%$, `C` far spike) curve showing flat center plateau vs exponential rise near `E` & `C`.',
      'Explain why earth testing uses AC while insulation testing uses high-voltage DC.',
    ],
    checkYourself: [
      {
        q: 'What does the 3rd terminal labeled **GUARD (G)** on a precision Megger do?',
        a: 'Shunts noisy outer surface damp-dust leakage current safely past the measuring coil so only *internal volume insulation* resistance is measured!',
      },
      {
        q: 'Why must a motor test end by discharging tested windings safely to Earth after releasing the Megger?',
        a: 'Long insulated stator windings act as high-voltage capacitors storing dangerous residual $500\\text{ V}$ static shock charge!',
      },
    ],
  },
};
