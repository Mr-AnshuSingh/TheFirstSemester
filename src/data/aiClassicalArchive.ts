import { QuizQuestion, Subject, TopicContent, TopicDepth, UnitStory } from '@/types/syllabus';
import { AI_TOPIC_CONTENT as ARCHIVE_TOPICS, AI_UNIT_STORIES as ARCHIVE_STORIES } from './classicalAi/ai';
import { AI_DEPTH as ARCHIVE_DEPTH } from './depth/aiClassical';

const S = (w: number, h: number, b: string) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${b}</svg>`;
const L = (a: number, b: number, c: number, d: number, k = 'l') =>
  `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="${k}"/>`;
const escT = (s: string) => String(s).replace(/&(?!(lt|gt|amp);)/g, '&amp;').replace(/</g, '&lt;');
const T = (x: number, y: number, s: string, k = 't', an = 'start') =>
  `<text x="${x}" y="${y}" class="${k}" text-anchor="${an}">${escT(s)}</text>`;
const P = (d: string, k = 'l', m = '') => `<path d="${d}" class="${k}" ${m}/>`;
const C = (x: number, y: number, r: number, k = 'l') =>
  `<circle cx="${x}" cy="${y}" r="${r}" class="${k}"/>`;
const R = (x: number, y: number, w: number, h: number, k = 'l') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${k}"/>`;
const LA = (a: number, b: number, c: number, d: number, k = 'a') =>
  `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="${k}" marker-end="url(#ar)"/>`;

export const CLASSICAL_AI_SUBJECT: Subject = {
  id: 'ai',
  code: '100105-ARCHIVE',
  name: 'Classical AI Foundations Archive (Agents, Search, Logic, Bayes & ML)',
  co: 'AI Archive',
  sub: 'Preserved Classical Syllabus Reference · 5 Units · 39 Topics',
  fac: 'Mr. Nauman Jawaid',
  cr: 3,
  tag: 'Complete Classical AI Archive: PEAS, BFS/DFS, A*, Alpha-Beta, Resolution, Bayes Nets & Perceptron.',
  why: 'Preserved from the previous curriculum so students practicing classical search trees, propositional resolution, Bayesian inference, and perceptron weight updates lose zero notes, diagrams, or worked examples.',
  eff: 3,
  ret: 4,
  tint: '#363936',
  bg: '#161a16',
  call: 'Classical AI Reference',
  units: [
    {
      t: 'Introduction to Artificial Intelligence',
      h: '8h',
      topics: [
        'What is AI; history and evolution',
        'Foundations: philosophy, mathematics, cognitive science',
        '★ Intelligent agents: agent–environment interaction and PEAS',
        '★ Types of environments',
        '★ Types of agents: simple reflex, model-based, goal-based, utility-based, learning',
        'Overview of AI application domains across engineering disciplines',
      ],
      s: 'An agent is anything that senses its surroundings and acts on them, like a thermostat or a self-driving car. PEAS is a checklist for describing one: how it is judged (Performance), where it works (Environment), what it can do (Actuators), what it can sense (Sensors). Environments are classified by questions like “can it see everything?” and “does the world change while it thinks?”. The five agent types are a ladder: from “if this then that” up to “learns from experience”.',
      k: [
        'PEAS = Performance measure, Environment, Actuators, Sensors',
        'Environment axes: observable / partly, deterministic / stochastic, episodic / sequential, static / dynamic, discrete / continuous, single / multi-agent',
        'Agent ladder: simple reflex → model-based → goal-based → utility-based → learning',
        'Reflex agent has no memory; model-based keeps internal state',
        'Utility-based picks the best action when goals alone are not enough',
      ],
    },
    {
      t: 'Problem Solving by Search',
      h: '9h',
      topics: [
        '★ Problem formulation and state-space representation',
        '★ Uninformed search: BFS and DFS',
        'Uniform cost, depth-limited and iterative deepening search',
        '★ Greedy best-first search',
        '★ A* algorithm',
        '★ Heuristic design: admissibility and consistency',
        'Local search: hill climbing',
        'Simulated annealing (concept)',
        '★ Adversarial search: minimax',
        '★ Alpha-beta pruning',
        'Constraint satisfaction problems: concept and backtracking (overview)',
      ],
      s: 'Search means exploring a tree of choices. BFS explores level by level, like ripples in a pond, so it always finds the shortest path in steps. DFS dives down one branch first, like exploring a maze with one hand on the wall. A* is smart BFS: it scores each option as “cost so far” plus “my optimistic guess to the goal” and always expands the lowest score. In two-player games, minimax assumes the opponent plays perfectly, and alpha-beta skips branches that cannot change the final decision.',
      k: [
        'A*: f(n) = g(n) + h(n)',
        'Admissible: h(n) ≤ true cost h*(n); consistent: h(n) ≤ c(n, n′) + h(n′)',
        'BFS: complete, optimal for equal step cost, O(bᵈ) time and space',
        'DFS: O(bm) space, not guaranteed to find shortest path',
        'Iterative deepening = DFS memory with BFS completeness',
        'Alpha-beta: prune when α ≥ β; best case examines about b^(m/2) nodes',
      ],
    },
    {
      t: 'Knowledge Representation and Reasoning',
      h: '8h',
      topics: [
        'Knowledge representation issues; propositional logic syntax and semantics',
        '★ Inference in propositional logic: resolution',
        'First-order predicate logic: syntax and quantifiers',
        '★ Forward chaining',
        '★ Backward chaining',
        'Resolution in first-order logic (concept)',
        'Semantic networks and frames',
        'Rule-based (production) systems',
      ],
      s: 'Logic lets a machine be certain. To prove a claim by resolution you assume the claim is false, add it to what you know, and keep combining clauses until you reach an obvious contradiction, the empty clause. Forward chaining starts from known facts and fires rules until the goal appears; backward chaining starts from the goal and asks “what would I need to prove first?”. A semantic network is a map of things and the links between them.',
      k: [
        'Modus ponens: from P and P → Q, conclude Q',
        'Resolution: (A ∨ B) and (¬A ∨ C) give (B ∨ C)',
        'To prove α: add ¬α to the KB, derive the empty clause',
        'Forward chaining is data-driven; backward chaining is goal-driven',
        '∀ usually pairs with →; ∃ usually pairs with ∧',
        'Convert to CNF before resolving',
      ],
    },
    {
      t: 'Reasoning Under Uncertainty',
      h: '7h',
      topics: [
        'Sources of uncertainty; review of probability theory',
        '★ Bayes’ theorem and its application',
        '★ Bayesian networks: representation and manual inference',
        'Introduction to fuzzy logic and fuzzy sets',
        'Certainty factors and rule-based uncertainty (overview)',
      ],
      s: 'Bayes’ theorem updates a belief when new evidence arrives, like revising “it will rain” after you see dark clouds. A Bayesian network draws which things cause which, and each node stores how likely it is given its parents. Fuzzy logic replaces “hot or not hot” with a dial from 0 to 1, because real concepts like “warm” have soft edges.',
      k: [
        'P(A|B) = P(B|A)·P(A)/P(B)',
        'P(B) = Σ P(B|Aᵢ)·P(Aᵢ)',
        'Bayes net joint: P(x₁…xₙ) = Π P(xᵢ | parents(xᵢ))',
        'Fuzzy: union = max, intersection = min, complement = 1 − μ',
        'Membership value lies between 0 and 1',
      ],
    },
    {
      t: 'Introduction to Machine Learning and AI Applications',
      h: '10h',
      topics: [
        '★ Machine learning paradigms: supervised, unsupervised, reinforcement',
        'Regression and classification: linear regression, k-NN, decision trees',
        '★ Clustering: k-means',
        '★ Artificial neural networks: perceptron and basic architecture',
        'Natural language processing',
        'Computer vision',
        'Expert systems: architecture and applications',
        'Robotics and AI',
        'Ethics, bias and responsible AI; societal impact; SDGs',
      ],
      s: 'Supervised learning is studying with an answer key; unsupervised is sorting a pile of photos with no labels; reinforcement is learning a game by getting rewards and penalties. A perceptron is the simplest artificial neuron: multiply each input by a weight, add them up, and fire if the sum crosses a threshold. k-means groups points by repeatedly assigning each to the nearest centre and then moving the centre to the middle of its group. Bias in AI enters mostly through the data it was trained on.',
      k: [
        'Perceptron: y = step(Σ wᵢxᵢ + b); update w ← w + η(t − y)x',
        'k-means: pick k centres → assign → recompute centres → repeat until stable',
        'k-NN: majority vote among the k nearest points',
        'Linear regression: choose the line that minimises squared error',
        'Decision tree: split on the feature that best separates classes',
        'Expert system = knowledge base + inference engine + user interface',
      ],
    },
  ],
  dg: [
    {
      svg: S(
        360,
        190,
        T(8, 16, 'AGENT AND ENVIRONMENT', 'ta') +
          R(30, 60, 100, 70) +
          T(80, 100, 'AGENT', 't', 'middle') +
          R(230, 60, 100, 70) +
          T(280, 100, 'ENVIRONMENT', 't', 'middle') +
          LA(230, 76, 130, 76, 'a') +
          T(180, 70, 'percepts (sensors)', 't', 'middle') +
          LA(130, 114, 230, 114, 'a') +
          T(180, 134, 'actions (actuators)', 't', 'middle') +
          T(180, 170, 'PEAS: Performance · Environment · Actuators · Sensors', 'ta', 'middle')
      ),
      c: 'Loop of percepts in and actions out. PEAS names the four things to describe.',
    },
    {
      svg: S(
        360,
        210,
        T(8, 16, 'SEARCH ORDER ON ONE TREE', 'ta') +
          L(180, 40, 100, 90) +
          L(180, 40, 260, 90) +
          L(100, 90, 60, 140) +
          L(100, 90, 140, 140) +
          L(260, 90, 220, 140) +
          L(260, 90, 300, 140) +
          C(180, 40, 11, 'fa') +
          T(180, 44, 'A', 't', 'middle') +
          C(100, 90, 11, 'fa') +
          T(100, 94, 'B', 't', 'middle') +
          C(260, 90, 11, 'fa') +
          T(260, 94, 'C', 't', 'middle') +
          C(60, 140, 11) +
          T(60, 144, 'D', 't', 'middle') +
          C(140, 140, 11) +
          T(140, 144, 'E', 't', 'middle') +
          C(220, 140, 11) +
          T(220, 144, 'F', 't', 'middle') +
          C(300, 140, 11) +
          T(300, 144, 'G', 't', 'middle') +
          P('M30 118 C20 80 150 70 180 100 C230 120 330 110 330 160 C330 180 30 180 30 118', 'd') +
          T(180, 196, 'BFS: A B C D E F G   DFS: A B D E C F G', 'ta', 'middle')
      ),
      c: 'Same tree, different visiting order. BFS goes level by level; DFS goes down-left first.',
    },
    {
      svg: S(
        360,
        210,
        T(8, 16, 'A* : f = g + h', 'ta') +
          C(40, 100, 12, 'fa') +
          T(40, 104, 'S', 't', 'middle') +
          C(150, 50, 12) +
          T(150, 54, 'A', 't', 'middle') +
          C(150, 150, 12) +
          T(150, 154, 'B', 't', 'middle') +
          C(280, 100, 12, 'fa') +
          T(280, 104, 'G', 't', 'middle') +
          L(52, 94, 138, 56) +
          L(52, 106, 138, 144) +
          L(162, 56, 268, 94) +
          L(162, 144, 268, 106) +
          T(180, 204, 'via A: 1+5 = 6   via B: 4+1 = 5  → expand B first', 'ta', 'middle')
      ),
      c: 'Pick the node with the lowest f = cost so far + estimate to goal.',
    },
  ],
  ex: {
    q: [
      'Describe an agent using PEAS and classify its environment [short-long]',
      'Differentiate the five agent types with diagrams [long]',
      'Trace BFS and DFS on a given tree/graph and compare them [long]',
      'Trace A* search with f = g + h and check admissibility of h [long]',
      'Alpha-beta pruning on a game tree: show values and pruned branches [long]',
      'Prove a statement by resolution (convert to CNF first) [long]',
      'Forward and backward chaining on a given knowledge base [long]',
      'Bayes’ theorem numerical; build a simple Bayesian network [long]',
      'Supervised vs unsupervised vs reinforcement; k-means steps; perceptron structure [short-long]',
    ],
    a: [
      'Open every search answer with the data structure: queue for BFS, stack for DFS, priority queue for A*',
      'Write node, g, h, f in a small table at each expansion',
      'For logic: number every clause and note which two were resolved',
      'State assumptions before a Bayes calculation (“let D be disease…”)',
    ],
    x: [
      'Using an h that overestimates the cost and calling A* optimal',
      'Expanding nodes in the wrong tie-break order without saying which rule you used',
      'Forgetting to negate the goal in resolution',
      'Mixing P(A|B) with P(B|A)',
      'Listing ethics points with no example',
    ],
  },
  fm: [
    'PEAS description of a given agent',
    'BFS and DFS traversal order on a given tree',
    'A* on a small graph with f-values',
    'Alpha-beta on a 3-level tree',
    'Resolution proof with the negated goal',
    'Bayes’ theorem numerical',
  ],
  hook: 'Sense, think, act. Lowest f goes first. Negate the goal, empty clause wins. Bayes flips the condition.',
};

export const CLASSICAL_AI_UNIT_STORIES: Record<string, UnitStory> = ARCHIVE_STORIES;
export const CLASSICAL_AI_TOPIC_CONTENT: Record<string, TopicContent> = ARCHIVE_TOPICS;
export const CLASSICAL_AI_DEPTH: Record<string, TopicDepth> = ARCHIVE_DEPTH;

export const CLASSICAL_AI_WORKED: Record<string, string> = {
  'ai:0':
    '<b>PEAS Specification & Environment Classification:</b> Formulate an <i>Automated Medical Diagnosis Expert Agent</i>:<br>• <b>Performance Measure:</b> Diagnostic accuracy rate (minimizing false negatives), average diagnosis time, patient outcome score, treatment cost economy.<br>• <b>Environment:</b> Clinical hospital database, patient electronic health records, live telemetry vitals (ECG, SpO₂).<br>• <b>Actuators:</b> Treatment recommendation report, prescription alert flag, automated lab order dispatch.<br>• <b>Sensors:</b> Keyboard medical history input, digital blood analyzer telemetry, DICOM radiology image feed.<br>• <b>Environment Characteristics:</b> <b>Partially observable</b> (hidden pathologies), <b>Stochastic</b> (individual biological variation), <b>Sequential</b> (interventions alter state), <b>Dynamic</b> (patient condition changes over time), <b>Continuous</b> (vitals are continuous signals).',
  'ai:1':
    '<b>A* Graph Search Execution:</b> Find shortest path from S to G using f(n) = g(n) + h(n).<br>Graph edges: S→A (cost 2), S→B (cost 4), A→C (cost 3), A→D (cost 5), B→D (cost 2), C→G (cost 4), D→G (cost 3).<br>Heuristics: h(S)=6, h(A)=4, h(B)=3, h(C)=3, h(D)=2, h(G)=0 (admissible: h ≤ h*).<br>1. Expand S: Open = {A: g=2, h=4, f=6; B: g=4, h=3, f=7}. Select <b>A</b> (min f = 6).<br>2. Expand A: Paths S→A→C (g=5, h=3, f=8), S→A→D (g=7, h=2, f=9). Open = {B: f=7, C: f=8, D: f=9}. Select <b>B</b> (f = 7).<br>3. Expand B: Path S→B→D gives g = 4 + 2 = 6 < 7. Update D: g=6, h=2, f=8. Open = {C: f=8, D: f=8}. Tie-break select <b>D</b>.<br>4. Expand D: Path S→B→D→G gives g = 6 + 3 = 9, h=0, f=9. Open = {C: f=8, G: f=9}. Select <b>C</b>.<br>5. Expand C: Path S→A→C→G gives g = 5 + 4 = 9, h=0, f=9. Goal G reached.<br><b>Optimal Path: S → B → D → G (or S → A → C → G) with minimal cost g = 9</b>.',
  'ai:2':
    '<b>Propositional Resolution Refutation:</b> Prove Q from Knowledge Base: (1) P, (2) P → R, (3) R → Q.<br>Step 1 (Convert to CNF): Clause 1: P; Clause 2: ¬P ∨ R; Clause 3: ¬R ∨ Q.<br>Step 2 (Negate Goal): Clause 4: ¬Q.<br>Step 3 (Resolution): Resolve P with ¬P ∨ R ⇒ <b>R</b>; resolve R with ¬R ∨ Q ⇒ <b>Q</b>; resolve Q with ¬Q ⇒ <b>Empty clause ⊥</b>. Hence Q is entailed.',
  'ai:3':
    '<b>Bayes’ Rule (Medical Test):</b> P(D) = 0.01 ⇒ P(¬D) = 0.99. Sensitivity P(+|D) = 0.95, false positive P(+|¬D) = 0.05.<br>Total probability P(+) = (0.95 × 0.01) + (0.05 × 0.99) = 0.0590.<br>Posterior P(D|+) = 0.0095 / 0.0590 ≈ <b>0.161 (16.1%)</b>.',
  'ai:4':
    '<b>Single-Layer Perceptron Weight Update:</b> w₁ = 0.4, w₂ = −0.5, b = −0.2, η = 0.1, x = (1, 1), t = 1.<br>z = 0.4 − 0.5 − 0.2 = −0.3 ⇒ y = 0 ⇒ error e = 1.<br>Updated: w₁ = <b>0.5</b>, w₂ = <b>−0.4</b>, b = <b>−0.1</b> ⇒ z_new = 0.0 ≥ 0 ⇒ y_new = 1.',
};

export const CLASSICAL_AI_QUIZ: QuizQuestion[] = [
  {
    id: 'q-arch-ai-0-1',
    subjectId: 'ai',
    unitIndex: 0,
    unitTitle: 'Introduction to Artificial Intelligence',
    question: 'In classical AI agent architecture, what does the acronym PEAS represent?',
    options: [
      'Performance measure, Environment, Actuators, Sensors',
      'Planning, Execution, Action, Strategy',
      'Percepts, Evaluation, Algorithms, State',
      'Probabilistic, Empirical, Analytical, Symbolic',
    ],
    answer: 0,
    explanation: 'PEAS specifies the Performance measure, Environment, Actuators, and Sensors of any rational agent.',
  },
  {
    id: 'q-arch-ai-1-1',
    subjectId: 'ai',
    unitIndex: 1,
    unitTitle: 'Problem Solving by Search',
    question: 'What condition guarantees that A* search finds the optimal path on graphs?',
    options: [
      'The heuristic h(n) is admissible and consistent',
      'The heuristic h(n) always overestimates the true cost',
      'Frontier is maintained as a LIFO stack',
      'Edge costs are strictly negative',
    ],
    answer: 0,
    explanation: 'Admissibility (h ≤ h*) and consistency guarantee optimality on graph search.',
  },
  {
    id: 'q-arch-ai-2-1',
    subjectId: 'ai',
    unitIndex: 2,
    unitTitle: 'Knowledge Representation and Reasoning',
    question: 'What distinguishes forward chaining from backward chaining?',
    options: [
      'Forward chaining is data-driven; backward chaining is goal-driven',
      'Forward chaining works only for games; backward chaining only for logic',
      'Forward chaining avoids CNF entirely',
      'Forward chaining uses less memory in every case',
    ],
    answer: 0,
    explanation: 'Forward chaining starts from known facts to derive goals; backward chaining starts from the query.',
  },
  {
    id: 'q-arch-ai-3-1',
    subjectId: 'ai',
    unitIndex: 3,
    unitTitle: 'Reasoning Under Uncertainty',
    question: 'In fuzzy logic sets, how are union and intersection defined for membership values μ_A and μ_B?',
    options: [
      'Union = max(μ_A, μ_B) and Intersection = min(μ_A, μ_B)',
      'Union = μ_A · μ_B and Intersection = μ_A + μ_B',
      'Union = 1 − μ_A and Intersection = 1 − μ_B',
      'Union = min(μ_A, μ_B) and Intersection = max(μ_A, μ_B)',
    ],
    answer: 0,
    explanation: 'Standard Zadeh operators define fuzzy OR (union) as max and fuzzy AND (intersection) as min.',
  },
  {
    id: 'q-arch-ai-4-1',
    subjectId: 'ai',
    unitIndex: 4,
    unitTitle: 'Machine Learning & Neural Networks',
    question: 'Which logical function cannot be separated by a single-layer perceptron?',
    options: ['XOR (exclusive OR)', 'AND', 'OR', 'NOT'],
    answer: 0,
    explanation: 'XOR is not linearly separable, so a single straight decision boundary cannot classify all 4 truth-table points.',
  },
];

export function getClassicalAiTopicContent(unitIndex: number, topicIndex: number): TopicContent | null {
  return CLASSICAL_AI_TOPIC_CONTENT[`ai:${unitIndex}:${topicIndex}`] || null;
}

export function getClassicalAiUnitStory(unitIndex: number): UnitStory | null {
  return CLASSICAL_AI_UNIT_STORIES[`ai:${unitIndex}`] || null;
}

export function getClassicalAiTopicDepth(unitIndex: number, topicIndex: number): TopicDepth | undefined {
  return CLASSICAL_AI_DEPTH[`ai:${unitIndex}:${topicIndex}`];
}
