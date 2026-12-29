import { TopicDepth } from '@/types/syllabus';

export const PHY_UNIT5_DEPTH: Record<string, TopicDepth> = {
  'phy:5:0': {
    intuition:
      'Think of measuring an unknown laser color or sodium yellow lamp without any calibrated ruler: setting a spectrometer telescope onto the undiffracted central white line gives zero reference, and swinging right then left onto matched first-order rainbow lines averages out alignment errors so $e\\sin\\theta = n\\lambda$ delivers sub-nanometer wavelengths.',
    definition:
      'Experiment LE-1 calibrates a plane diffraction grating under normal incidence on an optical spectrometer to measure atomic spectral wavelengths using $\\lambda = (a+b)\\sin\\theta / n$.',
    keyResults: [
      {
        formula: '$$\\lambda = \\frac{(a + b)\\sin\\theta}{n}, \\qquad a + b = \\frac{1}{N\\text{ (lines/m)}}$$',
        condition: 'Grating plane set strictly perpendicular to collimator beam; measure $2\\theta = |\\theta_{\\text{Left}} - \\theta_{\\text{Right}}|$ across vernier windows V1 & V2.',
        units: '$\\lambda$ in $\\text{nm}$ or $\\text{m}$',
      },
    ],
    derivation: [
      'Focus the telescope for parallel rays using a distant target and level the prism/grating table optically.',
      'Determine grating pitch $e = 1/N$ (converting $N$ ruled lines per inch via $1\\text{ in} = 2.54\\text{ cm}$ if needed).',
      'Adjust grating normal to collimator (Schuster’s or $90^\\circ$ reflection alignment) so left and right first-order angles stay symmetric.',
      'Record vernier $V_1, V_2$ on both left and right $n=1, 2$ spectral lines and halve the span $\\theta = (|\\theta_L - \\theta_R|)/2$ to cancel zero offset.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Extracting $\\theta$ from left/right spectrometer vernier readings',
        method: 'Always compute $2\\theta$ separately on $V_1$ and $V_2$ first, average both $2\\theta$ values to wipe eccentricity errors, and halve to get $\\theta$.',
      },
      {
        pattern: 'Unit conversion for imperial $15000\\text{ lines/inch}$ gratings',
        method: 'Set $e = 2.54 \\times 10^{-2}\\text{ m} / 15000 = 1.6933 \\times 10^{-6}\\text{ m} = 1693.33\\text{ nm}$.',
      },
    ],
    workedExample: {
      title: 'Computing spectral wavelength from 15,000 lines/inch spectrometer data',
      given: [
        'Diffraction grating marked $N = 15{,}000\\text{ lines/inch}$',
        'Measured first-order ($n = 1$) total angular separation $2\\theta = 40.72^\\circ$ ($\\theta = 20.36^\\circ$, $\\sin 20.36^\\circ = 0.348$)',
      ],
      steps: [
        'Compute grating element: $e = a + b = (2.54\\text{ cm}) / 15000 = 1.6933 \\times 10^{-4}\\text{ cm} = 1693.33\\text{ nm}$.',
        'Halve measured span: $\\theta = 40.72^\\circ / 2 = 20.36^\\circ$.',
        'Evaluate wavelength: $\\lambda = (e\\sin\\theta) / n = (1693.33\\text{ nm} \\times 0.348) / 1 \\approx 589.28\\text{ nm}$.',
      ],
      answer: 'Measured wavelength is $589.3\\text{ nm}$ (sodium D-line region).',
    },
    commonMistakes: [
      {
        slip: 'Taking $\\theta$ as the raw telescope scale angle instead of half of $(|\\theta_{\\text{Left}} - \\theta_{\\text{Right}}|)$.',
        correction: 'Spectrometer scales rarely point at exact $0^\\circ$ for the straight beam; measuring both left and right symmetric lines eliminates zero offset cleanly.',
      },
      {
        slip: 'Slanting the grating tilted instead of orthogonal to the collimator beam.',
        correction: 'Non-normal incidence breaks $e\\sin\\theta = n\\lambda$, skewing left and right spectral angles asymmetrically.',
      },
    ],
    examAnswerSkeleton: [
      'State formula $\\lambda = e\\sin\\theta/n$ and normal-incidence alignment steps.',
      'Explain why two opposing vernier windows ($V_1, V_2$) and left/right averaging cancel eccentricity/zero errors.',
      'Show $2.54\\text{ cm/inch}$ pitch conversion cleanly.',
    ],
    checkYourself: [
      {
        q: 'Why must telescope focus be set onto infinity (distant object) before mounting the grating?',
        a: 'Fraunhofer diffraction requires parallel rays; collimated beams focus strictly at the focal plane only when telescope receives parallel rays.',
      },
      {
        q: 'Which visible color appears closest to the white center line in the grating telescope?',
        a: 'Violet ($\\lambda \\approx 400\\text{ nm}$) bends least because $\\sin\\theta \\propto \\lambda$.',
      },
    ],
  },

  'phy:5:1': {
    intuition:
      'Think of measuring an ultra-shallow curve invisible to any caliper by counting delicate optical interference contours under a travelling microscope: sliding the microscope hairline smoothly along one horizontal direction across bright and dark Newton rings lets you square diameters and read the plano-convex radius $R$ cleanly off slope $4\\lambda R$ without ever touching zero!',
    definition:
      'Experiment LE-2 measures concentric Newton’s-ring diameters with a travelling microscope to compute sodium wavelength $\\lambda$ or plano-convex lens radius $R = (D_{n+p}^2 - D_n^2)/(4p\\lambda)$.',
    keyResults: [
      {
        formula: '$$R = \\frac{D_{n+p}^2 - D_n^2}{4 p \\lambda} = \\frac{\\text{Slope of } (D_n^2 \\text{ vs } n)}{4\\lambda}$$',
        condition: 'Slide micrometer screw consistently in *one direction* only to eliminate mechanical screw backlash.',
        units: '$D, \\lambda, R$ in consistent length units',
      },
    ],
    derivation: [
      'Reflect collimated sodium light down at $45^\\circ$ through an uncoated glass beam splitter onto the lens-on-glass contact.',
      'Focus the travelling microscope carefully on the crisp central dark spot, then step outwards $20$ rings along one side and read back-to-back left ($L_n$) and right ($R_n$) edges strictly moving the screw left-to-right.',
      'Obtain each diameter $D_n = |L_n - R_n|$, square values, and plot $D_n^2$ vs ring index $n$ to extract straight-line slope $S = 4\\lambda R$ independent of center contact deformation.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating lens radius $R$ from slope $S = (D_{n+p}^2 - D_n^2)/p$',
        method: 'Pick $p \\ge 8$ separated ring pairs cleanly (e.g. $D_{12}^2 - D_2^2$) and divide $(S/4\\lambda)$ in matched $\\text{cm}$ or $\\text{m}$.',
      },
    ],
    workedExample: {
      title: 'Evaluating plano-convex lens curvature radius from microscope ring readings',
      given: [
        'Monochromatic green lamp $\\lambda = 560\\text{ nm} = 5.6 \\times 10^{-5}\\text{ cm}$',
        'Dark ring diameters: $D_2 = 0.22\\text{ cm}$ and $D_{12} = 0.50\\text{ cm}$ ($p = 10$)',
      ],
      steps: [
        'Compute ring difference squared: $D_{12}^2 - D_2^2 = 0.50^2 - 0.22^2 = 0.2500 - 0.0484 = 0.2016\\text{ cm}^2$.',
        'Graph slope per ring step ($p = 10$): $S = 0.2016 / 10 = 0.02016\\text{ cm}^2$.',
        'Compute curvature radius: $R = S / (4\\lambda) = 0.02016 / (4 \\times 5.6 \\times 10^{-5}) = 0.02016 / (2.24 \\times 10^{-4}) = 90.0\\text{ cm}$.',
      ],
      answer: 'Plano-convex lens radius of curvature is exact $R = 90.0\\text{ cm}$ ($0.90\\text{ m}$).',
    },
    commonMistakes: [
      {
        slip: 'Reversing the micrometer screw back and forth while bracketing ring edges.',
        correction: 'Gear play introduces serious backlash error—overshoot slightly before reversing so final approaches always travel identically in one direction.',
      },
      {
        slip: 'Confusing microscopic radius readings with diameters.',
        correction: 'Diameter equals full difference $|x_{\\text{Left}} - x_{\\text{Right}}|$ across opposing sides of the *exact same* ring order $n$.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch sodium source, $45^\\circ$ glass plate, lens-flat contact, and vertical microscope.',
      'Explain one-way screw traversal against backlash error and zero-contact compensation.',
      'Quote $R = (D_{n+p}^2 - D_n^2)/(4p\\lambda)$ and linear $D_n^2$ vs $n$ plot.',
    ],
    checkYourself: [
      {
        q: 'Why can the very center of an experimental Newton’s rings pattern sometimes appear pale gray or bright instead of ink-black?',
        a: 'Speck of dust under the lens creates finite non-zero air gap $t_0 > 0$, or high contact pressure squishes glass flat—making difference method essential.',
      },
      {
        q: 'Why is the $45^\\circ$ glass reflector angled above the lens instead of blocking vertically?',
        a: 'It bounces horizontal source illumination vertically downward while letting reflected interference rays pass vertically up straight into the objective.',
      },
    ],
  },

  'phy:5:2': {
    intuition:
      'Think of holding an adjustable vertical window shade directly in front of a toy telescope objective aiming at twin closely spaced black lines across the room: pinching the narrow slit wider-to-tighter until those twin bright lines barely blur into a single white smudge pins down exact experimental diffraction threshold $d/D = 1.22\\lambda / a$ inside an ordinary lab!',
    definition:
      'Experiment LE-3 measures the practical angular resolution limit $\\theta_{\\text{exp}} = d/D$ of a telescope using a variable rectangular slit aperture across the objective lens and compares it against theoretical $1.22\\lambda/a$ (or $\\lambda/a$ for vertical slit).',
    keyResults: [
      {
        formula: '$$\\theta_{\\text{exp}} = \\frac{d}{D}, \\qquad \\theta_{\\text{theo}} = \\frac{\\lambda}{a}\\ (\\text{rect slit}) \\ \\text{or} \\ \\frac{1.22\\lambda}{a}\\ (\\text{circular})$$',
        condition: 'Target line spacing $d$ at distance $D$; rectangular objective slit width $a$ dialed down until lines barely resolve.',
        units: '$\\theta$ in $\\text{rad}$; $d, D, a, \\lambda$ in matched units',
      },
    ],
    derivation: [
      'Place a calibrated scale card with black-and-white ruled pairs of known spacing $d$ (say $2\\text{ mm}$) at known distance $D$ ($3–5\\text{ m}$) under bright illumination.',
      'Aim the telescope cleanly, then steadily narrow an external micrometer slit across the objective front until individual lines first merge indistinguishably.',
      'Read limiting slit gap $a$ (micrometer reading minus zero error) and verify experimental angular limit $d/D$ against $\\lambda / a$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Comparing theoretical slit diffraction $\\lambda/a$ vs target geometry $d/D$',
        method: 'Evaluate both $d/D$ and $\\lambda/a$ using mean sodium/white $\\lambda \\approx 589\\text{ nm}$ or green $550\\text{ nm}$; remember rectangular jaw slits yield $\\lambda/a$ whereas circular stops yield $1.22\\lambda/a$.',
      },
    ],
    workedExample: {
      title: 'Limiting objective slit width to resolve 2.0 mm lines at 5.0 m distance',
      given: [
        'Line-pair center pitch $d = 2.0\\text{ mm} = 2.0 \\times 10^{-3}\\text{ m}$ at target distance $D = 5.0\\text{ m}$',
        'Illuminating monochromatic green filter $\\lambda = 550\\text{ nm} = 5.5 \\times 10^{-7}\\text{ m}$ (circular aperture)',
      ],
      steps: [
        'Experimental angular separation subtended by lines: $\\theta = d / D = (2.0 \\times 10^{-3}) / 5.0 = 4.0 \\times 10^{-4}\\text{ rad}$.',
        'Set equal to circular Rayleigh threshold $\\theta = 1.22\\lambda / a_{\\min}$: $a_{\\min} = (1.22 \\times 5.5 \\times 10^{-7}) / (4.0 \\times 10^{-4})$.',
        'Solve: $a_{\\min} = 6.71 \\times 10^{-7} / (4.0 \\times 10^{-4}) \\approx 1.68 \\times 10^{-3}\\text{ m} = 1.68\\text{ mm}$ ($1.38\\text{ mm}$ for rectangular slit).',
      ],
      answer: 'Target lines just merge below circular stop width $\\approx 1.68\\text{ mm}$ ($RP = 2500\\text{ rad}^{-1}$).',
    },
    commonMistakes: [
      {
        slip: 'Confusing target distance $D$ with slit-to-eyepiece focal length.',
        correction: 'The telescope forms images from target distance $D$, making visual angular gap $d/D$ completely independent of eyepiece zoom.',
      },
      {
        slip: 'Applying $1.22$ circular factor to a straight micrometer slit jaw without noting geometry difference.',
        correction: 'Parallel straight jaws follow single-slit $\\lambda/a$ along the vertical slit axis; circular iris stops follow $1.22\\lambda/a$.',
      },
    ],
    examAnswerSkeleton: [
      'State Rayleigh limit, setup diagram (illuminated ruled chart, distance $D$, variable objective slit $a$, telescope).',
      'Compare experimental ratio $d/D$ against diffraction limit $\\lambda/a$ (rect) or $1.22\\lambda/a$ (circular).',
      'Explain why shrinking aperture $a$ blurs lines into single Airy overlap even at identical eyepiece magnification.',
    ],
    checkYourself: [
      {
        q: 'Why do lab setups mount a micrometer slit *over* the telescope lens when testing resolving power?',
        a: 'Real astronomical lenses ($D \\sim 30–50\\text{ mm}$) resolve fractions of a millimeter across the classroom, so stopping down to $a \\sim 1–2\\text{ mm}$ brings the merge point into measurable sight.',
      },
      {
        q: 'What happens if the objective slit rotates $90^\\circ$ parallel to vertical chart stripes?',
        a: 'Vertical slit height remains wide across horizontal spacing, restoring crisp vertical-line separation while blurring horizontal rulings instead.',
      },
    ],
  },

  'phy:5:3': {
    intuition:
      'Think of dissolved sugar molecules as spiral corkscrews scattered along a water tube: polarized light waves twisting past them get nudged slightly clockwise (dextrorotatory) proportional straight to both tube length $l$ and solution concentration $c$. Rotating the eyepiece analyzer back to dark extinction—or matching twin half-shade halves—reads sugar purity inside seconds.',
    definition:
      'Experiment LE-4 measures optical rotation angle $\\theta$ through an optically active solution tube of length $l$ using a Laurent half-shade polarimeter to determine specific rotation $S = \\theta / (l c)$ and unknown concentration $c$.',
    keyResults: [
      {
        formula: '$$S = \\frac{\\theta}{l \\cdot c}, \\qquad c = \\frac{\\theta}{l \\cdot S}$$',
        condition: 'Standard polarimetric units: tube length $l$ in **decimeters** ($1\\text{ dm} = 10\\text{ cm}$), concentration $c$ in $\\text{g/cm}^3$.',
        units: '$S$ in $^\\circ\\,\\text{dm}^{-1}(\\text{g/cm}^3)^{-1}$; $\\theta$ in degrees',
      },
    ],
    derivation: [
      'Pass monochromatic sodium light through polarizer and half-shade biquartz/quartz plate to match equal-brightness baseline analyzer angle $\\theta_0$ using distilled water.',
      'Fill sample tube (bubble safely parked inside overhead bulb!) with known sugar solutions ($5\\%, 10\\%, 15\\%$) and record analyzer balance angles $\\theta_1$.',
      'Rotation angle $\\theta = \\theta_1 - \\theta_0$ scales linearly with concentration; slope gives specific rotation $S = \\theta / (l c)$ to calibrate unknown concentration $c = \\theta_{\\text{unk}} / (l S)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Unit conversion trick between $\\text{cm}$ and decimeters ($\\text{dm}$)',
        method: 'Always divide tube length in centimeters by $10$ first ($l = 20\\text{ cm} = 2.0\\text{ dm}$!) before entering $S = \\theta / (l c)$.',
      },
    ],
    workedExample: {
      title: 'Determining unknown sucrose solution strength in a 20 cm polarimeter tube',
      given: [
        'Glass sample tube length $l = 20\\text{ cm} = 2.0\\text{ dm}$, sodium $589\\text{ nm}$ source',
        'Specific rotation of sucrose $S = +66.5^\\circ\\,\\text{dm}^{-1}(\\text{g/cm}^3)^{-1}$; net observed optical rotation $\\theta = +13.3^\\circ$',
      ],
      steps: [
        'Convert tube length strictly to decimeters: $l = 20\\text{ cm} / 10 = 2.0\\text{ dm}$.',
        'Isolate concentration: $c = \\theta / (l \\cdot S) = 13.3^\\circ / (2.0 \\times 66.5) = 13.3 / 133 = 0.10\\text{ g/cm}^3$.',
        'Express as percentage ($\\text{g per } 100\\text{ mL}$): $0.10\\text{ g/cm}^3 \\times 100 = 10\\%$ ($10\\text{ g}$ sucrose per $100\\text{ cm}^3$ water).',
      ],
      answer: 'Unknown solution concentration is $0.10\\text{ g/cm}^3$ ($10\\%\\text{ w/v}$ sucrose).',
    },
    commonMistakes: [
      {
        slip: 'Inserting tube length in centimeters ($20$) instead of decimeters ($2.0$).',
        correction: 'Specific rotation $S$ is internationally tabled per decimeter—omitting the $\\div 10$ throws results off by $10\\times$!',
      },
      {
        slip: 'Reading zero brightness instead of matching the twin-half equal illumination.',
        correction: 'Human eyes spot subtle contrast mismatches between adjacent half-fields ($\\pm 0.05^\\circ$) far more accurately than spotting pitch-black extinction.',
      },
    ],
    examAnswerSkeleton: [
      'Define optical activity, dextro vs laevo rotation, and Laurent half-shade equalization plate.',
      'State $S = \\theta / (lc)$ carefully highlighting $l$ in decimeters and $c$ in $\\text{g/cm}^3$.',
      'Plot $\\theta$ vs $c$ linear graph and extract unknown concentration via slope.',
    ],
    checkYourself: [
      {
        q: 'Why does the glass polarimeter tube feature a small glass bulge along its side?',
        a: 'It traps any residual air bubble safely above the light beam so bubbles never scatter polarized rays.',
      },
      {
        q: 'Why do fructose and glucose rotate light in opposite directions despite sharing formula $\\text{C}_6\\text{H}_{12}\\text{O}_6$?',
        a: 'Chiral structural asymmetry twists left-handed (laevo) vs right-handed (dextro) molecular helices differently.',
      },
    ],
  },

  'phy:5:4': {
    intuition:
      'Shine laser light into a fiber and catch the circular glow blooming onto a dark screen positioned $L$ millimeters past the output tip: the maximum edge angle where light escapes equals the maximum cone angle that entered by Snell reversibility! Forming that clean right triangle between axial distance $L$ and spot radius $r = W/2$ gives $\\text{NA} = r / \\sqrt{L^2 + r^2}$ straight from a ruler.',
    definition:
      'Experiment LE-5 determines an optical fiber’s numerical aperture $\\text{NA} = \\sin\\theta_a$ by projecting its far-field output cone onto a calibrated screen at variable axial distance $L$.',
    keyResults: [
      {
        formula: '$$\\text{NA} = \\sin\\theta_a = \\frac{r}{\\sqrt{L^2 + r^2}} = \\frac{W}{\\sqrt{4L^2 + W^2}}$$',
        condition: 'Far-field circular spot diameter $W = 2r$ at tip-to-screen axial distance $L$; repeat across $4–5$ distances $L$ to average $\\text{NA}$.',
        units: '$W, L$ in $\\text{mm}$; $\\text{NA}$ dimensionless',
      },
    ],
    derivation: [
      'A laser couples high-angle modes into a short step-index multimode patch cord; by path reversibility, the steepest emerging cone half-angle matches launch acceptance $\\theta_a$.',
      'At distance $L$ past the cleanly cleaved output facet, emerging cone fills circle radius $r = W/2$.',
      'Right-triangle trigonometry yields hypotenuse $\\sqrt{L^2 + r^2}$, making $\\sin\\theta_a = \\frac{r}{\\sqrt{L^2 + r^2}} = \\frac{W}{\\sqrt{4L^2 + W^2}}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating $\\text{NA}$ and acceptance angle $\\theta_a$ from screen spot width $W$',
        method: 'Verify whether question gives radius $r$ or full spot diameter $W = 2r$ before substituting into $\\text{NA} = W / \\sqrt{4L^2 + W^2}$.',
      },
    ],
    workedExample: {
      title: 'Evaluating numerical aperture and acceptance angle from screen projection data',
      given: [
        'Fiber exit tip stands $L = 48.0\\text{ mm}$ in front of target screen',
        'Circular laser output spot measures full diameter $W = 28.0\\text{ mm}$ ($r = 14.0\\text{ mm}$)',
      ],
      steps: [
        'Check hypotenuse distance from fiber face to spot edge: $h = \\sqrt{L^2 + r^2} = \\sqrt{48.0^2 + 14.0^2} = \\sqrt{2304 + 196} = \\sqrt{2500} = 50.0\\text{ mm}$.',
        'Numerical Aperture: $\\text{NA} = \\sin\\theta_a = r / h = 14.0 / 50.0 = 0.28$.',
        'Check diameter form: $28.0 / \\sqrt{4(48^2) + 28^2} = 28 / 100 = 0.28$.',
        'Acceptance half-angle: $\\theta_a = \\sin^{-1}(0.28) \\approx 16.26^\\circ$ (full cone $32.5^\\circ$).',
      ],
      answer: 'Fiber Numerical Aperture is exact $0.28$, giving acceptance half-angle $\\approx 16.26^\\circ$.',
    },
    commonMistakes: [
      {
        slip: 'Inserting full spot diameter $W$ into $r / \\sqrt{L^2 + r^2}$ without halving $W$.',
        correction: 'Doubling $r$ to $W$ without switching to $\\sqrt{4L^2 + W^2}$ exaggerates $\\text{NA}$ almost $2\\times$!',
      },
      {
        slip: 'Wrapping or bending a tiny $1\\text{ m}$ fiber patch tightly during launch.',
        correction: 'Mode coupling and macro-bending strip steep high-order rays prematurely, shrinking measured spot diameter and underestimating $\\text{NA}$.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch diode/He–Ne laser launching into step-index fiber projecting circular spot width $W$ at distance $L$.',
      'Derive $\\text{NA} = W / \\sqrt{4L^2 + W^2}$ directly from right-triangle geometry.',
      'Explain averaging across $4–5$ screen steps $L$ to minimize fuzzy spot-edge boundary judgment.',
    ],
    checkYourself: [
      {
        q: 'Why must the fiber ends be cleanly cleaved flat perpendicular to the core axis?',
        a: 'Jagged angled facets scatter emerging rays asymmetrically into oblong smudges, ruining true $\\theta_a$ reading.',
      },
      {
        q: 'Why does rotating a screen closer ($L$ smaller) leave $\\text{NA}$ invariant?',
        a: 'Spot radius $r$ shrinks strictly proportionally with $L$ along the constant divergence cone $\\tan\\theta_a = r/L$.',
      },
    ],
  },

  'phy:5:5': {
    intuition:
      'Think of measuring an insulator’s electric-field-taming power $K$ using a precision capacitor jig: click empty air spacing between parallel brass plates to record air capacitance $C_0$, slide a dry flat sheet of Bakelite, glass, or Teflon snugly across the plates to read amplified capacitance $C$, and divide $K = C / C_0$ after correcting stray lead capacitance.',
    definition:
      'Experiment LE-6 determines dielectric constant $K = \\varepsilon_r$ of solid insulating sheets via parallel-plate capacitance ratio $K = C / C_0$ using an LCR meter or Schering AC bridge.',
    keyResults: [
      {
        formula: '$$K = \\varepsilon_r = \\frac{C_{\\text{slab}} - C_{\\text{stray}}}{C_{\\text{air}} - C_{\\text{stray}}}, \\qquad C = \\frac{K\\varepsilon_0 A}{d}$$',
        condition: 'Slab thickness $d$ matches exact air-plate gap cleanly with zero air pockets ($d$ measured at multiple spots by screw gauge).',
        units: '$K$ dimensionless; $C$ in $\\text{pF}$',
      },
    ],
    derivation: [
      'Measure coaxial cable and open-jig stray capacitance $C_{\\text{stray}}$ with movable plate raised clear or bridge null balanced.',
      'Clamp dielectric sample thickness $d$ gently between smooth parallel plates of overlap area $A = \\pi r^2$, recording $C_{\\text{total}} = C + C_{\\text{stray}}$.',
      'Slide dielectric sheet out while fixing micrometer plate spacing at identical gap $d$ to read $C_{0,\\text{total}} = C_0 + C_{\\text{stray}}$, yielding $K = C / C_0$ (or $K = C d / (\\varepsilon_0 A)$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Dielectric constant extraction & stray-air-gap error impact',
        method: 'Show why a tiny $0.05\\text{ mm}$ air gap in series with a high-$K$ slab collapses $C_{\\text{eff}} = (C_a^{-1} + C_d^{-1})^{-1}$ drastically downward.',
      },
    ],
    workedExample: {
      title: 'Computing Bakelite dielectric constant from circular plate LCR readings',
      given: [
        'Circular brass electrodes of diameter $10.0\\text{ cm}$ ($r = 0.050\\text{ m} \\implies A = \\pi r^2 = 7.854 \\times 10^{-3}\\text{ m}^2$)',
        'Bakelite sheet thickness $d = 2.0\\text{ mm} = 2.0 \\times 10^{-3}\\text{ m}$, measured capacitance $C = 160\\text{ pF}$ after subtracting $C_{\\text{stray}}$ ($\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$)',
      ],
      steps: [
        'Compute theoretical same-gap air capacitance: $C_0 = \\varepsilon_0 A / d = (8.854 \\times 10^{-12} \\times 7.854 \\times 10^{-3}) / (2.0 \\times 10^{-3}) \\approx 34.77\\text{ pF}$.',
        'Calculate relative permittivity: $K = C / C_0 = 160\\text{ pF} / 34.77\\text{ pF} \\approx 4.60$.',
      ],
      answer: 'Computed dielectric constant of the Bakelite sheet is $K \\approx 4.60$.',
    },
    commonMistakes: [
      {
        slip: 'Leaving trapped air gaps or bowed warped plastic sheets between rigid plates.',
        correction: 'An air gap adds low capacitance in series ($1/C = 1/C_{\\text{air}} + 1/C_{\\text{diel}}$), pulling apparent $K$ severely low.',
      },
      {
        slip: 'Forgetting to subtract stray fixture capacitance on picofarad ranges.',
        correction: 'A mere $15\\text{ pF}$ cable capacitance alters an air gap reading of $35\\text{ pF}$ by over $40\\%$.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch parallel-plate micrometer test fixture coupled to AC bridge/digital LCR meter.',
      'Explain procedure fixing identical spacing $d$ for air and specimen.',
      'Write $K = C/C_0 = C d / (\\varepsilon_0 A)$ and analyze stray/edge-fringing + air-film errors.',
    ],
    checkYourself: [
      {
        q: 'Why does moisture humidity skew dielectric constant measurements upward?',
        a: 'Polar water ($K \\approx 80$) coats surface pores and raises loss tangent steeply.',
      },
      {
        q: 'Why are AC high-frequency ($1\\text{ kHz}–1\\text{ MHz}$) meters preferred over DC charging for $K$?',
        a: 'AC eliminates slow DC leakage conduction currents through imperfect insulators cleanly.',
      },
    ],
  },

  'phy:5:6': {
    intuition:
      'Think of measuring Planck’s fundamental constant $h$ with nothing fancier than a mercury lamp, colored filters, a vacuum photocell, and a reversing potentiometer! Shining red, yellow, green, blue, and violet filters one by one and dialing reverse voltage until microammeter current barely drops to exact zero plots stopping potential $V_0$ vs frequency $\\nu$ along a straight line whose slope $h/e$ reads $h$ directly to two decimals.',
    definition:
      'Experiment LE-7 extracts Planck’s constant $h$ and cathode work function $\\Phi$ from the linear slope of stopping potential $V_0$ versus optical filter frequency $\\nu$: $V_0 = (h/e)\\nu - \\Phi/e$.',
    keyResults: [
      {
        formula: '$$e V_0 = h\\nu - \\Phi \\implies V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\Phi}{e}, \\qquad h = e \\times \\text{Slope}(V_0\\text{ vs }\\nu)$$',
        condition: 'Plot $V_0$ (Volts) on Y-axis against frequency $\\nu = c/\\lambda$ (in $10^{14}\\text{ Hz}$) on X-axis.',
        units: 'Slope in $\\text{V}\\cdot\\text{s}$; $h$ in $\\text{J}\\cdot\\text{s}$',
      },
    ],
    derivation: [
      'Illuminate cesium/potassium photocathode sequentially through calibrated narrowband filters ($405, 436, 546, 577, 635\\text{ nm}$).',
      'Sweep opposing negative anode voltage $V$ until fastest photoelectrons drop just shy of reaching the collector ($I = 0$ microammeter cutoff = stopping potential $V_0$).',
      'Fitting straight line across $( \\nu_i, V_{0,i} )$ cancels constant work function $\\Phi/e$ and isolates universal ratio $h/e$ directly in the slope.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $h$, threshold $\\nu_0$, and work function $\\Phi$ from filter stopping data',
        method: 'Evaluate slope $\\Delta V_0 / \\Delta\\nu$ cleanly (watch $10^{14}\\text{ Hz}$ scale!), multiply by $e = 1.602\\times 10^{-19}\\text{ C}$ to get $h$, then find $\\Phi = h\\nu_1 - e V_{0,1}$.',
      },
    ],
    workedExample: {
      title: 'Extracting Planck’s constant from two monochromatic filter cutoffs',
      given: [
        'Green filter $\\lambda_1 = 500\\text{ nm}$ ($\\nu_1 = 6.0 \\times 10^{14}\\text{ Hz}$) yields stopping voltage $V_{0,1} = 0.62\\text{ V}$',
        'Near-UV filter $\\lambda_2 = 375\\text{ nm}$ ($\\nu_2 = 8.0 \\times 10^{14}\\text{ Hz}$) yields $V_{0,2} = 1.45\\text{ V}$ ($e = 1.602\\times 10^{-19}\\text{ C}$)',
      ],
      steps: [
        'Line slope: $\\Delta V_0 / \\Delta\\nu = (1.45 - 0.62)\\text{ V} / [(8.0 - 6.0) \\times 10^{14}\\text{ Hz}] = 0.83 / (2.0 \\times 10^{14}) = 4.15 \\times 10^{-15}\\text{ V}\\cdot\\text{s}$.',
        'Planck’s constant: $h = e \\times \\text{Slope} = 1.602 \\times 10^{-19} \\times 4.15 \\times 10^{-15} \\approx 6.648 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$ (error $< 0.4\\%$).',
        'Cathode work function: $\\Phi = e(\\text{Slope}\\cdot\\nu_1 - V_{0,1}) = (4.15 \\times 6.0 \\times 10^{-1} - 0.62)\\text{ eV} = 2.49 - 0.62 = 1.87\\text{ eV}$.',
      ],
      answer: 'Measured $h \\approx 6.65\\times 10^{-34}\\text{ J}\\cdot\\text{s}$ and cathode work function $\\Phi = 1.87\\text{ eV}$.',
    },
    commonMistakes: [
      {
        slip: 'Omitting factor $e = 1.602\\times 10^{-19}\\text{ C}$ when multiplying graph slope.',
        correction: 'Slope of $V_0$ vs $\\nu$ gives $h/e$ in $\\text{V}\\cdot\\text{s}$, never $h$ directly.',
      },
      {
        slip: 'Using $V_0$ measured directly at room brightness without correcting for faint anode-photoemission reverse drift.',
        correction: 'Keep stray room light shielded and extrapolate linear $I^{1/2}$ or clean tail zero carefully.',
      },
    ],
    examAnswerSkeleton: [
      'Draw evacuated quartz phototube circuit with reversing potentiometer, voltmeter, and nanoammeter.',
      'Explain why stopping potential $V_0$ stays invariant across brightness changes at fixed filter color.',
      'Derive $h = e\\,\\text{Slope}$ and $\\Phi = e|V_{\\text{intercept}}|$ from $V_0$ vs $\\nu$ straight line.',
    ],
    checkYourself: [
      {
        q: 'If a bulb moves closer to the photocell without changing the color filter, does $V_0$ change?',
        a: 'No—photocurrent scales up with photon arrival rate, yet individual maximum photoelectron kinetic energy $h\\nu - \\Phi$ stays unchanged.',
      },
      {
        q: 'What does the X-axis frequency intercept of the $V_0$ vs $\\nu$ graph represent?',
        a: 'Threshold frequency $\\nu_0 = \\Phi/h$ below which zero electrons eject regardless of intensity.',
      },
    ],
  },

  'phy:5:7': {
    intuition:
      'Classically, neutral spinning bar magnets tumbled at random orientations flying through a tapered asymmetric magnet ought to fan out into one continuous vertical paint stripe. Instead, Stern and Gerlach saw silver atoms snap cleanly onto *just two razor-sharp spots*—one spin-up ($m_s = +\\frac{1}{2}$) and one spin-down ($m_s = -\\frac{1}{2}$)—providing direct spatial proof of quantized intrinsic electron spin angular momentum!',
    definition:
      'Experiment LE-8 simulates the Stern–Gerlach inhomogeneous magnetic separator where neutral valence-electron atoms split discretely into $2s + 1 = 2$ beams confirming space quantization and spin-$\\frac{1}{2}$.',
    keyResults: [
      {
        formula: '$$F_z = \\mu_z \\frac{\\partial B_z}{\\partial z} = -g_s \\mu_B m_s \\frac{\\partial B_z}{\\partial z}, \\qquad m_s = \\pm\\frac{1}{2}, \\quad g_s \\approx 2$$',
        condition: 'Inhomogeneous wedge-to-groove poles generate constant gradient $\\partial B_z / \\partial z \\neq 0$; uniform field exerts pure torque without net deflection.',
        units: 'Bohr magneton $\\mu_B = e\\hbar/(2m_e) = 9.274 \\times 10^{-24}\\text{ J/T}$',
      },
    ],
    derivation: [
      'Vaporize silver ($47$ electrons: $46$ closed paired shells + one $5s$ zero-orbital valence electron $l = 0$) in a furnace oven and collimate through slits into an evacuated tube.',
      'Between shaped N–S magnetic poles, inhomogeneous field gradient $\\partial B_z/\\partial z$ exerts vertical force $F_z = \\mu_z (\\partial B_z / \\partial z)$ across pole length $L_m$.',
      'Atoms transit pole length in time $t = L_m / v$ and hit detector screen at distance $D$ deflected by $\\Delta z \\propto \\pm \\mu_B (\\partial B_z/\\partial z) / v^2$ cleanly into two crisp traces.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating vertical peak splitting $2\\Delta z$ across pole magnet & drift chamber',
        method: 'Combine vertical acceleration $a_z = \\mu_B (\\partial B_z/\\partial z)/m_{\\text{atom}}$ with flight times inside magnet ($t_1 = L_m/v$) and free drift to collector ($t_2 = L_d/v$).',
      },
    ],
    workedExample: {
      title: 'Vertical magnetic force and silver deflection across Stern–Gerlach poles',
      given: [
        'Silver atom ($m_{\\text{Ag}} = 1.79 \\times 10^{-25}\\text{ kg}$) moving at $v = 500\\text{ m/s}$ with $\\mu_z = \\pm \\mu_B = \\pm 9.274 \\times 10^{-24}\\text{ J/T}$',
        'Pole length $L_m = 0.10\\text{ m}$, vertical gradient $\\partial B_z/\\partial z = 1200\\text{ T/m}$ (screen directly at pole exit)',
      ],
      steps: [
        'Vertical force magnitude: $|F_z| = \\mu_B (\\partial B_z / \\partial z) = 9.274 \\times 10^{-24} \\times 1200 = 1.113 \\times 10^{-20}\\text{ N}$.',
        'Vertical acceleration: $a_z = |F_z| / m_{\\text{Ag}} = 1.113 \\times 10^{-20} / (1.79 \\times 10^{-25}) \\approx 0.0622 \\times 10^6 = 6.218 \\times 10^4\\text{ m/s}^2$.',
        'Pole transit time: $t = L_m / v = 0.10 / 500 = 2.0 \\times 10^{-4}\\text{ s}$.',
        'Half-deflection at exit: $\\Delta z = \\frac{1}{2} a_z t^2 = 0.5 \\times 6.218 \\times 10^4 \\times (2.0 \\times 10^{-4})^2 = 1.244 \\times 10^{-3}\\text{ m} = 1.244\\text{ mm}$ (total split $2.49\\text{ mm}$).',
      ],
      answer: 'Beam splits symmetrically by $\\pm 1.24\\text{ mm}$ (total $2.49\\text{ mm}$ separation between $m_s = +\\frac{1}{2}$ and $-\\frac{1}{2}$).',
    },
    commonMistakes: [
      {
        slip: 'Explaining Stern–Gerlach using flat parallel magnetic poles (uniform $B$).',
        correction: 'Uniform magnetic fields exert zero net translational force on dipoles ($\\partial B/\\partial z = 0$); an *inhomogeneous* asymmetric pole gap is mandatory!',
      },
      {
        slip: 'Sending charged electrons directly through Stern–Gerlach poles instead of neutral atoms.',
        correction: 'Huge $q\\vec{v}\\times\\vec{B}$ Lorentz force would hurl bare charged electrons sideways into poles and bury tiny spin splitting.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch oven, collimating slits, wedge-shaped inhomogeneous N–S poles, and twin-trace collector plate.',
      'Derive force $F_z = \\mu_z (\\partial B_z / \\partial z)$ and contrast expected classical blur band vs quantized two lines.',
      'Explain why Ag ($l = 0, s = \\frac{1}{2}$) yields two traces ($2s+1 = 2$) proving electron spin and space quantization.',
    ],
    checkYourself: [
      {
        q: 'How many discrete spots would appear if an atom carried orbital angular momentum $l = 1$ with zero net spin?',
        a: '$2l + 1 = 3$ spots ($m_l = -1, 0, +1$)—why $s$-state atoms like Ag or H cleanly yield an even number ($2$ traces) inexplicable by integer orbital numbers!',
      },
      {
        q: 'What happens if you take ONLY the $+\\frac{1}{2}$ beam and pass it through a second identical z-oriented SG magnet?',
        a: 'Every atom exits straight along $+\\frac{1}{2}$ ($100\\%$ transmission); rotating the second magnet $90^\\circ$ along $x$ splits it $50/50$ into $x$-spin states again.',
      },
    ],
  },

  'phy:5:8': {
    intuition:
      'Connect a diode to a sweeping DC bench supply and watch both directions act like a one-way turnstile: pushing negative voltage backward barely nudges microamps until sudden breakdown avalanche; pushing forward voltage barely ticks until crossing the material’s threshold knee ($\\sim 0.3\\text{ V}$ Ge, $\\sim 0.7\\text{ V}$ Si), where current rockets vertically!',
    definition:
      'Experiment LE-9 traces forward and reverse static current–voltage curves of Silicon/Germanium $p$–$n$ diodes verifying Shockley’s exponential law, cut-in knee $V_\\gamma$, and dynamic resistance $r_d$.',
    keyResults: [
      {
        formula: '$$I = I_0\\left(e^{V / (\\eta V_T)} - 1\\right), \\qquad r_{\\text{static}} = \\frac{V}{I}, \\qquad r_{\\text{dynamic}} = \\frac{\\Delta V}{\\Delta I} \\approx \\frac{\\eta V_T}{I}$$',
        condition: 'Ideality factor $\\eta \\approx 1$ (Ge) to $2$ (Si at low current); always wire a protective series resistor in forward bias.',
        units: '$r_d$ in $\\Omega$; cut-in $V_k \\approx 0.7\\text{ V}$ (Si), $0.3\\text{ V}$ (Ge)',
      },
    ],
    derivation: [
      'Wire forward test mode (0–3 V fine voltmeter + 0–50 mA milliammeter + safety $100\\ \\Omega$ series resistor) and record $(V_f, I_f)$ across $0.1\\text{ V}$ increments past knee turn-on.',
      'Rewire reverse mode with high-range $0–30\\text{ V}$ voltmeter and sensitive microammeter ($0–100\\ \\mu\\text{A}$) to trace constant saturation leakage $I_0$.',
      'Plot both branches on one combined graph: intercept tangential steep slope onto voltage axis for $V_\\gamma$ and compute $\\Delta V / \\Delta I$ for dynamic AC resistance $r_d$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing forward dynamic vs static diode resistance from $I$–$V$ curve',
        method: 'Evaluate static ratio $V_Q / I_Q$ at operating point vs small-signal tangent $r_d = \\Delta V / \\Delta I$ or $\\eta V_T / I_Q$.',
      },
    ],
    workedExample: {
      title: 'Extracting dynamic resistance from Silicon diode forward slope',
      given: [
        'Measured Silicon diode forward points: $I_1 = 8.0\\text{ mA}$ at $V_1 = 0.72\\text{ V}$ and $I_2 = 20.0\\text{ mA}$ at $V_2 = 0.76\\text{ V}$',
      ],
      steps: [
        'Static DC resistance at second point: $R_{DC} = V_2 / I_2 = 0.76 / (20.0 \\times 10^{-3}) = 38.0\\ \\Omega$.',
        'Incremental forward dynamic resistance across interval: $r_d = \\Delta V / \\Delta I = (0.76 - 0.72) / [(20.0 - 8.0) \\times 10^{-3}] = 0.04 / 0.012 \\approx 3.33\\ \\Omega$.',
        'Check exponential agreement at midpoint $I \\approx 14\\text{ mA}$ ($\\eta \\approx 1.8$): $r_d \\approx 1.8 \\times 0.02585 / 0.014 \\approx 3.32\\ \\Omega$.',
      ],
      answer: 'Static resistance at $20\\text{ mA}$ is $38.0\\ \\Omega$ while dynamic AC resistance is $\\approx 3.33\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Omitting a series current-limiting resistor during forward-bias lab wiring.',
        correction: 'Beyond $0.7\\text{ V}$, Silicon diode current jumps exponentially and destroys both diode and milliammeter unless limited by an external resistor.',
      },
      {
        slip: 'Using the same current scale (mA) for reverse leakage tests.',
        correction: 'Silicon reverse leakage sits in nanoamps/microamps—switch cleanly to a microammeter and place voltmeter properly to avoid meter drop errors.',
      },
    ],
    examAnswerSkeleton: [
      'Draw separate forward (mA + safety resistor) and reverse ($\\mu\\text{A}$ + higher $V$) test circuit schematics.',
      'Sketch first- and third-quadrant $I$–$V$ curve marking $V_\\gamma$ ($0.3/0.7\\text{ V}$), $I_0$, and Zener/Avalanche breakdown.',
      'Compare $R_{\\text{static}} = V/I$ vs $r_{\\text{dynamic}} = \\Delta V / \\Delta I$.',
    ],
    checkYourself: [
      {
        q: 'How does heating a Silicon diode shift its forward knee voltage at constant forward current?',
        a: 'Thermal voltage shift drops forward barrier by roughly $-2\\text{ mV}/^\\circ\\text{C}$ (moving curve left while raising reverse $I_0$).',
      },
      {
        q: 'What distinguishes Avalanche breakdown ($> 6\\text{ V}$) from Zener breakdown ($< 5\\text{ V}$)?',
        a: 'Zener tunnels directly across thin heavily doped junctions (negative temp coeff), whereas Avalanche triggers impact ionization multiplication (positive temp coeff).',
      },
    ],
  },

  'phy:5:9': {
    intuition:
      'Clamped snugly between electromagnet poles inside a Gauss-calibrated gap, a tiny $0.5\\text{ mm}$ semiconductor wafer driven by constant milliamp probes develops crisp millivolt transverse voltage across its side Hall pins: plotting $V_H$ straight against probe current $I$ and magnetic field $B$ extracts $R_H$, carrier sign, concentration $n$, and Hall mobility in one bench experiment.',
    definition:
      'Experiment LE-10 characterizes a semiconductor crystal using transverse Hall voltage measurements across current $I$ and flux density $B$ alongside four-point sheet resistance $R_s$ to compute $R_H, n/p$, and $\\mu_H$.',
    keyResults: [
      {
        formula: '$$R_H = \\frac{\\text{Slope}(V_H\\text{ vs }I)\\cdot t}{B}, \\qquad n = \\frac{1}{q |R_H|}, \\qquad \\mu_H = \\sigma |R_H|$$',
        condition: 'Verify magnetic flux $B$ first via calibrated Gaussmeter; reverse $\\vec{B}$ / $I$ polarities and average to remove misaligned Ohmic offset.',
        units: '$R_H$ in $\\text{m}^3/\\text{C}$ ($\\text{cm}^3/\\text{C}$); $\\mu_H$ in $\\text{m}^2/(\\text{V}\\cdot\\text{s})$',
      },
    ],
    derivation: [
      'Measure electromagnet gap magnetic field $B$ across varying coil currents using a calibrated digital Gaussmeter.',
      'Mount semiconductor PCB probe symmetrically inside pole center, apply fixed $B$, step probe current $I$ across $1–10\\text{ mA}$, and record transverse $V_H$.',
      'Compute $R_H = (V_H / I)(t / B)$ directly from linear slope $\\Delta V_H / \\Delta I$, combine with measured crystal conductivity $\\sigma = l/(w t R)$, and solve $n = 1/(q|R_H|)$ and $\\mu_H = \\sigma |R_H|$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing mobility from combined Hall slope & four-probe/two-probe resistance',
        method: 'Calculate $\\rho = R A / L = R (w t) / l$ first ($\\sigma = 1/\\rho$), then multiply $\\sigma |R_H|$ consistently in SI units.',
      },
    ],
    workedExample: {
      title: 'Extracting carrier type, concentration, and mobility from lab Hall slope',
      given: [
        'Crystal thickness $t = 0.50\\text{ mm} = 5.0 \\times 10^{-4}\\text{ m}$, applied uniform field $B = 0.40\\text{ T}$',
        'Measured linear slope $\\Delta V_H / \\Delta I = -2.0\\ \\text{V/A}$ ($\\Omega$) and crystal resistivity $\\rho = 0.025\\ \\Omega\\cdot\\text{m}$',
      ],
      steps: [
        'Hall coefficient: $R_H = (\\text{Slope} \\cdot t) / B = (-2.0 \\times 5.0 \\times 10^{-4}) / 0.40 = -2.50 \\times 10^{-3}\\text{ m}^3/\\text{C}$.',
        'Negative Hall slope proves **$n$-type semiconductor** (electron majority).',
        'Electron concentration: $n = 1 / (q |R_H|) = 1 / (1.602 \\times 10^{-19} \\times 2.50 \\times 10^{-3}) \\approx 2.50 \\times 10^{21}\\text{ m}^{-3}$.',
        'Hall mobility: $\\mu_H = |R_H| / \\rho = (2.50 \\times 10^{-3}) / 0.025 = 0.10\\text{ m}^2/(\\text{V}\\cdot\\text{s})$ ($1000\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$).',
      ],
      answer: '$R_H = -2.50\\times 10^{-3}\\text{ m}^3/\\text{C}$ ($n$-type), $n \\approx 2.50\\times 10^{21}\\text{ m}^{-3}$, mobility $\\mu_H = 0.10\\text{ m}^2/(\\text{V}\\cdot\\text{s})$.',
    },
    commonMistakes: [
      {
        slip: 'Leaving misaligned Ohmic probe voltage unsubtracted at $B = 0$.',
        correction: 'Even tiny mechanical misalignment between side contacts introduces voltage drop $I R_{\\text{offset}}$ at zero magnetic field—always read $V_H = (V(+B) - V(-B))/2$!',
      },
      {
        slip: 'Using $\\text{cm}^3/\\text{C}$ directly with $\\Omega\\cdot\\text{m}$ resistivity.',
        correction: 'Match both $R_H$ and $\\rho$ strictly in meters (or both strictly in centimeters) before calculating $\\mu_H = |R_H|/\\rho$.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch electromagnet poles, Gaussmeter calibration, constant-current supply, and perpendicular Hall probe pins.',
      'Explain why averaging reversed $\\pm B$ cancels contact misalignment voltage errors.',
      'Derive $R_H$, $n = 1/(q|R_H|)$, and $\\mu_H = |R_H|/\\rho$ from slope $V_H$ vs $I$.',
    ],
    checkYourself: [
      {
        q: 'Why must current density stay modest during the Hall experiment?',
        a: 'Joule heating raises specimen temperature rapidly, surging intrinsic $n_i$ and skewing constant-$n$ assumption.',
      },
      {
        q: 'If both coil current polarity and probe current polarity reverse simultaneously, what happens to $V_H$ sign?',
        a: 'Double reversal keeps $V_H$ sign unchanged, whereas reversing *only* $B$ flips pure magnetic Hall voltage cleanly opposite to stationary Ohmic offset.',
      },
    ],
  },

  'phy:5:10': {
    intuition:
      'Line four crisp spring-loaded needle pins along a silicon or germanium chip inside a quiet tubular oven: pushing steady current through the outer two pins while measuring tiny millivolts across the inner two strips out contact resistance completely! Watching resistivity tumble exponentially as temperature rises turns straight-line slope $\\ln\\rho$ vs $1000/T$ straight into forbidden bandgap $E_g = 2 k_B \\cdot \\text{Slope}$.',
    definition:
      'Experiment LE-11 applies the Four-Probe collinear method across an elevated temperature range to track intrinsic semiconductor resistivity $\\rho(T) = \\rho_0 e^{E_g/(2 k_B T)}$ and determine bandgap $E_g$.',
    keyResults: [
      {
        formula: '$$\\rho_0 = \\frac{V}{I} \\cdot 2\\pi s, \\qquad \\rho = \\frac{\\rho_0}{G_7(W/s)}, \\qquad E_g = 2 k_B \\cdot \\text{Slope}\\!\\left(\\ln\\rho\\text{ vs }\\frac{1}{T}\\right)$$',
        condition: 'Uniform collinear probe pitch $s$, wafer thickness $W$; finite thickness correction factor $G_7(W/s)$ applies when $W \\lesssim 2s$.',
        units: '$T$ strictly in **Kelvin** ($^\\circ\\text{C} + 273.15$); $k_B = 8.617\\times 10^{-5}\\text{ eV/K}$',
      },
    ],
    derivation: [
      'Two outer pins carry stable constant current $I$ into/out of semiconductor surface while high-impedance voltmeter senses voltage $V$ across inner two probes separated by uniform spacing $s$.',
      'Unlike two-probe setups, zero voltmeter current flows across inner pins—eliminating Schottky metal-contact and probe-wire errors completely.',
      'Solving point-source potential across semi-infinite surface yields $\\rho_0 = (V/I)\\cdot 2\\pi s$, scaled for thin wafer thickness $W$ via tabulated factor $\\rho = \\rho_0 / G_7(W/s)$.',
      'Taking natural log of intrinsic resistivity $\\rho = \\rho_a e^{E_g/(2 k_B T)}$ produces linear $\\ln\\rho = \\frac{E_g}{2 k_B}\\left(\\frac{1}{T}\\right) + \\text{const}$, giving $E_g = 2k_B \\times \\text{Slope}$ (Watch $10^3/T$ scaling and $\\ln$ vs $\\log_{10}$ factor $2.3026$!).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Bandgap extraction watching $\\log_{10}$ vs $\\ln$ and $1000/T$ factors',
        method: 'If graph plots $\\log_{10}\\rho$ against $1000/T$, multiply slope by $2.3026 \\times 1000 \\times 2 k_B$ ($\\approx 0.3968\\text{ eV/K}^{-1}$ check)!',
      },
    ],
    workedExample: {
      title: 'Extracting Silicon bandgap from Four-Probe high-temperature slope',
      given: [
        'Four-probe collinear oven run on pure Silicon wafer gives high-$T$ intrinsic linear slope $m = \\Delta(\\ln\\rho) / \\Delta(1/T) = 6380\\text{ K}$',
        'Boltzmann constant $k_B = 8.617 \\times 10^{-5}\\text{ eV/K}$',
      ],
      steps: [
        'Apply intrinsic resistivity slope identity: $E_g = 2 k_B \\cdot m$.',
        'Evaluate: $E_g = 2 \\times 8.617 \\times 10^{-5}\\text{ eV/K} \\times 6380\\text{ K} \\approx 1.0995\\text{ eV} \\approx 1.10\\text{ eV}$.',
        'Check units: $\\text{eV/K} \\times \\text{K} = \\text{eV}$ cleanly matching crystalline Silicon bandgap ($\\sim 1.11\\text{ eV}$).',
      ],
      answer: 'Measured energy bandgap is $1.10\\text{ eV}$ (crystalline Silicon).',
    },
    commonMistakes: [
      {
        slip: 'Leaving temperature in Celsius ($^\\circ\\text{C}$) or ignoring the $10^3$ multiplier on $1000/T$ axes.',
        correction: 'Both Arrhenius exponent and Boltzmann law require absolute Kelvin $T$, and $1000/T$ axes reduce measured visual slope $1000\\times$!',
      },
      {
        slip: 'Using low-temperature extrinsic Germanium flat/rising portion of $\\rho(T)$ to compute $E_g$.',
        correction: 'Between $300–350\\text{ K}$ impurities saturate and phonon scattering drops mobility; intrinsic exponential slope begins cleanly only at higher oven temperatures.',
      },
    ],
    examAnswerSkeleton: [
      'Explain why 4 collinear probes eliminate contact resistance vs noisy 2-probe setups.',
      'Write $\\rho_0 = (V/I)2\\pi s$ and thickness factor $G_7(W/s)$.',
      'Linearize $\\ln\\rho$ vs $1/T$ cleanly and derive $E_g = 2 k_B \\cdot \\text{Slope}$ noting Kelvin and $\\ln/\\log_{10}$ care.',
    ],
    checkYourself: [
      {
        q: 'Why can a tiny chip thickness ($W < s$) force correction factor $G_7(W/s) > 1$?',
        a: 'Insulating lower wafer boundaries reflect current lines horizontally instead of sinking down symmetrically in 3D, artificially inflating measured $V/I$.',
      },
      {
        q: 'Why must inner voltage pins connect to a high-input-impedance millivoltmeter?',
        a: 'High input impedance draws negligible current through the inner tips, keeping contact voltage drop strictly zero.',
      },
    ],
  },

  'phy:5:11': {
    intuition:
      'Think of mixing batches of tiny CdSe or ZnO nanoparticles inside spectrophotometer cuvettes while letting crystal diameters grow from $2\\text{ nm}$ to $6\\text{ nm}$: smaller nanocrystal boxes push confined electron–hole ladders higher apart, pulling the sharp UV-Vis absorption peak noticeably toward short blue-UV wavelengths while larger particles slide steadily toward red!',
    definition:
      'Experiment LE-12 demonstrates optical absorption blue-shift under decreasing nanoparticle radius ($\\Delta E_g \\propto 1/R^2$), measuring absorbance vs wavelength on a UV-Vis spectrophotometer to calculate particle radius via the effective-mass Brus equation.',
    keyResults: [
      {
        formula: '$$E_g(R) = E_g(\\text{bulk}) + \\frac{h^2}{8 R^2}\\left(\\frac{1}{m_e^*} + \\frac{1}{m_h^*}\\right) - \\frac{1.8 e^2}{4\\pi\\varepsilon\\varepsilon_0 R}, \\qquad \\lambda_{\\text{peak}} = \\frac{hc}{E_g(R)}$$',
        condition: 'Effective-mass Brus quantum confinement approximation for semiconductor quantum dots of radius $R < a_{\\text{Bohr}}$.',
        units: '$R$ in $\\text{nm}$; $E_g$ in $\\text{eV}$; $\\lambda_{\\text{peak}}$ in $\\text{nm}$',
      },
    ],
    derivation: [
      'Measure baseline blank-solvent absorbance on UV-Vis spectrophotometer across $300–700\\text{ nm}$.',
      'Record absorption spectra of colloidal quantum dots synthesized at increasing growth times (progressively larger radius $R$): read first excitonic absorption onset $\\lambda_{\\text{peak}}$.',
      'Convert absorption edge to effective nano bandgap $E_g(R) = 1240 / \\lambda_{\\text{peak}}(\\text{nm})$, subtract known bulk bandgap $E_g(\\text{bulk})$ to obtain confinement boost $\\Delta E_g$, and solve inverse-square dependence to estimate particle diameter $2R$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Estimating quantum-dot confinement shift $\\Delta E_g$ and radius $R$ from absorption peak',
        method: 'Evaluate $E_g(R) = 1240/\\lambda_{\\text{peak}}$, subtract $E_g(\\text{bulk})$, and match $\\Delta E_g \\approx \\frac{\\hbar^2\\pi^2}{2\\mu R^2}$ carefully in SI Joules/meters before converting $R$ to $\\text{nm}$.',
      },
    ],
    workedExample: {
      title: 'Blue-shift energy boost and exciton transition shift in CdSe nanocrystals',
      given: [
        'Bulk CdSe semiconductor bandgap $E_g(\\text{bulk}) = 1.74\\text{ eV}$ ($\\lambda_{\\text{bulk}} \\approx 713\\text{ nm}$ red edge)',
        'Synthesized CdSe quantum dots exhibit first excitonic UV-Vis absorption peak at $\\lambda_{\\text{peak}} = 500\\text{ nm}$',
      ],
      steps: [
        'Nanocrystal effective bandgap: $E_g(\\text{nano}) = 1240\\text{ eV}\\cdot\\text{nm} / 500\\text{ nm} = 2.48\\text{ eV}$.',
        'Confinement bandgap expansion: $\\Delta E_g = 2.48 - 1.74 = +0.74\\text{ eV}$ (net optical shift $\\Delta\\lambda = -213\\text{ nm}$ toward green-blue!).',
        'Even at identical chemical formula CdSe, spatial quantum confinement pushes absorption energy upward by $+42.5\\%$.',
      ],
      answer: 'CdSe effective bandgap widens from $1.74\\text{ eV}$ to $2.48\\text{ eV}$ ($+0.74\\text{ eV}$ confinement blue-shift).',
    },
    commonMistakes: [
      {
        slip: 'Saying nanoparticle absorption peak shifts upward in *wavelength* as size drops.',
        correction: 'Bandgap energy climbs as $1/R^2$, which **decreases** optical wavelength $\\lambda = hc/E_g$ ("blue shift")!',
      },
      {
        slip: 'Confusing broad Tauc-plot absorption threshold with sharp single laser emission lines.',
        correction: 'Real particle-size spread broadens excitonic peaks slightly; sharp peaks reveal narrow uniform size dispersion.',
      },
    ],
    examAnswerSkeleton: [
      'Define quantum confinement inside colloidal nanoparticles and sketch UV-Vis absorption blue-shift spectra for small vs large dots.',
      'Write Brus equation linking $E_g(R) = E_g(\\text{bulk}) + \\hbar^2\\pi^2/(2\\mu R^2) - \\text{Coulomb term}$.',
      'Show $E_g = 1240/\\lambda$ extraction from spectrophotometer onset.',
    ],
    checkYourself: [
      {
        q: 'Why must a blank pure-solvent cuvette baseline run *before* measuring nanoparticle spectra?',
        a: 'Subtracting solvent and quartz-cuvette reflections ensures measured absorbance originates strictly from dispersed nanoparticles.',
      },
      {
        q: 'What does a sharp, narrow first excitonic peak tell a chemist during synthesis?',
        a: 'Tightly uniform particle diameters (monodisperse growth), whereas broad featureless curves indicate uneven size clumping.',
      },
    ],
  },
};
