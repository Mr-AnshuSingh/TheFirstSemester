import { TopicDepth } from '@/types/syllabus';

export const AI_UNIT2_DEPTH: Record<string, TopicDepth> = {
  'ai:2:0': {
    intuition:
      'For an AI system to reason systematically, it must translate messy world facts into unambiguous mathematical sentences rather than loose English prose. Propositional logic treats atomic statements as indivisible true/false switches wired via $\\neg, \\land, \\lor, \\implies, \\iff$; a conclusion $\\alpha$ is **entailed** ($KB \\models \\alpha$) precisely when every possible truth assignment making the Knowledge Base true forces $\\alpha$ true as well.',
    definition:
      'Propositional knowledge representation encodes domain claims into Boolean formulas whose truth tables determine validity, satisfiability, and semantic entailment ($KB \\models \\alpha \\iff KB \\land \\neg\\alpha$ is unsatisfiable).',
    keyResults: [
      {
        formula: '$$KB \\models \\alpha \\iff M(KB) \\subseteq M(\\alpha) \\iff (KB \\land \\neg\\alpha) \\text{ is unsatisfiable}$$',
        condition: 'Material implication $P \\implies Q \\equiv \\neg P \\lor Q$ reads False ONLY when $P = \\text{True}$ and $Q = \\text{False}$!',
        units: 'Boolean semantic values $\\{T, F\\}$',
      },
    ],
    derivation: [
      'A proposition $P$ holds fixed truth value $T$ or $F$; $n$ variables generate $2^n$ total truth rows (models).',
      'Semantic entailment $KB \\models \\alpha$ demands every row satisfying all clauses in $KB$ also satisfies $\\alpha$.',
      'Equivalently by proof by contradiction, adding negated query $\\neg\\alpha$ yields zero satisfying models ($M(KB \\land \\neg\\alpha) = \\emptyset$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Checking entailment, tautology, and material-implication edge cases via truth tables',
        method: 'Remember whenever antecedent $P$ is False, $P \\implies Q$ evaluates vacuously True ($\\neg F \\lor Q = T$)! Always test $(P \\land \\neg Q)$ for countermodels.',
      },
    ],
    workedExample: {
      title: 'Truth-table entailment test via refutation unsatisfiability',
      given: [
        'Knowledge Base $KB = (A \\implies B) \\land (B \\implies C) \\land A$',
        'Query formula $\\alpha = C$',
      ],
      steps: [
        'Across all $2^3 = 8$ assignments to $(A, B, C)$, condition $A = T$ leaves $4$ candidate rows.',
        'Condition $A \\implies B$ requires $B = T$ whenever $A = T$, narrowing down to $2$ rows: $(T, T, T)$ and $(T, T, F)$.',
        'Condition $B \\implies C$ rejects $(T, T, F)$, leaving $M(KB) = \\{(T, T, T)\\}$.',
        'Since $C = T$ in the lone surviving model (equivalently $KB \\land \\neg C$ satisfies $0$ rows), $KB \\models C$ holds cleanly.',
      ],
      answer: '$M(KB) = \\{(T, T, T)\\} \\subseteq M(C)$, verifying $KB \\models C$.',
    },
    commonMistakes: [
      {
        slip: 'Thinking "False implies False" ($F \\implies F$) evaluates to False.',
        correction: '$P \\implies Q$ equals $\\neg P \\lor Q$, which is strictly **True** whenever $P$ is False—including both $F \\implies T$ and $F \\implies F$!',
      },
      {
        slip: 'Conflating syntactic *material implication* ($P \\implies Q$) with causal physical necessity.',
        correction: 'Classical truth-functional implication requires zero causal link; e.g. "$2+2=5 \\implies \\text{snow is green}$" is logically True.',
      },
    ],
    examAnswerSkeleton: [
      'Explain epistemological vs heuristic adequacy and frame/qualification representation issues.',
      'List all $5$ propositional connectives with truth conditions and equivalence identities ($P\\implies Q \\equiv \\neg P\\lor Q$).',
      'Prove $KB \\models \\alpha \\iff (KB \\land \\neg\\alpha)\\text{ unsatisfiable}$ via truth tables.',
    ],
    checkYourself: [
      {
        q: 'Distinguish **Validity** (tautology) from **Satisfiability** cleanly.',
        a: 'A valid sentence stays True in *every* row ($P \\lor \\neg P$), whereas a satisfiable sentence holds True in *at least one* row.',
      },
      {
        q: 'Why does plain propositional logic struggle cleanly to express "All transformers overheat when shorted"?',
        a: 'Lack of variables and universal quantifiers forces writing separate rules per individual transformer ID—motivating First-Order Logic!',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 3 (TSO 3a–3b) — Generative Foundation Models & Next-Token LLM Intuition',
      summary:
        '- **From Predictive AI to Generative AI:** Classical **predictive AI** maps input data to discrete labels or numbers (e.g., spam score or housing price), whereas **Generative Foundation Models** trained across broad web/code corpora synthesize new structured text, diagrams, audio, and code.\n- **LLM Next-Token Engine Intuition:** Without deriving neural matrix equations, think of a **Large Language Model (LLM)** as a statistical **next-token guessing engine**: split text into subword **tokens**, look at preceding prompt history inside its finite **context window** (memory limit in tokens), and predict probability distributions for the next token sequentially—so overflowing context trims early instructions!',
    },
  },

  'ai:2:1': {
    intuition:
      'Rather than building exponential truth tables with millions of rows, propositional **Resolution** works with ONE clean mechanical cancellation rule: if one rule says "$X$ or $Y$" and another says "NOT-$X$ or $Z$", then $X$ and $\\neg X$ cancel cleanly like $+5$ and $-5$ to deduce "$Y$ or $Z$". Convert all KB facts plus the *negated query* into OR-lists (CNF) and resolve pairs until an empty contradiction emerges!',
    definition:
      'Propositional resolution is a complete refutation inference rule over Conjunctive Normal Form (CNF) clauses that eliminates complementary literal pairs ($l_i, \\neg l_i$) iteratively until deriving the empty clause $\\square$.',
    keyResults: [
      {
        formula: '$$\\frac{l_1 \\lor \\dots \\lor l_k,\\quad m_1 \\lor \\dots \\lor m_n}{l_1 \\lor \\dots \\lor l_{i-1}\\lor l_{i+1}\\lor\\dots\\lor m_n} \\quad (l_i \\equiv \\neg m_j)$$',
        condition: 'Must negate the target query $\\neg\\alpha$, convert EVERY sentence into CNF (AND of OR-clauses), and cancel **ONLY ONE** complementary pair per resolution step!',
        units: 'Deriving empty clause $\\square$ finishes refutation proof',
      },
    ],
    derivation: [
      'Convert any formula to CNF via $4$ fixed passes: (1) eliminate $\\iff$, (2) eliminate $A \\implies B$ as $\\neg A \\lor B$, (3) push $\\neg$ inward by De Morgan and drop $\\neg\\neg$, (4) distribute $\\lor$ over $\\land$ cleanly.',
      'Append negated goal $\\neg\\alpha$ into clause set $S$ to test unsatisfiability of $KB \\land \\neg\\alpha$.',
      'Pick two clauses sharing exactly one opposing pair $(P, \\neg P)$ and merge leftover distinct literals into a new resolvent until empty clause $\\square$ proves $KB \\models \\alpha$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Full CNF conversion & resolution refutation proof tree',
        method: 'Number initial KB clauses `[1..k]`, append negated query `[k+1]`, clearly label pairs cancelled per step, and cancel strictly ONE pair at a time!',
      },
    ],
    workedExample: {
      title: 'Refutation proof of target literal D across four CNF clauses',
      given: [
        'Knowledge Base rules: (1) $A \\lor B$, (2) $A \\implies C$, (3) $B \\implies C$, (4) $C \\implies D$',
        'Goal to prove by resolution: $D$',
      ],
      steps: [
        'Convert into CNF + negate query $\\neg D$: `[1] A \\lor B`, `[2] \\neg A \\lor C`, `[3] \\neg B \\lor C`, `[4] \\neg C \\lor D`, `[5] \\neg D`.',
        'Resolve `[1]` and `[2]` on $(A, \\neg A)$ $\\implies$ `[6] B \\lor C`.',
        'Resolve `[6]` and `[3]` on $(B, \\neg B)$ $\\implies$ `[7] C \\lor C \\equiv C` (factoring duplicate literals!).',
        'Resolve `[7]` and `[4]` on $(C, \\neg C)$ $\\implies$ `[8] D`; resolve `[8]` and `[5]` on $(D, \\neg D)$ $\\implies$ **Empty clause $\\square$ (Contradiction)**!',
      ],
      answer: 'Deriving empty clause $\\square$ proves $KB \\models D$.',
    },
    commonMistakes: [
      {
        slip: 'Canceling **two** complementary pairs in one simultaneous step (resolving $P \\lor Q$ with $\\neg P \\lor \\neg Q$ straight to $\\square$!).',
        correction: '$P \\lor Q$ and $\\neg P \\lor \\neg Q$ are *both satisfied* by $P=T, Q=F$! Canceling strictly one pair yields tautologies ($Q \\lor \\neg Q$), NEVER false $\\square$!',
      },
      {
        slip: 'Forgetting to negate the query goal before running resolution.',
        correction: 'Resolution proves **refutation** (`contradiction`), so appending positive goal rather than negated goal breaks the proof completely.',
      },
    ],
    examAnswerSkeleton: [
      'List all $4$ CNF transformation steps cleanly.',
      'State Binary Resolution rule and refute $KB \\cup \\{\\neg\\alpha\\}$ step-by-step down to $\\square$.',
      'Highlight completeness of refutation resolution (vs raw Modus Ponens on non-Horn clauses).',
    ],
    checkYourself: [
      {
        q: 'Why can propositional logic guarantee Resolution halts cleanly?',
        a: 'Finitely many propositional symbols yield finitely many unique reduced clauses, bounding clause generation cleanly.',
      },
      {
        q: 'Convert $(P \\land Q) \\implies R$ directly into one CNF clause.',
        a: '$\\neg(P \\land Q) \\lor R \\equiv \\neg P \\lor \\neg Q \\lor R$.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 3 (TSO 3c) — AI Hallucinations & Engineering Fact-Checking',
      summary:
        '- **Why AI Hallucinates:** Because LLMs generate high-probability plausible word continuations rather than querying a verified physical truth engine, missing facts in their training window or ambiguous prompts make them fabricate confident-sounding citations, equations, APIs, or safety tolerances seamlessly.\n- **Engineering Verification Checklist:** Never copy fabricated figures blindly—cross-verify numerical calculations independently, confirm primary documentation/standards directly, inspect edge cases, and keep a human engineer accountable before deploying generated outputs.',
    },
  },

  'ai:2:2': {
    intuition:
      'Propositional logic forces you to write a brand-new symbol for every single chip or room (`Chip1_Hot`, `Chip2_Hot`, ...). **First-Order Predicate Logic (FOL)** breaks sentences naturally into **Objects** (constants/variables), **Functions** (`Parent(x)`), **Predicates** (`Faulty(x)`), and **Quantifiers** (`for all` $\\forall$, `there exists` $\\exists$), expressing universal engineering rules cleanly across infinite domains in one line!',
    definition:
      'First-Order Logic models worlds via objects, relations (predicates), and functions bound under Universal ($\\forall$) and Existential ($\\exists$) quantifiers with precise variable-scope semantics.',
    keyResults: [
      {
        formula: '$$\\forall x\\,[P(x) \\implies Q(x)] \\quad (\\text{rule}); \\qquad \\exists x\\,[P(x) \\land Q(x)] \\quad (\\text{existence})$$',
        condition: 'Standard pairing laws: $\\forall$ almost always pairs with **$\\implies$**, whereas $\\exists$ almost always pairs with **$\\land$**! Negation flips cleanly: $\\neg\\forall x\\,P(x) \\equiv \\exists x\\,\\neg P(x)$.',
        units: 'Domain $\\mathcal{D}$ of objects',
      },
    ],
    derivation: [
      'A FOL term refers to an object (constant `BEEE`, variable `x`, or nested function `Instructor(c)`), whereas an atomic sentence asserts truth via predicate applied to terms (`Passes(Alice, BEEE)`).',
      'Watch quantifier order strictly: $\\forall x\\,\\exists y\\,\\text{Loves}(x, y)$ ("everyone has someone they love") differs starkly from $\\exists y\\,\\forall x\\,\\text{Loves}(x, y)$ ("one universal person loved by everyone").',
    ],
    standardProblemTypes: [
      {
        pattern: 'Translating tricky English constraints cleanly into FOL syntax',
        method: 'Never write $\\forall x\\,[\\text{Student}(x) \\land \\text{Smart}(x)]$ (claims EVERY object in the universe including chairs is a smart student!) or $\\exists x\\,[\\text{Cat}(x) \\implies \\text{Black}(x)]$ (holds vacuously True if even one rock exists!).',
      },
    ],
    workedExample: {
      title: 'Converting English engineering rules into clean First-Order Predicate Logic',
      given: [
        'Statement 1: "Every verified AI model passes unit tests."',
        'Statement 2: "Some student in Section A scored higher than every quiz baseline."',
      ],
      steps: [
        'For Statement 1, identify variable over universe $\\forall x$, pair premise condition with $\\implies$: $\\forall x\\,[(\\text{AIModel}(x) \\land \\text{Verified}(x)) \\implies \\text{PassesTests}(x)]$.',
        'For Statement 2, choose existential student $\\exists s$ with conjunction $\\land$, nesting universal baseline $\\forall q$ inside: $\\exists s\\,[\\text{InSecA}(s) \\land \\forall q\\,(\\text{QuizBase}(q) \\implies \\text{ScoredHigher}(s, q))]$.',
        'Double check: negating Statement 1 yields $\\exists x\\,[\\text{AIModel}(x) \\land \\text{Verified}(x) \\land \\neg\\text{PassesTests}(x)]$ (exactly one counterexample disproves it!).',
      ],
      answer: '$\\forall x\\,[(\\text{AIModel}(x)\\land\\text{Verified}(x))\\implies\\text{PassesTests}(x)]$ and $\\exists s\\,[\\text{InSecA}(s)\\land\\forall q\\,(\\text{QuizBase}(q)\\implies\\text{ScoredHigher}(s,q))]$.',
    },
    commonMistakes: [
      {
        slip: 'Pairing $\\exists x$ with implication $\\implies$ (`exists x (Dog(x) -> Flies(x))`).',
        correction: 'Any non-dog object (`Dog(rock) = False`) makes `False -> Flies` vacuously **True**! Existential claims MUST use conjunction **$\\land$** (`Dog(x) AND Flies(x)`).',
      },
      {
        slip: 'Swapping $\\forall x\\,\\exists y$ and $\\exists y\\,\\forall x$ freely as equivalent.',
        correction: 'Moving $\\exists y$ outside $\\forall x$ forces *one single fixed* $y$ across all $x$, strictly stronger than choosing per-$x$ $y$!',
      },
    ],
    examAnswerSkeleton: [
      'Contrast Propositional vs FOL expressive power (Constants, Functions, Predicates, Quantifiers).',
      'Highlight canonical $\\forall\\text{–}\\implies$ and $\\exists\\text{–}\\land$ pairing rules and De Morgan quantifier negation.',
      'Explain Skolemization briefly (dropping $\\exists$ via new Skolem constants/functions of enclosing $\\forall$ vars).',
    ],
    checkYourself: [
      {
        q: 'Negate $\\forall x\\,\\exists y\\,\\text{Handles}(x, y)$ cleanly inward.',
        a: '$\\exists x\\,\\forall y\\,\\neg\\text{Handles}(x, y)$ ("there is some $x$ handled by no $y$").',
      },
      {
        q: 'What distinguishes a Function (`MotherOf(John)`) from a Predicate (`Happy(John)`) in FOL?',
        a: 'A Function maps objects to another **object term** inside the domain, whereas a Predicate maps objects to a Boolean **Truth Value** (`T/F`).',
      },
    ],
  },

  'ai:2:3': {
    intuition:
      'Think of a medical triage sensor stream or industrial PLC alarm panel: you start with concrete observed facts ("Smoke detected", "Pressure high") and repeatedly check which Horn rules have all their left-side preconditions satisfied, firing those rules to flood your Working Memory with every derived consequence step-by-step until either the target goal lights up or no fresh facts remain (**Data-Driven** reasoning).',
    definition:
      'Forward chaining is a data-driven bottom-up inference engine applying Generalized Modus Ponens repeatedly across definite Horn clauses from initial facts toward derived conclusions.',
    keyResults: [
      {
        formula: '$$\\frac{\\alpha_1,\\dots,\\alpha_n, \\quad \\alpha_1 \\land \\dots \\land \\alpha_n \\implies \\beta}{\\beta} \\quad (\\text{Generalized Modus Ponens})$$',
        condition: 'Operates on definite Horn clauses (at most ONE positive literal per rule); runs efficiently in near-linear $\\mathcal{O}(n)$ time via incremental RETE-style indexing.',
        units: 'Monotonic fact set growth',
      },
    ],
    derivation: [
      'Initialize Working Memory with given observed ground facts.',
      'Scan rule base for every rule whose entire conjunctive antecedent matches working facts and whose consequent is not yet stored.',
      'Fire matched rules (applying MGU substitution if FOL predicates exist), add new facts monotonically, and repeat until query holds or fixed point concludes query unprovable.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing Forward-Chaining iteration steps on rule bases',
        method: 'Maintain clean iteration columns: **Cycle**, **Triggering Rule & Substitution**, **Newly Added Fact**, stopping the moment target goal enters!',
      },
    ],
    workedExample: {
      title: 'Step-by-step forward chaining trace on equipment fault diagnosis',
      given: [
        'Rule Base: `R1: VibHigh & TempHigh -> BearingWear`, `R2: BearingWear -> ShutDownMotor`, `R3: OilLow -> TempHigh`, `R4: ShutDownMotor & AutoMode -> DispatchAlert`',
        'Observed Working Memory facts: `{VibHigh, OilLow, AutoMode}`; Query: `DispatchAlert`',
      ],
      steps: [
        'Cycle 1: Scan rules against `{VibHigh, OilLow, AutoMode}` $\\implies$ `R3` triggers (`OilLow -> TempHigh`), adding **`TempHigh`** to Working Memory.',
        'Cycle 2: Memory now includes `TempHigh` $\\implies$ `R1` triggers (`VibHigh & TempHigh -> BearingWear`), adding **`BearingWear`**.',
        'Cycle 3: `R2` triggers (`BearingWear -> ShutDownMotor`), adding **`ShutDownMotor`**.',
        'Cycle 4: `R4` triggers (`ShutDownMotor & AutoMode -> DispatchAlert`), proving target goal **`DispatchAlert`** in 4 passes!',
      ],
      answer: 'Forward chaining fires `R3 -> R1 -> R2 -> R4` sequentially to derive `DispatchAlert`.',
    },
    commonMistakes: [
      {
        slip: 'Continuing aimlessly or computing irrelevant rules when only ONE specific yes/no query needs proof.',
        correction: 'Unfocused forward chaining explores irrelevant facts whenever thousands of unrelated rules trigger—why goal-directed **Backward Chaining** wins single-query tasks!',
      },
      {
        slip: 'Confusing rule-base **Forward Chaining** with Calculus **Forward-Pass neural training**.',
        correction: 'In Knowledge Bases, Forward Chaining derives logical Horn implications from raw facts up to goals.',
      },
    ],
    examAnswerSkeleton: [
      'Explain Data-Driven bottom-up intuition and Generalized Modus Ponens over Horn clauses.',
      'Contrast Forward Chaining (data-rich, many outputs/monitoring) vs Backward Chaining (single specific query).',
      'Show clean step-by-step trace table.',
    ],
    checkYourself: [
      {
        q: 'Why can pure Forward Chaining remain complete on definite propositional Horn bases in polynomial time?',
        a: 'Each firing adds at least one atomic fact out of $N$ total facts and never retracts facts, capping cycles safely at $\\le N$.',
      },
      {
        q: 'Name one real-world application naturally suited to Forward Chaining over Backward Chaining.',
        a: 'Live sensor intrusion / industrial plant anomaly monitoring where incoming telemetry must continuously trigger any relevant downstream alert.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 3 (TSO 3d) — Prompt Engineering Craft: The RTCCF Framework',
      summary:
        '- **Treating AI as an Engineering Engine:** Replace vague chat queries ("explain AC motors") with structured five-slot **RTCCF** specifications:\n  1. **Role:** Expert persona (`"Act as a senior electrical machine designer..."`)\n  2. **Task:** Clear actionable verb (`"...derive voltage regulation and trace a 10 kVA example..."`)\n  3. **Context:** Course level, target domain, assumptions (`"...B.Tech Sem 1 level using IEEE secondary reference..."`)\n  4. **Constraints:** Length, strict exclusions, verification steps (`"...no calculus, verify every unit, maximum 150 words..."`)\n  5. **Format:** Structured table, numbered derivation, JSON, or exam bullet skeleton.',
    },
  },

  'ai:2:4': {
    intuition:
      'Imagine playing detective starting cleanly from the desired conclusion on a whiteboard: instead of testing every clue across the city like Forward Chaining, you grab the goal (`Should we issue Antibiotic X?`), locate only rules whose right-hand conclusion matches that target, and work backward recursively breaking preconditions into smaller sub-goals until reaching known initial measurements (**Goal-Driven** top-down search).',
    definition:
      'Backward chaining is a top-down, goal-driven depth-first AND–OR proof search that breaks a query $Q$ into rule-body subgoals until matching known KB facts.',
    keyResults: [
      {
        formula: '$$\\text{Prove } Q \\longrightarrow \\text{Find rule }(P_1\\land\\dots\\land P_k \\implies Q) \\longrightarrow \\text{Recursively prove all } P_1,\\dots,P_k$$',
        condition: 'Core inference engine of **Prolog** and classic medical expert systems (`MYCIN`); risks infinite recursion on cyclic rules (`A->B, B->A`) unless visited goals are tracked!',
        units: 'Goal-tree depth search',
      },
    ],
    derivation: [
      'Push query goal $Q$ onto the active goal stack.',
      'Check if $Q$ unifies directly with an explicit KB fact (success leaf); otherwise collect all rules whose consequent head matches $Q$.',
      'For a candidate rule $P_1 \\land \\dots \\land P_k \\implies Q$, prove *every* conjunct subgoal recursively (AND-branching); if any fails, backtrack neatly to the next matching rule (OR-branching).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing AND/OR subgoal stack and comparing FC vs BC rule efficiency',
        method: 'Show goal stack push/pop explicitly and verify which unrelated KB rules Backward Chaining safely skipped!',
      },
    ],
    workedExample: {
      title: 'Goal-driven backward chaining proof ignoring irrelevant KB branches',
      given: [
        'Rule Base: `R1: Rain -> WetGrass`, `R2: SprinklerOn -> WetGrass`, `R3: ColdAir -> Frost`, `R4: WetGrass & Freezing -> IceRisk`',
        'Known facts: `{Freezing, SprinklerOn}`; Target query: `IceRisk`',
      ],
      steps: [
        'Start with goal `IceRisk`: only `R4` concludes `IceRisk` $\\implies$ spawn subgoals **`WetGrass`** AND **`Freezing`**.',
        '`Freezing` matches known KB facts directly (True!). Still need **`WetGrass`** (skip `R3` completely!).',
        'Try rules matching `WetGrass`: first candidate `R1` spawns `Rain` $\\to$ not in KB and no rule concludes `Rain` $\\implies$ backtrack!',
        'Next candidate `R2` spawns `SprinklerOn` $\\to$ matches known KB fact directly $\\implies$ `WetGrass` holds True $\\implies$ **`IceRisk` proved True**!',
      ],
      answer: 'Backward chaining proves `IceRisk` via `R4 -> R2` while safely skipping unrelated rule `R3`.',
    },
    commonMistakes: [
      {
        slip: 'Getting caught in infinite loops on recursive rules like `Ancestor(x,z) :- Ancestor(x,y), Parent(y,z)` if subgoal order is wrong.',
        correction: 'Put base grounding predicates (`Parent`) *before* recursive calls in Prolog/Horn clauses and track visited goals to stop cyclic infinite loops!',
      },
      {
        slip: 'Ignoring unrelated rule avoidance—claiming FC and BC always inspect identical rules.',
        correction: 'Backward chaining evaluates ONLY goal-relevant chains, making interactive diagnostic queries dramatically faster than forward scanning.',
      },
    ],
    examAnswerSkeleton: [
      'Define Goal-Driven AND/OR top-down search with Prolog connection.',
      'Draw $4–5$ row comparison table contrasting **Forward Chaining** vs **Backward Chaining** (direction, trigger, best domain, wasted checks).',
      'Trace subgoal stack plus cycle backtracking caveat.',
    ],
    checkYourself: [
      {
        q: 'Which chaining strategy powers **Prolog** and interactive medical troubleshooting wizards?',
        a: 'Backward chaining, because the system evaluates specific targeted user hypotheses without exploring unrelated symptom rules.',
      },
      {
        q: 'Compare AND-nodes vs OR-nodes in a backward-chaining proof tree.',
        a: 'Alternative candidate rules concluding the same subgoal act as **OR** choices (only one needs to succeed), whereas all preconditions inside one chosen rule act as **AND** branches (every single one must succeed).',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 3 (TSO 3e) — Zero-Shot, One-Shot & Few-Shot Prompting',
      summary:
        '- **Zero-Shot Prompting:** Ask the model to execute a clear task using instructions alone (`"Classify this sensor log as Normal or Faulty"`), relying solely on pre-trained patterns.\n- **One-Shot Prompting:** Provide **1 concrete input-output demonstration** showing exact style, delimiter, or engineering notation (`Example: 120V/24V -> K = 0.20`).\n- **Few-Shot Prompting:** Supply **$2–5$ diverse curated examples** bracketing edge cases—dramatically locking schema structure, JSON keys, and domain edge handling without modifying model weights.',
    },
  },

  'ai:2:5': {
    intuition:
      'In First-Order Logic, rule predicates carry variables (`Faulty(x) -> Alert(x)`) whereas sensors send concrete values (`Faulty(Motor_3)`). **Unification** works like pattern-matching puzzle lock-and-key: it discovers the *least restrictive* variable substitution (**Most General Unifier, MGU**) making two predicate expressions syntactically identical—unlocking lifted FOL Resolution cleanly without flattening every ground combination!',
    definition:
      'FOL Resolution generalizes propositional resolution by replacing ground literals with **Unified** First-Order CNF (clausal form) literals and Skolemized quantifiers using the Most General Unifier ($\\text{MGU}$).',
    keyResults: [
      {
        formula: '$$\\text{UNIFY}(p, q) = \\theta \\text{ such that } \\text{SUBST}(\\theta, p) \\equiv \\text{SUBST}(\\theta, q)$$',
        condition: 'Convert FOL to CNF via: eliminate $\\implies/\\iff$, move $\\neg$ inward, standardize variable scopes apart, **Skolemize** $\\exists$ (removing $\\exists$ inside $\\forall$), drop $\\forall$, distribute $\\lor$ over $\\land$; enforce **Occurs Check** (`x` cannot bind to term containing `x`!).',
        units: 'Substitution set $\\theta = \\{x_1/t_1, x_2/t_2, \\dots\\}$',
      },
    ],
    derivation: [
      'Matching two expressions walks structural ASTs left-to-right: constants match only identical constants; different predicate names or arities fail immediately.',
      'When variable $v$ meets term $t$, verify **$v$ does NOT appear inside $t$** (Occurs Check preventing infinite self-nesting $x = f(x)$!), bind $v/t$, and apply $\\{v/t\\}$ progressively across remaining arguments.',
      'Skolemizing existential variables nested inside universal quantifiers turns $\\forall x\\,\\exists y\\,P(x,y)$ into $\\forall x\\,P(x, f(x))$ preserving satisfiability cleanly for Resolution.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing MGU of two FOL predicates & catching failure conditions',
        method: 'Walk argument slots sequentially, update $\\theta$ eagerly so bound variables stay consistent across *later* slots, and reject Occurs-Check violations!',
      },
    ],
    workedExample: {
      title: 'Computing Most General Unifier and detecting Occurs-Check failure',
      given: [
        'Pair 1: $P_1 = \\text{Reads}(x, \\text{Sensor}(z))$ and $P_2 = \\text{Reads}(\\text{Bot}_1, \\text{Sensor}(\\text{Temp}(y)))$',
        'Pair 2: $Q_1 = \\text{Match}(u, g(u))$ and $Q_2 = \\text{Match}(A, A)$ (test sequential binding)',
      ],
      steps: [
        'For Pair 1: head `Reads/2` matches; slot 1 binds $x / \\text{Bot}_1$; slot 2 compares `Sensor(z)` vs `Sensor(Temp(y))`, binding $z / \\text{Temp}(y)$. Applying $\\theta_1 = \\{x/\\text{Bot}_1,\\, z/\\text{Temp}(y)\\}$ makes both identical: `Reads(Bot_1, Sensor(Temp(y)))`.',
        'Wait test unifiable Pair 2 vs pure clash: in Pair 2 slot 1 binds $u / A$; substituting $\{u/A\}$ into slot 2 changes $g(u) \\to g(A)$, which fails to match constant $A$ (`FAIL`!). Contrast $Q_1 = \\text{Self}(w, f(w))$ vs $Q_2 = \\text{Self}(f(v), v)$: slot 1 tries $w / f(v)$, turning slot 2 into $f(f(v))$ vs $v$ $\\implies$ fails **Occurs Check** (`v` inside `f(f(v))`)!',
      ],
      answer: 'Pair 1 yields $\\text{MGU } \\theta = \\{x/\\text{Bot}_1, z/\\text{Temp}(y)\\}$; Pair 2 fails on $g(A) \\neq A$ and occurs-check.',
    },
    commonMistakes: [
      {
        slip: 'Forgetting to **Standardize Variables Apart** before unifying two rules that share variable name `x`.',
        correction: 'Every rule’s variables are locally quantified—rename `x` in Rule 2 to `x_2` first so accidental naming collisions never block valid unification!',
      },
      {
        slip: 'Dropping the $\\forall$ variables inside a Skolem function ($\\forall x\\,\\exists y\\,R(x,y) \\to R(x, SK)$).',
        correction: 'Existential $y$ depends on $x$, so Skolemizing inside $\\forall x$ *must* keep parameter $f(x)$: `R(x, F(x))`—constant `SK` applies ONLY when zero outer $\\forall$ exist!',
      },
    ],
    examAnswerSkeleton: [
      'Outline full $6$-step FOL-to-CNF recipe (including Standardization & Skolemization).',
      'Define Unification, MGU optimality, and Occurs Check safely.',
      'Explain **Lifted Resolution** advantage over exponential propositional grounding.',
    ],
    checkYourself: [
      {
        q: 'Why does Skolemizing $\\forall x\\,\\exists y\\,\\text{Owns}(x, y)$ require a function $S(x)$ rather than a fixed constant `Obj1`?',
        a: 'Different owners $x$ can own *different* objects $y$; using fixed constant `Obj1` would falsely assert everyone owns the exact same single object!',
      },
      {
        q: 'What does "Semi-decidable" mean for FOL Resolution?',
        a: 'If a conclusion *is* entailed, Resolution is guaranteed to find $\\square$ in finite steps; if it is *not* entailed, Resolution can loop forever over infinite function terms.',
      },
    ],
  },

  'ai:2:6': {
    intuition:
      'Flat lists of unrelated logic equations scatter properties of one real object ("Copper wire") all over memory. **Semantic Networks** organize facts visually as labeled **Object Nodes + Directed Relation Arcs** (`IS-A`, `HAS-PART`), while **Frames** bundle every object’s attributes cleanly into object-oriented **Slot-and-Filler** records (`Class`, `Default`, `Demon` procedures) so subclasses inherit common traits automatically without repetition!',
    definition:
      'Semantic Networks represent relational knowledge via directed labeled graphs supporting `IS-A` hierarchical inheritance, whereas **Frames** group stereotypical entity knowledge into structured Slot–Facet–Value records.',
    keyResults: [
      {
        formula: '$$C \\xrightarrow{\\text{IS-A}} B \\xrightarrow{\\text{IS-A}} A \\implies \\text{DefaultProperties}(A) \\subseteq \\text{Properties}(C)$$',
        condition: 'Local subclass slots override inherited parent **Defaults** cleanly (**Exception Handling**, e.g. `Ostrich IS-A Bird` overrides `CanFly: Yes -> No`); multiple inheritance raises Diamond Ambiguity conflicts.',
        units: 'Graph Nodes/Edges & Frame Slots/Demons',
      },
    ],
    derivation: [
      'Semantic Nets link Concepts via labeled edges (`IS-A` subclass/superclass inheritance, `INSTANCE-OF` member-to-class, `HAS-A` part-whole attributes).',
      'Evaluating query `Does Penguin have Feathers?` climbs `IS-A` links up to `Bird` to inherit `HasFeathers = True`, while immediately hitting local override `CanFly = False` on `Penguin` (stops traversal cleanly!).',
      'Frames attach active **procedural Demons** (`IF-NEEDED` lazy calculation, `IF-ADDED` validation/propagation) directly onto slot facets.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing default-override inheritance & resolving Diamond multiple inheritance',
        method: 'Always check node’s OWN explicit slot value FIRST before walking `IS-A` upward! For conflicting dual parents (`Quaker` = Pacifist vs `Republican` = Not Pacifist), note inferential distance / explicit priority resolution.',
      },
    ],
    workedExample: {
      title: 'Frame inheritance hierarchy with local exception override and IF-NEEDED demon',
      given: [
        'Parent Frame `InductionMotor`: `[Cooling: Fan, Supply: AC, Brushes: None, Power: IF-NEEDED(1.732 * V_L * I_L * pf)]`',
        'Subclass Frame `SlipRingMotor` (`IS-A: InductionMotor`): `[Brushes: Yes (3 Slip Rings), Rotor: Wound]`',
      ],
      steps: [
        'Query `Cooling` on `SlipRingMotor`: absent locally $\\implies$ climb `IS-A` $\\implies$ inherits **`Fan`** cleanly.',
        'Query `Brushes` on `SlipRingMotor`: found explicitly locally $\\implies$ local slot **`Yes (3 Slip Rings)` overrides** parent default `None`!',
        'Query `Power` on `SlipRingMotor`: inherits `IF-NEEDED` procedural demon, computing exact watts automatically on demand.',
      ],
      answer: '`SlipRingMotor` inherits `Cooling=Fan` and `Power` demon while locally overriding `Brushes=Yes (3 Slip Rings)`.',
    },
    commonMistakes: [
      {
        slip: 'Drawing `INSTANCE-OF` (individual car `MH-01`) identically to `IS-A` (subclass `Sedan` $\\subset$ `Car`).',
        correction: '`INSTANCE-OF` connects a concrete individual object to its type class (cannot inherit further downward), whereas `IS-A` links subset classes transitivity.',
      },
      {
        slip: 'Assuming Semantic Networks handle universal/existential negations cleanly out of the box.',
        correction: 'Vanilla semantic networks struggle with arbitrary quantification (`Every engineer owns some meter`) and negation cleanly compared to FOL.',
      },
    ],
    examAnswerSkeleton: [
      'Draw crisp labeled Semantic Network (`IS-A`, `INSTANCE-OF`, `HAS-A`) showing inheritance + override example.',
      'Define Frame structure (Frame Name, Slots, Facets `Value/Default/Range`, Procedural Demons `IF-NEEDED/IF-ADDED`).',
      'Compare Semantic Nets vs Frames vs FOL.',
    ],
    checkYourself: [
      {
        q: 'What is the **Nixon Diamond** problem in multiple-inheritance semantic networks?',
        a: 'When an entity inherits directly from two superclasses holding contradictory defaults (e.g. `Pacifist=Yes` vs `Pacifist=No`), creating ambiguity unless conflict rules prioritize one link.',
      },
      {
        q: 'How do Frame **Demons** differ from static field attributes?',
        a: 'Demons are attached miniature functions executing automatically when a slot is read (`IF-NEEDED`), written (`IF-ADDED`), or erased (`IF-REMOVED`).',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 3 (TSO 3f) — Multimodal AI & Academic Integrity',
      summary:
        '- **Multimodal Assistants:** Modern foundation models pair text with **image** (circuit sketch critique, visual plot interpretation) and **code** synthesis inside one workspace.\n- **Engineering Academic Integrity:** Using AI cleanly means brainstorming edge cases, debugging syntax, or testing understanding against your own manual derivations—NOT blindly copy-pasting unverified lab answers or hiding AI dependency behind unearned grades.',
    },
  },

  'ai:2:7': {
    intuition:
      'Think of a Production System as a continuous 4-beat heartbeat watching a live chalkboard (**Working Memory**) alongside a recipe book (**Production Rules `IF condition THEN action`**): on every tick, the engine checks which recipes match current board facts (**Match**), picks the single sharpest winner from tying rules (**Conflict Resolution**), executes its action altering the chalkboard (**Act**), and repeats cleanly until goal state or halt.',
    definition:
      'A Rule-Based (Production) System cleanly separates modular `IF–THEN` domain rules (Production Memory), live state assertions (Working Memory), and a deterministic Recognize–Resolve–Act control cycle.',
    keyResults: [
      {
        formula: '$$\\text{Recognize–Act Cycle: Working Memory} \\xrightarrow{\\text{Match}} \\text{Conflict Set} \\xrightarrow{\\text{Resolve}} \\text{Fire Rule} \\xrightarrow{\\text{Act}} \\Delta(\\text{WM})$$',
        condition: 'Standard **Conflict Resolution** strategies: **Refractoriness** (never fire same rule on identical data twice), **Recency** (prefer newest WM timestamps), **Specificity** (prefer rule with more conditions).',
        units: 'Cyclic discrete inference steps',
      },
    ],
    derivation: [
      'Decoupling *knowledge* (`IF–THEN` rules) from *execution engine* lets engineers add/edit domain expertise smoothly without rewriting branching C/Python `if-else` trees.',
      'During each cycle, pattern matching gathers all triggered rules into the **Conflict Set**.',
      'To avoid trivial infinite firing loops, **Refractoriness** locks out previously fired `(rule, matched_facts)` pairs, while **Specificity** ensures detailed exception rules override generic fallback defaults.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Selecting winner from multiple triggered rules using Conflict Resolution rules',
        method: 'Apply filters strictly in discipline order: discard previously fired pairs (Refractoriness), rank by newest WM fact tag (Recency) or largest LHS condition count (Specificity)!',
      },
    ],
    workedExample: {
      title: 'Conflict resolution across three triggered diagnostic rules',
      given: [
        'Working Memory (timestamps $t$): `MotorOn(t=1)`, `OverCurrent(t=4)`, `ThermalTrip(t=5)`',
        'Conflict Set: `R1: IF MotorOn -> LogStatus` (1 cond), `R2: IF MotorOn & OverCurrent -> WarnLoad` (2 conds), `R3: IF MotorOn & OverCurrent & ThermalTrip -> CutRelay` (3 conds)',
      ],
      steps: [
        'Assume `R1` already fired at $t=2$ on `MotorOn` $\\implies$ **Refractoriness** excludes `R1` immediately from firing again.',
        'Compare remaining `R2` (2 conditions, latest timestamp $t=4$) vs `R3` (3 conditions, latest timestamp $t=5$).',
        'By **Specificity** (most constrained left-hand side: 3 vs 2) AND **Recency** (reacts to newest event `ThermalTrip` $t=5$), **`R3`** wins cleanly and triggers **`CutRelay`**!',
      ],
      answer: 'Refractoriness drops `R1`; Specificity + Recency select **`R3`** to fire `CutRelay`.',
    },
    commonMistakes: [
      {
        slip: 'Saying rules directly call each other like functions.',
        correction: 'Production rules have zero direct calls—they communicate strictly indirectly by reading/writing shared Working Memory ("blackboard decoupling")!',
      },
      {
        slip: 'Ignoring **Refractoriness** when tracing loops.',
        correction: 'Without refractoriness blocking repeated triggers on unchanged facts, the first triggered rule loops forever on cycle 1!',
      },
    ],
    examAnswerSkeleton: [
      'Draw the $3$-component Production architecture: Production Memory + Working Memory + Inference Engine cycle.',
      'Explain Recognize–Act cycle clearly.',
      'Contrast **Conflict Resolution** heuristics (Refractoriness, Recency, Specificity) and list modularity vs explanation pros/cons.',
    ],
    checkYourself: [
      {
        q: 'Why can scaling a rule base past $1000+$ unordered `IF–THEN` rules create debugging nightmares?',
        a: 'Unintended rule interactions, cyclic firing chains, and hidden rule-order dependencies make maintaining massive rule bases brittle without disciplined conflict hierarchy.',
      },
      {
        q: 'How does the **Rete** matching algorithm keep huge rule engines fast?',
        a: 'Instead of re-evaluating every rule across every WM fact each tick, Rete caches partial LHS matches in a network and propagates ONLY incremental working-memory changes.',
      },
    ],
  },
};
