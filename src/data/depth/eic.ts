import { TopicDepth } from '@/types/syllabus';

export const EIC_DEPTH: Record<string, TopicDepth> = {
  'eic:0:0': {
    intuition:
      'Think of the Constitution of India as the root kernel specification of a complex operating system, while ordinary Acts of Parliament and administrative orders are user-space applications running on top of it. Just as an OS kernel defines hardware privilege rings, memory boundaries, and system-call contracts so no user process can hijack the machine, the Constitution defines institutional powers and individual rights so no ruling majority can govern arbitrarily. This doctrine of legally bounded power is **Constitutionalism**: having a constitution merely means a rulebook exists, whereas constitutionalism means the state is actually constrained by it. Whenever a statute violates those kernel invariants (such as Part III rights or Seventh Schedule competence), **Article 13** and judicial review terminate that invalid provision as *ultra vires*.',
    definition:
      'The Constitution of India is the supreme fundamental law (Grundnorm) of the Republic that establishes the framework, powers, procedures, and mutual restraints of the Legislature, Executive, and Judiciary while guaranteeing enforceable Fundamental Rights and articulating national governance ideals.',
    keyResults: [
      {
        formula:
          '$\\text{Article 13: } \\text{Any law inconsistent with Part III} \\implies \\text{Void to the extent of inconsistency}$',
        condition:
          'Applies to pre-Constitution laws (Art. 13(1), Doctrine of Eclipse) and post-Constitution laws (Art. 13(2), void ab initio against Fundamental Rights)',
        units: 'Constitutional Validity',
      },
      {
        formula:
          '$\\text{Constitutionalism} \\iff \\text{Written Supremacy} + \\text{Separation of Powers} + \\text{Judicial Review} + \\text{Rule of Law}$',
        condition: 'Presence of a written document alone is insufficient without enforceable limits on state power',
      },
      {
        formula:
          '$\\text{Three Coordinate Organs} = \\text{Legislature (Enacts)} + \\text{Executive (Implements)} + \\text{Judiciary (Adjudicates)}$',
        condition:
          'India follows functional separation with checks and balances rather than watertight separation (e.g., Ministers sit in Parliament under Art. 75(5))',
      },
      {
        formula:
          '$\\text{Legislative Competence (Art. 246 \& Seventh Schedule)} = \\text{List I (Union)} \\cup \\text{List II (State)} \\cup \\text{List III (Concurrent)}$',
        condition:
          'Under Art. 254, Union law prevails over repugnant State law on a Concurrent List subject unless the State law receives Presidential assent',
        units: '3 Legislative Lists',
      },
    ],
    derivation: [
      'Stage 1 — Source of Mandate: Popular sovereignty flows from "We, the People of India" (Preamble) into the supreme constitutional text rather than from any monarch or sitting Parliament.',
      'Stage 2 — Institutional Allocation: Part V (Union) and Part VI (States) assign lawmaking to Legislatures, policy execution to Political Executives accountable to the lower House, and dispute resolution to an integrated Judiciary.',
      'Stage 3 — Power Bounding via Fundamental Rights: Part III (Arts. 12–35) creates negative and positive restraints on "the State" (Art. 12), shielding civil liberties from transient legislative majorities.',
      'Stage 4 — Consistency Filter (Art. 13): When any Act, Ordinance, Rule, or Notification is challenged, courts test both legislative competence (Seventh Schedule) and Fundamental Rights compliance (Part III).',
      'Stage 5 — Invalidation Remedies: Under the Doctrine of Severability, only the offending clauses are struck down if separable; if inextricably mixed, the entire statute is declared void.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Constitutionality Check of a Statute or Executive Order',
        method:
          'Verify whether the body falls under "State" (Art. 12), test legislative competence under Art. 246 (Seventh Schedule), check Part III compliance under Art. 13, and apply Severability to see if valid sections survive.',
      },
      {
        pattern: 'Distinguishing Constitution from Constitutionalism',
        method:
          'Contrast the formal legal document (Constitution) against the political-legal principle of limited government, Rule of Law, and independent judicial review (Constitutionalism).',
      },
      {
        pattern: 'Separation of Powers vs Checks and Balances Analysis',
        method:
          'Cite horizontal allocation across Legislature, Executive, and Judiciary, then demonstrate intentional overlap (Parliamentary Executive responsibility, Judicial Review, Art. 50 directive).',
      },
    ],
    workedExample: {
      title: 'Evaluating a Hypothetical State Act Under Article 13 and Doctrine of Severability',
      given: [
        'A State Legislature passes a 5-section Public Safety Act',
        'Sections 1–4 regulate traffic licensing and fire exits cleanly within State List competence',
        'Section 5 bans all peaceful public assemblies without exception, violating Art. 19(1)(b)',
      ],
      steps: [
        'Step 1 — State Identification: Check Art. 12; a State Legislature is unambiguously "the State" bound by Part III.',
        'Step 2 — Competence Check: Under Art. 246 and Seventh Schedule List II (public order/local police), the State is competent to legislate on traffic safety.',
        'Step 3 — Art. 13(2) Test: Section 5 imposes a blanket ban violating the fundamental freedom to assemble peaceably without arms under Art. 19(1)(b) and exceeds reasonable restrictions under Art. 19(3).',
        'Step 4 — Doctrine of Severability: Inspect whether Sections 1–4 can operate independently once Section 5 is removed; since traffic licensing does not depend on the assembly ban, Section 5 is severable.',
      ],
      answer:
        'Section 5 is void ab initio under Art. 13(2), while Sections 1–4 remain valid and enforceable under the Doctrine of Severability.',
    },
    commonMistakes: [
      {
        slip: 'Equating "having a written Constitution" with "having Constitutionalism".',
        correction:
          'An authoritarian regime can possess a written constitution on paper; Constitutionalism exists only when state power is effectively constrained by Rule of Law, enforceable rights, and independent courts.',
      },
      {
        slip: 'Claiming India enforces strict watertight separation of powers like the US Presidential system.',
        correction:
          'India operates a parliamentary model where Union and State Ministers must be members of the Legislature (Arts. 75 and 164), combining functional separation with legislative accountability and checks and balances.',
      },
      {
        slip: 'Treating Art. 13 as allowing courts to strike down every disliked policy.',
        correction:
          'Courts strike down laws only when they exceed legislative competence or violate constitutional provisions such as Part III or the Basic Structure—not merely because a policy is unpopular.',
      },
    ],
    examAnswerSkeleton: [
      'Define the Constitution of India as the supreme organic law (Grundnorm) establishing state organs and citizen rights.',
      'Explain Constitutionalism as limited, accountable governance under the Rule of Law rather than arbitrary discretion.',
      'Outline horizontal separation of powers (Legislature, Executive, Judiciary) paired with mutual checks and balances.',
      'Cite Article 13 and judicial review showing how inconsistent statutes are declared ultra vires (Doctrines of Severability and Eclipse).',
      'Contrast constitutional law (higher norm requiring Art. 368 procedure) with ordinary statutory law (simple majority, subordinate to the Constitution).',
    ],
    checkYourself: [
      {
        q: 'Why can an ordinary Act of Parliament never override an unambiguous provision of the Constitution?',
        a: 'Because Parliament derives its lawmaking power from the Constitution itself; under Art. 13 and constitutional supremacy, any ordinary statute contradicting the Constitution is ultra vires and void.',
      },
      {
        q: 'What is the difference between Doctrine of Eclipse (Art. 13(1)) and void ab initio (Art. 13(2))?',
        a: 'Pre-Constitution laws inconsistent with Part III become dormant (eclipsed) rather than wiped out from birth, whereas post-Constitution laws violating Part III are void from inception.',
      },
      {
        q: 'Which Article defines "the State" for enforcing Part III restraints?',
        a: 'Article 12, which includes the Government and Parliament of India, State Governments and Legislatures, and all local or other statutory bodies within Indian territory or under Union control.',
      },
    ],
  },

  'eic:0:1': {
    intuition:
      'A nation’s constitution is rarely written on a blank sheet; it resembles a major legacy-system migration where proven administrative modules are retained while core governance permissions are rewritten from colonial rule to democratic sovereignty. The framers kept nearly three-quarters of the structural machinery from the **Government of India Act 1935** (federal lists, provincial governors, judiciary, public service commissions) because administrators already knew how those gears worked. Then the **Constituent Assembly**—convened under the **1946 Cabinet Mission Plan**—replaced imperial subordination with **Nehru’s Objectives Resolution**, universal adult franchise, and Fundamental Rights. After **2 years, 11 months, and 18 days** of line-by-line debate, the text was adopted on **26 November 1949** and fully commenced on **26 January 1950** to honor the 1930 *Purna Swaraj* pledge.',
    definition:
      'The historical perspective of the Indian Constitution traces the evolution from colonial constitutional Acts—notably 1909, 1919, and the Government of India Act 1935—through the Constituent Assembly deliberations (1946–1949) under the Cabinet Mission Plan to the Republic’s commencement on 26 January 1950.',
    keyResults: [
      {
        formula:
          '$\\text{Pre-1947 Milestones}: \\text{GoI Act 1909} \\to \\text{GoI Act 1919 (Dyarchy)} \\to \\text{GoI Act 1935 (Federal Blueprint)}$',
        condition:
          'The GoI Act 1935 introduced three legislative lists, Provincial Autonomy, and a Federal Court, supplying the administrative spine of the 1950 text',
      },
      {
        formula:
          '$\\text{Drafting Duration} = 2\\text{ years},\\; 11\\text{ months},\\; 18\\text{ days} \\quad (9\\text{ Dec } 1946 \\longrightarrow 26\\text{ Nov } 1949)$',
        condition:
          'Drafting Committee (7 members) appointed on 29 August 1947 under Chairman Dr. B. R. Ambedkar; Constituent Assembly President: Dr. Rajendra Prasad',
        units: 'Drafting Span',
      },
      {
        formula:
          '$\\text{26 Nov 1949 (Adoption / Art. 394 Immediate Clauses)} \\neq \\text{26 Jan 1950 (Full Commencement / Republic Day)}$',
        condition:
          '26 Jan was chosen to commemorate the 26 January 1930 Purna Swaraj declaration from the 1929 Lahore Session',
        units: 'Constitutional Dates',
      },
    ],
    derivation: [
      'Stage 1 — Colonial Statutes (1909–1935): Indian Councils Act 1909 introduced separate electorates; GoI Act 1919 introduced provincial dyarchy and central bicameralism; GoI Act 1935 established provincial autonomy, three legislative lists, Governor powers, and the Federal Court.',
      'Stage 2 — Cabinet Mission Plan (1946): Created the Constituent Assembly via indirect election from provincial assemblies to draft an independent constitution.',
      'Stage 3 — Assembly Organization (Dec 1946): First sitting on 9 Dec 1946 (temporary Chair Dr. Sachchidananda Sinha); Dr. Rajendra Prasad elected permanent President on 11 Dec 1946; Jawaharlal Nehru moved the Objectives Resolution on 13 Dec 1946.',
      'Stage 4 — Drafting Committee Work (Aug 1947–Nov 1949): Seven-member Drafting Committee formed on 29 Aug 1947 chaired by Dr. B. R. Ambedkar, scrutinizing proposals and incorporating global democratic best practices.',
      'Stage 5 — Adoption and Commencement: Adopted on 26 Nov 1949 (citizenship, elections, and provisional Parliament clauses enforced via Art. 394); remaining Constitution commenced on 26 Jan 1950, repealing the GoI Act 1935 and Indian Independence Act 1947 (Art. 395).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Chronological Sequencing of Constitutional Landmarks',
        method:
          'Anchor the five exact dates in order: GoI Act 1935 -> 9 Dec 1946 (1st sitting) -> 13 Dec 1946 (Objectives Resolution) -> 29 Aug 1947 (Drafting Committee) -> 26 Nov 1949 (Adoption) -> 26 Jan 1950 (Commencement).',
      },
      {
        pattern: 'Tracing Structural Lineage from GoI Act 1935',
        method:
          'List concrete structures carried forward (Federal Scheme, Governor office, Judiciary, Public Service Commissions, Emergency provisions, three Lists) and contrast them with new democratic elements (Fundamental Rights, Universal Adult Suffrage).',
      },
      {
        pattern: 'Differentiating Adoption Day vs Commencement Day',
        method:
          'Cite Art. 394 for provisions effective immediately on 26 Nov 1949 (Constitution Day) and explain the historical 1930 Purna Swaraj link behind 26 Jan 1950 (Republic Day).',
      },
    ],
    workedExample: {
      title: 'Auditing Legal Effectivity Across 26 November 1949 vs 26 January 1950',
      given: [
        'Date A: 26 November 1949 (Adoption in the Preamble & Art. 394)',
        'Date B: 26 January 1950 (Date of Commencement under Art. 394)',
        'Three constitutional areas: Citizenship (Arts. 5–9), Elections (Art. 324), and Fundamental Rights Enforcement (Art. 32)',
      ],
      steps: [
        'Step 1 — Check Art. 394 Rule: Art. 394 explicitly specifies that Articles 5, 6, 7, 8, 9, 60, 324, 366, 367, 379, 380, 388, 391, 392, 393, and 394 itself came into force immediately on 26 November 1949.',
        'Step 2 — Map Citizenship & Elections: Arts. 5–9 (Citizenship) and Art. 324 (Election Commission) took effect on 26 Nov 1949 to manage partition-era citizenship and prepare democratic institutions.',
        'Step 3 — Map Remainder of Constitution: Part III (including Art. 32) and the bulk of the Constitution waited until 26 January 1950, when India became a Sovereign Democratic Republic.',
        'Step 4 — Verify Repeals: Under Art. 395, the Indian Independence Act 1947 and Government of India Act 1935 stood repealed upon commencement.',
      ],
      answer:
        'Citizenship (Arts. 5–9) and Art. 324 commenced on 26 Nov 1949 under Art. 394; Fundamental Rights (Part III / Art. 32) and the full Republic framework commenced on 26 Jan 1950.',
    },
    commonMistakes: [
      {
        slip: 'Writing that the entire Constitution came into force on 26 November 1949.',
        correction:
          '26 Nov 1949 is Adoption Day (when only Art. 394 listed transitional clauses took effect); full Commencement / Republic Day is 26 January 1950.',
      },
      {
        slip: 'Confusing the President of the Constituent Assembly with the Chairman of the Drafting Committee.',
        correction:
          'Dr. Rajendra Prasad was the elected President of the Constituent Assembly; Dr. B. R. Ambedkar was the Chairman of the 7-member Drafting Committee.',
      },
      {
        slip: 'Claiming the Constituent Assembly was elected by universal adult suffrage.',
        correction:
          'Under the 1946 Cabinet Mission Plan, members were indirectly elected by existing provincial legislative assemblies (plus princely state nominees), while universal adult suffrage was instituted by the Constitution itself (Art. 326).',
      },
    ],
    examAnswerSkeleton: [
      'Summarize colonial foundations: Indian Councils Act 1909, GoI Act 1919 (dyarchy), and GoI Act 1935 (federal lists, provincial autonomy, administrative skeleton).',
      'Explain Constituent Assembly formation via the 1946 Cabinet Mission Plan, first meeting (9 Dec 1946), and Objectives Resolution (13 Dec 1946).',
      'State Drafting Committee leadership (Dr. B. R. Ambedkar, 29 Aug 1947) and Assembly Presidency (Dr. Rajendra Prasad) across 2 years, 11 months, 18 days.',
      'Distinguish Adoption (26 Nov 1949, Art. 394 immediate clauses) from Commencement (26 Jan 1950, honoring the 1930 Purna Swaraj declaration).',
    ],
    checkYourself: [
      {
        q: 'Which colonial Act supplied most of the administrative and federal framework of the 1950 Constitution?',
        a: 'The Government of India Act 1935 (three legislative lists, Governor office, Public Service Commissions, Federal Court structure, emergency powers).',
      },
      {
        q: 'Who moved the Objectives Resolution in the Constituent Assembly and on what date?',
        a: 'Jawaharlal Nehru moved the Objectives Resolution on 13 December 1946; its ideals later crystallized into the Preamble.',
      },
      {
        q: 'Why was 26 January 1950 selected as the date of full commencement?',
        a: 'To honor 26 January 1930, observed across India as Purna Swaraj (Complete Independence) Day following the 1929 Lahore resolution.',
      },
    ],
    beyondSyllabus: {
      label: 'Constitutional Advisor & Calligraphic Heritage',
      summary:
        'Sir B. N. Rau served as Constitutional Advisor to the Constituent Assembly (preparing the initial draft scrutinized by the Drafting Committee), and Prem Behari Narain Raizada hand-calligraphed the original English Constitution.',
    },
  },

  'eic:0:2': {
    intuition:
      'Think of India’s constitutional architecture as a **hybrid fault-tolerant network**: in normal operation, traffic is decentralized across state nodes (Union and State Lists), yet during a system-wide crisis (National Emergency under Art. 352), the topology seamlessly switches into a single centralized master mode without rebooting. K. C. Wheare captured this dual personality as **"quasi-federal"**: federal in structural division of powers, yet unitary in spirit through single citizenship, an integrated judiciary, and centrally appointed Governors. Similarly, rather than locking every rule in concrete or leaving everything editable by simple vote, the Constitution blends **rigidity and flexibility** across three amendment tiers. Having both Union and State rules inside one single book explains why it is the world’s longest written constitution.',
    definition:
      'Salient features of the Indian Constitution are its defining structural characteristics: the longest written constitution, synthesis of global constitutional borrowings, quasi-federal balance (federal structure with unitary bias), blend of rigidity and flexibility, parliamentary democracy, integrated independent judiciary, secularism, single citizenship, and universal adult suffrage.',
    keyResults: [
      {
        formula:
          '$\\text{Original Size (1950)}: 395\\text{ Articles},\\; 22\\text{ Parts},\\; 8\\text{ Schedules} \\longrightarrow \\text{Expanded}: 25\\text{ Parts},\\; 12\\text{ Schedules}$',
        condition:
          'Covers both Union and State governance, administrative details, Schedules, and special regional provisions in a single document',
        units: 'Structural Scope',
      },
      {
        formula:
          '$\\text{Quasi-Federal} = \\underbrace{\\text{Written Supremacy} + \\text{3 Lists} + \\text{Rajya Sabha}}_{\\text{Federal}} \\;+\\; \\underbrace{\\text{Single Citizenship} + \\text{All-India Services} + \\text{Art. 352/356}}_{\\text{Unitary Bias}}$',
        condition:
          'Article 1 describes India as a "Union of States" (indestructible Union of destructible states—no state has a right to secede)',
      },
      {
        formula:
          '$\\text{Adult Suffrage (Art. 326)}: \\text{Age } \\ge 21 \\text{ (1950)} \\xrightarrow{\\text{61st CAA (1988)}} \\text{Age } \\ge 18$',
        condition:
          'Universal voting rights regardless of caste, creed, gender, wealth, or education from the Republic’s inception',
        units: 'Minimum Voting Age',
      },
      {
        formula:
          '$\\text{Key Global Sources}: \\text{UK (Parliamentary/Writs)} + \\text{USA (FR/Review)} + \\text{Ireland (DPSP)} + \\text{Canada (Strong Centre)} + \\text{Australia (Concurrent)}$',
        condition: 'Adapted to Indian socio-political realities rather than mechanically copied',
      },
    ],
    derivation: [
      'Stage 1 — Scale Requirement: Drafting rules for both Union and States, minority/tribal safeguards, and detailed administrative machinery produced the longest written constitution.',
      'Stage 2 — Federal-Unitary Calibration: Division of powers (Seventh Schedule), bicameral Parliament, and independent judiciary establish federalism; strong Centre (Canada model), single citizenship, unified courts, and Emergency provisions (Arts. 352, 356, 360) safeguard national unity.',
      'Stage 3 — Governance Engine Selection: Parliamentary form (UK model) chosen over Presidential stability to maximize day-to-day legislative accountability through collective responsibility (Arts. 75, 164).',
      'Stage 4 — Sovereignty vs Judicial Review Synthesis: Parliament can amend under Art. 368 (flexibility/rigidity blend), yet an integrated Judiciary enforces Part III and Basic Structure (preventing British-style unchecked parliamentary supremacy).',
      'Stage 5 — Democratic Inclusion: Single citizenship, Secular statehood, and Universal Adult Suffrage (Art. 326) bind diverse regions into one political demos.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Justifying "Quasi-Federal" or "Federal with Unitary Bias"',
        method:
          'Present 4 federal features (Seventh Schedule, written supremacy, Rajya Sabha, independent SC) paired side-by-side with 4 unitary features (single constitution/citizenship, Art. 155 Governor appointment, All-India Services Art. 312, Art. 352 Emergency shift).',
      },
      {
        pattern: 'Matching Borrowed Features to Foreign Constitutions',
        method:
          'Map UK (Parliamentary Govt, Rule of Law, Single Citizenship, Writs), USA (FR, Judicial Review, Impeachment), Ireland (DPSP), Canada (Strong Centre, Residuary Powers), Australia (Concurrent List, Joint Sitting), USSR (Fundamental Duties), Weimar Germany (Emergency FR suspension).',
      },
      {
        pattern: 'Comparing Rigidity and Flexibility',
        method:
          'Show how Art. 368 avoids the ultra-rigid US amendment threshold while prohibiting casual single-vote alteration of entrenched federal and rights clauses.',
      },
    ],
    workedExample: {
      title: 'Diagnostic Audit: Normal State Autonomy vs Emergency Unitary Shift',
      given: [
        'Subject: Agriculture / Police / State Public Order (Seventh Schedule, List II — State List)',
        'Condition 1: Normal peacetime governance',
        'Condition 2: Proclamation of National Emergency under Art. 352 is in force',
      ],
      steps: [
        'Step 1 — Peacetime Federal Mode (Art. 246(3)): In normal conditions, the State Legislature holds exclusive power to make laws on List II matters; Parliament cannot routinely encroach on List II.',
        'Step 2 — Unitary Shift Trigger (Art. 250): Once an Art. 352 Proclamation of Emergency is operational, Art. 250 empowers Parliament to make laws for the whole or any part of India on any matter in the State List.',
        'Step 3 — Conflict Rule (Art. 251): State Legislatures are not suspended from legislating, but if a State law is repugnant to Parliamentary law made under Art. 250, the Parliamentary law prevails while the Emergency operates.',
        'Step 4 — Sunset Check: Under Art. 250(2), such Parliamentary law on a State List subject ceases to have effect 6 months after the Emergency ceases to operate.',
      ],
      answer:
        'India behaves as a federation in Condition 1 (exclusive State List domain under Art. 246(3)) and converts smoothly into a unitary legislative system in Condition 2 (Art. 250), confirming its "quasi-federal" design.',
    },
    commonMistakes: [
      {
        slip: 'Assuming India offers dual citizenship (one national, one state) like the United States.',
        correction:
          'India strictly provides Single Citizenship across all States and Union Territories, reinforcing national unity.',
      },
      {
        slip: 'Calling the Indian Parliament "sovereign" in the unlimited British sense.',
        correction:
          'Unlike the UK Parliament, the Indian Parliament operates under a written Constitution; its statutes and amendments are subject to Judicial Review and the Basic Structure doctrine.',
      },
      {
        slip: 'Saying the term "Federal" appears prominently in Article 1.',
        correction:
          'Article 1 uses "Union of States" (not "Federation of States") to signify that Indian federalism is not the result of a compact among sovereign states and no state can secede.',
      },
    ],
    examAnswerSkeleton: [
      'State why the Indian Constitution is the world’s longest written constitution (originally 395 Articles, 22 Parts, 8 Schedules; now 25 Parts, 12 Schedules).',
      'Explain its global synthesis (GoI Act 1935 + UK, USA, Ireland, Canada, Australia, USSR, Weimar models).',
      'Analyze the quasi-federal design (Federal division of powers under Seventh Schedule vs Unitary features like single citizenship, integrated judiciary, Art. 352/356).',
      'Highlight the blend of rigidity and flexibility (simple majority vs Art. 368 special majority + state ratification).',
      'Conclude with parliamentary government, fundamental rights/DPSPs/duties balance, secularism, and universal adult suffrage (Art. 326).',
    ],
    checkYourself: [
      {
        q: 'Why does India have an "integrated judiciary" despite being federal?',
        a: 'Unlike the US dual-court system (separate federal and state court hierarchies), India operates one single judicial pyramid with the Supreme Court at the apex enforcing both Union and State laws.',
      },
      {
        q: 'Which Constitutional Amendment lowered the voting age under Art. 326 from 21 to 18?',
        a: 'The 61st Constitutional Amendment Act of 1988 (effective 1989).',
      },
      {
        q: 'Which three key features were drawn from the USA, Ireland, and Canada respectively?',
        a: 'USA: Fundamental Rights and Judicial Review; Ireland: Directive Principles of State Policy; Canada: Federation with a strong Centre and residuary powers.',
      },
    ],
  },

  'eic:0:3': {
    intuition:
      'Think of the **Preamble** as the README manifesto and architectural design contract at the top of a massive codebase: it does not execute system calls on its own (it is non-justiciable), yet every judge and legislator reads it to resolve ambiguity whenever the downstream code is unclear. Built directly from Jawaharlal Nehru’s **1946 Objectives Resolution**, it names the source of sovereignty ("We, the People of India"), defines the five-word identity of the state (**Sovereign, Socialist, Secular, Democratic, Republic**), and specifies four deliverables (**Justice, Liberty, Equality, Fraternity**). For decades courts debated whether this preface belonged inside the Constitution itself—until **Kesavananda Bharati (1973)** ruled that it IS an integral part and can be amended under Art. 368 only if its **Basic Structure** remains intact. That explains why the **42nd Amendment (1976)** could add "Socialist", "Secular", and "Integrity" without erasing the core republic.',
    definition:
      'The Preamble is the introductory philosophical statement of the Constitution of India that identifies the people as the ultimate source of power, defines the Republic’s nature (Sovereign, Socialist, Secular, Democratic, Republic), and proclaims its four core objectives (Justice, Liberty, Equality, Fraternity).',
    keyResults: [
      {
        formula:
          '$\\text{State Nature} = \\{\\text{Sovereign},\\; \\text{Socialist}^*,\\; \\text{Secular}^*,\\; \\text{Democratic},\\; \\text{Republic}\\}$',
        condition:
          '* "Socialist", "Secular" (and "and integrity") were inserted solely by the 42nd Constitutional Amendment Act, 1976',
      },
      {
        formula:
          '$\\text{4 Goals} = \\text{Justice (Social, Economic, Political)} + \\text{Liberty (5)} + \\text{Equality (Status, Opportunity)} + \\text{Fraternity}$',
        condition:
          'Liberty covers thought, expression, belief, faith, and worship; Fraternity secures individual dignity and national unity and integrity',
      },
      {
        formula:
          '$\\text{Berubari (1960): Not Part} \\xrightarrow{\\text{Overruled by}} \\text{Kesavananda Bharati (1973): Integral Part + Amendable} \\setminus \\text{Basic Structure}$',
        condition:
          'Preamble is non-justiciable on its own (neither creates independent powers nor overrides unambiguous Articles), yet guides constitutional interpretation',
      },
    ],
    derivation: [
      'Stage 1 — Ideological Blueprint (13 Dec 1946): Objectives Resolution moved by Jawaharlal Nehru sets out popular sovereignty, equality, and minority safeguards.',
      'Stage 2 — Adoption Date Anchor: Enacted on 26 November 1949; Preamble intentionally retained 26 Nov 1949 inside its concluding sentence even though full commencement occurred on 26 Jan 1950.',
      'Stage 3 — Berubari Union (1960): Supreme Court held the Preamble reveals the general purpose of the framers ("key to the minds of the makers") but is NOT an operative part of the Constitution.',
      'Stage 4 — Kesavananda Bharati (1973): Supreme Court overturned Berubari, holding that the Preamble belongs inseparably inside the Constitution and remains amendable under Art. 368 provided its Basic Structure stands intact.',
      'Stage 5 — 42nd Amendment (1976): Parliament amended the Preamble for the first and only time, adding "Socialist", "Secular", and "and integrity".',
    ],
    standardProblemTypes: [
      {
        pattern: 'Unpacking the Five State-Nature Keywords',
        method:
          'Define each precisely: Sovereign (external/internal independence), Socialist (democratic socialism/welfare), Secular (equal state respect for all faiths, no state religion), Democratic (popular election + rule of law), Republic (elected Head of State, no hereditary monarchy).',
      },
      {
        pattern: 'Testing Preamble Amendability & Basic Structure',
        method:
          'Contrast Berubari Union (1960) with Kesavananda Bharati (1973); verify that Art. 368 applies to the Preamble ONLY if core Basic Structure pillars (sovereignty, democracy, secularism, republic) are preserved.',
      },
      {
        pattern: 'Mapping Justice, Liberty, Equality, Fraternity Sub-Dimensions',
        method:
          'Enumerate exact constitutional sub-terms: 3 Justices (Social, Economic, Political), 5 Liberties (Thought, Expression, Belief, Faith, Worship), 2 Equalities (Status, Opportunity), 2 Fraternity pillars (Dignity of individual, Unity & Integrity of Nation).',
      },
    ],
    workedExample: {
      title: 'Testing a Hypothetical Amendment Deleting "Secular" from the Preamble',
      given: [
        'Proposed Bill: Constitutional Amendment Bill under Art. 368 to delete the word "Secular" added in 1976',
        'Precedents: Kesavananda Bharati (1973) and S.R. Bommai (1994)',
        'Question: Because Parliament added "Secular" via the 42nd Amendment, can a future Parliament delete it by Special Majority?',
      ],
      steps: [
        'Step 1 — Amendability Check: Under Kesavananda Bharati (1973), the Preamble is part of the Constitution and can be amended under Art. 368.',
        'Step 2 — Basic Structure Filter: Art. 368 cannot destroy or alter the Basic Structure of the Constitution.',
        'Step 3 — Substantive Classification: In S.R. Bommai (1994), the Supreme Court affirmed that Secularism is an intrinsic feature of the Basic Structure (already embedded in Arts. 14, 15, 25–28 even before 1976).',
        'Step 4 — Legal Outcome: Deleting "Secular" to convert India into a theocratic or majoritarian state destroys a Basic Structure pillar and would fail judicial review, even if passed by Special Majority.',
      ],
      answer:
        'Invalid under judicial review: although the Preamble is amendable under Art. 368, Secularism is part of the Basic Structure and cannot be abrogated.',
    },
    commonMistakes: [
      {
        slip: 'Claiming "Socialist" and "Secular" were in the original 1950 Preamble.',
        correction:
          'The 1950 Preamble read "Sovereign Democratic Republic" and "unity of the Nation"; "Socialist", "Secular", and "and integrity" were added in 1976 by the 42nd Amendment.',
      },
      {
        slip: 'Equating "Republic" with "Democracy" as synonyms.',
        correction:
          'Democracy means rule by elected representatives; Republic specifically means the Head of State (President) is elected rather than a hereditary monarch (unlike the UK, which is a democracy but a constitutional monarchy).',
      },
      {
        slip: 'Treating the Preamble as directly enforceable via writs like Part III Rights.',
        correction:
          'The Preamble is non-justiciable on its own; citizens invoke Part III (e.g., Art. 14 or Art. 25) to enforce those ideals in court.',
      },
    ],
    examAnswerSkeleton: [
      'Trace origin to Jawaharlal Nehru’s Objectives Resolution (13 Dec 1946) and quote the opening source: "We, the People of India".',
      'Explain the 5 adjectives defining State nature: Sovereign, Socialist (1976), Secular (1976), Democratic, Republic.',
      'Detail the 4 objectives: Justice (Social, Economic, Political), Liberty (5 forms), Equality (Status & Opportunity), and Fraternity (Dignity + Unity & Integrity).',
      'State the 42nd Amendment (1976) modifications ("Socialist", "Secular", "Integrity").',
      'Summarize judicial status: non-justiciable interpretive guide; Berubari (1960) overruled by Kesavananda Bharati (1973) making it an integral part subject to Basic Structure.',
    ],
    checkYourself: [
      {
        q: 'Which three terms were inserted into the Preamble by the 42nd Amendment Act of 1976?',
        a: '"Socialist", "Secular", and "Integrity" (changing "unity of the Nation" to "unity and integrity of the Nation").',
      },
      {
        q: 'How did Kesavananda Bharati (1973) change the judicial view of the Preamble compared to Berubari (1960)?',
        a: 'Berubari held the Preamble was not part of the Constitution; Kesavananda overruled that view, holding it IS an integral part and amendable under Art. 368 without violating the Basic Structure.',
      },
      {
        q: 'What exact date appears inside the text of the Preamble?',
        a: '26 November 1949 ("this twenty-sixth day of November, 1949, do hereby adopt, enact and give to ourselves this Constitution").',
      },
    ],
  },

  'eic:1:0': {
    intuition:
      'Think of Part III (**Articles 12–35**) as hardware-enforced security permissions and **Article 32** as a direct kernel interrupt line to the Supreme Court. Even if an application (the Executive or Legislature) tries to violate a user’s protected boundaries, the citizen does not have to beg intermediate bureaucratic layers—they can trigger a **Prerogative Writ** straight at the Supreme Court (Art. 32) or a High Court (Art. 226). Originally the Constitution listed seven groups of Fundamental Rights, until the **44th Amendment (1978)** moved the Right to Property out of Part III into **Article 300A**, leaving six active groups. Furthermore, under *Maneka Gandhi (1978)*, **Articles 14, 19, and 21** operate together as a **"Golden Triangle"** ensuring any law restricting liberty must be fair, non-arbitrary, and reasonable.',
    definition:
      'Fundamental Rights under Part III (Articles 12–35) are justiciable civil and human liberties guaranteed primarily against state action, grouped into six broad categories and directly enforceable through five prerogative writs under Article 32 (Supreme Court) and Article 226 (High Courts).',
    keyResults: [
      {
        formula:
          '$\\text{Part III (Arts. 12–35)} = \\text{Eq }(14\\text{–}18) + \\text{Free }(19\\text{–}22) + \\text{Exploit }(23\\text{–}24) + \\text{Rel }(25\\text{–}28) + \\text{Cult }(29\\text{–}30) + \\text{Remedy }(32)$',
        condition:
          'Art. 31 (Right to Property) was deleted from Part III by the 44th CAA (1978) and relocated as a legal/constitutional right under Art. 300A',
        units: '6 Active Categories',
      },
      {
        formula:
          '$\\text{Citizens Only} = \\{15, 16, 19, 29, 30\\} \\quad \\subsetneq \\quad \\text{All Persons} = \\{14, 20, 21, 21\\text{A}, 22, 23, 24, 25\\text{–}28\\}$',
        condition: 'Foreigners enjoy equality before law (Art. 14) and life/liberty (Art. 21), but not Art. 19 six freedoms or public employment equality (Art. 16)',
      },
      {
        formula:
          '$\\text{Golden Triangle} = \\text{Art. 14 (Non-arbitrariness)} + \\text{Art. 19 (6 Freedoms)} + \\text{Art. 21 (Life \\& Fair Procedure)}$',
        condition:
          'Established in Maneka Gandhi (1978): any procedure depriving life or personal liberty must be just, fair, and reasonable—not arbitrary',
      },
      {
        formula:
          '$\\text{Art. 32 (SC: FR Only, itself an FR)} \\quad \\text{vs} \\quad \\text{Art. 226 (HC: FR + Any Other Legal Right)}$',
        condition:
          'Five Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto; High Court writ scope is wider in subject matter than Supreme Court',
      },
    ],
    derivation: [
      'Stage 1 — Violation Trigger: A citizen or affected person identifies an infringement of a Part III right by "the State" (Art. 12) or, for horizontal rights like Art. 17/23/24, even private actors.',
      'Stage 2 — Forum Selection (Art. 32 vs Art. 226): Petitioner files a Writ Petition directly in the Supreme Court under Art. 32 (which itself is a Fundamental Right, hence SC cannot dismiss on lack of alternative remedy alone) OR in the jurisdictional High Court under Art. 226 (which covers both FRs and ordinary legal rights).',
      'Stage 3 — Writ Selection Logic: Match the defect to the exact writ—(a) Illegal physical detention -> Habeas Corpus; (b) Refusal of mandatory public duty -> Mandamus; (c) Lower tribunal exceeding jurisdiction mid-proceeding -> Prohibition; (d) Lower tribunal already passed illegal order -> Certiorari; (e) Unlawful holder of substantive public office -> Quo Warranto.',
      'Stage 4 — Substantive Scrutiny (Golden Triangle): Court tests the offending law or order against Art. 14 (rational classification, non-arbitrariness), Art. 19(2)–(6) (reasonable restrictions), and Art. 21 (fair, just, and reasonable procedure).',
      'Stage 5 — Remedy Execution: Court issues the appropriate writ quashing the order, releasing the detainee, or compelling public duty under Art. 13/32/226.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Selecting the Exact Prerogative Writ for a Fact Pattern',
        method:
          'Identify whether the grievance involves illegal custody (Habeas Corpus), non-performance of public duty (Mandamus), pending excess of tribunal jurisdiction (Prohibition), completed erroneous judicial/quasi-judicial order (Certiorari), or usurpation of public office (Quo Warranto).',
      },
      {
        pattern: 'Mapping Specific Sub-Articles and Reasonable Restrictions',
        method:
          'Recall exact boundaries: Art. 19 has 6 freedoms (Speech, Assembly, Association, Movement, Residence, Profession—property 19(1)(f) deleted); Art. 20 covers ex post facto, double jeopardy, self-incrimination; Art. 22 covers arrest safeguards.',
      },
      {
        pattern: 'Contrasting Art. 32 vs Art. 226 Jurisdiction',
        method:
          'Note that Art. 32 is itself a Fundamental Right restricted to Part III nationwide, whereas Art. 226 is discretionary/constitutional and extends to "any other purpose" (statutory/legal rights) within the High Court’s territory.',
      },
    ],
    workedExample: {
      title: 'Multi-Writ Grievance Routing Under Articles 32 and 226',
      given: [
        'Event 1: A journalist is detained in custody for 5 days without being produced before a Magistrate within 24 hours (Art. 22(2) breach)',
        'Event 2: A municipal licensing officer refuses to process an eligible citizen’s statutory trade permit without giving reasons',
        'Event 3: A district quasi-judicial tribunal continues hearing a land dispute outside its statutory jurisdiction',
        'Event 4: A retired official unlawfully occupies a statutory public board seat after exceeding the maximum age limit',
      ],
      steps: [
        'Step 1 — Event 1 Check: Illegal detention violates Art. 21 and Art. 22(2) (24-hour magistrate rule). Remedy: Writ of Habeas Corpus ("to have the body") ordering immediate production and release if detention is unlawful.',
        'Step 2 — Event 2 Check: A public officer refuses a mandatory statutory duty affecting Art. 19(1)(g) / Art. 14. Remedy: Writ of Mandamus commanding performance of the official public duty.',
        'Step 3 — Event 3 Check: Proceedings are still PENDING before an inferior tribunal lacking jurisdiction. Remedy: Writ of Prohibition (preventive) halting the tribunal before an order is issued (had the order already been issued, Certiorari would quash it).',
        'Step 4 — Event 4 Check: A person claims a substantive public office without legal qualification. Remedy: Writ of Quo Warranto, which any public-spirited citizen may file to oust the usurper.',
      ],
      answer:
        'Event 1 -> Habeas Corpus (Art. 32/226); Event 2 -> Mandamus; Event 3 -> Prohibition (preventive, pending); Event 4 -> Quo Warranto.',
    },
    commonMistakes: [
      {
        slip: 'Confusing Prohibition and Certiorari as interchangeable writs.',
        correction:
          'Prohibition is issued BEFORE a lower court/tribunal completes proceedings ("preventive"), while Certiorari is issued AFTER an order is passed to quash it ("curative").',
      },
      {
        slip: 'Listing Right to Property as one of the active Fundamental Rights in Part III.',
        correction:
          'The 44th Amendment (1978) removed Art. 31 and Art. 19(1)(f) from Part III and placed Right to Property as a constitutional legal right under Art. 300A (remediable via Art. 226, not Art. 32).',
      },
      {
        slip: 'Claiming Art. 19 freedoms apply to foreign nationals or are completely absolute.',
        correction:
          'Art. 19 applies ONLY to Indian citizens and is explicitly subject to reasonable restrictions under Arts. 19(2)–19(6) (such as sovereignty, public order, defamation, and morality).',
      },
    ],
    examAnswerSkeleton: [
      'Define Part III (Arts. 12–35) as justiciable civil liberties ("Magna Carta of India") enforceable against the State (Art. 12) via Art. 13.',
      'Enumerate the 6 groups with exact ranges: Equality (14–18), Freedom (19–22, 21A), Against Exploitation (23–24), Religion (25–28), Cultural & Educational (29–30), Constitutional Remedies (32).',
      'Highlight Art. 21 and the Golden Triangle (Arts. 14, 19, 21) broadened in Maneka Gandhi (1978).',
      'Explain Art. 32 ("Heart and Soul" per Dr. B. R. Ambedkar) and define all 5 Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto.',
      'Note the 44th Amendment relocation of Right to Property to Art. 300A and the citizen-only vs all-person distinction.',
    ],
    checkYourself: [
      {
        q: 'Which five Articles of Part III are available exclusively to Citizens of India and not foreigners?',
        a: 'Articles 15, 16, 19, 29, and 30.',
      },
      {
        q: 'Why is High Court writ jurisdiction under Art. 226 broader than Supreme Court jurisdiction under Art. 32?',
        a: 'Art. 32 is restricted to enforcing Fundamental Rights (Part III), whereas Art. 226 empowers High Courts to issue writs both for Fundamental Rights and "for any other purpose" (ordinary legal/statutory rights).',
      },
      {
        q: 'Under Art. 19, how many freedoms exist today and which one was deleted in 1978?',
        a: 'Six freedoms exist (Speech & Expression, Peaceful Assembly, Association, Movement, Residence, Profession); the seventh—Right to acquire, hold and dispose of property under Art. 19(1)(f)—was deleted by the 44th Amendment.',
      },
    ],
  },

  'eic:1:1': {
    intuition:
      'Rights without reciprocal responsibility act like an electrical grid where every node draws current while nobody maintains the wiring: eventually the infrastructure collapses. The original 1950 Constitution had no explicit list of citizen duties, assuming civic responsibility would follow naturally. In **1976**, on the recommendation of the **Swaran Singh Committee** (inspired by the USSR Constitution), the **42nd Amendment** inserted **Part IV-A (Article 51A)** with 10 Fundamental Duties, and the **86th Amendment (2002)** added an 11th duty for parents/guardians regarding education. Even though courts cannot issue a writ straight from Art. 51A alone, Parliament backs them with binding statutes—and clauses **(g)** (ecology) and **(h)** (scientific temper) act as the constitutional code of ethics for engineers.',
    definition:
      'Fundamental Duties under Part IV-A (Article 51A) are eleven non-justiciable civic, moral, environmental, and scientific obligations assigned exclusively to Indian citizens, inserted by the 42nd Amendment Act (1976) on the Swaran Singh Committee’s recommendation and expanded by the 86th Amendment Act (2002).',
    keyResults: [
      {
        formula:
          '$\\text{Part IV-A (Art. 51A)} = 10\\text{ Clauses } (a\\text{–}j)\\; [\\text{42nd CAA, 1976}] + 1\\text{ Clause } (k)\\; [\\text{86th CAA, 2002}] = 11\\text{ Duties}$',
        condition: 'Applicable ONLY to citizens of India (unlike certain Part III rights that protect all persons)',
        units: '11 Constitutional Duties',
      },
      {
        formula:
          '$\\text{Engineering Relevance}: \\text{Art. 51A}(g)\\text{ (Environment \\& Wildlife)} + \\text{Art. 51A}(h)\\text{ (Scientific Temper \\& Inquiry)} + \\text{Art. 51A}(i)\\text{ (Public Property)}$',
        condition: 'Non-justiciable directly by writ, yet enforceable via Parliamentary statutes and judicial reasonableness review',
      },
      {
        formula:
          '$\\text{Direct Writ Enforcement} = \\text{No} \\quad \\text{vs} \\quad \\text{Statutory Enforcement \\& Art. 14/19 Reasonableness Aid} = \\text{Yes}$',
        condition:
          'Swaran Singh Committee had recommended penalties for non-compliance, which Parliament chose NOT to include in Art. 51A itself',
      },
    ],
    derivation: [
      'Stage 1 — Pre-1976 Gap: Original 1950 text contained rights (Part III) and state directives (Part IV), with no codified citizen duties.',
      'Stage 2 — Swaran Singh Committee (1976): Recommended a separate chapter on Fundamental Duties (initially proposing 8 duties plus tax/penalty provisions; Parliament accepted 10 duties without direct penalties).',
      'Stage 3 — 42nd CAA Insertion (1976): Inserted Part IV-A containing Article 51A(a)–(j), drawing inspiration from the USSR Constitution and balancing rights with civic responsibilities.',
      'Stage 4 — 86th CAA Expansion (2002): Inserted clause 51A(k) requiring every parent or guardian to provide educational opportunities to their child/ward aged 6 to 14 years.',
      'Stage 5 — Operational Enforcement Mechanism: Courts treat Art. 51A as a constitutional aid to interpret ambiguous laws and validate statutory enactments (e.g., Environmental Protection Act 1986, Wildlife Protection Act 1972, Prevention of Insults to National Honour Act 1971).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating Legal Enforceability of Fundamental Duties',
        method:
          'Distinguish direct non-justiciability (no writ purely under Art. 51A) from indirect legal force via Parliamentary statutes and judicial interpretation of "reasonable restrictions" under Art. 19.',
      },
      {
        pattern: 'Engineering and Professional Ethics Mapping to Art. 51A',
        method:
          'Cite Art. 51A(h) (scientific temper, humanism, spirit of inquiry and reform), Art. 51A(g) (protecting forests, lakes, rivers, wildlife), Art. 51A(i) (safeguarding public property), and Art. 51A(j) (striving towards excellence).',
      },
      {
        pattern: 'Tracing Origin and Amendments of Part IV-A',
        method:
          'Anchor Swaran Singh Committee -> 42nd CAA 1976 (10 duties, USSR influence) -> 86th CAA 2002 (11th duty, Art. 51A(k), ages 6–14).',
      },
    ],
    workedExample: {
      title: 'Testing Enforcement of Art. 51A(g) Against Industrial Effluent Discharge',
      given: [
        'Fact Pattern: A chemical plant discharges untreated toxic effluent into a river, harming local aquatic wildlife',
        'Claim A: A citizen files a writ arguing exclusively that Art. 51A(g) directly imposes criminal punishment by itself',
        'Claim B: Regulators invoke the Water (Prevention and Control of Pollution) Act / Environment (Protection) Act alongside Arts. 21, 48A, and 51A(g)',
      ],
      steps: [
        'Step 1 — Direct Justiciability Check (Claim A): Art. 51A specifies no penal sanction and is non-justiciable on its own; a pure writ seeking punishment solely from Art. 51A(g) without statutory or Art. 21 backing lacks a direct enforcement mechanism.',
        'Step 2 — Statutory Backing Check (Claim B): Parliament gave concrete statutory teeth to ecological duties through the Water Act (1974), Wildlife Protection Act (1972), and Environment (Protection) Act (1986).',
        'Step 3 — Constitutional Synergy: Courts read Art. 51A(g) (Citizen Duty) together with Art. 48A (DPSP) and Art. 21 (Right to Clean Environment) to uphold strict pollution restrictions against Art. 19(1)(g) trade-freedom challenges.',
      ],
      answer:
        'Claim A fails if relying solely on Art. 51A(g) without statutory backing; Claim B succeeds because Parliamentary environmental statutes operationalize Art. 51A(g) and harmonize with Arts. 21 and 48A.',
    },
    commonMistakes: [
      {
        slip: 'Writing that Fundamental Duties were part of the original Constitution drafted in 1949/1950.',
        correction:
          'Fundamental Duties were added 26 years later by the 42nd Constitutional Amendment Act of 1976.',
      },
      {
        slip: 'Stating that Fundamental Duties apply to foreigners residing in India or are directly justiciable by writs.',
        correction:
          'Art. 51A explicitly opens with "It shall be the duty of every citizen of India" and is non-justiciable unless backed by statutory law.',
      },
      {
        slip: 'Forgetting the 11th Fundamental Duty added in 2002.',
        correction:
          'The 86th Amendment Act (2002) added Art. 51A(k) obligating parents/guardians to provide education opportunities to children aged 6–14.',
      },
    ],
    examAnswerSkeleton: [
      'Locate Fundamental Duties in Part IV-A (Art. 51A), introduced by the 42nd Amendment Act (1976) on the Swaran Singh Committee’s recommendation (inspired by USSR).',
      'Explain the addition of the 11th duty (Art. 51A(k)) by the 86th Amendment Act (2002) for parents/guardians of children aged 6–14.',
      'List 5–6 core duties including respect for Constitution/Flag/Anthem (a), sovereignty/integrity (c), environment (g), scientific temper (h), public property (i), and excellence (j).',
      'Highlight engineering relevance of Art. 51A(g) (sustainable ecological care) and Art. 51A(h) (evidence-based scientific temper and innovation).',
      'Explain legal significance: non-justiciable directly, yet enforced via statutory Acts and used by courts to test reasonableness under Arts. 14 and 19.',
    ],
    checkYourself: [
      {
        q: 'Which committee recommended adding Fundamental Duties, and how many duties were originally inserted in 1976?',
        a: 'The Sardar Swaran Singh Committee; 10 duties (clauses (a) to (j)) were originally inserted by the 42nd CAA (1976).',
      },
      {
        q: 'Which two clauses of Article 51A hold special relevance for scientists and engineers?',
        a: 'Art. 51A(g) (protecting natural environment, forests, lakes, rivers, and wildlife) and Art. 51A(h) (developing scientific temper, humanism, and the spirit of inquiry and reform).',
      },
      {
        q: 'If Fundamental Duties are non-justiciable, why do they still matter legally?',
        a: 'Parliament operationalizes them through enforceable laws (such as Environmental and National Honour statutes), and courts cite them to uphold reasonable restrictions on Fundamental Rights.',
      },
    ],
  },

  'eic:2:0': {
    intuition:
      'If Fundamental Rights (Part III) are the brakes that stop the state from trampling citizens, **Directive Principles of State Policy** under Part IV (**Articles 36–51**) are the steering wheel and accelerator directing the state to build an equitable Welfare State. Political liberty means little to a starving worker without living wages, public health, and fair resource distribution—which is why Dr. B. R. Ambedkar called Part IV a "novel feature" establishing economic and social democracy. Under **Article 37**, courts cannot force an empty treasury to implement a DPSP via writs (non-justiciable), yet every legislature is duty-bound to embed them into laws. After decades of tug-of-war between Part III and Part IV, **Minerva Mills (1980)** settled the architecture: both Parts sit as twin wheels of one constitutional chariot, and neither may crush the other.',
    definition:
      'Directive Principles of State Policy (Part IV, Articles 36–51) are non-justiciable constitutional mandates inspired by the Irish Constitution that direct the Union and State governments to promote socio-economic justice and transform India into a Welfare State, declared fundamental in governance by Article 37.',
    keyResults: [
      {
        formula:
          '$\\text{Article 37}: \\text{Not enforceable by any court} \\;\\land\\; \\text{Fundamental in governance (State duty in lawmaking)}$',
        condition: 'Inspired by the Irish Constitution (1937) and GoI Act 1935 "Instrument of Instructions"',
        units: 'Part IV (Arts. 36–51)',
      },
      {
        formula:
          '$\\text{Article 31C Shield}: \\text{Laws implementing Art. 39}(b)\\text{ or Art. 39}(c) \\;\\not\\subset\\; \\text{Challenges under Art. 14 or Art. 19}$',
        condition:
          'Inserted by 25th CAA (1971); Minerva Mills (1980) struck down the 42nd CAA expansion of Art. 31C to ALL DPSPs, confining protection strictly to Arts. 39(b) and 39(c)',
      },
      {
        formula:
          '$\\text{Minerva Mills (1980)}: \\text{Part III (Civil Liberties)} \\;\\longleftrightarrow\\; \\text{Part IV (Socio-Economic Welfare)} \\in \\text{Basic Structure}$',
        condition: 'Harmony and balance between Part III and Part IV is itself a Basic Structure feature',
      },
    ],
    derivation: [
      'Stage 1 — Early Supremacy of Part III (Champakam Dorairajan, 1951): Supreme Court held that in any direct clash, justiciable Fundamental Rights override non-justiciable DPSPs; Parliament responded with the 1st Amendment.',
      'Stage 2 — Art. 31C Intervention (25th Amendment, 1971): Parliament inserted Art. 31C shielding laws enacted to advance Art. 39(b) (common-good distribution of material resources) and Art. 39(c) (anti-concentration of wealth) from Art. 14/19 invalidation.',
      'Stage 3 — Kesavananda Bharati Check (1973): Upheld the first part of Art. 31C (39(b)/(c) protection) while striking down its second clause barring judicial review.',
      'Stage 4 — Overreach in 42nd Amendment (1976): Attempted to subordinate Part III (Arts. 14, 19) to ALL Directive Principles under an expanded Art. 31C.',
      'Stage 5 — Minerva Mills Harmonization (1980): Supreme Court invalidated the 42nd CAA expansion of Art. 31C, ruling that the Indian Constitution rests on the "bedrock of balance" between Part III and Part IV—destroying either ruins the Basic Structure.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Fundamental Rights vs Directive Principles Comparison',
        method:
          'Contrast across 5 axes: Part/Articles (III: 12–35 vs IV: 36–51), Origin (USA vs Ireland), Nature (Negative/restraining vs Positive/affirmative), Justiciability (Enforceable by writs vs Non-justiciable under Art. 37), Democracy type (Political vs Socio-economic).',
      },
      {
        pattern: 'Art. 37 Paradox Analysis',
        method:
          'Explain why "non-justiciable" does not mean "optional": Art. 37 makes DPSPs fundamental in governance because resource availability dictates timing, while democratic accountability and judicial interpretation enforce legislative alignment.',
      },
      {
        pattern: 'Tracing Art. 31C and Minerva Mills Harmonization',
        method:
          'Evaluate whether a welfare statute claims Art. 31C protection: confirm it specifically implements Art. 39(b)/(c) (valid shield post-Minerva Mills) rather than unrelated Part IV clauses.',
      },
    ],
    workedExample: {
      title: 'Resolving a Conflict Between Article 19(1)(g) Trade Rights and Article 39(b)/(c) Legislation',
      given: [
        'Statute: A Parliamentary Act nationalizes and equitably allocates scarce mineral reserves to prevent private monopoly',
        'Challenge: A mining firm claims the law violates Art. 14 (Equality) and Art. 19(1)(g) (Freedom of Trade)',
        'Government Defense: Law directly implements Art. 39(b) (material resources for common good) and Art. 39(c) (preventing concentration of wealth)',
      ],
      steps: [
        'Step 1 — Identify Conflict: Art. 19(1)(g) is a Fundamental Right in Part III, while Arts. 39(b) and 39(c) are Directive Principles in Part IV.',
        'Step 2 — Check Art. 31C Scope: Under Art. 31C (as preserved by Kesavananda Bharati 1973 and Minerva Mills 1980), laws giving effect specifically to Art. 39(b) or Art. 39(c) are immune from challenge under Art. 14 or Art. 19.',
        'Step 3 — Judicial Review Boundary: Courts retain jurisdiction to examine whether a genuine nexus exists between the statute and Art. 39(b)/(c), and whether it violates Art. 21 or Basic Structure.',
        'Step 4 — Contrast Case: Had the statute implemented Art. 47 (liquor prohibition) instead of Art. 39(b)/(c), Art. 31C immunity would NOT apply post-Minerva Mills (1980).',
      ],
      answer:
        'If a direct nexus with Art. 39(b)/(c) is verified, Art. 31C shields the statute from Art. 14 and Art. 19 challenges; otherwise, Part III and Part IV must be harmonized without subordinating Part III.',
    },
    commonMistakes: [
      {
        slip: 'Saying DPSPs are purely decorative moral wishes with zero legal impact.',
        correction:
          'Art. 37 makes them "fundamental in the governance of the country", courts cite them to define reasonable restrictions under Art. 19 and expand Art. 21 (e.g., equal pay, clean environment, legal aid), and major statutes like MGNREGA and Maternity Benefit Act arise directly from them.',
      },
      {
        slip: 'Claiming Art. 31C protects laws implementing ANY Directive Principle against Arts. 14 and 19.',
        correction:
          'Minerva Mills (1980) struck down the 42nd CAA expansion; Art. 31C shields ONLY laws giving effect to Art. 39(b) and Art. 39(c).',
      },
      {
        slip: 'Confusing Part IV (DPSPs, Arts. 36–51) with Part IV-A (Fundamental Duties, Art. 51A).',
        correction:
          'Part IV addresses obligations of "the State" (Arts. 36–51), whereas Part IV-A addresses civic duties of "citizens" (Art. 51A).',
      },
    ],
    examAnswerSkeleton: [
      'Define DPSPs under Part IV (Arts. 36–51), borrowed from the Irish Constitution to build an egalitarian Welfare State (economic and social democracy).',
      'Quote Article 37: non-justiciable in court, yet "fundamental in the governance of the country" and mandatory for state policy.',
      'Contrast Fundamental Rights (justiciable, political democracy) with DPSPs (non-justiciable, socio-economic democracy).',
      'Trace the Part III vs Part IV evolution: Champakam Dorairajan (1951) -> Art. 31C (1971) -> Kesavananda Bharati (1973) -> Minerva Mills (1980) "harmony and balance" as Basic Structure.',
      'Mention landmark welfare legislation backed by DPSPs (Minimum Wages, Maternity Benefit, Panchayati Raj, Environmental laws).',
    ],
    checkYourself: [
      {
        q: 'Which landmark 1980 ruling compared Fundamental Rights and DPSPs to two wheels of a chariot in harmony?',
        a: 'Minerva Mills Ltd. v. Union of India (1980), holding that the harmony and balance between Parts III and IV is an essential feature of the Basic Structure.',
      },
      {
        q: 'What does Article 37 simultaneously forbid and command?',
        a: 'It forbids courts from directly enforcing Part IV provisions, while commanding that they are fundamental in governance and it is the State’s duty to apply them in making laws.',
      },
      {
        q: 'Which two specific DPSP clauses enjoy the constitutional shield of Article 31C?',
        a: 'Article 39(b) (distribution of ownership and control of material resources for the common good) and Article 39(c) (preventing concentration of wealth and means of production to the common detriment).',
      },
    ],
  },

  'eic:2:1': {
    intuition:
      'Although the constitutional text simply numbers **Articles 36 to 51** sequentially without grouping headings, constitutional scholars classify the directives into three clear ideological streams so policy designers see the whole roadmap. **Socialistic directives** (Arts. 38, 39, 39A, 41–43A, 47) focus on economic fairness, worker welfare, and free legal aid. **Gandhian directives** (Arts. 40, 43, 43B, 46–48) champion grassroots Village Panchayats, rural cottage industries, cooperatives, and uplifting marginalized communities. **Liberal-Intellectual directives** (Arts. 44, 45, 48, 48A, 49–51) advance a Uniform Civil Code, early childhood care, ecological conservation, judicial independence from the executive, and international peace.',
    definition:
      'The substantive Articles of State Policy (Articles 38–51 in Part IV) are analytically grouped into Socialistic, Gandhian, and Liberal-Intellectual principles covering equitable wealth distribution, decentralized village self-government, environmental protection, judicial separation, Uniform Civil Code, and international peace.',
    keyResults: [
      {
        formula:
          '$\\text{Socialistic}: \\text{Art. 38 (Welfare)},\\; 39(a\\text{–}f)\\text{ (Resources/Equal Pay)},\\; 39\\text{A (Legal Aid)},\\; 41\\text{–}43\\text{A (Work/Maternity/Workers)}$',
        condition: 'Articles 39A, 43A, and 39(f) were inserted by the 42nd CAA (1976); Art. 38(2) was added by the 44th CAA (1978)',
        units: 'Socialistic Stream',
      },
      {
        formula:
          '$\\text{Gandhian}: \\text{Art. 40 (Panchayats)},\\; 43\\text{ (Cottage Ind.)},\\; 43\\text{B (Cooperatives)},\\; 46\\text{ (SC/ST)},\\; 47\\text{ (Prohibition)},\\; 48\\text{ (Cattle)}$',
        condition: 'Art. 40 inspired the 73rd CAA (1992); Art. 43B was added by the 97th CAA (2011)',
        units: 'Gandhian Stream',
      },
      {
        formula:
          '$\\text{Liberal-Intellectual}: \\text{Art. 44 (UCC)},\\; 45\\text{ (<6 Care)},\\; 48\\text{A (Environment)},\\; 49\\text{ (Monuments)},\\; 50\\text{ (Sep. Judiciary)},\\; 51\\text{ (Peace)}$',
        condition: 'Art. 48A was added by the 42nd CAA (1976); Art. 45 was recast by the 86th CAA (2002)',
        units: 'Liberal Stream',
      },
    ],
    derivation: [
      'Stage 1 — Definitional Anchor (Arts. 36–37): Art. 36 adopts the broad "State" definition from Art. 12; Art. 37 states non-justiciability alongside binding governance duty.',
      'Stage 2 — Socialistic Architecture (Arts. 38–39A, 41–43A): Art. 38 builds a just social order; Art. 39(b)/(c) curb monopolies while 39(d) mandates equal pay for equal work; Art. 39A provides free legal aid; Arts. 41–43A address unemployment, maternity relief, living wages, and worker management.',
      'Stage 3 — Gandhian Reconstruction (Arts. 40, 43, 43B, 46–48): Devolves village democracy (Art. 40), nurtures rural cottage industries & cooperative societies (Arts. 43, 43B), promotes SC/ST education (Art. 46), curtails intoxicants (Art. 47), and protects milch cattle (Art. 48).',
      'Stage 4 — Liberal-Intellectual Modernization (Arts. 44–45, 48A–51): Envisions Uniform Civil Code (Art. 44), early childhood care below age 6 (Art. 45), environmental/wildlife preservation (Art. 48A), heritage monuments (Art. 49), judicial-executive separation (Art. 50), and international peace/arbitration (Art. 51).',
      'Stage 5 — Constitutional Amendments Integration: Shows Part IV is dynamic—expanded by the 42nd (39A, 43A, 48A), 44th (38(2)), 86th (45), and 97th (43B) Amendments.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Three-Stream Classification of Given Part IV Articles',
        method:
          'Check whether a directive targets economic welfare/labor (Socialistic), rural self-governance/weaker sections/cattle/prohibition (Gandhian), or legal uniformity/ecology/judicial independence/foreign relations (Liberal-Intellectual).',
      },
      {
        pattern: 'Identifying Amendment-Inserted DPSP Articles',
        method:
          'Map exact amendment numbers: 42nd CAA 1976 -> Arts. 39(f), 39A, 43A, 48A; 44th CAA 1978 -> Art. 38(2); 86th CAA 2002 -> modified Art. 45; 97th CAA 2011 -> Art. 43B.',
      },
      {
        pattern: 'Linking DPSP Articles to Concrete Indian Statutes',
        method:
          'Match Art. 39(d) -> Equal Remuneration principles, Art. 39A -> NALSA/Legal Services Authorities Act, Art. 40 -> 73rd CAA Panchayati Raj, Art. 42 -> Maternity Benefit Act, Art. 48A -> Wildlife & Environment Acts, Art. 50 -> CrPC/BNSS judicial magistrate separation.',
      },
    ],
    workedExample: {
      title: 'Classifying Five State Policy Initiatives to Exact Part IV Articles',
      given: [
        'Policy 1: Empowering Gram Sabhas and Village Panchayats with local self-government functions',
        'Policy 2: Providing free legal representation to indigent defendants unable to hire advocates',
        'Policy 3: Separating Judicial Magistrates from District Collectors/Executive Officers',
        'Policy 4: Creating wildlife corridors and forest buffer zones to halt biodiversity loss',
        'Policy 5: Drafting a common personal law code governing marriage and inheritance for all citizens',
      ],
      steps: [
        'Step 1 — Policy 1 Match: Village Panchayats are explicitly mandated by Art. 40 (Gandhian stream), later operationalized via Part IX (73rd Amendment).',
        'Step 2 — Policy 2 Match: Equal justice and free legal aid fall under Art. 39A (Socialistic stream, added by 42nd CAA 1976).',
        'Step 3 — Policy 3 Match: Separation of judiciary from the executive in public services is mandated by Art. 50 (Liberal-Intellectual stream).',
        'Step 4 — Policy 4 Match: Protecting and improving the environment and safeguarding forests and wildlife belongs to Art. 48A (Liberal-Intellectual stream, added by 42nd CAA 1976).',
        'Step 5 — Policy 5 Match: Securing a Uniform Civil Code throughout the territory of India is Art. 44 (Liberal-Intellectual stream).',
      ],
      answer:
        'Policy 1 -> Art. 40 (Gandhian); Policy 2 -> Art. 39A (Socialistic); Policy 3 -> Art. 50 (Liberal); Policy 4 -> Art. 48A (Liberal); Policy 5 -> Art. 44 (Liberal).',
    },
    commonMistakes: [
      {
        slip: 'Writing that "Socialistic, Gandhian, and Liberal-Intellectual" headings appear literally inside the bare text of Part IV.',
        correction:
          'The Constitution itself lists Articles 36–51 continuously without ideological subheadings; the tripartite classification is an analytical framework used by scholars and examiners.',
      },
      {
        slip: 'Mixing up Article 40 (Village Panchayats), Article 44 (Uniform Civil Code), and Article 50 (Separation of Judiciary).',
        correction:
          'Use memory anchors: 40 = local Panchayats; 44 = equal digits for Uniform Civil Code; 50 = 50-50 split separating Judiciary from Executive.',
      },
      {
        slip: 'Thinking Article 45 still mandates free education up to age 14.',
        correction:
          'Since the 86th Amendment (2002), ages 6–14 moved into Fundamental Rights as Art. 21A, while Art. 45 was rewritten to cover early childhood care and education BELOW age 6.',
      },
    ],
    examAnswerSkeleton: [
      'Clarify that Arts. 36–51 carry no textual subheadings in the Constitution, yet fall cleanly into three ideological categories.',
      'Detail Socialistic directives: Arts. 38, 39(b)/(c)/(d), 39A (free legal aid), 41, 42 (maternity relief), 43, 43A (workers’ participation).',
      'Detail Gandhian directives: Arts. 40 (Panchayats), 43 (cottage industries), 43B (cooperatives), 46 (SC/ST welfare), 47 (prohibition), 48 (agriculture/cow protection).',
      'Detail Liberal-Intellectual directives: Arts. 44 (Uniform Civil Code), 45 (early childhood <6), 48A (environment), 49 (monuments), 50 (separation of judiciary), 51 (international peace).',
      'Note key amendments adding Part IV articles: 42nd (39A, 43A, 48A), 44th (38(2)), 86th (revised 45), and 97th (43B).',
    ],
    checkYourself: [
      {
        q: 'Which three DPSP Articles were inserted by the 42nd Amendment Act (1976)?',
        a: 'Article 39A (equal justice and free legal aid), Article 43A (workers’ participation in management of industries), and Article 48A (protection of environment, forests, and wildlife) [plus clause 39(f)].',
      },
      {
        q: 'Which Article directs the State to separate the Judiciary from the Executive?',
        a: 'Article 50 (Liberal-Intellectual stream).',
      },
      {
        q: 'Name any two constitutional Directives outside Part IV (beyond syllabus context often linked to Part IV).',
        a: 'Article 335 (claims of SCs and STs to public services consistent with efficiency) and Article 350A (instruction in mother-tongue at primary stage for linguistic minorities).',
      },
    ],
    beyondSyllabus: {
      label: 'Directives Outside Part IV',
      summary:
        'Beyond Part IV, Articles **335** (SC/ST claims in services), **350A** (primary education in mother tongue), and **351** (promotion of Hindi) also function as non-justiciable constitutional directives guiding state administration.',
    },
  },

  'eic:3:0': {
    intuition:
      'State governance under **Part VI (Articles 152–237)** mirrors the Union’s parliamentary engine at the regional level, with one critical federal twist: the **Governor** wears two hats simultaneously. As constitutional head of the State, the Governor normally acts on the **aid and advice of the Chief Minister and Council of Ministers** (Article 163), who sit in and answer to the elected **Legislative Assembly** (Article 164). Yet as the President’s appointee (Article 155), the Governor also acts as the Union’s constitutional link—exercising situational discretion to reserve certain bills for the President (Article 200) or report constitutional breakdown (Article 356). When the legislature is in recess, the Governor can issue temporary **Ordinances** (Article 213) that automatically expire 6 weeks after reassembly unless ratified by an Act.',
    definition:
      'Governance under Part VI (Articles 152–237) establishes the parliamentary executive of Indian States, vesting nominal constitutional headship and Union representation in the Governor (Article 153) while placing real executive responsibility in the Chief Minister and Council of Ministers (Articles 163–164), advised legally by the Advocate General (Article 165).',
    keyResults: [
      {
        formula:
          '$\\text{Governor (Arts. 153–161)}: \\text{Appointed by President (Art. 155)} \\mid \\text{Age } \\ge 35 \\text{ (Art. 157)} \\mid \\text{Pleasure Term (5 yrs, Art. 156)}$',
        condition:
          '7th CAA (1956) allowed one person to serve as Governor for two or more States simultaneously',
        units: 'Executive Eligibility & Term',
      },
      {
        formula:
          '$\\text{Aid \\& Advice (Art. 163)} + \\text{Collective Responsibility (Art. 164)} \\implies \\text{CM \\& Council accountable to Vidhan Sabha}$',
        condition:
          'Art. 163 explicitly reserves constitutional/situational discretion for the Governor; under Art. 164(4), a non-member Minister must enter Legislature within 6 months',
      },
      {
        formula:
          '$\\text{Ordinance Lifespan (Art. 213)} \\le 6\\text{ months (max session gap, Art. 174)} + 6\\text{ weeks (post-reassembly confirmation window)}$',
        condition:
          'Issued only when Assembly (or either House in bicameral states) is NOT in session; ceases earlier if disapproved by Legislature resolutions',
        units: '6 Months + 6 Weeks Max',
      },
      {
        formula:
          '$\\text{Governor Pardon (Art. 161)} \\subsetneq \\text{President Pardon (Art. 72)} \\quad (\\text{Death sentence pardon } \\implies \\text{President ONLY})$',
        condition: 'Governor can commute/remit/suspend state-law sentences (including death sentence suspension/commutation), but CANNOT grant full pardon for death penalties or court-martial',
      },
    ],
    derivation: [
      'Stage 1 — Executive Formation (Arts. 155, 164): President appoints Governor under warrant; Governor invites majority leader in Vidhan Sabha as Chief Minister and appoints other Ministers on CM’s advice.',
      'Stage 2 — Normal Executive Loop (Arts. 163, 167): Council of Ministers formulates policy and aids/advises Governor; CM communicates legislative and administrative decisions to Governor under Art. 167; Advocate General (Art. 165) advises on state legal matters.',
      'Stage 3 — Bill Assent Routing (Art. 200): Passed State Bill reaches Governor -> four options: (a) Give assent; (b) Withhold assent; (c) Return non-Money Bill once for reconsideration (if re-passed, assent is mandatory); (d) Reserve for President (Art. 201, obligatory if bill derogates High Court powers).',
      'Stage 4 — Recess Ordinance Path (Art. 213): When Legislature cannot meet and urgent law is needed (aid & advice of CoM), Governor promulgates Ordinance -> carries full force of an Act -> laid before Legislature upon reassembly -> lapses automatically after 6 weeks unless replaced by a passed Act (or earlier if disapproved).',
      'Stage 5 — Discretionary & Federal Safeguards: In hung assemblies, dismissal of a minority ministry losing floor trust, or Art. 356 reporting, Governor exercises constitutional discretion, subject to judicial review against mala fides.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Governor Ordinance Expiry Deadline Calculation (Art. 213 + Art. 174)',
        method:
          'Add 6 weeks (42 days) from the date of Legislature reassembly (or the later House reassembly if bicameral) to locate the exact expiry date; check maximum theoretical life of 6 months + 6 weeks.',
      },
      {
        pattern: 'Comparing Governor Powers vs President Powers',
        method:
          'Contrast four domains: Appointment/Removal (elected vs Presidential pleasure), Discretion (Art. 163 explicit vs Art. 74 implied), Pardoning (Art. 161 excludes full death-sentence pardon & court-martial vs Art. 72), and Emergency/Military powers (President only).',
      },
      {
        pattern: 'Analyzing Art. 200 Bill Assent Options',
        method:
          'Trace assent, withholding, one-time return (barred for Money Bills), and reservation for the President under Art. 201.',
      },
    ],
    workedExample: {
      title: 'Computing Ordinance Expiry Date Under Article 213 and Testing Pardon Scope',
      given: [
        'State Legislature (bicameral): Both Houses are prorogued (in recess)',
        'Day 0: Governor promulgates an Ordinance on state public health regulation under Art. 213',
        'Day 50: Legislative Assembly reassembles; Day 54: Legislative Council reassembles',
        'Separate Question: Can the same Governor grant a full pardon to a prisoner sentenced to death under IPC/BNS?',
      ],
      steps: [
        'Step 1 — Check Promulgation Validity: Because the Houses were NOT in session on Day 0, Art. 213 threshold condition is satisfied (assuming aid & advice of Council of Ministers).',
        'Step 2 — Determine Reassembly Anchor (Art. 213(2)(a)): In a bicameral State where the two Houses reassemble on different dates, the 6-week countdown starts from the LATER of the two dates—here Day 54.',
        'Step 3 — Compute Lapse Day: $6\\text{ weeks} = 6 \\times 7 = 42\\text{ days}$. Adding 42 days to Day 54 yields $\\text{Day } 54 + 42 = \\text{Day } 96$ (unless both Houses pass a disapproving resolution earlier, or enact a confirming Act).',
        'Step 4 — Check Death-Sentence Pardon (Art. 161 vs Art. 72): Under Art. 161, the Governor can suspend, remit, or commute a death sentence, but ONLY the President of India (Art. 72) holds power to grant a full pardon for a death sentence.',
      ],
      answer:
        'The Ordinance automatically ceases to operate on Day 96 (42 days after Day 54) unless replaced by an Act or disapproved earlier; the Governor CANNOT grant a full pardon for a death sentence (President only under Art. 72).',
    },
    commonMistakes: [
      {
        slip: 'Saying the Governor can pardon a death sentence just like the President.',
        correction:
          'Under Art. 161 vs Art. 72, ONLY the President can grant a full pardon for a death penalty (or court-martial); the Governor can at most suspend, remit, or commute it.',
      },
      {
        slip: 'Stating that the Governor’s maximum ordinance validity is strictly 6 months.',
        correction:
          '6 months is the max gap between legislative sessions (Art. 174); once the Legislature reassembles, the Ordinance gets an extra 6 weeks, giving a theoretical upper bound of 6 months + 6 weeks.',
      },
      {
        slip: 'Assuming the Governor has a guaranteed fixed 5-year tenure immune from removal.',
        correction:
          'Under Art. 156, the Governor holds office "during the pleasure of the President" (5 years is subject to Presidential pleasure).',
      },
    ],
    examAnswerSkeleton: [
      'Locate Part VI (Arts. 152–237) establishing the State parliamentary executive: Governor (Art. 153), CM and Council of Ministers (Arts. 163–164), Advocate General (Art. 165).',
      'Explain Governor’s appointment (Art. 155), qualifications (citizen, 35+ yrs, Art. 157), term (pleasure of President, 5 yrs, Art. 156), and dual role (State head + Union link).',
      'Detail CM and Council of Ministers: aid and advice (Art. 163), collective responsibility to Vidhan Sabha (Art. 164), 15% cap (Art. 164(1A)).',
      'Trace legislative & discretionary powers: Art. 200 bill assent/reservation and Art. 213 ordinance-making (lapses 6 weeks after reassembly).',
      'Contrast Governor’s pardoning power (Art. 161) with Presidential power (Art. 72) regarding death sentences.',
    ],
    checkYourself: [
      {
        q: 'Who is the highest law officer of a State under Part VI, and which Article creates this office?',
        a: 'The Advocate General for the State under Article 165 (must be qualified to be appointed a High Court Judge).',
      },
      {
        q: 'Can a Governor return a State Money Bill to the Legislative Assembly for reconsideration under Art. 200?',
        a: 'No. Under the proviso to Art. 200, a Governor may return an ordinary Bill once, but CANNOT return a Money Bill for reconsideration.',
      },
      {
        q: 'If a Minister appointed under Art. 164 is not a member of either House of the State Legislature, within how long must they obtain a seat?',
        a: 'Within 6 consecutive months from appointment (Art. 164(4)), failing which they cease to be a Minister.',
      },
    ],
  },

  'eic:3:1': {
    intuition:
      'Think of a bicameral State Legislature (**Articles 168–212**) as an asymmetric two-stage pipeline: the directly elected **Legislative Assembly (*Vidhan Sabha*)** is the primary processing core that holds total control over the purse and the ministry, while the **Legislative Council (*Vidhan Parishad*)**—present in **6 states** (Bihar, Uttar Pradesh, Maharashtra, Karnataka, Andhra Pradesh, Telangana)—acts as a permanent revisory buffer. Unlike the Union’s Rajya Sabha, which can force a joint sitting deadlock on ordinary bills, a State Legislative Council has **zero veto power**: it can delay a **Money Bill** for at most **14 days** (Art. 198) and an **Ordinary Bill** for at most **4 months total** (3 months + 1 month under Art. 197). Even the Council’s very existence is optional—**Article 169** lets Parliament create or abolish it via simple majority once the Assembly requests it by special majority.',
    definition:
      'The State Legislature (Articles 168–212) comprises the Governor and either one House (unicameral Legislative Assembly) or two Houses (bicameral Assembly plus an indirectly constituted permanent Legislative Council), with decisive legislative and financial supremacy vested in the Legislative Assembly.',
    keyResults: [
      {
        formula:
          '$\\text{Vidhan Sabha (Art. 170)}: 60 \\le N_A \\le 500 \\;(\\text{exceptions for small states}),\\quad \\text{Term} = 5\\text{ yrs},\\quad \\text{Direct Election}$',
        condition: 'Council of Ministers is collectively responsible solely to the Assembly (Art. 164(2)); Money Bills originate exclusively here',
        units: 'Assembly Strength & Term',
      },
      {
        formula:
          '$\\text{Vidhan Parishad (Art. 171)}: 40 \\le N_C \\le \\left\\lfloor \\frac{N_A}{3} \\right\\rfloor,\\quad \\text{Permanent } (\\tfrac{1}{3} \\text{ retire every } 2\\text{ yrs},\\; 6\\text{-yr term})$',
        condition:
          '5 Quotas (Art. 171(3)): $\\frac{1}{3}$ Local Bodies, $\\frac{1}{3}$ MLAs, $\\frac{1}{12}$ Graduates, $\\frac{1}{12}$ Teachers, $\\frac{1}{6}$ Governor-nominated',
        units: 'Council Bounds & Quotas',
      },
      {
        formula:
          '$\\text{Money Bill (Art. 198)}: \\text{Council Delay} \\le 14\\text{ days} \\quad \\text{vs} \\quad \\text{Ordinary Bill (Art. 197)}: \\text{Delay} \\le 3\\text{ mo} + 1\\text{ mo} = 4\\text{ mo}$',
        condition:
          'No joint sitting provision exists in State Legislatures; Speaker’s Money Bill certification (Art. 199(3)) is final',
        units: 'Maximum Legislative Delay',
      },
      {
        formula:
          '$\\text{Art. 169 Creation/Abolition}: \\text{Assembly Special Majority} \\longrightarrow \\text{Parliament Simple Majority (Outside Art. 368)}$',
        condition:
          'Currently 6 Bicameral States: Bihar, Uttar Pradesh, Maharashtra, Karnataka, Andhra Pradesh, and Telangana',
      },
    ],
    derivation: [
      'Stage 1 — Money Bill Origin (Arts. 199 & 207): Assembly Speaker certifies Bill as Money Bill; introduced ONLY in Legislative Assembly with Governor’s prior recommendation.',
      'Stage 2 — 14-Day Money Bill Clock (Art. 198): Assembly passes Money Bill and transmits to Legislative Council -> Council CANNOT amend or reject -> must return within 14 days with or without recommendations.',
      'Stage 3 — Assembly Finality on Money Bill: Assembly may accept or reject Council recommendations; if rejected or unreturned past 14 days, Bill is deemed passed by BOTH Houses in Assembly’s form.',
      'Stage 4 — Ordinary Bill Passage (Arts. 196–197): Can start in either House -> if passed by Assembly, Council has up to 3 months on 1st transmission (if rejected/amended/stalled, Assembly passes it a 2nd time) -> Council has up to 1 month on 2nd transmission -> deemed passed after max 4 months.',
      'Stage 5 — Council Abolition/Creation (Art. 169): Assembly passes resolution by majority of total strength AND $\\ge \\frac{2}{3}$ present & voting -> Parliament enacts law by simple majority (not an Art. 368 amendment).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Checking Valid Bounds and Quotas of a State Legislative Council (Art. 171)',
        method:
          'Verify $40 \\le N_C \\le \\lfloor N_A / 3 \\rfloor$, then check the five Art. 171(3) fractions ($\\frac{1}{3} + \\frac{1}{3} + \\frac{1}{12} + \\frac{1}{12} + \\frac{1}{6} = 1$, governed by "as nearly as may be").',
      },
      {
        pattern: 'Money Bill (14-Day) vs Ordinary Bill (4-Month) Routing',
        method:
          'First classify the Bill under Art. 199 (Speaker certifies Money Bill -> Assembly-only origin, 14-day max Council delay) vs Ordinary Bill (Art. 197 -> 3 months + 1 month = 4 months max delay, dies immediately if originating in Council and rejected by Assembly).',
      },
      {
        pattern: 'Art. 169 Dual-Step Mechanism',
        method:
          'Explain both voting thresholds in sequence: Special Majority in State Assembly followed by Simple Majority Act of Parliament (expressly excluded from Art. 368).',
      },
    ],
    workedExample: {
      title: 'Validating Bihar’s Bicameral Size Bounds and Tracing the 14-Day Money Bill vs 4-Month Ordinary Bill Route',
      given: [
        'Bihar Legislative Assembly strength: $N_A = 243$ seats; Bihar Legislative Council strength: $N_C = 75$ seats',
        'Reference 72-seat Council model for exact integer Art. 171(3) quota verification',
        'Bill X (Money Bill) reaches Council on Day 1; Bill Y (Ordinary Bill passed by Assembly) reaches Council on Month 0',
      ],
      steps: [
        'Step 1 — Check Bihar Council Bounds (Art. 171(1)): Minimum $= 40$; Maximum $= \\lfloor \\frac{1}{3} \\times 243 \\rfloor = 81$. Bihar’s $75$ seats satisfy $40 \\le 75 \\le 81$ (valid).',
        'Step 2 — Check Art. 171(3) Composition ("as nearly as may be"): On a 72-seat reference model, $\\frac{1}{3}(72) = 24$ (local bodies), $\\frac{1}{3}(72) = 24$ (MLAs), $\\frac{1}{12}(72) = 6$ (graduates), $\\frac{1}{12}(72) = 6$ (teachers), and $\\frac{1}{6}(72) = 12$ (Governor-nominated), summing to $24+24+6+6+12 = 72$. (For $N_C = 75$, $75/12 = 6.25$ is rounded cleanly by Parliamentary statute under the "as nearly as may be" rule.)',
        'Step 3 — Trace Bill X (Money Bill, Art. 198): Council cannot amend or block it; if the Council returns it with recommendations or withholds action past Day 15 (14 days elapsed), Bill X is deemed passed by both Houses in the Assembly’s version.',
        'Step 4 — Trace Bill Y (Ordinary Bill, Art. 197): Council stalls for 3 months -> Assembly passes Bill Y a second time -> Council rejects or stalls for 1 more month -> Bill Y is deemed passed after $3 + 1 = 4\\text{ months}$ maximum delay.',
      ],
      answer:
        'Bihar’s 75-seat Council lies validly within $[40, 81]$; Money Bill X clears in at most 14 days (Art. 198), whereas Ordinary Bill Y clears after at most 4 months (Art. 197) without any joint sitting.',
    },
    commonMistakes: [
      {
        slip: 'Thinking a State Legislature resolves Assembly-Council deadlocks via a joint sitting like Parliament.',
        correction:
          'There is NO joint sitting in a State Legislature; the Assembly simply overrides the Council after 14 days (Money Bill) or 4 months total (Ordinary Bill).',
      },
      {
        slip: 'Classifying creation/abolition of a Legislative Council under Art. 169 as an Article 368 constitutional amendment.',
        correction:
          'Art. 169(3) expressly states that Parliament’s law creating or abolishing a Council is NOT deemed an amendment under Art. 368 (Parliament passes it by simple majority after the Assembly’s special majority resolution).',
      },
      {
        slip: 'Assuming a State Legislative Council is permanent ONLY in one-third retirement while forgetting its asymmetrical start rule.',
        correction:
          'If an ordinary bill ORIGINATES in the Legislative Council and the Assembly rejects it, the bill dies immediately without any 4-month override.',
      },
    ],
    examAnswerSkeleton: [
      'Define State Legislature (Arts. 168–212) and list the 6 bicameral States: Bihar, UP, Maharashtra, Karnataka, Andhra Pradesh, and Telangana.',
      'Compare Legislative Assembly (directly elected, 60–500 seats, 5-year term, Money Bill power) vs Legislative Council (permanent, max 1/3 Assembly, min 40, 6-year member term with 1/3 retiring every 2 years).',
      'Detail the 5-tier composition of the Council under Art. 171(3) (1/3 local bodies, 1/3 MLAs, 1/12 graduates, 1/12 teachers, 1/6 Governor-nominated).',
      'Explain Art. 169 creation/abolition (Assembly special majority -> Parliament simple majority).',
      'Trace Money Bill 14-day rule (Art. 198) and Ordinary Bill 4-month max delay rule (Art. 197) showing Assembly supremacy.',
    ],
    checkYourself: [
      {
        q: 'Which six Indian states currently have a bicameral legislature?',
        a: 'Bihar, Uttar Pradesh, Maharashtra, Karnataka, Andhra Pradesh, and Telangana.',
      },
      {
        q: 'What is the minimum and maximum permissible strength of a State Legislative Council under Art. 171(1)?',
        a: 'Minimum 40 members, maximum one-third of the total strength of the State’s Legislative Assembly.',
      },
      {
        q: 'If an ordinary bill passed by the Vidhan Sabha is rejected by the Vidhan Parishad, how long can the Parishad delay it?',
        a: 'At most 4 months in total (3 months on the first passage plus 1 month after the Assembly passes it a second time).',
      },
    ],
  },

  'eic:4:0': {
    intuition:
      'Think of **Article 368 (Part XX)** as tiered schema-migration permissions on a national legal database: routine boundary tweaks need only a single **Simple Majority** (outside Art. 368), standard rights or directive updates require a strict **Special Majority** in both Houses independently, and touching federal load-bearing walls requires **Special Majority plus ratification by at least half the States**. Unlike ordinary bills, there is **no joint sitting** escape hatch—each House must clear the bar separately, and since the **24th Amendment (1971)** the President *must* give assent. Even when Parliament clears every procedural lock, **Kesavananda Bharati (1973)** enforces an ultimate invariant check: no amendment may destroy the **Basic Structure** of the Constitution.',
    definition:
      'Article 368 in Part XX empowers Parliament to amend the Constitution by way of addition, variation, or repeal through two formal routes—Special Majority of each House, and Special Majority plus ratification by not less than half of the State Legislatures—alongside Simple Majority changes outside Article 368, all constrained by the Basic Structure doctrine.',
    keyResults: [
      {
        formula:
          '$\\text{Special Majority (Art. 368)}: \\text{Votes in favour} \\ge \\max\\!\\left(\\left\\lfloor \\frac{N_{\\text{total}}}{2} \\right\\rfloor + 1,\\; \\left\\lceil \\frac{2}{3} V_{\\text{present}} \\right\\rceil\\right)$',
        condition:
          'BOTH conditions must hold simultaneously in EACH House separately (no joint sitting allowed); $V_{\\text{present}}$ excludes abstentions',
        units: 'Votes Required per House',
      },
      {
        formula:
          '$\\text{Federal Route (Art. 368(2) Proviso)} = \\text{Special Majority in Each House} + \\text{Simple Majority Ratification by } \\ge \\left\\lceil \\frac{N_{\\text{states}}}{2} \\right\\rceil \\text{ States}$',
        condition:
          'Triggered for Presidential election (Arts. 54–55), Union/State executive extent (73, 162), SC/HC, Legislative Lists (Seventh Schedule), State representation, and Art. 368 itself',
        units: 'State Ratifications',
      },
      {
        formula:
          '$\\text{Simple Majority (Outside Art. 368)}: > 50\\% \\text{ of Present \\& Voting}$',
        condition:
          'Applies to new states/boundaries (Arts. 2–4), creation/abolition of State Legislative Councils (Art. 169), citizenship (Art. 11), parliamentary quorum (Art. 100)',
      },
      {
        formula:
          '$\\text{Basic Structure Boundary (1973)}: \\text{Amending Power} \\neq \\text{Power to Destroy Constitutional Identity}$',
        condition:
          'President is bound to give assent to an Art. 368 bill (24th CAA, 1971); Judiciary tests passed amendments against Basic Structure',
      },
    ],
    derivation: [
      'Stage 1 — Introduction: Initiated ONLY in either House of Parliament (Lok Sabha or Rajya Sabha) by a Minister or Private Member; State Legislatures CANNOT introduce an Art. 368 bill; no prior Presidential permission needed.',
      'Stage 2 — Independent House Passage: Each House must pass the Bill separately by Special Majority ($> 50\\%$ of total House strength AND $\\ge \\frac{2}{3}$ of members present and voting); if both Houses disagree, the Bill lapses (no joint sitting under Art. 108).',
      'Stage 3 — Federal Classification Gate: Does the Bill alter entrenched federal provisions listed in Art. 368(2) proviso (e.g., Seventh Schedule, SC/HC, Presidential election, Art. 368)? If NO -> go to Stage 4; if YES -> circulate to State Legislatures for simple-majority ratification by at least half of all States (no time limit for ratification).',
      'Stage 4 — Mandatory Presidential Assent: Once passed (and ratified if required), the President "shall give his assent" (24th CAA, 1971)—cannot withhold or return the Bill.',
      'Stage 5 — Basic Structure Audit: Enacted as a Constitutional Amendment Act; remains subject to Supreme Court judicial review under the Basic Structure doctrine (Kesavananda Bharati, 1973).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing Numerical Art. 368 Special Majority Thresholds',
        method:
          'Calculate BOTH $M_1 = \\lfloor N_{\\text{total}}/2 \\rfloor + 1$ (majority of total strength) and $M_2 = \\lceil \\frac{2}{3} V_{\\text{present}} \\rceil$ ($\\ge 2/3$ present and voting), then take $\\max(M_1, M_2)$. Verify whether $\\max(M_1, M_2) \\le V_{\\text{present}}$.',
      },
      {
        pattern: 'Routing an Amendment Across the Three Pathways',
        method:
          'Test if the subject is explicitly excluded from Art. 368 (Arts. 4, 169 -> Simple Majority); else test if it touches Art. 368(2) proviso federal clauses (Special + $\\ge 50\\%$ States); otherwise route to Special Majority alone (e.g., Part III, Part IV).',
      },
      {
        pattern: 'Testing Deadlocks and Presidential Veto Rules',
        method:
          'Apply the strict negative rules: No state legislature initiation, no joint sitting, no Presidential pocket/suspensive veto, and full Basic Structure judicial review.',
      },
    ],
    workedExample: {
      title: 'Two-Case Special Majority Calculation on a 543-Member Lok Sabha + Federal Ratification Check',
      given: [
        'Total membership of Lok Sabha: $N = 543$',
        'Case A: $V = 420$ members are present and voting',
        'Case B: $V = 360$ members are present and voting',
        'Federal Check: The Bill modifies Entry 7 of the Seventh Schedule (State List) and assumes $28$ States in India',
      ],
      steps: [
        'Step 1 — Compute Total-Strength Majority ($M_1$): $> 50\\%$ of $543 = 271.5$, so minimum integer votes required is $M_1 = \\lfloor 543/2 \\rfloor + 1 = 272$ votes regardless of attendance.',
        'Step 2 — Evaluate Case A ($V = 420$): Two-thirds of present & voting is $M_2 = \\lceil \\frac{2}{3} \\times 420 \\rceil = 280$. Both thresholds require $\\max(272, 280) = 280$ votes in favour.',
        'Step 3 — Evaluate Case B ($V = 360$): Two-thirds of present & voting is $M_2 = \\lceil \\frac{2}{3} \\times 360 \\rceil = 240$. However, $240 < 272$ fails the $> 50\\%$ total-membership rule! Thus the Bill STILL needs $\\max(272, 240) = 272$ votes in favour (passing $\\frac{2}{3}$ of $360$ alone is insufficient).',
        'Step 4 — Check Federal Ratification: Because the Bill alters the Seventh Schedule, Art. 368(2) proviso triggers ratification by at least $\\lceil 28 / 2 \\rceil = 14$ State Legislatures (each acting by simple majority) after Rajya Sabha also passes by its Special Majority.',
      ],
      answer:
        'Case A requires $\\ge 280$ votes ($2/3$ rule binds); Case B requires $\\ge 272$ votes (total-strength majority binds, NOT $240$); plus simple-majority ratification by $\\ge 14$ of $28$ States.',
    },
    commonMistakes: [
      {
        slip: 'Assuming 2/3 of present and voting is enough even when attendance is low.',
        correction:
          'Art. 368 imposes an AND condition: a bill needs BOTH $\\ge 2/3$ of present & voting AND strictly $> 50\\%$ of the House’s total membership ($272$ in a $543$-member Lok Sabha).',
      },
      {
        slip: 'Claiming a joint sitting under Art. 108 can break a deadlock between Lok Sabha and Rajya Sabha on an Art. 368 bill.',
        correction:
          'Joint sittings apply ONLY to ordinary and certain financial bills; every Art. 368 bill must pass each House independently.',
      },
      {
        slip: 'Thinking States must ratify federal amendments by a 2/3 Special Majority.',
        correction:
          'State Legislatures pass ratification resolutions by a Simple Majority, not a Special Majority.',
      },
    ],
    examAnswerSkeleton: [
      'Define Article 368 (Part XX) as the constituent mechanism balancing constitutional flexibility and rigidity.',
      'Explain all three routes: (1) Simple Majority outside Art. 368 (Arts. 2–4, 169); (2) Special Majority ($> 50\\%$ total + $\\ge 2/3$ present & voting) for Part III/IV; (3) Special Majority + ratification by $\\ge 50\\%$ State Legislatures for federal clauses.',
      'List key procedural rules: Parliamentary initiation only, separate House passage (no joint sitting), mandatory Presidential assent (24th CAA, 1971).',
      'List 4 federal provisions requiring state ratification (Presidential election, SC/HC, Seventh Schedule Lists, Art. 368 itself).',
      'Conclude with the Basic Structure limitation established in Kesavananda Bharati (1973).',
    ],
    checkYourself: [
      {
        q: 'If 300 members are present and voting in a 543-seat House, is 210 votes enough to pass an Art. 368 bill?',
        a: 'No! Although $210 \\ge \\frac{2}{3}(300) = 200$, it fails the mandatory $> 50\\%$ of total strength requirement ($272$ votes).',
      },
      {
        q: 'Can the President return a Constitutional Amendment Bill passed under Art. 368 for reconsideration?',
        a: 'No. Following the 24th Constitutional Amendment Act (1971), Art. 368(2) mandates that the President "shall give his assent".',
      },
      {
        q: 'Name three constitutional changes accomplished by Simple Majority outside Article 368.',
        a: 'Formation/alteration of States (Arts. 2–4), creation or abolition of a State Legislative Council (Art. 169), and citizenship laws (Art. 11).',
      },
    ],
  },

  'eic:4:1': {
    intuition:
      'Known as the **"Mini-Constitution"**, the **42nd Constitutional Amendment Act of 1976** was the most sweeping structural rewrite ever executed in a single Act during the 1975–1977 National Emergency. On the one hand, it left enduring civic and social reforms that remain pillars of Indian law today: inserting **"Socialist", "Secular", and "Integrity"** into the Preamble, creating **Part IV-A (Article 51A)** with 10 Fundamental Duties, adding progressive Directive Principles (**Arts. 39A, 43A, 48A**), and moving **Education and Forests** to the Concurrent List. On the other hand, it attempted to insulate amendments from courts and centralize excessive emergency and executive power—distortions largely dismantled later by the **44th Amendment (1978)** and **Minerva Mills (1980)**.',
    definition:
      'The 42nd Constitutional Amendment Act of 1976 ("Mini-Constitution") enacted comprehensive revisions across the Preamble, Fundamental Duties (Part IV-A), Directive Principles (Arts. 39(f), 39A, 43A, 48A), the Seventh Schedule Concurrent List, and executive-judicial relations.',
    keyResults: [
      {
        formula:
          '$\\text{Preamble (1976)}: \\text{Inserted } \\{\\text{"Socialist"},\\; \\text{"Secular"},\\; \\text{"and integrity"}\\}$',
        condition: 'The first and only amendment ever enacted to the Preamble',
      },
      {
        formula:
          '$\\text{Part IV-A (Art. 51A)} = 10\\text{ Fundamental Duties } (a\\text{–}j) \\quad (\\text{Swaran Singh Committee})$',
        condition: 'Later expanded to 11 duties by the 86th Amendment (2002)',
        units: '10 Original Duties',
      },
      {
        formula:
          '$\\text{New DPSPs}: \\text{Art. 39}(f)\\text{ (Child Dev.)} + \\text{Art. 39A (Legal Aid)} + \\text{Art. 43A (Worker Mgmt)} + \\text{Art. 48A (Ecology)}$',
        condition: 'Remaining operative and actively applied across modern Indian statutes',
      },
      {
        formula:
          '$\\text{5 Subjects Moved State List} \\longrightarrow \\text{Concurrent List}: \\{\\text{Education}, \\text{Forests}, \\text{Weights}, \\text{Wildlife}, \\text{Justice Admin}\\}$',
        condition: 'Enabled nationwide Union frameworks for education (later RTE) and wildlife/forest conservation',
        units: '5 List Transfers',
      },
    ],
    derivation: [
      'Stage 1 — Preamble & Ideological Shift: Inserted "Socialist", "Secular", and "and integrity" into the Preamble.',
      'Stage 2 — Citizen Duties & Social Directives: Added Part IV-A (Art. 51A, 10 Fundamental Duties) alongside new DPSPs (Arts. 39(f), 39A, 43A, 48A).',
      'Stage 3 — Federal Concurrent Expansion: Transferred 5 subjects (Education, Forests, Weights & Measures, Protection of wild animals & birds, Administration of justice & lower courts) from List II to List III.',
      'Stage 4 — Centralizing & Emergency Measures (1976): Amended Art. 74(1) so President "shall act in accordance with" Council advice; extended Lok Sabha/Assembly terms from 5 to 6 years; created Tribunals (Part XIV-A: Arts. 323A, 323B); attempted to bar judicial review of Art. 368 amendments (Arts. 368(4)–(5)) and widen Art. 31C to all DPSPs.',
      'Stage 5 — Post-Emergency Filtering: 44th CAA (1978) restored 5-year house terms and curbed emergency excesses; Minerva Mills (1980) struck down Arts. 368(4)–(5) and expanded Art. 31C—preserving the Preamble, Duties, Arts. 39A/43A/48A, and Concurrent List reforms.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Enumerating Enduring vs Rolled-Back Provisions of 42nd CAA',
        method:
          'Separate permanent pillars (Preamble 3 words, Part IV-A 10 Duties, Arts. 39A/43A/48A, 5 Concurrent List items, Part XIV-A Tribunals, Art. 74 binding advice) from provisions struck down or reversed (6-year terms -> 44th CAA; Art. 368(4)-(5) & blanket Art. 31C -> Minerva Mills 1980).',
      },
      {
        pattern: 'Listing the 5 Transferred Concurrent List Subjects',
        method:
          'Recall cleanly: (1) Education, (2) Forests, (3) Weights & Measures, (4) Protection of wild animals & birds, (5) Administration of justice (courts below SC/HC).',
      },
      {
        pattern: 'Explaining Why 42nd CAA Is Called "Mini-Constitution"',
        method:
          'Show breadth across Preamble, Parts IV, IV-A, V, VI, XI, XIV-A, XX, and Seventh Schedule in a single comprehensive statute.',
      },
    ],
    workedExample: {
      title: 'Impact Audit: Filtering Four 42nd Amendment Provisions After 1978 and 1980',
      given: [
        'Provision A: Insertion of Art. 48A (protection of environment, forests, wildlife) and transfer of Forests to Concurrent List',
        'Provision B: Extension of Lok Sabha and State Assembly duration from 5 years to 6 years',
        'Provision C: Clauses 368(4) and 368(5) declaring no constitutional amendment may be called in question in any court',
        'Provision D: Insertion of Part IV-A (Art. 51A, 10 Fundamental Duties)',
      ],
      steps: [
        'Step 1 — Audit Provision A: Remains valid and active; combined Concurrent power + Art. 48A enabled national environmental statutes like Forest (Conservation) Act 1980.',
        'Step 2 — Audit Provision B: Reversed by Parliament via the 44th Constitutional Amendment Act (1978), restoring the original 5-year legislative term.',
        'Step 3 — Audit Provision C: Struck down by the Supreme Court in Minerva Mills (1980) because removing judicial review destroys the Basic Structure.',
        'Step 4 — Audit Provision D: Remains valid and active (and was expanded to 11 duties by the 86th Amendment in 2002).',
      ],
      answer:
        'Provisions A and D remain intact pillars of Indian constitutional law; Provision B was repealed by the 44th Amendment (1978), and Provision C was invalidated by Minerva Mills (1980).',
    },
    commonMistakes: [
      {
        slip: 'Describing the 42nd Amendment as purely authoritarian or entirely repealed by the 44th Amendment.',
        correction:
          'Key pillars of the 42nd Amendment—Preamble words, Fundamental Duties, Free Legal Aid (39A), Environmental Protection (48A), Tribunals (323A/B), and Education/Forests in the Concurrent List—remain fully in force today.',
      },
      {
        slip: 'Crediting the 42nd Amendment with all 11 Fundamental Duties.',
        correction:
          'The 42nd CAA (1976) inserted 10 duties (a–j); the 11th duty (k) was added in 2002 by the 86th CAA.',
      },
      {
        slip: 'Forgetting which 5 subjects shifted from the State List to the Concurrent List.',
        correction:
          'Specifically memorize: Education, Forests, Weights & Measures, Protection of wild animals & birds, and Administration of justice.',
      },
    ],
    examAnswerSkeleton: [
      'Identify the 42nd Constitutional Amendment Act (1976) as the "Mini-Constitution" due to its wide-ranging structural scope.',
      'State the Preamble changes: insertion of "Socialist", "Secular", and "and integrity".',
      'Highlight Part IV-A (Art. 51A, 10 Fundamental Duties on Swaran Singh Committee recommendation) and DPSPs (39(f), 39A, 43A, 48A).',
      'List the 5 subjects shifted from State List to Concurrent List (Education, Forests, Weights & Measures, Wildlife, Administration of justice).',
      'Note the centralizing changes (6-yr terms, barring judicial review) later corrected by the 44th CAA (1978) and Minerva Mills (1980).',
    ],
    checkYourself: [
      {
        q: 'Which two environmental reforms occurred simultaneously under the 42nd Amendment (1976)?',
        a: 'Article 48A was added to Part IV (DPSP), Article 51A(g) was added to Part IV-A (Duty), and Forests + Protection of wild animals and birds were moved to the Concurrent List.',
      },
      {
        q: 'Which 1980 Supreme Court verdict struck down the 42nd Amendment’s attempt to shield all constitutional amendments from judicial review?',
        a: 'Minerva Mills Ltd. v. Union of India (1980), holding judicial review is part of the Basic Structure.',
      },
      {
        q: 'How did the 42nd Amendment modify Article 74(1) regarding the President and Council of Ministers?',
        a: 'It expressly made the aid and advice of the Council of Ministers binding on the President ("shall act in accordance with such advice").',
      },
    ],
  },

  'eic:4:2': {
    intuition:
      'If the 42nd Amendment concentrated emergency and executive power during 1976, the **44th Constitutional Amendment Act of 1978** acted as the democratic rollback and constitutional circuit breaker. First, it eliminated the vague phrase **"internal disturbance"** from **Article 352**—replacing it with the strict threshold **"armed rebellion"** plus **written advice of the Union Cabinet**—so a single leader could never quietly declare emergency overnight. Second, it guaranteed that **Articles 20 and 21 can NEVER be suspended** even during a National Emergency (Art. 359), locking in life, liberty, and criminal-trial protections. Third, it removed the **Right to Property** from Fundamental Rights (repealing Arts. 19(1)(f) and 31) and relocated it to **Article 300A** as a legal/constitutional right.',
    definition:
      'The 44th Constitutional Amendment Act of 1978 was a corrective democratic enactment that dismantled Emergency-era distortions, demoted the Right to Property from Part III to Article 300A, hardened Article 352 National Emergency safeguards, and made Articles 20 and 21 non-suspendable.',
    keyResults: [
      {
        formula:
          '$\\text{Right to Property}: \\text{Deleted } \\{\\text{Art. 19}(1)(f),\\; \\text{Art. 31}\\} \\;\\longrightarrow\\; \\text{Inserted Art. 300A (Part XII Legal Right)}$',
        condition:
          'Art. 300A: "No person shall be deprived of his property save by authority of law" (remediable under Art. 226/civil courts, NOT Art. 32)',
      },
      {
        formula:
          '$\\text{Art. 352 Reform}: \\text{"Internal Disturbance"} \\longrightarrow \\text{"Armed Rebellion"} + \\text{Written Union Cabinet Advice}$',
        condition:
          'Approval required from both Houses by Special Majority within 1 month (instead of 2 months) and renewable every 6 months',
        units: 'Emergency Approval Window',
      },
      {
        formula:
          '$\\text{Art. 359 Lock}: \\text{Arts. 20 \\& 21} \\;\\not\\subset\\; \\text{Suspendable Rights During National Emergency}$',
        condition: 'Art. 19 automatically suspends under Art. 358 ONLY if Emergency is on grounds of war or external aggression (NOT armed rebellion)',
      },
      {
        formula:
          '$\\text{Legislative Term Restored}: 6\\text{ yrs} \\longrightarrow 5\\text{ yrs (Lok Sabha \\& Vidhan Sabha)};\\quad \\text{Art. 74(1) Proviso (1 Return)}$',
        condition: 'President may return Cabinet advice once for reconsideration; reconsidered advice is binding',
      },
    ],
    derivation: [
      'Stage 1 — Property Right Relocation: Repealed Art. 19(1)(f) and Art. 31 from Part III and created Art. 300A in Part XII so welfare/land-reform laws could not trigger Art. 32 writ challenges while blocking arbitrary executive confiscation.',
      'Stage 2 — Narrowing Emergency Grounds (Art. 352): Replaced ambiguous "internal disturbance" with concrete "armed rebellion" (leaving three grounds: War, External Aggression, Armed Rebellion).',
      'Stage 3 — Cabinet & Parliamentary Brakes (Art. 352): Mandated written recommendation of the entire Union Cabinet (not PM alone) prior to proclamation; cut Parliamentary approval deadline from 2 months to 1 month; raised approval threshold to Special Majority; enabled Lok Sabha disapproval by simple majority.',
      'Stage 4 — Inviolable Liberty Shield (Arts. 358–359): Limited automatic Art. 19 suspension to War/External Aggression (excluding Armed Rebellion) and barred suspension of enforcement of Arts. 20 and 21 under Art. 359 in ALL emergencies.',
      'Stage 5 — Institutional Restorations: Returned House terms to 5 years, added Art. 74(1) one-time reconsideration proviso for the President, and restored Supreme Court/High Court writ and election-dispute powers.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Testing Emergency Proclamation Validity Post-1978',
        method:
          'Verify all 4 tests: (1) Ground is War, External Aggression, or Armed Rebellion (never "internal disturbance"); (2) Written Cabinet communication exists; (3) Both Houses approve by Special Majority within 1 month; (4) Arts. 20 and 21 remain untouched.',
      },
      {
        pattern: 'Explaining Legal Status of Property Under Art. 300A',
        method:
          'Distinguish deprivation by an executive order alone (invalid under Art. 300A because no statutory law backs it) from deprivation under a duly enacted statute (valid constitutional right, not Fundamental Right—remediable in High Court via Art. 226 rather than SC via Art. 32).',
      },
      {
        pattern: 'Contrasting Art. 358 vs Art. 359 Post-44th Amendment',
        method:
          'Show that Art. 358 suspends Art. 19 only for War/External Aggression, whereas Art. 359 allows Presidential suspension of enforcing other FRs EXCEPT Arts. 20 and 21.',
      },
    ],
    workedExample: {
      title: 'Auditing Three State Actions Under Post-1978 Emergency & Property Rules',
      given: [
        'Action 1: Union Executive attempts to proclaim National Emergency citing "widespread internal disturbance" via an oral phone call from the PM',
        'Action 2: During a valid Armed Rebellion Emergency, authorities seek to detain suspects and suspend their right to approach courts under Art. 21',
        'Action 3: A District Magistrate issues a mere administrative order seizing private farmland without any Parliamentary or State statutory Act',
      ],
      steps: [
        'Step 1 — Audit Action 1 (Art. 352): Fails on TWO counts under the 44th Amendment: (a) "internal disturbance" was deleted and replaced by "armed rebellion"; (b) Art. 352(3) strictly requires written recommendation of the Union Cabinet, never an oral directive.',
        'Step 2 — Audit Action 2 (Arts. 358 & 359): Under Art. 359 as amended by 44th CAA, Articles 20 and 21 can NEVER be suspended during any emergency; additionally, because the ground is Armed Rebellion (not War/External Aggression), Art. 19 is NOT suspended under Art. 358 either.',
        'Step 3 — Audit Action 3 (Art. 300A): Although Right to Property is no longer a Fundamental Right in Part III, Art. 300A still bars deprivation of property except under a valid statute ("authority of law"). A bare administrative order without statutory backing can be struck down by the High Court under Art. 226.',
      ],
      answer:
        'Action 1 is unconstitutional under Art. 352; Action 2 violates inviolable Art. 21 (and Art. 358 limits); Action 3 fails Art. 300A for lacking statutory backing (remediable under Art. 226).',
    },
    commonMistakes: [
      {
        slip: 'Saying the 44th Amendment abolished the Right to Property completely.',
        correction:
          'It removed Property from Fundamental Rights (Part III) to prevent Art. 32 petitions, relocating it as a valid constitutional/legal right under Art. 300A in Part XII.',
      },
      {
        slip: 'Assuming Art. 19 still suspends automatically during an Armed Rebellion emergency.',
        correction:
          'The 44th Amendment restricted automatic Art. 19 suspension (Art. 358) strictly to War or External Aggression—NOT Armed Rebellion.',
      },
      {
        slip: 'Thinking all Fundamental Rights become non-enforceable whenever Art. 352 is proclaimed.',
        correction:
          'Articles 20 and 21 remain permanently enforceable and non-suspendable under Art. 359 even during a full National Emergency.',
      },
    ],
    examAnswerSkeleton: [
      'Explain the context of the 44th Constitutional Amendment Act (1978): reversing emergency distortions and restoring democratic safeguards.',
      'Detail relocation of Right to Property: repealed Arts. 19(1)(f) and 31, inserted Art. 300A (constitutional legal right, no executive confiscation without statutory law).',
      'List Art. 352 Emergency reforms: "armed rebellion" replaces "internal disturbance", written Union Cabinet advice mandatory, 1-month Special Majority approval, 6-month renewal.',
      'Highlight inviolable civil liberties: Arts. 20 and 21 non-suspendable under Art. 359; Art. 19 not suspended on armed rebellion ground.',
      'Mention restoration of 5-year legislative terms and Art. 74(1) Presidential one-time reconsideration power.',
    ],
    checkYourself: [
      {
        q: 'Which two Fundamental Rights can NEVER be suspended even during a National Emergency under Article 352?',
        a: 'Article 20 (protection in respect of conviction for offences) and Article 21 (protection of life and personal liberty).',
      },
      {
        q: 'What phrase replaced "internal disturbance" in Article 352 via the 44th Amendment?',
        a: '"Armed rebellion" (alongside mandatory written recommendation from the Union Cabinet).',
      },
      {
        q: 'Can a citizen file an Art. 32 petition directly in the Supreme Court to enforce Art. 300A (Right to Property)?',
        a: 'No. Because Art. 300A sits in Part XII rather than Part III, violations are challenged in the High Court under Art. 226 (or civil courts), not under Art. 32.',
      },
    ],
  },

  'eic:4:3': {
    intuition:
      'Think of the **74th Constitutional Amendment Act of 1992** as upgrading city governments from ad-hoc state departments into **constitutionally protected third-tier democratic nodes**. Before 1992, state governments could indefinitely postpone municipal elections or starve cities of funds. Part IX-A (**Articles 243P–243ZG**) and the **Twelfth Schedule (18 urban functions)** locked in structural autonomy: three municipal tiers sized to settlement scale, mandatory **5-year election cycles** overseen by a **State Election Commission** (with re-elections inside 6 months if dissolved early), revenue sharing reviewed every 5 years by a **State Finance Commission**, and **at least one-third seats reserved for women** (while its twin, the 73rd CAA, covered rural Panchayats under Part IX and the 11th Schedule).',
    definition:
      'The 74th Constitutional Amendment Act of 1992 (effective 1 June 1993) granted constitutional status to Urban Local Bodies (Municipalities) by adding Part IX-A (Articles 243P–243ZG) and the Twelfth Schedule (18 functional matters), mandating three municipal tiers, regular 5-year elections, State Election and Finance Commissions, and at least one-third reservation for women.',
    keyResults: [
      {
        formula:
          '$\\text{74th CAA (1992)} = \\text{Part IX-A (Arts. 243P–243ZG)} + \\text{12th Schedule (18 Functions)}$',
        condition: 'Enacted 1992, brought into force on 1 June 1993 (contrast: 73rd CAA = Rural Panchayats, Part IX, 11th Schedule, 29 functions)',
        units: '18 Urban Functions',
      },
      {
        formula:
          '$\\text{3 Municipal Tiers (Art. 243Q)} = \\{\\text{Nagar Panchayat (Transitional)},\\; \\text{Municipal Council (Smaller Urban)},\\; \\text{Municipal Corporation (Larger Urban)}\\}$',
        condition: 'State Governor notifies area classification based on population, density, revenue, non-agricultural employment, and economic importance',
        units: '3 Institutional Tiers',
      },
      {
        formula:
          '$\\text{Women’s Reservation (Art. 243T)} \\ge \\left\\lceil \\frac{1}{3} \\times \\text{Total Direct Seats} \\right\\rceil \\quad (\\text{also } \\ge \\frac{1}{3} \\text{ within SC/ST seats})$',
        condition: 'SC/ST seats reserved in proportion to their population in the municipal area',
        units: 'Reserved Seats',
      },
      {
        formula:
          '$\\text{Tenure (Art. 243U)} = 5\\text{ years} \\quad \\& \\quad \\text{Dissolution Re-election Window} \\le 6\\text{ months}$',
        condition: 'Exception: if remainder of term upon dissolution is $< 6$ months, no bye-election is required; new body serves ONLY the remainder term',
        units: 'Years / Months',
      },
    ],
    derivation: [
      'Stage 1 — Tier Determination (Art. 243Q): Governor classifies urban settlement as Transitional (Nagar Panchayat), Smaller Urban (Municipal Council), or Larger Urban Area (Municipal Corporation).',
      'Stage 2 — Composition & Reservations (Arts. 243R, 243T): Direct ward elections across all constituencies; proportional SC/ST reservation + mandatory $\\ge 1/3$ reservation for women (across general and SC/ST seats).',
      'Stage 3 — Election & Tenure Assurance (Arts. 243U, 243ZA): Independent State Election Commission runs 5-year polls; if prematurely dissolved, fresh elections must finish within 6 months (unless $< 6$ months remain).',
      'Stage 4 — Fiscal & Functional Devolution (Arts. 243W, 243Y, 12th Schedule): State Legislature empowers municipalities across 18 Twelfth Schedule functions (urban planning, roads, water supply, sanitation, fire services, slum improvement); State Finance Commission reviews tax/grant devolution every 5 years.',
      'Stage 5 — Planning Integration (Arts. 243S, 243ZD, 243ZE): Ward Committees required for municipalities with population $\\ge 3\\text{ lakhs}$; District Planning Committees (243ZD) and Metropolitan Planning Committees (243ZE) consolidate urban-rural plans.',
    ],
    standardProblemTypes: [
      {
        pattern: '73rd Amendment vs 74th Amendment Contrast',
        method:
          'Align exact pairs: 73rd (Rural Panchayati Raj, Part IX, Arts. 243–243O, 11th Schedule, 29 items) vs 74th (Urban Municipalities, Part IX-A, Arts. 243P–243ZG, 12th Schedule, 18 items).',
      },
      {
        pattern: 'Women’s Seat Reservation & Remainder-Tenure Calculation',
        method:
          'Compute $\\lceil \\frac{1}{3} \\times \\text{Seats} \\rceil$ (ceiling, since reservation must be NOT LESS THAN one-third) and test whether remaining dissolved term is $\\ge 6$ months vs $< 6$ months.',
      },
      {
        pattern: 'Matching Urban Functions to the Twelfth Schedule',
        method:
          'Identify civic engineering functions from the 18-item Twelfth Schedule: urban planning, land-use regulation, water supply, public health/solid waste management, fire services, roads/bridges, street lighting, and slum upgrading.',
      },
    ],
    workedExample: {
      title: 'Municipal Seat Reservation and Premature Dissolution Timeline Analysis',
      given: [
        'A Municipal Corporation has $100$ directly elected wards (including $15$ seats reserved proportionally for SCs/STs)',
        'The Corporation is dissolved by the State after $3\\text{ years}$ and $4\\text{ months}$ of its $5\\text{-year}$ term',
        'Question: Find minimum total women’s seats, women’s seats inside SC/ST quota, re-election deadline, and tenure of the newly elected body',
      ],
      steps: [
        'Step 1 — Total Women’s Seats (Art. 243T(3)): "Not less than one-third" requires $\\lceil \\frac{1}{3} \\times 100 \\rceil = \\lceil 33.33 \\rceil = 34\\text{ seats}$ (note $33$ seats would be $33\\% < 33.33\\%$, violating the constitutional floor).',
        'Step 2 — Women’s Seats Within SC/ST Quota (Art. 243T(2)): At least $\\frac{1}{3}$ of the $15$ SC/ST seats must be reserved for SC/ST women: $\\lceil \\frac{1}{3} \\times 15 \\rceil = 5\\text{ seats}$ (counted inside the overall $34$).',
        'Step 3 — Remaining Term Check (Art. 243U(3)): Total term $= 60\\text{ months}$; elapsed $= 40\\text{ months}$; remaining $= 20\\text{ months} > 6\\text{ months}$. Therefore, fresh elections are mandatory within $6\\text{ months}$ of dissolution.',
        'Step 4 — Reconstituted Body Tenure (Art. 243U(4)): A municipality constituted upon premature dissolution does NOT get a fresh 5-year term—it continues ONLY for the remaining $20\\text{ months}$ (or shorter period depending on exact election completion date within the remainder).',
      ],
      answer:
        'Minimum $34$ total seats reserved for women (including $5$ within the $15$ SC/ST seats); fresh elections must occur within $6\\text{ months}$, and the newly elected Corporation serves only the remainder of the original 5-year term.',
    },
    commonMistakes: [
      {
        slip: 'Confusing the 74th Amendment (Urban/12th Schedule/18 items) with the 73rd Amendment (Rural/11th Schedule/29 items).',
        correction:
          '73rd came first for rural Panchayats (Part IX, 11th Schedule, 29 items); 74th covers urban Municipalities (Part IX-A, 12th Schedule, 18 items).',
      },
      {
        slip: 'Assuming a newly elected Municipality after premature dissolution gets a brand-new full 5-year term.',
        correction:
          'Under Art. 243U(4), it serves ONLY the remainder of the dissolved body’s 5-year period (unlike Lok Sabha or Vidhan Sabha, which get a fresh 5-year term).',
      },
      {
        slip: 'Forgetting Ward Committees and Planning Committees.',
        correction:
          'Art. 243S requires Ward Committees in municipalities with $\\ge 3\\text{ lakh}$ population; Arts. 243ZD and 243ZE establish District and Metropolitan Planning Committees.',
      },
    ],
    examAnswerSkeleton: [
      'State the objective of the 74th Constitutional Amendment Act (1992, effective 1 June 1993): constitutional status for Urban Local Bodies via Part IX-A (Arts. 243P–243ZG) and the 12th Schedule.',
      'Detail the 3-tier system (Art. 243Q): Nagar Panchayat (transitional), Municipal Council (smaller urban), Municipal Corporation (larger urban).',
      'List democratic guarantees: 5-year tenure, mandatory 6-month election after premature dissolution, $\\ge 1/3$ reservation for women, proportional SC/ST seats.',
      'Identify the two constitutional commissions: State Election Commission (Art. 243ZA) and State Finance Commission (Art. 243Y).',
      'Give 5–6 examples from the 18 Twelfth Schedule functions (urban planning, water supply, sanitation, roads/bridges, fire services, slum improvement).',
    ],
    checkYourself: [
      {
        q: 'How many functional items are listed in the Twelfth Schedule added by the 74th Amendment?',
        a: '18 functional items (compared to 29 items in the Eleventh Schedule under the 73rd Amendment).',
      },
      {
        q: 'What population threshold triggers mandatory constitution of Ward Committees under Art. 243S?',
        a: 'A population of three lakhs ($3,00,000$) or more within the territorial area of a Municipality.',
      },
      {
        q: 'Which two constitutional commissions safeguard municipal elections and fiscal devolution?',
        a: 'The State Election Commission (Art. 243ZA via 243K) and the State Finance Commission (Art. 243Y via 243I).',
      },
    ],
  },

  'eic:4:4': {
    intuition:
      'Think of the **Ninth Schedule (created under Article 31B)** as a constitutionally reinforced vault originally designed in 1951 to protect land-reform statutes from being struck down under Fundamental Rights. In **Indra Sawhney v. Union of India (1992)**, the Supreme Court held that total reservations in public employment and admissions generally cannot exceed a **50% ceiling**. Because Tamil Nadu already operated a long-standing **69% reservation statute (1993)**, Parliament enacted the **76th Constitutional Amendment Act of 1994** to place that Tamil Nadu Act inside the Ninth Schedule (**Entry 257A**), shielding it under Art. 31B. Later, in **I.R. Coelho (2007)**, the Supreme Court clarified that post-1973 Ninth Schedule entries are still NOT immune from **Basic Structure** judicial review.',
    definition:
      'The 76th Constitutional Amendment Act of 1994 inserted the Tamil Nadu Backward Classes, Scheduled Castes and Scheduled Tribes (Reservation of Seats in Educational Institutions and of Appointments or Posts in the Services under the State) Act, 1993 into the Ninth Schedule as Entry 257A under Article 31B, aiming to shield Tamil Nadu’s 69% reservation policy from the 50% ceiling articulated in Indra Sawhney (1992).',
    keyResults: [
      {
        formula:
          '$\\text{Indra Sawhney (1992) Rule}: \\text{Total Vertical Reservations} \\le 50\\% \\;(\\text{save extraordinary situations})$',
        condition: '9-judge Supreme Court bench rule interpreting equality under Articles 14 and 16',
        units: 'Reservation Ceiling (%)',
      },
      {
        formula:
          '$\\text{76th CAA (1994)}: \\text{Tamil Nadu 69\\% Reservation Act (1993)} \\xrightarrow{\\text{Inserted as}} \\text{Ninth Schedule Entry 257A (Art. 31B)}$',
        condition:
          'Breakup in TN 1993 Act: 30% Backward Classes + 20% Most Backward Classes + 18% SCs + 1% STs = 69% total',
        units: '69% State Reservation',
      },
      {
        formula:
          '$\\text{I.R. Coelho (2007)}: \\text{Ninth Schedule Entries after 24 April 1973} \\;\\implies\\; \\text{Subject to Basic Structure Review}$',
        condition:
          '24 April 1973 is the date of Kesavananda Bharati; Art. 31B no longer grants blanket immunity against Fundamental Rights forming part of Basic Structure',
      },
    ],
    derivation: [
      'Stage 1 — Baseline Constitutional Rule (1951): First Amendment added Art. 31B and the Ninth Schedule so statutes placed therein were shielded from invalidation for violating Part III Fundamental Rights.',
      'Stage 2 — Judicial 50% Ceiling (1992): In Indra Sawhney v. Union of India, the Supreme Court capped ordinary reservations at 50% to balance social justice (Art. 16(4)) with equality of opportunity (Art. 16(1)).',
      'Stage 3 — State Enactment (1993): Tamil Nadu enacted a state statute preserving its existing 69% reservation quota across educational admissions and public services.',
      'Stage 4 — Constitutional Protection via 76th CAA (1994): Parliament amended the Ninth Schedule by inserting the Tamil Nadu Act (1993) as Entry 257A under Art. 31B.',
      'Stage 5 — Post-2007 Constitutional Check (I.R. Coelho, 2007): Supreme Court ruled unanimously that every law placed in the Ninth Schedule after 24 April 1973 remains open to judicial review if it infringes the Basic Structure (measured through core Fundamental Rights tests like Arts. 14, 15, 19, and 21).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Explaining the Legal Chain Behind the 76th Amendment',
        method:
          'Connect three links strictly in sequence: Indra Sawhney 50% ceiling (1992) -> Tamil Nadu 69% Act (1993) -> 76th CAA placing it at Entry 257A of Ninth Schedule under Art. 31B (1994).',
      },
      {
        pattern: 'Testing Ninth Schedule Immunity After I.R. Coelho (2007)',
        method:
          'Check the cutoff date (24 April 1973): since 1994 is after 1973, explain that Entry 257A no longer enjoys absolute immunity and faces Basic Structure scrutiny.',
      },
    ],
    workedExample: {
      title: 'Two-Era Judicial Review Test on Entry 257A (Tamil Nadu 69% Reservation Act)',
      given: [
        'Statute: Tamil Nadu 69% Reservation Act, 1993',
        'Constitutional Action: Inserted into Ninth Schedule as Entry 257A by the 76th CAA (1994)',
        'Cutoff Milestone: 24 April 1973 (Kesavananda Bharati judgment date)',
      ],
      steps: [
        'Step 1 — Exceeding the General Ceiling: Comparing $69\\%$ against the Indra Sawhney (1992) baseline of $50\\%$, the statute exceeds the general limit by $19$ percentage points.',
        'Step 2 — Pre-2007 Art. 31B Mechanism: By placing the Act into the Ninth Schedule (Entry 257A), Parliament invoked Art. 31B to bar challenges resting purely on Part III violations (Arts. 14, 15, 16).',
        'Step 3 — Post-2007 I.R. Coelho Date Check: Does 1994 fall after 24 April 1973? Yes ($1994 > 1973$).',
        'Step 4 — Resulting Judicial Standard: Post-I.R. Coelho (2007), the Supreme Court held that Entry 257A is NOT immune from scrutiny—petitioners may test whether exceeding the 50% ceiling violates the Basic Structure doctrine (e.g., equality and proportionality principles).',
      ],
      answer:
        'Entry 257A shielded the 69% Act via Art. 31B in 1994, but because insertion occurred after 24 April 1973, post-I.R. Coelho (2007) jurisprudence subjects it to Basic Structure review.',
    },
    commonMistakes: [
      {
        slip: 'Saying the 76th Amendment directly raised the reservation ceiling nationwide to 69%.',
        correction:
          'The 76th Amendment did NOT amend Articles 15 or 16 nationwide; it only placed Tamil Nadu’s specific 1993 Reservation Act into the Ninth Schedule as Entry 257A.',
      },
      {
        slip: 'Claiming laws inside the Ninth Schedule are permanently and totally beyond judicial review.',
        correction:
          'In I.R. Coelho (2007), the Supreme Court held that all Ninth Schedule laws inserted after 24 April 1973 can be challenged for violating the Basic Structure.',
      },
      {
        slip: 'Confusing the 76th Amendment (1994, TN Ninth Schedule) with the 74th (1992, Urban Bodies) or later EWS/reservation amendments.',
        correction:
          'Anchor 76th strictly to 1994 + Tamil Nadu 69% Act + Ninth Schedule Entry 257A.',
      },
    ],
    examAnswerSkeleton: [
      'State the factual trigger: Indra Sawhney (1992) established a general 50% ceiling on public reservations.',
      'Explain Tamil Nadu’s 1993 Act maintaining 69% total reservation across BC, MBC, SC, and ST categories.',
      'Detail the 76th Constitutional Amendment Act (1994): inserted the Tamil Nadu 1993 Act into the Ninth Schedule as Entry 257A under Article 31B.',
      'Explain Article 31B’s protective purpose against Part III invalidation.',
      'Conclude with I.R. Coelho (2007): Ninth Schedule entries added after 24 April 1973 remain subject to Basic Structure judicial review.',
    ],
    checkYourself: [
      {
        q: 'Which state statute was placed into Entry 257A of the Ninth Schedule by the 76th Amendment (1994)?',
        a: 'The Tamil Nadu Backward Classes, Scheduled Castes and Scheduled Tribes (Reservation of Seats in Educational Institutions and of Appointments or Posts in the Services under the State) Act, 1993 (providing 69% reservation).',
      },
      {
        q: 'What significance does 24 April 1973 hold for laws added to the Ninth Schedule?',
        a: 'In I.R. Coelho (2007), the Supreme Court held that any statute placed in the Ninth Schedule after 24 April 1973 (the Kesavananda Bharati date) is open to Basic Structure judicial review.',
      },
      {
        q: 'Note for exam depth: Should detailed case-law commentary on subsequent challenges to 76th CAA be verified against class notes / official bare Act?',
        a: 'NEEDS TEACHER CHECK — Yes. Confirm core facts (1994, Entry 257A, Art. 31B, Indra Sawhney 50% rule, I.R. Coelho 2007), and check your instructor’s notes or bare Act if your syllabus tests later litigation details beyond this core framework.',
      },
    ],
    beyondSyllabus: {
      label: 'NEEDS TEACHER CHECK — Case-Law Depth & Subsequent Litigation',
      summary:
        'Core constitutional provisions here (**1994**, **Entry 257A**, **Article 31B**, *Indra Sawhney* 50% ceiling, and *I.R. Coelho* 2007 Basic Structure test) are standard verified facts. Because no dedicated Constitutional Law reference volume is bundled locally, verify any detailed post-2007 litigation commentary on Tamil Nadu’s 69% Act against your classroom notes and official bare Act (`NEEDS TEACHER CHECK`).',
    },
  },

  'eic:4:5': {
    intuition:
      'Think of the **86th Constitutional Amendment Act of 2002** as a synchronized three-layer architecture built around a child’s educational timeline: it updates **Part III (Rights)**, **Part IV (State Directives)**, and **Part IV-A (Citizen Duties)** simultaneously in one Act. Building on the Supreme Court’s *Unni Krishnan (1993)* ruling that education flows from the right to life, Parliament elevated education for children aged **6 to 14 years** into an enforceable Fundamental Right under **Article 21A**. At the same time, it re-aimed **Article 45** downward to cover early childhood care **below age 6**, and added **Article 51A(k)** so parents and guardians carry a parallel civic duty for ages **6 to 14**. Parliament then turned Art. 21A into operational school rules through the **Right to Education (RTE) Act of 2009**.',
    definition:
      'The 86th Constitutional Amendment Act of 2002 enacted a tripartite educational framework by inserting Article 21A (Fundamental Right to free and compulsory education for ages 6–14), substituting Article 45 (DPSP for early childhood care below age 6), and adding Article 51A(k) (11th Fundamental Duty on parents/guardians for ages 6–14).',
    keyResults: [
      {
        formula:
          '$\\text{Part III — Art. 21A (Inserted)}: \\text{Free \\& Compulsory Education for Ages } [6, 14]\\text{ years (Justiciable FR)}$',
        condition: 'Operationalized by the Right of Children to Free and Compulsory Education (RTE) Act, 2009 (effective 1 April 2010)',
        units: 'Ages 6–14 Years',
      },
      {
        formula:
          '$\\text{Part IV — Art. 45 (Substituted)}: \\text{Early Childhood Care \\& Education for Ages } < 6\\text{ years (Non-justiciable DPSP)}$',
        condition: 'Pre-2002 Art. 45 covered children up to 14 years; 86th CAA moved 6–14 to Art. 21A and refocused Art. 45 on ages 0–6',
        units: 'Below 6 Years',
      },
      {
        formula:
          '$\\text{Part IV-A — Art. 51A}(k)\\text{ (Inserted)}: \\text{Duty of Parent/Guardian for Child Aged } [6, 14]\\text{ years (11th Duty)}$',
        condition: 'Aligns family responsibility with State duty across the compulsory elementary schooling bracket',
        units: 'Ages 6–14 Years',
      },
    ],
    derivation: [
      'Stage 1 — Pre-2002 Baseline: Original Art. 45 (Part IV DPSP) asked the State to endeavor within 10 years to provide free/compulsory education up to age 14—remaining non-justiciable under Art. 37.',
      'Stage 2 — Judicial Catalyst (Unni Krishnan v. State of A.P., 1993): Supreme Court read the right to free education up to age 14 as implicit in Art. 21 (Right to Life and Dignity).',
      'Stage 3 — Tripartite Amendment (86th CAA, 2002): (a) Inserted Art. 21A in Part III making 6–14 schooling a Fundamental Right; (b) Substituted Art. 45 in Part IV for pre-school care under age 6; (c) Added Art. 51A(k) in Part IV-A assigning the 11th Fundamental Duty to parents/guardians.',
      'Stage 4 — Statutory Execution (RTE Act, 2009): Enacted under Art. 21A ("in such manner as the State may, by law, determine"), entering into force on 1 April 2010 and mandating neighbourhood schools plus 25% disadvantaged-group seats in unaided non-minority private schools.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping Age Brackets Across Parts III, IV, and IV-A',
        method:
          'Assign $< 6$ years strictly to Art. 45 (DPSP, State care/education) and $6$–$14$ years strictly to BOTH Art. 21A (justiciable FR against State) and Art. 51A(k) (non-justiciable Duty of parent/guardian).',
      },
      {
        pattern: 'Tracing Judicial-to-Statutory Evolution of Education Rights',
        method:
          'Connect original Art. 45 (1950) -> Unni Krishnan (1993) -> 86th CAA (2002) -> RTE Act (2009, effective 1 April 2010).',
      },
    ],
    workedExample: {
      title: 'Routing Constitutional Rights, Directives, and Duties by Age Bracket',
      given: [
        'Child A: 4-year-old seeking pre-school nutrition and early learning support',
        'Child B: 10-year-old denied admission to a local government elementary school',
        'Parent C: Legal guardian of Child B refusing to send Child B to school',
      ],
      steps: [
        'Step 1 — Route Child A (age $4 < 6$): Falls outside Art. 21A ($[6, 14]$); covered by substituted **Article 45** in Part IV (early childhood care and education until age 6), which is a non-justiciable Directive Principle guiding State Anganwadi/pre-primary policy.',
        'Step 2 — Route Child B (age $10 \\in [6, 14]$): Directly covered by **Article 21A** in Part III (Fundamental Right) and the RTE Act 2009. Child B can enforce admission via writ under Art. 226/32 or statutory RTE authorities.',
        'Step 3 — Route Parent C (guardian of Child B, age 10): Subject to **Article 51A(k)** in Part IV-A (11th Fundamental Duty to provide educational opportunities for ages 6–14), which is a non-justiciable civic duty.',
      ],
      answer:
        'Child A -> Art. 45 (Part IV DPSP, $< 6$ yrs, non-justiciable); Child B -> Art. 21A (Part III FR, 6–14 yrs, enforceable); Parent C -> Art. 51A(k) (Part IV-A Duty, 6–14 yrs, non-justiciable).',
    },
    commonMistakes: [
      {
        slip: 'Writing that Art. 21A applies from birth (0 to 14 years) or up to 18 years.',
        correction:
          'Art. 21A strictly covers "children of the age of six to fourteen years"; children below age 6 fall under Art. 45.',
      },
      {
        slip: 'Forgetting that the 86th Amendment touched THREE separate Parts of the Constitution simultaneously.',
        correction:
          'Always cite all three components together: Part III (Art. 21A inserted), Part IV (Art. 45 substituted), and Part IV-A (Art. 51A(k) inserted).',
      },
      {
        slip: 'Saying Art. 51A(k) puts the duty on the State rather than on parents.',
        correction:
          'Art. 21A and Art. 45 impose duties on "the State", whereas Art. 51A(k) imposes the duty on "a parent or guardian".',
      },
    ],
    examAnswerSkeleton: [
      'State that the 86th Constitutional Amendment Act (2002), preceded by Unni Krishnan (1993), restructured education across three Parts of the Constitution.',
      'Explain Part III insertion (Art. 21A): enforceable Fundamental Right to free and compulsory education for children aged 6–14 years.',
      'Explain Part IV substitution (Art. 45): Directive Principle directing early childhood care and education for children below age 6.',
      'Explain Part IV-A addition (Art. 51A(k)): 11th Fundamental Duty obligating parents/guardians to provide education opportunities for ages 6–14.',
      'Conclude with the statutory operationalization: Right to Education (RTE) Act, 2009 (effective 1 April 2010).',
    ],
    checkYourself: [
      {
        q: 'Which three Articles across Parts III, IV, and IV-A were inserted or modified by the 86th Amendment (2002)?',
        a: 'Article 21A (inserted in Part III), Article 45 (substituted in Part IV), and Article 51A(k) (inserted in Part IV-A).',
      },
      {
        q: 'How did the 86th Amendment change the target age group of Article 45?',
        a: 'It moved ages 6–14 into Fundamental Rights (Art. 21A) and refocused Art. 45 strictly on early childhood care and education below age 6.',
      },
      {
        q: 'Which Central Act operationalized Article 21A in 2009?',
        a: 'The Right of Children to Free and Compulsory Education (RTE) Act, 2009.',
      },
    ],
  },

  'eic:4:6': {
    intuition:
      'Think of the **91st Constitutional Amendment Act of 2003** as a hard resource quota and anti-exploit patch on parliamentary coalition politics. Before 2003, fragile coalitions survived by handing out oversized "jumbo cabinets" of ministers at public expense, while groups of legislators exploited Paragraph 3 of the **Tenth Schedule** by claiming a one-third "split" to defect legally. The 91st Amendment closed both loopholes simultaneously: it capped Union and State **Councils of Ministers at $\\le 15\\%$ of Lower House total strength** (using a strict floor/truncation rule so $15\\%$ is never exceeded, with a minimum floor of **12** for tiny states), and **deleted the 1/3 split exemption** so defectors face disqualification and are barred from ministerial or remunerative political posts.',
    definition:
      'The 91st Constitutional Amendment Act of 2003 amended Articles 75, 164, and 361B plus the Tenth Schedule to cap Union and State Councils of Ministers (including PM/CM) at 15% of the lower house’s total strength (minimum 12 in States), delete the 1/3 "split" exemption from Anti-Defection law, and bar disqualified defectors from ministerial or remunerative political offices.',
    keyResults: [
      {
        formula:
          '$\\text{Union Ministers (Art. 75(1A))} \\le \\left\\lfloor 0.15 \\times N_{\\text{Lok Sabha}} \\right\\rfloor$',
        condition: 'Includes the Prime Minister; calculated strictly against Lok Sabha total strength (NOT Rajya Sabha + Lok Sabha combined)',
        units: 'Ministerial Seats',
      },
      {
        formula:
          '$\\text{State Ministers (Art. 164(1A))} \\le \\max\\!\\left(12,\\; \\left\\lfloor 0.15 \\times N_{\\text{Vidhan Sabha}} \\right\\rfloor\\right)$',
        condition:
          'Includes the Chief Minister; applies strictly to State Legislative Assembly strength; minimum floor of 12 protects small-assembly states',
        units: 'Ministerial Seats',
      },
      {
        formula:
          '$\\text{Tenth Schedule Reform}: \\text{Para 3 (}\\tfrac{1}{3}\\text{ Split Exemption) DELETED} \\quad \\& \\quad \\text{Para 4 (}\\ge \\tfrac{2}{3}\\text{ Merger) Retained}$',
        condition: 'Under Arts. 75(1B), 164(1B), and 361B, disqualified defectors are barred from ministerial or remunerative political posts until term end or re-election',
      },
    ],
    derivation: [
      'Stage 1 — Cabinet Cap Trigger (Arts. 75(1A), 164(1A)): Constitutional text mandates total Ministers including PM/CM "shall not exceed fifteen per cent" of the lower House total strength.',
      'Stage 2 — Floor/Truncation Arithmetic Rule: Because the count of Ministers must be a whole integer and "shall not exceed" is a strict upper bound, fractional caps like $36.45$ or $36.60$ MUST always be truncated via $\\lfloor 0.15 \\times N \\rfloor$—standard rounding up to $37$ would exceed $15\\%$ and violate the Constitution.',
      'Stage 3 — Small-State Exception Check: In smaller Assemblies where $\\lfloor 0.15 \\times N \\rfloor < 12$, the proviso to Art. 164(1A) guarantees a minimum ceiling of $12$ Ministers (including CM).',
      'Stage 4 — Anti-Defection Patch (Tenth Schedule): Deleted Paragraph 3 completely, ending immunity for $1/3$ party "splits"; only genuine party mergers backed by $\\ge 2/3$ of legislature party members (Paragraph 4) remain exempt from disqualification.',
      'Stage 5 — Post-Disqualification Penalty (Arts. 75(1B), 164(1B), 361B): Any MP or MLA disqualified under the Tenth Schedule is disqualified from becoming a Minister or holding any "remunerative political post" (e.g., paid board/corporation chair) until expiry of their term or earlier re-election.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing Exact 15% Council of Ministers Ceiling (Floor vs Round Check)',
        method:
          'Multiply $0.15 \\times N_{\\text{Lower House}}$ and ALWAYS apply the mathematical floor $\\lfloor \\cdot \\rfloor$ (never round up, even if decimal $\\ge 0.5$), then compare against the State minimum floor of $12$.',
      },
      {
        pattern: 'Evaluating Tenth Schedule Defection Scenarios (1/3 Split vs 2/3 Merger)',
        method:
          'Verify whether departing legislators constitute a mere breakaway faction (even $\\ge 1/3$ is disqualified post-2003 because Para 3 is deleted) vs a formal merger with another party backed by $\\ge 2/3$ under Para 4; check Art. 361B bar on remunerative posts.',
      },
    ],
    workedExample: {
      title: '15% Ministerial Cap Calculation on Bihar Assembly (243), Lok Sabha (543), and a Small State (40) + Floor vs Round Trap',
      given: [
        'House 1: Bihar Legislative Assembly, $N_1 = 243$ seats',
        'House 2: Lok Sabha, $N_2 = 543$ seats',
        'House 3: Small State Legislative Assembly (hypothetical/small-state benchmark), $N_3 = 40$ seats',
        'Boundary Check House 4: Hypothetical Assembly with $N_4 = 244$ seats (to test floor vs standard rounding)',
      ],
      steps: [
        'Step 1 — Bihar Assembly ($N_1 = 243$, Art. 164(1A)): Compute $0.15 \\times 243 = 36.45$. Applying the mandatory "shall not exceed" floor gives $\\lfloor 36.45 \\rfloor = 36$ maximum Ministers (including CM). Check: $\\frac{36}{243} \\approx 14.81\\% \\le 15\\%$, whereas $37$ gives $\\frac{37}{243} \\approx 15.23\\% > 15\\%$ (unconstitutional).',
        'Step 2 — Lok Sabha ($N_2 = 543$, Art. 75(1A)): Compute $0.15 \\times 543 = 81.45 \\implies \\lfloor 81.45 \\rfloor = 81$ maximum Union Ministers (including PM), since $\\frac{82}{543} \\approx 15.10\\% > 15\\%$.',
        'Step 3 — Small State ($N_3 = 40$, Art. 164(1A) Proviso): Compute $0.15 \\times 40 = 6 < 12$. Because the proviso guarantees "not be less than twelve", the small State may appoint up to $12$ Ministers (including CM).',
        'Step 4 — Floor vs Round Verification ($N_4 = 244$): Compute $0.15 \\times 244 = 36.60$. Standard arithmetic rounding gives $37$, yet $\\frac{37}{244} \\approx 15.16\\% > 15\\%$. Thus constitutional "shall not exceed 15%" ALWAYS requires $\\lfloor 36.60 \\rfloor = 36$, NEVER rounding up!',
      ],
      answer:
        'Bihar Assembly max $= 36$ Ministers (including CM); Lok Sabha max $= 81$ (including PM); 40-seat small State cap $= 12$ (minimum floor); always apply $\\lfloor 0.15 N \\rfloor$ (never standard rounding).',
    },
    commonMistakes: [
      {
        slip: 'Calculating the 15% cap on the combined strength of BOTH Houses (Lok Sabha + Rajya Sabha, or Vidhan Sabha + Vidhan Parishad).',
        correction:
          'Arts. 75(1A) and 164(1A) calculate the 15% ceiling strictly on the Lower House alone (Lok Sabha / State Legislative Assembly).',
      },
      {
        slip: 'Forgetting to count the Prime Minister or Chief Minister inside the 15% / 12-minister cap.',
        correction:
          'The constitutional text explicitly specifies "including the Prime Minister" / "including the Chief Minister" inside the ceiling.',
      },
      {
        slip: 'Rounding fractional ceilings up when the decimal is 0.5 or above (or claiming a 1/3 party split is still exempt under the Tenth Schedule).',
        correction:
          '"Shall not exceed 15%" forces strict floor truncation $\\lfloor 0.15 N \\rfloor$; and the 91st Amendment completely deleted the 1/3 split exemption (only a $\\ge 2/3$ merger under Para 4 protects against defection).',
      },
    ],
    examAnswerSkeleton: [
      'Identify the two governance evils targeted by the 91st Constitutional Amendment Act (2003): bloated jumbo cabinets and opportunistic party defections.',
      'State the 15% cabinet cap under Arts. 75(1A) and 164(1A) (including PM/CM, measured against Lower House total strength, minimum 12 in smaller States).',
      'Show numerical verification: Lok Sabha (543 seats -> max 81) and Bihar Legislative Assembly (243 seats -> max 36 using floor truncation).',
      'Explain Anti-Defection tightening in the Tenth Schedule: deleted Paragraph 3 (1/3 split exemption), leaving only $\\ge 2/3$ merger protection under Paragraph 4.',
      'Cite Arts. 75(1B), 164(1B), and 361B barring disqualified defectors from holding ministerial office or remunerative political posts.',
    ],
    checkYourself: [
      {
        q: 'What is the maximum permissible size of the Council of Ministers (including CM) in the 243-member Bihar Legislative Assembly?',
        a: '36 Ministers ($0.15 \\times 243 = 36.45$, truncated down to $36$ so $15\\%$ is never exceeded).',
      },
      {
        q: 'Does the 15% cap include the Prime Minister / Chief Minister, and does it count Upper House members?',
        a: 'Yes, it includes the PM / CM; no, it is calculated strictly on the total strength of the Lower House (Lok Sabha / Legislative Assembly) alone.',
      },
      {
        q: 'What loophole in the Tenth Schedule was removed by the 91st Amendment?',
        a: 'Paragraph 3 of the Tenth Schedule, which had previously exempted a one-third "split" in a legislature party from anti-defection disqualification.',
      },
    ],
  },
};
