import { SubjectId } from '@/types/syllabus';

export interface SubjectSectionProfile {
  subjectId: SubjectId;
  notesSubtitle: string;
  defHeading: string;
  precisionHeading: string;
  formulaHeading: string;
  keyResultsHeading: string;
  methodHeading: string;
  derivationHeading: string;
  patternsHeading: string;
  visualHeading: string;
  trapsHeading: string;
  explainMechanismHeading: string;
  tutorBadge: string;
  tutorStarters: [string, string];
}

const PROFILES: Record<SubjectId, SubjectSectionProfile> = {
  beee: {
    subjectId: 'beee',
    notesSubtitle: 'Circuit principles, polarity rules, phasor/loop derivations, live benches & solved electrical numericals',
    defHeading: '1. CIRCUIT PRINCIPLE & POLARITY',
    precisionHeading: 'SIGN CONVENTION & SCOPE',
    formulaHeading: '2. GOVERNING LAW & UNIT FORMULA',
    keyResultsHeading: 'CRITICAL CIRCUIT RELATIONS & UNITS',
    methodHeading: '3. PHASOR / LOOP / DEVICE DERIVATION',
    derivationHeading: 'Circuit Derivation & Proof',
    patternsHeading: 'STANDARD CIRCUIT SOLVING PATTERNS',
    visualHeading: '4. LIVE CIRCUIT & COMPONENT DIAGRAM',
    trapsHeading: 'Terminal, Polarity & Meter Safety Rules',
    explainMechanismHeading: 'How Charge, Flux & Voltage Interact',
    tutorBadge: 'Circuit & Bench Format',
    tutorStarters: [
      'Solve this loop/node with exact passive sign convention',
      'Compare phasor angle, reactance & meter setup for this unit',
    ],
  },
  phy: {
    subjectId: 'phy',
    notesSubtitle: 'Physical wave/quantum models, boundary conditions, optical/quantum derivations & interactive plates',
    defHeading: '1. PHYSICAL WAVE / QUANTUM LAW',
    precisionHeading: 'PHYSICAL ASSUMPTIONS & REGIME',
    formulaHeading: '2. MATHEMATICAL RELATION & CONSTANTS',
    keyResultsHeading: 'CORE EQUATIONS, BOUNDARIES & SI UNITS',
    methodHeading: '3. BOUNDARY & RAY DERIVATION',
    derivationHeading: 'Stepwise Physics Derivation',
    patternsHeading: 'STANDARD NUMERICAL & DERIVATION PATTERNS',
    visualHeading: '4. LIVE WAVE / QUANTUM SIMULATION',
    trapsHeading: 'Sign, Wavelength & Dimensional Traps',
    explainMechanismHeading: 'Physical Picture & Boundary Behavior',
    tutorBadge: 'Wave, Boundary & Apparatus Format',
    tutorStarters: [
      'Derive the working relation clearly from first principles',
      'Explain the boundary condition, units & lab least-count check',
    ],
  },
  math: {
    subjectId: 'math',
    notesSubtitle: 'Formal theorem criteria, row/integral reductions, domain sketches & solved step-by-step checks',
    defHeading: '1. THEOREM / CRITERION STATEMENT',
    precisionHeading: 'APPLICABILITY CONDITIONS & EDGE CASES',
    formulaHeading: '2. CANONICAL FORMULA & RULES',
    keyResultsHeading: 'STANDARD IDENTITIES & BOUNDARY CONDITIONS',
    methodHeading: '3. SYMBOLIC / MATRIX REDUCTION STEPS',
    derivationHeading: 'Rigorous Step-by-Step Proof',
    patternsHeading: 'STANDARD EXAM PROBLEM TYPES',
    visualHeading: '4. LIVE GEOMETRIC / ALGEBRAIC TRACE',
    trapsHeading: 'Algebra, Sign & Limit Traps',
    explainMechanismHeading: 'Geometric Intuition & Why the Method Works',
    tutorBadge: 'Theorem, Trace & Sanity-Check Format',
    tutorStarters: [
      'Check theorem applicability conditions before reducing',
      'Walk row/integral steps with a 10-second determinant/limit check',
    ],
  },
  ai: {
    subjectId: 'ai',
    notesSubtitle: 'BEU [100105] data-driven intuition, RTCF prompting, India DPI cases & Responsible-AI mandates',
    defHeading: '1. CONCEPT SCOPE & TSO ANCHOR',
    precisionHeading: 'TECHNICAL BOUNDARY & DEPLOYMENT CONTEXT',
    formulaHeading: '2. PARADIGM / RTCF PROMPT TEMPLATE',
    keyResultsHeading: 'CORE FRAMEWORKS, METRICS & CONSTRAINTS',
    methodHeading: '3. PIPELINE & INDUSTRY CASE METHOD',
    derivationHeading: 'Case Breakdown & Engineering Flow',
    patternsHeading: '5-COLUMN CASE & PROMPT PATTERNS',
    visualHeading: '4. LIVE AI PIPELINE VISUALIZATION',
    trapsHeading: 'Bias, DPDP & Hallucination Guardrails',
    explainMechanismHeading: 'Intuition & Data-Driven Decision Mechanism',
    tutorBadge: 'BEU [100105] Case & Guardrail Format',
    tutorStarters: [
      'Build a 5-column Industry Case Matrix (Problem | Data | Task | Benefit | Risk)',
      'Write a strict RTCF prompt and list DPDP / hallucination safeguards',
    ],
  },
  cfet: {
    subjectId: 'cfet',
    notesSubtitle: 'System hardware layers, binary/hex bit traces, OS scheduling, network stacks & security tradeoffs',
    defHeading: '1. SYSTEM LAYER & HARDWARE ROLE',
    precisionHeading: 'ARCHITECTURAL SPECIFICATION & CONSTRAINTS',
    formulaHeading: '2. BIT / PROTOCOL / SCALING RULE',
    keyResultsHeading: 'KEY ADDRESSING, TIMING & MEMORY METRICS',
    methodHeading: '3. EXECUTION / SCHEDULING TRACE',
    derivationHeading: 'Bit-Level & Protocol Trace',
    patternsHeading: 'STANDARD CONVERSION & ARCHITECTURE PATTERNS',
    visualHeading: '4. LIVE HARDWARE & NETWORK ANIMATION',
    trapsHeading: 'Overflow, Protocol & Tradeoff Clarifiers',
    explainMechanismHeading: 'System Layer Flow & Engineering Tradeoffs',
    tutorBadge: 'Stack, Bit-Trace & Protocol Format',
    tutorStarters: [
      'Trace register/packet steps byte-by-byte across hardware layers',
      'Compare architectural tradeoffs (speed vs cost vs reliability)',
    ],
  },
  pps: {
    subjectId: 'pps',
    notesSubtitle: 'C/C++ algorithms, pointer/heap memory maps, OOP patterns, compiler guards & interactive LE plates',
    defHeading: '1. ALGORITHM LOGIC & C/C++ RULE',
    precisionHeading: 'SYNTAX INVARIANTS & EDGE GUARDS',
    formulaHeading: '2. SYNTAX PROTOTYPE & COMPLEXITY',
    keyResultsHeading: 'MEMORY SIGNATURES, TYPES & TIME/SPACE COST',
    methodHeading: '3. STEPWISE MEMORY & POINTER TRACE',
    derivationHeading: 'Algorithm, Dry Run & Stack Trace',
    patternsHeading: 'CLEAN CODING PATTERNS & VIVA VARIANTS',
    visualHeading: '4. INTERACTIVE PROGRAM & MEMORY PLATE',
    trapsHeading: 'Compiler Warnings, Leaks & Segfault Traps',
    explainMechanismHeading: 'Stack, Heap & Execution Mental Model',
    tutorBadge: 'Code, Memory & Compiler Format',
    tutorStarters: [
      'Show clean C/C++ code with line-by-line pointer/stack trace',
      'Fix common compiler/runtime bugs (& in scanf, \\0, virtual ~Base)',
    ],
  },
  uhv: {
    subjectId: 'uhv',
    notesSubtitle: 'Self-exploration proposals, natural acceptance checks, harmony across 4 levels & real campus cases',
    defHeading: '1. CORE PROPOSAL (FOR SELF-EXPLORATION)',
    precisionHeading: 'NATURAL ACCEPTANCE & VERIFICATION MEANING',
    formulaHeading: '2. HARMONY PRINCIPLE & FRAMEWORK WORDS',
    keyResultsHeading: 'CO-EXISTENCE RULES & RELATIONAL VALUES',
    methodHeading: '3. HARMONY PATHWAY (I → BODY → SOCIETY → NATURE)',
    derivationHeading: 'Stepwise Experiential Validation',
    patternsHeading: 'APPLICATION ACROSS FAMILY, CAMPUS & PROFESSION',
    visualHeading: '4. LIVE HARMONY & VALUES DIAGRAM',
    trapsHeading: 'Framework Clarifiers (Sukha vs Suvidha, Trust vs Competence)',
    explainMechanismHeading: 'How Natural Acceptance Guides Real Decisions',
    tutorBadge: 'Self-Exploration & Harmony Format',
    tutorStarters: [
      'Verify this topic through Natural Acceptance + everyday campus life',
      'Clarify Intention vs Competence or Happiness (Sukha) vs Facility (Suvidha)',
    ],
  },
  eic: {
    subjectId: 'eic',
    notesSubtitle: 'Constitutional Articles, Parts & Schedules, landmark verdicts, quorum rules & democratic procedures',
    defHeading: '1. CONSTITUTIONAL ARTICLE / PART ANCHOR',
    precisionHeading: 'SCOPE, APPLICABILITY & EXCEPTIONS',
    formulaHeading: '2. POWERS, QUORUM & AMENDMENT RULE',
    keyResultsHeading: 'KEY ARTICLES, THRESHOLDS & WRIT REMEDIES',
    methodHeading: '3. CONSTITUTIONAL PROCESS & LANDMARK RULINGS',
    derivationHeading: 'Historical & Judicial Evolution',
    patternsHeading: 'CASE COMPARISON & AMENDMENT PATTERNS',
    visualHeading: '4. LIVE CONSTITUTIONAL GOVERNANCE FLOW',
    trapsHeading: 'Writ, Article & Amendment Mix-Up Checks',
    explainMechanismHeading: 'Constitutional Safeguards & Democratic Balance',
    tutorBadge: 'Article, Landmark Case & Civil Duty Format',
    tutorStarters: [
      'Anchor this answer with exact Articles, Parts & landmark Supreme Court cases',
      'Contrast commonly confused Writs or Amendment procedures clearly',
    ],
  },
};

export function getSubjectSectionProfile(subjectId: string): SubjectSectionProfile {
  return PROFILES[(subjectId as SubjectId) || 'beee'] || PROFILES.beee;
}

/**
 * Extracts crisp key conceptual terms from compound syllabus topic titles for Explain breakdowns.
 */
export function extractTopicKeywords(cleanTitle: string): string[] {
  const withoutPrefix = cleanTitle
    .replace(/^\[Module\s+\w+\]\s*/i, '')
    .replace(/^LE-\d+\s*/i, '')
    .trim();

  const rawParts = withoutPrefix
    .split(/\s*[;:]\s*|\s+versus\s+|\s+vs\.?\s+|\s+and\s+/i)
    .map((p) => p.trim().replace(/^★\s*/, ''))
    .filter((p) => p.length >= 3 && p.length <= 48);

  const unique: string[] = [];
  for (const part of rawParts) {
    if (!unique.some((u) => u.toLowerCase() === part.toLowerCase())) {
      unique.push(part);
    }
    if (unique.length >= 5) break;
  }
  return unique.length >= 2 ? unique : [];
}
