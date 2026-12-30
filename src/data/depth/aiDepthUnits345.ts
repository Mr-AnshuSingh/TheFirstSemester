import { TopicDepth } from '@/types/syllabus';

export const AI_DEPTH_UNITS_3_4_5: Record<string, TopicDepth> = {
  'ai:2:0': {
    intuition:
      'Predictive AI acts like a sharp sorting clerk—assigning an existing label or score ("Spam", "$72\\ \\text{MPa}$") to an input. Generative AI acts like a drafting engine trained over vast corpora to synthesize brand-new text, circuit explanations, images, or starter code.',
    definition:
      'Predictive AI maps inputs to existing classes or continuous predictions, whereas Generative Foundation Models learn deep conditional distributions capable of producing novel structured sequences, code, audio, or imagery.',
    keyResults: [
      { formula: '$\\text{Predictive: } P(y \\mid x) \\quad \\text{vs} \\quad \\text{Generative: } P(x_{\\text{new}} \\mid \\text{prompt})$', condition: 'Foundation models adapt via prompting without retraining from scratch', units: 'model scope' },
    ],
    standardProblemTypes: [
      { pattern: 'Classify Use Cases: Predictive vs Generative', method: 'Scoring UPI fraud -> Predictive; drafting multilingual citizen summaries -> Generative.' },
    ],
    commonMistakes: [
      { slip: 'Using an expensive LLM to sort simple numeric sensor tables where tiny logistic/tree models excel.', correction: 'Use fast deterministic/predictive models for structured telemetry classification.' },
    ],
    examAnswerSkeleton: [
      'Compare output nature, data scale, compute cost, and failure modes.',
      'Give 2 concrete examples of Predictive vs Generative AI.',
    ],
    checkYourself: [
      { q: 'Is credit-card transaction fraud detection primarily Predictive or Generative AI?', a: 'Predictive classification/anomaly scoring over transaction signals.' },
    ],
  },
  'ai:2:1': {
    intuition:
      'An LLM predicts one probable next sub-word token at a time using a finite working desk called the Context Window. Anything pushed past that context window falls off the edge of the desk—explaining why long unchunked pastes vanish from memory.',
    definition:
      'Large Language Models generate responses autoregressively by computing next-token probability distributions bounded by a fixed context-window token limit.',
    keyResults: [
      { formula: '$P(w_1, \\dots, w_n) = \\prod_{k=1}^n P(w_k \\mid w_1, \\dots, w_{k-1})$', condition: 'Bounded by max Context Window $L_{\\max}$', units: 'tokens' },
    ],
    standardProblemTypes: [
      { pattern: 'Compute Context Budget & Explain Forgetting', method: 'Sum input prompt tokens + desired output tokens $\\le L_{\\max}$ so key constraints aren’t truncated.' },
    ],
    commonMistakes: [
      { slip: 'Assuming an LLM possesses a permanent verbatim database of every earlier prompt beyond its context limit.', correction: 'Keep essential constraints explicit inside the active context window.' },
    ],
    examAnswerSkeleton: [
      'Explain autoregressive next-token prediction.',
      'Define Context Window and show why early details drop when limits saturate.',
    ],
    checkYourself: [
      { q: 'What does raising sampling "temperature" do to next-token selection?', a: 'Flattens probabilities toward rarer tokens (more creative variation, higher factual drift risk).' },
    ],
  },
  'ai:2:2': {
    intuition:
      'An LLM chooses words that sound statistically plausible together, NOT sentences checked against a lab meter or statute book. A Hallucination happens when fluency writes confident fake citations, invented theorems, or wrong signs.',
    definition:
      'AI hallucination is the generation of grammatically fluent, authoritative-sounding assertions, citations, or numeric derivations that are factually false or unsupported by provided evidence.',
    keyResults: [
      { formula: '$\\text{Plausible Token Sequence} \\neq \\text{Verified Physical Truth}$', condition: 'Requires grounding (RAG), citations, & dimensional sanity checks', units: 'verification rule' },
    ],
    standardProblemTypes: [
      { pattern: 'Spot & Mitigate LLM Hallucinations', method: 'Cite primary sources, run manual unit/dimensional checks, and instruct "state unknown if unverified".' },
    ],
    commonMistakes: [
      { slip: 'Trusting fabricated court case numbers, circuit constants, or journal citations purely because formatting looks clean.', correction: 'Independently verify every equation, legal article, and numerical output.' },
    ],
    examAnswerSkeleton: [
      'Define Hallucination and why next-token optimization produces it.',
      'Give 1 realistic student/engineering hallucination example and 3 mitigations.',
    ],
    checkYourself: [
      { q: 'How does Retrieval-Augmented Generation (RAG) curb hallucinations?', a: 'It retrieves real reference chunks into the prompt context so the LLM quotes verifiable facts instead of guessing from memory.' },
    ],
  },
  'ai:2:4': {
    intuition:
      'Zero-shot prompting gives a clear standalone specification without sample pairs—ideal for straightforward definitions, unit conversions, or structured summaries where ambiguity stays low.',
    definition:
      'Zero-shot prompting elicits desired task output solely from direct task instructions, context, and formatting constraints without demonstration examples.',
    keyResults: [
      { formula: '$\\text{Zero-Shot} = \\text{Clear Instruction + Output Schema} \\quad (0\\text{ examples})$', condition: 'Best for standard synthesis, explanations, and single translations', units: '0 demos' },
    ],
    standardProblemTypes: [
      { pattern: 'Choose Zero-Shot vs Few-Shot', method: 'Use Zero-Shot when standard instructions suffice; switch to Few-Shot when custom table syntax or domain edge cases fail.' },
    ],
    commonMistakes: [
      { slip: 'Writing vague one-word zero-shot queries ("notes unit 2") expecting exam-grade precision.', correction: 'Always attach constraints, audience level, and exact schema even in zero-shot prompts.' },
    ],
    examAnswerSkeleton: [
      'Define zero-shot prompting cleanly.',
      'Show one clean zero-shot engineering prompt and state where it succeeds vs struggles.',
    ],
    checkYourself: [
      { q: 'Why does zero-shot struggle on custom institution grading rubrics?', a: 'Without 1–2 graded examples, the model falls back to generic public patterns.' },
    ],
  },
  'ai:2:5': {
    intuition:
      'Showing an LLM one worked sample (One-shot) or two-to-four solved patterns (Few-shot) anchors exact notation, tone, and rounding rules far faster than writing three paragraphs of rules.',
    definition:
      'One-shot and Few-shot prompting supply $1$ or $2\\text{–}5$ representative `(Input -> Expected Output)` demonstrations inside the prompt so in-context learning mirrors the desired pattern.',
    keyResults: [
      { formula: '$\\text{Prompt} = [(x_1, y_1), \\dots, (x_k, y_k)] + x_{\\text{query}}$', condition: '$k=1$ (One-shot), $k \\ge 2$ (Few-shot)', units: 'examples' },
    ],
    workedExample: {
      title: 'Converting Messy Sensor Logs with 2-Shot In-Context Learning',
      given: ['Need JSON `{"node": string, "status": "OK"|"FAULT"}` from terse technician SMS text.'],
      steps: [
        'Demo 1: `"Pump-3 dry run trip"` -> `{"node":"Pump-3","status":"FAULT"}`.',
        'Demo 2: `"Feeder-A normal 229V"` -> `{"node":"Feeder-A","status":"OK"}`.',
        'Append live message `"Xfmr-2 oil temp 96C alarm"` -> model follows exact schema reliably.',
      ],
      answer: 'Structured JSON output enforced cleanly via 2 representative shots.',
    },
    standardProblemTypes: [
      { pattern: 'Design a Few-Shot Engineering Prompt', method: 'Include diverse edge-case demonstrations covering both positive/normal and fault formatting.' },
    ],
    commonMistakes: [
      { slip: 'Providing contradictory examples or labeling outputs inconsistently across shots.', correction: 'Keep field names, units, and casing strictly uniform across every demonstration.' },
    ],
    examAnswerSkeleton: [
      'Contrast Zero-shot, One-shot, and Few-shot prompting.',
      'Write a short 2-shot engineering prompt example.',
    ],
    checkYourself: [
      { q: 'Why include edge-case labels (like "Insufficient info") in a few-shot prompt?', a: 'It teaches the model to abstain cleanly rather than guessing when data is missing.' },
    ],
  },
  'ai:2:6': {
    intuition:
      'Multimodal AI bridges text, diagrams, photos, and code in a single workflow: snap a messy circuit sketch to inspect node labels, or describe structural constraints in English to draft prototype CAD/C++ scripts.',
    definition:
      'Multimodal foundation systems jointly encode and generate across multiple modalities (text, images, audio, and software code) within unified vector representations.',
    keyResults: [
      { formula: '$\\text{(Text + Image + Audio)} \\to \\text{Unified Embedding} \\to \\text{Cross-Modal Output}$', condition: 'Requires human engineering verification for dimensional tolerances & circuit safety', units: 'multimodal' },
    ],
    standardProblemTypes: [
      { pattern: 'Safe Multimodal Engineering Workflow', method: 'Use multimodal tools for brainstorming, code scaffolding, and rough diagram explanation—never ship unverified safety tolerances directly.' },
    ],
    commonMistakes: [
      { slip: 'Assuming AI-generated schematics or CAD numbers satisfy IEEE/IS tolerances automatically.', correction: 'Simulate, calculate, and bench-test every AI-drafted circuit or code block.' },
    ],
    examAnswerSkeleton: [
      'Define multimodal AI with 2 engineering modalities.',
      'Name 1 visual/code ideation benefit and 1 safety-verification limit.',
    ],
    checkYourself: [
      { q: 'Why must AI-generated C/C++ code always be compiled and tested with boundary inputs?', a: 'Subtle off-by-one loops, pointer leaks, or missing `NULL` guards frequently hide inside plausible syntax.' },
    ],
  },
  'ai:2:7': {
    intuition:
      'Using an AI tool like a patient tutor ("check why my KVL loop sign flipped and explain") multiplies your mastery. Pasting unexamined answers straight into lab files leaves you blank in front of practical viva examiners.',
    definition:
      'Ethical academic use applies generative tools for conceptual walkthroughs, quiz practice, and debugging hints under transparent attribution while prohibiting unreviewed plagiarism or fabricated citations.',
    keyResults: [
      { formula: '$\\text{Ethical Aid: Prompt} \\to \\text{Understand} \\to \\text{Solve Independently}$', condition: 'Student owns correctness & verification responsibility', units: 'integrity rule' },
    ],
    standardProblemTypes: [
      { pattern: 'Distinguish Ethical Learning vs Academic Misconduct', method: 'Evaluate ownership, citation honesty, and ability to defend every line orally in viva.' },
    ],
    commonMistakes: [
      { slip: 'Submitting unverified AI lab reports containing invented bibliography links.', correction: 'Verify every derivation, run every code sample, and cite sources transparently.' },
    ],
    examAnswerSkeleton: [
      'Compare constructive study-partner usage against harmful copy-pasting.',
      'List 3 academic integrity guardrails for engineering students.',
    ],
    checkYourself: [
      { q: 'How do you spot when AI assistance genuinely taught you a concept?', a: 'When you can reproduce the derivation, explain trap slips, and solve a fresh numerical cleanly without the screen.' },
    ],
  },
  'ai:3:0': {
    intuition:
      'India’s #AIForAll strategy avoids locking intelligence behind tiny corporate walled gardens. The IndiaAI Mission builds public compute clusters, open Indian datasets (AIKosh), fellowships, and startup support—treating foundational AI capacity like public highways.',
    definition:
      'India’s national AI strategy (#AIForAll and IndiaAI Mission) develops sovereign GPU compute infrastructure, curated non-personal Indian datasets, talent skilling, startup financing, and safe governance frameworks.',
    keyResults: [
      { formula: '$\\text{IndiaAI Pillars} = \\text{Compute} + \\text{AIKosh Datasets} + \\text{FutureSkills} + \\text{Innovation} + \\text{Safe AI}$', condition: 'Inclusion-first DPI alignment', units: 'pillars' },
    ],
    standardProblemTypes: [
      { pattern: 'Outline IndiaAI Mission Pillars & #AIForAll Goal', method: 'Link shared compute/datasets directly to equitable healthcare, agriculture, and campus innovation.' },
    ],
    commonMistakes: [
      { slip: 'Treating #AIForAll as purely private luxury consumer chatbots.', correction: 'Anchor #AIForAll in inclusive social empowerment across agriculture, health, education, and governance.' },
    ],
    examAnswerSkeleton: [
      'Define #AIForAll inclusive vision cleanly.',
      'List the core pillars of the IndiaAI Mission with concrete student/startup impact.',
    ],
    checkYourself: [
      { q: 'Why does India build domestic AIKosh datasets instead of relying solely on Western web scrapes?', a: 'Western datasets underrepresent Indian crops, rural dialects, street signage, and clinical demographics.' },
    ],
  },
  'ai:3:1': {
    intuition:
      'Millions of Indian citizens conduct life and business fluently in Bhojpuri, Maithili, Tamil, Marathi, or Odia—yet digital portals historically spoke only English. Project Bhashini builds voice-first speech recognition and translation across India’s 22 scheduled languages.',
    definition:
      'Project Bhashini (with AI4Bharat research tools) provides open-API automatic speech recognition (ASR), translation, and text-to-speech infrastructure dismantling language barriers across India’s Digital Public Infrastructure.',
    keyResults: [
      { formula: '$\\text{Citizen Voice (Local Language)} \\xrightarrow{\\text{ASR + Translate}} \\text{Service Portal} \\xrightarrow{\\text{TTS}} \\text{Voice Reply}$', condition: 'Covers 22 scheduled languages', units: 'voice loop' },
    ],
    standardProblemTypes: [
      { pattern: 'Explain Bhashini Role Inside DPI Services', method: 'Connect speech-to-speech APIs to UPI voice payments, farmer crop advisories, or district grievance portals.' },
    ],
    commonMistakes: [
      { slip: 'Thinking Bhashini is only an English-to-Hindi text dictionary.', correction: 'Highlight multimodal speech-to-speech support across diverse regional accents and dialects.' },
    ],
    examAnswerSkeleton: [
      'State the literacy/language divide Bhashini solves.',
      'Sketch the ASR -> Translation -> Service -> TTS pipeline.',
      'Cite 2 inclusive use cases (UPI payments, crop helpline).',
    ],
    checkYourself: [
      { q: 'Why is Voice-first ASR + TTS critical alongside written text translation in rural extension?', a: 'Voice interfaces empower citizens who prefer speaking their dialect over typing complex digital forms.' },
    ],
  },
  'ai:3:2': {
    intuition:
      'Over 10 billion monthly UPI transfers settle in seconds—human clerks cannot manually review them. Streaming AI anomaly detectors score device telemetry, location velocity, and transaction graph patterns in $< 100\\ \\text{ms}$ to block mule accounts before money vanishes.',
    definition:
      'Real-time UPI fraud detection blends supervised risk classification and unsupervised behavioral anomaly scoring over payment-rail metadata within millisecond settlement budgets.',
    keyResults: [
      { formula: '$\\text{Risk Score} = f(\\text{Velocity}, \\text{Device}, \\text{Geo-Jump}, \\text{Beneficiary Graph})$', condition: 'Must execute under $<100\\ \\text{ms}$ SLA', units: 'latency + score' },
    ],
    standardProblemTypes: [
      { pattern: 'Fill Case Matrix for UPI Fraud AI', method: 'Balance blocking real fraud quickly against false alarms freezing honest street-vendor QR accounts.' },
    ],
    commonMistakes: [
      { slip: 'Auto-banning accounts permanently on single ML flags without customer OTP/verification.', correction: 'Pair automated step-up verification with swift appeal/escalation channels.' },
    ],
    examAnswerSkeleton: [
      'Present UPI scale and why manual audit fails.',
      'Fill Problem, Data, AI Task, Benefit, and False-Positive Guardrail.',
    ],
    checkYourself: [
      { q: 'What happens when a traveler buys tea in a new state and triggers a high geo-jump score?', a: 'A well-designed system asks for quick biometric/PIN step-up confirmation instead of blocking the merchant permanently.' },
    ],
  },
  'ai:3:3': {
    intuition:
      'Blanket chemical schedules waste fertilizer and miss sudden pest outbreaks. AgriStack links digitized land parcels, soil health cards, weather feeds, and smartphone crop-leaf photos so AI recommends localized dosing in the farmer’s local voice.',
    definition:
      'AgriStack integrates federated farmer registries, geo-referenced land records, satellite imagery, and soil/weather telemetry to power AI-driven yield advisories, pest detection, and micro-credit.',
    keyResults: [
      { formula: '$\\text{Soil + Satellite + Leaf Photo} \\xrightarrow{\\text{Vision + Tabular ML}} \\text{Vernacular Dose Advisory}$', condition: 'Delivered via Bhashini voice when connectivity fluctuates', units: 'agritech loop' },
    ],
    standardProblemTypes: [
      { pattern: 'AgriStack Case Matrix Construction', method: 'Name exact agri inputs (leaf RGB, NPK soil card, rainfall), AI vision/regression role, and wrong-dosage risk guardrail.' },
    ],
    commonMistakes: [
      { slip: 'Assuming smartphone field diagnoses replace agricultural officers unconditionally.', correction: 'Enforce confidence thresholds routing uncertain leaf diseases to human agronomists.' },
    ],
    examAnswerSkeleton: [
      'Define AgriStack interoperable data layers.',
      'Apply the 5-column Case Template cleanly with Bhashini delivery and expert fallback.',
    ],
    checkYourself: [
      { q: 'What data privacy rule governs farmer registry records on AgriStack?', a: 'Consent-based data sharing where farmers choose which advisory or credit partner views specific records.' },
    ],
  },
  'ai:3:4': {
    intuition:
      'In districts with scarce radiologists or specialists, AI screening under ABDM (Ayushman Bharat Digital Mission) triages high-risk TB chest X-rays or diabetic retinopathy retinal scans immediately while preserving consent-based ABHA health records.',
    definition:
      'ABDM connects longitudinal citizen Health IDs (ABHA) under consent manager protocols, enabling AI triage screening tools to prioritize urgent patients cleanly.',
    keyResults: [
      { formula: '$\\text{ABHA Consent Layer} \\to \\text{AI Screening Triage (High Recall)} \\to \\text{Doctor Verdict}$', condition: 'AI assists triage; qualified clinicians make final diagnoses', units: 'clinical loop' },
    ],
    standardProblemTypes: [
      { pattern: 'ABDM Healthcare Case Matrix', method: 'Emphasize high Recall (avoiding missed pathology), DPDP/ABHA consent, and mandatory physician sign-off.' },
    ],
    commonMistakes: [
      { slip: 'Claiming AI screening apps autonomously prescribe restricted drugs without doctors.', correction: 'Position AI strictly as clinical triage/decision support with human medical accountability.' },
    ],
    examAnswerSkeleton: [
      'Describe ABHA consent architecture briefly.',
      'Complete the 5-axis case template highlighting Recall priority & clinician sign-off.',
    ],
    checkYourself: [
      { q: 'Why must screening tools maximize Recall before Precision in rural TB triage?', a: 'Missing an active infectious patient (False Negative) harms both the patient and community transmission.' },
    ],
  },
  'ai:3:6': {
    intuition:
      'Whether catching microscopic hairline cracks in spun castings (Manufacturing) or estimating rising flood gauges downstream (Civil), core engineering AI reads real cameras, vibration probes, and river telemetry—and pairs predictions with engineering factors of safety.',
    definition:
      'Industrial Vision QC and Civil Structural/Flood Forecasting apply CNN defect inspection and spatio-temporal regression/anomaly models to physical plant and civil infrastructure monitoring.',
    keyResults: [
      { formula: '$\\text{Vision QC: Camera Frame} \\to \\text{Defect Mask} \\quad \\mid \\quad \\text{Flood: Upstream Level} \\to \\text{Lead-Time Alert}$', condition: 'Always calibrate against physical safety margins', units: 'telemetry' },
    ],
    standardProblemTypes: [
      { pattern: 'Manufacturing & Civil Case Comparison', method: 'Pair concrete field sensors (high-speed shutter camera / rain & ultrasonic river gauge) with fallback engineering interlocks.' },
    ],
    commonMistakes: [
      { slip: 'Relying solely on ML flood curves without physical spillway safety thresholds.', correction: 'Combine physical hydrology models with data-driven forecasts and conservative alarm margins.' },
    ],
    examAnswerSkeleton: [
      'Give exact Problem, Sensor Data, AI Task, Benefit, and Failure Mitigation for Manufacturing QC.',
      'Give exact 5-column breakdown for Civil Flood / Bridge Health monitoring.',
    ],
    checkYourself: [
      { q: 'What sensor feeds bridge structural health monitoring beyond drone photos?', a: 'Strain gauges, accelerometers measuring natural vibration frequency shifts, and crack-width telemetry.' },
    ],
  },
  'ai:3:7': {
    intuition:
      'Electrical engineers forecast feeder peak demand to balance solar/wind variability; Chemical engineers predict catalyst stability from molecular descriptors; Healthcare & Finance combine personalized pattern detection with strict regulatory audits.',
    definition:
      'Cross-disciplinary AI applies load-time-series forecasting (Smart Grids), surrogate property modeling (Materials), clinical triage (Healthcare), and risk/fraud scoring (Finance) under domain safety regulations.',
    keyResults: [
      { formula: '$\\text{Domain Model Utility} = \\text{AI Task Match} \\times \\text{Clean Telemetry} \\times \\text{Regulatory Guardrail}$', condition: 'Subject to grid protection, clinical approval, & RBI fairness rules', units: 'domain fit' },
    ],
    standardProblemTypes: [
      { pattern: 'Cross-Branch Case Matrix Adaptation', method: 'Identify each branch’s distinct signal (PMU harmonics, molecular graphs, vitals, transaction streams) and non-negotiable domain hazard.' },
    ],
    commonMistakes: [
      { slip: 'Giving identical generic chatbot descriptions for every engineering branch.', correction: 'Name actual sensors, physical laws, and branch failure limits.' },
    ],
    examAnswerSkeleton: [
      'Compare 2 branches (e.g., Electrical Smart Grids & Healthcare/Finance) across the 5-column Case Matrix.',
      'Identify the physical/regulatory guardrail specific to each branch.',
    ],
    checkYourself: [
      { q: 'Why do Smart Grid load forecasters require weather forecasts alongside past kW history?', a: 'Temperature spikes drive AC load sharply while cloud cover alters rooftop solar injection.' },
    ],
  },
  'ai:4:0': {
    intuition:
      'Algorithms do not invent prejudice out of thin air—they freeze historical inequities hiding in training logs (skewed pin-codes acting as socioeconomic proxies, under-sampled regional accents, or historical gender gaps in hiring) and replay them at scale.',
    definition:
      'Algorithmic bias is systematic, unfair error disparity across protected or regional subgroups (dialect, gender, rural pin-code) stemming from unrepresentative datasets, proxy variables, or skewed objective metrics.',
    keyResults: [
      { formula: '$\\text{Bias Sources} = \\text{Skewed Data} + \\text{Historical Labels} + \\text{Proxy Features}$', condition: 'Mitigated via subgroup error audits & representative collection', units: 'fairness check' },
    ],
    standardProblemTypes: [
      { pattern: 'Audit & Mitigate Bias in an Indian Deployment', method: 'Spot regional dialect exclusion or pin-code proxies -> audit accuracy separately per subgroup -> collect balanced local samples and maintain human appeal.' },
    ],
    commonMistakes: [
      { slip: 'Believing deleting the "Gender" or "State" column automatically makes a model unbiased.', correction: 'Pin-codes, school names, and speech cadence act as hidden proxies unless subgroup error rates are audited directly.' },
    ],
    examAnswerSkeleton: [
      'Name 3 concrete sources of AI bias (data, labels, proxies).',
      'Give an Indian dialect or hiring proxy example.',
      'List 3 technical & procedural mitigations.',
    ],
    checkYourself: [
      { q: 'Why does reporting only overall 94% voice-assistant accuracy hide bias?', a: 'If 80% of test clips are metro accents and rural regional accents score 58%, average accuracy masks failure on minorities.' },
    ],
  },
  'ai:4:1': {
    intuition:
      'Deepfake cloning lets scammers mimic a family member’s voice or a professor’s face over phone calls and video within seconds. Technical defences (watermarks, C2PA provenance) pair with immediate civic verification habits and India’s **1930** helpline.',
    definition:
      'Synthetic media threats involve generative audio/video spoofing (deepfakes and voice cloning) used for impersonation scams or misinformation, countered via content provenance, callback verification, and rapid incident reporting.',
    keyResults: [
      { formula: '$\\text{Emergency Civic Response (India): Dial } 1930 \\text{ or report at cybercrime.gov.in}$', condition: 'Preserve screenshots, transaction IDs & audio evidence immediately', units: 'helpline' },
    ],
    standardProblemTypes: [
      { pattern: 'Design Deepfake Incident Response Protocol', method: 'Verify urgent money/OTP requests via independent known callback number + establish family code-word + report immediately to 1930.' },
    ],
    commonMistakes: [
      { slip: 'Assuming eyes and ears ("I recognized his voice on WhatsApp!") guarantee authenticity today.', correction: 'Require independent out-of-band verification before any financial or credential action.' },
    ],
    examAnswerSkeleton: [
      'Explain how voice-cloning/face-swap deepfakes work at high level.',
      'Provide technical countermeasures (C2PA provenance/watermarks) + user verification steps.',
      'State India’s 1930 helpline & cybercrime.gov.in portal clearly.',
    ],
    checkYourself: [
      { q: 'Why is acting within the first hour crucial if victimized by a deepfake UPI scam?', a: 'Rapid reporting to 1930 enables cyber-police cells to freeze fraudulent mule destination accounts before funds disperse.' },
    ],
  },
  'ai:4:3': {
    intuition:
      'An AI assistant can help brainstorm software tests, but legally and ethically the signed engineer owns bridge tolerances, medical dosages, copyright respect, and honest authorship.',
    definition:
      'Professional AI ethics requires human-in-the-loop authority over safety-critical engineering choices, respect for copyrighted creative works and software licenses, and truthful attribution.',
    keyResults: [
      { formula: '$\\text{Engineer Accountability} \\neq \\text{Delegable to Software}$', condition: 'Applies across safety sign-offs, copyright & academic evaluation', units: 'ethics duty' },
    ],
    standardProblemTypes: [
      { pattern: 'Assign Responsibility When Automated Systems Err', method: 'Place primary duty on engineering organizations & reviewing engineers to test, constrain, and audit automated tools.' },
    ],
    commonMistakes: [
      { slip: 'Blaming "the algorithm made the mistake" to evade engineering accountability.', correction: 'Tools assist analysis; licensed engineers bear professional responsibility.' },
    ],
    examAnswerSkeleton: [
      'Address safety-critical human oversight, copyright/licensing compliance, and transparent authorship.',
      'Give one engineering scenario illustrating human sign-off responsibility.',
    ],
    checkYourself: [
      { q: 'What license risk arises when pasting copilot code blocks blindly into commercial software?', a: 'Potential inclusion of incompatible GPL/proprietary snippets without attribution or license compliance.' },
    ],
  },
  'ai:4:4': {
    intuition:
      'Every prompt and training run physically consumes megawatts of electricity, evaporative freshwater cooling towers in data centres, and short-lived GPU silicon e-waste. Green AI asks whether a lean small model solves the same job at $1/50$th the energy footprint.',
    definition:
      'Green AI quantifies and minimizes the energy (kWh), water cooling, carbon emissions ($\\text{kg CO}_2\\text{e}$), and hardware e-waste footprint of model training and inference.',
    keyResults: [
      { formula: '$\\text{Total Energy} = P_{\\text{IT}} \\times t \\times \\text{PUE}$', condition: 'Right-sizing models (distillation/quantization) cuts inference watt-hours sharply', units: 'kWh' },
    ],
    workedExample: {
      title: 'Comparing Small Specialist Classifier vs Heavy Cloud LLM Energy',
      given: ['1,000,000 daily ticket tags: Small tabular classifier takes $0.05\\ \\text{Wh}/1000$; Huge LLM takes $2.5\\ \\text{Wh}/1000$.'],
      steps: [
        'Daily energy (Small classifier) $= 1000 \\times 0.05\\ \\text{Wh} = 50\\ \\text{Wh} = 0.05\\ \\text{kWh}$.',
        'Daily energy (Huge LLM) $= 1000 \\times 2.5\\ \\text{Wh} = 2{,}500\\ \\text{Wh} = 2.50\\ \\text{kWh}$ ($50\\times$ higher).',
      ],
      answer: 'Right-sizing high-volume routing cuts compute energy & cooling demand by $98\\%$.',
    },
    standardProblemTypes: [
      { pattern: 'Compute Data-Centre Energy & Propose Green AI Fixes', method: 'Multiply $\\text{kW} \\times \\text{hours} \\times \\text{PUE}$; advocate quantized edge models, renewable grid timing, and task-matched sizes.' },
    ],
    commonMistakes: [
      { slip: 'Forgetting cooling/power distribution overhead (Power Usage Effectiveness $\\text{PUE} > 1$) or continuous inference costs.', correction: 'Repeated daily inference over millions of users often exceeds initial training footprint.' },
    ],
    examAnswerSkeleton: [
      'List all 3 sustainability impacts: electricity/carbon, water cooling, hardware e-waste.',
      'Explain PUE and give 2 practical Green AI engineering practices (distillation, quantization).',
    ],
    checkYourself: [
      { q: 'Why does serving a tiny distilled model on a smartphone NPU often beat cloud LLM calls?', a: 'Zero repeated network round-trips, negligible milliwatt power, and local privacy.' },
    ],
  },
  'ai:4:5': {
    intuition:
      'Prompt-only chatbots wait passively for your next sentence. Agentic AI breaks goals into multi-step tool calls (searching docs, drafting PRs, scheduling actions), and Physical AI connects models to motors/actuators in robots and autonomous vehicles—demanding strict sandboxing and physical kill-switches.',
    definition:
      'Agentic AI autonomously plans multi-step tool executions toward goals, while Physical AI/Embodied Robotics pairs perception models with mechanical actuation in real-world safety envelopes.',
    keyResults: [
      { formula: '$\\text{Autonomy} \\uparrow \\implies \\text{Sandbox Permissions + Hardware Kill-Switch + Audit Logs Mandatory}$', condition: 'Never grant unchecked write/actuation authority', units: 'safety envelope' },
    ],
    standardProblemTypes: [
      { pattern: 'Design Guardrails for Autonomous Agentic/Physical Systems', method: 'Enforce least-privilege permissions, human confirmation before irreversible actions, and deterministic physical safety bounds.' },
    ],
    commonMistakes: [
      { slip: 'Granting autonomous email/payment/motor execution without human-approval gates or safety limits.', correction: 'Wrap probabilistic AI planners inside deterministic hardware/permission guardrails.' },
    ],
    examAnswerSkeleton: [
      'Distinguish passive chatbots, Agentic AI tool loops, and Physical AI robotics.',
      'Specify 3 mandatory accountability/safety safeguards.',
    ],
    checkYourself: [
      { q: 'Why do warehouse robots retain hardwired physical LiDAR/bumper emergency stops independent of AI software?', a: 'Deterministic safety circuits guarantee collision halt even if software freezes or misclassifies.' },
    ],
  },
  'ai:4:6': {
    intuition:
      'Edge AI moves fast intelligence right onto microcontrollers beside factory motors and agricultural sensors (microsecond response, works offline). Digital Twins mirror a live physical bridge, turbine, or substation in software so engineers test failures safely before touching hardware.',
    definition:
      'Edge AI runs quantized models locally on constrained devices without constant cloud connectivity, while Digital Twins maintain real-time synchronized virtual replicas fed by live physical sensor streams.',
    keyResults: [
      { formula: '$\\text{Edge AI: Local Sensors} \\xrightarrow{<10\\ \\text{ms}} \\text{Actuator} \\quad \\mid \\quad \\text{Digital Twin: Physical} \\rightleftharpoons \\text{Virtual Model}$', condition: 'Augments human technicians rather than blindly replacing judgment', units: 'architecture' },
    ],
    standardProblemTypes: [
      { pattern: 'Compare Edge vs Cloud & Explain Digital Twin Loop', method: 'Highlight latency, offline reliability, privacy on Edge, and predictive maintenance simulation in Digital Twins.' },
    ],
    commonMistakes: [
      { slip: 'Confusing a static 3D CAD drawing with a Digital Twin.', correction: 'A Digital Twin continuously ingests live IoT telemetry from the physical asset to stay synchronized.' },
    ],
    examAnswerSkeleton: [
      'Define Edge AI and list 3 advantages (latency, bandwidth, privacy).',
      'Define Digital Twin telemetry synchronization and human-machine collaboration.',
    ],
    checkYourself: [
      { q: 'What separates a Digital Twin of a wind turbine from a one-time simulation mesh?', a: 'Continuous bi-directional sensor telemetry updating wear, temperature, and load state in real time.' },
    ],
  },
  'ai:4:7': {
    intuition:
      'At the end of the course, every responsible engineering audit runs four linked checks together—Bias/Fairness, Deepfake/Truth Safety, DPDP Privacy/Consent, and Green Footprint—turning abstract principles into a concrete deployment go/no-go checklist.',
    definition:
      'The Integrated Responsible-AI Case Clinic audits any proposed AI deployment end-to-end across Fairness, Transparency/Safety, DPDP Legal Consent, Environmental Sustainability, and Hype-vs-Evidence scrutiny.',
    keyResults: [
      { formula: '$\\text{Responsible Launch} = \\text{Bias Audit} \\land \\text{Safety Guard} \\land \\text{DPDP Consent} \\land \\text{Green Check} \\land \\text{Evidence}$', condition: 'All 5 checks cleared prior to public rollout', units: 'clinic checklist' },
    ],
    standardProblemTypes: [
      { pattern: 'Audit a Complete Campus / Public AI Proposal', method: 'Inspect who gives consent (DPDP), which subgroups face error gaps (Bias), misinformation/safety risk, compute footprint, and verifiable metric claims.' },
    ],
    commonMistakes: [
      { slip: 'Treating ethics as an optional closing sentence instead of concrete system architecture checks.', correction: 'Tie every checklist item to an actionable software/policy control.' },
    ],
    examAnswerSkeleton: [
      'Present the 5-item Responsible-AI Clinic Checklist.',
      'Apply each check systematically to one concrete scenario (e.g., Campus Attendance Facial Recognition or AI Loan App).',
    ],
    checkYourself: [
      { q: 'Why scrutinize "Hype vs Evidence" on every vendor AI pitch?', a: 'Marketing claims routinely exaggerate unverified benchmarks while hiding subgroup failure rates, energy cost, or privacy gaps.' },
    ],
  },
};
