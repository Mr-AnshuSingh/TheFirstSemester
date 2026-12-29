import { TopicDepth } from '@/types/syllabus';

export const UHV_DEPTH: Record<string, TopicDepth> = {
  'uhv:0:0': {
    intuition:
      'Think of self-exploration like tasting a recipe yourself instead of blindly believing an advertisement. Society, media, and friends constantly pitch assumptions about success, yet inside you sits a quiet honesty compass asking whether an action genuinely brings lasting peace. Rather than obeying moral lectures out of fear, you test every life proposal against that inner compass and verify whether living it works well in everyday relationships.',
    definition:
      'Self-exploration is an inner inquiry in which each life proposal is examined via personal Natural Acceptance and verified through Experiential Validation in living.',
    keyResults: [
      {
        formula: '$\\text{Self-Verification} = \\text{Proposal} \\to \\text{Natural Acceptance} + \\text{Experiential Validation}$',
        condition: 'Must bypass peer pressure, sensory conditioning, and external dogma',
        units: 'Dialogue steps',
      },
      {
        formula: '$\\text{Natural Acceptance} \\implies \\text{Invariant across time, space, and person}$',
        condition: 'Distinguished from shifting personal preferences or habits',
      },
    ],
    derivation: [
      'Recognize an external idea strictly as a testable hypothesis rather than an unquestioned rule.',
      'Hold that hypothesis up to Natural Acceptance—asking honestly what feels deeply right without social pressure.',
      'Apply it practically across real human interactions (evaluating mutual happiness) and material engagement with nature (evaluating mutual prosperity).',
      'Observe whether inner conflict drops and trust rises; stable harmony transforms raw assumption into realized knowledge.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Contrasting Natural Acceptance vs Preconditioning (Manyata)',
        method: 'Evaluate whether a belief stays identical under stress or shifts when social approval or trends change.',
      },
      {
        pattern: 'Experiential Validation case check',
        method: 'Trace how putting a relational value into daily action produces reciprocal well-being without exploitation.',
      },
      {
        pattern: 'Content vs Process questions in UHV',
        method: 'State the Content ("what is my basic aspiration and program to fulfill it?") separately from the two-step Process.',
      },
    ],
    workedExample: {
      title: 'Checking Competitive Gossip Through the Two-Step Inquiry',
      given: [
        'Hostel rumour urges sharing a classmate’s embarrassing slip to gain social status.',
        'Evaluate using the self-exploration verification filter.',
      ],
      steps: [
        'Step 1 (Treat as Proposal): Notice the peer suggestion "mocking earns popularity" is merely a borrowed assumption.',
        'Step 2 (Natural Acceptance Test): Ask quietly whether humiliating someone feels unconditionally right—Natural Acceptance favors respect and relationship.',
        'Step 3 (Experiential Test): Imagine spreading the rumour vs speaking supportively; mocking creates guarded distrust, whereas support deepens mutual confidence.',
      ],
      answer: '$\\boxed{\\text{Rejected by Natural Acceptance & Experiential Validation: opt for empathy and private constructive help}}$',
    },
    commonMistakes: [
      {
        slip: 'Equating Natural Acceptance with impulsive mood, comfort, or bodily craving.',
        correction: 'Moods fluctuate hourly with external stimuli; Natural Acceptance never contradicts mutual harmony regardless of mood.',
      },
      {
        slip: 'Describing value education as sermonizing rules or religious dogma.',
        correction: 'Frame it strictly as voluntary personal investigation grounded in rational verification.',
      },
    ],
    examAnswerSkeleton: [
      'Define self-exploration clearly as an internal dialogue contrasting what one currently assumes with innate aspiration.',
      'State its two-fold content: discerning basic human goal and designing a harmonious living program.',
      'Detail both verification pillars: unconditional Natural Acceptance plus two-domain Experiential Validation.',
      'Include a short flowchart mapping Proposal through inner testing to inner understanding.',
      'Contrast genuine inquiry against external conditioning with one hostel or engineering life scenario.',
    ],
    checkYourself: [
      {
        q: 'Why does genuine value inquiry reject blind imitation even of noble rules?',
        a: 'Unexamined imitation creates brittle obedience that collapses under stress, whereas verified understanding produces natural consistency.',
      },
      {
        q: 'What are the two external domains checked during experiential living?',
        a: 'Behaviour with human beings (testing mutual happiness) and work with physical nature (testing mutual prosperity).',
      },
    ],
  },

  'uhv:0:1': {
    intuition:
      'Imagine two buckets: one catches rain directly inside the mind, and the other measures grain stored in a barn. Lasting happiness is like clean steady alignment inside how you think and relate—never running out once conflict disappears. Prosperity feels completely different from simply owning costly gadgets: a farmer with three fertile acres and modest needs feels abundant, whereas a billionaire chasing ten mansions yet fearing loss feels perpetually short.',
    definition:
      'Continuous happiness is an unforced state of harmony inside human living, while prosperity is the inner assurance of owning more physical resources than one genuinely needs.',
    keyResults: [
      {
        formula: '$\\text{Prosperity} \\iff \\text{Assessed Physical Need} < \\text{Available Physical Resources} + \\text{Willingness to Share}$',
        condition: 'Physical need is finite once quantified accurately by body requirements',
      },
      {
        formula: '$\\text{Excitement (Sensory)} \\neq \\text{Happiness (Harmony)}$',
        condition: 'Sensory thrills fade and reverse into boredom, unlike inner harmony',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Prosperity vs Wealth Accumulation dilemma',
        method: 'Show why unlimited money without assessing physical needs still leaves deprivation anxiety, whereas quantified finite need enables genuine abundance.',
      },
      {
        pattern: 'Distinguishing Sukh (harmony) from Suvidha (facility)',
        method: 'Compare source (inner clarity vs external objects), duration (continuous vs temporary), and satiety point.',
      },
      {
        pattern: 'Diagnosing why excitement cannot scale infinitely',
        method: 'Trace how eating a favourite dessert shifts from delight to fullness and finally discomfort.',
      },
    ],
    workedExample: {
      title: 'Quantifying Laptop & Daily Needs to Evaluate Prosperity',
      given: [
        'Student A earns $\\text{Rs. } 80{,}000/\\text{month}$ yet borrows weekly to chase luxury upgrades every season.',
        'Student B requires $\\text{Rs. } 15{,}000/\\text{month}$ for nutrition, study tools, and housing, earns $\\text{Rs. } 22{,}000/\\text{month}$, and helps fund a sibling’s books.',
      ],
      steps: [
        'Assess need quantification: Student A keeps needs undefined (unbounded consumption); Student B identifies a finite baseline ($15{,}000/\\text{month}$).',
        'Check surplus margin: Student B holds $+7{,}000/\\text{month}$ above genuine physical requirements and experiences willingness to share.',
        'Check emotional state: Student A suffers deprivation stress despite higher income; Student B experiences real security and adequacy.',
      ],
      answer: '$\\boxed{\\text{Student B lives with Prosperity (defined finite need < resources); Student A lacks Prosperity despite high cash flow}}$',
    },
    commonMistakes: [
      {
        slip: 'Writing that prosperity simply means earning a high salary or owning luxury cars.',
        correction: 'Emphasize that prosperity demands *recognizing finite need* first; without a ceiling, higher income cannot buy the feeling of having enough.',
      },
      {
        slip: 'Treating physical comfort and long-term joy as synonyms.',
        correction: 'State explicitly that comfort soothes the physical body temporarily while happiness reflects non-contradictory harmony in thought.',
      },
    ],
    examAnswerSkeleton: [
      'Define continuous happiness as a sustained state of inner synergy free from anxiety and inner contradiction.',
      'Define prosperity explicitly via assessed physical need versus available facility plus readiness to share.',
      'Tabulate Happiness (Sukha) against Physical Facility (Suvidha) across locus, continuity, and measurability.',
      'Give a concrete everyday college budget illustration proving wealth differs from prosperity.',
    ],
    checkYourself: [
      {
        q: 'Can someone own very modest possessions yet genuinely experience prosperity?',
        a: 'Yes—whenever their assessed physical requirements are reliably met with a healthy reserve for nurturing and sharing.',
      },
      {
        q: 'Why does repetitive sensory pleasure fail to yield unbroken happiness?',
        a: 'Sensory input first excites, then stabilizes, then tires the body; only inner right understanding stays friction-free.',
      },
    ],
  },

  'uhv:0:2': {
    intuition:
      'Think of three tools in a kitchen: knowing clean nutrition principles, getting along with your housemates, and owning stainless-steel cookware. Even an expensive kitchen becomes toxic if people fight at dinner or cook unhealthy junk because they skipped nutritional understanding. When clarity of purpose leads first, kindness in relationships follows smoothly and physical tools finally serve real wellbeing without waste.',
    definition:
      'Right understanding is verified holistic clarity about harmony within the self, human relationships, nature, and universal existence.',
    keyResults: [
      {
        formula: '$\\text{Human Priority Order: } \\text{1. Right Understanding} \\to \\text{2. Relationship} \\to \\text{3. Physical Facility}$',
        condition: 'Reversing this order traps life in conflict and ecological exhaustion',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping Animal Consciousness vs Human Consciousness',
        method: 'Show why living solely for comfort and survival mirrors animal consciousness, while placing Right Understanding first defines human maturity.',
      },
      {
        pattern: 'Diagnosing societal dysfunction via reversed priorities',
        method: 'Link greed, family rifts, and resource wars to treating material objects as top priority.',
      },
      {
        pattern: 'Designing holistic engineering decisions',
        method: 'Ask how a software/engineering product fulfills clarity, interpersonal respect, and material sustainability together.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Implying that Right Understanding means rejecting money, technology, or material goods.',
        correction: 'Clarify that physical facilities are essential for bodily care and social utility—only their *priority rank* (third after understanding and relationships) is corrected.',
      },
    ],
    examAnswerSkeleton: [
      'Define Right Understanding as self-verified comprehension of harmony across all four human levels.',
      'Draw the priority ladder placing Right Understanding first, Relationship second, and Physical Facility third.',
      'Explain how physical facility + right understanding brings mutual prosperity, while relationship + right understanding brings mutual happiness.',
      'Contrast Human Consciousness with facility-fixated Animal Consciousness cleanly.',
    ],
    checkYourself: [
      {
        q: 'Why can money and luxury gadgets alone never heal a strained family bond?',
        a: 'Relational hurt resides in feelings (trust, respect) inside consciousness, which material gifts cannot satisfy.',
      },
      {
        q: 'Does prioritizing understanding mean engineering efficiency does not matter?',
        a: 'No; understanding guides what tools to build and ensures efficiency serves living rather than causing pollution or harm.',
      },
    ],
  },

  'uhv:1:0': {
    intuition:
      'Imagine sailing a ship across an ocean: knowing celestial navigation is Right Understanding, cooperating crewmates are Relationship, and food plus a sturdy hull are Physical Facility. Even if your storehouse overflows with timber and spices, a mutiny on deck or a clueless captain sinks the expedition. Real fulfillment begins when navigation clarity aligns the crew and directs materials prudently.',
    definition:
      'Integrated human fulfillment arises when Right Understanding guides affectionate Relationships for mutual happiness and directs finite Physical Facilities toward shared prosperity.',
    keyResults: [
      {
        formula: '$\\text{Right Understanding} + \\text{Relationship} \\implies \\text{Mutual Happiness}$',
        condition: 'Operates at level of conscious feelings between persons',
      },
      {
        formula: '$\\text{Right Understanding} + \\text{Physical Facility} \\implies \\text{Mutual Prosperity}$',
        condition: 'Operates at level of equitable, eco-safe resource use',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Three-pillar completeness audit of any life decision',
        method: 'Evaluate career, family, or technical choices against all three coordinates simultaneously.',
      },
      {
        pattern: 'Two-outcome matrix mapping',
        method: 'Distinguish what yields mutual happiness (relational alignment) vs mutual prosperity (ecological/material sufficiency).',
      },
    ],
    workedExample: {
      title: 'Evaluating Engineering Hostel Policy Using the Three Pillars',
      given: [
        'Two hostel teams share one noisy generator during power cuts.',
        'Team X demands private ownership; Team Y proposes quiet hours, acoustic damping, and shared fuel budgeting.',
      ],
      steps: [
        'Apply Priority 1 (Right Understanding): Recognize both shared peaceful sleep and reliable study light matter equally.',
        'Apply Priority 2 (Relationship): Co-designing fair turn schedules preserves mutual respect instead of hoarding.',
        'Apply Priority 3 (Physical Facility): Adding acoustic pads + fuel logs ensures reliable power without waste.',
      ],
      answer: '$\\boxed{\\text{Team Y satisfies all three pillars: clarity, relational harmony, and sustainable shared resources}}$',
    },
    commonMistakes: [
      {
        slip: 'Assuming having abundant material resources automatically creates harmonious relationships.',
        correction: 'Show that without shared clarity, surplus wealth often triggers inheritance disputes and ego competition.',
      },
    ],
    examAnswerSkeleton: [
      'List all three pillars explicitly and state why missing any single pillar creates imbalance.',
      'Write the dual equations linking understanding with relationship (happiness) and facility (prosperity).',
      'Draw a clear three-node synergy diagram showing Right Understanding at the apex.',
      'Close with a realistic engineering workplace illustration.',
    ],
    checkYourself: [
      {
        q: 'What happens when a community invests heavily in infrastructure yet ignores interpersonal trust?',
        a: 'Resources exist without ease—fear, litigation, and hoarding undermine everyday living quality.',
      },
      {
        q: 'Why must Right Understanding sit ahead of both Relationship and Facility?',
        a: 'Without clarity, people misread intentions in relationships and chase endless wants in material accumulation.',
      },
    ],
  },

  'uhv:1:1': {
    intuition:
      'Think of wearing noise-canceling headphones during a heated argument: the hardware works perfectly for physical ears, yet your mind keeps stewing in tension because emotional peace never came from silicon foam. In current everyday situations, people either believe luxury possessions equal happiness (*Suvidha = Sukh*) or feel constantly poor because wants have no boundary.',
    definition:
      'Analyzing present human situations reveals that confusion between qualitative mental ease (Sukh) and quantitative material comfort (Suvidha) produces both relational anxiety and unbounded greed.',
    keyResults: [
      {
        formula: '$\\text{Confusion Gap: } \\text{Suvidha (Finite Body Need)} \\neq \\text{Sukh (Continuous Self Harmony)}$',
        condition: 'Mistaking one for the other generates both stress and overconsumption',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Situational diagnosis (Sanyam/Suvidha/Sukh classification)',
        method: 'List current daily activities and tag each need cleanly as Self-emotional or Body-material.',
      },
      {
        pattern: 'Consumerist treadmill critique',
        method: 'Explain why chasing gadgets yields brief spikes (sensations) followed by dependency.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Saying money buys zero comfort in real life.',
        correction: 'Acknowledge clearly that resources buy essential food, shelter, health care, and learning access—only continuous peace lies beyond objects.',
      },
    ],
    examAnswerSkeleton: [
      'Describe current common assumptions treating material wealth as sufficient for life satisfaction.',
      'Analyze how three flawed states arise: poor-without-prosperity, rich-without-prosperity, and stressed-with-wealth.',
      'Separate temporary physical excitement from unbroken mental ease using concrete examples.',
      'Propose shifting from blind consumption to need evaluation plus relational care.',
    ],
    checkYourself: [
      {
        q: 'Give one real engineering scenario where high pay still leaves a person feeling unhappy.',
        a: 'Working unethical overtime under constant boss mistrust damages peace of mind despite large bank savings.',
      },
      {
        q: 'What distinguishes a sensation from deep inner satisfaction?',
        a: 'Sensations rely on temporary sensory contact and fade rapidly, whereas inner alignment persists across quiet moments.',
      },
    ],
  },

  'uhv:1:2': {
    intuition:
      'Compare a driver and a car: the car needs fuel, oil, and tire pressure measured in liters and kilopascals, while the driver needs clear destination judgment and calm patience—pouring extra petrol will never cure a confused driver! Similarly, each person combines the conscious Self (*I*, who thinks, chooses, feels) and the material Body (organic instrument taking food and protection).',
    definition:
      'A human being is the harmonious co-existence of two fundamentally distinct entities: the conscious sentient Self (`I`) and the physico-chemical Body (`instrument`).',
    keyResults: [
      {
        formula: '$\\text{Human} = \\text{Self (Seer, Doer, Enjoyer)} \\oplus \\text{Body (Material Instrument)}$',
        condition: 'Self (I) desires remain continuous and qualitative, whereas bodily requirements stay physical and time-bound',
      },
      {
        formula: '$\\text{Sanyam (Self-Regulation)} \\implies \\text{Swasthya (Bodily Health)}$',
        condition: 'Body remains fit and obedient to right intention of Self',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Dual-entity comparison table (`Self` vs `Body`)',
        method: 'Compare Need, Fulfilment Mode, Continuity, Activity Type (Desire/Thought/Expectation vs Eating/Walking), and Nature (Conscious vs Material).',
      },
      {
        pattern: 'Explaining Seer, Doer, and Enjoyer roles',
        method: 'Illustrate how consciousness sees meaning, chooses action, and experiences results while the body executes physical motion.',
      },
      {
        pattern: 'Program for Sanyam and Swasthya',
        method: 'Explain three distinct care duties toward the body: proper nutrition, safety from harm, and wise purposeful engagement through sleep, exercise, and medical care.',
      },
    ],
    workedExample: {
      title: 'Separating Needs During All-Night Exam Cramming',
      given: [
        'A student drinks three energy cans at 2 AM out of exam panic while ignoring sleep cues.',
        'Classify which need belongs to Self vs Body.',
      ],
      steps: [
        'Identify Self need: calm confidence and conceptual clarity (qualitative, fulfilled by structured daily understanding—not caffeine).',
        'Identify Body need: 7 hours of rest and clean hydration (quantitative, temporary maintenance).',
        'Apply Sanyam: Plan realistic afternoon study + scheduled sleep so body stays alert during the morning paper.',
      ],
      answer: '$\\boxed{\\text{Anxiety is a Self issue solved by understanding; tiredness is a Body cue cured by rest, not excess sugar}}$',
    },
    commonMistakes: [
      {
        slip: 'Saying the Body thinks, decides, or gets angry.',
        correction: 'Thoughts, anger, and decisions belong strictly to the conscious Self; the body merely carries neural/hormonal responses.',
      },
      {
        slip: 'Treating Self and Body as antagonistic enemies requiring bodily neglect.',
        correction: 'UHV highlights mutual nurture: responsible *Sanyam* respects and maintains the body as a precious working instrument.',
      },
    ],
    examAnswerSkeleton: [
      'State human co-existence explicitly as conscious Self paired with material Body.',
      'Include a 5-row comparison table separating Need, Duration, Quantity, Fulfilment, and Activity.',
      'Define the Self explicitly as *Seer (Drashta)*, *Doer (Karta)*, and *Enjoyer (Bhokta)*.',
      'Explain *Sanyam* (responsibility toward body) yielding *Swasthya* (order + fitness) with nurturing/protection points.',
    ],
    checkYourself: [
      {
        q: 'Why can nutrition be measured in kilocalories while respect cannot?',
        a: 'Nutrition serves material physiology (quantitative matter), whereas respect happens inside consciousness (qualitative feeling).',
      },
      {
        q: 'What are the two clear conditions defining Swasthya (health)?',
        a: 'Every organ system works seamlessly together, and the body responds cleanly to decisions of the Self.',
      },
    ],
  },

  'uhv:2:0': {
    intuition:
      'Think about losing your temper when a teammate accidentally pushes broken code to a shared Git branch: we excuse our own sloppy commit by blaming "busy week, my *intention* was helpful!", yet we brand their mistake "sabotage!" Notice how nearly every argument flips trust upside down! Real relationships begin when you trust the other’s deep goodwill (*Intention*) while kindly helping improve their present skill (*Competence*).',
    definition:
      'Interpersonal relationships rest on nine inherent conscious values—grounded in Trust (*Vishwas*) as the foundation and culminating in Love (*Prem*) as complete relatedness.',
    keyResults: [
      {
        formula: '$\\text{9 Values: } \\text{Trust} \\to \\text{Respect} \\to \\text{Affection} \\to \\text{Care} \\to \\text{Guidance} \\to \\text{Reverence} \\to \\text{Glory} \\to \\text{Gratitude} \\to \\text{Love}$',
        condition: 'Trust guarantees intent; Respect evaluates competence accurately',
      },
      {
        formula: '$\\text{Doubt in Intention} \\implies \\text{Opposition/Fear}; \\quad \\text{Gap in Competence} \\implies \\text{Constructive Help}$',
        condition: 'Distinguishes innate desire from current skill maturity',
      },
    ],
    derivation: [
      'Audit inner desires across people: both self and other inherently seek continuous peace and respectful living (shared Intention).',
      'Observe mistakes objectively: errors stem from incomplete skill, distraction, or habits (limited Competence), not evil baseline desire.',
      'Hold steady assurance on Intention while calmly coaching missing Competence; resentment converts immediately into patience and teaching.',
      'Extend right evaluation (*Samman*) universally across potential and purpose, unlocking the remaining seven relational feelings up to universal Love (*Prem*).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Intention vs Competence diagnostic matrix',
        method: 'Evaluate four personal reflection statements separating "what I want" from "what I currently manage to execute".',
      },
      {
        pattern: 'Right Evaluation vs three types of Disrespect',
        method: 'Identify Over-evaluation (flattery), Under-evaluation (belittling), and Otherwise-evaluation (treating humans as utilities).',
      },
      {
        pattern: 'Enumerating all 9 feelings with opposites',
        method: 'Match each positive value (e.g., Trust, Respect, Gratitude) with its distortion (Mistrust, Differentiation, Ingratitude).',
      },
    ],
    workedExample: {
      title: 'Resolving a Lab-Report Slip Using Intention vs Competence',
      given: [
        'Lab partner miswires a diode forward voltage readout, costing 10 minutes of re-testing.',
        'Evaluate reaction via Intention vs Competence.',
      ],
      steps: [
        'Check Intention: Did the partner secretly desire to fail the lab? No—both teammates genuinely want accurate readings and smooth teamwork.',
        'Check Competence: Reading multimeters cleanly under rush is an acquired technical skill still being sharpened.',
        'Choose action: Instead of shouting ("you ruined everything!"), verify polarity calmly together so skill rises while friendship holds.',
      ],
      answer: '$\\boxed{\\text{Preserve Trust on Intention; bridge missing Competence via shared schematic verification}}$',
    },
    commonMistakes: [
      {
        slip: 'Saying Respect means blindly nodding or praising seniority, money, or marks.',
        correction: 'True Respect means *accurate evaluation* of equal human potential, without flattering rank or mocking skill gaps.',
      },
      {
        slip: 'Listing only 3 or 4 feelings when the syllabus question asks for all 9 values.',
        correction: 'Recall all nine feelings in three functional groups: foundational (Trust, Respect, Affection), nurturing (Care, Guidance, Reverence), and crowning (Glory, Gratitude, Love).',
      },
    ],
    examAnswerSkeleton: [
      'Define Relationship as conscious synergy between one Self and another Self aiming at mutual happiness.',
      'State Trust (*Vishwas*) as foundation and draw the Intention vs Competence distinction.',
      'Define Respect (*Samman*) as Right Evaluation and contrast against Over/Under/Otherwise evaluation plus 4 differentiations.',
      'List all 9 values clearly with brief 1-line meanings from Care/Guidance up to Gratitude/Love.',
    ],
    checkYourself: [
      {
        q: 'How do *Reverence* (*Shraddha*) and *Glory* (*Gaurava*) differ?',
        a: 'Glory honors someone already pursuing excellence, whereas Reverence deeply honors someone who has realized excellence completely.',
      },
      {
        q: 'Why does *Body-based differentiation* break societal harmony?',
        a: 'Judging dignity by skin tone, gender, wealth, or post ignores identical inner consciousness and fuels arrogance or resentment.',
      },
    ],
  },

  'uhv:2:1': {
    intuition:
      'Think of two gears in a precision gearbox: if teeth are cut inaccurately or dry of oil, every turn grinds loudly until metal wears away; oiled, properly meshed gears transmit effortless torque for decades. Recognizing shared human feelings greases everyday communication—family dinners, lab partnerships, and civic teams become cooperative rather than defensive battlefields.',
    definition:
      'Practicing conscious values in relationships resolves ego conflicts at their emotional root, converting transactional suspicion into durable mutual confidence and joy.',
    keyResults: [
      {
        formula: '$\\text{Justice (Nyaya)} = \\text{Recognize Value} + \\text{Fulfill Feeling} + \\text{Evaluate Response} \\to \\text{Mutual Joy}$',
        condition: 'Justice begins inside family and scales smoothly to global society',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing Justice (*Nyaya*) across 4 steps',
        method: 'Show recognition of value, expression in action/behaviour, shared evaluation, and resultant ease.',
      },
      {
        pattern: 'Transactional vs Value-driven teamwork contrast',
        method: 'Contrast utility-only alliances ("what do I extract?") against co-growth collaboration.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Restricting the word "Justice" solely to courtrooms and police laws.',
        correction: 'Explain that UHV Justice lives in everyday emotional fairness and recognition inside homes and colleges before courts intervene.',
      },
    ],
    examAnswerSkeleton: [
      'Define Justice (*Nyaya*) as recognition, fulfillment, and fair evaluation of interpersonal values yielding shared satisfaction.',
      'Explain why contractual agreements fail when trust and care are absent underneath.',
      'Connect internal ease in relationships to productive creative teams without workplace burnout.',
    ],
    checkYourself: [
      {
        q: 'Why can legal contracts never completely replace interpersonal trust?',
        a: 'Loopholes invite opportunistic gaming whenever partners view each other purely as adversaries.',
      },
      {
        q: 'What does "mutual evaluation" accomplish in resolving a misunderstanding?',
        a: 'Both sides check whether intended respect was conveyed accurately, preventing quiet resentment from compounding.',
      },
    ],
  },

  'uhv:2:2': {
    intuition:
      'Picture nested circles on water when you drop a pebble: family harmony ripples outward into neighbourhood trust, town governance, and worldwide ecological cooperation. An undivided society (*Akhand Samaj*) is not an impossible fairy tale—it works simply as healthy families multiplying shared education, preventive health, honest work, fair exchange, and natural justice across every block.',
    definition:
      'Societal harmony arises when four overarching human aspirations—clarity within individuals, shared economic sufficiency, mutual social trust, and balance with nature—operate through five foundational community pillars.',
    keyResults: [
      {
        formula: '$\\text{4 Societal Goals: } \\text{Samadhan (Right Understanding)} + \\text{Samridhi (Prosperity)} + \\text{Abhay (Fearlessness)} + \\text{Sah-Astitva (Co-existence)}$',
        condition: 'Operates at individual, family, community, and ecological scales sequentially',
      },
      {
        formula: '$\\text{5 Systems: } \\text{Education-Sanskar, Health-Sanyam, Production-Work, Justice-Security, Exchange-Storage}$',
        condition: 'Each institution directly feeds one or more of the 4 human goals',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping the 5 societal dimensions to the 4 universal goals',
        method: 'Connect Education -> Samadhan, Production/Exchange -> Samridhi, Justice -> Abhay, and Health/Preservation -> Sah-Astitva.',
      },
      {
        pattern: 'Exchange for Mutual Fulfilment vs Profit-Only Hoarding',
        method: 'Show how hoarding artificial scarcity harms fearlessness whereas transparent exchange stabilizes communities.',
      },
    ],
    workedExample: {
      title: 'Checking How Campus Recycling Maps to Societal Dimensions',
      given: [
        'A college hosts a repair-and-share electronics lab paired with student peer mentoring.',
        'Classify impacts using the 5 dimensions and 4 societal goals.',
      ],
      steps: [
        'Education-Sanskar: Workshops train students on sustainable repair rather than throwaway consumption (builds Samadhan).',
        'Production-Work & Exchange-Storage: Shared refurbished multimeters lower student costs without profit gouging (builds Samridhi).',
        'Justice-Preservation: Cutting e-waste safeguards groundwater and builds mutual civic trust (supports Abhay & Sah-Astitva).',
      ],
      answer: '$\\boxed{\\text{All 4 human goals strengthen together when technical education and fair resource sharing align}}$',
    },
    commonMistakes: [
      {
        slip: 'Confusing "Fearlessness (*Abhay*)" with national military buildup.',
        correction: 'In UHV, genuine societal fearlessness grows from widespread mutual trust (*Vishwas*), fair justice, and absence of exploitation.',
      },
    ],
    examAnswerSkeleton: [
      'State the four Universal Human Goals sequentially across Individual, Family, Society, and Nature.',
      'Explain all five institutional dimensions of harmonious society clearly.',
      'Contrast *Akhand Samaj* (Undivided Society) and *Sarvabhaum Vyavastha* (Universal Order) against divisive competition.',
      'Draw the concentric expansion circles from Family to World Family.',
    ],
    checkYourself: [
      {
        q: 'Which of the 5 systems directly transforms stored materials without exploitation?',
        a: 'Exchange-Storage oriented toward mutual sufficiency and timely availability rather than speculative hoarding.',
      },
      {
        q: 'Why must *Samadhan* (individual clarity) precede sustainable *Samridhi* in society?',
        a: 'Unclear minds equate prosperity with hoarding, triggering resource wars and scarcity despite high industrial output.',
      },
    ],
  },

  'uhv:3:0': {
    intuition:
      'Think of a forest thriving silently for centuries without a human supervisor or trash truck: dead leaves turn into humus, roots lift rainwater, insects pollinate blossoms, and every waste output becomes the next organism’s meal! Nature runs on effortless cyclicity and self-regulation—only linear, single-use human factories break that circle.',
    definition:
      'Harmony in nature denotes the self-regulated, cyclic, and mutually enriching balance maintained naturally across interconnected physical and biological systems.',
    keyResults: [
      {
        formula: '$\\text{Ecological Stability} = \\text{Cyclicity (Closed Loops)} + \\text{Self-Regulation (Dynamic Equilibrium)}$',
        condition: 'Material flows remain closed-loop; populations stabilize organically',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Cyclicity vs Linear Extraction comparison',
        method: 'Trace how carbon/water/nutrient cycles restore inputs vs non-recyclable plastics breaking ecological feedback.',
      },
      {
        pattern: 'Self-regulation illustration',
        method: 'Show predator-prey and forest regeneration equilibrium operating without centralized command.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Describing nature as "survival of the fittest warfare" exclusively.',
        correction: 'Highlight that while individuals compete locally, systemic survival across ecosystems depends overwhelmingly on mutual enrichment and cyclic replenishment.',
      },
    ],
    examAnswerSkeleton: [
      'Define natural harmony via closed-loop cyclicity and built-in self-regulation.',
      'Trace two concrete ecological cycles (soil-plant nutrient loop, water cycle).',
      'Identify linear extraction & non-biodegradable industrial waste as primary disruptions.',
      'Conclude how circular engineering mimics nature’s cyclic laws.',
    ],
    checkYourself: [
      {
        q: 'Why does human-made e-waste break natural self-regulation while fallen oak leaves do not?',
        a: 'Biological tissues re-enter soil decomposers seamlessly inside cyclic loops, whereas toxic heavy metals resist biological breakdown.',
      },
      {
        q: 'What does self-regulation mean for species counts inside an untouched forest?',
        a: 'Resource capacity and inter-species dependence naturally bound populations without artificial culling.',
      },
    ],
  },

  'uhv:3:1': {
    intuition:
      'Look out a campus window: rocks crumble into mineral soil (*Material order*), soil and rain feed neem trees (*Plant/Bio order*), trees shelter birds and cows (*Animal order*), and soil-plants-animals all nourish humans (*Human order*). Notice the surprising asymmetry: the first three orders already enrich one another peacefully, whereas only humans—forgetting *Right Understanding*—pollute soil, clear forests, and endanger animals!',
    definition:
      'Nature comprises four distinct interconnected orders—Material (*Padartha*), Pranic/Plant (*Pran*), Animal (*Jeev*), and Human (*Gyan*)—structured for reciprocal enrichment and survival.',
    keyResults: [
      {
        formula: '$\\text{4 Orders: } \\text{Material (Constitution)} \\leftrightarrow \\text{Plant (Seed)} \\leftrightarrow \\text{Animal (Breed)} \\leftrightarrow \\text{Human (Right Sanskar)}$',
        condition: 'Each order is characterized by Thing, Activity, Innateness, Natural Characteristic, and Inheritance mode',
      },
    ],
    derivation: [
      'Map dependencies: Material provides air/water/minerals -> Plant converts sunlight & enriches soil -> Animal consumes plants & scatters seeds/manure.',
      'Contrast inheritance mechanisms: Material follows atomic laws, Plants replicate seeds, Animals follow instinctual breeds, whereas Humans require conscious *Education-Sanskar*!',
      'Notice the break: When humans lack right education (*Sanskar*), they adopt exploitation, disrupting Material, Plant, and Animal balance simultaneously.',
      'Restore balance: Re-align engineering and lifestyle so human activity enriches soil, flora, and fauna just as the other orders enrich human life.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Complete 4-Order Comparison Table problem',
        method: 'Tabulate Thing, Activity, Innateness (*Dharana*), Natural Characteristic (*Svabhava*), Basic Activity, and Conformance (*Anushangita*) across all 4 orders.',
      },
      {
        pattern: 'Conformance differentiation question',
        method: 'Contrast seed-based mango growth vs sanskar-based human conduct (a mango seed always grows a mango tree, while a human requires conscious upbringing).',
      },
    ],
    workedExample: {
      title: 'Auditing a Paper Mill vs Permaculture Farm Across the 4 Orders',
      given: [
        'Factory F dumps untreated chemical dye into a river while replanting zero trees.',
        'Evaluate impact on Material, Plant, Animal, and Human orders.',
      ],
      steps: [
        'Material Order impact: Dissolved toxins degrade water purity and soil pH balance.',
        'Plant Order impact: Riparian vegetation dies along contaminated banks.',
        'Animal Order impact: Aquatic fish populations collapse, breaking food webs.',
        'Human Order impact: Local farming, clean drinking water, and livelihoods deteriorate—exposing mutual dependence.',
      ],
      answer: '$\\boxed{\\text{Harming any single lower order rebounds onto every upper order; treatment + reforestation restore mutual fulfilment}}$',
    },
    commonMistakes: [
      {
        slip: 'Listing Innateness (*Dharana*) and Natural Characteristic (*Svabhava*) identically across all orders.',
        correction: 'Keep exact distinctions: Material = Existence/Composition-Decomposition; Plant = +Growth/Nurture-Worsen; Animal = +Will to live/Cruelty-Non-cruelty; Human = +Will to live with continuous happiness/Perseverance-Bravery-Generosity.',
      },
    ],
    examAnswerSkeleton: [
      'Name all 4 orders of nature with examples cleanly.',
      'Build the 4-row table covering Innateness, Natural Characteristic, and Inheritance/Conformance.',
      'Draw directional arrows showing how Orders 1–3 already fulfill one another and where human choice creates harm or restoration.',
      'Highlight *Human Education-Sanskar* as the sole missing link for ecological repair.',
    ],
    checkYourself: [
      {
        q: 'Why can a sapling become a neem tree reliably without schooling, while a child needs Education-Sanskar?',
        a: 'Plants follow fixed seed conformance automatically, whereas human conduct follows free-will mental values shaped by learning and reflection.',
      },
      {
        q: 'Which two natural orders demonstrate biological growth (*Prana*)?',
        a: 'Both the Plant/Bio order and the living bodies of the Animal and Human orders operate through physical growth and respiration.',
      },
    ],
  },

  'uhv:3:2': {
    intuition:
      'Think of fishes swimming effortlessly inside a boundless calm ocean: every fish moves, turns, and interacts, while the tranquil water surrounds, connects, and supports every single swimmer without getting exhausted or colliding with itself. Every physical atom and conscious unit (*Ekai*) sits submerged inside infinite, non-active, transparent Space (*Shunya*), making coexistence—not accidental collision—the fundamental fabric of reality.',
    definition:
      'Existence is eternally structured as countless bounded, active Units (*Ekai*)—both material and conscious—submerged in all-pervasive, unbounded, tranquil Space (*Shunya*).',
    keyResults: [
      {
        formula: '$\\text{Existence (Astitva)} = \\text{Units (Bounded, Active)} \\text{ submerged in } \\text{Space (Infinite, Transparent, Equilibrium)}$',
        condition: 'Space neither builds nor consumes energy; every unit stands energized and self-organized inside space',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Unit vs Space attribute table',
        method: 'Compare Size (Bounded vs All-pervasive), Activity (Active vs No-activity/Still), Submergence (Submerged vs Transparent container), and Energy (Energized in space vs Energy in equilibrium).',
      },
      {
        pattern: 'Material Units vs Conscious Units (*Chaitanya*) breakdown',
        method: 'Differentiate cyclic temporary material structures from continuous conscious selves experiencing recognition and understanding.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Saying empty Space creates forces passively or reacts chemically like air.',
        correction: 'Keep Space distinct from atmospheric gases: gases are *Material Units*; Space itself has no density, boundary, or physical action—only infinite transparency enabling order.',
      },
    ],
    examAnswerSkeleton: [
      'Define Co-existence (*Sah-Astitva*) explicitly: every unit exists inseparably submerged in all-pervasive Space.',
      'Compare bounded active Units (Material vs Conscious) against unbounded motionless Space.',
      'Highlight the three properties gained by being submerged in Space: Self-energized, Self-organized, and Recognizing/Fulfilling mutual relationship.',
      'Draw concentric existence circles with Space enclosing all levels.',
    ],
    checkYourself: [
      {
        q: 'Why does submergence in Space explain order inside atoms and galaxies alike?',
        a: 'Every bounded entity operates within an invariant, equilibrium-holding medium rather than disconnected chaos.',
      },
      {
        q: 'How do Material units differ from Conscious units inside Existence?',
        a: 'Material units recognize and fulfill fixed physical/chemical interactions only, whereas Conscious units can also assume, know, and choose values.',
      },
    ],
  },

  'uhv:3:3': {
    intuition:
      'Think about zooming out with Google Earth: first you see your own desk, then your hostel room, then the whole town, then the green continent, and finally one luminous blue sphere hanging silently in space. Holistic perception simply stitches those five zoom levels together into one unbroken picture—recognizing that calm in your own mind, peace in your kitchen, fair civic rules, clean rivers, and universal space obey one single law of coexistence.',
    definition:
      'Holistic perception is the unified comprehension of mutual fulfillment stretching coherently across five nested realities: Self, Family, Society, Nature, and Universal Existence.',
    keyResults: [
      {
        formula: '$\\text{Self (Harmony)} \\subset \\text{Family (Justice)} \\subset \\text{Society (Abhay)} \\subset \\text{Nature (Balance)} \\subset \\text{Existence (Sah-Astitva)}$',
        condition: 'Disruption at any outer level stems directly from missing clarity at inner levels',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Five-level interconnected impact trace',
        method: 'Pick one engineering or lifestyle habit and trace its ripple effects across Self -> Family -> Society -> Nature.',
      },
      {
        pattern: 'Contrasting fragmented compartmentalization vs holistic synthesis',
        method: 'Explain why "success at office + broken home + polluted river" represents fragmented failure, not true success.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Stopping at Society (only 4 levels) and omitting Existence.',
        correction: 'In the holistic UHV map, ensure Level 4 (Nature / Four Orders) leads cleanly to Level 5 (Universal Existence as Units in Space).',
      },
    ],
    examAnswerSkeleton: [
      'List all 5 levels sequentially from inner Self outward to Existence.',
      'Explain the core harmony marker at each level (inner clarity, mutual happiness, fearlessness, cyclic enrichment, coexistence).',
      'Show why improving outer systems fails sustainably unless Self-clarity changes concurrently.',
      'Draw the 5 nested concentric rings diagram cleanly.',
    ],
    checkYourself: [
      {
        q: 'Can global environmental treaties succeed permanently without changing individual consumption mindsets?',
        a: 'Only partly; lasting environmental order blooms naturally when individuals no longer confuse excess goods with inner happiness.',
      },
      {
        q: 'What connects Level 1 (Self) directly to Level 5 (Existence)?',
        a: 'Every conscious Self is itself a unit submerged in all-pervasive Space, sharing an identical aspiration for non-contradictory coexistence.',
      },
    ],
  },

  'uhv:4:0': {
    intuition:
      'Compare magnetic north on a hiking compass with changing traffic signs painted by different towns: even if a crowd walks south claiming it’s trendy, your compass needle still points steadily north! Natural acceptance works identically inside human conscience—free of time zone, income bracket, or fashionable hype, everyone innately endorses honesty, affection, and mutual enrichment.',
    definition:
      'Natural acceptance of human values is the unconditioned, time-invariant, and universal inner resonance toward relationships, justice, and ecological harmony rather than fear or profit.',
    keyResults: [
      {
        formula: '$\\text{Natural Acceptance Features: } \\text{Unconditional} \\land \\text{Invariant (Space/Time)} \\land \\text{No Preconditioning Needed}$',
        condition: 'Remains intact underneath outward anger or peer habit',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Testing candidate behaviors against Natural Acceptance criteria',
        method: 'Run any dilemma (e.g., bribery, plagiarism, fair credit) against universalizability: "Would I choose this if everyone did it to me?"',
      },
    ],
    commonMistakes: [
      {
        slip: 'Claiming human values vary randomly by country or era like clothing fashion.',
        correction: 'Dress and cuisine customs vary regionally, whereas underlying values (trust, respect, justice, truthfulness) stay naturally acceptable everywhere.',
      },
    ],
    examAnswerSkeleton: [
      'Define Natural Acceptance clearly and state its universal, unforced properties.',
      'List 4 distinguishing markers vs socially conditioned preferences.',
      'Explain how acting from Natural Acceptance eliminates hypocrisy and fear.',
      'Illustrate with an engineering workplace example (honest QA safety test reporting).',
    ],
    checkYourself: [
      {
        q: 'When someone snaps angrily, does their Natural Acceptance actually prefer hatred?',
        a: 'No; anger happens in turbulent thoughts—given space to breathe, even the angry person innately longs for calm understanding.',
      },
      {
        q: 'Why does acting against one’s own Natural Acceptance exhaust emotional energy?',
        a: 'It sets up an internal civil war between outward behavior and inner truth.',
      },
    ],
  },

  'uhv:4:1': {
    intuition:
      'Imagine a trusted bridge inspector whose safety stamp means identical rigor on sunny days, before tight deadlines, and regardless of who owns the contracting firm. That steady reliability is *Definitiveness of Ethical Human Conduct*—when behavior flows from clear inner values rather than external policing, ethical choices stop wobbling with bribes or mood swings.',
    definition:
      'Definite ethical conduct denotes steady, mutually enriching behavior rooted in clear comprehension and realized across inner values (*Mulya*), guiding principles (*Niti*), and lived integrity (*Charitra*).',
    keyResults: [
      {
        formula: '$\\text{Ethical Conduct} = \\text{Mulya (Right Values)} + \\text{Niti (Wise Resource Policy)} + \\text{Charitra (Righteous Character)}$',
        condition: 'Character includes rightful wealth acquisition, chastity in relationships, and compassionate kindness',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Three pillars of Ethical Conduct breakdown',
        method: 'Map Values (18 established/9 relationship + 9 universal), Policy (Economic, Political, Universal Human Order), and Character (Righteousness, Restraint, Kindness).',
      },
    ],
    workedExample: {
      title: 'Applying Values–Policy–Character to Open-Source Engineering Procurement',
      given: [
        'An engineer selects cloud hardware amidst vendor gifts offering inflated billing commissions.',
        'Evaluate using the three ethical pillars.',
      ],
      steps: [
        'Check Mulya (Values): Value honesty and public trust above easy bonus cash.',
        'Check Charitra (Character): Earn strictly through genuine technical effort (rightful wealth—*Swadhan*) and transparent bidding.',
        'Check Niti (Policy): Frame procurement guidelines prioritizing repairability, energy savings, and open safety standards.',
      ],
      answer: '$\\boxed{\\text{Consistent, bribe-free technical selection backed by clear open-benchmark policies}}$',
    },
    commonMistakes: [
      {
        slip: 'Explaining ethical conduct purely as fearing legal penalties or HR firing.',
        correction: 'Law compliance prevents some crimes when watched; ethical conduct in UHV is self-governed definitiveness even when nobody is monitoring.',
      },
    ],
    examAnswerSkeleton: [
      'Define ethical conduct and explain why universal clarity makes conduct definite across every context.',
      'Detail *Mulya* (values), *Niti* (economic/political/human-order policies), and *Charitra* (rightful wealth, marital fidelity, compassionate conduct).',
      'Explain why external fear fails compared to internal alignment.',
      'Conclude with reliability gained in engineering leadership.',
    ],
    checkYourself: [
      {
        q: 'What does "rightful wealth" mean inside Character (*Charitra*)?',
        a: 'Acquiring income exclusively through ethical labor, fair mutual exchange, or genuine value creation without theft or deception.',
      },
      {
        q: 'What are the three components of Policy (*Niti*)?',
        a: 'Policies safeguarding fair Economy (*Artha*), clean Justice/Governance (*Rajya*), and Universal Order (*Dharma*).',
      },
    ],
  },

  'uhv:4:2': {
    intuition:
      'Think of software architecture: if low-level protocols bake in discrimination, no top-layer patch can make the platform truly friendly. Society works the exact same way—sustainable universal order begins with *Humanistic Education* nurturing conscious clarity, which writes a fair *Humanistic Constitution* protecting everyone equally, culminating in everyday fair towns and enterprises (*Universal Human Order*).',
    definition:
      'Holistic value education lays the mental foundation for a Humanistic Constitution protecting human equity and ecosystems, which operationalizes a non-exploitative Universal Human Order.',
    keyResults: [
      {
        formula: '$\\text{Humanistic Education} \\to \\text{Humanistic Constitution} \\to \\text{Universal Human Order (Sarvabhaum Vyavastha)}$',
        condition: 'Progresses from inner Sanskar to codified fairness and living systems',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing causal dependency across the three stages',
        method: 'Show why constitutions without educated citizens turn into dead ink, and why education needs institutional backing.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Assuming passing harsher statutes alone fixes corruption or pollution.',
        correction: 'Laws cannot be enforced uniformly if citizens and officials lack ethical sensitivity nurtured through humanistic education.',
      },
    ],
    examAnswerSkeleton: [
      'Define Humanistic Education (inculcating Right Understanding alongside technical skill).',
      'Explain Humanistic Constitution (codifying equality of consciousness, natural resource protection, and justice).',
      'Connect both to Universal Human Order from Village/Town council scale upward globally.',
    ],
    checkYourself: [
      {
        q: 'Why does technical skill education without value clarity often accelerate pollution?',
        a: 'Powerful machines maximize speed and profits blindly unless designers ask who benefits and how ecosystems regenerate.',
      },
      {
        q: 'What is the root benchmark of a Humanistic Constitution?',
        a: 'Evaluating every citizen by equal human dignity and protecting all four orders of nature in law.',
      },
    ],
  },

  'uhv:4:3': {
    intuition:
      'Imagine a brilliant structural architect designing two stadiums: the first uses non-recyclable toxins, cheats safety margins, and displaces local villagers; the second uses low-carbon timber, open community parks, and rock-solid seismic joints. True *Competence in Professional Ethics* pairs world-class technical engineering with clear human conscience—delivering products that respect both society and soil!',
    definition:
      'Competence in professional ethics is the practical ability to deploy technical skill honestly to craft systems that are simultaneously people-friendly, eco-friendly, and mutually enriching.',
    keyResults: [
      {
        formula: '$\\text{Professional Ethics} = \\text{Technical Know-How (How to build)} + \\text{Value Clarity (What & Why to build)}$',
        condition: 'Must reject unethical market pressures without lowering engineering quality',
      },
      {
        formula: '$\\text{Sustainable Tech Filters: } \\text{People-Friendly (Zero exploitation)} \\land \\text{Eco-Friendly (Cyclic materials)}$',
        condition: 'Evaluates full cradle-to-cradle product lifecycle',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating existing unethical tech practices vs value-aligned engineering',
        method: 'List common workplace malpractice (planned obsolescence, dark UI patterns, toxic effluents) and redesign using people/eco filters.',
      },
      {
        pattern: 'Criteria for holistic engineering technology & management',
        method: 'Score a system across low energy consumption, renewability, repairability, fair worker wages, and transparent user empowerment.',
      },
    ],
    workedExample: {
      title: 'Redesigning a Smartphone Feature Under Ethical Competence Filters',
      given: [
        'Product team weighs glue-sealed unrepairable batteries + addictive infinite notification loops vs modular batteries + calm usage dashboards.',
        'Evaluate using UHV holistic tech criteria.',
      ],
      steps: [
        'Audit Option A (Glued + Dark Patterns): Violates People-Friendly criteria (manipulates user attention) and Eco-Friendly criteria (creates early e-waste).',
        'Audit Option B (Modular + Calm UI): Respects user time/clarity (People-Friendly) and extends hardware lifespan cleanly (Eco-Friendly).',
        'Decision: Engineer modular screw fasteners + clear repair manuals alongside transparent battery-health telemetry.',
      ],
      answer: '$\\boxed{\\text{Modular repairable design + honest non-manipulative UX demonstrates full professional ethics}}$',
    },
    commonMistakes: [
      {
        slip: 'Describing professional ethics solely as polite emails or office dress codes.',
        correction: 'Focus squarely on engineering accountability, anti-corruption courage, eco-cyclic hardware/software choices, and refusing harmful shortcuts.',
      },
    ],
    examAnswerSkeleton: [
      'Define competence in professional ethics as union of technical capability and holistic Right Understanding.',
      'List 4 real ethical dilemmas engineers face (safety testing shortcuts, planned obsolescence, deceptive UI, toxic waste).',
      'State clear People-Friendly and Eco-Friendly design criteria for modern technology.',
      'Contrast sincere holistic practice against superficial PR "greenwashing".',
    ],
    checkYourself: [
      {
        q: 'Why is an ethically sound engineer still powerless without technical mastery?',
        a: 'Good intentions alone cannot keep bridges standing or encrypt private databases safely—both ethics and technical skill are indispensable.',
      },
      {
        q: 'Give one holistic management goal replacing cutthroat employee competition.',
        a: 'Shared mentorship, safe working hours, and recognition anchored in collaborative product quality.',
      },
    ],
    beyondSyllabus: {
      label: 'Beyond syllabus: Holistic Ethics & Responsible AI Design',
      summary:
        'Applying people-friendly and eco-friendly criteria directly to modern AI requires bias-tested training datasets, strict consent-first data privacy, low-power quantized models reducing cooling water/e-waste, and keeping human engineering oversight ahead of autonomous speed.',
    },
  },

  'uhv:4:4': {
    intuition:
      'Think about transforming a dusty campus courtyard into a green botanical space: no committee decree alone sweeps the floor unless individual students stop littering, and single students also need shared compost bins and gardening tools! Real societal transition advances symmetrically on two rails: inner personal awakening through self-exploration paired with practical institutional reforms across education, engineering design, and civic governance.',
    definition:
      'The transition toward Universal Human Order requires synchronized transformation across two complementary tracks: personal clarity at the individual level and participatory system redesign at the societal level.',
    keyResults: [
      {
        formula: '$\\text{Transition} = \\text{Track 1: Individual (Value Awareness} \\to \\text{Living)} + \\text{Track 2: Society (People-Eco Systems)}$',
        condition: 'Neither inner preaching alone nor bureaucratic rules alone achieves lasting harmony',
      },
    ],
    derivation: [
      'Individual Level Step 1: Begin sincere Self-Exploration verifying personal aspirations against Natural Acceptance.',
      'Individual Level Step 2: Develop courage and skill (*Swatantrata*) to practice honest living at home and college rather than waiting for society to go first.',
      'Individual Level Step 3: Adopt socially beneficial and ecologically restorative design practices within engineering workflows.',
      'Society Level Step 1: Integrate value-based curriculum alongside technical labs across schools and universities.',
      'Society Level Step 2: Build grassroots self-reliant local models (organic cycles, ethical startups, transparent village-to-city councils) demonstrating feasibility clearly.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Two-level transition blueprint question (always 10-mark favourite)',
        method: 'Present Track 1 (Individual awareness, fearless integrity, ethical work) and Track 2 (Value education, participatory institutions, cyclic production) side by side.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Writing only "I should meditate and be honest" while omitting societal systems, OR only blaming "corrupt government" while skipping individual duty.',
        correction: 'Balance BOTH tracks cleanly: individual consciousness transformation + concrete educational/institutional programs.',
      },
    ],
    examAnswerSkeleton: [
      'Explain why present consumerist/exploitative habits demand deliberate transition rather than passive optimism.',
      'Detail Individual-level steps: Self-exploration -> Courage in behaviour -> Ethical production work.',
      'Detail Societal-level steps: Value education spread -> Decentralized local fair systems -> Universal Human Order.',
      'Conclude with how student engineers act as catalysts inside both tracks.',
    ],
    checkYourself: [
      {
        q: 'Why can waiting for "everyone else to change first" never start societal reform?',
        a: 'Every collective system consists of individuals; each person initiating honest living demonstrates practical proof that inspires wider participation.',
      },
      {
        q: 'What role do small campus/village eco-models play in Track 2?',
        a: 'They turn abstract ethical theory into tangible proof-of-concept benchmarks other communities can replicate.',
      },
    ],
  },
};
