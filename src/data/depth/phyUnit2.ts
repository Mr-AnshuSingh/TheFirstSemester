import { TopicDepth } from '@/types/syllabus';

export const PHY_UNIT2_DEPTH: Record<string, TopicDepth> = {
  'phy:2:0': {
    intuition:
      'Think of placing tiny sprinkler nozzles inside an invisible mesh onion bag underwater: no matter whether the bag stays spherical or gets squished into a potato, every drop escaping the surface per second depends strictly on how many active sprinkler heads live trapped inside—charges outside send equal water in and out, cancelling cleanly.',
    definition:
      'Gauss’ law establishes that total emerging electric flux crossing any enclosing closed shell equals $1/\\varepsilon_0$ times the trapped enclosed charge, completely independent of boundary shape.',
    keyResults: [
      {
        formula: '$$\\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} \\iff \\nabla\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0}$$',
        condition: 'Integral form holds for any closed surface $S$; differential form applies locally at continuous charge density $\\rho$.',
        units: '$\\vec{E}$ in $\\text{N/C}$ or $\\text{V/m}$; $\\Phi_E$ in $\\text{N}\\cdot\\text{m}^2/\\text{C}$; $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$',
      },
      {
        formula: '$$E_{\\text{line}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\qquad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\qquad E_{\\text{cond}} = \\frac{\\sigma}{\\varepsilon_0}$$',
        condition: 'Symmetry applications: infinite line density $\\lambda$, infinite non-conducting sheet $\\sigma$, conducting surface $\\sigma$.',
        units: '$\\lambda$ in $\\text{C/m}$, $\\sigma$ in $\\text{C/m}^2$',
      },
    ],
    derivation: [
      'Construct a concentric sphere of radius $r$ enclosing point charge $q$: outward radial field $E = q/(4\\pi\\varepsilon_0 r^2)$ stays constant perpendicular to $d\\vec{A}$.',
      'Integrating over full sphere area $4\\pi r^2$ cancels $r^2$, leaving $\\Phi_E = q / \\varepsilon_0$.',
      'By solid-angle projection and field superposition, deforming the closed shell around arbitrary internal charges $q_i$ leaves total outward flux fixed at $\\sum q_i / \\varepsilon_0$.',
      'Applying the Gauss Divergence Theorem $\\oint_S \\vec{E}\\cdot d\\vec{A} = \\iiint_V (\\nabla\\cdot\\vec{E})\\,dV$ while writing $Q_{\\text{enc}} = \\iiint_V \\rho\\,dV$ yields local differential law $\\nabla\\cdot\\vec{E} = \\rho/\\varepsilon_0$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Spherical or cylindrical radial $E(r)$ inside & outside charge distributions',
        method: 'Choose concentric Gaussian sphere or cylinder; integrate ONLY enclosed charge $Q_{\\text{enc}}(r)$ inside $r$, noting $E=0$ inside hollow conducting cavities.',
      },
      {
        pattern: 'Net electric flux across cube faces or curved cones',
        method: 'Find $Q_{\\text{enc}}$ first via symmetry (e.g. point charge at cube corner shares $1/8$ across $3$ away faces, $0$ flux through adjacent faces).',
      },
    ],
    workedExample: {
      title: 'Radial electric field around a charged cylindrical cable',
      given: [
        'Long straight wire with uniform linear charge density $\\lambda = 50\\text{ nC/m} = 5.0 \\times 10^{-8}\\text{ C/m}$',
        'Evaluation distance $r = 10\\text{ cm} = 0.10\\text{ m}$ ($1/(4\\pi\\varepsilon_0) = 9.0 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$)',
      ],
      steps: [
        'Place a coaxial Gaussian cylinder of radius $r = 0.10\\text{ m}$ and length $L$ around the wire; flat caps contribute zero flux ($\\vec{E} \\perp d\\vec{A}$).',
        'Curved wall flux equals $E(2\\pi r L) = Q_{\\text{enc}} / \\varepsilon_0 = \\lambda L / \\varepsilon_0$, so $E = 2 k_e \\lambda / r$ ($k_e = 9.0 \\times 10^9$).',
        'Compute: $E = (2 \\times 9.0 \\times 10^9 \\times 5.0 \\times 10^{-8}) / 0.10 = 900 / 0.10 = 9000\\text{ N/C}$.',
      ],
      answer: 'Radial electric field magnitude at $10\\text{ cm}$ is $9000\\text{ N/C}$ ($9.0\\text{ kV/m}$).',
    },
    commonMistakes: [
      {
        slip: 'Applying $\\oint E\\,dA = Q_{\\text{enc}}/\\varepsilon_0$ to extract $E$ even when the surface lacks radial/planar symmetry.',
        correction: 'Gauss’ law always holds for *flux*, yet extracting $|\\vec{E}|$ outside the integral works only when $E$ stays constant and aligns nicely over symmetric Gaussian faces.',
      },
      {
        slip: 'Omitting the factor of $2$ between an insulating sheet ($\\sigma/(2\\varepsilon_0)$) and a conductor face ($\\sigma/\\varepsilon_0$).',
        correction: 'A thin non-conducting sheet pushes flux out *both* faces equally, whereas a conductor holds zero field inside so full flux exits the outer face alone.',
      },
    ],
    examAnswerSkeleton: [
      'State integral form $\\oint\\vec{E}\\cdot d\\vec{A} = Q_{\\text{enc}}/\\varepsilon_0$ and convert via divergence theorem to $\\nabla\\cdot\\vec{E} = \\rho/\\varepsilon_0$.',
      'Highlight why external charges sum to zero net closed-surface flux.',
      'Derive field expressions cleanly for point/sphere, line cylinder, and infinite sheet.',
    ],
    checkYourself: [
      {
        q: 'What magnitude does the electric field take everywhere inside a hollow charged spherical shell?',
        a: 'Zero, because any concentric spherical Gaussian surface of radius $r < R$ encloses zero net charge.',
      },
      {
        q: 'If a charge $q$ sits at the exact center of an irregular closed box, does shifting it off-center alter total surface flux?',
        a: 'No—total outward flux stays $q/\\varepsilon_0$ as long as the charge stays inside the closed wall.',
      },
    ],
  },

  'phy:2:1': {
    intuition:
      'Slip an insulating plastic block between charged capacitor plates and each tiny neutral molecule stretches into a miniature dipole pointing against the applied field. Those inward-pointing surface dipoles trap part of the plate field inside, allowing far more free plate charge to crowd onto the metal for the same battery voltage—multiplying capacitance by dielectric constant $K$.',
    definition:
      'Dielectrics polarize under electric fields, setting up bound surface charges and defining electric displacement $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$ whose closed-surface flux isolates strictly free charge.',
    keyResults: [
      {
        formula: '$$\\oint_S \\vec{D}\\cdot d\\vec{A} = Q_{\\text{free}}, \\qquad \\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} = \\varepsilon_0 K \\vec{E}$$',
        condition: 'Linear isotropic dielectric with permittivity $\\varepsilon = K\\varepsilon_0 = (1 + \\chi_e)\\varepsilon_0$ and polarization vector $\\vec{P} = \\varepsilon_0\\chi_e\\vec{E}$.',
        units: '$\\vec{D}, \\vec{P}$ in $\\text{C/m}^2$; $K, \\chi_e$ dimensionless',
      },
      {
        formula: '$$C = K C_0 = \\frac{K\\varepsilon_0 A}{d}, \\qquad \\sigma_b = \\sigma_f\\left(1 - \\frac{1}{K}\\right)$$',
        condition: 'Parallel-plate capacitor fully filled by dielectric slab $K$; for partial slab thickness $t$, $C = \\varepsilon_0 A / (d - t + t/K)$.',
        units: '$C$ in $\\text{F}$',
      },
    ],
    derivation: [
      'A slab of uniform polarization $\\vec{P}$ develops bound surface charge density $\\sigma_b = P$ on opposing faces, generating internal opposing field $E_b = -\\sigma_b/\\varepsilon_0$.',
      'Applying Gauss’ law across both free and bound plate charges gives $\\oint \\varepsilon_0\\vec{E}\\cdot d\\vec{A} = Q_{\\text{free}} + Q_{\\text{bound}}$, where $Q_{\\text{bound}} = -\\oint\\vec{P}\\cdot d\\vec{A}$.',
      'Moving bound flux onto the left side groups cleanly as $\\oint(\\varepsilon_0\\vec{E} + \\vec{P})\\cdot d\\vec{A} = Q_{\\text{free}}$, defining $\\vec{D} \\equiv \\varepsilon_0\\vec{E} + \\vec{P}$.',
      'For linear material ($\\vec{D} = K\\varepsilon_0\\vec{E}$), free charge $Q = DA$ fixes $E = E_0/K$ and raises $C = Q/(Ed) = K C_0$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Dielectric insertion: isolated capacitor vs battery connected',
        method: 'Track invariant quantity: *isolated* keeps $Q$ constant ($V \\to V/K, U \\to U/K$); *connected* holds $V$ fixed ($Q \\to KQ, U \\to KU$).',
      },
      {
        pattern: 'Computing $\\vec{E}, \\vec{D}, \\vec{P}$, and bound charge density',
        method: 'Obtain $D = \\sigma_{\\text{free}}$ directly, scale down to $E = D/(K\\varepsilon_0)$, then evaluate $P = D - \\varepsilon_0 E = \\sigma_b$.',
      },
    ],
    workedExample: {
      title: 'Energy and voltage drop when filling an isolated capacitor with mica',
      given: [
        'Air-filled parallel capacitor $C_0 = 200\\text{ pF}$ charged by $V_0 = 150\\text{ V}$, then disconnected from battery',
        'Dielectric mica sheet ($K = 5$) fills gap cleanly',
      ],
      steps: [
        'Stored isolated charge stays fixed: $Q = C_0 V_0 = 200 \\times 10^{-12} \\times 150 = 3.0 \\times 10^{-8}\\text{ C} = 30\\text{ nC}$.',
        'Initial electrostatic energy: $U_0 = \\frac{1}{2} C_0 V_0^2 = 0.5 \\times 200 \\times 10^{-12} \\times 150^2 = 2.25 \\times 10^{-6}\\text{ J} = 2.25\\ \\mu\\text{J}$.',
        'With $K = 5$, new capacitance grows to $C = K C_0 = 1000\\text{ pF} = 1.0\\text{ nF}$ and potential drops to $V = V_0 / K = 150 / 5 = 30\\text{ V}$.',
        'New energy: $U = \\frac{1}{2} Q V = 0.5 \\times 30 \\times 10^{-9} \\times 30 = 0.45\\ \\mu\\text{J}$ ($1.80\\ \\mu\\text{J}$ work done sucking slab inward).',
      ],
      answer: '$C = 1.0\\text{ nF}$, $Q = 30\\text{ nC}$ (unchanged), $V = 30\\text{ V}$, energy drops to $0.45\\ \\mu\\text{J}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying electrostatic energy rises by $K$ even after the battery has been unplugged.',
        correction: 'With battery removed, $Q$ is locked so $U = Q^2/(2C)$ *drops* by factor $1/K$ as field fringes pull the slab inward.',
      },
      {
        slip: 'Treating bound dielectric charges like mobile conduction electrons.',
        correction: 'Bound charges sit anchored to molecules via microscopic stretch and vanish instantly once the polarizing field turns off.',
      },
    ],
    examAnswerSkeleton: [
      'Define electric dipoles, polarization $\\vec{P}$ (dipole moment per unit volume), and bound surface density $\\sigma_b = \\vec{P}\\cdot\\hat{n}$.',
      'Derive Gauss’ law in dielectrics $\\oint \\vec{D}\\cdot d\\vec{A} = Q_{\\text{free}}$ and $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$.',
      'Summarize $C = KC_0$, partial-slab formula, and $Q$-fixed vs $V$-fixed energy trade-off.',
    ],
    checkYourself: [
      {
        q: 'Which vector—$\\vec{E}$ or $\\vec{D}$—stays continuous in magnitude inside a uniform plate capacitor when an uncharged dielectric fills the gap?',
        a: '$\\vec{D}$ stays unchanged ($D = \\sigma_{\\text{free}}$), whereas $\\vec{E}$ drops by $1/K$.',
      },
      {
        q: 'What is the dielectric constant $K$ of an ideal conductor?',
        a: 'Effectively infinite, since static internal $\\vec{E} = 0$ even for finite free charge.',
      },
    ],
  },

  'phy:2:2': {
    intuition:
      'Unlike electric fields that blossom straight outward from positive poles and drain cleanly onto negative ones, magnetic field lines never start or terminate anywhere—every arrow loops endlessly around moving currents or atomic spins. Moving a charge *parallel* to a magnetic field feels zero tug; only sideways motion across field lines deflects the particle along a circular helix without changing speed.',
    definition:
      'A magnetic field $\\vec{B}$ exerts a velocity-dependent perpendicular Lorentz force on moving charges and currents while obeying zero net closed-surface flux (no magnetic monopoles).',
    keyResults: [
      {
        formula: '$$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}), \\qquad \\vec{F} = I(\\vec{L}\\times\\vec{B}), \\qquad \\oint_S \\vec{B}\\cdot d\\vec{A} = 0$$',
        condition: 'Moving charge $q$ or straight wire carrying steady current $I$; magnetic force performs zero mechanical work ($dW = \\vec{F}_B\\cdot\\vec{v}\\,dt = 0$).',
        units: '$\\vec{B}$ in Tesla ($\\text{T} = \\text{Wb/m}^2$); $\\Phi_B$ in Weber ($\\text{Wb}$)',
      },
      {
        formula: '$$r = \\frac{mv_\\perp}{qB}, \\qquad \\omega_c = \\frac{qB}{m} \\quad (\\text{cyclotron radius & frequency})$$',
        condition: 'Uniform $\\vec{B}$ curving particle with speed component $v_\\perp$ into circular or helical trajectory.',
        units: '$r$ in $\\text{m}$; $\\omega_c$ in $\\text{rad/s}$',
      },
    ],
    derivation: [
      'A charge moving perpendicular to $\\vec{B}$ feels radial centripetal magnitude $qvB = mv^2/r$, locking orbital radius at $r = mv/(qB)$.',
      'Dividing circumference $2\\pi r$ by speed $v$ cancels $v$ completely, leaving energy-independent cyclotron period $T = 2\\pi m / (qB)$.',
      'By Ampere/Biot–Savart loop integrals, every infinitesimal current element builds closed vortex circles of $\\vec{B}$; enclosing any closed box always admits equal entering and exiting magnetic lines ($\\nabla\\cdot\\vec{B} = 0$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Velocity selector & mass-spectrometer deflection radius',
        method: 'Crossed $\\vec{E} \\perp \\vec{B}$ passes undeflected speed $v = E/B$; inside pure magnetic chamber, solve mass or $q/m = v/(Br)$.',
      },
      {
        pattern: 'Current loop magnetic torque & Solenoid field',
        method: 'Evaluate $\\vec{\\tau} = \\vec{m}\\times\\vec{B} = NIAB\\sin\\theta$ and interior solenoid field $B = \\mu_0 n I$.',
      },
    ],
    workedExample: {
      title: 'Helical cyclotron radius and pitch of a proton in uniform B-field',
      given: [
        'Proton ($m = 1.67 \\times 10^{-27}\\text{ kg}$, $q = 1.60 \\times 10^{-19}\\text{ C}$) enters $B = 0.50\\text{ T}$ at $v = 4.0 \\times 10^6\\text{ m/s}$',
        'Injection angle $\\theta = 30^\\circ$ to $\\vec{B}$ ($\\sin 30^\\circ = 0.5$, $\\cos 30^\\circ \\approx 0.866$)',
      ],
      steps: [
        'Split velocity: perpendicular $v_\\perp = v\\sin 30^\\circ = 2.0 \\times 10^6\\text{ m/s}$; parallel $v_\\parallel = v\\cos 30^\\circ \\approx 3.464 \\times 10^6\\text{ m/s}$.',
        'Helix radius: $r = m v_\\perp / (qB) = (1.67 \\times 10^{-27} \\times 2.0 \\times 10^6) / (1.60 \\times 10^{-19} \\times 0.50) = 3.34 \\times 10^{-21} / 8.0 \\times 10^{-20} = 0.04175\\text{ m} = 4.18\\text{ cm}$.',
        'Cyclotron period: $T = 2\\pi m / (qB) = 2\\pi(1.67\\times 10^{-27}) / (8.0\\times 10^{-20}) \\approx 1.312 \\times 10^{-7}\\text{ s}$.',
        'Helix pitch per revolution: $p = v_\\parallel T = 3.464 \\times 10^6 \\times 1.312 \\times 10^{-7} \\approx 0.454\\text{ m}$.',
      ],
      answer: 'Proton spirals with radius $4.18\\text{ cm}$, period $0.131\\ \\mu\\text{s}$, and axial pitch $0.454\\text{ m}$.',
    },
    commonMistakes: [
      {
        slip: 'Claiming a static magnetic field accelerates and increases a particle’s kinetic energy.',
        correction: 'Because $\\vec{F}_B \\perp \\vec{v}$ continuously, magnetic force turns direction alone and does zero work—speed stays constant.',
      },
      {
        slip: 'Neglecting $\\sin\\theta$ when velocity enters obliquely to $\\vec{B}$.',
        correction: 'Only $v_\\perp = v\\sin\\theta$ curves the orbit while $v_\\parallel = v\\cos\\theta$ glides smoothly along $\\vec{B}$ to form a helix.',
      },
    ],
    examAnswerSkeleton: [
      'Write full Lorentz force $\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$ and highlight $W_B = 0$.',
      'State Gauss’ law for magnetism $\\oint \\vec{B}\\cdot d\\vec{A} = 0$ (no magnetic monopoles).',
      'Derive circular radius $r = mv_\\perp/(qB)$ and Ampere’s circuital law $\\oint\\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$.',
    ],
    checkYourself: [
      {
        q: 'Why can magnetic flux through a single flat open surface be nonzero while $\\oint \\vec{B}\\cdot d\\vec{A} = 0$?',
        a: 'Open surfaces accept net flux passing through them, whereas a closed bag returns every entering line back outward somewhere else.',
      },
      {
        q: 'What happens to the cyclotron period when a non-relativistic ion slows down?',
        a: 'Period stays invariant because orbital circumference shrinks proportionally with speed ($T = 2\\pi m/qB$).',
      },
    ],
  },

  'phy:2:3': {
    intuition:
      'Think of dropping iron filings versus copper chips near a magnet: diamagnetic materials gently push magnetic lines outward like water dodging a hydrophobic shell; paramagnetic solids lean faintly inward like shy needles easily rattled by heat; ferromagnetic crystals lock whole neighborhoods of atomic spins into marching domains that amplify applied fields thousands of times and remember magnetization even after power drops.',
    definition:
      'Matter magnetizes by internal orbital and spin dipole alignment $\\vec{M}$, splitting into Diamagnetic ($\\chi_m < 0$), Paramagnetic ($\\chi_m > 0$ small), and Ferromagnetic ($\\chi_m \\gg 1$ with domains and hysteresis).',
    keyResults: [
      {
        formula: '$$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_0(1 + \\chi_m)\\vec{H} = \\mu_r \\mu_0\\vec{H}, \\qquad \\chi_m = \\frac{M}{H} = \\mu_r - 1$$',
        condition: 'Magnetizing field $\\vec{H} = nI$ driven by free currents; Curie law $\\chi_m = C/T$ (paramagnetic) and Curie–Weiss $\\chi_m = C/(T - T_C)$ above $T_C$.',
        units: '$\\vec{H}, \\vec{M}$ in $\\text{A/m}$; $\\vec{B}$ in $\\text{T}$; $\\chi_m, \\mu_r$ dimensionless',
      },
    ],
    derivation: [
      'Magnetization $\\vec{M}$ (volumetric density of atomic magnetic dipoles) induces bound surface current $K_b = M$, reinforcing or opposing free solenoid intensity $nI = H$.',
      'Total flux density combines both contributions: $B = \\mu_0(H + M)$; for linear behavior $M = \\chi_m H$, giving $B = \\mu_0(1 + \\chi_m)H = \\mu_r\\mu_0 H$.',
      'In diamagnets (paired shells, zero permanent dipole), Lenz’s induction tweaks orbital loops opposing $\\vec{B}$, yielding weak temperature-independent $\\chi_m \\sim -10^{-5}$.',
      'In paramagnets (unpaired electrons), thermal kT competes against torque alignment, yielding $\\chi_m \\propto 1/T$; in ferromagnets (Fe, Co, Ni), quantum exchange locks spontaneous Weiss domains below Curie temperature $T_C$, tracing $B$–$H$ hysteresis loops.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing $\\chi_m, \\mu_r, M$, and $B$ in a toroidal/solenoid core',
        method: 'Evaluate $H = NI / L$ from free windings first, multiply by $\\chi_m$ to get $M$, and sum $\\mu_0(H + M)$ to find $B$.',
      },
      {
        pattern: 'Matching soft vs hard iron hysteresis curves to devices',
        method: 'Transformer cores need *narrow* loops (high $\\mu_r$, tiny retentivity/coercivity to cut eddy & hysteresis heat); permanent magnets need *wide* loops (high $B_r$ and $H_c$).',
      },
    ],
    workedExample: {
      title: 'Magnetization, susceptibility, and core flux density in a solenoid',
      given: [
        'Solenoid magnetizing intensity $H = 4000\\text{ A/m}$ induces core magnetization $M = 1.2 \\times 10^5\\text{ A/m}$',
        'Vacuum permeability $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$',
      ],
      steps: [
        'Susceptibility: $\\chi_m = M / H = (1.2 \\times 10^5) / 4000 = 30$.',
        'Relative permeability: $\\mu_r = 1 + \\chi_m = 1 + 30 = 31$.',
        'Magnetic flux density inside core: $B = \\mu_0(H + M) = 4\\pi \\times 10^{-7} \\times (4000 + 120000) = 4\\pi \\times 10^{-7} \\times 1.24 \\times 10^5 \\approx 0.1558\\text{ T}$.',
      ],
      answer: 'Core susceptibility is $\\chi_m = 30$, $\\mu_r = 31$, and magnetic flux density is $0.1558\\text{ T}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying diamagnetism occurs only in copper/bismuth and disappears inside iron.',
        correction: 'Every material carries paired inner-shell diamagnetism underneath—in para/ferromagnets it is simply overwhelmed by unpaired dipole alignment.',
      },
      {
        slip: 'Confusing retentivity (residual $B_r$ at $H=0$) with coercivity (reverse $H_c$ needed to erase $B$ to zero).',
        correction: 'Retentivity marks the vertical intercept; coercivity marks the horizontal coercive force intercept.',
      },
    ],
    examAnswerSkeleton: [
      'Define $\\vec{H}, \\vec{M}, \\chi_m$, and derive $\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_r\\mu_0\\vec{H}$.',
      'Tabulate Dia ($\\chi_m < 0$, independent of $T$), Para ($\\chi_m \\propto 1/T$), and Ferro (Weiss domains, Curie $T_C$, hysteresis).',
      'Sketch soft-iron vs permanent-magnet $B$–$H$ hysteresis loops highlighting loop area = heat loss per cycle.',
    ],
    checkYourself: [
      {
        q: 'What happens to a ferromagnetic bar heated past its Curie temperature $T_C$?',
        a: 'Thermal agitation breaks exchange coupling between spins, abruptly turning the sample paramagnetic.',
      },
      {
        q: 'Why does transformer core lamination complement silicon-steel choice?',
        a: 'Thin insulated silicon-steel sheets choke circular eddy currents, while narrow hysteresis loop cuts cycle magnetization loss.',
      },
    ],
  },

  'phy:2:4': {
    intuition:
      'Maxwell’s four integral laws unite every electrical, magnetic, and optical force into one closed choreography: electric lines sprout from charges (Law 1), magnetic loops never open or terminate (Law 2), shifting magnetic flux twists circular electric voltage into generators (Law 3), and **both** flowing wire current and changing electric flux between empty capacitor plates twist circular magnetic loops around them (Law 4).',
    definition:
      'Maxwell’s four integral equations unify electrostatics, magnetostatics, Faraday induction, and Maxwell’s displacement-current extension across arbitrary closed surfaces and loops.',
    keyResults: [
      {
        formula: '$$(1)\\ \\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{Q}{\\varepsilon_0}, \\qquad (2)\\ \\oint_S \\vec{B}\\cdot d\\vec{A} = 0$$',
        condition: 'Flux laws in vacuum (replace $\\vec{E}, \\vec{B}$ by $\\vec{D}, \\vec{H}$ forms inside dielectrics/magnets).',
        units: 'SI units ($\\text{V}\\cdot\\text{m}$, $\\text{Wb}$)',
      },
      {
        formula: '$$(3)\\ \\oint_C \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}, \\qquad (4)\\ \\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)$$',
        condition: 'Circulation laws along boundary $C$ spanning surface $S$; $I_d = \\varepsilon_0 d\\Phi_E/dt$ solves capacitor-gap continuity inconsistency.',
        units: '$I_d$ in Amperes ($\\text{A}$)',
      },
    ],
    derivation: [
      'Apply Ampere’s incomplete loop law $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_c$ to a charging capacitor loop: a flat surface cutting the wire encloses current $I_c$, whereas a bulging bag slipping cleanly through the empty plate gap encloses ZERO conduction current—contradiction!',
      'Using Gauss’ law on one plate of area $A$, electric flux inside the gap equals $\\Phi_E = Q/\\varepsilon_0$, so $d\\Phi_E/dt = (1/\\varepsilon_0)dQ/dt = I_c / \\varepsilon_0$.',
      'Therefore defining Maxwell’s displacement current $I_d = \\varepsilon_0 d\\Phi_E/dt$ restores exact continuity ($I_d = I_c$ inside the gap) regardless of which surface caps the Ampere loop.',
      'Rewriting Laws 1–4 via Gauss Divergence and Stokes Curl theorems immediately generates the four local differential PDEs governing wave propagation.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing displacement current across charging capacitors',
        method: 'Evaluate $I_d = \\varepsilon_0 A\\,(dE/dt) = C\\,(dV/dt)$ inside parallel plates, verifying $I_d = I_c$ when plates charge uniformly.',
      },
      {
        pattern: 'Faraday EMF inside changing magnetic flux area',
        method: 'Calculate $\\mathcal{E} = -d(BA\\cos\\theta)/dt$ and apply Lenz’s negative sign carefully for induced current sense.',
      },
    ],
    workedExample: {
      title: 'Displacement current inside a rapidly ramping parallel capacitor',
      given: [
        'Parallel-plate capacitor $C = 5.0\\text{ nF}$ experiencing uniform linear voltage ramp $dV/dt = 4.0 \\times 10^5\\text{ V/s}$',
        'Plate gap $d = 2.0\\text{ mm}$ in air',
      ],
      steps: [
        'Between plates, $E(t) = V(t)/d$ and $\\Phi_E(t) = E(t) A = (A/d)V(t)$.',
        'Substitute $\\varepsilon_0 A / d = C$ into Maxwell’s displacement current formula: $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = \\frac{\\varepsilon_0 A}{d}\\frac{dV}{dt} = C\\frac{dV}{dt}$.',
        'Evaluate: $I_d = 5.0 \\times 10^{-9}\\text{ F} \\times 4.0 \\times 10^5\\text{ V/s} = 2.0 \\times 10^{-3}\\text{ A} = 2.0\\text{ mA}$.',
      ],
      answer: 'Displacement current bridging the vacuum gap is $2.0\\text{ mA}$, matching the lead-wire conduction current.',
    },
    commonMistakes: [
      {
        slip: 'Thinking "displacement current" literally pushes physical electrons jumping across vacuum.',
        correction: 'Zero electrons cross a vacuum plate gap; $I_d = \\varepsilon_0 d\\Phi_E/dt$ represents time-varying electric flux twisting magnetic loops just like flowing current.',
      },
      {
        slip: 'Leaving out the minus sign in Faraday’s law ($-d\\Phi_B/dt$).',
        correction: 'That minus sign expresses Lenz’s energy conservation: without it, induced currents would reinforce flux endlessly without input work.',
      },
    ],
    examAnswerSkeleton: [
      'State all four integral equations cleanly alongside physical law names (Gauss E, Gauss B, Faraday, Ampere–Maxwell).',
      'Prove inconsistency of unamended Ampere’s law on a charging capacitor.',
      'Derive $I_d = \\varepsilon_0 d\\Phi_E/dt$ and show continuity $I_c = I_d$.',
    ],
    checkYourself: [
      {
        q: 'Which two Maxwell equations show that shifting electric and magnetic fields regenerate each other in empty space?',
        a: 'Faraday’s law ($\\oint \\vec{E}\\cdot d\\vec{l} = -d\\Phi_B/dt$) and Ampere–Maxwell’s displacement term ($\\mu_0\\varepsilon_0 d\\Phi_E/dt$).',
      },
      {
        q: 'Why does a steady DC capacitor hold zero displacement current once fully charged?',
        a: 'Once voltage stabilizes, $dE/dt = 0$, making $I_d = 0$.',
      },
    ],
  },

  'phy:2:5': {
    intuition:
      'Once Faraday showed shifting magnetism spawns circular electric loops and Maxwell proved shifting electricity spawns circular magnetic loops back, neither field needs copper wire anymore: in completely empty vacuum, each falling field kicks the other forward forever at $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$—revealing light itself as a self-sustaining transverse electromagnetic dance.',
    definition:
      'Electromagnetic waves are coupled transverse electric ($\\vec{E}$) and magnetic ($\\vec{B}$) oscillations propagating orthogonally through free space at $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$ with fixed impedance $E/B = c$.',
    keyResults: [
      {
        formula: '$$\\nabla^2 \\vec{E} = \\mu_0\\varepsilon_0 \\frac{\\partial^2\\vec{E}}{\\partial t^2}, \\qquad c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} \\approx 3.0 \\times 10^8\\text{ m/s}$$',
        condition: 'Free space ($\\rho = 0, \\vec{J} = 0$); inside dielectric medium, speed slows to $v = 1/\\sqrt{\\mu\\varepsilon} = c / \\sqrt{\\mu_r K} = c / n$.',
        units: '$c, v$ in $\\text{m/s}$',
      },
      {
        formula: '$$\\hat{E} \\times \\hat{B} = \\hat{k}, \\qquad \\frac{E_0}{B_0} = c, \\qquad Z_0 = \\frac{E_0}{H_0} = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 377\\ \\Omega$$',
        condition: 'Plane harmonic EM wave: $\\vec{E}, \\vec{B}$ oscillate mutually orthogonal relative to propagation ray $\\hat{k}$, locked in phase.',
        units: 'Vacuum impedance $Z_0$ in $\\Omega$',
      },
    ],
    derivation: [
      'In charge-free vacuum ($\\nabla\\cdot\\vec{E} = 0, \\nabla\\cdot\\vec{B} = 0, \\vec{J} = 0$), take curl of Faraday’s law: $\\nabla\\times(\\nabla\\times\\vec{E}) = -\\partial(\\nabla\\times\\vec{B})/\\partial t$.',
      'Apply vector identity $\\nabla\\times(\\nabla\\times\\vec{E}) = \\nabla(\\nabla\\cdot\\vec{E}) - \\nabla^2\\vec{E} = -\\nabla^2\\vec{E}$ on the left.',
      'Substitute Ampere–Maxwell curl $\\nabla\\times\\vec{B} = \\mu_0\\varepsilon_0 \\partial\\vec{E}/\\partial t$ on the right to isolate $\\nabla^2\\vec{E} = \\mu_0\\varepsilon_0 \\partial^2\\vec{E}/\\partial t^2$.',
      'Comparing directly with classical 3D wave equation $\\nabla^2 f = (1/v^2)\\partial^2 f/\\partial t^2$ fixes $v = 1/\\sqrt{\\mu_0\\varepsilon_0} = c$, and testing $\\vec{E}_0\\sin(kz - \\omega t)\\hat{i}$ confirms transverse $\\vec{B}_0 = (E_0/c)\\hat{j}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Extracting $\\omega, k, \\lambda, \\nu$, propagation axis, and $\\vec{B}$ vector from given $\\vec{E}(x,t)$',
        method: 'Compare argument $(kx \\mp \\omega t)$ for direction ($-$ = $+x$, $+$ = $-x$), compute $B_0 = E_0/c$, and enforce right-hand rule $\\hat{E}\\times\\hat{B} = \\hat{k}$.',
      },
      {
        pattern: 'Refractive index and reduced speed inside non-magnetic dielectric',
        method: 'Set $n = \\sqrt{K}$ ($\\mu_r \\approx 1$), giving $v = c/n$, reduced wavelength $\\lambda_m = \\lambda_0/n$, and $B_0 = E_0/v = nE_0/c$ while frequency $\\nu$ stays constant.',
      },
    ],
    workedExample: {
      title: 'Reconstructing magnetic field wave equation from a given plane electric wave',
      given: [
        'Vacuum plane wave $\\vec{E}(z,t) = 60\\sin(2\\pi \\times 10^7 z - 6\\pi \\times 10^{15} t)\\,\\hat{i}\\text{ V/m}$',
      ],
      steps: [
        'From sign inside $(kz - \\omega t)$, wave propagates in $+z$ direction ($\\hat{k} = \\hat{z}$); $k = 2\\pi \\times 10^7\\text{ m}^{-1} \\implies \\lambda = 2\\pi/k = 100\\text{ nm}$ (UV); $\\nu = 3 \\times 10^{15}\\text{ Hz}$.',
        'Verify wave speed: $c = \\omega/k = (6\\pi \\times 10^{15})/(2\\pi \\times 10^7) = 3.0 \\times 10^8\\text{ m/s}$.',
        'Magnetic amplitude: $B_0 = E_0/c = 60 / (3.0 \\times 10^8) = 2.0 \\times 10^{-7}\\text{ T} = 0.20\\ \\mu\\text{T}$.',
        'Right-hand orientation $\\hat{i} \\times \\hat{B} = +\\hat{k}$ requires $\\hat{B} = +\\hat{j}$, oscillating strictly in phase with $\\vec{E}$.',
      ],
      answer: '$\\vec{B}(z,t) = 2.0 \\times 10^{-7} \\sin(2\\pi\\times 10^7 z - 6\\pi\\times 10^{15} t)\\,\\hat{j}\\text{ T}$; $\\lambda = 100\\text{ nm}$, $\\nu = 3\\times 10^{15}\\text{ Hz}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying electric and magnetic fields are $90^\\circ$ out of phase in a traveling plane wave.',
        correction: 'Both $\\vec{E}$ and $\\vec{B}$ peak and cross zero at the *exact same* instants and positions ($0^\\circ$ phase difference).',
      },
      {
        slip: 'Getting propagation sign wrong in $\\vec{E}\\times\\vec{B}$ cross product.',
        correction: 'Always verify $\\hat{E}\\times\\hat{B}$ equals the unit propagation vector matching the relative minus/plus signs inside $(kz \\mp \\omega t)$.',
      },
    ],
    examAnswerSkeleton: [
      'Start from differential Maxwell curl and divergence laws in free space ($\\rho = 0, \\vec{J} = 0$).',
      'Apply $\\nabla\\times(\\nabla\\times\\vec{E})$ identity to derive $\\nabla^2\\vec{E} = \\mu_0\\varepsilon_0\\partial^2\\vec{E}/\\partial t^2$.',
      'Evaluate $c = 1/\\sqrt{\\mu_0\\varepsilon_0} \\approx 3\\times 10^8\\text{ m/s}$, prove $\\hat{k}\\cdot\\vec{E} = \\hat{k}\\cdot\\vec{B} = 0$ (transverse), and give $E_0/B_0 = c$.',
    ],
    checkYourself: [
      {
        q: 'Why does frequency stay invariant when light enters water even though speed drops by $1/n$?',
        a: 'Boundary oscillation continuity along the water surface forces interior dipoles to shake at the exact arriving frequency, compressing wavelength $\\lambda = v/\\nu$ instead.',
      },
      {
        q: 'How much energy density sits in the magnetic field vs the electric field of a free plane wave?',
        a: 'Exactly equal: $u_B = B^2/(2\\mu_0) = (E/c)^2/(2\\mu_0) = \\frac{1}{2}\\varepsilon_0 E^2 = u_E$.',
      },
    ],
  },

  'phy:2:6': {
    intuition:
      'Think of tracking energy inside an illuminated greenhouse: any dip in stored field energy inside the glass must exit either by heating current-carrying wires (Joule heat) or by streaming straight out through the windows as electromagnetic power flow. The Poynting vector $\\vec{S} = \\vec{E}\\times\\vec{H}$ points along that exact directional power highway in watts per square meter.',
    definition:
      'Poynting’s theorem expresses electromagnetic energy conservation inside any volume, equating field-energy decrease to Ohmic dissipation plus outward power flux carried by the Poynting vector $\\vec{S} = \\vec{E}\\times\\vec{H}$.',
    keyResults: [
      {
        formula: '$$\\vec{S} = \\vec{E}\\times\\vec{H} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}), \\qquad \\langle S \\rangle = \\frac{E_0 B_0}{2\\mu_0} = \\frac{1}{2}\\varepsilon_0 c E_0^2 = \\frac{E_{\\text{rms}}^2}{Z_0}$$',
        condition: 'Instantaneous power flux $\\vec{S}$ and time-averaged irradiance $\\langle S \\rangle$ in vacuum ($Z_0 = \\sqrt{\\mu_0/\\varepsilon_0} \\approx 376.73\\ \\Omega$).',
        units: '$\\vec{S}$ in $\\text{W/m}^2$',
      },
      {
        formula: '$$-\\frac{\\partial u}{\\partial t} = \\vec{J}\\cdot\\vec{E} + \\nabla\\cdot\\vec{S}, \\qquad u = \\frac{1}{2}\\varepsilon_0 E^2 + \\frac{1}{2\\mu_0}B^2$$',
        condition: 'Differential energy conservation balancing electromagnetic energy density $u$, Joule heating rate $\\vec{J}\\cdot\\vec{E}$, and power outflow.',
        units: '$u$ in $\\text{J/m}^3$',
      },
    ],
    derivation: [
      'Take dot product of Ampere–Maxwell curl with $\\vec{E}$: $\\vec{E}\\cdot(\\nabla\\times\\vec{H}) = \\vec{E}\\cdot\\vec{J} + \\vec{E}\\cdot\\frac{\\partial\\vec{D}}{\\partial t}$.',
      'Apply vector calculus identity $\\nabla\\cdot(\\vec{E}\\times\\vec{H}) = \\vec{H}\\cdot(\\nabla\\times\\vec{E}) - \\vec{E}\\cdot(\\nabla\\times\\vec{H})$ and replace $\\nabla\\times\\vec{E}$ with $-\\partial\\vec{B}/\\partial t$.',
      'Combine energy derivatives $\\vec{E}\\cdot\\partial\\vec{D}/\\partial t + \\vec{H}\\cdot\\partial\\vec{B}/\\partial t = \\frac{\\partial}{\\partial t}(\\frac{1}{2}\\varepsilon E^2 + \\frac{1}{2\\mu}B^2) = \\frac{\\partial u}{\\partial t}$.',
      'Integrating over finite volume $V$ and converting $\\nabla\\cdot\\vec{S}$ via Gauss Divergence Theorem yields $-\\frac{d}{dt}\\int_V u\\,dV = \\int_V \\vec{J}\\cdot\\vec{E}\\,dV + \\oint_A \\vec{S}\\cdot d\\vec{A}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Peak $E_0, B_0$ from laser/lamp irradiance or solar constant',
        method: 'Evaluate $\\langle S \\rangle = P / A$ (or $P / (4\\pi r^2)$ for point bulb), then extract $E_0 = \\sqrt{2 Z_0 \\langle S \\rangle}$ and $B_0 = E_0/c$.',
      },
      {
        pattern: 'Radiation pressure on absorbing vs reflecting surfaces',
        method: 'Fully absorbing target feels $P_{\\text{rad}} = \\langle S \\rangle / c$; ideal mirror bounces momentum twice ($2\\langle S \\rangle / c$).',
      },
    ],
    workedExample: {
      title: 'Instantaneous peak and average Poynting intensity of a free plane wave',
      given: [
        'Plane EM wave in vacuum with electric peak amplitude $E_0 = 300\\text{ V/m}$',
        'Vacuum constants $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$, $c = 3.0 \\times 10^8\\text{ m/s}$',
      ],
      steps: [
        'Magnetic field amplitude: $B_0 = E_0 / c = 300 / (3.0 \\times 10^8) = 1.0 \\times 10^{-6}\\text{ T} = 1.0\\ \\mu\\text{T}$.',
        'Peak instantaneous Poynting flux: $S_{\\max} = E_0 B_0 / \\mu_0 = (300 \\times 1.0 \\times 10^{-6}) / (4\\pi \\times 10^{-7}) = 750 / \\pi \\approx 238.73\\text{ W/m}^2$.',
        'Time-average power density (since $\\langle \\sin^2 \\rangle = 1/2$): $\\langle S \\rangle = \\frac{1}{2} S_{\\max} \\approx 119.37\\text{ W/m}^2$.',
      ],
      answer: '$B_0 = 1.0\\ \\mu\\text{T}$, peak flux $S_{\\max} \\approx 238.73\\text{ W/m}^2$, and average intensity $\\langle S \\rangle \\approx 119.37\\text{ W/m}^2$.',
    },
    commonMistakes: [
      {
        slip: 'Omitting the factor of $1/2$ when switching from peak $E_0 B_0 / \\mu_0$ to time-averaged intensity $\\langle S \\rangle$.',
        correction: 'Averaging $\\sin^2(kz - \\omega t)$ over one cycle multiplies instantaneous maximum flux by $1/2$.',
      },
      {
        slip: 'Writing $\\vec{S} = \\vec{E}\\times\\vec{B}$ directly without dividing by $\\mu_0$.',
        correction: '$\\vec{S} = \\vec{E}\\times\\vec{H}$—always divide $\\vec{E}\\times\\vec{B}$ by $\\mu_0$ in free space to get $\\text{W/m}^2$.',
      },
    ],
    examAnswerSkeleton: [
      'Define $\\vec{S} = \\vec{E}\\times\\vec{H}$ ($\\text{W/m}^2$) and explain directional energy conservation.',
      'Derive Poynting’s theorem via $\\nabla\\cdot(\\vec{E}\\times\\vec{H}) = \\vec{H}\\cdot(\\nabla\\times\\vec{E}) - \\vec{E}\\cdot(\\nabla\\times\\vec{H})$.',
      'Identify three terms clearly: stored field decay, Joule heat loss $\\vec{J}\\cdot\\vec{E}$, and outward flux $\\oint\\vec{S}\\cdot d\\vec{A}$.',
      'Simplify $\\langle S \\rangle = \\frac{1}{2}\\varepsilon_0 c E_0^2$ for plane waves.',
    ],
    checkYourself: [
      {
        q: 'In a DC resistor carrying steady current, does electromagnetic power enter through the end leads or inward radially through the outer wire skin?',
        a: 'Radially inward from surrounding space, because axial $\\vec{E}$ and circular $\\vec{H}$ give $\\vec{E}\\times\\vec{H}$ pointing radially inward to heat the metal.',
      },
      {
        q: 'What is the average Poynting vector of an electrostatic plus static magnetostatic field?',
        a: 'Even when $\\vec{E}\\times\\vec{H} \\neq 0$ statically, $\\nabla\\cdot\\vec{S} = 0$, meaning closed flux loops carry zero net energy transfer across closed walls.',
      },
    ],
  },
};
