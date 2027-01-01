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

export const AI_UNIT1_TOPICS: Record<string, TopicContent> = {
  'ai:1:0': {
    explain: [
      'Machines learn in three core styles: Supervised (learning from labeled question–answer pairs), Unsupervised (finding natural groupings in unlabeled data), and Reinforcement (exploring actions through trial-and-error rewards) (TSO 2a).',
      'Think of Supervised as studying with a solved answer key, Unsupervised as sorting mixed pebbles by size/colour, and Reinforcement as learning cycling via balance feedback.',
    ],
    definition:
      'The three machine learning paradigms are Supervised Learning (labeled input–output pairs), Unsupervised Learning (unlabeled pattern discovery), and Reinforcement Learning (sequential reward-driven policy learning).',
    formula: '\\text{Supervised: } (x, y) \\quad|\\quad \\text{Unsupervised: } (x) \\quad|\\quad \\text{RL: } (s, a, r, s\')',
    steps: [
      'Check if historical answer labels exist → Supervised.',
      'Check if only raw sensor/customer logs exist → Unsupervised.',
      'Check if sequential trial-and-reward feedback drives control → Reinforcement.',
    ],
    examAnswer: [
      'Compare Supervised, Unsupervised, and Reinforcement learning using inputs, feedback mechanism, and one engineering example each.',
    ],
    slip: 'Calling Clustering a Supervised algorithm when no labels are present.',
    diagram: {
      svg: S(
        360,
        155,
        T(8, 16, 'THREE LEARNING PARADIGMS', 'ta') +
          R(14, 40, 104, 84, 'fa') +
          T(66, 66, 'Supervised', 'ta', 'middle') +
          T(66, 92, 'Labeled (X, y)', 't', 'middle') +
          R(128, 40, 104, 84) +
          T(180, 66, 'Unsupervised', 'ta', 'middle') +
          T(180, 92, 'Find Clusters', 't', 'middle') +
          R(242, 40, 104, 84) +
          T(294, 66, 'Reinforcement', 'ta', 'middle') +
          T(294, 92, 'Reward / Penalty', 't', 'middle')
      ),
      caption: 'Supervision signal separates the three ML paradigms.',
    },
  },
  'ai:1:1': {
    explain: [
      'Inside Supervised Learning, the target output type splits problems cleanly into two families (TSO 2b):',
      'Classification picks a discrete category (`Concrete Crack vs No Crack`, `Spam vs Safe`), whereas Regression predicts a continuous numeric measurement (`Tomorrow’s Peak Load in MW`, `House Price`).',
    ],
    definition:
      'Classification predicts discrete categorical class labels, whereas Regression predicts continuous numerical values along a real scale.',
    formula: '\\text{Classification: } y \\in \\{C_1, C_2, \\dots\\} \\quad|\\quad \\text{Regression: } y \\in \\mathbb{R}',
    steps: [
      'Ask: Is the answer a bucket/category name? → Classification.',
      'Ask: Is the answer a measured number with units? → Regression.',
    ],
    examAnswer: [
      'Distinguish Classification vs Regression cleanly and justify each with an engineering example.',
    ],
    slip: 'Predicting continuous voltage/temperature values with a discrete classifier without binning.',
    diagram: {
      svg: S(
        360,
        155,
        T(8, 16, 'CLASSIFICATION vs REGRESSION', 'ta') +
          R(18, 42, 148, 86, 'fa') +
          T(92, 68, 'CLASSIFICATION', 'ta', 'middle') +
          T(92, 92, 'Discrete Bucket:', 't', 'middle') +
          T(92, 108, 'Crack / Safe', 't', 'middle') +
          R(194, 42, 148, 86) +
          T(268, 68, 'REGRESSION', 'ta', 'middle') +
          T(268, 92, 'Continuous Value:', 't', 'middle') +
          T(268, 108, 'Load = 42.6 MW', 't', 'middle')
      ),
      caption: 'Discrete categories vs continuous quantities.',
    },
  },
  'ai:1:2': {
    explain: [
      'When no human has labeled the dataset beforehand, Clustering groups items that sit close together in feature measurements—such as grouping campus soil moisture zones or separating normal motor vibrations from worn-bearing signatures (TSO 2c).',
      'Engineers first plot and inspect the discovered groups physically before assigning operational maintenance labels.',
    ],
    definition:
      'Clustering is an unsupervised task that partitions unlabeled observations into natural groups based on feature similarity.',
    steps: [
      'Normalize input features so large units do not dominate distances.',
      'Group nearby points into clusters and inspect each cluster physically.',
    ],
    examAnswer: [
      'Explain Unsupervised Clustering and give two physical engineering uses (soil zoning, fault vibration clusters).',
    ],
    slip: 'Forgetting to inspect whether discovered clusters carry real physical meaning.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'UNSUPERVISED CLUSTERING', 'ta') +
          R(24, 40, 130, 80) +
          T(89, 76, 'Group A: Normal', 'ta', 'middle') +
          R(200, 40, 136, 80, 'fa') +
          T(268, 76, 'Group B: Bearing Wear', 'ta', 'middle')
      ),
      caption: 'Grouping unlabeled measurements by natural similarity.',
    },
  },
  'ai:1:3': {
    explain: [
      'Long before deep neural nets, Decision Trees mirror how engineers read troubleshooting flowcharts: test one measurable condition at a node, follow Yes or No branches cleanly, and arrive at a transparent verdict (TSO 2d).',
      'Because every path is readable step by step, supervisors can audit why a tree triggered an alert without guesswork.',
    ],
    definition:
      'A Decision Tree models multi-step decisions as a flowchart of threshold tests leading from root conditions to transparent leaf outcomes.',
    steps: [
      'Start at the root question (e.g., Temp > 85 °C?).',
      'Follow Yes/No branches through secondary checks (Vibration > Limit?) to reach an action.',
    ],
    examAnswer: [
      'Sketch a clean 2-level Decision Tree flowchart for a machine health or credit check scenario.',
    ],
    slip: 'Building deeply nested brittle trees that memorize single noisy examples.',
    diagram: {
      svg: S(
        360,
        160,
        T(8, 16, 'VISUAL DECISION TREE', 'ta') +
          R(115, 28, 130, 32, 'fa') +
          T(180, 48, 'Vibration > 5 mm/s?', 't', 'middle') +
          LA(140, 60, 90, 102, 'a') +
          LA(220, 60, 270, 102, 'a') +
          R(35, 104, 110, 34) +
          T(90, 125, 'YES → Inspect Fault', 'ta', 'middle') +
          R(215, 104, 110, 34) +
          T(270, 125, 'NO → Run Normal', 't', 'middle')
      ),
      caption: 'Transparent flowchart rules easily audited by engineers.',
    },
  },
  'ai:1:4': {
    explain: [
      'Memorizing every past exam paper word-for-word fails the moment a new number appears; understanding underlying formulas works on new problems too.',
      'Overfitting happens when a model memorizes random noise in training data instead of learning the smooth pattern, scoring high in practice yet failing on unseen test data (TSO 2e).',
    ],
    definition:
      'Generalization is accurate performance on unseen real-world data, whereas Overfitting occurs when a model memorizes training-set noise and performs poorly out-of-sample.',
    formula: '\\text{Generalization Gap} = \\text{Error}_{\\text{unseen test}} - \\text{Error}_{\\text{training}}',
    steps: [
      'Hold out a separate Test Split that the model never sees during training.',
      'Watch if training error keeps dropping while validation error rises (overfitting warning).',
    ],
    examAnswer: [
      'Contrast Memorizing (Overfitting) vs Generalizing cleanly using the Train vs Test error gap.',
    ],
    slip: 'Testing a model on the exact same dataset it was trained on and claiming 100% reliability.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'GENERALIZATION vs OVERFITTING', 'ta') +
          R(20, 42, 150, 78, 'fa') +
          T(95, 70, 'Balanced Fit', 'ta', 'middle') +
          T(95, 92, 'Works on new test data', 't', 'middle') +
          R(190, 42, 150, 78) +
          T(265, 70, 'Overfitting', 'ta', 'middle') +
          T(265, 92, 'Memorizes noise; fails field', 't', 'middle')
      ),
      caption: 'Always judge model quality on unseen test cases.',
    },
  },
  'ai:1:5': {
    explain: [
      'Too rigid a rule (Underfitting) misses the real relationship completely, whereas an overly flexible curve (Overfitting) zigzags through every random measurement glitch in training data.',
      'Engineers monitor validation error on unseen splits to select balanced model complexity that generalizes smoothly on field readings.',
    ],
    definition:
      'Model complexity must balance Underfitting (high bias, too rigid to capture pattern) against Overfitting (high variance, fitting noise).',
    steps: [
      'Underfit → add informative features or richer model capacity.',
      'Overfit → gather more diverse data, simplify model, or stop training early.',
    ],
    examAnswer: [
      'Define Underfitting vs Balanced Fit vs Overfitting and name one fix for each.',
    ],
    slip: 'Adding extra complexity to fix high validation error when overfitting is the true cause.',
    diagram: {
      svg: S(
        360,
        150,
        T(8, 16, 'UNDERFIT · BALANCED · OVERFIT', 'ta') +
          R(14, 42, 102, 74) +
          T(65, 72, 'Underfit', 'ta', 'middle') +
          T(65, 94, 'Too rigid', 't', 'middle') +
          R(129, 42, 102, 74, 'fa') +
          T(180, 72, 'Balanced', 'ta', 'middle') +
          T(180, 94, 'Generalizes', 't', 'middle') +
          R(244, 42, 102, 74) +
          T(295, 72, 'Overfit', 'ta', 'middle') +
          T(295, 94, 'Too wiggly', 't', 'middle')
      ),
      caption: 'Aim for balanced fit between underfitting and overfitting.',
    },
  },
  'ai:1:6': {
    explain: [
      'No real-world detector is error-free. An engineer distinguishes two fundamentally different mistakes (TSO 2f):',
      'A False Positive is a False Alarm (flagging a healthy bridge or genuine UPI payment as faulty); a False Negative is a Missed Danger (failing to detect an actual crack or tumor).',
    ],
    definition:
      'A False Positive (False Alarm) mistakenly triggers an alert on a safe case, while a False Negative (Missed Danger) fails to alert on an actual hazard.',
    formula: '\\text{Precision} = \\frac{TP}{TP+FP} \\quad|\\quad \\text{Recall} = \\frac{TP}{TP+FN}',
    steps: [
      'False Positive (FP): Predicted Hazard, Actually Safe → inspection cost / annoyance.',
      'False Negative (FN): Predicted Safe, Actually Hazard → safety failure / severe loss.',
    ],
    examAnswer: [
      'Define False Positive and False Negative clearly and state which dominates in safety-critical engineering.',
    ],
    slip: 'Using overall Accuracy (e.g. 99% on rare faults) when Recall on Missed Danger is near zero.',
    diagram: {
      svg: S(
        360,
        155,
        T(8, 16, 'FALSE ALARM vs MISSED DANGER', 'ta') +
          R(18, 42, 152, 82) +
          T(94, 68, 'FALSE POSITIVE', 'ta', 'middle') +
          T(94, 92, 'False Alarm (Safe flagged)', 't', 'middle') +
          R(190, 42, 152, 82, 'fa') +
          T(266, 68, 'FALSE NEGATIVE', 'ta', 'middle') +
          T(266, 92, 'Missed Danger (Fatal risk)', 't', 'middle')
      ),
      caption: 'False Negative vs False Positive carry asymmetric engineering costs.',
    },
  },
  'ai:1:7': {
    explain: [
      'Tuning an alarm cutoff always trades nuisance False Alarms against hazardous Missed Dangers. In cancer screening, bridge cracking, or railway axle monitoring, missing an actual fault carries far higher human and financial cost than checking a false alert.',
      'Engineers therefore tune alerts for high Recall first and pair them with rapid human or secondary-sensor confirmation.',
    ],
    definition:
      'Threshold tuning balances inspection cost (False Alarms) against safety severity (Missed Dangers) according to real-world consequences.',
    steps: [
      'Lower decision threshold → catches more hazards (cuts Missed Dangers) at the cost of extra checks.',
      'Pair sensitive automated alerts with quick human verification.',
    ],
    examAnswer: [
      'Justify threshold choice in a safety-critical inspection problem by comparing cost of FP vs FN.',
    ],
    slip: 'Keeping a default 0.5 probability cutoff regardless of hazard severity.',
    diagram: {
      svg: S(
        360,
        145,
        T(8, 16, 'ASYMMETRIC ENGINEERING COST', 'ta') +
          R(20, 44, 320, 72, 'fa') +
          T(180, 72, 'Lower Threshold → Fewer Missed Dangers (Higher Recall)', 'ta', 'middle') +
          T(180, 96, 'Human check clears extra False Alarms safely', 't', 'middle')
      ),
      caption: 'Always match threshold tuning to real consequence asymmetry.',
    },
  },
};
