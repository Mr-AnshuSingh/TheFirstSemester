import { TopicContent, UnitStory } from '@/types/syllabus';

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

export const AI_UNIT_STORIES: Record<string, UnitStory> = {
  'ai:0': {
    whatItIs:
      'Foundations of Data-Driven Thinking explains why modern AI flipped software from writing manual rules to learning rules directly from data, powered by massive datasets, GPU compute, and digitized signals.',
    whyItMatters:
      'Every engineering application—from voice translation on phone chips to structural crack detection—begins by choosing whether fixed rules suffice or data-driven pattern learning is needed.',
    howItWorks:
      'Real-world inputs (images as pixel arrays, sound as sampled waveforms, text as integer tokens) enter the AI Lifecycle: formulate problem, gather clean data, train/validate a model, and monitor deployment.',
  },
  'ai:1': {
    whatItIs:
      'Core Learning Paradigms separates how machines acquire patterns—Supervised (labeled answers), Unsupervised (hidden clusters), and Reinforcement (reward feedback)—alongside model generalization.',
    whyItMatters:
      'Choosing Classification vs Regression vs Clustering decides both the data you collect and the safety risks you face between False Alarms and Missed Dangers.',
    howItWorks:
      'A good model learns smooth underlying boundaries that work on unseen test cases rather than overfitting noise in the training set.',
  },
  'ai:2': {
    whatItIs:
      'Generative AI shifts from predicting a single label to predicting the next statistical token across text, code, and images using large foundation models.',
    whyItMatters:
      'Engineers rely on LLMs daily for ideation and explanation—yet fluent outputs can still invent wrong numbers or citations unless controlled via RTCF prompting and verification.',
    howItWorks:
      'Structured RTCF prompts (Role, Task, Context, Constraints, Format) paired with zero-, one-, or few-shot examples focus generation while keeping human fact-checking intact.',
  },
  'ai:3': {
    whatItIs:
      'India’s AI Landscape connects sovereign digital infrastructure (IndiaAI Mission, Project Bhashini, UPI, AgriStack, ABDM) with real-world domain engineering across every B.Tech discipline.',
    whyItMatters:
      'Population-scale impact requires multilingual access and domain grounding, not isolated lab models.',
    howItWorks:
      'Each engineering case follows a 5-part analysis: Problem, Domain Data, AI Task Type, Measurable Benefit, and Operational Risk.',
  },
  'ai:4': {
    whatItIs:
      'Responsible AI & Future Horizons examines algorithmic fairness, deepfake defence (1930 helpline), data privacy mandates under DPDP Act 2023 / Rules 2025, Green AI footprints, and Agentic/Physical/Edge AI.',
    whyItMatters:
      'Modern engineers are legally and ethically accountable for privacy consent, bias audits, energy/water cost, and human oversight in safety-critical deployments.',
    howItWorks:
      'Apply the integrated Responsible-AI Case Clinic checklist—Bias, Verification, DPDP Consent, Sustainability, and Human Accountability—to every automated workflow.',
  },
};

export const AI_UNIT0_TOPICS: Record<string, TopicContent> = {
  'ai:0:0': {
    explain: [
      'Narrow AI (Weak AI) is engineered to perform one well-defined task extraordinarily well—like routing UPI fraud scores, translating Hindi speech, or spotting lung nodules—without understanding anything outside that task.',
      'Artificial General Intelligence (AGI) refers to a hypothetical system matching flexible human reasoning across unrelated domains. Today’s everyday systems, including chatbots and chess engines, are all Narrow AI.',
    ],
    definition:
      'Narrow AI performs specialized pattern recognition or generation within one bounded domain, whereas General AI (AGI) denotes hypothetical human-level adaptability across arbitrary domains (TSO 1a).',
    formula: '\\text{Deployed Systems Today} \\subset \\text{Narrow AI} \\neq \\text{General AI (AGI)}',
    steps: [
      'State Narrow AI with two concrete engineering examples (spam filter, vision defect detector).',
      'Contrast with AGI (transfers learning across unfamiliar tasks without task-specific retraining).',
      'Debunk common misconceptions: fluency in text chat does not equal consciousness or general agency.',
    ],
    examAnswer: [
      'Define Narrow AI vs General AI cleanly and cite two real-world Narrow AI systems.',
      'Explain why an LLM still belongs to Narrow/Foundation AI rather than human consciousness.',
    ],
    slip: 'Assuming a fluent conversational AI understands real-world physics or possesses human consciousness.',
    diagram: {
      svg: S(
        360,
        160,
        T(8, 16, 'NARROW AI vs GENERAL AI', 'ta') +
          R(18, 36, 150, 96, 'fa') +
          T(93, 60, 'NARROW AI (Today)', 'ta', 'middle') +
          T(93, 84, 'UPI fraud · Bhashini', 't', 'middle') +
          T(93, 102, 'Single bounded task', 't', 'middle') +
          R(192, 36, 150, 96) +
          T(267, 60, 'GENERAL AI (AGI)', 'ta', 'middle') +
          T(267, 84, 'Cross-domain reason', 't', 'middle') +
          T(267, 102, 'Hypothetical future', 't', 'middle')
      ),
      caption: 'All deployed systems today operate inside Narrow AI boundaries.',
    },
  },
  'ai:0:1': {
    explain: [
      'In deterministic programming, the engineer supplies explicit Data and hand-coded Rules (`if temp > 80 alert`) to compute Output.',
      'Empirical data-driven learning flips the direction: you supply large Data paired with known Output examples, and the learning algorithm infers the Rules automatically (TSO 1b).',
    ],
    definition:
      'The Paradigm Shift replaces hand-authored conditional rules (Data + Rules → Output) with empirical learning that extracts generalizable decision rules directly from examples (Data + Output → Learned Rules).',
    formula: '\\text{Classic: } (\\text{Data}, \\text{Rules}) \\to \\text{Output} \\quad|\\quad \\text{ML: } (\\text{Data}, \\text{Output}) \\to \\text{Model Rules}',
    steps: [
      'Identify when explicit rules suffice (payroll tax formula, Ohm’s law calculation).',
      'Identify when empirical ML shines (handwriting, voice recognition, subtle crack patterns).',
    ],
    examAnswer: [
      'Draw the side-by-side Data+Rules vs Data+Output block comparison cleanly.',
      'Explain why hand-written if-else rules fail on noisy images or speech.',
    ],
    slip: 'Using heavy ML for deterministic formula problems where exact code is cheaper and 100% exact.',
    diagram: {
      svg: S(
        360,
        160,
        T(8, 16, 'PARADIGM SHIFT', 'ta') +
          R(18, 40, 140, 48) +
          T(88, 60, 'Data + Rules', 't', 'middle') +
          T(88, 76, '→ Output', 't', 'middle') +
          R(200, 40, 142, 48, 'fa') +
          T(271, 60, 'Data + Output', 'ta', 'middle') +
          T(271, 76, '→ Learned Rules', 't', 'middle') +
          LA(158, 64, 200, 64, 'a') +
          T(180, 130, 'ML learns rules directly from paired examples', 't', 'middle')
      ),
      caption: 'Deterministic programming vs empirical data-driven learning.',
    },
  },
  'ai:0:2': {
    explain: [
      'Although core learning ideas existed decades ago, modern AI surged only when three pillars matured together: massive digitized datasets, parallel GPU/TPU compute, and scalable optimization algorithms (TSO 1c).',
      'Without any leg of this AI Triad—clean data, fast matrix hardware, or stable algorithms—training stalls.',
    ],
    definition:
      'The AI Triad consists of three interdependent engines behind modern AI performance: (1) Massive diverse Datasets, (2) Hardware Acceleration (GPUs/TPUs), and (3) Efficient Learning Algorithms.',
    formula: '\\text{Modern AI Performance} = \\text{Data} \\times \\text{Compute (GPU/TPU)} \\times \\text{Algorithms}',
    steps: [
      'Explain why GPUs accelerate matrix multiplies across thousands of cores vs sequential CPUs.',
      'Explain why clean, representative data bounds accuracy more than algorithm tweaks.',
    ],
    examAnswer: [
      'Draw the 3-node AI Triad triangle linking Data, Compute, and Algorithms.',
      'Give one concrete reason why each leg mattered for modern AI breakthroughs.',
    ],
    slip: 'Crediting only algorithms while forgetting massive labeled datasets and GPU parallelism.',
    diagram: {
      svg: S(
        360,
        170,
        T(8, 16, 'THE AI TRIAD', 'ta') +
          R(115, 28, 130, 34, 'fa') +
          T(180, 49, 'MASSIVE DATA', 'ta', 'middle') +
          R(20, 108, 140, 36) +
          T(90, 130, 'GPU / TPU COMPUTE', 't', 'middle') +
          R(200, 108, 140, 36) +
          T(270, 130, 'ALGORITHMS', 't', 'middle') +
          LA(140, 62, 95, 108, 'a') +
          LA(220, 62, 265, 108, 'a')
      ),
      caption: 'Three pillars powering modern data-driven AI.',
    },
  },
  'ai:0:3': {
    explain: [
      'Computers cannot see photos or hear speech directly—everything physical is converted into grids or sequences of numbers (TSO 1d).',
      'A grayscale image becomes a 2D array of pixel intensities (`0–255`), RGB color becomes 3 stacked grids, and audio becomes amplitude samples taken thousands of times per second.',
    ],
    definition:
      'Digitization maps continuous physical sights and sounds into finite numerical arrays: pixel brightness grids for images and sampled time-series waveforms for audio.',
    formula: '\\text{RGB Image Values} = \\text{Width} \\times \\text{Height} \\times 3 \\text{ channels } (0\\text{–}255)',
    steps: [
      'Image: divide frame into pixels; store Red, Green, Blue byte values.',
      'Audio: sample microphone voltage at e.g. 16 kHz and quantize amplitudes.',
    ],
    examAnswer: [
      'Show how pixels represent color images as numeric intensity grids and waveforms sample sound.',
      'Explain why numeric representation lets matrix algorithms process media.',
    ],
    slip: 'Thinking an AI "looks at pictures with eyes" rather than reading numeric pixel grids.',
    diagram: {
      svg: S(
        360,
        160,
        T(8, 16, 'DIGITIZING IMAGES & SOUND', 'ta') +
          R(20, 40, 140, 80) +
          T(90, 68, 'Pixels: [0..255]', 'ta', 'middle') +
          T(90, 92, 'R, G, B integer grids', 't', 'middle') +
          R(195, 40, 145, 80, 'fa') +
          T(267, 68, 'Audio Waveform', 'ta', 'middle') +
          T(267, 92, '16,000 samples / sec', 't', 'middle')
      ),
      caption: 'Turning continuous physical signals into numeric arrays.',
    },
  },
  'ai:0:4': {
    explain: [
      'Just as pixels digitize photos, Language Models split text into chunks called tokens—whole short words, common prefixes, or punctuation—before mapping each token to an integer ID.',
      'Token length also controls how much text fits inside a model’s memory budget (context window).',
    ],
    definition:
      'Tokenization segments raw human text into subword or character units mapped to numeric token IDs so statistical language models can process text numerically.',
    formula: '\\text{Rough Scale: } 100 \\text{ English words} \\approx 130\\text{–}140 \\text{ tokens}',
    steps: [
      'Break rare long words into smaller reusable pieces ("unbelievable" → "un", "believ", "able").',
      'Assign each token an integer ID from a fixed vocabulary table.',
    ],
    examAnswer: [
      'Define tokenization and explain why subword tokens handle unseen words without huge vocabularies.',
    ],
    slip: 'Assuming 1 word always equals 1 token across English and Indian regional scripts.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'TEXT AS TOKENS', 'ta') +
          R(20, 44, 95, 40) +
          T(67, 68, '"Engineering"', 't', 'middle') +
          LA(115, 64, 150, 64, 'a') +
          R(152, 44, 95, 40, 'fa') +
          T(199, 68, '["Eng", "ineer", "ing"]', 't', 'middle') +
          LA(247, 64, 275, 64, 'a') +
          R(277, 44, 65, 40) +
          T(309, 68, '[IDs]', 'ta', 'middle')
      ),
      caption: 'Subword tokenization pipeline before model processing.',
    },
  },
  'ai:0:5': {
    explain: [
      'Building a real AI feature is a repeatable engineering lifecycle, not a single button click: (1) Problem Formulation, (2) Data Collection & Cleaning, (3) Model Training & Validation, (4) Deployment, and (5) Continuous Monitoring (TSO 1e).',
      'Most real project time goes into framing the right measurable metric and cleaning noisy data.',
    ],
    definition:
      'The AI Project Lifecycle is the structured sequence from problem scoping and data acquisition through training, evaluation, system deployment, and ongoing drift monitoring.',
    formula: '\\text{Formulate} \\to \\text{Collect/Clean} \\to \\text{Train/Validate} \\to \\text{Deploy} \\to \\text{Monitor}',
    steps: [
      'Step 1: Define clear goal, inputs, and failure cost.',
      'Step 2: Collect balanced, consented data and split Train / Validation / Test.',
      'Step 3: Deploy behind a guardrailed API and monitor real-world accuracy drift.',
    ],
    examAnswer: [
      'Draw and briefly explain all 5 stages of the AI Project Lifecycle in sequence.',
    ],
    slip: 'Training on dirty unsplit data and skipping post-deployment monitoring when conditions shift.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'AI PROJECT LIFECYCLE', 'ta') +
          R(12, 52, 62, 42) +
          T(43, 76, '1. Scope', 't', 'middle') +
          LA(74, 73, 88, 73, 'a') +
          R(88, 52, 62, 42) +
          T(119, 76, '2. Data', 't', 'middle') +
          LA(150, 73, 164, 73, 'a') +
          R(164, 52, 62, 42, 'fa') +
          T(195, 76, '3. Train', 't', 'middle') +
          LA(226, 73, 240, 73, 'a') +
          R(240, 52, 54, 42) +
          T(267, 76, '4. Ship', 't', 'middle') +
          LA(294, 73, 306, 73, 'a') +
          R(306, 52, 46, 42) +
          T(329, 76, 'Watch', 't', 'middle')
      ),
      caption: 'Five-stage deployment lifecycle for dependable engineering AI.',
    },
  },
  'ai:0:6': {
    explain: [
      'A model showing 99% accuracy on clean lab photos often struggles in dusty factories or noisy railway stations due to lighting glare, sensor drift, and missing edge cases.',
      'Good engineering tests latency, memory footprint, privacy, and fallback behavior under bad conditions.',
    ],
    definition:
      'Production deployment evaluates latency, hardware limits, sensor noise, distribution drift, and fallback safety alongside raw accuracy scores.',
    steps: [
      'Compare clean lab dataset conditions against field lighting, weather, and hardware latency.',
      'Include a safe manual or threshold fallback whenever confidence drops.',
    ],
    examAnswer: [
      'List three field constraints (data drift, latency/edge compute, noisy sensors) that separate lab accuracy from production reliability.',
    ],
    slip: 'Assuming high test-split accuracy guarantees reliable behavior on unseen field hardware.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'LAB DEMO vs FIELD REALITY', 'ta') +
          R(22, 44, 145, 76) +
          T(94, 72, 'Clean Lab Data', 'ta', 'middle') +
          T(94, 96, '99% Demo Score', 't', 'middle') +
          LA(167, 82, 195, 82, 'a') +
          R(195, 44, 145, 76, 'fa') +
          T(267, 72, 'Field Conditions', 'ta', 'middle') +
          T(267, 96, 'Noise · Drift · Latency', 't', 'middle')
      ),
      caption: 'Field engineering demands robustness beyond clean benchmark scores.',
    },
  },
};
