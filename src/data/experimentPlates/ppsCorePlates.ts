import {
  barGlyphSvg,
  drawArchivalAxes,
  ExperimentPlateSpec,
  PLATE_BLUE,
  PLATE_GOLD,
  PLATE_INK,
  PLATE_PAPER,
  PLATE_RUST,
  PLATE_TEAL,
} from './types';

function drawMemoryBoxes(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  dpr: number,
  cells: Array<{ lbl: string; val: string; hi?: boolean }>
) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = PLATE_PAPER;
  ctx.fillRect(0, 0, W, H);
  const bw = Math.min(72 * dpr, (W - 36 * dpr) / Math.max(1, cells.length));
  const gap = 8 * dpr;
  const totalW = cells.length * bw + (cells.length - 1) * gap;
  const startX = (W - totalW) / 2;
  const cy = H / 2 - 22 * dpr;

  cells.forEach((c, i) => {
    const x = startX + i * (bw + gap);
    ctx.fillStyle = c.hi ? 'rgba(214,149,31,0.32)' : 'rgba(237,228,207,0.9)';
    ctx.strokeStyle = c.hi ? PLATE_RUST : PLATE_INK;
    ctx.lineWidth = c.hi ? 2.2 * dpr : 1.5 * dpr;
    ctx.fillRect(x, cy, bw, 46 * dpr);
    ctx.strokeRect(x, cy, bw, 46 * dpr);

    ctx.fillStyle = PLATE_INK;
    ctx.font = `700 ${12 * dpr}px "IBM Plex Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(c.val, x + bw / 2, cy + 28 * dpr);
    ctx.font = `${9.5 * dpr}px "IBM Plex Mono", monospace`;
    ctx.fillText(c.lbl, x + bw / 2, cy - 8 * dpr);
  });
}

export const PPS_CORE_PLATES: Record<string, ExperimentPlateSpec> = {
  /* LE-1: Shapes Area & Explicit Type Casting */
  'pps:0:0': {
    id: 'pps-le1',
    over: 'C FOUNDATIONS · LE-1 · FLOWCHART & TYPE CASTING',
    titleHtml: 'Shapes &amp; <em>Type Casting</em>',
    dek: 'PREVENTING SILENT INTEGER TRUNCATION IN TRIANGLE AND CIRCLE FORMULAS USING EXPLICIT (float) PROMOTION AND FORMATTED %f OUTPUT.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="14" y="14" width="36" height="14" rx="7" fill="none" stroke="#26201A" stroke-width="1.5"/><polygon points="14,34 50,34 44,50 8,50" fill="none" stroke="#B9501F" stroke-width="1.5"/></svg>`,
    bench: {
      sectionTitle: 'ALGORITHM PIPELINE & FLOWCHART',
      sectionTag: 'SEQUENTIAL I/O',
      tabLabel: 'FLOWCHART I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const b = Math.round(p.baseVal ?? 7);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="start" tabindex="0">
            <rect class="hl" x="45" y="114" width="96" height="44" rx="22" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="93" y="140" text-anchor="middle">START</text>
          </g>
          <g class="part" data-p="io" tabindex="0">
            <polygon class="hl" points="195,114 330,114 316,158 181,158" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="255" y="140" text-anchor="middle">READ b=${b}, h=3</text>
          </g>
          <g class="part" data-p="cast" tabindex="0">
            <rect class="hl" x="390" y="102" width="225" height="68" rx="4" fill="rgba(214,149,31,.2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="502" y="130" text-anchor="middle">(float)(b * h) / 2</text>
            <text class="lbl" x="502" y="152" text-anchor="middle">PROMOTES BEFORE DIV</text>
          </g>
          <g class="part" data-p="print" tabindex="0">
            <polygon class="hl" points="680,114 820,114 806,158 666,158" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="743" y="140" text-anchor="middle">PRINT %.2f</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M141,136 L188,136 M323,136 L390,136 M615,136 L673,136"/>
        `;
      },
      parts: {
        start: '<b>Oval Terminal</b> — marks program entry/exit (int main() -> return 0).',
        io: '<b>Parallelogram scanf("%d %d", &amp;b, &amp;h)</b> — requires &amp; address-of operator for scalar ints.',
        cast: '<b>Process Rectangle</b> — explicit (float) cast converts numerator to IEEE-754 real before dividing by 2.',
        print: '<b>Formatted printf("%.2f", area)</b> — prints exactly two decimal places cleanly.',
      },
      defaultNote: 'Hover flowchart stages, then change integer base value b below to compare (int)/(int) vs (float) cast.',
      traceLabel: 'TRACE FLOW',
      captionHtml: 'Flowchart symbols map 1-to-1 to C statements; explicit casting eliminates integer quotient drop.',
    },
    model: {
      sectionTitle: 'INT TRUNCATION VS FLOAT PROMOTION',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="45" y="65" width="160" height="145" fill="rgba(185,80,31,.12)" stroke="var(--plate-accent-2)" stroke-width="1.5"/>
        <text class="lbl" x="125" y="96" text-anchor="middle">(7 * 3) / 2</text>
        <text class="lbl" x="125" y="138" text-anchor="middle">= 21 / 2 = 10</text>
        <text class="lbl" x="125" y="178" text-anchor="middle">.5 DROPPED!</text>
        <rect x="255" y="65" width="160" height="145" fill="rgba(30,110,103,.15)" stroke="#1E6E67" stroke-width="1.5"/>
        <text class="lbl" x="335" y="96" text-anchor="middle">(float)(7*3) / 2</text>
        <text class="lbl" x="335" y="138" text-anchor="middle">= 21.0 / 2</text>
        <text class="lbl" x="335" y="178" text-anchor="middle">= 10.50 EXACT</text>
      `,
      captionHtml: 'Without a cast inside C arithmetic, `int / int` evaluates to an `int` BEFORE storing into a `float` variable.',
      equations: [
        { num: '(i)', html: 'Implicit truncation: `21 / 2 == 10` (fractional `.5` discarded toward zero).' },
        { num: '(ii)', html: 'Explicit unary cast: `(float)(b * h) / 2` promotes numerator to `float` (higher precedence than `/`).' },
        { num: '(iii)', html: 'Circle area: `3.14159f * r * r` uses `float` suffix `f` cleanly.' },
      ],
    },
    live: {
      sectionTitle: 'VARIABLE & TRUNCATION CHECK, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— slide integer base b across odd/even values to catch 0.5 loss —',
      controls: [
        {
          id: 'baseVal',
          label: 'TRIANGLE BASE b (height h = 3)',
          min: 2,
          max: 12,
          step: 1,
          defaultValue: 7,
          unit: 'int',
          presets: [
            { label: 'b=4 (Even)', value: 4 },
            { label: 'b=5 (Odd)', value: 5 },
            { label: 'b=7 (Odd)', value: 7 },
            { label: 'b=9 (Odd)', value: 9 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const b = Math.round(params.baseVal ?? 7);
        const wrong = Math.trunc((b * 3) / 2);
        const exact = (b * 3) / 2;
        drawMemoryBoxes(ctx, W, H, dpr, [
          { lbl: 'int b', val: String(b) },
          { lbl: 'int h', val: '3' },
          { lbl: 'int/int', val: `${wrong}.00`, hi: wrong !== exact },
          { lbl: '(float)', val: exact.toFixed(2), hi: true },
        ]);
        return `Product b×h = <b>${b * 3}</b> · Wrong int/int = <b>${wrong}</b> · <span class="hit">Cast (float) = ${exact.toFixed(2)}</span>`;
      },
      secondaryTitleLeft: 'TRUNCATION LOSS ERROR',
      secondaryTitleRight: 'ODD PRODUCTS LOSE 0.50',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'base b', 'Area');
        ctx.strokeStyle = PLATE_TEAL;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let b = 2; b <= 12; b++) {
          const x = 28 + ((b - 2) / 10) * (W - 40);
          const y = H - 18 - ((b * 1.5) / 18) * (H - 30);
          if (b === 2) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cb = Math.round(params.baseVal ?? 7);
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(28 + ((cb - 2) / 10) * (W - 40), H - 18 - ((cb * 1.5) / 18) * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'CAST COMPARISON',
      tableHeaderRightHtml: 'Check Odd Numerators',
      computeTable: (params) => {
        const b = Math.round(params.baseVal ?? 7);
        const rows = [4, 5, 7, 8, 9].map((v) => ({
          label: `b=${v}, h=3`,
          glyphSvg: barGlyphSvg((v * 1.5) / 18, (v * 3) % 2 ? PLATE_RUST : PLATE_TEAL),
          value: `raw=${Math.trunc((v * 3) / 2)} | cast=${((v * 3) / 2).toFixed(2)}`,
        }));
        return {
          rows,
          summaryLeftHtml: `Cast error at b = ${b}`,
          summaryRight: `${((b * 3) / 2 - Math.trunc((b * 3) / 2)).toFixed(2)} lost without cast`,
        };
      },
      captionHtml: 'Odd products expose truncation bugs immediately; always cast before dividing integers.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why `(float)(b*h/2)` fails!', bodyHtml: 'Casting OUTSIDE the division happens AFTER `b*h/2` has already truncated to an int.' },
      { glyph: 'B.', titleHtml: 'Format specifier match.', bodyHtml: 'Always pair `int` with `%d`, `float` with `%f`, and `double` scanf with `%lf`.' },
    ],
    colophonLeft: 'C I/O & CASTING · LE-1',
    colophonRight: 'EXPLICIT (float) PROMOTION · FLOWCHART PARITY',
  },

  /* LE-2: Grading System if-else & switch-case */
  'pps:0:1': {
    id: 'pps-le2',
    over: 'CONTROL FLOW · LE-2 · MULTIWAY BRANCHING',
    titleHtml: 'Grading <em>Branching</em>',
    dek: 'ROUTING NUMERICAL MARKS THROUGH AN ORDERED IF-ELSE LADDER INTO DISCRETE GRADE CHARS AND A BREAK-GUARDED SWITCH STATEMENT.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><polygon points="32,10 54,32 32,54 10,32" fill="none" stroke="#26201A" stroke-width="1.6"/><text x="32" y="36" font-size="11" text-anchor="middle" fill="#B9501F">?</text></svg>`,
    bench: {
      sectionTitle: 'DIAMOND DECISION LADDER',
      sectionTag: 'BRANCH PATHS',
      tabLabel: 'FLOWCHART I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const m = Math.round(p.marks ?? 84);
        const g = m >= 90 ? 'O' : m >= 80 ? 'A' : m >= 70 ? 'B' : 'P';
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="in" tabindex="0">
            <rect class="hl" x="45" y="114" width="120" height="48" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="105" y="142" text-anchor="middle">marks = ${m}</text>
          </g>
          <g class="part" data-p="ladder" tabindex="0">
            <polygon class="hl" points="320,86 410,138 320,190 230,138" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="320" y="142" text-anchor="middle">if-else grade=${g}</text>
          </g>
          <g class="part" data-p="sw" tabindex="0">
            <rect class="hl" x="500" y="88" width="175" height="98" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="587" y="128" text-anchor="middle">switch(grade)</text>
            <text class="lbl" x="587" y="154" text-anchor="middle">case '${g}': break;</text>
          </g>
          <g class="part" data-p="out" tabindex="0">
            <rect class="hl" x="745" y="114" width="90" height="48" rx="22" fill="rgba(30,110,103,.2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="790" y="142" text-anchor="middle">EXIT</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M165,138 L230,138 M410,138 L500,138 M675,138 L745,138"/>
        `;
      },
      parts: {
        in: '<b>Numerical Input Validation</b> — keeps marks in [0, 100] before threshold cascade.',
        ladder: '<b>Top-down if / else-if ladder</b> — highest condition tested first so 95 does not stop at >= 70.',
        sw: '<b>switch(grade) + break</b> — dispatches constant integer/char case labels without fall-through.',
        out: '<b>Single exit point</b> — guarantees exactly one remark prints per execution.',
      },
      defaultNote: 'Hover decision stages, then slide student marks (0–100) below to watch the active branch switch.',
      traceLabel: 'TRACE BRANCH',
      captionHtml: 'Ladder ordering checks descending thresholds while break stops switch fall-through cleanly.',
    },
    model: {
      sectionTitle: 'BREAK GUARD VS FALL-THROUGH',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="45" y="55" width="165" height="170" fill="rgba(30,110,103,.15)" stroke="#1E6E67" stroke-width="1.5"/>
        <text class="lbl" x="127" y="92" text-anchor="middle">WITH break;</text>
        <text class="lbl" x="127" y="135" text-anchor="middle">case 'A' ONLY</text>
        <text class="lbl" x="127" y="175" text-anchor="middle">EXITS SWITCH</text>
        <rect x="250" y="55" width="165" height="170" fill="rgba(185,80,31,.15)" stroke="var(--plate-accent-2)" stroke-width="1.5"/>
        <text class="lbl" x="332" y="92" text-anchor="middle">NO break;</text>
        <text class="lbl" x="332" y="135" text-anchor="middle">FALLS THROUGH</text>
        <text class="lbl" x="332" y="175" text-anchor="middle">PRINTS ALL BELOW</text>
      `,
      captionHtml: 'Missing `break;` turns C `switch` into a cascading fall-through executing every remaining case below.',
      equations: [
        { num: '(i)', html: 'Switch requires an integral constant (`int` or `char`), never a `float` or inequality `marks >= 90`.' },
        { num: '(ii)', html: 'Time complexity: <i>O</i>(1) jump-table on dense switch vs <i>O</i>(<i>k</i>) comparisons in ladder.' },
        { num: '(iii)', html: 'Always add `default:` for defensive edge handling.' },
      ],
    },
    live: {
      sectionTitle: 'GRADE ROUTING TRACE, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— slide marks 0–100 to test every grade threshold —',
      controls: [
        {
          id: 'marks',
          label: 'STUDENT MARKS',
          min: 20,
          max: 100,
          step: 2,
          defaultValue: 84,
          unit: '%',
          presets: [
            { label: '94 (O)', value: 94 },
            { label: '84 (A)', value: 84 },
            { label: '72 (B)', value: 72 },
            { label: '48 (P)', value: 48 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const m = Math.round(params.marks ?? 84);
        const g = m >= 90 ? 'O' : m >= 80 ? 'A' : m >= 70 ? 'B' : 'P';
        drawMemoryBoxes(ctx, W, H, dpr, [
          { lbl: 'marks', val: String(m) },
          { lbl: 'grade', val: `'${g}'`, hi: true },
          { lbl: 'case', val: `'${g}'` },
          { lbl: 'break', val: 'EXIT', hi: true },
        ]);
        return `marks = <b>${m}</b> · grade = <b>'${g}'</b> · <span class="hit">switch matched case '${g}'</span>`;
      },
      secondaryTitleLeft: 'GRADE BOUNDARY BANDS',
      secondaryTitleRight: 'DESCENDING THRESHOLDS',
      renderSecondary: (ctx, W, H, params) => {
        const m = Math.round(params.marks ?? 84);
        const bands = [['P <70', 70, PLATE_GOLD], ['B 70–79', 10, PLATE_TEAL], ['A 80–89', 10, PLATE_BLUE], ['O 90+', 10, PLATE_RUST]] as const;
        let cx = 16;
        bands.forEach(([_l, wPct, col]) => {
          const bw = (wPct / 100) * (W - 32);
          ctx.fillStyle = col;
          ctx.fillRect(cx, 28, bw, 28);
          cx += bw;
        });
        ctx.strokeStyle = PLATE_INK;
        ctx.strokeRect(16, 28, W - 32, 28);
        const mx = 16 + (m / 100) * (W - 32);
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(mx, 14);
        ctx.lineTo(mx, 72);
        ctx.stroke();
      },
      tableHeaderLeft: 'GRADE THRESHOLDS',
      tableHeaderRightHtml: 'Ladder &amp; Switch Parity',
      computeTable: (params) => {
        const m = Math.round(params.marks ?? 84);
        const rows = [
          ['>= 90', 'O · Outstanding'],
          ['80–89', 'A · Excellent'],
          ['70–79', 'B · Good'],
          ['40–69', 'P · Pass'],
          ['< 40', 'F · Fail'],
        ].map(([rng, desc], i) => ({
          label: rng,
          glyphSvg: barGlyphSvg(1 - i * 0.18, PLATE_GOLD),
          value: desc,
        }));
        return {
          rows,
          summaryLeftHtml: `Input ${m} marks`,
          summaryRight: m >= 90 ? 'Grade O' : m >= 80 ? 'Grade A' : m >= 70 ? 'Grade B' : 'Grade P/F',
        };
      },
      captionHtml: 'Testing >= 70 first would trap a 95 score inside Grade B; always descend from highest threshold.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why can’t switch test `marks &gt;= 90`?', bodyHtml: 'Standard C `case` labels require compile-time integer/char constants, not runtime relational ranges.' },
      { glyph: 'B.', titleHtml: 'Role of `default:`.', bodyHtml: 'Catches corrupted or out-of-bounds grade symbols cleanly instead of silently printing nothing.' },
    ],
    colophonLeft: 'DECISION STRUCTURES · LE-2',
    colophonRight: 'IF-ELSE LADDER · SWITCH-CASE + BREAK',
  },

  /* LE-3: Primes up to N & Fibonacci Loop */
  'pps:0:2': {
    id: 'pps-le3',
    over: 'ITERATIVE LOOPS · LE-3 · PRIMES & FIBONACCI',
    titleHtml: 'Primes &amp; <em>Fibonacci</em>',
    dek: 'ITERATING TWO-VARIABLE SLIDING SUMS (a, b, next) AND CHECKING PRIMALITY BOUNDED AT √N IN FOR/WHILE LOOPS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M18,46 Q32,14 46,46" fill="none" stroke="#B9501F" stroke-width="2"/><circle cx="32" cy="24" r="4" fill="#D6951F"/></svg>`,
    bench: {
      sectionTitle: 'LOOP INVARIANT & DIVISOR BOUND',
      sectionTag: '√N OPTIMIZATION',
      tabLabel: 'FLOWCHART I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const n = Math.round(p.nTerm ?? 7);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="init" tabindex="0">
            <rect class="hl" x="55" y="108" width="135" height="58" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="122" y="142" text-anchor="middle">a=0, b=1, n=${n}</text>
          </g>
          <g class="part" data-p="cond" tabindex="0">
            <polygon class="hl" points="350,86 435,138 350,190 265,138" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="350" y="142" text-anchor="middle">i &lt;= n / √k</text>
          </g>
          <g class="part" data-p="shift" tabindex="0">
            <rect class="hl" x="525" y="100" width="225" height="74" rx="4" fill="rgba(214,149,31,.2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="637" y="128" text-anchor="middle">next = a + b;</text>
            <text class="lbl" x="637" y="154" text-anchor="middle">a = b; b = next;</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M190,138 L265,138 M435,138 L525,138 M637,174 L637,225 L350,225 L350,190"/>
        `;
      },
      parts: {
        init: '<b>Loop State Initialization</b> — sets seed terms a=0, b=1 before counter i=1 starts.',
        cond: '<b>Loop Guard</b> — runs exactly N steps for Fibonacci, or stops divisors at d*d &lt;= num for prime checks.',
        shift: '<b>State Shift Body</b> — computes next term then shifts window right cleanly without arrays.',
      },
      defaultNote: 'Hover loop components, then drag N terms below to view Fibonacci sequence & prime divisors.',
      traceLabel: 'TRACE LOOP',
      captionHtml: 'Sliding three scalar registers tracks arbitrary Fibonacci counts in O(1) RAM memory.',
    },
    model: {
      sectionTitle: 'COFACTOR PAIRING AT √N',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <text class="lbl" x="230" y="65" text-anchor="middle">COMPOSITE n = a × b</text>
        <rect x="65" y="95" width="330" height="60" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <text class="lbl" x="230" y="130" text-anchor="middle">IF a &gt; √n THEN b MUST BE &lt; √n</text>
        <text class="lbl" x="230" y="198" text-anchor="middle">CHECK i * i &lt;= num ONLY!</text>
      `,
      captionHtml: 'Every non-trivial factor above √n pairs with a mirror factor below √n, so scanning past √n is redundant.',
      equations: [
        { num: '(i)', html: 'Fibonacci recurrence: <i>F</i><sub>k</sub> = <i>F</i><sub>k−1</sub> + <i>F</i><sub>k−2</sub>, iterative complexity <i>O</i>(<i>N</i>).' },
        { num: '(ii)', html: 'Prime divisor bound: loop while <i>i</i> · <i>i</i> ≤ <i>n</i> (`O(√n)` work per integer).' },
        { num: '(iii)', html: 'Edge case: numbers ≤ 1 are neither prime nor composite (`if (n <= 1) flag = 0`).' },
      ],
    },
    live: {
      sectionTitle: 'FIBONACCI & PRIME SEQUENCE, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— slide count N to generate terms and highlight prime elements —',
      controls: [
        {
          id: 'nTerm',
          label: 'SEQUENCE TERMS N',
          min: 4,
          max: 11,
          step: 1,
          defaultValue: 7,
          unit: 'terms',
          presets: [
            { label: '5 terms', value: 5 },
            { label: '7 terms', value: 7 },
            { label: '9 terms', value: 9 },
            { label: '11 terms', value: 11 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const n = Math.round(params.nTerm ?? 7);
        const fibs: number[] = [];
        let a = 0, b = 1;
        for (let i = 0; i < n; i++) {
          fibs.push(a);
          const nx = a + b;
          a = b;
          b = nx;
        }
        const isPrime = (x: number) => {
          if (x < 2) return false;
          for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
          return true;
        };
        drawMemoryBoxes(
          ctx,
          W,
          H,
          dpr,
          fibs.slice(-6).map((v, idx) => ({
            lbl: `t${n - Math.min(6, n) + idx}`,
            val: String(v),
            hi: isPrime(v),
          }))
        );
        return `Fibonacci(${n}): <b>${fibs.join(', ')}</b> · <span class="hit">Highlighted = Prime</span>`;
      },
      secondaryTitleLeft: 'O(N) VS O(√N) WORK GROWTH',
      secondaryTitleRight: 'TRIAL DIVISIONS SAVED',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'N', 'Steps');
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let k = 4; k <= 50; k += 2) {
          const x = 28 + ((k - 4) / 46) * (W - 40);
          const y = H - 18 - (Math.sqrt(k) / 8) * (H - 30);
          if (k === 4) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cn = Math.round(params.nTerm ?? 7);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(28 + ((cn - 4) / 46) * (W - 40), H - 18 - (Math.sqrt(cn) / 8) * (H - 30), 4, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'ITERATION TRACE TABLE',
      tableHeaderRightHtml: 'a, b, next Shift',
      computeTable: () => {
        const rows: Array<{ label: string; glyphSvg: string; value: string }> = [];
        let a = 0, b = 1;
        for (let i = 1; i <= 5; i++) {
          rows.push({
            label: `Step ${i}`,
            glyphSvg: barGlyphSvg(b / 10, PLATE_GOLD),
            value: `out=${a}, next=${a + b}`,
          });
          const nx = a + b;
          a = b;
          b = nx;
        }
        return {
          rows,
          summaryLeftHtml: `Space Complexity (Scalar Registers)`,
          summaryRight: `O(1) memory · No overflow up to 46!`,
        };
      },
      captionHtml: 'Iterative loop beats exponential O(2ⁿ) naive recursion for Fibonacci every time.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why integer `1` is not prime?', bodyHtml: 'A prime has strictly two distinct positive divisors (1 and itself); 1 has only one divisor.' },
      { glyph: 'B.', titleHtml: 'Avoid floating-point `sqrt(n)` inside loop!', bodyHtml: 'Writing `i * i <= n` stays strictly exact in fast integers with zero rounding epsilon issues.' },
    ],
    colophonLeft: 'ITERATIVE LOOPS · LE-3',
    colophonRight: 'FIBONACCI SHIFT · √N PRIME BOUND',
  },

  /* LE-4: 1-D Array Max/Min & Average */
  'pps:1:0': {
    id: 'pps-le4',
    over: 'DATA STRUCTURES · LE-4 · 1-D ARRAYS',
    titleHtml: '1-D Array <em>Search</em>',
    dek: 'SCANNING CONTIGUOUS ZERO-INDEXED MEMORY A[0..N−1] TO TRACK RUNNING MINIMUM, MAXIMUM, AND EXACT AVERAGE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="10" y="24" width="44" height="16" fill="none" stroke="#26201A" stroke-width="1.5"/><line x1="21" y1="24" x2="21" y2="40" stroke="#26201A"/><line x1="32" y1="24" x2="32" y2="40" stroke="#26201A"/><line x1="43" y1="24" x2="43" y2="40" stroke="#26201A"/></svg>`,
    bench: {
      sectionTitle: 'LINEAR SCAN SCHEMATIC',
      sectionTag: 'CONTIGUOUS RAM',
      tabLabel: 'FLOWCHART I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const idx = Math.round(p.scanIdx ?? 2);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="arr" tabindex="0">
            <rect class="hl" x="150" y="96" width="580" height="62" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="440" y="80" text-anchor="middle">INT A[5] = {18, 42, 7, 91, 25} · CURSOR i = ${idx}</text>
          </g>
          <g class="part" data-p="extrema" tabindex="0">
            <rect class="hl" x="260" y="186" width="360" height="52" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="440" y="216" text-anchor="middle">SEED max = min = A[0], NOT 0!</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M150,185 L260,210 M620,210 L730,185"/>
        `;
      },
      parts: {
        arr: '<b>Contiguous Array Elements A[0..n−1]</b> — stored at consecutive 4-byte strides `base + 4*i`.',
        extrema: '<b>Tracker Registers (min, max, sum)</b> — ALWAYS initialize min=max=A[0] so negative arrays never fail.',
      },
      defaultNote: 'Hover components, then slide cursor index i below to trace running min/max state.',
      traceLabel: 'TRACE SCAN',
      captionHtml: 'Single linear pass examines each element once in O(n) time without sorting the array.',
    },
    model: {
      sectionTitle: 'MEMORY STRIDE & INVARIANT',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="65" y="90" width="330" height="56" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <text class="lbl" x="108" y="122" text-anchor="middle">A[0]</text>
        <text class="lbl" x="190" y="122" text-anchor="middle">A[1]</text>
        <text class="lbl" x="272" y="122" text-anchor="middle">A[2]</text>
        <text class="lbl" x="354" y="122" text-anchor="middle">A[3]</text>
        <text class="lbl" x="230" y="195" text-anchor="middle">&amp;A[i] = &amp;A[0] + i × sizeof(int)</text>
      `,
      captionHtml: 'Base identifier `A` decays directly into the address `&A[0]` of its first element.',
      equations: [
        { num: '(i)', html: 'Index bounds: `0 <= i < n` (touching `A[n]` is out-of-bounds memory).' },
        { num: '(ii)', html: 'Safe seed: `max = min = a[0]`; then compare `1 .. n-1`.' },
        { num: '(iii)', html: 'Exact average: `(float)sum / n`.' },
      ],
    },
    live: {
      sectionTitle: 'LINEAR SCAN TRACKER, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— step index i across array [18, 42, 7, 91, 25] —',
      controls: [
        {
          id: 'scanIdx',
          label: 'SCAN INDEX i',
          min: 0,
          max: 4,
          step: 1,
          defaultValue: 2,
          unit: '',
          presets: [
            { label: 'i=0', value: 0 },
            { label: 'i=2', value: 2 },
            { label: 'i=3', value: 3 },
            { label: 'i=4 (End)', value: 4 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const arr = [18, 42, 7, 91, 25];
        const iCur = Math.round(params.scanIdx ?? 2);
        let mn = arr[0], mx = arr[0], sum = 0;
        for (let i = 0; i <= iCur; i++) {
          if (arr[i] < mn) mn = arr[i];
          if (arr[i] > mx) mx = arr[i];
          sum += arr[i];
        }
        drawMemoryBoxes(
          ctx,
          W,
          H,
          dpr,
          arr.map((v, i) => ({ lbl: `[${i}]`, val: String(v), hi: i === iCur }))
        );
        return `Up to i=${iCur}: min = <b>${mn}</b> · max = <b>${mx}</b> · <span class="hit">running avg = ${(sum / (iCur + 1)).toFixed(2)}</span>`;
      },
      secondaryTitleLeft: 'ELEMENT MAGNITUDES',
      secondaryTitleRight: 'SCANNED ARRAY BAR CHART',
      renderSecondary: (ctx, W, H, params) => {
        const arr = [18, 42, 7, 91, 25];
        const cur = Math.round(params.scanIdx ?? 2);
        arr.forEach((v, i) => {
          const x = 24 + i * 64;
          const bh = (v / 100) * (H - 36);
          ctx.fillStyle = i === cur ? PLATE_RUST : i < cur ? PLATE_TEAL : PLATE_GOLD;
          ctx.fillRect(x, H - 20 - bh, 42, bh);
          ctx.fillStyle = PLATE_INK;
          ctx.font = '9px "IBM Plex Mono", monospace';
          ctx.fillText(String(v), x + 12, H - 7);
        });
      },
      tableHeaderLeft: 'SCAN STEP LOG',
      tableHeaderRightHtml: 'min, max, sum Evolution',
      computeTable: () => {
        const arr = [18, 42, 7, 91, 25];
        let mn = arr[0], mx = arr[0], s = 0;
        const rows = arr.map((v, i) => {
          if (v < mn) mn = v;
          if (v > mx) mx = v;
          s += v;
          return {
            label: `i=${i} (${v})`,
            glyphSvg: barGlyphSvg(v / 100, PLATE_GOLD),
            value: `min=${mn} max=${mx}`,
          };
        });
        return {
          rows,
          summaryLeftHtml: `Final Average (sum=${s}/5)`,
          summaryRight: `${(s / 5).toFixed(2)}`,
        };
      },
      captionHtml: 'Highlighting shifts element by element without copying values, running strictly in O(n) steps.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why never initialize `max = 0`?', bodyHtml: 'If an array holds strictly negative numbers (`-12, -5, -9`), initializing `max = 0` returns wrong `0`!' },
      { glyph: 'B.', titleHtml: 'Array decay to pointer.', bodyHtml: 'Passing `arr` to a function transmits only its base address `&arr[0]`—pass length `n` separately.' },
    ],
    colophonLeft: '1-D LINEAR SCAN · LE-4',
    colophonRight: 'O(N) PASS · IN-PLACE MIN / MAX / AVG',
  },

  /* LE-5: 2-D Matrix Multiplication & Transpose */
  'pps:1:1': {
    id: 'pps-le5',
    over: 'DATA STRUCTURES · LE-5 · 2-D MATRICES',
    titleHtml: 'Matrix <em>Multiply</em>',
    dek: 'DOT-PRODUCTING ROW i OF MATRIX A AGAINST COLUMN j OF MATRIX B INSIDE THREE NESTED LOOPS PLUS ROW-COLUMN TRANSPOSE SWAP.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M18,16 L12,16 L12,48 L18,48 M46,16 L52,16 L52,48 L46,48" fill="none" stroke="#26201A" stroke-width="1.8"/><circle cx="24" cy="26" r="2.2" fill="#26201A"/><circle cx="40" cy="26" r="2.2" fill="#B9501F"/><circle cx="24" cy="38" r="2.2" fill="#B9501F"/><circle cx="40" cy="38" r="2.2" fill="#26201A"/></svg>`,
    bench: {
      sectionTitle: 'TRIPLE NESTED LOOP ARCHITECTURE',
      sectionTag: 'O(N³) DOT PRODUCT',
      tabLabel: 'FLOWCHART I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const kLim = Math.round(p.cellIdx ?? 0);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="dim" tabindex="0">
            <rect class="hl" x="62" y="102" width="170" height="68" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="147" y="140" text-anchor="middle">CHECK c₁ == r₂</text>
          </g>
          <g class="part" data-p="zero" tabindex="0">
            <rect class="hl" x="315" y="102" width="180" height="68" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="405" y="140" text-anchor="middle">ZERO C[i][j] = 0</text>
          </g>
          <g class="part" data-p="mac" tabindex="0">
            <rect class="hl" x="575" y="96" width="235" height="80" rx="4" fill="rgba(214,149,31,.2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="692" y="130" text-anchor="middle">C[i][j] += A[i][k]*B[k][j]</text>
            <text class="lbl" x="692" y="154" text-anchor="middle">TARGET CELL #${kLim}</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M232,136 L315,136 M495,136 L575,136"/>
        `;
      },
      parts: {
        dim: '<b>Compatibility Guard (c₁ == r₂)</b> — multiplication fails unless inner dimensions match.',
        zero: '<b>Accumulator Zeroing</b> — MUST reset C[i][j] = 0 before inner k-loop adds products.',
        mac: '<b>Inner Multiply-Accumulate</b> — walks Row i of A across Column j of B in lockstep.',
      },
      defaultNote: 'Hover matrix stages, then pick target output cell index below to highlight exact Row × Column dot product.',
      traceLabel: 'TRACE LOOPS',
      captionHtml: 'Inner k-loop sweeps row-wise across A and column-wise down B simultaneously.',
    },
    model: {
      sectionTitle: 'ROW-MAJOR 2-D MEMORY & TRANSPOSE',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="65" y="75" width="120" height="120" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <rect x="275" y="75" width="120" height="120" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <rect x="65" y="75" width="120" height="40" fill="rgba(214,149,31,.35)"/>
        <rect x="275" y="75" width="40" height="120" fill="rgba(185,80,31,.25)"/>
        <text class="lbl" x="125" y="218" text-anchor="middle">ROW i OF A</text>
        <text class="lbl" x="335" y="218" text-anchor="middle">COL j OF B</text>
      `,
      captionHtml: 'Transpose flips `T[j][i] = A[i][j]`; multiplication computes `sum_k A[i][k] * B[k][j]`.',
      equations: [
        { num: '(i)', html: 'Compatibility condition: A<sub>m×p</sub> · B<sub>p×n</sub> = C<sub>m×n</sub>.' },
        { num: '(ii)', html: 'Transpose rule: <i>T</i>[<i>j</i>][<i>i</i>] = <i>A</i>[<i>i</i>][<i>j</i>] (`0 <= i < r, 0 <= j < c`).' },
        { num: '(iii)', html: 'Nested complexity: <i>O</i>(<i>m</i> · <i>p</i> · <i>n</i>) multiply-adds.' },
      ],
    },
    live: {
      sectionTitle: '2×2 DOT PRODUCT & TRANSPOSE, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— select output entry C[i][j] (0..3) to trace exact multiply-add terms —',
      controls: [
        {
          id: 'cellIdx',
          label: 'OUTPUT ELEMENT C[i][j]',
          min: 0,
          max: 3,
          step: 1,
          defaultValue: 0,
          unit: '',
          presets: [
            { label: 'C[0][0]', value: 0 },
            { label: 'C[0][1]', value: 1 },
            { label: 'C[1][0]', value: 2 },
            { label: 'C[1][1]', value: 3 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const A = [[1, 2], [3, 4]];
        const B = [[5, 6], [7, 8]];
        const c = Math.round(params.cellIdx ?? 0);
        const i = Math.floor(c / 2), j = c % 2;
        const t1 = A[i][0] * B[0][j], t2 = A[i][1] * B[1][j];
        drawMemoryBoxes(ctx, W, H, dpr, [
          { lbl: `A[${i}][0]·B[0][${j}]`, val: `${A[i][0]}×${B[0][j]}=${t1}` },
          { lbl: `A[${i}][1]·B[1][${j}]`, val: `${A[i][1]}×${B[1][j]}=${t2}` },
          { lbl: `C[${i}][${j}]`, val: String(t1 + t2), hi: true },
        ]);
        return `C[${i}][${j}] = (${A[i][0]}·${B[0][j]}) + (${A[i][1]}·${B[1][j]}) = <span class="hit">${t1 + t2}</span>`;
      },
      secondaryTitleLeft: 'RESULT MATRIX & TRANSPOSE',
      secondaryTitleRight: 'C = A·B  |  Aᵀ',
      renderSecondary: (ctx, W, H) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '11px "IBM Plex Mono", monospace';
        ctx.fillText('A=[[1,2],[3,4]] × B=[[5,6],[7,8]]', 16, 28);
        ctx.fillText('Product C = [[19, 22], [43, 50]]', 16, 52);
        ctx.fillText('Transpose A^T = [[1, 3], [2, 4]]', 16, 76);
      },
      tableHeaderLeft: 'ALL 4 OUTPUT CELLS',
      tableHeaderRightHtml: 'Row × Column Sums',
      computeTable: () => {
        const A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]];
        const vals = [0, 1, 2, 3].map((idx) => {
          const i = Math.floor(idx / 2), j = idx % 2;
          const v = A[i][0] * B[0][j] + A[i][1] * B[1][j];
          return {
            label: `C[${i}][${j}]`,
            glyphSvg: barGlyphSvg(v / 55, PLATE_GOLD),
            value: `${A[i][0]}×${B[0][j]}+${A[i][1]}×${B[1][j]} = ${v}`,
          };
        });
        return {
          rows: vals,
          summaryLeftHtml: `Aᵀ diagonal swaps off-elements`,
          summaryRight: `A[0][1]=2 ↔ A[1][0]=3`,
        };
      },
      captionHtml: 'Every single product term builds sequentially inside `k = 0..p−1` before assigning `C[i][j]`.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why pass column size `B[][10]`?', bodyHtml: 'C computes row offsets at compile time using `base + (i * COLS + j) * sizeof(int)`—so COLS must be specified.' },
      { glyph: 'B.', titleHtml: 'Zero uninitialized garbage!', bodyHtml: 'Local stack matrix `C` holds random RAM garbage until `C[i][j] = 0;` resets each accumulator.' },
    ],
    colophonLeft: '2-D MATRICES · LE-5',
    colophonRight: 'TRIPLE LOOP DOT PRODUCT · TRANSPOSE',
  },

  /* LE-6: Pointer Arithmetic & String Reversal */
  'pps:1:2': {
    id: 'pps-le6',
    over: 'POINTERS & STRINGS · LE-6 · NULL TERMINATOR',
    titleHtml: 'Pointers &amp; <em>Strings</em>',
    dek: 'WALKING TWO CHAR POINTERS (*left, *right) FROM BOTH ENDS UNTIL THEY MEET TO REVERSE A STRING IN PLACE BEFORE COUNTING VOWELS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="10" y="24" width="44" height="16" fill="none" stroke="#26201A" stroke-width="1.5"/><text x="32" y="36" font-size="10" text-anchor="middle" fill="#B9501F">*p \\0</text></svg>`,
    bench: {
      sectionTitle: 'TWO-POINTER IN-PLACE SWAP',
      sectionTag: 'STOP AT \\0',
      tabLabel: 'FLOWCHART I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const st = Math.round(p.step ?? 1);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="arr" tabindex="0">
            <rect class="hl" x="150" y="102" width="580" height="58" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="440" y="136" text-anchor="middle">['S']['T']['U']['D']['Y']['\\0'] · STEP ${st}</text>
          </g>
          <g class="part" data-p="ptrs" tabindex="0">
            <text class="lbl" x="250" y="198" text-anchor="middle">*l (Walk →)</text>
            <text class="lbl" x="610" y="198" text-anchor="middle">*r (Walk ←)</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M250,182 L250,160 M610,182 L610,160"/>
        `;
      },
      parts: {
        arr: '<b>Null-terminated char buffer</b> — ASCII bytes ending strictly at sentinel `\\0` (0x00).',
        ptrs: '<b>Pointer Cursors *l and *r</b> — step inward by 1 byte (`sizeof(char) == 1`), swapping until `l >= r`.',
      },
      defaultNote: 'Hover char array and pointers, then step swap iteration (0–2) below.',
      traceLabel: 'TRACE SWAPS',
      captionHtml: 'Reversing stops strictly BEFORE trailing `\\0` so the C string stays cleanly terminated.',
    },
    model: {
      sectionTitle: 'BYTE POINTER ARITHMETIC',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="65" y="95" width="330" height="54" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <text class="lbl" x="108" y="126" text-anchor="middle">'S'</text>
        <text class="lbl" x="174" y="126" text-anchor="middle">'T'</text>
        <text class="lbl" x="235" y="126" text-anchor="middle">'U'</text>
        <text class="lbl" x="298" y="126" text-anchor="middle">'D'</text>
        <text class="lbl" x="358" y="126" text-anchor="middle">'\\0'</text>
        <text class="lbl" x="230" y="194" text-anchor="middle">char *p; p++ ADVANCES +1 BYTE</text>
      `,
      captionHtml: 'Pointer `p + 1` steps cleanly by `sizeof(*p)`, whereas never touch or move `\\0` to index 0!',
      equations: [
        { num: '(i)', html: 'String length: increment `*p` until `*p == \'\\0\'` (`n` characters).' },
        { num: '(ii)', html: 'In-place swap: `tmp = *l; *l++ = *r; *r-- = tmp;` (`O(1)` extra space).' },
        { num: '(iii)', html: 'Vowel/consonant test: normalize lowercase first, check `\'a\'..\'z\'` before classifying.' },
      ],
    },
    live: {
      sectionTitle: 'IN-PLACE CHAR SWAP, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— slide swap step (0, 1, 2) on string "STUDY" —',
      controls: [
        {
          id: 'step',
          label: 'SWAP STEP',
          min: 0,
          max: 2,
          step: 1,
          defaultValue: 1,
          unit: '',
          presets: [
            { label: '0 Start', value: 0 },
            { label: '1 Swap 0↔4', value: 1 },
            { label: '2 Done', value: 2 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const st = Math.round(params.step ?? 1);
        const states = [
          ['S', 'T', 'U', 'D', 'Y', '\\0'],
          ['Y', 'T', 'U', 'D', 'S', '\\0'],
          ['Y', 'D', 'U', 'T', 'S', '\\0'],
        ];
        const chs = states[st] ?? states[1];
        drawMemoryBoxes(
          ctx,
          W,
          H,
          dpr,
          chs.map((c, idx) => ({
            lbl: `[${idx}]`,
            val: c,
            hi: st > 0 && (idx === st - 1 || idx === 5 - st),
          }))
        );
        return `Buffer = <b>"${chs.slice(0, 5).join('')}"</b> · Null byte intact at index 5 · <span class="hit">Vowels = 1 (U), Consonants = 4</span>`;
      },
      secondaryTitleLeft: 'CHAR FREQUENCY BREAKDOWN',
      secondaryTitleRight: '1 VOWEL · 4 CONSONANTS',
      renderSecondary: (ctx, W) => {
        ctx.fillStyle = PLATE_GOLD;
        ctx.fillRect(16, 26, (W - 32) * 0.2, 26);
        ctx.fillStyle = PLATE_TEAL;
        ctx.fillRect(16 + (W - 32) * 0.2, 26, (W - 32) * 0.8, 26);
        ctx.strokeStyle = PLATE_INK;
        ctx.strokeRect(16, 26, W - 32, 26);
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillText('Vowels: 1 ("U")   |   Consonants: 4 ("Y,D,T,S")   |   Sentinels: \\0', 16, 72);
      },
      tableHeaderLeft: 'SWAP PAIRS',
      tableHeaderRightHtml: 'l = str, r = str + len − 1',
      computeTable: () => ({
        rows: [
          { label: 'Step 0', glyphSvg: barGlyphSvg(0.2, PLATE_GOLD), value: '"STUDY" (l=0, r=4)' },
          { label: 'Step 1', glyphSvg: barGlyphSvg(0.6, PLATE_RUST), value: 'Swap S↔Y → "YTUDS"' },
          { label: 'Step 2', glyphSvg: barGlyphSvg(1.0, PLATE_TEAL), value: 'Swap T↔D → "YDUTS"' },
          { label: 'Halt', glyphSvg: barGlyphSvg(1.0, PLATE_TEAL), value: 'l=2 == r=2 (Center U fixed)' },
        ],
        summaryLeftHtml: `Sentinel Null Byte`,
        summaryRight: `Untouched at str[5] = '\\0'`,
      }),
      captionHtml: 'Zero secondary string array allocated—in-place swapping halves memory overhead cleanly.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why `gets()` was removed from C11?', bodyHtml: 'Unbounded `gets()` overflows stack memory; always use safe `fgets(str, sizeof(str), stdin)` and trim `\\n`.' },
      { glyph: 'B.', titleHtml: 'Watch non-letter punctuation!', bodyHtml: 'Never count spaces or digits as consonants—check `isalpha()` range `' + "'a'..'z'" + '` first.' },
    ],
    colophonLeft: 'POINTERS & STRINGS · LE-6',
    colophonRight: 'IN-PLACE TWO-POINTER SWAP · \\0 GUARD',
  },

  /* LE-7: Recursion vs Iteration (Factorial & GCD) */
  'pps:2:0': {
    id: 'pps-le7',
    over: 'FUNCTIONS · LE-7 · CALL STACK VS LOOP',
    titleHtml: 'Recursion &amp; <em>GCD</em>',
    dek: 'TRACING FUNCTION CALL FRAMES PILING ON THE STACK DOWN TO THE BASE CASE N == 0 AND COMPARING EUCLIDIAN MODULO GCD STEP REDUCTIONS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="14" y="14" width="36" height="9" fill="none" stroke="#26201A" stroke-width="1.4"/><rect x="14" y="27" width="36" height="9" fill="none" stroke="#D6951F" stroke-width="1.6"/><rect x="14" y="40" width="36" height="9" fill="none" stroke="#B9501F" stroke-width="1.6"/></svg>`,
    bench: {
      sectionTitle: 'STACK FRAME GROWTH vs O(1) ITERATION',
      sectionTag: 'LIFO CALL STACK',
      tabLabel: 'STACK I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const n = Math.round(p.factN ?? 5);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="base" tabindex="0">
            <rect class="hl" x="62" y="102" width="165" height="68" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="144" y="140" text-anchor="middle">IF (n&lt;=1) RETURN 1</text>
          </g>
          <g class="part" data-p="push" tabindex="0">
            <rect class="hl" x="320" y="88" width="225" height="94" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="432" y="128" text-anchor="middle">PUSH STACK (${n} FRAMES)</text>
            <text class="lbl" x="432" y="154" text-anchor="middle">n * fact(n - 1)</text>
          </g>
          <g class="part" data-p="euclid" tabindex="0">
            <rect class="hl" x="625" y="102" width="190" height="68" rx="4" fill="rgba(30,110,103,.18)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="720" y="140" text-anchor="middle">gcd(a,b) = gcd(b, a%b)</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M227,136 L320,136"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M545,136 L625,136"/>
        `;
      },
      parts: {
        base: '<b>Stopping Base Case</b> — mandatory guard preventing infinite recursion and stack overflow crash.',
        push: '<b>Activation Stack Frames</b> — each call reserves local return address and `n` until unwinding starts.',
        euclid: '<b>Euclid Modulo Recursion</b> — tail-reduces pairs sharply in O(log min(a,b)) divisions.',
      },
      defaultNote: 'Hover call stack parts, then vary N below to see stack depth & factorial overflow margin.',
      traceLabel: 'TRACE UNWIND',
      captionHtml: 'Recursion suspends multiply until base case returns `1`, unwinding backward from innermost call out.',
    },
    model: {
      sectionTitle: 'STACK UNWINDING & EUCLID TRACE',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="85" y="50" width="125" height="34" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <rect x="85" y="92" width="125" height="34" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <rect x="85" y="134" width="125" height="34" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <rect x="85" y="176" width="125" height="34" fill="rgba(214,149,31,.35)" stroke="var(--plate-accent-2)"/>
        <text class="lbl" x="147" y="72" text-anchor="middle">fact(3)</text>
        <text class="lbl" x="147" y="114" text-anchor="middle">fact(2)</text>
        <text class="lbl" x="147" y="156" text-anchor="middle">fact(1) → 1</text>
        <text class="lbl" x="147" y="198" text-anchor="middle">UNWIND = 6</text>
        <text class="lbl" x="330" y="135" text-anchor="middle">O(N) STACK RAM</text>
      `,
      captionHtml: 'Iterative loops reuse 1 variable frame (`O(1)` memory); recursive calls consume `O(n)` call stack frames.',
      equations: [
        { num: '(i)', html: 'Factorial base + step: `fact(0) = 1`; `fact(n) = n * fact(n-1)`.' },
        { num: '(ii)', html: 'Euclid GCD: `gcd(a, b) = (b == 0) ? a : gcd(b, a % b)`.' },
        { num: '(iii)', html: 'Data type ceiling: `12!` fits 32-bit signed `int`; use `unsigned long long` up to `20!`.' },
      ],
    },
    live: {
      sectionTitle: 'CALL STACK FRAMES, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— drag integer N (1..10) to view stack depth & factorial product —',
      controls: [
        {
          id: 'factN',
          label: 'INPUT INTEGER N',
          min: 1,
          max: 10,
          step: 1,
          defaultValue: 5,
          unit: '',
          presets: [
            { label: 'N=3', value: 3 },
            { label: 'N=5', value: 5 },
            { label: 'N=7', value: 7 },
            { label: 'N=10', value: 10 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const n = Math.round(params.factN ?? 5);
        let prod = 1;
        for (let k = 2; k <= n; k++) prod *= k;
        const frames = Array.from({ length: Math.min(6, n) }, (_, i) => ({
          lbl: `f(${n - i})`,
          val: i === Math.min(6, n) - 1 ? 'base' : `wait`,
          hi: i === Math.min(6, n) - 1,
        }));
        drawMemoryBoxes(ctx, W, H, dpr, frames);
        return `fact(${n}) = <b>${prod.toLocaleString()}</b> · Stack Depth = <b>${n} frames</b> · <span class="hit">gcd(48,18) = 6 (3 calls)</span>`;
      },
      secondaryTitleLeft: 'ITERATIVE VS RECURSIVE MEMORY',
      secondaryTitleRight: 'O(1) LOOP VS O(N) STACK',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'N', 'Frames');
        const cn = Math.round(params.factN ?? 5);
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(28, H - 18);
        ctx.lineTo(W - 14, 14);
        ctx.stroke();
        ctx.strokeStyle = PLATE_TEAL;
        ctx.beginPath();
        ctx.moveTo(28, H - 22);
        ctx.lineTo(W - 14, H - 22);
        ctx.stroke();
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(28 + ((cn - 1) / 9) * (W - 42), H - 18 - ((cn - 1) / 9) * (H - 32), 4, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'FACTORIAL & EUCLID TRACE',
      tableHeaderRightHtml: 'Check Overflow Ceiling',
      computeTable: (params) => {
        const cn = Math.round(params.factN ?? 5);
        return {
          rows: [
            { label: 'fact(3)', glyphSvg: barGlyphSvg(0.15, PLATE_GOLD), value: '6 (3 frames)' },
            { label: 'fact(5)', glyphSvg: barGlyphSvg(0.35, PLATE_GOLD), value: '120 (5 frames)' },
            { label: 'fact(7)', glyphSvg: barGlyphSvg(0.65, PLATE_GOLD), value: '5040 (7 frames)' },
            { label: 'gcd(48,18)', glyphSvg: barGlyphSvg(0.5, PLATE_TEAL), value: '→ (18,12) → (12,6) → 6' },
            { label: '13! int32', glyphSvg: barGlyphSvg(1.0, PLATE_RUST), value: 'OVERFLOW (>2.1B)' },
          ],
          summaryLeftHtml: `Stack RAM at N = ${cn}`,
          summaryRight: `${cn} frames vs 1 frame iterative`,
        };
      },
      captionHtml: 'Iterative Euclid loop executes in just O(1) memory while sharing O(log N) division speed.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'What causes Stack Overflow?', bodyHtml: 'Calling a negative number without `if (n <= 1)` guard keeps pushing stack frames until process RAM exhausts.' },
      { glyph: 'B.', titleHtml: 'Why Euclid swaps automatically?', bodyHtml: 'If `a < b`, first modulo `a % b == a`, so `gcd(b, a)` automatically orders larger first.' },
    ],
    colophonLeft: 'RECURSION & GCD · LE-7',
    colophonRight: 'STACK FRAMES · EUCLID MODULO TRACE',
  },

  /* LE-8: Call by Value vs Call by Reference */
  'pps:2:1': {
    id: 'pps-le8',
    over: 'MEMORY PASSING · LE-8 · VALUE VS POINTER',
    titleHtml: 'Value vs <em>Reference</em>',
    dek: 'CONTRASTING LOCAL PHOTOCOPY ARGUMENTS (CALL BY VALUE) AGAINST DEREFERENCED ADDRESS POINTERS (*a, *b) THAT MUTATE CALLER VARIABLES.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="10" y="18" width="16" height="28" fill="none" stroke="#26201A" stroke-width="1.5"/><rect x="38" y="18" width="16" height="28" fill="none" stroke="#B9501F" stroke-width="1.6"/><path d="M26,32 L38,32" stroke="#D6951F" stroke-width="2"/></svg>`,
    bench: {
      sectionTitle: 'CALLER MAIN vs SWAP FRAME',
      sectionTag: '& ADDRESS VS COPY',
      tabLabel: 'MEMORY I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const refMode = Math.round(p.byRef ?? 1) === 1;
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="main" tabindex="0">
            <rect class="hl" x="75" y="96" width="230" height="98" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="190" y="132" text-anchor="middle">MAIN: x=5, y=9</text>
            <text class="lbl" x="190" y="160" text-anchor="middle">${refMode ? 'AFTER: x=9, y=5!' : 'AFTER: x=5, y=9'}</text>
          </g>
          <g class="part" data-p="fn" tabindex="0">
            <rect class="hl" x="520" y="96" width="275" height="98" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="657" y="132" text-anchor="middle">${refMode ? 'swap(int *a, int *b)' : 'swap(int a, int b)'}</text>
            <text class="lbl" x="657" y="160" text-anchor="middle">${refMode ? 'EDITS *a, *b AT &amp;x, &amp;y' : 'EDITS LOCAL COPIES'}</text>
          </g>
          <path class="ray-alt" marker-end="url(#ar)" d="M305,145 L520,145"/>
        `;
      },
      parts: {
        main: '<b>Caller Stack Variables (x, y)</b> — remain completely untouched by Call by Value copies.',
        fn: '<b>Callee Swap Parameters</b> — Call by Reference receives `&x, &y` addresses to mutate original memory via `*a, *b`.',
      },
      defaultNote: 'Hover stack frames, then flip Value vs Reference mode below to compare caller side-effects.',
      traceLabel: 'TRACE POINTERS',
      captionHtml: 'Passing pointers gives swap() direct write access to main() addresses; value copies die when swap() returns.',
    },
    model: {
      sectionTitle: 'COPY VALUE vs ADDRESS DEREFERENCE',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="45" y="65" width="160" height="145" fill="rgba(185,80,31,.12)" stroke="var(--plate-accent-2)" stroke-width="1.5"/>
        <text class="lbl" x="125" y="108" text-anchor="middle">VALUE: f(x, y)</text>
        <text class="lbl" x="125" y="150" text-anchor="middle">COPY ONLY</text>
        <text class="lbl" x="125" y="182" text-anchor="middle">x, y UNCHANGED</text>
        <rect x="255" y="65" width="160" height="145" fill="rgba(30,110,103,.15)" stroke="#1E6E67" stroke-width="1.5"/>
        <text class="lbl" x="335" y="108" text-anchor="middle">REF: f(&amp;x, &amp;y)</text>
        <text class="lbl" x="335" y="150" text-anchor="middle">*a = *b;</text>
        <text class="lbl" x="335" y="182" text-anchor="middle">CALLER SWAPPED!</text>
      `,
      captionHtml: 'Star `*p` reads/writes the target box whose address was fetched via ampersand `&x`.',
      equations: [
        { num: '(i)', html: 'Value swap: `void swapV(int a, int b)` alters only local copies `a, b`.' },
        { num: '(ii)', html: 'Reference swap: `void swapR(int *a, int *b)` updates caller addresses `*a, *b`.' },
        { num: '(iii)', html: 'Array update: `void update(int arr[], int n)` ALREADY passes `&arr[0]` implicitly.' },
      ],
    },
    live: {
      sectionTitle: 'MEMORY STATE COMPARISON, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— toggle between Call by Value (0) and Call by Reference (1) —',
      controls: [
        {
          id: 'byRef',
          label: 'PASSING MODE (0=Value, 1=Reference)',
          min: 0,
          max: 1,
          step: 1,
          defaultValue: 1,
          unit: 'mode',
          presets: [
            { label: '0 · Call by Value', value: 0 },
            { label: '1 · Call by Ref', value: 1 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const ref = Math.round(params.byRef ?? 1) === 1;
        drawMemoryBoxes(ctx, W, H, dpr, [
          { lbl: 'main x', val: ref ? '9' : '5', hi: ref },
          { lbl: 'main y', val: ref ? '5' : '9', hi: ref },
          { lbl: ref ? 'param *a' : 'copy a', val: '9' },
          { lbl: ref ? 'param *b' : 'copy b', val: '5' },
        ]);
        return `Mode: <b>${ref ? 'Call by Reference (&x, &y)' : 'Call by Value (x, y)'}</b> · <span class="hit">main(x,y) = (${ref ? '9, 5' : '5, 9'})</span>`;
      },
      secondaryTitleLeft: 'ARGUMENT PASS SUMMARY',
      secondaryTitleRight: 'WHEN TO USE EACH',
      renderSecondary: (ctx, W) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10.5px "IBM Plex Mono", monospace';
        ctx.fillText('By Value : protects caller data from unintended edits', 16, 32);
        ctx.fillText('By Ref   : swap, multi-returns, giant arrays (zero copy)', 16, 60);
      },
      tableHeaderLeft: 'OPERATOR ROLES',
      tableHeaderRightHtml: '&amp; vs *',
      computeTable: (params) => {
        const ref = Math.round(params.byRef ?? 1) === 1;
        return {
          rows: [
            { label: '&x', glyphSvg: barGlyphSvg(0.4, PLATE_GOLD), value: 'Address of x (0x1000)' },
            { label: 'int *p', glyphSvg: barGlyphSvg(0.6, PLATE_BLUE), value: 'Pointer storing 0x1000' },
            { label: '*p', glyphSvg: barGlyphSvg(0.9, PLATE_TEAL), value: 'Value inside box at 0x1000' },
            { label: 'Result', glyphSvg: barGlyphSvg(ref ? 1.0 : 0.15, ref ? PLATE_TEAL : PLATE_RUST), value: ref ? 'main mutated cleanly' : 'main untouched' },
          ],
          summaryLeftHtml: `Array parameter int arr[]`,
          summaryRight: `Decays to pointer (in-place)`,
        };
      },
      captionHtml: 'Arrays always decay into reference pointers automatically, whereas scalar ints require explicit `&`.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why swap needs a `temp` variable?', bodyHtml: 'Writing `*a = *b;` directly overwrites `*a` forever unless a temporary backup holds its old value.' },
      { glyph: 'B.', titleHtml: 'Avoid wild/uninitialized pointers!', bodyHtml: 'Never write `*p = 5;` before assigning `p = &x;` or valid `malloc` memory.' },
    ],
    colophonLeft: 'VALUE VS REFERENCE · LE-8',
    colophonRight: 'SCALAR COPIES · POINTER DEREFERENCE',
  },

  /* LE-9: Structures & Unions Memory Comparison */
  'pps:3:0': {
    id: 'pps-le9',
    over: 'COMPOSITE TYPES · LE-9 · STRUCT VS UNION',
    titleHtml: 'Struct vs <em>Union</em>',
    dek: 'PACKING EMPLOYEE ID, SALARY, AND BAND INTO SIDE-BY-SIDE STRUCT MEMORY VS OVERLAPPED SHARED UNION STORAGE WITH SIZEOF() PROOF.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="10" y="16" width="44" height="12" fill="none" stroke="#26201A" stroke-width="1.5"/><rect x="10" y="36" width="18" height="12" fill="#D6951F" fill-opacity=".45" stroke="#B9501F" stroke-width="1.6"/></svg>`,
    bench: {
      sectionTitle: 'MEMORY LAYOUT COMPARISON',
      sectionTag: 'SIZEOF() CHECK',
      tabLabel: 'MEMORY I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const unionMode = Math.round(p.typeMode ?? 0) === 1;
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="st" tabindex="0">
            <rect class="hl" x="75" y="96" width="320" height="76" fill="${!unionMode ? 'rgba(214,149,31,.25)' : 'var(--plate-paper-2)'}" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="235" y="128" text-anchor="middle">struct { int id; double pay; char band; }</text>
            <text class="lbl" x="235" y="152" text-anchor="middle">SIDE-BY-SIDE = 24 BYTES (WITH ALIGN PAD)</text>
          </g>
          <g class="part" data-p="un" tabindex="0">
            <rect class="hl" x="500" y="96" width="290" height="76" fill="${unionMode ? 'rgba(185,80,31,.22)' : 'var(--plate-wash)'}" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="645" y="128" text-anchor="middle">union { int id; double pay; char band; }</text>
            <text class="lbl" x="645" y="152" text-anchor="middle">SHARED SLOT = 8 BYTES (LARGEST MEMBER)</text>
          </g>
        `;
      },
      parts: {
        st: '<b>struct Employee</b> — grants EVERY field its own distinct byte slot, keeping all fields simultaneously readable.',
        un: '<b>union Tag</b> — overlays all fields onto byte 0; writing one field overwrites the others, costing only max(member) bytes.',
      },
      defaultNote: 'Hover struct vs union blocks, then toggle Mode below to see exact alignment & byte overlap.',
      traceLabel: 'TRACE BYTES',
      captionHtml: 'Compilers align 8-byte `double` on 8-byte addresses, adding padding bytes inside `struct`.',
    },
    model: {
      sectionTitle: 'ALIGNMENT PADDING & SHARED SLOTS',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="45" y="65" width="370" height="44" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <text class="lbl" x="230" y="92" text-anchor="middle">STRUCT: [id:4B][pad:4B][double:8B][c:1B][pad:7B] = 24B</text>
        <rect x="45" y="165" width="160" height="44" fill="rgba(185,80,31,.25)" stroke="var(--plate-accent-2)" stroke-width="1.5"/>
        <text class="lbl" x="230" y="192" text-anchor="middle">UNION: [double:8B SHARED] = 8B</text>
      `,
      captionHtml: 'Only the most recently written union member remains valid to read.',
      equations: [
        { num: '(i)', html: '`sizeof(struct) >= sum(sizeof(members))` due to CPU alignment padding.' },
        { num: '(ii)', html: '`sizeof(union) == max(sizeof(members))` rounded up to largest alignment.' },
        { num: '(iii)', html: 'Employee payroll uses `struct` because name, ID, and salary coexist simultaneously.' },
      ],
    },
    live: {
      sectionTitle: 'STRUCT VS UNION BYTE MAP, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— toggle between struct (0) and union (1) byte footprints —',
      controls: [
        {
          id: 'typeMode',
          label: 'LAYOUT (0=Struct, 1=Union)',
          min: 0,
          max: 1,
          step: 1,
          defaultValue: 0,
          unit: '',
          presets: [
            { label: '0 · struct (24 B)', value: 0 },
            { label: '1 · union (8 B)', value: 1 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const isUnion = Math.round(params.typeMode ?? 0) === 1;
        drawMemoryBoxes(
          ctx,
          W,
          H,
          dpr,
          isUnion
            ? [{ lbl: '0..7 SHARED', val: 'id / pay / band (8 B)', hi: true }]
            : [
                { lbl: '0..3', val: 'id (4B)' },
                { lbl: '4..7', val: 'pad (4B)' },
                { lbl: '8..15', val: 'pay (8B)', hi: true },
                { lbl: '16..23', val: 'band+pad' },
              ]
        );
        return `Selected: <b>${isUnion ? 'union (8 bytes)' : 'struct (24 bytes)'}</b> · <span class="hit">${isUnion ? '1 active field at a time' : 'All 3 fields safely live'}</span>`;
      },
      secondaryTitleLeft: 'MEMORY RATIO COMPARISON',
      secondaryTitleRight: '24 BYTES VS 8 BYTES',
      renderSecondary: (ctx, W) => {
        ctx.fillStyle = PLATE_GOLD;
        ctx.fillRect(16, 22, W - 40, 20);
        ctx.fillStyle = PLATE_RUST;
        ctx.fillRect(16, 52, (W - 40) * (8 / 24), 20);
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillText('struct: 24 B   |   union: 8 B (3× smaller)', 16, 86);
      },
      tableHeaderLeft: 'MEMBER ALLOCATION',
      tableHeaderRightHtml: '64-bit LP64 Rules',
      computeTable: (params) => {
        const u = Math.round(params.typeMode ?? 0) === 1;
        return {
          rows: [
            { label: 'int id', glyphSvg: barGlyphSvg(0.25, PLATE_GOLD), value: '4 bytes' },
            { label: 'double pay', glyphSvg: barGlyphSvg(0.5, PLATE_BLUE), value: '8 bytes' },
            { label: 'char band', glyphSvg: barGlyphSvg(0.1, PLATE_TEAL), value: '1 byte' },
            { label: 'Total sizeof', glyphSvg: barGlyphSvg(u ? 0.33 : 1.0, u ? PLATE_TEAL : PLATE_RUST), value: u ? '8 bytes' : '24 bytes (padded)' },
          ],
          summaryLeftHtml: `100-employee array RAM`,
          summaryRight: `${u ? '800' : '2400'} bytes total`,
        };
      },
      captionHtml: 'Unions slash memory overhead in variant packets, while structs anchor persistent records.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Always test with `sizeof()`!', bodyHtml: 'Exact struct padding varies across 32-bit vs 64-bit compilers—never hardcode magic byte offsets.' },
      { glyph: 'B.', titleHtml: 'Accessing struct via pointer.', bodyHtml: 'Use arrow `ptr->pay` when holding `struct Emp *ptr`, and dot `e.pay` on value instances.' },
    ],
    colophonLeft: 'STRUCT VS UNION · LE-9',
    colophonRight: 'ALIGNMENT PADDING · SHARED UNION SLOT',
  },

  /* LE-10: File Handling (Write/Read & Keyword Search) */
  'pps:3:1': {
    id: 'pps-le10',
    over: 'PERSISTENT I/O · LE-10 · TEXT FILE STREAMS',
    titleHtml: 'File <em>Handling</em>',
    dek: 'PERSISTING STUDENT RECORDS VIA FOPEN / FPRINTF / FSCANF, SCANNING LINES FOR KEYWORDS VIA FGETS + STRSTR, AND CHECKING NULL SAFELY.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M16,12 L38,12 L48,22 L48,52 L16,52 Z" fill="none" stroke="#26201A" stroke-width="1.6"/><line x1="22" y1="28" x2="42" y2="28" stroke="#D6951F" stroke-width="1.6"/><line x1="22" y1="38" x2="38" y2="38" stroke="#26201A" stroke-width="1.6"/></svg>`,
    bench: {
      sectionTitle: 'DISK STREAM LIFECYCLE',
      sectionTag: 'FILE *FP PIPELINE',
      tabLabel: 'STREAM I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const mode = ['"w" Write', '"r" Read', '"a" Append'][Math.round(p.fileMode ?? 1)];
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="open" tabindex="0">
            <rect class="hl" x="62" y="102" width="165" height="68" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="144" y="140" text-anchor="middle">fopen(${mode})</text>
          </g>
          <g class="part" data-p="nullchk" tabindex="0">
            <polygon class="hl" points="355,88 430,136 355,184 280,136" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="355" y="140" text-anchor="middle">fp == NULL?</text>
          </g>
          <g class="part" data-p="rw" tabindex="0">
            <rect class="hl" x="495" y="102" width="185" height="68" rx="4" fill="rgba(214,149,31,.22)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="587" y="140" text-anchor="middle">fgets + strstr / fprintf</text>
          </g>
          <g class="part" data-p="close" tabindex="0">
            <rect class="hl" x="735" y="102" width="100" height="68" rx="4" fill="rgba(30,110,103,.18)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="785" y="140" text-anchor="middle">fclose(fp)</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M227,136 L280,136 M430,136 L495,136 M680,136 L735,136"/>
        `;
      },
      parts: {
        open: '<b>fopen("students.txt", mode)</b> — `"w"` creates/truncates, `"a"` appends end, `"r"` requires existing file.',
        nullchk: '<b>Mandatory NULL Guard</b> — missing read file or denied permission returns NULL before segfault.',
        rw: '<b>Buffered Record Stream</b> — `fprintf` writes structured fields; `fgets` + `strstr` searches substrings safely.',
        close: '<b>fclose(fp)</b> — flushes RAM write buffers cleanly onto disk and frees OS file descriptor.',
      },
      defaultNote: 'Hover stream stages, then switch fopen() mode below to compare file safety behavior.',
      traceLabel: 'TRACE STREAM',
      captionHtml: 'Data buffered in RAM waits until `fclose(fp)` commits bytes cleanly to non-volatile disk storage.',
    },
    model: {
      sectionTitle: 'FILE ACCESS MODES COMPARISON',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <text class="lbl" x="230" y="62" text-anchor="middle">DISK FILE CURSOR POSITION</text>
        <rect x="65" y="88" width="330" height="44" fill="var(--plate-wash)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="230" y="114" text-anchor="middle">"w": ERASES OLD DATA · STARTS AT 0</text>
        <rect x="65" y="148" width="330" height="44" fill="var(--plate-paper-2)" stroke="var(--plate-ink)"/>
        <text class="lbl" x="230" y="174" text-anchor="middle">"a": KEEPS OLD DATA · WRITES AT EOF</text>
      `,
      captionHtml: 'Opening an existing log in `"w"` mode wipes old records immediately—use `"a"` to preserve records.',
      equations: [
        { num: '(i)', html: 'Safe open pattern: `if ((fp = fopen(path, "r")) == NULL) return 1;`.' },
        { num: '(ii)', html: 'Line search: `while (fgets(line, 128, fp)) if (strstr(line, key)) puts(line);`.' },
        { num: '(iii)', html: 'Always pair every successful `fopen` with `fclose(fp)`.' },
      ],
    },
    live: {
      sectionTitle: 'BUFFERED FILE STREAM, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 200,
      defaultProbeHtml: '— select mode 0 ("w"), 1 ("r"), or 2 ("a") to trace buffer behavior —',
      controls: [
        {
          id: 'fileMode',
          label: 'FOPEN MODE (0=w, 1=r, 2=a)',
          min: 0,
          max: 2,
          step: 1,
          defaultValue: 1,
          unit: '',
          presets: [
            { label: '0 · "w" Write', value: 0 },
            { label: '1 · "r" Read', value: 1 },
            { label: '2 · "a" Append', value: 2 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const m = Math.round(params.fileMode ?? 1);
        drawMemoryBoxes(ctx, W, H, dpr, [
          { lbl: 'mode', val: ['"w"', '"r"', '"a"'][m], hi: true },
          { lbl: 'missing', val: m === 1 ? 'NULL!' : 'Create' },
          { lbl: 'cursor', val: m === 2 ? 'EOF' : 'Byte 0' },
          { lbl: 'old data', val: m === 0 ? 'WIPED' : 'KEPT', hi: m === 0 },
        ]);
        return `Mode ${['"w"', '"r"', '"a"'][m]} · <span class="hit">${m === 0 ? 'Truncates existing file to 0 bytes' : m === 1 ? 'Returns NULL if missing' : 'Preserves & writes at end'}</span>`;
      },
      secondaryTitleLeft: 'KEYWORD MATCH PIPELINE',
      secondaryTitleRight: 'FGETS + STRSTR',
      renderSecondary: (ctx) => {
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10.5px "IBM Plex Mono", monospace';
        ctx.fillText('File: "101 Aman 88\\n102 Riya 92"', 14, 30);
        ctx.fillText('strstr(line, "Riya") -> Match on line 2!', 14, 58);
      },
      tableHeaderLeft: 'STANDARD STDIO FUNCTIONS',
      tableHeaderRightHtml: 'Text Record Operations',
      computeTable: () => ({
        rows: [
          { label: 'fopen', glyphSvg: barGlyphSvg(0.3, PLATE_GOLD), value: 'Returns FILE * or NULL' },
          { label: 'fprintf', glyphSvg: barGlyphSvg(0.6, PLATE_BLUE), value: 'Writes formatted record line' },
          { label: 'fgets', glyphSvg: barGlyphSvg(0.8, PLATE_TEAL), value: 'Safe bounded line reader' },
          { label: 'fclose', glyphSvg: barGlyphSvg(1.0, PLATE_RUST), value: 'Flushes buffer & frees lock' },
        ],
        summaryLeftHtml: `EOF sentinel`,
        summaryRight: `fgets returns NULL at end of file`,
      }),
      captionHtml: 'Avoid `while(!feof(fp))` anti-pattern—loop directly on `fgets(...) != NULL` or `fscanf(...) == N`.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why `while(!feof(fp))` reads last line twice?', bodyHtml: '`feof()` only becomes true AFTER a failed read attempt—testing return values directly avoids duplicate trailing reads.' },
      { glyph: 'B.', titleHtml: 'Text vs Binary `rb/wb`.', bodyHtml: 'Text stores ASCII readable lines (`fprintf`); binary writes raw structs directly (`fwrite`/`fread`).' },
    ],
    colophonLeft: 'FILE HANDLING · LE-10',
    colophonRight: 'FOPEN / NULL GUARD / FGETS / FCLOSE',
  },
};
