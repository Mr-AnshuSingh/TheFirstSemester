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

export const AI_UNIT4_TOPICS: Record<string, TopicContent> = {
  'ai:4:0': {
    explain: [
      'Module 5A begins with Fairness: models learn prejudices present in training history or proxy columns (pin-code, regional dialect, accent, or gender) even when protected labels are deleted (TSO 5a).',
      'In India, speech or credit systems trained mainly on metro-English datasets systematically fail rural speakers unless audited across dialect and demographic slices.',
    ],
    definition:
      'Algorithmic bias is systematic unfair error favoring or penalizing groups due to skewed training data, proxy attributes, or unrepresentative benchmarks.',
    steps: [
      'Audit dataset representation across dialect, region, gender, and age.',
      'Measure accuracy/error parity separately per subgroup before release.',
    ],
    examAnswer: [
      'Explain how proxy variables reintroduce bias even when sensitive columns are removed, and list two Indian-context mitigations.',
    ],
    slip: 'Assuming deleting the "gender" or "state" column eliminates bias when pin-code or dialect proxies remain.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'ALGORITHMIC BIAS & FAIRNESS', 'ta') +
          R(18, 42, 145, 76) +
          T(90, 70, 'Skewed / Proxy Data', 't', 'middle') +
          T(90, 92, 'Dialect · Region · Gender', 't', 'middle') +
          LA(163, 80, 196, 80, 'a') +
          R(196, 42, 146, 76, 'fa') +
          T(269, 70, 'Subgroup Audit +', 'ta', 'middle') +
          T(269, 92, 'Diverse Re-balancing', 't', 'middle')
      ),
      caption: 'Fairness requires subgroup evaluation across diverse Indian contexts.',
    },
  },
  'ai:4:1': {
    explain: [
      'Synthetic media threats—AI face-swaps (deepfakes), cloned relatives’ voices demanding urgent UPI transfers, and fabricated news clips—exploit urgency and trust (TSO 5b).',
      'Verify via source provenance, reverse image search, and direct family callback; report cyber financial fraud swiftly via the national helpline `1930` or `cybercrime.gov.in`.',
    ],
    definition:
      'Synthetic media threats use generative audio/video manipulation for impersonation and disinformation, countered by provenance checks and immediate reporting (`1930` / `cybercrime.gov.in`).',
    steps: [
      'Check original source, lighting/lip-sync anomalies, and reverse image search.',
      'Never transfer money on voice urgency alone — hang up and call known numbers; report fraud to 1930.',
    ],
    examAnswer: [
      'Outline a 4-point Deepfake/Voice-Clone Verification Checklist and cite the 1930 helpline / cybercrime.gov.in reporting channel.',
    ],
    slip: 'Trusting realistic cloned caller audio or breaking screenshots without verifying independent provenance.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'DEEPFAKE DEFENCE CHECKLIST', 'ta') +
          R(18, 42, 145, 76) +
          T(90, 70, 'Verify Provenance', 'ta', 'middle') +
          T(90, 92, 'Source + Callback', 't', 'middle') +
          LA(163, 80, 196, 80, 'a') +
          R(196, 42, 146, 76, 'fa') +
          T(269, 70, 'Report Fraud Early', 'ta', 'middle') +
          T(269, 92, '1930 / cybercrime.gov.in', 't', 'middle')
      ),
      caption: 'Verification habits and official cyber-reporting workflow.',
    },
  },
  'ai:4:2': {
    explain: [
      'India’s Digital Personal Data Protection (DPDP) Act 2023 and DPDP Rules 2025 safeguard personal data tied to the Constitutional Right to Privacy (TSO 5c).',
      'Every Data Principal (citizen whose data is collected) holds rights to clear notice, explicit itemized consent, withdrawal, and erasure; every Data Fiduciary (platform/company) must minimize collection, secure records, and delete unneeded data.',
    ],
    definition:
      'The DPDP Act 2023 and Rules 2025 enforce explicit consent, purpose limitation, security safeguards, and citizen rights between Data Principals and Data Fiduciaries.',
    formula: '\\text{Data Principal (Citizen)} \\xrightarrow{\\text{Explicit Consent}} \\text{Data Fiduciary (Platform)}',
    steps: [
      'Distinguish Data Principal (individual) vs Data Fiduciary (entity determining purpose/means).',
      'Note phased commencement, clear privacy notice, data minimization, and erasure rights.',
    ],
    examAnswer: [
      'Define Data Principal, Data Fiduciary, and four core obligations under India’s DPDP Act 2023 / Rules 2025.',
    ],
    slip: 'Confusing Data Principal (citizen) with Data Fiduciary (company processing the data).',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'DPDP ACT 2023 & RULES 2025', 'ta') +
          R(18, 42, 145, 76, 'fa') +
          T(90, 68, 'Data Principal', 'ta', 'middle') +
          T(90, 92, 'Notice · Consent · Erase', 't', 'middle') +
          LA(163, 80, 196, 80, 'a') +
          R(196, 42, 146, 76) +
          T(269, 68, 'Data Fiduciary', 'ta', 'middle') +
          T(269, 92, 'Minimize · Protect Data', 't', 'middle')
      ),
      caption: 'Consent-backed privacy accountability under DPDP.',
    },
  },
  'ai:4:3': {
    explain: [
      'Responsible engineers never hand final life-safety or legal accountability to black-box automation: safety-critical systems (medical, rail, power) demand Human-in-the-Loop oversight, respect for creator copyright/IP, and transparent academic codes of conduct (TSO 5d).',
    ],
    definition:
      'Professional AI ethics requires verifiable human oversight in safety-critical loops, respect for copyright/IP, and personal engineering accountability.',
    steps: [
      'Keep human sign-off mandatory before irreversible physical or medical actions.',
      'Audit training licensing/copyright and test edge failures honestly.',
    ],
    examAnswer: [
      'Explain why Human Oversight cannot be outsourced to software in safety-critical engineering designs.',
    ],
    slip: 'Blaming "the AI decided it" when an unverified automated action causes harm.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'PROFESSIONAL ETHICS & OVERSIGHT', 'ta') +
          R(24, 42, 312, 74, 'fa') +
          T(180, 70, 'Human-in-the-Loop Safety Accountability', 'ta', 'middle') +
          T(180, 94, 'Oversight + Copyright Ethics + Honest Attribution', 't', 'middle')
      ),
      caption: 'Engineers remain accountable for automated systems they deploy.',
    },
  },
  'ai:4:4': {
    explain: [
      'Green AI tracks the physical resource bill of giant models: megawatt-hours of electricity for GPU racks, millions of litres of cooling water, and toxic hardware e-waste as accelerators retire quickly (TSO 5e).',
      'Right-sizing smaller efficient models instead of firing massive LLMs for trivial arithmetic cuts energy cleanly.',
    ],
    definition:
      'Green AI measures and reduces the electricity, cooling water, carbon emissions, and GPU e-waste footprint of model training and inference.',
    formula: '\\text{Total Energy} = \\text{Compute Power (kW)} \\times \\text{Hours} \\times \\text{PUE}',
    steps: [
      'Estimate compute energy and PUE overhead quantitatively.',
      'Prefer compact distilled models or deterministic code over oversized foundation models.',
    ],
    examAnswer: [
      'Identify three physical environmental footprints of AI data centres (energy, water, e-waste) and two Green AI engineering practices.',
    ],
    slip: 'Treating cloud AI APIs as zero-footprint software without physical electricity and water costs.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'GREEN AI RESOURCE FOOTPRINT', 'ta') +
          R(14, 44, 104, 72) +
          T(66, 76, 'GPU Electricity', 'ta', 'middle') +
          R(128, 44, 104, 72) +
          T(180, 76, 'Cooling Water', 'ta', 'middle') +
          R(242, 44, 104, 72, 'fa') +
          T(294, 76, 'Right-Sized AI', 'ta', 'middle')
      ),
      caption: 'Balancing accuracy gains against compute energy, water, and e-waste.',
    },
  },
  'ai:4:5': {
    explain: [
      'Module 5B shifts from passive chatbots to active architectures (TSO 5f): Agentic AI chains planning, tool-calling, and multi-step execution autonomously; Physical AI embeds perception and control inside robots and autonomous machines—making human guardrails critical.',
    ],
    definition:
      'Agentic AI orchestrates autonomous multi-step tool workflows, while Physical AI connects embodied models to sensors and actuators—both requiring strict permission bounds and human oversight.',
    steps: [
      'Compare passive Q&A chat vs Agentic tool-calling pipelines.',
      'Place irreversible actions behind explicit confirmation checkpoints.',
    ],
    examAnswer: [
      'Distinguish Agentic AI and Physical AI from standard chatbots and justify two containment guardrails.',
    ],
    slip: 'Granting autonomous agent workflows unrestricted production write/delete permissions without approval gates.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'MODULE 5B: AGENTIC & PHYSICAL AI', 'ta') +
          R(18, 42, 150, 76, 'fa') +
          T(93, 70, 'Agentic AI', 'ta', 'middle') +
          T(93, 94, 'Plan + Tool Execution', 't', 'middle') +
          R(192, 42, 150, 76) +
          T(267, 70, 'Physical AI', 'ta', 'middle') +
          T(267, 94, 'Robots + Safety Gates', 't', 'middle')
      ),
      caption: 'Autonomous workflows & robotics require strict human safety gates.',
    },
  },
  'ai:4:6': {
    explain: [
      'Edge AI runs compact models locally on phones, cameras, or factory microcontrollers—cutting latency and cloud bandwidth while keeping sensitive video local.',
      'Digital Twins maintain a live virtual replica of a turbine, grid, or plant synchronized with sensor telemetry so engineers simulate maintenance safely alongside human workers (TSO 5f).',
    ],
    definition:
      'Edge AI executes low-latency inference directly on local hardware, while Digital Twins synchronize virtual engineering replicas with live physical sensors.',
    steps: [
      'Use Edge AI when connectivity is weak, latency <10 ms is vital, or raw video must stay private.',
      'Use Digital Twins to test what-if failures before changing live plant parameters.',
    ],
    examAnswer: [
      'Compare Edge AI vs Cloud AI and explain how Digital Twins support human-machine collaboration.',
    ],
    slip: 'Sending continuous raw HD camera streams to remote clouds for millisecond safety stops.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'EDGE AI & DIGITAL TWINS', 'ta') +
          R(18, 42, 150, 76) +
          T(93, 70, 'Edge AI On-Device', 'ta', 'middle') +
          T(93, 94, 'ms Latency + Privacy', 't', 'middle') +
          R(192, 42, 150, 76, 'fa') +
          T(267, 70, 'Digital Twin Sync', 'ta', 'middle') +
          T(267, 94, 'Live Virtual Replica', 't', 'middle')
      ),
      caption: 'Local speed on Edge chips + simulation clarity via Digital Twins.',
    },
  },
  'ai:4:7': {
    explain: [
      'In the Integrated Responsible-AI Case Clinic, students combine Unit 4’s engineering case (e.g., UPI Fraud AI, ABDM Triage, or Autonomous Inspection Drone) with all four Unit 5 safeguards:',
      '(1) Bias & dialect parity audit, (2) DPDP consent & minimization, (3) Provenance/hallucination checks, and (4) Green compute & human accountability.',
    ],
    definition:
      'The Integrated Case Clinic audits a complete AI deployment end-to-end across Bias/Fairness, Privacy (DPDP), Safety/Verification, Sustainability (Green AI), and Human Oversight.',
    steps: [
      'Select one DPI or Agentic scenario from Units 4–5.',
      'Score Bias risk, DPDP Fiduciary duties, Compute footprint, and Human fallback controls cleanly.',
    ],
    examAnswer: [
      'Apply the 5-part Responsible-AI Checklist cleanly to one Indian DPI or Agentic Engineering deployment.',
    ],
    slip: 'Separating technical accuracy from legal privacy and fairness checks.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'RESPONSIBLE-AI CASE CLINIC', 'ta') +
          R(20, 40, 320, 82, 'fa') +
          T(180, 68, '1. Fairness   2. Deepfake Check   3. DPDP Consent', 'ta', 'middle') +
          T(180, 96, '4. Green Compute   5. Human-in-the-Loop Sign-off', 't', 'middle')
      ),
      caption: 'Complete Responsible-AI clinic checklist before real deployment.',
    },
  },
};
