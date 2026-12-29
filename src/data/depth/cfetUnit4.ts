import { TopicDepth } from '@/types/syllabus';

export const CFET_UNIT4_DEPTH: Record<string, TopicDepth> = {
  'cfet:4:0': {
    intuition:
      'Think of giving everyday physical machinery—crop soil probes, heart pacemakers, factory conveyor motors, smart meters—eyes to sense, low-power radios to speak, and remote intelligence to act! **Internet of Things (IoT)** stitches ultra-efficient **Embedded Sensors/Actuators** through constrained edge protocols (`MQTT, CoAP, BLE, LoRaWAN`) onto **Cloud Middleware & Analytics Dashboards**, automating closed-loop physical control worldwide.',
    definition:
      'The Internet of Things (IoT) networks uniquely addressable physical smart objects equipped with sensors, microcontrollers, actuators, and communication stacks across $4$ architectural tiers: Sensing, Network, Middleware/Processing, and Application.',
    keyResults: [
      {
        formula: '$$\\text{IoT 4-Layer Stack: Things/Sensors (L1)} \\to \\text{Gateway/Network (L2)} \\to \\text{Cloud/Edge Middleware (L3)} \\to \\text{Smart Apps (L4)}$$',
        condition: 'IoT devices favor lightweight publish–subscribe **MQTT** (TCP brokered tiny headers) over heavy stateless HTTP polling, and **Deep-Sleep Duty Cycling** to stretch coin-cell battery life across years!',
        units: 'Battery lifetime (hours/days) via duty-cycle average current',
      },
    ],
    derivation: [
      'Layer 1 (**Sensing/Actuation**): transducers read temperature/vibration/ECG into ADC microcontrollers (`ESP32, Arduino, STM32`) driving relays/valves.',
      'Layer 2 (**Network**): short-range low-power links (**BLE, Zigbee `802.15.4`, Wi-Fi**) or kilometer rural **LoRaWAN / NB-IoT** bridge gateways up into IPv6/Cloud (`6LoWPAN` compresses IPv6 headers onto tiny wireless frames!).',
      'Layer 3–4 (**Data Processing & App**): MQTT brokers (`Broker <-> Pub/Sub Topics`) trigger rule alerts, time-series anomaly dashboards, and automated irrigation valves.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping IoT layer roles + Duty-Cycle battery lifetime computation',
        method: 'Evaluate weighted cycle average $I_{\\text{avg}} = (I_{\\text{active}} t_{\\text{active}} + I_{\\text{sleep}} t_{\\text{sleep}}) / T_{\\text{cycle}}$, then divide Battery Capacity ($\\text{mAh}$) by $I_{\\text{avg}}$ ($\\text{mA}$) for run hours!',
      },
    ],
    workedExample: {
      title: 'Computing IoT LoRa soil-node battery lifetime under sleep duty cycling',
      given: [
        'Agricultural IoT moisture node powered by a $1{,}530\\text{ mAh}$ battery',
        'Every $T = 60\\text{ s}$ cycle: wakes for $1.0\\text{ s}$ transmitting at $40.0\\text{ mA}$, sleeps for $59.0\\text{ s}$ at $0.10\\text{ mA}$',
      ],
      steps: [
        'Charge consumed per 60-second cycle: $(40.0\\text{ mA}\\times 1.0\\text{ s}) + (0.10\\text{ mA}\\times 59.0\\text{ s}) = 40.0 + 5.9 = 45.9\\text{ mA}\\cdot\\text{s}$.',
        'Average continuous battery draw: $I_{\\text{avg}} = 45.9 / 60.0 = 0.765\\text{ mA}$.',
        'Expected operational runtime: $L = 1{,}530\\text{ mAh} / 0.765\\text{ mA} = 2{,}000\\text{ hours} \\approx 83.3\\text{ days}$ (versus only $38.25\\text{ hours}$ if left awake continuously!).',
      ],
      answer: 'Duty cycling cuts draw down to $0.765\\text{ mA}$, stretching runtime $52\\times$ from $38.2\\text{ h}$ to $2{,}000\\text{ hours}$ ($\\approx 83\\text{ days}$).',
    },
    commonMistakes: [
      {
        slip: 'Saying IoT just connects smartphones and laptops to Wi-Fi.',
        correction: 'IoT specifically equips *non-computing physical hardware objects* (`valves, meters, farm soil probes, implants`) with autonomous telemetry + actuation loops!',
      },
      {
        slip: 'Deploying standard factory-default admin passwords (`admin/1234`) onto public IoT cameras.',
        correction: 'Weak hardcoded IoT credentials created massive **Mirai Botnets** hijacking millions of DVRs and smart bulbs for DDoS attacks—mandate unique credentials and signed OTA updates!',
      },
    ],
    examAnswerSkeleton: [
      'Draw the $4$-Layer IoT Architecture diagram clearly with components per tier.',
      'Compare lightweight IoT connectivity (`BLE, Zigbee, Wi-Fi, LoRaWAN, 5G NB-IoT`) and **MQTT vs HTTP**.',
      'Highlight concrete sectors (Smart Agri, Smart Grid/Metering, Healthcare Wearables, IIoT Predictive Maintenance) plus security/interoperability caveats.',
    ],
    checkYourself: [
      {
        q: 'Why does **MQTT Publish–Subscribe** outperform HTTP polling on battery IoT nodes?',
        a: 'Tiny 2-byte MQTT header packets push events immediately across persistent lightweight sessions instead of repeatedly reopening bulky text HTTP handshakes!',
      },
      {
        q: 'What security risk makes healthcare & industrial IoT far riskier than ordinary web apps?',
        a: 'Compromised cyber actuators cause direct *physical harm*—stopping cardiac insulin pumps, spoofing factory pressures, or tripping grid relays.',
      },
    ],
  },

  'cfet:4:1': {
    intuition:
      'Every cyber defense architecture protects three foundational pillars simultaneously—the **CIA Triad**: keep secrets hidden from unauthorized eyes (**Confidentiality** via encryption), guarantee data wasn’t silently altered in transit or storage (**Integrity** via cryptographic hashing/HMACs), and ensure legitimate users access services reliably whenever needed (**Availability** via redundancy/anti-DDoS)! Alongside CIA, **AuthN, AuthZ, Non-Repudiation** lock accountability completely.',
    definition:
      'Cyber security defends digital systems, data, and infrastructure around the core **CIA Triad (Confidentiality, Integrity, Availability)** supported by **Authentication, Authorization, Accounting, and Non-Repudiation**.',
    keyResults: [
      {
        formula: '$$\\text{CIA Triad} = \\text{Confidentiality (Encryption)} + \\text{Integrity (SHA/HMAC)} + \\text{Availability (Redundancy/Uptime)}$$',
        condition: 'Compare **Symmetric Encryption (`AES`)** ($n(n-1)/2$ shared keys, fast bulk encryption) against **Asymmetric (`RSA/ECC`)** ($2n$ keys per user, solves key exchange & enables **Digital Signatures** ensuring Non-Repudiation!).',
        units: 'Key counts & security guarantees',
      },
    ],
    derivation: [
      '**Vulnerability** = flaw/weakness in software (`unpatched SQL injection`); **Threat** = potential exploiting actor/event; **Risk** = Probability $\\times$ Impact when threat exploits vulnerability (**Attack Surface** = total exposed entry points).',
      'Pure encryption hides message content (**Confidentiality**) yet an attacker flipping cipher bytes might scramble data undetected unless accompanied by cryptographic MAC / Digital Signature (**Integrity**)!',
      '**Authentication** ("Who are you?" via `Password + MFA`) strictly precedes **Authorization** ("What files may you modify?" via least privilege/RBAC).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping cyber incidents onto exact CIA Triad breaches & key-count scaling',
        method: 'Data leak/eavesdropping = **Confidentiality** loss; Altered bank transfer/tampered file = **Integrity** loss; Ransomware lock/DDoS Flood = **Availability** loss!',
      },
    ],
    workedExample: {
      title: 'Comparing Symmetric vs Asymmetric key scaling across a 10-user team + CIA mapping',
      given: [
        '$n = 10$ distributed engineers needing pairwise encrypted channels + verifiable signed commits',
      ],
      steps: [
        'Pure **Symmetric (`AES`)**: each pair `(i, j)` needs one distinct shared secret key $\\implies \\frac{10 \\times 9}{2} = 45$ separate keys to distribute securely!',
        'Pure **Asymmetric (`RSA/ECC`)**: each engineer creates just $2$ keys (1 Public + 1 Private) $\\implies 2 \\times 10 = 20$ keys total, and signing with Private key enforces **Integrity + Non-Repudiation**!',
        'Practical **Hybrid TLS** uses fast Asymmetric `ECDHE` briefly to negotiate one temporary **Symmetric `AES` session key** cleanly.',
      ],
      answer: 'Symmetric requires $45$ pairwise keys ($O(n^2)$); Asymmetric needs $20$ ($O(n)$) plus digital signatures; Hybrid TLS combines both strengths.',
    },
    commonMistakes: [
      {
        slip: 'Treating **Authentication (`AuthN`)** and **Authorization (`AuthZ`)** as interchangeable terms.',
        correction: 'Logging cleanly into a college portal proves *who* you are (**AuthN**), whereas blocking you from editing the Dean’s grade table enforces **Authorization (`AuthZ`)**!',
      },
      {
        slip: 'Assuming HTTPS / Encryption alone blocks **DDoS Availability** attacks or verifies sender **Integrity** without MACs.',
        correction: 'Encryption hides bytes (**Confidentiality**) yet never stops traffic floods (**Availability**) or unauthorized server crashes.',
      },
    ],
    examAnswerSkeleton: [
      'Draw the **CIA Triad** triangle mapping tools (AES/TLS $\\to$ C, SHA/HMAC/Sigs $\\to$ I, Backups/RAID/Anti-DDoS $\\to$ A).',
      'Distinguish **Vulnerability, Threat, Exploit, Risk** and **AuthN vs AuthZ vs Non-Repudiation**.',
      'Contrast **Symmetric (`AES`)** vs **Asymmetric (`RSA/ECC`)** key distribution and speed.',
    ],
    checkYourself: [
      {
        q: 'Which CIA pillar breaks when ransomware locks hospital MRI records and demands Bitcoin for the key?',
        a: 'Primarily **Availability** (hospital staff lose live access to critical records—and often **Confidentiality** too via double-extortion exfiltration!).',
      },
      {
        q: 'What security property prevents a sender from later lying *"I never signed that email order"*?',
        a: '**Non-Repudiation**, guaranteed mathematically via Digital Signatures encrypted under the sender’s sole Private Key.',
      },
    ],
  },

  'cfet:4:2': {
    intuition:
      'Modern cyber threats strike across both human psychology and code loopholes: **Phishing** tricks humans directly into typing credentials; **Ransomware** encrypts live drives for extortion; **SQL Injection (`\' OR 1=1--`)** hijacks unsanitized database inputs; **Man-in-the-Middle (MitM)** spies on open Wi-Fi; and **DDoS botnets** flood websites offline. Stopping them requires **Defense-in-Depth**: layered MFA, firewalls, prompt patching, least privilege, and offline immutable `3-2-1` backups!',
    definition:
      'Cyber threats span social engineering (**Phishing**), malware (**Virus, Worm, Trojan, Ransomware**), network exploits (**DDoS, MitM**), and injection flaws (**SQLi, XSS**), countered systematically via layered **Defense-in-Depth**.',
    keyResults: [
      {
        formula: '$$\\text{Defense-in-Depth} = \\text{MFA} + \\text{Zero-Trust Least Privilege} + \\text{Patches} + \\text{Firewall/IDS} + \\text{Parameterized SQL} + \\text{3-2-1 Backups}$$',
        condition: '**3-2-1 Backup Rule** against Ransomware: keep **$3$** copies across **$2$** media types with **$1$** copy stored strictly offline/immutable (**air-gapped**)!',
        units: 'Layered controls preventing single-point breach',
      },
    ],
    derivation: [
      'Differentiate malware propagation cleanly: **Virus** needs a host file + human launch; **Worm** self-replicates rapidly across unpatched LAN ports with zero clicks; **Trojan** disguises payloads inside fake helpful software (`crack.exe`); **Spyware** stealthily logs keystrokes.',
      '**Zero-Day** attacks strike unknown flaws *before* vendors ship patches; **MFA (Password + Authenticator OTP / Hardware FIDO Key)** blocks $99\\%$ of stolen-password logins instantly.',
      '**Firewall** filters packets by port/IP (`Stateful`) while **IDS/IPS** detects signature attack anomalies.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Matching attack symptoms cleanly to Virus/Worm/Trojan/Phishing/SQLi/DDoS + best countermeasure',
        method: 'Fake urgent bank SMS = **Phishing** (anti-phish MFA/verification); Unattended LAN burst spreading = **Worm** (patch + network firewall); Input box leaking full DB = **SQL Injection** (parameterized prepared queries!).',
      },
    ],
    workedExample: {
      title: 'Diagnosing and mitigating an SQL Injection + Ransomware breach chain',
      given: [
        'Web login form builds raw string `"SELECT * FROM users WHERE user=\'" + u + "\'"` AND database backups share identical writable Windows network drive permissions',
      ],
      steps: [
        '**SQL Injection vulnerability:** attacker types `admin\' OR \'1\'=\'1` — database parses `' + '1=1' + '` as valid logic bypassing authentication!',
        '**SQLi Countermeasure:** enforce **Parameterized Prepared Statements** (separates SQL code logic strictly from user literal values) + **Principle of Least Privilege** on DB user roles.',
        '**Ransomware Backup flaw:** network-mapped online backups get encrypted right alongside servers! Enforcing immutable **3-2-1 offline backups** lets teams wipe compromised hosts and restore cleanly without paying ransom!',
      ],
      answer: 'Replace string concatenation with **Parameterized Queries + Least Privilege + MFA**, and isolate **offline 3-2-1 Backups**.',
    },
    commonMistakes: [
      {
        slip: 'Saying an ordinary Antivirus alone blocks **Phishing** attacks or network **DDoS floods**.',
        correction: 'Antivirus scans known malware binaries—if a user willingly types their password onto a realistic fake website, only **MFA / FIDO security keys + domain verification** stop account takeover!',
      },
      {
        slip: 'Claiming **Computer Worms** need a user to double-click an infected Word document like a Trojan/Macro Virus.',
        correction: 'Worms propagate *autonomously* across network vulnerabilities (`WannaCry` SMB flaw) completely without human interaction!',
      },
    ],
    examAnswerSkeleton: [
      'Contrast **Virus, Worm, Trojan, Ransomware, Spyware** cleanly in a table.',
      'Explain **Phishing/Social Engineering, MitM, DoS/DDoS, SQL Injection, Zero-Day** mechanisms.',
      'Detail **Defense-in-Depth**: MFA, Firewalls, Parameterized Inputs, Prompt Patching, Least Privilege, and **3-2-1 Immutable Backups**.',
    ],
    checkYourself: [
      {
        q: 'Contrast a **Firewall** against an **Intrusion Prevention System (IPS)**.',
        a: 'A Firewall mainly enforces allow/block port, IP, and stateful connection rules at perimeters, whereas an IPS inspects packet payloads deeply to drop active attack signatures mid-flight.',
      },
      {
        q: 'Why does **SMS OTP** provide weaker MFA than an Authenticator App (`TOTP`) or Hardware FIDO Key?',
        a: 'SIM-swapping social engineering tricks can intercept SMS texts, whereas cryptographic hardware FIDO keys bind physically to exact genuine website domain URLs (anti-phishing!).',
      },
    ],
  },

  'cfet:4:3': {
    intuition:
      'Think of **Artificial Intelligence** inside the broader Emerging Tech landscape cleanly through the **Sense–Think–Act Agent** loop: sensors capture perceptions from the physical or digital environment, internal agent software selects the highest **Rational** utility action given current percepts and stored models, and actuators execute real output—fueling smart search engines, voice translation, medical triage, and self-driving obstacle avoidance.',
    definition:
      'Artificial Intelligence builds **rational autonomous agents** that perceive environments via sensors, infer goal-maximizing actions via symbolic logic or learned models, and execute responses through actuators.',
    keyResults: [
      {
        formula: '$$\\text{Rational Agent: } \\text{Sensors (Percepts } \\mathcal{P}^*\\text{)} \\longrightarrow \\text{Agent Program (Inference)} \\longrightarrow \\text{Actuators (Actions } \\mathcal{A}\\text{)}$$',
        condition: 'Distinguish **Narrow/Weak AI** (superhuman inside single tasks—Chess, Speech, Vision) from hypothetical **AGI** (broad cross-domain human-level adaptability); always judge **Rationality** by expected performance, NOT perfection!',
        units: 'PEAS Design Tuple',
      },
    ],
    derivation: [
      'Specify any applied AI system before coding via **PEAS**: Performance measure, Environment properties (`Observable? Stochastic? Dynamic?`), Actuators, Sensors.',
      'Compare **Symbolic Rule AI** (explicit human `IF–THEN` facts, high transparency) against **Statistical Data-Driven ML** (learns patterns empirically from massive labeled data).',
      'Watch key engineering caveats: **Algorithmic Bias, Hallucinations, Data Privacy, and Human Oversight (HITL)**.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Designing PEAS tuples and selecting Agent types for real tech applications',
        method: 'Reflex agent = simple condition-action (`thermostat`); Model-based = remembers occluded cars; Goal/Utility-based = plans optimal trade-off routes (`GPS A*`); Learning agent = adapts from feedback critic.',
      },
    ],
    workedExample: {
      title: 'Formulating PEAS specification & agent class for an Automated Crop Weed Sprayer',
      given: [
        'Autonomous farm rover identifying crop weeds visually to target micro-herbicide spray',
      ],
      steps: [
        '**Performance Measure:** Maximizing weed eradication yield, minimizing herbicide spray chemical per acre, avoiding crop damage, conserving battery.',
        '**Environment:** Uneven sunlit/muddy crop fields, blowing wind, irregular plant growth (Partially Observable, Stochastic, Sequential, Dynamic, Continuous!).',
        '**Actuators:** Precision nozzle micro-valves, differential wheel steering motors, status dashboard alert.',
        '**Sensors:** Downward RGB/multispectral cameras, RTK-GPS, soil proximity sonar, wind anemometer $\\implies$ uses **Learning + Model/Utility-Based** vision pipeline.',
      ],
      answer: 'Complete PEAS defines measurable yield/chemical targets; rugged field physics demand a Learning + Utility-Based Agent.',
    },
    commonMistakes: [
      {
        slip: 'Equating **Rationality** cleanly with **Omniscience** (infallible future prediction).',
        correction: 'A rational agent simply picks the best decision *given information observable so far*; unexpected hidden events can still go wrong without making the agent irrational!',
      },
      {
        slip: 'Confusing **AI** (umbrella goal of smart behavior) as strictly equal to **Machine Learning** or **Deep Learning** alone.',
        correction: 'Deep Learning $\\subset$ Machine Learning $\\subset$ Artificial Intelligence—classical search, CSPs, and expert logic sit cleanly inside AI without gradient descent!',
      },
    ],
    examAnswerSkeleton: [
      'Draw the clean nested hierarchy **AI $\\supset$ ML $\\supset$ Neural Nets/DL** + **Agent–Environment Sensor/Actuator Loop**.',
      'Explain **PEAS** + **Narrow AI vs AGI** + **Rationality vs Omniscience**.',
      'Summarize cross-domain applications (Vision, NLP, Healthcare, Smart Grids) and Responsible AI limits.',
    ],
    checkYourself: [
      {
        q: 'What distinguishes a **Simple Reflex Agent** from a **Model-Based Reflex Agent**?',
        a: 'Simple reflex decides purely from the *current instant’s* camera/sensor reading, whereas Model-Based keeps internal memory tracking hidden states over recent seconds!',
      },
      {
        q: 'Why must autonomous clinical AI act as decision *support* alongside human clinicians rather than blind autonomous replacement?',
        a: 'Edge-case distribution shifts and ethical/legal accountability mandate **Human-in-the-Loop** validation on high-stakes safety loops.',
      },
    ],
  },

  'cfet:4:4': {
    intuition:
      'Contrast conventional hand-coded programming (`Rules + Data -> Output`) against **Machine Learning** (`Historical Data + Answers -> Discovered Rules`): ML tunes internal parameters directly from data across three broad families—**Supervised** (labeled examples teaching Classification categories or continuous Regression), **Unsupervised** (clustering hidden patterns in unlabeled raw records), and **Reinforcement Learning** (agents learning optimal trial-and-error actions from delayed scalar rewards)!',
    definition:
      'Machine Learning automates pattern extraction across **Supervised** (Classification & Regression from labeled pairs), **Unsupervised** (Clustering & Dimensionality Reduction on unlabeled data), and **Reinforcement** (policy optimization via environment rewards).',
    keyResults: [
      {
        formula: '$$\\text{Traditional: Rules + Data} \\to \\text{Answers} \\qquad \\text{vs} \\qquad \\text{ML: Data + Answers} \\to \\text{Learned Model Rules}$$',
        condition: 'Always verify generalization on unseen **Test data** (`Train / Validation / Test`) to catch **Overfitting** (memorizing noise cleanly at 99% train / failing badly in deployment!).',
        units: 'Accuracy / RMSE / F1 generalization metrics',
      },
    ],
    derivation: [
      'Supervised **Regression** forecasts numbers (power grid load MW) whereas **Classification** assigns discrete tags (spam vs ham, fault vs healthy).',
      'Unsupervised **$k$-Means / PCA** clusters unlabeled customer habits or compresses noisy high-dimensional telemetry without ground-truth teachers.',
      'Reinforcement Q-learning / policy gradients balance **Exploration vs Exploitation** across sequential game, robotics, or traffic-light timing actions.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating Classifier Precision/Recall trade-off & avoiding Accuracy Paradox',
        method: 'Never judge an imbalanced $99\\%$ healthy / $1\\%$ fraud test by raw Accuracy alone (`always predicting Safe = 99% fails completely to catch fraud!`)—compute **Precision, Recall, and F1**!',
      },
    ],
    workedExample: {
      title: 'Catching the Imbalanced Accuracy Paradox on a Predictive Maintenance Classifier',
      given: [
        'Test log of $1000$ motor bearings contains $990$ Healthy (`0`) and $10$ Cracked (`1`) units',
        'Model A flags ALL $1000$ bearings trivially as Healthy (`TP=0, FN=10, FP=0, TN=990`)',
      ],
      steps: [
        'Naive Overall Accuracy $= (TP + TN) / 1000 = 990 / 1000 = \\mathbf{99.0\\%}$ (looks deceptive great on paper!).',
        'Compute Recall (Fault Detection Rate): $\\text{Recall} = TP / (TP + FN) = 0 / (0 + 10) = \\mathbf{0.0\\%}$!',
        'Result: Model A misses **100% of catastrophic bearing cracks** despite claiming $99\\%$ accuracy—mandating Precision/Recall/F1 evaluation on imbalanced engineering logs!',
      ],
      answer: 'Trivial classifier hits $99.0\\%$ accuracy yet $0.0\\%$ fault recall (**Accuracy Paradox**)—always track Recall/F1 on rare faults.',
    },
    commonMistakes: [
      {
        slip: 'Testing a trained ML model directly on the *same rows* it memorized during training.',
        correction: 'Training accuracy masks severe overfitting—true performance exists ONLY on held-out unseen **Validation/Test** sets!',
      },
      {
        slip: 'Confusing **Classification** (discrete labels) with **Clustering** (unsupervised unknown grouping).',
        correction: 'Classification is **Supervised** with pre-labeled target categories; Clustering is **Unsupervised** discovering unknown groups cleanly from features alone.',
      },
    ],
    examAnswerSkeleton: [
      'Contrast Conventional Programming vs Machine Learning Data-Driven flow cleanly.',
      'Tabulate **Supervised (Reg/Class)**, **Unsupervised (Cluster/PCA)**, and **Reinforcement Learning** with examples.',
      'Explain **Train/Val/Test split**, **Underfitting vs Overfitting**, and imbalanced Recall vs Accuracy.',
    ],
    checkYourself: [
      {
        q: 'Which ML paradigm trains an autonomous warehouse robot arm purely via success $+10$ / collision $-50$ feedback scores?',
        a: '**Reinforcement Learning**—no frame-by-frame optimal angle label exists upfront, so policy improves sequentially via reward signals.',
      },
      {
        q: 'Why can normalizing numerical features fix poor $k$-NN or $k$-Means results overnight?',
        a: 'Unscaled large-magnitude units (`Salary = 80,000`) dominate distance metrics completely over small-unit features (`Years = 3`) unless scaled evenly!',
      },
    ],
  },

  'cfet:4:5': {
    intuition:
      'Imagine a shared public notebook replicated simultaneously across thousands of independent accounting offices: new transaction records gather into tamper-evident sealed **Blocks**, each block stamps a fixed-length **SHA-256 cryptographic fingerprint** summarizing both its own transactions AND the exact fingerprint of the **Previous Block**! Altering even one comma inside a year-old block immediately shatters its hash and cascades mismatch flags across every single downstream block on every peer copy—enforcing trustless **Immutability** without one central bank boss!',
    definition:
      'Blockchain is a decentralized, append-only **Distributed Ledger** linking chronological transaction blocks chronologically via collision-resistant cryptographic hashes (`Hash_i` referencing `Hash_{i-1}`) verified across P2P nodes via distributed consensus (`PoW / PoS`).',
    keyResults: [
      {
        formula: '$$\\text{Block}_i = \\langle \\text{MerkleRoot}(Tx),\\ t_i,\\ \\text{Nonce},\\ H_{i-1} \\rangle; \\qquad H_i = \\text{SHA-256}(\\text{Header}_i)$$',
        condition: 'Three cryptographic properties of **SHA-256** ($256$-bit = $64$ hex digits): **One-Way** (preimage hard), **Deterministic**, and **Avalanche Effect** (1-bit input flip scrambles $\\approx 50\\%$ output bits unpredictably!).',
        units: 'Hash digest length $256$ bits ($2^{256}$ possibilities)',
      },
    ],
    derivation: [
      'A **Genesis Block (`Block 0`)** initializes the chain with zero previous hash (`0000...`).',
      'Inside each subsequent block, transactions pair upward into a binary **Merkle Tree** compressing thousands of records cleanly into one $32$-byte **Merkle Root** supporting lightweight SPV verification.',
      'To defeat Sybil spam in open public chains, **Proof-of-Work (PoW)** demands miners increment the **Nonce** until `H_i < Difficulty Target` (costly to forge, trivial to verify in $1$ hash!), whereas **Proof-of-Stake (PoS)** selects validators proportional to bonded stake slashing electric waste by $> 99\\%$!',
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing Hash-Pointer Tamper Cascade & Public vs Private/Consortium chains',
        method: 'Show cleanly how editing `Tx` alters `MerkleRoot -> Block_k Hash`, invalidating `Block_{k+1}.prevHash`, requiring re-mining $N-k$ blocks faster than honest consensus (`51%` threshold)!',
      },
    ],
    workedExample: {
      title: 'Quantifying avalanche hash security and post-tamper recomputation load',
      given: [
        'Blockchain ledger stands currently at height **Block #500**; each valid PoW block averages $1{,}000{,}000$ trial SHA-256 hashes',
        'Adversary attempts secretly rewriting a $1$-byte invoice total stored inside historical **Block #3**',
      ],
      steps: [
        'Flipping $1$ byte in Block #3 causes SHA-256 **Avalanche Effect** ($\\approx 50\\%$, i.e., $\\approx 128$ of $256$ bits flip cleanly inside Block #3 Merkle Root & Hash `H_3`).',
        'Because Block #4 header stores original `H_3`, Block #4 (and EVERY successive block up to #500!) breaks verification cleanly across all peer nodes!',
        'To rewrite history before the network mines Block #501, adversary must find valid Nonces across **#3 through #500 ($498$ sequential blocks $\\approx 4.98 \\times 10^8$ trial hashes)** faster than the entire world mines $1$ block—computationally infeasible unless holding $> 50\\%$ global hashrate!',
      ],
      answer: 'Changing $1$ byte in Block #3 breaks all $498$ downstream blocks simultaneously via hash avalanche and previous-hash chaining.',
    },
    commonMistakes: [
      {
        slip: 'Saying data stored on a public blockchain like Bitcoin/Ethereum is automatically encrypted secret.',
        correction: 'Cryptographic **Hashing** proves integrity, NOT privacy! Plain ledger transactions (`wallet addresses + amounts`) sit completely transparent for public audit unless specifically encrypted or zero-knowledge wrapped!',
      },
      {
        slip: 'Claiming **Smart Contracts** are AI chatbots or legal contracts automatically.',
        correction: 'A Smart Contract is simply deterministic immutable code (`if payment_arrived -> release_token`) executing identically across validator nodes once triggered.',
      },
    ],
    examAnswerSkeleton: [
      'Draw crisp **Linked Hash-Chain Architecture** showing `PrevHash`, `MerkleRoot`, `Timestamp`, `Nonce`, and `Hash` arrows cleanly across Blocks $0, 1, 2$.',
      'Highlight **Centralized vs Distributed Ledger**, **SHA-256 Properties**, and **PoW vs PoS Consensus**.',
      'Compare **Public (Permissionless) vs Private vs Consortium** blockchains and real non-crypto uses (Supply Chain provenance, Land/Academic verifiable credentials, Smart Contracts).',
    ],
    checkYourself: [
      {
        q: 'Why is Bitcoin’s **SHA-256** hash distinct from reversible **AES Encryption**?',
        a: 'AES uses a secret key to encrypt AND decrypt plaintext back intact, whereas SHA-256 maps arbitrary inputs one-way down into a fixed $256$-bit fingerprint that CANNOT be reversed!',
      },
      {
        q: 'Why can’t you overwrite or `DELETE` a mistaken entry stored on an immutable blockchain?',
        a: 'Distributed consensus rejects altered historical blocks cleanly—corrections instead append a **new compensating reversal transaction** preserving full audit history!',
      },
    ],
  },

  'cfet:4:6': {
    intuition:
      'Think of **Data Science** as turning messy oceans of unrefined crude telemetry into actionable executive insight across the **3-Circle Intersection** of Computer Science/Programming, Mathematics/Statistics, and real Domain Expertise! Raw logs rarely arrive clean: spending $70\\%$ of project effort scrubbing missing gaps, duplicates, and outliers (**Wrangling & EDA**) transforms raw records across the **Descriptive $\\to$ Diagnostic $\\to$ Predictive $\\to$ Prescriptive** analytics ladder cleanly.',
    definition:
      'Data Science extracts evidence-backed decisions from structured and unstructured data via an iterative lifecycle (**Define $\\to$ Collect $\\to$ Clean/Wrangle $\\to$ EDA $\\to$ Model $\\to$ Evaluate $\\to$ Deploy/Monitor**) uniting Stats, CS, and Domain knowledge.',
    keyResults: [
      {
        formula: '$$\\text{Data Science} = \\text{CS/Engineering} + \\text{Math/Statistics} + \\text{Domain Context}; \\qquad \\text{Big Data 5 V’s: Volume, Velocity, Variety, Veracity, Value}$$',
        condition: 'Remember **Correlation $\\neq$ Causation**: two trends climbing together (ice cream sales & drowning!) may share a hidden third *confounder* (summer heat)!',
        units: 'Mean/Median, IQR, RMSE, Analytics levels',
      },
    ],
    derivation: [
      'Walk the **4 Analytics Levels** upward in decision value: **Descriptive** ("What happened last quarter?") $\\to$ **Diagnostic** ("Why did defect rate spike?") $\\to$ **Predictive** ("Which transformers likely fail next month?") $\\to$ **Prescriptive** ("Optimal crew schedule maximizing uptime under budget!").',
      'Clean raw Big Data spanning the **5 V’s**: massive **Volume**, streaming **Velocity**, heterogeneous structured/unstructured **Variety**, noisy trustworthiness **Veracity**, and business impact **Value**.',
      'During **EDA**, pick **Median + IQR** on skewed income/sensor outliers (resistant!) instead of Mean/SD which extreme spikes distort.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Choosing Mean vs Median under outliers + classifying Analytics tiers + 5 V’s',
        method: 'Symmetric noise $\\to$ Mean/SD; Skewed outliers (`house wealth, burst latency spikes`) $\\to$ Median & IQR; catch Data Leakage (`normalizing across Train+Test together`!) before modeling.',
      },
    ],
    workedExample: {
      title: 'Mean vs Median robustness check and Big Data 5-V diagnosis on IoT sensor logs',
      given: [
        'Five hourly substation sensor latency pings (in $\\text{ms}$): `[12, 14, 15, 13, 446]` (one transient spike $446\\text{ ms}$)',
      ],
      steps: [
        'Arithmetic **Mean** pulls severely skewed upward: $(12 + 14 + 15 + 13 + 446) / 5 = 500 / 5 = \\mathbf{100.0\\text{ ms}}$ (misleads SLA reports completely!).',
        'Sort sample `[12, 13, 14, 15, 446]` and pick middle element **Median $= \\mathbf{14.0\\text{ ms}}$**—accurately reflecting $80\\%$ typical normal operation despite a $30\\times$ spike!',
        'Flag spike under **Veracity** (glitch vs true anomaly audit) before blindly deleting or feeding mean imputation into Predictive models.',
      ],
      answer: 'Outlier pulls Mean to deceptive $100.0\\text{ ms}$, while Median stays robust at $14.0\\text{ ms}$—mandating IQR/skew awareness during EDA.',
    },
    commonMistakes: [
      {
        slip: 'Inferring direct cause-and-effect immediately from a high Pearson correlation $r = 0.92$.',
        correction: '**Correlation $\\neq$ Causation**—always check confounding variables, reverse causality, or pure spurious coincidence via controlled experiments (A/B tests)!',
      },
      {
        slip: 'Deleting every surprising extreme row blindly during Data Cleaning without domain checks.',
        correction: 'Removing genuine `446 ms` transformer overload transients blindly as "bad outliers" destroys the very early-warning fault signals your model needed to detect!',
      },
    ],
    examAnswerSkeleton: [
      'Draw the $3$-Circle **Data Science Venn Diagram** + circular $7$-step **Data Science Lifecycle**.',
      'Explain **Structured vs Unstructured Data**, **Big Data 5 V’s**, and **Mean vs Median + EDA Charts (Histogram, Boxplot, Scatter, Heatmap)**.',
      'Contrast **Descriptive, Diagnostic, Predictive, and Prescriptive** analytics cleanly.',
    ],
    checkYourself: [
      {
        q: 'Contrast **Data Cleaning** (`Missing values, Duplicates, Outliers`) from **Feature Engineering**.',
        a: 'Cleaning repairs noisy corrupted entries so data reflects reality accurately, whereas Feature Engineering derives richer informative predictors (`e.g. Peak-to-Average Power Ratio` from raw volts/amps)!',
      },
      {
        q: 'Why does **Concept Drift** break deployed ML dashboards months after shipping?',
        a: 'Real-world distributions shift over seasons, inflation, or sensor aging—requiring automated telemetry monitoring and periodic model retraining!',
      },
    ],
  },
};
