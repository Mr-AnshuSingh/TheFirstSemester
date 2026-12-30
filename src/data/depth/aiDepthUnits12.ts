import { TopicDepth } from '@/types/syllabus';

export const AI_DEPTH_UNITS_1_2: Record<string, TopicDepth> = {
  'ai:0:0': {
    intuition:
      'Think of a chess engine or a soil-moisture irrigator as a razor-sharp specialist tool: unmatched inside its single narrow lane, completely helpless outside it. General AI (AGI)—a single mind reasoning across law, poetry, robotics, and physics equally—remains strictly a theoretical research horizon, not deployed software.',
    definition:
      'Artificial Narrow Intelligence (ANI) solves bounded, single-domain tasks via statistical or rule-based optimization, whereas Artificial General Intelligence (AGI) would match adaptable human cognition across arbitrary unfamiliar domains.',
    keyResults: [
      { formula: '$\\text{ANI} = \\text{High competence on task } T_0$', condition: 'Fails or halluncinates outside training distribution', units: '1 task scope' },
      { formula: '$\\text{AGI} \\implies \\text{Zero-shot transfer across } \\forall T$', condition: 'Hypothetical research benchmark only', units: 'general scope' },
    ],
    standardProblemTypes: [
      { pattern: 'Classify Real Systems & Debunk Myths', method: 'Identify exact input/output bounds of voice assistants, spam filters, or LLMs to show why fluency does not equal consciousness or AGI.' },
    ],
    workedExample: {
      title: 'Separating ANI Capability from AGI Myth in Chatbots',
      given: ['A generative chatbot writes clean Python code and summarizes PDFs fluently.'],
      steps: [
        'Inspect mechanism: it predicts probable next tokens over text patterns seen in training corpora.',
        'Test out-of-domain reliability: ask for newly signed local campus lab timings not in its context.',
        'Conclusion: impressive language coverage is still Narrow AI (statistical sequence modeling), lacking grounded agency or consciousness.',
      ],
      answer: 'Fluent LLM = broad ANI tool requiring human verification, not sentient AGI.',
    },
    commonMistakes: [
      { slip: 'Equating fluent grammar or fast computation with true human comprehension.', correction: 'Fluency reflects statistical sequence prediction, not grounded understanding.' },
    ],
    examAnswerSkeleton: [
      'Define Narrow AI (ANI) vs General AI (AGI) cleanly.',
      'List 4 comparison axes: task scope, transferability, data reliance, and current status.',
      'Name 2 everyday misconceptions and give engineering counter-examples.',
    ],
    checkYourself: [
      { q: 'Why did early chess world-champion software fail to read a traffic sign?', a: 'Its state evaluation was hard-scoped strictly to chess boards (ANI), with zero visual or physical transfer.' },
    ],
  },
  'ai:0:2': {
    intuition:
      'Modern AI needed three legs of a stool at the same time: oceans of real digital examples (Big Data), massive parallel chipsets originally built for video-game graphics (GPUs/TPUs), and scalable learning architectures (Algorithms). Early AI winters happened because ideas existed before data and compute caught up.',
    definition:
      'The AI Triad represents the tight interdependence of Big Data (training fuel), Parallel Compute Hardware (GPUs/TPUs executing matrix multiplies), and Optimization Algorithms (deep architectures + backprop/attention).',
    keyResults: [
      { formula: '$\\text{Modern AI Performance} \\propto \\text{Data} \\times \\text{Compute} \\times \\text{Algorithm}$', condition: 'Scaling bottleneck if any single leg stays weak', units: '3 pillars' },
    ],
    standardProblemTypes: [
      { pattern: 'Explain AI Winters vs Post-2012 Surge', method: 'Connect compute/data scarcity in 1970s–90s to ImageNet + GPU acceleration + Transformer scaling.' },
    ],
    commonMistakes: [
      { slip: 'Crediting only algorithms while ignoring GPU matrix parallelism and digitized datasets.', correction: 'Explain why neural algorithms stayed dormant until GPUs + large labeled datasets converged.' },
    ],
    examAnswerSkeleton: [
      'Draw/list the three corners of the AI Triad.',
      'State one specific role and example for Data, Compute, and Algorithms.',
      'Briefly connect to why earlier AI winters resolved.',
    ],
    checkYourself: [
      { q: 'Why do GPUs beat traditional multi-core CPUs when training neural models?', a: 'GPUs execute thousands of simple multiply-accumulate matrix operations simultaneously across data batches.' },
    ],
  },
  'ai:0:3': {
    intuition:
      'Computers cannot "look" at a leaf or "hear" a tractor engine directly. Every physical signal gets sliced and quantized into grids of integers: images become $H \\times W \\times 3$ RGB pixel matrices ($0\\text{–}255$), and sound waves become sampled amplitude lists measured thousands of times per second.',
    definition:
      'Signal digitization converts continuous optical and acoustic reality into discrete numeric arrays (pixel intensity tensors for vision; periodic amplitude samples for audio) suitable for linear algebra.',
    keyResults: [
      { formula: '$\\text{RGB Elements} = W \\times H \\times 3$', condition: '8-bit channels hold integers 0–255', units: 'elements' },
      { formula: '$\\text{Audio Samples} = f_s \\times t$', condition: 'Speech typically sampled at 16 kHz', units: 'samples' },
    ],
    workedExample: {
      title: 'Computing Numeric Vector Size for Camera Frame & Voice Clip',
      given: ['Image size $128 \\times 128$ RGB; voice clip $10\\ \\text{s}$ at $16\\ \\text{kHz}$.'],
      steps: [
        'Image integers = $128 \\times 128 \\times 3 = 49{,}152$ byte values.',
        'Audio samples = $16{,}000\\ \\text{samples/s} \\times 10\\ \\text{s} = 160{,}000$ numbers.',
      ],
      answer: '$49{,}152$ pixels/channels and $160{,}000$ acoustic samples.',
    },
    standardProblemTypes: [
      { pattern: 'Pixel / Audio Tensor Sizing Numericals', method: 'Multiply spatial width × height × colour channels, or sample rate (Hz) × duration (s).' },
    ],
    commonMistakes: [
      { slip: 'Forgetting the $\\times 3$ factor on colour RGB images (grayscale uses $1$ channel, RGB uses $3$).', correction: 'Check colour vs grayscale explicitly before multiplying.' },
    ],
    examAnswerSkeleton: [
      'Explain how pixels represent brightness across R, G, B channels.',
      'Explain sampling rate ($f_s$) and quantization for audio waveforms.',
      'Compute a concrete numeric tensor size.',
    ],
    checkYourself: [
      { q: 'Why does blurry phone camera lighting disrupt vision models?', a: 'Lighting shifts change all raw pixel integers simultaneously even though physical shape stayed identical.' },
    ],
  },
  'ai:0:4': {
    intuition:
      'Language models do not read whole English words or understand grammar intuitively; a tokenizer chops text into frequent sub-word pieces and maps each chunk to an integer ID—like `"un" + "believ" + "able"` -> `[412, 8810, 945]`. Reasoning happens entirely by vector math over those token IDs.',
    definition:
      'Tokenization segments raw text strings into discrete sub-word, word, or character units mapped to numeric vocabulary IDs and embedding vectors for transformer processing.',
    keyResults: [
      { formula: '$\\text{Rough English Ratio: } 1\\ \\text{token} \\approx 0.75\\ \\text{words}$', condition: 'Indic scripts often need 2–4× more tokens per sentence if tokenizer is English-skewed', units: 'tokens' },
    ],
    standardProblemTypes: [
      { pattern: 'Token Count Estimation & Multilingual Cost Analysis', method: 'Convert word budgets into tokens ($\\times 4/3$) to verify prompt fitting inside context windows.' },
    ],
    commonMistakes: [
      { slip: 'Assuming 1 word always equals 1 token across English, code, and Hindi.', correction: 'Compound words, code punctuation, and non-Latin scripts split into multiple sub-word tokens.' },
    ],
    examAnswerSkeleton: [
      'Define tokenization and why sub-word vocabularies balance unknown words vs sequence length.',
      'Show a word-to-token-ID mapping trace.',
      'Note token impacts on context limits and Indian language compute fairness.',
    ],
    checkYourself: [
      { q: 'Why do English-heavy tokenizers cost more latency on rural Devanagari voice transcripts?', a: 'Infrequent Indic character sequences fragment into many tiny tokens, filling context windows faster.' },
    ],
  },
  'ai:0:5': {
    intuition:
      'Training the neural network occupies barely 15% of an engineering AI project. Real projects succeed or fail at the start (framing the right target and collecting clean unbiased data) and at the end (monitoring real-world drift after deployment).',
    definition:
      'The AI Project Lifecycle is the iterative loop: Problem Framing -> Data Collection & Cleaning -> Model Training -> Evaluation -> Deployment -> Continuous Monitoring.',
    keyResults: [
      { formula: '$\\text{Frame} \\to \\text{Data} \\to \\text{Train} \\to \\text{Evaluate} \\to \\text{Deploy} \\to \\text{Monitor}$', condition: 'Feedback loop triggers retraining on drift', units: '6 stages' },
    ],
    standardProblemTypes: [
      { pattern: 'Diagnose Where an AI Project Failed', method: 'Trace failure backward: missing consent/wrong metric (Framing), noisy/skewed logs (Data), or seasonal real-world shift (Monitoring).' },
    ],
    commonMistakes: [
      { slip: 'Treating model training as the end of the engineering lifecycle.', correction: 'Deployment exposes live edge cases and data drift requiring continuous monitoring.' },
    ],
    examAnswerSkeleton: [
      'Draw the 6-stage lifecycle diagram cleanly.',
      'Explain each stage in 1 clear sentence.',
      'Highlight data preparation and post-deployment monitoring as primary failure zones.',
    ],
    checkYourself: [
      { q: 'Why is framing "predict student failure" dangerous without checking data availability first?', a: 'If critical attendance or socioeconomic context is missing or biased, even the best algorithm will fail ethically and technically.' },
    ],
  },
  'ai:0:6': {
    intuition:
      'A classifier scoring $98\\%$ on crisp studio lab photos often drops to $60\\%$ on dusty factory belts, dim mobile cameras, and unstable rural 4G links. Engineering AI means designing for latency, noise, privacy, and hardware limits—not lab accuracy screenshots.',
    definition:
      'Deployment constraints encompass latency budgets, noisy real-world inputs, hardware footprint (RAM/battery), dataset shift, and fallback human overrides outside controlled lab environments.',
    keyResults: [
      { formula: '$\\text{Production Readiness} = \\text{Accuracy} \\land \\text{Latency} \\land \\text{Robustness} \\land \\text{Fallback}$', condition: 'All four required for safe field rollout', units: 'criteria' },
    ],
    standardProblemTypes: [
      { pattern: 'Lab Demo vs Field Engineering Audit', method: 'Identify lighting/sensor noise, offline edge needs, and confidence-threshold escalation paths.' },
    ],
    commonMistakes: [
      { slip: 'Assuming test-set accuracy stays constant once shipped into outdoor engineering conditions.', correction: 'Always design confidence fallbacks and calibration under field noise.' },
    ],
    examAnswerSkeleton: [
      'Contrast 3 clean lab assumptions against real field constraints.',
      'Recommend confidence thresholding and human-in-the-loop fallback.',
    ],
    checkYourself: [
      { q: 'What happens if an offline village clinic diagnostic tool depends on heavy cloud GPUs during a network outage?', a: 'It stalls completely unless lightweight compressed edge inference runs locally.' },
    ],
  },
  'ai:1:0': {
    intuition:
      'Three intuitive ways to learn mirror real classrooms: Supervised learning learns from a solved answer key $(X, y)$; Unsupervised learning sorts unlabelled items purely by similarity; Reinforcement learning trains through trial-and-error points/penalties like learning to balance a bicycle.',
    definition:
      'The three core ML paradigms differ by supervision signal: labeled targets (Supervised), unlabelled structure discovery (Unsupervised), and sequential environment reward maximization (Reinforcement).',
    keyResults: [
      { formula: '$\\text{Supervised: } (X,y) \\quad \\mid \\quad \\text{Unsupervised: } (X) \\quad \\mid \\quad \\text{RL: } (s, a, r, s\')$', condition: 'Choice driven strictly by available signal', units: '3 paradigms' },
    ],
    standardProblemTypes: [
      { pattern: 'Select Paradigm for Engineering Scenario', method: 'Check whether historical labels exist (Supervised), clusters must emerge raw (Unsupervised), or sequential control rewards govern behavior (RL).' },
    ],
    commonMistakes: [
      { slip: 'Applying Supervised classification when zero labeled examples exist, or Reinforcement Learning to static tabular forecasting.', correction: 'Match the feedback signal directly to problem structure.' },
    ],
    examAnswerSkeleton: [
      'Build a 3-row table comparing Input Signal, Goal, and Concrete Example.',
      'Justify one practical engineering use case per paradigm.',
    ],
    checkYourself: [
      { q: 'Which paradigm fits grouping 50,000 residential electricity consumers by hourly load shape without pre-tagged categories?', a: 'Unsupervised learning (clustering).' },
    ],
  },
  'ai:1:1': {
    intuition:
      'Both use labeled history, so compare the output question: does the answer pick from named buckets ("Pass/Fail", "Spam/Ham", "Rust/Clean" = Classification) or predict a continuous sliding measurement ("Temperature $34.2\\ ^\\circ\\text{C}$", "Voltage $228.5\\ \\text{V}$" = Regression)?',
    definition:
      'Classification maps input features into discrete categorical classes, whereas Regression predicts continuous real-valued numeric quantities.',
    keyResults: [
      { formula: '$\\text{Classification: } \\hat{y} \\in \\{C_1, C_2, \\dots, C_k\\}$', condition: 'Evaluated via Accuracy, Precision, Recall, F1', units: 'class label' },
      { formula: '$\\text{Regression: } \\hat{y} \\in \\mathbb{R}$', condition: 'Evaluated via MAE, MSE, RMSE', units: 'numeric value' },
    ],
    standardProblemTypes: [
      { pattern: 'Differentiate Classification vs Regression', method: 'Examine target units: discrete buckets vs continuous physical units.' },
    ],
    commonMistakes: [
      { slip: 'Labeling binary Yes/No prediction ("Will transformer overheat?") as regression just because logistic output outputs probabilities.', correction: 'Final discrete category decision is Classification.' },
    ],
    examAnswerSkeleton: [
      'Compare output domain, loss intuition, and evaluation metrics.',
      'Provide 2 concrete engineering examples of each.',
    ],
    checkYourself: [
      { q: 'Predicting crop yield in tonnes/hectare is Classification or Regression?', a: 'Regression — output is a continuous scalar tonnage.' },
    ],
  },
  'ai:1:2': {
    intuition:
      'Imagine dumping mixed resistors, bolts, and LEDs onto a table without labels and grouping similar shapes together. Unsupervised clustering (like k-means) moves $k$ group centres iteratively to the middle of their nearest points until cluster assignments settle.',
    definition:
      'Clustering partitions unlabelled data points into coherent groups sharing high intra-cluster similarity and clear inter-cluster separation without predefined class labels.',
    keyResults: [
      { formula: '$\\text{Assign: } c_i = \\arg\\min_j \\|x_i - \\mu_j\\|^2 \\quad \\text{Update: } \\mu_j = \\text{mean}(S_j)$', condition: 'Repeat until centroids stabilize ($k$-means)', units: 'centroids' },
    ],
    workedExample: {
      title: '1-D k-Means Clustering Step-by-Step',
      given: ['Points $\\{2, 4, 10, 12\\}$, $k = 2$, initial centres $\\mu_1 = 3, \\mu_2 = 9$.'],
      steps: [
        'Distances assign $\\{2, 4\\}$ nearer to $3$, and $\\{10, 12\\}$ nearer to $9$.',
        'Update means: $\\mu_1\' = (2+4)/2 = 3.0$, $\\mu_2\' = (10+12)/2 = 11.0$.',
        'Re-assigning points leaves clusters $\\{2, 4\\}$ and $\\{10, 12\\}$ unchanged -> converged!',
      ],
      answer: 'Clusters $\\{2, 4\\}$ (centre $3$) and $\\{10, 12\\}$ (centre $11$).',
    },
    standardProblemTypes: [
      { pattern: 'Trace k-Means Assignment & Update Steps', method: 'Compute Euclidean distance to each centroid, assign groups, recompute means until identical.' },
    ],
    commonMistakes: [
      { slip: 'Forgetting to specify $k$ or stopping after only assigning without updating centroids.', correction: 'Always verify convergence via one unchanged iteration.' },
    ],
    examAnswerSkeleton: [
      'Explain unsupervised intuition with no training labels.',
      'Write the 4 k-means algorithm steps cleanly.',
      'Trace on small sample points and name 1 application (grid customer profiling).',
    ],
    checkYourself: [
      { q: 'Why does feature scaling (e.g. normalizing Salary in lakhs vs Age in years) matter before k-means?', a: 'Large numeric units dominate Euclidean distances unless normalized.' },
    ],
  },
  'ai:1:3': {
    intuition:
      'A decision tree works exactly like a doctor’s clinical checklist or Twenty Questions: ask the single sharpest yes/no question at the root first to separate cases cleanly, branching down internal nodes until pure leaf verdicts appear.',
    definition:
      'Decision trees learn hierarchical `if-else` feature splits organized from root node to leaf predictions, prized for human interpretability in rules and diagnostics.',
    keyResults: [
      { formula: '$\\text{Root} \\xrightarrow{\\text{Highest Separation Split}} \\text{Internal Tests} \\to \\text{Leaf Class}$', condition: 'Greedy top-down impurity reduction', units: 'tree depth' },
    ],
    standardProblemTypes: [
      { pattern: 'Build & Trace a Compact Rules Tree', method: 'Order conditions separating majority anomalies earliest to keep depth shallow.' },
    ],
    commonMistakes: [
      { slip: 'Growing trees maximally deep until every noisy sample gets its own leaf.', correction: 'Deep unpruned trees memorize noise (overfitting); prune depth cleanly.' },
    ],
    examAnswerSkeleton: [
      'Define root, branch, internal split node, and leaf node.',
      'Sketch a clean 3-node engineering diagnostic tree.',
      'Note interpretability advantage and deep-tree overfitting risk.',
    ],
    checkYourself: [
      { q: 'Why do loan underwriting & medical triage teams favour decision trees over opaque black-box nets?', a: 'Every rejection or flag can be audited step-by-step along explicit human-readable branch rules.' },
    ],
  },
  'ai:1:4': {
    intuition:
      'Memorizing last year’s solved test paper word-for-word gets $100\\%$ on practice and fails when numbers change in the exam hall. Generalization measures whether a model learned the real physical relationship rather than memorizing training noise.',
    definition:
      'Generalization is a model’s ability to perform accurately on previously unseen test data; overfitting occurs when excess complexity fits training quirks and noise at the expense of unseen accuracy.',
    keyResults: [
      { formula: '$\\text{Overfitting: } E_{\\text{train}} \\approx 0 \\quad \\text{but} \\quad E_{\\text{test}} \\gg E_{\\text{train}}$', condition: 'Evaluated strictly on held-out validation/test splits', units: 'error gap' },
    ],
    standardProblemTypes: [
      { pattern: 'Detect Overfitting & Recommend Fixes', method: 'Compare Train vs Test curves; fix via more diverse training data, simpler model/pruning, regularization, or early stopping.' },
    ],
    commonMistakes: [
      { slip: 'Evaluating performance strictly on the same dataset used during training.', correction: 'Hold out independent validation & test splits before training begins.' },
    ],
    examAnswerSkeleton: [
      'Define generalization vs memorization cleanly.',
      'Sketch Train vs Test error gap diagnostic.',
      'List 3 practical fixes (train/test split, simplify model, expand diverse data).',
    ],
    checkYourself: [
      { q: 'If a model has 99.5% training accuracy and 61% unseen validation accuracy, is it overfitting or underfitting?', a: 'Overfitting — large generalization gap.' },
    ],
  },
  'ai:1:5': {
    intuition:
      'Fitting a straight ruler to curved projectile motion underfits (too rigid to capture reality). Zigzagging a wiggly degree-20 polynomial through every vibrating sensor dot overfits (chases noise). Balanced complexity catches the smooth curve cleanly.',
    definition:
      'The bias–variance complexity tradeoff balances Underfitting (high bias, too simple for real signal) against Overfitting (high variance, memorizing noise) to achieve minimal unseen test error.',
    keyResults: [
      { formula: '$\\text{Underfit (Too Simple)} \\to \\text{Balanced Sweet Spot} \\to \\text{Overfit (Too Complex)}$', condition: 'U-shaped test error curve vs model complexity', units: 'error curve' },
    ],
    standardProblemTypes: [
      { pattern: 'Identify Fit Regime from Train & Test Errors', method: 'Both high error -> Underfitting; tiny train error + high test error -> Overfitting.' },
    ],
    commonMistakes: [
      { slip: 'Adding more layers when a model is already overfitting.', correction: 'Extra parameters worsen variance; simplify or regularize when train accuracy already leads test.' },
    ],
    examAnswerSkeleton: [
      'Contrast Underfitting vs Balanced Fit vs Overfitting across train and test accuracy.',
      'Provide 2 remedies for each extreme.',
    ],
    checkYourself: [
      { q: 'If both training error (38%) and test error (40%) stay badly high, which regime is this?', a: 'Underfitting — the model is too simple or missing informative features.' },
    ],
  },
  'ai:1:7': {
    intuition:
      'Engineering thresholds are economic and ethical choices, not pure math. Missing a broken railway axle ($1\\ \\text{FN}$) risks human lives, whereas an unnecessary track inspection ($1\\ \\text{FP}$) costs brief maintenance delay—so engineers skew sensitivity accordingly.',
    definition:
      'Cost-sensitive decision thresholding weighs real-world operational severity of False Positives vs False Negatives to tune classifier cutoffs in safety-critical engineering systems.',
    keyResults: [
      { formula: '$\\text{Expected Cost} = C_{FP}\\cdot FP + C_{FN}\\cdot FN$', condition: 'Safety systems minimize high-$C_{FN}$ missed failures first', units: 'cost' },
    ],
    standardProblemTypes: [
      { pattern: 'Recommend Threshold Direction from Domain Cost', method: 'When $C_{FN} \\gg C_{FP}$ (medical/bridge cracks), lower alert threshold to raise Recall; when $C_{FP}$ annoys users (spam filter blocking bank OTPs), raise precision threshold.' },
    ],
    commonMistakes: [
      { slip: 'Assuming default probability cutoff $0.50$ is optimal for imbalanced hazard systems.', correction: 'Always calibrate decision threshold using domain failure costs.' },
    ],
    examAnswerSkeleton: [
      'Compare medical/structural screening vs spam-blocking cost asymmetries.',
      'Show how shifting threshold trades Precision against Recall.',
    ],
    checkYourself: [
      { q: 'Should an email spam filter minimize FP (blocking genuine exam admit cards) or FN (letting 1 ad through)?', a: 'Minimize FP — losing a critical legitimate email hurts far more than deleting an occasional ad.' },
    ],
  },
};
