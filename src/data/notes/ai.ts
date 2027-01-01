import type { QuickSubjectConfig } from './types';

export const AI_QUICK_NOTES: QuickSubjectConfig = {
  id: 'ai',
  shortLabel: 'AI',
  name: 'Introduction to AI [100105]',
  code: '100105',
  accentColor: 'teal',
  units: [
    {
      id: 'ai-u1',
      subjectId: 'ai',
      subjectName: 'Introduction to AI [100105]',
      subjectCode: '100105',
      unitNumber: '1',
      pillLabel: 'Unit 1.0',
      unitTitle: 'Foundations of AI & Data-Driven Thinking',
      standardTitle: '# Introduction to AI (100105) — Unit 1.0: Foundations of AI & Data-Driven Thinking',
      summary:
        'Narrow vs General AI (ANI/AGI), deterministic vs empirical data-driven learning, AI Triad (Data, GPUs, Algorithms), digitizing pixels/waveforms/tokens, and AI lifecycle.',
      diagrams: [],
      fullMarkdown:
        '## Unit 1.0: Foundations of AI & Data-Driven Thinking (TSO 1a–1e)\n\n- **Narrow AI (ANI) vs General AI (AGI):** Real deployed software excels inside one bounded domain (fraud flagging, speech translation); broad human-level AGI across arbitrary tasks remains theoretical.\n- **Paradigm Shift:** Classic code applies human-written rules (`Data + Rules -> Output`), whereas machine learning discovers rules empirically (`Data + Output -> Learned Rules`).\n- **AI Triad:** Massive Datasets + Parallel Hardware Acceleration (GPUs/TPUs) + Modern Learning Algorithms.\n- **Digitizing Reality:** Images become pixel brightness matrices (0–255), sound becomes sampled pressure waves, and text becomes numeric token IDs.\n- **AI Lifecycle:** Problem framing -> Data collection & cleaning -> Model training -> Validation -> Deployment & drift monitoring.',
      chapters: [
        {
          id: 'ai-u1-ch1',
          number: '1',
          title: 'ANI vs AGI, Paradigm Shift & AI Triad',
          markdown:
            '## 1. Narrow AI, Empirical Paradigm & AI Triad\n\n> **Core Rule:** Deterministic programs obey hand-coded rules; data-driven systems infer boundary rules statistically from labeled pairs.\n\n| Dimension | Classic Deterministic Code | Empirical Machine Learning |\n| :--- | :--- | :--- |\n| **Inputs** | Data + Explicit Human Rules | Data + Expected Outputs |\n| **Output** | Deterministic Answer | Learned Model Weights / Rules |\n| **Best Fit** | Exact arithmetic, GST billing, sorting | noisy sensors, vision, speech, anomaly checks |',
        },
        {
          id: 'ai-u1-ch2',
          number: '2',
          title: 'Digitizing the World & AI Lifecycle',
          markdown:
            '## 2. Pixels, Audio Samples, Text Tokens & Lifecycle\n\n1. **Vision:** Colour image of width W × height H stores `W × H × 3` RGB integers (`0..255`).\n2. **Audio:** Continuous microphone voltage sampled at frequency `f_s` (typically 16 kHz for speech).\n3. **Text:** Large Language Models slice text into subword integer token IDs rather than raw alphabet letters.\n4. **Lifecycle Guardrail:** Lab accuracy fails in production unless data drift, edge cases, and latency constraints are tested before rollout.',
        },
      ],
    },
    {
      id: 'ai-u2',
      subjectId: 'ai',
      subjectName: 'Introduction to AI [100105]',
      subjectCode: '100105',
      unitNumber: '2',
      pillLabel: 'Unit 2.0',
      unitTitle: 'Core Learning Paradigms & Decision Making',
      standardTitle: '# Introduction to AI (100105) — Unit 2.0: Core Learning Paradigms & Decision Making',
      summary:
        'Supervised (Classification vs Regression), Unsupervised Clustering, Reinforcement Learning intuition, visual decision trees, generalization vs overfitting, and False Positive vs False Negative safety tradeoffs.',
      diagrams: [],
      fullMarkdown:
        '## Unit 2.0: Core Learning Paradigms & Decision Making (TSO 2a–2f)\n\n- **Three Paradigms:** Supervised (labeled answers), Unsupervised (hidden groups without labels), Reinforcement (trial-and-error rewards).\n- **Classification vs Regression:** Predicting discrete category labels (crack vs intact) vs continuous numeric values (peak MW demand).\n- **Decision Trees:** Intuitive transparent flowcharts splitting domain features step-by-step.\n- **Overfitting:** Memorizing noisy lab examples destroys field accuracy on unseen cases.\n- **Safety Tradeoff:** False Positive (false alarm) vs False Negative (missed fault/disease).',
      chapters: [
        {
          id: 'ai-u2-ch1',
          number: '1',
          title: 'Supervised, Unsupervised & Reinforcement Paradigms',
          markdown:
            '## 1. Machine Learning Paradigms & Predictions\n\n- **Classification:** Output is a discrete class (`Fault` vs `Healthy`, `Spam` vs `Ham`).\n- **Regression:** Output is a continuous real quantity (concrete compressive strength in MPa, peak hourly load in kW).\n- **Clustering (Unsupervised):** Discovers natural soil types or turbine vibration clusters directly from unlabeled logs.\n- **Reinforcement Learning:** Agent tunes policy via environment scalar reward feedback over sequential states.',
        },
        {
          id: 'ai-u2-ch2',
          number: '2',
          title: 'Overfitting & Safety Error Costs (FP vs FN)',
          markdown:
            '## 2. Generalization vs Memorizing & Error Costs\n\n- **Underfitting:** Model too rigid to capture true engineering trend (high train and test error).\n- **Overfitting:** Model memorizes noise spikes—100% lab demo score, fails badly on held-out field data.\n- **False Alarm (False Positive):** Extra inspection cost when bridge is actually safe.\n- **Missed Danger (False Negative):** Missing a real structural fracture or cancer lesion—catastrophic safety risk.',
        },
      ],
    },
    {
      id: 'ai-u3',
      subjectId: 'ai',
      subjectName: 'Introduction to AI [100105]',
      subjectCode: '100105',
      unitNumber: '3',
      pillLabel: 'Unit 3.0',
      unitTitle: 'The Generative AI & Prompt Engineering',
      standardTitle: '# Introduction to AI (100105) — Unit 3.0: Generative AI & Prompt Engineering',
      summary:
        'Predictive vs Generative Foundation Models, statistical next-token guessing and context windows, AI hallucinations and fact-checking, RTCF prompting, zero/one/few-shot techniques, and academic integrity.',
      diagrams: [],
      fullMarkdown:
        '## Unit 3.0: Generative AI & Prompt Engineering (TSO 3a–3f)\n\n- **Predictive vs Generative:** Predicting a label vs synthesizing fresh prose, code, or media.\n- **LLM Intuition:** Statistical next-token predictors operating inside finite context windows.\n- **Hallucinations:** Fluent wrong citations/numbers produced without factual verification.\n- **RTCF Framework:** Role + Task + Context/Constraints + Format.\n- **Shot Prompting:** Zero-shot, One-shot, and Few-shot demonstrations.',
      chapters: [
        {
          id: 'ai-u3-ch1',
          number: '1',
          title: 'Foundation Models, Context Window & Hallucinations',
          markdown:
            '## 1. Statistical Next-Token Prediction & Fact-Checking\n\n- **Context Window:** Maximum token memory (prompt + conversation + reply) visible to the model at one instant.\n- **Why Hallucinations Occur:** Models optimize linguistic plausibility, never consulting verified ground-truth databases unless grounded externally.\n- **Verification Habit:** Always check formulas, statute numbers, code execution, and numerical outputs independently.',
        },
        {
          id: 'ai-u3-ch2',
          number: '2',
          title: 'RTCF Prompt Engineering & Academic Integrity',
          markdown:
            '## 2. Structured RTCF & Shot Methodologies\n\n- **Role:** Define expert persona (`First-year circuit tutor`).\n- **Task:** Exact deliverable (`Compare nodal vs mesh analysis`).\n- **Context & Constraints:** Scope boundaries (`3 DC sources, max 120 words, SI units`).\n- **Format:** Structured output (`2-column table + 3 bullet checks`).\n- **Zero / One / Few-Shot:** Give 0, 1, or 2–5 input–output examples to lock strict formatting and style cleanly.',
        },
      ],
    },
    {
      id: 'ai-u4',
      subjectId: 'ai',
      subjectName: 'Introduction to AI [100105]',
      subjectCode: '100105',
      unitNumber: '4',
      pillLabel: 'Unit 4.0',
      unitTitle: "India's AI Landscape & Multidisciplinary Applications",
      standardTitle: "# Introduction to AI (100105) — Unit 4.0: India's AI Landscape & Multidisciplinary Applications",
      summary:
        'AIForAll & IndiaAI Mission sovereign datasets, Project Bhashini & AI4Bharat vernacular inclusion, UPI/AgriStack/ABDM Digital Public Infrastructure, and the 5-column Industry Case Template.',
      diagrams: [],
      fullMarkdown:
        "## Unit 4.0: India's AI Landscape & Multidisciplinary Applications (TSO 4a–4e)\n\n- **AIForAll & IndiaAI Mission:** National strategy building sovereign GPU compute clusters and curated Indian datasets.\n- **Project Bhashini & AI4Bharat:** Real-time speech-to-speech & text translation across 22+ scheduled Indian languages.\n- **AI in DPI:** UPI real-time fraud anomaly scoring, AgriStack localized crop advisories, ABDM clinical triage.\n- **5-Column Case Template:** Problem | Data | AI Task Type | Measurable Benefit | Deployment Risk.",
      chapters: [
        {
          id: 'ai-u4-ch1',
          number: '1',
          title: 'IndiaAI Mission, Bhashini & Digital Public Infrastructure',
          markdown:
            '## 1. Sovereign AI & Population-Scale DPI\n\n- **Project Bhashini:** Allows citizens to speak local dialects directly into railway, banking, and grievance portals.\n- **UPI Fraud Scoring:** Millisecond anomaly classifiers evaluate device, velocity, and merchant patterns before settlement.\n- **AgriStack & ABDM:** Connects land/soil registries and digital health IDs cleanly to localized advisory pipelines.',
        },
        {
          id: 'ai-u4-ch2',
          number: '2',
          title: 'Five-Column Multidisciplinary Case Template',
          markdown:
            '## 2. Applying the Uniform Case Matrix\n\n| Branch | Problem | Data | AI Task | Benefit | Key Risk |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| **Electrical** | Feeder blackout risk | Smart-meter load curves | Regression forecast | Peak shaving | Sensor drift |\n| **Civil** | Flood & bridge cracks | Drone RGB + rainfall | Vision classification | Early warning | False negative |\n| **Mechanical** | Bearing failure | Vibration accelerometer | Anomaly detection | Zero downtime | False alarm stops |',
        },
      ],
    },
    {
      id: 'ai-u5',
      subjectId: 'ai',
      subjectName: 'Introduction to AI [100105]',
      subjectCode: '100105',
      unitNumber: '5',
      pillLabel: 'Unit 5.0',
      unitTitle: 'Responsible AI & Future Horizons (Modules 5A & 5B)',
      standardTitle: '# Introduction to AI (100105) — Unit 5.0: Responsible AI & Future Horizons (5A & 5B)',
      summary:
        'Algorithmic bias across Indian dialects/regions, deepfake verification & 1930 cybercrime helpline, DPDP Act 2023 & Rules 2025, safety oversight, Green AI, Agentic AI, Physical AI, Edge AI, and Digital Twins.',
      diagrams: [],
      fullMarkdown:
        '## Unit 5.0: Responsible AI & Future Horizons (TSO 5a–5f)\n\n- **Algorithmic Fairness (5A):** Regional, dialect, and gender proxy biases degrade loan, hiring, and medical decisions unless audited.\n- **Deepfake Verification:** Inspect source provenance, reverse-search video frames, and report cyber scams via **1930** or **cybercrime.gov.in**.\n- **DPDP Act 2023 & Rules 2025:** Notice + itemized free consent; citizen **Data Principal** rights (access, correction, erasure) vs **Data Fiduciary** security duties.\n- **Green AI:** Quantifying kWh training energy, data-centre cooling water, and GPU e-waste.\n- **Module 5B Horizons:** Agentic AI tool loops, Physical AI robotics, low-latency Edge AI, and Digital Twins with strict human accountability.',
      chapters: [
        {
          id: 'ai-u5-ch1',
          number: '1',
          title: 'Module 5A: Bias, Deepfakes, DPDP Act 2023 & Green AI',
          markdown:
            '## 1. Ethics, Law & Sustainability Checklist\n\n1. **Bias Audit:** Measure recall/precision separately across dialects, regions, and genders before launch.\n2. **Synthetic Media:** Establish family safe-words against voice-cloning scams; report extortion/fraud immediately on `1930` / `cybercrime.gov.in`.\n3. **DPDP Mandate:** Collect minimum necessary fields, request clear notice/consent, erase when purpose ends.',
        },
        {
          id: 'ai-u5-ch2',
          number: '2',
          title: 'Module 5B: Agentic, Physical, Edge AI & Digital Twins',
          markdown:
            '## 2. Responsible Future Horizons\n\n- **Agentic AI:** Multi-step planning tools require hard permission boundaries and audit logs before calling external APIs.\n- **Edge AI & Digital Twins:** Running quantized models directly on factory microcontrollers cuts cloud power and preserves real-time safety while mirroring physical assets digitally.',
        },
      ],
    },
  ],
};
