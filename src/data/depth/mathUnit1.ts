import { TopicDepth } from '@/types/syllabus';

export const MATH_UNIT1_DEPTH: Record<string, TopicDepth> = {
  'math:1:0': {
    intuition:
      'Imagine tracking a rocket: its altitude is $y$, speedometer checks $y\'$, accelerometer feels $y\'\'$, and engine-throttle jolt measures $y\'\'\'$. When you differentiate standard algebraic fractions or exponential-sine oscillations fifty times in a row, differentiating step-by-step explodes into clutter. Successive differentiation extracts one closed-form $n$-th derivative recipe by factoring coefficients or splitting rational expressions via partial fractions first.',
    definition:
      'Successive differentiation computes the $n$-th order derivative $y^{(n)} = d^n y / dx^n$ systematically using algebraic partial-fraction decomposition and trigonometric shift identities.',
    keyResults: [
      {
        formula: '$y = (ax+b)^m \\implies y^{(n)} = m(m-1)\\cdots(m-n+1)a^n (ax+b)^{m-n}$',
        condition: 'When $m = -1$: $\\frac{d^n}{dx^n}(ax+b)^{-1} = (-1)^n n!\\, a^n (ax+b)^{-(n+1)}$',
      },
      {
        formula: '$y = e^{ax}\\cos(bx+c) \\implies y^{(n)} = (a^2+b^2)^{n/2} e^{ax}\\cos\\!\\left(bx+c + n\\arctan\\frac{b}{a}\\right)$',
        condition: 'Use $\\arctan(b/a)$ inside correct quadrant ($a>0$ primary angle)',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Rational polynomials $\\frac{P(x)}{Q(x)}$ differentiated $n$ times',
        method: 'Perform long division if $\\deg P \\ge \\deg Q$, factor denominator into linear terms (or complex roots), split via partial fractions, and apply the $(-1)^n n!$ formula term-by-term.',
      },
      {
        pattern: 'Exponential damped sine/cosine $e^{ax}\\sin(bx+c)$',
        method: 'Substitute polar modulus $r = \\sqrt{a^2+b^2}$ and phase $\\phi = \\arctan(b/a)$ so each derivative adds factor $r$ and shifts phase by $+\\phi$.',
      },
      {
        pattern: 'Product of trig powers like $\\sin^3 x \\cos 2x$',
        method: 'Linearize trig powers into sums of single $\\sin(kx)$ or $\\cos(kx)$ terms before taking the $n$-th derivative.',
      },
    ],
    workedExample: {
      title: 'Second Derivative Verification of Polar Shift Formula for $y = e^{2x}\\cos(3x)$',
      given: [
        'Function $y = e^{2x}\\cos(3x)$ with $a = 2, b = 3, c = 0$',
        'Order $n = 2$',
      ],
      steps: [
        'Compute amplitude factor $r^2 = a^2 + b^2 = 2^2 + 3^2 = 13$, with $\\cos\\phi = 2/\\sqrt{13}$ and $\\sin\\phi = 3/\\sqrt{13}$.',
        'Apply $y^{(2)} = 13\\, e^{2x} \\cos(3x + 2\\phi)$: double-angle identities give $\\cos 2\\phi = \\frac{4-9}{13} = -\\frac{5}{13}$ and $\\sin 2\\phi = \\frac{12}{13}$.',
        'Expand $13(\\cos 3x \\cos 2\\phi - \\sin 3x \\sin 2\\phi) = -5\\cos(3x) - 12\\sin(3x)$, matching direct product-rule differentiation ($y\' = e^{2x}(2\\cos 3x - 3\\sin 3x)$, $y\'\' = e^{2x}(-5\\cos 3x - 12\\sin 3x)$)!',
      ],
      answer: '$\\boxed{y^{(n)} = 13^{n/2} e^{2x} \\cos\\!\\left(3x + n\\arctan\\frac{3}{2}\\right), \\quad y\'\' = e^{2x}(-5\\cos 3x - 12\\sin 3x)}$',
    },
    commonMistakes: [
      {
        slip: 'Applying $(ax+b)^{-1}$ derivative rule directly to quadratics like $(x^2 - 5x + 6)^{-1}$ without factoring.',
        correction: 'Split denominator via partial fractions $\\frac{1}{x-3} - \\frac{1}{x-2}$ FIRST before applying the $n$-th derivative rule.',
      },
      {
        slip: 'Omitting the inner multiplier $a^n$ when differentiating $(ax+b)^m$ or $\\sin(kx)$ $n$ times.',
        correction: 'Every single differentiation pulls out one power of the inner slope $a$ or $k$, yielding $a^n$ after $n$ steps.',
      },
    ],
    examAnswerSkeleton: [
      'List standard $n$-th derivative formulas cleanly for $e^{ax}$, $(ax+b)^m$, $\\ln(ax+b)$, and $\\sin(bx+c)$.',
      'Show partial fraction decomposition whenever denominator degree exceeds 1.',
      'Derive the polar shift $a = r\\cos\\phi$, $b = r\\sin\\phi$ cleanly for $e^{ax}\\cos(bx+c)$.',
      'Present a fully simplified closed-form answer in $n$.',
    ],
    checkYourself: [
      {
        q: 'What is the $4$-th derivative of $\\ln(2x + 5)$?',
        a: 'Using $\\frac{d^n}{dx^n}\\ln(ax+b) = \\frac{(-1)^{n-1}(n-1)!\\,a^n}{(ax+b)^n}$ for $n=4, a=2$: $\\frac{(-1)^3 \\cdot 6 \\cdot 16}{(2x+5)^4} = -\\frac{96}{(2x+5)^4}$.',
      },
      {
        q: 'Why must trigonometric products be converted into sums before $n$-th differentiation?',
        a: 'Sums differentiate term-by-term immediately whereas products require repeated binomial expansion.',
      },
    ],
  },

  'math:1:1': {
    intuition:
      'Imagine taking two gear trains bolted together: differentiating their product once follows $(uv)\' = u\'v + uv\'$, mirroring $(a+b)^1$. Differentiating $n$ times repeats that exact Pascal binomial mixing pattern, and placing the polynomial factor in slot $v$ guarantees every higher term collapses swiftly to zero!',
    definition:
      'Leibnitz’s theorem expresses the $n$-th derivative of a product $u(x)v(x)$ as a binomial sum combining descending derivatives of $u$ with ascending derivatives of $v$.',
    keyResults: [
      {
        formula: '$(u v)_n = \\sum_{r=0}^n \\binom{n}{r} u_{n-r} v_r = u_n v + n u_{n-1} v_1 + \\frac{n(n-1)}{2!} u_{n-2} v_2 + \\cdots + u v_n$',
        condition: 'Both $u$ and $v$ must be $n$-times differentiable; pick polynomial term as $v$ so series truncates cleanly',
      },
    ],
    derivation: [
      'Verify base case $n = 1$: $(uv)_1 = u_1 v + u v_1 = \\binom{1}{0}u_1 v_0 + \\binom{1}{1}u_0 v_1$.',
      'Assume $(uv)_k = \\sum_{r=0}^k \\binom{k}{r} u_{k-r} v_r$ holds at integer $k$.',
      'Differentiate both sides once: product rule splits each term into $\\binom{k}{r}(u_{k+1-r} v_r + u_{k-r} v_{r+1})$.',
      'Re-index second sum and combine via Pascal’s identity $\\binom{k}{r} + \\binom{k}{r-1} = \\binom{k+1}{r}$ to complete induction for all $n \\ge 1$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $(x^k \\cdot f(x))_n$ directly',
        method: 'Assign $v = x^k$ (so $v_r = 0$ once $r > k$) and compute $u_n, u_{n-1}, \\dots$ via Unit 1.0 formulas.',
      },
      {
        pattern: 'Proving second-order ODE recurrence relations at $x = 0$',
        method: 'Build ODE $(1-x^2)y_2 - xy_1 - m^2 y = 0$ first, apply Leibnitz $n$ times across every term, then substitute $x=0$ to link $y_{n+2}(0)$ to $y_n(0)$.',
      },
    ],
    workedExample: {
      title: 'Fourth Derivative of $y = x^2 e^{3x}$ via Leibnitz Expansion',
      given: [
        'Product $y = e^{3x} \\cdot x^2$ with order $n = 4$',
      ],
      steps: [
        'Choose $u = e^{3x}$ ($u_k = 3^k e^{3x}$) and $v = x^2$ ($v_1 = 2x, v_2 = 2$, and $v_r = 0$ for all $r \\ge 3$).',
        'Compute nonzero terms: $\\binom{4}{0}u_4 v = 81 e^{3x} x^2$; $\\binom{4}{1}u_3 v_1 = 4(27 e^{3x})(2x) = 216x e^{3x}$; $\\binom{4}{2}u_2 v_2 = 6(9 e^{3x})(2) = 108 e^{3x}$.',
        'Sum and factor common factor $27 e^{3x}$ cleanly: $27 e^{3x}(3x^2 + 8x + 4)$.',
      ],
      answer: '$\\boxed{y^{(4)} = 27\\, e^{3x}(3x^2 + 8x + 4)}$',
    },
    commonMistakes: [
      {
        slip: 'Assigning $u = x^2$ and $v = e^{3x}$, forcing pointless derivatives beyond order 2.',
        correction: 'Keep the decaying polynomial strictly as $v$ so the summation stops after $\\deg(v) + 1$ terms.',
      },
      {
        slip: 'Dropping lower-order Leibnitz terms when differentiating $(1 - x^2)y_2$ $n$ times.',
        correction: 'Apply binomial expansion to BOTH $(1-x^2)y_2$ ($3$ terms) AND $xy_1$ ($2$ terms) carefully.',
      },
    ],
    examAnswerSkeleton: [
      'State Leibnitz’s product expansion up to $\\binom{n}{2}$ cleanly.',
      'Prove by mathematical induction when asked for proof.',
      'Identify $v$ (finite polynomial) and $u$ clearly before computing $v_1, v_2$.',
      'For ODE zero-value proofs, substitute $x = 0$ after differentiating $n$ times and verify $(n+2)$ recurrence.',
    ],
    checkYourself: [
      {
        q: 'In Leibnitz differentiating $x^3 y_2$ $n$ times, how many non-zero product terms appear?',
        a: 'Four terms ($r = 0, 1, 2, 3$), stopping since the fourth derivative of $x^3$ equals $0$.',
      },
      {
        q: 'Why does separating $(1 - x^2)y_2 = \\dots$ eliminate square roots before applying Leibnitz?',
        a: 'Differentiating polynomial coefficients terminates cleanly after 2 steps, whereas square roots keep generating negative fractional powers.',
      },
    ],
  },

  'math:1:2': {
    intuition:
      'Think of hiking out from camp at sea level along a smooth ridge and returning to sea level by dusk: because you climbed upward smoothly without teleporting or sharp corners, at your highest summit (or lowest dip) along the loop your path HAD to flatten horizontally for at least one instant ($f\'(c) = 0$)! Break smoothness with a sharp V-tip, and that flat point vanishes.',
    definition:
      'Rolle’s theorem guarantees at least one stationary point $c \\in (a, b)$ with $f\'(c) = 0$ whenever $f$ is continuous on closed $[a, b]$, differentiable on open $(a, b)$, and obeys $f(a) = f(b)$.',
    keyResults: [
      {
        formula: '$\\exists\\, c \\in (a, b) \\text{ such that } f\'(c) = 0$',
        condition: '(1) Continuous $[a,b]$; (2) Differentiable $(a,b)$; (3) $f(a) = f(b)$',
      },
    ],
    derivation: [
      'By Extreme Value Theorem, continuity on closed bounded $[a, b]$ ensures $f$ achieves global max $M$ and min $m$.',
      'Case 1: If $M = m$, $f$ is constant across $[a, b]$, so $f\'(c) = 0$ at every $c \\in (a, b)$.',
      'Case 2: If $M > m$, at least one extreme differs from equal endpoints $f(a) = f(b)$ and hence occurs at an interior point $c \\in (a, b)$.',
      'Since $f$ is differentiable at interior extremum $c$, Fermat’s interior extremum criterion forces $f\'(c) = 0$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verifying all three hypotheses and solving $f\'(c) = 0$ explicitly',
        method: 'Check continuity/differentiability explicitly (e.g., polynomial, $\\sin$, $\\ln$ domain bounds), evaluate $f(a)$ vs $f(b)$, solve $f\'(c) = 0$, and retain ONLY roots strictly inside $(a, b)$.',
      },
      {
        pattern: 'Root separation argument between zeros of $f$ and $f\'$',
        method: 'Between any two distinct real roots of $f$, guarantee at least one real root of $f\'$.',
      },
    ],
    workedExample: {
      title: 'Verifying Rolle’s Theorem for $f(x) = x(x - 4)^2$ on $[0, 4]$',
      given: [
        '$f(x) = x^3 - 8x^2 + 16x$ over $[0, 4]$',
      ],
      steps: [
        'Continuity & Differentiability: $f(x)$ is a polynomial, hence continuous on $[0, 4]$ and differentiable everywhere on $(0, 4)$.',
        'Endpoint Equality: $f(0) = 0(16) = 0$ and $f(4) = 4(0)^2 = 0$, matching $f(0) = f(4)$.',
        'Find $c$: $f\'(x) = 3x^2 - 16x + 16 = (3x - 4)(x - 4) = 0$ yields $x = \\frac{4}{3}$ and $x = 4$.',
        'Interval check: $x = 4$ sits on boundary (excluded from open $(0, 4)$!), while $c = \\frac{4}{3} \\approx 1.333 \\in (0, 4)$ verifies Rolle.',
      ],
      answer: '$\\boxed{c = \\frac{4}{3} \\in (0, 4) \\; (x=4 \\text{ excluded as endpoint})}$',
    },
    commonMistakes: [
      {
        slip: 'Keeping an endpoint solution like $c = 4$ as a valid interior Rolle point.',
        correction: 'Rolle strictly demands $c \\in (a, b)$ **open** interval—reject boundary roots.',
      },
      {
        slip: 'Skipping verification on $|x|$ across $[-1, 1]$ and claiming $f\'(0) = 0$.',
        correction: '$|x|$ has a corner at $x = 0$ (not differentiable on $(-1, 1)$), so Rolle’s theorem does NOT apply.',
      },
    ],
    examAnswerSkeleton: [
      'List all 3 mandatory hypotheses clearly (closed continuity, open differentiability, equal endpoints).',
      'Show $f(a) = f(b)$ numerically.',
      'Differentiate cleanly, solve $f\'(c) = 0$, and filter strictly into $(a, b)$.',
      'Draw the horizontal tangent touching the curve peak.',
    ],
    checkYourself: [
      {
        q: 'Does Rolle’s theorem hold for $f(x) = \\tan x$ on $[0, \\pi]$ since $\\tan 0 = \\tan \\pi = 0$?',
        a: 'No! $\\tan x$ explodes discontinuously at $x = \\pi/2 \\in [0, \\pi]$, breaking continuity.',
      },
      {
        q: 'Why can $f\'(x) = x^2 + 1 = 0$ never fail Rolle on a differentiable curve?',
        a: 'If $f\'(x) \\neq 0$ everywhere (strictly increasing), $f(a)$ can never equal $f(b)$ when $a < b$.',
      },
    ],
  },

  'math:1:3': {
    intuition:
      'Think of highway toll booths separated by $120\\text{ km}$: if your FASTag logs an exact $2$-hour crossing ($60\\text{ km/h}$ average speed), physics guarantees your car speedometer needle HAD to touch $60\\text{ km/h}$ at least once in between! Geometrically, tilting Rolle’s flat baseline up into a chord connects $(a, f(a))$ to $(b, f(b))$ with a parallel tangent somewhere between.',
    definition:
      'Lagrange’s Mean Value Theorem states that any function continuous on $[a, b]$ and differentiable on $(a, b)$ achieves instantaneous slope equal to average secant slope at some $c \\in (a, b)$.',
    keyResults: [
      {
        formula: '$f\'(c) = \\frac{f(b) - f(a)}{b - a}, \\quad c \\in (a, b)$',
        condition: 'Continuous on $[a, b]$ and differentiable on $(a, b)$ (reduces to Rolle when $f(a)=f(b)$)',
      },
    ],
    derivation: [
      'Construct auxiliary function $\\phi(x) = f(x) - k x$ adjusting slope so endpoints level out: $\\phi(a) = \\phi(b)$.',
      'Solve $f(b) - k b = f(a) - k a \\implies k = \\frac{f(b) - f(a)}{b - a}$.',
      'Since $\\phi$ is continuous on $[a, b]$ and differentiable on $(a, b)$ with $\\phi(a) = \\phi(b)$, Rolle yields $\\phi\'(c) = 0$ for some $c \\in (a, b)$.',
      'Differentiating $\\phi\'(c) = f\'(c) - k = 0$ yields $f\'(c) = \\frac{f(b) - f(a)}{b - a}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verifying LMVT and locating $c$ explicitly on $[a, b]$',
        method: 'Verify continuity & differentiability first, compute chord slope $[f(b)-f(a)]/(b-a)$, solve $f\'(c) = \\text{slope}$, and filter inside $(a, b)$.',
      },
      {
        pattern: 'Proving tight algebraic inequalities such as $\\frac{x}{1+x^2} < \\arctan x < x$',
        method: 'Apply LMVT on $[0, x]$ with derivative bounds $\\frac{1}{1+x^2} < \\frac{1}{1+c^2} < 1$ for $0 < c < x$.',
      },
    ],
    workedExample: {
      title: 'Verifying LMVT for $f(x) = x^3 - 3x$ on $[0, 3]$',
      given: [
        'Polynomial $f(x) = x^3 - 3x$ on $[0, 3]$',
      ],
      steps: [
        'Check hypotheses: polynomial is continuous on $[0, 3]$ and differentiable on $(0, 3)$.',
        'Calculate endpoints: $f(0) = 0$, $f(3) = 27 - 9 = 18$; average secant slope $= \\frac{18 - 0}{3 - 0} = 6$.',
        'Set $f\'(c) = 3c^2 - 3 = 6 \\implies 3c^2 = 9 \\implies c = \\pm \\sqrt{3}$.',
        'Filter open interval $(0, 3)$: discard $-\\sqrt{3}$, retain $c = \\sqrt{3} \\approx 1.732$.',
      ],
      answer: '$\\boxed{c = \\sqrt{3} \\approx 1.732 \\in (0, 3)}$',
    },
    commonMistakes: [
      {
        slip: 'Leaving inequality bounds inverted or forgetting negative signs when proving $\\ln(1+x)$ bounds.',
        correction: 'Track strictly $0 < c < x$ and check how reciprocating a positive inequality flips $<$ to $>$.',
      },
    ],
    examAnswerSkeleton: [
      'State continuity $[a, b]$ and differentiability $(a, b)$ hypotheses.',
      'Prove by introducing $\\phi(x) = f(x) - A x$ when requested.',
      'Compute $f(a)$, $f(b)$, chord slope, solve $f\'(c)$, and verify $c \\in (a, b)$.',
    ],
    checkYourself: [
      {
        q: 'If $f\'(x) = 0$ across an entire interval $(a, b)$, how does LMVT prove $f$ must be constant?',
        a: 'For any $x_1 < x_2$ in $[a,b]$, $f(x_2) - f(x_1) = f\'(c)(x_2 - x_1) = 0$, forcing $f(x_2) = f(x_1)$.',
      },
      {
        q: 'Can LMVT apply to $f(x) = x^{2/3}$ on $[-1, 1]$?',
        a: 'No—its derivative $\\frac{2}{3}x^{-1/3}$ blows up at interior cusp $x = 0$.',
      },
    ],
  },

  'math:1:4': {
    intuition:
      'Think of two cyclists riding side-by-side over time $t \\in [a, b]$ tracing parametric coordinates $(g(t), f(t))$: Cauchy’s MVT compares their vertical progress ratio $\\frac{f(b)-f(a)}{g(b)-g(a)}$ against their instantaneous velocity ratio $\\frac{f\'(c)}{g\'(c)}$, avoiding separate unknown points $c_1 \\neq c_2$ and serving directly as the engine behind L’Hôpital’s rule!',
    definition:
      'Cauchy’s Mean Value Theorem guarantees a shared point $c \\in (a, b)$ where $\\frac{f(b)-f(a)}{g(b)-g(a)} = \\frac{f\'(c)}{g\'(c)}$ when $f, g$ are continuous on $[a, b]$, differentiable on $(a, b)$, and $g\'(x) \\neq 0$ across $(a, b)$.',
    keyResults: [
      {
        formula: '$\\frac{f(b) - f(a)}{g(b) - g(a)} = \\frac{f\'(c)}{g\'(c)}, \\quad c \\in (a, b)$',
        condition: 'Requires $g\'(x) \\neq 0$ on $(a, b)$ (ensuring $g(b) \\neq g(a)$ by Rolle too)',
      },
    ],
    derivation: [
      'Notice $g(b) \\neq g(a)$, else Rolle on $g$ would force $g\'(x) = 0$ inside $(a, b)$, contradicting hypothesis.',
      'Build auxiliary combination $\\psi(x) = f(x) - k\\, g(x)$ choosing $k = \\frac{f(b)-f(a)}{g(b)-g(a)}$ so $\\psi(a) = \\psi(b)$.',
      'Apply Rolle’s theorem to $\\psi$ on $[a, b]$: there exists $c \\in (a, b)$ where $\\psi\'(c) = f\'(c) - k g\'(c) = 0$, proving the ratio.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verifying Cauchy’s MVT for function pairs $(f, g)$ over $[a, b]$',
        method: 'Verify $g\'(x) \\neq 0$ across $(a, b)$ first, evaluate endpoint ratio, solve $f\'(c)/g\'(c) = \\text{ratio}$, and isolate $c \\in (a, b)$.',
      },
    ],
    workedExample: {
      title: 'Verifying Cauchy MVT for $f(x) = e^x$ and $g(x) = e^{-x}$ on $[0, 2]$',
      given: [
        '$f(x) = e^x$, $g(x) = e^{-x}$ on $[0, 2]$',
      ],
      steps: [
        'Check hypotheses: exponentials are continuous and differentiable everywhere; $g\'(x) = -e^{-x} \\neq 0$ everywhere on $(0, 2)$.',
        'Evaluate LHS ratio: $\\frac{f(2)-f(0)}{g(2)-g(0)} = \\frac{e^2 - 1}{e^{-2} - 1} = \\frac{e^2 - 1}{(1 - e^2)/e^2} = -e^2$.',
        'Equate RHS ratio: $\\frac{f\'(c)}{g\'(c)} = \\frac{e^c}{-e^{-c}} = -e^{2c} = -e^2 \\implies 2c = 2 \\implies c = 1 \\in (0, 2)$.',
      ],
      answer: '$\\boxed{c = 1 \\in (0, 2) \\; (\\text{Geometric mean / arithmetic midpoint verified})}$',
    },
    commonMistakes: [
      {
        slip: 'Computing two separate Lagrange $c_1$ and $c_2$ values and dividing them as $f\'(c_1)/g\'(c_2)$.',
        correction: 'Independent MVT points $c_1, c_2$ generally differ! Cauchy explicitly constructs one shared point $c$ via $\\psi(x) = f(x) - kg(x)$.',
      },
    ],
    examAnswerSkeleton: [
      'State all 3 hypotheses including the crucial condition $g\'(x) \\neq 0$ on $(a, b)$.',
      'Show $g(a) \\neq g(b)$ via contradiction with Rolle.',
      'Evaluate LHS and RHS, solving explicitly for shared $c \\in (a, b)$.',
    ],
    checkYourself: [
      {
        q: 'What choice of $g(x)$ converts Cauchy’s MVT back into Lagrange’s MVT?',
        a: 'Setting $g(x) = x$, because $g(b)-g(a) = b-a$ and $g\'(c) = 1$.',
      },
      {
        q: 'Why can Cauchy’s formula fail if $f\'(c)$ and $g\'(c)$ vanish simultaneously at the same $c$?',
        a: 'Division $0/0$ becomes undefined—hence $g\'(x) \\neq 0$ on $(a, b)$ is indispensable.',
      },
    ],
  },

  'math:1:5': {
    intuition:
      'When two racers cross the finish line at almost zero height simultaneously ($0/0$), height alone tells nothing—compare how fast each curve climbs there instead! L’Hôpital compares slopes $f\'/g\'$ ONLY when expressions take genuine $0/0$ or $\\infty/\\infty$ forms; non-quotient forms like $1^\\infty$ or $0 \\cdot \\infty$ must be algebraically reshaped (often via $\\ln$) first.',
    definition:
      'L’Hôpital’s rule evaluates indeterminate $0/0$ or $\\infty/\\infty$ limits by replacing $f(x)/g(x)$ with $f\'(x)/g\'(x)$, provided the differentiated limit exists (or diverges cleanly) near $a$.',
    keyResults: [
      {
        formula: '$\\lim_{x\\to a} \\frac{f(x)}{g(x)} = \\lim_{x\\to a} \\frac{f\'(x)}{g\'(x)}$',
        condition: 'Strictly valid ONLY when form is $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$; differentiate numerator & denominator separately (NEVER quotient rule!)',
      },
      {
        formula: '$0 \\cdot \\infty \\to \\frac{0}{1/\\infty}; \\quad 1^\\infty,\\, 0^0,\\, \\infty^0 \\to L = e^{\\lim g(x)\\ln f(x)}$',
        condition: 'Convert exponential/difference forms to quotient BEFORE applying rule',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Repeated $0/0$ reduction (coupled trig-exponential numerators)',
        method: 'Verify $0/0$ at EACH individual round; cancel non-zero trig factors like $\\cos 0 = 1$ or combine known $\\frac{\\sin u}{u} \\to 1$ limits to simplify early.',
      },
      {
        pattern: 'Exponential indeterminate powers $1^\\infty, 0^0, \\infty^0$',
        method: 'Set $y = f(x)^{g(x)}$, take $\\ln y = g(x)\\ln f(x)$, convert to $0/0$, compute $\\ln L$, then exponentiate $L = e^{\\ln L}$.',
      },
    ],
    workedExample: {
      title: 'Triple-Stage $0/0$ Evaluation vs Taylor Speed Check',
      given: [
        'Evaluate $L = \\lim_{x \\to 0} \\frac{\\sin(3x) - 3x}{x^3}$',
      ],
      steps: [
        'Verify form at $x = 0$: numerator $\\sin 0 - 0 = 0$, denominator $0^3 = 0$ ($0/0$).',
        'Round 1 L’Hôpital: $\\lim_{x\\to 0} \\frac{3\\cos(3x) - 3}{3x^2} = \\lim_{x\\to 0} \\frac{\\cos(3x) - 1}{x^2}$ (check at $0$: $(1-1)/0 = 0/0$).',
        'Round 2 L’Hôpital: $\\lim_{x\\to 0} \\frac{-3\\sin(3x)}{2x}$ (check at $0$: $0/0$).',
        'Round 3 (or trig identity $\\frac{\\sin 3x}{x} \\to 3$): $\\lim_{x\\to 0} \\frac{-9\\cos(3x)}{2} = -\\frac{9}{2}$.',
      ],
      answer: '$\\boxed{L = -\\frac{9}{2} = -4.5}$',
    },
    commonMistakes: [
      {
        slip: 'Applying L’Hôpital mechanically even after the fraction stopped being $0/0$ (e.g., differentiating $\\frac{x+2}{x+1}$ -> wrong!).',
        correction: 'Check substitution value at EVERY step; stop immediately once numerator or denominator becomes finite nonzero.',
      },
      {
        slip: 'Forgetting to exponentiate back ($e^{\\ln L}$) after evaluating $\\ln y$ in $1^\\infty$ limits.',
        correction: 'If $\\ln y \\to k$, the true limit is $e^k$, NOT $k$.',
      },
    ],
    examAnswerSkeleton: [
      'Identify the initial indeterminate form explicitly out of all 7 types.',
      'Convert non-quotient forms ($1^\\infty, 0^0, \\infty - \\infty$) via $\\ln$ or common denominators.',
      'Re-check $0/0$ or $\\infty/\\infty$ before each differentiation round.',
      'Box final evaluated limit ($e^{\\dots}$ when logarithm was taken).',
    ],
    checkYourself: [
      {
        q: 'Why does differentiating $\\frac{x + \\sin x}{x}$ as $x \\to \\infty$ via L’Hôpital fail even though it is $\\infty/\\infty$?',
        a: '$f\'/g\' = 1 + \\cos x$ oscillates endlessly without approaching a limit, whereas direct splitting gives $1 + \\frac{\\sin x}{x} \\to 1$!',
      },
      {
        q: 'Which of $\\infty + \\infty$ or $\\infty - \\infty$ is an indeterminate form?',
        a: 'Only $\\infty - \\infty$ is indeterminate; $\\infty + \\infty$ unambiguously equals $+\\infty$.',
      },
    ],
  },

  'math:1:6': {
    intuition:
      'In Cartesian geometry, a tangent kisses the curve horizontally along slope $dy/dx$ while the normal spears perpendicularly at $-dx/dy$. When tracking radar targets or cardioid petals in polar $(r, \\theta)$, measuring angles relative to the radial line $r$ ($\\tan\\phi = r \\frac{d\\theta}{dr}$) is much cleaner than forcing everything back to $(x, y)$!',
    definition:
      'Tangent and normal lines at $(x_1, y_1)$ obey slope product $m_T m_N = -1$, while the polar tangent angle $\\phi$ between radius vector and curve tangent satisfies $\\tan\\phi = r\\, d\\theta / dr$.',
    keyResults: [
      {
        formula: '$y - y_1 = m(x - x_1), \\quad y - y_1 = -\\frac{1}{m}(x - x_1)$',
        condition: 'Vertical tangent occurs where $dx/dy = 0$ (normal becomes horizontal $y = y_1$)',
      },
      {
        formula: '$\\tan\\phi = r\\frac{d\\theta}{dr}, \\quad p = r\\sin\\phi \\; \\text{(Pedal equation)}, \\quad \\frac{1}{p^2} = \\frac{1}{r^2} + \\frac{1}{r^4}\\left(\\frac{dr}{d\\theta}\\right)^2$',
        condition: '$\\phi$ measures counterclockwise angle from radius vector to forward tangent',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Cartesian sub-tangent, sub-normal, tangent/normal intercepts',
        method: 'Evaluate $y_1\' = dy/dx$ at $(x_1, y_1)$; subtangent $= |y_1 / y_1\'|$, subnormal $= |y_1 y_1\'|$.',
      },
      {
        pattern: 'Angle of intersection between two polar curves $r_1(\\theta)$ and $r_2(\\theta)$',
        method: 'Solve $r_1 = r_2$ to locate intersection angle $\\theta_0$, compute $\\phi_1, \\phi_2$ via $\\tan\\phi = r/(dr/d\\theta)$, and subtract $|\\phi_1 - \\phi_2|$.',
      },
    ],
    workedExample: {
      title: 'Cartesian Normal & Polar Cardioid Angle $\\phi$ at $\\theta = \\pi/3$',
      given: [
        'Part A: Curve $y = 2x^2 - 3x + 5$ at point $(2, 7)$',
        'Part B: Cardioid $r = a(1 + \\cos\\theta)$ at $\\theta = \\pi/3$',
      ],
      steps: [
        'Part A: $y\'(2) = 4(2) - 3 = 5$ -> Tangent: $y - 7 = 5(x - 2) \\implies 5x - y = 3$; Normal slope $-\\frac{1}{5}$ -> $y - 7 = -\\frac{1}{5}(x - 2) \\implies x + 5y = 37$.',
        'Part B: $\\frac{dr}{d\\theta} = -a\\sin\\theta$, so $\\tan\\phi = \\frac{a(1+\\cos\\theta)}{-a\\sin\\theta} = \\frac{2\\cos^2(\\theta/2)}{-2\\sin(\\theta/2)\\cos(\\theta/2)} = -\\cot(\\theta/2) = \\tan\\!\\left(\\frac{\\pi}{2} + \\frac{\\theta}{2}\\right)$.',
        'Plug $\\theta = \\pi/3$: $\\phi = \\frac{\\pi}{2} + \\frac{\\pi}{6} = \\frac{2\\pi}{3} = 120^\\circ$ ($\\tan\\phi = -\\sqrt{3}$).',
      ],
      answer: '$\\boxed{\\text{Normal: } x + 5y = 37; \\quad \\text{Cardioid } \\phi = 120^\\circ}$',
    },
    commonMistakes: [
      {
        slip: 'Inverting $\\tan\\phi$ into $\\frac{dr}{r\\,d\\theta}$ instead of $r\\frac{d\\theta}{dr}$.',
        correction: 'Remember arc components: differential along $r$ is $dr$ (adjacent to radial axis) and transverse arc is $r\\,d\\theta$ (opposite), so $\\tan\\phi = \\text{opp}/\\text{adj} = r\\,d\\theta/dr$.',
      },
    ],
    examAnswerSkeleton: [
      'Compute $dy/dx$ carefully (chain rule if parametric $x(t), y(t)$).',
      'Write point-slope equations for both tangent and perpendicular normal.',
      'For polar curves, take $\\ln r$ first and differentiate with respect to $\\theta$ to get $\\cot\\phi = \\frac{1}{r}\\frac{dr}{d\\theta}$ fast.',
    ],
    checkYourself: [
      {
        q: 'When do two polar curves $r_1$ and $r_2$ intersect orthogonally ($90^\\circ$)?',
        a: 'Whenever $\\tan\\phi_1 \\cdot \\tan\\phi_2 = -1$ at their intersection point.',
      },
      {
        q: 'For the curve $y = c e^{x/a}$, what stays constant along every point on the curve?',
        a: 'Its subtangent $|y / y\'| = a$ remains strictly constant everywhere.',
      },
    ],
  },

  'math:1:7': {
    intuition:
      'Drive onto a highway ramp: if the steering wheel locks tightly into a tiny circle of radius $15\\text{ m}$, curvature is huge; on an open straightaway, curvature vanishes to zero and the "best-fitting circle" expands to infinity! The osculating circle matches both slope and bend tightness at $(x, y)$, and taking $|y\'\'|$ ensures physical radius $\\rho$ always stays non-negative.',
    definition:
      'Curvature $\\kappa = |d\\psi/ds|$ measures instantaneous rate of tangent turning per unit arc length, and radius of curvature $\\rho = 1/\\kappa$ is the osculating circle radius.',
    keyResults: [
      {
        formula: '$\\kappa = \\frac{|y\'\'|}{\\left[1 + (y\')^2\\right]^{3/2}}, \\quad \\rho = \\frac{\\left[1 + (y\')^2\\right]^{3/2}}{|y\'\'|}$',
        condition: 'Unsigned geometric curvature uses $|y\'\'|$ so $\\rho > 0$; swap to $dx/dy$ if tangent is vertical ($y\' \\to \\infty$)',
        units: '$\kappa$: $\\text{m}^{-1}$, $\\rho$: $\\text{m}$',
      },
      {
        formula: '$\\text{Polar: } \\rho = \\frac{(r^2 + r_1^2)^{3/2}}{|r^2 + 2r_1^2 - r r_2|}; \\quad \\text{Centre: } (\\alpha, \\beta) = \\left(x - \\frac{y_1(1+y_1^2)}{y_2},\\; y + \\frac{1+y_1^2}{y_2}\\right)$',
        condition: '$r_1 = dr/d\\theta$, $r_2 = d^2 r/d\\theta^2$',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating $\\rho$ at a specified point (Cartesian, parametric, or polar)',
        method: 'Compute first & second derivatives at the exact numerical point first BEFORE plugging into the fractional $3/2$ power to avoid messy algebra.',
      },
      {
        pattern: 'Evaluating curvature radius at $(0,0)$ via Newton’s method',
        method: 'If tangent at $(0, 0)$ is the $x$-axis ($y\'(0)=0$), $\\rho_0 = \\lim_{x\\to 0} \\frac{x^2}{2y}$ directly!',
      },
    ],
    workedExample: {
      title: 'Computing $\\kappa$ and $\\rho$ When Concavity Is Downward ($y\'\' < 0$)',
      given: [
        'Curve $y = -2x^2 + 4x$ at peak $(1, 2)$',
      ],
      steps: [
        'First derivative: $y\' = -4x + 4$; at $x = 1$, $y\'(1) = 0$.',
        'Second derivative: $y\'\'(x) = -4$ (negative because curve opens downward!).',
        'Apply magnitude formula carefully: $\\kappa = \\frac{|-4|}{(1 + 0^2)^{3/2}} = 4$, giving positive radius $\\rho = \\frac{1}{4} = 0.25$.',
      ],
      answer: '$\\boxed{\\kappa = 4, \\quad \\rho = 0.25\\text{ units} \\; (> 0 \\text{ via } |y\'\'|)}$',
    },
    commonMistakes: [
      {
        slip: 'Omitting the absolute value $|y\'\'|$ on downward-concave parabolas and reporting a negative radius $\\rho = -0.25$.',
        correction: 'Geometric radius of curvature $\\rho$ is strictly positive; reserve signed $y\'\'$ only inside centre-of-curvature offset formulas $(\\alpha, \\beta)$.',
      },
      {
        slip: 'Computing power $1/2$ instead of $3/2$ in the denominator/numerator $[1 + (y\')^2]^{3/2}$.',
        correction: 'Double check exponent $3/2$ matches $\\sec^3\\psi = (1 + \\tan^2\\psi)^{3/2}$.',
      },
    ],
    examAnswerSkeleton: [
      'Write $\\kappa$ and $\\rho$ in Cartesian / polar / parametric form matching the curve.',
      'Differentiate cleanly and plug numerical point coordinates immediately.',
      'State positive magnitude $\\rho$ and centre coordinates if requested.',
    ],
    checkYourself: [
      {
        q: 'What value does the curvature radius take along a circle of radius $R$?',
        a: 'Every point has exact constant $\\rho = R$ (since its osculating circle IS the circle itself!).',
      },
      {
        q: 'What happens to $\\kappa$ and $\\rho$ at an inflection point where $y\'\' = 0$?',
        a: 'Curvature vanishes ($\\kappa = 0$) and $\\rho \\to \\infty$, matching a straight tangent line.',
      },
    ],
  },
};
