import { TopicDepth } from '@/types/syllabus';
import { AI_DEPTH_UNITS_1_2 } from './aiDepthUnits12';
import { AI_DEPTH_UNITS_3_4_5 } from './aiDepthUnits345';

export const AI_DEPTH: Record<string, TopicDepth> = {
  ...AI_DEPTH_UNITS_1_2,
  ...AI_DEPTH_UNITS_3_4_5,
  'ai:0:1': {
    intuition:
      'Think of a fixed payroll script as classical coding: you hand-type every tax bracket (`Data + Rules → Output`). Empirical machine learning works the opposite way—show thousands of handwritten pin-codes paired with labels (`Data + Output`) so the optimizer discovers the separation rules itself.',
    definition:
      'Deterministic programming applies fixed human-written rules to input data to produce output; empirical ML infers generalizable mapping rules directly from paired input–output examples.',
    keyResults: [
      { formula: '$\\text{Classic: } (\\text{Data}, \\text{Rules}) \\to \\text{Output}$', condition: 'Deterministic formula or fixed business logic', units: 'exact rule trace' },
      { formula: '$\\text{Empirical ML: } (\\text{Data}, \\text{Output}) \\to \\text{Model Rules}$', condition: 'Noisy perception data (speech, images, anomaly detection)', units: 'learned weights' },
    ],
    standardProblemTypes: [
      { pattern: 'Decide Classic Code vs ML', method: 'Use deterministic code when exact closed-form laws exist; use ML when patterns vary noisily across speakers, cameras, or transactions.' },
    ],
    commonMistakes: [
      { slip: 'Training a heavy neural net to compute simple Ohm’s law ($V = IR$).', correction: 'Keep exact formulas deterministic; reserve ML for noisy unstructured inputs.' },
    ],
    examAnswerSkeleton: [
      'Write both mapping equations side by side.',
      'Contrast how rules originate (human-authored vs inferred from data).',
      'Cite one example suited for classic code and one for empirical ML.',
    ],
    checkYourself: [
      { q: 'Why does hand-coding edge rules fail for pothole image detection?', a: 'Lighting, mud, rain, and camera angles vary infinitely; empirical ML learns visual features directly from labeled frames.' },
    ],
  },
  'ai:1:6': {
    intuition:
      'A bridge inspector prefers an alarm that rings twice on harmless dust (False Positive / False Alarm) over staying silent when a real crack grows (False Negative / Missed Danger). Engineering metrics exist to capture that exact asymmetry.',
    definition:
      'A False Positive triggers a spurious alert on a negative/safe case, while a False Negative fails to detect an actual positive hazard.',
    keyResults: [
      { formula: '$\\text{Precision} = \\frac{TP}{TP + FP}$', condition: 'Share of alarms that are genuine hazards', units: 'ratio [0,1]' },
      { formula: '$\\text{Recall} = \\frac{TP}{TP + FN}$', condition: 'Share of real hazards successfully caught', units: 'ratio [0,1]' },
    ],
    standardProblemTypes: [
      { pattern: 'Asymmetric Cost Tradeoff', method: 'Compare inspection downtime cost (FP) against safety failure loss (FN) before choosing threshold.' },
    ],
    commonMistakes: [
      { slip: 'Judging rare-fault detectors by raw accuracy ($99\\%$ accuracy when faults are $1\\%$).', correction: 'Always inspect Recall and Precision on the positive hazard class.' },
    ],
    examAnswerSkeleton: [
      'Define False Positive and False Negative cleanly.',
      'Write Precision and Recall formulas.',
      'Conclude which error dominates in a medical or structural safety system.',
    ],
    checkYourself: [
      { q: 'If 99% of UPI transactions are safe and a model predicts "Safe" always, what is its Recall on fraud?', a: '0% — it catches zero fraudulent transactions despite 99% overall accuracy.' },
    ],
  },
  'ai:2:3': {
    intuition:
      'Asking an LLM "help with rectifier" is like walking into a lab without stating voltage or load. Writing Role, Task, Context, Constraints, and Format (RTCF) turns vague chat into a tight engineering specification.',
    definition:
      'The RTCF framework structures generative prompts across Role, Task, Context, Constraints, and Format while keeping verification checks explicit.',
    keyResults: [
      { formula: '$\\text{RTCF} = \\text{Role} + \\text{Task} + \\text{Context} + \\text{Constraints} + \\text{Format}$', condition: 'Structured technical prompt specification', units: '5 prompt blocks' },
    ],
    standardProblemTypes: [
      { pattern: 'Convert Vague Query to RTCF', method: 'Assign persona (Role), concrete verb (Task), domain values (Context), forbidden/unit bounds (Constraints), and table/step schema (Format).' },
    ],
    commonMistakes: [
      { slip: 'Assuming fluent RTCF output cannot contain wrong citations or calculations.', correction: 'Verify formulas, signs, and units independently after generation.' },
    ],
    examAnswerSkeleton: [
      'Expand all five RTCF letters clearly.',
      'Contrast a vague prompt with a structured RTCF engineering prompt.',
      'State how hallucinations must still be verified.',
    ],
    checkYourself: [
      { q: 'When should Few-Shot examples accompany an RTCF prompt?', a: 'Whenever output formatting, notation, or classification criteria must follow an exact local pattern.' },
    ],
  },
  'ai:3:5': {
    intuition:
      'To avoid hand-waving in interdisciplinary engineering cases, analyze every AI system—from AgriStack crop alerts to Civil flood forecasting—through one fixed five-column scorecard.',
    definition:
      'The Case Template evaluates any domain deployment across Problem, Data, AI Task Type, Measurable Benefit, and Operational Risk.',
    keyResults: [
      { formula: '$\\text{Case Matrix} = \\text{Problem} \\mid \\text{Data} \\mid \\text{AI Task} \\mid \\text{Benefit} \\mid \\text{Risk}$', condition: 'Mandatory 5-column engineering case format', units: '5 axes' },
    ],
    standardProblemTypes: [
      { pattern: 'Branch Industry Case Analysis', method: 'Match physical sensors/logs to Classification/Regression/Clustering and name a concrete mitigation for the Risk column.' },
    ],
    commonMistakes: [
      { slip: 'Writing "improves accuracy" without specifying measurable data inputs or failure risks.', correction: 'Name concrete telemetry inputs and an engineering risk mitigation.' },
    ],
    examAnswerSkeleton: [
      'List all 5 Case Template columns cleanly.',
      'Fill every column for one DPI case (UPI/AgriStack/ABDM) or core engineering branch.',
    ],
    checkYourself: [
      { q: 'In Civil structural health monitoring, what is the Data and AI Task Type?', a: 'Data: drone crack photos & bridge accelerometer streams; AI Task: Classification/Segmentation + Anomaly detection.' },
    ],
  },
  'ai:4:2': {
    intuition:
      'Under India’s Digital Personal Data Protection (DPDP) framework, you—the citizen/student—are the Data Principal who owns your personal data; platforms collecting it are Data Fiduciaries bound by notice, consent, and minimization duties.',
    definition:
      'The DPDP Act 2023 and DPDP Rules 2025 safeguard digital personal data through purpose limitation, clear consent notices, Data Principal rights, and Data Fiduciary accountability.',
    keyResults: [
      { formula: '$\\text{Principal (Citizen)} \\xrightarrow{\\text{Itemized Consent}} \\text{Fiduciary (Platform)}$', condition: 'Bound to Constitutional Right to Privacy', units: 'legal roles' },
    ],
    standardProblemTypes: [
      { pattern: 'DPDP + Responsible-AI Clinic Audit', method: 'Check consent notice, bias across dialects/regions, deepfake verification (1930 / cybercrime.gov.in), Green AI power/water, and human oversight.' },
    ],
    commonMistakes: [
      { slip: 'Swapping Data Principal (person) with Data Fiduciary (organization).', correction: 'Remember: Principal = person whose data it is; Fiduciary = organization entrusted with it.' },
    ],
    examAnswerSkeleton: [
      'Define Data Principal vs Data Fiduciary cleanly.',
      'List notice, consent, data minimization, and erasure rights.',
      'Close with human accountability in safety-critical applications.',
    ],
    checkYourself: [
      { q: 'Where should Indian citizens immediately report financial voice-clone or deepfake fraud?', a: 'National cyber fraud helpline 1930 and cybercrime.gov.in, alongside bank alert escalation.' },
    ],
  },
};
