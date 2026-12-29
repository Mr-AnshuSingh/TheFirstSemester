import { TopicDepth } from '@/types/syllabus';

export const MATH_UNIT3_DEPTH: Record<string, TopicDepth> = {
  'math:3:0': {
    intuition:
      'Imagine measuring water inside a tank whose depth profile $f(x, t)$ changes with valve setting $x$ at the exact same moment both sliding dam walls $a(x)$ and $b(x)$ shift sideways! Differentiating that total volume wrt $x$ picks up three pieces: the rate water rises strictly inside the tank ($\\int \\partial f / \\partial x\\,dt$), plus new slice entering at moving front wall $+f(x,b)b\'(x)$, minus slice lost at moving rear wall $-f(x,a)a\'(x)$.',
    definition:
      'Differentiation under the integral sign (Leibnitz’s integral rule) evaluates derivatives wrt parameter $x$ when $x$ appears inside the integrand and/or integration bounds.',
    keyResults: [
      {
        formula: '$\\frac{d}{dx}\\int_{a(x)}^{b(x)} f(x, t)\\,dt = \\int_{a(x)}^{b(x)} \\frac{\\partial f}{\\partial x}\\,dt + f(x, b(x)) b\'(x) - f(x, a(x)) a\'(x)$',
        condition: '$f$ and $\\partial f/\\partial x$ must be continuous across the domain; bounds $a(x), b(x)$ must be differentiable',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Parameter-trick integration $I(\\alpha)$ when direct antiderivative looks impossible (e.g. $\\int_0^\\infty \\frac{e^{-ax}-e^{-bx}}{x}\\,dx$)',
        method: 'Introduce parameter $\\alpha$, differentiate inside integral with constant bounds ($a\'=b\'=0$) to cancel $x$ or turn into an elementary integral, integrate $dI/d\\alpha$, and solve constant $C$ at a known value ($\\alpha = 0$).',
      },
      {
        pattern: 'Variable-limit derivative evaluation $\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(x,t)\\,dt$',
        method: 'Sum all three explicit pieces carefully: interior $\\partial f/\\partial x$ integral plus upper and lower boundary terms.',
      },
    ],
    workedExample: {
      title: 'Parameter & Variable-Bound Check for $\\frac{d}{dx}\\int_{x}^{x^2} (xt + 2)\\,dt$',
      given: [
        '$F(x) = \\int_x^{x^2} (xt + 2)\\,dt$ ($a(x)=x,\\; b(x)=x^2$)',
      ],
      steps: [
        'Partial derivative inside integrand: $\\frac{\\partial}{\\partial x}(xt + 2) = t$, so interior piece equals $\\int_x^{x^2} t\\,dt = \\frac{x^4 - x^2}{2}$.',
        'Upper boundary term ($t = x^2$, $b\'(x) = 2x$): $(x\\cdot x^2 + 2)(2x) = 2x^4 + 4x$.',
        'Lower boundary term subtracted ($t = x$, $a\'(x) = 1$): $-(x^2 + 2)(1) = -x^2 - 2$.',
        'Combine all three: $\\frac{x^4-x^2}{2} + 2x^4 + 4x - x^2 - 2 = \\frac{5}{2}x^4 - \\frac{3}{2}x^2 + 4x - 2$ (matches direct integration!).',
      ],
      answer: '$\\boxed{F\'(x) = \\frac{5}{2}x^4 - \\frac{3}{2}x^2 + 4x - 2}$',
    },
    commonMistakes: [
      {
        slip: 'Dropping the interior $\\int \\frac{\\partial f}{\\partial x}\\,dt$ term when $x$ appears inside the integrand too.',
        correction: 'Only drop the interior integral when $f(t)$ does not depend on $x$; otherwise keep all 3 terms.',
      },
      {
        slip: 'Forgetting boundary derivative multipliers $b\'(x)$ and $a\'(x)$ when limits equal $x^2$ or $\\sin x$.',
        correction: 'Multiply boundary evaluation strictly by the derivative of each moving bound.',
      },
    ],
    examAnswerSkeleton: [
      'State Leibnitz’s general formula with explicit continuity conditions on $f, \\partial f/\\partial x$.',
      'Identify interior partial integral vs boundary $b\'(x), a\'(x)$ pieces (or $a\'=b\'=0$ for constant parameter trick).',
      'When solving $\\int f(x)\\,dx$ via $I(\\alpha)$, always determine $+C$ at $\\alpha_0$ explicitly.',
    ],
    checkYourself: [
      {
        q: 'Compute $\\frac{d}{dx}\\int_{0}^{x^3} \\cos(t^2)\\,dt$.',
        a: 'Since $t$-integrand ignores $x$, interior term is $0$, leaving $\\cos(x^6)\\cdot(3x^2) - 0 = 3x^2\\cos(x^6)$.',
      },
      {
        q: 'When differentiating $I(\\alpha) = \\int_0^\\infty \\frac{\\sin(\\alpha x)}{x} e^{-x}\\,dx$, why does constant $C$ vanish at $\\alpha=0$?',
        a: 'Plugging $\\alpha = 0$ yields $I(0) = \\int_0^\\infty 0\\,dx = 0$, pinning down the integration constant directly.',
      },
    ],
  },

  'math:3:1': {
    intuition:
      'Think of measuring total clay volume under a hilly roof $z = f(x, y)$ sitting above a flat floor patch $R$: first slice the mound into parallel bread loaves along $y$ holding $x$ fixed, find each loaf’s cross-section area, and then stack every loaf across $x$! Variable inner limits $y_1(x)$ to $y_2(x)$ simply capture curved floor edges cleanly.',
    definition:
      'A double integral $\\iint_R f(x, y)\\,dA$ evaluates the limit of Riemann sums over planar domain $R$, computed iteratively via nested definite integrals from inner strip variable outward.',
    keyResults: [
      {
        formula: '$\\iint_R f(x,y)\\,dA = \\int_a^b \\left[\\int_{y_1(x)}^{y_2(x)} f(x,y)\\,dy\\right] dx$',
        condition: 'Outer limits must strictly be **constants**; variable limits appear only in inner integration',
        units: 'area ($f=1$) or volume ($f=z \\ge 0$)',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Iterated evaluation over triangular or parabolic domains',
        method: 'Sketch bounding curves first, find intersections by equating curves, pick vertical strip $dy\\,dx$ or horizontal $dx\\,dy$, and integrate inward-out.',
      },
      {
        pattern: 'Computing lamina mass $M = \\iint \\rho\\,dA$ or area $A = \\iint 1\\,dA$',
        method: 'Integrate constant $1$ over $R$ for planar area, or density $\\rho(x, y)$ for planar mass.',
      },
    ],
    workedExample: {
      title: 'Double Integral Over Triangle $x \\ge 0, y \\ge 0, x + y \\le 3$ Bounded at $x = 2$',
      given: [
        'Evaluate $I = \\int_0^2 \\int_0^{3-x} (x + y)\\,dy\\,dx$',
      ],
      steps: [
        'Hold $x$ fixed and integrate wrt $y$: $\\left[xy + \\frac{y^2}{2}\\right]_{y=0}^{3-x} = x(3-x) + \\frac{(3-x)^2}{2} = \\frac{9 - x^2}{2}$.',
        'Integrate wrt $x$ from $0$ to $2$: $\\frac{1}{2}\\left[9x - \\frac{x^3}{3}\\right]_0^2 = \\frac{1}{2}\\left(18 - \\frac{8}{3}\\right) = \\frac{23}{3}$.',
      ],
      answer: '$\\boxed{I = \\frac{23}{3} \\approx 7.67}$',
    },
    commonMistakes: [
      {
        slip: 'Putting variable limits containing $x$ or $y$ on the OUTER integral.',
        correction: 'Outer integral limits MUST always evaluate to pure constants so the final integral yields a number, not an un-eliminated variable!',
      },
    ],
    examAnswerSkeleton: [
      'Draw the bounded 2D region $R$ clearly with intersection coordinates labeled.',
      'Integrate inner variable treating outer variable as fixed.',
      'Evaluate outer definite integral across numeric constant bounds.',
    ],
    checkYourself: [
      {
        q: 'In $\\int_1^3 \\int_2^5 f(x, y)\\,dy\\,dx$, what shape is domain $R$?',
        a: 'A pure axis-aligned rectangle $[1, 3] \\times [2, 5]$.',
      },
      {
        q: 'Does $\\iint_R dx\\,dy$ equal the geometric area of $R$?',
        a: 'Yes—setting integrand $f(x,y) = 1$ always computes planar area.',
      },
    ],
  },

  'math:3:2': {
    intuition:
      'Think of painting a triangle either by horizontal brush strokes stacked bottom-to-top OR vertical strokes swept left-to-right: total paint coverage is identical, yet swapping stroke direction can rescue an un-integrable integrand like $e^{x^2}$ by multiplying an extra $x$ factor from the horizontal strip width!',
    definition:
      'Changing order of integration converts a $dy\\,dx$ iterated integral into $dx\\,dy$ (or vice versa) over the identical 2D domain $R$ by sketching boundaries and reading horizontal versus vertical strip endpoints.',
    keyResults: [
      {
        formula: '$\\int_{x=a}^b \\int_{y=y_1(x)}^{y_2(x)} f(x,y)\\,dy\\,dx = \\int_{y=c}^d \\int_{x=x_1(y)}^{x_2(y)} f(x,y)\\,dx\\,dy$',
        condition: 'NEVER swap limits blindly unless region is rectangular—ALWAYS sketch $R$ first',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Un-integrable inner function ($e^{x^2}$, $\\sin(x)/x$, $\\cos(y^2)$) unlocked via order flip',
        method: 'Plot $x, y$ boundaries from given limits, shade $R$, switch strip orientation ($dy \\leftrightarrow dx$), evaluate newly simplified inner integral first.',
      },
      {
        pattern: 'Piecewise boundary splitting (e.g. $y \\le x$ meeting circular arc)',
        method: 'Split swapped region into $R_1 + R_2$ whenever entering/exiting curve changes equation mid-sweep.',
      },
    ],
    workedExample: {
      title: 'Unlocking $\\int_0^2 \\int_y^2 e^{x^2}\\,dx\\,dy$ by Swapping Order',
      given: [
        'Given $I = \\int_0^2 \\int_y^2 e^{x^2}\\,dx\\,dy$ (no elementary antiderivative wrt $x$!)',
      ],
      steps: [
        'Read boundaries: inner horizontal strip spans $x = y$ (diagonal line) to $x = 2$ (vertical line), swept vertically from $y = 0$ to $y = 2$.',
        'Sketch triangle bounded by $(0,0), (2,0), (2,2)$. Draw vertical strip instead: $y$ spans bottom edge $0$ up to diagonal $y = x$, swept from $x = 0$ to $x = 2$.',
        'Integrate inner wrt $y$ cleanly: $\\int_0^2 \\left(\\int_0^x e^{x^2}\\,dy\\right) dx = \\int_0^2 x e^{x^2}\\,dx = \\left[\\frac{1}{2}e^{x^2}\\right]_0^2 = \\frac{e^4 - 1}{2}$.',
      ],
      answer: '$\\boxed{I = \\frac{e^4 - 1}{2} \\approx 26.80}$',
    },
    commonMistakes: [
      {
        slip: 'Simply flipping limits into $\\int_y^2 \\int_0^2 f\\,dy\\,dx$ without sketching!',
        correction: 'Doing that puts variable $y$ on the OUTER integral—completely invalid! Draw the shaded 2D domain every time.',
      },
    ],
    examAnswerSkeleton: [
      'Write exact curves from old limits ($x_1, x_2, y_1, y_2$) and plot intersections.',
      'Shade domain $R$ and sketch new strip arrow.',
      'Rewrite new integral with constant outer bounds and evaluate cleanly.',
    ],
    checkYourself: [
      {
        q: 'In $\\int_0^a \\int_0^{\\sqrt{a^2-x^2}} f\\,dy\\,dx$, what quadrant shape does $R$ occupy?',
        a: 'First-quadrant quarter disk of radius $a$; swapping order gives $\\int_0^a \\int_0^{\\sqrt{a^2-y^2}} f\\,dx\\,dy$.',
      },
      {
        q: 'Why can swapping order sometimes split one double integral into two summed integrals?',
        a: 'If vertical sweep hits a sharp corner between two upper curves (like line meeting circle), the new inner upper bound changes piecewise.',
      },
    ],
  },

  'math:3:3': {
    intuition:
      'Cutting a round pizza using rectangular grid lines leaves ugly jagged square-root crumbs along every edge! Polar coordinates switch your slicer to radial wedges of tiny angle $d\\theta$ and ring thickness $dr$; since outer arcs flare wider proportionally to distance $r$, each tiny wedge measures $r\\,dr\\,d\\theta$ rather than plain $dr\\,d\\theta$.',
    definition:
      'Double integration in polar coordinates transforms $x = r\\cos\\theta$, $y = r\\sin\\theta$ with Jacobian area element $dA = r\\,dr\\,d\\theta$.',
    keyResults: [
      {
        formula: '$\\iint_R f(x,y)\\,dx\\,dy = \\iint_R f(r\\cos\\theta, r\\sin\\theta)\\, r\\, dr\\, d\\theta$',
        condition: 'Jacobian $|J| = \\left|\\det\\frac{\\partial(x,y)}{\\partial(r,\\theta)}\\right| = r \\ge 0$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Circular, annular, or cardioid area integrals (`x^2 + y^2` terms)',
        method: 'Replace $x^2 + y^2 = r^2$, map boundary curves like $x^2+y^2 = 2ax$ to $r = 2a\\cos\\theta$ ($-\\pi/2 \\le \\theta \\le \\pi/2$), include extra $r$ inside Jacobian.',
      },
      {
        pattern: 'Evaluating Gaussian integral $\\int_0^\\infty e^{-x^2}\\,dx$ via polar square',
        method: 'Compute $I^2 = \\int_0^{\\pi/2} \\int_0^\\infty e^{-r^2} r\\,dr\\,d\\theta = \\frac{\\pi}{4} \\implies I = \\frac{\\sqrt{\\pi}}{2}$.',
      },
    ],
    workedExample: {
      title: 'Polar Integral of $(x^2 + y^2)$ Over Upper Semi-Disk $x^2 + y^2 \\le 4, y \\ge 0$',
      given: [
        'Region $R$: upper half-circle radius $2$ ($0 \\le r \\le 2$, $0 \\le \\theta \\le \\pi$)',
      ],
      steps: [
        'Convert integrand and Jacobian: $(x^2 + y^2)\\,dx\\,dy = r^2 \\cdot (r\\,dr\\,d\\theta) = r^3\\,dr\\,d\\theta$.',
        'Integrate radial piece: $\\int_0^2 r^3\\,dr = \\left[\\frac{r^4}{4}\\right]_0^2 = \\frac{16}{4} = 4$.',
        'Integrate angular piece: $\\int_0^\\pi 4\\,d\\theta = 4\\pi$.',
      ],
      answer: '$\\boxed{I = 4\\pi \\approx 12.57}$',
    },
    commonMistakes: [
      {
        slip: 'Replacing $dx\\,dy$ by $dr\\,d\\theta$ without the Jacobian $r$.',
        correction: 'Always insert $r\\,dr\\,d\\theta$—dimensional check confirms $(dr)(d\\theta)$ has units of length alone without $r$!',
      },
      {
        slip: 'Integrating off-center circle $x^2 + y^2 = 2ax$ from $\\theta = 0$ to $2\\pi$.',
        correction: '$r = 2a\\cos\\theta \\ge 0$ lies solely in Quadrants IV and I ($-\\pi/2 \\le \\theta \\le \\pi/2$).',
      },
    ],
    examAnswerSkeleton: [
      'Write transformation $x = r\\cos\\theta, y = r\\sin\\theta$ and Jacobian $dA = r\\,dr\\,d\\theta$.',
      'Sketch region $R$ showing angular ray sweep $\\theta_1 \\to \\theta_2$ and radial bounds $r_1(\\theta) \\to r_2(\\theta)$.',
      'Evaluate radial integral first, then $\\theta$.',
    ],
    checkYourself: [
      {
        q: 'What are the polar limits for the first-quadrant disk $x^2+y^2 \\le 9, x \\ge 0, y \\ge 0$?',
        a: '$r$ runs from $0$ to $3$, and $\\theta$ runs from $0$ to $\\pi/2$.',
      },
      {
        q: 'Convert $x^2 + y^2 - 4y = 0$ into polar form.',
        a: '$r^2 = 4 r\\sin\\theta \\implies r = 4\\sin\\theta$ for $0 \\le \\theta \\le \\pi$.',
      },
    ],
  },

  'math:3:4': {
    intuition:
      'Think of weighing a sculpted 3D clay solid whose density fluctuates throughout its interior: divide it into microscopic sugar cubes $dz\\,dy\\,dx$, stack each tiny cube vertically from bottom floor $z_1(x,y)$ up to ceiling $z_2(x,y)$ first, then integrate over the 2D floor shadow $R$ left underneath in the $xy$-plane!',
    definition:
      'A triple integral $\\iiint_V f(x, y, z)\\,dV$ sums scalar density over a 3D volume $V$ through three nested single-variable integrations ordered from inner bounding surface to 2D shadow bounds.',
    keyResults: [
      {
        formula: '$V = \\iiint_V dz\\,dy\\,dx = \\iint_{R_{xy}} \\left[z_{\\text{top}}(x,y) - z_{\\text{bot}}(x,y)\\right] dA$',
        condition: 'Limits order inner $z(x,y) \\to$ middle $y(x) \\to$ outer constant $x \\in [a,b]$ (or permuted analog)',
        units: 'volume ($\text{m}^3$) if $f=1$; mass ($\text{kg}$) if $f=\\rho$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Volume of tetrahedron or wedge bounded by coordinate planes and inclined plane',
        method: 'Solve plane for $z(x,y)$ first, set $z=0$ to obtain 2D triangular floor footprint, then read inner $y(x)$ and outer constant $x$.',
      },
      {
        pattern: 'Dirichlet triple integral $\\iiint x^{l-1} y^{m-1} z^{n-1}\\,dV$ over $x+y+z \\le 1$',
        method: 'Use Gamma relation $\\frac{\\Gamma(l)\\Gamma(m)\\Gamma(n)}{\\Gamma(l+m+n+1)}$ (`math:3:9` cross-link) or direct step integration.',
      },
    ],
    workedExample: {
      title: 'Volume of Tetrahedron Bounded by $x + 2y + 3z = 6$ in First Octant',
      given: [
        'Region $V$: $x \\ge 0,\\; y \\ge 0,\\; z \\ge 0,\\; x + 2y + 3z \\le 6$',
      ],
      steps: [
        'Upper $z$-ceiling: $z = \\frac{6 - x - 2y}{3}$ from $z = 0$.',
        'Project shadow onto $z = 0$ plane: $x + 2y \\le 6 \\implies y$ runs $0$ to $\\frac{6-x}{2}$, and $x$ runs $0$ to $6$.',
        'Compute inner integral: $\\int_0^{(6-x-2y)/3} dz = \\frac{6-x-2y}{3}$.',
        'Compute middle $y$: $\\int_0^{(6-x)/2} \\frac{(6-x) - 2y}{3}\\,dy = \\frac{(6-x)^2}{12}$. Outer $x$: $\\int_0^6 \\frac{(6-x)^2}{12}\\,dx = \\frac{6^3}{36} = 6$.',
      ],
      answer: '$\\boxed{\\text{Volume} = 6\\text{ cubic units}}$',
    },
    commonMistakes: [
      {
        slip: 'Leaving $z$ inside the limits of the outer two ($y, x$) integrals.',
        correction: 'Once $z$ is integrated out, the remaining $dy\\,dx$ bounds depend strictly on the flat $z = 0$ floor projection—NEVER $z$!',
      },
    ],
    examAnswerSkeleton: [
      'Isolate ceiling and floor bounds for the first variable ($z$).',
      'Project onto $z=0$ to write 2D shadow inequalities.',
      'Integrate cleanly inward-out checking dimensional volume consistency.',
    ],
    checkYourself: [
      {
        q: 'Check tetrahedron shortcut: what is $\\frac{1}{6} a b c$ for intercepts $(6, 3, 2)$ of $x + 2y + 3z = 6$?',
        a: '$\\frac{1}{6}(6)(3)(2) = 6$, confirming the triple integration result instantaneously!',
      },
      {
        q: 'What does $\\iiint_V z\\,dV$ divided by volume $V$ compute geometrically?',
        a: 'The vertical height $\\bar{z}$ of the uniform solid’s centroid.',
      },
    ],
  },

  'math:3:5': {
    intuition:
      'Cutting cylinders or spheres in $(x, y, z)$ produces painful nested square roots $\\sqrt{a^2 - x^2 - y^2}$. **Cylindrical** coords simply lift polar circles vertically along $z$ ($r\\,dr\\,d\\theta\\,dz$), whereas **Spherical** coords point a 3D radar beam at range $r$, colatitude tilt $\\theta$, and azimuth $\\phi$, sweeping tiny spherical bricks $r^2 \\sin\\theta\\,dr\\,d\\theta\\,d\\phi$!',
    definition:
      'Cylindrical $(r,\\theta,z)$ and spherical $(r,\\theta,\\phi)$ triple coordinates map symmetric 3D domains onto simple box limits using exact Jacobian volume elements.',
    keyResults: [
      {
        formula: '$\\text{Cylindrical: } dV = r\\,dr\\,d\\theta\\,dz \\quad (x=r\\cos\\theta,\\; y=r\\sin\\theta,\\; z=z)$',
        condition: 'Ideal for circular cylinders, paraboloids, cones around $z$-axis',
      },
      {
        formula: '$\\text{Spherical: } dV = r^2 \\sin\\theta\\,dr\\,d\\theta\\,d\\phi \\quad (x=r\\sin\\theta\\cos\\phi,\\; y=r\\sin\\theta\\sin\\phi,\\; z=r\\cos\\theta)$',
        condition: '$0 \\le r$, colatitude $0 \\le \\theta \\le \\pi$, azimuth $0 \\le \\phi \\le 2\\pi$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Moment of inertia or integral over sphere/hemisphere/octant',
        method: 'Pick spherical coords with octant azimuth $0 \\to \\pi/2$ and colatitude $0 \\to \\pi/2$, multiplying by $r^2\\sin\\theta$.',
      },
      {
        pattern: 'Volume trapped between cone $z = \\sqrt{x^2+y^2}$ and cylinder or paraboloid',
        method: 'Cylindrical coords convert boundaries instantly into $z = r$ and $z = R^2 - r^2$.',
      },
    ],
    workedExample: {
      title: 'Spherical Integral of $z$ Over Upper Hemisphere $x^2+y^2+z^2 \\le 9, z \\ge 0$',
      given: [
        'Evaluate $I = \\iiint_H z\\,dV$ over upper hemisphere radius $R = 3$',
      ],
      steps: [
        'Set spherical limits: $r \\in [0, 3]$, $\\theta \\in [0, \\pi/2]$ (upper half), $\\phi \\in [0, 2\\pi]$.',
        'Substitute $z = r\\cos\\theta$ and $dV = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$: integrand becomes $r^3\\sin\\theta\\cos\\theta$.',
        'Separate independent product integrals: $\\left(\\int_0^{2\\pi} d\\phi\\right) \\left(\\int_0^{\\pi/2} \\sin\\theta\\cos\\theta\\,d\\theta\\right) \\left(\\int_0^3 r^3\\,dr\\right) = (2\\pi)\\left(\\frac{1}{2}\\right)\\left(\\frac{81}{4}\\right) = \\frac{81\\pi}{4}$.',
      ],
      answer: '$\\boxed{I = \\frac{81\\pi}{4} \\; (\\implies \\text{hemisphere centroid } \\bar{z} = \\frac{81\\pi/4}{18\\pi} = \\frac{9}{8} = \\frac{3}{8}R)}$',
    },
    commonMistakes: [
      {
        slip: 'Writing $dV = r\\,dr\\,d\\theta\\,d\\phi$ in spherical coords or running $\\theta$ from $0$ to $2\\pi$.',
        correction: 'Spherical Jacobian is $r^2\\sin\\theta$ (`r²`, NOT `r`), and polar angle $\\theta$ runs strictly from North Pole $0$ to South Pole $\\pi$ while $\\phi$ spins $0 \\to 2\\pi$.',
      },
    ],
    examAnswerSkeleton: [
      'Specify coordinate map clearly (identifying whether $\\theta$ is colatitude from $+z$-axis).',
      'State Jacobian $r$ (cylindrical) or $r^2\\sin\\theta$ (spherical).',
      'Set exact limits matching sphere/octant/cone geometry and integrate.',
    ],
    checkYourself: [
      {
        q: 'In spherical coordinates, what plane or cone does $\\theta = \\pi/4$ represent?',
        a: 'The circular upward cone $z = \\sqrt{x^2 + y^2}$ opening at $45^\\circ$ from the $+z$-axis.',
      },
      {
        q: 'Why does spherical volume of a full ball equal $\\frac{4}{3}\\pi R^3$?',
        a: '$\\int_0^{2\\pi} d\\phi \\int_0^\\pi \\sin\\theta\\,d\\theta \\int_0^R r^2\\,dr = (2\\pi)(2)(R^3/3) = \\frac{4}{3}\\pi R^3$.',
      },
    ],
  },

  'math:3:6': {
    intuition:
      'Think of Euler’s Beta function $B(m, n)$ as a compact vault storing every polynomial blend $x^{m-1}(1-x)^{n-1}$ integrated from $0$ to $1$: notice swapping $m$ and $n$ merely flips $x$ to $1-x$, making $B(m, n) = B(n, m)$ effortlessly symmetric! Substituting $x = \\sin^2\\theta$ immediately morphs it into trigonometric powers from $0$ to $\\pi/2$.',
    definition:
      'Euler’s First Integral (Beta function) is defined for $m > 0, n > 0$ by $B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx$, obeying symmetry $B(m, n) = B(n, m)$.',
    keyResults: [
      {
        formula: '$B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx = 2\\int_0^{\\pi/2} \\sin^{2m-1}\\theta \\cos^{2n-1}\\theta\\,d\\theta$',
        condition: 'Converges strictly for real parameters $m > 0$ and $n > 0$',
      },
      {
        formula: '$B(m, n) = \\int_0^\\infty \\frac{y^{m-1}}{(1+y)^{m+n}}\\,dy = B(n, m)$',
        condition: 'Obtained cleanly via $x = \\frac{y}{1+y}$ substitution',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping algebraic integrals on $[0, a]$ or $[0, \\infty)$ into standard Beta form',
        method: 'Normalize interval $[0, a] \\to [0, 1]$ via $x = a t$ (or $x^k = t$), identify exponents $(m-1)$ and $(n-1)$ by adding $1$, and evaluate via Gamma ratio.',
      },
    ],
    workedExample: {
      title: 'Mapping & Evaluating $\\int_0^2 x^2 (2 - x)^3\\,dx$ via Beta Scaling',
      given: [
        'Evaluate $I = \\int_0^2 x^2 (2 - x)^3\\,dx$',
      ],
      steps: [
        'Normalize interval $[0, 2]$ to $[0, 1]$ setting $x = 2t \\implies dx = 2\\,dt$.',
        'Substitute: $I = \\int_0^1 (4t^2)\\, 8(1 - t)^3\\, 2\\,dt = 64 \\int_0^1 t^{3-1}(1-t)^{4-1}\\,dt = 64\\, B(3, 4)$.',
        'Evaluate $B(3, 4) = \\frac{\\Gamma(3)\\Gamma(4)}{\\Gamma(7)} = \\frac{2!\\, 3!}{6!} = \\frac{2 \\times 6}{720} = \\frac{1}{60}$.',
        'Multiply by $64$: $I = \\frac{64}{60} = \\frac{16}{15}$.',
      ],
      answer: '$\\boxed{I = \\frac{16}{15}}$',
    },
    commonMistakes: [
      {
        slip: 'Reading $\\int_0^1 x^3 (1-x)^2\\,dx$ as $B(3, 2)$ instead of $B(3+1, 2+1) = B(4, 3)$!',
        correction: 'The Beta integrand uses $x^{m-1}(1-x)^{n-1}$, so ALWAYS add $+1$ to each raw exponent!',
      },
    ],
    examAnswerSkeleton: [
      'Write both standard algebraic and trigonometric definitions of $B(m,n)$ with $m,n > 0$.',
      'Prove $B(m,n) = B(n,m)$ via $x \\mapsto 1-x$ cleanly.',
      'Scale non-unit bounds $[0, a]$ via $x = a t$ before identifying $(m, n)$.',
    ],
    checkYourself: [
      {
        q: 'If $I = \\int_0^1 \\sqrt{x(1-x)}\\,dx$, what are $m$ and $n$?',
        a: 'Exponents are $1/2$ and $1/2$, so $m = 3/2, n = 3/2 \\implies B(3/2, 3/2) = \\frac{(\\frac{1}{2}\\sqrt{\\pi})^2}{\\Gamma(3)} = \\frac{\\pi}{8}$.',
      },
      {
        q: 'For what values of $m$ does $B(m, 1) = \\int_0^1 x^{m-1}\\,dx$ blow up?',
        a: 'It diverges whenever $m \\le 0$; finite convergence demands $m > 0$.',
      },
    ],
  },

  'math:3:7': {
    intuition:
      'Think of Gamma $\\Gamma(n)$ as a smooth ramp connecting stepping-stones of the factorial ladder $0!, 1!, 2!, 3!, \\dots$ across fractions too! One integration by parts reveals its signature peel-off law $\\Gamma(n+1) = n\\Gamma(n)$, while the famous halfway checkpoint $\\Gamma(1/2) = \\sqrt{\\pi}$ unlocks Gaussian bell curves everywhere in probability and quantum physics.',
    definition:
      'Euler’s Second Integral (Gamma function) generalizes $(n-1)!$ continuously to $n > 0$ via $\\Gamma(n) = \\int_0^\\infty x^{n-1} e^{-x}\\,dx$, satisfying $\\Gamma(n+1) = n\\Gamma(n)$ and $\\Gamma(1/2) = \\sqrt{\\pi}$.',
    keyResults: [
      {
        formula: '$\\Gamma(n) = \\int_0^\\infty x^{n-1} e^{-x}\\,dx, \\quad \\Gamma(n+1) = n\\Gamma(n), \\quad \\Gamma(n+1) = n! \\; (n \\in \\mathbb{Z}_{\\ge 0})$',
        condition: 'Converges for $n > 0$; extends via recurrence to negative non-integers with poles at $0, -1, -2, \\dots$',
      },
      {
        formula: '$\\Gamma\\!\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}, \\quad \\Gamma(p)\\Gamma(1-p) = \\frac{\\pi}{\\sin(p\\pi)} \\; (0 < p < 1)$',
        condition: 'Reflection identity handles negative non-integer values cleanly',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Exponential power transforms $\\int_0^\\infty x^a e^{-k x^b}\\,dx$',
        method: 'Substitute $t = k x^b$, solve $x = (t/k)^{1/b}$, replace $dx$, and read off $\\Gamma((a+1)/b)$.',
      },
      {
        pattern: 'Evaluating half-integer & negative Gamma ratios like $\\Gamma(-1/2)$ or $\\Gamma(7/2)$',
        method: 'Step down via $\\Gamma(n+1)=n\\Gamma(n)$ up/down to $\\Gamma(1/2) = \\sqrt{\\pi}$.',
      },
    ],
    workedExample: {
      title: 'Transforming & Evaluating $\\int_0^\\infty x^2 e^{-3x^2}\\,dx$ Using $\\Gamma(3/2)$',
      given: [
        '$I = \\int_0^\\infty x^2 e^{-3x^2}\\,dx$',
      ],
      steps: [
        'Substitute $3x^2 = t \\implies x = 3^{-1/2} t^{1/2}$ and $dx = \\frac{1}{2\\sqrt{3}} t^{-1/2}\\,dt$.',
        'Plug into integral: $I = \\int_0^\\infty \\frac{t}{3}\\, e^{-t}\\, \\frac{t^{-1/2}}{2\\sqrt{3}}\\,dt = \\frac{1}{6\\sqrt{3}} \\int_0^\\infty t^{1/2} e^{-t}\\,dt = \\frac{\\Gamma(3/2)}{6\\sqrt{3}}$.',
        'Evaluate $\\Gamma(3/2) = \\frac{1}{2}\\Gamma(1/2) = \\frac{\\sqrt{\\pi}}{2}$, so $I = \\frac{\\sqrt{\\pi}}{12\\sqrt{3}}$.',
      ],
      answer: '$\\boxed{I = \\frac{\\sqrt{\\pi}}{12\\sqrt{3}} \\approx 0.0853}$',
    },
    commonMistakes: [
      {
        slip: 'Confusing $\\Gamma(n)$ with $n!$ instead of $(n-1)!$.',
        correction: 'Remember $\\Gamma(1) = 0! = 1$, $\\Gamma(4) = 3! = 6$, and $\\Gamma(n+1) = n!$.',
      },
    ],
    examAnswerSkeleton: [
      'Define $\\Gamma(n)$ integral and state convergence $n > 0$.',
      'Prove recurrence $\\Gamma(n+1) = n\\Gamma(n)$ in 2 lines via integration by parts.',
      'Show substitution $t = k x^b$ reducing problem cleanly to $\\Gamma(1/2) = \\sqrt{\\pi}$.',
    ],
    checkYourself: [
      {
        q: 'What does $\\Gamma(-1/2)$ equal?',
        a: 'From $\\Gamma(1/2) = (-1/2)\\Gamma(-1/2)$, we get $\\Gamma(-1/2) = -2\\sqrt{\\pi}$.',
      },
      {
        q: 'Evaluate $\\int_0^1 (\\ln(1/x))^3\\,dx$.',
        a: 'Set $t = \\ln(1/x) \\implies x = e^{-t}$: integral equals $\\int_0^\\infty t^3 e^{-t}\\,dt = \\Gamma(4) = 6$.',
      },
    ],
  },

  'math:3:8': {
    intuition:
      'Think of measuring the exact perimeter of an elliptical race track or timing a grandfather clock pendulum swinging wide to $60^\\circ$: unlike circles, the integrand $\\sqrt{1 - k^2 \\sin^2\\theta}$ has NO closed algebraic antiderivative! Rather than stalling, mathematicians defined standard tabulated integrals $K(k)$ and $E(k)$ for any eccentricity $0 < k < 1$ so engineers look up exact answers effortlessly.',
    definition:
      'Complete elliptic integrals of First Kind $K(k)$ and Second Kind $E(k)$ represent standard Legendre definite integrals over $[0, \\pi/2]$ parametrized by modulus $0 < k < 1$.',
    keyResults: [
      {
        formula: '$K(k) = \\int_0^{\\pi/2} \\frac{d\\theta}{\\sqrt{1 - k^2 \\sin^2\\theta}}, \\quad E(k) = \\int_0^{\\pi/2} \\sqrt{1 - k^2 \\sin^2\\theta}\\,d\\theta$',
        condition: 'Valid strictly for modulus $0 < k < 1$ (notice $K(0) = E(0) = \\pi/2$)',
      },
      {
        formula: '$\\text{Ellipse Arc Perimeter: } P = 4 a E(e), \\quad e = \\sqrt{1 - b^2/a^2}$',
        condition: 'Major semiaxis $a \\ge$ minor semiaxis $b > 0$',
        units: 'length ($\text{m}$)',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Reducing ellipse arc length $x^2/a^2 + y^2/b^2 = 1$ into $4 a E(e)$',
        method: 'Parametrize $(a\\sin\\theta, b\\cos\\theta)$, simplify $ds = \\sqrt{a^2\\cos^2\\theta + b^2\\sin^2\\theta}\\,d\\theta$ using $b^2 = a^2(1-e^2)$ into $a\\sqrt{1 - e^2\\sin^2\\theta}\\,d\\theta$.',
      },
    ],
    workedExample: {
      title: 'Two-Term Series Approximation of Ellipse Perimeter via $E(k)$',
      given: [
        'Ellipse with $a = 10\\text{ cm}$, $b = 8\\text{ cm}$',
      ],
      steps: [
        'Compute eccentricity modulus: $e = \\sqrt{1 - 8^2/10^2} = \\sqrt{0.36} = 0.6 \\in (0, 1)$.',
        'Express perimeter exactly: $P = 4a E(0.6) = 40 \\int_0^{\\pi/2} \\sqrt{1 - 0.36\\sin^2\\theta}\\,d\\theta$.',
        'Expand binomial to 2 terms $\\sqrt{1 - u} \\approx 1 - \\frac{u}{2} - \\frac{u^2}{8}$ and apply $\\int_0^{\\pi/2}\\sin^2\\theta\\,d\\theta = \\frac{\\pi}{4} = \\frac{\\pi}{2}\\cdot\\frac{1}{2}$ and $\\int_0^{\\pi/2}\\sin^4\\theta\\,d\\theta = \\frac{3\\pi}{16} = \\frac{\\pi}{2}\\cdot\\frac{3}{8}$: $E(0.6) \\approx \\frac{\\pi}{2}(1 - 0.09 - 0.006075) \\approx 1.4199$, yielding $P \\approx 56.80\\text{ cm}$ (exact $56.72\\text{ cm}$).',
      ],
      answer: '$\\boxed{P = 40\\, E(0.6) \\approx 56.8\\text{ cm}}$',
    },
    commonMistakes: [
      {
        slip: 'Allowing $k \\ge 1$ inside $K(k)$ without checking denominator $\\sqrt{1 - k^2\\sin^2\\theta}$.',
        correction: 'Require $0 < k < 1$ so the integrand never turns complex or blows up inside $[0, \\pi/2]$.',
      },
    ],
    examAnswerSkeleton: [
      'Define both $K(k)$ and $E(k)$ clearly with domain $0 < k < 1$.',
      'Derive perimeter $4a E(e)$ cleanly using $(a\\sin\\theta, b\\cos\\theta)$ parametrization.',
      'Mention nonlinear large-amplitude pendulum period $T = 4\\sqrt{L/g}\\, K(\\sin(\\theta_0/2))$.',
    ],
    checkYourself: [
      {
        q: 'What does $4a E(e)$ reduce to when the ellipse becomes a circle ($a = b = R$, $e = 0$)?',
        a: '$E(0) = \\pi/2$, so $4R(\\pi/2) = 2\\pi R$, exact circumference of a circle!',
      },
      {
        q: 'Why can’t $K(k)$ or $E(k)$ be finished using ordinary $\\ln$ or $\\arctan$ primitives?',
        a: 'Liouville’s theorem confirms elliptic integrands admit no finite elementary antiderivatives.',
      },
    ],
  },

  'math:3:9': {
    intuition:
      'Imagine two currencies—Beta for finite-interval ratios and Gamma for exponential factorials—linked by one universal exchange rate $B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$! Multiplying $\\Gamma(m)\\Gamma(n)$ turns two separate line integrals into a single first-quadrant 2D surface integral, where switching to polar $(r, \\theta)$ splits radius ($\\Gamma(m+n)$) cleanly from angle ($B(m, n)$)!',
    definition:
      'The fundamental Beta–Gamma theorem equates $B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$ for $m > 0, n > 0$, directly yielding Wallis-type trigonometric and Dirichlet power evaluations.',
    keyResults: [
      {
        formula: '$B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$',
        condition: 'Valid for all $m > 0, n > 0$',
      },
      {
        formula: '$\\int_0^{\\pi/2} \\sin^p\\theta \\cos^q\\theta\\,d\\theta = \\frac{\\Gamma\\!\\left(\\frac{p+1}{2}\\right)\\Gamma\\!\\left(\\frac{q+1}{2}\\right)}{2\\,\\Gamma\\!\\left(\\frac{p+q+2}{2}\\right)}$',
        condition: 'Valid for $p > -1$ and $q > -1$ (works cleanly for odd, even, AND fractional exponents!)',
      },
    ],
    derivation: [
      'Put $x = u^2$ inside $\\Gamma(m)$ and $y = v^2$ inside $\\Gamma(n)$ to get $\\Gamma(m) = 2\\int_0^\\infty u^{2m-1} e^{-u^2} du$ and analogous $\\Gamma(n)$.',
      'Multiply both into first-quadrant double integral: $\\Gamma(m)\\Gamma(n) = 4\\int_0^\\infty \\int_0^\\infty u^{2m-1} v^{2n-1} e^{-(u^2+v^2)} du\\,dv$.',
      'Switch to polar $(r, \\theta)$ over $r \\in [0,\\infty), \\theta \\in [0, \\pi/2]$ with $du\\,dv = r\\,dr\\,d\\theta$: factors cleanly into $\\left[2\\int_0^\\infty r^{2(m+n)-1}e^{-r^2}dr\\right] \\cdot \\left[2\\int_0^{\\pi/2} \\sin^{2n-1}\\theta \\cos^{2m-1}\\theta\\,d\\theta\\right] = \\Gamma(m+n)\\, B(m, n)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Trig power evaluation on $[0, \\pi/2]$ including fractional powers like $\\sqrt{\\tan\\theta}$',
        method: 'Rewrite $\\sqrt{\\tan\\theta} = \\sin^{1/2}\\theta\\cos^{-1/2}\\theta$ ($p=1/2, q=-1/2$), check $p>-1, q>-1$, and apply Gamma ratio directly.',
      },
      {
        pattern: 'Half-range conversion $\\int_0^\\pi \\sin^6\\theta\\,d\\theta$ via symmetry',
        method: 'Check symmetry $\\sin(\\pi - \\theta) = \\sin\\theta$ to rewrite $2\\int_0^{\\pi/2}$ BEFORE applying formula (watch $\\cos^q\\theta$ sign parity carefully!).',
      },
    ],
    workedExample: {
      title: 'Evaluating $\\int_0^{\\pi/2} \\sin^6\\theta\\,d\\theta$ via Beta–Gamma',
      given: [
        '$I = \\int_0^{\\pi/2} \\sin^6\\theta \\cos^0\\theta\\,d\\theta$ ($p = 6,\\; q = 0$)',
      ],
      steps: [
        'Compute Gamma parameters: $\\frac{p+1}{2} = \\frac{7}{2}$, $\\frac{q+1}{2} = \\frac{1}{2}$, and $\\frac{p+q+2}{2} = 4$.',
        'Apply formula: $I = \\frac{\\Gamma(7/2)\\Gamma(1/2)}{2\\Gamma(4)}$.',
        'Reduce factorials: $\\Gamma(7/2) = \\frac{5}{2}\\cdot\\frac{3}{2}\\cdot\\frac{1}{2}\\sqrt{\\pi} = \\frac{15}{8}\\sqrt{\\pi}$, $\\Gamma(1/2) = \\sqrt{\\pi}$, $2\\Gamma(4) = 2(6) = 12$.',
        'Simplify: $I = \\frac{15\\pi / 8}{12} = \\frac{15\\pi}{96} = \\frac{5\\pi}{32}$.',
      ],
      answer: '$\\boxed{I = \\frac{5\\pi}{32} \\approx 0.4909}$',
    },
    commonMistakes: [
      {
        slip: 'Applying the $[0, \\pi/2]$ trig formula directly to limits $[0, \\pi]$ or $[0, 2\\pi]$ for odd powers of $\\cos\\theta$.',
        correction: 'On $[0, \\pi]$, odd powers of $\\cos\\theta$ flip sign over $(\\pi/2, \\pi]$ yielding zero! Always fold bounds down to $[0, \\pi/2]$ first.',
      },
    ],
    examAnswerSkeleton: [
      'State $B(m, n) = \\Gamma(m)\\Gamma(n)/\\Gamma(m+n)$ cleanly.',
      'Derive via $\\Gamma(m)\\Gamma(n)$ polar transformation ($u=r\\cos\\theta, v=r\\sin\\theta$).',
      'Apply trig power formula noting factor $2$ in denominator and $p, q > -1$ limits.',
    ],
    checkYourself: [
      {
        q: 'Evaluate $\\int_0^{\\pi/2} \\sqrt{\\tan\\theta}\\,d\\theta$.',
        a: 'Put $p=1/2, q=-1/2$: $\\frac{\\Gamma(3/4)\\Gamma(1/4)}{2\\Gamma(1)} = \\frac{\\pi}{2\\sin(\\pi/4)} = \\frac{\\pi}{\\sqrt{2}}$!',
      },
      {
        q: 'Why does $\\int_0^{\\pi/2} \\sec\\theta\\,d\\theta$ NOT converge under Beta-Gamma?',
        a: 'Here $q = -1$, violating the strict convergence threshold $q > -1$.',
      },
    ],
    beyondSyllabus: {
      label: 'Beyond syllabus: Legendre Duplication Identity',
      summary:
        'Using $B(n, n)$ symmetry and $\\sin\\theta\\cos\\theta = \\frac{1}{2}\\sin 2\\theta$ yields Legendre’s duplication relation $\\Gamma(n)\\Gamma(n + \\frac{1}{2}) = \\frac{\\sqrt{\\pi}}{2^{2n-1}}\\Gamma(2n)$, connecting consecutive integer and half-integer Gamma values effortlessly.',
    },
  },
};
