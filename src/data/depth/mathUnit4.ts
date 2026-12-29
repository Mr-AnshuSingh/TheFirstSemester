import { TopicDepth } from '@/types/syllabus';

export const MATH_UNIT4_DEPTH: Record<string, TopicDepth> = {
  'math:4:0': {
    intuition:
      'Think of a weather map displaying atmospheric pressure $p(x, y, z)$ at every room coordinate—just one plain number per point (`Scalar Field`). Contrast that with wind velocity (`Vector Field`), attaching an arrow with speed plus compass direction! Taking the **Gradient** $\\nabla \\phi$ builds an arrow pointing straight uphill perpendicular to constant-elevation contour surfaces.',
    definition:
      'A scalar field assigns one real number to each spatial point whereas a vector field assigns a vector; the gradient $\\nabla \\phi = \\phi_x\\mathbf{i} + \\phi_y\\mathbf{j} + \\phi_z\\mathbf{k}$ gives the normal vector of maximum ascent.',
    keyResults: [
      {
        formula: '$\\nabla \\phi = \\mathbf{i}\\frac{\\partial \\phi}{\\partial x} + \\mathbf{j}\\frac{\\partial \\phi}{\\partial y} + \\mathbf{k}\\frac{\\partial \\phi}{\\partial z}, \\quad \\hat{\\mathbf{n}} = \\frac{\\nabla \\phi}{|\\nabla \\phi|}$',
        condition: 'Evaluated at surface $\\phi(x, y, z) = c$, $\\nabla\\phi \\neq \\mathbf{0}$ stands perpendicular to the tangent plane',
        units: '$\text{units}(\phi)/\\text{m}$',
      },
      {
        formula: '$\\nabla \\mathbf{r}: r = \\sqrt{x^2+y^2+z^2} \\implies \\nabla r = \\hat{\\mathbf{r}} = \\frac{\\mathbf{r}}{r}, \\quad \\nabla(r^n) = n r^{n-2}\\mathbf{r}$',
        condition: 'Valid away from origin $r > 0$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Unit normal vector & acute angle between two intersecting level surfaces',
        method: 'Evaluate $\\nabla f$ and $\\nabla g$ at common point $P$, compute $\\cos\\theta = \\frac{\\nabla f \\cdot \\nabla g}{|\\nabla f||\\nabla g|}$ (take $|\\dots|$ for acute angle!).',
      },
      {
        pattern: 'Vector calculus identities involving $r = |\\mathbf{r}|$',
        method: 'Use $\\partial r / \\partial x = x/r$ cleanly via symmetric chain rule rather than expanding square roots.',
      },
    ],
    workedExample: {
      title: 'Computing Unit Surface Normal of $\\phi = x^2 y - y z^2$ at $(1, 2, -1)$',
      given: [
        'Scalar level surface $\\phi(x, y, z) = x^2 y - y z^2 = 0$ at $P(1, 2, -1)$',
      ],
      steps: [
        'Verify $P$ lies on surface: $1^2(2) - 2(-1)^2 = 2 - 2 = 0$.',
        'Differentiate partials: $\\phi_x = 2xy$, $\\phi_y = x^2 - z^2$, $\\phi_z = -2yz$.',
        'Evaluate at $(1, 2, -1)$: $\\nabla\\phi = (2(1)(2))\\mathbf{i} + (1 - 1)\\mathbf{j} + (-2(2)(-1))\\mathbf{k} = 4\\mathbf{i} + 0\\mathbf{j} + 4\\mathbf{k}$.',
        'Normalize magnitude $|\\nabla\\phi| = \\sqrt{4^2 + 0 + 4^2} = 4\\sqrt{2}$ to obtain unit normal $\\hat{\\mathbf{n}} = \\frac{1}{\\sqrt{2}}(\\mathbf{i} + \\mathbf{k})$.',
      ],
      answer: '$\\boxed{\\nabla\\phi = 4\\mathbf{i} + 4\\mathbf{k}, \\quad \\hat{\\mathbf{n}} = \\frac{\\mathbf{i} + \\mathbf{k}}{\\sqrt{2}}}$',
    },
    commonMistakes: [
      {
        slip: 'Leaving $\\nabla \\phi$ un-normalized when asked for a **unit** normal vector $\\hat{\\mathbf{n}}$, or forgetting $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ vector basis.',
        correction: 'Always divide by magnitude $|\\nabla\\phi|$ for unit normals; gradient converts scalar $\\phi$ into a vector.',
      },
    ],
    examAnswerSkeleton: [
      'Contrast scalar vs vector fields with physics examples (temperature vs electric/velocity field).',
      'Compute gradient $\\nabla \\phi$ symbolically, plug point coordinates, and divide by $|\\nabla\\phi|$ for $\\hat{\\mathbf{n}}$.',
      'For surface intersection angle, apply dot product cosine between normal vectors.',
    ],
    checkYourself: [
      {
        q: 'If a beetle crawls strictly along a constant-temperature curve $T(x, y) = 25^\\circ\\text{C}$, what is $\\nabla T \\cdot d\\mathbf{r}$?',
        a: 'Exactly $0$! Along level curves $dT = 0$, proving $\\nabla T$ stays strictly orthogonal to every level tangent.',
      },
      {
        q: 'Simplify $\\nabla (1/r)$ where $r = \\sqrt{x^2+y^2+z^2} > 0$.',
        a: 'Using $\\nabla(r^{-1}) = (-1)r^{-3}\\mathbf{r} = -\\frac{\\mathbf{r}}{r^3}$.',
      },
    ],
  },

  'math:4:1': {
    intuition:
      'Think of dropping two tiny diagnostics into flowing river water: **Divergence** ($\nabla \\cdot \\mathbf{F}$) measures whether an imaginary tiny balloon placed there inflates (positive source, water spreading out) or collapses (negative sink); **Curl** ($\nabla \\times \\mathbf{F}$) checks whether a miniature paddle wheel starts spinning! Zero divergence means incompressible flow; zero curl means irrotational conservative force.',
    definition:
      'Divergence $\\nabla \\cdot \\mathbf{F}$ captures volumetric outflow flux intensity locally at each point, while curl $\\nabla \\times \\mathbf{F}$ measures surface-normalized circulation density.',
    keyResults: [
      {
        formula: '$\\nabla \\cdot \\mathbf{F} = \\frac{\\partial F_1}{\\partial x} + \\frac{\\partial F_2}{\\partial y} + \\frac{\\partial F_3}{\\partial z} = 0 \\iff \\text{Solenoidal (Source-free)}$',
        condition: 'Divergence accepts a vector field and outputs a **scalar**',
        units: '$\text{units}(F)/\\text{m}$',
      },
      {
        formula: '$\\nabla \\times \\mathbf{F} = \\mathbf{0} \\iff \\text{Irrotational (Conservative: } \\mathbf{F} = \\nabla\\phi\\text{)}$',
        condition: 'Universal zero identities: $\\nabla\\cdot(\\nabla\\times\\mathbf{F}) = 0$ and $\\nabla\\times(\\nabla\\phi) = \\mathbf{0}$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Determining constant $a$ so $\\mathbf{F}$ becomes solenoidal or irrotational',
        method: 'Set $\\nabla\\cdot\\mathbf{F} = 0$ (or equate each component of $\\nabla\\times\\mathbf{F}$ to zero) and solve for unknown coefficient.',
      },
      {
        pattern: 'Finding scalar potential $\\phi$ when $\\nabla\\times\\mathbf{F} = \\mathbf{0}$',
        method: 'Integrate $F_1\\,dx$, $F_2\\,dy$, $F_3\\,dz$ respectively and merge non-duplicated additive functions cleanly.',
      },
    ],
    workedExample: {
      title: 'Computing Divergence, Curl & Zero-Identity Check for $\\mathbf{F} = (x^2 y,\\; y^2 z,\\; z^2 x)$',
      given: [
        '$\\mathbf{F} = x^2 y\\,\\mathbf{i} + y^2 z\\,\\mathbf{j} + z^2 x\\,\\mathbf{k}$ at $(1, 1, 1)$',
      ],
      steps: [
        'Divergence: $\\nabla\\cdot\\mathbf{F} = \\frac{\\partial(x^2 y)}{\\partial x} + \\frac{\\partial(y^2 z)}{\\partial y} + \\frac{\\partial(z^2 x)}{\\partial z} = 2xy + 2yz + 2zx$. At $(1,1,1)$: $2 + 2 + 2 = 6$.',
        'Curl components: $i$-term $= \\partial_y(z^2 x) - \\partial_z(y^2 z) = -y^2$; $j$-term $= \\partial_z(x^2 y) - \\partial_x(z^2 x) = -z^2$; $k$-term $= \\partial_x(y^2 z) - \\partial_y(x^2 y) = -x^2$.',
        'Verify identity: $\\nabla\\cdot(\\nabla\\times\\mathbf{F}) = \\partial_x(-y^2) + \\partial_y(-z^2) + \\partial_z(-x^2) = 0 + 0 + 0 = 0$!',
      ],
      answer: '$\\boxed{\\nabla\\cdot\\mathbf{F}|_{(1,1,1)} = 6, \\quad \\nabla\\times\\mathbf{F} = (-y^2, -z^2, -x^2) \\implies (-1, -1, -1)}$',
    },
    commonMistakes: [
      {
        slip: 'Dropping the minus sign on the $\\mathbf{j}$ cofactor inside the $3\\times 3$ determinant for $\\nabla\\times\\mathbf{F}$.',
        correction: 'In the $\\mathbf{j}$ component write explicitly $(\\frac{\\partial F_1}{\\partial z} - \\frac{\\partial F_3}{\\partial x})\\mathbf{j}$ (reversed order of cross subtraction!).',
      },
    ],
    examAnswerSkeleton: [
      'Give precise definitions + physical fluid meanings (expansion/source vs paddle-wheel spin).',
      'State Solenoidal ($\\nabla\\cdot\\mathbf{F}=0$) and Irrotational ($\\nabla\\times\\mathbf{F}=\\mathbf{0}$) conditions.',
      'Evaluate determinant accurately and state scalar potential existence when curl vanishes.',
    ],
    checkYourself: [
      {
        q: 'Can $\\nabla\\times(\\nabla\\cdot\\mathbf{F})$ even be written meaningfully?',
        a: 'No! $\\nabla\\cdot\\mathbf{F}$ is a *scalar*, whereas curl operator $\\nabla\\times$ acts strictly on a 3D *vector*!',
      },
      {
        q: 'Is central gravitational field $\\mathbf{r}/r^3$ irrotational away from $r=0$?',
        a: 'Yes! Because $\\mathbf{r}/r^3 = -\\nabla(1/r)$, its curl vanishes identically everywhere $r > 0$.',
      },
    ],
  },

  'math:4:2': {
    intuition:
      'Think of hiking up a mountainside at point $P$: straight up along $\\nabla \\phi$ climbs at maximum steepness $|\\nabla \\phi|$, whereas heading diagonally in compass direction $\\hat{\\mathbf{u}}$ captures only the cosine projection $\\nabla\\phi \\cdot \\hat{\\mathbf{u}}$! Meanwhile, flattening out perpendicular to $\\nabla \\phi$ traces the surface tangent plane.',
    definition:
      'The directional derivative $D_{\\hat{\\mathbf{u}}}\\phi = \\nabla\\phi \\cdot \\hat{\\mathbf{u}}$ gives the rate of change of scalar field $\\phi$ per unit distance along unit direction $\\hat{\\mathbf{u}}$, while the tangent plane satisfies $\\nabla\\phi(P)\\cdot(\\mathbf{r} - \\mathbf{r}_0) = 0$.',
    keyResults: [
      {
        formula: '$D_{\\hat{\\mathbf{u}}}\\phi = \\nabla\\phi \\cdot \\frac{\\mathbf{v}}{|\\mathbf{v}|}, \\quad \\max D\\phi = |\\nabla\\phi| \\text{ along } \\frac{\\nabla\\phi}{|\\nabla\\phi|}$',
        condition: 'Must normalize direction vector $\\mathbf{v}$ into unit vector $\\hat{\\mathbf{u}} = \\mathbf{v}/|\\mathbf{v}|$ first',
      },
      {
        formula: '$\\phi_x(P)(x - x_0) + \\phi_y(P)(y - y_0) + \\phi_z(P)(z - z_0) = 0$',
        condition: 'Tangent plane at $P(x_0, y_0, z_0)$ on $\\phi(x,y,z) = c$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Directional derivative along an un-normalized vector $\\mathbf{v}$ or toward another point $Q$',
        method: 'Build vector $\\mathbf{v} = \\vec{PQ}$ if targeting point $Q$, normalize $\\hat{\\mathbf{u}} = \\mathbf{v}/|\\mathbf{v}|$, compute $\\nabla\\phi(P)$, and dot.',
      },
      {
        pattern: 'Tangent plane and symmetric normal line equations at surface point $P$',
        method: 'Plug gradient components $(a, b, c) = \\nabla\\phi(P)$ into plane $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$ and line $\\frac{x-x_0}{a} = \\frac{y-y_0}{b} = \\frac{z-z_0}{c}$.',
      },
    ],
    workedExample: {
      title: 'Directional Derivative Along $\\mathbf{v}=(2,1,-2)$ & Surface Tangent Plane',
      given: [
        'Part A: Directional derivative of $\\psi = x y z$ at $(1, 2, 3)$ toward $\\mathbf{v} = 2\\mathbf{i} + \\mathbf{j} - 2\\mathbf{k}$',
        'Part B: Tangent plane to $x^2 + y^2 - z = 4$ at $(2, 1, 1)$',
      ],
      steps: [
        'Part A: $\\nabla\\psi = (yz, xz, xy) \\implies \\nabla\\psi(1,2,3) = (6, 3, 2)$. Unit vector: $|\\mathbf{v}| = \\sqrt{4+1+4} = 3 \\implies \\hat{\\mathbf{u}} = \\frac{1}{3}(2, 1, -2)$. Dot product $= \\frac{6(2) + 3(1) + 2(-2)}{3} = \\frac{11}{3}$.',
        'Part B: Let $\\phi = x^2 + y^2 - z = 4$. Gradient at $(2,1,1)$: $\\nabla\\phi = (2x, 2y, -1)|_{(2,1,1)} = (4, 2, -1)$. Tangent plane: $4(x-2) + 2(y-1) - 1(z-1) = 0 \\implies 4x + 2y - z = 9$.',
      ],
      answer: '$\\boxed{D_{\\hat{u}}\\psi = \\frac{11}{3}; \\quad \\text{Tangent Plane: } 4x + 2y - z = 9}$',
    },
    commonMistakes: [
      {
        slip: 'Dotting $\\nabla\\phi$ directly with un-normalized $\\mathbf{v}$ and getting $11$ instead of $\\frac{11}{3}$!',
        correction: 'Directional derivative ALWAYS requires dividing by $|\\mathbf{v}|$ because rate of change is *per unit length*.',
      },
    ],
    examAnswerSkeleton: [
      'Compute $\\nabla\\phi$ at specified point $P$.',
      'Divide direction vector by magnitude to isolate $\\hat{\\mathbf{u}}$ explicitly.',
      'Dot $\\nabla\\phi(P)\\cdot\\hat{\\mathbf{u}}$ (and state $|\\nabla\\phi|$ as peak ascent rate).',
    ],
    checkYourself: [
      {
        q: 'In what direction is the rate of temperature drop fastest at point $P$?',
        a: 'Directly opposite the gradient, along $-\\frac{\\nabla T}{|\\nabla T|}$, at rate $-|\\nabla T|$.',
      },
      {
        q: 'For Part A above, what is the maximum possible directional derivative of $\\psi = x y z$ at $(1, 2, 3)$?',
        a: '$|\\nabla\\psi(1,2,3)| = \\sqrt{6^2 + 3^2 + 2^2} = \\sqrt{49} = 7$.',
      },
    ],
  },

  'math:4:3': {
    intuition:
      'Line, surface, and volume integrals scale work across geometry: dragging a cart along curved track $C$ adds $\\mathbf{F}\\cdot d\\mathbf{r}$ (**Line Integral** / Circulation); catching raindrops across tilted roof $S$ integrates $\\mathbf{F}\\cdot \\hat{\\mathbf{n}}\\,dS$ (**Surface Flux**); weighing total charge or mass inside solid $V$ integrates scalar $\\rho\\,dV$ (**Volume Integral**). When $\\mathbf{F} = \\nabla\\phi$, track work ignores bends completely and only compares endpoint potentials!',
    definition:
      'Vector line, surface, and volume integrals extend scalar definite integration onto 1D curves ($\int_C \\mathbf{F}\\cdot d\\mathbf{r}$), 2D oriented surfaces ($\iint_S \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS$), and 3D regions ($\iiint_V \\rho\\,dV$).',
    keyResults: [
      {
        formula: '$W = \\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_{t_1}^{t_2} \\mathbf{F}(\\mathbf{r}(t))\\cdot \\mathbf{r}\'(t)\\,dt; \\quad \\Phi = \\iint_S \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iint_R (\\mathbf{F}\\cdot\\hat{\\mathbf{n}}) \\frac{dx\\,dy}{|\\hat{\\mathbf{n}}\\cdot\\hat{\\mathbf{k}}|}$',
        condition: 'If $\\nabla\\times\\mathbf{F}=\\mathbf{0}$ on simply connected domain, line integral $\\int_A^B \\mathbf{F}\\cdot d\\mathbf{r} = \\phi(B) - \\phi(A)$ (path independent!)',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Line integral evaluation along piecewise segments vs smooth parabola/helix',
        method: 'Parametrize curve cleanly ($x=t, y=t^2$ or circle $(R\\cos\\theta, R\\sin\\theta)$) and convert $dx, dy, dz$ entirely into $dt$.',
      },
      {
        pattern: 'Surface flux projection onto $xy$, $yz$, or $zx$ coordinate planes',
        method: 'Find unit surface normal $\\hat{\\mathbf{n}} = \\nabla S / |\\nabla S|$, check projection $|\\hat{\\mathbf{n}}\\cdot\\hat{\\mathbf{k}}| > 0$, replace $dS = \\frac{dx\\,dy}{|\\hat{\\mathbf{n}}\\cdot\\hat{\\mathbf{k}}|}$.',
      },
    ],
    workedExample: {
      title: 'Line Work Along Straight Line vs Parabolic Curve for Non-Conservative Force',
      given: [
        'Force $\\mathbf{F} = (y, x^2, 0)$ from $(0,0,0)$ to $(2,4,0)$ along $C$: $y = x^2, z=0$',
      ],
      steps: [
        'Parametrize curve $C$: set $x = t \\implies y = t^2$ with $dx = dt, dy = 2t\\,dt$ for $0 \\le t \\le 2$.',
        'Substitute into $\\mathbf{F}\\cdot d\\mathbf{r} = y\\,dx + x^2\\,dy$: $(t^2)\\,dt + (t^2)(2t\\,dt) = (t^2 + 2t^3)\\,dt$.',
        'Integrate from $0$ to $2$: $\\left[\\frac{t^3}{3} + \\frac{t^4}{2}\\right]_0^2 = \\frac{8}{3} + 8 = \\frac{32}{3}$.',
      ],
      answer: '$\\boxed{W = \\frac{32}{3} \\approx 10.67\\text{ units}}$',
    },
    commonMistakes: [
      {
        slip: 'Replacing $dS$ directly by $dx\\,dy$ on slanted planes or cylinders without dividing by projection cosine $|\\hat{\\mathbf{n}}\\cdot\\hat{\\mathbf{k}}|$.',
        correction: 'On any tilted surface, $dS = \\frac{dx\\,dy}{|\\hat{\\mathbf{n}}\\cdot\\hat{\\mathbf{k}}|}$, canceling $|\\nabla S|$ cleanly!',
      },
    ],
    examAnswerSkeleton: [
      'Parametrize $C$ completely in single variable $t$ for line work.',
      'For surface flux, state $\\hat{\\mathbf{n}}$ and $dS$ projection onto whichever coordinate plane avoids division by zero.',
      'Check curl first when testing whether work is path-independent.',
    ],
    checkYourself: [
      {
        q: 'If a vertical cylindrical wall $x^2 + y^2 = 4$ has $\\hat{\\mathbf{n}} \\cdot \\hat{\\mathbf{k}} = 0$, which plane CANNOT project $dS$ cleanly?',
        a: 'The $xy$-plane fails ($0$ denominator!); project onto $yz$- or $zx$-plane or parametrize $(2\\cos\\theta, 2\\sin\\theta, z)$ with $dS = 2\\,d\\theta\\,dz$!',
      },
      {
        q: 'What is $\\oint_C \\nabla\\phi \\cdot d\\mathbf{r}$ around any smooth closed loop $C$?',
        a: 'Always $0$, because start and end points match cleanly ($\phi(A) - \phi(A) = 0$).',
      },
    ],
  },

  'math:4:4': {
    intuition:
      'Imagine sweeping a broom once counterclockwise around the fence of a rectangular courtyard $R$ and totaling sideways push $\\oint (M\\,dx + N\\,dy)$: Green’s theorem proves that walking the outside perimeter adds up identically to summing all microscopic swirling eddies $(\\frac{\\partial N}{\\partial x} - \\frac{\\partial M}{\\partial y})$ packed across the courtyard interior because internal edge pushes cancel in pairs!',
    definition:
      'Green’s theorem equates the counterclockwise closed-loop line integral of $(M, N)$ around piecewise smooth plane boundary $C$ to the double integral of scalar 2D curl $(\\frac{\\partial N}{\\partial x} - \\frac{\\partial M}{\\partial y})$ over enclosed region $R$.',
    keyResults: [
      {
        formula: '$\\oint_C (M\\,dx + N\\,dy) = \\iint_R \\left(\\frac{\\partial N}{\\partial x} - \\frac{\\partial M}{\\partial y}\\right) dx\\,dy$',
        condition: '$C$ must be simple, closed, positively oriented (counterclockwise: interior $R$ stays on your left!), $M, N$ $C^1$ smooth across $R$',
      },
      {
        formula: '$\\text{Area}(R) = \\frac{1}{2}\\oint_C (x\\,dy - y\\,dx)$',
        condition: 'Follows directly by picking $M = -y/2, N = x/2$ so $N_x - M_y = 1$',
      },
    ],
    derivation: [
      'Split simple convex region $R$ horizontally $a \\le x \\le b, y_1(x) \\le y \\le y_2(x)$.',
      'Integrate $-\\iint_R \\frac{\\partial M}{\\partial y}\\,dy\\,dx = -\\int_a^b [M(x, y_2(x)) - M(x, y_1(x))]\\,dx = \\int_a^b M(x,y_1)\\,dx + \\int_b^a M(x,y_2)\\,dx = \\oint_C M\\,dx$.',
      'Similarly slice $R$ horizontally along $x_1(y) \\le x \\le x_2(y)$ to verify $\\iint_R \\frac{\\partial N}{\\partial x}\\,dx\\,dy = \\oint_C N\\,dy$, and add both equations cleanly.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verification of Green’s theorem (computing BOTH sides around rectangle/triangle/circle)',
        method: 'Evaluate $\\oint_C$ segment by segment in strict counterclockwise order; independently compute $\\iint_R (N_x - M_y)\\,dA$ and confirm numerical equality.',
      },
      {
        pattern: 'Direct evaluation shortcut replacing ugly loop integrals with one clean area integral',
        method: 'When $C$ has 3–4 piecewise corners and $N_x - M_y$ simplifies nicely, evaluate the RHS $\\iint_R$ directly instead.',
      },
    ],
    workedExample: {
      title: 'Verifying Green’s Theorem for $\\oint_C [(x^2 - y^2)dx + 2xy\\,dy]$ Around Square $[0, 2]\\times[0, 2]$',
      given: [
        '$M = x^2 - y^2$, $N = 2xy$; counterclockwise square $C$ spanning $(0,0) \\to (2,0) \\to (2,2) \\to (0,2) \\to (0,0)$',
      ],
      steps: [
        'LHS Line Integral: Edge 1 ($y=0, x: 0\\to 2$): $\\int_0^2 x^2\\,dx = \\frac{8}{3}$. Edge 2 ($x=2, y: 0\\to 2$): $\\int_0^2 4y\\,dy = 8$.',
        'Edge 3 ($y=2, x: 2\\to 0$): $\\int_2^0 (x^2 - 4)\\,dx = -\\left(\\frac{8}{3} - 8\\right) = \\frac{16}{3}$. Edge 4 ($x=0$): $0$. Total LHS $= \\frac{8}{3} + 8 + \\frac{16}{3} = 16$.',
        'RHS Double Integral: $\\frac{\\partial N}{\\partial x} - \\frac{\\partial M}{\\partial y} = 2y - (-2y) = 4y$. Integrate $\\int_0^2 \\int_0^2 4y\\,dx\\,dy = 2 \\cdot [2y^2]_0^2 = 16$.',
        'Compare: $\\text{LHS} = 16 = \\text{RHS}$.',
      ],
      answer: '$\\boxed{\\text{LHS} = 16 = \\text{RHS} \\; (\\text{Green’s Theorem Verified})}$',
    },
    commonMistakes: [
      {
        slip: 'Swapping $N_x - M_y$ into $\\partial M/\\partial x - \\partial N/\\partial y$ (losing sign and crossing components!).',
        correction: 'Keep exact cross order: $N_x - M_y$ (right component wrt $x$ minus left component wrt $y$).',
      },
      {
        slip: 'Walking clockwise along Edge 3 ($x: 0 \\to 2$ instead of $2 \\to 0$), inverting boundary sign.',
        correction: 'Trace every corner arrow around the square counterclockwise so limits run $2 \\to 0$ on the top edge!',
      },
    ],
    examAnswerSkeleton: [
      'State Green’s theorem cleanly with orientation rule.',
      'For Verification: compute LHS segment-by-segment in numbered order (`C₁ + C₂ + C₃ + C₄`).',
      'Compute RHS double integral independently and conclude `"LHS = RHS, verified."`',
    ],
    checkYourself: [
      {
        q: 'If $\\oint_C (M\\,dx + N\\,dy)$ yields $0$ around EVERY loop, what must hold inside $R$?',
        a: '$\\frac{\\partial N}{\\partial x} = \\frac{\\partial M}{\\partial y}$ everywhere, meaning $(M, N)$ is an exact conservative gradient field.',
      },
      {
        q: 'Use Green’s area formula to check why a circle $(R\\cos t, R\\sin t)$ yields $\\pi R^2$.',
        a: '$\\frac{1}{2}\\int_0^{2\\pi} (R^2\\cos^2 t + R^2\\sin^2 t)\\,dt = \\frac{1}{2}(2\\pi R^2) = \\pi R^2$.',
      },
    ],
  },

  'math:4:5': {
    intuition:
      'Think of stretching an elastic soap bubble hemisphere over a circular wire loop $C$ in 3D space: Stokes’ theorem extends Green’s 2D flat rule to curved 3D tents, proving that circulating around wire rim $C$ equals total magnetic/fluid curl $\\nabla\\times\\mathbf{F}$ poking out through the curved soap film $S$! Even better, EVERY curved tent sharing rim $C$ catches the exact same flux of $\\nabla\\times\\mathbf{F}$!',
    definition:
      'Stokes’ theorem relates the closed 3D boundary circulation $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$ along rim $C$ to the outward surface flux $\\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\hat{\\mathbf{n}}\\,dS$ across any open smooth oriented surface $S$ bounded by $C$.',
    keyResults: [
      {
        formula: '$\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F})\\cdot \\hat{\\mathbf{n}}\\, dS$',
        condition: 'Orientation follows Right-Hand Rule: fingers curl along boundary $C$, right thumb points along surface unit normal $\\hat{\\mathbf{n}}$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Verifying Stokes’ theorem over curved hemisphere/paraboloid OR planar rectangle in 3D',
        method: 'Evaluate rim $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$ (right-hand counterclockwise), evaluate $\\nabla\\times\\mathbf{F}$, project onto $\\hat{\\mathbf{n}}$, integrate over $S$, and equate both answers.',
      },
    ],
    workedExample: {
      title: 'Verifying Stokes’ Theorem Over Hemisphere $x^2+y^2+z^2=9, z \\ge 0$',
      given: [
        '$\\mathbf{F} = y\\mathbf{i} - x\\mathbf{j} + z\\mathbf{k}$ over upper hemisphere $S$ ($z \\ge 0$), rim $C$: circle $x^2+y^2=9$ in $z=0$ plane',
      ],
      steps: [
        'LHS Line Integral around $C$: parametrize $(3\\cos\\theta, 3\\sin\\theta, 0)$ with $0 \\le \\theta \\le 2\\pi$; $d\\mathbf{r} = (-3\\sin\\theta, 3\\cos\\theta, 0)d\\theta$.',
        '$\\mathbf{F}\\cdot d\\mathbf{r} = (3\\sin\\theta)(-3\\sin\\theta) + (-3\\cos\\theta)(3\\cos\\theta) = -9(\\sin^2\\theta + \\cos^2\\theta)\\,d\\theta = -9\\,d\\theta \\implies \\int_0^{2\\pi} -9\\,d\\theta = -18\\pi$.',
        'RHS Surface Curl Integral: compute $\\nabla\\times\\mathbf{F} = (0, 0, -1 - 1) = -2\\mathbf{k}$.',
        'By divergence-free surface independence (or projecting curved cap $dS$ down onto flat disk $x^2+y^2\\le 9$ where $\\hat{\\mathbf{k}}\\cdot\\hat{\\mathbf{n}}\\,dS = dx\\,dy$): $\\iint_S (-2\\mathbf{k})\\cdot\\hat{\\mathbf{n}}\\,dS = -2 \\times \\text{Area}(\\text{disk } R=3) = -2(9\\pi) = -18\\pi$.',
      ],
      answer: '$\\boxed{\\text{LHS} = -18\\pi = \\text{RHS} \\; (\\text{Stokes’ Theorem Verified})}$',
    },
    commonMistakes: [
      {
        slip: 'Picking inward $-\hat{\\mathbf{n}}$ while walking boundary $C$ counterclockwise, producing opposite $+18\\pi$ vs $-18\\pi$ signs!',
        correction: 'Check Right-Hand Rule: counterclockwise loop in $xy$-plane pairs strictly with upward $+\\hat{\\mathbf{n}}$ ($\\hat{\\mathbf{n}}\\cdot\\hat{\\mathbf{k}} > 0$).',
      },
    ],
    examAnswerSkeleton: [
      'State Stokes’ formula and Right-Hand Rule orientation convention.',
      'Evaluate rim integral $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$ cleanly.',
      'Compute $\\nabla\\times\\mathbf{F}$, project surface flux onto flat rim plane when open, and verify match.',
    ],
    checkYourself: [
      {
        q: 'Why does Stokes’ theorem give $0$ whenever $S$ is a *closed* surface like a whole sphere?',
        a: 'A closed sphere has NO boundary curve $C$, so the line integral vanishes identically: $\\oiint (\\nabla\\times\\mathbf{F})\\cdot\\hat{\\mathbf{n}}\\,dS = 0$!',
      },
      {
        q: 'If a surface sits strictly in the $yz$-plane ($x=0$), what vector is $\\hat{\\mathbf{n}}$?',
        a: 'Either $+\\mathbf{i}$ or $-\\mathbf{i}$ depending on loop direction.',
      },
    ],
  },

  'math:4:6': {
    intuition:
      'Think of measuring water bursting out across all six walls of a leaky wooden crate submerged in a stream: Gauss’s Divergence theorem guarantees that total water escaping outward through the outer skin $\\oiint_S \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS$ MUST match adding up every tiny internal spring ($\nabla\\cdot\\mathbf{F}$) bubbling inside the box volume $\\iiint_V$! Converting 6 messy face integrals into one clean triple box integral saves huge exam time.',
    definition:
      'Gauss’s divergence theorem equates outward vector surface flux $\\oiint_S \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS$ across closed boundary $S$ to volume integral $\\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV$ over enclosed solid $V$.',
    keyResults: [
      {
        formula: '$\\oiint_S \\mathbf{F}\\cdot \\hat{\\mathbf{n}}\\,dS = \\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV$',
        condition: '$S$ must be a **closed** piecewise smooth surface enclosing bounded 3D volume $V$ with outward normal $\\hat{\\mathbf{n}}$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Verification over rectangular box/cube $[0,a]\\times[0,b]\\times[0,c]$ (6 faces vs 1 volume integral)',
        method: 'Evaluate all 6 outward normals ($\\pm\\mathbf{i}, \\pm\\mathbf{j}, \\pm\\mathbf{k}$) carefully summing fluxes; evaluate $\\iiint (\\nabla\\cdot\\mathbf{F})\\,dx\\,dy\\,dz$ independently.',
      },
      {
        pattern: 'Flux over cylinder or closed hemisphere with flat base',
        method: 'Do NOT apply Gauss unless bottom cap $z=0$ is included! Include bottom cap if missing, then subtract flat-cap flux or compute triple volume integral directly.',
      },
    ],
    workedExample: {
      title: 'Verifying Gauss Divergence Theorem for $\\mathbf{F} = (x^2, y^2, z^2)$ Over Cube $[0, 2]^3$',
      given: [
        'Cube $V = [0, 2]^3$ ($6$ outer walls), $\\mathbf{F} = x^2\\mathbf{i} + y^2\\mathbf{j} + z^2\\mathbf{k}$',
      ],
      steps: [
        'LHS 6 Faces: Three faces at coordinate planes ($x=0, y=0, z=0$) have field component equal to $0$ on the face, contributing $0 + 0 + 0 = 0$.',
        'At $x = 2$ ($\\hat{\\mathbf{n}} = +\\mathbf{i}$): flux $= \\int_0^2\\int_0^2 (2^2)\\,dy\\,dz = 4 \\times 4 = 16$. By exact symmetry, $y = 2$ adds $16$ and $z = 2$ adds $16$. Total LHS $= 16 + 16 + 16 = 48$.',
        'RHS Volume Integral: $\\nabla\\cdot\\mathbf{F} = 2x + 2y + 2z$. Integrate over $[0,2]^3$: $\\int_0^2\\int_0^2\\int_0^2 2(x+y+z)\\,dz\\,dy\\,dx = 2 \\times [\\frac{x^2}{2}\\cdot 4 + 4\\cdot\\frac{y^2}{2} + 4\\cdot\\frac{z^2}{2}]_0^2 = 2(8 + 8 + 8) = 48$.',
      ],
      answer: '$\\boxed{\\text{LHS Surface Flux} = 48 = \\text{RHS Volume Divergence}}$',
    },
    commonMistakes: [
      {
        slip: 'Applying Gauss Divergence theorem directly to an **open** bowl like hemisphere $x^2+y^2+z^2=a^2, z\\ge 0$ without adding the flat base disk!',
        correction: 'Gauss requires a watertight CLOSED volume; for an open shell, close it with base $z=0$ inside triple integral and subtract base disk flux $\\iint_{\\text{base}} \\mathbf{F}\\cdot(-\\mathbf{k})\\,dA$.',
      },
      {
        slip: 'Using inward normal $+\\mathbf{i}$ at $x=0$ instead of outward normal $-\\mathbf{i}$.',
        correction: 'Outward normal on lower boundary faces ($x=0, y=0, z=0$) always points negatively ($-\\mathbf{i}, -\\mathbf{j}, -\\mathbf{k}$).',
      },
    ],
    examAnswerSkeleton: [
      'State Gauss’s formula and closed-surface + outward-normal prerequisites.',
      'For Verification on cube: tabulate all 6 faces with exact outward normals clearly.',
      'Compute $\\nabla\\cdot\\mathbf{F}$ and evaluate $\\iiint_V$ matching scalar flux.',
    ],
    checkYourself: [
      {
        q: 'Evaluate $\\oiint_S \\mathbf{r} \\cdot \\hat{\\mathbf{n}}\\, dS$ over any closed sphere of volume $V$.',
        a: 'Since $\\nabla\\cdot\\mathbf{r} = 1 + 1 + 1 = 3$, Gauss gives $\\iiint_V 3\\,dV = 3V = 4\\pi R^3$ immediately!',
      },
      {
        q: 'If a cylinder has no bottom or top lids included, can you integrate $\\nabla\\cdot\\mathbf{F}$ alone over its volume to get lateral wall flux?',
        a: 'Only after explicitly subtracting top and bottom lid fluxes from the closed triple-integral result!',
      },
    ],
  },
};
