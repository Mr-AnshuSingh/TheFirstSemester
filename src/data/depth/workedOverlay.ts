import { TopicDepth } from '@/types/syllabus';

/**
 * Enrichment overlay supplying worked examples for topics whose base depth
 * entries focus on prose/frameworks (AI BEU [100105], UHV, and PPS LE-13).
 * Written cleanly in original wording with zero external source citations.
 */
export const DEPTH_WORKED_OVERLAY: Record<string, Pick<TopicDepth, 'workedExample'>> = {
  'ai:0:1': {
    workedExample: {
      title: 'Choosing Deterministic Code vs Empirical Learning for Streetlight Control',
      given: [
        'Case A: Turn campus lights ON between 18:00 and 06:00 strictly by clock time.',
        'Case B: Trigger corridor lights when real CCTV frames show walking pedestrians in fog or rain.',
      ],
      steps: [
        'In Case A, the exact threshold rule (time ≥ 18:00 or < 06:00) is known beforehand → write deterministic Data + Rules → Output.',
        'In Case B, pixel brightness, shadows, umbrellas, and rain streaks make manual if-else pixel rules brittle.',
        'Collect 10,000 labeled camera frames (Data + Output) and train a vision classifier to learn reliable pedestrian boundaries.',
      ],
      answer: 'Case A = Deterministic rule-based program; Case B = Empirical ML classifier.',
    },
  },
  'ai:0:2': {
    workedExample: {
      title: 'Auditing the Three Legs of the AI Triad Before Training',
      given: ['A hostel mess wants demand prediction; available inputs: 14 days of blurry handwritten tallies on one office laptop.'],
      steps: [
        'Data check: 14 noisy rows fail to capture exam weeks, Sundays, or festivals — digitize at least 2–3 semesters of coupon logs first.',
        'Compute check: small tabular regression needs modest CPU/cloud compute rather than multi-GPU clusters.',
        'Algorithm check: regularized tree or linear regression outperforms deep networks on small structured tables.',
      ],
      answer: 'Missing leg = Data volume/quality; fix logging pipeline before picking complex algorithms.',
    },
  },
  'ai:0:4': {
    workedExample: {
      title: 'Estimating Sub-Word Token Count and Window Budget for a Prompt',
      given: ['A student pastes a 1,800-word lab manual excerpt (~4 chars/token heuristic: ~2,400 tokens) plus asks for a 900-token table.'],
      steps: [
        'Convert word length cleanly: ~0.75 words per English sub-word token ⇒ 1,800 ÷ 0.75 = 2,400 input tokens.',
        'Add requested response length: 2,400 + 900 = 3,300 total tokens inside one active window.',
        'Verify 3,300 stays well inside a 4,096- or 8,192-token limit so top instructions do not truncate.',
      ],
      answer: 'Total budget ≈ 3,300 tokens (fits 4k+ window without losing early constraints).',
    },
  },
  'ai:0:5': {
    workedExample: {
      title: 'Walking a Campus Attendance Classifier Through All 5 AI Lifecycle Stages',
      given: ['Goal: speed up lecture roll-call using doorway camera snapshots while keeping errors auditable.'],
      steps: [
        'Stage 1 Framing: define clear success metric (Precision ≥ 98% on enrolled student IDs + manual override sheet).',
        'Stage 2 Data Collection: capture varied lighting/glasses angles with explicit student consent.',
        'Stage 3 Modeling & Validation: test held-out unseen morning/evening lighting sessions.',
        'Stage 4–5 Deployment & Monitoring: run edge check at doorway and re-calibrate when semester cohorts or lighting change.',
      ],
      answer: 'Closed lifecycle loop: Framing → Consented Data → Held-out Eval → Deployment → Drift Monitoring.',
    },
  },
  'ai:0:6': {
    workedExample: {
      title: 'Diagnosing Why a 97% Lab Soil Classifier Drops to 64% in Monsoon Field Trials',
      given: ['Training dataset: crisp studio photos under white LEDs; field photos: muddy lenses, shadows, morning dew.'],
      steps: [
        'Compare training distribution vs deployment distribution — clear domain shift in lighting and background noise.',
        'Add monsoon, dusk, and phone-camera variance into training augmentation and field validation split.',
        'Attach a low-confidence fallback flag ("Retake closer photo") for borderline outdoor scores.',
      ],
      answer: 'Domain shift caused field drop; calibrate with noisy field samples and confidence thresholds.',
    },
  },
  'ai:1:0': {
    workedExample: {
      title: 'Mapping Three Campus Tasks to Supervised, Unsupervised, or Reinforcement Learning',
      given: [
        'Task 1: Tag past exam questions into Unit 1..5 using labeled PYQ banks.',
        'Task 2: Discover hidden study-habit groups across library Wi-Fi timestamps with zero labels.',
        'Task 3: Tune rooftop solar-tracker motor angles hourly to maximize cumulative energy reward.',
      ],
      steps: [
        'Task 1 supplies historical `(question, unit)` label pairs → Supervised classification.',
        'Task 2 has raw unlabeled behavior logs to cluster naturally → Unsupervised learning.',
        'Task 3 optimizes sequential actions from live energy reward feedback → Reinforcement learning.',
      ],
      answer: 'Task 1 = Supervised | Task 2 = Unsupervised | Task 3 = Reinforcement Learning.',
    },
  },
  'ai:1:1': {
    workedExample: {
      title: 'Splitting Civil Concrete Lab Telemetry into Classification vs Regression',
      given: [
        'Output A: Decide `Pass` vs `Re-cure Needed` at 28 days.',
        'Output B: Predict exact compressive strength in $\\text{MPa}$ (e.g., $34.8\\ \\text{MPa}$).',
      ],
      steps: [
        'Output A chooses between discrete buckets (`Pass` / `Fail`) → Binary Classification.',
        'Output B estimates a continuous physical magnitude measured in $\\text{MPa}$ → Regression.',
        'Evaluate Output A with Precision/Recall and Output B with RMSE or MAE in $\\text{MPa}$.',
      ],
      answer: 'Output A = Classification (discrete class); Output B = Regression (continuous MPa).',
    },
  },
  'ai:1:3': {
    workedExample: {
      title: 'Tracing a Two-Level Induction Motor Fault Decision Tree',
      given: ['Root test: Bearing Temp > 80 °C?; Left child (Yes): Vibration > 4.5 mm/s?; Right child (No): Current > 1.2× rated?'],
      steps: [
        'Test motor telemetry: Temp = 84 °C, Vibration = 5.1 mm/s, Current = 1.05× rated.',
        'Root check `84 > 80` is TRUE → follow Left branch.',
        'Vibration check `5.1 > 4.5` is TRUE → terminate at Leaf: "Immediate shutdown & bearing inspection".',
      ],
      answer: 'Trace path Root(Yes) → Vibration(Yes) ⇒ Audit-ready leaf action: Shut down & inspect bearing.',
    },
  },
  'ai:1:4': {
    workedExample: {
      title: 'Spot Overfitting from Train vs Held-Out Test Error Curves',
      given: ['Model M1 scores 99.4% on training data and 68.0% on unseen test data; Model M2 scores 91.2% training and 89.5% unseen test.'],
      steps: [
        'Compute generalization gap for M1: $99.4\\% - 68.0\\% = 31.4\\%$ (severe memorization/overfitting).',
        'Compute generalization gap for M2: $91.2\\% - 89.5\\% = 1.7\\%$ (healthy generalization).',
        'Deploy Model M2 because unseen test performance matters in production.',
      ],
      answer: 'Choose M2 (89.5% unseen accuracy, 1.7% gap); M1 overfit training noise.',
    },
  },
  'ai:1:5': {
    workedExample: {
      title: 'Rebalancing a Polynomial Curve Fit Across Train and Validation Error',
      given: ['Degree-1 line gives 22% train / 24% val error; Degree-3 cubic gives 4% train / 5% val error; Degree-14 polynomial gives 0% train / 29% val error.'],
      steps: [
        'Degree-1 has high error on BOTH train and validation → Underfitting (too rigid).',
        'Degree-14 drives train error to 0% while validation surges to 29% → Overfitting (fits noise).',
        'Degree-3 balances bias and variance with lowest validation error (5%).',
      ],
      answer: 'Optimal complexity = Degree 3 (Balanced Fit); avoid Degree 1 (Underfit) and Degree 14 (Overfit).',
    },
  },
  'ai:1:6': {
    workedExample: {
      title: 'Computing Precision and Recall from a Bridge Ultrasonic Detector Confusion Matrix',
      given: ['Over 200 welds inspected: $TP = 18$ real cracks caught, $FP = 6$ harmless spots flagged, $FN = 2$ cracks missed, $TN = 174$.'],
      steps: [
        'Compute Precision: $\\frac{TP}{TP + FP} = \\frac{18}{18 + 6} = \\frac{18}{24} = 75.0\\%$.',
        'Compute Recall (hazard capture rate): $\\frac{TP}{TP + FN} = \\frac{18}{18 + 2} = \\frac{18}{20} = 90.0\\%$.',
        'Check engineering focus: lowering $FN$ from $2$ toward $0$ protects bridge safety while visual checks absorb small $FP$.',
      ],
      answer: 'Precision = 75%, Recall = 90%; prioritize reducing Missed Dangers ($FN$) for structural safety.',
    },
  },
  'ai:1:7': {
    workedExample: {
      title: 'Selecting Alarm Thresholds Under Unequal Mistake Costs',
      given: ['False Alarm (extra manual swab/probe) costs ₹150; Missed Fault (gearbox seizure) costs ₹45,000.'],
      steps: [
        'Compare asymmetric penalty ratio: $45{,}000 / 150 = 300:1$ against False Negatives.',
        'Lower alert threshold from 0.50 to 0.25 so subtle early wear triggers manual inspection.',
        'Verify false alarms stay manageable inside scheduled maintenance windows.',
      ],
      answer: 'Choose conservative low threshold (0.25) to minimize ₹45,000 missed-danger failures.',
    },
  },
  'ai:2:0': {
    workedExample: {
      title: 'Pairing Predictive Scoring with Generative Explanations in Smart Metering',
      given: ['Utility records show sudden kWh spikes for 400 households in one feeder zone.'],
      steps: [
        'Use a Predictive anomaly model over half-hourly kWh profiles to flag top-15 suspicious meters numerically.',
        'Pass flagged summaries (no private consumer IDs) to a Generative template to draft Hindi/English consumer advisory SMS text.',
        'Never replace deterministic bill arithmetic with an LLM — keep billing strictly algorithmic.',
      ],
      answer: 'Predictive model scores anomalies; Generative model drafts multilingual citizen advisories.',
    },
  },
  'ai:2:1': {
    workedExample: {
      title: 'Designing Safe Chunking for a Long Datasheet Inside a Tight Context Window',
      given: ['Motor datasheet = 9,500 tokens; active LLM session budget reserves 4,000 tokens per request including reply.'],
      steps: [
        'Split the datasheet cleanly into 3 logical sections (~2,800 tokens each) keeping section headers.',
        'Include pinned RTCF system rules (~300 tokens) + 2,800-token chunk + leave 900 tokens for structured answer.',
        'Verify $300 + 2{,}800 + 900 = 4{,}000$ tokens so bottom safety specs never silently fall outside context.',
      ],
      answer: 'Chunk into 2,800-token topical windows preserving instructions + safety tables inside budget.',
    },
  },
  'ai:2:2': {
    workedExample: {
      title: 'Catching an AI Hallucination in a Physics Formula Check',
      given: ['Chatbot reply claims "Brewster angle satisfies $\\sin \\theta_B = \\mu$" and invents a 1998 standard code number.'],
      steps: [
        'Unit & limit sanity check: when refractive index $\\mu = 1.5$ for glass, $\\sin \\theta_B = 1.5 > 1$ is mathematically impossible!',
        'Verify true law independently: Brewster law is $\\tan \\theta_B = \\mu \\Rightarrow \\theta_B = \\tan^{-1}(1.5) \\approx 56.3^\\circ$.',
        'Discard invented standard code completely until confirmed in official primary standards.',
      ],
      answer: 'Caught fabricated equation ($\\sin \\theta_B = 1.5 > 1$) via domain bounds; corrected to $\\tan \\theta_B = \\mu$.',
    },
  },
  'ai:2:3': {
    workedExample: {
      title: 'Upgrading a Vague Query into an Engineering RTCF Prompt',
      given: ['Vague prompt: "Explain op-amp inverting gain and verify one circuit."'],
      steps: [
        'Role: Act as a first-year BEEE bench instructor.',
        'Task + Context: Derive closed-loop inverting gain $A_v = -R_f/R_1$ for $R_1 = 2\\ \\text{k}\\Omega, R_f = 10\\ \\text{k}\\Omega, V_{\\text{in}} = 0.5\\ \\text{V}$.',
        'Constraints + Format: State ideal virtual-ground assumptions explicitly; output 4 numbered steps + a 1-row summary table checking saturation against $\\pm 12\\ \\text{V}$ rails.',
      ],
      answer: 'RTCF locks assumptions, values, units, and output layout, eliminating generic filler.',
    },
  },
  'ai:2:4': {
    workedExample: {
      title: 'Structuring a Zero-Shot Extraction Prompt for Hostel Energy Logs',
      given: ['Raw log text lists room meter readings without fixed spacing; goal: clean CSV output without example pairs.'],
      steps: [
        'Write explicit schema instructions: `Output exact columns Room,Prev_kWh,Curr_kWh,Units_Used with no commentary.`',
        'Add boundary rule: `If a reading is missing or negative, write CHECK instead of guessing.`',
        'Test on 10 rows and inspect formatting before scaling to full hostel sheets.',
      ],
      answer: 'Explicit column schema + missing-value constraint enables reliable zero-shot extraction.',
    },
  },
  'ai:2:6': {
    workedExample: {
      title: 'Multimodal Debug Loop: Breadboard Photo to Verified Continuity Check',
      given: ['Student snaps a breadboard LED circuit that fails to light; supplies $5\\ \\text{V}$ rail and $220\\ \\Omega$ resistor.'],
      steps: [
        'Upload clear top-down photo alongside voltage and LED pin labeling.',
        'Model highlights two candidate checks: reversed LED polarity and resistor placed across shorted horizontal rails.',
        'Verify personally with multimeter diode check ($\\approx 1.9\\ \\text{V}$) before repowering circuit.',
      ],
      answer: 'Multimodal AI accelerates visual checklist hypotheses; bench meter confirms physical fix.',
    },
  },
  'ai:2:7': {
    workedExample: {
      title: 'Comparing Unethical Copy-Paste vs Guided Practice on a C Recursion Lab',
      given: ['Lab task: trace recursive GCD and analyze stack depth for `gcd(48, 18)`.'],
      steps: [
        'Attempt hand trace first: `gcd(48,18) → gcd(18,12) → gcd(12,6) → gcd(6,0) = 6`.',
        'Ask AI only to critique your trace or generate 3 harder edge cases (`gcd(0, 7)`, negative inputs).',
        'Write and test your own `gcd.c` with `gcc -Wall`, logging observed outputs honestly.',
      ],
      answer: 'Attempt first + AI critique + independent compiler test preserves genuine skill.',
    },
  },
  'ai:3:0': {
    workedExample: {
      title: 'Designing a Sovereign Campus Health Dataset Under IndiaAI Compute & Governance',
      given: ['District clinic wants multilingual triage support without shipping raw patient records abroad.'],
      steps: [
        'Leverage shared national GPU compute access for training/fine-tuning domestic models.',
        'Remove direct identifiers and curate regional dialect transcriptions cleanly in open sovereign stores.',
        'Benchmark open domain models across rural accents before clinical pilot rollout.',
      ],
      answer: 'Sovereign compute + local dialect datasets + privacy de-identification align with national AI capacity.',
    },
  },
  'ai:3:1': {
    workedExample: {
      title: 'Applying Project Bhashini to a Rural Electricity Complaint Helpline',
      given: ['Consumer speaks Bhojpuri or Maithili voice query: transformer spark near feeder pole 14.'],
      steps: [
        'ASR (Automatic Speech Recognition) transcribes spoken dialect audio into text tokens.',
        'NMT translates regional request cleanly into standardized ticket fields for control-room software.',
        'TTS reads confirmed ticket ID and safety distance advice back to the caller in their own dialect.',
      ],
      answer: 'ASR → Translation → Ticket Routing → TTS removes English-only barrier for emergency utility aid.',
    },
  },
  'ai:3:2': {
    workedExample: {
      title: 'Real-Time Latency Budget in UPI Fraud Anomaly Scoring',
      given: ['User authorizes ₹4,500 QR transfer; bank must respond within sub-second authorization flow.'],
      steps: [
        'Extract compact live features: device fingerprint, velocity (txns/min), merchant category, atypical hour.',
        'Score anomaly probability in milliseconds via lightweight gradient/tabular classifier.',
        'Hold high-risk outlier for secondary OTP/voice verification; clear normal transactions seamlessly.',
      ],
      answer: 'Fast tabular anomaly score < 100 ms protects payments without stalling everyday transfers.',
    },
  },
  'ai:3:3': {
    workedExample: {
      title: 'AgriStack Targeted Soil & Pest Advisory Workflow for Smallholder Plots',
      given: ['Geo-tagged farmer parcel shows sudden canopy stress via weekly satellite NDVI + high humidity forecast.'],
      steps: [
        'Fuse parcel boundary + soil card NPK baseline + weather forecast + leaf image uploaded via phone.',
        'Classify likely leaf blight early and recommend precise localized spray window instead of blanket overuse.',
        'Deliver concise vernacular audio card directly to registered farmer.',
      ],
      answer: 'Geo-linked soil + weather + vision lowers input chemical waste and shields crop yield.',
    },
  },
  'ai:3:4': {
    workedExample: {
      title: 'Consent-Gated Triage Summary Using ABDM Health Records',
      given: ['Referred patient arrives at a district hospital with prior lab PDFs stored across two clinics under ABHA ID.'],
      steps: [
        'Obtain explicit timed digital consent from the patient (Data Principal) before pulling linked labs.',
        'Summarize longitudinal HbA1c and creatinine trends concisely for the attending physician.',
        'Doctor retains final diagnostic authority and verifies raw values before prescribing.',
      ],
      answer: 'Consent-driven interoperability + clinician-in-loop avoids duplicate tests safely.',
    },
  },
  'ai:3:5': {
    workedExample: {
      title: 'Completing the 5-Column Case Template for Railway Axle Box Overheating',
      given: ['Domain: Mechanical / Railway wayside thermal sensors along freight corridors.'],
      steps: [
        'Problem: Detect hot-box bearing overheating before derailment.',
        'Data: Trackside IR temperature profiles + ambient temperature + train speed.',
        'AI Task: Anomaly regression / binary threshold alert predicting abnormal thermal delta.',
        'Benefit vs Risk: Early station halt prevents derailment; Risk of false stops managed via dual-sensor check.',
      ],
      answer: '5-Column Template cleanly aligns physical problem, telemetry, ML task, value, and failure risk.',
    },
  },
  'ai:3:6': {
    workedExample: {
      title: '5-Column Case Comparison: Manufacturing Vision QC vs Civil Flood Warning',
      given: ['Contrast PCB solder defect inspection (Manufacturing) with river gauge discharge forecasting (Civil).'],
      steps: [
        'Manufacturing QC: Input = camera macro frames; Task = vision object classification; Risk = poor factory glare causing scrap.',
        'Civil Flood Forecasting: Input = upstream rainfall + river gauge time series; Task = lead-time regression; Risk = missed surge alert if upstream gauges drop offline.',
        'Mitigation for both: Pair automated alerts with calibrated backup sensors and human engineer sign-off.',
      ],
      answer: 'Vision Classification (PCB QC) vs Time-Series Regression (Flood Warning) with sensor fallbacks.',
    },
  },
  'ai:3:7': {
    workedExample: {
      title: 'Multidiscipline Case Design: Electrical Smart-Grid Load Forecasting',
      given: ['Substation serves residential + agricultural feeders with afternoon solar generation swings.'],
      steps: [
        'Problem: Balance transformer loading 24 hours ahead.',
        'Data: 15-min feeder kW logs, ambient temperature, cloud cover, irrigation schedules, holidays.',
        'AI Task: Short-term multi-horizon regression forecasting peak MW + confidence band.',
        'Benefit & Risk: Cuts diesel backup waste; sensor dropout mitigated with persistence fallback curve.',
      ],
      answer: 'Data + Horizon Regression + Persistence Fallback delivers reliable feeder load scheduling.',
    },
  },
  'ai:4:0': {
    workedExample: {
      title: 'Auditing Proxy Bias in an Automated Scholarship Screening Tool',
      given: ['Model removes "Gender" and "District" columns, yet still rejects rural women applicants disproportionately.'],
      steps: [
        'Inspect remaining features: Pin-code, mother tongue, and "continuity without gap year" act as strong indirect proxies.',
        'Measure False Negative rates across demographic subgroups separately rather than checking aggregate accuracy.',
        'Rebalance training records, remove proxy leakage, and mandate human appeal review.',
      ],
      answer: 'Dropping explicit labels is insufficient; audit proxy columns and subgroup Recall gaps.',
    },
  },
  'ai:4:1': {
    workedExample: {
      title: 'Handling a Cloned Voice Scam Demand Under Verification & Reporting Protocol',
      given: ['Student receives urgent WhatsApp audio sounding like a relative requesting immediate ₹25,000 transfer.'],
      steps: [
        'Pause urgency: hang up and call back via the known saved phone number (out-of-band verification).',
        'Check visual/audio artifacts and ask a private shared family question.',
        'If fraud/impersonation occurs, report immediately via Helpline 1930 and `cybercrime.gov.in` preserving transaction IDs.',
      ],
      answer: 'Verify out-of-band via trusted callback; escalate financial cyber fraud via 1930 / cybercrime.gov.in.',
    },
  },
  'ai:4:2': {
    workedExample: {
      title: 'Applying DPDP Act 2023 Roles to a Campus Placement Portal',
      given: ['College startup portal collects student resumes, Aadhaar-linked IDs, and coding assessment logs.'],
      steps: [
        'Identify roles: Each student is a Data Principal; the platform collecting/determining purpose is the Data Fiduciary.',
        'Collect specific, informed consent limited strictly to stated placement matching (data minimization).',
        'Provide clear correction/erasure/grievance mechanism and stop retaining unnecessary raw ID copies.',
      ],
      answer: 'Student = Data Principal | Portal = Data Fiduciary | Enforce consent, minimization, and erasure rights.',
    },
  },
  'ai:4:3': {
    workedExample: {
      title: 'Engineering Ethics Sign-Off for an Automated Medical Triage Dashboard',
      given: ['Hospital software proposes auto-discharging "low risk" ER patients with zero doctor review.'],
      steps: [
        'Flag safety violation: autonomous discharge removes accountable human clinician oversight in high-stakes care.',
        'Redesign role strictly as decision-support triage prioritization displaying supporting vitals & uncertainty.',
        'Maintain signed audit trails separating tool suggestion from licensed physician decision.',
      ],
      answer: 'Never deploy unverified auto-discharge in safety-critical domains; enforce Human-in-the-Loop accountability.',
    },
  },
  'ai:4:5': {
    workedExample: {
      title: 'Scoped Guardrails for an Agentic Lab Procurement Assistant',
      given: ['Autonomous agent monitors lab resistor inventory and drafts supplier purchase orders.'],
      steps: [
        'Grant read-only inventory checking + draft PO creation automatically.',
        'Enforce hard authorization wall: any financial checkout or unknown vendor edit requires human lab-in-charge approval.',
        'Log every tool call timestamp and parameter so errors remain traceable and reversible.',
      ],
      answer: 'Bound agentic autonomy to reversible drafts; require explicit human sign-off on financial/safety commits.',
    },
  },
  'ai:4:6': {
    workedExample: {
      title: 'Choosing Edge AI vs Cloud Processing on an Underground Mine Methane Sensor',
      given: ['Tunnel faces intermittent Wi-Fi dropouts; ventilation siren must respond within 200 ms.'],
      steps: [
        'Edge AI advantage: local microcontroller model detects toxic surge offline in < 20 ms without waiting on cloud round-trips.',
        'Use Digital Twin sync at the surface dashboard whenever telemetry reconnects for trend planning.',
        'Keep workers paired with hardware threshold relays as fail-safe redundancy.',
      ],
      answer: 'Run latency/safety inference on Edge; reserve cloud Digital Twins for fleet analytics & maintenance planning.',
    },
  },
  'ai:4:7': {
    workedExample: {
      title: 'Running the 4-Pillar Responsible-AI Clinic Check on Campus Smart Surveillance',
      given: ['Proposed campus gate camera tracks attendance + flags unfamiliar faces overnight.'],
      steps: [
        'Bias check: test false rejection rates evenly across skin tones, headscarves, glasses, and dim lighting.',
        'Privacy (DPDP): post clear notice, obtain explicit consent, define retention window (e.g., purge raw video in 7 days), name grievance officer.',
        'Ethics & Green AI: require security human verification before any access lock; run compact edge inference rather than 24/7 cloud streaming.',
      ],
      answer: 'Pass audit only with subgroup accuracy tests, DPDP consent/retention caps, human check, and edge efficiency.',
    },
  },
  'uhv:0:2': {
    workedExample: {
      title: 'Testing Competition vs Excellence Through Self-Exploration',
      given: ['Situation: Should a first-year engineer share clean notes with a struggling roommate before tomorrow’s quiz?'],
      steps: [
        'Separate Preconditioning ("withhold notes to beat rank") from Natural Acceptance ("does helping and collective excellence feel naturally fulfilling?").',
        'Ask: Would I accept living in a hostile hostel where everyone hides knowledge? Natural acceptance says No.',
        'Validate in living: sharing raises mutual trust, deepens your own clarity through teaching, and builds campus harmony.',
      ],
      answer: 'Right Understanding replaces zero-sum competition with mutual competence and internal certainty.',
    },
  },
  'uhv:1:1': {
    workedExample: {
      title: 'Evaluating Happiness vs Physical Facility in a Hostel Scenario',
      given: ['Two students receive identical hostel rooms and pocket money; Student A complains constantly of comparison, Student B cooperates warmly with roommates.'],
      steps: [
        'Audit physical facility (Suvidha): identical bed, desk, and meal quantity satisfy Body needs for both.',
        'Audit relationship & understanding (Samajh/Bhava): A derives anxiety from relative deprivation; B experiences continuous warmth (Sukha) in trustful relationships.',
        'Diagnose root gap: A is chasing qualitative relationship feelings using extra physical gadgets.',
      ],
      answer: 'Physical facility cannot buy inner harmony; continuous happiness grows from Right Understanding and right feelings.',
    },
  },
  'uhv:2:1': {
    workedExample: {
      title: 'Resolving a Lab Group Conflict: Separating Intention from Competence',
      given: ['A teammate fails to compile their module on submission morning, risking the team’s lab deadline.'],
      steps: [
        'Check Intention via Natural Acceptance: everyone wants to succeed and feel respected; nobody aims simply to sabotage themselves.',
        'Identify actual gap: lack of Competence (C pointers syntax / time planning), NOT malicious Intention.',
        'Respond with constructive coaching (trust + guidance) rather than angry accusation (opposition), solving the bug together.',
      ],
      answer: 'Separating Intention (always good) from Competence (needs support) turns conflict into mutual growth.',
    },
  },
  'uhv:3:0': {
    workedExample: {
      title: 'Classifying Nature’s Self-Regulation vs Human Imbalance in a River Basin',
      given: ['Observed cycle: monsoon runoff nourishes soil microbes → trees hold topsoil → clean water recharges groundwater.'],
      steps: [
        'Identify cyclical nourishment across Soil/Water (Material order), Trees (Pranic order), and Fauna (Animal order).',
        'Ask what disrupts harmony: untreated industrial effluents or deforestation break cyclical replenishment.',
        'Engineering action guided by UHV: design closed-loop effluent recycling respecting natural regeneration rate.',
      ],
      answer: 'Nature stays self-regulated and mutually enriching unless human activity violates cyclic balance.',
    },
  },
  'uhv:3:2': {
    workedExample: {
      title: 'Understanding Units Submerged in All-Pervasive Space Using Everyday Systems',
      given: ['Units: Atoms, a college building, trees, and human beings — all finite and active inside boundless Space.'],
      steps: [
        'Observe Space (Shunya): unlimited, un-fragmented, non-energetic background permitting activity everywhere.',
        'Observe Units: finite in size, energized, continuously interacting with adjacent units inside Space.',
        'Implication: No unit exists in isolation; co-existence (Sah-astitva) is foundational reality across atoms to galaxies.',
      ],
      answer: 'Existence = Finite energetic units submerged in unbounded Space, functioning in inherent co-existence.',
    },
  },
  'uhv:3:3': {
    workedExample: {
      title: 'Tracing Holistic 4-Level Harmony for an Engineering Product Choice',
      given: ['Decision: Choosing biodegradable packaging vs cheap non-recyclable single-use plastic in a startup.'],
      steps: [
        'Level 1 (Self): aligns with natural acceptance without inner guilt of harming others.',
        'Level 2 (Family/Customers): safe health & honest quality foster lasting trust.',
        'Level 3 (Society): reduces municipal landfill burden and supports local fiber growers.',
        'Level 4 (Nature): closes material loop smoothly back into soil without toxic buildup.',
      ],
      answer: 'Holistic perception harmonizes all four levels (Self, Family, Society, Nature) simultaneously.',
    },
  },
  'uhv:4:0': {
    workedExample: {
      title: 'Applying the Natural Acceptance Test to Plagiarizing a Project Codebase',
      given: ['Short-term temptation: copy an unattributed GitHub repo to win quick lab marks.'],
      steps: [
        'Test Universality: Is stealing credit acceptable across time, place, and when someone steals YOUR work? Natural Acceptance immediately says No.',
        'Notice inner contradiction: surface praise collides with internal fear and insecurity during viva.',
        'Choose transparent original implementation → authentic competence + inner peace.',
      ],
      answer: 'Universal natural acceptance confirms honest authorship without relying on external fear of getting caught.',
    },
  },
  'uhv:4:2': {
    workedExample: {
      title: 'Mapping Five Dimensions of Humanistic Society in a Campus Eco-Club',
      given: ['Students plan campus water conservation, fair canteen dignity, and peer mentoring together.'],
      steps: [
        'Education–Sanskar: peer workshops linking engineering design with ecological responsibility.',
        'Health–Sanyam: clean dining hygiene and mindful daily routine.',
        'Production–Work & Exchange–Storage: sustainable rainwater reuse without hoarding or exploitation.',
        'Justice–Preservation: protecting shared campus trees and dignified treatment of support staff.',
      ],
      answer: 'Small campus initiatives become concrete laboratories for the 5 societal harmony dimensions.',
    },
  },
  'uhv:4:4': {
    workedExample: {
      title: 'Two-Level Transition Plan from Student Life to Ethical Engineering Career',
      given: ['Graduating student balancing salary offers, family expectations, and product ethics.'],
      steps: [
        'Individual Transition Step 1: Audit personal needs (Prosperity = knowing physical limits, not endless luxury).',
        'Individual Step 2: Practice competence-first work ethics (zero data faking in labs or reports).',
        'Society Level Step: Join/build teams prioritizing safe repairable designs, honest contracts, and low-waste manufacturing.',
      ],
      answer: 'Sustainable social transformation starts in personal Right Understanding + ethical engineering practice.',
    },
  },
  'pps:4:2': {
    workedExample: {
      title: 'Tracing Static Object Counter & Friend Audit Function in C++',
      given: ['Class `Meter { static int count; double kwh; friend double auditTotal(const Meter& m); };` initialized with `int Meter::count = 0;` and 3 `Meter` instances created.'],
      steps: [
        'Initialize `int Meter::count = 0;` once outside the class definition so memory sits in global data segment rather than inside each object.',
        'Construct `m1(12.5)`, `m2(8.0)`, `m3(14.5)` → constructor increments shared `Meter::count` from `0 → 1 → 2 → 3`.',
        'Call `Meter::getCount()` without any instance → returns `3` shared across all objects.',
        'Call non-member `auditTotal(m1)` declared `friend` inside `Meter` → reads private `m1.kwh` (`12.5`) directly without public setter leakage.',
      ],
      answer: '`Meter::count == 3` across all instances; `friend auditTotal(m1)` cleanly accesses private `kwh = 12.5`.',
    },
  },
};
