import { TopicDepth } from '@/types/syllabus';

export const MATH_UNIT2_DEPTH: Record<string, TopicDepth> = {
  'math:2:0': {
    intuition:
      'Think of hiking along an east-west ridge line across a 3D mountain range: you hold your latitude dial ($y$) frozen in concrete while walking strictly east ($x$), measuring only how steep the ridge feels along $x$! That directional slice rate is the partial derivative $\\partial f / \\partial x$. For smooth functions, taking the $x$-slope then nudging $y$ yields the exact same twist rate as doing $y$ first then $x$ ($f_{xy} = f_{yx}$).',
    definition:
      'Partial differentiation tracks how a multivariable quantity shifts when varying strictly one chosen input while freezing all remaining coordinates constant.',
    keyResults: [
      {
        formula: '$\\frac{\\partial f}{\\partial x} = \\lim_{h\\to 0}\\frac{f(x+h, y) - f(x, y)}{h}, \\quad dz = \\frac{\\partial z}{\\partial x}dx + \\frac{\\partial z}{\\partial y}dy$',
        condition: 'Mixed partials commute ($f_{xy} = f_{yx}$) whenever second partials are continuous (Schwarz/Clairaut criterion)',
      },
      {
        formula: '$\\text{Chain Rule: } \\frac{du}{dt} = \\frac{\\partial u}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial u}{\\partial y}\\frac{dy}{dt}, \\quad \\frac{dy}{dx} = -\\frac{F_x}{F_y} \\; (F(x,y)=0)$',
        condition: 'Requires $F_y \\neq 0$ for implicit differentiation',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Symmetry-shortcut proofs on symmetric expressions like $u = \\ln(x^3+y^3+z^3 - 3xyz)$',
        method: 'Differentiate once cleanly, recognize cyclic permutation symmetry in $(x, y, z)$, add $\\partial u/\\partial x + \\partial u/\\partial y + \\partial u/\\partial z$, or apply $(\\partial_x + \\partial_y + \\partial_z)^2 u$.',
      },
      {
        pattern: 'Implicit & composite multivariable chain rule',
        method: 'Draw the dependency tree ($u \\to r, s \\to x, y$) before summing branch derivative products.',
      },
    ],
    workedExample: {
      title: 'Computing Implicit Slope & Composite Derivative via Chain Rule',
      given: [
        'Implicit curve $F(x, y) = x^3 + y^3 - 6xy = 0$ at $(3, 3)$',
      ],
      steps: [
        'Verify point sits on curve: $3^3 + 3^3 - 6(3)(3) = 27 + 27 - 54 = 0$.',
        'Partial wrt $x$ (hold $y$ fixed): $F_x = 3x^2 - 6y \\implies F_x(3,3) = 27 - 18 = 9$.',
        'Partial wrt $y$ (hold $x$ fixed): $F_y = 3y^2 - 6x \\implies F_y(3,3) = 27 - 18 = 9$.',
        'Evaluate implicit slope: $\\frac{dy}{dx} = -\\frac{F_x}{F_y} = -\\frac{9}{9} = -1$.',
      ],
      answer: '$\\boxed{\\left.\\frac{dy}{dx}\\right|_{(3,3)} = -1}$',
    },
    commonMistakes: [
      {
        slip: 'Differentiating $y$ as $y\'$ when taking a pure *partial* derivative $\\partial f / \\partial x$ on $z = f(x, y)$.',
        correction: 'In $\\partial f / \\partial x$ where $x, y$ are independent coordinates, treat every $y$ strictly as a numeric constant!',
      },
    ],
    examAnswerSkeleton: [
      'Clarify which inputs act as constants during each partial differentiation.',
      'Draw variable dependency tree if applying composite chain rule.',
      'Invoke implicit formula $-F_x/F_y$ or total differential $dz$ cleanly.',
    ],
    checkYourself: [
      {
        q: 'In spherical/polar transforms $x = r\\cos\\theta$, why is $(\\partial x / \\partial r)_\\theta \\neq 1 / (\\partial r / \\partial x)_y$?',
        a: 'Because holding $\\theta$ fixed differs physically from holding $y$ fixed! Always track which variables stay constant.',
      },
      {
        q: 'What partial identity must hold for $V(x, y)$ to be harmonic?',
        a: 'Laplace’s equation: $V_{xx} + V_{yy} = 0$.',
      },
    ],
  },

  'math:2:1': {
    intuition:
      'Think about zooming a blueprint up by factor $t$: if doubling every dimension ($2x, 2y$) multiplies output area strictly by $2^2 = 4$, the function is homogeneous of degree $n = 2$. Euler discovered that radial scaling rate obeys one magical shortcut $x u_x + y u_y = n u$, letting you dodge pages of messy quotient-rule algebra—even after wrapping inside $\\sin^{-1}$ or $\\tan$!',
    definition:
      'A function $f(x, y)$ is homogeneous of degree $n$ if $f(tx, ty) = t^n f(x, y)$, guaranteeing $x f_x + y f_y = n f$ and second-order identity $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$.',
    keyResults: [
      {
        formula: '$x\\frac{\\partial f}{\\partial x} + y\\frac{\\partial f}{\\partial y} = n f, \\quad x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$',
        condition: 'Degree $n$ equals homogeneous numerator degree minus denominator degree',
      },
      {
        formula: '$\\text{Composite: If } z = \\phi(u) \\text{ is homogeneous deg } n \\implies x u_x + y u_y = n \\frac{\\phi(u)}{\\phi\'(u)} = g(u)$',
        condition: 'Then $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = g(u)[g\'(u) - 1]$',
      },
    ],
    derivation: [
      'Start with $f(tx, ty) = t^n f(x, y)$. Set $X = tx, Y = ty$ and differentiate both sides wrt scaling factor $t$.',
      'LHS chain rule gives $\\frac{\\partial f}{\\partial X}\\frac{dX}{dt} + \\frac{\\partial f}{\\partial Y}\\frac{dY}{dt} = x f_X + y f_Y$.',
      'RHS equals $n t^{n-1} f(x, y)$; evaluating at $t = 1$ yields $x f_x + y f_y = n f(x, y)$.',
      'Differentiate that first-order identity partially wrt $x$ and wrt $y$, multiply by $x$ and $y$ respectively, and add to produce $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Non-homogeneous wrapped expressions like $u = \\sin^{-1}\\!\\left(\\frac{x^3+y^3}{x+y}\\right)$',
        method: 'Unwrap first (`z = sin u`) to expose homogeneous $z(tx,ty) = t^n z(x,y)$, then apply $x u_x + y u_y = n\\frac{\\phi(u)}{\\phi\'(u)}$.',
      },
      {
        pattern: 'Computing exact $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy}$ for wrapped functions',
        method: 'Evaluate $g(u) = n \\frac{\\sin u}{\\cos u} = n\\tan u$, then apply $g(u)(g\'(u) - 1)$ instead of taking second derivatives by hand!',
      },
    ],
    workedExample: {
      title: 'Applying Extended Euler Theorem to $u = \\sin^{-1}\\!\\left(\\frac{x^3 + y^3}{x + y}\\right)$',
      given: [
        '$u = \\sin^{-1}\\!\\left(\\frac{x^3 + y^3}{x + y}\\right)$ ($x+y \\neq 0$)',
      ],
      steps: [
        'Test scaling: $u$ itself is NOT homogeneous because $\\sin^{-1}(t^2 z) \\neq t^n \\sin^{-1}(z)$.',
        'Set $z = \\sin u = \\frac{x^3 + y^3}{x + y}$: replacing $(x,y) \\to (tx, ty)$ yields $\\frac{t^3(x^3+y^3)}{t(x+y)} = t^2 z$, so $z$ is homogeneous of degree $n = 2$!',
        'Apply Euler to $z$: $x\\frac{\\partial(\\sin u)}{\\partial x} + y\\frac{\\partial(\\sin u)}{\\partial y} = 2\\sin u \\implies \\cos u (x u_x + y u_y) = 2\\sin u$.',
        'Divide by $\\cos u$: $x u_x + y u_y = 2\\tan u$, and $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = 2\\tan u (2\\sec^2 u - 1)$.',
      ],
      answer: '$\\boxed{x u_x + y u_y = 2\\tan u; \\quad x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = 2\\tan u(2\\sec^2 u - 1)}$',
    },
    commonMistakes: [
      {
        slip: 'Applying $x u_x + y u_y = n u$ directly to $u = \\ln(x^2 + y^2) / \\dots$ or $\\tan^{-1}$ without unwrapping $e^u$ / $\\tan u$ first!',
        correction: 'Only algebraic homogeneous expressions $f(tx, ty) = t^n f(x, y)$ satisfy the raw Euler equation; ALWAYS unwrap $\\sin u, \\tan u, e^u$ first.',
      },
    ],
    examAnswerSkeleton: [
      'Check homogeneity explicitly by substituting $(tx, ty)$ into unwrapped expression $z = \\phi(u)$.',
      'State degree $n$ accurately (numerator degree minus denominator degree).',
      'Apply first-order Euler on $z$, solve for $x u_x + y u_y = g(u)$, then apply $g(u)[g\'(u) - 1]$.',
    ],
    checkYourself: [
      {
        q: 'What is the degree $n$ of $z = \\frac{x^{1/2} + y^{1/2}}{x + y}$?',
        a: 'Numerator has degree $\\frac{1}{2}$, denominator has degree $1$, so $n = \\frac{1}{2} - 1 = -\\frac{1}{2}$.',
      },
      {
        q: 'What must $x u_x + y u_y$ equal if $u = \\tan^{-1}(x^2/y)$ is unwrapped to $z = \\tan u$?',
        a: 'Degree of $x^2/y$ is $n = 2 - 1 = 1$, giving $x u_x + y u_y = 1\\cdot\\frac{\\tan u}{\\sec^2 u} = \\sin u \\cos u = \\frac{1}{2}\\sin(2u)$.',
      },
    ],
  },

  'math:2:2': {
    intuition:
      'In 1-D calculus you can only walk onto $x = 0$ from left or right. On a 2-D surface $(x, y)$, a hiker can spiral in, walk straight lines $y = mx$, or glide along parabolas $y = mx^2$! Proving a limit **fails** only needs finding TWO paths arriving at different elevations; proving it **exists** demands bounding $|f(x, y) - L| < \\epsilon$ across EVERY direction simultaneously (often via polar $r \\to 0$).',
    definition:
      'A multivariable function $f(x, y)$ approaches limit $L$ at $(a, b)$ only if every possible approach curve in the domain yields $L$, is continuous if $f(a,b) = L$, and is differentiable if linear increment approximation error vanishes faster than distance $r = \\sqrt{h^2+k^2}$.',
    keyResults: [
      {
        formula: '$\\lim_{(x,y)\\to(0,0)} f(x,y) = L \\iff \\sup_{\\theta} |f(r\\cos\\theta, r\\sin\\theta) - L| \\xrightarrow{r\\to 0} 0$',
        condition: 'Existence of partial derivatives $f_x, f_y$ alone does NOT guarantee differentiability (or even continuity!)',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Disproving limit existence using path families $y = mx$ or $y = mx^2$',
        method: 'Match denominator powers (e.g., $x^2 y / (x^4 + y^2)$ requires parabolic path $y = m x^2$ so both terms scale as $x^4$ leaving $m$-dependent value $m/(1+m^2)$).',
      },
      {
        pattern: 'Proving continuity & existence via polar squeeze $|f - L| \\le C\\, r^k$',
        method: 'Substitute $x = r\\cos\\theta, y = r\\sin\\theta$ and bound trig functions using $|\\cos\\theta| \\le 1, |\\sin\\theta| \\le 1$.',
      },
    ],
    workedExample: {
      title: 'Catching Discontinuity That Tricks Straight-Line Paths ($y = m x^2$ Test)',
      given: [
        '$f(x, y) = \\frac{x^2 y}{x^4 + y^2}$ for $(x, y) \\neq (0, 0)$, and $f(0, 0) = 0$',
      ],
      steps: [
        'Test linear rays $y = m x$: $f(x, mx) = \\frac{m x^3}{x^4 + m^2 x^2} = \\frac{m x}{x^2 + m^2} \\xrightarrow{x\\to 0} 0$ for EVERY straight slope $m$!',
        'Test parabolic curves $y = m x^2$ ($x \\neq 0$): $f(x, mx^2) = \\frac{x^2(mx^2)}{x^4 + m^2 x^4} = \\frac{m}{1 + m^2}$ — depends strictly on $m$!',
        'Choosing $m = 1$ gives limit $1/2$, while $m = 0$ gives $0 \\implies \\frac{1}{2} \\neq 0$, proving limit does NOT exist (hence discontinuous at $(0,0)$).',
      ],
      answer: '$\\boxed{\\text{Limit DNE: straight lines give } 0, \\text{ yet } y = x^2 \\text{ gives } 1/2}$',
    },
    commonMistakes: [
      {
        slip: 'Declaring a limit exists merely after checking $y = 0$, $x = 0$, and $y = mx$.',
        correction: 'Checking finite path families can ONLY disprove limits; positive proof requires squeeze/polar bound independent of $\\theta$.',
      },
    ],
    examAnswerSkeleton: [
      'Explain why 2D approach allows infinitely many curves.',
      'To disprove: choose power-matched curve ($y = m x^k$) making result depend on $m$.',
      'To prove: transform to polar $(r, \\theta)$ and prove upper bound $\\to 0$ as $r \\to 0$.',
      'State strict hierarchy: Differentiable $\\implies$ Continuous $\\implies$ Partials Exist (converse fails!).',
    ],
    checkYourself: [
      {
        q: 'Can $f_x(0,0)$ and $f_y(0,0)$ both equal $0$ even when $f$ is discontinuous at $(0,0)$?',
        a: 'Yes! $f(x,y) = \\frac{xy}{x^2+y^2}$ ($0$ at origin) stays strictly $0$ along both $x$ and $y$ axes ($f_x=f_y=0$) yet gives $1/2$ along $y=x$.',
      },
      {
        q: 'For $f(x,y) = \\frac{x^3 + y^3}{x^2 + y^2}$, does $\\lim_{(x,y)\\to(0,0)} f = 0$ exist?',
        a: 'Yes! In polar form, $|f| = r|\\cos^3\\theta + \\sin^3\\theta| \\le 2r \\xrightarrow{r\\to 0} 0$ uniformly across all $\\theta$.',
      },
    ],
  },

  'math:2:3': {
    intuition:
      'Think of steering near a base camp $(a, b)$ on curved terrain: zero-order guess holds camp height $f(a,b)$, first-order draws a flat tangent roof $(h\\partial_x + k\\partial_y)f$, second-order bends that roof into a bowl or saddle with quadratic steps $(h\\partial_x + k\\partial_y)^2 f / 2!$, and the remainder term $R_n$ tells you the exact error bound when truncating.',
    definition:
      'Taylor’s theorem in two variables expands smooth $f(a+h, b+k)$ into directional polynomial terms $\\sum_{m=0}^{n-1} \\frac{1}{m!}(h\\partial_x + k\\partial_y)^m f(a, b)$ plus an exact remainder evaluated at an intermediate point $(a+\\theta h, b+\\theta k)$, $0 < \\theta < 1$.',
    keyResults: [
      {
        formula: '$f(a+h, b+k) = f(a,b) + (h f_x + k f_y) + \\frac{1}{2!}(h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}) + R_n$',
        condition: 'Lagrange remainder: $R_n = \\frac{1}{n!}(h\\partial_x + k\\partial_y)^n f(a + \\theta h,\\, b + \\theta k)$ for $0 < \\theta < 1$',
      },
    ],
    derivation: [
      'Define single-variable slice $g(t) = f(a + t h,\\, b + t k)$ for $t \\in [0, 1]$, connecting $g(0) = f(a,b)$ to $g(1) = f(a+h, b+k)$.',
      'Apply chain rule repeatedly: $g\'(t) = (h\\partial_x + k\\partial_y)f$, $g\'\'(t) = (h\\partial_x + k\\partial_y)^2 f$, etc.',
      'Expand 1-D Maclaurin theorem on $g(1)$ around $t = 0$ with 1-D Lagrange (or Cauchy) remainder at $t = \\theta \\in (0, 1)$ directly yielding the 2D series.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Expanding $f(x, y)$ in powers of $(x - a)$ and $(y - b)$',
        method: 'Evaluate partials up to total order $2$ or $3$ cleanly at $(a, b)$, put $h = x - a, k = y - b$, and assemble factorial weights.',
      },
      {
        pattern: 'Error approximation $f(1.02, 1.97)$ using quadratic expansion around $(1, 2)$',
        method: 'Compute small perturbations $h = +0.02, k = -0.03$ and sum up through degree-2 derivatives.',
      },
    ],
    workedExample: {
      title: 'Expanding $f(x, y) = x^2 y + 3y - 2$ Around $(1, -2)$',
      given: [
        '$f(x, y) = x^2 y + 3y - 2$, center $(a, b) = (1, -2)$, $h = x - 1$, $k = y + 2$',
      ],
      steps: [
        'Base value: $f(1, -2) = 1(-2) + 3(-2) - 2 = -10$.',
        'First partials: $f_x = 2xy \\implies -4$; $f_y = x^2 + 3 \\implies 4$.',
        'Second partials: $f_{xx} = 2y \\implies -4$; $f_{xy} = 2x \\implies 2$; $f_{yy} = 0$. Third partial: $f_{xxy} = 2$ (all others zero).',
        'Combine terms: $-10 - 4(x-1) + 4(y+2) + \\frac{1}{2}[-4(x-1)^2 + 4(x-1)(y+2)] + \\frac{1}{6}[3 \\cdot 2 (x-1)^2(y+2)]$, simplifying cleanly back to exact identity!',
      ],
      answer: '$\\boxed{f(x,y) = -10 - 4(x-1) + 4(y+2) - 2(x-1)^2 + 2(x-1)(y+2) + (x-1)^2(y+2)}$',
    },
    commonMistakes: [
      {
        slip: 'Omitting the factor of $2$ in the cross derivative $2 h k f_{xy}$ (from $(h + k)^2 = h^2 + 2hk + k^2$).',
        correction: 'Inside $\\frac{1}{2!}(h\\partial_x + k\\partial_y)^2 f$, expand algebraically so the middle cross term equals $h k f_{xy}$ overall.',
      },
    ],
    examAnswerSkeleton: [
      'Define $h = x - a$ and $k = y - b$ explicitly.',
      'Tabulate all partial derivatives evaluated at $(a, b)$ before plugging in.',
      'Write the full series including $\\frac{1}{n!}$ and state Lagrange vs Cauchy remainder forms.',
    ],
    checkYourself: [
      {
        q: 'In the third-order Taylor term $\\frac{1}{3!}(h\\partial_x + k\\partial_y)^3 f$, what coefficient multiplies $h^2 k f_{xxy}$?',
        a: 'Binomial weight $3$ divided by $3! = 6$, yielding $\\frac{3}{6} = \\frac{1}{2}\\, h^2 k\\, f_{xxy}$.',
      },
      {
        q: 'What distinguishes Taylor’s theorem from Maclaurin’s theorem?',
        a: 'Maclaurin is strictly the special case centered at the origin $(a, b) = (0, 0)$.',
      },
    ],
  },

  'math:2:4': {
    intuition:
      'Maclaurin’s theorem is simply Taylor’s microscope parked at $(0, 0)$! Whenever you already know $1$-D expansions ($e^t, \\sin t, \\cos t$), substituting compound arguments like $e^{x}\\cos y$ or $e^{xy}$ lets you multiply two easy 1-D polynomials together instead of differentiating dozens of cross-partials from scratch.',
    definition:
      'Maclaurin’s theorem expands an infinitely differentiable function around the origin $(0, 0)$ as a bivariate power series $\\sum_{m=0}^n \\frac{1}{m!}(x\\partial_x + y\\partial_y)^m f(0,0)$.',
    keyResults: [
      {
        formula: '$f(x,y) = f(0,0) + (x f_x + y f_y)_{(0,0)} + \\frac{1}{2!}(x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy})_{(0,0)} + \\cdots$',
        condition: 'Valid near $(0, 0)$; agrees up to all total degrees with composite 1-D series substitutions',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Maclaurin expansion of $e^x \\sin y$ or $e^{ax}\\cos(by)$ up to total degree 3',
        method: 'Evaluate $(0,0)$ partials systematically OR multiply 1-D Maclaurin expansions $e^x$ and $\\sin y$, keeping all terms with $\\deg_x + \\deg_y \\le 3$.',
      },
    ],
    workedExample: {
      title: 'Expanding $e^x \\cos y$ Up to Total Degree 3 Around $(0, 0)$',
      given: [
        '$f(x, y) = e^x \\cos y$, keeping terms with degree $\\le 3$',
      ],
      steps: [
        'Write 1-D Maclaurin slices around zero: $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\cdots$ and $\\cos y = 1 - \\frac{y^2}{2} + \\frac{y^4}{24} - \\cdots$.',
        'Multiply cleanly retaining only terms whose exponents sum to $\\le 3$: $1 \\cdot (1 - \\frac{y^2}{2}) + x(1 - \\frac{y^2}{2}) + \\frac{x^2}{2}(1) + \\frac{x^3}{6}(1)$.',
        'Cross-check degree-2 terms via partials: $f_{xx}(0,0)=1, f_{xy}(0,0)=0, f_{yy}(0,0)=-1 \\implies \\frac{1}{2}(x^2 - y^2)$, exact match!',
      ],
      answer: '$\\boxed{e^x\\cos y = 1 + x + \\frac{x^2 - y^2}{2} + \\frac{x^3 - 3xy^2}{6} + \\cdots}$',
    },
    commonMistakes: [
      {
        slip: 'Keeping $x^2 y^2$ (total degree 4) when asked to stop at 3rd degree, or dropping $x y^2$ (total degree 3!).',
        correction: 'Count *combined degree* $\\deg(x) + \\deg(y)$ rather than degree in $x$ alone.',
      },
    ],
    examAnswerSkeleton: [
      'State bivariate Maclaurin formula around $(0,0)$.',
      'Compute $(0,0)$ partials cleanly through order 2 or 3 (or multiply 1-D series cleanly).',
      'Group polynomial output neatly by homogeneous degree ($0, 1, 2, 3$).',
    ],
    checkYourself: [
      {
        q: 'In the Maclaurin series of $e^{x+y}$, what is the degree-2 homogeneous piece?',
        a: '$\\frac{1}{2!}(x+y)^2 = \\frac{x^2 + 2xy + y^2}{2}$.',
      },
      {
        q: 'Can $\\ln(x + y)$ admit a standard Maclaurin polynomial at $(0, 0)$?',
        a: 'No—$\\ln(0)$ is undefined at the origin! You must shift center to $(1, 0)$ or expand $\\ln(1 + x + y)$ instead.',
      },
    ],
  },

  'math:2:5': {
    intuition:
      'Think of hiking blindfolded across hills and mountain passes: you know you’re on flat footing whenever both north-south and east-west slopes hit zero ($f_x = 0, f_y = 0$). To tell a true summit apart from a curved mountain saddle (Pringle chip!), inspect the Hessian discriminant $D = rt - s^2$: positive $D$ means both bends curve the same way (peak if $r < 0$, valley if $r > 0$), while negative $D$ signals opposing saddle slopes.',
    definition:
      'At stationary points ($f_x = 0, f_y = 0$), the Second Derivative Test evaluates $r = f_{xx}, s = f_{xy}, t = f_{yy}$ and classifies peaks ($rt-s^2 > 0, r < 0$), valleys ($rt-s^2 > 0, r > 0$), or saddles ($rt-s^2 < 0$).',
    keyResults: [
      {
        formula: '$D = rt - s^2 \\quad (r = f_{xx},\\; s = f_{xy},\\; t = f_{yy})$',
        condition: '$D>0, r<0 \\to \\text{Max}$; $D>0, r>0 \\to \\text{Min}$; $D<0 \\to \\text{Saddle}$; $D=0 \\to \\text{Inconclusive}$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Complete stationary point hunting + classification on cubic/rational surfaces',
        method: 'Solve simultaneous equations $f_x = 0, f_y = 0$ (watch zero-product branches carefully so no roots vanish!), build $(r, s, t)$ table at every point, and compute $rt - s^2$.',
      },
    ],
    workedExample: {
      title: 'Locating & Classifying All Stationary Points of $f(x, y) = x^3 + y^3 - 12x - 3y$',
      given: [
        '$f(x, y) = x^3 + y^3 - 12x - 3y$',
      ],
      steps: [
        'Solve $f_x = 3x^2 - 12 = 0 \\implies x = \\pm 2$ and $f_y = 3y^2 - 3 = 0 \\implies y = \\pm 1$, giving four stationary pairs: $(2,1), (2,-1), (-2,1), (-2,-1)$.',
        'Second derivatives: $r = 6x$, $s = 0$, $t = 6y$, so $D = 36xy$.',
        'At $(2, 1)$: $r = 12 > 0, D = 72 > 0 \\implies$ Local Minimum ($f_{\\min} = 8+1-24-3 = -18$).',
        'At $(-2, -1)$: $r = -12 < 0, D = 72 > 0 \\implies$ Local Maximum ($f_{\\max} = +18$). At $(2,-1)$ and $(-2,1)$: $D = -72 < 0 \\implies$ Saddle points.',
      ],
      answer: '$\\boxed{\\text{Max at } (-2,-1)=18; \\; \\text{Min at } (2,1)=-18; \\; (2,-1),(-2,1) \\text{ Saddles}}$',
    },
    commonMistakes: [
      {
        slip: 'Dividing an equation like $3x(x - 2y) = 0$ by $x$ and losing all stationary points with $x = 0$!',
        correction: 'Factor cleanly instead of cancelling variables so $x = 0$ branches stay intact.',
      },
      {
        slip: 'Calling $rt - s^2 = 0$ a saddle point automatically.',
        correction: 'When $rt - s^2 = 0$, the second derivative test gives ZERO answer—check direct sign of $f(a+h, b+k) - f(a,b)$ manually (e.g., $x^4+y^4$ has a true minimum despite $D=0$!).',
      },
    ],
    examAnswerSkeleton: [
      'Solve $f_x = 0$ and $f_y = 0$ carefully listing every stationary candidate.',
      'Calculate general expressions for $r, s, t$ cleanly.',
      'Present a summary table showing $(x, y), r, s, t, rt-s^2$, Verdict, and Extremum value.',
    ],
    checkYourself: [
      {
        q: 'Can a surface with $rt - s^2 > 0$ EVER have opposite signs on $r = f_{xx}$ and $t = f_{yy}$?',
        a: 'No! Since $s^2 \\ge 0$, $rt > s^2 \\ge 0$ forces $r$ and $t$ to share identical sign.',
      },
      {
        q: 'At $(0,0)$ on $z = x^4 + y^4$, what are $r, s, t$ and what actually happens geometrically?',
        a: '$r = s = t = 0 \\implies D = 0$ (test fails), yet $x^4 + y^4 > 0$ around $(0,0)$ shows a genuine global minimum.',
      },
    ],
  },

  'math:2:6': {
    intuition:
      'Picture hiking along a fenced cliffside trail $g(x, y) = c$ trying to reach maximum altitude $f(x, y)$ without stepping off the fence: as long as altitude contours $\\nabla f$ cross your trail at an angle, keeping along the fence climbs higher! You only hit peak constrained elevation at the point where your altitude contour runs **tangent** to the fence—meaning their normals align linearly: $\\nabla f = \\lambda \\nabla g$.',
    definition:
      'Lagrange’s multiplier method locates constrained extrema of $f(x, y, z)$ along constraint $g(x, y, z) = c$ by solving $\\nabla f + \\lambda \\nabla g = \\mathbf{0}$ jointly with $g = c$.',
    keyResults: [
      {
        formula: '$F(x,y,z,\\lambda) = f(x,y,z) + \\lambda(g(x,y,z) - c); \\quad \\nabla F = \\mathbf{0}$',
        condition: 'Works cleanly for open smooth constraints where $\\nabla g \\neq \\mathbf{0}$',
      },
    ],
    derivation: [
      'Along any smooth path $\\mathbf{r}(t)$ strictly on constraint surface $g(\\mathbf{r}(t)) = c$, differentiating yields $\\nabla g \\cdot \\mathbf{r}\'(t) = 0$.',
      'At an extremum of $h(t) = f(\\mathbf{r}(t))$, $h\'(t) = \\nabla f \\cdot \\mathbf{r}\'(t) = 0$ across every tangent vector $\\mathbf{r}\'(t)$ lying inside the constraint surface.',
      'Being orthogonal to every vector perpendicular to $\\nabla g$ forces $\\nabla f$ parallel to $\\nabla g$: $\\nabla f = \\lambda \\nabla g$ (or $\\nabla(f + \\lambda g) = \\mathbf{0}$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Shortest distance from origin/point to plane or surface',
        method: 'Minimize squared distance $f = x^2 + y^2 + z^2$ (easier derivatives without square roots!) subject to surface equation $g = c$, exploit symmetry $x/g_x = y/g_y = z/g_z$.',
      },
      {
        pattern: 'Maximizing box volume $V = xyz$ given fixed surface area or $x + y + z = S$',
        method: 'Eliminate multiplier $\\lambda$ symmetrically between $F_x=0, F_y=0, F_z=0$ first before solving for $(x, y, z)$.',
      },
    ],
    workedExample: {
      title: 'Shortest Distance From Origin to Plane $x + 2y + 2z = 18$',
      given: [
        'Objective $f(x, y, z) = x^2 + y^2 + z^2$ (distance squared)',
        'Constraint $g(x, y, z) = x + 2y + 2z - 18 = 0$',
      ],
      steps: [
        'Set $\\nabla f = \\lambda \\nabla g$: $2x = \\lambda$, $2y = 2\\lambda$, $2z = 2\\lambda \\implies x = \\lambda/2, y = \\lambda, z = \\lambda$.',
        'Substitute into plane constraint: $(\\lambda/2) + 2\\lambda + 2\\lambda = \\frac{9\\lambda}{2} = 18 \\implies \\lambda = 4$.',
        'Recover closest point: $x = 2, y = 4, z = 4$; minimum squared distance $f = 2^2 + 4^2 + 4^2 = 36 \\implies d_{\\min} = 6$.',
      ],
      answer: '$\\boxed{\\text{Closest Point } = (2, 4, 4), \\quad \\text{Minimum Distance } d_{\\min} = 6\\text{ units}}$',
    },
    commonMistakes: [
      {
        slip: 'Trying to solve $\\lambda$ numerically first instead of canceling $\\lambda$ cleanly between ratios.',
        correction: 'Divide $F_x=0$ by $F_y=0$ (or solve for $\\lambda$ twice and equate) to connect $x, y, z$ rapidly.',
      },
    ],
    examAnswerSkeleton: [
      'Construct $F = f + \\lambda(g - c)$ explicitly (use $d^2$ for distance problems).',
      'Write all 3 partial equations $F_x = F_y = F_z = 0$ plus constraint $g = c$.',
      'Eliminate $\\lambda$, recover coordinates, and state physical minimum/maximum clearly.',
    ],
    checkYourself: [
      {
        q: 'If maximizing $V = x y z$ subject to open-top box area $xy + 2yz + 2zx = 108$, what shape maximizes volume?',
        a: 'Equating symmetric ratios gives square base $x = y = 6$, height $z = 3$ ($z = x/2$), giving $V_{\\max} = 108$.',
      },
      {
        q: 'Why does Lagrange’s method itself NOT distinguish minimum from maximum automatically?',
        a: 'It finds stationary points on the constraint; check context, physical bounds, or comparison points to label max vs min.',
      },
    ],
  },
};
