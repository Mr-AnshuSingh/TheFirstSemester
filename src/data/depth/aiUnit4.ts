import { TopicDepth } from '@/types/syllabus';

export const AI_UNIT4_DEPTH: Record<string, TopicDepth> = {
  'ai:4:0': {
    intuition:
      'Rather than writing rigid `if-else` rules by hand, Machine Learning discovers patterns straight from experience along three distinct paths: **Supervised** learns like a student studying solved answer keys (`x -> y` labels); **Unsupervised** acts like a librarian sorting unlabeled books purely by similarity clusters; **Reinforcement Learning** trains like a game player exploring trial actions to maximize long-term cumulative rewards!',
    definition:
      'Machine Learning partitions into **Supervised** learning (labeled pairs minimizing loss), **Unsupervised** learning (discovering latent clusters/structures from unlabeled inputs), and **Reinforcement Learning** (sequential decision policy maximizing discounted reward $G_t$).',
    keyResults: [
      {
        formula: '$$\\text{Supervised: } \\min_\\theta \\sum_i L(f_\\theta(x_i), y_i); \\qquad \\text{RL Return: } G_t = \\sum_{k=0}^{\\infty} \\gamma^k R_{t+k+1} \\quad (0 \\le \\gamma < 1)$$',
        condition: 'Avoid **Overfitting** (memorizing training noise, tiny train error / terrible test error) vs **Underfitting** via proper **Train–Validation–Test** split!',
        units: 'Loss $L$, discount factor $\\gamma \\in [0, 1)$',
      },
    ],
    derivation: [
      'Supervised algorithms split cleanly by output domain: **Classification** predicts discrete classes (`spam/ham`, `crack/safe`), while **Regression** predicts continuous numbers (`kW load, house price`).',
      'Always evaluate generalization strictly on **unseen Test data** after tuning hyperparameters on **Validation**—evaluating on Training data hides memorization overfitting completely.',
      'In RL, discount $\\gamma$ weighs immediate rewards vs future stability: $G_t = R_{t+1} + \\gamma G_{t+1}$ yields Bellman’s optimal Q-value recursion.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping engineering tasks cleanly across Supervised, Unsupervised, and RL + Overfitting diagnosis',
        method: 'Labeled historical records $\\to$ Supervised; raw unlabeled grouping $\\to$ Unsupervised; sequential robot control/gaming with delayed penalties $\\to$ RL; compare **False Alarm (FP)** vs **Missed Danger (FN)** error cost!',
      },
    ],
    workedExample: {
      title: 'Computing discounted Reinforcement Learning return G_0 across four sequential steps',
      given: [
        'Autonomous drone earns sequential rewards $R_1 = +10, R_2 = -4, R_3 = +20, R_4 = +40$ before episode termination',
        'Temporal discount factor $\\gamma = 0.50$',
      ],
      steps: [
        'Discounted return series: $G_0 = R_1 + \\gamma R_2 + \\gamma^2 R_3 + \\gamma^3 R_4$.',
        'Evaluate power weights: $1, \\ 0.50, \\ 0.25, \\ 0.125$.',
        'Compute weighted sum: $G_0 = 10 + 0.5(-4) + 0.25(20) + 0.125(40) = 10 - 2 + 5 + 5 = +18.0$.',
      ],
      answer: 'Total discounted cumulative episode return from step zero is $G_0 = +18.0$.',
    },
    commonMistakes: [
      {
        slip: 'Tuning model complexity iteratively directly on the held-out Test split.',
        correction: 'Touching Test scores during tuning leaks Test info into choices—ALWAYS reserve Test strictly untouched for final one-time verification while tuning on Validation!',
      },
      {
        slip: 'Treating **False Positives** and **False Negatives** as equally costly in safety systems.',
        correction: 'A **False Alarm (FP)** on a structural crack sensor triggers one extra inspection check, whereas a **Missed Danger (FN)** lets a bridge collapse!',
      },
    ],
    examAnswerSkeleton: [
      'Compare Supervised, Unsupervised, Semi-supervised, and Reinforcement Learning across inputs, supervision signal, and algorithms.',
      'Explain **Train / Validation / Test split**, **Overfitting (Memorizing)** vs **Underfitting (High Bias)** curves.',
      'Highlight **False Alarm (FP) vs Missed Danger (FN)** asymmetric engineering trade-off.',
    ],
    checkYourself: [
      {
        q: 'If a model hits $99.8\\%$ training accuracy yet plunges to $62\\%$ validation accuracy, what went wrong?',
        a: 'Severe **Overfitting**—excessive model capacity memorized random training quirks rather than generalizable underlying relationships.',
      },
      {
        q: 'In RL, what happens if $\\gamma = 0$ vs $\\gamma \\to 1$?',
        a: '$\\gamma = 0$ creates a purely short-sighted agent maximizing only the next immediate tick $R_{t+1}$; $\\gamma \\to 1$ values long-horizon strategic payoffs far ahead.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 2 & Unit 5A (TSO 2f, 5a, 5b) — Bias, Trade-offs & Synthetic Media',
      summary:
        '- **Engineering Mistakes (TSO 2f):** False Alarms (Type I / False Positive) waste operational time, whereas Missed Dangers (Type II / False Negative) threaten catastrophic failure.\n- **Algorithmic Bias (TSO 5a):** Historical datasets perpetuate societal prejudices—such as under-representing regional Indian dialects in voice AI or encoding region/gender proxies in credit/hiring—requiring diverse audits and fairness constraints.\n- **Synthetic Media Threats (TSO 5b):** Deepfakes and voice cloning enable fraud and misinformation; counter via provenance checking, reverse image search, multi-channel verification, and reporting immediately via **Helpline `1930`** or **`cybercrime.gov.in`**.',
    },
  },

  'ai:4:1': {
    intuition:
      'Think of three intuitive supervised engines: **Linear Regression** fits the cleanest straight trendline minimizing squared vertical mistakes; **$k$-Nearest Neighbors ($k$-NN)** votes strictly by asking the $k$ closest already-labeled neighbors without heavy training upfront; and **Decision Trees (ID3)** act like a sharp game of 20 Questions—splitting data greedily at each step on whichever feature drops impurity (**Entropy**) fastest by highest **Information Gain**!',
    definition:
      'Core supervised predictors span **Linear Regression** ($\\hat{y} = w^T x + b$ minimizing MSE), instance-based **$k$-NN** voting, and greedy **Decision Trees** selecting top **Information Gain** splits.',
    keyResults: [
      {
        formula: '$$H(S) = -\\sum_{i=1}^c p_i\\log_2 p_i, \\qquad \\text{IG}(S, A) = H(S) - \\sum_{v\\in\\text{Values}(A)}\\frac{|S_v|}{|S|}H(S_v)$$',
        condition: 'Entropy bounds $0 \\le H \\le 1$ bit (for $c=2$ classes); pure single-class subset holds $H = 0$, $50/50$ balanced confusion maximizes $H = 1.0$.',
        units: 'Entropy & Information Gain in **bits**',
      },
    ],
    derivation: [
      'Ordinary Least Squares Linear Regression sets derivative of $\\text{MSE} = \\frac{1}{n}\\sum(y_i - (mx_i + c))^2$ zero, giving exact slope $m = \\frac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum(x_i - \\bar{x})^2}$.',
      'Non-parametric $k$-NN stores labeled training coordinates directly (lazy learning), needs explicit feature scaling (**normalization!**) so large scales (`Income`) never drown small scales (`Age`), and uses odd $k$ on binary targets to skip tie-breaks.',
      'ID3 builds Decision Trees recursively top-down by choosing attribute $A$ maximizing reduction in Shannon Entropy $\\text{IG}(S, A)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing Dataset Entropy $H(S)$ & Decision Tree Information Gain splits',
        method: 'Count total positive/negative labels cleanly first for parent $H(S)$, compute entropy per branch child $S_v$ using fraction weights $|S_v|/|S|$, subtract weighted sum from $H(S)$!',
      },
    ],
    workedExample: {
      title: 'Computing Shannon Entropy and Decision Tree Information Gain for an attribute split',
      given: [
        'Training set $S$ with $8$ structural sensors: $4$ `Cracked (+)` and $4$ `Safe (-)`',
        'Candidate test attribute `Moisture` splits $S$ evenly into `High` ($4$ samples: $3+, 1-$) and `Low` ($4$ samples: $1+, 3-$)',
      ],
      steps: [
        'Parent entropy ($4/8 = 0.50, 4/8 = 0.50$): $H(S) = -0.5\\log_2(0.5) - 0.5\\log_2(0.5) = 1.000\\text{ bit}$.',
        'Left child entropy (`High`: $3/4 = 0.75, 1/4 = 0.25$): $H(S_{\\text{High}}) = -0.75\\log_2(0.75) - 0.25\\log_2(0.25) = 0.75(0.4150) + 0.25(2.000) \\approx 0.8113\\text{ bits}$.',
        'Right child entropy (`Low`: symmetric $1/4, 3/4$): $H(S_{\\text{Low}}) = 0.8113\\text{ bits}$.',
        'Weighted Information Gain: $\\text{IG}(S, \\text{Moisture}) = 1.000 - [\\frac{4}{8}(0.8113) + \\frac{4}{8}(0.8113)] = 1.000 - 0.8113 = 0.1887\\text{ bits}$.',
      ],
      answer: 'Parent $H(S) = 1.00\\text{ bit}$, child entropies $0.8113\\text{ bits}$, giving Information Gain $0.1887\\text{ bits}$.',
    },
    commonMistakes: [
      {
        slip: 'Applying **$k$-NN** directly onto raw unscaled mixed features (`Temperature 20–40 C` alongside `Salary 20,000–200,000`).',
        correction: 'Euclidean distance gets completely dominated by huge numeric ranges—always standardize (`Z-score` or `Min-Max [0,1]`) before $k$-NN!',
      },
      {
        slip: 'Using natural log $\\ln$ instead of base-2 $\\log_2$ when scoring bit-valued Information Gain.',
        correction: 'Notice $\\log_2(p) = \\ln(p)/\\ln(2)$; remember exact $H(0.5, 0.5) = 1.0$ bit check!',
      },
    ],
    examAnswerSkeleton: [
      'Compare Regression (Linear MSE) vs Classification ($k$-NN & Decision Trees).',
      'Highlight $k$-NN feature-scaling requirement + bias/variance tradeoff ($k=1$ overfits vs huge $k$ underfits).',
      'Write Entropy $H(S)$ & Information Gain formulas and solve a clean numeric split.',
    ],
    checkYourself: [
      {
        q: 'What happens to a Decision Tree if allowed to split endlessly until every leaf has $H = 0$?',
        a: 'Every tiny training outlier gets its own custom leaf—severe **overfitting**, cured cleanly via max-depth limits or validation **pruning**!',
      },
      {
        q: 'Why does Information Gain unfairly prefer IDs like `RollNumber` with one child per sample?',
        a: 'Splitting into $N$ pure singletons hits $H_{\\text{children}} = 0$ instantly (`IG = max`)! C4.5 fixes this by dividing by `SplitInfo` (**Gain Ratio**).',
      },
    ],
  },

  'ai:4:2': {
    intuition:
      'Think of dropping $k$ camp flags into a scattered unlabelled point field and alternating just two alternating steps (**Lloyd’s Expectation–Maximization dance**): first (**Assign**) every hiker walks to whichever camp flag sits geometrically nearest; second (**Update**) each flag shifts cleanly onto the arithmetic **center-of-mass (mean)** of hikers who picked it—converging monotonically within a few rounds until zero assignments change!',
    definition:
      '$k$-Means partitions unlabeled vector samples cleanly into $k$ disjoint clusters $S_1,\\dots,S_k$ by iteratively assigning each point to its closest centroid and recomputing centroids to minimize Within-Cluster Sum of Squares (WCSS $J$).',
    keyResults: [
      {
        formula: '$$J = \\sum_{j=1}^k \\sum_{x\\in S_j} \\|x - \\mu_j\\|^2, \\qquad \\mu_j = \\frac{1}{|S_j|}\\sum_{x\\in S_j} x$$',
        condition: 'Guarantees $J$ drops strictly monotonically to convergence (local minimum!); select optimal $k$ visually at the **Elbow Method** kink and initialize cleanly with **$k$-Means++**.',
        units: 'Euclidean distance $\\|\\cdot\\|_2$ (always normalize features first!)',
      },
    ],
    derivation: [
      'Initialize $k$ distinct candidate centroids $\\mu_1^{(0)},\\dots,\\mu_k^{(0)}$ across data space.',
      'Assignment step fixes centroids and puts each $x_i$ into minimal Euclidean-distance cluster $c_i = \\arg\\min_j \\|x_i - \\mu_j\\|^2$, dropping $J$.',
      'Update step fixes membership clusters and minimizes quadratic sum $\\sum_{x\\in S_j}\\|x - \\mu_j\\|^2$ analytically via zero gradient at exact arithmetic mean $\\mu_j = \\frac{1}{|S_j|}\\sum x$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Manual 2D $k$-Means iteration trace + WCSS $J$ calculation',
        method: 'Tabulate squared Euclidean distances $d^2 = (x - \\mu_x)^2 + (y - \\mu_y)^2$ clearly per iteration, update means carefully, and verify assignments lock identically at convergence!',
      },
    ],
    workedExample: {
      title: 'Two-iteration trace and WCSS check for k=2 clustering on 2D coordinates',
      given: [
        'Four unlabeled sensor vectors: $P_1(1,1)$, $P_2(2,1)$, $P_3(6,5)$, $P_4(7,5)$',
        'Number of clusters $k = 2$, initialized awkwardly at $\\mu_1^{(0)} = (1,1)$ and $\\mu_2^{(0)} = (2,1)$',
      ],
      steps: [
        'Iter 1 Assign (distances squared to $(1,1)$ vs $(2,1)$): $P_1 \\to C_1$ ($0 < 1$); $P_2 \\to C_2$ ($0 < 1$); $P_3 \\to C_2$ ($32 < 41$); $P_4 \\to C_2$ ($41 < 52$). Thus $C_1 = \\{P_1\\}, C_2 = \\{P_2, P_3, P_4\\}$.',
        'Iter 1 Update centroids: $\\mu_1^{(1)} = (1, 1)$; $\\mu_2^{(1)} = ((2+6+7)/3,\\ (1+5+5)/3) = (5.00, 3.67)$.',
        'Iter 2 Reassign (to $(1,1)$ vs $(5, 3.67)$): $P_2(2,1)$ sits $1^2 = 1$ from $\\mu_1$ vs $3^2 + 2.67^2 \\approx 16.1$ from $\\mu_2$, jumping cleanly back to $C_1$! So $C_1 = \\{P_1, P_2\\}, C_2 = \\{P_3, P_4\\}$.',
        'Iter 2 Update: $\\mu_1 = (1.5, 1.0)$, $\\mu_2 = (6.5, 5.0)$ — stable fixed point! Final WCSS $J = 2(0.5^2+0^2) + 2(0.5^2+0^2) = 0.5 + 0.5 = 1.00$.',
      ],
      answer: 'Converges cleanly to clusters $\\{(1,1),(2,1)\\}$ and $\\{(6,5),(7,5)\\}$ around $(1.5,1)$ and $(6.5,5)$ with WCSS $J = 1.00$.',
    },
    commonMistakes: [
      {
        slip: 'Assuming $k$-Means always recovers identical *global optimal* clusters regardless of starting seeds.',
        correction: 'Unlucky random seeds settle into bad local minima—why **multi-start restarts** and spread-out **$k$-Means++** seeding are standard!',
      },
      {
        slip: 'Applying vanilla $k$-Means to concentric rings or non-spherical moon datasets.',
        correction: 'Nearest-centroid partitions strictly carve convex Voronoi polygons; non-convex or irregular shapes need **DBSCAN** or spectral clustering.',
      },
    ],
    examAnswerSkeleton: [
      'Write objective $J$ and trace Assignment–Update alternating steps clearly.',
      'Explain **Elbow Method** ($J$ vs $k$ diminishing returns inflection) and **$k$-Means++** initialization.',
      'Discuss sensitivity to outliers and non-spherical clusters.',
    ],
    checkYourself: [
      {
        q: 'Why can’t you automatically choose $k$ simply by picking whichever $k$ minimizes WCSS $J$ absolutely?',
        a: 'Setting $k = N$ gives every data point its own zero-error cluster ($J = 0$ uselessly!), so Elbow/Silhouette balances compactness against simplicity.',
      },
      {
        q: 'How does **Hierarchical Clustering** avoid needing $k$ fixed upfront?',
        a: 'Agglomerative clustering builds an entire bottom-up **Dendrogram** merge tree so analysts can slice horizontally at any desired similarity threshold afterward.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 5A (TSO 5c–5e) — DPDP Act 2023/Rules 2025, IP Ethics & Green AI',
      summary:
        '- **DPDP Act 2023 & DPDP Rules 2025:** Grounds personal data rights in India’s constitutional privacy protection—establishing informed explicit **Consent**, individual **Data Principals** (access/correction/erasure rights), accountable **Data Fiduciaries** (purpose limitation, breach reporting, phased commencement).\n- **Professional Ethics & IP:** Enforces strict human accountability in safety-critical loops, transparent copyright/IP attribution for generated content, and engineering codes.\n- **Green AI:** Evaluates massive training/inference electricity, freshwater data-center cooling demand, and GPU hardware e-waste qualitatively toward net-zero computing.',
    },
  },

  'ai:4:3': {
    intuition:
      'Think of an **Artificial Neuron (Perceptron)** as a weighted decision scale tipping a decision lever: multiply each numeric sensor cue $x_i$ by how much you trust that clue ($w_i$), add a constant threshold bias offset $b$, and trigger activation $1$ whenever total evidence crosses zero! Whenever the neuron guesses wrong during training, nudge active weights subtly toward target $t - y$ (**Perceptron Rule**)—while multi-layer **MLPs** stack smooth sigmoid/ReLU sheets so hidden layers conquer curved non-linear boundaries like XOR!',
    definition:
      'The Perceptron computes a linear thresholded dot product $y = f(\\sum w_i x_i + b)$, adapting weights iteratively via $w_i \\leftarrow w_i + \\eta(t - y)x_i$, generalized by differentiable Multi-Layer Perceptrons trained via Backpropagation.',
    keyResults: [
      {
        formula: '$$y = f\\!\\left(\\sum_{i=1}^n w_i x_i + b\\right); \\qquad \\Delta w_i = \\eta(t - y)x_i, \\quad \\Delta b = \\eta(t - y)$$',
        condition: 'Step activation converges cleanly ONLY for **Linearly Separable** data (AND, OR, NOT)—fails cleanly on **XOR**, requiring $\\ge 1$ hidden nonlinear layer ($\\text{ReLU}/\\sigma$) + **Backpropagation** chain rule!',
        units: 'Learning rate $\\eta > 0$; error $(t - y)$',
      },
    ],
    derivation: [
      'Geometry places straight hyperplane boundary $\\mathbf{w}\\cdot\\mathbf{x} + b = 0$ splitting feature space into $+1$ vs $0$ (or $-1$) half-spaces.',
      'Mispredicting target $t=1$ as $y=0$ produces positive error $e = +1$, nudging weights parallel to $+\\eta\\mathbf{x}$ so $\\mathbf{w}_{\\text{new}}\\cdot\\mathbf{x} = \\mathbf{w}\\cdot\\mathbf{x} + \\eta\\|\\mathbf{x}\\|^2$ climbs toward threshold!',
      'Stacking hidden non-linear layers removes linear separation blindness (XOR uses `AND(OR(x1,x2), NAND(x1,x2))`), trained cleanly by gradient descent $\\nabla_w L$ via Backpropagation.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Single Perceptron manual weight update & linear separability check',
        method: 'Evaluate net sum $z = \\sum w_i x_i + b$ FIRST carefully (watch step boundary `z >= 0 -> 1`), compute $e = t - y$, update ALL $w_i$ and $b$, then re-verify updated output!',
      },
    ],
    workedExample: {
      title: 'Step-by-step Perceptron weight and bias correction on misclassified input',
      given: [
        'Binary step perceptron ($y = 1$ if $z \\ge 0$ else $0$) with $w_1 = 0.2, w_2 = -0.3, b = +0.1$, learning rate $\\eta = 0.5$',
        'Training sample $(x_1, x_2) = (1, 1)$ with true target label $t = 0$',
      ],
      steps: [
        'Compute weighted net activation: $z = (0.2)(1) + (-0.3)(1) + 0.1 = 0.0$.',
        'Apply threshold rule ($0.0 \\ge 0$): prediction $y = 1$. Since target $t = 0$, error $e = t - y = 0 - 1 = -1$.',
        'Update parameters ($\\Delta p = \\eta \\cdot e \\cdot x$): $w_1^{\\text{new}} = 0.2 + 0.5(-1)(1) = -0.3$; $w_2^{\\text{new}} = -0.3 + 0.5(-1)(1) = -0.8$; $b^{\\text{new}} = 0.1 + 0.5(-1) = -0.4$.',
        'Verify immediate post-update output on $(1,1)$: $z_{\\text{new}} = -0.3 - 0.8 - 0.4 = -1.5 < 0 \\implies y_{\\text{new}} = 0 = t$ (fixed cleanly!).',
      ],
      answer: 'Updated parameters $w_1 = -0.3, w_2 = -0.8, b = -0.4$, yielding exact corrected prediction $y = 0$.',
    },
    commonMistakes: [
      {
        slip: 'Trying to train a single-layer Perceptron without hidden units to solve **XOR**.',
        correction: 'Minsky & Papert proved NO single straight line separates XOR points `(0,1),(1,0)` from `(0,0),(1,1)`—hidden non-linear activation is mandatory!',
      },
      {
        slip: 'Stacking ten hidden layers using purely **linear** identity activations $f(z) = z$.',
        correction: 'A product of linear matrices collapses algebraically back into ONE single-layer linear boundary—non-linear activations (**ReLU / Sigmoid / Tanh**) unlock deep universal representation!',
      },
    ],
    examAnswerSkeleton: [
      'Draw McCulloch–Pitts / Perceptron diagram labeling inputs, weights, bias $b$, summing node, and activation $f(z)$.',
      'Show XOR linear inseparability visually vs MLP hidden-layer rescue.',
      'Explain **ReLU vs Sigmoid** vanishing-gradient benefit and Backpropagation gradient flow.',
    ],
    checkYourself: [
      {
        q: 'Why did deep neural networks switch predominantly from **Sigmoid** hidden units to **ReLU** ($\\max(0, z)$)?',
        a: 'Sigmoid slopes flatten near $0$ at extremes, shrinking multiplied backprop gradients to near zero (**vanishing gradient**), whereas ReLU maintains clean constant slope $1$ for all positive signals!',
      },
      {
        q: 'What controls how aggressively each weight step jumps during training?',
        a: 'Learning rate $\\eta$: too large overshoots minimum and diverges wildly; too small crawls slowly through epochs.',
      },
    ],
  },

  'ai:4:4': {
    intuition:
      'Teaching computers to extract intent from messy human sentences runs cleanly through a lexical pipeline: split paragraphs into **Tokens**, strip noisy filler **Stopwords** (`the, is, a`), normalize tense back to roots (**Stemming vs dictionary Lemmatization**), convert text into weighted numerical vectors via **TF-IDF** (celebrating words frequent inside *this* document yet rare across the entire library!), and model contextual meaning with modern **Transformers**.',
    definition:
      'Natural Language Processing (NLP) parses raw text through tokenization, morphological normalization, syntactic POS/NER tagging, statistical **Bag-of-Words / TF-IDF**, and semantic word embeddings / attention networks.',
    keyResults: [
      {
        formula: '$$\\text{TF-IDF}(t, d, D) = \\text{TF}(t, d) \\times \\log\\!\\left(\\frac{|D|}{1 + |\\{d\'\\in D : t\\in d\'\\}|}\\right)$$',
        condition: 'Assigns highest importance to terms peaking locally inside target doc $d$ while staying scarce across corpus $D$ ($+1$ guards zero division).',
        units: 'Non-negative scalar feature weight',
      },
    ],
    derivation: [
      'Classical NLP pipeline runs sequentially: Segmentation/Tokenization $\\to$ Lowercasing & Stopword Removal $\\to$ Lemmatization (`better -> good`) $\\to$ POS Tagging & Named Entity Recognition (NER) $\\to$ Vectorization.',
      'Plain Bag-of-Words counts every occurrence equally, rewarding noisy universal words; multiplying Term Frequency by Inverse Document Frequency suppresses generic corpus words cleanly.',
      'Modern dense Word2Vec / Transformer self-attention maps meanings into geometric space (`King - Man + Woman ≈ Queen`) resolving polysemy in context.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing TF, IDF, and TF-IDF + contrasting Stemming vs Lemmatization',
        method: 'Verify log base ($\\log_{10}$ vs $\\ln$) stated in prompt, compute $\\text{TF} = \\text{count}(t,d)/\\text{len}(d)$ first, then multiply by $\\text{IDF}$; note Porter Stemmer chops blindly (`studies -> studi`) whereas Lemmatizer checks grammar (`studies -> study`).',
      },
    ],
    workedExample: {
      title: 'Computing TF-IDF weight to rank domain keyword relevance across 1000 documents',
      given: [
        'Target technical note $d$ contains $100$ words total, featuring keyword `"substation"` $3$ times',
        'Entire engineering corpus holds $|D| = 1000$ articles; `"substation"` appears across $99$ articles (using base-10 log)',
      ],
      steps: [
        'Normalized Term Frequency: $\\text{TF} = 3 / 100 = 0.030$.',
        'Smoothed Inverse Document Frequency: $\\text{IDF} = \\log_{10}(1000 / (1 + 99)) = \\log_{10}(1000 / 100) = \\log_{10}(10) = 1.00$.',
        'Final feature score: $\\text{TF-IDF} = 0.030 \\times 1.00 = 0.030$ (compare word `"circuit"` appearing in $999$ docs: $\\text{IDF} = \\log_{10}(1) = 0$!).',
      ],
      answer: 'Normalized $\\text{TF} = 0.030$, $\\text{IDF} = 1.00$, giving $\\text{TF-IDF} = 0.030$.',
    },
    commonMistakes: [
      {
        slip: 'Saying **Bag-of-Words** or **TF-IDF** tracks grammar word ordering ("Dog bites man" vs "Man bites dog").',
        correction: 'BoW/TF-IDF completely discards sequence order—both sentences yield *exact identical* unigram feature vectors unless $n$-grams or neural context transformers are used!',
      },
      {
        slip: 'Treating Stemming and Lemmatization as synonyms.',
        correction: 'Stemming applies crude suffix stripping producing non-words (`univers -> universe/university` conflation), whereas Lemmatization uses dictionary + POS rules returning valid root lemmas.',
      },
    ],
    examAnswerSkeleton: [
      'Draw $5$-stage NLP preprocessing pipeline cleanly (Tokenization $\\to$ Normalization $\\to$ POS/NER $\\to$ Vectorization $\\to$ Downstream Task).',
      'Contrast Stemming vs Lemmatization and BoW vs **TF-IDF** vs **Embeddings/Self-Attention**.',
      'List practical apps: Machine Translation, Sentiment Analysis, RAG search, Voice Assistants.',
    ],
    checkYourself: [
      {
        q: 'Why does word `"not"` need extreme caution inside automated Stopword Removal lists during **Sentiment Analysis**?',
        a: 'Stripping `"not"` turns `"not good at all"` blindly into `"good"`, flipping negative customer reviews completely backward!',
      },
      {
        q: 'How do Dense Embeddings beat sparse One-Hot vectors?',
        a: 'One-Hot vectors place `cat` and `kitten` strictly orthogonal (zero similarity), whereas dense vectors encode shared semantic geometry tightly in low dimensions.',
      },
    ],
  },

  'ai:4:5': {
    intuition:
      'A computer sees an image purely as a huge 2D grid of pixel numbers (`0–255`), meaning shifting a photograph one pixel sideways changes every raw array slot! **Convolutional Neural Networks (CNNs)** conquer pixel shift cleanly by sliding small reusable **Filter Kernels** across local windows to extract edges and shapes regardless of location (**Weight Sharing**), while **Max-Pooling** summarizes dominant responses to shrink computation smoothly.',
    definition:
      'Computer Vision extracts semantic meaning from digital pixel grids via **2D Convolution** feature detectors, spatial downsampling **Pooling**, and deep CNN pipelines powering Image Classification, Object Detection (bounding boxes), and Segmentation.',
    keyResults: [
      {
        formula: '$$S(i,j) = (I * K)(i,j) = \\sum_m\\sum_n I(i+m, j+n)K(m,n); \\qquad O_{\\text{dim}} = \\left\\lfloor\\frac{N - F + 2P}{S_{\\text{stride}}}\\right\\rfloor + 1$$',
        condition: 'Valid output size for square $N\\times N$ input, $F\\times F$ filter kernel, padding $P$, stride $S_{\\text{stride}}$; RGB images sum across $3$ depth channels per filter.',
        units: 'Pixel intensities $0–255$ (normalized $[0, 1]$)',
      },
    ],
    derivation: [
      'Connecting every pixel of a modest $1000\\times 1000\\times 3$ photo directly to a single dense layer demands $3\\text{ million}$ weights per hidden neuron! CNNs restrict connectivity strictly to local $3\\times 3$ or $5\\times 5$ receptive fields.',
      'Reusing identical filter weights across the entire width/height slashes parameter count drastically and ensures **Translation Equivariance**.',
      'Stacking $2\\times 2$ **Max-Pooling** keeps strictly the peak score per quadrant, cutting memory $4\\times$ while building gradual shift tolerance.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating manual 2D convolution output feature map & output dimension size',
        method: 'Slide $F\\times F$ patch carefully left-to-right then top-to-bottom calculating elementwise dot products, and verify size matches $\\lfloor(N - F + 2P)/S\\rfloor + 1$!',
      },
    ],
    workedExample: {
      title: 'Computing 2D cross-correlation edge map and 2x2 Max-Pooling summary',
      given: [
        '$3 \\times 3$ grayscale image patch $I = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{bmatrix}$',
        '$2 \\times 2$ vertical-edge filter $K = \\begin{bmatrix} 1 & -1 \\\\ 1 & -1 \\end{bmatrix}$ with stride $1$, padding $P = 0$',
      ],
      steps: [
        'Predict output size: $\\lfloor(3 - 2 + 0)/1\\rfloor + 1 = 2 \\implies 2 \\times 2$ map.',
        'Top-left $(0,0)$: $1(1)+2(-1)+0(1)+1(-1) = 1 - 2 + 0 - 1 = -2$. Top-right $(0,1)$: $2(1)+0(-1)+1(1)+3(-1) = 2 + 1 - 3 = 0$.',
        'Bottom-left $(1,0)$: $0(1)+1(-1)+2(1)+0(-1) = -1 + 2 = +1$. Bottom-right $(1,1)$: $1(1)+3(-1)+0(1)+1(-1) = 1 - 3 - 1 = -3$.',
        'Convolved output map $= \\begin{bmatrix} -2 & 0 \\\\ 1 & -3 \\end{bmatrix}$; applying $2\\times 2$ **Max-Pooling** returns peak vertical gradient response **$+1$**.',
      ],
      answer: 'Convolution outputs $\\begin{bmatrix} -2 & 0 \\\\ 1 & -3 \\end{bmatrix}$; $2\\times 2$ Max-Pool collapses cleanly to $+1$.',
    },
    commonMistakes: [
      {
        slip: 'Computing **Average** inside Max-Pooling instead of picking strictly the single largest value.',
        correction: 'Max-Pooling specifically retains the single highest edge activation per window (`max = +1` above, whereas Mean gives `-1.0`)!',
      },
      {
        slip: 'Confusing **Object Detection** (bounding box + class label) with **Semantic Segmentation** (pixel-by-pixel mask).',
        correction: 'Classification names *what*, Detection draws *where* via rectangular boxes, and Segmentation labels *every individual pixel*!',
      },
    ],
    examAnswerSkeleton: [
      'Explain why dense MLPs fail on raw pixels ($1000\\times 1000$ weights + zero translation sharing).',
      'Draw crisp CNN pipeline: Input $\\to$ Conv+ReLU $\\to$ Max-Pool $\\to$ Flatten $\\to$ Softmax.',
      'Quote output dimension formula $\\lfloor(N - F + 2P)/S\\rfloor + 1$ and contrast Classification/Detection/Segmentation.',
    ],
    checkYourself: [
      {
        q: 'How do deeper layers inside a CNN automatically learn complex parts like eyes or wheels from simple pixels?',
        a: 'Hierarchical composition: Layer 1 combines pixels into oriented edges, Layer 2 assembles edges into corners/textures, and deeper layers combine motifs into full object detectors!',
      },
      {
        q: 'What does `same` zero-padding ($P = (F-1)/2$ at stride $1$) achieve?',
        a: 'Preserves exact spatial input width and height cleanly across convolutional blocks while letting corner pixels appear inside kernel centers equally!',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 4 (TSO 4e) — Multidisciplinary Engineering Industry Case Studies',
      summary:
        'Using the **5-Slot Case Template (Problem, Data, Task, Benefit, Risk)**:\n- **Manufacturing:** Vision-based PCB/weld defect QC & bearing predictive maintenance cut unplanned downtime (risk: lighting/sensor drift).\n- **Civil:** Bridge Structural Health Monitoring (accelerometer/strain SHM) & river flood forecasting (risk: missed extreme outlier danger).\n- **Electrical:** Smart grid dynamic load forecasting & transformer fault classification (risk: cyber-adversarial spoofing).\n- **Chemical / Agri / Health / Finance:** Accelerated catalyst/materials screening, precision crop yield & pest triage, diabetic retinopathy imaging, and instant payment fraud flagging.',
    },
  },

  'ai:4:6': {
    intuition:
      'Think of an **Expert System** as capturing a veteran specialist’s decades of troubleshooting judgment inside software so junior field teams can consult it reliably 24/7! Unlike opaque neural networks that merely spit a probability score, classic expert systems keep a modular **Knowledge Base**, run logical **Forward/Backward Inference**, and attach a crucial **Explanation Facility ("HOW" & "WHY")** telling engineers *exactly* which rule chain proved the recommendation.',
    definition:
      'An Expert System emulates narrow specialist decision-making by combining an explicit domain **Knowledge Base**, a domain-independent **Inference Engine**, **Working Memory**, a **Knowledge Acquisition** interface, and a transparent **Explanation Facility**.',
    keyResults: [
      {
        formula: '$$\\text{Expert System} = \\text{Knowledge Base (Facts + Rules)} + \\text{Inference Engine} + \\text{Working Memory} + \\text{Explanation (HOW/WHY)}$$',
        condition: 'Landmark pioneers: **DENDRAL** (organic mass spectrometry), **MYCIN** (bacterial blood diagnosis + Certainty Factors), **XCON** (VAX hardware configuration).',
        units: 'Symbolic transparent reasoning',
      },
    ],
    derivation: [
      'Clean separation of **Inference Engine shell** (`EMPTY shell`) from **Knowledge Base rules** allows reusing one validated engine seamlessly across completely different domains simply by swapping rule files.',
      '**WHY** queries trace downward down the active Backward-Chaining goal stack ("Why are you asking my oil pressure? -> Because determining bearing wear helps evaluate shaft trip!").',
      '**HOW** queries replay the successfully fired derivation tree upward from observed data to final conclusion.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping Expert System block architecture & Knowledge Acquisition bottleneck',
        method: 'Draw all $5$ interconnected core blocks cleanly (User $\\leftrightarrow$ UI $\\leftrightarrow$ Inference Engine + WM $\\leftrightarrow$ KB $\\leftarrow$ Knowledge Engineer + Human Expert) and explain **HOW** vs **WHY** transparency.',
      },
    ],
    workedExample: {
      title: 'Tracing WHY and HOW explanation responses on an industrial boiler expert system',
      given: [
        'Backward-chaining rule chain active: `R1: SteamPressureHigh & ReliefValveStuck -> BoilerOverpressure`; `R2: BoilerOverpressure -> EmergencyVent`',
        'System asks technician: `"Is the Relief Valve visibly corroded or stuck?"`',
      ],
      steps: [
        'Technician types **`WHY?`**: system inspects active goal stack immediately above current subgoal `ReliefValveStuck` $\\implies$ replies: *"To establish `BoilerOverpressure` (via Rule `R1`) needed to check whether `EmergencyVent` (`R2`) is required."*',
        'Technician confirms `Yes` + sensor reports `SteamPressureHigh` $\\implies$ system recommends `EmergencyVent`.',
        'Technician clicks **`HOW?`**: system replays fired trace upward: *"`SteamPressureHigh` (sensor) + `ReliefValveStuck` (confirmed) fired `R1 -> BoilerOverpressure`, which fired `R2 -> EmergencyVent`."*',
      ],
      answer: '`WHY` justifies current subgoal down the pending goal stack; `HOW` replays completed forward derivation proof.',
    },
    commonMistakes: [
      {
        slip: 'Saying Expert Systems handle broad common-sense conversations smoothly outside their narrow domain.',
        correction: 'Expert systems exhibit extreme **Brittleness**—falling off a cliff abruptly at domain boundaries with zero graceful common-sense fallback!',
      },
      {
        slip: 'Confusing **WHY** and **HOW** explanation questions.',
        correction: 'Remember: **`WHY`** happens *mid-dialogue* explaining why the system needs a requested symptom; **`HOW`** happens *after conclusion* showing how facts led to that result!',
      },
    ],
    examAnswerSkeleton: [
      'Draw the complete $5$-module Expert System architecture diagram (User UI, Explanation Module, Inference Engine + WM, Knowledge Base, Acquisition/Expert).',
      'Explain roles of Domain Expert vs Knowledge Engineer vs Expert System Shell.',
      'Highlight **MYCIN/DENDRAL**, **HOW/WHY**, Knowledge Acquisition Bottleneck, and Brittleness.',
    ],
    checkYourself: [
      {
        q: 'What is meant by the **Knowledge Acquisition Bottleneck**?',
        a: 'Busy domain specialists often struggle to articulate tacit intuitive habits explicitly as crisp formal rules, making manual knowledge engineering slow and costly.',
      },
      {
        q: 'What modern AI requirement revived classic Expert System **Explanation Facility** concepts?',
        a: '**Explainable AI (XAI)**—demanding transparent human-auditable reasons behind medical, credit, and safety-critical AI decisions.',
      },
    ],
  },

  'ai:4:7': {
    intuition:
      'An AI robot closes the real-world **Sense–Plan–Act** loop using physical mechanics alongside perception: given exact servo joint angles $\\boldsymbol{\\theta}$, **Forward Kinematics** calculates straightforwardly where the robotic gripper lands $(x, y)$ by clean trigonometry, whereas **Inverse Kinematics (IK)** solves the far harder backward puzzle—what joint twists $\\boldsymbol{\\theta}$ place the gripper onto a target bolt without colliding or tying angles up in singularities!',
    definition:
      'AI Robotics integrates sensory perception (LiDAR, IMU, cameras), **SLAM** localization/mapping, motion path planning, and mechanical **Forward** ($\\mathbf{x}=f(\\boldsymbol{\\theta})$) vs **Inverse Kinematics** ($\\boldsymbol{\\theta}=f^{-1}(\\mathbf{x})$).',
    keyResults: [
      {
        formula: '$$x = L_1\\cos\\theta_1 + L_2\\cos(\\theta_1+\\theta_2), \\qquad y = L_1\\sin\\theta_1 + L_2\\sin(\\theta_1+\\theta_2) \\quad (\\text{2-Link Planar FK})$$',
        condition: 'Notice absolute elbow-world angle sums $(\\theta_1 + \\theta_2)$ when $\\theta_2$ measures joint turn relative to Link 1! IK often admits twin solutions (elbow-up vs elbow-down) or zero solutions outside reach $|L_1 - L_2| \\le r \\le L_1 + L_2$.',
        units: 'Link lengths $L_1, L_2$ in $\\text{m}$; angles $\\theta$ in degrees/rad',
      },
    ],
    derivation: [
      'Link 1 tip sits at $(L_1\\cos\\theta_1, L_1\\sin\\theta_1)$; Link 2 rotates relative to Link 1 by $\\theta_2$, giving absolute orientation $(\\theta_1 + \\theta_2)$ and summing directly to $(x, y)$.',
      'Squaring $x^2 + y^2 = r^2$ simplifies via Law of Cosines cleanly to Inverse Kinematics elbow bend $\\cos\\theta_2 = \\frac{x^2 + y^2 - L_1^2 - L_2^2}{2 L_1 L_2}$ (giving $\\pm\\theta_2$ elbow-up vs elbow-down solutions!).',
      'Mobile autonomous robots simultaneously solve **SLAM** (Simultaneous Localization And Mapping) fusing noisy wheel odometry against LiDAR landmarks.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Planar 2-link arm Forward & Inverse Kinematics + reachable workspace limits',
        method: 'Always add $(\\theta_1 + \\theta_2)$ for Link 2’s angle! Compute reachable ring bounded cleanly between inner hole $|L_1 - L_2|$ and outer span $L_1 + L_2$.',
      },
    ],
    workedExample: {
      title: 'Computing 2-link robotic arm end-effector coordinates and workspace check',
      given: [
        '2-link planar arm with $L_1 = 1.0\\text{ m}, L_2 = 1.0\\text{ m}$',
        'Servo angles set to shoulder $\\theta_1 = 0^\\circ$ and relative elbow angle $\\theta_2 = 90^\\circ$',
      ],
      steps: [
        'Absolute orientation of Link 2 from base horizontal axis: $\\theta_1 + \\theta_2 = 0^\\circ + 90^\\circ = 90^\\circ$.',
        'Evaluate gripper horizontal position: $x = 1.0\\cos(0^\\circ) + 1.0\\cos(90^\\circ) = 1.0 + 0.0 = 1.00\\text{ m}$.',
        'Evaluate gripper vertical height: $y = 1.0\\sin(0^\\circ) + 1.0\\sin(90^\\circ) = 0.0 + 1.0 = 1.00\\text{ m}$.',
        'Radial reach $r = \\sqrt{1.0^2 + 1.0^2} = \\sqrt{2} \\approx 1.414\\text{ m}$, cleanly inside disk $0 \\le r \\le 2.0\\text{ m}$ (note elbow-up mirror $(90^\\circ, -90^\\circ)$ hits exact same target!).',
      ],
      answer: 'Gripper reaches $(x, y) = (1.00\\text{ m}, 1.00\\text{ m})$ at radius $\\sqrt{2}\\text{ m}$ (workspace $[0, 2.0\\text{ m}]$).',
    },
    commonMistakes: [
      {
        slip: 'Inserting bare $\\theta_2$ instead of $(\\theta_1 + \\theta_2)$ into $L_2\\cos(\\dots)$ when $\\theta_2$ is a relative servo joint angle.',
        correction: 'Unless Link 2 stays physically parallel to global ground, its world angle equals cumulative sum $\\theta_1 + \\theta_2$!',
      },
      {
        slip: 'Assuming Inverse Kinematics always gives one single unique motor solution.',
        correction: 'Target coordinates inside workspace commonly yield multiple configurations (elbow-up vs elbow-down), none if out of reach, or infinite solutions at full-stretch singularities!',
      },
    ],
    examAnswerSkeleton: [
      'Trace **Sense–Plan–Act** control loop contrasting Industrial Fixed Manipulators vs Mobile Autonomous Robots.',
      'Derive 2-Link Forward Kinematics ($\\theta_1 + \\theta_2$) and Inverse Kinematics ($\\cos\\theta_2$) + workspace envelope.',
      'Explain **SLAM** (localization + mapping coupling) and **PID / Sensor Fusion** feedback.',
    ],
    checkYourself: [
      {
        q: 'Why can’t a robot navigate purely using wheel rotation encoders (**Dead Reckoning**)?',
        a: 'Tiny wheel slip and floor bumps accumulate unbounded cumulative drift error over meters—requiring SLAM LiDAR/vision landmark loop-closures to reset pose!',
      },
      {
        q: 'What is a **Kinematic Singularity** on a robotic arm?',
        a: 'An outstretched or aligned posture (like $\\theta_2 = 0^\\circ$ or $180^\\circ$) where axes lock up cleanly losing one instantaneous Cartesian motion direction (Jacobian drops rank!).',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 5B (TSO 5f) — Future Horizons: Agentic AI, Physical AI, Edge AI & Digital Twins',
      summary:
        '- **Agentic AI:** Goal-directed tool-using LLM workflows chaining search, code, and APIs autonomously—demanding strict sandboxing and human approval checkpoints.\n- **Physical AI & Robotics:** Foundation perception/action models operating real warehouses and prosthetics under physical safety limits.\n- **Edge AI:** Quantized lightweight models running offline directly on vehicle ECUs, drones, and wearables for millisecond latency and privacy.\n- **Digital Twins:** Live sensor-synchronized virtual factory/grid replicas enabling safe stress-testing before real intervention—always separating verified engineering evidence from marketing hype.',
    },
  },

  'ai:4:8': {
    intuition:
      'Power without guardrails magnifies errors silently at machine speed: biased historical hiring records teach automated filters to perpetuate discrimination; black-box neural diagnostics leave doctors unable to explain life-changing alerts; and training giant models consumes megawatt-hours of electricity and liters of cooling water. **Responsible AI** embeds five engineering non-negotiables—**Fairness, Transparency (XAI), Privacy, Accountability, Safety**—aligning AI innovation deliberately with the UN **Sustainable Development Goals (SDGs)**.',
    definition:
      'Responsible AI mandates ethical governance across algorithmic **Fairness** (bias auditing), **Transparency/Explainability (XAI)**, **Data Privacy**, **Human Accountability**, and **Robustness/Safety**, advancing UN SDG social and environmental targets.',
    keyResults: [
      {
        formula: '$$\\text{Responsible AI} = \\text{Fairness} + \\text{Transparency (XAI)} + \\text{Privacy} + \\text{Accountability} + \\text{Safety}$$',
        condition: 'Must enforce Human-in-the-Loop (**HITL**) accountability across high-stakes decisions (healthcare, justice, infrastructure, hiring).',
        units: 'Socio-technical audit criteria',
      },
    ],
    derivation: [
      'Trace bias origins empirically: **Historical Bias** (unfair past data), **Representation Bias** (missing underrepresented minorities/accents), **Proxy Leakage** (ZIP code leaking socio-economic race/caste cleanly even after removing explicit column!).',
      'Countermeasures apply **Data Auditing** + Fairness metrics (Demographic Parity, Equalized Odds) + local/global **XAI** tools (**SHAP, LIME**) + **Privacy-Preserving ML** (Federated Learning keeping raw medical data on local hospital phones, Differential Privacy).',
      'Map AI deployment across **UN SDGs**: SDG-2 Precision Agri irrigation, SDG-3 Early Disease Screening, SDG-7 Smart Grid Solar Balancing, SDG-13 Climate/Flood Forecasting.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Integrated Responsible-AI Case Audit on real engineering applications',
        method: 'Evaluate EVERY candidate deployment cleanly against a $5$-point checklist: (1) Bias/Language coverage, (2) Synthetic/Auth Verification, (3) Consent/Privacy (DPDP compliance), (4) Human Oversight & IP ethics, (5) Energy/Green AI sustainability.',
      },
    ],
    workedExample: {
      title: 'Auditing and remediating proxy bias + false-negative risk in a loan/medical screening pipeline',
      given: [
        'Proposed automated screening pipeline drops the explicit `Gender/Region` field from tabular applications, retaining `PinCode` and `DialectVoiceNote` features',
        'Evaluation test reveals $92\\%$ overall accuracy yet $28\\%$ Missed-Danger rate on rural female applicants',
      ],
      steps: [
        'Diagnose **Proxy Bias + Representation Gap**: dropping sensitive column labels ("Fairness through Unawareness") fails because `PinCode` and voice dialect act as strong correlated proxies, while rural female records stayed undersampled.',
        'Diagnose **Threshold Harm**: high aggregate accuracy hid severe subgroup recall mismatch (False Negatives denying eligible rural patients/applicants!).',
        'Apply $4$-step Mitigation: (1) audit per-subgroup Recall/Equalized Odds explicitly, (2) rebalance/collect representative rural dialect samples, (3) require XAI feature attribution + HITL human appeal review, (4) test DPDP explicit user consent.',
      ],
      answer: 'Replace naive column-dropping with subgroup Equalized-Odds audits, representative dataset balancing, XAI transparency, and HITL oversight.',
    },
    commonMistakes: [
      {
        slip: 'Thinking simply deleting sensitive columns like `Gender` or `Race` ("Fairness through Unawareness") guarantees unbiased AI.',
        correction: 'Redundant correlated features (`ZIP/PinCode, School, Dialect`) reconstruct suppressed attributes cleanly—explicit **subgroup outcome auditing** is mandatory!',
      },
      {
        slip: 'Blaming "the algorithm" legally or morally when an unreviewed autonomous deployment causes harm.',
        correction: 'Algorithms lack moral agency—accountability ALWAYS sits cleanly with deploying organizations and supervising engineers (**HITL**)!',
      },
    ],
    examAnswerSkeleton: [
      'State and define all **5 Pillars of Responsible AI** (Fairness, XAI Transparency, Privacy, Accountability, Safety).',
      'Classify Data Bias sources (**Historical, Representation, Measurement, Proxy**) and contrast **Explainable AI (SHAP/LIME)** + **Privacy (Differential Privacy / Federated)**.',
      'Connect $4+$ concrete **UN SDGs** (2, 3, 4, 7, 13) alongside **Human-in-the-Loop** oversight.',
    ],
    checkYourself: [
      {
        q: 'How does **Federated Learning** preserve user privacy on smartphone keyboards and hospital scanners?',
        a: 'Each device trains weights locally on private data and uploads ONLY encrypted small gradient updates to aggregate centrally—raw private records never leave local devices!',
      },
      {
        q: 'Differentiate **Global XAI** from **Local XAI** cleanly.',
        a: 'Global XAI explains average feature drivers across the whole model, whereas Local XAI (`LIME`, single-prediction `SHAP`) explains why *this exact applicant* received this specific decision.',
      },
    ],
    beyondSyllabus: {
      label: 'Updated IAI [100105] Unit 5B (Integrated Case Clinic) — End-to-End Responsible-AI Checklist',
      summary:
        'Apply the official Unit 5 **Integrated Case Clinic** audit before shipping any Unit 4 industry or Unit 5B Agentic/Robotic AI system:\n1. **Fairness Check:** Disaggregate precision/recall across rural/urban dialects, gender, and income groups.\n2. **Privacy & Consent Check:** Verify strict **DPDP Act 2023 / Rules 2025** minimal collection, clear Data Principal opt-out, and encryption.\n3. **Truth & Safety Check:** Test hallucination bounds, adversarial spoof/deepfake resistance, and False-Negative failsafes with mandatory human override.\n4. **Sustainability Check:** Measure compute power, right-size onto Edge models where possible, and minimize GPU water/e-waste footprint.',
    },
  },
};
