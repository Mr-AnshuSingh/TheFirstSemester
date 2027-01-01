import {
  barGlyphSvg,
  drawArchivalAxes,
  ExperimentPlateSpec,
  PLATE_DEEP,
  PLATE_GOLD,
  PLATE_INK,
  PLATE_PAPER,
  PLATE_PAPER2,
  PLATE_RUST,
  PLATE_SOFT,
  ringGaugeSvg,
  wl2rgb,
  wlCss,
} from './types';

export const PHY_OPTICS_PLATES: Record<string, ExperimentPlateSpec> = {
  /* LE-1: Diffraction Grating Spectrometer */
  'phy:5:0': {
    id: 'phy-le1',
    over: 'PHYSICAL OPTICS · PLATE I · DIFFRACTION SPECTROMETRY',
    titleHtml: 'Diffraction <em>Grating</em>',
    dek: 'ANGULAR DISPERSION OF MERCURY VAPOUR SPECTRAL LINES THROUGH A PLANE TRANSMISSION GRATING MOUNTED FOR NORMAL INCIDENCE ON A SPECTROMETER.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><g stroke="#26201A" stroke-width="1.2" fill="none"><line x1="10" y1="32" x2="28" y2="32"/><line x1="28" y1="16" x2="28" y2="48" stroke-dasharray="2 2"/><line x1="28" y1="32" x2="54" y2="32"/><line x1="28" y1="32" x2="51" y2="18" stroke="#1E6E67"/><line x1="28" y1="32" x2="51" y2="25" stroke="#D6951F"/><line x1="28" y1="32" x2="51" y2="46" stroke="#B9501F"/></g><circle cx="28" cy="32" r="2.2" fill="#26201A"/></svg>`,
    bench: {
      sectionTitle: 'SPECTROMETER BENCH',
      sectionTag: 'SCHEMATIC LAYOUT',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 320',
      renderSvgInner: (p) => {
        const linesMm = Math.round(p.linesMm ?? 600);
        return `
          <rect x="30" y="290" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="289" x2="852" y2="289" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="lamp" tabindex="0">
            <rect x="68" y="185" width="6" height="104" fill="rgba(38,32,26,.45)"/>
            <rect class="hl" x="42" y="128" width="58" height="58" rx="14" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <rect class="hl" x="95" y="143" width="6" height="28" rx="2" fill="#2C5890" stroke="var(--plate-ink)" stroke-width=".9"/>
            <text class="lbl" x="71" y="218" text-anchor="middle">HG LAMP</text>
          </g>
          <g class="part" data-p="coll" tabindex="0">
            <rect x="210" y="176" width="5" height="113" fill="rgba(38,32,26,.45)"/>
            <rect class="hl" x="140" y="142" width="140" height="30" rx="3" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <line x1="146" y1="145" x2="146" y2="169" stroke="var(--plate-ink)" stroke-width="3"/>
            <text class="lbl" x="210" y="212" text-anchor="middle">COLLIMATOR SLIT</text>
          </g>
          <g class="part" data-p="grating" tabindex="0">
            <ellipse class="hl" cx="430" cy="235" rx="68" ry="14" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <rect x="424" y="170" width="12" height="65" fill="rgba(38,32,26,.45)"/>
            <rect class="hl" x="422" y="120" width="16" height="72" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <line x1="430" y1="125" x2="430" y2="187" stroke="var(--plate-accent-2)" stroke-width="1.5" stroke-dasharray="2 3"/>
            <text class="lbl" x="430" y="106" text-anchor="middle">GRATING (${linesMm} l/mm)</text>
          </g>
          <g class="part" data-p="tele" tabindex="0">
            <g transform="rotate(-17 430 157)">
              <rect class="hl" x="550" y="142" width="150" height="30" rx="3" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
              <rect x="695" y="147" width="18" height="20" rx="2" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.2"/>
            </g>
            <text class="lbl" x="695" y="88" text-anchor="middle">TELESCOPE (+n ORDER)</text>
          </g>
          <g class="part" data-p="vernier" tabindex="0">
            <circle class="hl" cx="430" cy="235" r="24" fill="none" stroke="var(--plate-ink)" stroke-width="1.2" stroke-dasharray="3 2"/>
            <text class="lbl" x="430" y="274" text-anchor="middle">VERNIERS V1 &amp; V2 (LC 1')</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M104,157 L280,157 L422,157"/>
          <path class="ray" marker-end="url(#ah)" d="M438,157 L680,157"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M438,157 L675,85"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M438,157 L675,228"/>
        `;
      },
      parts: {
        lamp: '<b>Mercury vapour lamp</b> — emits crisp discrete line wavelengths (436 nm violet, 546 nm green, 578 nm yellow doublet).',
        coll: '<b>Collimator</b> — places the vertical entrance slit at the focal plane so strictly parallel plane waves strike the grating.',
        grating: '<b>Transmission grating</b> — thousands of closely ruled parallel grooves; spacing e = (a+b) = 1/N sets the diffraction angles.',
        tele: '<b>Astronomical telescope</b> — rotates smoothly around the table axis to catch direct (n=0) and diffracted (n=1,2) spectral images.',
        vernier: '<b>Dual verniers V1 &amp; V2</b> — 180° opposite scales eliminate eccentricity error of the circular dial.',
      },
      defaultNote: 'Hover or tap any spectrometer module above, then toggle Trace Rays to compare n=0 direct vs diffracted orders.',
      traceLabel: 'TRACE RAYS',
      captionHtml: '<b>Bench view.</b> Collimated mercury light strikes the ruled grating at normal incidence and fans symmetrically to both sides by angle θ.',
    },
    model: {
      sectionTitle: 'GRATING EQUATION & SLIT PATH DIFFERENCE',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 320',
      renderSvgInner: () => `
        <line x1="110" y1="30" x2="110" y2="280" stroke="var(--plate-ink)" stroke-width="3" stroke-dasharray="14 14"/>
        <line x1="20" y1="155" x2="430" y2="155" stroke="var(--plate-ink-soft)" stroke-width=".9" stroke-dasharray="6 4"/>
        <line x1="30" y1="100" x2="110" y2="100" stroke="var(--plate-accent)" stroke-width="1.8" marker-end="url(#ah)"/>
        <line x1="30" y1="155" x2="110" y2="155" stroke="var(--plate-accent)" stroke-width="1.8" marker-end="url(#ah)"/>
        <line x1="30" y1="210" x2="110" y2="210" stroke="var(--plate-accent)" stroke-width="1.8" marker-end="url(#ah)"/>
        <line x1="110" y1="100" x2="360" y2="48" stroke="var(--plate-accent-2)" stroke-width="1.6" marker-end="url(#ar)"/>
        <line x1="110" y1="155" x2="360" y2="103" stroke="var(--plate-accent-2)" stroke-width="1.6" marker-end="url(#ar)"/>
        <line x1="110" y1="210" x2="360" y2="158" stroke="var(--plate-accent-2)" stroke-width="1.6" marker-end="url(#ar)"/>
        <line x1="110" y1="155" x2="122" y2="208" stroke="var(--plate-ink)" stroke-width="1.4" stroke-dasharray="3 2"/>
        <text class="sym" x="92" y="132" text-anchor="end">e = a+b</text>
        <text class="sym" x="195" y="148">θ</text>
        <text class="lbl" x="285" y="218">PATH DIFF = (a+b)sinθ</text>
        <path class="lead" d="M122,202 L278,215"/>
      `,
      captionHtml: 'Adjacent grating slits separated by <i>e = a + b</i> introduce an optical path lag of <i>e sin θ</i> along angle θ.',
      equations: [
        { num: '(i)', html: 'Grating constant: <i>e</i> = (<i>a</i> + <i>b</i>) = 1 / <i>N</i> (or 2.54 cm / lines-per-inch).' },
        { num: '(ii)', html: 'Constructive principal maximum: (<i>a</i> + <i>b</i>) sin θ = <i>n</i>λ, <i>n</i> = 1, 2…' },
        { num: '(iii)', html: 'Experimental angle from both sides: θ = |θ<sub>L</sub> − θ<sub>R</sub>| / 2 (eliminates zero-alignment bias).' },
      ],
    },
    live: {
      sectionTitle: 'SPECTROMETER FIELD, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'circle',
      defaultProbeHtml: '— move across the telescope eyepiece to measure angle θ —',
      controls: [
        {
          id: 'linesMm',
          label: 'GRATING DENSITY N',
          min: 300,
          max: 800,
          step: 25,
          defaultValue: 600,
          unit: 'lines/mm',
          markerPercent: 60,
          markerLabel: '15,000 LPI',
          presets: [
            { label: '300 l/mm', value: 300 },
            { label: '500 l/mm', value: 500 },
            { label: '590 · 15k LPI', value: 590 },
            { label: '750 l/mm', value: 750 },
          ],
        },
      ],
      renderMain: (ctx, S, _h, dpr, params, ptr) => {
        const N = params.linesMm ?? 600;
        const eNm = 1e6 / N; // groove pitch in nm
        ctx.clearRect(0, 0, S, S);
        ctx.fillStyle = '#0D0C0A';
        ctx.fillRect(0, 0, S, S);
        ctx.save();
        ctx.beginPath();
        ctx.arc(S / 2, S / 2, S / 2 - 4 * dpr, 0, Math.PI * 2);
        ctx.clip();

        // Central direct white slit (n=0)
        ctx.fillStyle = '#F7F3E9';
        ctx.fillRect(S / 2 - 1.5 * dpr, S * 0.2, 3 * dpr, S * 0.6);

        const lines = [
          { nm: 436, name: 'Violet' },
          { nm: 546, name: 'Green' },
          { nm: 578, name: 'Yellow' },
          { nm: 589, name: 'Na D' },
        ];
        const maxDeg = 46;
        for (const order of [1, -1, 2, -2]) {
          for (const ln of lines) {
            const s = (Math.abs(order) * ln.nm) / eNm;
            if (s >= 0.99) continue;
            const deg = (Math.asin(s) * 180) / Math.PI;
            const pxOffset = (deg / maxDeg) * (S * 0.46) * Math.sign(order);
            const [r, g, b] = wl2rgb(ln.nm);
            ctx.fillStyle = `rgb(${r},${g},${b})`;
            ctx.globalAlpha = Math.abs(order) === 1 ? 0.95 : 0.6;
            const w = Math.abs(order) === 1 ? 2.4 * dpr : 1.7 * dpr;
            ctx.fillRect(S / 2 + pxOffset - w / 2, S * 0.22, w, S * 0.56);
          }
        }
        ctx.globalAlpha = 1;

        // Crosshair probe
        let probe = '— sweep horizontally across eyepiece to read θ and sin θ —';
        if (ptr) {
          ctx.strokeStyle = 'rgba(214,149,31,0.9)';
          ctx.lineWidth = 1.2 * dpr;
          ctx.beginPath();
          ctx.moveTo(ptr.x, 0);
          ctx.lineTo(ptr.x, S);
          ctx.moveTo(0, ptr.y);
          ctx.lineTo(S, ptr.y);
          ctx.stroke();

          const dx = ptr.x - S / 2;
          const deg = (dx / (S * 0.46)) * maxDeg;
          const rad = (Math.abs(deg) * Math.PI) / 180;
          const lam1 = eNm * Math.sin(rad);
          probe = `θ = <b>${deg.toFixed(1)}°</b> · sin|θ| = <b>${Math.sin(rad).toFixed(3)}</b> · n=1 λ ≈ <b>${lam1.toFixed(0)} nm</b>`;
        }
        ctx.restore();
        ctx.beginPath();
        ctx.arc(S / 2, S / 2, S / 2 - 2 * dpr, 0, Math.PI * 2);
        ctx.lineWidth = 3 * dpr;
        ctx.strokeStyle = PLATE_INK;
        ctx.stroke();
        return probe;
      },
      secondaryTitleLeft: 'ANGULAR SPREAD θ(λ)',
      secondaryTitleRight: '1ST VS 2ND ORDER',
      renderSecondary: (ctx, W, H, params) => {
        const N = params.linesMm ?? 600;
        const eNm = 1e6 / N;
        drawArchivalAxes(ctx, 26, 8, 8, 18, W, H, 'λ (nm)', 'θ°');
        for (const order of [1, 2]) {
          ctx.strokeStyle = order === 1 ? PLATE_GOLD : PLATE_RUST;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          let started = false;
          for (let nm = 400; nm <= 700; nm += 10) {
            const val = (order * nm) / eNm;
            if (val >= 0.99) continue;
            const deg = (Math.asin(val) * 180) / Math.PI;
            const x = 26 + ((nm - 400) / 300) * (W - 38);
            const y = H - 18 - (deg / 65) * (H - 30);
            if (!started) {
              ctx.moveTo(x, y);
              started = true;
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
      },
      tableHeaderLeft: 'HG SPECTRAL LINES (n=1)',
      tableHeaderRightHtml: 'θ<sub>1</sub> = arcsin(λN)',
      computeTable: (params) => {
        const N = params.linesMm ?? 600;
        const eNm = 1e6 / N;
        const specs = [
          ['436 nm', 436],
          ['546 nm', 546],
          ['578 nm', 578],
          ['589 nm', 589],
          ['656 nm', 656],
        ] as const;
        const rows = specs.map(([label, nm]) => {
          const s = nm / eNm;
          const deg = s < 1 ? ((Math.asin(s) * 180) / Math.PI).toFixed(2) + '°' : 'Beyond 90°';
          return {
            label,
            glyphSvg: barGlyphSvg(Math.min(1, s), wlCss(nm)),
            value: deg,
          };
        });
        return {
          rows,
          summaryLeftHtml: 'Grating pitch (<i>a</i>+<i>b</i>) = 1/<i>N</i>',
          summaryRight: `${(eNm / 1000).toFixed(3)} µm`,
        };
      },
      captionHtml: 'Spectrometer eyepiece field showing symmetric ±1st and ±2nd orders widening as ruling density <i>N</i> rises.',
    },
    footnotes: [
      {
        glyph: 'A.',
        titleHtml: 'Why read <em>both</em> Verniers V1 &amp; V2?',
        bodyHtml: 'Reading two verniers spaced 180° apart cancels any offset eccentricity between the pivot centre and the graduated circular scale.',
      },
      {
        glyph: 'B.',
        titleHtml: 'Why white light shows a <em>white center</em>.',
        bodyHtml: 'At <i>n</i> = 0, θ = 0° gives zero path difference for every wavelength simultaneously, so all colours recombine cleanly.',
      },
    ],
    colophonLeft: 'DIFFRACTION GRATING · PLATE I',
    colophonRight: 'e sin θ = nλ · NORMAL INCIDENCE SPECTROMETRY',
  },

  /* LE-2: Newton's Rings (Exact Prototype Architecture) */
  'phy:5:1': {
    id: 'phy-le2',
    over: 'PHYSICAL OPTICS · PLATE II · INTERFERENCE OF LIGHT',
    titleHtml: 'Newton’s <em>Rings</em>',
    dek: 'EQUAL-THICKNESS INTERFERENCE IN THE THIN AIR FILM BETWEEN A PLANO-CONVEX LENS AND AN OPTICAL FLAT — DRAWN AS BENCH SCHEMATIC, GEOMETRY, AND LIVE FRINGE INSTRUMENT.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><g fill="none" stroke="#26201A" stroke-width="1"><circle cx="32" cy="32" r="5.6"/><circle cx="32" cy="32" r="7.9"/><circle cx="32" cy="32" r="11.2"/><circle cx="32" cy="32" r="12.5"/><circle cx="32" cy="32" r="13.7"/><circle cx="32" cy="32" r="14.8"/><circle cx="32" cy="32" r="15.8"/></g><circle cx="32" cy="32" r="9.7" fill="none" stroke="#D6951F" stroke-width="1.6"/><circle cx="32" cy="32" r="1.5" fill="#D6951F"/><circle cx="32" cy="32" r="19" fill="none" stroke="rgba(38,32,26,.4)" stroke-width="1" stroke-dasharray="2 3"/></svg>`,
    bench: {
      sectionTitle: 'THE BENCH',
      sectionTag: 'NOT TO SCALE',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 350',
      renderSvgInner: (p) => {
        const lamNm = Math.round(p.lam ?? 589);
        const col = wlCss(lamNm);
        return `
          <line x1="330" y1="158" x2="330" y2="296" stroke="var(--plate-ink-soft)" stroke-width=".8" stroke-dasharray="12 4 2 4"/>
          <rect x="30" y="331" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="330" x2="852" y2="330" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="flat" tabindex="0">
            <rect x="304" y="324" width="52" height="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1"/>
            <rect x="326" y="312" width="8" height="12" fill="rgba(38,32,26,.45)"/>
            <rect class="hl" x="270" y="300" width="120" height="12" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <path class="lead hl" d="M392,306 L416,306"/>
            <text class="lbl" x="421" y="310">FLAT GLASS PLATE</text>
          </g>
          <g class="part" data-p="film" tabindex="0">
            <path class="hl" d="M280,258 C298,313 362,313 380,258 L380,300 L280,300 Z" fill="rgba(214,149,31,.22)" stroke="none"/>
            <path class="lead hl" d="M306,293 L268,304"/>
            <text class="lbl" x="263" y="308" text-anchor="end">AIR FILM · t ≈ r²/2R</text>
          </g>
          <g class="part" data-p="lens" tabindex="0">
            <path class="hl" d="M280,252 L380,252 L380,258 C362,313 298,313 280,258 Z" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <circle cx="330" cy="300" r="2.2" fill="var(--plate-ink)"/>
            <path class="lead hl" d="M283,257 L256,286"/>
            <text class="lbl" x="251" y="290" text-anchor="end">PLANO-CONVEX LENS · R</text>
          </g>
          <g class="part" data-p="lamp" tabindex="0">
            <rect x="77" y="206" width="6" height="118" fill="rgba(38,32,26,.5)"/>
            <rect x="56" y="324" width="48" height="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1"/>
            <rect class="hl" x="46" y="150" width="66" height="56" rx="17" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <rect class="hl" x="106" y="164" width="5" height="28" rx="2" fill="${col}" stroke="var(--plate-ink)" stroke-width=".8"/>
            <text class="lbl" x="80" y="256" text-anchor="middle">SODIUM LAMP</text>
            <text class="lbl" x="80" y="272" text-anchor="middle">λ = ${lamNm} nm</text>
          </g>
          <g class="part" data-p="cond" tabindex="0">
            <rect x="168" y="200" width="4" height="124" fill="rgba(38,32,26,.5)"/>
            <rect x="150" y="324" width="40" height="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1"/>
            <path class="hl" d="M170,158 C178,172 178,186 170,200 C162,186 162,172 170,158 Z" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="170" y="268" text-anchor="middle">CONDENSER</text>
          </g>
          <g class="part" data-p="plate45" tabindex="0">
            <path class="hl" d="M308,202 L344,166 L350,172 L314,208 Z" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.3"/>
            <path d="M324.8,197.2 l3,3 M332,190 l3,3 M339.2,182.8 l3,3" stroke="var(--plate-ink)" stroke-width=".9"/>
            <path class="lead hl" d="M349,167 L386,150"/>
            <text class="lbl" x="391" y="154">GLASS PLATE · 45°</text>
          </g>
          <g class="part" data-p="scope" tabindex="0">
            <rect x="345" y="58" width="4" height="266" fill="rgba(38,32,26,.35)"/>
            <rect x="352" y="324" width="38" height="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1"/>
            <rect class="hl" x="313" y="44" width="34" height="14" rx="2" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <rect class="hl" x="318" y="58" width="24" height="84" rx="3" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <circle class="hl" cx="318" cy="104" r="5.5" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.3"/>
            <path class="hl" d="M322,142 L338,142 L334,158 L326,158 Z" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.3"/>
            <path class="lead hl" d="M348,50 L386,44"/>
            <text class="lbl" x="391" y="48">TRAVELLING MICROSCOPE</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M112,168 L170,166 L327,195"/>
          <path class="ray" marker-end="url(#ah)" d="M112,179 L331,191"/>
          <path class="ray" marker-end="url(#ah)" d="M112,190 L170,192 L325,197"/>
          <path class="ray" marker-end="url(#ah)" d="M328,198 L328,296"/>
          <path class="ray" marker-end="url(#ah)" d="M334,296 L334,152"/>
        `;
      },
      parts: {
        lamp: '<b>Sodium vapour lamp</b> — nearly monochromatic yellow emitter (λ ≈ 589 nm). One sharp wavelength gives clear circular rings.',
        cond: '<b>Condensing lens</b> — widens the light cone evenly across the whole lens–plate contact assembly.',
        plate45: '<b>Glass plate at 45°</b> — folds incoming beam downward onto the air film while letting reflected interference pass up to the scope.',
        lens: '<b>Plano-convex lens (radius R)</b> — curved face down resting on the plate, enclosing the radially tapering air wedge.',
        film: '<b>The air film</b> — thickness t ≈ r²/2R increases quadratically away from contact point O.',
        flat: '<b>Optically flat plate</b> — lower reflecting boundary producing the π phase flip on reflection.',
        scope: '<b>Travelling microscope</b> — carries a micrometer screw &amp; crosswire to read left/right diameters D<sub>n</sub> (LC 0.001 cm).',
      },
      defaultNote: 'Hover (or tap) any part of the bench to inspect its role — then flip Trace Rays to animate the optical path.',
      traceLabel: 'TRACE RAYS',
      captionHtml: '<b>Optical arrangement.</b> Light reflects downward off the 45° beam-splitter; rays returning from upper and lower film boundaries enter the microscope.',
    },
    model: {
      sectionTitle: 'GEOMETRY OF THE AIR FILM',
      tabLabel: 'MODEL II',
      viewBox: '0 0 480 378',
      renderSvgInner: () => `
        <circle cx="230" cy="165" r="160" fill="none" stroke="var(--plate-rule)" stroke-width="1.2" stroke-dasharray="5 6"/>
        <line x1="230" y1="28" x2="230" y2="325" stroke="var(--plate-ink-soft)" stroke-width=".8" stroke-dasharray="14 4 3 4"/>
        <rect x="40" y="339" width="380" height="10" fill="url(#hatch)"/>
        <rect x="40" y="325" width="380" height="14" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <path d="M86,215 L374,215 L374,235 A160,160 0 0 1 86,235 Z" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
        <path d="M224,165 L236,165 M230,159 L230,171" stroke="var(--plate-ink)" stroke-width="1.2"/>
        <line x1="230" y1="165" x2="230" y2="325" stroke="var(--plate-ink)" stroke-width="1.1" stroke-dasharray="5 5"/>
        <text class="sym" x="241" y="161">C</text>
        <text class="sym" x="238" y="250">R</text>
        <text class="sym" x="214" y="356" text-anchor="middle">O</text>
        <line x1="306" y1="198" x2="306" y2="306" stroke="var(--plate-accent)" stroke-width="1.7" marker-start="url(#ah)" marker-end="url(#ah)"/>
        <line x1="316" y1="198" x2="316" y2="325" stroke="var(--plate-accent-2)" stroke-width="1.7" marker-start="url(#ar)" marker-end="url(#ar)"/>
        <text class="lbl" x="298" y="206" text-anchor="end">1</text>
        <text class="lbl" x="324" y="206">2</text>
        <line x1="310" y1="305" x2="310" y2="323" stroke="var(--plate-ink)" stroke-width="1.2" marker-start="url(#ai)" marker-end="url(#ai)"/>
        <text class="sym" x="319" y="318">t</text>
        <line x1="230" y1="341" x2="230" y2="366" stroke="var(--plate-ink-soft)" stroke-width=".8" stroke-dasharray="3 3"/>
        <line x1="310" y1="341" x2="310" y2="366" stroke="var(--plate-ink-soft)" stroke-width=".8" stroke-dasharray="3 3"/>
        <line x1="233" y1="360" x2="307" y2="360" stroke="var(--plate-ink)" stroke-width="1.2" marker-start="url(#ai)" marker-end="url(#ai)"/>
        <text class="sym" x="270" y="355" text-anchor="middle">r</text>
        <path class="lead" d="M332,300 L319,312"/>
        <text class="lbl" x="336" y="296">PATH DIFF = 2t</text>
      `,
      captionHtml: 'Air film thickness exaggerated. <i class="sw swa"></i>ray 1 reflects inside glass-air boundary; <i class="sw swr"></i>ray 2 picks up an extra λ/2 Stokes phase flip.',
      equations: [
        { num: '(i)', html: 'Chord theorem at centre <i>C</i>: <i>r</i><sup>2</sup> = 2<i>Rt</i> − <i>t</i><sup>2</sup> ≈ 2<i>Rt</i> since <i>t</i> ≪ <i>R</i>.' },
        { num: '(ii)', html: 'Dark rings where 2<i>t</i> = <i>n</i>λ ⇒ <i>r</i><sub>n</sub><sup>2</sup> = <i>nλR</i> (<i>n</i> = 0 is dark center).' },
        { num: '(iii)', html: 'Measured diameter difference: D<sup>2</sup><sub>n+m</sub> − D<sup>2</sup><sub>n</sub> = 4<i>mλR</i>.' },
      ],
    },
    live: {
      sectionTitle: 'THE PATTERN, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'circle',
      defaultProbeHtml: '— move across the eyepiece field to measure r, t, and order n —',
      controls: [
        {
          id: 'lam',
          label: 'WAVELENGTH λ',
          min: 400,
          max: 700,
          step: 1,
          defaultValue: 589,
          unit: 'nm',
          markerPercent: 63,
          markerLabel: 'Na',
          showColorChip: (v) => wlCss(v),
          presets: [
            { label: '473', value: 473, title: 'Blue DPSS' },
            { label: '532', value: 532, title: 'Green Nd:YAG' },
            { label: '589 · Na', value: 589, title: 'Sodium D-lines' },
            { label: '633 · He-Ne', value: 633, title: 'Helium-Neon red' },
          ],
        },
      ],
      renderMain: (ctx, S, _h, dpr, params, ptr) => {
        const nmCur = params.lam ?? 589;
        const lam = nmCur * 1e-9;
        const R = 1.0;
        const FIELD = 2.3; // mm
        const img = ctx.createImageData(S, S);
        const d = img.data;
        const pxm = (S / 2) / (FIELD / 1000);
        const [mr, mg, mb] = wl2rgb(nmCur);
        const FLOOR = 13;
        let i = 0;
        for (let y = 0; y < S; y++) {
          const dy = (y - S / 2 + 0.5) / pxm;
          for (let x = 0; x < S; x++) {
            const dx = (x - S / 2 + 0.5) / pxm;
            const v = Math.pow(Math.sin((Math.PI * (dx * dx + dy * dy)) / (R * lam)), 2);
            d[i++] = FLOOR + v * (mr - FLOOR);
            d[i++] = FLOOR + v * (mg - FLOOR);
            d[i++] = FLOOR + v * (mb - FLOOR);
            d[i++] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);

        let probe = '— move across the eyepiece field to probe r, t, and order n —';
        if (ptr) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(S / 2, S / 2, S / 2 - 4, 0, Math.PI * 2);
          ctx.clip();
          ctx.strokeStyle = 'rgba(185,80,31,0.95)';
          ctx.lineWidth = dpr;
          ctx.beginPath();
          ctx.moveTo(ptr.x, 0);
          ctx.lineTo(ptr.x, S);
          ctx.moveTo(0, ptr.y);
          ctx.lineTo(S, ptr.y);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ptr.x, ptr.y, 3.2 * dpr, 0, Math.PI * 2);
          ctx.strokeStyle = PLATE_RUST;
          ctx.lineWidth = 1.4 * dpr;
          ctx.stroke();
          ctx.restore();

          const dx = (ptr.x - S / 2) / pxm;
          const dy = (ptr.y - S / 2) / pxm;
          const r2 = dx * dx + dy * dy;
          const r = Math.sqrt(r2);
          if (r * 1000 > FIELD) {
            probe = '— outside field of view —';
          } else {
            const tUm = (r2 / (2 * R)) * 1e6;
            const n = r2 / (R * lam);
            const inten = Math.pow(Math.sin((Math.PI * r2) / (R * lam)), 2);
            const nn = Math.round(n);
            const hit =
              n > 0.5 && Math.abs(n - nn) < 0.06
                ? ` <span class="hit">· dark ring, n ≈ ${nn}</span>`
                : '';
            probe = `r = <b>${(r * 1000).toFixed(2)} mm</b> · t = <b>${tUm.toFixed(2)} µm</b> · n = <b>${n.toFixed(2)}</b> · I = ${inten.toFixed(2)}${hit}`;
          }
        }
        ctx.beginPath();
        ctx.arc(S / 2, S / 2, S / 2 - 1.5 * dpr, 0, Math.PI * 2);
        ctx.lineWidth = 3 * dpr;
        ctx.strokeStyle = PLATE_INK;
        ctx.stroke();
        return probe;
      },
      secondaryTitleLeft: 'INTENSITY PROFILE I(r)',
      secondaryTitleRight: 'DASHED · DARK RINGS n = 1…',
      renderSecondary: (ctx, W, H, params) => {
        const lam = (params.lam ?? 589) * 1e-9;
        const R = 1.0;
        const FIELD = 2.3;
        const bot = H - 18;
        const top = 14;
        ctx.setLineDash([2, 3]);
        for (let n = 1; n <= 9; n++) {
          const rm = Math.sqrt(n * lam * R) * 1000;
          if (rm > FIELD) break;
          const gx = (rm / FIELD) * W;
          ctx.strokeStyle = 'rgba(38,32,26,.3)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(gx, top);
          ctx.lineTo(gx, bot);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = 'rgba(38,32,26,.6)';
          ctx.font = '8.5px "IBM Plex Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(String(n), gx, 10);
          ctx.setLineDash([2, 3]);
        }
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(0, bot);
        for (let x = 0; x <= W; x++) {
          const r = ((x / W) * FIELD) / 1000;
          const val = Math.pow(Math.sin((Math.PI * r * r) / (R * lam)), 2);
          ctx.lineTo(x, bot - (bot - top) * val);
        }
        ctx.lineTo(W, bot);
        ctx.closePath();
        ctx.fillStyle = 'rgba(214,149,31,.2)';
        ctx.fill();
        ctx.beginPath();
        for (let x = 0; x <= W; x++) {
          const r = ((x / W) * FIELD) / 1000;
          const val = Math.pow(Math.sin((Math.PI * r * r) / (R * lam)), 2);
          const y = bot - (bot - top) * val;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(38,32,26,.5)';
        ctx.beginPath();
        ctx.moveTo(0, bot + 0.5);
        ctx.lineTo(W, bot + 0.5);
        ctx.stroke();
      },
      tableHeaderLeft: 'DARK-RING DIAMETERS',
      tableHeaderRightHtml: 'D<sub>n</sub> = 2√(nλR)',
      computeTable: (params) => {
        const lam = (params.lam ?? 589) * 1e-9;
        const R = 1.0;
        const FIELD = 2.3;
        const col = wlCss(params.lam ?? 589);
        const rows = [1, 2, 3, 4, 5].map((n) => {
          const D = 2 * Math.sqrt(n * lam * R) * 1000;
          return {
            label: `n = ${n}`,
            glyphSvg: ringGaugeSvg(D / 2 / FIELD, col),
            value: `${D.toFixed(2)} mm`,
          };
        });
        return {
          rows,
          summaryLeftHtml: 'D<sup>2</sup><sub>n+1</sub> − D<sup>2</sup><sub>n</sub> = 4λR',
          summaryRight: `${(4 * lam * R * 1e6).toFixed(3)} mm²`,
        };
      },
      captionHtml: 'Field of view, Ø 4.6 mm (R = 1.00 m), rendered per pixel from I(r) = sin²(πr²/λR).',
    },
    footnotes: [
      {
        glyph: 'A.',
        titleHtml: 'Why the centre is <em>dark</em>.',
        bodyHtml: 'At contact point <i>t</i> = 0, ray 2 undergoes an air → glass reflection acquiring a π phase shift, so both waves interfere destructively.',
      },
      {
        glyph: 'B.',
        titleHtml: 'Why the rings crowd <em>outward</em>.',
        bodyHtml: 'Air thickness grows quadratically (<i>t</i> ≈ <i>r</i><sup>2</sup>/2<i>R</i>), forcing dark-ring radii to grow as √<i>n</i> and bunch tightly at higher orders.',
      },
    ],
    colophonLeft: 'NEWTON’S RINGS · PLATE II',
    colophonRight: 'I(r) = sin²(πr²/λR) · R = 1.00 m · COMPUTED IN-PAGE',
  },

  /* LE-3: Resolving Power of a Telescope */
  'phy:5:2': {
    id: 'phy-le3',
    over: 'PHYSICAL OPTICS · PLATE III · RAYLEIGH CRITERION',
    titleHtml: 'Telescope <em>Resolving Power</em>',
    dek: 'ANGULAR RESOLUTION OF TWO CLOSE LIGHT SOURCES THROUGH A VARIABLE RECTANGULAR SLIT OVER THE OBJECTIVE LENS OF A TELESCOPE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><g fill="none" stroke="#26201A" stroke-width="1.3"><circle cx="24" cy="32" r="10"/><circle cx="40" cy="32" r="10" stroke="#B9501F"/><circle cx="24" cy="32" r="2.2" fill="#D6951F"/><circle cx="40" cy="32" r="2.2" fill="#D6951F"/></g></svg>`,
    bench: {
      sectionTitle: 'OPTICAL BENCH & SLIT STAGE',
      sectionTag: 'RESOLUTION RIG',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 310',
      renderSvgInner: (p) => {
        const aMm = (p.slitMm ?? 1.4).toFixed(1);
        return `
          <rect x="30" y="280" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="279" x2="852" y2="279" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="twoslits" tabindex="0">
            <rect x="74" y="120" width="14" height="159" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <line x1="74" y1="158" x2="88" y2="158" stroke="#D6951F" stroke-width="3"/>
            <line x1="74" y1="184" x2="88" y2="184" stroke="#B9501F" stroke-width="3"/>
            <text class="lbl" x="81" y="106" text-anchor="middle">DOUBLE LINE TARGET (d)</text>
          </g>
          <g class="part" data-p="varSlit" tabindex="0">
            <rect class="hl" x="425" y="110" width="12" height="46" fill="var(--plate-ink)"/>
            <rect class="hl" x="425" y="186" width="12" height="93" fill="var(--plate-ink)"/>
            <text class="lbl" x="431" y="96" text-anchor="middle">MICROMETER SLIT a = ${aMm} mm</text>
          </g>
          <g class="part" data-p="objLens" tabindex="0">
            <path class="hl" d="M460,115 C478,150 478,195 460,228 C442,195 442,150 460,115 Z" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="460" y="250" text-anchor="middle">OBJECTIVE</text>
          </g>
          <g class="part" data-p="eyepiece" tabindex="0">
            <rect class="hl" x="620" y="148" width="150" height="46" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="695" y="136" text-anchor="middle">EYEPIECE CROSSWIRE</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M90,158 L431,164 L695,168"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M90,184 L431,176 L695,176"/>
        `;
      },
      parts: {
        twoslits: '<b>Dual illuminated source slits</b> — two closely spaced parallel lines separated by distance d at range D (subtending angle θ = d/D).',
        varSlit: '<b>Adjustable aperture slit (width a)</b> — narrows until the central maximum of pattern 1 drops onto the first minimum of pattern 2.',
        objLens: '<b>Telescope objective</b> — collects plane waves through slit width a and focuses overlapping sinc² diffraction images.',
        eyepiece: '<b>Viewing eyepiece</b> — confirms the exact disappearance of the dark dip between the two bright stripes.',
      },
      defaultNote: 'Hover components to inspect the Rayleigh setup, then toggle Trace Rays or narrow slit width a.',
      traceLabel: 'TRACE RAYS',
      captionHtml: 'Reducing aperture width <i>a</i> widens each diffraction envelope until both sources merge past the Rayleigh resolution limit.',
    },
    model: {
      sectionTitle: 'RAYLEIGH CRITERION WAVE PROFILES',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 300',
      renderSvgInner: () => `
        <line x1="35" y1="240" x2="425" y2="240" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <path d="M55,240 Q150,235 190,85 Q230,235 325,240" fill="none" stroke="var(--plate-accent)" stroke-width="1.8"/>
        <path d="M135,240 Q230,235 270,85 Q310,235 405,240" fill="none" stroke="var(--plate-accent-2)" stroke-width="1.8"/>
        <line x1="190" y1="85" x2="190" y2="240" stroke="var(--plate-ink-soft)" stroke-dasharray="3 3"/>
        <line x1="270" y1="85" x2="270" y2="240" stroke="var(--plate-ink-soft)" stroke-dasharray="3 3"/>
        <line x1="192" y1="260" x2="268" y2="260" stroke="var(--plate-ink)" marker-start="url(#ai)" marker-end="url(#ai)"/>
        <text class="sym" x="230" y="255" text-anchor="middle">θ = λ/a</text>
        <text class="lbl" x="230" y="45" text-anchor="middle">DIP = 0.81 I_MAX AT LIMIT</text>
      `,
      captionHtml: 'At the Rayleigh limit, the peak of source 2 aligns directly over the first minimum of source 1, leaving an 81% saddle dip.',
      equations: [
        { num: '(i)', html: 'Geometrical separation angle: θ = <i>d</i> / <i>D</i> (rad).' },
        { num: '(ii)', html: 'Theoretical rectangular slit limit: θ<sub>min</sub> = λ / <i>a</i> (circular aperture: 1.22 λ / <i>a</i>).' },
        { num: '(iii)', html: 'Resolving Power: RP = 1 / θ<sub>min</sub> = <i>a</i> / λ.' },
      ],
    },
    live: {
      sectionTitle: 'EYEPIECE SEPARATION, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— move cursor horizontally across merged slit images —',
      controls: [
        {
          id: 'slitMm',
          label: 'APERTURE SLIT a',
          min: 0.4,
          max: 3.0,
          step: 0.1,
          defaultValue: 1.4,
          unit: 'mm',
          presets: [
            { label: '0.6 · Merged', value: 0.6 },
            { label: '1.1 · Rayleigh', value: 1.1 },
            { label: '1.8 · Clear', value: 1.8 },
            { label: '2.6 · Sharp', value: 2.6 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params, ptr) => {
        const aMm = params.slitMm ?? 1.4;
        const lamNm = 589;
        const sepRad = 0.00053; // d/D = 1.6 mm / 3.0 m
        const aM = aMm * 1e-3;
        const thMin = (lamNm * 1e-9) / aM;
        const img = ctx.createImageData(W, H);
        const data = img.data;
        const maxAlpha = 0.0018;
        const [cr, cg, cb] = wl2rgb(lamNm);
        const sinc2 = (u: number) => (Math.abs(u) < 1e-5 ? 1 : Math.pow(Math.sin(u) / u, 2));
        for (let x = 0; x < W; x++) {
          const al = ((x - W / 2) / (W / 2)) * maxAlpha;
          const b1 = (Math.PI * aM * (al - sepRad / 2)) / (lamNm * 1e-9);
          const b2 = (Math.PI * aM * (al + sepRad / 2)) / (lamNm * 1e-9);
          const I = Math.min(1, sinc2(b1) + sinc2(b2));
          for (let y = 0; y < H; y++) {
            const p = (y * W + x) * 4;
            data[p] = 15 + I * cr;
            data[p + 1] = 14 + I * cg;
            data[p + 2] = 12 + I * cb;
            data[p + 3] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);
        const status = sepRad >= thMin * 1.12 ? 'RESOLVED' : sepRad >= thMin * 0.9 ? 'AT RAYLEIGH LIMIT' : 'UNRESOLVED';
        if (ptr) {
          ctx.strokeStyle = 'rgba(214,149,31,0.85)';
          ctx.lineWidth = dpr;
          ctx.beginPath();
          ctx.moveTo(ptr.x, 0);
          ctx.lineTo(ptr.x, H);
          ctx.stroke();
        }
        return `a = <b>${aMm.toFixed(1)} mm</b> · θ<sub>min</sub> = <b>${(thMin * 1e3).toFixed(2)} mrad</b> · Status: <span class="hit">${status}</span>`;
      },
      secondaryTitleLeft: 'TWO-SLIT SUM INTENSITY',
      secondaryTitleRight: 'CENTRAL DIP RATIO',
      renderSecondary: (ctx, W, H, params) => {
        const aM = (params.slitMm ?? 1.4) * 1e-3;
        const lam = 589e-9;
        const sep = 0.00053;
        const sinc2 = (u: number) => (Math.abs(u) < 1e-5 ? 1 : Math.pow(Math.sin(u) / u, 2));
        drawArchivalAxes(ctx, 14, 10, 14, 16, W, H, 'α (rad)', 'I');
        ctx.beginPath();
        for (let x = 14; x <= W - 14; x++) {
          const al = (((x - W / 2) / (W / 2)) * 0.0018);
          const v = Math.min(
            1.1,
            sinc2((Math.PI * aM * (al - sep / 2)) / lam) +
              sinc2((Math.PI * aM * (al + sep / 2)) / lam)
          );
          const y = H - 16 - (v / 1.15) * (H - 30);
          if (x === 14) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      },
      tableHeaderLeft: 'SLIT APERTURE SWEEP',
      tableHeaderRightHtml: 'θ<sub>min</sub> = λ/a',
      computeTable: (params) => {
        const curA = params.slitMm ?? 1.4;
        const vals = [0.6, 1.0, curA, 2.0, 2.6];
        const rows = vals.map((a) => {
          const th = 589e-9 / (a * 1e-3);
          return {
            label: a === curA ? `a = ${a.toFixed(1)}*` : `a = ${a.toFixed(1)}`,
            glyphSvg: barGlyphSvg(Math.min(1, 0.53e-3 / th), 0.53e-3 >= th ? '#1E6E67' : PLATE_RUST),
            value: `${(th * 1e3).toFixed(2)} mrad`,
          };
        });
        return {
          rows,
          summaryLeftHtml: 'Resolving Power = <i>a</i> / λ',
          summaryRight: `${Math.round((curA * 1e-3) / 589e-9)} rad⁻¹`,
        };
      },
      captionHtml: 'Narrowing slit <i>a</i> broadens the diffraction width λ/<i>a</i> until both bright lines coalesce into one blur.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why experimental exceeds theory.', bodyHtml: 'Imperfect slit edges and monochromaticity shifts mean effective resolving aperture is slightly narrower than geometric width.' },
      { glyph: 'B.', titleHtml: 'Circular vs rectangular factor.', bodyHtml: 'The lab uses a rectangular micrometer slit (λ/<i>a</i>) instead of the circular lens edge (1.22 λ/<i>D</i>).' },
    ],
    colophonLeft: 'TELESCOPE RESOLUTION · PLATE III',
    colophonRight: 'RP = a / λ · COMPUTED DIFFRACTION PROFILE',
  },

  /* LE-4: Polarimeter */
  'phy:5:3': {
    id: 'phy-le4',
    over: 'PHYSICAL OPTICS · PLATE IV · OPTICAL ROTATION',
    titleHtml: 'Laurent’s <em>Polarimeter</em>',
    dek: 'OPTICAL ACTIVITY AND SPECIFIC ROTATION OF A CANE-SUGAR SOLUTION BY HALF-SHADE NULL EQUALIZATION.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="32" r="20" fill="none" stroke="#26201A" stroke-width="1.4"/><line x1="32" y1="12" x2="32" y2="52" stroke="#26201A" stroke-width="1.2"/><path d="M32,12 A20,20 0 0 1 32,52 Z" fill="#D6951F" opacity=".45"/><path d="M32,12 A20,20 0 0 0 32,52 Z" fill="#E7DCC2"/></svg>`,
    bench: {
      sectionTitle: 'POLARIMETER TUBE & OPTICS',
      sectionTag: 'OPTICAL AXIS',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const conc = Math.round(p.conc ?? 10);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="lamp" tabindex="0">
            <rect class="hl" x="45" y="128" width="54" height="54" rx="14" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="72" y="210" text-anchor="middle">NA LAMP</text>
          </g>
          <g class="part" data-p="pol" tabindex="0">
            <ellipse class="hl" cx="195" cy="155" rx="10" ry="38" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="195" y="106" text-anchor="middle">POLARIZER + HALF-SHADE</text>
          </g>
          <g class="part" data-p="tube" tabindex="0">
            <rect class="hl" x="285" y="132" width="250" height="46" rx="8" fill="rgba(214,149,31,.2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="410" y="159" text-anchor="middle">SUGAR TUBE l=2 dm · ${conc}%</text>
          </g>
          <g class="part" data-p="ana" tabindex="0">
            <ellipse class="hl" cx="645" cy="155" rx="10" ry="38" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="645" y="106" text-anchor="middle">ANALYZER + CIRCULAR SCALE</text>
          </g>
          <g class="part" data-p="eye" tabindex="0">
            <path class="hl" d="M740,140 L795,128 L795,182 L740,170 Z" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="768" y="205" text-anchor="middle">EYEPIECE</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M104,155 L285,155"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M285,155 L535,155 L740,155"/>
        `;
      },
      parts: {
        lamp: '<b>Sodium source</b> — monochromatic 589 nm light prevents rotatory dispersion (different colors twisting by different angles).',
        pol: '<b>Nicol polarizer &amp; half-shade quartz</b> — prepares vertically polarized light with a slight angle split across left/right halves.',
        tube: '<b>Polarimeter tube (l = 2.0 dm)</b> — optical cavity with bubble trap holding the optically active sugar solution.',
        ana: '<b>Rotatable analyzer</b> — rotated manually until left and right field halves show exact equal low brightness.',
        eye: '<b>Focusing eyepiece</b> — views the sharp dividing edge of the split-field half-shade disk.',
      },
      defaultNote: 'Hover components along the polarimeter axis, then adjust analyzer angle and concentration below.',
      traceLabel: 'TRACE BEAM',
      captionHtml: 'Unpolarized sodium light becomes plane-polarized, twists through the chiral sugar tube, and is matched at the analyzer.',
    },
    model: {
      sectionTitle: 'OPTICAL ROTATION & HALF-SHADE ANGLE',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <circle cx="230" cy="145" r="95" fill="none" stroke="var(--plate-ink)" stroke-width="1.3"/>
        <line x1="230" y1="35" x2="230" y2="255" stroke="var(--plate-ink-soft)" stroke-dasharray="4 4"/>
        <line x1="120" y1="145" x2="340" y2="145" stroke="var(--plate-ink-soft)" stroke-dasharray="4 4"/>
        <line x1="230" y1="145" x2="230" y2="55" stroke="var(--plate-accent)" stroke-width="2" marker-end="url(#ah)"/>
        <line x1="230" y1="145" x2="294" y2="78" stroke="var(--plate-accent-2)" stroke-width="2.2" marker-end="url(#ar)"/>
        <path d="M230,92 A53,53 0 0 1 268,106" fill="none" stroke="var(--plate-ink)" stroke-width="1.5"/>
        <text class="sym" x="255" y="92">θ</text>
        <text class="lbl" x="230" y="272" text-anchor="middle">ROTATION θ = l · c · S</text>
      `,
      captionHtml: 'Chiral sugar molecules rotate the electric-field vector clockwise (dextrorotatory) by angle θ proportional to path length <i>l</i> and concentration <i>c</i>.',
      equations: [
        { num: '(i)', html: 'Specific rotation law: θ = <i>l</i> · <i>c</i> · <i>S</i> (<i>l</i> in decimetres, <i>c</i> in g/cm³).' },
        { num: '(ii)', html: 'Half-shade match occurs when left &amp; right half intensities obey cos²(α − δ) = cos²(α + δ).' },
        { num: '(iii)', html: 'Unknown concentration: <i>c</i> = θ / (<i>l</i> · <i>S</i>), with cane sugar <i>S</i> ≈ +66.5° dm⁻¹ (g/mL)⁻¹.' },
      ],
    },
    live: {
      sectionTitle: 'HALF-SHADE MATCH, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'circle',
      defaultProbeHtml: '— rotate analyzer θ until left and right half-circles match cleanly —',
      controls: [
        {
          id: 'conc',
          label: 'SUGAR CONCENTRATION c',
          min: 0,
          max: 25,
          step: 1,
          defaultValue: 10,
          unit: '% (g/100mL)',
          presets: [
            { label: '0% · Water', value: 0 },
            { label: '5%', value: 5 },
            { label: '10%', value: 10 },
            { label: '20%', value: 20 },
          ],
        },
        {
          id: 'anaDeg',
          label: 'ANALYZER DIAL ANGLE α',
          min: 0,
          max: 40,
          step: 0.5,
          defaultValue: 13.3,
          unit: 'deg',
        },
      ],
      renderMain: (ctx, S, _h, dpr, params) => {
        const conc = (params.conc ?? 10) / 100; // g/cm3
        const lDm = 2.0;
        const specRot = 66.5;
        const trueTheta = lDm * conc * specRot; // degrees
        const alpha = params.anaDeg ?? 13.3;
        const diffRad = ((alpha - trueTheta) * Math.PI) / 180;
        const delta = (6 * Math.PI) / 180;
        // Half-shade crossed intensity near null (sin² deviation from dark null)
        const iLeft = Math.pow(Math.sin(diffRad - delta), 2);
        const iRight = Math.pow(Math.sin(diffRad + delta), 2);
        const lumL = Math.min(255, Math.round(25 + iLeft * 420));
        const lumR = Math.min(255, Math.round(25 + iRight * 420));

        ctx.clearRect(0, 0, S, S);
        ctx.save();
        ctx.beginPath();
        ctx.arc(S / 2, S / 2, S / 2 - 4 * dpr, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = `rgb(${lumL},${Math.round(lumL * 0.85)},${Math.round(lumL * 0.25)})`;
        ctx.fillRect(0, 0, S / 2, S);
        ctx.fillStyle = `rgb(${lumR},${Math.round(lumR * 0.85)},${Math.round(lumR * 0.25)})`;
        ctx.fillRect(S / 2, 0, S / 2, S);
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.moveTo(S / 2, 0);
        ctx.lineTo(S / 2, S);
        ctx.stroke();
        ctx.restore();
        ctx.beginPath();
        ctx.arc(S / 2, S / 2, S / 2 - 2 * dpr, 0, Math.PI * 2);
        ctx.lineWidth = 3 * dpr;
        ctx.strokeStyle = PLATE_INK;
        ctx.stroke();

        const balanced = Math.abs(alpha - trueTheta) < 0.7;
        return `Target θ = <b>${trueTheta.toFixed(1)}°</b> · Dial α = <b>${alpha.toFixed(1)}°</b> · ${balanced ? '<span class="hit">· HALF-SHADE MATCHED</span>' : 'Unequal halves'}`;
      },
      secondaryTitleLeft: 'ROTATION VS CONCENTRATION',
      secondaryTitleRight: 'SLOPE = l · S',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'c (%)', 'θ°');
        ctx.strokeStyle = PLATE_GOLD;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(28, H - 18);
        ctx.lineTo(W - 12, 12);
        ctx.stroke();
        const c = params.conc ?? 10;
        const x = 28 + (c / 25) * (W - 40);
        const y = H - 18 - ((c / 25) * (H - 30));
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'CONCENTRATION TABLE',
      tableHeaderRightHtml: 'θ = 2 · c · 66.5°',
      computeTable: (params) => {
        const rows = [5, 10, 15, 20, 25].map((pct) => {
          const rot = 2.0 * (pct / 100) * 66.5;
          return {
            label: `c = ${pct}%`,
            glyphSvg: barGlyphSvg(pct / 25, PLATE_GOLD),
            value: `${rot.toFixed(2)}°`,
          };
        });
        const curRot = 2.0 * ((params.conc ?? 10) / 100) * 66.5;
        return {
          rows,
          summaryLeftHtml: 'Specific Rotation <i>S</i> = θ/(<i>l</i>·<i>c</i>)',
          summaryRight: `${curRot.toFixed(2)}° match`,
        };
      },
      captionHtml: 'Equal dim match point is far sharper visually than judging absolute darkness across the full aperture.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why eliminate air bubbles?', bodyHtml: 'A bubble inside the central optical path scatters polarized light and shifts the half-shade boundary.' },
      { glyph: 'B.', titleHtml: 'Why sodium light over white?', bodyHtml: 'Different wavelengths rotate by different angles; white light produces coloured dispersion instead of an equal match.' },
    ],
    colophonLeft: 'POLARIMETER · PLATE IV',
    colophonRight: 'θ = l · c · S · S ≈ 66.5° dm⁻¹ (g/mL)⁻¹',
  },

  /* LE-5: Numerical Aperture of Optical Fibre */
  'phy:5:4': {
    id: 'phy-le5',
    over: 'OPTICAL FIBRE · PLATE V · ACCEPTANCE CONE',
    titleHtml: 'Numerical <em>Aperture</em>',
    dek: 'MEASURING EXIT SPOT DIAMETER d AT AXIAL DISTANCE D TO EXTRACT ACCEPTANCE ANGLE θ_a AND STEP-INDEX CORE-CLADDING CONTRAST.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M10,32 L28,32 L54,14 M28,32 L54,50" fill="none" stroke="#B9501F" stroke-width="1.6"/><ellipse cx="54" cy="32" rx="4" ry="18" fill="none" stroke="#26201A" stroke-width="1.3"/><rect x="8" y="27" width="20" height="10" fill="none" stroke="#26201A" stroke-width="1.4"/></svg>`,
    bench: {
      sectionTitle: 'FIBRE LAUNCH BENCH',
      sectionTag: 'ACCEPTANCE CONE',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const dist = Math.round(p.distCm ?? 25);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="laser" tabindex="0">
            <rect class="hl" x="48" y="135" width="90" height="38" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="93" y="122" text-anchor="middle">650 NM LASER</text>
          </g>
          <g class="part" data-p="fibre" tabindex="0">
            <rect class="hl" x="180" y="147" width="240" height="14" rx="2" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="300" y="130" text-anchor="middle">STEP-INDEX FIBRE (n₁ > n₂)</text>
          </g>
          <g class="part" data-p="cone" tabindex="0">
            <polygon class="hl" points="420,154 710,90 710,218" fill="rgba(185,80,31,.15)" stroke="none"/>
            <line x1="420" y1="238" x2="710" y2="238" stroke="var(--plate-ink)" stroke-width="1.2" marker-start="url(#ai)" marker-end="url(#ai)"/>
            <text class="lbl" x="565" y="256" text-anchor="middle">DISTANCE D = ${dist} cm</text>
          </g>
          <g class="part" data-p="screen" tabindex="0">
            <rect class="hl" x="710" y="68" width="14" height="172" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="720" y="54" text-anchor="middle">RULED SCREEN (d)</text>
          </g>
          <path class="ray-alt" marker-end="url(#ar)" d="M138,154 L420,154 L708,92"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M420,154 L708,216"/>
          <path class="ray" marker-end="url(#ah)" d="M420,154 L708,154"/>
        `;
      },
      parts: {
        laser: '<b>He-Ne / Diode Laser</b> — launches coherent red light cleanly into the cleaved fibre core.',
        fibre: '<b>Step-index optical fibre</b> — total internal reflection traps rays entering within maximum half-angle θ<sub>a</sub>.',
        cone: '<b>Diverging exit cone</b> — the emergent cone diameter d expands linearly with axial distance D.',
        screen: '<b>Millimetre target screen</b> — concentric circular scale for reading spot diameter d directly.',
      },
      defaultNote: 'Hover components on the fibre bench, then vary axial screen distance D below to confirm constant NA.',
      traceLabel: 'TRACE RAYS',
      captionHtml: 'All rays guided by total internal reflection emerge symmetric within acceptance angle θ<sub>a</sub>.',
    },
    model: {
      sectionTitle: 'ACCEPTANCE CONE & NA TRIGONOMETRY',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="60" y1="145" x2="395" y2="145" stroke="var(--plate-ink-soft)" stroke-dasharray="6 4"/>
        <rect x="60" y="135" width="90" height="20" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="150" y1="145" x2="365" y2="62" stroke="var(--plate-accent-2)" stroke-width="1.8" marker-end="url(#ar)"/>
        <line x1="150" y1="145" x2="365" y2="228" stroke="var(--plate-accent-2)" stroke-width="1.8" marker-end="url(#ar)"/>
        <line x1="365" y1="62" x2="365" y2="228" stroke="var(--plate-ink)" stroke-width="1.8" marker-start="url(#ai)" marker-end="url(#ai)"/>
        <text class="sym" x="378" y="148">d</text>
        <text class="sym" x="250" y="137">D</text>
        <text class="sym" x="195" y="132">θₐ</text>
      `,
      captionHtml: 'Right triangle formed by half-diameter <i>d</i>/2 and distance <i>D</i> gives sin θ<sub>a</sub> directly.',
      equations: [
        { num: '(i)', html: 'Theoretical step-index index contrast: NA = √(<i>n</i><sub>1</sub><sup>2</sup> − <i>n</i><sub>2</sub><sup>2</sup>).' },
        { num: '(ii)', html: 'Experimental cone formula: NA = sin θ<sub>a</sub> = <i>d</i> / √(4<i>D</i><sup>2</sup> + <i>d</i><sup>2</sup>).' },
        { num: '(iii)', html: 'Acceptance angle: θ<sub>a</sub> = sin⁻¹(NA) (typically 12°–25° for silica multimode).' },
      ],
    },
    live: {
      sectionTitle: 'SPOT ON SCREEN, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'circle',
      defaultProbeHtml: '— hover the projected spot circle to verify spot diameter d —',
      controls: [
        {
          id: 'distCm',
          label: 'AXIAL DISTANCE D',
          min: 10,
          max: 45,
          step: 1,
          defaultValue: 25,
          unit: 'cm',
          presets: [
            { label: '15 cm', value: 15 },
            { label: '25 cm', value: 25 },
            { label: '35 cm', value: 35 },
            { label: '45 cm', value: 45 },
          ],
        },
      ],
      renderMain: (ctx, S, _h, dpr, params, ptr) => {
        const na = 0.24;
        const D = params.distCm ?? 25;
        const spotDiamCm = (2 * D * na) / Math.sqrt(1 - na * na);
        const maxFieldCm = 24;
        const pxPerCm = S / maxFieldCm;
        const rPx = (spotDiamCm / 2) * pxPerCm;

        ctx.clearRect(0, 0, S, S);
        ctx.fillStyle = '#151210';
        ctx.fillRect(0, 0, S, S);
        const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, rPx * 1.05);
        g.addColorStop(0, 'rgba(220,55,40,0.95)');
        g.addColorStop(0.82, 'rgba(185,80,31,0.75)');
        g.addColorStop(1, 'rgba(185,80,31,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(S / 2, S / 2, rPx * 1.05, 0, Math.PI * 2);
        ctx.fill();

        // Concentric ruled rings every 4 cm diameter
        ctx.strokeStyle = 'rgba(243,237,223,0.22)';
        ctx.lineWidth = dpr * 0.8;
        for (const rCm of [2, 4, 6, 8, 10]) {
          ctx.beginPath();
          ctx.arc(S / 2, S / 2, rCm * pxPerCm, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(S / 2, S / 2, S / 2 - 2 * dpr, 0, Math.PI * 2);
        ctx.lineWidth = 3 * dpr;
        ctx.strokeStyle = PLATE_INK;
        ctx.stroke();

        if (ptr) {
          const distCenterCm = Math.hypot(ptr.x - S / 2, ptr.y - S / 2) / pxPerCm;
          return `D = <b>${D} cm</b> · Spot d = <b>${spotDiamCm.toFixed(2)} cm</b> · Probe 2r = <b>${(distCenterCm * 2).toFixed(2)} cm</b> · NA = <b>0.240</b>`;
        }
        return `D = <b>${D} cm</b> · Spot d = <b>${spotDiamCm.toFixed(2)} cm</b> · θₐ = <b>${((Math.asin(na) * 180) / Math.PI).toFixed(1)}°</b>`;
      },
      secondaryTitleLeft: 'SPOT DIAMETER d VS D',
      secondaryTitleRight: 'CONSTANT RATIO d/D',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'D (cm)', 'd (cm)');
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(28, H - 18);
        ctx.lineTo(W - 12, 12);
        ctx.stroke();
        const D = params.distCm ?? 25;
        const x = 28 + ((D - 10) / 35) * (W - 40);
        const y = H - 18 - ((D - 10) / 35) * (H - 30);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(x, y, 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'DISTANCE SWEEP (NA=0.24)',
      tableHeaderRightHtml: 'd = 2D·tan θ<sub>a</sub>',
      computeTable: (params) => {
        const na = 0.24;
        const curD = params.distCm ?? 25;
        const rows = [15, 20, curD, 35, 45].map((D) => {
          const d = (2 * D * na) / Math.sqrt(1 - na * na);
          return {
            label: D === curD ? `D = ${D}*` : `D = ${D}cm`,
            glyphSvg: ringGaugeSvg(d / 24, PLATE_RUST),
            value: `d = ${d.toFixed(2)} cm`,
          };
        });
        return {
          rows,
          summaryLeftHtml: 'θ<sub>a</sub> = sin⁻¹(NA)',
          summaryRight: `${((Math.asin(na) * 180) / Math.PI).toFixed(2)}° (NA 0.240)`,
        };
      },
      captionHtml: 'Even as screen diameter <i>d</i> doubles when distance <i>D</i> doubles, the derived Numerical Aperture remains strictly invariant.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why measure at multiple <em>D</em>?', bodyHtml: 'Averaging <i>NA</i> over five distances reduces parallax judgment error when pinpointing the fading laser halo perimeter.' },
      { glyph: 'B.', titleHtml: 'Why leave fibre ends flat?', bodyHtml: 'A ragged cleave scatters rays unpredictably beyond the acceptance cone and biases <i>d</i> artificially high.' },
    ],
    colophonLeft: 'OPTICAL FIBRE NA · PLATE V',
    colophonRight: 'NA = d / √(4D² + d²) · INVARIANT ACCEPTANCE CONE',
  },

  /* LE-6: Dielectric Constant of a Slab */
  'phy:5:5': {
    id: 'phy-le6',
    over: 'DIELECTRIC PHYSICS · PLATE VI · PERMITTIVITY',
    titleHtml: 'Dielectric <em>Constant</em>',
    dek: 'MEASURING PARALLEL-PLATE CAPACITANCE WITH AIR AND SOLID INSULATOR SLABS TO EXTRACT RELATIVE PERMITTIVITY K = C / C₀.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><line x1="14" y1="22" x2="50" y2="22" stroke="#26201A" stroke-width="3"/><line x1="14" y1="42" x2="50" y2="42" stroke="#26201A" stroke-width="3"/><rect x="18" y="25" width="28" height="14" fill="#D6951F" opacity=".45" stroke="#26201A" stroke-width="1"/></svg>`,
    bench: {
      sectionTitle: 'CAPACITOR JIG & LCR METER',
      sectionTag: 'PARALLEL PLATES',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const kVal = (p.dielectricK ?? 6.0).toFixed(1);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="lcr" tabindex="0">
            <rect class="hl" x="75" y="105" width="160" height="110" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="155" y="150" text-anchor="middle">DIGITAL LCR METER</text>
            <text class="lbl" x="155" y="172" text-anchor="middle">K = ${kVal}</text>
          </g>
          <g class="part" data-p="plates" tabindex="0">
            <rect class="hl" x="450" y="108" width="240" height="12" fill="var(--plate-ink)"/>
            <rect class="hl" x="450" y="198" width="240" height="12" fill="var(--plate-ink)"/>
            <text class="lbl" x="570" y="92" text-anchor="middle">GUARDED PARALLEL PLATES (A, d)</text>
          </g>
          <g class="part" data-p="slab" tabindex="0">
            <rect class="hl" x="462" y="124" width="216" height="70" fill="rgba(214,149,31,.35)" stroke="var(--plate-accent-2)" stroke-width="1.5"/>
            <text class="lbl" x="570" y="164" text-anchor="middle">SOLID DIELECTRIC SLAB (εᵣ = ${kVal})</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M235,140 L370,140 L370,114 L450,114"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M450,204 L370,204 L370,180 L235,180"/>
        `;
      },
      parts: {
        lcr: '<b>Precision capacitance bridge (1 kHz)</b> — reads bare air capacitance C₀ and slab-filled capacitance C cleanly in picofarads.',
        plates: '<b>Parallel brass plates (gap d)</b> — rigid micrometer jig keeping plate spacing fixed between C₀ and C measurements.',
        slab: '<b>Test dielectric slab</b> — molecular dipoles orient opposite to the external electric field, boosting stored charge per volt.',
      },
      defaultNote: 'Hover components or pick different dielectric slabs below to inspect field shielding and capacitance rise.',
      traceLabel: 'TRACE E-FIELD',
      captionHtml: 'Comparing bare air C₀ against full-gap dielectric C directly cancels plate area errors when d stays fixed.',
    },
    model: {
      sectionTitle: 'BOUND DIPOLES & INTERNAL FIELD',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="60" y="45" width="340" height="18" fill="var(--plate-ink)"/>
        <rect x="60" y="215" width="340" height="18" fill="var(--plate-ink)"/>
        <rect x="85" y="68" width="290" height="142" fill="rgba(214,149,31,.16)" stroke="var(--plate-ink-soft)"/>
        <line x1="150" y1="68" x2="150" y2="210" stroke="var(--plate-accent)" stroke-width="1.8" marker-end="url(#ah)"/>
        <line x1="230" y1="68" x2="230" y2="210" stroke="var(--plate-accent)" stroke-width="1.8" marker-end="url(#ah)"/>
        <line x1="310" y1="68" x2="310" y2="210" stroke="var(--plate-accent)" stroke-width="1.8" marker-end="url(#ah)"/>
        <text class="lbl" x="230" y="34" text-anchor="middle">+ + + FREE CHARGE +Q + + +</text>
        <text class="lbl" x="230" y="252" text-anchor="middle">− − − BOUND PLATE −Q − − −</text>
        <text class="lbl" x="230" y="144" text-anchor="middle">BOUND DIPOLES OPPOSE E₀</text>
      `,
      captionHtml: 'Induced bound surface charges −σ<sub>b</sub> / +σ<sub>b</sub> weaken net internal field <i>E</i> = <i>E</i><sub>0</sub> / <i>K</i>.',
      equations: [
        { num: '(i)', html: 'Air baseline capacitance: <i>C</i><sub>0</sub> = ε<sub>0</sub> <i>A</i> / <i>d</i>.' },
        { num: '(ii)', html: 'Slab-filled capacitance: <i>C</i> = <i>K</i> ε<sub>0</sub> <i>A</i> / <i>d</i> ⇒ <i>K</i> = <i>C</i> / <i>C</i><sub>0</sub>.' },
        { num: '(iii)', html: 'Reduced voltage at fixed charge: <i>V</i> = <i>V</i><sub>0</sub> / <i>K</i> ⇒ energy density drops by 1 / <i>K</i>.' },
      ],
    },
    live: {
      sectionTitle: 'CAPACITANCE & POLARIZATION, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— slide relative permittivity K to view dipole alignment and stored C —',
      controls: [
        {
          id: 'dielectricK',
          label: 'DIELECTRIC CONSTANT K',
          min: 1.0,
          max: 12.0,
          step: 0.1,
          defaultValue: 6.0,
          unit: '',
          presets: [
            { label: '1.0 Air', value: 1.0 },
            { label: '2.3 Poly', value: 2.3 },
            { label: '4.8 Bakelite', value: 4.8 },
            { label: '6.0 Mica', value: 6.0 },
            { label: '8.5 Glass', value: 8.5 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const K = params.dielectricK ?? 6.0;
        const c0 = 44.2; // pF
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = PLATE_INK;
        ctx.fillRect(30 * dpr, 24 * dpr, W - 60 * dpr, 12 * dpr);
        ctx.fillRect(30 * dpr, H - 36 * dpr, W - 60 * dpr, 12 * dpr);
        ctx.fillStyle = `rgba(214,149,31,${Math.min(0.6, 0.05 + K * 0.045)})`;
        ctx.fillRect(42 * dpr, 40 * dpr, W - 84 * dpr, H - 80 * dpr);
        const rows = Math.max(1, Math.min(6, Math.round(K / 1.8)));
        for (let i = 0; i < 6; i++) {
          const cx = (70 + i * 44) * dpr;
          for (let j = 0; j < rows; j++) {
            const cy = (66 + j * 18) * dpr;
            ctx.strokeStyle = PLATE_RUST;
            ctx.lineWidth = 1.4 * dpr;
            ctx.beginPath();
            ctx.arc(cx, cy, 4 * dpr, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        return `C₀ = <b>${c0.toFixed(1)} pF</b> · Slab K = <b>${K.toFixed(1)}</b> · C = <span class="hit">${(c0 * K).toFixed(1)} pF</span>`;
      },
      secondaryTitleLeft: 'LINEAR CAPACITANCE C(K)',
      secondaryTitleRight: 'E_NET = E₀ / K',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'K', 'C (pF)');
        ctx.strokeStyle = PLATE_GOLD;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(28, H - 18);
        ctx.lineTo(W - 12, 12);
        ctx.stroke();
        const k = params.dielectricK ?? 6.0;
        const x = 28 + ((k - 1) / 11) * (W - 40);
        const y = H - 18 - ((k - 1) / 11) * (H - 30);
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(x, y, 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'STANDARD LAB SLABS',
      tableHeaderRightHtml: 'C = K · 44.2 pF',
      computeTable: (params) => {
        const kCur = params.dielectricK ?? 6.0;
        const c0 = 44.2;
        const rows = [
          ['Air', 1.0],
          ['Polythene', 2.3],
          ['Bakelite', 4.8],
          ['Mica', 6.0],
          ['Glass', 8.5],
        ].map(([name, k]) => ({
          label: `${name}`,
          glyphSvg: barGlyphSvg(Number(k) / 12, PLATE_GOLD),
          value: `${(c0 * Number(k)).toFixed(1)} pF`,
        }));
        return {
          rows,
          summaryLeftHtml: 'Selected <i>C</i> / <i>C</i><sub>0</sub>',
          summaryRight: `${(c0 * kCur).toFixed(1)} pF (K=${kCur.toFixed(1)})`,
        };
      },
      captionHtml: 'Higher dipole polarizability packs more bound surface charge density per unit applied voltage.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why eliminate even thin <em>air gaps</em>?', bodyHtml: 'A tiny air film acts as a small capacitor in series with the slab, dragging measured <i>K</i> sharply downward.' },
      { glyph: 'B.', titleHtml: 'Role of guard ring.', bodyHtml: 'Maintains uniform vertical electric lines across the central measuring plate by eliminating edge fringing.' },
    ],
    colophonLeft: 'DIELECTRIC CONSTANT · PLATE VI',
    colophonRight: 'K = C / C₀ = ε / ε₀ · ZERO-GAP CAPACITANCE BENCH',
  },
};
