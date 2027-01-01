import {
  barGlyphSvg,
  ExperimentPlateSpec,
  PLATE_BLUE,
  PLATE_GOLD,
  PLATE_INK,
  PLATE_PAPER,
  PLATE_RUST,
  PLATE_TEAL,
} from './types';

function drawOopCards(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  dpr: number,
  cards: Array<{ head: string; body: string; hi?: boolean }>
) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = PLATE_PAPER;
  ctx.fillRect(0, 0, W, H);
  const bw = Math.min(100 * dpr, (W - 28 * dpr) / Math.max(1, cards.length));
  const gap = 8 * dpr;
  const totalW = cards.length * bw + (cards.length - 1) * gap;
  const startX = (W - totalW) / 2;
  const cy = 36 * dpr;
  const bh = H - 72 * dpr;

  cards.forEach((c, i) => {
    const x = startX + i * (bw + gap);
    ctx.fillStyle = c.hi ? 'rgba(214,149,31,0.26)' : 'rgba(237,228,207,0.92)';
    ctx.strokeStyle = c.hi ? PLATE_RUST : PLATE_INK;
    ctx.lineWidth = c.hi ? 2.2 * dpr : 1.5 * dpr;
    ctx.fillRect(x, cy, bw, bh);
    ctx.strokeRect(x, cy, bw, bh);

    ctx.fillStyle = PLATE_INK;
    ctx.font = `700 ${10.5 * dpr}px "IBM Plex Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(c.head, x + bw / 2, cy + 20 * dpr);
    ctx.beginPath();
    ctx.moveTo(x, cy + 30 * dpr);
    ctx.lineTo(x + bw, cy + 30 * dpr);
    ctx.stroke();
    ctx.font = `600 ${11 * dpr}px "IBM Plex Mono", monospace`;
    ctx.fillText(c.body, x + bw / 2, cy + bh / 2 + 12 * dpr);
  });
}

export const PPS_OOP_PLATES: Record<string, ExperimentPlateSpec> = {
  /* LE-11: Classes, Objects & Encapsulation (Bank Account) */
  'pps:4:0': {
    id: 'pps-le11',
    over: 'C++ OOP · LE-11 · CLASS ENCAPSULATION',
    titleHtml: 'Bank Account <em>Class</em>',
    dek: 'SEALING PRIVATE ACCOUNT BALANCE BEHIND PUBLIC DEPOSIT(), WITHDRAW(), AND DISPLAY() GUARDRAILS TO PREVENT CORRUPTED NEGATIVE BALANCES.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="14" y="16" width="36" height="32" rx="4" fill="none" stroke="#26201A" stroke-width="1.6"/><circle cx="32" cy="34" r="7" fill="#D6951F" stroke="#26201A" stroke-width="1.4"/></svg>`,
    bench: {
      sectionTitle: 'ACCESS CONTROL BOUNDARY',
      sectionTag: 'PRIVATE DATA GUARD',
      tabLabel: 'CLASS I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const wAmt = Math.round(p.withdrawAmt ?? 400);
        const bal = 1000 - (wAmt <= 1000 ? wAmt : 0);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="priv" tabindex="0">
            <rect class="hl" x="455" y="92" width="290" height="114" rx="6" fill="rgba(185,80,31,.16)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="600" y="135" text-anchor="middle">private: double balance = ₹${bal}</text>
            <text class="lbl" x="600" y="162" text-anchor="middle">(LOCKED FROM DIRECT WRITE)</text>
          </g>
          <g class="part" data-p="pub" tabindex="0">
            <rect class="hl" x="105" y="92" width="265" height="114" rx="6" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="237" y="135" text-anchor="middle">public: withdraw(₹${wAmt})</text>
            <text class="lbl" x="237" y="162" text-anchor="middle">${wAmt <= 1000 ? 'VALID → ALLOWED' : 'OVERDRAFT → REJECTED!'}</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M370,148 L455,148"/>
        `;
      },
      parts: {
        priv: '<b>private: balance, accNo</b> — C++ default class visibility hides balance from arbitrary main() corruption.',
        pub: '<b>public: deposit(), withdraw()</b> — ATM interface enforcing non-negative and sufficiency invariants.',
      },
      defaultNote: 'Hover class visibility boundary, then test withdrawal amount ₹ against ₹1000 balance below.',
      traceLabel: 'TRACE CALL',
      captionHtml: 'Encapsulation pairs state data cleanly with the validation rules protecting it.',
    },
    model: {
      sectionTitle: 'CLASS BLUEPRINT VS INSTANCE OBJECTS',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="65" y="55" width="330" height="72" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <text class="lbl" x="230" y="96" text-anchor="middle">CLASS (0 BYTES RAM) · BLUEPRINT</text>
        <rect x="65" y="155" width="145" height="68" fill="var(--plate-paper-2)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="137" y="194" text-anchor="middle">acct1 (RAM)</text>
        <rect x="250" y="155" width="145" height="68" fill="var(--plate-paper-2)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="322" y="194" text-anchor="middle">acct2 (RAM)</text>
      `,
      captionHtml: 'Objects carry separate copies of member attributes while sharing compiled class member functions.',
      equations: [
        { num: '(i)', html: '`class` defaults to `private:` whereas C/C++ `struct` defaults to `public:`.' },
        { num: '(ii)', html: 'Validation invariant: `if (amt > 0 && amt <= balance) balance -= amt;`.' },
        { num: '(iii)', html: 'Zero-overhead abstraction: member functions store zero extra per-object RAM bytes.' },
      ],
    },
    live: {
      sectionTitle: 'ATM INVARIANT SIMULATOR, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— slide withdrawal ₹ against ₹1000 balance to verify guard rejection —',
      controls: [
        {
          id: 'withdrawAmt',
          label: 'WITHDRAWAL AMOUNT',
          min: 100,
          max: 1400,
          step: 100,
          defaultValue: 400,
          unit: '₹',
          presets: [
            { label: '₹200 OK', value: 200 },
            { label: '₹600 OK', value: 600 },
            { label: '₹1000 Max', value: 1000 },
            { label: '₹1300 Deny', value: 1300 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const w = Math.round(params.withdrawAmt ?? 400);
        const ok = w <= 1000;
        const bal = ok ? 1000 - w : 1000;
        drawOopCards(ctx, W, H, dpr, [
          { head: 'acc1.balance', body: `₹${bal}`, hi: ok },
          { head: 'withdraw()', body: `₹${w}` },
          { head: 'Invariant', body: ok ? 'COMMITTED' : 'DENIED!', hi: !ok },
        ]);
        return `Balance before = ₹1000 · Request = <b>₹${w}</b> · <span class="hit">${ok ? `Approved (New ₹${bal})` : 'Insufficient Funds Blocked!'}</span>`;
      },
      secondaryTitleLeft: 'CLASS VS STRUCT DEFAULT',
      secondaryTitleRight: 'ENCAPSULATION CHECK',
      renderSecondary: (ctx) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10.5px "IBM Plex Mono", monospace';
        ctx.fillText('class  BankAccount -> members private by default', 16, 32);
        ctx.fillText('struct Record      -> members public  by default', 16, 58);
      },
      tableHeaderLeft: 'TRANSACTION CASES',
      tableHeaderRightHtml: 'Invariant balance ≥ 0',
      computeTable: (params) => {
        const w = Math.round(params.withdrawAmt ?? 400);
        return {
          rows: [
            { label: 'deposit(+500)', glyphSvg: barGlyphSvg(0.6, PLATE_TEAL), value: 'Allowed → +500' },
            { label: 'deposit(-50)', glyphSvg: barGlyphSvg(0.1, PLATE_RUST), value: 'Rejected (amt ≤ 0)' },
            { label: `withdraw(${w})`, glyphSvg: barGlyphSvg(w <= 1000 ? 0.8 : 1.0, w <= 1000 ? PLATE_GOLD : PLATE_RUST), value: w <= 1000 ? `New bal ₹${1000 - w}` : 'Blocked Overdraft' },
          ],
          summaryLeftHtml: `Public Methods Only`,
          summaryRight: `acc1.balance = -999 fails at compile time!`,
        };
      },
      captionHtml: 'Direct mutation from `main()` raises a compile error instead of corrupting ledgers.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Implicit `this` pointer.', bodyHtml: 'Every non-static method secretly receives `BankAccount *const this` identifying which object invoked it.' },
      { glyph: 'B.', titleHtml: 'Prefer initializer lists.', bodyHtml: 'Constructors should initialize `balance(b)` directly rather than default-initializing and overwriting.' },
    ],
    colophonLeft: 'ENCAPSULATION · LE-11',
    colophonRight: 'PRIVATE INVARIANT · PUBLIC INTERFACE',
  },

  /* LE-12: Constructors & Destructors (Deep Copy String) */
  'pps:4:1': {
    id: 'pps-le12',
    over: 'OBJECT LIFECYCLE · LE-12 · CONSTRUCTORS & DESTRUCTOR',
    titleHtml: 'Constructors &amp; <em>Destructor</em>',
    dek: 'TRACING DEFAULT, PARAMETERIZED, AND DEEP COPY CONSTRUCTORS ON A DYNAMIC STRING CLASS PLUS CLEAN ~STRING() HEAP RELEASE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M16,20 L48,20 L48,44 L16,44 Z" fill="none" stroke="#26201A" stroke-width="1.6"/><text x="32" y="36" font-size="11" text-anchor="middle" fill="#B9501F">~S()</text></svg>`,
    bench: {
      sectionTitle: 'HEAP ALLOCATION & COPY LIFECYCLE',
      sectionTag: 'RULE OF THREE',
      tabLabel: 'HEAP I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const deep = Math.round(p.deepCopy ?? 1) === 1;
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="s1" tabindex="0">
            <rect class="hl" x="75" y="94" width="190" height="72" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="170" y="134" text-anchor="middle">s1 → Heap 0x200</text>
          </g>
          <g class="part" data-p="s2" tabindex="0">
            <rect class="hl" x="355" y="94" width="225" height="72" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="467" y="134" text-anchor="middle">s2(s1) → ${deep ? 'Heap 0x400' : 'SAME 0x200!'}</text>
          </g>
          <g class="part" data-p="dtor" tabindex="0">
            <rect class="hl" x="645" y="94" width="180" height="72" rx="4" fill="${deep ? 'rgba(30,110,103,.18)' : 'rgba(185,80,31,.22)'}" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="735" y="134" text-anchor="middle">${deep ? '~s2, ~s1 CLEAN' : 'DOUBLE-FREE CRASH!'}</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M265,130 L355,130 M580,130 L645,130"/>
        `;
      },
      parts: {
        s1: '<b>Parameterized String("BEU")</b> — allocates `new char[len+1]` on heap cleanly.',
        s2: '<b>Copy Constructor String(const String&amp; s)</b> — allocates a fresh independent heap buffer instead of shallow pointer alias.',
        dtor: '<b>Destructor ~String()</b> — automatically runs `delete[] buf;` in reverse order of creation at scope exit.',
      },
      defaultNote: 'Hover lifecycle boxes, then toggle Deep Copy vs Shallow Copy below to see why heap classes require a Copy Constructor.',
      traceLabel: 'TRACE HEAP',
      captionHtml: 'Destructors unwind in reverse construction order (LIFO), demanding separate heap buffers when copying.',
    },
    model: {
      sectionTitle: 'SHALLOW ALIAS VS DEEP HEAP COPY',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <text class="lbl" x="230" y="62" text-anchor="middle">SHALLOW COPY = DANGLING POINTER</text>
        <rect x="65" y="88" width="330" height="50" fill="rgba(185,80,31,.15)" stroke="var(--plate-accent-2)"/>
        <text class="lbl" x="230" y="118" text-anchor="middle">BOTH s1.p &amp; s2.p POINT TO 0x200 → CRASH</text>
        <rect x="65" y="162" width="330" height="50" fill="rgba(30,110,103,.15)" stroke="#1E6E67"/>
        <text class="lbl" x="230" y="192" text-anchor="middle">DEEP COPY ALLOCATES NEW 0x400 BUFFER</text>
      `,
      captionHtml: 'A custom `const String&` copy constructor clones characters into fresh heap storage cleanly.',
      equations: [
        { num: '(i)', html: 'Constructor has exact class name and **no** return type (not even `void`).' },
        { num: '(ii)', html: 'Copy parameter MUST pass by reference `(const String&amp;)` to prevent infinite copy recursion.' },
        { num: '(iii)', html: 'Match `new char[n]` strictly with `delete[] ptr;` inside `~String()`.' },
      ],
    },
    live: {
      sectionTitle: 'HEAP BUFFERS & DESTRUCTOR, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— flip Shallow (0) vs Deep Copy (1) to observe heap isolation —',
      controls: [
        {
          id: 'deepCopy',
          label: 'COPY MODE (0=Shallow, 1=Deep)',
          min: 0,
          max: 1,
          step: 1,
          defaultValue: 1,
          unit: '',
          presets: [
            { label: '0 · Shallow Bug', value: 0 },
            { label: '1 · Deep Copy', value: 1 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const deep = Math.round(params.deepCopy ?? 1) === 1;
        drawOopCards(ctx, W, H, dpr, [
          { head: 's1.buf', body: '0x200 "BEU"' },
          { head: 's2.buf', body: deep ? '0x400 "BEU"' : '0x200 SAME!', hi: !deep },
          { head: 'At } Exit', body: deep ? 'SAFE FREE' : 'DOUBLE FREE!', hi: !deep },
        ]);
        return `Copy strategy: <b>${deep ? 'Deep Copy (0x200 & 0x400)' : 'Default Shallow (Aliased 0x200)'}</b> · <span class="hit">${deep ? 'Safe delete[] cleanup' : 'Undefined double-free crash!'}</span>`;
      },
      secondaryTitleLeft: 'CONSTRUCTOR → DESTRUCTOR ORDER',
      secondaryTitleRight: 'LIFO SCOPE EXIT',
      renderSecondary: (ctx) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10.5px "IBM Plex Mono", monospace';
        ctx.fillText('Build: String s1; String s2("AI"); String s3(s2);', 14, 32);
        ctx.fillText('Destroy order: ~s3() → ~s2() → ~s1()', 14, 60);
      },
      tableHeaderLeft: 'CONSTRUCTOR FORMS',
      tableHeaderRightHtml: 'Signatures &amp; Trigger',
      computeTable: () => ({
        rows: [
          { label: 'Default', glyphSvg: barGlyphSvg(0.3, PLATE_GOLD), value: 'String() — 0 args' },
          { label: 'Param', glyphSvg: barGlyphSvg(0.6, PLATE_BLUE), value: 'String(const char*)' },
          { label: 'Copy', glyphSvg: barGlyphSvg(0.9, PLATE_TEAL), value: 'String(const String&)' },
          { label: 'Destructor', glyphSvg: barGlyphSvg(1.0, PLATE_RUST), value: '~String() — delete[]' },
        ],
        summaryLeftHtml: `Array allocator`,
        summaryRight: `Pair new[] strictly with delete[]`,
      }),
      captionHtml: 'Rule of Three: any class managing heap pointers manually needs Destructor, Copy Constructor, and Copy Assignment.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why reference `&` in copy constructor?', bodyHtml: 'Passing by value would invoke the copy constructor just to pass the argument, causing infinite recursion.' },
      { glyph: 'B.', titleHtml: 'Order inside `{}` blocks.', bodyHtml: 'The last local object constructed in a function block is always the first object destroyed on return.' },
    ],
    colophonLeft: 'CONSTRUCTORS · LE-12',
    colophonRight: 'DEEP COPY · ~DESTRUCTOR LIFO CLEANUP',
  },

  /* LE-13: Static Members & Friend Functions */
  'pps:4:2': {
    id: 'pps-le13',
    over: 'CLASS SCOPE · LE-13 · STATIC & FRIEND',
    titleHtml: 'Static &amp; <em>Friend</em>',
    dek: 'SHARING ONE CLASS-WIDE COUNTER ACROSS MULTIPLE OBJECT INSTANCES VIA STATIC MEMBERS AND BRIDGING TWO CLASSES WITH A FRIEND FUNCTION.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="18" r="7" fill="#D6951F" stroke="#26201A" stroke-width="1.5"/><rect x="12" y="34" width="16" height="14" fill="none" stroke="#26201A" stroke-width="1.4"/><rect x="36" y="34" width="16" height="14" fill="none" stroke="#26201A" stroke-width="1.4"/><line x1="20" y1="34" x2="32" y2="25" stroke="#B9501F"/><line x1="44" y1="34" x2="32" y2="25" stroke="#B9501F"/></svg>`,
    bench: {
      sectionTitle: 'SHARED CLASS DATA VS OBJECT SLOTS',
      sectionTag: 'ONE COPY ONLY',
      tabLabel: 'SCOPE I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const cnt = Math.round(p.objCount ?? 3);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="static" tabindex="0">
            <rect class="hl" x="300" y="64" width="280" height="58" rx="6" fill="rgba(214,149,31,.26)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="440" y="98" text-anchor="middle">STATIC int count = ${cnt} (SINGLE GLOBAL)</text>
          </g>
          <g class="part" data-p="objs" tabindex="0">
            <rect class="hl" x="140" y="164" width="140" height="54" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="210" y="195" text-anchor="middle">obj1 (sees ${cnt})</text>
            <rect class="hl" x="600" y="164" width="140" height="54" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="670" y="195" text-anchor="middle">obj2 (sees ${cnt})</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M210,164 L360,122 M670,164 L520,122"/>
        `;
      },
      parts: {
        static: '<b>static member variable</b> — stored once in static segment, NOT duplicated inside each object.',
        objs: '<b>Separate objects sharing state</b> — incrementing in obj1 updates count seen instantly by obj2.',
      },
      defaultNote: 'Hover shared static memory vs object slots, then instantiate live objects (1–6) below.',
      traceLabel: 'TRACE LINK',
      captionHtml: 'Static functions have zero `this` pointer; friend functions sit outside class scope yet read private fields.',
    },
    model: {
      sectionTitle: 'FRIEND BRIDGE ACROSS TWO CLASSES',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="45" y="75" width="145" height="90" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="117" y="124" text-anchor="middle">Class A (priv a)</text>
        <rect x="270" y="75" width="145" height="90" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="342" y="124" text-anchor="middle">Class B (priv b)</text>
        <rect x="135" y="195" width="190" height="44" fill="rgba(185,80,31,.2)" stroke="var(--plate-accent-2)"/>
        <text class="lbl" x="230" y="222" text-anchor="middle">friend add(A, B)</text>
      `,
      captionHtml: 'Non-member `friend` bridges two independent classes without making internal data globally public.',
      equations: [
        { num: '(i)', html: 'Must define static variable once outside class: `int Item::count = 0;`.' },
        { num: '(ii)', html: 'Static methods run via class scope `Item::getCount()` even with 0 objects live.' },
        { num: '(iii)', html: 'Friendship is NOT symmetric and NOT inherited by subclasses.' },
      ],
    },
    live: {
      sectionTitle: 'OBJECT COUNTER & FRIEND SUM, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— slide number of constructed objects (1..6) —',
      controls: [
        {
          id: 'objCount',
          label: 'LIVE OBJECTS CONSTRUCTED',
          min: 1,
          max: 6,
          step: 1,
          defaultValue: 3,
          unit: 'objs',
          presets: [
            { label: '1 obj', value: 1 },
            { label: '3 objs', value: 3 },
            { label: '5 objs', value: 5 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const c = Math.round(params.objCount ?? 3);
        drawOopCards(ctx, W, H, dpr, [
          { head: 'Static count', body: `${c} (Shared)`, hi: true },
          { head: 'sizeof(obj)', body: '4 B (count excl)' },
          { head: 'add(A, B)', body: `Priv sum=${c * 10}` },
        ]);
        return `Total instances = <b>${c}</b> · ` + `<span class="hit">sizeof(Object) ignores static count!</span>`;
      },
      secondaryTitleLeft: 'KEY RULES SUMMARY',
      secondaryTitleRight: 'NO THIS IN STATIC',
      renderSecondary: (ctx) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10.5px "IBM Plex Mono", monospace';
        ctx.fillText('1. Define: int Box::count = 0; outside class.', 14, 30);
        ctx.fillText('2. Invoke: Box::showCount(); (no object needed).', 14, 58);
      },
      tableHeaderLeft: 'STATIC VS FRIEND',
      tableHeaderRightHtml: 'Scope &amp; this Pointer',
      computeTable: () => ({
        rows: [
          { label: 'static var', glyphSvg: barGlyphSvg(0.4, PLATE_GOLD), value: 'One shared class variable' },
          { label: 'static fn()', glyphSvg: barGlyphSvg(0.6, PLATE_BLUE), value: 'No `this`; static fields only' },
          { label: 'friend fn()', glyphSvg: barGlyphSvg(0.9, PLATE_TEAL), value: 'Reads private fields via obj arg' },
        ],
        summaryLeftHtml: `Linkage error watch`,
        summaryRight: `Forgetting Item::count=0 fails linker!`,
      }),
      captionHtml: 'Every object reads the identical shared static address rather than duplicating per instance.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why can’t `friend` access `this`?', bodyHtml: 'A friend function is NOT a member function—you call `sum(obj1, obj2)`, not `obj1.sum()`.' },
      { glyph: 'B.', titleHtml: 'Why declare inside class AND define outside?', bodyHtml: 'Class declarations list blueprints; static data requires one concrete RAM slot in a `.cpp` unit.' },
    ],
    colophonLeft: 'STATIC & FRIEND · LE-13',
    colophonRight: 'CLASS STORAGE · NON-MEMBER FRIEND ACCESS',
  },

  /* LE-14: Five Inheritance Types + Diamond Virtual Base */
  'pps:5:0': {
    id: 'pps-le14',
    over: 'OOP HIERARCHIES · LE-14 · FIVE INHERITANCE TYPES',
    titleHtml: 'Inheritance <em>Types</em>',
    dek: 'MAPPING SINGLE, MULTIPLE, MULTILEVEL, HIERARCHICAL, AND HYBRID TREES PLUS FIXING DIAMOND DUPLICATION USING VIRTUAL BASE INHERITANCE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="14" r="6" fill="none" stroke="#26201A" stroke-width="1.5"/><circle cx="18" cy="32" r="6" fill="none" stroke="#26201A" stroke-width="1.5"/><circle cx="46" cy="32" r="6" fill="none" stroke="#26201A" stroke-width="1.5"/><circle cx="32" cy="50" r="6" fill="#D6951F" stroke="#26201A" stroke-width="1.5"/></svg>`,
    bench: {
      sectionTitle: 'DIAMOND HYBRID & VIRTUAL BASE',
      sectionTag: '5 HIERARCHIES',
      tabLabel: 'TREE I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const virt = Math.round(p.useVirtual ?? 1) === 1;
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="base" tabindex="0">
            <rect class="hl" x="355" y="42" width="170" height="44" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="440" y="68" text-anchor="middle">CLASS A (Base x)</text>
          </g>
          <g class="part" data-p="mid" tabindex="0">
            <rect class="hl" x="195" y="128" width="170" height="44" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="280" y="154" text-anchor="middle">B : ${virt ? 'virtual ' : ''}public A</text>
            <rect class="hl" x="515" y="128" width="170" height="44" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="600" y="154" text-anchor="middle">C : ${virt ? 'virtual ' : ''}public A</text>
          </g>
          <g class="part" data-p="bot" tabindex="0">
            <rect class="hl" x="335" y="208" width="210" height="44" rx="4" fill="${virt ? 'rgba(30,110,103,.2)' : 'rgba(185,80,31,.22)'}" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="440" y="234" text-anchor="middle">D : B, C → ${virt ? '1 COPY OF A' : 'AMBIGUOUS 2×A!'}</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M405,86 L280,128 M475,86 L600,128"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M280,172 L405,208 M600,172 L475,208"/>
        `;
      },
      parts: {
        base: '<b>Root Class A</b> — holds shared field x inherited along both B and C paths.',
        mid: '<b>virtual public A</b> — merges shared A subobject inside D instead of cloning two redundant copies.',
        bot: '<b>Hybrid Class D</b> — compiles `d.x` cleanly only when B and C declare `virtual` base inheritance.',
      },
      defaultNote: 'Hover diamond inheritance nodes, then toggle `virtual public A` on/off below.',
      traceLabel: 'TRACE INHERIT',
      captionHtml: 'Without `virtual`, diamond class D holds two separate A copies and rejects `d.x` as ambiguous.',
    },
    model: {
      sectionTitle: 'ACCESS VISIBILITY MATRIX',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <text class="lbl" x="230" y="55" text-anchor="middle">BASE → DERIVED VISIBILITY</text>
        <rect x="45" y="75" width="370" height="150" fill="var(--plate-paper-2)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="230" y="112" text-anchor="middle">public A    → pub stays pub, prot stays prot</text>
        <text class="lbl" x="230" y="148" text-anchor="middle">protected A → pub/prot become protected</text>
        <text class="lbl" x="230" y="184" text-anchor="middle">private A   → pub/prot become private</text>
      `,
      captionHtml: 'Private base members stay completely inaccessible to child classes directly under EVERY mode.',
      equations: [
        { num: '(i)', html: 'Five forms: Single, Multiple (`A, B → C`), Multilevel (`A→B→C`), Hierarchical (`A → B,C`), Hybrid.' },
        { num: '(ii)', html: 'Virtual base fix: `class B : virtual public A {}; class C : virtual public A {};`.' },
        { num: '(iii)', html: 'Construction order: Virtual Base → Non-virtual Base → Derived; Destruction runs strictly reversed.' },
      ],
    },
    live: {
      sectionTitle: 'DIAMOND COPY CHECK, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— toggle virtual inheritance (0=OFF, 1=ON) on diamond class D —',
      controls: [
        {
          id: 'useVirtual',
          label: 'VIRTUAL BASE INHERITANCE (0=No, 1=Yes)',
          min: 0,
          max: 1,
          step: 1,
          defaultValue: 1,
          unit: '',
          presets: [
            { label: '0 · Ambiguous', value: 0 },
            { label: '1 · Virtual OK', value: 1 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const virt = Math.round(params.useVirtual ?? 1) === 1;
        drawOopCards(ctx, W, H, dpr, [
          { head: 'Copies of A', body: virt ? '1 SHARED' : '2 CLONES!', hi: !virt },
          { head: 'd.x lookup', body: virt ? 'COMPILES' : 'AMBIGUOUS!', hi: !virt },
          { head: 'Mode', body: virt ? 'virtual public A' : 'public A', hi: virt },
        ]);
        return `Diamond D copies of A: <b>${virt ? '1 shared base' : '2 duplicate copies'}</b> · <span class="hit">${virt ? 'd.x resolves cleanly' : 'Error: request for member x is ambiguous'}</span>`;
      },
      secondaryTitleLeft: 'ALL 5 TYPES QUICK SPEC',
      secondaryTitleRight: 'REUSABILITY PATTERNS',
      renderSecondary: (ctx) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillText('1.Single(A→B)  2.Multiple(A,B→C)  3.Multilevel(A→B→C)', 12, 30);
        ctx.fillText('4.Hierarchical(A→B,C)   5.Hybrid(Diamond + virtual base)', 12, 58);
      },
      tableHeaderLeft: 'CONSTRUCTOR / DESTRUCTOR FLOW',
      tableHeaderRightHtml: 'Order inside D object',
      computeTable: (params) => {
        const virt = Math.round(params.useVirtual ?? 1) === 1;
        return {
          rows: [
            { label: 'Construct 1', glyphSvg: barGlyphSvg(0.3, PLATE_GOLD), value: virt ? 'A() [once!]' : 'A() twice' },
            { label: 'Construct 2', glyphSvg: barGlyphSvg(0.6, PLATE_BLUE), value: 'B() then C()' },
            { label: 'Construct 3', glyphSvg: barGlyphSvg(0.9, PLATE_TEAL), value: 'D() body last' },
            { label: 'Destroy', glyphSvg: barGlyphSvg(1.0, PLATE_RUST), value: '~D → ~C → ~B → ~A' },
          ],
          summaryLeftHtml: `Scope Disambiguation (without virtual)`,
          summaryRight: `d.B::x vs d.C::x`,
        };
      },
      captionHtml: 'Virtual inheritance prevents duplicated parent state in hybrid diamond designs cleanly.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Who calls virtual base constructor?', bodyHtml: 'The most derived class (`D`) directly initializes the virtual base `A`, skipping intermediate overrides.' },
      { glyph: 'B.', titleHtml: 'Favor `protected` for inheritable internals.', bodyHtml: 'Allows subclasses to read base fields while still hiding them from outside `main()`.' },
    ],
    colophonLeft: 'INHERITANCE · LE-14',
    colophonRight: 'FIVE TYPES · DIAMOND VIRTUAL BASE FIX',
  },

  /* LE-15: Polymorphism, Abstract Shape & Operator + */
  'pps:5:1': {
    id: 'pps-le15',
    over: 'RUNTIME DISPATCH · LE-15 · POLYMORPHISM',
    titleHtml: 'Virtual <em>Polymorphism</em>',
    dek: 'BINDING ABSTRACT SHAPE* POINTERS TO CIRCLE/RECTANGLE AT RUNTIME VIA VTABLE DISPATCH AND OVERLOADING OPERATOR+ ON COMPLEX NUMBERS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="22" cy="32" r="10" fill="none" stroke="#B9501F" stroke-width="1.8"/><rect x="36" y="22" width="18" height="20" fill="none" stroke="#1E6E67" stroke-width="1.8"/></svg>`,
    bench: {
      sectionTitle: 'BASE POINTER VTABLE DISPATCH',
      sectionTag: 'DYNAMIC BINDING',
      tabLabel: 'VTABLE I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const isRect = Math.round(p.shapeSel ?? 0) === 1;
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="ptr" tabindex="0">
            <rect class="hl" x="75" y="102" width="190" height="68" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="170" y="140" text-anchor="middle">Shape *s → draw()</text>
          </g>
          <g class="part" data-p="vptr" tabindex="0">
            <rect class="hl" x="345" y="102" width="175" height="68" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="432" y="140" text-anchor="middle">vptr → ${isRect ? 'Rect::vtable' : 'Circle::vtable'}</text>
          </g>
          <g class="part" data-p="impl" tabindex="0">
            <rect class="hl" x="600" y="102" width="215" height="68" rx="4" fill="rgba(214,149,31,.24)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="707" y="140" text-anchor="middle">${isRect ? 'Area = w × h' : 'Area = π × r²'}</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M265,136 L345,136 M520,136 L600,136"/>
        `;
      },
      parts: {
        ptr: '<b>Abstract Base Pointer `Shape *s`</b> — cannot instantiate `new Shape()`, only points dynamically at child objects.',
        vptr: '<b>Hidden vptr + vtable</b> — generated automatically when `virtual void draw() = 0;` is declared.',
        impl: '<b>Overridden Concrete Child Method</b> — executes child logic cleanly without if/switch type tags.',
      },
      defaultNote: 'Hover vtable links, then toggle target object (Circle vs Rectangle) below to watch runtime dispatch.',
      traceLabel: 'TRACE VTABLE',
      captionHtml: 'Virtual base destructors (`virtual ~Shape(){}`) ensure deleting through a base pointer cleans child memory.',
    },
    model: {
      sectionTitle: 'COMPILE-TIME VS RUNTIME POLYMORPHISM',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="45" y="65" width="165" height="145" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="127" y="108" text-anchor="middle">COMPILE TIME</text>
        <text class="lbl" x="127" y="148" text-anchor="middle">fn overload &amp;</text>
        <text class="lbl" x="127" y="178" text-anchor="middle">Complex op+</text>
        <rect x="250" y="65" width="165" height="145" fill="rgba(30,110,103,.15)" stroke="#1E6E67"/>
        <text class="lbl" x="332" y="108" text-anchor="middle">RUNTIME</text>
        <text class="lbl" x="332" y="148" text-anchor="middle">virtual = 0</text>
        <text class="lbl" x="332" y="178" text-anchor="middle">override child</text>
      `,
      captionHtml: 'Compile-time picks by parameter signature; runtime resolves virtual calls via target object vptr.',
      equations: [
        { num: '(i)', html: 'Pure virtual makes class abstract: `virtual double area() const = 0;`.' },
        { num: '(ii)', html: 'Complex addition overload: `Complex operator+(const Complex&amp; c) const` returns `(r+c.r, i+c.i)`.' },
        { num: '(iii)', html: 'Golden rule: ALWAYS declare `virtual ~Shape() = default;` on polymorphic bases.' },
      ],
    },
    live: {
      sectionTitle: 'VTABLE & COMPLEX OP+, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— toggle object bound to Shape *s (0=Circle, 1=Rect) —',
      controls: [
        {
          id: 'shapeSel',
          label: 'CONCRETE CHILD (0=Circle, 1=Rect)',
          min: 0,
          max: 1,
          step: 1,
          defaultValue: 0,
          unit: '',
          presets: [
            { label: '0 · Circle(r=5)', value: 0 },
            { label: '1 · Rect(4×7)', value: 1 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const isRect = Math.round(params.shapeSel ?? 0) === 1;
        drawOopCards(ctx, W, H, dpr, [
          { head: 'Shape *ptr', body: isRect ? '&rect' : '&circle' },
          { head: 'ptr->area()', body: isRect ? '28.00' : '78.54', hi: true },
          { head: '(3+2i)+(1+4i)', body: '4 + 6i' },
        ]);
        return `ptr->area() dispatched to <b>${isRect ? 'Rect::area()' : 'Circle::area()'}</b> = <span class="hit">${isRect ? '28.00' : '78.54'}</span>`;
      },
      secondaryTitleLeft: 'OPERATOR+ TRACE',
      secondaryTitleRight: '(3+2i) + (1+4i) = 4+6i',
      renderSecondary: (ctx) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10.5px "IBM Plex Mono", monospace';
        ctx.fillText('Complex operator+(c): Complex(real+c.real, imag+c.imag)', 14, 32);
        ctx.fillText('Cannot overload:  ::   .*   .   ?:   sizeof', 14, 60);
      },
      tableHeaderLeft: 'POLYMORPHIC BINDINGS',
      tableHeaderRightHtml: 'Early vs Late Binding',
      computeTable: () => ({
        rows: [
          { label: 'Overloading', glyphSvg: barGlyphSvg(0.3, PLATE_GOLD), value: 'Same name, diff params (Early)' },
          { label: 'Operator +', glyphSvg: barGlyphSvg(0.5, PLATE_BLUE), value: 'Complex a + b syntax sugar' },
          { label: 'Pure Virtual', glyphSvg: barGlyphSvg(0.8, PLATE_TEAL), value: 'Forces override in child (Late)' },
          { label: 'virtual ~Base', glyphSvg: barGlyphSvg(1.0, PLATE_RUST), value: 'Prevents derived heap leak' },
        ],
        summaryLeftHtml: `Abstract Shape object count`,
        summaryRight: `0 direct instances allowed!`,
      }),
      captionHtml: 'Adding a new Triangle class later requires ZERO changes to loops iterating over `Shape*` arrays.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why disallow `Shape s;`?', bodyHtml: 'A pure virtual `= 0` function has no default implementation—only concrete derived shapes know how to compute area.' },
      { glyph: 'B.', titleHtml: 'Object slicing trap.', bodyHtml: 'Pass polymorphic parameters as `Shape&amp;` or `Shape*`, NEVER by value `Shape s` (strips derived child data).' },
    ],
    colophonLeft: 'POLYMORPHISM · LE-15',
    colophonRight: 'ABSTRACT VTABLE · OPERATOR OVERLOADING',
  },

  /* LE-16: Exception Handling (try / catch / throw) */
  'pps:5:2': {
    id: 'pps-le16',
    over: 'ERROR SAFETY · LE-16 · TRY / CATCH / THROW',
    titleHtml: 'Exception <em>Handling</em>',
    dek: 'SEPARATING NORMAL ARITHMETIC FLOW INSIDE TRY{} FROM ZERO-DIVISOR RECOVERY IN CATCH{} WITHOUT TERMINATING THE PROGRAM.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><polygon points="32,12 52,48 12,48" fill="none" stroke="#B9501F" stroke-width="1.8"/><text x="32" y="42" font-size="14" text-anchor="middle" fill="#26201A">!</text></svg>`,
    bench: {
      sectionTitle: 'STACK UNWIND & CATCH HANDLER',
      sectionTag: 'NON-ZERO GUARD',
      tabLabel: 'FLOW I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const den = Math.round(p.denom ?? 0);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="tryblk" tabindex="0">
            <rect class="hl" x="75" y="96" width="215" height="78" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="182" y="132" text-anchor="middle">try { if(d==0) throw; }</text>
            <text class="lbl" x="182" y="156" text-anchor="middle">denom d = ${den}</text>
          </g>
          <g class="part" data-p="throwp" tabindex="0">
            <polygon class="hl" points="420,90 500,136 420,182 340,136" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="420" y="140" text-anchor="middle">${den === 0 ? 'THROW!' : 'SAFE DIV'}</text>
          </g>
          <g class="part" data-p="catchblk" tabindex="0">
            <rect class="hl" x="570" y="96" width="240" height="78" rx="4" fill="${den === 0 ? 'rgba(185,80,31,.22)' : 'rgba(30,110,103,.18)'}" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="690" y="140" text-anchor="middle">${den === 0 ? 'catch(...) HANDLED' : `RESULT = ${(24 / den).toFixed(2)}`}</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M290,136 L340,136"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M500,136 L570,136"/>
        `;
      },
      parts: {
        tryblk: '<b>Guarded `try` scope</b> — intercepts invalid denominator before executing hardware divide-by-zero.',
        throwp: '<b>`throw std::runtime_error(...)`</b> — unwinds local stack variables safely to matching handler.',
        catchblk: '<b>`catch` handler</b> — logs crisp recovery message so remaining program code keeps running.',
      },
      defaultNote: 'Hover try/throw/catch stages, then adjust denominator d across 0 vs non-zero values below.',
      traceLabel: 'TRACE THROW',
      captionHtml: 'Unwinding skips lines remaining in `try{}` and cleanly runs matching destructor cleanups on the way to `catch`.',
    },
    model: {
      sectionTitle: 'EXCEPTION JUMP PATHS',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="65" y="65" width="330" height="58" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="230" y="98" text-anchor="middle">NORMAL PATH: d != 0 → SKIPS CATCH</text>
        <rect x="65" y="155" width="330" height="58" fill="rgba(185,80,31,.18)" stroke="var(--plate-accent-2)"/>
        <text class="lbl" x="230" y="188" text-anchor="middle">FAULT PATH: throw → STACK UNWIND → CATCH</text>
      `,
      captionHtml: 'Notice C++ does NOT automatically throw on `1 / 0`—explicitly `if (d == 0) throw ...;`!',
      equations: [
        { num: '(i)', html: 'Explicit check required: `if (b == 0) throw "Division by zero";`.' },
        { num: '(ii)', html: 'Always catch exceptions by const reference: `catch (const exception&amp; e)`.' },
        { num: '(iii)', html: 'Catch-all fallback `catch (...)` goes strictly LAST after specific handlers.' },
      ],
    },
    live: {
      sectionTitle: 'ZERO-DIVISOR RECOVERY, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— slide denominator d to 0 to trigger explicit throw/catch —',
      controls: [
        {
          id: 'denom',
          label: 'DENOMINATOR d (Numerator = 24)',
          min: 0,
          max: 8,
          step: 1,
          defaultValue: 0,
          unit: '',
          presets: [
            { label: 'd = 0 (Fault!)', value: 0 },
            { label: 'd = 2', value: 2 },
            { label: 'd = 4', value: 4 },
            { label: 'd = 6', value: 6 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const d = Math.round(params.denom ?? 0);
        const err = d === 0;
        drawOopCards(ctx, W, H, dpr, [
          { head: 'try(24 / d)', body: err ? 'd == 0!' : `24 / ${d}` },
          { head: 'Control Flow', body: err ? 'THROW → CATCH' : 'NORMAL', hi: err },
          { head: 'App Status', body: err ? 'RECOVERED' : (24 / d).toFixed(2), hi: !err },
        ]);
        return `Numerator = 24, d = <b>${d}</b> · <span class="hit">${err ? 'Exception Caught! Program stayed alive' : `Result = ${(24 / d).toFixed(2)}`}</span>`;
      },
      secondaryTitleLeft: 'HANDLER MATCH PRIORITY',
      secondaryTitleRight: 'MOST SPECIFIC FIRST',
      renderSecondary: (ctx) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10.5px "IBM Plex Mono", monospace';
        ctx.fillText('1. catch(const runtime_error& e)   [Specific first]', 14, 30);
        ctx.fillText('2. catch(...)                        [Catch-all last]', 14, 58);
      },
      tableHeaderLeft: 'EXCEPTION OUTCOMES',
      tableHeaderRightHtml: 'Uncaught Calls std::terminate()',
      computeTable: () => ({
        rows: [
          { label: 'd = 0', glyphSvg: barGlyphSvg(1.0, PLATE_RUST), value: 'Throws → Enters catch()' },
          { label: 'd = 4', glyphSvg: barGlyphSvg(0.4, PLATE_TEAL), value: 'Outputs 6.00 (skips catch)' },
          { label: 'Uncaught', glyphSvg: barGlyphSvg(0.9, PLATE_RUST), value: 'Aborts cleanly via terminate()' },
        ],
        summaryLeftHtml: `RAII Destructors during unwind`,
        summaryRight: `All local try-scope objects destroyed cleanly`,
      }),
      captionHtml: 'Catching custom exceptions preserves program continuity cleanly without abrupt OS crashes.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why put `catch (...)` last?', bodyHtml: 'Handlers test top-to-bottom; putting `catch(...)` first catches everything and makes later handlers unreachable.' },
      { glyph: 'B.', titleHtml: 'Never throw from destructors.', bodyHtml: 'Throwing a second exception during stack unwinding immediately aborts the C++ process.' },
    ],
    colophonLeft: 'EXCEPTIONS · LE-16',
    colophonRight: 'TRY / THROW / CATCH · STACK UNWIND',
  },

  /* LE-17: Function & Class Templates */
  'pps:5:3': {
    id: 'pps-le17',
    over: 'GENERIC PROGRAMMING · LE-17 · TEMPLATES',
    titleHtml: 'C++ <em>Templates</em>',
    dek: 'WRITING ONE TYPE-GENERIC MAXOF<T>() FUNCTION AND PAIR<T1, T2> CLASS BLUEPRINT THAT COMPILER INSTANTIATES FOR INT, DOUBLE, AND CHAR.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><text x="32" y="38" font-size="22" font-family="monospace" text-anchor="middle" fill="#B9501F">&lt;T&gt;</text></svg>`,
    bench: {
      sectionTitle: 'COMPILE-TIME CODE INSTANTIATION',
      sectionTag: 'ZERO OVERHEAD GENERIC',
      tabLabel: 'COMPILER I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const typ = ['int', 'double', 'char'][Math.round(p.tPick ?? 0)];
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="tpl" tabindex="0">
            <rect class="hl" x="65" y="96" width="235" height="76" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="182" y="128" text-anchor="middle">template &lt;typename T&gt;</text>
            <text class="lbl" x="182" y="152" text-anchor="middle">T maxOf(T a, T b)</text>
          </g>
          <g class="part" data-p="gen" tabindex="0">
            <rect class="hl" x="395" y="96" width="215" height="76" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="502" y="128" text-anchor="middle">COMPILER STAMPS</text>
            <text class="lbl" x="502" y="152" text-anchor="middle">T = ${typ}</text>
          </g>
          <g class="part" data-p="pair" tabindex="0">
            <rect class="hl" x="675" y="96" width="160" height="76" rx="4" fill="rgba(30,110,103,.18)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="755" y="138" text-anchor="middle">Pair&lt;${typ}&gt;</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M300,134 L395,134 M610,134 L675,134"/>
        `;
      },
      parts: {
        tpl: '<b>Generic Blueprint (No machine code yet)</b> — placeholder `T` adapts cleanly to any comparable type.',
        gen: '<b>Compile-time Instantiation</b> — compiler stamps exact native `int`, `double`, or `char` assembly per call site.',
        pair: '<b>Class Template `Pair<T1, T2>`</b> — requires explicit angle-bracket args upon construction (`Pair<int, double>`).',
      },
      defaultNote: 'Hover compiler stages, then switch instantiated type `T` below.',
      traceLabel: 'TRACE STAMP',
      captionHtml: 'Templates generate zero-overhead type-safe specializations at compile time instead of slow runtime casts.',
    },
    model: {
      sectionTitle: 'TYPE DEDUCTION VS CLASS ARGS',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="55" y="75" width="350" height="50" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="230" y="105" text-anchor="middle">FUNCTION: maxOf(3, 9) → AUTO-DEDUCED T=int</text>
        <rect x="55" y="155" width="350" height="50" fill="var(--plate-paper-2)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="230" y="185" text-anchor="middle">CLASS: Pair&lt;string, int&gt; p("AI", 95)</text>
      `,
      captionHtml: 'Operator `>` must exist for any custom type passed into `maxOf<T>()`.',
      equations: [
        { num: '(i)', html: 'Function template: `template <typename T> T maxOf(T a, T b) { return a > b ? a : b; }`.' },
        { num: '(ii)', html: 'Class template: `template <typename T1, typename T2> class Pair { T1 first; T2 second; };`.' },
        { num: '(iii)', html: 'Zero runtime cost: no virtual vtable overhead.' },
      ],
    },
    live: {
      sectionTitle: 'TYPE INSTANTIATION, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— pick instantiated type T (0=int, 1=double, 2=char) —',
      controls: [
        {
          id: 'tPick',
          label: 'INSTANTIATED TYPE T',
          min: 0,
          max: 2,
          step: 1,
          defaultValue: 0,
          unit: '',
          presets: [
            { label: '0 · int (4,9)', value: 0 },
            { label: '1 · double (3.2,8.7)', value: 1 },
            { label: '2 · char (\'A\',\'Z\')', value: 2 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const k = Math.round(params.tPick ?? 0);
        const samples = [
          { t: 'int', a: '4', b: '9', res: '9', sz: '4 B' },
          { t: 'double', a: '3.2', b: '8.7', res: '8.7', sz: '8 B' },
          { t: 'char', a: "'A'(65)", b: "'Z'(90)", res: "'Z'", sz: '1 B' },
        ][k];
        drawOopCards(ctx, W, H, dpr, [
          { head: `T = ${samples.t}`, body: `sizeof=${samples.sz}` },
          { head: 'maxOf(a, b)', body: `${samples.a}, ${samples.b}` },
          { head: 'Returned', body: samples.res, hi: true },
        ]);
        return `Instantiated <b>maxOf&lt;${samples.t}&gt;(${samples.a}, ${samples.b})</b> → <span class="hit">${samples.res}</span>`;
      },
      secondaryTitleLeft: 'INSTANTIATED SPECIALIZATIONS',
      secondaryTitleRight: 'COMPILED TYPE SAFE',
      renderSecondary: (ctx) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillText('maxOf(4, 9) -> stamps int maxOf(int, int)', 14, 30);
        ctx.fillText('maxOf(4, 9.5) -> Error! Mixed types unless maxOf<double>(4, 9.5)', 14, 58);
      },
      tableHeaderLeft: 'INSTANTIATION EXAMPLES',
      tableHeaderRightHtml: 'Single Blueprint → N Types',
      computeTable: () => ({
        rows: [
          { label: 'int', glyphSvg: barGlyphSvg(0.4, PLATE_GOLD), value: 'maxOf(14, 29) = 29' },
          { label: 'double', glyphSvg: barGlyphSvg(0.7, PLATE_BLUE), value: 'maxOf(2.5, 9.1) = 9.1' },
          { label: 'char', glyphSvg: barGlyphSvg(0.2, PLATE_TEAL), value: "maxOf('K', 'Z') = 'Z'" },
          { label: 'Pair<K,V>', glyphSvg: barGlyphSvg(0.9, PLATE_RUST), value: 'Pair<int, float>(1, 9.5f)' },
        ],
        summaryLeftHtml: `STL Foundation`,
        summaryRight: `std::vector<T> & std::pair<K,V> use templates`,
      }),
      captionHtml: 'Avoid duplicating identical functions per primitive type—compile one template cleanly for all.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why put templates inside `.h` headers?', bodyHtml: 'The compiler needs the full template body at every `.cpp` call site to stamp each type.' },
      { glyph: 'B.', titleHtml: '`typename` vs `class` inside `<...>`.', bodyHtml: 'Both mean identical type-parameter placeholders inside `template <typename T>`.' },
    ],
    colophonLeft: 'TEMPLATES · LE-17',
    colophonRight: 'COMPILE-TIME CODE GEN · GENERIC BLUEPRINT',
  },
};
