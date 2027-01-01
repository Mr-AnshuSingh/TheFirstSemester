import { TopicContent } from '@/types/syllabus';

const S = (w: number, h: number, b: string) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" class="w-full h-auto">${b}</svg>`;
const escT = (s: string) =>
  String(s).replace(/&(?!(lt|gt|amp);)/g, '&amp;').replace(/</g, '&lt;');
const T = (x: number, y: number, s: string, k = 't', an = 'start') =>
  `<text x="${x}" y="${y}" class="${k}" text-anchor="${an}">${escT(s)}</text>`;
const R = (x: number, y: number, w: number, h: number, k = 'l') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${k}"/>`;
const LA = (a: number, b: number, c: number, d: number, k = 'a') =>
  `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="${k}" marker-end="url(#ar)"/>`;

export const AI_UNIT2_TOPICS: Record<string, TopicContent> = {
  'ai:2:0': {
    explain: [
      'Traditional Predictive AI selects from predefined choices or estimates a single number (`Is this transaction fraud?`). Generative Foundation Models are trained on vast corpora to synthesize brand-new coherent paragraphs, source code, tables, or images across dozens of tasks (TSO 3a).',
    ],
    definition:
      'Predictive AI outputs decisions or numerical estimates over fixed classes, whereas Generative Foundation Models synthesize new multi-token text, code, or media conditioned on prompts.',
    formula: '\\text{Predictive: } x \\mapsto \\hat{y} \\quad|\\quad \\text{Generative: } \\text{prompt} \\mapsto (t_1, t_2, \\dots, t_k)',
    steps: [
      'State Predictive AI example (fraud score, fault tag).',
      'State Foundation/Generative AI example (drafting C code, translating Hindi docs).',
    ],
    examAnswer: [
      'Contrast Predictive AI vs Generative Foundation Models using output format and adaptability.',
    ],
    slip: 'Assuming a Generative model guarantees higher numerical accuracy than a dedicated Predictive classifier.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'PREDICTIVE vs GENERATIVE AI', 'ta') +
          R(20, 42, 145, 76) +
          T(92, 70, 'Predictive Model', 'ta', 'middle') +
          T(92, 92, 'Label / Number', 't', 'middle') +
          LA(165, 80, 195, 80, 'a') +
          R(195, 42, 145, 76, 'fa') +
          T(267, 70, 'Foundation Model', 'ta', 'middle') +
          T(267, 92, 'New Text / Code / Art', 't', 'middle')
      ),
      caption: 'Foundation models synthesize new content instead of one fixed label.',
    },
  },
  'ai:2:1': {
    explain: [
      'A Large Language Model (LLM) acts like an ultra-powerful statistical next-token guessing engine: given the prompt tokens inside its Context Window, it scores which token most plausibly comes next, appends it, and repeats (TSO 3b).',
      'Because its active memory is bounded by the Context Window (e.g. 8K–128K tokens), dropping early rules from a very long thread makes it forget constraints.',
    ],
    definition:
      'An LLM predicts probability distributions over the next token conditioned on preceding tokens inside a finite Context Window.',
    formula: 'P(w_1, \\dots, w_n) = \\prod_{i=1}^{n} P(w_i \\mid w_1, \\dots, w_{i-1})',
    steps: [
      'Encode prompt into numeric token sequence.',
      'Predict next token autoregressively within context limit.',
    ],
    examAnswer: [
      'Explain statistical next-token prediction and how finite context window limits affect long conversations.',
    ],
    slip: 'Believing LLMs execute an internal truth database or calculator natively during every sentence.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'NEXT-TOKEN GENERATION', 'ta') +
          R(18, 44, 155, 62) +
          T(95, 74, 'Context Window Tokens', 't', 'middle') +
          LA(173, 75, 212, 75, 'a') +
          R(214, 44, 128, 62, 'fa') +
          T(278, 74, 'Highest P(next token)', 'ta', 'middle')
      ),
      caption: 'LLMs generate output one token at a time.',
    },
  },
  'ai:2:2': {
    explain: [
      'Because LLMs optimize linguistic fluency rather than verified fact lookup, they sometimes fabricate fake Supreme Court dates, bogus equations, or non-existent citations cleanly—a failure mode called AI Hallucination (TSO 3c).',
    ],
    definition:
      'AI Hallucination is the confident generation of plausible-sounding yet factually incorrect or fabricated statements because next-token probability differs from truth verification.',
    steps: [
      'Cross-verify formulas, signs, and units independently.',
      'Ask for verbatim sources and inspect primary documents directly.',
    ],
    examAnswer: [
      'Define AI Hallucination, explain why next-token probability produces it, and list three verification steps.',
    ],
    slip: 'Treating polite, confident formatting as proof that a generated number or citation is real.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'FACT-CHECKING HALLUCINATIONS', 'ta') +
          R(18, 44, 145, 72) +
          T(90, 74, 'Fluent LLM Claim', 'ta', 'middle') +
          T(90, 94, 'May be fabricated!', 't', 'middle') +
          LA(163, 80, 196, 80, 'a') +
          R(196, 44, 146, 72, 'fa') +
          T(269, 74, 'Verify Independently', 'ta', 'middle') +
          T(269, 94, 'Units · Signs · Source', 't', 'middle')
      ),
      caption: 'Never trust fluent AI outputs without independent verification.',
    },
  },
  'ai:2:3': {
    explain: [
      'Instead of typing vague one-liners, engineers structure prompts using RTCF—Role, Task, Context, Constraints, and Format—turning casual conversation into a repeatable engineering specification (TSO 3d).',
      'Defining units, boundary assumptions, and expected table layout upfront prevents filler and forces verifiable technical precision.',
    ],
    definition:
      'The RTCF prompt framework specifies Role (expertise persona), Task (exact action), Context (inputs & boundaries), Constraints (rules/units/limits), and Format (desired table or step layout).',
    formula: '\\text{Prompt}_{\\text{rigorous}} = \\text{Role} + \\text{Task} + \\text{Context} + \\text{Constraints} + \\text{Format}',
    steps: [
      'Role: define who the AI acts as ("First-year BEEE tutor").',
      'Task + Context: state exact problem and given SI quantities.',
      'Constraints + Format: forbid guesses and demand a summary table.',
    ],
    examAnswer: [
      'Write out all components of RTCF and construct one complete engineering prompt using it.',
    ],
    slip: 'Omitting Context or Constraints, leaving the AI to invent assumed parameter values.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'RTCF FRAMEWORK', 'ta') +
          R(16, 42, 74, 72, 'fa') +
          T(53, 72, 'ROLE', 'ta', 'middle') +
          R(98, 42, 74, 72) +
          T(135, 72, 'TASK', 'ta', 'middle') +
          R(180, 42, 82, 72) +
          T(221, 72, 'CONTEXT', 'ta', 'middle') +
          R(270, 42, 74, 72, 'fa') +
          T(307, 72, 'FORMAT', 'ta', 'middle')
      ),
      caption: 'Structured RTCF specification reduces ambiguity.',
    },
  },
  'ai:2:4': {
    explain: [
      'Zero-Shot prompting states an explicit task instruction and strict formatting constraints without supplying worked sample pairs, making it fast for clean summaries, schema conversion, or direct classification (TSO 3e).',
      'When output conventions remain tight or non-standard, engineers inspect first trials and switch to Few-Shot demonstrations.',
    ],
    definition:
      'Zero-Shot prompting instructs a model using task instructions and constraints alone, without demonstration examples.',
    steps: [
      'Provide exact task rules and output format clearly.',
      'Test output quality; upgrade to Few-Shot if format drifts.',
    ],
    examAnswer: [
      'Define Zero-Shot prompting and write one clear engineering example.',
    ],
    slip: 'Expecting strict custom formatting from zero-shot prompts when examples are needed.',
    diagram: {
      svg: S(
        360,
        140,
        T(8, 16, 'ZERO-SHOT PROMPT', 'ta') +
          R(30, 44, 150, 62) +
          T(105, 75, 'Instruction Only (0 Examples)', 't', 'middle') +
          LA(180, 75, 220, 75, 'a') +
          R(222, 44, 112, 62, 'fa') +
          T(278, 75, 'Direct Answer', 'ta', 'middle')
      ),
      caption: 'Zero-shot relies purely on instruction clarity.',
    },
  },
  'ai:2:5': {
    explain: [
      'One-Shot prompting supplies a single Input → Output pair, while Few-Shot prompting provides 2–5 clean demonstrations inside the prompt so the model locks onto exact domain tone, SI units, or custom table syntax (TSO 3e).',
      'Demonstrations guide behavior purely inside the active context window without retraining any underlying weights.',
    ],
    definition:
      'One-Shot and Few-Shot prompting include one or several worked input–output demonstrations inside the prompt to anchor format and domain reasoning without retraining weights.',
    steps: [
      'Pick 2–4 clean representative examples covering edge variations.',
      'Append the new test query using identical formatting.',
    ],
    examAnswer: [
      'Contrast Zero-Shot, One-Shot, and Few-Shot prompting with concrete prompt snippets.',
    ],
    slip: 'Providing contradictory examples in a few-shot prompt, confusing the output style.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'ONE-SHOT vs FEW-SHOT', 'ta') +
          R(20, 42, 150, 72) +
          T(95, 72, '1-Shot: Ex 1 → Query', 't', 'middle') +
          R(190, 42, 150, 72, 'fa') +
          T(265, 72, 'Few-Shot: Ex 1..3 → Query', 'ta', 'middle')
      ),
      caption: 'In-context examples guide style and notation accurately.',
    },
  },
  'ai:2:6': {
    explain: [
      'Multimodal foundation models combine text, circuit photos, handwritten notebook snapshots, and code snippets to accelerate rapid prototyping, diagram critique, and starter test scaffolding (TSO 3f).',
      'Every generated circuit value or snippet still requires direct bench meter checks or local compilation before relying on it.',
    ],
    definition:
      'Multimodal AI processes and generates across multiple input/output modes (text, images, diagrams, and code) inside unified models.',
    steps: [
      'Upload clear diagram/code with exact unit question.',
      'Inspect generated code line by line on compiler/bench before trusting.',
    ],
    examAnswer: [
      'Describe how Multimodal AI helps first-year engineering ideation (diagram-to-notes, code-to-explanation) alongside verification limits.',
    ],
    slip: 'Pasting blurry unlabeled screenshots and expecting exact component values.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'MULTIMODAL WORKFLOW', 'ta') +
          R(20, 42, 130, 72) +
          T(85, 72, 'Text + Diagram + Code', 't', 'middle') +
          LA(150, 78, 195, 78, 'a') +
          R(195, 42, 145, 72, 'fa') +
          T(267, 72, 'Verified Ideation', 'ta', 'middle')
      ),
      caption: 'Combine visual inputs with explicit engineering checks.',
    },
  },
  'ai:2:7': {
    explain: [
      'Responsible academic use treats AI as an interactive tutor to explain derivations, uncover missed edge cases, and quiz recall—never uncritically copy-pasting unverified answers into lab journals or exams (TSO 3f).',
      'Attempting problems personally first and verifying every step on paper builds genuine engineering judgment.',
    ],
    definition:
      'Academic integrity with AI means using generative tools transparently for concept scaffolding, error diagnosis, and practice while retaining personal authorship and verification.',
    steps: [
      'Read AI explanation, close screen, and reproduce derivation by hand.',
      'Disclose tool usage if lab policy requires and verify every test case.',
    ],
    examAnswer: [
      'Contrast responsible study aid vs uncritical copy-pasting and explain why blind pasting harms engineering competence.',
    ],
    slip: 'Submitting hallucinated code or equations without running or deriving them personally.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'ACADEMIC INTEGRITY', 'ta') +
          R(20, 42, 145, 72, 'fa') +
          T(92, 72, 'Tutor Aid + Hand Solve', 'ta', 'middle') +
          R(195, 42, 145, 72) +
          T(267, 72, 'Blind Copy-Paste', 't', 'middle')
      ),
      caption: 'Use AI to deepen understanding, never to bypass learning.',
    },
  },
};
