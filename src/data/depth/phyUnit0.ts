import { TopicDepth } from '@/types/syllabus';

export const PHY_UNIT0_DEPTH: Record<string, TopicDepth> = {
  'phy:0:0': {
    intuition:
      'Think of two identical swimmers leaving the same starting line: one skims the water surface while the second dives into a glass pool, bounces off a tiled bottom, and catches up slightly behind. Depending on how many extra wavelengths that underwater detour adds—plus whether the bounce flipped the wave crest upside down—the two ripples either reinforce into bright color or cancel into darkness. That mechanism is why thin oil slicks shimmer on wet roads.',
    definition:
      'Division-of-amplitude interference splits one incident wavefront by partial reflection and transmission across parallel or gently wedged dielectric boundaries and recombines the beams to form equal-inclination or equal-thickness fringes.',
    keyResults: [
      {
        formula: '$$2\\mu t \\cos r = n\\lambda \\quad (\\text{dark in reflected free film}); \\qquad 2\\mu t \\cos r = \\left(n + \\tfrac{1}{2}\\right)\\lambda \\quad (\\text{bright})$$',
        condition: 'Air on both sides of a film of thickness $t$, index $\\mu$, refraction angle $r$; top boundary adds a $\\pi$ ($\\lambda/2$) Stokes shift while bottom boundary adds zero.',
        units: '$t, \\lambda$ in $\\text{m}$ (or $\\text{nm}$); $n = 0, 1, 2, \\dots$',
      },
      {
        formula: '$$\\beta = \\frac{\\lambda}{2\\mu \\theta} \\quad (\\text{wedge-film fringe spacing})$$',
        condition: 'Near-normal incidence onto a slender wedge of angle $\\theta \\ll 1\\text{ rad}$; fringes are straight, equidistant, and parallel to the apex line.',
        units: '$\\beta$ in $\\text{m}$, $\\theta$ in radians',
      },
    ],
    derivation: [
      'A ray hitting the top air–film boundary at angle $i$ splits into reflected ray $R_1$ and refracted ray travelling distance $2t / \\cos r$ down to the film base and back up as $R_2$.',
      'Meanwhile, $R_1$ moves a lateral span $2t\\tan r\\sin i = 2\\mu t\\tan r\\sin r$ in air while $R_2$ advances optically by $2\\mu t / \\cos r$ inside the film.',
      'Subtracting the air path gives geometrical optical path difference $\\Delta_{\\text{geom}} = 2\\mu t(\\sec r - \\tan r\\sin r) = 2\\mu t\\cos r$.',
      'Because reflection off an optically denser boundary flips phase by $\\pi$ (adding $\\lambda/2$) whereas reflection off a rarer medium adds zero, reflected beams experience net difference $\\Delta_{\\text{net}} = 2\\mu t\\cos r \\pm \\lambda/2$ (for a film bounded by air).',
      'Setting $\\Delta_{\\text{net}} = m\\lambda$ gives bright bands at $2\\mu t\\cos r = (2m \\mp 1)\\lambda/2$ and dark bands at $2\\mu t\\cos r = n\\lambda$; transmitted light misses the $\\pi$ flip and yields complementary colors.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Minimum film thickness for bright/dark reflection',
        method: 'Check phase flips at BOTH upper and lower interfaces first: one flip swaps constructive/destructive rules; zero or two flips keep $\\Delta = 2\\mu t \\cos r = m\\lambda$ for maxima.',
      },
      {
        pattern: 'Anti-reflective coating thickness',
        method: 'When $\\mu_{\\text{air}} < \\mu_{\\text{coat}} < \\mu_{\\text{glass}}$, BOTH reflections add $\\pi$, so zero net Stokes offset exists; minimal cancellation occurs at quarter-wave $t = \\lambda / (4\\mu_{\\text{coat}})$.',
      },
      {
        pattern: 'Wedge-shaped air film fringe count',
        method: 'Relate wire spacer diameter $D$ at wedge length $L$ via $\\theta = D/L$ and evaluate fringe width $\\beta = \\lambda / (2\\theta)$ directly.',
      },
    ],
    workedExample: {
      title: 'First-order dark wavelength at oblique incidence on a thin soap film',
      given: [
        'Soap film in air with refractive index $\\mu = 1.40$ and uniform thickness $t = 300\\text{ nm}$',
        'Refracted ray makes angle $r = 60^\\circ$ inside the film ($\\cos 60^\\circ = 0.5$)',
      ],
      steps: [
        'Because air borders both sides, only the upper reflection incurs a $\\lambda/2$ phase inversion, making the reflected dark condition $2\\mu t \\cos r = n\\lambda$.',
        'Evaluate optical path term: $2\\mu t\\cos r = 2 \\times 1.40 \\times 300\\text{ nm} \\times 0.5 = 420\\text{ nm}$.',
        'Set $n = 1$ for first-order extinction: $\\lambda_1 = 420\\text{ nm}$ (violet edge of the visible band; $n = 2$ yields $210\\text{ nm}$ in UV).',
      ],
      answer: 'Visible destructive interference occurs in reflection at $\\lambda = 420\\text{ nm}$ ($t_{\\text{min}}$ for $n=1$).',
    },
    commonMistakes: [
      {
        slip: 'Applying $2\\mu t \\cos r = n\\lambda$ blindly as the bright-fringe condition for reflected soap films.',
        correction: 'Counting boundary phase flips is mandatory: one dense reflection makes $n\\lambda$ destructive in reflection and constructive in transmission.',
      },
      {
        slip: 'Setting $t = 0$ to be bright in a zero-thickness reflected air wedge.',
        correction: 'At $t \\to 0$ the path difference vanishes, leaving only the $\\pi$ Stokes phase shift at the bottom plate, so the apex edge always appears dark in reflection.',
      },
    ],
    examAnswerSkeleton: [
      'Draw the parallel film, mark angles $i$ and $r$, and trace rays $R_1$ and $R_2$.',
      'Compute optical path difference $\\Delta_{\\text{geom}} = 2\\mu t\\cos r$.',
      'Include the $\\lambda/2$ Stokes correction for reflection at the denser interface.',
      'Write explicit maxima/minima conditions for both reflected and transmitted patterns.',
    ],
    checkYourself: [
      {
        q: 'Why does an overly thick glass plate show no interference fringes in white daylight?',
        a: 'Its optical path exceeds the short coherence length of white light, and different wavelengths overlap bright and dark bands into uniform illumination.',
      },
      {
        q: 'How does filling an air wedge with water ($\\mu = 1.33$) affect fringe spacing?',
        a: 'Spacing shrinks by a factor of $1/\\mu$ ($\\text{change}$ down by $25\\%$) since $\\beta_{\\text{water}} = \\beta_{\\text{air}}/\\mu$.',
      },
    ],
  },

  'phy:0:1': {
    intuition:
      'Resting a curved magnifying lens atop a flat glass window traps a bowl-shaped pocket of air that starts at zero thickness at the contact center and widens smoothly in concentric rings. Looking down in monochromatic sodium glow, every circle of matching air gap acts like a miniature thin film of uniform thickness, spinning out crisp alternating bright and dark halos around a dark central dot.',
    definition:
      'Newton’s rings are circular fringes of equal thickness formed by reflected interference across the variable air gap between a large-radius plano-convex lens and an optically flat glass plate.',
    keyResults: [
      {
        formula: '$$D_n^2 = \\frac{4 n \\lambda R}{\\mu} \\quad (\\text{dark rings}); \\qquad D_n^2 = \\frac{2(2n-1)\\lambda R}{\\mu} \\quad (\\text{bright rings})$$',
        condition: 'Normal incidence, radius of curvature $R \\gg t$, liquid index $\\mu$ between lens and plate ($\\mu = 1$ for air).',
        units: '$D_n, \\lambda, R$ in consistent length units ($\\text{cm}$ or $\\text{m}$)',
      },
      {
        formula: '$$\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4 p R}$$',
        condition: 'Difference form eliminates unknown central contact distortion or lens zero-gap error.',
        units: '$p$ = integer ring count step',
      },
    ],
    derivation: [
      'Intersecting chords inside a circular cross-section of curvature $R$ link ring radius $r$ and air-gap thickness $t$ via $r^2 = t(2R - t) \\approx 2Rt$ since $t \\ll R$, yielding $t = D^2/(8R)$.',
      'At normal air-gap incidence ($\\mu = 1, \\cos r = 1$), geometric path difference is $2t$, and reflection off the denser bottom glass plate adds $\\lambda/2$.',
      'Dark fringes arise when $2t = n\\lambda$, so substituting $t = D_n^2/(8R)$ yields $D_n^2/(4R) = n\\lambda \\implies D_n^2 = 4n\\lambda R$.',
      'Subtracting the $n$-th ring squared diameter from the $(n+p)$-th eliminates any central flattening term $t_0$: $D_{n+p}^2 - D_n^2 = 4p\\lambda R$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Wavelength or radius of curvature via ring difference',
        method: 'Apply $D_{n+p}^2 - D_n^2 = 4p\\lambda R$ (converting $\\text{mm}$ or $\\text{cm}$ carefully to $\\text{m}$ before solving).',
      },
      {
        pattern: 'Liquid refractive index measurement',
        method: 'Divide squared ring difference in air by the same order difference in liquid: $\\mu = (D_{n+p}^2 - D_n^2)_{\\text{air}} / (D_{n+p}^2 - D_n^2)_{\\text{liquid}}$.',
      },
      {
        pattern: 'Lifting lens slightly (creating zero-gap $t_0$)',
        method: 'Fringes shift radially inward toward the center as gap thickness grows; a center dark turns bright each time $\\Delta t_0$ passes odd multiples of $\\lambda/4$.',
      },
    ],
    workedExample: {
      title: 'Determining source wavelength from dark ring diameters',
      given: [
        'Plano-convex lens of curvature radius $R = 80\\text{ cm}$ resting on glass in air',
        'Diameter of 3rd dark ring $D_3 = 0.24\\text{ cm}$; 12th dark ring $D_{12} = 0.48\\text{ cm}$',
      ],
      steps: [
        'Compute ring step count $p = 12 - 3 = 9$.',
        'Evaluate squared diameter difference: $D_{12}^2 - D_3^2 = (0.48)^2 - (0.24)^2 = 0.2304 - 0.0576 = 0.1728\\text{ cm}^2$.',
        'Divide by $4pR = 4 \\times 9 \\times 80\\text{ cm} = 2880\\text{ cm}$: $\\lambda = 0.1728 / 2880 = 6.0 \\times 10^{-5}\\text{ cm} = 600\\text{ nm}$.',
      ],
      answer: 'Wavelength of monochromatic illumination is $\\lambda = 6.0 \\times 10^{-5}\\text{ cm} = 600\\text{ nm}$.',
    },
    commonMistakes: [
      {
        slip: 'Plugging radius $r_n$ directly into $D_n^2 = 4n\\lambda R$ without doubling to diameter.',
        correction: 'Keep track of factors of $4$: in terms of radius $r_n$, the identity reads $r_n^2 = n\\lambda R$.',
      },
      {
        slip: 'Forgetting to convert $\\text{nm}$ ($10^{-9}\\text{ m}$) or $\\text{cm}$ ($10^{-2}\\text{ m}$) consistently.',
        correction: 'Convert every length to meters (or all to centimeters) prior to squaring diameters.',
      },
    ],
    examAnswerSkeleton: [
      'Sketch lens on flat glass plate showing air-gap $t$ at radius $r$.',
      'Derive $t \\approx D^2/(8R)$ via intersecting-chords geometry ($t \\ll R$).',
      'Apply reflected thin-film dark/bright conditions including the $\\lambda/2$ phase change.',
      'Obtain the difference formula $\\lambda = (D_{n+p}^2 - D_n^2)/(4pR)$ and state why central dot is dark.',
    ],
    checkYourself: [
      {
        q: 'Why do outer Newton’s rings crowd closer together as order $n$ grows?',
        a: 'Because $D_n \\propto \\sqrt{n}$, the radial gap $r_{n+1} - r_n \\propto (\\sqrt{n+1} - \\sqrt{n}) \\approx 1/(2\\sqrt{n})$ shrinks steadily outward.',
      },
      {
        q: 'What appears in transmitted light along the central contact point?',
        a: 'A bright spot, because transmitted beams undergo zero Stokes phase inversion at both glass–air surfaces.',
      },
    ],
  },

  'phy:0:2': {
    intuition:
      'Imagine splitting a beam down two perpendicular hallways toward two facing mirrors—one bolted down, the other riding a micrometer screw. Recombining both returning beams makes tiny nanometer shifts of the moving mirror march fringes visibly past crosshairs, turning light wavelengths into a ruler finer than any mechanical gauge.',
    definition:
      'Michelson’s interferometer divides amplitude through a $45^\\circ$ half-silvered beam splitter into two orthogonal arms to create circular Haidinger (equal-inclination) or localized fringes.',
    keyResults: [
      {
        formula: '$$2d \\cos\\theta = m\\lambda \\quad (\\text{bright circular fringe}); \\qquad \\Delta d = \\frac{N\\lambda}{2}$$',
        condition: 'Equivalent air-film spacing $d = |d_1 - d_2|$ between mirror $M_1$ and virtual image $M_2\'$; compensating plate equalizes glass traversal.',
        units: '$d, \\Delta d, \\lambda$ in meters; $N$ = integer fringe count shifted',
      },
      {
        formula: '$$\\Delta\\lambda = \\frac{\\lambda_1 \\lambda_2}{2\\Delta d} \\approx \\frac{\\bar{\\lambda}^2}{2\\Delta d}$$',
        condition: 'Sodium-doublet wavelength separation resolved between successive fringe washout (zero visibility) positions spaced by $\\Delta d$.',
        units: '$\\Delta\\lambda$ in $\\text{nm}$ or $\\text{\\AA}$',
      },
    ],
    derivation: [
      'Light from extended source strikes beam-splitter plate $P_1$ (half-silvered on rear face) at $45^\\circ$, dividing amplitude between mirror $M_1$ and mirror $M_2$.',
      'Beam toward $M_1$ passes through plate $P_1$ three times unless compensating plate $P_2$ of identical thickness is inserted at $45^\\circ$ in the $M_2$ arm.',
      'In the telescope, $M_1$ and virtual image $M_2\'$ act as parallel air plates separated by distance $d$, introducing round-trip path difference $2d\\cos\\theta$ plus $\\lambda/2$ at the silvered surface.',
      'Advancing $M_1$ by distance $\\Delta d$ sweeps optical path by $2\\Delta d$, pushing $N = 2\\Delta d / \\lambda$ complete fringes across the field center.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Wavelength from mirror translation',
        method: 'Count fringes $N$ shifted over stage displacement $\\Delta d$ and evaluate $\\lambda = 2\\Delta d / N$.',
      },
      {
        pattern: 'Refractive index of a gas or thin transparent strip',
        method: 'Inserting thickness $t$ adds round-trip optical path $2(\\mu - 1)t = N\\lambda$; solve $\\mu = 1 + N\\lambda / (2t)$.',
      },
      {
        pattern: 'Close doublet separation $\\Delta\\lambda$',
        method: 'Measure mirror displacement $\\Delta d$ between consecutive fringe-disappearance points and apply $\\Delta\\lambda = \\bar{\\lambda}^2 / (2\\Delta d)$.',
      },
    ],
    workedExample: {
      title: 'Evaluating wavelength from micrometer mirror translation',
      given: [
        'Movable mirror shifted smoothly by $\\Delta d = 0.0295\\text{ mm} = 2.95 \\times 10^{-5}\\text{ m}$',
        'Number of circular fringes observed crossing crosshair $N = 100$',
      ],
      steps: [
        'Since light travels to the mirror and back, mirror motion $\\Delta d$ changes total round-trip optical path by $2\\Delta d = 5.90 \\times 10^{-5}\\text{ m}$.',
        'Each single fringe pass matches one $\\lambda$ shift in round-trip path: $N\\lambda = 2\\Delta d$.',
        'Solve $\\lambda = 5.90 \\times 10^{-5} / 100 = 5.90 \\times 10^{-7}\\text{ m} = 590\\text{ nm}$.',
      ],
      answer: 'Source wavelength is $\\lambda = 5.90 \\times 10^{-7}\\text{ m}$ ($590\\text{ nm}$).',
    },
    commonMistakes: [
      {
        slip: 'Omitting the factor of $2$ in $\\Delta d = N\\lambda / 2$.',
        correction: 'The beam traverses the moved distance twice (forward and return), doubling optical displacement.',
      },
      {
        slip: 'Describing the compensating plate $P_2$ as a beam splitter.',
        correction: '$P_2$ is unsilvered clear glass identical in thickness and tilt to $P_1$, equalizing dispersion across both arms for white-light fringes.',
      },
    ],
    examAnswerSkeleton: [
      'Draw $45^\\circ$ beam splitter $P_1$, compensating plate $P_2$, fixed mirror $M_2$, and movable $M_1$.',
      'Explain why $P_2$ equalizes glass path so white light can interfere.',
      'State circular Haidinger condition $2d\\cos\\theta = m\\lambda$ and path shift $2\\Delta d = N\\lambda$.',
      'Show applications to wavelength, close doublet resolution, and thin-film index measurement.',
    ],
    checkYourself: [
      {
        q: 'What fringe shape forms when $M_1$ and $M_2\'$ are tilted by a tiny angle?',
        a: 'Equally spaced straight wedge-like localized fringes parallel to the line of intersection replace circular rings.',
      },
      {
        q: 'Why must the source be monochromatic (or nearly zero $d$) to see high-contrast fringes?',
        a: 'As path difference grows beyond coherence length $L_c = \\lambda^2/\\Delta\\lambda$, overlapping spectral wavelengths smear out contrast.',
      },
    ],
  },

  'phy:0:3': {
    intuition:
      'Rather than bending around corners with crisp shadow borders, light squeezing through a hairline slit fans out like ripples clearing a harbor breakwater. Imagine pairing the top half of the slit directly against the bottom half: whenever the path tilt shifts each upper point exactly half a wavelength behind its lower partner, every single ray cancels a partner inside the same aperture and paints a dark band.',
    definition:
      'Fraunhofer diffraction treats plane-wave illumination (source and screen effectively at infinity via collimating lenses) spreading past sharp apertures such as a single slit or parallel double slit.',
    keyResults: [
      {
        formula: '$$I(\\theta) = I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2, \\qquad \\alpha = \\frac{\\pi a \\sin\\theta}{\\lambda}$$',
        condition: 'Single slit width $a$; destructive minima satisfy $a\\sin\\theta = m\\lambda$ ($m = \\pm 1, \\pm 2, \\dots$, excluding $m = 0$).',
        units: '$a, \\lambda$ in $\\text{m}$; $\\alpha$ in $\\text{rad}$',
      },
      {
        formula: '$$I(\\theta) = I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2 \\cos^2\\beta, \\qquad \\beta = \\frac{\\pi d \\sin\\theta}{\\lambda}$$',
        condition: 'Double slit (width $a$, center-to-center pitch $d = a + b$); Young’s interference $\\cos^2\\beta$ modulated inside the single-slit envelope.',
        units: '$d = a + b$ in $\\text{m}$',
      },
    ],
    derivation: [
      'Subdivide a single slit of width $a$ into $n$ narrow strips of width $dy$; across total width $a$, edge-to-edge path difference at angle $\\theta$ is $a\\sin\\theta$, giving total phase lag $2\\alpha = (2\\pi/\\lambda)a\\sin\\theta$.',
      'Integrating Huygens wavelets (or vector-polygon phasor sum of arc chord) gives resultant electric amplitude $E(\\theta) = E_0 (\\sin\\alpha / \\alpha)$.',
      'Squaring yields $I = I_0 (\\sin\\alpha / \\alpha)^2$: central maximum occurs as $\\alpha \\to 0$, minima occur at $\\sin\\alpha = 0 \\implies a\\sin\\theta = m\\lambda$ ($m \\neq 0$), and weak side maxima lie near $\\alpha \\approx 3\\pi/2, 5\\pi/2$ ($I_1/I_0 \\approx 4.5\\%$).',
      'For two identical slits spaced center-to-center by $d$, superposing two shifted phasors multiplies the envelope by interference factor $\\cos^2\\beta$; when $d\\sin\\theta = p\\lambda$ coincides with $a\\sin\\theta = m\\lambda$, interference order $p = m(d/a)$ drops out (“missing order”).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Linear and angular width of central maximum',
        method: 'Angular half-width $\\sin\\theta_1 = \\lambda/a$; full linear width on screen at distance $f$ is $W = 2f\\tan\\theta_1 \\approx 2f\\lambda/a$.',
      },
      {
        pattern: 'Missing interference orders in double slit',
        method: 'Divide interference condition $d\\sin\\theta = p\\lambda$ by diffraction zero $a\\sin\\theta = m\\lambda$ to find missing order integer $p = m(d/a) = m(a+b)/a$.',
      },
    ],
    workedExample: {
      title: 'Central maximum width of a narrow slit illuminated by green laser light',
      given: [
        'Slit opening width $a = 0.20\\text{ mm} = 2.0 \\times 10^{-4}\\text{ m}$',
        'Wavelength $\\lambda = 500\\text{ nm} = 5.0 \\times 10^{-7}\\text{ m}$; screen placed at focal length $D = 1.6\\text{ m}$',
      ],
      steps: [
        'First minimum angle obeys $\\sin\\theta_1 = \\lambda / a = (5.0 \\times 10^{-7}) / (2.0 \\times 10^{-4}) = 2.5 \\times 10^{-3}\\text{ rad}$ ($\\sin\\theta_1 \\approx \\theta_1$).',
        'Distance from center to one first minimum: $y_1 = D \\theta_1 = 1.6\\text{ m} \\times 2.5 \\times 10^{-3} = 4.0 \\times 10^{-3}\\text{ m} = 4.0\\text{ mm}$.',
        'Full span of the central bright peak runs between $-y_1$ and $+y_1$: $W = 2 y_1 = 8.0\\text{ mm}$.',
      ],
      answer: 'Angular spread between first minima is $5.0 \\times 10^{-3}\\text{ rad}$ and linear width of the central bright peak is $8.0\\text{ mm}$.',
    },
    commonMistakes: [
      {
        slip: 'Treating $a\\sin\\theta = m\\lambda$ as bright maxima rather than dark minima.',
        correction: 'Unlike interference from two pinholes, $a\\sin\\theta = m\\lambda$ marks destructive zeroes across a single continuous slit.',
      },
      {
        slip: 'Using slit separation $b$ (opaque width) instead of center-to-center distance $d = a + b$ in $\\beta$.',
        correction: 'Interference spacing depends strictly on $d = a + b$, never solely on the clear gap or opaque space.',
      },
    ],
    examAnswerSkeleton: [
      'Contrast Fresnel (finite distances, spherical/cylindrical wavefronts) with Fraunhofer (lenses, plane wavefronts).',
      'Set total phase difference $\\phi = (2\\pi/\\lambda)a\\sin\\theta = 2\\alpha$ and derive $I = I_0(\\sin\\alpha/\\alpha)^2$.',
      'Locate central peak, $m\\lambda$ minima, and secondary peaks.',
      'Extend to double slit $I = I_0(\\sin\\alpha/\\alpha)^2 \\cos^2\\beta$ and missing-order rule.',
    ],
    checkYourself: [
      {
        q: 'Which orders go missing in a double slit if opaque gap equals twice slit width ($b = 2a$)?',
        a: 'Here $d = a + 2a = 3a$, so $p = 3m$: orders $3, 6, 9, \\dots$ vanish inside diffraction zeroes.',
      },
      {
        q: 'Does changing only the screen distance alter the missing order numbers?',
        a: 'No—missing orders depend purely on the geometric ratio $d/a$, not focal length or wavelength.',
      },
    ],
  },

  'phy:0:4': {
    intuition:
      'Pass a beam through a microscopic pinhole instead of a vertical slit and its circular symmetry spins every diffraction fringe into a glowing bullseye. That central bright spot—the Airy disk—sets an inescapable blur circle for every camera lens, microscope, and astronomical telescope regardless of how flawlessly the glass is polished.',
    definition:
      'Fraunhofer diffraction at a circular aperture of diameter $D$ yields a radial Bessel-function intensity pattern dominated by a bright central Airy disk encircled by faint concentric dark and bright rings.',
    keyResults: [
      {
        formula: '$$\\sin\\theta_1 \\approx \\theta_1 = 1.22 \\frac{\\lambda}{D}$$',
        condition: 'First dark ring occurs at the first root ($x = 3.8317 = 1.22\\pi$) of the first-order Bessel function $J_1(x) = 0$.',
        units: '$\\lambda, D$ in $\\text{m}$; $\\theta_1$ in $\\text{rad}$',
      },
      {
        formula: '$$r_{\\text{Airy}} = 1.22 \\frac{\\lambda f}{D} = 1.22 \\lambda (f/\\#)$$',
        condition: 'Linear Airy radius measured along a focusing lens plane at focal distance $f$ ($\\sim 84\\%$ of beam power concentrates inside it).',
        units: '$r_{\\text{Airy}}$ in $\\text{m}$',
      },
    ],
    derivation: [
      'A circular opening lacks uniform strip width perpendicular to tilt direction: chords shorten toward upper and lower rims.',
      'Integrating Huygens wavelets over polar coordinates $(r,\\phi)$ across radius $R = D/2$ produces $I(\\theta) = I_0 [2 J_1(x) / x]^2$, where $x = (\\pi D / \\lambda)\\sin\\theta$.',
      'Whereas a slit zeroes out at $\\sin\\alpha = 0$ ($x = \\pi$), Bessel function $J_1(x)$ first hits zero slightly further out at $x_1 \\approx 3.8317 = 1.22\\pi$.',
      'Setting $(\\pi D/\\lambda)\\sin\\theta_1 = 1.22\\pi$ immediately fixes the first dark angular radius $\\sin\\theta_1 = 1.22\\lambda/D$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Airy disk spot diameter in camera or laser focusing',
        method: 'Evaluate full spot diameter $2r_{\\text{Airy}} = 2.44 \\lambda f / D$ using lens focal length $f$ and aperture $D$.',
      },
      {
        pattern: 'Beam spot size spread at distance $L$',
        method: 'For far-field beam divergence $\\theta_1 = 1.22\\lambda/D$, illuminated spot radius at distance $L$ is $r \\approx L\\theta_1$.',
      },
    ],
    workedExample: {
      title: 'Airy spot diameter focused by an f/4 optical objective',
      given: [
        'Green light $\\lambda = 550\\text{ nm} = 5.5 \\times 10^{-7}\\text{ m}$ filling circular lens of $D = 2.5\\text{ cm}$ and focal length $f = 10.0\\text{ cm}$',
      ],
      steps: [
        'Calculate first dark angular radius: $\\theta_1 = 1.22 \\lambda / D = 1.22 \\times 5.5 \\times 10^{-7} / 0.025 = 2.684 \\times 10^{-5}\\text{ rad}$.',
        'Multiply by focal length $f = 0.10\\text{ m}$ to obtain Airy radius: $r_1 = f\\theta_1 = 2.684 \\times 10^{-6}\\text{ m} = 2.684\\ \\mu\\text{m}$.',
        'Double for full Airy disk diameter: $d_{\\text{Airy}} = 2r_1 = 5.368\\ \\mu\\text{m}$.',
      ],
      answer: 'Focused central Airy disk diameter is $5.37\\ \\mu\\text{m}$ (diffraction-limited spot).',
    },
    commonMistakes: [
      {
        slip: 'Dropping the Bessel geometry factor $1.22$ and using $\\lambda/D$ as in a single slit.',
        correction: 'Circular chords weight outer edges less than center, pushing the first null outward by $+22\\%$ to $1.22\\lambda/D$.',
      },
      {
        slip: 'Confusing Airy disk radius $1.22\\lambda f/D$ with total disk diameter $2.44\\lambda f/D$.',
        correction: 'Check explicitly whether the question asks for radius or full dark-to-dark width.',
      },
    ],
    examAnswerSkeleton: [
      'Explain how a circular pupil replaces rectangular slit fringes with concentric Airy rings.',
      'Write the angular radius formula $\\theta_1 = 1.22\\lambda/D$ arising from the first zero of $J_1(x)$.',
      'Compute linear spot radius $r_1 = 1.22\\lambda f/D$ and emphasize that $\\sim 84\\%$ intensity lies inside.',
      'Connect $1.22\\lambda/D$ directly to aperture-limited resolution.',
    ],
    checkYourself: [
      {
        q: 'Why do astronomical telescopes use huge mirror diameters even under modest magnification?',
        a: 'Larger $D$ both gathers more photons and shrinks $\\theta_1 = 1.22\\lambda/D$ so close stars stop blending into overlapping Airy disks.',
      },
      {
        q: 'Does stopping down a camera lens to a tiny pinhole sharpen images infinitely?',
        a: 'No—beyond an optimal aperture, shrinking $D$ expands the Airy blur $1.22\\lambda/D$ and degrades sharpness via diffraction.',
      },
    ],
  },

  'phy:0:5': {
    intuition:
      'Think of scaling a double slit up to fifteen thousand ultra-fine parallel scratches etched across a single inch of glass. Because thousands of wavelets must strike the exact same phase step together, any slight drift away from the resonant angle destroys interference instantaneously—turning broad smeared colors into razor-sharp spectral emission needles.',
    definition:
      'A plane transmission diffraction grating is an optical array of $N$ equidistant parallel slits separated by pitch $(a+b)$, dispersing poly-chromatic light into high-purity spectral lines.',
    keyResults: [
      {
        formula: '$$(a + b)\\sin\\theta = n\\lambda, \\qquad e = a + b = \\frac{1}{\\text{lines/cm}}$$',
        condition: 'Normal incidence on grating element $e = a+b$; maximum observable order satisfies $n_{\\max} \\le (a+b)/\\lambda$.',
        units: '$e, \\lambda$ in consistent units ($\\text{cm}$ or $\\text{nm}$)',
      },
      {
        formula: '$$D_{\\theta} = \\frac{d\\theta}{d\\lambda} = \\frac{n}{(a+b)\\cos\\theta}, \\qquad RP = \\frac{\\lambda}{d\\lambda} = nN$$',
        condition: 'Angular dispersive power $D_\\theta$ and chromatic resolving power $RP$ where $N$ counts *illuminated* lines.',
        units: '$D_\\theta$ in $\\text{rad/nm}$; $RP$ dimensionless',
      },
    ],
    derivation: [
      'Combined intensity across $N$ slits each of width $a$ at center pitch $e = a+b$ obeys $I = I_0 (\\sin\\alpha/\\alpha)^2 (\\sin N\\beta / \\sin\\beta)^2$, where $\\beta = \\pi e\\sin\\theta/\\lambda$.',
      'Principal maxima happen where $\\sin\\beta = 0 \\implies \\beta = \\pm n\\pi \\implies e\\sin\\theta = n\\lambda$, yielding peak height $N^2$ while $N - 1$ secondary zeroes pack tightly into spacing $\\Delta\\beta = \\pi/N$.',
      'Differentiating $e\\sin\\theta = n\\lambda$ wrt $\\lambda$ gives angular dispersion $d\\theta/d\\lambda = n/(e\\cos\\theta)$.',
      'By Rayleigh criterion, the $n$-th order peak of $\\lambda + d\\lambda$ coincides with the very next minimum of $\\lambda$ (where $N\\beta$ advances by $\\pi$), meaning $N(\\pi e\\sin\\theta / \\lambda) \\to N n\\pi$ shifts by $\\pi$ so $\\lambda / d\\lambda = n N$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Highest visible order & overlapping spectra',
        method: 'Bound $\\sin\\theta < 1 \\implies n_{\\max} = \\lfloor e/\\lambda \\rfloor$; spectra overlap when $n_1 \\lambda_1 = n_2 \\lambda_2$ at the same diffraction angle.',
      },
      {
        pattern: 'Minimum grating width to resolve two close lines',
        method: 'Compute needed $RP = \\bar{\\lambda}/\\Delta\\lambda$, divide by spectral order $n$ to get minimum illuminated lines $N_{\\min}$, then divide by groove density.',
      },
    ],
    workedExample: {
      title: 'Second-order angle and sodium-scale resolving power of a grating',
      given: [
        'Grating ruled at $4000\\text{ lines/cm}$, illuminated evenly over a $2.0\\text{ cm}$ aperture width',
        'Spectral line wavelength $\\lambda = 580\\text{ nm} = 5.80 \\times 10^{-5}\\text{ cm}$ in second order ($n = 2$)',
      ],
      steps: [
        'Grating element $e = a + b = 1/4000\\text{ cm} = 2.5 \\times 10^{-4}\\text{ cm} = 2500\\text{ nm}$.',
        'Second-order diffraction angle: $\\sin\\theta_2 = (2 \\times 580\\text{ nm}) / 2500\\text{ nm} = 0.464 \\implies \\theta_2 \\approx 27.65^\\circ$.',
        'Total illuminated grooves $N = 4000\\text{ lines/cm} \\times 2.0\\text{ cm} = 8000\\text{ lines}$.',
        'Resolving power $RP = nN = 2 \\times 8000 = 16000$; smallest resolvable spacing $\\Delta\\lambda = 580\\text{ nm} / 16000 = 0.03625\\text{ nm}$.',
      ],
      answer: '$\\theta_2 \\approx 27.65^\\circ$, $RP = 16000$, smallest resolvable separation $\\Delta\\lambda = 0.03625\\text{ nm}$.',
    },
    commonMistakes: [
      {
        slip: 'Inserting total number of ruled lines on the entire glass slide for $N$ instead of only lines within the illuminated beam width.',
        correction: 'Only illuminated grooves interfere—blocking half the beam halves resolving power immediately.',
      },
      {
        slip: 'Treating angular dispersion $d\\theta/d\\lambda = n/(e\\cos\\theta)$ as resolving power.',
        correction: 'Dispersion tells angular spread between two colors; resolving power tells sharpness ($nN$) independent of groove spacing once total beam width $W = Ne$ is fixed.',
      },
    ],
    examAnswerSkeleton: [
      'Write grating intensity distribution $I = I_0(\\sin\\alpha/\\alpha)^2(\\sin N\\beta/\\sin\\beta)^2$.',
      'Identify principal maxima $(a+b)\\sin\\theta = n\\lambda$ and list $n = 0$ central white peak.',
      'Derive dispersion $d\\theta/d\\lambda$ and prove $RP = nN$ using Rayleigh’s minimum-to-maximum match.',
    ],
    checkYourself: [
      {
        q: 'Why does the zeroth-order central line stay pure white for any illumination?',
        a: 'At $\\theta = 0$, $(a+b)\\sin 0 = 0$ holds identically for every wavelength simultaneously, superposing all colors.',
      },
      {
        q: 'Which color bends farthest outward in first-order grating dispersion?',
        a: 'Red light ($\\lambda$ largest) bends through the largest angle $\\theta = \\arcsin(n\\lambda/e)$—opposite to a glass prism.',
      },
    ],
  },

  'phy:0:6': {
    intuition:
      'Think of two distant car headlights approaching along a straight highway at night: far away their blurred Airy glare domes merge into one blob, then just as the bright peak of one disk slips onto the dark ring surrounding the other, your eye splits them into two crisp bulbs. Rayleigh nailed that exact contrast threshold mathematically.',
    definition:
      'The Rayleigh criterion sets the diffraction resolution limit when the central maximum of one point source falls exactly on the first diffraction minimum of its neighbor.',
    keyResults: [
      {
        formula: '$$\\theta_{\\min} = 1.22 \\frac{\\lambda}{D}, \\qquad RP_{\\text{tel}} = \\frac{1}{\\theta_{\\min}} = \\frac{D}{1.22\\lambda}$$',
        condition: 'Telescope circular objective of diameter $D$ viewing distant incoherent point sources.',
        units: '$\\theta_{\\min}$ in $\\text{rad}$; $RP$ in $\\text{rad}^{-1}$',
      },
      {
        formula: '$$d_{\\min} = \\frac{1.22\\lambda}{2\\mu\\sin\\alpha}, \\qquad RP_{\\text{mic}} = \\frac{2\\mu\\sin\\alpha}{1.22\\lambda}$$',
        condition: 'Microscope objective of numerical aperture $\\text{NA} = \\mu\\sin\\alpha$ resolving two close self-luminous (or incoherent) specimen points.',
        units: '$d_{\\min}$ in $\\text{m}$',
      },
    ],
    derivation: [
      'A point star imaged through circular objective aperture $D$ expands into an Airy pattern whose first dark ring sits at angle $\\theta_1 = 1.22\\lambda / D$.',
      'Superposing two equal-intensity stars separated by angle $\\theta = \\theta_1$ adds both symmetric curves, dipping total midpoint intensity to $\\sim 73.5\\%$ of each peak ($26.5\\%$ saddle notch easily sensed by detectors).',
      'Thus minimum resolvable angular separation is $\\theta_{\\min} = 1.22\\lambda / D$, and telescope resolving power—defined as its reciprocal $1/\\theta_{\\min}$—equals $D/(1.22\\lambda)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Minimum angular & linear separation resolved by a telescope',
        method: 'Evaluate $\\theta_{\\min} = 1.22\\lambda/D$ first; multiply by range distance $L$ ($s = L\\theta_{\\min}$) to obtain minimum resolvable gap on Moon or road.',
      },
      {
        pattern: 'Microscope oil-immersion improvement',
        method: 'Insert oil of index $\\mu$ between cover slip and objective so $\\text{NA} = \\mu\\sin\\alpha$ rises, tightening limit $d_{\\min} = \\lambda/(2\\,\\text{NA})$.',
      },
    ],
    workedExample: {
      title: 'Resolving power and angular limit of a 12.2 cm astronomical lens',
      given: [
        'Telescope objective diameter $D = 12.2\\text{ cm} = 0.122\\text{ m}$',
        'Mean optical wavelength $\\lambda = 500\\text{ nm} = 5.0 \\times 10^{-7}\\text{ m}$',
      ],
      steps: [
        'Apply circular Rayleigh criterion: $\\theta_{\\min} = 1.22\\lambda / D = (1.22 \\times 5.0 \\times 10^{-7}) / 0.122 = 5.0 \\times 10^{-6}\\text{ rad}$.',
        'Invert angular threshold for resolving power: $RP = 1 / \\theta_{\\min} = 1 / (5.0 \\times 10^{-6}) = 2.0 \\times 10^5\\text{ rad}^{-1}$.',
        'Convert limit to arcseconds ($1\\text{ rad} \\approx 206265^{\\prime\\prime}$): $\\theta_{\\min} \\approx 1.03^{\\prime\\prime}$.',
      ],
      answer: 'Minimum resolvable angle is $5.0 \\times 10^{-6}\\text{ rad}$ and telescope resolving power is $2.0 \\times 10^5\\text{ rad}^{-1}$.',
    },
    commonMistakes: [
      {
        slip: 'Claiming higher eyepiece magnification resolves arbitrarily close binary stars.',
        correction: 'Magnification merely enlarges overlapping Airy disks without adding detail—only increasing objective diameter $D$ or shortening $\\lambda$ raises resolving power.',
      },
      {
        slip: 'Mixing up telescope resolving power ($D / 1.22\\lambda$) with chromatic grating RP ($nN$).',
        correction: 'Telescopes resolve spatial angles ($\\Delta\\theta$), whereas gratings separate closely spaced wavelengths ($\\Delta\\lambda$).',
      },
    ],
    examAnswerSkeleton: [
      'State Rayleigh’s peak-on-first-minimum condition and sketch the saddle intensity dip ($\\sim 73.5\\%$).',
      'Quote $\\theta_{\\min} = 1.22\\lambda/D$ and define telescope resolving power $1/\\theta_{\\min}$.',
      'Contrast telescope RP (maximized by large $D$) with microscope RP (maximized by oil-immersion $\\mu\\sin\\alpha$ and UV $\\lambda$).',
    ],
    checkYourself: [
      {
        q: 'Why do UV and electron microscopes outperform visible-light glass microscopes?',
        a: 'Dramatically smaller wavelength $\\lambda$ drives minimum resolvable separation $d_{\\min} \\propto \\lambda$ orders of magnitude smaller.',
      },
      {
        q: 'Does doubling telescope diameter double both angular resolution and photon flux?',
        a: 'Doubling $D$ halves $\\theta_{\\min}$ (doubling resolution) while light-gathering area $\\pi D^2/4$ quadruples ($4\\times$).',
      },
    ],
  },

  'phy:0:7': {
    intuition:
      'Think of shaking a clothesline: you can whip waves up-and-down, side-to-side, or in random twists—all perpendicular to the rope. Unpolarized sunlight is that chaotic jitter in every transverse direction at once. Passing through a picket-fence polarizer trims it to one plane, while entering an anisotropic calcite crystal steers horizontal and vertical oscillations at distinct speeds along twin diverging rays.',
    definition:
      'Polarization restricts transverse light electric-field oscillations to a fixed plane or curve, while birefringence (double refraction) splits an unpolarized beam entering anisotropic crystals into ordinary ($O$) and extraordinary ($E$) rays.',
    keyResults: [
      {
        formula: '$$I = I_0 \\cos^2\\theta \\quad (\\text{Malus’s law}); \\qquad \\tan i_p = \\frac{n_2}{n_1} \\quad (\\text{Brewster’s law})$$',
        condition: 'Analyzer angled by $\\theta$ to incident linear polarization; Brewster reflection yields pure $s$-polarized reflected light when reflected and refracted rays form $90^\\circ$.',
        units: 'angles in degrees/rad; refractive indices dimensionless',
      },
      {
        formula: '$$t_{\\lambda/4} = \\frac{\\lambda}{4|\\mu_o - \\mu_e|}, \\qquad t_{\\lambda/2} = \\frac{\\lambda}{2|\\mu_o - \\mu_e|}$$',
        condition: 'Optic axis cut parallel to crystal face for quarter-wave and half-wave retarder plates.',
        units: '$t, \\lambda$ in $\\text{m}$',
      },
    ],
    derivation: [
      'When unpolarized light of intensity $I_{\\text{unpol}}$ traverses an ideal polarizer, averaging $\\cos^2\\phi$ over all directions cuts transmitted intensity cleanly to $I_1 = I_{\\text{unpol}}/2$.',
      'Passing this linearly polarized electric amplitude $E_1$ into an analyzer inclined at angle $\\theta$ preserves component $E_2 = E_1\\cos\\theta$, giving transmitted intensity $I_2 = I_1\\cos^2\\theta$ (Malus’s law).',
      'Inside uniaxial crystals such as calcite ($\\mu_o > \\mu_e$, negative crystal) or quartz ($\\mu_e > \\mu_o$, positive crystal), ordinary rays oscillate transversely outside the principal section (spherical wavefront, speed $c/\\mu_o$, obeys Snell’s law) while extraordinary oscillations lie inside that principal plane (ellipsoidal wavefront, angle-dependent speed).',
      'Cutting thickness $t$ parallel to the optic axis introduces phase offset $\\delta = (2\\pi/\\lambda)|\\mu_o - \\mu_e|t$; setting $\\delta = \\pi/2$ produces a quarter-wave plate turning $45^\\circ$ linear light circular.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Malus’s law cascade through stacked polarizers',
        method: 'First sheet takes $50\\%$ of unpolarized light; multiply sequentially by $\\cos^2\\Delta\\theta_k$ across every consecutive polarizer angle step.',
      },
      {
        pattern: 'Minimum thickness of $\\lambda/4$ or $\\lambda/2$ crystal plate',
        method: 'Insert $|\\mu_o - \\mu_e|$ in denominator carefully (watch units of $\\lambda$).',
      },
    ],
    workedExample: {
      title: 'Calcite quarter-wave plate thickness and three-polarizer transmission',
      given: [
        'Sodium wavelength $\\lambda = 589\\text{ nm}$; calcite indices $\\mu_o = 1.658$ and $\\mu_e = 1.486$',
        'Unpolarized beam $I_{\\text{in}} = 80\\text{ W/m}^2$ passes polarizer $P_1$, intermediate sheet $P_2$ at $45^\\circ$, and $P_3$ crossed at $90^\\circ$ to $P_1$',
      ],
      steps: [
        'Index birefringence: $\\Delta\\mu = \\mu_o - \\mu_e = 1.658 - 1.486 = 0.172$.',
        'Quarter-wave thickness: $t_{\\lambda/4} = \\lambda / (4\\Delta\\mu) = (5.89 \\times 10^{-7}) / (4 \\times 0.172) = 5.89\\times 10^{-7} / 0.688 \\approx 8.56 \\times 10^{-7}\\text{ m} = 0.856\\ \\mu\\text{m}$.',
        'After $P_1$: $I_1 = I_{\\text{in}}/2 = 40\\text{ W/m}^2$. After $P_2$ ($45^\\circ$): $I_2 = 40 \\cos^2 45^\\circ = 20\\text{ W/m}^2$.',
        'Angle between $P_2$ and $P_3$ is $90^\\circ - 45^\\circ = 45^\\circ$, so $I_3 = 20 \\cos^2 45^\\circ = 10\\text{ W/m}^2$.',
      ],
      answer: 'Calcite $\\lambda/4$ thickness is $0.856\\ \\mu\\text{m}$, and transmitted beam intensity is $10\\text{ W/m}^2$.',
    },
    commonMistakes: [
      {
        slip: 'Applying $\\cos^2\\theta$ to unpolarized light entering the first polarizer.',
        correction: 'Unpolarized light always loses half its intensity ($I_1 = I_0/2$) across the first polarizer regardless of its angle.',
      },
      {
        slip: 'Claiming sound waves in air can be polarized.',
        correction: 'Only transverse waves (such as EM light waves) admit polarization; longitudinal compression waves oscillate solely along propagation.',
      },
    ],
    examAnswerSkeleton: [
      'Define plane polarization and explain how it experimentally proves light is transverse.',
      'Derive Malus’s law ($I = I_0\\cos^2\\theta$) and Brewster angle ($\\tan i_p = n_2/n_1$).',
      'Compare O-ray (spherical wavefront, isotropic $\\mu_o$) vs E-ray (ellipsoidal wavefront, directional $\\mu_e$).',
      'Quote quarter-wave and half-wave retarder thickness formulas.',
    ],
    checkYourself: [
      {
        q: 'Along which crystal direction do $O$ and $E$ rays travel together with zero splitting?',
        a: 'Parallel to the optic axis, where $v_o = v_e$ and both wavefront surfaces stay tangent.',
      },
      {
        q: 'At Brewster’s angle, what is the angle between the reflected and refracted rays?',
        a: 'Exactly $90^\\circ$, suppressing electric dipole oscillation radiation along the reflected direction for p-polarized components.',
      },
    ],
  },

  'phy:0:8': {
    intuition:
      'Think of slicing a calcite crystal diagonally and gluing it back with a transparent resin whose refractive index sits smack between the fast $E$-ray and slow $O$-ray. Because the slow $O$-ray sees resin as an optically thinner wall at a shallow glancing angle, it bounces sideways into blackened side paint—letting the fast $E$-ray glide cleanly through alone as pure plane-polarized light.',
    definition:
      'A Nicol prism is a split-calcite optical device cemented with Canada balsam that removes the ordinary ray by total internal reflection and transmits purely plane-polarized extraordinary light.',
    keyResults: [
      {
        formula: '$$\\mu_o (1.658) > \\mu_{\\text{balsam}} (1.550) > \\mu_e (1.486)$$',
        condition: 'For sodium $D$-line; critical angle for $O$-ray at calcite–balsam face is $\\theta_c = \\sin^{-1}(1.550/1.658) \\approx 69.2^\\circ$.',
        units: 'angles in degrees; indices dimensionless',
      },
      {
        formula: '$$\\text{End-face trim: } 71^\\circ \\to 68^\\circ, \\qquad \\text{Diagonal cut } \\approx 22^\\circ\\text{ to side wall}$$',
        condition: 'Angle geometry guarantees unpolarized axial beam hits the balsam film beyond $69.2^\\circ$ for the $O$-ray.',
        units: 'Crystal cut angles in degrees',
      },
    ],
    derivation: [
      'Take a calcite rhombohedron roughly three times longer than its breadth (natural cleavage corner angle $71^\\circ$) and grind the end faces down slightly to $68^\\circ$ in the principal section.',
      'Slice the prism diagonally from blunt corner to blunt corner (making about $22^\\circ$ to the long side) and cement the polished halves together with thin Canada balsam ($\\mu_b = 1.550$).',
      'Incident axial light splits into $O$ ($\\mu_o = 1.658$) and $E$ ($\\mu_e = 1.486$) rays inside the first crystal half.',
      'Because $\\mu_o > \\mu_b$ and the $O$-ray strikes the balsam interface around $76^\\circ$ (greater than critical angle $\\sin^{-1}(1.550/1.658) \\approx 69.2^\\circ$), the $O$-ray undergoes total internal reflection and is absorbed at the blackened matte bottom.',
      'Meanwhile $\\mu_e < \\mu_b$ means the $E$-ray passes into an optically denser resin film, suffering zero TIR and emerging cleanly polarized along the principal section.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Minimum incidence margin / critical angle check',
        method: 'Calculate $\\theta_c = \\arcsin(\\mu_{\\text{balsam}}/\\mu_o)$ for the ordinary ray; explain why TIR is physically impossible for the $E$-ray since $\\mu_e < \\mu_{\\text{balsam}}$.',
      },
      {
        pattern: 'Nicol prism acting as polarizer and analyzer pair',
        method: 'Unpolarized light leaves the first Nicol at half intensity; rotating a second Nicol by $\\theta$ modulates output as $\\cos^2\\theta$ (complete darkness at $90^\\circ$).',
      },
    ],
    workedExample: {
      title: 'Critical angle verification at the calcite–Canada balsam interface',
      given: [
        'Ordinary index of calcite $\\mu_o = 1.658$, extraordinary minimum index $\\mu_e = 1.486$, Canada balsam $\\mu_b = 1.550$',
        'Beam enters parallel to long axis such that $O$-ray hits the diagonal cement interface at $\\theta_i = 76^\\circ$',
      ],
      steps: [
        'Check $O$-ray condition ($\\text{denser } 1.658 \\to \\text{rarer } 1.550$): $\\sin\\theta_c = \\mu_b / \\mu_o = 1.550 / 1.658 = 0.93486$.',
        'Solve critical angle: $\\theta_c = \\sin^{-1}(0.93486) \\approx 69.21^\\circ$.',
        'Since $\\theta_i = 76^\\circ > 69.21^\\circ$, $O$-ray suffers $100\\%$ total internal reflection into the black absorbing sleeve.',
        'Check $E$-ray ($\\text{rarer } 1.486 \\to \\text{denser } 1.550$): $\\mu_e < \\mu_b$, so no critical angle exists and the $E$-ray transmits.',
      ],
      answer: 'Ordinary ray critical angle is $69.21^\\circ < 76^\\circ$ (eliminated by TIR); extraordinary ray transmits cleanly.',
    },
    commonMistakes: [
      {
        slip: 'Saying Canada balsam absorbs the ordinary ray.',
        correction: 'The clear balsam film reflects the $O$-ray by total internal reflection; blackened side walls outside the crystal absorb the reflected ray.',
      },
      {
        slip: 'Assuming a Nicol prism works cleanly in deep ultraviolet light.',
        correction: 'Canada balsam turns opaque below $\\sim 320\\text{ nm}$ UV—requiring air-spaced Glan–Taylor/Rochon prisms instead.',
      },
    ],
    examAnswerSkeleton: [
      'State construction: $3:1$ calcite rhomb trimmed to $68^\\circ$, sliced diagonally, cemented by Canada balsam ($1.550$).',
      'Compare indices $\\mu_o (1.658) > \\mu_b (1.550) > \\mu_e (1.486)$ explicitly.',
      'Prove $O$-ray experiences TIR ($\\theta_i > 69.2^\\circ$) while $E$-ray transmits straight out.',
      'Mention analyzer usage (Malus extinction at $90^\\circ$) and UV/acceptance-cone limitations.',
    ],
    checkYourself: [
      {
        q: 'Why is the acceptance cone of a standard Nicol prism limited to roughly $\\pm 14^\\circ$?',
        a: 'Tilting too far one way pushes $O$-ray incidence below $69.2^\\circ$ (leaking $O$), while tilting the opposite way reflects even the $E$-ray via TIR.',
      },
      {
        q: 'Which ray emerges polarized from a Nicol prism—ordinary or extraordinary?',
        a: 'The extraordinary ($E$) ray emerges, linearly polarized parallel to the principal section plane.',
      },
    ],
  },
};
