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

export const BEEE_DIGITAL_SAFETY_PLATES: Record<string, ExperimentPlateSpec> = {
  /* LE-9: CE BJT Input & Output Characteristics */
  'beee:5:8': {
    id: 'beee-le9',
    over: 'ANALOGUE ELECTRONICS · PLATE IX · BIPOLAR TRANSISTOR',
    titleHtml: 'CE BJT <em>Characteristics</em>',
    dek: 'TRACING BASE-EMITTER INPUT (Ib VS Vbe) AND COLLECTOR-EMITTER OUTPUT FAMILIES TO EXTRACT GAIN β = ΔIc / ΔIb IN THE ACTIVE REGION.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="32" r="20" fill="none" stroke="#26201A" stroke-width="1.5"/><line x1="25" y1="20" x2="25" y2="44" stroke="#26201A" stroke-width="2.4"/><line x1="12" y1="32" x2="25" y2="32" stroke="#26201A" stroke-width="1.8"/><line x1="25" y1="27" x2="42" y2="18" stroke="#26201A" stroke-width="1.8"/><line x1="25" y1="37" x2="42" y2="46" stroke="#B9501F" stroke-width="1.8"/></svg>`,
    bench: {
      sectionTitle: 'COMMON-EMITTER BENCH RIG',
      sectionTag: 'NPN BC547',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const ibUa = Math.round(p.ibUa ?? 60);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="vbb" tabindex="0">
            <rect class="hl" x="55" y="108" width="104" height="84" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="107" y="154" text-anchor="middle">V_BB + μA</text>
          </g>
          <g class="part" data-p="bjt" tabindex="0">
            <circle class="hl" cx="440" cy="148" r="34" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <line x1="430" y1="130" x2="430" y2="166" stroke="var(--plate-ink)" stroke-width="3"/>
            <line x1="430" y1="140" x2="458" y2="124" stroke="var(--plate-ink)" stroke-width="2"/>
            <line x1="430" y1="156" x2="458" y2="172" stroke="var(--plate-accent-2)" stroke-width="2"/>
            <text class="lbl" x="440" y="96" text-anchor="middle">CE NPN (Ib=${ibUa} μA)</text>
          </g>
          <g class="part" data-p="vcc" tabindex="0">
            <rect class="hl" x="715" y="108" width="108" height="84" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="769" y="154" text-anchor="middle">V_CC + mA</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M159,148 L406,148"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M769,108 L769,80 L458,80 L458,124"/>
          <path class="ray" d="M458,172 L458,228 L107,228 L107,192 M458,228 L769,228 L769,192"/>
        `;
      },
      parts: {
        vbb: '<b>Input Base Supply + Microammeter</b> — injects controlled microamps Ib through 100 kΩ limiting resistor.',
        bjt: '<b>Common-Emitter NPN Transistor</b> — shared ground emitter lets small Ib modulate huge Ic.',
        vcc: '<b>Collector Supply (0–10 V) + mA</b> — sweeps V_CE across saturation and flat active plateau.',
      },
      defaultNote: 'Hover transistor terminals, then step base current Ib (µA) below to trace Collector output curves.',
      traceLabel: 'TRACE CARRIERS',
      captionHtml: 'Base-emitter stays forward biased (~0.7 V) while reverse collector-base sweeps flat constant-current plateaus.',
    },
    model: {
      sectionTitle: 'CUTOFF, ACTIVE & SATURATION',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="220" x2="405" y2="220" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="65" y1="45" x2="65" y2="235" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <rect x="65" y="45" width="48" height="175" fill="rgba(185,80,31,.12)"/>
        <path d="M65,220 L92,165 L380,154" fill="none" stroke="var(--plate-ink)" stroke-width="1.8"/>
        <path d="M65,220 L96,120 L380,104" fill="none" stroke="var(--plate-accent)" stroke-width="2"/>
        <path d="M65,220 L102,75 L380,58" fill="none" stroke="var(--plate-accent-2)" stroke-width="2"/>
        <text class="lbl" x="240" y="96" text-anchor="middle">ACTIVE (AMPLIFIER · β = Ic/Ib)</text>
        <text class="lbl" x="240" y="248" text-anchor="middle">V_CE (V) · SATURATION &lt; 0.3V</text>
      `,
      captionHtml: 'Rising Ib shifts output Ic proportionally upward by current gain β (typically 80–200).',
      equations: [
        { num: '(i)', html: 'Emitter sum: <i>I</i><sub>E</sub> = <i>I</i><sub>B</sub> + <i>I</i><sub>C</sub>.' },
        { num: '(ii)', html: 'Common-emitter DC/AC gain: β = <i>I</i><sub>C</sub> / <i>I</i><sub>B</sub> = α / (1 − α).' },
        { num: '(iii)', html: 'Dynamic output resistance: <i>r</i><sub>o</sub> = Δ<i>V</i><sub>CE</sub> / Δ<i>I</i><sub>C</sub> (large in active mode).' },
      ],
    },
    live: {
      sectionTitle: 'COLLECTOR OUTPUT CURVES, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— tune base drive Ib (µA) to watch collector current jump proportionally —',
      controls: [
        {
          id: 'ibUa',
          label: 'BASE CURRENT Ib',
          min: 0,
          max: 100,
          step: 20,
          defaultValue: 60,
          unit: 'µA',
          presets: [
            { label: '0 μA Cutoff', value: 0 },
            { label: '40 μA', value: 40 },
            { label: '60 μA', value: 60 },
            { label: '100 μA', value: 100 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const ib = params.ibUa ?? 60;
        const beta = 120;
        const icMa = (beta * ib) / 1000;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const padL = 34 * dpr, padB = 26 * dpr;
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.lineWidth = dpr;
        ctx.beginPath();
        ctx.moveTo(padL, 14 * dpr);
        ctx.lineTo(padL, H - padB);
        ctx.lineTo(W - 14 * dpr, H - padB);
        ctx.stroke();

        for (const base of [20, 40, 60, 80, 100]) {
          const isSel = base === ib;
          ctx.strokeStyle = isSel ? PLATE_RUST : 'rgba(38,32,26,0.28)';
          ctx.lineWidth = isSel ? 2.8 * dpr : 1.3 * dpr;
          ctx.beginPath();
          for (let v = 0; v <= 10; v += 0.25) {
            const x = padL + (v / 10) * (W - padL - 18 * dpr);
            const cur = ((beta * base) / 1000) * (1 - Math.exp(-v / 0.25)) * (1 + v * 0.015);
            const y = H - padB - (cur / 14.5) * (H - padB - 20 * dpr);
            if (v === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        return `I<sub>b</sub> = <b>${ib} µA</b> · β = 120 · <span class="hit">Active I<sub>c</sub> ≈ ${icMa.toFixed(2)} mA</span>`;
      },
      secondaryTitleLeft: 'LINEAR TRANSFER I_C VS I_B',
      secondaryTitleRight: 'Q-POINT CHECK (V_CE = 5V)',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'Ib (μA)', 'Ic (mA)');
        ctx.strokeStyle = PLATE_GOLD;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(28, H - 18);
        ctx.lineTo(W - 14, 12);
        ctx.stroke();
        const ib = params.ibUa ?? 60;
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(28 + (ib / 100) * (W - 42), H - 18 - (ib / 100) * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'GAIN β = 120 CHECK',
      tableHeaderRightHtml: 'I<sub>c</sub> = β · I<sub>b</sub>',
      computeTable: (params) => {
        const cur = params.ibUa ?? 60;
        const rows = [20, 40, 60, 80, 100].map((ib) => ({
          label: `${ib} µA`,
          glyphSvg: barGlyphSvg(ib / 100, ib === cur ? PLATE_RUST : PLATE_GOLD),
          value: `Ic = ${((120 * ib) / 1000).toFixed(1)} mA`,
        }));
        return {
          rows,
          summaryLeftHtml: `DC Alpha α = β/(1+β)`,
          summaryRight: `${(120 / 121).toFixed(4)}`,
        };
      },
      captionHtml: 'Even tiny base current jumps (20 µA) swing collector current by milliamps—enabling voltage and current amplification.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why place Q-point mid-active?', bodyHtml: 'Centered Q avoids clipping on positive swings (cutoff) or negative swings (saturation) during AC amplification.' },
      { glyph: 'B.', titleHtml: 'Why V_CE &lt; 0.3 V bends?', bodyHtml: 'In saturation, both junctions forward-bias so the collector stops gathering full emitted carriers.' },
    ],
    colophonLeft: 'CE BJT CURVES · PLATE IX',
    colophonRight: 'Ic = β·Ib · NPN GAIN VERIFICATION',
  },

  /* LE-10: Universal Logic Gates via NAND */
  'beee:5:9': {
    id: 'beee-le10',
    over: 'DIGITAL ELECTRONICS · PLATE X · UNIVERSAL LOGIC',
    titleHtml: 'Universal <em>NAND Gates</em>',
    dek: 'SYNTHESIZING NOT, AND, AND OR BOOLEAN OPERATIONS SOLELY OUT OF 2-INPUT QUAD NAND GATES (IC 7400) ON A 5 V TRAINER.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M16,18 L32,18 A14,14 0 0 1 32,46 L16,46 Z" fill="none" stroke="#26201A" stroke-width="1.8"/><circle cx="49" cy="32" r="3.5" fill="#D6951F" stroke="#26201A" stroke-width="1.4"/></svg>`,
    bench: {
      sectionTitle: '7400 BREADBOARD & LOGIC LEDS',
      sectionTag: '+5 V TTL LOGIC',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const A = Math.round(p.inA ?? 1);
        const B = Math.round(p.inB ?? 0);
        const nandOut = A & B ? 0 : 1;
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="sw" tabindex="0">
            <rect class="hl" x="62" y="88" width="94" height="104" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="109" y="122" text-anchor="middle">INPUT A = ${A}</text>
            <text class="lbl" x="109" y="166" text-anchor="middle">INPUT B = ${B}</text>
          </g>
          <g class="part" data-p="ic7400" tabindex="0">
            <rect class="hl" x="300" y="84" width="210" height="114" rx="6" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="405" y="128" text-anchor="middle">IC 7400 (QUAD NAND)</text>
            <text class="lbl" x="405" y="156" text-anchor="middle">VCC=Pin14 · GND=Pin7</text>
          </g>
          <g class="part" data-p="led" tabindex="0">
            <circle class="hl" cx="725" cy="142" r="24" fill="${nandOut ? '#D6951F' : 'var(--plate-wash)'}" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="725" y="186" text-anchor="middle">OUT Y_NAND = ${nandOut}</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M156,118 L300,118 M156,164 L300,164"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M510,142 L701,142"/>
        `;
      },
      parts: {
        sw: '<b>5 V Toggle Switches A, B</b> — logic 0 = 0 V GND, logic 1 = +5 V rail via IC 7805.',
        ic7400: '<b>TTL Quad 2-Input NAND IC 7400</b> — 14-pin DIP chip containing 4 independent NAND stages.',
        led: '<b>Output LED Indicator + 330 Ω</b> — glows HIGH (1) whenever at least one NAND input is LOW (0).',
      },
      defaultNote: 'Hover switches and IC pins, then toggle binary inputs A and B below to verify NOT, AND, OR and XOR.',
      traceLabel: 'TRACE LOGIC',
      captionHtml: 'Tying inputs creates NOT; doubling NAND creates AND; inverting both inputs feeds OR via De Morgan duality.',
    },
    model: {
      sectionTitle: 'UNIVERSAL NAND REALIZATIONS',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <text class="lbl" x="45" y="64">NOT = NAND(A,A)</text>
        <path d="M210,48 L242,48 A12,12 0 0 1 242,72 L210,72 Z" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <circle cx="257" cy="60" r="3" fill="var(--plate-ink)"/>
        <text class="lbl" x="45" y="138">AND = NAND(NAND(A,B))</text>
        <path d="M250,122 L280,122 A12,12 0 0 1 280,146 L250,146 Z" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <path d="M315,122 L345,122 A12,12 0 0 1 345,146 L315,146 Z" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <text class="lbl" x="45" y="212">OR = NAND(A', B')</text>
        <text class="lbl" x="285" y="212">[(A')' + (B')'] = A+B</text>
      `,
      captionHtml: 'De Morgan conversion allows any Boolean gate network to be soldered from one stock IC.',
      equations: [
        { num: '(i)', html: 'NOT via NAND: (<i>A</i> · <i>A</i>)′ = <i>A</i>′ (tie pins 1 &amp; 2 together).' },
        { num: '(ii)', html: 'AND via 2 NANDs: [(<i>A</i> · <i>B</i>)′]′ = <i>A</i> · <i>B</i>.' },
        { num: '(iii)', html: 'OR via 3 NANDs: (<i>A</i>′ · <i>B</i>′)′ = <i>A</i> + <i>B</i> (De Morgan theorem).' },
      ],
    },
    live: {
      sectionTitle: 'INTERACTIVE GATE VERIFIER, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— toggle inputs A &amp; B to evaluate all synthesized gates simultaneously —',
      controls: [
        {
          id: 'inA',
          label: 'BINARY INPUT A',
          min: 0,
          max: 1,
          step: 1,
          defaultValue: 1,
          unit: 'bit',
        },
        {
          id: 'inB',
          label: 'BINARY INPUT B',
          min: 0,
          max: 1,
          step: 1,
          defaultValue: 0,
          unit: 'bit',
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const A = Math.round(params.inA ?? 1);
        const B = Math.round(params.inB ?? 0);
        const gates = [
          { n: 'NOT(A)', y: A ? 0 : 1 },
          { n: 'NAND(A,B)', y: A & B ? 0 : 1 },
          { n: 'AND(A,B)', y: A & B },
          { n: 'OR(A,B)', y: A | B },
          { n: 'XOR(A,B)', y: A ^ B },
        ];
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        gates.forEach((g, idx) => {
          const x = (24 + idx * 66) * dpr;
          const cy = H / 2 - 10 * dpr;
          ctx.fillStyle = g.y ? PLATE_GOLD : 'rgba(111,100,82,0.22)';
          ctx.strokeStyle = PLATE_INK;
          ctx.lineWidth = 1.6 * dpr;
          ctx.beginPath();
          ctx.arc(x + 24 * dpr, cy, 20 * dpr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = PLATE_INK;
          ctx.font = `700 ${13 * dpr}px "IBM Plex Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(String(g.y), x + 24 * dpr, cy + 4 * dpr);
          ctx.font = `${9.5 * dpr}px "IBM Plex Mono", monospace`;
          ctx.fillText(g.n, x + 24 * dpr, cy + 42 * dpr);
        });
        return `Inputs (A, B) = <b>(${A}, ${B})</b> · NAND = <span class="hit">${A & B ? 0 : 1}</span> · AND = <b>${A & B}</b> · OR = <b>${A | B}</b>`;
      },
      secondaryTitleLeft: '4-ROW TRUTH MATRIX',
      secondaryTitleRight: 'CURRENT INPUT HIGHLIGHTED',
      renderSecondary: (ctx, W, H, params) => {
        const A = Math.round(params.inA ?? 1), B = Math.round(params.inB ?? 0);
        const rows = [[0, 0], [0, 1], [1, 0], [1, 1]];
        ctx.font = '10px "IBM Plex Mono", monospace';
        rows.forEach(([ra, rb], i) => {
          const y = 20 + i * 19;
          const hit = ra === A && rb === B;
          if (hit) {
            ctx.fillStyle = 'rgba(214,149,31,0.25)';
            ctx.fillRect(10, y - 12, W - 20, 17);
          }
          ctx.fillStyle = PLATE_INK;
          ctx.fillText(`A=${ra} B=${rb}  | NAND=${ra & rb ? 0 : 1}  AND=${ra & rb}  OR=${ra | rb}  XOR=${ra ^ rb}`, 18, y);
        });
      },
      tableHeaderLeft: 'GATE CHIP BUDGET',
      tableHeaderRightHtml: 'IC 7400 (4 NANDs)',
      computeTable: (params) => {
        const A = Math.round(params.inA ?? 1), B = Math.round(params.inB ?? 0);
        return {
          rows: [
            { label: 'NOT(A)', glyphSvg: barGlyphSvg(A ? 0 : 1, PLATE_TEAL), value: `${A ? 0 : 1} (1 gate)` },
            { label: 'AND(A,B)', glyphSvg: barGlyphSvg(A & B, PLATE_GOLD), value: `${A & B} (2 gates)` },
            { label: 'OR(A,B)', glyphSvg: barGlyphSvg(A | B, PLATE_BLUE), value: `${A | B} (3 gates)` },
            { label: 'NOR(A,B)', glyphSvg: barGlyphSvg(A | B ? 0 : 1, PLATE_RUST), value: `${A | B ? 0 : 1} (4 gates)` },
            { label: 'XOR(A,B)', glyphSvg: barGlyphSvg(A ^ B, PLATE_TEAL), value: `${A ^ B} (4 gates)` },
          ],
          summaryLeftHtml: 'IC 7400 Pin Supply',
          summaryRight: '+5.0 V Pin 14 / GND Pin 7',
        };
      },
      captionHtml: 'Every combinational function compiles reliably out of stacked 7400 NAND building blocks.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why tie unused TTL inputs?', bodyHtml: 'A floating TTL pin drifts high or catches 50 Hz hum, triggering erratic false logic switches.' },
      { glyph: 'B.', titleHtml: 'Why is 5 V strict for 74xx?', bodyHtml: 'Exceeding 5.5 V burns standard TTL silicon junctions; always verify IC 7805 output first.' },
    ],
    colophonLeft: 'UNIVERSAL GATES · PLATE X',
    colophonRight: 'IC 7400 NAND · NOT / AND / OR / XOR SYNTHESIS',
  },

  /* LE-11: CRO Signal Parameters */
  'beee:5:10': {
    id: 'beee-le11',
    over: 'MEASUREMENTS LAB · PLATE XI · CATHODE RAY OSCILLOSCOPE',
    titleHtml: 'CRO <em>Measurements</em>',
    dek: 'READING PEAK-TO-PEAK AMPLITUDE, TIME PERIOD T, AND FREQUENCY f FROM CATHODE-RAY GRATICULE DIVISIONS AND TIMEBASE KNOBS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="10" y="14" width="44" height="36" rx="5" fill="none" stroke="#26201A" stroke-width="1.6"/><path d="M14,32 Q23,14 32,32 T50,32" fill="none" stroke="#D6951F" stroke-width="2"/></svg>`,
    bench: {
      sectionTitle: 'FUNCTION GENERATOR & CRO GRATICULE',
      sectionTag: 'DUAL-CHANNEL SCOPE',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const fKhz = (p.freqKhz ?? 1.0).toFixed(1);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="fg" tabindex="0">
            <rect class="hl" x="62" y="98" width="150" height="104" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="137" y="142" text-anchor="middle">FUNC GEN</text>
            <text class="lbl" x="137" y="164" text-anchor="middle">${fKhz} kHz · 6Vpp</text>
          </g>
          <g class="part" data-p="coax" tabindex="0">
            <line class="hl" x1="212" y1="148" x2="430" y2="148" stroke="var(--plate-ink)" stroke-width="3"/>
            <text class="lbl" x="321" y="132" text-anchor="middle">BNC COAX CABLE</text>
          </g>
          <g class="part" data-p="cro" tabindex="0">
            <rect class="hl" x="430" y="72" width="330" height="156" rx="8" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.8"/>
            <rect x="454" y="90" width="175" height="120" rx="6" fill="#17241A" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <path d="M460,150 Q502,98 544,150 T626,150" fill="none" stroke="#8CE07A" stroke-width="2"/>
            <text class="lbl" x="692" y="128" text-anchor="middle">2 V/div</text>
            <text class="lbl" x="692" y="168" text-anchor="middle">0.5 ms/div</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M212,148 L430,148"/>
        `;
      },
      parts: {
        fg: '<b>Audio Function Generator</b> — outputs calibrated sine/square/triangular waves at selectable Hz–MHz frequencies.',
        coax: '<b>Shielded BNC Coaxial Cable</b> — prevents mains 50 Hz hum pickup on low millivolt probes.',
        cro: '<b>Cathode Ray Oscilloscope (CRO)</b> — plots voltage Y vs calibrated timebase sweep X in real time.',
      },
      defaultNote: 'Hover BNC/CRO controls, then adjust frequency kHz below to measure horizontal cycle divisions.',
      traceLabel: 'TRACE SIGNAL',
      captionHtml: 'Multiplying grid squares by calibrated front-panel V/div and Time/div knobs yields exact amplitude and period.',
    },
    model: {
      sectionTitle: 'GRATICULE READING EQUATIONS',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="75" y="45" width="310" height="185" fill="#17241A" stroke="var(--plate-ink)" stroke-width="1.8"/>
        <line x1="75" y1="138" x2="385" y2="138" stroke="rgba(255,255,255,.3)"/>
        <path d="M90,138 Q160,65 230,138 T370,138" fill="none" stroke="#D6951F" stroke-width="2.4"/>
        <line x1="160" y1="90" x2="160" y2="185" stroke="#fff" stroke-dasharray="3 3"/>
        <text class="lbl" x="230" y="255" text-anchor="middle">T = DIV_X × TIME/DIV · V_PP = DIV_Y × VOLTS/DIV</text>
      `,
      captionHtml: 'Always read peak-to-peak crest-to-trough vertical divisions before halving for V_m or dividing by √2 for RMS.',
      equations: [
        { num: '(i)', html: 'Peak-to-peak voltage: <i>V</i><sub>pp</sub> = <i>Y</i><sub>div</sub> × (Volts/div); <i>V</i><sub>rms</sub> = <i>V</i><sub>pp</sub> / (2√2).' },
        { num: '(ii)', html: 'Time period: <i>T</i> = <i>X</i><sub>div</sub> × (Time/div).' },
        { num: '(iii)', html: 'Frequency: <i>f</i> = 1 / <i>T</i> (Hz).' },
      ],
    },
    live: {
      sectionTitle: 'OSCILLOSCOPE SCREEN, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— hover the CRO graticule or tune frequency kHz —',
      controls: [
        {
          id: 'freqKhz',
          label: 'SIGNAL FREQUENCY f',
          min: 0.5,
          max: 4.0,
          step: 0.25,
          defaultValue: 1.0,
          unit: 'kHz',
          presets: [
            { label: '0.5 kHz', value: 0.5 },
            { label: '1.0 kHz', value: 1.0 },
            { label: '2.0 kHz', value: 2.0 },
            { label: '3.5 kHz', value: 3.5 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params, ptr) => {
        const f = params.freqKhz ?? 1.0;
        const tMs = 1 / f;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#101B12';
        ctx.fillRect(0, 0, W, H);
        // 8 x 6 grid
        ctx.strokeStyle = 'rgba(200,240,190,0.18)';
        ctx.lineWidth = dpr;
        for (let i = 1; i < 8; i++) {
          ctx.beginPath();
          ctx.moveTo((i * W) / 8, 0);
          ctx.lineTo((i * W) / 8, H);
          ctx.stroke();
        }
        for (let j = 1; j < 6; j++) {
          ctx.beginPath();
          ctx.moveTo(0, (j * H) / 6);
          ctx.lineTo(W, (j * H) / 6);
          ctx.stroke();
        }
        // Trace (4 ms span total across 8 divs at 0.5ms/div)
        ctx.strokeStyle = '#7CE870';
        ctx.lineWidth = 2.4 * dpr;
        ctx.beginPath();
        for (let x = 0; x <= W; x++) {
          const ms = (x / W) * 4.0;
          const v = 3.0 * Math.sin(2 * Math.PI * f * ms);
          const y = H / 2 - (v / 6) * H;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        if (ptr) {
          const tHover = (ptr.x / W) * 4.0;
          return `Cursor t = <b>${tHover.toFixed(2)} ms</b> · f = <b>${f.toFixed(2)} kHz</b> · <span class="hit">T = ${tMs.toFixed(2)} ms (${(tMs / 0.5).toFixed(1)} div)</span>`;
        }
        return `Scale: 2V/div, 0.5ms/div · Period <span class="hit">T = ${tMs.toFixed(2)} ms</span> · V<sub>rms</sub> = <b>2.12 V</b>`;
      },
      secondaryTitleLeft: 'TIMEBASE PERIOD T(f)',
      secondaryTitleRight: 'T = 1 / f',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'f (kHz)', 'T (ms)');
        ctx.strokeStyle = PLATE_GOLD;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let fq = 0.5; fq <= 4.0; fq += 0.1) {
          const x = 28 + ((fq - 0.5) / 3.5) * (W - 40);
          const y = H - 18 - ((1 / fq) / 2.2) * (H - 30);
          if (fq === 0.5) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cf = params.freqKhz ?? 1.0;
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(28 + ((cf - 0.5) / 3.5) * (W - 40), H - 18 - ((1 / cf) / 2.2) * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'TIMEBASE 0.5 MS/DIV',
      tableHeaderRightHtml: 'X<sub>div</sub> = T / 0.5ms',
      computeTable: (params) => {
        const cf = params.freqKhz ?? 1.0;
        const rows = [0.5, 1.0, 1.5, 2.0, 3.0].map((fq) => ({
          label: `${fq.toFixed(1)} kHz`,
          glyphSvg: barGlyphSvg(1 / (fq * 2), fq === cf ? PLATE_RUST : PLATE_TEAL),
          value: `T=${(1 / fq).toFixed(2)}ms (${(1 / fq / 0.5).toFixed(1)} div)`,
        }));
        return {
          rows,
          summaryLeftHtml: `Amplitude: 3.0 div peak-to-peak`,
          summaryRight: `6.0 Vpp / 2.12 Vrms`,
        };
      },
      captionHtml: 'Check that the CAL variable knob on both Volts/div and Time/div stays clicked in its calibrated lock detent.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why measure peak-to-peak, not peak?', bodyHtml: 'Peak-to-peak eliminates zero-line parallax bias—divide V<sub>pp</sub> by 2 first, then divide by √2 for RMS.' },
      { glyph: 'B.', titleHtml: 'AC vs DC coupling switch.', bodyHtml: 'DC mode shows both AC ripple plus DC offset; AC mode inserts a series blocking cap to center pure oscillations.' },
    ],
    colophonLeft: 'CRO MEASUREMENTS · PLATE XI',
    colophonRight: 'Vrms = Vpp / (2√2) · f = 1/T',
  },

  /* LE-12: Cables, Wires & Fuses Identification */
  'beee:5:11': {
    id: 'beee-le12',
    over: 'INSTALLATION LAB · PLATE XII · CONDUCTOR GAUGING',
    titleHtml: 'Cables &amp; <em>Fuses</em>',
    dek: 'MATCHING COPPER CROSS-SECTIONAL AREA, AMPACITY RATING, AND IS COLOUR CODING AGAINST FUSING CURRENT I_f IN LOW-VOLTAGE CIRCUITS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="32" r="18" fill="#E7DCC2" stroke="#26201A" stroke-width="1.6"/><circle cx="32" cy="32" r="10" fill="#B9501F" stroke="#26201A" stroke-width="1.3"/></svg>`,
    bench: {
      sectionTitle: 'WIRE GAUGE & FUSE TEST PANEL',
      sectionTag: 'IS COLOUR CODE',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const area = (p.areaMm2 ?? 2.5).toFixed(1);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="phase" tabindex="0">
            <rect class="hl" x="72" y="88" width="210" height="28" rx="4" fill="#B9501F" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="177" y="74" text-anchor="middle">PHASE L (RED / BROWN) · ${area} mm²</text>
          </g>
          <g class="part" data-p="neutral" tabindex="0">
            <rect class="hl" x="72" y="140" width="210" height="28" rx="4" fill="#26201A" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="177" y="186" text-anchor="middle">NEUTRAL N (BLACK / BLUE)</text>
          </g>
          <g class="part" data-p="earth" tabindex="0">
            <rect class="hl" x="72" y="196" width="210" height="28" rx="4" fill="#1E6E67" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="177" y="242" text-anchor="middle">EARTH PE (GREEN / YELLOW)</text>
          </g>
          <g class="part" data-p="fuse" tabindex="0">
            <rect class="hl" x="455" y="82" width="160" height="44" rx="8" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <line x1="485" y1="104" x2="585" y2="104" stroke="#B9501F" stroke-width="2.5"/>
            <text class="lbl" x="535" y="68" text-anchor="middle">CARTRIDGE HRC FUSE IN PHASE</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M282,102 L455,102 M615,102 L765,102"/>
        `;
      },
      parts: {
        phase: '<b>Live / Phase conductor</b> — carries 230 V AC supply; ALL switches and fuses sit strictly in Phase.',
        neutral: '<b>Neutral return</b> — completes load loop back toward transformer star point; never fuse independently.',
        earth: '<b>Protective Earth (PE)</b> — green insulated wire tied directly to appliance metal housing.',
        fuse: '<b>Sacrificial fuse link</b> — melts cleanly via Preece I²t heating before PVC cable insulation chars.',
      },
      defaultNote: 'Hover IS colour conductors and fuse holder, then select cable cross-section below.',
      traceLabel: 'TRACE LOAD',
      captionHtml: 'Every conductor gauge maps safely to circuit breaker/fuse rating: 1.5 mm² lighting, 2.5 mm² sockets, 4+ mm² AC/geyser.',
    },
    model: {
      sectionTitle: 'PREECE FUSING LAW & AMPACITY',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <circle cx="150" cy="140" r="65" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="2"/>
        <circle cx="150" cy="140" r="38" fill="#B9501F" fill-opacity=".65" stroke="var(--plate-ink)"/>
        <text class="lbl" x="150" y="226" text-anchor="middle">PVC + COPPER CORE A</text>
        <text class="lbl" x="335" y="122" text-anchor="middle">R = ρ · l / A</text>
        <text class="lbl" x="335" y="154" text-anchor="middle">I_fuse = k · d^(3/2)</text>
      `,
      captionHtml: 'Doubling cross-section halves voltage drop and roughly doubles safe thermal current ceiling.',
      equations: [
        { num: '(i)', html: 'Cable resistance: <i>R</i> = ρ<sub>Cu</sub> · <i>l</i> / <i>A</i> (ρ<sub>Cu</sub> ≈ 1.72 × 10⁻⁸ Ω·m).' },
        { num: '(ii)', html: 'Preece wire fusing law: <i>I</i><sub>f</sub> = <i>k</i> · <i>d</i><sup>3/2</sup>.' },
        { num: '(iii)', html: 'Sizing rule: <i>I</i><sub>fuse</sub> &lt; <i>I</i><sub>cable_rated</sub>.' },
      ],
    },
    live: {
      sectionTitle: 'CABLE AMPACITY & DROP, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— choose conductor cross-section mm² to verify safe amps & voltage drop —',
      controls: [
        {
          id: 'areaMm2',
          label: 'CU CROSS-SECTION A',
          min: 1.0,
          max: 6.0,
          step: 0.5,
          defaultValue: 2.5,
          unit: 'mm²',
          presets: [
            { label: '1.0 Light', value: 1.0 },
            { label: '1.5 Sw/Fan', value: 1.5 },
            { label: '2.5 Socket', value: 2.5 },
            { label: '4.0 AC/Gysr', value: 4.0 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const A = params.areaMm2 ?? 2.5;
        const amp = Math.round(10 * Math.pow(A, 0.72));
        const rKm = 17.2 / A;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const radius = Math.sqrt(A) * 18 * dpr;
        ctx.fillStyle = '#C77A4A';
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.arc(W / 2, H / 2 - 10 * dpr, radius + 12 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(185,80,31,0.2)';
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(W / 2, H / 2 - 10 * dpr, radius, 0, Math.PI * 2);
        ctx.fillStyle = '#B9501F';
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PLATE_INK;
        ctx.font = `600 ${11 * dpr}px "IBM Plex Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`A = ${A.toFixed(1)} mm²`, W / 2, H - 20 * dpr);
        return `Copper A = <b>${A.toFixed(1)} mm²</b> · Loop R = <b>${rKm.toFixed(1)} Ω/km</b> · <span class="hit">Safe Ampacity ≈ ${amp} A</span>`;
      },
      secondaryTitleLeft: 'SAFE AMPACITY VS AREA',
      secondaryTitleRight: 'PVС 70°C LIMIT',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'mm²', 'Amps');
        ctx.strokeStyle = PLATE_TEAL;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let a = 1.0; a <= 6.0; a += 0.25) {
          const x = 28 + ((a - 1) / 5) * (W - 40);
          const amp = 10 * Math.pow(a, 0.72);
          const y = H - 18 - (amp / 40) * (H - 30);
          if (a === 1.0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const ca = params.areaMm2 ?? 2.5;
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(28 + ((ca - 1) / 5) * (W - 40), H - 18 - ((10 * Math.pow(ca, 0.72)) / 40) * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'STANDARD HOUSEHOLD GAUGES',
      tableHeaderRightHtml: 'Match Fuse &lt; Wire Rating',
      computeTable: (params) => {
        const curA = params.areaMm2 ?? 2.5;
        const rows = [1.0, 1.5, 2.5, 4.0, 6.0].map((a) => {
          const amp = Math.round(10 * Math.pow(a, 0.72));
          return {
            label: `${a.toFixed(1)} mm²`,
            glyphSvg: barGlyphSvg(amp / 36, a === curA ? PLATE_RUST : PLATE_GOLD),
            value: `~${amp} A (${(17.2 / a).toFixed(1)} Ω/km)`,
          };
        });
        return {
          rows,
          summaryLeftHtml: `Recommended MCB for ${curA.toFixed(1)} mm²`,
          summaryRight: `${curA <= 1.5 ? '6A' : curA <= 2.5 ? '16A' : '25–32A'} Type-C`,
        };
      },
      captionHtml: 'Undersized wires drop excess voltage along the run and melt PVC jackets before upstream breakers trip.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why multi-strand beats solid?', bodyHtml: 'Bunched fine strands bend smoothly through sharp wall conduits without work-hardening or snapping.' },
      { glyph: 'B.', titleHtml: 'Why never put fuse in <em>Neutral</em>?', bodyHtml: 'A blown neutral fuse breaks return flow while leaving appliances energized at full 230 V against ground.' },
    ],
    colophonLeft: 'CABLES & FUSES · PLATE XII',
    colophonRight: 'R = ρl/A · PREECE FUSE SIZING',
  },

  /* LE-13: Fuse, MCB & MCCB Protection */
  'beee:5:12': {
    id: 'beee-le13',
    over: 'ELECTRICAL SAFETY · PLATE XIII · OVERCURRENT TRIPPING',
    titleHtml: 'Fuse, MCB &amp; <em>MCCB</em>',
    dek: 'COMPARING INVERSE-TIME OVERLOAD (BIMETALLIC) AND INSTANTANEOUS SHORT-CIRCUIT TRIP (SOLENOID) CURVES ACROSS PROTECTIVE DEVICES.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M12,32 L24,32 L38,20 M40,32 L52,32" fill="none" stroke="#26201A" stroke-width="2"/><circle cx="39" cy="32" r="2.5" fill="#B9501F"/></svg>`,
    bench: {
      sectionTitle: 'OVERLOAD & FAULT TEST BAY',
      sectionTag: 'THERMAL + MAGNETIC',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const mult = (p.faultMult ?? 3.0).toFixed(1);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="load" tabindex="0">
            <rect class="hl" x="64" y="102" width="130" height="94" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="129" y="152" text-anchor="middle">LOAD ${mult}×I_n</text>
          </g>
          <g class="part" data-p="thermal" tabindex="0">
            <rect class="hl" x="300" y="84" width="160" height="122" rx="6" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <path d="M335,130 Q375,114 415,130" fill="none" stroke="#B9501F" stroke-width="3"/>
            <text class="lbl" x="380" y="162" text-anchor="middle">BIMETAL OVERLOAD</text>
          </g>
          <g class="part" data-p="mag" tabindex="0">
            <rect class="hl" x="560" y="84" width="160" height="122" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="640" y="148" text-anchor="middle">SOLENOID &gt;5×I_n</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M194,145 L300,145 M460,145 L560,145 M720,145 L805,145"/>
        `;
      },
      parts: {
        load: '<b>Fault Current Injector</b> — simulates gentle sustained 1.5× overloads vs dangerous 8× dead shorts.',
        thermal: '<b>Bimetallic Strip (Thermal Trip)</b> — two dissimilar metals bend slowly on sustained overload, ignoring harmless start surges.',
        mag: '<b>Electromagnetic Coil (Instant Trip)</b> — slams latch open within milliseconds when fault exceeds 5–10× rated I<sub>n</sub>.',
      },
      defaultNote: 'Hover thermal vs magnetic trip elements, then slide fault multiplier ×I_n below.',
      traceLabel: 'TRACE FAULT',
      captionHtml: 'Dual-mechanism MCBs combine slow inverse thermal bends with millisecond magnetic plunger release.',
    },
    model: {
      sectionTitle: 'INVERSE-TIME TRIP CHARACTERISTIC',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="220" x2="405" y2="220" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="65" y1="45" x2="65" y2="235" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <path d="M95,55 Q120,145 250,165 L250,210 L390,210" fill="none" stroke="var(--plate-accent-2)" stroke-width="2.4"/>
        <text class="lbl" x="155" y="110">THERMAL ZONE</text>
        <text class="lbl" x="320" y="195" text-anchor="middle">MAGNETIC (&lt;10 ms)</text>
      `,
      captionHtml: 'Trip delay shrinks exponentially as fault severity increases, protecting insulation thermally.',
      equations: [
        { num: '(i)', html: 'Thermal bend delay: <i>t</i><sub>trip</sub> ∝ 1 / (<i>I</i> / <i>I</i><sub>n</sub>)<sup>2</sup>.' },
        { num: '(ii)', html: 'Type-C MCB magnetic pickup: instantaneous trip between 5·<i>I</i><sub>n</sub> and 10·<i>I</i><sub>n</sub>.' },
        { num: '(iii)', html: 'Device scope: Fuse (one-shot), MCB (≤100 A resettable), MCCB (≤1000+ A tunable).' },
      ],
    },
    live: {
      sectionTitle: 'TRIP DELAY CALCULATOR, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— drag fault ratio (×I_n) across thermal and magnetic regions —',
      controls: [
        {
          id: 'faultMult',
          label: 'FAULT RATIO I / I_n',
          min: 1.0,
          max: 12.0,
          step: 0.5,
          defaultValue: 3.0,
          unit: '× I_n',
          presets: [
            { label: '1.1× Hold', value: 1.1 },
            { label: '2.0× Slow', value: 2.0 },
            { label: '5.5× Border', value: 5.5 },
            { label: '10× Short', value: 10.0 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const m = params.faultMult ?? 3.0;
        const tripSec = m <= 1.13 ? Infinity : m >= 6 ? 0.01 : 18 / (m * m);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const padL = 34 * dpr, padB = 26 * dpr;
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.beginPath();
        ctx.moveTo(padL, 14 * dpr);
        ctx.lineTo(padL, H - padB);
        ctx.lineTo(W - 14 * dpr, H - padB);
        ctx.stroke();

        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 2.4 * dpr;
        ctx.beginPath();
        for (let k = 1.2; k <= 12; k += 0.2) {
          const ts = k >= 6 ? 0.01 : 18 / (k * k);
          const x = padL + ((k - 1) / 11) * (W - padL - 18 * dpr);
          const y = H - padB - (Math.min(12, ts) / 12) * (H - padB - 18 * dpr);
          if (k === 1.2) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const px = padL + ((m - 1) / 11) * (W - padL - 18 * dpr);
        const py = H - padB - (Math.min(12, Number.isFinite(tripSec) ? tripSec : 12) / 12) * (H - padB - 18 * dpr);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(px, py, 5 * dpr, 0, Math.PI * 2);
        ctx.fill();
        return `Fault = <b>${m.toFixed(1)}×I<sub>n</sub></b> · <span class="hit">${!Number.isFinite(tripSec) ? 'Holds Safe (No Trip)' : tripSec < 0.05 ? 'Instant Magnetic Trip (~10 ms)' : 'Thermal Trip ≈ ' + tripSec.toFixed(2) + ' s'}</span>`;
      },
      secondaryTitleLeft: 'FUSE VS MCB VS MCCB RATING',
      secondaryTitleRight: 'BREAKING CAPACITY (kA)',
      renderSecondary: (ctx, W, H) => {
        const items = [['Fuse', 80, PLATE_GOLD], ['MCB', 10, PLATE_TEAL], ['MCCB', 50, PLATE_RUST]] as const;
        items.forEach(([nm, ka, col], i) => {
          const y = 16 + i * 24;
          ctx.fillStyle = col;
          ctx.fillRect(72, y, (ka / 90) * (W - 96), 14);
          ctx.fillStyle = PLATE_INK;
          ctx.font = '10px "IBM Plex Mono", monospace';
          ctx.fillText(`${nm} (${ka}kA)`, 12, y + 11);
        });
      },
      tableHeaderLeft: 'OVERCURRENT REGIMES',
      tableHeaderRightHtml: 'Type-C Characteristic',
      computeTable: (params) => {
        const m = params.faultMult ?? 3.0;
        const rows = [
          { label: '1.13× I_n', glyphSvg: barGlyphSvg(0.1, PLATE_TEAL), value: 'Holds ≥ 1 hr' },
          { label: '2.0× I_n', glyphSvg: barGlyphSvg(0.45, PLATE_GOLD), value: 'Thermal ~4.5 s' },
          { label: '4.0× I_n', glyphSvg: barGlyphSvg(0.7, PLATE_GOLD), value: 'Thermal ~1.1 s' },
          { label: '6.0× I_n', glyphSvg: barGlyphSvg(0.95, PLATE_RUST), value: 'Magnetic ~10 ms' },
          { label: '10.0× I_n', glyphSvg: barGlyphSvg(1.0, PLATE_RUST), value: 'Instant Trip' },
        ];
        return {
          rows,
          summaryLeftHtml: `Current selection (${m.toFixed(1)}×I<sub>n</sub>)`,
          summaryRight: m >= 6 ? 'Electromagnetic Latch' : m > 1.13 ? 'Thermal Overload' : 'Normal Duty',
        };
      },
      captionHtml: 'Resets immediately with a thumb toggle after clearing the fault—saving replacement fuse wire search.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why delay at 2× I_n?', bodyHtml: 'Motor compressors briefly pull 3–5× inrush at start—instant trip would cause nuisance blackouts every time a fridge turns on.' },
      { glyph: 'B.', titleHtml: 'Where is MCCB needed?', bodyHtml: 'Main sub-station panels where prospective short-circuit fault kA exceeds a domestic 10 kA MCB.' },
    ],
    colophonLeft: 'PROTECTIVE SWITCHGEAR · PLATE XIII',
    colophonRight: 'FUSE / MCB / MCCB · INVERSE & INSTANT TRIP',
  },

  /* LE-14: Earthing & Electrical Safety */
  'beee:5:13': {
    id: 'beee-le14',
    over: 'SAFETY ENGINEERING · PLATE XIV · PROTECTIVE EARTHING',
    titleHtml: 'Earthing <em>Safety</em>',
    dek: 'DIVERTING CHASSIS FAULT CURRENT THROUGH A LOW-RESISTANCE PIPE/PLATE PIT SO PERSON TOUCH VOLTAGE DROPS NEAR ZERO VOLTS AND BREAKER TRIPS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><line x1="32" y1="12" x2="32" y2="34" stroke="#1E6E67" stroke-width="2.4"/><line x1="16" y1="34" x2="48" y2="34" stroke="#26201A" stroke-width="2.4"/><line x1="21" y1="42" x2="43" y2="42" stroke="#26201A" stroke-width="2.2"/><line x1="27" y1="50" x2="37" y2="50" stroke="#26201A" stroke-width="2"/></svg>`,
    bench: {
      sectionTitle: 'FAULT BYPASS & EARTH ELECTRODE PIT',
      sectionTag: 'PIPE EARTHING',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const re = (p.reOhm ?? 2.0).toFixed(1);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="body" tabindex="0">
            <rect class="hl" x="280" y="84" width="170" height="122" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="365" y="146" text-anchor="middle">APPLIANCE CHASSIS</text>
          </g>
          <g class="part" data-p="pe" tabindex="0">
            <path class="ray-alt" marker-end="url(#ar)" d="M365,206 L365,232 L635,232"/>
            <text class="lbl" x="500" y="224" text-anchor="middle">EARTH LEAD (GREEN)</text>
          </g>
          <g class="part" data-p="pit" tabindex="0">
            <rect class="hl" x="635" y="160" width="90" height="106" fill="rgba(30,110,103,.2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="680" y="146" text-anchor="middle">EARTH PIT R_e=${re}Ω</text>
          </g>
          <g class="part" data-p="human" tabindex="0">
            <circle class="hl" cx="135" cy="112" r="18" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <line x1="135" y1="130" x2="135" y2="210" stroke="var(--plate-ink)" stroke-width="2"/>
            <line x1="135" y1="150" x2="280" y2="150" stroke="var(--plate-accent-2)" stroke-dasharray="4 3" stroke-width="1.6"/>
            <text class="lbl" x="135" y="246" text-anchor="middle">USER (R_h≈1000Ω)</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M365,55 L365,84"/>
        `;
      },
      parts: {
        body: '<b>Metal appliance casing</b> — energized accidentally if loose live insulation touches the outer chassis.',
        pe: '<b>Low-resistance green PE wire</b> — short-circuits fault energy cleanly straight to earth before human skin bridges it.',
        pit: '<b>GI Pipe / Copper Plate Pit + Salt &amp; Charcoal</b> — maintains soil conductivity < 2 Ω to ground zero.',
        human: '<b>Human body parallel path (~1000 Ω)</b> — safe when parallel earth R_e ≪ R_human.',
      },
      defaultNote: 'Hover components of the earthing fault loop, then increase Earth Resistance R_e below to see touch voltage spike.',
      traceLabel: 'TRACE FAULT',
      captionHtml: 'Parallel current divider dumps 99.8% of lethal fault current through a 2 Ω earth pit rather than a 1000 Ω human body.',
    },
    model: {
      sectionTitle: 'TOUCH VOLTAGE & FAULT CURRENT',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="80" y1="70" x2="365" y2="70" stroke="var(--plate-ink)" stroke-width="1.8"/>
        <rect x="135" y="108" width="44" height="80" fill="rgba(185,80,31,.2)" stroke="var(--plate-ink)"/>
        <rect x="275" y="108" width="44" height="80" fill="rgba(30,110,103,.25)" stroke="var(--plate-ink)"/>
        <line x1="80" y1="220" x2="365" y2="220" stroke="var(--plate-ink)" stroke-width="2"/>
        <text class="lbl" x="157" y="152" text-anchor="middle">R_H</text>
        <text class="lbl" x="297" y="152" text-anchor="middle">R_E</text>
        <text class="lbl" x="225" y="54" text-anchor="middle">PARALLEL DIVIDER AT CHASSIS</text>
      `,
      captionHtml: 'When earth pit dries out and R<sub>e</sub> climbs, dangerous touch potential sits directly on exposed metal.',
      equations: [
        { num: '(i)', html: 'Fault current: <i>I</i><sub>f</sub> = 230 / (<i>R</i><sub>line</sub> + <i>R</i><sub>e</sub>).' },
        { num: '(ii)', html: 'Chassis touch voltage: <i>V</i><sub>touch</sub> = <i>I</i><sub>f</sub> · <i>R</i><sub>e</sub>.' },
        { num: '(iii)', html: 'Human current: <i>I</i><sub>h</sub> = <i>V</i><sub>touch</sub> / 1000 Ω (keep strictly &lt; 30 mA).' },
      ],
    },
    live: {
      sectionTitle: 'TOUCH HAZARD & BODY CURRENT, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— drag earth pit resistance R_e to compare safe earthing vs open/dry fault —',
      controls: [
        {
          id: 'reOhm',
          label: 'EARTH RESISTANCE R_e',
          min: 0.5,
          max: 40,
          step: 0.5,
          defaultValue: 2.0,
          unit: 'Ω',
          presets: [
            { label: '1.0 Ω Wet Pit', value: 1.0 },
            { label: '2.0 Ω Safe', value: 2.0 },
            { label: '10 Ω Dry', value: 10.0 },
            { label: '35 Ω Danger', value: 35.0 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const re = params.reOhm ?? 2.0;
        const rLine = 1.5;
        const iFault = 230 / (rLine + re);
        const vTouch = iFault * re;
        const iBodyMa = (vTouch / 1000) * 1000;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        // Safe vs danger meter bar
        const frac = Math.min(1, iBodyMa / 150);
        ctx.fillStyle = 'rgba(38,32,26,0.12)';
        ctx.fillRect(30 * dpr, 76 * dpr, W - 60 * dpr, 38 * dpr);
        ctx.fillStyle = iBodyMa < 30 ? PLATE_TEAL : PLATE_RUST;
        ctx.fillRect(30 * dpr, 76 * dpr, (W - 60 * dpr) * frac, 38 * dpr);
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 1.6 * dpr;
        ctx.strokeRect(30 * dpr, 76 * dpr, W - 60 * dpr, 38 * dpr);
        ctx.fillStyle = PLATE_INK;
        ctx.font = `600 ${11.5 * dpr}px "IBM Plex Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`Body Shock Current: ${iBodyMa.toFixed(1)} mA (Safe < 30 mA)`, W / 2, 146 * dpr);
        return `R<sub>e</sub> = <b>${re.toFixed(1)} Ω</b> · V<sub>touch</sub> = <b>${vTouch.toFixed(0)} V</b> · <span class="hit">${iBodyMa < 30 ? 'SAFE (<30 mA)' : 'LETHAL SHOCK RISK!'}</span>`;
      },
      secondaryTitleLeft: 'BODY SHOCK CURRENT VS R_e',
      secondaryTitleRight: 'SAFE THRESHOLD 30 mA',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'R_e (Ω)', 'mA');
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let r = 0.5; r <= 40; r += 1) {
          const ma = (230 * r) / (1.5 + r);
          const x = 28 + (r / 40) * (W - 40);
          const y = H - 18 - (ma / 225) * (H - 30);
          if (r === 0.5) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cr = params.reOhm ?? 2.0;
        const cma = (230 * cr) / (1.5 + cr);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(28 + (cr / 40) * (W - 40), H - 18 - (cma / 225) * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'EARTH PIT CONDITION',
      tableHeaderRightHtml: 'Check I<sub>fault</sub> &amp; Body mA',
      computeTable: (params) => {
        const rows = [1.0, 2.0, 5.0, 15.0, 35.0].map((r) => {
          const ma = (230 * r) / (1.5 + r);
          return {
            label: `R_e = ${r} Ω`,
            glyphSvg: barGlyphSvg(Math.min(1, ma / 200), ma < 140 ? PLATE_TEAL : PLATE_RUST),
            value: `V_t=${ma.toFixed(0)}V`,
          };
        });
        const curRe = params.reOhm ?? 2.0;
        return {
          rows,
          summaryLeftHtml: `Fault surge triggering breaker`,
          summaryRight: `${(230 / (1.5 + curRe)).toFixed(1)} A`,
        };
      },
      captionHtml: 'Pouring periodic water into dry salt-charcoal pits keeps soil resistance below 2 Ω year-round.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why add salt &amp; charcoal?', bodyHtml: 'Alternating layers hold moisture and dissociate ions so earth soil conducts fault current readily.' },
      { glyph: 'B.', titleHtml: 'Role of RCCB vs Earthing.', bodyHtml: 'RCCB trips within 30 ms on tiny 30 mA imbalance currents—even before heavy breaker thresholds react.' },
    ],
    colophonLeft: 'EARTHING SAFETY · PLATE XIV',
    colophonRight: 'R_EARTH < 2 Ω · PARALLEL HUMAN PROTECTION',
  },

  /* LE-15: Domestic Lamp & Fan Regulator Wiring */
  'beee:5:14': {
    id: 'beee-le15',
    over: 'INSTALLATION LAB · PLATE XV · SWITCHBOARD WIRING',
    titleHtml: 'Lamp &amp; Fan <em>Wiring</em>',
    dek: 'WIRING A DOMESTIC SWITCHBOARD WITH SERIES MCB PROTECTION, ONE-WAY SWITCHES IN PHASE, AND SOLID-STATE TRIAC FAN REGULATOR.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="20" cy="32" r="10" fill="none" stroke="#D6951F" stroke-width="1.8"/><line x1="15" y1="27" x2="25" y2="37" stroke="#26201A" stroke-width="1.5"/><line x1="15" y1="37" x2="25" y2="27" stroke="#26201A" stroke-width="1.5"/><circle cx="46" cy="32" r="11" fill="none" stroke="#26201A" stroke-width="1.6"/></svg>`,
    bench: {
      sectionTitle: 'PVC BOARD HOUSEHOLD CIRCUIT',
      sectionTag: 'SWITCH IN PHASE',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const spd = Math.round(p.step ?? 3);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="mcb" tabindex="0">
            <rect class="hl" x="72" y="76" width="82" height="44" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="113" y="102" text-anchor="middle">10A MCB</text>
          </g>
          <g class="part" data-p="sw1" tabindex="0">
            <rect class="hl" x="285" y="76" width="82" height="44" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="326" y="102" text-anchor="middle">SW₁ (LAMP)</text>
          </g>
          <g class="part" data-p="lamp" tabindex="0">
            <circle class="hl" cx="326" cy="186" r="24" fill="#D6951F" fill-opacity=".35" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="326" y="190" text-anchor="middle">LAMP</text>
          </g>
          <g class="part" data-p="reg" tabindex="0">
            <rect class="hl" x="555" y="76" width="110" height="44" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="610" y="102" text-anchor="middle">REGULATOR S${spd}</text>
          </g>
          <g class="part" data-p="fan" tabindex="0">
            <circle class="hl" cx="610" cy="186" r="26" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="610" y="190" text-anchor="middle">FAN</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M154,98 L285,98 L367,98 L555,98 M326,120 L326,162 M610,120 L610,160"/>
          <path class="ray-alt" d="M326,210 L326,235 L610,235 L610,212 M326,235 L113,235"/>
        `;
      },
      parts: {
        mcb: '<b>Series 10 A Phase MCB</b> — interrupts both branches immediately upon overcurrent fault.',
        sw1: '<b>Single-pole switch in Phase</b> — ensures lamp holder shell is dead when OFF.',
        lamp: '<b>Parallel 230 V Lamp branch</b> — receives full supply voltage independently of the ceiling fan.',
        reg: '<b>Series Fan Speed Regulator (Steps 1–5)</b> — dims voltage/firing angle smoothly across the fan motor.',
        fan: '<b>Single-phase Capacitor-Run Fan</b> — shares common neutral return back to board.',
      },
      defaultNote: 'Hover wiring components, then dial fan regulator step (0–5) below to compare voltage and power.',
      traceLabel: 'TRACE WIRING',
      captionHtml: 'Parallel loads receive uniform 230 V while series switch + regulator remain strictly on the live Phase side.',
    },
    model: {
      sectionTitle: 'SERIES SWITCH vs PARALLEL LOAD',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="75" x2="395" y2="75" stroke="var(--plate-accent-2)" stroke-width="2.2"/>
        <line x1="65" y1="215" x2="395" y2="215" stroke="var(--plate-ink)" stroke-width="2.2"/>
        <line x1="175" y1="75" x2="175" y2="215" stroke="var(--plate-ink)" stroke-width="1.6"/>
        <line x1="315" y1="75" x2="315" y2="215" stroke="var(--plate-ink)" stroke-width="1.6"/>
        <text class="lbl" x="175" y="148" text-anchor="middle">LAMP</text>
        <text class="lbl" x="315" y="148" text-anchor="middle">REG + FAN</text>
        <text class="lbl" x="230" y="55" text-anchor="middle">LIVE RAIL (230V)</text>
        <text class="lbl" x="230" y="242" text-anchor="middle">COMMON NEUTRAL (0V)</text>
      `,
      captionHtml: 'Each branch sits cleanly in parallel across 230 V rails; series elements only go between Live and that branch.',
      equations: [
        { num: '(i)', html: 'Total switchboard current: <i>I</i><sub>total</sub> = <i>I</i><sub>lamp</sub> + <i>I</i><sub>fan</sub>.' },
        { num: '(ii)', html: 'Modern TRIAC regulator fires after delay α, avoiding wasted <i>I</i><sup>2</sup><i>R</i> heat of old resistor boxes.' },
        { num: '(iii)', html: 'Mandatory test: check zero voltage on socket when Phase switch is OFF.' },
      ],
    },
    live: {
      sectionTitle: 'FAN SPEED & TRIAC STEP, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— turn fan regulator dial 0–5 to observe RMS output & power draw —',
      controls: [
        {
          id: 'step',
          label: 'REGULATOR STEP (0–5)',
          min: 0,
          max: 5,
          step: 1,
          defaultValue: 3,
          unit: '',
          presets: [
            { label: '0 OFF', value: 0 },
            { label: '1 Low', value: 1 },
            { label: '3 Med', value: 3 },
            { label: '5 Full', value: 5 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const s = Math.round(params.step ?? 3);
        const vFan = [0, 110, 145, 175, 205, 230][s] ?? 175;
        const pW = Math.round((vFan / 230) * (vFan / 230) * 75);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.arc(W / 2, H / 2 - 10 * dpr, 56 * dpr, 0, Math.PI * 2);
        ctx.stroke();
        // Draw 3 blades tilted according to step
        for (let b = 0; b < 3; b++) {
          const ang = (b * 2 * Math.PI) / 3 + s * 0.45;
          ctx.beginPath();
          ctx.moveTo(W / 2, H / 2 - 10 * dpr);
          ctx.lineTo(W / 2 + Math.cos(ang) * 48 * dpr, H / 2 - 10 * dpr + Math.sin(ang) * 48 * dpr);
          ctx.lineWidth = 6 * dpr;
          ctx.strokeStyle = s === 0 ? PLATE_INK : PLATE_RUST;
          ctx.stroke();
        }
        return `Step = <b>${s}/5</b> · Fan Voltage = <b>${vFan} V</b> · <span class="hit">Draw ≈ ${pW} W</span>`;
      },
      secondaryTitleLeft: 'FAN RMS VOLTAGE BY STEP',
      secondaryTitleRight: 'NON-DISSIPATIVE STEPPING',
      renderSecondary: (ctx, W, H, params) => {
        const curS = Math.round(params.step ?? 3);
        const volts = [0, 110, 145, 175, 205, 230];
        volts.forEach((v, idx) => {
          const x = 18 + idx * 54;
          const h = (v / 230) * (H - 36);
          ctx.fillStyle = idx === curS ? PLATE_RUST : PLATE_GOLD;
          ctx.fillRect(x, H - 20 - h, 38, h);
          ctx.fillStyle = PLATE_INK;
          ctx.font = '9px "IBM Plex Mono", monospace';
          ctx.fillText(`S${idx}`, x + 10, H - 7);
        });
      },
      tableHeaderLeft: 'REGULATOR DIAL TABLE',
      tableHeaderRightHtml: 'Step 0..5 Outputs',
      computeTable: (params) => {
        const sCur = Math.round(params.step ?? 3);
        const vs = [0, 110, 145, 175, 205, 230];
        const rows = [1, 2, 3, 4, 5].map((st) => ({
          label: `Step ${st}`,
          glyphSvg: barGlyphSvg(vs[st] / 230, st === sCur ? PLATE_RUST : PLATE_GOLD),
          value: `${vs[st]} V (${Math.round((vs[st] / 230) ** 2 * 75)} W)`,
        }));
        return {
          rows,
          summaryLeftHtml: `Switchboard Total (+40W Lamp)`,
          summaryRight: `${40 + Math.round((vs[sCur] / 230) ** 2 * 75)} W`,
        };
      },
      captionHtml: 'Parallel branch independence lets lamp run steadily at 230 V even when fan slows to Step 1.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why step regulators beat old wire coils?', bodyHtml: 'TRIAC phase cutting drops voltage cleanly without burning excess watts as hot board resistor heat.' },
      { glyph: 'B.', titleHtml: 'Verify with a Neon Phase Tester.', bodyHtml: 'Tester glows strictly on the switch input terminal—never on the common neutral strip.' },
    ],
    colophonLeft: 'DOMESTIC WIRING · PLATE XV',
    colophonRight: 'SERIES PHASE SWITCH · PARALLEL 230V LOADS',
  },

  /* LE-16: Megger Insulation & Earth Resistance */
  'beee:5:15': {
    id: 'beee-le16',
    over: 'TESTING LAB · PLATE XVI · MEGGER & EARTH RESISTANCE',
    titleHtml: 'Megger <em>Testing</em>',
    dek: 'INJECTING HIGH DC TEST POTENTIAL VIA AN EARTH/INSULATION MEGGER TO MEASURE MEGAOHM CABLE INSULATION OR OHM SOIL RESISTANCE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M12,42 A22,22 0 0 1 52,42" fill="none" stroke="#26201A" stroke-width="2"/><line x1="32" y1="44" x2="45" y2="26" stroke="#B9501F" stroke-width="2.2"/><circle cx="32" cy="44" r="3" fill="#26201A"/></svg>`,
    bench: {
      sectionTitle: 'EARTH MEGGER & AUXILIARY ELECTRODES',
      sectionTag: '3-TERMINAL FALL OF POTENTIAL',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const distPct = Math.round(p.probePct ?? 62);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="meg" tabindex="0">
            <rect class="hl" x="58" y="88" width="140" height="98" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="128" y="138" text-anchor="middle">MEGGER (E · P · C)</text>
          </g>
          <g class="part" data-p="e" tabindex="0">
            <line class="hl" x1="330" y1="195" x2="330" y2="274" stroke="var(--plate-ink)" stroke-width="4"/>
            <text class="lbl" x="330" y="182" text-anchor="middle">EARTH E (0%)</text>
          </g>
          <g class="part" data-p="p" tabindex="0">
            <line class="hl" x1="540" y1="195" x2="540" y2="274" stroke="#B9501F" stroke-width="3.5"/>
            <text class="lbl" x="540" y="182" text-anchor="middle">SPIKE P (${distPct}%)</text>
          </g>
          <g class="part" data-p="c" tabindex="0">
            <line class="hl" x1="760" y1="195" x2="760" y2="274" stroke="#1E6E67" stroke-width="3.5"/>
            <text class="lbl" x="760" y="182" text-anchor="middle">CURRENT C (100%)</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M198,114 L330,114 L330,195 M198,140 L540,140 L540,195"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M198,166 L760,166 L760,195"/>
        `;
      },
      parts: {
        meg: '<b>Earth / Insulation Megger</b> — houses DC/AC hand-crank or battery generator driving test current safely.',
        e: '<b>Main Earth Pit Electrode E</b> — the pit under inspection (target soil contact &lt; 2 Ω).',
        p: '<b>Movable Potential Spike P (61.8% rule)</b> — slides across distance to confirm flat voltage-plateau zone.',
        c: '<b>Far Current Spike C (100%)</b> — completes return loop through surrounding soil away from E’s resistance hemisphere.',
      },
      defaultNote: 'Hover terminals E, P, C, then slide Potential Spike position % below to inspect the flat 62% plateau.',
      traceLabel: 'TRACE LOOP',
      captionHtml: 'Placing potential stake P cleanly at 61.8% between E and C escapes overlapping soil hemispheres.',
    },
    model: {
      sectionTitle: '61.8% FALL-OF-POTENTIAL PLATEAU',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="60" y1="220" x2="400" y2="220" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="60" y1="45" x2="60" y2="235" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <path d="M72,216 C125,155 180,145 270,142 C345,138 370,100 392,55" fill="none" stroke="var(--plate-accent-2)" stroke-width="2.4"/>
        <line x1="270" y1="60" x2="270" y2="220" stroke="var(--plate-ink)" stroke-dasharray="3 3"/>
        <text class="lbl" x="270" y="54" text-anchor="middle">TRUE R_E FLAT PLATEAU (61.8%)</text>
      `,
      captionHtml: 'Between overlapping resistance domes around E and C lies a true zero-gradient plateau giving real R<sub>E</sub>.',
      equations: [
        { num: '(i)', html: 'Earth resistance reading: <i>R</i><sub>E</sub> = <i>V</i><sub>EP</sub> / <i>I</i><sub>EC</sub>.' },
        { num: '(ii)', html: 'Optimum potential spike position: <i>d</i><sub>P</sub> = 0.618 · <i>d</i><sub>C</sub>.' },
        { num: '(iii)', html: 'Healthy motor / wire insulation test (500 V Megger): <i>R</i><sub>insul</sub> ≥ 1 MΩ.' },
      ],
    },
    live: {
      sectionTitle: 'POTENTIAL SPIKE SWEEP, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— slide spike P% between 10% and 95% to verify flat plateau reading —',
      controls: [
        {
          id: 'probePct',
          label: 'POTENTIAL SPIKE POSITION P',
          min: 10,
          max: 95,
          step: 2,
          defaultValue: 62,
          unit: '% of d_C',
          markerPercent: 61,
          markerLabel: '61.8%',
          presets: [
            { label: '20% Low', value: 20 },
            { label: '52%', value: 52 },
            { label: '62% Flat', value: 62 },
            { label: '88% Spike', value: 88 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const pct = params.probePct ?? 62;
        const calcR = (pVal: number) => {
          const x = pVal / 100;
          return 1.85 - 1.1 * Math.exp(-x * 8) + 1.6 * Math.exp(-(1 - x) * 9);
        };
        const rCur = calcR(pct);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const padL = 34 * dpr, padB = 26 * dpr;
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.beginPath();
        ctx.moveTo(padL, 14 * dpr);
        ctx.lineTo(padL, H - padB);
        ctx.lineTo(W - 14 * dpr, H - padB);
        ctx.stroke();

        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 2.4 * dpr;
        ctx.beginPath();
        for (let p = 10; p <= 95; p += 2) {
          const x = padL + ((p - 10) / 85) * (W - padL - 18 * dpr);
          const y = H - padB - (calcR(p) / 3.8) * (H - padB - 18 * dpr);
          if (p === 10) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const px = padL + ((pct - 10) / 85) * (W - padL - 18 * dpr);
        const py = H - padB - (rCur / 3.8) * (H - padB - 18 * dpr);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(px, py, 5 * dpr, 0, Math.PI * 2);
        ctx.fill();
        return `P = <b>${pct}%</b> · Measured R<sub>E</sub> = <b>${rCur.toFixed(2)} Ω</b> · <span class="hit">${pct >= 52 && pct <= 72 ? 'IN TRUE PLATEAU' : 'HEMISPHERE BIAS'}</span>`;
      },
      secondaryTitleLeft: 'PLATEAU VERIFICATION (52–72%)',
      secondaryTitleRight: 'TRUE R_E = 1.85 Ω',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'P (%)', 'R_E (Ω)');
        ctx.fillStyle = 'rgba(30,110,103,0.16)';
        ctx.fillRect(28 + (42 / 85) * (W - 40), 10, (20 / 85) * (W - 40), H - 28);
        const px = 28 + (((params.probePct ?? 62) - 10) / 85) * (W - 40);
        ctx.strokeStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.moveTo(px, 10);
        ctx.lineTo(px, H - 18);
        ctx.stroke();
      },
      tableHeaderLeft: 'SPIKE PLACEMENT CHECK',
      tableHeaderRightHtml: 'Average across 52%, 62%, 72%',
      computeTable: () => {
        const calcR = (pVal: number) => 1.85 - 1.1 * Math.exp(-(pVal / 100) * 8) + 1.6 * Math.exp(-(1 - pVal / 100) * 9);
        const rows = [20, 52, 62, 72, 90].map((p) => ({
          label: `P = ${p}%`,
          glyphSvg: barGlyphSvg(calcR(p) / 3.5, p >= 52 && p <= 72 ? PLATE_TEAL : PLATE_GOLD),
          value: `R_E = ${calcR(p).toFixed(2)} Ω`,
        }));
        return {
          rows,
          summaryLeftHtml: `True mean (52–72%)`,
          summaryRight: `${((calcR(52) + calcR(62) + calcR(72)) / 3).toFixed(2)} Ω (< 2 Ω Pass)`,
        };
      },
      captionHtml: 'Agreement within 5% across 52%, 62%, and 72% confirms C is spaced far enough from earth pit E.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why discharge tested <em>cables</em>?', bodyHtml: 'A 500 V / 1000 V insulation Megger charges long cable capacitance—short leads briefly to ground before touching.' },
      { glyph: 'B.', titleHtml: 'Why never test <em>live</em> wiring?', bodyHtml: 'Isolate main breaker first; feeding Megger DC onto energized AC ruins internal electronics.' },
    ],
    colophonLeft: 'MEGGER TESTING · PLATE XVI',
    colophonRight: '61.8% FALL-OF-POTENTIAL · SOIL & INSULATION',
  },
};
