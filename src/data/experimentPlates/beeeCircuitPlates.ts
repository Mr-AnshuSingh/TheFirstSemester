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

export const BEEE_CIRCUIT_PLATES: Record<string, ExperimentPlateSpec> = {
  /* LE-1: Active & Passive Components + Ohm's Law */
  'beee:5:0': {
    id: 'beee-le1',
    over: 'ELECTRICAL LAB · PLATE I · DC CIRCUITS',
    titleHtml: 'Ohm’s <em>Law Bench</em>',
    dek: 'IDENTIFYING RESISTOR BANDS, CAPACITOR POLARITY & DC SOURCES WHILE VERIFYING LINEAR V–I CONDUCTION WITH SERIES AMMETER AND PARALLEL VOLTMETER.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="20" cy="32" r="9" fill="none" stroke="#26201A" stroke-width="1.5"/><text x="20" y="36" font-size="10" text-anchor="middle" fill="#26201A">A</text><polyline points="29,32 35,32 38,24 42,40 46,24 50,40 53,32 58,32" fill="none" stroke="#B9501F" stroke-width="1.6"/></svg>`,
    bench: {
      sectionTitle: 'SERIES-PARALLEL BENCH RIG',
      sectionTag: 'DC VERIFICATION',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 310',
      renderSvgInner: (p) => {
        const vs = (p.vSupply ?? 6).toFixed(1);
        return `
          <rect x="30" y="278" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="277" x2="852" y2="277" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="dcsrc" tabindex="0">
            <rect class="hl" x="55" y="102" width="118" height="92" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="114" y="142" text-anchor="middle">DC SUPPLY</text>
            <text class="lbl" x="114" y="164" text-anchor="middle">${vs} V</text>
          </g>
          <g class="part" data-p="amm" tabindex="0">
            <circle class="hl" cx="300" cy="96" r="24" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="300" y="100" text-anchor="middle">mA</text>
            <text class="lbl" x="300" y="60" text-anchor="middle">SERIES AMMETER</text>
          </g>
          <g class="part" data-p="res" tabindex="0">
            <rect class="hl" x="455" y="80" width="130" height="32" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <line x1="485" y1="80" x2="485" y2="112" stroke="#8C4A1C" stroke-width="5"/>
            <line x1="505" y1="80" x2="505" y2="112" stroke="#26201A" stroke-width="5"/>
            <line x1="525" y1="80" x2="525" y2="112" stroke="#8C4A1C" stroke-width="5"/>
            <line x1="555" y1="80" x2="555" y2="112" stroke="#D6951F" stroke-width="4"/>
            <text class="lbl" x="520" y="64" text-anchor="middle">LOAD R = 100 Ω</text>
          </g>
          <g class="part" data-p="volt" tabindex="0">
            <circle class="hl" cx="520" cy="186" r="24" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="520" y="190" text-anchor="middle">V</text>
            <text class="lbl" x="520" y="226" text-anchor="middle">PARALLEL VOLTMETER</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M173,96 L276,96 M324,96 L455,96 M585,96 L720,96 L720,248 L114,248 L114,194"/>
          <path class="ray-alt" d="M430,96 L430,186 L496,186 M544,186 L615,186 L615,96"/>
        `;
      },
      parts: {
        dcsrc: '<b>Active DC source</b> — regulates constant output voltage; supplies real electrical power to the load.',
        amm: '<b>Series ammeter (near-zero R)</b> — MUST sit inline with the branch; wiring it in parallel shorts the supply.',
        res: '<b>Passive 100 Ω resistor (Brown-Black-Brown-Gold)</b> — dissipates i²R heat and maintains constant V/I slope.',
        volt: '<b>Parallel voltmeter (megaohm R)</b> — spans strictly across load nodes without drawing bypass current.',
      },
      defaultNote: 'Hover components to review series/parallel polarity rules, then vary DC supply voltage V below.',
      traceLabel: 'TRACE CURRENT',
      captionHtml: 'Series milliammeter intercepts branch current while parallel voltmeter senses load terminal potential drop.',
    },
    model: {
      sectionTitle: 'LINEAR OHMIC SLOPE & BAND DECODER',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="220" x2="405" y2="220" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="65" y1="45" x2="65" y2="235" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="65" y1="220" x2="365" y2="65" stroke="var(--plate-accent-2)" stroke-width="2.2"/>
        <polyline points="200,150 290,150 290,104" fill="none" stroke="var(--plate-accent)" stroke-dasharray="4 3" stroke-width="1.4"/>
        <text class="lbl" x="245" y="166" text-anchor="middle">ΔI (A)</text>
        <text class="lbl" x="302" y="128">ΔV</text>
        <text class="lbl" x="190" y="92" text-anchor="middle">SLOPE = ΔV/ΔI = R</text>
      `,
      captionHtml: 'At constant temperature, metallic V vs I traces a straight line cleanly through (0, 0).',
      equations: [
        { num: '(i)', html: 'Ohm’s linear law: <i>V</i> = <i>I</i> · <i>R</i>.' },
        { num: '(ii)', html: 'Experimental resistance: <i>R</i> = Δ<i>V</i> / Δ<i>I</i> (slope of <i>V</i>–<i>I</i> line).' },
        { num: '(iii)', html: 'Ohmic power check: <i>P</i> = <i>V</i>·<i>I</i> = <i>I</i><sup>2</sup><i>R</i> (keep below ¼ W resistor rating).' },
      ],
    },
    live: {
      sectionTitle: 'V–I LINEAR INSTRUMENT, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— slide V_supply or probe the graph to confirm constant slope R —',
      controls: [
        {
          id: 'vSupply',
          label: 'REGULATED VOLTAGE V',
          min: 0,
          max: 12,
          step: 0.5,
          defaultValue: 6,
          unit: 'V',
          presets: [
            { label: '2 V', value: 2 },
            { label: '4 V', value: 4 },
            { label: '6 V', value: 6 },
            { label: '10 V', value: 10 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params, ptr) => {
        const vCur = params.vSupply ?? 6;
        const R = 100;
        const iMa = (vCur / R) * 1000;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const padL = 36 * dpr;
        const padB = 26 * dpr;
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.lineWidth = dpr;
        ctx.beginPath();
        ctx.moveTo(padL, 14 * dpr);
        ctx.lineTo(padL, H - padB);
        ctx.lineTo(W - 16 * dpr, H - padB);
        ctx.stroke();
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 2.4 * dpr;
        ctx.beginPath();
        ctx.moveTo(padL, H - padB);
        ctx.lineTo(W - 18 * dpr, 20 * dpr);
        ctx.stroke();
        const px = padL + (vCur / 12) * (W - padL - 18 * dpr);
        const py = H - padB - (vCur / 12) * (H - padB - 20 * dpr);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(px, py, 5 * dpr, 0, Math.PI * 2);
        ctx.fill();
        if (ptr) {
          const vp = Math.max(0, Math.min(12, ((ptr.x - padL) / (W - padL - 18 * dpr)) * 12));
          return `Cursor V = <b>${vp.toFixed(1)} V</b> · I = <b>${((vp / R) * 1000).toFixed(0)} mA</b> · Active <span class="hit">R = 100.0 Ω</span>`;
        }
        return `V = <b>${vCur.toFixed(1)} V</b> · I = <b>${iMa.toFixed(0)} mA</b> · P = <span class="hit">${(vCur * (iMa / 1000)).toFixed(2)} W</span>`;
      },
      secondaryTitleLeft: 'DISSIPATED HEAT P = I²R',
      secondaryTitleRight: 'QUADRATIC LOAD HEATING',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'V (V)', 'P (W)');
        ctx.strokeStyle = PLATE_TEAL;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let v = 0; v <= 12; v += 0.5) {
          const x = 28 + (v / 12) * (W - 40);
          const p = (v * v) / 100;
          const y = H - 18 - (p / 1.44) * (H - 30);
          if (v === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cv = params.vSupply ?? 6;
        const cp = (cv * cv) / 100;
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(28 + (cv / 12) * (W - 40), H - 18 - (cp / 1.44) * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'OHM READINGS (R = 100 Ω)',
      tableHeaderRightHtml: 'I = V / 100 Ω',
      computeTable: (params) => {
        const curV = params.vSupply ?? 6;
        const rows = [2, 4, 6, 8, 10].map((v) => ({
          label: `${v.toFixed(1)} V`,
          glyphSvg: barGlyphSvg(v / 12, PLATE_GOLD),
          value: `${(v * 10).toFixed(0)} mA`,
        }));
        return {
          rows,
          summaryLeftHtml: `Sample at ${curV.toFixed(1)} V`,
          summaryRight: `${(curV * 10).toFixed(0)} mA (Slope 100.0 Ω)`,
        };
      },
      captionHtml: 'Constant linear slope proves fixed temperature resistance; keep heating below rated wattage.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why disconnect between <em>readings</em>?', bodyHtml: 'Continuous current warms the carbon/wire coil and alters its resistance (<i>R</i> rises with Δ<i>T</i>).' },
      { glyph: 'B.', titleHtml: 'Active vs passive test.', bodyHtml: 'Power supplies inject continuous energy; R, L, and C only dissipate or store temporary energy.' },
    ],
    colophonLeft: 'OHM’S LAW · PLATE I',
    colophonRight: 'V = I·R · BBROYGBVGW TOLERANCE VERIFICATION',
  },

  /* LE-2: Kirchhoff's Current & Voltage Laws */
  'beee:5:1': {
    id: 'beee-le2',
    over: 'ELECTRICAL LAB · PLATE II · KIRCHHOFF NETWORKS',
    titleHtml: 'Kirchhoff’s <em>Laws</em>',
    dek: 'MEASURING BRANCH CURRENTS AT JUNCTION A (ΣI = 0) AND VOLTAGE RISES/DROPS AROUND CLOSED LOOPS (ΣV = 0) ON A DUAL-SOURCE NETWORK.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="32" r="4" fill="#B9501F"/><line x1="10" y1="32" x2="32" y2="32" stroke="#26201A" stroke-width="1.8"/><line x1="32" y1="32" x2="50" y2="18" stroke="#D6951F" stroke-width="1.8"/><line x1="32" y1="32" x2="50" y2="46" stroke="#1E6E67" stroke-width="1.8"/></svg>`,
    bench: {
      sectionTitle: 'TWO-LOOP BREADBOARD NETWORK',
      sectionTag: 'NODE & MESH CHECK',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const v1 = Math.round(p.vOne ?? 12);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="v1" tabindex="0">
            <rect class="hl" x="70" y="96" width="60" height="128" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="100" y="164" text-anchor="middle">V₁=${v1}V</text>
          </g>
          <g class="part" data-p="r12" tabindex="0">
            <rect class="hl" x="235" y="82" width="110" height="28" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="290" y="100" text-anchor="middle">R₁ = 100 Ω</text>
            <rect class="hl" x="535" y="82" width="110" height="28" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="590" y="100" text-anchor="middle">R₂ = 150 Ω</text>
          </g>
          <g class="part" data-p="nodeA" tabindex="0">
            <circle class="hl" cx="440" cy="96" r="10" fill="var(--plate-accent-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="440" y="74" text-anchor="middle">JUNCTION A</text>
          </g>
          <g class="part" data-p="r3" tabindex="0">
            <rect class="hl" x="405" y="132" width="70" height="72" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="440" y="172" text-anchor="middle">R₃=220Ω</text>
          </g>
          <g class="part" data-p="v2" tabindex="0">
            <rect class="hl" x="740" y="96" width="60" height="128" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="770" y="164" text-anchor="middle">V₂=6V</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M130,96 L235,96 M345,96 L430,96"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M740,96 L645,96 M535,96 L450,96"/>
          <path class="ray" marker-end="url(#ah)" d="M440,106 L440,132 M440,204 L440,224 L130,224 M440,224 L740,224"/>
        `;
      },
      parts: {
        v1: '<b>Left loop DC supply (V₁)</b> — drives left branch current I₁ into central junction A.',
        v2: '<b>Right loop DC supply (V₂ = 6 V)</b> — injects or absorbs current I₂ at node A.',
        nodeA: '<b>Central Junction A</b> — algebraic sum of currents I₁ + I₂ − I₃ = 0 confirms charge conservation.',
        r12: '<b>Series branch resistors R₁ &amp; R₂</b> — their voltage drops enter the clockwise KVL loop sums.',
        r3: '<b>Shared center branch resistor R₃ (220 Ω)</b> — carries net junction current I₃ = I₁ + I₂.',
      },
      defaultNote: 'Hover junction and resistors to trace current sums, then adjust V₁ below to observe live KCL/KVL equilibrium.',
      traceLabel: 'TRACE CURRENTS',
      captionHtml: 'Every milliamp entering junction A departs through shared branch R₃ while loop voltage rises equal drops.',
    },
    model: {
      sectionTitle: 'NODAL & MESH EQUIVALENCE',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="65" y="65" width="330" height="150" fill="none" stroke="var(--plate-ink)" stroke-width="1.8"/>
        <line x1="230" y1="65" x2="230" y2="215" stroke="var(--plate-ink)" stroke-width="1.8"/>
        <circle cx="230" cy="65" r="5" fill="var(--plate-accent-2)"/>
        <path d="M115,140 A35,35 0 1 1 145,172" fill="none" stroke="var(--plate-accent)" stroke-width="2" marker-end="url(#ah)"/>
        <path d="M285,140 A35,35 0 1 1 315,172" fill="none" stroke="var(--plate-accent-2)" stroke-width="2" marker-end="url(#ar)"/>
        <text class="lbl" x="148" y="144" text-anchor="middle">LOOP 1</text>
        <text class="lbl" x="315" y="144" text-anchor="middle">LOOP 2</text>
        <text class="lbl" x="230" y="45" text-anchor="middle">KCL AT NODE A: I₁ + I₂ = I₃</text>
      `,
      captionHtml: 'Solving V<sub>A</sub> from one node equation predicts every branch current and loop voltage check.',
      equations: [
        { num: '(i)', html: 'KCL at node A: (<i>V</i><sub>1</sub> − <i>V</i><sub>A</sub>)/<i>R</i><sub>1</sub> + (<i>V</i><sub>2</sub> − <i>V</i><sub>A</sub>)/<i>R</i><sub>2</sub> − <i>V</i><sub>A</sub>/<i>R</i><sub>3</sub> = 0.' },
        { num: '(ii)', html: 'KVL Loop 1: +<i>V</i><sub>1</sub> − <i>I</i><sub>1</sub><i>R</i><sub>1</sub> − <i>I</i><sub>3</sub><i>R</i><sub>3</sub> = 0.' },
        { num: '(iii)', html: 'KVL Loop 2: +<i>V</i><sub>2</sub> − <i>I</i><sub>2</sub><i>R</i><sub>2</sub> − <i>I</i><sub>3</sub><i>R</i><sub>3</sub> = 0.' },
      ],
    },
    live: {
      sectionTitle: 'NODAL VOLTAGE & LOOP SUM, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— vary source V₁ to watch junction currents rebalance cleanly —',
      controls: [
        {
          id: 'vOne',
          label: 'LEFT SOURCE V₁',
          min: 4,
          max: 18,
          step: 1,
          defaultValue: 12,
          unit: 'V',
          presets: [
            { label: '6 V', value: 6 },
            { label: '10 V', value: 10 },
            { label: '12 V', value: 12 },
            { label: '16 V', value: 16 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const V1 = params.vOne ?? 12;
        const V2 = 6;
        const R1 = 100, R2 = 150, R3 = 220;
        const Va = (V1 / R1 + V2 / R2) / (1 / R1 + 1 / R2 + 1 / R3);
        const I1 = ((V1 - Va) / R1) * 1000;
        const I2 = ((V2 - Va) / R2) * 1000;
        const I3 = (Va / R3) * 1000;

        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const maxMa = 120;
        const bars = [
          { lbl: 'I₁ (mA)', val: I1, x: 56 * dpr, col: PLATE_GOLD },
          { lbl: 'I₂ (mA)', val: I2, x: 146 * dpr, col: PLATE_TEAL },
          { lbl: 'I₃ = I₁+I₂', val: I3, x: 246 * dpr, col: PLATE_RUST },
        ];
        const base = H - 34 * dpr;
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.lineWidth = dpr;
        ctx.beginPath();
        ctx.moveTo(20 * dpr, base);
        ctx.lineTo(W - 20 * dpr, base);
        ctx.stroke();

        for (const b of bars) {
          const bh = (b.val / maxMa) * (H - 72 * dpr);
          ctx.fillStyle = b.col;
          const yTop = bh >= 0 ? base - bh : base;
          ctx.fillRect(b.x, yTop, 56 * dpr, Math.abs(bh));
          ctx.fillStyle = PLATE_INK;
          ctx.font = `${10 * dpr}px "IBM Plex Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(b.val.toFixed(1), b.x + 28 * dpr, yTop - 6 * dpr);
          ctx.fillText(b.lbl, b.x + 28 * dpr, base + 14 * dpr);
        }
        return `V<sub>A</sub> = <b>${Va.toFixed(2)} V</b> · I₁+I₂ = <b>${(I1 + I2).toFixed(1)} mA</b> = I₃ (<span class="hit">ΣI = 0.00</span>)`;
      },
      secondaryTitleLeft: 'LOOP 1 VOLTAGE BUDGET',
      secondaryTitleRight: 'V₁ − I₁R₁ − I₃R₃ = 0',
      renderSecondary: (ctx, W, H, params) => {
        const V1 = params.vOne ?? 12;
        const R1 = 100, R2 = 150, R3 = 220;
        const Va = (V1 / R1 + 6 / R2) / (1 / R1 + 1 / R2 + 1 / R3);
        const vr1 = V1 - Va;
        const vr3 = Va;
        const f1 = Math.max(0, vr1 / V1);
        ctx.fillStyle = PLATE_GOLD;
        ctx.fillRect(16, 28, (W - 32) * f1, 28);
        ctx.fillStyle = PLATE_RUST;
        ctx.fillRect(16 + (W - 32) * f1, 28, (W - 32) * (1 - f1), 28);
        ctx.strokeStyle = PLATE_INK;
        ctx.strokeRect(16, 28, W - 32, 28);
        ctx.fillStyle = PLATE_INK;
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillText(`V_R1 = ${vr1.toFixed(2)}V + V_R3 = ${vr3.toFixed(2)}V = ${V1}V`, 16, 74);
      },
      tableHeaderLeft: 'BRANCH MEASUREMENTS',
      tableHeaderRightHtml: 'NODE A BALANCE',
      computeTable: (params) => {
        const V1 = params.vOne ?? 12;
        const R1 = 100, R2 = 150, R3 = 220;
        const Va = (V1 / R1 + 6 / R2) / (1 / R1 + 1 / R2 + 1 / R3);
        const I1 = ((V1 - Va) / R1) * 1000;
        const I2 = ((6 - Va) / R2) * 1000;
        const I3 = (Va / R3) * 1000;
        const rows = [
          { label: 'Node V_A', glyphSvg: barGlyphSvg(Va / 12, PLATE_BLUE), value: `${Va.toFixed(2)} V` },
          { label: 'Current I₁', glyphSvg: barGlyphSvg(Math.abs(I1) / 120, PLATE_GOLD), value: `${I1.toFixed(1)} mA` },
          { label: 'Current I₂', glyphSvg: barGlyphSvg(Math.abs(I2) / 120, PLATE_TEAL), value: `${I2.toFixed(1)} mA` },
          { label: 'Current I₃', glyphSvg: barGlyphSvg(Math.abs(I3) / 120, PLATE_RUST), value: `${I3.toFixed(1)} mA` },
          { label: 'Loop Check', glyphSvg: barGlyphSvg(1, PLATE_TEAL), value: `0.00 V net` },
        ];
        return {
          rows,
          summaryLeftHtml: 'ΣI<sub>in</sub> − ΣI<sub>out</sub>',
          summaryRight: `${(I1 + I2 - I3).toFixed(2)} mA`,
        };
      },
      captionHtml: 'Negative I₂ occurs when V<sub>A</sub> climbs above 6 V, physically pushing reverse current into source V₂.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why keep meter <em>polarities</em> fixed?', bodyHtml: 'Flipping leads alters algebraic signs—every loop sum depends on strictly tracking drops (−) vs rises (+).' },
      { glyph: 'B.', titleHtml: 'Charge &amp; energy origin.', bodyHtml: 'KCL expresses conservation of electric charge at a junction; KVL expresses conservation of electrostatic energy.' },
    ],
    colophonLeft: 'KIRCHHOFF BENCH · PLATE II',
    colophonRight: 'ΣI = 0 & ΣV = 0 · TWO-LOOP VERIFICATION',
  },

  /* LE-3: Power Factor Improvement */
  'beee:5:2': {
    id: 'beee-le3',
    over: 'AC CIRCUITS LAB · PLATE III · POWER FACTOR CORRECTION',
    titleHtml: 'Power Factor <em>Improvement</em>',
    dek: 'SHUNTING AN INDUCTIVE RL LOAD WITH BANK CAPACITANCE C TO TRIM REACTIVE VAR DEMAND AND LIFT COS φ TOWARD UNITY.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><polygon points="14,48 52,48 52,20" fill="rgba(214,149,31,.25)" stroke="#26201A" stroke-width="1.6"/><polygon points="14,48 52,48 52,37" fill="rgba(30,110,103,.3)" stroke="#1E6E67" stroke-width="1.5"/></svg>`,
    bench: {
      sectionTitle: 'INDUCTIVE LOAD & SHUNT CAPACITOR',
      sectionTag: '230V 50HZ AC',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const cUf = Math.round(p.capUf ?? 25);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="ac" tabindex="0">
            <circle class="hl" cx="95" cy="145" r="30" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="95" y="149" text-anchor="middle">230V~</text>
          </g>
          <g class="part" data-p="watt" tabindex="0">
            <rect class="hl" x="210" y="72" width="110" height="44" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="265" y="98" text-anchor="middle">W · PF METER</text>
          </g>
          <g class="part" data-p="load" tabindex="0">
            <rect class="hl" x="455" y="112" width="94" height="72" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="502" y="152" text-anchor="middle">CHOKE RL</text>
          </g>
          <g class="part" data-p="cap" tabindex="0">
            <rect class="hl" x="655" y="102" width="94" height="92" rx="6" fill="rgba(30,110,103,.16)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="702" y="152" text-anchor="middle">C = ${cUf} µF</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M125,145 L165,145 L165,94 L210,94 M320,94 L502,94 L502,112 M502,184 L502,226 L95,226 L95,175"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M502,94 L702,94 L702,102 M702,194 L702,226 L502,226"/>
        `;
      },
      parts: {
        ac: '<b>230 V, 50 Hz AC mains</b> — drives alternating real and reactive line currents.',
        watt: '<b>Ammeter &amp; Wattmeter</b> — measures line current I<sub>total</sub> dropping even while useful real power P stays unchanged.',
        load: '<b>Choke inductive motor/RL load</b> — draws lagging current I<sub>L</sub> with poor power factor (~0.5 lag).',
        cap: '<b>Parallel PF correction capacitor bank</b> — draws leading current I<sub>C</sub> cancelling part of I<sub>L</sub>sinφ<sub>1</sub>.',
      },
      defaultNote: 'Hover components on the AC bench, then switch shunt capacitance C (µF) below to collapse line current.',
      traceLabel: 'TRACE CURRENTS',
      captionHtml: 'Adding parallel capacitance supplies local magnetizing VARs so the feeder line carries mostly real current.',
    },
    model: {
      sectionTitle: 'PHASOR & POWER TRIANGLE REDUCTION',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="70" x2="395" y2="70" stroke="var(--plate-ink)" stroke-width="2" marker-end="url(#ai)"/>
        <line x1="65" y1="70" x2="295" y2="215" stroke="var(--plate-accent-2)" stroke-width="2" marker-end="url(#ar)"/>
        <line x1="65" y1="70" x2="330" y2="122" stroke="var(--plate-accent)" stroke-width="2.2" marker-end="url(#ah)"/>
        <line x1="295" y1="215" x2="330" y2="122" stroke="#1E6E67" stroke-width="2" marker-end="url(#ai)"/>
        <text class="lbl" x="230" y="56" text-anchor="middle">VOLTAGE REFERENCE V</text>
        <text class="lbl" x="155" y="168">I_L (LAGGING)</text>
        <text class="lbl" x="336" y="176">I_C</text>
        <text class="lbl" x="245" y="96">NEW I' (NEAR UNITY)</text>
      `,
      captionHtml: 'Opposing capacitive phasor <i>I</i><sub>C</sub> lifts net current closer to supply voltage <i>V</i>.',
      equations: [
        { num: '(i)', html: 'Real active power stays constant: <i>P</i> = <i>V</i> · <i>I</i><sub>1</sub> cos φ<sub>1</sub> = <i>V</i> · <i>I</i><sub>2</sub> cos φ<sub>2</sub>.' },
        { num: '(ii)', html: 'Corrected reactive demand: <i>Q</i><sub>2</sub> = <i>Q</i><sub>1</sub> − ω<i>C</i><i>V</i><sup>2</sup>.' },
        { num: '(iii)', html: 'Optimal capacitance for target φ<sub>2</sub>: <i>C</i> = <i>P</i>(tan φ<sub>1</sub> − tan φ<sub>2</sub>) / (ω<i>V</i><sup>2</sup>).' },
      ],
    },
    live: {
      sectionTitle: 'PHASOR & LINE CURRENT, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— tune shunt capacitor bank C (µF) to watch cos φ approach 1.0 —',
      controls: [
        {
          id: 'capUf',
          label: 'SHUNT CAPACITANCE C',
          min: 0,
          max: 50,
          step: 2.5,
          defaultValue: 25,
          unit: 'µF',
          presets: [
            { label: '0 µF Uncomp', value: 0 },
            { label: '15 µF', value: 15 },
            { label: '32.5 µF Unity', value: 32.5 },
            { label: '45 µF Overcomp', value: 45 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const Cuf = params.capUf ?? 25;
        const V = 230;
        const w = 2 * Math.PI * 50;
        const P = 460; // W active load
        const Q1 = 800; // VAr initial inductive load
        const Qc = w * (Cuf * 1e-6) * V * V;
        const Q2 = Q1 - Qc;
        const S = Math.hypot(P, Q2);
        const pf = P / S;
        const iLine = S / V;

        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const ox = 46 * dpr;
        const oy = 52 * dpr;
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + 220 * dpr, oy);
        ctx.stroke();

        const xEnd = ox + (P / 950) * 200 * dpr;
        const yLag = oy + (Q1 / 950) * 140 * dpr;
        const yNew = oy + (Q2 / 950) * 140 * dpr;
        ctx.strokeStyle = 'rgba(111,100,82,0.45)';
        ctx.setLineDash([4 * dpr, 3 * dpr]);
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(xEnd, yLag);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 2.6 * dpr;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(xEnd, yNew);
        ctx.stroke();

        ctx.strokeStyle = PLATE_TEAL;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.moveTo(xEnd, yLag);
        ctx.lineTo(xEnd, yNew);
        ctx.stroke();
        return `I<sub>line</sub> = <b>${iLine.toFixed(2)} A</b> · Q<sub>net</sub> = <b>${Q2.toFixed(0)} VAr</b> · <span class="hit">PF = ${pf.toFixed(3)} ${Q2 >= 0 ? '(lag)' : '(lead)'}</span>`;
      },
      secondaryTitleLeft: 'POWER FACTOR COS φ VS C',
      secondaryTitleRight: 'PEAKS AT RESONANCE',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'C (µF)', 'cos φ');
        ctx.strokeStyle = PLATE_TEAL;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let c = 0; c <= 50; c += 2) {
          const qc = 2 * Math.PI * 50 * (c * 1e-6) * 230 * 230;
          const pf = 460 / Math.hypot(460, 800 - qc);
          const x = 28 + (c / 50) * (W - 40);
          const y = H - 18 - pf * (H - 30);
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cc = params.capUf ?? 25;
        const cQc = 2 * Math.PI * 50 * (cc * 1e-6) * 230 * 230;
        const cPf = 460 / Math.hypot(460, 800 - cQc);
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(28 + (cc / 50) * (W - 40), H - 18 - cPf * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'CAPACITOR STEPS',
      tableHeaderRightHtml: 'cos φ = P / √(P²+Q²)',
      computeTable: (params) => {
        const curC = params.capUf ?? 25;
        const calcPf = (c: number) => 460 / Math.hypot(460, 800 - 2 * Math.PI * 50 * (c * 1e-6) * 52900);
        const rows = [0, 10, 20, 32.5, 45].map((c) => {
          const pf = calcPf(c);
          return {
            label: `${c} µF`,
            glyphSvg: barGlyphSvg(pf, pf > 0.9 ? PLATE_TEAL : PLATE_GOLD),
            value: `cos φ = ${pf.toFixed(3)}`,
          };
        });
        return {
          rows,
          summaryLeftHtml: `Compensated at ${curC} µF`,
          summaryRight: `PF = ${calcPf(curC).toFixed(3)}`,
        };
      },
      captionHtml: 'Line losses I²R shrink dramatically near unity because feeder reactive slosh drops to zero.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why connect capacitors in <em>parallel</em>?', bodyHtml: 'Parallel placement leaves full 230 V across the load untouched while cancelling inductive feeder current.' },
      { glyph: 'B.', titleHtml: 'Danger of <em>over-compensation</em>.', bodyHtml: 'Excess capacitance flips net phase leading, wastes capacitor VARs, and risks mains over-voltage resonance.' },
    ],
    colophonLeft: 'PF IMPROVEMENT · PLATE III',
    colophonRight: 'C = P(tan φ₁ − tan φ₂) / ωV²',
  },

  /* LE-4: Single-Phase Transformer Ratios */
  'beee:5:3': {
    id: 'beee-le4',
    over: 'ELECTRICAL MACHINES · PLATE IV · MAGNETIC COUPLING',
    titleHtml: 'Single-Phase <em>Transformer</em>',
    dek: 'VERIFYING PRIMARY-TO-SECONDARY VOLTAGE RATIO V₂/V₁ = N₂/N₁ AND INVERSE CURRENT SCALING ACROSS A LAMINATED CORE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M16,18 Q24,22 16,26 Q24,30 16,34 Q24,38 16,42" fill="none" stroke="#B9501F" stroke-width="1.8"/><line x1="29" y1="14" x2="29" y2="48" stroke="#26201A" stroke-width="2"/><line x1="35" y1="14" x2="35" y2="48" stroke="#26201A" stroke-width="2"/><path d="M48,18 Q40,22 48,26 Q40,30 48,34 Q40,38 48,42" fill="none" stroke="#2C5890" stroke-width="1.8"/></svg>`,
    bench: {
      sectionTitle: 'AUTO-TRANSFORMER & WINDING TEST RIG',
      sectionTag: '50 HZ COUPLED CORE',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const kRatio = (p.turnsK ?? 0.5).toFixed(2);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="variac" tabindex="0">
            <circle class="hl" cx="105" cy="148" r="32" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="105" y="152" text-anchor="middle">VARIAC</text>
          </g>
          <g class="part" data-p="core" tabindex="0">
            <rect class="hl" x="340" y="84" width="200" height="132" fill="none" stroke="var(--plate-ink)" stroke-width="2"/>
            <rect x="378" y="118" width="124" height="64" fill="var(--plate-paper)" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <text class="lbl" x="440" y="154" text-anchor="middle">SILICON STEEL CORE</text>
          </g>
          <g class="part" data-p="pri" tabindex="0">
            <rect class="hl" x="326" y="110" width="28" height="80" fill="var(--plate-accent)" fill-opacity=".45" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <text class="lbl" x="285" y="118" text-anchor="end">PRIMARY V₁</text>
          </g>
          <g class="part" data-p="sec" tabindex="0">
            <rect class="hl" x="526" y="110" width="28" height="80" fill="#2C5890" fill-opacity=".35" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <text class="lbl" x="645" y="118">SECONDARY V₂ (K=${kRatio})</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M137,132 L326,132 M326,172 L137,172"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M362,102 L518,102 L518,198 L362,198 Z"/>
        `;
      },
      parts: {
        variac: '<b>AC Auto-transformer (Variac)</b> — steps supply V₁ cleanly from 0 to 230 V without abrupt inrush.',
        core: '<b>Laminated silicon-steel core</b> — thin insulated sheets suppress eddy currents while carrying Φ<sub>m</sub>.',
        pri: '<b>Primary coil (N₁ turns)</b> — magnetizes core with alternating flux Φ(t) = Φ<sub>m</sub>sin ωt.',
        sec: '<b>Secondary coil (N₂ turns)</b> — taps induced EMF E₂ = K · E₁.',
      },
      defaultNote: 'Hover transformer blocks or adjust turns ratio K = N₂/N₁ below to compute V₂ and I₂.',
      traceLabel: 'TRACE FLUX Φ',
      captionHtml: 'Common core flux links both coils simultaneously so Volts-per-turn remains identical across primary and secondary.',
    },
    model: {
      sectionTitle: 'VOLTS-PER-TURN & AMPERE-TURN BALANCE',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="115" y="65" width="230" height="145" fill="none" stroke="var(--plate-ink)" stroke-width="2"/>
        <rect x="155" y="98" width="150" height="78" fill="none" stroke="var(--plate-ink-soft)" stroke-width="1.2"/>
        <path class="ray-alt" d="M135,82 L325,82 L325,194 L135,194 Z" stroke="var(--plate-accent-2)" stroke-width="1.8" stroke-dasharray="6 4" fill="none"/>
        <text class="lbl" x="230" y="142" text-anchor="middle">CORE FLUX Φ_m</text>
        <text class="lbl" x="98" y="142" text-anchor="end">N₁</text>
        <text class="lbl" x="362" y="142">N₂</text>
      `,
      captionHtml: 'Ideal conservation equates apparent power <i>V</i><sub>1</sub><i>I</i><sub>1</sub> ≈ <i>V</i><sub>2</sub><i>I</i><sub>2</sub> across the core.',
      equations: [
        { num: '(i)', html: 'EMF equation: <i>E</i> = 4.44 · <i>f</i> · <i>N</i> · Φ<sub>m</sub>.' },
        { num: '(ii)', html: 'Transformation ratio: <i>K</i> = <i>N</i><sub>2</sub> / <i>N</i><sub>1</sub> = <i>V</i><sub>2</sub> / <i>V</i><sub>1</sub> = <i>I</i><sub>1</sub> / <i>I</i><sub>2</sub>.' },
        { num: '(iii)', html: 'Step-up when <i>K</i> > 1; Step-down when <i>K</i> < 1 (constant frequency <i>f</i>).' },
      ],
    },
    live: {
      sectionTitle: 'RATIO & FLUX CALCULATOR, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— vary turns ratio K = N₂/N₁ to inspect V₂ vs I₂ scaling —',
      controls: [
        {
          id: 'turnsK',
          label: 'TURNS RATIO K = N₂ / N₁',
          min: 0.25,
          max: 2.0,
          step: 0.25,
          defaultValue: 0.5,
          unit: 'x',
          presets: [
            { label: '0.25 Step-Dn', value: 0.25 },
            { label: '0.50 · 115V', value: 0.5 },
            { label: '1.00 Isol', value: 1.0 },
            { label: '2.00 Step-Up', value: 2.0 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const K = params.turnsK ?? 0.5;
        const v1 = 230;
        const v2 = v1 * K;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.lineWidth = dpr;
        ctx.beginPath();
        ctx.moveTo(16 * dpr, H / 2);
        ctx.lineTo(W - 16 * dpr, H / 2);
        ctx.stroke();

        const drawWave = (ampPx: number, col: string, lw: number) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = lw;
          ctx.beginPath();
          for (let x = 20 * dpr; x <= W - 20 * dpr; x++) {
            const ph = ((x - 20 * dpr) / (W - 40 * dpr)) * Math.PI * 4;
            const y = H / 2 - ampPx * Math.sin(ph);
            if (x === 20 * dpr) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        };
        drawWave(40 * dpr, PLATE_INK, 1.8 * dpr);
        drawWave(Math.min(82 * dpr, 40 * K * dpr), PLATE_RUST, 2.5 * dpr);
        return `V₁ = <b>230 V</b> · K = <b>${K.toFixed(2)}</b> · <span class="hit">V₂ = ${v2.toFixed(1)} V</span> (${K > 1 ? 'Step-Up' : K < 1 ? 'Step-Down' : '1:1 Isolation'})`;
      },
      secondaryTitleLeft: 'V₂ VS V₁ SWEEP',
      secondaryTitleRight: 'CONSTANT FREQUENCY 50 HZ',
      renderSecondary: (ctx, W, H, params) => {
        const K = params.turnsK ?? 0.5;
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'V₁ (V)', 'V₂ (V)');
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(28, H - 18);
        ctx.lineTo(W - 14, Math.max(12, H - 18 - (K / 2) * (H - 30)));
        ctx.stroke();
      },
      tableHeaderLeft: 'NO-LOAD READINGS',
      tableHeaderRightHtml: 'V₂ = K · V₁',
      computeTable: (params) => {
        const K = params.turnsK ?? 0.5;
        const rows = [50, 100, 150, 200, 230].map((v1) => ({
          label: `V₁ = ${v1}V`,
          glyphSvg: barGlyphSvg(Math.min(1, (v1 * K) / 460), PLATE_GOLD),
          value: `V₂ = ${(v1 * K).toFixed(1)} V`,
        }));
        return {
          rows,
          summaryLeftHtml: 'Volts / Turn = 4.44·<i>f</i>·Φ<sub>m</sub>',
          summaryRight: `${(230 / 400).toFixed(3)} V/turn`,
        };
      },
      captionHtml: 'Zero phase flip occurs across additive windings, holding output strictly proportional to turns ratio K.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why <em>never</em> apply DC?', bodyHtml: 'With constant DC, <i>d</i>Φ/<i>dt</i> = 0 yields zero back-EMF, so primary current surges solely against tiny winding resistance.' },
      { glyph: 'B.', titleHtml: 'Why thin laminated sheets?', bodyHtml: 'Break conductive eddy-current loops inside iron and keep core heating minimal.' },
    ],
    colophonLeft: 'TRANSFORMER RATIOS · PLATE IV',
    colophonRight: 'V₂/V₁ = N₂/N₁ = I₁/I₂ · E = 4.44 f N Φm',
  },

  /* LE-5: DC & Induction Machine Cut-Sections */
  'beee:5:4': {
    id: 'beee-le5',
    over: 'ELECTRICAL MACHINES · PLATE V · ROTATING MACHINES',
    titleHtml: 'DC &amp; AC <em>Machines</em>',
    dek: 'IDENTIFYING STATOR FIELD POLES, ARMATURE SLOTS, SPLIT-RING COMMUTATOR, BRUSHES, AND SQUIRREL-CAGE ROTOR BARS ON CUT-SECTION MODELS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="32" r="20" fill="none" stroke="#26201A" stroke-width="1.6"/><circle cx="32" cy="32" r="10" fill="none" stroke="#B9501F" stroke-width="1.8" stroke-dasharray="6 2"/><rect x="8" y="29" width="8" height="6" fill="#26201A"/><rect x="48" y="29" width="8" height="6" fill="#26201A"/></svg>`,
    bench: {
      sectionTitle: 'CUT-SECTION MACHINE ANATOMY',
      sectionTag: 'STATOR & ROTOR',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const poles = Math.round(p.poles ?? 4);
        const fHz = 50;
        const ns = (120 * fHz) / poles;
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="yoke" tabindex="0">
            <circle class="hl" cx="240" cy="148" r="88" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="2"/>
            <text class="lbl" x="240" y="46" text-anchor="middle">YOKE &amp; FIELD POLES (DC)</text>
          </g>
          <g class="part" data-p="comm" tabindex="0">
            <circle class="hl" cx="240" cy="148" r="40" fill="var(--plate-paper-2)" stroke="var(--plate-accent-2)" stroke-width="2"/>
            <circle class="hl" cx="240" cy="148" r="16" fill="var(--plate-accent)" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <text class="lbl" x="240" y="152" text-anchor="middle">COMM</text>
          </g>
          <g class="part" data-p="stator" tabindex="0">
            <circle class="hl" cx="630" cy="148" r="88" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="2"/>
            <text class="lbl" x="630" y="46" text-anchor="middle">3-Φ STATOR (${poles} POLES · Nₛ=${ns})</text>
          </g>
          <g class="part" data-p="cage" tabindex="0">
            <circle class="hl" cx="630" cy="148" r="44" fill="var(--plate-wash)" stroke="#1E6E67" stroke-width="2.2" stroke-dasharray="7 4"/>
            <text class="lbl" x="630" y="152" text-anchor="middle">CAGE ROTOR</text>
          </g>
          <path class="ray" d="M165,148 A75,75 0 1 1 315,148"/>
          <path class="ray-alt" d="M555,148 A75,75 0 1 1 705,148"/>
        `;
      },
      parts: {
        yoke: '<b>Cast-iron yoke &amp; field poles</b> — encloses return flux and mounts copper field coils.',
        comm: '<b>Segmented copper commutator + carbon brushes</b> — acts as a mechanical rectifier reversing armature current cleanly.',
        stator: '<b>3-phase laminated stator</b> — produces revolving magnetic flux rotating at synchronous speed N<sub>s</sub> = 120f/P.',
        cage: '<b>Squirrel-cage aluminium rotor</b> — skewed copper/Al bars shorted by end rings, needing zero brushes or slip rings.',
      },
      defaultNote: 'Inspect left DC cut-section vs right AC squirrel-cage cut-section, then tune pole count P below.',
      traceLabel: 'TRACE ROTATION',
      captionHtml: 'DC machines rely on a segmented commutator + brushes, whereas squirrel-cage AC motors work cleanly by induction.',
    },
    model: {
      sectionTitle: 'SYNCHRONOUS SPEED & SLIP',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <circle cx="230" cy="140" r="95" fill="none" stroke="var(--plate-ink)" stroke-width="1.6"/>
        <circle cx="230" cy="140" r="52" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <path class="ray" d="M125,140 A105,105 0 0 1 335,140" stroke="var(--plate-accent-2)" stroke-width="2" marker-end="url(#ar)"/>
        <text class="lbl" x="230" y="138" text-anchor="middle">ROTOR N_r &lt; N_s</text>
        <text class="lbl" x="230" y="256" text-anchor="middle">SLIP s = (N_s − N_r) / N_s</text>
      `,
      captionHtml: 'Relative speed difference between rotating stator field N<sub>s</sub> and cage rotor N<sub>r</sub> sustains induced rotor torque.',
      equations: [
        { num: '(i)', html: 'Synchronous speed: <i>N</i><sub>s</sub> = 120<i>f</i> / <i>P</i> (RPM).' },
        { num: '(ii)', html: 'Fractional slip: <i>s</i> = (<i>N</i><sub>s</sub> − <i>N</i><sub>r</sub>) / <i>N</i><sub>s</sub>.' },
        { num: '(iii)', html: 'DC Back EMF: <i>E</i><sub>b</sub> = <i>V</i> − <i>I</i><sub>a</sub><i>R</i><sub>a</sub> = (Φ<i>ZN</i>/60)(<i>P</i>/<i>A</i>).' },
      ],
    },
    live: {
      sectionTitle: 'SYNCHRONOUS & ROTOR SPEED, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— select pole count P (2, 4, 6, 8) to inspect N_s and full-load N_r —',
      controls: [
        {
          id: 'poles',
          label: 'STATOR POLES P (f=50 Hz)',
          min: 2,
          max: 8,
          step: 2,
          defaultValue: 4,
          unit: 'poles',
          presets: [
            { label: '2 Poles', value: 2 },
            { label: '4 Poles', value: 4 },
            { label: '6 Poles', value: 6 },
            { label: '8 Poles', value: 8 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const P = params.poles ?? 4;
        const Ns = (120 * 50) / P;
        const Nr = Ns * 0.96; // 4% full-load slip
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const cx = W / 2;
        const cy = H / 2;
        for (let i = 0; i < P; i++) {
          const ang = (i * 2 * Math.PI) / P;
          const x = cx + Math.cos(ang) * 74 * dpr;
          const y = cy + Math.sin(ang) * 74 * dpr;
          ctx.fillStyle = i % 2 === 0 ? PLATE_RUST : PLATE_BLUE;
          ctx.beginPath();
          ctx.arc(x, y, 11 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.arc(cx, cy, 44 * dpr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = PLATE_INK;
        ctx.font = `600 ${12 * dpr}px "IBM Plex Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`Ns = ${Ns} RPM`, cx, cy - 4 * dpr);
        ctx.fillText(`Nr ≈ ${Math.round(Nr)} RPM`, cx, cy + 14 * dpr);
        return `P = <b>${P} poles</b> · N<sub>s</sub> = <b>${Ns} RPM</b> · 4% slip rotor = <span class="hit">${Math.round(Nr)} RPM</span>`;
      },
      secondaryTitleLeft: 'SPEED VS POLES (120f/P)',
      secondaryTitleRight: '50 HZ SUPPLY',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'Poles', 'RPM');
        ctx.strokeStyle = PLATE_GOLD;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        [2, 4, 6, 8].forEach((p, idx) => {
          const x = 28 + ((p - 2) / 6) * (W - 44);
          const y = H - 18 - ((6000 / p) / 3000) * (H - 30);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        const cp = params.poles ?? 4;
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(28 + ((cp - 2) / 6) * (W - 44), H - 18 - ((6000 / cp) / 3000) * (H - 30), 4.5, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'STANDARD SPEEDS (50 HZ)',
      tableHeaderRightHtml: 'N<sub>r</sub> = (1−s)N<sub>s</sub>',
      computeTable: (params) => {
        const curP = params.poles ?? 4;
        const rows = [2, 4, 6, 8, 12].map((p) => {
          const ns = (120 * 50) / p;
          return {
            label: `${p} Poles`,
            glyphSvg: barGlyphSvg(ns / 3000, p === curP ? PLATE_RUST : PLATE_GOLD),
            value: `${ns} / ${Math.round(ns * 0.96)} RPM`,
          };
        });
        return {
          rows,
          summaryLeftHtml: `Active ${curP}-pole torque slip (4%)`,
          summaryRight: `${Math.round(((120 * 50) / curP) * 0.96)} RPM`,
        };
      },
      captionHtml: 'More pole pairs divide the electrical cycle cleanly into slower synchronous magnetic rotations.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why can an induction rotor never hit <em>N</em><sub>s</sub>?', bodyHtml: 'At zero slip (N<sub>r</sub> = N<sub>s</sub>), rotor bars cut zero flux, inducing zero EMF and zero torque.' },
      { glyph: 'B.', titleHtml: 'Why skew cage rotor bars?', bodyHtml: 'Prevents magnetic cogging/locking with stator teeth and softens acoustic hum at start.' },
    ],
    colophonLeft: 'CUT-SECTION MACHINES · PLATE V',
    colophonRight: 'Ns = 120f/P · DC COMMUTATOR VS CAGE INDUCTION',
  },

  /* LE-6: V-I Characteristics of p-n Diode (BEEE Bench) */
  'beee:5:5': {
    id: 'beee-le6',
    over: 'SEMICONDUCTORS · PLATE VI · DIODE TEST BENCH',
    titleHtml: 'P–N Diode <em>V–I</em>',
    dek: 'TRACING SILICON AND GERMANIUM DIODE CONDUCTION ON A BREADBOARD TO EXTRACT CUT-IN VOLTAGE V_γ AND FORWARD RESISTANCE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><line x1="12" y1="32" x2="26" y2="32" stroke="#26201A" stroke-width="2"/><polygon points="26,20 26,44 42,32" fill="#B9501F" stroke="#26201A" stroke-width="1.6"/><line x1="42" y1="20" x2="42" y2="44" stroke="#26201A" stroke-width="2.6"/><line x1="42" y1="32" x2="54" y2="32" stroke="#26201A" stroke-width="2"/></svg>`,
    bench: {
      sectionTitle: 'DIODE TRAINER BREADBOARD',
      sectionTag: 'SI VS GE KNEE',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const vB = (p.vFwd ?? 0.72).toFixed(2);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="psu" tabindex="0">
            <rect class="hl" x="62" y="102" width="115" height="96" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="120" y="150" text-anchor="middle">DC ${vB} V</text>
          </g>
          <g class="part" data-p="rlim" tabindex="0">
            <rect class="hl" x="245" y="96" width="90" height="30" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="290" y="115" text-anchor="middle">R_s = 100 Ω</text>
          </g>
          <g class="part" data-p="dut" tabindex="0">
            <polygon class="hl" points="435,92 435,130 470,111" fill="var(--plate-accent)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <line x1="470" y1="92" x2="470" y2="130" stroke="var(--plate-ink)" stroke-width="2.6"/>
            <text class="lbl" x="452" y="76" text-anchor="middle">DIODE (BAND=K)</text>
          </g>
          <g class="part" data-p="mA" tabindex="0">
            <circle class="hl" cx="620" cy="111" r="24" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="620" y="115" text-anchor="middle">mA</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M177,111 L245,111 M335,111 L435,111 M472,111 L596,111 M644,111 L712,111 L712,232 L120,232 L120,198"/>
        `;
      },
      parts: {
        psu: '<b>0–15 V Variable DC Trainer</b> — fine potentiometer steps 0.1 V increments cleanly around the knee.',
        rlim: '<b>100 Ω Current Limiter</b> — caps thermal surge past 0.7 V.',
        dut: '<b>1N4007 (Si) / OA79 (Ge)</b> — silver ring stripe marks the cathode (n-side).',
        mA: '<b>Dual-range mA/µA meter</b> — swaps to sensitive µA scale under reverse bias.',
      },
      defaultNote: 'Hover parts on the trainer board, then drag bias V below to compare Si (0.7 V) vs Ge (0.3 V) turn-on.',
      traceLabel: 'TRACE CURRENT',
      captionHtml: 'Anode-to-cathode forward bias turns the diode sharply ON above V_γ; reverse bias seals conduction near zero.',
    },
    model: {
      sectionTitle: 'CUT-IN THRESHOLD & RESISTANCE',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="210" x2="405" y2="210" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="150" y1="40" x2="150" y2="235" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <path d="M150,210 Q210,208 235,140 L270,52" fill="none" stroke="var(--plate-accent)" stroke-width="2.2"/>
        <path d="M150,210 Q260,208 300,140 L345,52" fill="none" stroke="var(--plate-accent-2)" stroke-width="2.2"/>
        <text class="lbl" x="230" y="228" text-anchor="middle">0.3V Ge</text>
        <text class="lbl" x="305" y="228" text-anchor="middle">0.7V Si</text>
      `,
      captionHtml: 'Germanium crosses knee earlier (0.3 V) due to its narrower band gap compared to Silicon (0.7 V).',
      equations: [
        { num: '(i)', html: 'Forward threshold: <i>V</i><sub>γ</sub> ≈ 0.7 V (Si), ≈ 0.3 V (Ge).' },
        { num: '(ii)', html: 'Dynamic resistance: <i>r</i><sub>f</sub> = Δ<i>V</i> / Δ<i>I</i> past knee.' },
        { num: '(iii)', html: 'Static resistance: <i>R</i><sub>DC</sub> = <i>V</i> / <i>I</i>.' },
      ],
    },
    live: {
      sectionTitle: 'SI VS GE KNEE BENCH, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— tune diode voltage to read Si and Ge milliamps side by side —',
      controls: [
        {
          id: 'vFwd',
          label: 'FORWARD / REVERSE BIAS V',
          min: -1.5,
          max: 0.9,
          step: 0.04,
          defaultValue: 0.72,
          unit: 'V',
          presets: [
            { label: '0.30V Ge Knee', value: 0.3 },
            { label: '0.50V', value: 0.5 },
            { label: '0.70V Si Knee', value: 0.7 },
            { label: '0.86V Full On', value: 0.86 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const curV = params.vFwd ?? 0.72;
        const iSi = (v: number) => (v > 0 ? 0.002 * (Math.exp(v / 0.092) - 1) : 0);
        const iGe = (v: number) => (v > 0 ? 0.08 * (Math.exp(v / 0.082) - 1) : 0);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const ox = W * 0.45, oy = H * 0.8;
        ctx.strokeStyle = 'rgba(38,32,26,.4)';
        ctx.beginPath();
        ctx.moveTo(14 * dpr, oy);
        ctx.lineTo(W - 14 * dpr, oy);
        ctx.moveTo(ox, 14 * dpr);
        ctx.lineTo(ox, H - 14 * dpr);
        ctx.stroke();

        const plotCurve = (fn: (v: number) => number, col: string) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.2 * dpr;
          ctx.beginPath();
          for (let x = 18 * dpr; x <= W - 18 * dpr; x++) {
            const v = -1.5 + ((x - 18 * dpr) / (W - 36 * dpr)) * 2.4;
            const y = oy - (Math.min(40, fn(v)) / 42) * (oy - 18 * dpr);
            if (x === 18 * dpr) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        };
        plotCurve(iGe, PLATE_GOLD);
        plotCurve(iSi, PLATE_RUST);
        return `V = <b>${curV.toFixed(2)} V</b> · I(Ge) = <b>${Math.min(99, iGe(curV)).toFixed(1)} mA</b> · I(Si) = <span class="hit">${Math.min(99, iSi(curV)).toFixed(1)} mA</span>`;
      },
      secondaryTitleLeft: 'SI VS GE KNEE COMPARISON',
      secondaryTitleRight: 'GOLD=GE · RUST=SI',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'V (V)', 'I (mA)');
        const cx = 28 + (Math.max(0, params.vFwd ?? 0.72) / 0.9) * (W - 40);
        ctx.strokeStyle = PLATE_INK;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(cx, 10);
        ctx.lineTo(cx, H - 18);
        ctx.stroke();
        ctx.setLineDash([]);
      },
      tableHeaderLeft: 'SI VS GE AT KEY VOLTAGES',
      tableHeaderRightHtml: 'Si V<sub>γ</sub>=0.7V · Ge V<sub>γ</sub>=0.3V',
      computeTable: (params) => {
        const iSi = (v: number) => 0.002 * (Math.exp(v / 0.092) - 1);
        const rows = [0.3, 0.5, 0.65, 0.72, 0.84].map((v) => ({
          label: `${v.toFixed(2)} V`,
          glyphSvg: barGlyphSvg(Math.min(1, iSi(v) / 25), PLATE_RUST),
          value: `${iSi(v).toFixed(2)} mA (Si)`,
        }));
        return {
          rows,
          summaryLeftHtml: 'Operating bias',
          summaryRight: `${(params.vFwd ?? 0.72).toFixed(2)} V (${(params.vFwd ?? 0.72) >= 0.68 ? 'Si Active' : 'Sub-threshold'})`,
        };
      },
      captionHtml: 'Clear silver cathode band aligns toward negative supply return during normal forward testing.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why band marks <em>cathode</em>?', bodyHtml: 'Forward current enters the unmarked anode side and exits out the painted silver ring cathode.' },
      { glyph: 'B.', titleHtml: 'What limits reverse breakdown?', bodyHtml: 'Keep reverse test voltage strictly below peak inverse rating (PIV) on small lab signal diodes.' },
    ],
    colophonLeft: 'DIODE BENCH · PLATE VI',
    colophonRight: 'CUT-IN KNEE · SI 0.7 V / GE 0.3 V',
  },

  /* LE-7: Half-Wave & Full-Wave Rectifier + Capacitor Filter */
  'beee:5:6': {
    id: 'beee-le7',
    over: 'POWER ELECTRONICS · PLATE VII · AC-TO-DC RECTIFICATION',
    titleHtml: 'Bridge <em>Rectifier</em>',
    dek: 'OBSERVING HALF-WAVE VS FULL-WAVE RECTIFICATION ON A DUAL-TRACE CRO AND WATCHING CAPACITOR SMOOTHING COLLAPSE OUTPUT RIPPLE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><polygon points="32,10 54,32 32,54 10,32" fill="none" stroke="#26201A" stroke-width="1.6"/><circle cx="32" cy="32" r="4" fill="#D6951F"/></svg>`,
    bench: {
      sectionTitle: 'BRIDGE DIODE & FILTER CRO RIG',
      sectionTag: 'PULSE TO DC',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const capOn = Math.round(p.capUf ?? 470);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="xfmr" tabindex="0">
            <rect class="hl" x="62" y="102" width="110" height="96" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="117" y="154" text-anchor="middle">12V~ XFMR</text>
          </g>
          <g class="part" data-p="bridge" tabindex="0">
            <polygon class="hl" points="350,82 420,148 350,214 280,148" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="350" y="152" text-anchor="middle">4×1N4007</text>
          </g>
          <g class="part" data-p="cfilt" tabindex="0">
            <line x1="540" y1="112" x2="540" y2="140" stroke="var(--plate-ink)" stroke-width="2"/>
            <line class="hl" x1="518" y1="140" x2="562" y2="140" stroke="var(--plate-accent-2)" stroke-width="4"/>
            <line class="hl" x1="518" y1="154" x2="562" y2="154" stroke="var(--plate-ink)" stroke-width="4"/>
            <line x1="540" y1="154" x2="540" y2="188" stroke="var(--plate-ink)" stroke-width="2"/>
            <text class="lbl" x="540" y="96" text-anchor="middle">FILTER ${capOn} µF</text>
          </g>
          <g class="part" data-p="load" tabindex="0">
            <rect class="hl" x="675" y="116" width="44" height="68" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="697" y="154" text-anchor="middle">R_L</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M172,115 L312,115 M172,182 L312,182 M420,148 L480,148 L480,112 L697,112 L697,116"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M697,184 L697,188 L480,188 L480,214 L350,214"/>
        `;
      },
      parts: {
        xfmr: '<b>230V → 12V Step-Down Transformer</b> — isolates AC mains safely before feeding bridge diodes.',
        bridge: '<b>4-Diode Graetz Bridge</b> — steers both positive and negative AC half-cycles identically down through load R<sub>L</sub>.',
        cfilt: '<b>Shunt Electrolytic Capacitor</b> — charges rapidly to V<sub>m</sub> and discharges gently between humps to shrink ripple.',
        load: '<b>1 kΩ Load Resistor + CRO Probe</b> — displays pulsating DC vs flat filtered DC across output rails.',
      },
      defaultNote: 'Hover bridge blocks or vary filter capacitor C (µF) below to compare ripple collapse.',
      traceLabel: 'TRACE DC FLOW',
      captionHtml: 'Diagonal diode pairs take turns conducting every half-cycle, doubling ripple frequency from 50 Hz to 100 Hz.',
    },
    model: {
      sectionTitle: 'FULL-WAVE VS HALF-WAVE METRICS',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="45" y1="190" x2="420" y2="190" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <path d="M55,190 Q100,60 145,190 Q190,60 235,190 Q280,60 325,190 Q370,60 415,190" fill="none" stroke="var(--plate-accent)" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M100,124 L190,124 L280,124 L370,124" fill="none" stroke="var(--plate-accent-2)" stroke-width="2.4"/>
        <text class="lbl" x="230" y="96" text-anchor="middle">CAPACITOR RIDES PEAK TO PEAK</text>
        <text class="lbl" x="230" y="220" text-anchor="middle">T_RIPPLE = 10 ms (100 HZ FULL-WAVE)</text>
      `,
      captionHtml: 'Electrolytic reservoir bridges dips between peaks; higher load resistance slows discharge decay.',
      equations: [
        { num: '(i)', html: 'Unfiltered Bridge DC: <i>V</i><sub>dc</sub> = 2<i>V</i><sub>m</sub> / π (81.2% max efficiency, ripple 0.48).' },
        { num: '(ii)', html: 'Unfiltered Half-Wave: <i>V</i><sub>dc</sub> = <i>V</i><sub>m</sub> / π (40.6% max efficiency, ripple 1.21).' },
        { num: '(iii)', html: 'Capacitor filtered peak ripple: γ ≈ 1 / (4√3 · <i>f</i> · <i>R</i><sub>L</sub> · <i>C</i>).' },
      ],
    },
    live: {
      sectionTitle: 'CRO OUTPUT RIPPLE, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— tune shunt filter capacitance C (µF) to observe ripple smoothing —',
      controls: [
        {
          id: 'capUf',
          label: 'FILTER CAPACITANCE C',
          min: 0,
          max: 1000,
          step: 50,
          defaultValue: 470,
          unit: 'µF',
          presets: [
            { label: '0 µF Unfiltered', value: 0 },
            { label: '100 µF', value: 100 },
            { label: '470 µF', value: 470 },
            { label: '1000 µF Smooth', value: 1000 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const Cuf = params.capUf ?? 470;
        const Vm = 16.9; // 12V rms
        const rippleV = Cuf === 0 ? Vm : Vm / (100 * 0.5 * (Cuf * 1e-6) * 1000 + 1);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#121512';
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(214,149,31,0.35)';
        ctx.lineWidth = dpr;
        ctx.beginPath();
        for (let x = 0; x <= W; x++) {
          const ph = (x / W) * Math.PI * 3;
          const v = Vm * Math.abs(Math.sin(ph));
          const y = H - 24 * dpr - (v / 18) * (H - 52 * dpr);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.strokeStyle = '#D6951F';
        ctx.lineWidth = 2.5 * dpr;
        ctx.beginPath();
        for (let x = 0; x <= W; x++) {
          const ph = (x / W) * Math.PI * 3;
          const rect = Vm * Math.abs(Math.sin(ph));
          const saw = Cuf === 0 ? rect : Math.max(rect, Vm - rippleV * ((ph % Math.PI) / Math.PI));
          const y = H - 24 * dpr - (saw / 18) * (H - 52 * dpr);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const rf = Cuf === 0 ? 0.482 : rippleV / (2 * 1.414 * Vm);
        return `C = <b>${Cuf} µF</b> · ΔV<sub>pp</sub> ≈ <b>${rippleV.toFixed(2)} V</b> · <span class="hit">Ripple γ ≈ ${rf.toFixed(3)}</span>`;
      },
      secondaryTitleLeft: 'RIPPLE DECAY VS CAPACITANCE',
      secondaryTitleRight: 'R_L = 500 Ω BENCH',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'C (µF)', 'γ');
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let c = 0; c <= 1000; c += 25) {
          const rf = c === 0 ? 0.48 : Math.min(0.48, 1 / (0.173 * c + 2.1));
          const x = 28 + (c / 1000) * (W - 40);
          const y = H - 18 - (rf / 0.52) * (H - 30);
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cc = params.capUf ?? 470;
        const rf = cc === 0 ? 0.48 : Math.min(0.48, 1 / (0.173 * cc + 2.1));
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(28 + (cc / 1000) * (W - 40), H - 18 - (rf / 0.52) * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'FILTER CAPACITORS',
      tableHeaderRightHtml: 'γ vs C (R<sub>L</sub> = 500 Ω)',
      computeTable: (params) => {
        const curC = params.capUf ?? 470;
        const rows = [0, 100, 220, 470, 1000].map((c) => {
          const rf = c === 0 ? 0.482 : 1 / (0.173 * c + 2.1);
          return {
            label: `${c} µF`,
            glyphSvg: barGlyphSvg(rf / 0.5, rf < 0.05 ? PLATE_TEAL : PLATE_GOLD),
            value: `γ = ${rf.toFixed(3)}`,
          };
        });
        return {
          rows,
          summaryLeftHtml: `DC Baseline at ${curC} µF`,
          summaryRight: curC === 0 ? '10.76 V avg (unfiltered)' : '~15.9 V smoothed',
        };
      },
      captionHtml: 'Unfiltered bridge achieves 81.2% rectification efficiency; adding shunt capacitance drives ripple near zero.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why bridge beats centre-tap PIV?', bodyHtml: 'Two series diodes share each non-conducting half-cycle, keeping Peak Inverse Voltage at <i>V</i><sub>m</sub> instead of 2<i>V</i><sub>m</sub>.' },
      { glyph: 'B.', titleHtml: 'Check electrolytic polarity.', bodyHtml: 'Negative (−) stripe must tie to common ground—reversed electrolytics heat and burst rapidly.' },
    ],
    colophonLeft: 'BRIDGE RECTIFIER · PLATE VII',
    colophonRight: 'γ_HWR = 1.21 · γ_FWR = 0.48 · CRO FILTER BENCH',
  },

  /* LE-8: Zener Diode Voltage Regulator */
  'beee:5:7': {
    id: 'beee-le8',
    over: 'POWER ELECTRONICS · PLATE VIII · LINE & LOAD REGULATION',
    titleHtml: 'Zener <em>Regulator</em>',
    dek: 'OPERATING A REVERSE-BIASED ZENER DIODE PAST BREAKDOWN V_z TO CLAMP OUTPUT LOAD VOLTAGE CONSTANT AGAINST WIDE INPUT SWINGS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><line x1="12" y1="32" x2="26" y2="32" stroke="#26201A" stroke-width="2"/><polygon points="42,20 42,44 26,32" fill="#D6951F" stroke="#26201A" stroke-width="1.6"/><polyline points="22,20 26,20 26,44 30,44" fill="none" stroke="#26201A" stroke-width="2.4"/><line x1="42" y1="32" x2="54" y2="32" stroke="#26201A" stroke-width="2"/></svg>`,
    bench: {
      sectionTitle: 'SHUNT ZENER REGULATION CIRCUIT',
      sectionTag: 'V_Z = 5.1 V',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const vin = (p.vIn ?? 10).toFixed(1);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="vin" tabindex="0">
            <rect class="hl" x="58" y="102" width="112" height="96" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="114" y="154" text-anchor="middle">V_in = ${vin}V</text>
          </g>
          <g class="part" data-p="rs" tabindex="0">
            <rect class="hl" x="250" y="88" width="110" height="30" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="305" y="107" text-anchor="middle">R_s = 220 Ω</text>
          </g>
          <g class="part" data-p="zener" tabindex="0">
            <polygon class="hl" points="455,168 485,168 470,136" fill="var(--plate-accent)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <polyline points="452,136 488,136" fill="none" stroke="var(--plate-ink)" stroke-width="2.6"/>
            <text class="lbl" x="502" y="156">5.1V ZENER</text>
          </g>
          <g class="part" data-p="rl" tabindex="0">
            <rect class="hl" x="670" y="114" width="54" height="76" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="697" y="156" text-anchor="middle">R_L 470Ω</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M170,103 L250,103 M360,103 L470,103 L470,136 M470,103 L697,103 L697,114 M470,168 L470,226 L114,226 L114,198"/>
          <path class="ray-alt" d="M697,190 L697,226 L470,226"/>
        `;
      },
      parts: {
        vin: '<b>Unregulated DC input (0–15 V)</b> — rises well above V<sub>z</sub> = 5.1 V to test line regulation.',
        rs: '<b>Series dropping resistor (220 Ω)</b> — absorbs excess voltage drop (V<sub>in</sub> − V<sub>z</sub>) cleanly.',
        zener: '<b>Reverse-biased 5.1 V Zener</b> — clamps load node at 5.1 V once V<sub>node</sub> crosses knee.',
        rl: '<b>470 Ω Output Load</b> — draws constant I<sub>L</sub> = 5.1 V / 470 Ω ≈ 10.9 mA while regulated.',
      },
      defaultNote: 'Hover parts, then drag unregulated input V_in below to verify the Zener breakdown plateau.',
      traceLabel: 'TRACE CURRENTS',
      captionHtml: 'Series resistor takes the slack of fluctuating supply while shunt Zener sinks excess mA to lock output at 5.1 V.',
    },
    model: {
      sectionTitle: 'SHUNT BREAKDOWN CLAMPING',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="210" x2="405" y2="210" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="65" y1="45" x2="65" y2="230" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <polyline points="65,210 210,126 390,126" fill="none" stroke="var(--plate-accent-2)" stroke-width="2.4"/>
        <text class="lbl" x="210" y="108" text-anchor="middle">KNEE REGIME</text>
        <text class="lbl" x="308" y="114" text-anchor="middle">CLAMPED V_OUT ≈ 5.1V</text>
        <text class="lbl" x="240" y="246" text-anchor="middle">UNREGULATED V_IN (V)</text>
      `,
      captionHtml: 'Below breakdown the Zener stays OFF (simple divider); past breakdown V<sub>L</sub> holds steady at V<sub>z</sub>.',
      equations: [
        { num: '(i)', html: 'Source current: <i>I</i><sub>s</sub> = (<i>V</i><sub>in</sub> − <i>V</i><sub>out</sub>) / <i>R</i><sub>s</sub>.' },
        { num: '(ii)', html: 'Node balance: <i>I</i><sub>s</sub> = <i>I</i><sub>z</sub> + <i>I</i><sub>L</sub> (Zener conducts when open-node <i>V</i><sub>th</sub> ≥ <i>V</i><sub>z</sub>).' },
        { num: '(iii)', html: 'Line regulation = (Δ<i>V</i><sub>out</sub> / Δ<i>V</i><sub>in</sub>) × 100%.' },
      ],
    },
    live: {
      sectionTitle: 'REGULATION TABLE, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— sweep V_in from 2 V to 15 V to observe breakdown clamping —',
      controls: [
        {
          id: 'vIn',
          label: 'INPUT VOLTAGE V_in',
          min: 2,
          max: 15,
          step: 0.5,
          defaultValue: 10,
          unit: 'V',
          presets: [
            { label: '4 V Unreg', value: 4 },
            { label: '7.5 V Knee', value: 7.5 },
            { label: '10 V Reg', value: 10 },
            { label: '14 V High', value: 14 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const vin = params.vIn ?? 10;
        const calcVout = (v: number) => Math.min(5.1 + Math.max(0, v - 7.49) * 0.015, v * (470 / (220 + 470)));
        const vout = calcVout(vin);
        const regulated = vin * (470 / 690) >= 5.1;
        const isMa = ((vin - vout) / 220) * 1000;
        const ilMa = (vout / 470) * 1000;
        const izMa = Math.max(0, isMa - ilMa);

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

        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 2.4 * dpr;
        ctx.beginPath();
        for (let v = 2; v <= 15; v += 0.25) {
          const x = padL + ((v - 2) / 13) * (W - padL - 18 * dpr);
          const y = H - padB - (calcVout(v) / 6.2) * (H - padB - 20 * dpr);
          if (v === 2) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const px = padL + ((vin - 2) / 13) * (W - padL - 18 * dpr);
        const py = H - padB - (vout / 6.2) * (H - padB - 20 * dpr);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(px, py, 5 * dpr, 0, Math.PI * 2);
        ctx.fill();
        return `V<sub>out</sub> = <b>${vout.toFixed(2)} V</b> · I<sub>Z</sub> = <b>${izMa.toFixed(1)} mA</b> · <span class="hit">${regulated ? 'REGULATED PLATEAU' : 'PRE-BREAKDOWN'}</span>`;
      },
      secondaryTitleLeft: 'ZENER SHUNT CURRENT I_Z',
      secondaryTitleRight: 'CLAMPS SAFELY ABOVE 7.5V',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'V_in (V)', 'I_Z (mA)');
        ctx.strokeStyle = PLATE_TEAL;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let v = 2; v <= 15; v += 0.5) {
          const vout = Math.min(5.1, v * (470 / 690));
          const iz = Math.max(0, ((v - vout) / 220 - vout / 470) * 1000);
          const x = 28 + ((v - 2) / 13) * (W - 40);
          const y = H - 18 - (iz / 36) * (H - 30);
          if (v === 2) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cx = 28 + (((params.vIn ?? 10) - 2) / 13) * (W - 40);
        ctx.strokeStyle = PLATE_RUST;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(cx, 10);
        ctx.lineTo(cx, H - 18);
        ctx.stroke();
        ctx.setLineDash([]);
      },
      tableHeaderLeft: 'REGULATION TABLE',
      tableHeaderRightHtml: 'I<sub>S</sub> = I<sub>Z</sub> + I<sub>L</sub>',
      computeTable: (params) => {
        const calcRow = (v: number) => {
          const vo = Math.min(5.1, v * (470 / 690));
          const iz = Math.max(0, ((v - vo) / 220 - vo / 470) * 1000);
          return { vo, iz };
        };
        const rows = [4, 7.5, 10, 12, 15].map((v) => {
          const r = calcRow(v);
          return {
            label: `V_in = ${v}V`,
            glyphSvg: barGlyphSvg(r.vo / 5.5, r.iz > 0 ? PLATE_TEAL : PLATE_GOLD),
            value: `${r.vo.toFixed(2)}V (${r.iz.toFixed(1)}mA)`,
          };
        });
        const cur = calcRow(params.vIn ?? 10);
        return {
          rows,
          summaryLeftHtml: `Power P<sub>Z</sub> = V<sub>Z</sub>·I<sub>Z</sub>`,
          summaryRight: `${(cur.vo * cur.iz).toFixed(1)} mW`,
        };
      },
      captionHtml: 'Output locks firmly near 5.1 V across all inputs where divider open-voltage exceeds V<sub>z</sub>.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why Zeners work in <em>reverse bias</em>?', bodyHtml: 'Heavy doping makes depletion thin enough for controlled avalanche/Zener breakdown at precise voltages without damage.' },
      { glyph: 'B.', titleHtml: 'Never exceed <em>P<sub>Z,max</sub></em>.', bodyHtml: 'At very high V<sub>in</sub> or open-load, all excess mA sink through the Zener—keep V·I<sub>Z</sub> below rating (500 mW).' },
    ],
    colophonLeft: 'ZENER REGULATOR · PLATE VIII',
    colophonRight: 'I_s = I_z + I_L · REVERSE BREAKDOWN CLAMP',
  },
};
