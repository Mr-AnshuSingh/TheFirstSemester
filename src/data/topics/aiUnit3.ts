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

export const AI_UNIT3_TOPICS: Record<string, TopicContent> = {
  'ai:3:0': {
    explain: [
      'India’s National Strategy for Artificial Intelligence (#AIForAll by NITI Aayog) focuses AI toward inclusive economic empowerment in healthcare, agriculture, education, smart mobility, and infrastructure.',
      'The IndiaAI Mission builds sovereign GPU compute, indigenous multimodal models, and high-quality Indian-language & sector datasets (`AIKosh`) so startups and universities innovate without foreign lock-in (TSO 4a).',
    ],
    definition:
      'India’s #AIForAll strategy and IndiaAI Mission expand sovereign AI compute, public non-personal datasets, and translational research focused on inclusive national challenges.',
    steps: [
      'State #AIForAll guiding principle: AI for social inclusion and growth.',
      'Highlight sovereign GPU compute and indigenous public datasets under IndiaAI Mission.',
    ],
    examAnswer: [
      'Explain the core pillars of NITI Aayog #AIForAll and the IndiaAI Mission (sovereign compute + Indian datasets + Centres of Excellence).',
    ],
    slip: 'Describing IndiaAI solely as software regulation without mentioning sovereign compute and open datasets.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'INDIA AI STRATEGY & MISSION', 'ta') +
          R(20, 42, 100, 72, 'fa') +
          T(70, 72, 'Sovereign Compute', 'ta', 'middle') +
          R(130, 42, 100, 72) +
          T(180, 72, 'AIKosh Datasets', 'ta', 'middle') +
          R(240, 42, 100, 72, 'fa') +
          T(290, 72, '#AIForAll Sectors', 'ta', 'middle')
      ),
      caption: 'National AI strategy uniting sovereign infrastructure with public impact.',
    },
  },
  'ai:3:1': {
    explain: [
      'Hundreds of millions of Indians speak regional languages rather than English. Project Bhashini (and open research initiatives like AI4Bharat) builds speech-to-text, text-to-text translation, and text-to-speech across 22+ scheduled Indian languages so farmers, students, and citizens access digital services by voice (TSO 4b).',
    ],
    definition:
      'Project Bhashini is India’s open AI-led language translation platform delivering multilingual speech recognition and translation to bridge the digital divide.',
    steps: [
      'Voice input in regional dialect → ASR converts speech to text.',
      'Translation + TTS responds naturally in citizen’s local language.',
    ],
    examAnswer: [
      'Explain Project Bhashini’s speech-to-speech pipeline (ASR → Translation → TTS) and how it narrows India’s digital divide.',
    ],
    slip: 'Treating Bhashini as plain text-only dictionary lookup instead of voice-enabled AI pipelines.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'PROJECT BHASHINI PIPELINE', 'ta') +
          R(14, 48, 92, 56) +
          T(60, 76, 'Regional Voice', 't', 'middle') +
          LA(106, 76, 128, 76, 'a') +
          R(130, 48, 100, 56, 'fa') +
          T(180, 76, 'ASR + Translate', 'ta', 'middle') +
          LA(230, 76, 252, 76, 'a') +
          R(254, 48, 92, 56) +
          T(300, 76, 'Citizen Service', 't', 'middle')
      ),
      caption: 'Voice-first vernacular AI unlocking digital services.',
    },
  },
  'ai:3:2': {
    explain: [
      'The Unified Payments Interface (UPI) processes billions of real-time transactions monthly. AI risk engines score device changes, odd velocity bursts, and mule-account patterns in milliseconds to halt scams before money clears (TSO 4c).',
    ],
    definition:
      'AI strengthens UPI Digital Public Infrastructure through millisecond anomaly scoring and graph fraud detection while preserving low-latency payments.',
    steps: [
      'Extract real-time features: amount, merchant risk, device/SIM swap, velocity.',
      'Flag high-risk attempts for step-up OTP confirmation or freeze.',
    ],
    examAnswer: [
      'Analyze UPI fraud detection across Data signals, Supervised/Anomaly task, Speed benefit, and False-Positive merchant risk.',
    ],
    slip: 'Blocking legitimate merchant payments aggressively without fast appeal or verification.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'AI IN DPI: UPI FRAUD SHIELD', 'ta') +
          R(18, 44, 145, 70) +
          T(90, 72, 'UPI Txn Telemetry', 't', 'middle') +
          LA(163, 79, 195, 79, 'a') +
          R(195, 44, 145, 70, 'fa') +
          T(267, 72, 'ms Anomaly Risk Score', 'ta', 'middle')
      ),
      caption: 'Millisecond anomaly scoring protects real-time DPI payments.',
    },
  },
  'ai:3:3': {
    explain: [
      'AgriStack combines farmer digital IDs, geo-referenced crop registries, satellite imagery, and weather telemetry so AI delivers personalized sowing, pest warning, and fertilizer advisories right on a farmer’s phone (TSO 4c).',
    ],
    definition:
      'AgriStack integrates unified farm registries with satellite, weather, and soil signals so AI provides precision agricultural advisories at scale.',
    steps: [
      'Combine parcel boundaries, weather alerts, and crop photo inspection.',
      'Deliver actionable localized voice advisories via Bhashini.',
    ],
    examAnswer: [
      'Map AgriStack cleanly using the 5-column Case Template (Problem, Data, AI Task, Benefit, Risk).',
    ],
    slip: 'Ignoring field connectivity and vernacular accessibility when designing rural agri-AI.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'AGRISTACK SMART ADVISORY', 'ta') +
          R(20, 44, 150, 70) +
          T(95, 72, 'Satellite + Soil + Weather', 't', 'middle') +
          LA(170, 79, 200, 79, 'a') +
          R(200, 44, 140, 70, 'fa') +
          T(270, 72, 'Targeted Crop Alert', 'ta', 'middle')
      ),
      caption: 'Fusing farm registry and satellite data for targeted advisories.',
    },
  },
  'ai:3:4': {
    explain: [
      'Ayushman Bharat Digital Mission (ABDM) connects portable citizen health IDs and clinical histories safely (with patient consent), enabling AI triage, radiology prioritization, and decision support in rural primary health centres (TSO 4c).',
    ],
    definition:
      'ABDM enables interoperable consent-based health records across hospitals, powering AI diagnostic triage and structured public-health monitoring.',
    steps: [
      'Consent-linked ABHA record summarizes allergies and past scans.',
      'AI flags urgent chest X-ray or TB screening cases for faster doctor review.',
    ],
    examAnswer: [
      'Analyze ABDM healthcare AI via the 5-column Case Template including patient consent & diagnostic mis-triage risk.',
    ],
    slip: 'Treating AI triage scores as autonomous prescriptions without qualified doctor oversight.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'ABDM CLINICAL TRIAGE FLOW', 'ta') +
          R(20, 44, 145, 70) +
          T(92, 72, 'Consented ABHA + Scan', 't', 'middle') +
          LA(165, 79, 198, 79, 'a') +
          R(198, 44, 142, 70, 'fa') +
          T(269, 72, 'Priority Doctor Review', 'ta', 'middle')
      ),
      caption: 'Doctor-in-the-loop clinical triage atop ABDM.',
    },
  },
  'ai:3:5': {
    explain: [
      'Instead of memorizing scattered tech buzzwords, every engineering discipline analyzes any AI proposal through one 5-column Case Template (TSO 4e):',
      'Problem (clear goal) | Data (real inputs) | AI Task Type (Classification / Regression / Clustering / Generation) | Benefit (time/cost/safety gain) | Risk (bias / false negative / privacy).',
    ],
    definition:
      'The Common AI Case Template evaluates every domain application across five structured axes: Problem, Data, AI Task Type, Measurable Benefit, and Operational Risk.',
    formula: '\\text{Case} = [\\text{Problem} \\mid \\text{Data} \\mid \\text{AI Task} \\mid \\text{Benefit} \\mid \\text{Risk}]',
    steps: [
      'Fill Problem + Data first (no magical "all data").',
      'Specify exact Task Type and pair Benefit honestly with concrete Risk.',
    ],
    examAnswer: [
      'Draw and apply all 5 columns of the Common Case Template to one engineering branch scenario.',
    ],
    slip: 'Omitting the Risk column or leaving Data vague ("use AI data").',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, '5-COLUMN CASE TEMPLATE', 'ta') +
          R(10, 46, 62, 62) +
          T(41, 77, 'Problem', 't', 'middle') +
          R(78, 46, 62, 62) +
          T(109, 77, 'Data', 't', 'middle') +
          R(146, 46, 68, 62, 'fa') +
          T(180, 77, 'AI Task', 'ta', 'middle') +
          R(220, 46, 62, 62) +
          T(251, 77, 'Benefit', 't', 'middle') +
          R(288, 46, 62, 62, 'fa') +
          T(319, 77, 'Risk', 'ta', 'middle')
      ),
      caption: 'Unified analytical lens across all engineering branches.',
    },
  },
  'ai:3:6': {
    explain: [
      'In Manufacturing, camera vision spots weld porosity and vibration telemetry drives predictive maintenance before bearings fail. In Civil Engineering, drone photos + accelerometer streams track bridge crack growth and basin rainfall predicts flash floods (TSO 4d).',
    ],
    definition:
      'Industrial AI cases pair sensor streams with domain physics: computer vision for manufacturing QC, predictive vibration maintenance, civil structural health monitoring (SHM), and flood forecasting.',
    steps: [
      'Manufacturing: camera/vibration telemetry → defect classification & maintenance alert.',
      'Civil: gauge/rainfall history → crack segmentation & flood lead-time forecast.',
    ],
    examAnswer: [
      'Present one Manufacturing case and one Civil Engineering case strictly inside the 5-column Case Template.',
    ],
    slip: 'Ignoring calibration and lighting variations on factory shop floors or river gauges.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'MANUFACTURING & CIVIL AI CASES', 'ta') +
          R(18, 42, 152, 80, 'fa') +
          T(94, 68, 'Manufacturing QC', 'ta', 'middle') +
          T(94, 92, 'Vision + Bearing Vibration', 't', 'middle') +
          R(190, 42, 152, 80) +
          T(266, 68, 'Civil SHM & Flood', 'ta', 'middle') +
          T(266, 92, 'Cracks + River Gauge Forecast', 't', 'middle')
      ),
      caption: 'Sensor-backed AI across production lines and infrastructure.',
    },
  },
  'ai:3:7': {
    explain: [
      'Across Electrical grids, time-series forecasting balances solar/wind load peaks. In Chemical engineering, models screen safer battery electrolytes; in Healthcare & Finance, anomaly models catch credit fraud and accelerate screening (TSO 4d–4e).',
    ],
    definition:
      'Smart-grid load forecasting (Electrical), candidate material screening (Chemical), and risk/diagnostic decision support (Finance & Healthcare) extend empirical ML across core branches.',
    steps: [
      'Electrical: hourly weather + load curve → Regression forecast.',
      'Chemical/Finance: molecular features or transaction graph → rapid candidate/fraud screening.',
    ],
    examAnswer: [
      'Compare Electrical Smart Grid forecasting and Chemical/Finance cases cleanly using the 5-column Case Template.',
    ],
    slip: 'Treating historical financial credit patterns as unbiased ground truth.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'ELECTRICAL · CHEMICAL · FINANCE AI', 'ta') +
          R(14, 42, 104, 80) +
          T(66, 72, 'Smart Grids', 'ta', 'middle') +
          T(66, 94, 'Peak Load Reg.', 't', 'middle') +
          R(128, 42, 104, 80, 'fa') +
          T(180, 72, 'Chemical R&D', 'ta', 'middle') +
          T(180, 94, 'Molecule Screen', 't', 'middle') +
          R(242, 42, 104, 80) +
          T(294, 72, 'Health/Finance', 'ta', 'middle') +
          T(294, 94, 'Anomaly Score', 't', 'middle')
      ),
      caption: 'Multidisciplinary case thinking with zero coding prerequisites.',
    },
  },
};
