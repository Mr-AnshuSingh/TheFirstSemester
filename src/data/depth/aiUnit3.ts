import { TopicDepth } from '@/types/syllabus';

export const AI_UNIT3_DEPTH: Record<string, TopicDepth> = {
  'ai:3:0': {
    intuition:
      'Pure Boolean logic demands either $100\\%$ certainty (`True`) or $0\\%$ (`False`), collapsing whenever sensors flicker with noise, rules admit rare exceptions, or doctors face unknown symptoms (**Laziness, Theoretical Ignorance, Practical Ignorance**). Probability replaces brittle binary assertions with calibrated degrees of belief between $0$ and $1$, turning fuzzy risk into crisp expected utility decisions.',
    definition:
      'Uncertainty arises from partial observability, noisy sensors, and incomplete domain theory; Kolmogorov probability models belief via conditional $P(A\\mid B) = P(A\\land B)/P(B)$, product rule, and Law of Total Probability.',
    keyResults: [
      {
        formula: '$$P(A \\mid B) = \\frac{P(A\\land B)}{P(B)}, \\qquad P(A) = \\sum_i P(A\\mid B_i)P(B_i) \\quad (\\text{Total Probability})$$',
        condition: 'Partition $\{B_i\}$ spans mutually exclusive, exhaustive outcomes ($\\sum P(B_i) = 1$); independence iff $P(A\\land B) = P(A)P(B)$.',
        units: 'Dimensionless probability $\\in [0, 1]$',
      },
    ],
    derivation: [
      'Axioms restrict every event to $0 \\le P(A) \\le 1$, certain sample space $P(\\Omega) = 1$, and additivity $P(A \\lor B) = P(A) + P(B) - P(A\\land B)$.',
      'Conditioning restricts universe down onto observed evidence $B$: renormalizing joint overlap $P(A\\land B)$ by $P(B) > 0$ yields $P(A\\mid B)$.',
      'Splitting sample space cleanly into disjoint exhaustive scenarios $B_1, \\dots, B_k$ breaks complex failure probability into weighted branch sum $\\sum P(A\\mid B_i)P(B_i)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Total Probability over multi-source factory / server error rates',
        method: 'Verify disjoint exhaustive weights sum to $1.0$, compute conditional branch joints $P(B_i) P(E\\mid B_i)$, and sum vertically!',
      },
    ],
    workedExample: {
      title: 'Computing total thermal fault probability across partitioned server clusters',
      given: [
        'Data center splits load across **Rack A** ($60\\%$ of jobs, fault rate $2.0\\%$) and **Rack B** ($40\\%$ of jobs, fault rate $5.0\\%$)',
      ],
      steps: [
        'Define exhaustive partition: $P(A) = 0.60, P(B) = 0.40$ ($0.60 + 0.40 = 1.00$).',
        'Joint fault contributions: $P(F \\land A) = 0.60 \\times 0.02 = 0.012$; $P(F \\land B) = 0.40 \\times 0.05 = 0.020$.',
        'Law of Total Probability: $P(F) = 0.012 + 0.020 = 0.032$ ($3.20\\%$ overall system failure rate).',
        'Conditional blame given observed crash $F$: $P(B \\mid F) = 0.020 / 0.032 = 0.625$ ($62.5\\%$ chance crash came from Rack B!).',
      ],
      answer: 'Overall fault rate $P(F) = 3.20\\%$; given a fault, Rack B accounts for $62.5\\%$ of crashes.',
    },
    commonMistakes: [
      {
        slip: 'Confusing **Mutually Exclusive** events ($A \\cap B = \\emptyset \\implies P(A\\land B) = 0$) with **Independent** events ($P(A\\land B) = P(A)P(B)$).',
        correction: 'Positive-probability mutually exclusive events are actually **maximally dependent**: seeing $A$ occur guarantees $B$ *cannot* happen ($P(B\\mid A) = 0 \\neq P(B)$)!',
      },
      {
        slip: 'Assuming $P(A \\mid B) = P(B \\mid A)$ (prosecutor fallacy!).',
        correction: 'Conditioning flips completely when prior rates differ ($P(\\text{Wet}\\mid\\text{Rain}) \\approx 0.99$, whereas $P(\\text{Rain}\\mid\\text{Wet})$ could be low if sprinklers exist)!',
      },
    ],
    examAnswerSkeleton: [
      'List three causes of logical failure (Laziness, Theoretical Ignorance, Practical Ignorance).',
      'State Kolmogorov axioms, Union law, Conditioning, Independence vs Conditional Independence.',
      'Derive Law of Total Probability neatly with probability tree.',
    ],
    checkYourself: [
      {
        q: 'Why can conditional independence ($P(A, B \\mid C) = P(A\\mid C)P(B\\mid C)$) hold even when $A$ and $B$ depend strongly marginally?',
        a: 'A single common cause $C$ (like Flu causing both Fever $A$ and Cough $B$) induces strong correlation marginally yet renders symptoms conditionally independent once $C$ is known!',
      },
      {
        q: 'If $P(A) = 0.4, P(B) = 0.5$, and $A, B$ are independent, find $P(A \\lor B)$.',
        a: '$0.4 + 0.5 - (0.4)(0.5) = 0.9 - 0.2 = 0.70$.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 4 (TSO 4a) — India’s National AI Strategy (#AIForAll & IndiaAI Mission)',
      summary:
        '- **NITI Aayog `#AIForAll` Vision:** Prioritizes inclusive socio-economic empowerment across Healthcare, Agriculture, Education, Smart Cities, and Mobility rather than luxury automation alone.\n- **IndiaAI Mission Pillars:** Scales sovereign indigenous GPU compute clusters (`10,000+ GPUs`), **AIKosh** sovereign non-personal Indian datasets, indigenous foundational multimodal LLMs, startup financing, and FutureSkills talent labs nationwide.',
    },
  },

  'ai:3:1': {
    intuition:
      'Think of **Bayes’ Theorem** as an engine updating your initial background hunch (**Prior** $P(H)$) using fresh noisy test evidence (**Likelihood** $P(E\\mid H)$) to produce a sharper revised diagnosis (**Posterior** $P(H\\mid E)$)! It naturally resists the **Base-Rate Fallacy**—explaining why a $95\\%$-accurate alarm triggers far more false alarms than real fires if genuine fires happen only $0.1\\%$ of the time.',
    definition:
      'Bayes’ theorem inverts causal diagnostic probability $P(\\text{Cause}\\mid\\text{Effect})$ cleanly from prior odds and normalized forward likelihoods: $P(H\\mid E) = P(E\\mid H)P(H)/P(E)$.',
    keyResults: [
      {
        formula: '$$P(H \\mid E) = \\frac{P(E \\mid H)\\,P(H)}{P(E)} = \\frac{P(E \\mid H)\\,P(H)}{\\sum_i P(E \\mid H_i)\\,P(H_i)}$$',
        condition: 'Naive Bayes classifier extends cleanly under conditional feature independence: $P(C\\mid x_1,\\dots,x_d) \\propto P(C)\\prod_{j=1}^d P(x_j\\mid C)$.',
        units: 'Prior, Likelihood, Marginal Evidence $P(E)$, Posterior $\\in [0,1]$',
      },
    ],
    derivation: [
      'Equate symmetric joint expressions from conditional definitions: $P(H\\land E) = P(H\\mid E)P(E) = P(E\\mid H)P(H)$.',
      'Dividing by positive marginal evidence $P(E)$ isolates exact Bayes’ rule $P(H\\mid E) = P(E\\mid H)P(H)/P(E)$.',
      'Expanding denominator via Total Probability $P(E) = P(E\\mid H)P(H) + P(E\\mid \\neg H)P(\\neg H)$ guarantees exact posterior normalization across all rival hypotheses.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Diagnostic posterior updating & Naive Bayes document/spam scoring',
        method: 'Tabulate Prior $P(H_i)$ and Likelihood $P(E\\mid H_i)$ first, multiply horizontally for unnormalized joints $P(E\\land H_i)$, sum vertically for $P(E)$, then divide each joint by total $P(E)$!',
      },
    ],
    workedExample: {
      title: 'Bayesian spam email classifier updating prior probability from keyword trigger',
      given: [
        'Historical inbox mail prior: $30\\%$ Spam ($P(S) = 0.30$), $70\\%$ legitimate ($P(\\neg S) = 0.70$)',
        'Trigger token `"prize"` appears in $60\\%$ of spam ($P(E\\mid S) = 0.60$) vs only $5\\%$ of legitimate email ($P(E\\mid \\neg S) = 0.05$)',
      ],
      steps: [
        'Unnormalized joint Spam + keyword: $P(S \\land E) = 0.30 \\times 0.60 = 0.180$.',
        'Unnormalized joint Legit + keyword: $P(\\neg S \\land E) = 0.70 \\times 0.05 = 0.035$.',
        'Total marginal probability of seeing `"prize"`: $P(E) = 0.180 + 0.035 = 0.215$.',
        'Updated Bayes posterior probability of Spam: $P(S \\mid E) = 0.180 / 0.215 = 36/43 \\approx 0.8372$ ($83.72\\%$).',
      ],
      answer: 'Observing `"prize"` lifts spam confidence from $30.0\\%$ prior straight up to $83.72\\%$ posterior.',
    },
    commonMistakes: [
      {
        slip: 'Omitting prior prevalence $P(H)$ and equating $P(H\\mid E)$ straight to test sensitivity $P(E\\mid H)$!',
        correction: 'Ignoring base-rate prior breaks Bayesian updating completely when positives are rare (Base-Rate Fallacy).',
      },
      {
        slip: 'Multiplying unnormalized scores without dividing by total $P(E)$ when reporting absolute probability.',
        correction: 'You may drop denominator $P(E)$ solely when choosing $\\arg\\max_H$; outputting real probability requires dividing by $\\sum P(E\\land H_i)$ so posteriors sum to $1.0$!',
      },
    ],
    examAnswerSkeleton: [
      'Derive Bayes’ Theorem neatly in 3 lines from $P(A\\land B)$ symmetry.',
      'Label every factor explicitly: **Prior**, **Likelihood**, **Evidence (Normalizer)**, **Posterior**.',
      'Extend cleanly to **Naive Bayes** feature factorization and Laplace smoothing ($+1$) safeguard.',
    ],
    checkYourself: [
      {
        q: 'Why does Naive Bayes use **Laplace ($+1$) smoothing** when one rare word never showed up in Spam training?',
        a: 'A single unseen word gives $P(w_k\\mid S) = 0$, zeroing out the entire multi-word product unfairly—adding $+1$ pseudocount prevents zero collapse!',
      },
      {
        q: 'In Bayesian filtering, what happens to yesterday’s **Posterior** when a second independent clue arrives today?',
        a: 'Yesterday’s posterior seamlessly becomes **today’s Prior**, enabling continuous sequential belief updates.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 4 (TSO 4b) — Vernacular Inclusion: Bhashini & AI4Bharat',
      summary:
        '- **Project Bhashini (BHASHa INterface for India):** National open-AI speech/translation platform breaking literacy and language barriers across $22+$ scheduled Indian languages via real-time Automatic Speech Recognition (ASR), Neural Machine Translation (NMT), and Text-to-Speech (TTS).\n- **AI4Bharat:** Open-source academic engineering ecosystem building speech corpora (`IndicVoices`), parallel text benchmarks, and citizen-facing regional interfaces empowering farmers, patients, and rural court/e-Governance portals.',
    },
  },

  'ai:3:2': {
    intuition:
      'Storing a raw full joint probability table for $30$ binary variables demands $2^{30} > 1\\text{ billion}$ rows—completely hopeless! A **Bayesian Network (Belief Network)** slashes storage exponentially by drawing a clean **Directed Acyclic Graph (DAG)** showing *who directly influences whom*: each node needs just one compact Conditional Probability Table (CPT) given ONLY its direct parents, factoring the full billion-entry joint into small local products!',
    definition:
      'A Bayesian Network is a Directed Acyclic Graph encoding conditional independence structure where every node stores $P(X_i \\mid \\text{Parents}(X_i))$, defining full joint distribution via the chain product $\\prod_i P(x_i \\mid \\text{Parents}(X_i))$.',
    keyResults: [
      {
        formula: '$$P(x_1, x_2, \\dots, x_n) = \\prod_{i=1}^n P(x_i \\mid \\text{Parents}(X_i))$$',
        condition: 'DAG must contain **NO directed cycles**; every node is conditionally independent of its non-descendants given its direct Parents (**Local Markov Property**).',
        units: 'Compact factorized parameters $\\sum_i 2^{k_i} \\ll 2^n$',
      },
    ],
    derivation: [
      'Factor full joint distribution sequentially by chain rule along topological parent-before-child ordering: $P(x_1,\\dots,x_n) = \\prod P(x_i \\mid x_{i-1},\\dots,x_1)$.',
      'Exploiting DAG conditional independence drops all non-parent ancestors cleanly, collapsing each factor strictly down to $P(x_i \\mid \\text{Parents}(X_i))$.',
      'Manual **Enumeration Inference** sums joint products systematically over hidden variables $\\mathbf{Y}$: $P(X \\mid \\mathbf{e}) = \\alpha \\sum_{\\mathbf{y}} P(X, \\mathbf{e}, \\mathbf{y})$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing joint probabilities & conditional inference manually on a 3–5 node DAG',
        method: 'Write exact chain product formula first from arrows, read matching CPT rows carefully (watch complementary `1 - p` for negated nodes!), and sum over unconditioned hidden nodes before renormalizing.',
      },
      {
        pattern: 'Checking conditional independence via **Markov Blanket** / d-separation',
        method: 'Node’s Markov Blanket shields it from the rest of the graph using just: Parents + Children + **Co-parents (spouses of shared children)**!',
      },
    ],
    workedExample: {
      title: 'Factorized joint & enumeration query on a 3-node Weather–Sprinkler–Rain DAG',
      given: [
        'Root `Cloudy (C)` with $P(C) = 0.50$',
        'Children `Sprinkler (S)`: $P(S\\mid C) = 0.10, P(S\\mid\\neg C) = 0.50$; `Rain (R)`: $P(R\\mid C) = 0.80, P(R\\mid\\neg C) = 0.20$',
      ],
      steps: [
        'Write factorized DAG joint: $P(C, S, R) = P(C) \\cdot P(S \\mid C) \\cdot P(R \\mid C)$ ($S \\perp R \\mid C$).',
        'Compute exact joint atom $P(C=T, S=F, R=T) = P(C) \\cdot [1 - P(S\\mid C)] \\cdot P(R\\mid C) = 0.50 \\times 0.90 \\times 0.80 = 0.360$.',
        'Similarly check $P(\\neg C, S=F, R=T) = 0.50 \\times (1 - 0.50) \\times 0.20 = 0.050$.',
        'Infer posterior cloudy given dry sprinkler & rain ($P(C \\mid \\neg S, R)$): sum normalizer $0.360 + 0.050 = 0.410 \\implies P(C \\mid \\neg S, R) = 0.360 / 0.410 \\approx 0.8780$ ($87.8\\%$).',
      ],
      answer: '$P(C, \\neg S, R) = 0.360$, and posterior $P(C \\mid \\neg S, R) \\approx 87.8\\%$.',
    },
    commonMistakes: [
      {
        slip: 'Assuming two independent causes $B$ and $E$ stay unconditionally independent even *after* observing their shared child $A$ (`Explaining Away`)!',
        correction: 'In a collider $B \\to A \\leftarrow E$, observing Alarm $A$ *couples* Burglary and Earthquake strongly: discovering Earthquake occurred sharply drops Burglary probability!',
      },
      {
        slip: 'Drawing cyclic dependency arrows (`A -> B -> C -> A`) inside a Bayesian Network.',
        correction: 'Causal DAGs strictly forbid directed feedback cycles—cyclic loops fail consistent normalized product definitions.',
      },
    ],
    examAnswerSkeleton: [
      'Explain exponential CPT compression motivation ($2^n$ vs $\\sum 2^k$).',
      'Draw $4–5$ node DAG with complete CPT tables and quote $\\prod P(x_i \\mid \\text{Parents}(X_i))$.',
      'Demonstrate exact joint evaluation + Enumeration inference and define Markov Blanket.',
    ],
    checkYourself: [
      {
        q: 'In Pearl’s classic Alarm DAG (`Burglary, Earthquake -> Alarm -> JohnCalls, MaryCalls`), what sits inside `Alarm`’s Markov Blanket?',
        a: 'Parents (`Burglary, Earthquake`) plus Children (`JohnCalls, MaryCalls`)—zero co-parents since its children have no other parents.',
      },
      {
        q: 'If $4$ Boolean variables form a fully disconnected graph (zero arrows), how many independent probability numbers specify the entire table?',
        a: 'Just $4$ numbers (marginal priors $P(X_1)..P(X_4)$) instead of $2^4 - 1 = 15$!',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 4 (TSO 4c) — AI in India’s Digital Public Infrastructure (DPI)',
      summary:
        '- **UPI Fraud & Anomaly Detection:** Real-time risk scoring across billions of monthly instant payments detects suspicious device shifts, velocity bursts, and mule networks within milliseconds without blocking routine merchant checkouts.\n- **AgriStack Advisories:** Links geo-referenced land parcels, soil health records, and weather forecasts to push localized crop/pest advisories directly to farmers.\n- **ABDM (Ayushman Bharat Digital Mission):** Consent-driven longitudinal health IDs support clinical triage, radiology screening, and tele-medicine equity nationwide.',
    },
  },

  'ai:3:3': {
    intuition:
      'Classical probability tells how *likely* an event is to flip crisp True/False ("$70\\%$ chance the glass contains pure poison"); **Fuzzy Logic** measures *degree of partial membership* inside a vague boundary ("this $28^\\circ\\text{C}$ afternoon is $0.65$ Warm and $0.25$ Hot simultaneously")! Think of smoothing thermostat thresholds from jarring crisp cutoffs ($29.9^\\circ\\text{C}$ = OFF, $30.0^\\circ\\text{C}$ = MAX!) into silky Zadeh membership curves $\\mu(x) \\in [0, 1]$ powering smart washers and rice cookers.',
    definition:
      'Fuzzy set theory generalizes crisp Boolean indicator values $\\{0, 1\\}$ onto continuous membership grades $\\mu_A(x) \\in [0, 1]$, combining sets via Zadeh Union ($\\max$), Intersection ($\\min$), and Complement ($1 - \\mu$).',
    keyResults: [
      {
        formula: '$$\\mu_{A\\cup B}(x) = \\max(\\mu_A(x),\\mu_B(x)), \\quad \\mu_{A\\cap B}(x) = \\min(\\mu_A(x),\\mu_B(x)), \\quad \\mu_{\\bar{A}}(x) = 1 - \\mu_A(x)$$',
        condition: 'Note De Morgan laws STILL hold in fuzzy sets, **HOWEVER** Law of Excluded Middle fails ($A \\cup \\bar{A} \\neq U$) and Law of Contradiction fails ($A \\cap \\bar{A} \\neq \\emptyset$)!',
        units: 'Membership grade $\\mu \\in [0, 1]$',
      },
    ],
    derivation: [
      'A fuzzy controller pipeline runs $4$ clean stages: **Fuzzification** (maps crisp sensor volts into triangular/trapezoidal linguistic degrees `Low, Med, High`) $\\to$ **Rule Base** (`IF Temp=High AND Hum=High THEN Fan=Fast`) $\\to$ **Inference Engine** ($\\min$/product clipping) $\\to$ **Defuzzification**.',
      '**Centroid (Center of Gravity) Defuzzification** computes final crisp actuator setting via weighted average $z^* = \\frac{\\int \\mu(z) z\\,dz}{\\int \\mu(z)\\,dz}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Fuzzy Union/Intersection/Complement/Algebraic operations & excluded-middle check',
        method: 'Evaluate pointwise element-by-element over matching universe elements $x_i$; verify $A \\cup \\bar{A}$ can hold values like $0.7 < 1.0$!',
      },
      {
        pattern: 'Centroid / Weighted Average crisp defuzzification',
        method: 'Evaluate discrete sum $\\sum \\mu_i z_i / \\sum \\mu_i$ (or geometric triangle/trapezoid areas for Mamdani outputs).',
      },
    ],
    workedExample: {
      title: 'Fuzzy set operations and failure of Excluded Middle on discrete temperature sets',
      given: [
        'Universe $X = \\{15^\\circ\\text{C}, 25^\\circ\\text{C}, 35^\\circ\\text{C}\\}$',
        'Fuzzy set `Warm` $A = \\{(15, 0.2), (25, 0.7), (35, 0.9)\\}$; Fuzzy set `Humid` $B = \\{(15, 0.6), (25, 0.4), (35, 0.8)\\}$',
      ],
      steps: [
        'Union ($\\max$): $A \\cup B = \\{(15, 0.6), (25, 0.7), (35, 0.9)\\}$.',
        'Intersection ($\\min$): $A \\cap B = \\{(15, 0.2), (25, 0.4), (35, 0.8)\\}$.',
        'Complement (`Not Warm`): $\\bar{A} = \\{(15, 0.8), (25, 0.3), (35, 0.1)\\}$.',
        'Test Excluded Middle ($A \\cup \\bar{A}$): $\\{\\max(0.2,0.8)=0.8,\\ \\max(0.7,0.3)=0.7,\\ \\max(0.9,0.1)=0.9\\} \\neq \\{1, 1, 1\\}$—confirming vague overlap!',
      ],
      answer: 'Union $= \\{0.6, 0.7, 0.9\\}$, Intersection $= \\{0.2, 0.4, 0.8\\}$, $\\bar{A} = \\{0.8, 0.3, 0.1\\}$, violating crisp $A \\cup \\bar{A} = 1$.',
    },
    commonMistakes: [
      {
        slip: 'Saying Fuzzy Logic is just disguised probability ($\\text{sum}$ of memberships over classes must equal $1.0$).',
        correction: 'Fuzzy memberships track **vagueness/graded compatibility**, NOT stochastic likelihoods—a person can simultaneously hold `0.8 Tall` and `0.6 Athletic` with sums totally unconstrained to $1$!',
      },
      {
        slip: 'Applying crisp Excluded Middle ($\\mu_A + \\mu_{\\bar{A}} = 1$ matches, yet $\\max(\\mu_A, 1-\\mu_A) = 1$ FAILS!).',
        correction: 'Keep $\\mu_{A\\cup\\bar{A}} = \\max(\\mu, 1-\\mu) < 1$ whenever $0 < \\mu < 1$ cleanly distinct from crisp sets!',
      },
    ],
    examAnswerSkeleton: [
      'Contrast Fuzzy Vagueness vs Probabilistic Randomness with clean crisp-vs-fuzzy graph.',
      'Write Zadeh Union, Intersection, Complement + note De Morgan validity vs Excluded Middle breakdown.',
      'Draw the $4$-block **Fuzzy Inference Controller** (Fuzzifier $\\to$ Rules $\\to$ Engine $\\to$ Centroid Defuzzifier).',
    ],
    checkYourself: [
      {
        q: 'Which defuzzification formula converts clipped linguistic output shapes smoothly into one scalar motor PWM duty cycle?',
        a: 'Centroid (Center of Area) method $z^* = \\sum \\mu(z_i) z_i / \\sum \\mu(z_i)$ avoids sudden output steps.',
      },
      {
        q: 'Why can washing machines and cameras use Fuzzy Logic inside cheap 8-bit microcontrollers?',
        a: 'Short piecewise triangular lookup functions + $\\min/\\max$ operations require zero heavy floating-point differential equations!',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 4 (TSO 4d) — Standardized 5-Slot Engineering AI Case Template',
      summary:
        'Every real-world industry AI case study in Unit 4 evaluates cleanly through one unified **5-Slot Case Template**:\n1. **Problem:** Clear physical bottleneck or inefficiency being solved.\n2. **Data:** Modalities, sensor inputs, historical labels, and telemetry cadence.\n3. **AI Task Type:** Classification, Regression, Clustering, Anomaly Detection, or Vision/Sequence.\n4. **Benefit:** Measurable uptime, accuracy, cost, yield, or response speed gain.\n5. **Risk:** Data drift, sensor blind spots, false alarms vs missed dangers, privacy/fairness exposure.',
    },
  },

  'ai:3:4': {
    intuition:
      'Back in the 1970s before modern big-data priors existed, **MYCIN** doctors wanted a simple ad-hoc score saying how strongly a clinical clue supports or rules out meningitis without demanding full joint Bayes tables. **Certainty Factors ($CF \\in [-1, +1]$)** solve that by separating Measure of Belief ($MB$) minus Measure of Disbelief ($MD$), giving quick modular combination rules that saturate smoothly toward $+1$ as independent clues pile up!',
    definition:
      'Certainty Factors quantify heuristic belief ($+1$ certain true, $-1$ certain false, $0$ ignorance) via $CF(H,E) = MB(H,E) - MD(H,E)$, combining rule evidence sequentially via MYCIN combination equations.',
    keyResults: [
      {
        formula: '$$CF = MB - MD \\in [-1, +1]; \\qquad CF_{\\text{comb}} = \\begin{cases} CF_1 + CF_2(1 - CF_1) & CF_1, CF_2 > 0 \\\\ CF_1 + CF_2(1 + CF_1) & CF_1, CF_2 < 0 \\\\ \\dfrac{CF_1 + CF_2}{1 - \\min(|CF_1|, |CF_2|)} & \\text{opposite signs} \\end{cases}$$',
        condition: 'Series rule chaining scales output certainty via $CF(H, E_{\\text{uncertain}}) = CF(H, E_{\\text{rule}}) \\times \\max(0, CF(E, \\text{obs}))$; rule firing halts below threshold $0.20$.',
        units: 'Dimensionless scale $[-1.0, +1.0]$',
      },
    ],
    derivation: [
      'A single fact with $CF > 0$ boosts Measure of Belief without ever dropping total probability outside $[0, 1]$, keeping positive confirming evidence ($+0.6, +0.5$) approaching $+1$ asymptotically rather than adding to $1.10$!',
      'Notice commutativity ($CF_1 \\oplus CF_2 = CF_2 \\oplus CF_1$): order in which independent medical symptoms arrive never changes final diagnosis certainty.',
      'Across a multi-premise rule `IF A AND B -> H (CF_rule)`, evidence certainty equals $\\min(CF_A, CF_B)$ (`OR` takes $\\max$), multiplied by $CF_{\\text{rule}}$ only when positive ($> 0$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Combining parallel positive, negative, and conflicting Certainty Factors + chained rules',
        method: 'Apply $\\min$/$\\max$ across rule antecedents FIRST, scale by rule certainty (`CF_rule * max(0, CF_evidence)`), then combine parallel branches cleanly by sign case!',
      },
    ],
    workedExample: {
      title: 'Combining confirming and conflicting diagnostic Certainty Factors in MYCIN',
      given: [
        'Rule 1 confirms fault $H$ with $CF_1 = +0.60$; independent Rule 2 confirms $H$ with $CF_2 = +0.50$',
        'Later, opposing test Rule 3 supplies $CF_3 = -0.40$ against $H$',
      ],
      steps: [
        'Combine parallel positive evidence ($CF_1, CF_2 > 0$): $CF_{12} = 0.60 + 0.50(1 - 0.60) = 0.60 + 0.20 = +0.80$.',
        'Now combine $+0.80$ with opposite-sign opposing clue $-0.40$: denominator $= 1 - \\min(|0.80|, |-0.40|) = 1 - 0.40 = 0.60$.',
        'Compute net updated certainty: $CF_{\\text{final}} = (0.80 - 0.40) / 0.60 = 0.40 / 0.60 = +2/3 \\approx +0.667$.',
      ],
      answer: 'Combined evidence reaches $+0.80$ before opposing clue adjusts final belief cleanly to $+0.667$.',
    },
    commonMistakes: [
      {
        slip: 'Simply adding parallel certainty factors algebraically ($0.60 + 0.50 = 1.10$!).',
        correction: 'Certainty Factors saturate strictly inside $[-1, +1]$ via $(1 - CF_1)$ damping—never exceed $+1.0$ or drop below $-1.0$!',
      },
      {
        slip: 'Propagating negative disconfirming premises (`CF_A = -0.7`) through a positive rule (`CF_rule = +0.8`) to invert into `-0.56` disconfirmation.',
        correction: 'Wait: by MYCIN’s `max(0, CF_evidence)` threshold, absence of evidence for $A$ ($CF_A < 0$) simply provides **zero activation (`0.0`)** to rule `A -> H` rather than reversing $H$ negatively!',
      },
    ],
    examAnswerSkeleton: [
      'Define $CF = MB - MD \\in [-1, +1]$ and distinguish $CF = 0$ ("unknown") vs $CF = -1$ ("known false").',
      'Write all three parallel combination equations (`both +`, `both -`, `opposite signs`) plus `AND=min`, `OR=max` antecedent propagation.',
      'Highlight MYCIN heritage and why correlated rules break CF independence assumption.',
    ],
    checkYourself: [
      {
        q: 'Why did medical Bayesians eventually retire ad-hoc Certainty Factors on massive dependent networks?',
        a: 'Correlated symptoms double-count overlapping information smoothly inside Bayesian DAGs whereas CF treats every parallel rule as strictly independent—causing overconfidence on loops!',
      },
      {
        q: 'If $CF_1 = +1.0$ (absolute certainty) meets ANY second finite clue $CF_2 < +1.0$, what happens?',
        a: '$1.0 + CF_2(1 - 1.0) = +1.0$ stays rock-locked at $+1.0$ (unless contradictory $-1.0$ causes indeterminate $0/0$!).',
      },
    ],
  },
};
