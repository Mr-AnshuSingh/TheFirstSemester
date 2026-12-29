import { TopicDepth } from '@/types/syllabus';

export const BEEE_UNIT4_DEPTH: Record<string, TopicDepth> = {
  'beee:4:0': {
    intuition:
      'Humans count naturally in base-10 because of ten fingers; digital silicon switches snap cleanly only between OFF (`0`) and ON (`1`), locking computers to Binary base-2! Because long binary strings like `100111001010` blur human eyes, engineers pack bits cleanly into groups of $3$ for **Octal** (base-8) and groups of $4$ for **Hexadecimal** (base-16, $0–9$ plus $A–F$).',
    definition:
      'Positional number systems represent quantities via weighted powers $\\sum d_i b^i$ across Binary ($b=2$), Octal ($b=8$), Decimal ($b=10$), and Hexadecimal ($b=16$), supporting direct grouped base-2 conversions and binary carry arithmetic.',
    keyResults: [
      {
        formula: '$$N_b = \\sum_{i=-m}^{n-1} d_i b^i; \\qquad 1_2 + 1_2 = 10_2\\ (\\text{sum }0, \\text{ carry }1); \\qquad 1_2 + 1_2 + 1_2 = 11_2$$',
        condition: 'Convert Decimal integer by repeated divide-by-$b$ (read remainders bottom-up); convert fractional tail by repeated multiply-by-$b$ (read carries top-down).',
        units: 'Radix bases $2, 8, 10, 16$',
      },
    ],
    derivation: [
      'Polynomial expansion writes e.g. $101.1_2 = 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 + 1\\cdot 2^{-1} = 5.5_{10}$.',
      'Because $8 = 2^3$ and $16 = 2^4$, translating directly between Binary $\\leftrightarrow$ Octal or Hex requires zero decimal intermediate: pad integer bits leftward and fractional bits rightward cleanly in triples (Octal) or nibbles of 4 (Hex).',
      'Binary addition carries $1$ whenever column sum hits $2_{10} = 10_2$, supporting hardware Half/Full Adder gates and $2$’s complement subtraction.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mixed integer + fractional decimal-to-binary/hex conversion',
        method: 'Split cleanly at the radix point: divide integer by base bottom-up; multiply fraction by base top-down!',
      },
      {
        pattern: 'Fast Hex $\\leftrightarrow$ Binary $\\leftrightarrow$ Octal shortcut',
        method: 'Expand every Hex digit directly to its 4-bit nibble ($A=1010, F=1111$), then regroup by 3s outward from the radix point for Octal!',
      },
    ],
    workedExample: {
      title: 'Full cross-base conversion of 156.625_10 and binary addition verification',
      given: [
        'Mixed decimal quantity $N_{10} = 156.625_{10}$',
        'Two 5-bit unsigned binary numbers $A = 10111_2$ and $B = 11011_2$',
      ],
      steps: [
        'Integer $156 \\div 2$: $156 = 128 + 16 + 8 + 4 \\implies 10011100_2$; Fraction $0.625 \\times 2 = 1.25$ ($1$), $0.25 \\times 2 = 0.50$ ($0$), $0.50 \\times 2 = 1.00$ ($1$) $\\implies .101_2$. Thus $N_2 = 10011100.101_2$.',
        'Group binary by $3$ outward from dot (`010 011 100 . 101`) $\\implies \\mathbf{234.5_8}$.',
        'Group binary by $4$ outward from dot (`1001 1100 . 1010`) $\\implies \\mathbf{9C.A_{16}}$ (note padding trailing zero `.101` $\\to$ `.1010` = $A = 10$).',
        'Binary sum $10111_2 (23) + 11011_2 (27)$: LSB to MSB gives `0`, carry `1` $\\to$ `1`, carry `1` $\\to$ `0`, carry `1` $\\to$ `0`, carry `1` $\\to$ `1`, final carry `1` $\\implies \\mathbf{110010_2}$ ($32+16+2 = 50_{10}$!).',
      ],
      answer: '$156.625_{10} = 10011100.101_2 = 234.5_8 = 9C.A_{16}$; $10111_2 + 11011_2 = 110010_2$ ($50_{10}$).',
    },
    commonMistakes: [
      {
        slip: 'Padding fractional bits on the *left* (`0.101` $\\to$ `0.0101 = 5`) instead of the *right* (`0.1010 = A`) when converting to Hex.',
        correction: 'Integers pad leading zeros on the **LEFT**; fractional digits past the radix point ALWAYS pad trailing zeros on the **RIGHT**!',
      },
      {
        slip: 'Reading divide-by-2 remainders top-to-bottom instead of bottom-to-top.',
        correction: 'First remainder is Least Significant Bit (LSB); final quotient remainder becomes Most Significant Bit (MSB).',
      },
    ],
    examAnswerSkeleton: [
      'List bases $2, 8, 10, 16$ with digit sets and weighted polynomial form.',
      'Demonstrate divide/multiply conversion method plus $3$-bit Octal / $4$-bit Hex grouping.',
      'Show binary addition table and 1’s/2’s complement subtraction verification.',
    ],
    checkYourself: [
      {
        q: 'How many distinct integer values fit inside one 8-bit unsigned byte (`FF_16`)?',
        a: '$2^8 = 256$ values running from $0$ (`00000000`) through $255$ (`11111111`).',
      },
      {
        q: 'What is $1111_2 + 0001_2$ in binary?',
        a: '$10000_2$ ($15 + 1 = 16_{10}$, cascading carry across all 4 bits).',
      },
    ],
  },

  'beee:4:1': {
    intuition:
      'Every complex processor executing billions of operations reduces cleanly down to just three primitive decisions (**AND** requires both true, **OR** needs at least one true, **NOT** flips opposite) plus derived comparison gates (**XOR** checks disagreement!). Even better: **NAND** and **NOR** earn the title **Universal Gates** because tying their inputs or chaining two copies reproduces NOT, AND, OR, XOR—allowing chip makers to tile one cheap cell across entire silicon wafers!',
    definition:
      'Logic gates implement Boolean truth functions over binary inputs ($0$/$1$): Basic (**AND, OR, NOT**), Universal (**NAND, NOR**), and Exclusive (**XOR, XNOR**).',
    keyResults: [
      {
        formula: '$$Y_{\\text{NAND}} = \\overline{A\\cdot B}, \\qquad Y_{\\text{NOR}} = \\overline{A + B}, \\qquad Y_{\\text{XOR}} = A\\oplus B = A\\overline{B} + \\overline{A}B$$',
        condition: 'NAND/NOR single-gate **NOT**: tie inputs together ($\\overline{A\\cdot A} = \\overline{A}$); NAND gives AND in 2 gates, OR in 3 gates; NOR gives OR in 2, AND in 3.',
        units: 'TTL logic levels ($0\\text{ V}, +5\\text{ V}$)',
      },
    ],
    derivation: [
      'NAND acts as universal building block: **NOT** $= \\overline{A\\cdot A}$ ($1$ gate); **AND** $= \\overline{\\overline{A\\cdot B}}$ ($2$ gates: NAND followed by NAND-NOT); **OR** $= \\overline{\\overline{A}\\cdot\\overline{B}} = A + B$ ($3$ gates by De Morgan!).',
      'Dual symmetry builds everything cleanly from NOR: **NOT** $= \\overline{A+A}$ ($1$ gate); **OR** $= \\overline{\\overline{A+B}}$ ($2$ gates); **AND** $= \\overline{\\overline{A} + \\overline{B}} = A\\cdot B$ ($3$ gates).',
      'XOR needs $4$ 2-input NAND gates ($\\overline{A\\cdot\\overline{AB}} \\cdot \\overline{B\\cdot\\overline{AB}}$), acting as programmable controlled inverter ($A\\oplus 1 = \\overline{A}$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Synthesizing $Y = AB + C$ or $Y = (A+B)(C+D)$ purely using NAND or NOR gates',
        method: 'NAND-only excels directly on **Sum-of-Products** ($AB + CD$ needs just $3$ NANDs via double negation!); NOR-only excels directly on **Product-of-Sums** ($(A+B)(C+D)$ needs $3$ NORs!).',
      },
    ],
    workedExample: {
      title: 'Implementing OR and XOR solely using minimal 2-input NAND gates',
      given: [
        'Boolean target functions $F_1 = A + B$ (OR) and $F_2 = A \\oplus B$ (XOR)',
        'Constraint: only 2-input IC 7400 NAND gates permitted',
      ],
      steps: [
        'For **OR ($A+B$)**: double-negate via De Morgan: $A + B = \\overline{\\overline{A + B}} = \\overline{\\overline{A}\\cdot\\overline{B}}$. Feed $A$ into NAND-1 ($\\overline{A}$), $B$ into NAND-2 ($\\overline{B}$), combine outputs into NAND-3 $\\implies 3$ NAND gates total.',
        'For **XOR ($A\\overline{B} + \\overline{A}B$)**: let $T = \\overline{A\\cdot B}$ (NAND-1). Feed $(A, T)$ to NAND-2 $\\to \\overline{A\\overline{AB}} = \\overline{A} + AB = \\overline{A} + B$? Wait check cleanly: $\\overline{A\\cdot\\overline{AB}} = \\overline{A} + AB$, wait De Morgan: $\\overline{A\\cdot\\overline{A\\cdot B}} = \\overline{A\\cdot(\\overline{A}+\\overline{B})} = \\overline{A\\overline{B}}$. Feed $(B, T)$ to NAND-3 $\\to \\overline{\\overline{A}B}$.',
        'Combine NAND-2 and NAND-3 in NAND-4: $\\overline{\\overline{A\\overline{B}} \\cdot \\overline{\\overline{A}B}} = A\\overline{B} + \\overline{A}B = A\\oplus B$ ($4$ NAND gates total!).',
      ],
      answer: 'OR takes $3$ NAND gates ($\\overline{\\overline{A}\\cdot\\overline{B}}$); XOR takes $4$ NAND gates via intermediate $\\overline{A\\cdot B}$.',
    },
    commonMistakes: [
      {
        slip: 'Trying to invert a NAND gate by grounding one input instead of tying inputs or tying the spare pin high.',
        correction: 'Grounding one pin of NAND ($\\overline{A\\cdot 0}$) locks output permanently to HIGH (`1`)! To make a NAND act as NOT, tie both pins together OR tie one pin to $+V_{CC}$ (`1`).',
      },
      {
        slip: 'Drawing OR ($+$) and XOR ($\\oplus$) truth tables identical when $A=1, B=1$.',
        correction: 'Inclusive OR outputs `1` for `(1,1)`, whereas **eXclusive-OR** outputs `0` for identical inputs `(0,0)` and `(1,1)`.',
      },
    ],
    examAnswerSkeleton: [
      'Tabulate ANSI symbols, Boolean equations, and truth tables for NOT, AND, OR, NAND, NOR, XOR, XNOR.',
      'Prove **Universality** by showing exact 1/2/3-gate NAND and NOR realizations of NOT, AND, OR.',
      'Note SOP $\\leftrightarrow$ NAND and POS $\\leftrightarrow$ NOR structural correspondence.',
    ],
    checkYourself: [
      {
        q: 'Which single 2-input gate outputs HIGH (`1`) *only* when both inputs match equally (`0,0` or `1,1`)?',
        a: 'XNOR (Equivalence / Coincidence gate): $Y = AB + \\overline{A}\\overline{B}$.',
      },
      {
        q: 'How many 2-input NOR gates does it take to build a 2-input AND gate?',
        a: 'Three NOR gates: invert $A$ ($1$), invert $B$ ($2$), then feed $\\overline{A}, \\overline{B}$ into NOR-$3$ ($\\overline{\\overline{A}+\\overline{B}} = AB$).',
      },
    ],
  },

  'beee:4:2': {
    intuition:
      'Boolean algebra compresses tangled hardware gate webs into tiny sleek chips using strict two-value logic laws! Unlike normal decimal arithmetic, $A + A = A$ and $A + AB = A$ (redundancy dissolves!), while De Morgan’s dual rules **break the bar and swap the operator**—turning any AND-OR circuit straight into clean NAND/NOR silicon without altering truth behavior.',
    definition:
      'Boolean algebra simplifies binary logic expressions via identity, absorption, consensus, and De Morgan’s dual laws ($\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$, $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$) to cut gate counts and delay.',
    keyResults: [
      {
        formula: '$$\\overline{A\\cdot B} = \\overline{A} + \\overline{B}, \\qquad \\overline{A + B} = \\overline{A}\\cdot\\overline{B} \\quad (\\text{De Morgan’s Theorems})$$',
        condition: 'Also core reduction shortcuts: Absorption $A + AB = A$; Redundancy $A + \\overline{A}B = A + B$; Consensus $AB + \\overline{A}C + BC = AB + \\overline{A}C$.',
        units: 'Valid on binary set $\\{0, 1\\}$',
      },
    ],
    derivation: [
      'Check distributive vs real algebra quirk: Boolean logic ALSO distributes $+$ over $\\cdot$, meaning $(A + B)(A + C) = A + BC$ directly!',
      'Proof of Absorption: $A + AB = A(1 + B) = A \\cdot 1 = A$.',
      'Proof of Redundancy: $A + \\overline{A}B = (A + \\overline{A})(A + B) = 1\\cdot(A + B) = A + B$.',
      'De Morgan equivalence verified exhaustively across all $4$ input combinations $(00, 01, 10, 11)$ proves active-low inverted OR equals NAND bubble logic and active-low inverted AND equals NOR.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Algebraic minimization & SOP/POS truth-table reduction',
        method: 'Factor common variables, watch $(X + \\overline{X}) = 1$, eliminate $A + AB \\to A$ and $A + \\overline{A}B \\to A + B$, and check final expression on $2–3$ test rows!',
      },
    ],
    workedExample: {
      title: 'Algebraic simplification of multi-term Boolean logic expression',
      given: [
        'Three-variable combinational expression $Y = \\overline{A}BC + A\\overline{B}\\overline{C} + A\\overline{B}C + AB\\overline{C} + ABC$',
      ],
      steps: [
        'Group last four terms factoring $A$: $A[\\overline{B}(\\overline{C} + C) + B(\\overline{C} + C)] = A[\\overline{B}\\cdot 1 + B\\cdot 1] = A\\cdot 1 = A$.',
        'Substitute simplified group back: $Y = \\overline{A}BC + A$.',
        'Apply Redundancy identity ($X + \\overline{X}Z = X + Z$ with $X=A, Z=BC$): $Y = A + BC$.',
        'Verify at $(A=0, B=1, C=1)$: original $\\overline{A}BC = 1$, simplified $0 + 1\\cdot 1 = 1$ (slashed $5$ 3-input gates down to $1$ AND + $1$ OR!).',
      ],
      answer: 'Expression simplifies from $5$ minterms straight down to minimal $Y = A + BC$.',
    },
    commonMistakes: [
      {
        slip: 'Applying De Morgan across an entire expression bar without flipping AND $\\leftrightarrow$ OR operators underneath.',
        correction: 'Every broken bar *must* flip $\\cdot \\leftrightarrow +$ directly beneath that cut; never split $\\overline{A+B}$ into $\\overline{A} + \\overline{B}$!',
      },
      {
        slip: 'Assuming $(A + B)(A + C)$ expands solely to $A + AB + AC + BC$ without absorbing $A(1 + B + C) = A$.',
        correction: 'Distributing OR over AND ($A + BC$) works immediately both ways in Boolean algebra.',
      },
    ],
    examAnswerSkeleton: [
      'State all core Boolean laws cleanly: Null, Identity, Idempotent ($A+A=A$), Complement, Commutative, Associative, Distributive ($A + BC = (A+B)(A+C)$), Absorption.',
      'Prove both De Morgan theorems via truth tables.',
      'Solve one multi-literal algebraic reduction showing gate-count savings.',
    ],
    checkYourself: [
      {
        q: 'Simplify $Y = (A + B)(A + \\overline{B})$ immediately.',
        a: 'By distributive dual, $A + B\\overline{B} = A + 0 = A$ cleanly in one step!',
      },
      {
        q: 'Why can simplifying logic expressions prevent timing glitches besides saving silicon area?',
        a: 'Dropping redundant propagation stages reduces fan-in load and cuts dynamic CMOS switching power consumption.',
      },
    ],
  },

  'beee:4:3': {
    intuition:
      'Line up seven slender LED bars shaped cleanly like a figure-eight (`a`–`g` clockwise from top around the rim plus `g` crossbar) inside one sealed module: tie all seven anodes permanently to $+5\\text{ V}$ (**Common Anode**, pulling individual cathodes LOW `0` lights that bar) or tie all seven cathodes to Ground (**Common Cathode**, pushing individual anodes HIGH `1` lights that bar) so simple 4-bit BCD decoders like IC 7447 spell numerals `0` through `9` instantly!',
    definition:
      'Seven-segment displays arrange $7$ directional LED bars (`a–g`, plus optional `dp`) in Common-Anode (active-LOW) or Common-Cathode (active-HIGH) wiring mapped via a BCD-to-7-segment truth table.',
    keyResults: [
      {
        formula: '$$\\text{Common Cathode: } 1 = \\text{ON},\\ 0 = \\text{OFF}; \\qquad \\text{Common Anode: } 0 = \\text{ON},\\ 1 = \\text{OFF}$$',
        condition: 'Always wire one individual current-limiting resistor ($\\sim 220–330\\ \\Omega$ at $5\\text{ V}$) per segment—sharing one common resistor dims digit `8` noticeably relative to `1`!',
        units: 'Typical segment $V_F \\approx 2.0\\text{ V}$, $I_{\\text{seg}} \\approx 10–15\\text{ mA}$',
      },
    ],
    derivation: [
      'Clockwise segment naming: `a` (top), `b` (upper right), `c` (lower right), `d` (bottom), `e` (lower left), `f` (upper left), `g` (center horizontal).',
      'To display numeral `0`, light outer ring `a,b,c,d,e,f` (`g=0` in CC); to display `1`, light strictly `b,c`; `8` lights all seven segments.',
      'Series current resistor per line calculates cleanly via $R_{\\text{seg}} = (V_{CC} - V_F)/I_{\\text{seg}}$, preventing uneven brightness across varying illuminated segment counts.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Writing active-HIGH vs active-LOW 7-bit segment codes (`a b c d e f g`)',
        method: 'Verify segment map carefully (`1` lights CC, `0` lights CA — bitwise complement of CC!) for digits `0–9` and Hex `A–F`.',
      },
      {
        pattern: 'Sizing segment limiting resistor & total display current budget',
        method: 'Compute $R = (V_{\\text{supply}} - V_{F,\\text{LED}}) / I_{\\text{seg}}$ and multiply $I_{\\text{seg}}$ by max $7$ active segments (`8`) for supply budget.',
      },
    ],
    workedExample: {
      title: 'Common-Cathode/Anode truth codes for digit 5 and limiting resistor sizing',
      given: [
        'Standard red 7-segment display ($V_F = 2.0\\text{ V}$, target segment current $I_{\\text{seg}} = 10\\text{ mA}$)',
        'Driven by $+5.0\\text{ V}$ logic buffer (`V_out(high) = 5.0 V`, ignore tiny drop)',
      ],
      steps: [
        'Segment resistor per bar: $R = (V_{CC} - V_F) / I_{\\text{seg}} = (5.0 - 2.0) / 0.010 = 3.0 / 0.010 = 300\\ \\Omega$ (choose standard $330\\ \\Omega$ giving $9.1\\text{ mA}$).',
        'Digit `5` requires bars `a, f, g, c, d` illuminated while `b, e` stay dark.',
        '**Common Cathode** (`1` = ON, order `a b c d e f g`): `1 0 1 1 0 1 1` (five segments $\\implies 50\\text{ mA}$ total).',
        '**Common Anode** (`0` = ON, exact bitwise inverse): `0 1 0 0 1 0 0` (driven cleanly by IC 7447 active-LOW sinks!).',
      ],
      answer: 'Use $330\\ \\Omega$ per segment; digit `5` code (`a..g`) is `1011011` (CC) or `0100100` (CA).',
    },
    commonMistakes: [
      {
        slip: 'Wiring one single shared resistor on the common pin instead of 7 separate segment resistors.',
        correction: 'With one shared resistor, displaying `1` (2 segments) feeds much brighter current per bar than displaying `8` (7 parallel bars splitting current)!',
      },
      {
        slip: 'Driving a Common-Anode module directly from a Common-Cathode decoder like IC 7448 without inverting.',
        correction: 'Every digit illuminates completely upside-down (missing bars instead of digits)—match IC 7447 to Common-Anode and IC 7448 to Common-Cathode!',
      },
    ],
    examAnswerSkeleton: [
      'Draw $a–g$ segment geometry diagram and both Common-Anode vs Common-Cathode LED schematics.',
      'Write full BCD truth table for digits `0–9` (`abcdefg`).',
      'Show resistor protection rule ($R = (V_{CC} - V_F)/I$) and LED vs LCD power contrast.',
    ],
    checkYourself: [
      {
        q: 'Which standard digit uses *only* two illuminated bars vs all seven illuminated bars?',
        a: 'Digit `1` illuminates solely `b, c` (2 bars), whereas digit `8` lights all seven `a–g`.',
      },
      {
        q: 'How can one microcontroller drive four separate 7-segment digits using 11 pins instead of 28 pins?',
        a: 'Time-division **multiplexing**: share `a–g` lines across all four modules while flashing each common cathode on rapidly $> 60\\text{ Hz}$.',
      },
    ],
  },

  'beee:4:4': {
    intuition:
      'Think of microelectronics shrinking entire room-sized tube circuits onto thumbnail-thin silicon dies! Analog/Linear ICs (Op-Amp 741, Timer 555, Regulator 7805) glide smoothly across continuous voltages, whereas Digital ICs snap crisp binary levels through progressive integration scales—scaling up from single SSI gates ($< 10$ gates) straight through MSI counters, LSI controllers, and modern billion-transistor VLSI processors.',
    definition:
      'Integrated Circuits (ICs) monolithically fabricate transistors, diodes, and resistors on single semiconductor wafers, categorized into **Digital** vs **Analog/Linear** families and **SSI–ULSI** integration densities.',
    keyResults: [
      {
        formula: '$$\\text{SSI } (<10\\text{ gates}), \\quad \\text{MSI } (10–100), \\quad \\text{LSI } (10^2–10^4), \\quad \\text{VLSI } (10^4–10^6+), \\quad \\text{ULSI/GSI } (>10^6–10^9)$$',
        condition: 'Moore’s empirical scaling doubles chip transistor density roughly every $18–24$ months via photolithographic feature shrinking.',
        units: 'Gate/transistor count per monolithic die',
      },
    ],
    derivation: [
      'Monolithic fabrication grows ultra-pure Silicon boules, slices wafers, and applies stacked photolithography, oxide masking, ion doping diffusion, and aluminum/copper metallization.',
      'Comparing IC families: **TTL** ($5\\text{ V}$ BJT switching, faster low noise vs higher static power) against **CMOS** (complementary MOSFET pairs burning zero static DC power, wide $3–15\\text{ V}/1.8\\text{ V}$ range, dominating microprocessors).',
      'Analog hallmark **IC 741** Op-Amp offers ideal differential voltage amplification ($A_{\\text{OL}} \\sim 10^5$), whereas **IC 555** timer generates monostable one-shots and astable square clocks using internal comparators + RS flip-flop.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Classifying familiar ICs by domain & integration density',
        method: '7400/7408 gates = SSI Digital; 7447 decoder/7490 counter = MSI Digital; 8085 MPU = LSI; Pentium/ARM SoC = VLSI/ULSI; LM741/555/7805 = Linear/Analog.',
      },
    ],
    workedExample: {
      title: 'Computing oscillation frequency of an IC 555 Astable clock circuit',
      given: [
        'Classic analog-digital hybrid **IC 555** wired in Astable multivibrator mode',
        'Timing resistors $R_A = 4.0\\text{ k}\\Omega$, $R_B = 3.0\\text{ k}\\Omega$, capacitor $C = 10\\ \\mu\\text{F}$ ($10^{-5}\\text{ F}$)',
      ],
      steps: [
        'Astable period formula: $T = 0.693(R_A + 2 R_B) C = 0.693(4000 + 6000) \\times 10^{-5} = 0.693 \\times 10^4 \\times 10^{-5} = 0.0693\\text{ s}$.',
        'Clock frequency: $f = 1 / T = 1.44 / [(R_A + 2 R_B)C] = 1.443 / 0.10 \\approx 14.43\\text{ Hz}$.',
        'Output HIGH duty cycle: $D = (R_A + R_B)/(R_A + 2 R_B) = 7.0 / 10.0 = 70.0\\%$.',
      ],
      answer: 'IC 555 outputs a steady $14.43\\text{ Hz}$ clock wave at $70.0\\%$ duty cycle.',
    },
    commonMistakes: [
      {
        slip: 'Saying *huge inductors* and *large electrolytic capacitors* easily fabricate monolithically inside silicon ICs.',
        correction: 'Inductors and large-microfarad capacitors consume immense die area and remain mounted *externally* on the PCB around the silicon IC.',
      },
      {
        slip: 'Mixing up TTL ($74\\text{xx}$) vs CMOS ($40\\text{xx} / 74\\text{HCxx}$) supply tolerance and floating input rules.',
        correction: 'Leaving unused CMOS inputs floating invites destructive static charge and mid-rail oscillation overheating—always tie unused pins to $V_{DD}$ or GND!',
      },
    ],
    examAnswerSkeleton: [
      'Compare **Discrete Circuits** vs **Integrated Circuits** (size, reliability, speed, power, thermal matching, non-repairability).',
      'Tabulate SSI, MSI, LSI, VLSI, ULSI with concrete IC numbers and gate counts.',
      'Contrast Digital (7400 logic, 8085) vs Analog (741 Op-Amp, 555 Timer, 7805 Regulator) and TTL vs CMOS.',
    ],
    checkYourself: [
      {
        q: 'Why can transistors packed tightly side-by-side on one IC chip outperform matched discrete parts in differential amplifiers?',
        a: 'Identical silicon processing and shared thermal substrate ensure near-exact $V_{BE}$ and thermal drift tracking across pairs.',
      },
      {
        q: 'Which integration scale describes a modern multi-billion-transistor laptop processor?',
        a: 'ULSI / GSI (Ultra/Giga-Scale Integration), packing billions of nanometer CMOS FETs onto one die.',
      },
    ],
  },

  'beee:4:5': {
    intuition:
      'Rectified and filtered transformer DC still dips whenever AC wall power sags or motors turn on. Drop in a three-legged linear regulator IC like **7805** ($+5\\text{ V}$) or **7912** ($-12\\text{ V}$): picture an automatic throttle valve that sheds whatever extra input volts sit above the fixed rail ($V_{\\text{in}} - V_{\\text{out}}$) as heat while holding output rock solid within millivolts! Watch the twin code rule: **78xx = Positive**, **79xx = Negative**, and their last two digits name exact output voltage.',
    definition:
      'Linear monolithic 3-terminal voltage regulators **78xx** (positive fixed output) and **79xx** (negative fixed output) clamp ripple and load swings stably to exact preset rails provided input exceeds dropout headroom ($\\approx 2\\text{ V}$).',
    keyResults: [
      {
        formula: '$$V_{\\text{out}}(\\text{7805}) = +5.0\\text{ V}, \\qquad V_{\\text{out}}(\\text{7912}) = -12.0\\text{ V}, \\qquad |V_{\\text{in}}| \\ge |V_{\\text{out}}| + 2.0\\text{ V}, \\qquad P_{\\text{diss}} = |V_{\\text{in}} - V_{\\text{out}}| I_L$$',
        condition: '78xx pinout (`1: IN, 2: GND, 3: OUT`) differs sharply from **79xx pinout (`1: GND, 2: IN, 3: OUT`)**! Bypass caps ($0.33\\ \\mu\\text{F}$ input, $0.1\\ \\mu\\text{F}$ output) stop high-frequency oscillation.',
        units: 'Volts ($\\text{V}$); Power dissipation in Watts ($\\text{W}$); up to $1.0–1.5\\text{ A}$ rated',
      },
    ],
    derivation: [
      'Inside 7805/7912, an internal temperature-compensated bandgap reference ($\\sim 1.25\\text{ V}$) drives an error op-amp steering a series pass transistor.',
      'Whenever load draws extra current and dips output microvolts, feedback immediately increases series pass base drive, restoring $V_{\\text{out}}$ dynamically while short-circuit thermal shutdown protects silicon.',
      'Total chip heat equals $(V_{\\text{in}} - V_{\\text{out}}) I_L$: keeping $V_{\\text{in}}$ needlessly huge (say $24\\text{ V}$ feeding $+5\\text{ V}$) ruins efficiency ($5/24 \\approx 21\\%$) and burns out the package unless bolted onto a heatsink.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Checking minimum input dropout headroom, heat dissipation $P_D$, and regulator efficiency',
        method: 'Verify $|V_{\\text{in}}| \\ge |V_{\\text{out}}| + 2\\text{ V}$ (note peak minus ripple trough must stay above $7.0\\text{ V}$ for 7805!), compute $P_D = |V_{\\text{in}} - V_{\\text{out}}|I_L$, and $\\eta = V_{\\text{out}}/V_{\\text{in}}$.',
      },
    ],
    workedExample: {
      title: 'Regulator thermal dissipation and minimum input check for 7805 and 7912 rails',
      given: [
        'Positive rail: **IC 7805** fed by filtered $V_{\\text{in}} = +9.0\\text{ V}$ delivering $I_L = 400\\text{ mA}$ to TTL logic',
        'Negative rail: **IC 7912** fed from center-tap rectifier ($V_{\\text{in}} = -16.0\\text{ V}$) delivering $I_L = 250\\text{ mA}$ to op-amps',
      ],
      steps: [
        'Check 7805 dropout: $+9.0\\text{ V} \\ge 5.0 + 2.0 = 7.0\\text{ V}$ $\\implies$ clean regulation! Voltage drop $V_{\\text{drop}} = 9.0 - 5.0 = 4.0\\text{ V}$.',
        '7805 dissipated heat: $P_{7805} = 4.0\\text{ V} \\times 0.40\\text{ A} = 1.60\\text{ W}$ (efficiency $\\eta = 5.0/9.0 = 55.6\\%$).',
        'Check 7912 dropout: $|-16.0\\text{ V}| \\ge 12.0 + 2.0 = 14.0\\text{ V}$ $\\implies$ clean $-12.0\\text{ V}$! Heat $P_{7912} = | -16 - (-12) | \\times 0.25 = 4.0 \\times 0.25 = 1.00\\text{ W}$ ($\\eta = 12/16 = 75.0\\%$).',
      ],
      answer: '7805 burns $1.60\\text{ W}$ at $55.6\\%$ eff; 7912 burns $1.00\\text{ W}$ at $75.0\\%$ eff—both safely satisfy $2\\text{ V}$ headroom.',
    },
    commonMistakes: [
      {
        slip: 'Wiring **IC 7912** pins identically to **IC 7805** (`Pin 1 = IN, Pin 2 = GND`).',
        correction: '78xx and 79xx have **DIFFERENT pinouts**! On 7912, Pin 1 is Ground (`GND`), Pin 2 is negative Input (`IN`), and the metal mounting tab connects internally to `IN` rather than `GND`!',
      },
      {
        slip: 'Feeding $+5.0\\text{ V}$ straight into a 7805 expecting $+5.0\\text{ V}$ output.',
        correction: 'Series pass stage needs $\\sim 2\\text{ V}$ dropout headroom: feeding $5\\text{ V}$ yields a poorly regulated $\\sim 3.3\\text{ V}$ brownout.',
      },
    ],
    examAnswerSkeleton: [
      'Explain **78xx** (+ve) vs **79xx** (-ve) naming rule, exact pinouts, and external decoupling capacitors.',
      'Draw dual $\\pm$ power supply combining Center-Tap Bridge + Filter + 7812/7912 or 7805 schematic.',
      'Compute dropout constraint ($V_{\\text{in}} \\ge V_{\\text{out}} + 2\\text{ V}$) and power heat $P_D = |V_{\\text{in}} - V_{\\text{out}}|I_L$.',
    ],
    checkYourself: [
      {
        q: 'Why can switching buck regulators reach $> 90\\%$ efficiency where a 7805 dropping $24\\text{ V} \\to 5\\text{ V}$ hits only $20.8\\%$?',
        a: 'Linear 78xx burns all excess voltage directly as continuous heat ($\\Delta V \\cdot I$), whereas switching converters rapidly toggle inductors lossless between full ON and full OFF.',
      },
      {
        q: 'What purpose do the small $0.1\\ \\mu\\text{F}$ ceramic capacitors soldered beside 7805 input/output pins serve?',
        a: 'They bypass fast load transients and keep the high-gain internal error amplifier from breaking into MHz oscillation.',
      },
    ],
  },

  'beee:4:6': {
    intuition:
      'Think of a **Multimeter** as a single dial reporting steady numbers ($\\text{V}, \\Omega, \\text{A}$) averaged over slow fractions of a second—great for checking a DC battery, blind to fast glitches or distorted waveform shapes! A **CRO (Cathode Ray Oscilloscope)** paints time-varying voltage visibly onto a phosphor grid with a razor-sharp electron beam, revealing peak voltage, period, frequency, phase shift, and pulse ringing at a glance.',
    definition:
      'Multimeters measure static RMS voltage, current, and resistance (via PMMC analog or ADC digital readout), whereas a Cathode Ray Oscilloscope (CRO) plots instantaneous $v(t)$ against horizontal timebase to capture amplitude, frequency, and phase.',
    keyResults: [
      {
        formula: '$$V_{\\text{p-p}} = N_y \\times (\\text{Volts/div}), \\qquad T = N_x \\times (\\text{Time/div}), \\qquad f = \\frac{1}{T}, \\qquad \\sin\\phi = \\frac{y_1}{y_2}$$',
        condition: 'Set CRO trigger cleanly and switch AC/DC input coupling properly (AC coupling blocks DC offset cleanly!); Lissajous ratio $f_y/f_x = \\text{horizontal loops} / \\text{vertical loops}$.',
        units: '$V$ in Volts; $T$ in $\\text{s}/\\text{ms}/\\mu\\text{s}$; $f$ in $\\text{Hz}/\\text{kHz}$',
      },
    ],
    derivation: [
      'A CRT electron gun accelerates electrons through focusing anodes past vertical deflection plates driven by amplified $v_{\\text{in}}(t)$ and horizontal plates swept linearly right by an internal sawtooth ramp.',
      'Calibration graticule counts vertical divisions peak-to-peak ($N_y$) multiplied by vertical attenuator knob (`Volts/div`) to get $V_{pp}$, and horizontal cycle divisions ($N_x$) multiplied by sweep (`Time/div`) to get period $T = 1/f$.',
      'Switching sweep off into **X–Y mode** drives two sinusoids onto $X$ and $Y$ plates simultaneously, displaying stationary **Lissajous** ellipses where Y-intercept ($\\pm y_1$) over max height ($\\pm y_2$) gives phase shift $\\phi = \\sin^{-1}(y_1/y_2)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Reading $V_m, V_{\\text{rms}}, T, f$ from CRO grid division counts',
        method: 'Divide $V_{pp} = N_y(\\text{V/div})$ by $2$ for peak $V_m$ (watch $\\times 10$ probe factor if given!), then $V_{\\text{rms}} = V_m/\\sqrt{2}$ for sines; compute $f = 1 / [N_x(\\text{Time/div})]$.',
      },
      {
        pattern: 'Lissajous frequency ratio and phase angle extraction',
        method: 'Draw horizontal and vertical tangent lines touching an X–Y Lissajous figure: $f_y/f_x = (\\text{horizontal tangents}) / (\\text{vertical tangents})$; for $1:1$ ellipse, $\\phi = \\sin^{-1}(y_1/y_2)$.',
      },
    ],
    workedExample: {
      title: 'Extracting peak, RMS voltage, and frequency from CRO graticule divisions',
      given: [
        'CRO vertical gain set to $2.0\\text{ V/div}$; timebase sweep set to $0.50\\text{ ms/div}$ ($\\times 1$ probe)',
        'Displayed pure sinusoid spans $6.0\\text{ divisions}$ peak-to-peak vertically and $4.0\\text{ divisions}$ horizontally for one complete cycle',
      ],
      steps: [
        'Peak-to-peak voltage: $V_{\\text{p-p}} = 6.0\\text{ div} \\times 2.0\\text{ V/div} = 12.0\\text{ V}$.',
        'Amplitude peak & RMS value: $V_m = V_{\\text{p-p}} / 2 = 6.0\\text{ V}$; $V_{\\text{rms}} = 6.0 / \\sqrt{2} \\approx 4.243\\text{ V}$.',
        'Waveform period: $T = 4.0\\text{ div} \\times 0.50\\text{ ms/div} = 2.00\\text{ ms} = 2.0 \\times 10^{-3}\\text{ s}$.',
        'Signal frequency: $f = 1 / T = 1 / (2.0 \\times 10^{-3}) = 500\\text{ Hz}$.',
      ],
      answer: '$V_{\\text{p-p}} = 12.0\\text{ V}$, $V_m = 6.0\\text{ V}$, $V_{\\text{rms}} \\approx 4.24\\text{ V}$, $T = 2.0\\text{ ms}$, $f = 500\\text{ Hz}$.',
    },
    commonMistakes: [
      {
        slip: 'Leaving the CRO channel switch on **AC coupling** while measuring a DC battery or CMOS step DC offset.',
        correction: 'AC coupling inserts an internal series blocking capacitor that strips the DC level down to zero—switch to **DC coupling** to measure true total signals.',
      },
      {
        slip: 'Attempting ohmmeter resistance checks with circuit power still switched ON.',
        correction: 'Ohms measurements inject known internal test current—live circuit voltages ruin the reading and can blow internal fuses/DMM circuitry.',
      },
    ],
    examAnswerSkeleton: [
      'Compare Analog vs Digital Multimeter operation (series Ammeter, parallel Voltmeter, unpowered Ohmmeter).',
      'Draw CRO block diagram (Vertical Amp, Delay Line, Trigger, Timebase Ramp, Horizontal Amp, CRT Gun + Deflection Plates).',
      'Write CRO $V_{\\text{p-p}}, T, f$ formulas plus X–Y Lissajous phase/frequency measurement.',
    ],
    checkYourself: [
      {
        q: 'Why does a multimeter measure voltage *in parallel* with high input impedance ($\\ge 10\\text{ M}\\Omega$), yet current *in series* with tiny shunt impedance?',
        a: 'Parallel voltmeter must draw near-zero current to avoid loading down the node voltage; series ammeter must drop near-zero volts so circuit current stays undisturbed.',
      },
      {
        q: 'What does a stationary circle ($y_1 = y_2$) in CRO X–Y Lissajous mode signify between two equal-amplitude sine waves?',
        a: 'Equal frequency ($f_y = f_x$) and exact $90^\\circ$ quadrature phase shift ($\\sin\\phi = y_1/y_2 = 1$).',
      },
    ],
  },

  'beee:4:7': {
    intuition:
      'Think of **Sensors** as electronic sense organs noticing temperature, bridge steel flex, magnetic spin, or tank light, while **Transducers** act as faithful translators turning one energy form cleanly into proportional electrical volts or ohms for computers to digest! Active transducers (Thermocouple, Piezo) generate their own micro-power straight from heat or squeeze; Passive ones (RTD, Strain Gauge, LVDT) alter $R, L,$ or $C$ under external excitation.',
    definition:
      'Sensors detect physical measurands while transducers convert non-electrical physical energy (thermal, mechanical, optical) into conditioned electrical signals categorized as **Active/Self-generating** vs **Passive** across $R, L, C$ principles.',
    keyResults: [
      {
        formula: '$$R_T = R_0[1 + \\alpha(T - T_0)] \\ (\\text{RTD}), \\qquad \\text{GF} = \\frac{\\Delta R / R}{\\varepsilon} = 1 + 2\\nu + \\frac{\\Delta\\rho/\\rho}{\\varepsilon} \\ (\\text{Strain})$$',
        condition: 'Linear resistance-temperature coefficient $\\alpha$ ($0.00385\\ /^\\circ\\text{C}$ for Platinum Pt100) vs exponential negative thermistor; strain $\\varepsilon = \\Delta L/L$.',
        units: 'Gauge Factor ($\\text{GF} \\approx 2$ metal foil, $\\sim 100$ semiconductor) dimensionless',
      },
    ],
    derivation: [
      'Differentiating wire resistance $R = \\rho L / A$ under axial strain $\\varepsilon = dL/L$ and Poisson lateral shrink $dr/r = -\\nu\\varepsilon$ gives $dR/R = (1 + 2\\nu)\\varepsilon + d\\rho/\\rho$.',
      'Dividing by strain $\\varepsilon$ derives Gauge Factor $\\text{GF} = 1 + 2\\nu + (\\Delta\\rho/\\rho)/\\varepsilon \\approx 2.0$ for Constantan foil ($\\nu \\approx 0.3$).',
      'Active **Thermocouple** generates Seebeck EMF $E \\propto \\Delta T$ between dissimilar junction metals ($K$-type Chromel–Alumel), whereas passive **LVDT** slides an iron core between two opposing secondary windings yielding phase-reversible AC output linear to millimeter stroke.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Platinum Pt100 RTD temperature calculation & Wheatstone strain bridge $\\Delta R$',
        method: 'Evaluate $\\Delta R = R \\cdot \\text{GF} \\cdot \\varepsilon$ cleanly (watch microstrain $\\mu\\varepsilon = 10^{-6}$!), or solve linear $T = T_0 + (R_T/R_0 - 1)/\\alpha$.',
      },
      {
        pattern: 'Selecting Active vs Passive transducer for a target application',
        method: 'Piezo = fast vibration/knock (fails steady DC!); Thermocouple = blast furnace ($>1000^\\circ\\text{C}$); RTD = precision industrial $-200\\dots+600^\\circ\\text{C}$; LVDT = rugged frictionless position.',
      },
    ],
    workedExample: {
      title: 'Platinum Pt100 RTD resistance and bonded strain-gauge shift',
      given: [
        'Part A: Platinum Pt100 RTD ($R_0 = 100.0\\ \\Omega$ at $0^\\circ\\text{C}$, $\\alpha = 0.00385\\ /^\\circ\\text{C}$) immersed at $T = 100^\\circ\\text{C}$',
        'Part B: Foil strain gauge ($R = 120.0\\ \\Omega$, Gauge Factor $\\text{GF} = 2.0$) under axial bridge strain $\\varepsilon = 500\\ \\mu\\varepsilon = 5.0 \\times 10^{-4}$',
      ],
      steps: [
        'Part A RTD resistance: $R_{100} = R_0[1 + \\alpha\\Delta T] = 100.0[1 + 0.00385 \\times 100] = 100.0(1.385) = 138.5\\ \\Omega$.',
        'Part B fractional resistance shift: $\\Delta R / R = \\text{GF} \\cdot \\varepsilon = 2.0 \\times 5.0 \\times 10^{-4} = 1.0 \\times 10^{-3}$ ($0.10\\%$).',
        'Absolute resistance increase: $\\Delta R = 120.0 \\times 1.0 \\times 10^{-3} = 0.120\\ \\Omega$ ($R\' = 120.12\\ \\Omega$, measured via Wheatstone bridge!).',
      ],
      answer: 'Pt100 reads $138.5\\ \\Omega$ at $100^\\circ\\text{C}$; strain gauge shifts by $+0.120\\ \\Omega$ to $120.12\\ \\Omega$.',
    },
    commonMistakes: [
      {
        slip: 'Saying Thermistors increase resistance cleanly when heated just like metal RTDs.',
        correction: 'Most engineering NTC thermistors are *semiconductor* oxides whose resistance **drops sharply** exponentially as temperature rises (unlike positive linear Platinum RTDs!).',
      },
      {
        slip: 'Using piezoelectric crystals to measure static DC clamp forces.',
        correction: 'Piezo crystal charges leak quickly across external resistance—piezoelectric transducers respond accurately ONLY to dynamic force variations and vibrations.',
      },
    ],
    examAnswerSkeleton: [
      'Distinguish Sensor vs Transducer and **Active** (Thermocouple, Piezo, Photovoltaic) vs **Passive** ($R$: RTD/Strain, $L$: LVDT, $C$: Proximity/Humidity).',
      'Quote $R_T = R_0(1 + \\alpha\\Delta T)$ and Gauge Factor equation alongside LVDT residual/phase operation.',
      'Compare Thermocouple vs RTD vs Thermistor across range, linearity, and sensitivity.',
    ],
    checkYourself: [
      {
        q: 'Why must strain gauges connect inside a Wheatstone bridge (with dummy temperature gauge) rather than an ordinary ohmmeter?',
        a: 'Real strains generate fractional $0.1\\ \\Omega$ shifts easily swamped by room thermal expansion—a bridge isolates tiny $\\Delta R$ millivolts and cancels ambient temperature drift.',
      },
      {
        q: 'Which linear position transducer works with zero sliding brush friction inside harsh hydraulic actuators?',
        a: 'LVDT (Linear Variable Differential Transformer): frictionless movable magnetic core yields infinite mechanical life and high sensitivity.',
      },
    ],
  },

  'beee:4:8': {
    intuition:
      'Power plants generate bulk electricity around $11\\text{–}33\\text{ kV}$ via hydro, thermal, solar, or nuclear turbines, yet pushing hundreds of megawatts across statewide transmission lines at low voltage would burn up transmission cables as incandescent heaters! Transformers step voltage skyward to $132/220/400\\text{ kV}$ (cutting line current $I = P/V$ down proportionally so $I^2R$ copper loss plunges inversely with $V^2$!), before three-stage grid substations step voltage back down cleanly to $415\\text{ V}/230\\text{ V}$ wall sockets.',
    definition:
      'Electric power systems comprise **Generation** ($11–25\\text{ kV}$), high-voltage **Transmission** ($132–765\\text{ kV}$ minimizing $I^2R \\propto 1/V^2$), and primary/secondary **Distribution** down to $415\\text{ V}/230\\text{ V}$ 3-phase 4-wire consumer mains.',
    keyResults: [
      {
        formula: '$$I = \\frac{P}{V\\cos\\phi}, \\qquad P_{\\text{loss}} = I^2 R_{\\text{line}} = \\frac{P^2 R_{\\text{line}}}{V^2\\cos^2\\phi} \\propto \\frac{1}{V^2}$$',
        condition: 'Single-line power transmission principle; raising voltage $k$-times slashes $I^2R$ heat loss AND conductor cross-sectional copper volume by factor **$k^2$**!',
        units: 'Grid voltages in $\\text{kV}$; losses in $\\text{W}$ / $\\text{MW}$',
      },
    ],
    derivation: [
      'Delivering fixed active load power $P$ across voltage $V$ at power factor $\\cos\\phi$ requires current $I = P/(V\\cos\\phi)$ (single-phase) or $P/(\\sqrt{3}V_L\\cos\\phi)$ (3-phase).',
      'Line copper loss equals $P_{\\text{loss}} = I^2 R_{\\text{line}} = \\frac{P^2 R_{\\text{line}}}{V^2\\cos^2\\phi}$.',
      'Multiplying grid voltage $10\\times$ (say $22\\text{ kV} \\to 220\\text{ kV}$) cuts current $10\\times$, slashing resistive heat loss $100\\times$ ($V^2$) or permitting $100\\times$ slimmer wire area at identical loss!',
      'Power flows hierarchically: Generating Station ($11\\text{ kV}$) $\\to$ Step-up Grid ($400\\text{ kV}$) $\\to$ Receiving Sub-transmission ($33\\text{ kV}$) $\\to$ Primary Feeder ($11\\text{ kV}$) $\\to$ Pole Transformer ($\\Delta/Y\\ 11\\text{ kV}/415\\text{ V}$) $\\to$ 3-phase 4-wire Domestic Mains.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Line loss & conductor savings comparison across two voltages',
        method: 'Evaluate exact $P_{\\text{loss}} = I^2 R$ at both voltages and take ratio $(V_1/V_2)^2$, watching 3-phase $3 I^2 R_{\\text{per wire}}$ vs single-phase $2 I^2 R_{\\text{per wire}}$.',
      },
    ],
    workedExample: {
      title: 'Transmission loss reduction stepping voltage up from 400 V to 4000 V',
      given: [
        'Deliver steady active power $P = 40.0\\text{ kW}$ at unity power factor ($\\cos\\phi = 1.0$) over line resistance $R = 0.50\\ \\Omega$',
        'Compare sending at $V_1 = 400\\text{ V}$ vs transformer-stepped $V_2 = 4000\\text{ V}$ ($10\\times$ step-up)',
      ],
      steps: [
        'At $400\\text{ V}$: line current $I_1 = 40000 / 400 = 100.0\\text{ A}$; resistive heating loss $P_{\\text{loss},1} = 100^2 \\times 0.50 = 5000\\text{ W}$ ($12.5\\%$ wasted!).',
        'At $4000\\text{ V}$: line current drops $10\\times$ to $I_2 = 40000 / 4000 = 10.0\\text{ A}$.',
        'Stepped-up line loss: $P_{\\text{loss},2} = 10^2 \\times 0.50 = 50.0\\text{ W}$ ($0.125\\%$ wasted—cut exactly $10^2 = 100\\times$!).',
      ],
      answer: 'Raising voltage $10\\times$ ($400\\text{ V} \\to 4\\text{ kV}$) slashes line current $10\\times$ ($100\\text{ A} \\to 10\\text{ A}$) and crushes copper loss $100\\times$ ($5000\\text{ W} \\to 50\\text{ W}$).',
    },
    commonMistakes: [
      {
        slip: 'Saying higher grid voltage drops $I^2 R$ loss strictly linearly ($10\\times$) instead of quadratically ($100\\times$).',
        correction: 'Doubling voltage halves current, and squaring current in $I^2R$ multiplies power savings fourfold ($1/V^2$)!',
      },
      {
        slip: 'Claiming distribution pole transformers output Star-Primary / Delta-Secondary.',
        correction: 'Distribution transformers strictly wire **$11\\text{ kV}$ Delta primary $\\to$ $415\\text{ V}$ Star grounded secondary**, creating the essential fourth Neutral wire for single-phase $240\\text{ V}$ homes!',
      },
    ],
    examAnswerSkeleton: [
      'Draw Single-Line Diagram from Generation ($11\\text{ kV}$) $\\to$ Grid Transmission ($220/400\\text{ kV}$) $\\to$ Primary Distribution ($11\\text{ kV}$) $\\to$ $\\Delta/Y$ $415/230\\text{ V}$ Consumer.',
      'Prove $P_{\\text{loss}} \\propto 1/(V^2\\cos^2\\phi)$ quantitatively and note insulator height/corona cap on infinite voltage scaling.',
      'Explain why **3-phase 4-wire grounded Star** serves final neighborhoods.',
    ],
    checkYourself: [
      {
        q: 'Why does grid transmission voltage stop escalating arbitrarily at $765\\text{ kV}$ instead of millions of volts?',
        a: 'Air ionization **corona loss**, soaring porcelain insulator tower clearance cost, and transformer insulation thickness outweigh copper savings above $\\sim 765\\text{ kV}$.',
      },
      {
        q: 'Contrast **AC Transmission** vs **HVDC** for very long (> 600 km) bulk corridors.',
        a: 'AC wins short/medium spans via effortless transformer stepping; HVDC beats ultra-long overhead/undersea lines by eliminating AC charging currents, skin effect, and synchronization loss.',
      },
    ],
  },

  'beee:4:9': {
    intuition:
      'Think of electrical protection like tiered circuit bodyguards: a cheap **Fuse** sacrifices its own thin melting alloy link once to save expensive wires; an **MCB (Miniature Circuit Breaker)** snaps cleanly open mechanically on subtle heating (overload) OR milliseconds via magnetic coil kick (short circuit) and flips right back ON after fixing the fault; a heavy **MCCB (Molded Case Circuit Breaker)** handles massive industrial $100–2500\\text{ A}$ loads with adjustable trip dials, while **ELCB/RCCB** detects fatal $< 30\\text{ mA}$ human shock leaks!',
    definition:
      'Electrical protection prevents fires ($>30\\text{ mA}$ shock, arc faults, cable overheating) via **Fuses** (sacrificial Joule melting $I^2 t$), **MCBs** ($\\le 100\\text{ A}$ bimetallic + magnetic toggle), and **MCCBs** (high-current adjustable trip breakers).',
    keyResults: [
      {
        formula: '$$I_{\\text{breaker}} \\ge 1.25 \\times I_{\\text{load}}, \\qquad \\text{Human Let-Go/Lethal threshold: } 10–30\\text{ mA AC}, \\quad V_{\\text{safe touch}} \\le 50\\text{ V}$$',
        condition: 'Fuses/MCBs protect **CABLES & APPLIANCES** against overcurrent (always wired in the **LIVE/PHASE** line, NEVER Neutral!); **RCCB/ELCB** ($30\\text{ mA}$) protects **HUMANS**!',
        units: 'Currents in $\\text{A}/\\text{mA}$; trip times in $\\text{ms}$',
      },
    ],
    derivation: [
      'Electrical hazards trigger electrocution (even $30–50\\text{ mA}$ AC across chest disrupts heartbeat ventricular fibrillation!), thermal burns, and arc flash fires.',
      'MCB **Dual Trip** unites twin mechanisms: a slow **bimetallic strip** heats and bends on sustained $+25\\%$ overload, whereas a **magnetic solenoid plunger** slams contacts open in $< 10\\text{ ms}$ during $10\\times$ dead short circuits.',
      'Fuse melting obeys $I^2 t = k$ (Joule heat integral); choosing $125\\%$ continuous breaker margin prevents nuisance tripping while isolating faults before cable PVC insulation softens ($> 70^\\circ\\text{C}$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Selecting protective Fuse / MCB rating for household or motor loads',
        method: 'Compute normal load $I = P / (V\\cos\\phi)$, multiply by $1.25$ continuous safety margin, and round UP to next standard commercial MCB size (`6A, 10A, 16A, 20A, 25A, 32A, 63A`).',
      },
      {
        pattern: 'Comparing Fuse vs MCB vs MCCB vs RCCB',
        method: 'Highlight breaking capacity (`MCB` $\\sim 10\\text{ kA}$, `MCCB` up to $100\\text{ kA}$), reset convenience, adjustable thermal-magnetic curve (`MCCB`), and earth-leakage mismatch protection (`RCCB`).',
      },
    ],
    workedExample: {
      title: 'Sizing Phase MCB protection for a 3.68 kW single-phase heater circuit',
      given: [
        'Domestic $230\\text{ V}$, $50\\text{ Hz}$ resistive geyser/heater rated at $P = 3.68\\text{ kW}$ ($\\cos\\phi = 1.0$)',
        'Standard commercial MCB ratings available: `10A, 16A, 20A, 25A, 32A`',
      ],
      steps: [
        'Normal operating load current: $I_{\\text{load}} = P / V = 3680\\text{ W} / 230\\text{ V} = 16.0\\text{ A}$.',
        'Apply $1.25\\times$ continuous NEC/IS thermal margin: $I_{\\text{design}} = 1.25 \\times 16.0 = 20.0\\text{ A}$.',
        'Select standard **20 A Type-B/C MCB** wired strictly on the **Live (Phase)** wire downstream of a $30\\text{ mA}$ RCCB and $4\\text{ mm}^2$ copper cable ($> 25\\text{ A}$ rated)!',
      ],
      answer: 'Normal current $16.0\\text{ A} \\implies$ choose **20 A MCB** placed in the Live conductor (never Neutral).',
    },
    commonMistakes: [
      {
        slip: 'Inserting a fuse or single-pole MCB switch inside the **Neutral** wire instead of the **Live/Phase** wire.',
        correction: 'If a neutral fuse blows, the appliance stops running *yet stays hot at full $230\\text{ V}$ live relative to damp floor*, risking fatal shock during inspection!',
      },
      {
        slip: 'Expecting a standard `16 A MCB` to save someone touching a frayed live wire ($\\sim 50\\text{ mA}$ fault through body).',
        correction: 'A tiny $50\\text{ mA}$ lethal human shock looks insignificant beside `16 A`—ONLY a `30 mA` **RCCB** detects Live $\\neq$ Neutral imbalance and trips in $< 40\\text{ ms}$!',
      },
    ],
    examAnswerSkeleton: [
      'List electrical hazards (shock currents $1–100\\text{ mA}$, short-circuit fire, arc flash) and $5$-step safety rules (Lockout/Tagout, insulated mats, dry hands, live probe test, earthing).',
      'Explain Fuse operation ($I^2 t$, HRC cartridge), MCB thermal+magnetic dual trip, and MCCB industrial high breaking capacity.',
      'Explain **RCCB** zero-sequence toroidal imbalance ($30\\text{ mA}$ human protection).',
    ],
    checkYourself: [
      {
        q: 'Why must nobody replace a blown $5\\text{ A}$ fuse with thick copper wire ("bypass jumper")?',
        a: 'Oversized wire refuses to melt under heavy short circuits, letting wall cables catch fire inside conduits!',
      },
      {
        q: 'When does an MCCB become mandatory instead of an ordinary residential MCB?',
        a: 'When loads exceed $\\sim 100\\text{ A}$, fault prospective currents top $10–50\\text{ kA}$, or engineers need adjustable overload/instantaneous trip settings.',
      },
    ],
  },

  'beee:4:10': {
    intuition:
      'Think of **Earthing** as building a super-wide low-resistance emergency slide straight down into damp earth for stray leakage voltage: if live insulation inside a steel washing machine fails and touches the metal cabinet, ungrounded metal turns into a deadly $230\\text{ V}$ trap waiting for human hands! Grounding that metallic shell through a $< 5\\ \\Omega$ earth pit dumps huge fault current immediately down the earth wire, snapping the MCB/fuse open instantaneously!',
    definition:
      'Earthing connects non-current-carrying metallic enclosures (**Equipment Earthing**) and transformer neutrals (**System Earthing**) cleanly to the general earth mass ($R_{\\text{earth}} < 5\\ \\Omega$ domestic, $< 1\\ \\Omega$ substations) for zero dangerous touch voltage.',
    keyResults: [
      {
        formula: '$$I_{\\text{fault}} = \\frac{V_{\\text{phase}}}{R_{\\text{earth}} + R_{\\text{source}}}, \\qquad V_{\\text{touch}} = I_{\\text{fault}} R_{\\text{earth}} \\le 50\\text{ V}, \\qquad R_{\\text{earth}} < 1\\ \\Omega\\ (\\text{substation})\\ /\\ < 5\\ \\Omega\\ (\\text{home})$$',
        condition: 'Methods: **Plate Earthing** ($60\\times 60\\text{ cm}$ Cu/GI buried vertically $>1.5–3\\text{ m}$ in alternating **charcoal + rock salt**), **Pipe Earthing** ($38–40\\text{ mm}$ perforated GI pipe, standard homes), **Rod/Chemical Earthing** (rocky soil).',
        units: 'Earth resistance in $\\Omega$',
      },
    ],
    derivation: [
      'A wet soil bed packed alternately with wood **Charcoal** (retains underground moisture and lowers soil resistivity) and **Common Salt** (supplies free conductive ions) cuts interface contact resistance around buried Cu/GI electrodes.',
      'During a live-to-frame insulation fault, low earth impedance $Z_{\\text{earth}}$ drives massive short fault current $V_{\\text{ph}}/Z_{\\text{total}} \\gg I_{\\text{MCB,trip}}$, forcing protective breakers open within milliseconds.',
      'In **Pipe Earthing**, a top watering funnel pours water down perforated pipes during dry summer months to preserve low soil resistance permanently.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Fault current calculation & role of salt/charcoal layers',
        method: 'Evaluate $I_f = V_{\\text{phase}} / R_{\\text{total}}$ to verify it exceeds breaker magnetic trip current cleanly; explain charcoal = moisture sponge, salt = ionic conductivity.',
      },
      {
        pattern: 'Contrasting Plate, Pipe, and Rod/Strip earthing',
        method: 'Pipe = economical perforated vertical pipe + watering funnel (domestic/small loads); Plate = large $60\\times 60\\text{ cm}$ heavy fault capacity (transformers/substations); Rod/Strip = rocky terrain.',
      },
    ],
    workedExample: {
      title: 'Checking fault clearing speed and touch safety across 2 ohm vs 40 ohm earth pits',
      given: [
        '$230\\text{ V}$ phase insulation fault onto metal dryer body protected by a `16 A` Type-B MCB (requires $\\ge 80\\text{ A}$ for instant magnetic trip)',
        'Compare proper wet **$R_e = 2.0\\ \\Omega$** pit vs neglected dried-out **$R_e = 40.0\\ \\Omega$** pit (neglect line $R$)',
      ],
      steps: [
        'Good $2.0\\ \\Omega$ earthing: fault current $I_f = 230\\text{ V} / 2.0\\ \\Omega = 115.0\\text{ A} > 80\\text{ A} \\implies$ **MCB slams open in $< 10\\text{ ms}$**, keeping fault cleared cleanly!',
        'Dry neglected $40.0\\ \\Omega$ earthing: fault current drops to $I_f = 230\\text{ V} / 40.0\\ \\Omega = 5.75\\text{ A} < 16\\text{ A}$!',
        'With only $5.75\\text{ A}$ flowing, the `16 A MCB` **NEVER TRIPS**, leaving the washing machine cabinet permanently energized near lethal $230\\text{ V}$ (why watering dry pits & adding RCCB saves lives)!',
      ],
      answer: '$2.0\\ \\Omega$ earth yields $115\\text{ A}$ instant trip; dry $40\\ \\Omega$ leaks $5.75\\text{ A}$ silently forever without tripping a 16 A MCB.',
    },
    commonMistakes: [
      {
        slip: 'Confusing **Neutral** (current-carrying power return back to transformer) with **Protective Earth (PE)** (zero-normal-current safety drain).',
        correction: 'Neutral normally carries full appliance load current continuously; Earth wire carries **zero current** during healthy operation and connects ONLY metal chassis safely to ground.',
      },
      {
        slip: 'Never pouring water down dry-season earthing funnels or omitting RCCB backup.',
        correction: 'High dry earth resistance prevents MCB overcurrent trips cleanly unless damp salt/charcoal maintenance and RCCB detection operate together.',
      },
    ],
    examAnswerSkeleton: [
      'Define **Earthing**, differentiate **Equipment Earthing** vs **System/Neutral Earthing**, and quote safe $R_e$ targets ($<1\\ \\Omega, <5\\ \\Omega$).',
      'Draw detailed cross-section of **Pipe Earthing** and **Plate Earthing** labeling pit depth, salt+charcoal beds, watering funnel, GI earth strip, and concrete chamber.',
      'Explain why **Neutral $\\neq$ Earth** and list Megger / Fall-of-Potential Earth Tester verification.',
    ],
    checkYourself: [
      {
        q: 'Why is Copper plate thickness $3.15\\text{ mm}$ ($60\\times 60\\text{ cm}$) used while Galvanized Iron (GI) plate uses $6.30\\text{ mm}$?',
        a: 'Copper conducts better and resists underground soil corrosion longer, whereas thicker GI offsets gradual soil rusting economically.',
      },
      {
        q: 'Why do domestic 3-pin power plugs make the top **Earth pin longer and thicker** than Live and Neutral pins?',
        a: 'Longer length guarantees chassis connects safely to Earth *first* during plug-in and disconnects *last* during pull-out; thicker diameter prevents accidental jamming into Live socket holes.',
      },
    ],
  },
};
