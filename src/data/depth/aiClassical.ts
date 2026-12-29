import { TopicDepth } from '@/types/syllabus';
import { AI_UNIT2_DEPTH } from './aiUnit2';
import { AI_UNIT3_DEPTH } from './aiUnit3';
import { AI_UNIT4_DEPTH } from './aiUnit4';

export const AI_DEPTH: Record<string, TopicDepth> = {
  // =========================================================================
  // UNIT 0: INTRODUCTION TO ARTIFICIAL INTELLIGENCE (6 Topics)
  // =========================================================================

  'ai:0:0': {
    intuition:
      'Think of human-crafted automation like a thermostat obeying rigid wiring, whereas modern artificial intelligence works more like an apprentice chef tasting soup and adjusting seasoning from feedback. Classical software obeys explicit instructions written ahead of time; **intelligent agents** choose actions that maximize expected success even when rules are messy or incomplete.',
    definition:
      'Artificial Intelligence is the computational discipline devoted to constructing rational agents that map historical sensor percepts to goal-directed actions, organized classically across four views: human-like cognition, formal laws of thought, behavioral imitation (Turing Test), and expected-utility maximization.',
    keyResults: [
      {
        formula: '$a^* = \\arg\\max_{a \\in \\mathcal{A}} \\mathbb{E}[U(s\') \\mid \\text{percept history}, a]$',
        condition: 'Rational action selection under uncertain state transitions',
        units: 'expected utility units',
      },
      {
        formula: '$\\text{Four Classical Views} = \\{\\text{Think Humanly},\\; \\text{Think Rationally},\\; \\text{Act Humanly},\\; \\text{Act Rationally}\\}$',
        condition: 'Modern engineering standard prioritizes Acting Rationally over imitating human flaws',
        units: 'taxonomic quadrants',
      },
      {
        formula: '$\\text{Turing Test Capabilities} = \\text{NLP} + \\text{Knowledge Rep.} + \\text{Reasoning} + \\text{Machine Learning}$',
        condition: 'Text-only behavioral indistinguishability benchmark (1950)',
        units: 'core capability pillars',
      },
    ],
    derivation: [
      'Why imitation falls short: Flight engineering succeeded once aerodynamicists abandoned flapping-wing bird mimicry and studied lift equations directly.',
      'Similarly, human cognition exhibits fatigue and confirmation bias, while formal logic struggles whenever premises contain incomplete or noisy measurements.',
      'Combining probability theory with utility scales yields the rational-agent criterion: pick the move $a$ whose weighted average outcome utility $\\sum_{s\'} P(s\' \\mid s, a) U(s\')$ is largest given current evidence.',
      'Historical arc: Turing (1950) framed behavioral testing; the 1956 Dartmouth gathering named the field; early symbolic solvers stalled on combinatorial growth during the 1974–1980 and 1987–1993 funding contractions; post-2012 GPU scaling ignited deep representation learning.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Classify a system across the four AI quadrants',
        method:
          'Check whether the target criterion evaluates internal mental fidelity vs external behavior, and human-likeness vs mathematical optimality.',
      },
      {
        pattern: 'Explain historical boom-and-bust cycles (AI Winters)',
        method:
          'Link 1970s slowdown to intractable exponential search and 1980s slowdown to brittle manual rule bases, contrasted against modern data-and-GPU scaling.',
      },
      {
        pattern: 'Distinguish Turing-Test imitation from rational agency',
        method:
          'Highlight that an engineering agent need not simulate human typing delays or errors; it optimizes objective performance metrics.',
      },
    ],
    workedExample: {
      title: 'Deterministic Programming vs Empirical Learning (Smart HVAC Fan)',
      given: [
        'Task: Switch an industrial server-room cooling fan HIGH whenever thermal stress rises',
        'Classical rule threshold: $T_{\\text{room}} > 28^\\circ\\text{C}$',
        'Empirical log: 1,200 historical tuples $(T_{\\text{room}}, \\text{CPU load}, \\text{humidity}, \\text{actual overheating label})$',
      ],
      steps: [
        'Under classical programming (Data + Rules -> Output), an engineer hardcodes <code>if T_room > 28 then HIGH</code>; if high CPU load spikes heat before room air warms up, the static threshold reacts too late.',
        'Under empirical machine learning (Data + Output -> Rules), an algorithm inspects the 1,200 labeled logs and discovers a multi-variable boundary such as $0.6 T_{\\text{room}} + 0.08 \\cdot \\text{CPU\\%} > 22.4$.',
        'Evaluating rationality: expected downtime cost drops because predictive cooling acts before thermal throttling occurs.',
      ],
      answer:
        'Classical logic requires fixed human rules; empirical AI infers decision boundaries from labeled history and maximizes expected uptime.',
    },
    commonMistakes: [
      {
        slip: 'Equating rational behavior with omniscience or guaranteed perfection.',
        correction:
          'Rationality maximizes expected reward using available percepts and prior knowledge; a rational poker player can still lose a hand to improbable cards.',
      },
      {
        slip: 'Claiming the Turing Test measures internal consciousness or mathematical optimality.',
        correction:
          'The Turing Test evaluates external human-like conversation only; rational-agent theory evaluates objective task performance.',
      },
    ],
    examAnswerSkeleton: [
      'Define AI formally via the rational-agent criterion maximizing expected utility over percept histories.',
      'Sketch the 2x2 matrix contrasting Thinking/Acting along Human vs Rational axes.',
      'Summarize the Turing Test (1950) and the four core competencies needed to pass it.',
      'Trace the historical milestones from Dartmouth (1956) through symbolic AI winters to modern statistical learning.',
      'Note why engineering systems adopt the rational-agent paradigm over human cognitive mimicry.',
    ],
    checkYourself: [
      {
        q: 'Why did early symbolic programs fail on real-world vision or chess without heuristics?',
        a: 'Unconstrained search trees grow exponentially with problem depth, exhausting memory and time on toy-scale increases (combinatorial explosion).',
      },
      {
        q: 'Does a rational agent ever take an action that turns out badly?',
        a: 'Yes; rationality requires optimal expectation given current information, not foresight of hidden future randomness.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 1 — ANI vs AGI, Paradigm Shift & AI Triad',
      summary:
        '- **ANI vs AGI:** **Artificial Narrow Intelligence (ANI)** excels at one bounded task (radiology triage, spam filtering, chess) and breaks outside its domain, whereas **Artificial General Intelligence (AGI)** remains a theoretical system capable of transferring reasoning across arbitrary unseen tasks.\n- **Paradigm Shift:** Traditional software transforms `Data + Rules -> Output` via human-coded branches, while Machine Learning transforms `Data + Output -> Rules` by inferring statistical models from labeled outcomes.\n- **The AI Triad:** Modern breakthroughs depend on three coupled pillars: **Massive Datasets** (millions of diverse examples), **Hardware Acceleration** (parallel GPU/TPU matrix cores), and **Modern Algorithms** (backpropagation, transformers, attention).',
    },
  },

  'ai:0:1': {
    intuition:
      'No single branch of science invented artificial intelligence alone; it sits at the junction where **formal logic** supplies valid deduction, **probability** handles incomplete evidence, **economics** prices trade-offs, and **neuroscience** inspires parallel threshold circuits.',
    definition:
      'Foundations of AI integrate five core disciplines—philosophy (epistemology and mind), mathematics (logic, computability, probability), economics (utility and game theory), neuroscience (synaptic integration), and computer engineering—into an executable theory of rational decision-making.',
    keyResults: [
      {
        formula: '$\\text{EU}(a) = \\sum_{s\'} P(s\' \\mid s, a)\\, U(s\')$',
        condition: 'von Neumann–Morgenstern expected utility criterion under risk',
        units: 'utility score',
      },
      {
        formula: '$y = \\mathbb{I}\\!\\left(\\sum_{i=1}^n w_i x_i \\ge \\theta\\right)$',
        condition: 'McCulloch–Pitts threshold logic unit (1943) modeling binary neuronal firing',
        units: 'binary output {0, 1}',
      },
      {
        formula: '$\\text{NP-Hardness} \\implies \\text{Worst-case time } \\Omega(c^n)$',
        condition: 'Unless P = NP, exact general search requires exponential time, motivating heuristics',
        units: 'computational steps',
      },
    ],
    derivation: [
      'Logic pillar: Boolean algebra and predicate calculus formalize valid deduction, while Godel showed formal systems face expressive trade-offs between completeness and consistency.',
      'Computability pillar: Turing machines formalized mechanical calculation, and Cook–Karp NP-completeness proofs explained why polynomial-time exact search fails on general constraint problems.',
      'Probability and utility pillar: Bayes’ rule updates degrees of belief from evidence, and decision theory combines probabilities with numeric payoffs $U(s\')$ to rank competing actions.',
      'Neuroscience pillar: Modeling biological neurons as weighted threshold switches demonstrated in 1943 that networks of simple units can compute arbitrary Boolean functions.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Map foundational contributors to AI subfields',
        method:
          'Connect Boole/Frege to Knowledge Representation, Turing/Cook to Search complexity, Bayes to Uncertainty, and McCulloch–Pitts to Neural Networks.',
      },
      {
        pattern: 'Evaluate Expected Utility for a risky engineering choice',
        method:
          'Multiply each outcome utility by its conditional probability and select the action with the highest sum.',
      },
    ],
    workedExample: {
      title: 'Expected Utility Ranking for Autonomous Drone Routing',
      given: [
        'Choice $a_1$ (Open Valley): cost $-10$ utility; $P(\\text{clear}) = 0.90$ gives $+100$ reward, $P(\\text{headwind delay}) = 0.10$ gives $-40$ penalty',
        'Choice $a_2$ (Sheltered Corridor): cost $-15$ utility; $P(\\text{clear}) = 1.00$ gives $+100$ reward',
      ],
      steps: [
        'Compute net utility of $a_1$ outcomes: clear $= 100 - 10 = 90$; delayed $= -40 - 10 = -50$.',
        'Evaluate $\\text{EU}(a_1) = 0.90(90) + 0.10(-50) = 81 - 5 = 76$.',
        'Evaluate $\\text{EU}(a_2) = 1.00(100 - 15) = 85$.',
      ],
      answer: 'Select $a_2$ (Sheltered Corridor) since $\\text{EU}(a_2) = 85 > \\text{EU}(a_1) = 76$.',
    },
    commonMistakes: [
      {
        slip: 'Treating computer hardware speed alone as the definition of intelligence.',
        correction:
          'Fast hardware executes algorithms quickly, yet an $\\mathcal{O}(2^n)$ algorithm still fails on $n=100$ variables without mathematical heuristics or probabilistic structure.',
      },
      {
        slip: 'Ignoring intractability when proposing brute-force solutions.',
        correction:
          'Recognize NP-completeness limits and state why approximation, heuristics, or bounded rationality are mathematically necessary.',
      },
    ],
    examAnswerSkeleton: [
      'Identify the five foundational pillars: Philosophy, Mathematics, Economics, Neuroscience, and Computer Engineering.',
      'Detail Mathematics via its three sub-pillars: formal logic, computability/intractability, and probability.',
      'Explain Expected Utility Theory from Economics as the mathematical bridge between belief and choice.',
      'Cite the McCulloch–Pitts binary threshold unit (1943) linking biological synapses to artificial computation.',
    ],
    checkYourself: [
      {
        q: 'Which mathematical result tells AI engineers that brute-force exact search will not scale universally?',
        a: 'NP-completeness (Cook–Karp theory), showing worst-case exponential growth for general combinatorial problems unless $P = NP$.',
      },
      {
        q: 'How does Economics contribute to agent design beyond financial apps?',
        a: 'Decision Theory and Game Theory define expected utility maximization and strategic multi-agent equilibria.',
      },
    ],
  },

  'ai:0:2': {
    intuition:
      'Picture a thermostat or a self-driving shuttle: it senses the outside world through **sensors**, chooses a response inside its software brain, and pushes back on the world through **actuators**. **PEAS** acts like an engineering blueprint ensuring you specify how success is scored before writing a line of code.',
    definition:
      'An intelligent agent is a coupled hardware-software entity ($\text{Agent} = \text{Architecture} + \text{Program}$) that maps any complete percept sequence $\\mathcal{P}^*$ to an action $\\mathcal{A}$, formally specified across Performance measure, Environment, Actuators, and Sensors (PEAS).',
    keyResults: [
      {
        formula: '$f: \\mathcal{P}^* \\longrightarrow \\mathcal{A}$',
        condition: 'Abstract mathematical agent function over full percept history $\\mathcal{P}^*$',
        units: 'mapping',
      },
      {
        formula: '$\\text{Agent} = \\text{Architecture} + \\text{Program}$',
        condition: 'Physical computing device plus executable implementation of $f$',
        units: 'system decomposition',
      },
      {
        formula: '$\\text{PEAS} = \\langle \\mathbf{P}\\text{erformance},\\; \\mathbf{E}\\text{nvironment},\\; \\mathbf{A}\\text{ctuators},\\; \\mathbf{S}\\text{ensors} \\rangle$',
        condition: 'Mandatory four-part task environment specification',
        units: 'design tuple',
      },
    ],
    derivation: [
      'Instantaneous percept $p_t$ hides temporal trends such as velocity or battery drain; using the full percept sequence $\\mathcal{P}^* = (p_1, p_2, \\dots, p_t)$ allows state estimation.',
      'Separating the abstract mapping $f: \\mathcal{P}^* \\to \\mathcal{A}$ from the concrete program lets engineers analyze optimality independently of programming syntax.',
      'Rationality depends on four factors: the external Performance measure $P$, prior knowledge of $E$, available actions $A$, and percepts observed to date.',
      'Performance rules must measure environmental outcomes (e.g., clean track inspection, zero collisions) rather than agent motion (e.g., rotor RPM) to prevent perverse gaming.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Design a PEAS table for an unseen engineering domain',
        method:
          'List measurable external metrics under P, physical/digital operating context under E, output hardware/APIs under A, and measurement inputs under S.',
      },
      {
        pattern: 'Distinguish agent function from agent program and rationality from omniscience',
        method:
          'Contrast the infinite mathematical lookup table $f$ against compact code, and expected performance vs impossible knowledge of future randomness.',
      },
    ],
    workedExample: {
      title: 'PEAS & Rationality Design for a Railway Track Inspection Drone',
      given: [
        'System: Autonomous UAV patrolling 25 km of steel railway track for hairline rail cracks',
        'Constraints: Battery flight limit 35 min, daytime wind gusts, overhead high-voltage catenary wires',
      ],
      steps: [
        '<b>Performance (P):</b> Crack-detection recall $\\ge 98\\%$, false-alarm rate $\\le 2\\%$, zero catenary collisions, energy consumed per km patrolled.',
        '<b>Environment (E):</b> Twin steel rails, concrete sleepers, gravel ballast, varying sunlight/shadows, gusts, overhead 25 kV catenary cables, approaching trains.',
        '<b>Actuators (A):</b> Quad brushless rotor speed controllers, 3-axis camera gimbal servos, LED warning strobe, telemetry alert transmitter.',
        '<b>Sensors (S):</b> 4K stereo RGB camera, solid-state LiDAR, RTK-GPS receiver, 6-axis IMU, barometric altimeter, battery voltage monitor.',
        '<b>Rationality check:</b> If wind pushes the drone toward a wire, aborting crack photography to climb vertically maximizes expected mission utility even though one frame is missed.',
      ],
      answer:
        'Complete 4-pillar PEAS specification anchored on external safety and inspection recall rather than internal rotor telemetry.',
    },
    commonMistakes: [
      {
        slip: 'Defining Performance by agent effort (e.g., "number of tiles vacuumed" or "speed of motors").',
        correction:
          'Score the resulting state of the world (clean floor area over time, energy conserved); scoring effort invites an agent to dump and re-clean dirt endlessly.',
      },
      {
        slip: 'Confusing sensors with actuators (e.g., putting a display screen under Sensors).',
        correction:
          'Sensors read IN from the environment (cameras, thermometers, microphones); actuators act OUT onto the environment (motors, valves, screens, API calls).',
      },
    ],
    examAnswerSkeleton: [
      'Define an agent via sensors and actuators, plus $\\text{Agent} = \\text{Architecture} + \\text{Program}$.',
      'Distinguish the abstract agent function $f: \\mathcal{P}^* \\to \\mathcal{A}$ from the finite agent program.',
      'State the four determinants of rationality and separate rationality from omniscience or clairvoyance.',
      'Present a neat 4-row or 4-column PEAS table for a concrete engineering agent.',
    ],
    checkYourself: [
      {
        q: 'Why can two agents share the exact same program yet belong to different systems?',
        a: 'Running identical software on incompatible hardware architectures (e.g., wheeled rover vs aerial quadcopter) changes feasible actuators and timing.',
      },
      {
        q: 'Is an agent that never explores unknown areas rational?',
        a: 'Only if prior knowledge guarantees zero value in exploration; usually a rational agent performs information-gathering actions to improve future performance.',
      },
    ],
  },

  'ai:0:3': {
    intuition:
      'Playing board chess is like solving a puzzle inside a brightly lit glass box where rules never shift behind your back, whereas steering an auto-rickshaw in monsoon traffic means hidden blind spots, slippery puddles, and unpredictable drivers. Classifying an environment along **six clear axes** immediately tells you which algorithms can survive there.',
    definition:
      'Task environments are categorized across six orthogonal property pairs—observability, determinism, episodic structure, dynamism, discreteness, and agent multiplicity—to determine whether stateless rules, deterministic search, or probabilistic multi-agent policies are required.',
    keyResults: [
      {
        formula: '$\\text{Axis 1–3: } (\\text{Full vs Partial Obs.}),\\; (\\text{Deterministic vs Stochastic}),\\; (\\text{Episodic vs Sequential})$',
        condition: 'Governs need for internal memory, probability, and lookahead planning',
        units: 'qualitative axes',
      },
      {
        formula: '$\\text{Axis 4–6: } (\\text{Static vs Dynamic}),\\; (\\text{Discrete vs Continuous}),\\; (\\text{Single vs Multi-Agent})$',
        condition: 'Governs real-time compute deadlines, continuous calculus, and game theory',
        units: 'qualitative axes',
      },
    ],
    derivation: [
      'Observability: If sensors reveal every decision-relevant state variable, no memory model is needed; hidden variables force belief-state tracking.',
      'Determinism vs Partial Observability: When transitions $s\' = \\text{Result}(s, a)$ are exact yet unobserved, the world appears random from the agent’s viewpoint—termed partially observable, not intrinsically stochastic.',
      'Episodic vs Sequential: Independent trials (e.g., inspecting one weld per image) require zero horizon planning, whereas sequential actions alter future options.',
      'Dynamism & Continuity: Changing world states during computation (dynamic, or semi-dynamic when only the score ticks down under a chess clock) plus continuous trajectories necessitate fast control loops.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Build a 6-axis comparison table for two contrasting AI tasks',
        method:
          'Evaluate each axis explicitly with a one-phrase justification tied to sensor limits, randomness, time dependency, and opponents.',
      },
      {
        pattern: 'Identify semi-dynamic or competitive vs cooperative multi-agent settings',
        method:
          'Check whether a timer penalizes deliberation (semi-dynamic) and whether other entities optimize conflicting or shared objectives.',
      },
    ],
    workedExample: {
      title: '6-Axis Environment Audit: PCB Solder Inspector vs Autonomous Scooter',
      given: [
        'System A: Factory camera station classifying solder joints on stationary PCBs as Pass/Defect',
        'System B: Electric delivery scooter navigating mixed urban traffic',
      ],
      steps: [
        '<b>Observability:</b> System A = Fully observable (high-res top lighting exposes entire joint); System B = Partially observable (occluded pedestrians, blind corners).',
        '<b>Determinism:</b> System A = Deterministic (pixel state determines defect score); System B = Stochastic (tire slip, sudden braking ahead).',
        '<b>Episodic vs Sequential:</b> System A = Episodic (board $k$ never changes board $k+1$); System B = Sequential (lane choice now constrains turns 20 m ahead).',
        '<b>Static vs Dynamic:</b> System A = Static (belt halts under camera); System B = Dynamic (cars move while planner computes).',
        '<b>Discrete vs Continuous:</b> System A = Discrete (binary Pass/Fail output on finite image); System B = Continuous (steering angles, velocities, continuous time).',
        '<b>Agent Count:</b> System A = Single-agent; System B = Multi-agent (other vehicles and cyclists react strategically).',
      ],
      answer:
        'PCB Inspector sits at the simplest extreme (Full, Det, Episodic, Static, Discrete, Single); Urban Scooter sits at the hardest extreme (Partial, Stoch, Sequential, Dynamic, Continuous, Multi-Agent).',
    },
    commonMistakes: [
      {
        slip: 'Labeling a deterministic game with hidden cards (like Poker or Battleship) as "Fully Observable".',
        correction:
          'Hidden opponent cards make the environment Partially Observable (and effectively stochastic unless deck order is known).',
      },
      {
        slip: 'Confusing "Static" with "Known"—claiming a dynamic traffic road is static because GPS maps are stored.',
        correction:
          'Static vs Dynamic asks only whether the environment state changes while the agent is thinking before acting.',
      },
    ],
    examAnswerSkeleton: [
      'State why environment classification dictates agent architecture selection.',
      'Define all six orthogonal axes clearly, distinguishing semi-dynamic and strategic vs stochastic agents.',
      'Present a crisp 6-row table comparing a classic puzzle/factory task against a real-world robotics task.',
      'Conclude by explaining why partially observable, stochastic, dynamic, continuous multi-agent domains demand probabilistic and learning architectures.',
    ],
    checkYourself: [
      {
        q: 'Why is timed tournament chess called semi-dynamic rather than purely static?',
        a: 'Board pieces stay frozen while you think, yet your available clock time—and therefore your performance score—keeps changing.',
      },
      {
        q: 'Does a medical diagnosis agent operate in an episodic or sequential environment?',
        a: 'Sequential: prescribing drug A changes patient physiology and alters which symptoms and treatments matter at the next checkup.',
      },
    ],
  },

  'ai:0:4': {
    intuition:
      'Think of five levels of decision maturity: a **knee-jerk reflex** reacts only to what touches it right now; a **driver checking mirrors** remembers cars hidden in blind spots; a **GPS planner** checks if a route reaches home; a **smart commuter** weighs speed against toll cost; and an **apprentice** improves from yesterday’s errors.',
    definition:
      'Agent program architectures form a five-tier hierarchy—Simple Reflex, Model-Based Reflex, Goal-Based, Utility-Based, and Learning Agents—adding internal state memory, future goal projection, scalar preference optimization, and self-improving feedback loops.',
    keyResults: [
      {
        formula: '$a_{\\text{reflex}} = \\text{RuleMatch}(p_t)$',
        condition: 'Stateless condition-action lookup; fails unless environment is fully observable',
        units: 'discrete action',
      },
      {
        formula: '$s_t = \\text{Update}(s_{t-1}, a_{t-1}, p_t, \\text{TransitionModel}, \\text{SensorModel})$',
        condition: 'Model-Based state tracking for partially observable worlds',
        units: 'internal belief state',
      },
      {
        formula: '$a^* = \\arg\\max_{a} \\sum_{s\'} P(s\' \\mid s, a)\\, U(s\')$',
        condition: 'Utility-Based choice balancing conflicting goals and stochastic risk',
        units: 'real-valued utility',
      },
    ],
    derivation: [
      'Simple Reflex agents discard history ($f: \\mathcal{P} \\to \\mathcal{A}$), causing infinite oscillation loops whenever two distinct world situations produce identical instantaneous sensor readings.',
      'Model-Based Reflex agents resolve hidden state by maintaining an internal world representation updated via a transition model ("how the world evolves") and a sensor model ("how states produce readings").',
      'Goal-Based agents detach decision rules from fixed reflexes, running search or planning to verify whether action sequences reach a target predicate $G(s)$.',
      'Utility-Based agents resolve ties and trade-offs (speed vs safety, accuracy vs battery) by mapping states to continuous preferences $U: \\mathcal{S} \\to \\mathbb{R}$, while Learning Agents add a Critic, Learning Element, and Problem Generator to improve any of the four modules over experience.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Compare the five agent architectures with block diagrams',
        method:
          'Show what new component enters at each tier: condition rules -> internal state -> goal check -> utility function -> critic/learning/problem-generator loop.',
      },
      {
        pattern: 'Diagnose why a simpler agent fails on a given problem',
        method:
          'Demonstrate infinite looping (Simple Reflex in partial observability) or inability to weigh trade-offs (Goal-Based with competing criteria).',
      },
    ],
    workedExample: {
      title: 'Upgrading an Automated Greenhouse Controller Across Tiers',
      given: [
        'Task: Keep crop humidity near $65\\%$ using misting valve ($a_1$) or exhaust fan ($a_2$)',
        'Constraint: Humidity sensor drops out intermittently for 2 min; electricity tariff doubles at peak hours',
        'Candidates under evaluation at $t$: Heater+Vent ($s_1$: error $1.0\\%$, cost $3$ INR) vs Slow-Mist ($s_2$: error $0.8\\%$, cost $9$ INR) under utility $U = -\\text{error}^2 - 0.5 \\cdot \\text{cost}$',
      ],
      steps: [
        '<b>Simple Reflex fails:</b> When the sensor reads null/zero during dropout, a memoryless rule triggers misting continuously, flooding leaves.',
        '<b>Model-Based fixes blind spot:</b> Using previous state $64\\%$ plus fan-off transition physics keeps estimated humidity near $64\\%$.',
        '<b>Goal-Based falls short on cost:</b> Both $s_1$ and $s_2$ satisfy a loose goal band $|\\text{RH} - 65| \\le 2\\%$, giving no principled tie-breaker.',
        '<b>Utility-Based resolves trade-off:</b> $U(s_1) = -(1.0)^2 - 0.5(3) = -2.5$; $U(s_2) = -(0.8)^2 - 0.5(9) = -0.64 - 4.5 = -5.14$. Since $-2.5 > -5.14$, select Heater+Vent.',
      ],
      answer:
        'A Utility-Based agent (upgradable with a Learning Element) is required; Heater+Vent wins with higher utility $-2.5$ vs $-5.14$.',
    },
    commonMistakes: [
      {
        slip: 'Saying Goal-Based agents maximize numerical utility scores.',
        correction:
          'Goal-Based agents use binary reachability (goal reached or not); Utility-Based agents rank how desirable each state is on a real-valued scale.',
      },
      {
        slip: 'Describing the Learning Agent’s Critic as adjusting actions directly.',
        correction:
          'The Critic only evaluates performance against an external standard and feeds error signals to the Learning Element, which updates the Performance Element.',
      },
    ],
    examAnswerSkeleton: [
      'List all five agent tiers in ascending capability order.',
      'Explain why Simple Reflex loops under partial observability and how Model-Based transition/sensor models cure it.',
      'Contrast Goal-Based (binary achievement via planning) against Utility-Based (continuous trade-off optimization under risk).',
      'Draw/describe the four blocks of a Learning Agent: Performance Element, Critic, Learning Element, and Problem Generator.',
    ],
    checkYourself: [
      {
        q: 'What is the specific role of the Problem Generator inside a Learning Agent?',
        a: 'It proposes exploratory actions that yield informative new experiences rather than endlessly repeating the safest known move.',
      },
      {
        q: 'When is a Simple Reflex agent completely sufficient?',
        a: 'When the environment is fully observable and optimal immediate actions depend solely on the current percept.',
      },
    ],
  },

  'ai:0:5': {
    intuition:
      'Across modern factories, substations, bridges, and clinics, AI functions as a silent co-pilot translating raw sensor streams—pixels, vibrations, currents, and text—into early warnings and automated optimizations long before a human operator could inspect every gauge.',
    definition:
      'Industrial AI applications integrate digitized multimodal sensing, statistical forecasting, and closed-loop optimization into core engineering workflows across structural, electrical, mechanical, chemical, software, and biomedical domains.',
    keyResults: [
      {
        formula: '$\\text{Predictive Stack} = \\text{Sensing (IoT/SCADA)} \\to \\text{Feature Encoding} \\to \\text{Inference/Control}$',
        condition: 'End-to-end closed-loop engineering pipeline',
        units: 'architecture stages',
      },
      {
        formula: '$\\text{RUL}(t) = \\mathbb{E}[T_{\\text{failure}} - t \\mid \\mathbf{x}_{1:t}]$',
        condition: 'Remaining Useful Life estimation for predictive maintenance',
        units: 'hours or cycles',
      },
    ],
    derivation: [
      'Raw physical phenomena are first digitized: cameras sample spatial intensities into pixel arrays, accelerometers sample vibration waveforms, and logs tokenize discrete operational events.',
      'Instead of fixed calendar servicing (preventive maintenance) or waiting for breakdown (reactive maintenance), condition-based AI predicts failure onset from drift signatures.',
      'Combining physical simulation equations with live telemetry yields Digital Twins capable of simulating fault scenarios safely offline before applying control setpoints.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Present cross-branch AI engineering applications',
        method:
          'Select at least four core engineering branches and specify the exact sensor input, ML/AI task, and engineering benefit for each.',
      },
      {
        pattern: 'Structure an industry use case using a standardized template',
        method:
          'Break down Problem, Data inputs, AI Task Type, Measurable Benefit, and Operational Risk clearly.',
      },
    ],
    workedExample: {
      title: 'Applying the 5-Field Case Template to Substation Transformer Maintenance',
      given: [
        'Domain: Electrical Power Distribution Substation (132 kV / 33 kV power transformer)',
        'Available feeds: Dissolved-gas chromatography oil readings, infrared thermal images, hourly load MW logs',
      ],
      steps: [
        '<b>1. Problem:</b> Unexpected winding insulation breakdown triggers grid blackouts and costly emergency replacement.',
        '<b>2. Data:</b> Historical dissolved-gas concentrations ($\\text{H}_2, \\text{CH}_4, \\text{C}_2\\text{H}_2$), ambient/oil temperatures, and thermal camera grids.',
        '<b>3. AI Task Type:</b> Supervised anomaly classification (normal vs incipient arc fault) plus Remaining Useful Life (RUL) regression.',
        '<b>4. Benefit:</b> Schedules maintenance windows weeks ahead, trimming unplanned outage hours and extending transformer life.',
        '<b>5. Risk:</b> Sensor drift or miscalibrated thermal thresholds causing either expensive false outage shutdowns or missed insulation arcing.',
      ],
      answer:
        'Structured 5-field engineering case blueprint balancing RUL uptime gains against false-alarm/missed-fault risks.',
    },
    commonMistakes: [
      {
        slip: 'Listing generic consumer apps (social media feeds, video streaming) in an engineering applications question.',
        correction:
          'Anchor answers on physical engineering workflows: bridge crack vision, grid load forecasting, turbine vibration RUL, and automated code/chip design.',
      },
      {
        slip: 'Ignoring deployment monitoring after initial model training.',
        correction:
          'Hardware wears down and seasonal loads shift (data drift), requiring continuous lifecycle recalibration.',
      },
    ],
    examAnswerSkeleton: [
      'Explain how engineering AI links physical instrumentation (IoT/SCADA) with pattern recognition and optimization.',
      'Detail concrete examples across Civil (structural health), Electrical (smart-grid forecasting), Mechanical (bearing RUL / Digital Twins), and Biomedical (medical imaging).',
      'Outline the AI Lifecycle from problem scoping and data acquisition through validation and live drift monitoring.',
      'Highlight operational safety risks when models fail under unseen environmental shifts.',
    ],
    checkYourself: [
      {
        q: 'How does predictive maintenance differ from scheduled preventive maintenance?',
        a: 'Preventive maintenance replaces parts on fixed calendar intervals regardless of wear, whereas predictive maintenance uses live sensor data to service equipment just before degradation hits failure.',
      },
      {
        q: 'Why must an AI system monitor incoming field data after deployment?',
        a: 'Real-world distributions shift over seasons or equipment aging (data drift), degrading accuracy if models remain static.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 1 & 4 — Digitizing the World, AI Lifecycle & 5-Field Case Template',
      summary:
        '- **Digitizing the World:** Computers process physical media strictly as numbers—**images** become 2D/3D grids of pixel brightness values (`0–255`), **audio** becomes sampled amplitude waveforms over time, and **text** is split into discrete numeric **tokens** (no linear-algebra machinery needed to grasp the representation).\n- **The AI Lifecycle:** Every real project follows five linked phases: (1) **Problem Formulation**, (2) **Data Collection & Cleaning**, (3) **Model Training & Validation**, (4) **Deployment**, and (5) **Monitoring & Maintenance**.\n- **The Universal 5-Field Case Template:** Unit 4 analyzes every multidisciplinary case (Manufacturing, Civil, Electrical, Chemical, Agriculture, Healthcare, Finance) through five standard slots: **Problem, Data, AI Task Type, Benefit, Risk**.',
    },
  },

  // =========================================================================
  // UNIT 1: PROBLEM SOLVING BY SEARCH (11 Topics)
  // =========================================================================

  'ai:1:0': {
    intuition:
      'Before writing a search algorithm, you must turn a messy real-world task into a clean road map: mark where you begin, list every legal move from any spot, describe where each move lands, define how to recognize the destination, and attach a meter cost to every step.',
    definition:
      'Problem formulation abstracts an agent’s task into a formal 5-tuple $\\mathcal{P} = \\langle s_0, \\mathcal{A}(s), \\text{Result}(s, a), G(s), c(s, a, s\') \\rangle$, inducing a directed state-space graph over which search trees explore candidate solution paths.',
    keyResults: [
      {
        formula: '$\\mathcal{P} = \\langle s_0,\\; \\mathcal{A}(s),\\; \\text{Result}(s, a),\\; G(s),\\; c(s, a, s\') \\rangle$',
        condition: 'Complete specification of an atomic, deterministic, fully observable search task',
        units: 'problem tuple',
      },
      {
        formula: '$g(n) = \\sum_{i=1}^k c(s_{i-1}, a_i, s_i), \\quad c(s, a, s\') > 0$',
        condition: 'Additive path cost from start $s_0$ to node $n$',
        units: 'cost units',
      },
    ],
    derivation: [
      'Abstraction strips away irrelevant physical details (e.g., road paint color in GPS routing) while preserving essential state invariants.',
      'Each unique configuration forms one vertex in the finite state-space graph, whereas an unpruned search tree duplicates vertices whenever distinct paths revisit the same state.',
      'Tree Search expands frontier nodes freely and can loop forever on cyclic graphs; Graph Search maintains an Explored (Closed) set so each reachable state is expanded at most once.',
      'An optimal solution is a path from $s_0$ to some $s_g$ with $G(s_g) = \\text{true}$ that minimizes total path cost $g(n)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Formulate a puzzle or robotics task as a 5-tuple',
        method:
          'Define compact state encoding first, then write exact preconditions for Actions, state update rules in Result, Goal predicate, and step cost.',
      },
      {
        pattern: 'Count reachable states vs search-tree size',
        method:
          'Compute combinatorial size of state configurations and compare against infinite unpruned trees on reversible actions.',
      },
    ],
    workedExample: {
      title: '5-Tuple Formulation & Shortest Path for the 4 L / 3 L Water Jug Problem',
      given: [
        'Two unmarked jugs of capacities $4\\text{ L}$ and $3\\text{ L}$, unlimited water tap and drain',
        'Goal: Measure exactly $2\\text{ L}$ in the $4\\text{ L}$ jug using minimum pouring operations',
      ],
      steps: [
        '<b>State space & $s_0$:</b> State $(x, y)$ with $x \\in \\{0..4\\}, y \\in \\{0..3\\}$ ($5 \\times 4 = 20$ possible states); $s_0 = (0, 0)$.',
        '<b>Actions & Result:</b> Fill 4L $(4, y)$; Fill 3L $(x, 3)$; Empty 4L $(0, y)$; Empty 3L $(x, 0)$; Pour 4L$\\to$3L $(\\max(0, x+y-3), \\min(3, x+y))$; Pour 3L$\\to$4L $(\\min(4, x+y), \\max(0, x+y-4))$.',
        '<b>Goal Test & Cost:</b> $G(x, y) \\iff (x = 2)$; unit cost $c = 1$ per action.',
        '<b>Optimal path trace:</b> $(0,0) \\xrightarrow{\\text{Fill 4L}} (4,0) \\xrightarrow{\\text{4L}\\to\\text{3L}} (1,3) \\xrightarrow{\\text{Empty 3L}} (1,0) \\xrightarrow{\\text{4L}\\to\\text{3L}} (0,1) \\xrightarrow{\\text{Fill 4L}} (4,1) \\xrightarrow{\\text{4L}\\to\\text{3L}} (2,3)$.',
      ],
      answer:
        'Goal state $(2, 3)$ reached in exactly $6$ unit-cost steps ($g = 6$).',
    },
    commonMistakes: [
      {
        slip: 'Treating the state-space graph and the search tree as identical structures.',
        correction:
          'A state space stores each distinct world configuration once; a search tree tracks paths (history sequences), so cycles spawn infinitely many tree nodes unless pruned.',
      },
      {
        slip: 'Including excessive real-world detail inside the state representation.',
        correction:
          'Omit details irrelevant to action outcomes (abstraction) so the state count stays tractable.',
      },
    ],
    examAnswerSkeleton: [
      'Define problem formulation and state all five components of $\\langle s_0, \\mathcal{A}(s), \\text{Result}, G(s), c \\rangle$.',
      'Distinguish State Space Graph (unique states) from Search Tree (action sequences).',
      'Explain how the Explored/Closed set prevents cyclic revisits in Graph Search.',
      'Illustrate all five components cleanly on a concrete puzzle such as Water Jug or 8-Puzzle.',
    ],
    checkYourself: [
      {
        q: 'In the 8-puzzle, why are only half ($9!/2 = 181,440$) of the $9!$ permutations reachable from a start board?',
        a: 'Every legal tile slide preserves parity of tile-inversion count; odd-parity states sit in a disconnected half of the graph.',
      },
      {
        q: 'What distinguishes a search node from a state?',
        a: 'A state is a domain configuration, whereas a search node is a bookkeeping data structure holding state, parent pointer, generating action, and path cost $g(n)$.',
      },
    ],
  },

  'ai:1:1': {
    intuition:
      'Think of **BFS** as ripples spreading evenly outward in concentric rings from a stone dropped in water—finding the fewest-hop route first at the cost of remembering every ripple edge. **DFS** plunges straight down one corridor until hitting a dead end or target, keeping only the current breadcrumb trail in memory.',
    definition:
      'Breadth-First Search (BFS) expands frontier nodes in FIFO level-by-level order using $\\mathcal{O}(b^d)$ memory, whereas Depth-First Search (DFS) expands the deepest frontier node via LIFO stack using linear $\\mathcal{O}(bm)$ memory.',
    keyResults: [
      {
        formula: '$\\text{BFS: Complete (finite } b),\\; \\text{Optimal (unit step costs)},\\; T = \\mathcal{O}(b^d),\\; S = \\mathcal{O}(b^d)$',
        condition: 'FIFO queue with goal test applied upon node generation; branching factor $b$, goal depth $d$',
        units: 'nodes / operations',
      },
      {
        formula: '$\\text{DFS (Graph): Complete (finite state space)},\\; \\text{Not Optimal},\\; T = \\mathcal{O}(b^m),\\; S = \\mathcal{O}(bm)$',
        condition: 'LIFO stack; maximum path depth $m$ (Tree-DFS incomplete if cycles or infinite paths exist)',
        units: 'nodes / operations',
      },
    ],
    derivation: [
      'BFS node count at depth $d$: Expanding root generates $b$ nodes at depth 1, $b^2$ at depth 2, up to $b^d$ at goal depth $d$ (when goal is tested at generation).',
      'Total BFS nodes generated $= b + b^2 + \\dots + b^d = \\mathcal{O}(b^d)$; keeping all frontier and explored states requires $\\mathcal{O}(b^d)$ RAM.',
      'DFS memory bound: Only a single path of length $m$ from root plus at most $(b-1)$ unexplored siblings at each of the $m$ levels reside on the stack, yielding $S = \\mathcal{O}(bm)$.',
      'Optimality contrast: BFS guarantees minimum step count when all edges share equal positive cost, whereas DFS may return a deep suboptimal path before ever exploring a shallow neighbor.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Trace Queue / Stack states step-by-step on a given graph',
        method:
          'Maintain explicit Frontier, Closed/Visited set, and popped node order at every step using consistent alphabetical tie-breaking.',
      },
      {
        pattern: 'Compare Completeness, Optimality, Time, and Space in a 4x2 table',
        method:
          'Specify assumptions explicitly: finite $b$, uniform positive cost for BFS optimality, and finite graph vs infinite tree for DFS completeness.',
      },
    ],
    workedExample: {
      title: 'BFS vs DFS Frontier Trace on Directed Graph (Goal = G)',
      given: [
        'Directed edges (alphabetical order): $S \\to \\{A, B\\}$, $A \\to \\{C, D\\}$, $B \\to \\{G\\}$, $C \\to \\{E\\}$, $D \\to \\{F\\}$, $E \\to \\{G\\}$',
        'Start $= S$, Goal $= G$, uniform edge cost $= 1$',
      ],
      steps: [
        '<b>BFS (FIFO Queue, goal-tested on generation):</b>',
        'Step 1: Pop $S$; generate $A, B$ (neither is $G$). Queue $= [A, B]$, Visited $= \\{S, A, B\\}$.',
        'Step 2: Pop $A$; generate $C, D$ (neither is $G$). Queue $= [B, C, D]$, Visited $= \\{S, A, B, C, D\\}$.',
        'Step 3: Pop $B$; generate $G \\implies$ Goal detected at generation! Path: $S \\to B \\to G$ ($2$ hops, $3$ expansions).',
        '<b>DFS (LIFO Stack, alphabetical priority by pushing reverse order):</b>',
        'Step 1: Pop $S$; push $B, A \\implies$ Stack $= [B, A]$ (top $= A$).',
        'Step 2: Pop $A$; push $D, C \\implies$ Stack $= [B, D, C]$.',
        'Step 3: Pop $C$; push $E \\implies$ Stack $= [B, D, E]$.',
        'Step 4: Pop $E$; push $G \\implies$ Stack $= [B, D, G]$.',
        'Step 5: Pop $G \\implies$ Goal popped! Path: $S \\to A \\to C \\to E \\to G$ ($4$ hops, $5$ nodes popped).',
      ],
      answer:
        'BFS returns optimal $2$-hop path $S \\to B \\to G$; DFS returns suboptimal $4$-hop path $S \\to A \\to C \\to E \\to G$.',
    },
    commonMistakes: [
      {
        slip: 'Claiming BFS is always memory-cheap or faster than DFS.',
        correction:
          'At $b=10, d=8$, BFS stores $\\sim 10^8$ nodes (gigabytes), whereas DFS needs only $\\sim 80$ nodes if $m=8$.',
      },
      {
        slip: 'Writing that DFS is complete on infinite trees or cyclic graphs without visited tracking.',
        correction:
          'Tree-DFS loops infinitely down cycles or unbounded branches; only Graph-DFS on finite state spaces is complete.',
      },
    ],
    examAnswerSkeleton: [
      'Define BFS (FIFO queue, level-wise) and DFS (LIFO stack, branch-wise).',
      'Draw the 4-metric comparison table: Completeness, Optimality, Time, Space.',
      'Derive why BFS memory scales exponentially $\\mathcal{O}(b^d)$ while DFS scales linearly $\\mathcal{O}(bm)$.',
      'Trace both algorithms step-by-step on a small directed graph showing exact Frontier and Path differences.',
    ],
    checkYourself: [
      {
        q: 'Why does BFS stay optimal when testing for the goal at node generation instead of expansion, whereas Uniform Cost Search would break?',
        a: 'In BFS every edge costs 1, so the first generated node at depth $d$ cannot be beaten by any later path; with unequal edge costs, a shorter path in hops can have higher total cost.',
      },
      {
        q: 'When does DFS collapse to $\\mathcal{O}(b^m)$ time despite using only $\\mathcal{O}(bm)$ memory?',
        a: 'When the goal sits in the last rightmost branch of a depth-$m$ tree, forcing DFS to visit nearly every node.',
      },
    ],
  },

  'ai:1:2': {
    intuition:
      'BFS treats a 1 km shortcut and a 100 km detour as identical "1 hop"; **Uniform Cost Search** fixes this by expanding cheapest accumulated distance first like expanding water contour lines on a hill. Meanwhile, **Iterative Deepening** rescues BFS’s memory explosion by running depth-capped DFS repeatedly at depths $0, 1, 2, \\dots$, throwing away upper levels safely because the bottom tier holds almost all the nodes anyway.',
    definition:
      'Uniform Cost Search (UCS) expands the frontier node minimizing accumulated cost $g(n)$ via a priority queue; Iterative Deepening Search (IDS) runs Depth-Limited Search across increasing depth bounds $l = 0, 1, 2, \\dots, d$ to achieve BFS-level optimality in $\\mathcal{O}(bd)$ linear memory.',
    keyResults: [
      {
        formula: '$\\text{UCS: } T = S = \\mathcal{O}\\!\\left(b^{1 + \\lfloor C^* / \\varepsilon \\rfloor}\\right)$',
        condition: 'Optimal and complete when every step cost satisfies $c(s, a, s\') \\ge \\varepsilon > 0$',
        units: 'nodes / cost units',
      },
      {
        formula: '$N(\\text{IDS}) = \\sum_{i=1}^d (d - i + 1)b^i = \\mathcal{O}(b^d), \\quad S(\\text{IDS}) = \\mathcal{O}(bd)$',
        condition: 'Optimal for uniform step costs; combines DFS memory with BFS completeness',
        units: 'generated nodes',
      },
    ],
    derivation: [
      'UCS correctness: Because step costs exceed $\\varepsilon > 0$, path cost $g(n)$ grows strictly along any path. Ordering the priority queue by lowest $g(n)$ ensures that when goal $G$ is popped for expansion, no unpopped frontier node has smaller $g$, proving optimality.',
      'Why UCS delays goal testing until pop: A newly generated path to $G$ might cost $10$, while an unexpanded path via another neighbor costs $2+3=5$; popping guarantees the minimum-$g$ arrival reaches the head first.',
      'IDS work overhead: Root level depth $1$ is regenerated $d$ times, depth $2$ is regenerated $d-1$ times, and depth $d$ once: $N(\\text{IDS}) = d\\,b + (d-1)b^2 + \\dots + 1\\,b^d$.',
      'Dividing $N(\\text{IDS})$ by $N(\\text{BFS}) \\approx b^d + b^{d-1} + \\dots + b$ gives ratio $\\frac{b}{b-1}$ asymptotically—only $\\sim 11\\%$ extra expansions when $b=10$!',
    ],
    standardProblemTypes: [
      {
        pattern: 'Trace UCS priority queue with path cost relaxation',
        method:
          'Maintain `Open` sorted by $g(n)$, update an already-queued node if a strictly cheaper parent path is discovered, and test goal only upon popping.',
      },
      {
        pattern: 'Calculate exact IDS vs BFS node generation overhead',
        method:
          'Evaluate $\\sum_{i=1}^d (d - i + 1)b^i$ against $\\sum_{i=1}^d b^i$ for given $b$ and $d$.',
      },
    ],
    workedExample: {
      title: 'UCS Priority Queue Trace & IDS Overhead Check',
      given: [
        'Weighted directed graph: $S \\to A\\;(2)$, $S \\to B\\;(5)$, $A \\to B\\;(1)$, $A \\to C\\;(2)$, $B \\to G\\;(3)$, $C \\to G\\;(6)$',
        'IDS check parameters: $b = 3$, goal depth $d = 3$',
      ],
      steps: [
        '<b>UCS Step 1:</b> Pop $S\\;(g=0)$; Open $= \\{A:2, B:5\\}$.',
        '<b>UCS Step 2:</b> Pop $A\\;(g=2)$; neighbor $C$ gets $g=4$. Neighbor $B$ via $A$ has $g = 2 + 1 = 3 < 5 \\implies$ replace $B$ with $g=3$. Open $= \\{B:3, C:4\\}$.',
        '<b>UCS Step 3:</b> Pop $B\\;(g=3)$; generate $G$ with $g = 3 + 3 = 6$ (do NOT stop yet!). Open $= \\{C:4, G:6\\}$.',
        '<b>UCS Step 4:</b> Pop $C\\;(g=4)$; path $C\\to G$ costs $4+6=10 > 6$ (discard). Open $= \\{G:6\\}$.',
        '<b>UCS Step 5:</b> Pop $G\\;(g=6) \\implies$ Goal confirmed! Optimal path $S \\to A \\to B \\to G$ (cost $6$).',
        '<b>IDS node ratio ($b=3, d=3$):</b> $N(\\text{IDS}) = 3(3^1) + 2(3^2) + 1(3^3) = 9 + 18 + 27 = 54$ vs $N(\\text{BFS}) = 3 + 9 + 27 = 39$ ($38.5\\%$ extra, dropping to $11.1\\%$ at $b=10$).',
      ],
      answer:
        'UCS yields optimal cost $6$ via $S \\to A \\to B \\to G$; IDS regenerates $54$ nodes at $b=3, d=3$ while keeping memory at $\\mathcal{O}(bd)$.',
    },
    commonMistakes: [
      {
        slip: 'Stopping UCS the moment the goal node enters the priority queue.',
        correction:
          'Only stop when the goal node is POPPED from the top of the priority queue; an earlier-queued path can be longer than a multi-hop cheaper route.',
      },
      {
        slip: 'Assuming zero-cost or negative-cost edges still preserve UCS completeness.',
        correction:
          'Zero-cost cycles trap UCS at constant $g$; every edge must have $c \\ge \\varepsilon > 0$.',
      },
    ],
    examAnswerSkeleton: [
      'Define UCS as priority-queue search ordered by $g(n)$ and state the $\\varepsilon > 0$ step-cost requirement.',
      'Explain Depth-Limited Search and its risk of incompleteness when limit $l < d$.',
      'Write the Iterative Deepening loop over $l = 0, 1, 2, \\dots$ and prove linear space $\\mathcal{O}(bd)$.',
      'Show the summation proving IDS has $\\mathcal{O}(b^d)$ total time with minimal regeneration overhead.',
    ],
    checkYourself: [
      {
        q: 'Why does UCS reduce identically to BFS when every action costs $1$?',
        a: 'Every node at depth $d$ has $g(n) = d$, so sorting by ascending $g(n)$ visits nodes strictly depth-by-depth.',
      },
      {
        q: 'Which uninformed algorithm is the default choice when state-space depth is unknown and memory is tight?',
        a: 'Iterative Deepening Search (IDS), since it achieves completeness and uniform-cost optimality using only $\\mathcal{O}(bd)$ memory.',
      },
    ],
  },

  'ai:1:3': {
    intuition:
      'Imagine steering toward a tall radio tower you can see across a valley: **Greedy Best-First Search** always steps toward whichever junction looks closest as the crow flies ($h(n)$), completely ignoring whether that highway requires climbing a 10 km detour wall or crossing an expensive bridge.',
    definition:
      'Greedy Best-First Search is an informed search strategy that expands the frontier node with lowest heuristic estimate $f(n) = h(n)$ to the goal, discarding accumulated path cost $g(n)$ completely.',
    keyResults: [
      {
        formula: '$f(n) = h(n)$',
        condition: 'Heuristic estimate $h(n) \\ge 0$ with $h(\\text{Goal}) = 0$',
        units: 'estimated cost',
      },
      {
        formula: '$T = \\mathcal{O}(b^m),\\; S = \\mathcal{O}(b^m) \\quad (\\text{Tree: incomplete};\\; \\text{Neither is optimal})$',
        condition: 'Worst-case complexity; straight-line heuristics can lure search into long dead ends',
        units: 'nodes / memory',
      },
    ],
    derivation: [
      'Greedy search orders the priority queue strictly by ascending $h(n)$ without tracking $g(n)$.',
      'In a graph with an explored set, finite state spaces stay complete; on trees without loop checking, back-and-forth moves with lower $h$ than siblings cause infinite cycling.',
      'Suboptimality follows whenever a path starts with a high edge cost toward a low-$h$ intermediate node while a slightly higher-$h$ route provides a far cheaper total cost.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Trace Greedy Best-First Search and compute path cost vs optimal',
        method:
          'Expand minimum $h(n)$ at each step, list the chosen path cost, and compare against the true cheapest path.',
      },
      {
        pattern: 'Construct a counterexample proving Greedy Best-First is suboptimal',
        method:
          'Create two branches from $S$: expensive edge to small-$h$ node $A$ vs cheap edge to slightly larger-$h$ node $B$ leading directly to $G$.',
      },
    ],
    workedExample: {
      title: 'Greedy Best-First Suboptimal Detour Trace',
      given: [
        'Weighted edges: $S \\to A\\;(2)$, $S \\to B\\;(3)$, $A \\to C\\;(10)$, $C \\to G\\;(5)$, $B \\to D\\;(2)$, $D \\to G\\;(3)$',
        'Heuristics: $h(S)=8,\\; h(A)=3,\\; h(B)=6,\\; h(C)=2,\\; h(D)=2,\\; h(G)=0$',
      ],
      steps: [
        'Step 1: Expand $S$; Open $= \\{A: h=3,\\; B: h=6\\}$. Greedy picks $A$ ($3 < 6$).',
        'Step 2: Expand $A$; generates $C\\;(h=2)$. Open $= \\{C: h=2,\\; B: h=6\\}$. Greedy picks $C$ ($2 < 6$).',
        'Step 3: Expand $C$; generates $G\\;(h=0)$. Open $= \\{G: h=0,\\; B: h=6\\}$. Greedy pops $G$.',
        'Compute returned cost: $g(S \\to A \\to C \\to G) = 2 + 10 + 5 = 17$.',
        'Compare against alternative path $S \\to B \\to D \\to G$: cost $= 3 + 2 + 3 = 8$.',
      ],
      answer:
        'Greedy returns path $S \\to A \\to C \\to G$ with cost $17$, missing the optimal cost-$8$ path $S \\to B \\to D \\to G$.',
    },
    commonMistakes: [
      {
        slip: 'Assuming a tiny admissible $h(n)$ guarantees Greedy Best-First finds the shortest path.',
        correction:
          'Even an admissible, consistent heuristic cannot fix Greedy Best-First because $g(n)$ is completely ignored.',
      },
      {
        slip: 'Forgetting to add $g(n)$ when calculating the actual cost of the path Greedy returned.',
        correction:
          'Greedy selects nodes using $h(n)$ only, but the true quality of its returned solution is still the sum of traversed edge weights $g(\\text{Goal})$.',
      },
    ],
    examAnswerSkeleton: [
      'State the evaluation function $f(n) = h(n)$ and explain heuristic estimation.',
      'Contrast Greedy Best-First ($f=h$) against Uniform Cost Search ($f=g$).',
      'Trace a concise counterexample graph demonstrating suboptimality.',
      'Report worst-case complexity $\\mathcal{O}(b^m)$ and note incompleteness in unpruned cyclic trees.',
    ],
    checkYourself: [
      {
        q: 'How can Tree Greedy Best-First Search get stuck in an infinite loop?',
        a: 'If node $A$ has smaller $h$ than siblings and points to $B$, while $B$ points back to $A$ with smaller $h$ than $B$’s other neighbors, search bounces $A \\leftrightarrow B$ forever.',
      },
      {
        q: 'What single change turns Greedy Best-First into A*?',
        a: 'Adding accumulated backward path cost $g(n)$ so priority becomes $f(n) = g(n) + h(n)$.',
      },
    ],
  },

  'ai:1:4': {
    intuition:
      'Think of **A*** as a careful navigator combining an odometer and a compass: $g(n)$ measures every real kilometer already burned, while $h(n)$ estimates the remaining straight-line kilometers ahead. Because it minimizes total estimated journey $f(n) = g(n) + h(n)$ without ever exaggerating $h(n)$, it refuses to prematurely accept an expensive shortcut.',
    definition:
      'A* search is a best-first algorithm that expands the node minimizing $f(n) = g(n) + h(n)$, guaranteeing completeness, path optimality, and optimal efficiency whenever $h(n)$ is admissible (Tree Search) and consistent (Graph Search).',
    keyResults: [
      {
        formula: '$f(n) = g(n) + h(n)$',
        condition: '$g(n)$: actual cost from $s_0$; $h(n)$: heuristic estimate to goal',
        units: 'estimated total cost',
      },
      {
        formula: '$f(n) \\le C^* < f(G_2)$',
        condition: 'Tree optimality condition for any frontier ancestor $n$ on optimal path when $0 \\le h(n) \\le h^*(n)$',
        units: 'cost bound',
      },
      {
        formula: '$h(n) \\le c(n, a, n\') + h(n\') \\implies f(n\') \\ge f(n)$',
        condition: 'Consistency (monotonicity) ensuring Graph Search Closed-set optimality',
        units: 'triangle inequality',
      },
    ],
    derivation: [
      'Suppose a suboptimal goal $G_2$ with $g(G_2) > C^*$ enters the frontier queue; since $h(G_2) = 0$, we have $f(G_2) = g(G_2) > C^*$.',
      'Consider any unexpanded ancestor $n$ lying on an optimal path of true total cost $C^*$. By admissibility $h(n) \\le h^*(n)$ and optimality $g(n) = g^*(n)$, we get $f(n) = g^*(n) + h(n) \\le g^*(n) + h^*(n) = C^*$.',
      'Therefore $f(n) \\le C^* < f(G_2)$, so A* must pop every optimal-path ancestor—and finally the optimal goal—strictly before popping $G_2$.',
      'For Graph Search (discarding revisits via a Closed set), consistency guarantees $f(n)$ is non-decreasing along paths, meaning the first time any node $n$ is popped from the frontier, $g(n) = g^*(n)$ already holds.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Execute full A* priority-queue trace with relaxation',
        method:
          'Log `(g, h, f, parent)` at every step for `Open` and `Closed`, relax better $g$-values when found, and stop only upon popping the goal.',
      },
      {
        pattern: 'Prove optimality of A* Tree Search',
        method:
          'Use contradiction via suboptimal goal $G_2$ and frontier ancestor $n$ on an optimal path satisfying $f(n) \\le C^* < f(G_2)$.',
      },
    ],
    workedExample: {
      title: 'A* Graph Search Execution with Path Relaxation (Goal = G)',
      given: [
        'Directed weighted graph: $S \\to A\\;(3)$, $S \\to B\\;(2)$, $A \\to C\\;(4)$, $A \\to D\\;(2)$, $B \\to D\\;(4)$, $B \\to E\\;(5)$, $C \\to G\\;(3)$, $D \\to G\\;(4)$, $E \\to G\\;(1)$',
        'Consistent heuristic: $h(S)=7,\\; h(A)=4,\\; h(B)=6,\\; h(C)=2,\\; h(D)=3,\\; h(E)=1,\\; h(G)=0$',
      ],
      steps: [
        'Start: Open $= \\{S\\;(0+7=7)\\}$, Closed $= \\emptyset$.',
        'Pop $S\\;(f=7)$: Closed $= \\{S\\}$. Open $= \\{A\\;(3+4=7),\\; B\\;(2+6=8)\\}$.',
        'Pop $A\\;(f=7)$: Closed $= \\{S, A\\}$. Generate $C\\;(7+2=9)$ and $D\\;(5+3=8)$. Open $= \\{B:8,\\; D:8,\\; C:9\\}$.',
        'Tie-break pop $B\\;(g=2, f=8)$: Closed $= \\{S, A, B\\}$. Path $B\\to D$ gives $g=6 > 5$ (keep $D: g=5$); generate $E\\;(g=7, h=1, f=8)$. Open $= \\{D:8,\\; E:8,\\; C:9\\}$.',
        'Tie-break pop $D\\;(g=5, f=8)$: Closed $= \\{S, A, B, D\\}$. Generate $G\\;(g=9, h=0, f=9,\\; \\text{via } D)$. Open $= \\{E:8,\\; C:9,\\; G:9\\}$.',
        'Pop $E\\;(g=7, f=8)$: Closed $= \\{S, A, B, D, E\\}$. Neighbor $G$ via $E$ yields $g = 7 + 1 = 8 < 9 \\implies$ relax $G$ to $(g=8, f=8,\\; \\text{parent}=E)$! Open $= \\{G:8,\\; C:9\\}$.',
        'Pop $G\\;(g=8, f=8) \\implies$ Goal popped!',
      ],
      answer:
        'Optimal path is $S \\to B \\to E \\to G$ with minimum cost $g^* = 2 + 5 + 1 = 8$.',
    },
    commonMistakes: [
      {
        slip: 'Stopping A* immediately when $G$ enters Open ($g=9$ via $D$) instead of waiting to pop $G$.',
        correction:
          'Wait until $G$ reaches the head of Open; later expansions ($E$) can still lower $G$’s path cost to $8$.',
      },
      {
        slip: 'Assuming admissibility alone suffices for Graph Search with a Closed list.',
        correction:
          'Admissible but inconsistent heuristics can expand a node via a suboptimal path first; Graph Search needs consistency (or re-opening closed nodes).',
      },
    ],
    examAnswerSkeleton: [
      'Define $f(n) = g(n) + h(n)$ and interpret both terms.',
      'Prove Tree-Search optimality under admissibility ($0 \\le h(n) \\le h^*(n)$) using $f(n) \\le C^* < f(G_2)$.',
      'State the consistency requirement $h(n) \\le c(n, a, n\') + h(n\')$ for Graph Search optimality.',
      'Note optimal efficiency and memory bottleneck ($\\mathcal{O}(b^d)$ keeps all generated nodes in RAM).',
    ],
    checkYourself: [
      {
        q: 'Why does A* normally run out of RAM before it runs out of CPU time?',
        a: 'Because A* keeps every generated frontier and closed node in memory, growing exponentially when heuristic error is constant or proportional.',
      },
      {
        q: 'What happens to A* when $h(n) = 0$ for every node?',
        a: '$f(n) = g(n)$, reducing A* identically to Uniform Cost Search.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 2 — Generalization vs Memorization & Real-World Error Trade-offs',
      summary:
        '- **Learning vs. Memorizing (Overfitting):** Just as an overly rigid search path tuned to one map fails on a slight detour, a machine-learning model that **memorizes** training noise scores near-100% in lab tests yet fails badly on unseen real-world samples (poor **generalization**).\n- **Real-World AI Mistakes (False Alarm vs Missed Danger):** Every engineering classifier balances two asymmetric errors—a **False Alarm (False Positive)** triggers an unnecessary inspection stop or alert when safe, whereas a **Missed Danger (False Negative)** fails to flag a genuine bridge crack, boiler overheating, or medical pathology, often carrying far higher safety cost.',
    },
  },

  'ai:1:5': {
    intuition:
      'An **admissible** heuristic is an optimistic estimator that never quotes more than the true remaining cost—like guessing travel distance straight through buildings. **Consistency** goes one step further: every single road step obeys the triangle inequality, so total estimate $f(n)$ climbs smoothly and never dips backward.',
    definition:
      'A heuristic $h(n)$ is admissible if $0 \\le h(n) \\le h^*(n)$ everywhere (never overestimates true goal cost $h^*(n)$), consistent (monotonic) if $h(n) \\le c(n, a, n\') + h(n\')$ for every edge, and dominates $h_1$ if $h_2(n) \\ge h_1(n)$ for all $n$.',
    keyResults: [
      {
        formula: '$0 \\le h(n) \\le h^*(n)$',
        condition: 'Admissibility (with $h(\\text{Goal}) = 0$); sufficient for A* Tree optimality',
        units: 'cost units',
      },
      {
        formula: '$h(n) \\le c(n, a, n\') + h(n\')$',
        condition: 'Consistency (Monotonicity); guarantees $f(n\') \\ge f(n)$ and Graph optimality',
        units: 'cost units',
      },
      {
        formula: '$h_2(n) \\ge h_1(n) \\;\\forall n \\implies \\text{Nodes}(h_2) \\subseteq \\text{Nodes}(h_1)$',
        condition: 'Dominance among admissible heuristics reduces expansions',
        units: 'node expansions',
      },
    ],
    derivation: [
      'Proof that Consistency implies Admissibility by induction on path length $k$ to the goal: Base case $k=0$ at goal $G$ gives $h(G) = 0 \\le h^*(G) = 0$.',
      'Inductive step: Assume $h(n\') \\le h^*(n\')$ for optimal successor $n\'$ along a $k$-step optimal path from $n$ where $h^*(n) = c(n, a, n\') + h^*(n\')$.',
      'By consistency, $h(n) \\le c(n, a, n\') + h(n\') \\le c(n, a, n\') + h^*(n\') = h^*(n)$, proving admissibility.',
      'Monotonicity of $f(n)$: $f(n\') = g(n) + c(n, a, n\') + h(n\') \\ge g(n) + h(n) = f(n)$.',
      'Relaxed problems: Dropping physical constraints from a problem formulation automatically produces an admissible, consistent heuristic (e.g., 8-puzzle Manhattan distance drops collision constraints).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verify admissibility and edge-by-edge consistency on a graph',
        method:
          'Compute exact true shortest remaining costs $h^*(n)$ backward from Goal first, check $h(n) \\le h^*(n)$ at all nodes, then test $h(u) \\le c(u,v) + h(v)$ on every edge.',
      },
      {
        pattern: 'Compute and compare 8-puzzle heuristics ($h_1$ vs $h_2$)',
        method:
          'Count out-of-place tiles ($h_1$) and sum $|\\Delta r| + |\\Delta c|$ Manhattan steps ($h_2$), confirming $h_2 \\ge h_1$.',
      },
    ],
    workedExample: {
      title: 'Testing Heuristic Validity & 8-Puzzle Dominance Check',
      given: [
        'Part A Graph: $S \\to A\\;(2),\\; S \\to B\\;(5),\\; A \\to B\\;(1),\\; A \\to G\\;(6),\\; B \\to G\\;(3)$',
        'Two candidate heuristics: $h_A = \\{S:5, A:4, B:3, G:0\\}$ and $h_B = \\{S:6, A:5, B:2, G:0\\}$',
        'Part B 8-Puzzle Current: Row1 $[2,8,3]$, Row2 $[1,6,4]$, Row3 $[7,\\_,5]$ vs Goal Row1 $[1,2,3]$, Row2 $[8,\\_,4]$, Row3 $[7,6,5]$',
      ],
      steps: [
        '<b>Part A True costs $h^*$:</b> $h^*(G)=0,\\; h^*(B)=3,\\; h^*(A)=\\min(1+3, 6)=4,\\; h^*(S)=\\min(2+4, 5+3)=6$.',
        'Check $h_A$: Admissible ($5\\le 6,\\; 4\\le 4,\\; 3\\le 3,\\; 0\\le 0$). Edges: $S\\to A: 5 \\le 2+4$; $S\\to B: 5 \\le 5+3$; $A\\to B: 4 \\le 1+3$; $A\\to G: 4 \\le 6+0$; $B\\to G: 3 \\le 3+0$. Thus $h_A$ is BOTH admissible and consistent.',
        'Check $h_B$: At $A$, $h_B(A) = 5 > h^*(A) = 4$ (violates admissibility) and on edge $A\\to B$, $5 > 1 + 2 = 3$ (violates consistency).',
        '<b>Part B 8-Puzzle:</b> Tiles $3, 4, 5, 7$ are at goal spots ($d=0$). Misplaced tiles: $1$ (dist $1$), $2$ (dist $1$), $6$ (dist $1$), $8$ (dist $|0-1|+|1-0| = 2$).',
        'Compute scores: Misplaced $h_1 = 4$; Manhattan $h_2 = 1 + 1 + 1 + 2 = 5$. Since $h_2 \\ge h_1$, Manhattan dominates.',
      ],
      answer:
        '$h_A$ is valid (admissible and consistent) while $h_B$ fails at $A$; for the 8-puzzle board, $h_1 = 4$ and $h_2 = 5$ (dominant).',
    },
    commonMistakes: [
      {
        slip: 'Assuming admissibility automatically implies consistency.',
        correction:
          'Consistency implies admissibility, NOT the reverse; you can craft an admissible heuristic that dips down along an edge and breaks Graph Search.',
      },
      {
        slip: 'Saying a dominating heuristic expands strictly fewer nodes in all cases.',
        correction:
          'Except for tie-breaking when $f(n) = C^*$, $h_2$ expands fewer or equal nodes than $h_1$; never state strictly fewer without noting ties.',
      },
    ],
    examAnswerSkeleton: [
      'Define Admissibility ($0 \\le h(n) \\le h^*(n)$) and Consistency ($h(n) \\le c(n,a,n\') + h(n\')$).',
      'Prove Consistency $\\implies$ Admissibility via induction from Goal upward.',
      'Prove $f(n)$ monotonicity along edges and explain why Graph Search relies on consistency.',
      'Define Dominance ($h_2 \\ge h_1$) and show how problem relaxation (e.g., 8-puzzle Manhattan) derives valid heuristics.',
    ],
    checkYourself: [
      {
        q: 'If $h_1(n)$ and $h_2(n)$ are both admissible heuristics, is $h_3(n) = \\max(h_1(n), h_2(n))$ also admissible and preferable?',
        a: 'Yes! Since both are $\\le h^*(n)$, their maximum is still $\\le h^*(n)$, and $\\max(h_1, h_2)$ dominates both individual heuristics.',
      },
      {
        q: 'What does $h(\\text{Goal})$ equal in any valid admissible heuristic?',
        a: 'Zero, because $0 \\le h(\\text{Goal}) \\le h^*(\\text{Goal}) = 0$.',
      },
    ],
  },

  'ai:1:6': {
    intuition:
      'Imagine climbing a foggy mountain range with a flashlight that shows only one step in every direction: **Hill Climbing** always steps onto the steepest adjacent point higher than your boots, stopping dead the moment every neighboring step goes flat or down—even if a towering summit lies just across a nearby dip.',
    definition:
      'Hill Climbing (greedy local search) maintains a single current state $s_t$ in $\\mathcal{O}(1)$ path memory and iteratively moves to the highest-evaluating neighbor $\\arg\\max_{s\' \\in N(s_t)} f(s\')$, terminating once no neighbor strictly improves $f(s_t)$.',
    keyResults: [
      {
        formula: '$s_{t+1} = \\arg\\max_{s\' \\in \\text{Neighbors}(s_t)} f(s\'), \\quad \\text{halt if } f(s_{t+1}) \\le f(s_t)$',
        condition: 'Steepest-ascent loop; memory $= \\mathcal{O}(1)$ state',
        units: 'objective score',
      },
      {
        formula: '$P(\\text{success after } k \\text{ restarts}) = 1 - (1 - p)^k$',
        condition: 'Random-restart probability approaching $1$ when single-run success rate is $p > 0$',
        units: 'probability [0, 1]',
      },
    ],
    derivation: [
      'Because Hill Climbing discards the search tree and stores only the active state $s_t$, it scales easily to continuous or huge combinatorial optimization problems (e.g., scheduling, circuit layout) where only the final configuration matters.',
      'Three geometric traps stall greedy ascent: (1) Local Maxima (peaks lower than the global optimum where all neighbors drop), (2) Plateaus/Shoulders (flat spans where neighbors tie in score), and (3) Ridges (narrow elevated spines aligned diagonally so orthogonal single steps all descend).',
      'Sideways moves allow climbing across shoulders up to a capped step count, while Random-Restart Hill Climbing turns local traps into asymptotic completeness via independent randomized trials.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Trace Steepest-Ascent Hill Climbing and diagnose traps',
        method:
          'Follow highest neighbor values step-by-step until reaching a peak or plateau, then identify why Global Max was missed.',
      },
      {
        pattern: 'Contrast variants of Hill Climbing',
        method:
          'Differentiate Steepest-Ascent (best neighbor), First-Choice (first improving random neighbor), Stochastic, and Random-Restart Hill Climbing.',
      },
    ],
    workedExample: {
      title: 'Local Maximum Trap & Random-Restart Recovery on a 1D Landscape',
      given: [
        'States $x \\in \\{0, 1, 2, 3, 4, 5, 6, 7\\}$ with neighbor move $x \\pm 1$',
        'Objective heights: $f(0)=2, f(1)=5, f(2)=8, f(3)=6, f(4)=6, f(5)=9, f(6)=14, f(7)=11$',
      ],
      steps: [
        'Run 1 from $x_0 = 0$: $f(0)=2 \\to$ neighbor $1$ has $f(1)=5 > 2$; move to $x=1$.',
        'At $x=1$: compare $f(0)=2$ vs $f(2)=8 \\implies$ move to $x=2\\;(f=8)$.',
        'At $x=2$: neighbors $f(1)=5$ and $f(3)=6$ are both $\\le 8 \\implies$ algorithm halts at Local Maximum $x=2\\;(f=8)$!',
        'Also note the flat plateau between $x=3\\;(6)$ and $x=4\\;(6)$ if sideways moves are disallowed.',
        'Run 2 (Random Restart at $x_0 = 4$): allowing sideways or starting at $x_0 = 4$ moves $4(6) \\to 5(9) \\to 6(14)$, reaching Global Maximum $x=6\\;(f=14)$.',
      ],
      answer:
        'Steepest-ascent from $x=0$ traps at Local Max $x=2\\;(f=8)$; Random Restart from $x=4$ finds Global Max $x=6\\;(f=14)$.',
    },
    commonMistakes: [
      {
        slip: 'Conflating discrete Hill Climbing with continuous Gradient Descent.',
        correction:
          'Hill Climbing evaluates discrete neighbors (or moves uphill directly without partial derivatives), whereas Gradient Descent follows analytic derivatives $-\\nabla f$ downhill.',
      },
      {
        slip: 'Claiming sideways moves can run indefinitely without risk.',
        correction:
          'Unbounded sideways moves loop forever on a strictly flat plateau, so implementations cap consecutive sideways steps (e.g., max 100).',
      },
    ],
    examAnswerSkeleton: [
      'Define Hill Climbing as greedy $\\mathcal{O}(1)$-memory local search maximizing $f(s)$.',
      'Sketch a 1D/2D landscape labeling Global Maximum, Local Maximum, Plateau/Shoulder, and Ridge.',
      'Explain all three failure modes clearly.',
      'Describe Random-Restart and Stochastic variants as remedies restoring near-completeness.',
    ],
    checkYourself: [
      {
        q: 'Why can a Ridge defeat steepest-ascent even though it slopes upward overall?',
        a: 'If the ridge runs diagonally while valid actions step only north/south/east/west, every single-axis step drops down the steep flank of the ridge.',
      },
      {
        q: 'When do engineers prefer local search over A*?',
        a: 'When the path history to reach the state is irrelevant (e.g., VLSI chip placement or timetable optimization) and memory is too small for a frontier.',
      },
    ],
  },

  'ai:1:7': {
    intuition:
      'Blacksmiths cool glowing steel slowly (**annealing**) so atoms have enough thermal bounce early on to escape awkward crystal kinks before freezing into a rock-solid minimum-energy lattice. **Simulated Annealing** copies that physics: at high "temperature" $T$, it willingly accepts bad downhill jumps to escape traps, gradually tightening into pure hill climbing as $T \\to 0$.',
    definition:
      'Simulated Annealing is a probabilistic local search algorithm that always accepts improving moves ($\\Delta E > 0$) and accepts worsening moves ($\\Delta E < 0$) with Boltzmann probability $P = e^{\\Delta E / T}$ governed by a gradually decreasing temperature schedule $T(t)$.',
    keyResults: [
      {
        formula: '$P(\\text{accept}) = \\begin{cases} 1 & \\Delta E > 0 \\\\ e^{\\Delta E / T} & \\Delta E < 0 \\end{cases}$',
        condition: 'Maximizing score $E(s)$ where $\\Delta E = E(s\') - E(s)$; invert sign when minimizing cost',
        units: 'probability [0, 1]',
      },
      {
        formula: '$T(t) \\ge \\frac{c}{\\log(1 + t)} \\implies \\lim_{t\\to\\infty} P(s_t = s^*) = 1$',
        condition: 'Sufficiently slow logarithmic cooling guarantees asymptotic global convergence',
        units: 'temperature units',
      },
    ],
    derivation: [
      'When maximizing objective $E$, moving to a worse neighbor gives $\\Delta E = E_{\\text{next}} - E_{\\text{curr}} < 0$.',
      'At high temperature ($T \\gg |\\Delta E|$), the ratio $\\Delta E / T \\approx 0$, so $e^{\\Delta E / T} \\approx 1$: nearly every worse move is accepted, letting the state jump freely across valleys.',
      'As $T$ cools toward $0$, $\\Delta E / T \\to -\\infty$, driving $e^{\\Delta E / T} \\to 0$: worse jumps cease and the state settles inside a deep basin.',
      'Crucially, larger downward drops (more negative $\\Delta E$) are exponentially less likely to be accepted than mild dips.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Compute Boltzmann acceptance probability at high vs low $T$',
        method:
          'Calculate $\\Delta E = E_{\\text{next}} - E_{\\text{curr}}$ (check max vs min sign!) and evaluate $e^{\\Delta E / T}$.',
      },
      {
        pattern: 'Explain physical annealing analogy and cooling schedule trade-off',
        method:
          'Contrast fast quenching (gets trapped in brittle local optimum) against slow cooling (reaches global optimum at higher runtime).',
      },
    ],
    workedExample: {
      title: 'Boltzmann Acceptance Probability Across Cooling Stages',
      given: [
        'Objective maximization state energy $E_{\\text{curr}} = 42$, candidate worse neighbor $E_{\\text{next}} = 39$',
        'Evaluate at High Temperature $T_1 = 10$ and Cool Temperature $T_2 = 1$',
      ],
      steps: [
        'Compute score change: $\\Delta E = E_{\\text{next}} - E_{\\text{curr}} = 39 - 42 = -3 < 0$ (worse move).',
        'At $T_1 = 10$: $P_1 = e^{-3/10} = e^{-0.3} \\approx 0.7408$ ($74.1\\%$ chance of accepting the dip to explore).',
        'At $T_2 = 1$: $P_2 = e^{-3/1} = e^{-3} \\approx 0.0498$ ($5.0\\%$ chance—almost purely greedy).',
      ],
      answer:
        'Acceptance drops from $74.1\\%$ at $T=10$ down to $5.0\\%$ at $T=1$, transitioning smoothly from exploration to exploitation.',
    },
    commonMistakes: [
      {
        slip: 'Multiplying $\\Delta E$ by $T$ ($e^{\\Delta E \\cdot T}$) instead of dividing by $T$.',
        correction:
          '$T$ belongs in the denominator ($e^{\\Delta E / T}$) so shrinking $T$ magnifies negative exponents and forces acceptance toward $0$.',
      },
      {
        slip: 'Using $e^{\\Delta E / T}$ with $\\Delta E > 0$ when minimizing cost.',
        correction:
          'When minimizing cost $C$, a worse move has $\\Delta C = C_{\\text{next}} - C_{\\text{curr}} > 0$, so write $P = e^{-\\Delta C / T}$.',
      },
    ],
    examAnswerSkeleton: [
      'Explain Simulated Annealing’s motivation: escaping local maxima via controlled uphill/downhill probabilistic jumps.',
      'Write the piecewise acceptance rule with Boltzmann probability $P = \\exp(\\Delta E / T)$.',
      'Analyze limiting behavior at $T \\to \\infty$ (random walk) vs $T \\to 0$ (greedy hill climbing).',
      'Explain the metallurgical cooling analogy and the slow-cooling asymptotic convergence guarantee.',
    ],
    checkYourself: [
      {
        q: 'If a random neighbor yields $\\Delta E = +2$ while maximizing score, what is its acceptance probability regardless of $T$?',
        a: '$1.0$ ($100\\%$): strictly better moves are always accepted.',
      },
      {
        q: 'What happens if the cooling schedule drops $T$ too rapidly (quenching)?',
        a: 'The search loses escape probability early and freezes inside an inferior local optimum.',
      },
    ],
  },

  'ai:1:8': {
    intuition:
      'In a two-player board game, you cannot choose your best opening move assuming your rival will blunder; you assume a flawless adversary (**MIN**) will always steer you into the worst score available from any position you hand over. **Minimax** works backward from terminal scores so **MAX** secures the highest guaranteed floor.',
    definition:
      'Minimax is a recursive depth-first game-tree evaluation algorithm for deterministic, two-player, zero-sum, perfect-information games that computes optimal play by alternating $\\max$ (our turn) and $\\min$ (adversary’s turn) upward from terminal utilities.',
    keyResults: [
      {
        formula: '$V(s) = \\begin{cases} \\text{Utility}(s) & \\text{if Terminal}(s) \\\\ \\max_{a} V(\\text{Result}(s,a)) & \\text{if Player}(s)=\\text{MAX} \\\\ \\min_{a} V(\\text{Result}(s,a)) & \\text{if Player}(s)=\\text{MIN} \\end{cases}$',
        condition: 'Exact zero-sum optimal value recursion',
        units: 'game utility score',
      },
      {
        formula: '$T = \\mathcal{O}(b^m), \\quad S = \\mathcal{O}(bm)$',
        condition: 'Depth-first traversal over branching factor $b$ and max depth $m$',
        units: 'nodes / stack frames',
      },
    ],
    derivation: [
      'Bottom-up base case: Terminal boards (win/loss/draw) have exact known payoff values $\\text{Utility}(s)$ for MAX (since zero-sum implies MIN’s payoff is $-\\text{Utility}(s)$).',
      'At any MIN ply directly above terminals, a rational opponent selects the child yielding the minimum value to MAX.',
      'Moving one level up to MAX, MAX knows exactly which value MIN will force down each branch, so MAX picks the branch maximizing that guaranteed minimum.',
      'Evaluating the full tree recursively via DFS takes $\\mathcal{O}(bm)$ stack space and $\\mathcal{O}(b^m)$ time; for deep games like chess, search stops at ply cutoff $d$ using a heuristic evaluation function $\\text{Eval}(s)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Back up terminal utilities on a 2-ply or 3-ply game tree',
        method:
          'Propagate values upward level-by-level, applying $\\max$ at MAX nodes and $\\min$ at MIN nodes, then report the root optimal move.',
      },
      {
        pattern: 'State game assumptions and complexity limits',
        method:
          'List two-player, alternating, deterministic, zero-sum, perfect information, plus $\\mathcal{O}(b^m)$ time and $\\mathcal{O}(bm)$ space.',
      },
    ],
    workedExample: {
      title: '3-Ply (MAX–MIN–MAX) Game Tree Minimax Evaluation',
      given: [
        'Root $A$ (MAX) branches to $B, C$ (MIN)',
        '$B$ (MIN) branches to $D, E$ (MAX); $C$ (MIN) branches to $F, G$ (MAX)',
        'Terminal leaf utilities: $D\\to[4, 7],\\; E\\to[2, 5],\\; F\\to[9, 1],\\; G\\to[6, 3]$',
      ],
      steps: [
        'Level 2 (MAX nodes): $V(D) = \\max(4, 7) = 7$; $V(E) = \\max(2, 5) = 5$; $V(F) = \\max(9, 1) = 9$; $V(G) = \\max(6, 3) = 6$.',
        'Level 1 (MIN nodes): $V(B) = \\min(V(D), V(E)) = \\min(7, 5) = 5$; $V(C) = \\min(V(F), V(G)) = \\min(9, 6) = 6$.',
        'Level 0 (Root MAX): $V(A) = \\max(V(B), V(C)) = \\max(5, 6) = 6$.',
      ],
      answer:
        'Root minimax value is $6$; MAX chooses optimal move toward $C$ (expecting $C \\to G \\to 6$).',
    },
    commonMistakes: [
      {
        slip: 'Taking $\\max$ at every level or swapping $\\max$ and $\\min$ labels.',
        correction:
          'Verify the player label on each horizontal row before evaluating: MAX maximizes, MIN minimizes.',
      },
      {
        slip: 'Assuming Minimax guarantees a win even against a suboptimal opponent.',
        correction:
          'Minimax guarantees AT LEAST the minimax value against optimal play; against a blundering opponent, MAX achieves that value or even better (though another risky trap could score higher only if the opponent errs).',
      },
    ],
    examAnswerSkeleton: [
      'State Minimax assumptions: deterministic, two-player, zero-sum, perfect information.',
      'Write the piecewise recursive equation for $V(s)$ across Terminal, MAX, and MIN states.',
      'Draw and trace a clean 2- or 3-ply tree showing bottom-up backed-up numbers.',
      'State completeness, optimality against rational opponent, $\\mathcal{O}(b^m)$ time, and $\\mathcal{O}(bm)$ space.',
    ],
    checkYourself: [
      {
        q: 'Why can’t raw Minimax reach terminal leaves in full chess ($b \\approx 35, m \\approx 80$)?',
        a: 'Because $35^{80}$ nodes far exceed the atoms in the observable universe; practical engines apply depth cutoffs with static board evaluators and Alpha-Beta pruning.',
      },
      {
        q: 'How does Minimax generalize if chance dice rolls are added (e.g., Backgammon)?',
        a: 'Expectiminimax adds CHANCE nodes between turns that compute probability-weighted averages $\\sum P(r) V(\\text{Result}(s, r))$.',
      },
    ],
  },

  'ai:1:9': {
    intuition:
      'Suppose you already hold a guaranteed score of $6$ from your left opening move, and while peeking down your right move your opponent immediately shows an option that forces you down to $5$ or worse. Why waste time inspecting the rest of the right subtree? **Alpha-Beta Pruning** cuts off any branch once bounds cross ($\\alpha \\ge \\beta$), returning the exact same optimal move far faster.',
    definition:
      'Alpha-Beta Pruning is a branch-and-bound optimization of Minimax tracking $\\alpha$ (MAX’s best guaranteed lower bound along the path) and $\\beta$ (MIN’s best guaranteed upper bound), pruning remaining siblings immediately whenever $\\alpha \\ge \\beta$.',
    keyResults: [
      {
        formula: '$\\text{Prune remaining children whenever } \\alpha \\ge \\beta$',
        condition: 'Exact equivalence to full Minimax (zero change to root optimal decision)',
        units: 'cutoff condition',
      },
      {
        formula: '$T_{\\text{best}} = \\mathcal{O}(b^{m/2}), \\quad T_{\\text{worst}} = \\mathcal{O}(b^m)$',
        condition: 'Best-case ideal move ordering effectively doubles searchable depth for the same compute',
        units: 'evaluated nodes',
      },
    ],
    derivation: [
      'Initialize root bounds $(\\alpha, \\beta) = (-\\infty, +\\infty)$ and pass current $(\\alpha, \\beta)$ downward during DFS.',
      'At a MAX node $n$: evaluate child $v$; update $\\alpha = \\max(\\alpha, v)$. Since an ancestor MIN guarantees $\\le \\beta$, if $\\alpha \\ge \\beta$ then ancestor MIN will never allow play into $n$, so prune $n$’s remaining children immediately.',
      'At a MIN node $n$: evaluate child $v$; update $\\beta = \\min(\\beta, v)$. Since an ancestor MAX guarantees $\\ge \\alpha$, if $\\beta \\le \\alpha$ ($\text{i.e., } \\alpha \\ge \\beta$) then ancestor MAX will never pick this branch, so prune immediately.',
      'With perfect move ordering (strongest moves inspected first), complexity shrinks from $\\mathcal{O}(b^m)$ to $\\mathcal{O}(b^{m/2})$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Trace $(\\alpha, \\beta)$ updates and mark exact pruned subtrees',
        method:
          'Perform left-to-right DFS, write $(\\alpha, \\beta)$ beside every visited node as values update, stop siblings the instant $\\alpha \\ge \\beta$, and list pruned leaves.',
      },
      {
        pattern: 'Calculate effective branching factor and depth gain',
        method:
          'Explain why $\\mathcal{O}(b^{m/2}) = \\mathcal{O}((\\sqrt{b})^m)$ halves effective exponent (or doubles depth).',
      },
    ],
    workedExample: {
      title: 'Step-by-Step Alpha-Beta Pruning Trace on a 3-Ply Tree',
      given: [
        'Root $A$ (MAX) $\\to B, C$ (MIN); $B \\to D, E$ (MAX); $C \\to F, G$ (MAX)',
        'Terminal leaves (left-to-right): $D\\to[5, 6],\\; E\\to[7, 4],\\; F\\to[3, 5],\\; G\\to[2, 9]$',
      ],
      steps: [
        '1. Root $A$ starts $(\\alpha=-\\infty, \\beta=+\\infty)$ and descends to $B\\;(-\\infty, +\\infty)$, then $D\\;(-\\infty, +\\infty)$.',
        '2. $D$ (MAX) inspects $5$ ($\\alpha=5$) and $6$ ($\\alpha=6$), returning $6$ to $B$.',
        '3. $B$ (MIN) updates $\\beta = \\min(+\\infty, 6) = 6$; bounds $(-\\infty, 6)$. Since $\\alpha < \\beta$, descend to $E\\;(-\\infty, 6)$.',
        '4. $E$ (MAX) inspects left leaf $7$: $v=7,\\; \\alpha = \\max(-\\infty, 7) = 7$. Now $\\alpha=7 \\ge \\beta=6 \\implies$ <b>ALPHA-CUTOFF! Prune leaf $4$ under $E$.</b> $E$ returns $7$.',
        '5. $B$ (MIN) computes $\\min(6, 7) = 6$, returning $6$ to $A$. $A$ (MAX) sets $\\alpha = 6$; bounds $(6, +\\infty)$.',
        '6. $A$ descends to $C$ (MIN) with $(6, +\\infty)$, then $F$ (MAX) with $(6, +\\infty)$. $F$ inspects $3$ and $5$, returning $5$ (while $\\alpha$ stays $6$).',
        '7. $C$ (MIN) updates $\\beta = \\min(+\\infty, 5) = 5$. Now $\\alpha=6 \\ge \\beta=5 \\implies$ <b>BETA-CUTOFF! Prune entire $G$ subtree (leaves $2$ and $9$ skipped).</b> $C$ returns $5$.',
        '8. $A$ chooses $\\max(6, 5) = 6$ via branch $B$.',
      ],
      answer:
        'Root minimax value is $6$ (move $B$); Alpha-Beta evaluated only $5$ of $8$ leaves, pruning $3$ leaves ($4, 2, 9$).',
    },
    commonMistakes: [
      {
        slip: 'Pruning only on strict inequality $\\alpha > \\beta$ instead of $\\alpha \\ge \\beta$.',
        correction:
          'When $\\alpha = \\beta$, the alternative branch already secures at least that exact score, so any sibling cannot strictly improve the parent’s choice—prune immediately at $\\alpha \\ge \\beta$.',
      },
      {
        slip: 'Updating $\\alpha$ directly inside a MIN node or $\\beta$ inside a MAX node.',
        correction:
          'Only MAX nodes raise $\\alpha$, and only MIN nodes lower $\\beta$; bounds are merely inherited downward during recursion.',
      },
    ],
    examAnswerSkeleton: [
      'Define $\\alpha$ (best already guaranteed score for MAX) and $\\beta$ (best guaranteed upper score for MIN).',
      'State update rules at MAX and MIN nodes and the exact cutoff criterion $\\alpha \\ge \\beta$.',
      'Trace a complete left-to-right 3-ply tree logging $(\\alpha, \\beta)$ and marking pruned branches.',
      'State best-case time complexity $\\mathcal{O}(b^{m/2})$ and explain why move ordering governs pruning savings.',
    ],
    checkYourself: [
      {
        q: 'Can Alpha-Beta pruning ever return a different move at the root than plain Minimax?',
        a: 'No; it strictly eliminates branches provably incapable of altering the backed-up root score.',
      },
      {
        q: 'Why does evaluating the worst moves first eliminate all Alpha-Beta speedups?',
        a: 'If bounds keep widening gradually instead of starting tight, $\\alpha$ never reaches $\\beta$ early, degrading runtime back to $\\mathcal{O}(b^m)$.',
      },
    ],
  },

  'ai:1:10': {
    intuition:
      'Instead of treating a Sudoku or exam-timetable state as an opaque black box, **Constraint Satisfaction** cracks it open into named slots (variables), allowed options (domains), and compatibility rules (constraints). As soon as you color one region Red, neighboring domains instantly shrink—spotting dead ends steps ahead without futile wandering.',
    definition:
      'A Constraint Satisfaction Problem (CSP) is specified as $\\langle X, D, C \\rangle$—variables $X_i$, value domains $D_i$, and scope-relation constraints $C_j$—and solved by backtracking DFS combined with variable/value heuristics (MRV, Degree, LCV) and constraint propagation (Forward Checking / AC-3).',
    keyResults: [
      {
        formula: '$\\text{CSP} = \\langle X, D, C \\rangle, \\quad C_j = \\langle \\text{scope}_j, \\text{rel}_j \\rangle$',
        condition: 'Consistent complete assignment assigns every $X_i \\in D_i$ while satisfying all $C_j$',
        units: 'problem tuple',
      },
      {
        formula: '$\\text{Worst-case Backtracking leaves} = d^n \\ll n!\\,d^n$',
        condition: 'Exploiting assignment commutativity collapses tree branching to $d$ per level',
        units: 'search nodes',
      },
    ],
    derivation: [
      'Commutativity property: In standard search, assigning variable order creates $n!\\,d^n$ leaf permutations; because CSP variable assignment order does not alter final consistency, backtracking fixes one variable per depth, cutting leaves to $d^n$.',
      'MRV (Minimum Remaining Values, "fail-first") selects the unassigned variable with fewest surviving legal values so inevitable conflicts trigger immediate backtracking.',
      'Degree heuristic breaks MRV ties by picking the variable touching the most unassigned constraints; LCV (Least Constraining Value, "fail-last") tests the value ruling out the fewest neighbor options first.',
      'Forward Checking deletes inconsistent values from unassigned neighbors immediately after each assignment, halting early whenever any neighbor domain empties.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Formulate map coloring, N-Queens, or timetable scheduling as $\\langle X, D, C \\rangle$',
        method:
          'Define variables, explicit finite domains, and pairwise/global constraints, then draw the constraint graph.',
      },
      {
        pattern: 'Trace Backtracking with MRV and Forward Checking',
        method:
          'Track remaining domain sets beside each node, pick smallest-domain variable via MRV (tie-break by Degree), and cross off conflicted neighbor values.',
      },
    ],
    workedExample: {
      title: '4-Tower Radio Frequency CSP with Degree, MRV & Forward Checking',
      given: [
        'Variables $X = \\{T_1, T_2, T_3, T_4\\}$, shared domain $D = \\{f_1, f_2, f_3\\}$',
        'Interference constraints ($\\neq$): $(T_1, T_2),\\; (T_1, T_3),\\; (T_2, T_3),\\; (T_2, T_4),\\; (T_3, T_4)$',
      ],
      steps: [
        '<b>Step 1 (Degree tie-break):</b> All four towers start with $|D|=3$; degrees are $\\deg(T_2)=3,\\; \\deg(T_3)=3,\\; \\deg(T_1)=2,\\; \\deg(T_4)=2$. Pick $T_2 = f_1$.',
        '<b>Forward Check after $T_2=f_1$:</b> Prune $f_1$ from neighbors $T_1, T_3, T_4 \\implies D(T_1)=D(T_3)=D(T_4)=\\{f_2, f_3\\}$.',
        '<b>Step 2 (MRV + Degree):</b> $T_1, T_3, T_4$ each have $|D|=2$; $T_3$ has highest unassigned degree ($T_1, T_4$). Assign $T_3 = f_2$.',
        '<b>Forward Check after $T_3=f_2$:</b> Prune $f_2$ from $T_1, T_4 \\implies D(T_1)=\\{f_3\\},\\; D(T_4)=\\{f_3\\}$ (since $(T_1, T_4)$ has no edge!).',
        '<b>Step 3 (MRV):</b> Assign $T_1 = f_3$ and $T_4 = f_3$. Check all 5 constraints: $(f_3,f_1), (f_3,f_2), (f_1,f_2), (f_1,f_3), (f_2,f_3)$—all distinct!',
      ],
      answer:
        'Zero-backtrack assignment: $T_1 = f_3,\\; T_2 = f_1,\\; T_3 = f_2,\\; T_4 = f_3$.',
    },
    commonMistakes: [
      {
        slip: 'Confusing MRV (variable choice) with LCV (value choice).',
        correction:
          'MRV chooses WHICH variable to fill next (pick the tightest/hardest variable first); LCV chooses WHICH value to try first (pick the least restrictive option so others stay flexible).',
      },
      {
        slip: 'Thinking Forward Checking detects every indirect conflict across unassigned neighbors.',
        correction:
          'Forward Checking propagates only across edges touching the newly assigned variable; checking indirect unassigned pairs requires Arc Consistency (AC-3).',
      },
    ],
    examAnswerSkeleton: [
      'Formally define a CSP as $\\langle X, D, C \\rangle$ with an example constraint graph.',
      'Explain why commutativity makes Backtracking vastly smaller than naive search.',
      'State and contrast MRV, Degree, and LCV heuristics.',
      'Trace Forward Checking shrinking neighbor domains early to prevent wasted search.',
    ],
    checkYourself: [
      {
        q: 'Why do we want to fail-first on variable selection (MRV) yet fail-last on value selection (LCV)?',
        a: 'Every variable must eventually be assigned, so solving the hardest variable early avoids wasted work; by contrast, we only need ONE valid value, so trying the loosest value first maximizes success probability.',
      },
      {
        q: 'What does Arc Consistency (AC-3) enforce for every directed arc $(X_i, X_j)$?',
        a: 'Every value remaining in $D_i$ must have at least one compatible partner in $D_j$ satisfying constraint $C_{ij}$.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 2 — Flowchart & Decision Tree Rules, Classification vs Regression & Clustering',
      summary:
        '- **Intuitive Decision Making (Flowcharts & Decision Trees):** Before entropy math, AI rule logic can be drawn directly as visual **flowcharts** or **decision trees**—branching sequentially on clear yes/no engineering tests (e.g., `Vibration > threshold? -> Yes -> Inspect Bearing; No -> Check Temperature?`).\n- **Predicting Categories vs Numbers (Supervised):** **Classification** predicts a discrete label (`concrete crack` vs `no crack`), whereas **Regression** predicts a continuous quantity (`peak substation kW load`).\n- **Discovering Groups (Unsupervised Clustering):** Without predefined class labels, **Clustering** automatically groups unlabeled observations by similarity—such as sorting field soil samples or separating healthy vs worn turbine vibration states.',
    },
  },
  ...AI_UNIT2_DEPTH,
  ...AI_UNIT3_DEPTH,
  ...AI_UNIT4_DEPTH,
};
