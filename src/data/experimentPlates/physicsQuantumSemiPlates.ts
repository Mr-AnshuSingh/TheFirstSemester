import {
  barGlyphSvg,
  drawArchivalAxes,
  ExperimentPlateSpec,
  PLATE_DEEP,
  PLATE_GOLD,
  PLATE_INK,
  PLATE_PAPER,
  PLATE_RUST,
  PLATE_TEAL,
  wl2rgb,
  wlCss,
} from './types';

export const PHY_QUANTUM_SEMI_PLATES: Record<string, ExperimentPlateSpec> = {
  /* LE-7: Planck's Constant via Photocell */
  'phy:5:6': {
    id: 'phy-le7',
    over: 'QUANTUM PHYSICS · PLATE VII · PHOTOELECTRIC EFFECT',
    titleHtml: 'Planck’s <em>Constant</em>',
    dek: 'DETERMINING QUANTUM ACTION h BY MEASURING STOPPING POTENTIAL V₀ ACROSS NARROW-BAND COLOUR FILTERS ON A VACUUM PHOTOTUBE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="32" r="20" fill="none" stroke="#26201A" stroke-width="1.4"/><path d="M22,22 C16,28 16,36 22,42" fill="none" stroke="#26201A" stroke-width="2.4"/><circle cx="42" cy="32" r="2.6" fill="#26201A"/><path d="M44,14 L26,28" stroke="#D6951F" stroke-width="1.6"/></svg>`,
    bench: {
      sectionTitle: 'PHOTOCELL & FILTER BENCH',
      sectionTag: 'STOPPING CIRCUIT',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 310',
      renderSvgInner: (p) => {
        const lamNm = Math.round(p.lam ?? 546);
        const col = wlCss(lamNm);
        return `
          <rect x="30" y="278" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="277" x2="852" y2="277" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="lamp" tabindex="0">
            <rect class="hl" x="45" y="102" width="60" height="58" rx="14" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="75" y="185" text-anchor="middle">LIGHT SOURCE</text>
          </g>
          <g class="part" data-p="filter" tabindex="0">
            <rect class="hl" x="175" y="98" width="12" height="66" fill="${col}" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <text class="lbl" x="181" y="84" text-anchor="middle">FILTER ${lamNm} nm</text>
          </g>
          <g class="part" data-p="tube" tabindex="0">
            <circle class="hl" cx="380" cy="130" r="46" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <path d="M362,108 C350,122 350,138 362,152" fill="none" stroke="var(--plate-ink)" stroke-width="3"/>
            <circle cx="404" cy="130" r="4" fill="var(--plate-accent-2)"/>
            <text class="lbl" x="380" y="195" text-anchor="middle">VACUUM PHOTOTUBE (C, A)</text>
          </g>
          <g class="part" data-p="micro" tabindex="0">
            <circle class="hl" cx="620" cy="130" r="22" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="620" y="134" text-anchor="middle">µA</text>
            <text class="lbl" x="620" y="96" text-anchor="middle">MICROAMMETER</text>
          </g>
          <g class="part" data-p="pot" tabindex="0">
            <rect class="hl" x="450" y="218" width="160" height="24" rx="4" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.4"/>
            <text class="lbl" x="530" y="234" text-anchor="middle">BACKING POTENTIOMETER V</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M108,130 L175,130 L356,130"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M408,130 L595,130"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M620,152 L620,230 L405,230 L405,176"/>
        `;
      },
      parts: {
        lamp: '<b>Broadband tungsten/mercury lamp</b> — supplies visible photons across discrete optical filter bands.',
        filter: '<b>Interference filter</b> — isolates single wavelength λ so photon energy hν = hc/λ is sharply known.',
        tube: '<b>Vacuum photocell</b> — low-work-function cesium cathode ejects electrons toward central collector anode.',
        micro: '<b>Sensitive microammeter (µA)</b> — drops cleanly to zero exactly when reverse potential reaches V₀.',
        pot: '<b>Backing voltage divider</b> — applies opposing potential between cathode and collector.',
      },
      defaultNote: 'Hover components along the photoelectric rig, then vary wavelength filter λ below.',
      traceLabel: 'TRACE PHOTONS',
      captionHtml: 'Filtering higher-frequency blue photons increases stopping potential linearly with slope <i>h/e</i>.',
    },
    model: {
      sectionTitle: 'EINSTEIN PHOTOELECTRIC ENERGY',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="220" x2="415" y2="220" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="65" y1="40" x2="65" y2="235" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="150" y1="220" x2="395" y2="55" stroke="var(--plate-accent-2)" stroke-width="2"/>
        <line x1="65" y1="255" x2="150" y2="220" stroke="var(--plate-ink-soft)" stroke-dasharray="4 4"/>
        <circle cx="150" cy="220" r="3.5" fill="var(--plate-accent)"/>
        <text class="sym" x="150" y="206" text-anchor="middle">ν₀</text>
        <text class="lbl" x="285" y="102" text-anchor="middle">SLOPE = h/e</text>
        <text class="lbl" x="240" y="264" text-anchor="middle">FREQUENCY ν = c / λ</text>
      `,
      captionHtml: 'Threshold frequency ν₀ sets the metal work function φ₀, while line slope yields Planck’s constant directly.',
      equations: [
        { num: '(i)', html: 'Einstein balance: <i>hν</i> = φ<sub>0</sub> + <i>eV</i><sub>0</sub>.' },
        { num: '(ii)', html: 'Linear form: <i>V</i><sub>0</sub> = (<i>h</i>/<i>e</i>)ν − φ<sub>0</sub>/<i>e</i>.' },
        { num: '(iii)', html: 'Experimental action: <i>h</i> = <i>e</i> × Slope (nominal 6.626 × 10⁻³⁴ J·s).' },
      ],
    },
    live: {
      sectionTitle: 'STOPPING VOLTAGE CURVE, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— probe the I–V curve or tune λ filter to shift V₀ —',
      controls: [
        {
          id: 'lam',
          label: 'FILTER WAVELENGTH λ',
          min: 400,
          max: 680,
          step: 1,
          defaultValue: 546,
          unit: 'nm',
          showColorChip: (v) => wlCss(v),
          presets: [
            { label: '436 · Violet', value: 436 },
            { label: '500 · Cyan', value: 500 },
            { label: '546 · Green', value: 546 },
            { label: '589 · Yellow', value: 589 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params, ptr) => {
        const nm = params.lam ?? 546;
        const hEvS = 4.1357e-15;
        const c = 3e8;
        const phi = 1.9; // eV Cesium-Sb cathode
        const hv = (hEvS * c) / (nm * 1e-9);
        const vStop = Math.max(0, hv - phi);

        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const padL = 32 * dpr;
        const padB = 26 * dpr;
        const zeroX = padL + (2.0 / 3.2) * (W - padL - 16 * dpr);
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.lineWidth = dpr;
        ctx.beginPath();
        ctx.moveTo(padL, H - padB);
        ctx.lineTo(W - 14 * dpr, H - padB);
        ctx.moveTo(zeroX, 14 * dpr);
        ctx.lineTo(zeroX, H - padB);
        ctx.stroke();

        // Plot photocurrent vs backing V (-2.0V to +1.2V)
        const [r, g, b] = wl2rgb(nm);
        ctx.strokeStyle = `rgb(${r},${g},${b})`;
        ctx.lineWidth = 2.6 * dpr;
        ctx.beginPath();
        for (let x = padL; x <= W - 16 * dpr; x++) {
          const v = -2.0 + ((x - padL) / (W - padL - 16 * dpr)) * 3.2;
          const cur = v <= -vStop ? 0 : 1 - Math.exp(-3.4 * (v + vStop));
          const y = H - padB - cur * (H - padB - 24 * dpr);
          if (x === padL) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Mark stopping voltage
        const xStop = padL + ((-vStop + 2.0) / 3.2) * (W - padL - 16 * dpr);
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(xStop, H - padB, 4 * dpr, 0, Math.PI * 2);
        ctx.fill();

        if (ptr) {
          const vHover = -2.0 + ((ptr.x - padL) / (W - padL - 16 * dpr)) * 3.2;
          return `λ = <b>${nm} nm</b> · hν = <b>${hv.toFixed(2)} eV</b> · V₀ = <b>−${vStop.toFixed(2)} V</b> · Cursor V = ${vHover.toFixed(2)} V`;
        }
        return `λ = <b>${nm} nm</b> · Photon E = <b>${hv.toFixed(2)} eV</b> · Stopping <span class="hit">V₀ = ${vStop.toFixed(2)} V</span>`;
      },
      secondaryTitleLeft: 'V₀ VS FREQUENCY (h/e)',
      secondaryTitleRight: 'SLOPE 4.14×10⁻¹⁵ V·s',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'ν (10¹⁴ Hz)', 'V₀');
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(45, H - 18);
        ctx.lineTo(W - 14, 14);
        ctx.stroke();
        const nu = 3e8 / ((params.lam ?? 546) * 1e-9) / 1e14;
        const x = 28 + ((nu - 4.0) / 3.5) * (W - 40);
        const y = H - 18 - (Math.max(0, 0.414 * nu - 1.9) / 1.5) * (H - 30);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(x, y, 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'COLOUR FILTER READINGS',
      tableHeaderRightHtml: 'eV<sub>0</sub> = hc/λ − 1.9 eV',
      computeTable: (params) => {
        const phi = 1.9;
        const rows = [436, 500, 546, 578, 633].map((nm) => {
          const v0 = Math.max(0, 1239.8 / nm - phi);
          return {
            label: `${nm} nm`,
            glyphSvg: barGlyphSvg(v0 / 1.2, wlCss(nm)),
            value: `${v0.toFixed(2)} V`,
          };
        });
        const curV0 = Math.max(0, 1239.8 / (params.lam ?? 546) - phi);
        return {
          rows,
          summaryLeftHtml: 'Stopping <i>V</i><sub>0</sub> at active filter',
          summaryRight: `${curV0.toFixed(2)} V (h ≈ 6.63×10⁻³⁴)`,
        };
      },
      captionHtml: 'Intercepting reverse current back to zero isolates maximum electron kinetic energy directly as <i>eV</i>₀.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why intensity leaves <em>V</em>₀ unchanged.', bodyHtml: 'Brighter light sends more photons per second (raising saturation µA current) without boosting single-photon energy <i>hν</i>.' },
      { glyph: 'B.', titleHtml: 'Why use a vacuum phototube?', bodyHtml: 'Eliminates gas collisions and reverse dark leakage so V₀ cleanly cuts off fast photoelectrons.' },
    ],
    colophonLeft: 'PLANCK PHOTOCELL · PLATE VII',
    colophonRight: 'eV₀ = hν − φ₀ · h = 6.626 × 10⁻³⁴ J·s',
  },

  /* LE-8: Stern-Gerlach Experiment */
  'phy:5:7': {
    id: 'phy-le8',
    over: 'QUANTUM MECHANICS · PLATE VIII · SPIN QUANTIZATION',
    titleHtml: 'Stern–Gerlach <em>Spin</em>',
    dek: 'PASSING NEUTRAL SILVER ATOMS THROUGH AN INHOMOGENEOUS WEDGE MAGNET TO REVEAL TWO DISCRETE QUANTIZED SPIN LINES.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M10,32 L24,32 Q38,32 52,20 M24,32 Q38,32 52,44" fill="none" stroke="#B9501F" stroke-width="1.8"/><circle cx="53" cy="20" r="2.8" fill="#D6951F"/><circle cx="53" cy="44" r="2.8" fill="#2C5890"/></svg>`,
    bench: {
      sectionTitle: 'ATOMIC BEAM & WEDGE MAGNET',
      sectionTag: 'INHOMOGENEOUS FIELD',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const grad = Math.round(p.gradT ?? 180);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="oven" tabindex="0">
            <rect class="hl" x="48" y="122" width="84" height="66" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="90" y="159" text-anchor="middle">AG OVEN 1000°C</text>
          </g>
          <g class="part" data-p="slit" tabindex="0">
            <rect class="hl" x="210" y="98" width="10" height="46" fill="var(--plate-ink)"/>
            <rect class="hl" x="210" y="166" width="10" height="46" fill="var(--plate-ink)"/>
            <text class="lbl" x="215" y="84" text-anchor="middle">COLLIMATOR SLITS</text>
          </g>
          <g class="part" data-p="magnet" tabindex="0">
            <polygon class="hl" points="350,86 520,86 520,120 435,142 350,120" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <path class="hl" d="M350,185 L520,185 L520,218 L350,218 Z" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="435" y="72" text-anchor="middle">WEDGE N–S (∂B/∂z = ${grad} T/m)</text>
          </g>
          <g class="part" data-p="plate" tabindex="0">
            <rect class="hl" x="720" y="82" width="14" height="146" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <circle cx="727" cy="126" r="5" fill="#B9501F"/>
            <circle cx="727" cy="184" r="5" fill="#2C5890"/>
            <text class="lbl" x="727" y="68" text-anchor="middle">DETECTOR PLATE</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M132,155 L350,155"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M350,155 Q520,155 718,126"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M350,155 Q520,155 718,184"/>
        `;
      },
      parts: {
        oven: '<b>Thermal Ag furnace</b> — vaporizes silver atoms (one unpaired 5s electron, net spin 1/2) into high vacuum.',
        slit: '<b>Collimating slits</b> — shape atoms into a flat horizontal ribbon beam entering the magnet.',
        magnet: '<b>Asymmetric knife-edge magnet</b> — generates steep vertical gradient ∂B<sub>z</sub>/∂z, pulling aligned dipoles up and opposed down.',
        plate: '<b>Glass collector plate</b> — captures two razor-sharp bands rather than a smeared line.',
      },
      defaultNote: 'Hover components or sweep magnetic gradient ∂B/∂z below to watch spin-up and spin-down splitting.',
      traceLabel: 'TRACE BEAM',
      captionHtml: 'Neutral Ag atoms split strictly into two discrete branches corresponding to spin projections <i>m</i><sub>s</sub> = ±½.',
    },
    model: {
      sectionTitle: 'CLASSICAL SMEAR VS TWO QUANTUM SPOTS',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="65" y="45" width="90" height="190" fill="none" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <rect x="96" y="72" width="28" height="136" rx="14" fill="rgba(111,100,82,.35)"/>
        <text class="lbl" x="110" y="252" text-anchor="middle">CLASSICAL SMEAR</text>
        <rect x="275" y="45" width="90" height="190" fill="none" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <ellipse cx="320" cy="100" rx="28" ry="12" fill="var(--plate-accent-2)"/>
        <ellipse cx="320" cy="180" rx="28" ry="12" fill="#2C5890"/>
        <text class="lbl" x="320" y="252" text-anchor="middle">QUANTUM (±½ ℏ)</text>
      `,
      captionHtml: 'Continuous random dipoles would fill a vertical band; quantization restricts beam landings to two eigenstates.',
      equations: [
        { num: '(i)', html: 'Vertical force in gradient field: <i>F</i><sub>z</sub> = μ<sub>z</sub> (∂<i>B</i><sub>z</sub> / ∂<i>z</i>).' },
        { num: '(ii)', html: 'Quantized Ag magnetic projection: μ<sub>z</sub> = ±μ<sub>B</sub> ≈ ±9.27 × 10⁻²⁴ J/T.' },
        { num: '(iii)', html: 'Plate deflection: ±Δ<i>z</i> = ±(<i>F</i><sub>z</sub> <i>L</i><sup>2</sup>) / (2<i>m</i><i>v</i><sup>2</sup>).' },
      ],
    },
    live: {
      sectionTitle: 'DETECTOR PATTERN, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— vary field gradient ∂B/∂z to see spin splitting Δz —',
      controls: [
        {
          id: 'gradT',
          label: 'FIELD GRADIENT ∂B/∂z',
          min: 0,
          max: 300,
          step: 10,
          defaultValue: 180,
          unit: 'T/m',
          presets: [
            { label: '0 · Uniform', value: 0 },
            { label: '80', value: 80 },
            { label: '180 · Std', value: 180 },
            { label: '280 · Max', value: 280 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const grad = params.gradT ?? 180;
        const deltaMm = (grad / 180) * 1.15;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(38,32,26,.25)';
        ctx.lineWidth = dpr;
        ctx.beginPath();
        ctx.moveTo(0, H / 2);
        ctx.lineTo(W, H / 2);
        ctx.stroke();

        const sepPx = (deltaMm / 2.2) * (H * 0.4);
        const drawSpot = (cy: number, col: string) => {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.ellipse(W / 2, cy, 48 * dpr, 11 * dpr, 0, 0, Math.PI * 2);
          ctx.fill();
        };
        if (grad === 0) {
          drawSpot(H / 2, PLATE_INK);
        } else {
          drawSpot(H / 2 - sepPx, PLATE_RUST);
          drawSpot(H / 2 + sepPx, '#2C5890');
        }
        return `∂B/∂z = <b>${grad} T/m</b> · Splitting ±Δz = <b>±${deltaMm.toFixed(2)} mm</b> · <span class="hit">${grad === 0 ? 'Unperturbed beam' : '2 Quantized Spots (±1/2)'}</span>`;
      },
      secondaryTitleLeft: 'DETECTOR LINE PROFILE',
      secondaryTitleRight: 'NO CENTRAL PEAK AT ∂B/∂z > 0',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 16, 10, 16, 16, W, H, 'z', 'Count');
        const sep = ((params.gradT ?? 180) / 300) * (W * 0.34);
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 16; x <= W - 16; x++) {
          const d1 = Math.exp(-Math.pow((x - (W / 2 - sep)) / 14, 2));
          const d2 = Math.exp(-Math.pow((x - (W / 2 + sep)) / 14, 2));
          const v = Math.min(1, d1 + d2);
          const y = H - 16 - v * (H - 32);
          if (x === 16) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      },
      tableHeaderLeft: 'GRADIENT SWEEP (L=10 cm)',
      tableHeaderRightHtml: 'Δz ∝ ∂B/∂z',
      computeTable: (params) => {
        const gCur = params.gradT ?? 180;
        const rows = [0, 80, 140, 220, 300].map((g) => ({
          label: `${g} T/m`,
          glyphSvg: barGlyphSvg(g / 300, PLATE_RUST),
          value: `±${((g / 180) * 1.15).toFixed(2)} mm`,
        }));
        return {
          rows,
          summaryLeftHtml: 'Peak-to-peak 2Δ<i>z</i> at ' + gCur + ' T/m',
          summaryRight: `${((gCur / 180) * 2.3).toFixed(2)} mm`,
        };
      },
      captionHtml: 'Uniform fields deflect zero net magnetic force; steep field gradients directly prove spatial spin quantization.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why neutral silver atoms?', bodyHtml: 'Charged electrons would feel overwhelming Lorentz <i>q(v×B)</i> sideways deflection hiding the tiny magnetic spin kick.' },
      { glyph: 'B.', titleHtml: 'Why a knife-edge N pole?', bodyHtml: 'Flat parallel poles produce uniform <i>B</i> and net zero gradient force ∂<i>B</i>/∂<i>z</i> = 0.' },
    ],
    colophonLeft: 'STERN-GERLACH · PLATE VIII',
    colophonRight: 'ms = ±1/2 · 2s + 1 = 2 SPIN STATES',
  },

  /* LE-9: p-n Junction Diode I-V Characteristic */
  'phy:5:8': {
    id: 'phy-le9',
    over: 'SEMICONDUCTOR LAB · PLATE IX · JUNCTION CHARACTERISTICS',
    titleHtml: 'P–N Junction <em>I–V Curve</em>',
    dek: 'PLOTTING EXPONENTIAL FORWARD CONDUCTION PAST KNEE VOLTAGE V_k AND MICROAMP REVERSE LEAKAGE ACROSS SILICON AND GERMANIUM DIODES.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><line x1="12" y1="32" x2="26" y2="32" stroke="#26201A" stroke-width="2"/><polygon points="26,20 26,44 42,32" fill="#D6951F" stroke="#26201A" stroke-width="1.6"/><line x1="42" y1="20" x2="42" y2="44" stroke="#26201A" stroke-width="2.6"/><line x1="42" y1="32" x2="54" y2="32" stroke="#26201A" stroke-width="2"/></svg>`,
    bench: {
      sectionTitle: 'DIODE CHARACTERISTIC CIRCUIT',
      sectionTag: 'FWD / REV BIAS',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const vBias = (p.vBias ?? 0.7).toFixed(2);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="psu" tabindex="0">
            <rect class="hl" x="65" y="108" width="110" height="92" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="120" y="150" text-anchor="middle">DC SUPPLY</text>
            <text class="lbl" x="120" y="170" text-anchor="middle">${vBias} V</text>
          </g>
          <g class="part" data-p="res" tabindex="0">
            <path class="hl" d="M235,112 L255,112 L262,102 L272,122 L282,102 L292,122 L302,102 L310,112 L330,112" fill="none" stroke="var(--plate-ink)" stroke-width="2"/>
            <text class="lbl" x="282" y="88" text-anchor="middle">SERIES R = 100 Ω</text>
          </g>
          <g class="part" data-p="diode" tabindex="0">
            <polygon class="hl" points="435,94 435,130 468,112" fill="var(--plate-accent)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <line x1="468" y1="94" x2="468" y2="130" stroke="var(--plate-ink)" stroke-width="2.6"/>
            <text class="lbl" x="450" y="76" text-anchor="middle">SI P-N DIODE</text>
          </g>
          <g class="part" data-p="meter" tabindex="0">
            <circle class="hl" cx="620" cy="112" r="22" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="620" y="116" text-anchor="middle">mA</text>
            <circle class="hl" cx="452" cy="195" r="22" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="452" y="199" text-anchor="middle">V</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M175,112 L235,112 M330,112 L435,112 M470,112 L596,112 M644,112 L710,112 L710,232 L120,232 L120,200"/>
        `;
      },
      parts: {
        psu: '<b>Variable DC supply</b> — sweeps fine 0–1 V steps in forward bias and 0–25 V in reverse bias.',
        res: '<b>Current-limiting resistor (100 Ω)</b> — protects the p-n junction against thermal runaway past the knee.',
        diode: '<b>Silicon 1N4007 / Germanium diode</b> — asymmetric barrier conducts steeply near 0.7 V (Si) or 0.3 V (Ge).',
        meter: '<b>Ammeter (mA/µA) &amp; Voltmeter (V)</b> — milliammeter in forward bias, swapped to microammeter in reverse bias.',
      },
      defaultNote: 'Hover circuit parts to verify polarity, then tune bias voltage V below to inspect knee conduction.',
      traceLabel: 'TRACE CURRENT',
      captionHtml: 'Series current-limiter protects the junction past cut-in; parallel voltmeter isolates exact junction drop V<sub>D</sub>.',
    },
    model: {
      sectionTitle: 'DEPLETION ZONE WIDTH MODULATION',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="65" y="75" width="150" height="100" fill="rgba(44,88,144,.14)" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <rect x="245" y="75" width="150" height="100" fill="rgba(214,149,31,.16)" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <rect x="200" y="75" width="60" height="100" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-dasharray="3 3"/>
        <text class="lbl" x="130" y="130" text-anchor="middle">P-REGION (+h)</text>
        <text class="lbl" x="330" y="130" text-anchor="middle">N-REGION (−e)</text>
        <text class="lbl" x="230" y="56" text-anchor="middle">BARRIER V_b ≈ 0.7 V</text>
        <text class="lbl" x="230" y="218" text-anchor="middle">FWD SHRINKS BARRIER · REV WIDENS IT</text>
      `,
      captionHtml: 'Forward voltage lowers potential barrier height so majority holes and electrons diffuse exponentially.',
      equations: [
        { num: '(i)', html: 'Shockley diode law: <i>I</i> = <i>I</i><sub>0</sub> (exp(<i>V</i> / η<i>V</i><sub>T</sub>) − 1), <i>V</i><sub>T</sub> ≈ 25.9 mV at 300 K.' },
        { num: '(ii)', html: 'Dynamic forward resistance: <i>r</i><sub>d</sub> = Δ<i>V</i><sub>f</sub> / Δ<i>I</i><sub>f</sub> ≈ η<i>V</i><sub>T</sub> / <i>I</i>.' },
        { num: '(iii)', html: 'Static DC resistance at Q-point: <i>R</i><sub>DC</sub> = <i>V</i><sub>D</sub> / <i>I</i><sub>D</sub>.' },
      ],
    },
    live: {
      sectionTitle: 'SHOCKLEY I–V RESPONSE, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— sweep V_D across forward knee (0.7 V) and reverse leakage —',
      controls: [
        {
          id: 'vBias',
          label: 'JUNCTION VOLTAGE V_D',
          min: -2.0,
          max: 0.9,
          step: 0.05,
          defaultValue: 0.7,
          unit: 'V',
          presets: [
            { label: '-1.5V Rev', value: -1.5 },
            { label: '0.0V', value: 0 },
            { label: '0.45V Sub', value: 0.45 },
            { label: '0.70V Knee', value: 0.7 },
            { label: '0.85V Fwd', value: 0.85 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const curV = params.vBias ?? 0.7;
        const calcI = (v: number) => (v >= 0 ? 0.002 * (Math.exp(v / 0.092) - 1) : -0.008);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const origX = W * 0.56;
        const origY = H * 0.78;
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.lineWidth = dpr;
        ctx.beginPath();
        ctx.moveTo(16 * dpr, origY);
        ctx.lineTo(W - 14 * dpr, origY);
        ctx.moveTo(origX, 14 * dpr);
        ctx.lineTo(origX, H - 14 * dpr);
        ctx.stroke();

        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 2.4 * dpr;
        ctx.beginPath();
        for (let x = 20 * dpr; x <= W - 18 * dpr; x++) {
          const v = -2.0 + ((x - 20 * dpr) / (W - 38 * dpr)) * 2.9;
          const mA = Math.min(35, calcI(v));
          const y = origY - (mA / 36) * (origY - 18 * dpr);
          if (x === 20 * dpr) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const dotX = 20 * dpr + ((curV + 2.0) / 2.9) * (W - 38 * dpr);
        const curMa = calcI(curV);
        const dotY = origY - (Math.min(35, curMa) / 36) * (origY - 18 * dpr);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 4.5 * dpr, 0, Math.PI * 2);
        ctx.fill();
        return `V<sub>D</sub> = <b>${curV.toFixed(2)} V</b> · I<sub>D</sub> = <span class="hit">${curV >= 0 ? curMa.toFixed(2) + ' mA' : '0.01 µA (Rev)'}</span>`;
      },
      secondaryTitleLeft: 'DYNAMIC RESISTANCE r_d = ΔV/ΔI',
      secondaryTitleRight: 'SHARP DROP PAST 0.7 V',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'V_D (V)', 'I (mA)');
        ctx.strokeStyle = PLATE_TEAL;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let v = 0; v <= 0.9; v += 0.02) {
          const x = 28 + (v / 0.9) * (W - 42);
          const mA = Math.min(35, 0.002 * (Math.exp(v / 0.092) - 1));
          const y = H - 18 - (mA / 36) * (H - 30);
          if (v === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cv = Math.max(0, params.vBias ?? 0.7);
        const px = 28 + (cv / 0.9) * (W - 42);
        ctx.strokeStyle = PLATE_RUST;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(px, 10);
        ctx.lineTo(px, H - 18);
        ctx.stroke();
        ctx.setLineDash([]);
      },
      tableHeaderLeft: 'FORWARD READINGS (SI)',
      tableHeaderRightHtml: 'V<sub>k</sub> ≈ 0.70 V',
      computeTable: (params) => {
        const calcI = (v: number) => 0.002 * (Math.exp(v / 0.092) - 1);
        const rows = [0.2, 0.5, 0.65, 0.75, 0.85].map((v) => {
          const mA = calcI(v);
          return {
            label: `${v.toFixed(2)} V`,
            glyphSvg: barGlyphSvg(Math.min(1, mA / 25), v >= 0.65 ? PLATE_RUST : PLATE_GOLD),
            value: `${mA.toFixed(2)} mA`,
          };
        });
        const curV = params.vBias ?? 0.7;
        return {
          rows,
          summaryLeftHtml: 'Operating state at ' + curV.toFixed(2) + ' V',
          summaryRight: curV >= 0.65 ? 'Conducting (Fwd)' : curV >= 0 ? 'Pre-Knee Cutoff' : 'Reverse Blocking',
        };
      },
      captionHtml: 'Exponential forward turn-on above cut-in voltage contracts dynamic junction resistance to just a few ohms.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why use a <em>series resistor</em>?', bodyHtml: 'Above 0.7 V, tiny voltage increases cause huge current surges that overheat and ruin the diode without R<sub>s</sub>.' },
      { glyph: 'B.', titleHtml: 'Why Si (0.7 V) vs Ge (0.3 V)?', bodyHtml: 'Silicon has a wider energy band gap (1.12 eV vs 0.67 eV), needing more forward energy to flatten its barrier.' },
    ],
    colophonLeft: 'P-N DIODE I-V · PLATE IX',
    colophonRight: 'SHOCKLEY DIODE EQUATION · KNEE VOLTAGE 0.7 V',
  },

  /* LE-10: Hall Effect Experiment */
  'phy:5:9': {
    id: 'phy-le10',
    over: 'SOLID STATE · PLATE X · MAGNETOTRANSPORT',
    titleHtml: 'Hall <em>Effect</em>',
    dek: 'MEASURING TRANSVERSE HALL VOLTAGE V_H ACROSS A SEMICONDUCTOR CRYSTAL INSIDE A MAGNET TO DETERMINE CARRIER TYPE AND DENSITY n.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="14" y="20" width="36" height="24" fill="none" stroke="#26201A" stroke-width="1.6"/><circle cx="32" cy="32" r="5" fill="none" stroke="#B9501F" stroke-width="1.4"/><circle cx="32" cy="32" r="1.4" fill="#B9501F"/><line x1="6" y1="32" x2="14" y2="32" stroke="#D6951F" stroke-width="2"/><line x1="50" y1="32" x2="58" y2="32" stroke="#D6951F" stroke-width="2"/></svg>`,
    bench: {
      sectionTitle: 'HALL PROBE & ELECTROMAGNET',
      sectionTag: 'LORENTZ DEFLECTION',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const bT = (p.bTesla ?? 0.5).toFixed(2);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="isrc" tabindex="0">
            <rect class="hl" x="55" y="122" width="115" height="68" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="112" y="159" text-anchor="middle">CONST Iₓ = 5 mA</text>
          </g>
          <g class="part" data-p="magnet" tabindex="0">
            <rect class="hl" x="340" y="68" width="200" height="170" rx="8" fill="none" stroke="var(--plate-ink)" stroke-width="1.5" stroke-dasharray="6 4"/>
            <text class="lbl" x="440" y="54" text-anchor="middle">MAGNET B_z = ${bT} T</text>
          </g>
          <g class="part" data-p="wafer" tabindex="0">
            <rect class="hl" x="370" y="128" width="140" height="54" fill="rgba(214,149,31,.25)" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="440" y="158" text-anchor="middle">GE WAFER (t=0.5 mm)</text>
          </g>
          <g class="part" data-p="mvolt" tabindex="0">
            <circle class="hl" cx="655" cy="155" r="26" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="655" y="159" text-anchor="middle">V_H (mV)</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M170,155 L370,155 M510,155 L575,155 L575,230 L112,230 L112,190"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M440,128 L440,95 L655,95 L655,129"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M440,182 L440,215 L655,215 L655,181"/>
        `;
      },
      parts: {
        isrc: '<b>Constant-current source (I<sub>x</sub>)</b> — drives steady longitudinal carrier current cleanly independent of magnetoresistance.',
        magnet: '<b>Calibrated electromagnet</b> — sweeps perpendicular B<sub>z</sub> field read directly with a Gaussmeter probe.',
        wafer: '<b>Thin semiconductor crystal (n- or p-type)</b> — thinner sample t gives larger measurable transverse Hall voltage.',
        mvolt: '<b>Transverse millivoltmeter</b> — sign of V<sub>H</sub> instantly distinguishes n-type (−) from p-type (+).',
      },
      defaultNote: 'Hover circuit modules or vary magnetic flux density B_z below to observe transverse Hall deflection.',
      traceLabel: 'TRACE FIELD',
      captionHtml: 'Perpendicular current I<sub>x</sub> and field B<sub>z</sub> deflect charge carriers sideways onto the opposing transverse contacts.',
    },
    model: {
      sectionTitle: 'LORENTZ BALANCE IN CRYSTAL SLAB',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <rect x="85" y="80" width="290" height="120" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.6"/>
        <line x1="30" y1="140" x2="85" y2="140" stroke="var(--plate-accent)" stroke-width="2" marker-end="url(#ah)"/>
        <line x1="375" y1="140" x2="430" y2="140" stroke="var(--plate-accent)" stroke-width="2" marker-end="url(#ah)"/>
        <line x1="230" y1="140" x2="230" y2="85" stroke="var(--plate-accent-2)" stroke-width="2" marker-end="url(#ar)"/>
        <text class="lbl" x="230" y="64" text-anchor="middle">+ + + HALL VOLTAGE EDGE + + +</text>
        <text class="lbl" x="230" y="220" text-anchor="middle">− − − OPPOSITE POLARITY − − −</text>
        <text class="lbl" x="230" y="148" text-anchor="middle">eE_H = e v_d B</text>
      `,
      captionHtml: 'Steady-state builds when transverse Hall electric field <i>E</i><sub>H</sub> exactly cancels the magnetic Lorentz push.',
      equations: [
        { num: '(i)', html: 'Hall voltage: <i>V</i><sub>H</sub> = (<i>R</i><sub>H</sub> · <i>I</i><sub>x</sub> · <i>B</i><sub>z</sub>) / <i>t</i>.' },
        { num: '(ii)', html: 'Hall coefficient: <i>R</i><sub>H</sub> = ±1 / (<i>n</i> · <i>q</i>) (negative for electrons, positive for holes).' },
        { num: '(iii)', html: 'Hall mobility: μ = σ · |<i>R</i><sub>H</sub>|.' },
      ],
    },
    live: {
      sectionTitle: 'CARRIER DRIFT & HALL VOLTAGE, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— flip polarity or sweep B_z to read linear V_H —',
      controls: [
        {
          id: 'bTesla',
          label: 'MAGNETIC FIELD B_z',
          min: -0.8,
          max: 0.8,
          step: 0.05,
          defaultValue: 0.5,
          unit: 'T',
          presets: [
            { label: '-0.6T Rev', value: -0.6 },
            { label: '0.0T Zero', value: 0 },
            { label: '+0.4T', value: 0.4 },
            { label: '+0.7T High', value: 0.7 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const B = params.bTesla ?? 0.5;
        const rh = -0.008; // m^3/C (n-type Ge sample)
        const ix = 0.005;
        const t = 0.0005;
        const vhMv = ((rh * ix * B) / t) * 1000;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(214,149,31,0.16)';
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 1.6 * dpr;
        ctx.fillRect(40 * dpr, 46 * dpr, W - 80 * dpr, H - 92 * dpr);
        ctx.strokeRect(40 * dpr, 46 * dpr, W - 80 * dpr, H - 92 * dpr);
        for (let k = 0; k < 6; k++) {
          const px = (72 + k * 44) * dpr;
          const py = (H / 2 - B * 34 * dpr);
          ctx.fillStyle = PLATE_RUST;
          ctx.beginPath();
          ctx.arc(px, py, 4.5 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
        return `B<sub>z</sub> = <b>${B.toFixed(2)} T</b> · V<sub>H</sub> = <span class="hit">${vhMv.toFixed(1)} mV</span> · R<sub>H</sub> = −8.0×10⁻³ m³/C`;
      },
      secondaryTitleLeft: 'LINEARITY V_H VS B',
      secondaryTitleRight: 'SLOPE = R_H·I / t',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'B (T)', 'V_H');
        ctx.strokeStyle = PLATE_RUST;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(28, 14);
        ctx.lineTo(W - 14, H - 18);
        ctx.stroke();
        const b = params.bTesla ?? 0.5;
        const x = 28 + ((b + 0.8) / 1.6) * (W - 42);
        const y = H - 18 - ((0.8 - b) / 1.6) * (H - 32);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(x, y, 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'B-FIELD READINGS',
      tableHeaderRightHtml: 'I = 5 mA, t = 0.5 mm',
      computeTable: (params) => {
        const bCur = params.bTesla ?? 0.5;
        const rows = [-0.6, -0.3, 0, 0.4, 0.8].map((b) => ({
          label: `${b.toFixed(1)} T`,
          glyphSvg: barGlyphSvg(Math.abs(b) / 0.8, b >= 0 ? PLATE_TEAL : PLATE_RUST),
          value: `${(-80 * b).toFixed(1)} mV`,
        }));
        return {
          rows,
          summaryLeftHtml: 'Carrier density <i>n</i> = 1/(|<i>R</i><sub>H</sub>|<i>e</i>)',
          summaryRight: `7.8×10²⁰ m⁻³ (V_H=${(-80 * bCur).toFixed(1)} mV)`,
        };
      },
      captionHtml: 'Reversing magnetic polarity B_z cleanly reverses the transverse Hall sign, subtracting zero-offset misalignment voltage.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why measure at <em>both ±B</em>?', bodyHtml: 'Probe contacts never sit mathematically opposite; averaging (V(+B) − V(−B))/2 removes resistive IR drop.' },
      { glyph: 'B.', titleHtml: 'Why semiconductor over copper?', bodyHtml: 'Copper has ~10²⁸ carriers/m³, giving microvolt Hall signals; doped semiconductors have ~10²¹/m³, yielding large millivolt readings.' },
    ],
    colophonLeft: 'HALL EFFECT · PLATE X',
    colophonRight: 'R_H = V_H·t / (I·B) = ±1/(nq)',
  },

  /* LE-11: Energy Band Gap (Four-Probe) */
  'phy:5:10': {
    id: 'phy-le11',
    over: 'SEMICONDUCTOR LAB · PLATE XI · FOUR-PROBE METHOD',
    titleHtml: 'Energy <em>Band Gap</em>',
    dek: 'MEASURING TEMPERATURE-DEPENDENT RESISTIVITY ρ(T) VIA COLLINEAR FOUR-PROBE CONTACTS TO EXTRACT E_g FROM THE ARRHENIUS SLOPE.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><rect x="12" y="38" width="40" height="8" fill="#E7DCC2" stroke="#26201A" stroke-width="1.5"/><line x1="20" y1="16" x2="20" y2="38" stroke="#26201A" stroke-width="2"/><line x1="28" y1="16" x2="28" y2="38" stroke="#B9501F" stroke-width="2"/><line x1="36" y1="16" x2="36" y2="38" stroke="#B9501F" stroke-width="2"/><line x1="44" y1="16" x2="44" y2="38" stroke="#26201A" stroke-width="2"/></svg>`,
    bench: {
      sectionTitle: 'FOUR-PROBE & OVEN CHAMBER',
      sectionTag: 'COLLINEAR PROBES',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const tempK = Math.round(p.tempK ?? 350);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="isrc" tabindex="0">
            <rect class="hl" x="58" y="102" width="120" height="72" rx="6" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="118" y="142" text-anchor="middle">CONST CURRENT I</text>
          </g>
          <g class="part" data-p="oven" tabindex="0">
            <rect class="hl" x="320" y="104" width="240" height="122" rx="8" fill="rgba(185,80,31,.12)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="440" y="246" text-anchor="middle">PID OVEN · T = ${tempK} K (${tempK - 273}°C)</text>
          </g>
          <g class="part" data-p="probes" tabindex="0">
            <rect x="360" y="182" width="160" height="18" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <line x1="380" y1="124" x2="380" y2="182" stroke="var(--plate-ink)" stroke-width="2.4"/>
            <line x1="420" y1="124" x2="420" y2="182" stroke="var(--plate-accent-2)" stroke-width="2.4"/>
            <line x1="460" y1="124" x2="460" y2="182" stroke="var(--plate-accent-2)" stroke-width="2.4"/>
            <line x1="500" y1="124" x2="500" y2="182" stroke="var(--plate-ink)" stroke-width="2.4"/>
            <text class="lbl" x="440" y="92" text-anchor="middle">PROBES 1–4 (SPACING s=2 mm)</text>
          </g>
          <g class="part" data-p="volt" tabindex="0">
            <circle class="hl" cx="690" cy="138" r="24" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="690" y="142" text-anchor="middle">V (mV)</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M178,125 L380,125 M500,125 L500,210 L118,210 L118,174"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M420,145 L666,145 M460,130 L666,130"/>
        `;
      },
      parts: {
        isrc: '<b>Outer current source (Probes 1 &amp; 4)</b> — forces constant milliamps through the germanium crystal chip.',
        oven: '<b>Heating oven + thermometer</b> — raises Ge crystal smoothly into the intrinsic conduction regime (300–430 K).',
        probes: '<b>Four equidistant spring needles (s = 2 mm)</b> — outer pair injects current while inner pair senses voltage without current draw.',
        volt: '<b>High-impedance millivoltmeter</b> — reads inner probe drop V cleanly with zero contact-resistance error.',
      },
      defaultNote: 'Hover probes &amp; oven components, then sweep temperature T below to watch Arrhenius ln ρ drop.',
      traceLabel: 'TRACE CURRENT',
      captionHtml: 'High-impedance inner voltage sensing completely isolates bulk crystal resistivity from surface probe contact resistance.',
    },
    model: {
      sectionTitle: 'ARRHENIUS INTRINSIC CONDUCTION',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="220" x2="405" y2="220" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="65" y1="45" x2="65" y2="235" stroke="var(--plate-ink)" stroke-width="1.4"/>
        <line x1="95" y1="190" x2="380" y2="75" stroke="var(--plate-accent-2)" stroke-width="2.2"/>
        <text class="lbl" x="255" y="102" text-anchor="middle">SLOPE = E_g / (2 k_B · 1000)</text>
        <text class="lbl" x="240" y="255" text-anchor="middle">INVERSE TEMP 1000 / T (K⁻¹)</text>
      `,
      captionHtml: 'As temperature rises, thermally excited electron-hole pairs multiply exponentially and drive ρ sharply downward.',
      equations: [
        { num: '(i)', html: 'Four-probe resistivity: ρ<sub>0</sub> = (<i>V</i> / <i>I</i>) · 2π<i>s</i>, corrected by slice thickness factor.' },
        { num: '(ii)', html: 'Intrinsic Arrhenius law: ln ρ = ln <i>A</i> + <i>E</i><sub>g</sub> / (2<i>k</i><sub>B</sub><i>T</i>).' },
        { num: '(iii)', html: 'Band gap: <i>E</i><sub>g</sub> (eV) = 0.198 × Slope of (log<sub>10</sub> ρ vs 1000/<i>T</i>) (Ge ≈ 0.67 eV).' },
      ],
    },
    live: {
      sectionTitle: 'ARRHENIUS LOG ρ PLOT, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— slide oven temperature T to track ρ drop and Arrhenius line —',
      controls: [
        {
          id: 'tempK',
          label: 'CRYSTAL TEMPERATURE T',
          min: 300,
          max: 430,
          step: 5,
          defaultValue: 350,
          unit: 'K',
          presets: [
            { label: '300K Room', value: 300 },
            { label: '340K', value: 340 },
            { label: '380K', value: 380 },
            { label: '420K Hot', value: 420 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const T = params.tempK ?? 350;
        const eg = 0.67;
        const kbEv = 8.617e-5;
        const calcRho = (tVal: number) => 0.45 * Math.exp((eg / (2 * kbEv)) * (1 / tVal - 1 / 300));
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        const padL = 34 * dpr;
        const padB = 26 * dpr;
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
        for (let t = 300; t <= 430; t += 5) {
          const invT = 1000 / t; // 2.32 to 3.33
          const x = padL + ((invT - 2.3) / 1.05) * (W - padL - 20 * dpr);
          const lnR = Math.log(calcRho(t));
          const y = H - padB - ((lnR + 4.8) / 4.2) * (H - padB - 18 * dpr);
          if (t === 300) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const xCur = padL + ((1000 / T - 2.3) / 1.05) * (W - padL - 20 * dpr);
        const rCur = calcRho(T);
        const yCur = H - padB - ((Math.log(rCur) + 4.8) / 4.2) * (H - padB - 18 * dpr);
        ctx.fillStyle = PLATE_GOLD;
        ctx.beginPath();
        ctx.arc(xCur, yCur, 5 * dpr, 0, Math.PI * 2);
        ctx.fill();
        return `T = <b>${T} K</b> · 1000/T = <b>${(1000 / T).toFixed(2)}</b> · ρ = <span class="hit">${rCur.toFixed(3)} Ω·m</span>`;
      },
      secondaryTitleLeft: 'THERMAL CARRIER SURGE n_i(T)',
      secondaryTitleRight: 'E_g(Ge) = 0.67 eV',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'T (K)', 'I_h / V_in');
        ctx.strokeStyle = PLATE_TEAL;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let t = 300; t <= 430; t += 5) {
          const x = 28 + ((t - 300) / 130) * (W - 40);
          const cond = Math.exp((-0.67 / (2 * 8.617e-5)) * (1 / t - 1 / 430));
          const y = H - 18 - cond * (H - 30);
          if (t === 300) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const px = 28 + (((params.tempK ?? 350) - 300) / 130) * (W - 40);
        ctx.strokeStyle = PLATE_RUST;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(px, 10);
        ctx.lineTo(px, H - 18);
        ctx.stroke();
        ctx.setLineDash([]);
      },
      tableHeaderLeft: 'RESISTIVITY READINGS (GE)',
      tableHeaderRightHtml: 'ρ = ρ₀ exp(E_g / 2kT)',
      computeTable: (params) => {
        const curT = params.tempK ?? 350;
        const calcRho = (t: number) => 0.45 * Math.exp((0.67 / (2 * 8.617e-5)) * (1 / t - 1 / 300));
        const rows = [300, 330, 360, 390, 420].map((t) => {
          const r = calcRho(t);
          return {
            label: `${t} K`,
            glyphSvg: barGlyphSvg(Math.min(1, r / 0.45), PLATE_GOLD),
            value: `${r.toFixed(3)} Ω·m`,
          };
        });
        return {
          rows,
          summaryLeftHtml: `Sample at <i>T</i> = ${curT} K`,
          summaryRight: `ρ=${calcRho(curT).toFixed(3)} Ω·m (Eg≈0.67 eV)`,
        };
      },
      captionHtml: 'Negative temperature coefficient proves semiconductor band excitation rather than metallic phonon scattering.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why <em>four</em> probes instead of two?', bodyHtml: 'A two-wire ohmmeter includes lead and probe-contact resistance; separating current &amp; voltage leads removes both completely.' },
      { glyph: 'B.', titleHtml: 'Why 2<i>k</i><sub>B</sub><i>T</i> in the exponent?', bodyHtml: 'Each broken covalent bond creates BOTH an electron and a hole, placing the Fermi energy near mid-gap (<i>E</i><sub>g</sub>/2).' },
    ],
    colophonLeft: 'FOUR-PROBE BAND GAP · PLATE XI',
    colophonRight: 'ln ρ = ln A + E_g / 2k_B T · GERMANIUM 0.67 eV',
  },

  /* LE-12: Nanoparticle Size vs Absorption Spectrum */
  'phy:5:11': {
    id: 'phy-le12',
    over: 'NANOSCIENCE LAB · PLATE XII · QUANTUM CONFINEMENT',
    titleHtml: 'Nanoparticle <em>Absorption</em>',
    dek: 'OBSERVING QUANTUM-CONFINEMENT BLUE SHIFT IN UV-VIS ABSORBANCE PEAKS AND SOLUTION COLOUR AS COLLOIDAL RADIUS R SHRINKS.',
    emblemSvg: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="20" cy="32" r="10" fill="#B9501F"/><circle cx="38" cy="32" r="6" fill="#D6951F"/><circle cx="51" cy="32" r="3.5" fill="#2C5890"/></svg>`,
    bench: {
      sectionTitle: 'UV-VIS SPECTROPHOTOMETER',
      sectionTag: 'COLLOIDAL CUVETTE',
      tabLabel: 'SCHEMATIC I',
      viewBox: '0 0 880 300',
      renderSvgInner: (p) => {
        const radNm = (p.radiusNm ?? 4.0).toFixed(1);
        const lamPeak = Math.round(415 + ((p.radiusNm ?? 4.0) - 1.5) * 32);
        return `
          <rect x="30" y="268" width="820" height="9" fill="url(#hatch)"/>
          <line x1="28" y1="267" x2="852" y2="267" stroke="var(--plate-ink)" stroke-width="2"/>
          <g class="part" data-p="lamp" tabindex="0">
            <rect class="hl" x="48" y="122" width="74" height="58" rx="8" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="85" y="155" text-anchor="middle">UV-VIS LAMP</text>
          </g>
          <g class="part" data-p="mono" tabindex="0">
            <polygon class="hl" points="215,180 250,115 285,180" fill="var(--plate-paper-2)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="250" y="205" text-anchor="middle">MONOCHROMATOR</text>
          </g>
          <g class="part" data-p="cuvette" tabindex="0">
            <rect class="hl" x="445" y="102" width="60" height="106" fill="${wlCss(lamPeak)}" fill-opacity=".38" stroke="var(--plate-ink)" stroke-width="1.6"/>
            <text class="lbl" x="475" y="88" text-anchor="middle">COLLOID R = ${radNm} nm</text>
          </g>
          <g class="part" data-p="det" tabindex="0">
            <rect class="hl" x="680" y="118" width="85" height="68" rx="4" fill="var(--plate-wash)" stroke="var(--plate-ink)" stroke-width="1.5"/>
            <text class="lbl" x="722" y="155" text-anchor="middle">PHOTODIODE</text>
          </g>
          <path class="ray" marker-end="url(#ah)" d="M122,152 L232,152 L445,152"/>
          <path class="ray-alt" marker-end="url(#ar)" d="M505,152 L680,152"/>
        `;
      },
      parts: {
        lamp: '<b>Deuterium + Tungsten lamp</b> — spans continuous UV-to-visible excitation bands.',
        mono: '<b>Scanning monochromator</b> — steps narrow wavelength windows λ sequentially through the cuvette.',
        cuvette: '<b>Quartz cuvette with colloidal quantum dots</b> — smaller nanoparticles absorb shorter blue wavelengths.',
        det: '<b>Reference photodiode detector</b> — logs absorbance A = log₁₀(I₀/I) across 350–700 nm.',
      },
      defaultNote: 'Hover spectrophotometer components, then shrink nanoparticle radius R below to observe blue-shift.',
      traceLabel: 'TRACE BEAM',
      captionHtml: 'Quantized confinement squeezes excitons as R drops below the Bohr radius, shifting absorption toward blue.',
    },
    model: {
      sectionTitle: 'BRUS QUANTUM CONFINEMENT',
      tabLabel: 'MODEL II',
      viewBox: '0 0 460 280',
      renderSvgInner: () => `
        <line x1="65" y1="65" x2="185" y2="65" stroke="var(--plate-ink)" stroke-width="2"/>
        <line x1="65" y1="190" x2="185" y2="190" stroke="var(--plate-ink)" stroke-width="2"/>
        <line x1="125" y1="65" x2="125" y2="190" stroke="var(--plate-accent)" stroke-width="1.6" marker-start="url(#ah)" marker-end="url(#ah)"/>
        <text class="lbl" x="125" y="218" text-anchor="middle">BULK E_g</text>
        <line x1="270" y1="35" x2="390" y2="35" stroke="var(--plate-accent-2)" stroke-width="2.4"/>
        <line x1="270" y1="212" x2="390" y2="212" stroke="var(--plate-accent-2)" stroke-width="2.4"/>
        <line x1="330" y1="35" x2="330" y2="212" stroke="var(--plate-accent-2)" stroke-width="1.8" marker-start="url(#ar)" marker-end="url(#ar)"/>
        <text class="lbl" x="330" y="236" text-anchor="middle">NANODOT E_g + ΔE(1/R²)</text>
      `,
      captionHtml: 'Shrinking particle radius pushes discrete conduction and valence edges apart in direct analogy to a particle in a box.',
      equations: [
        { num: '(i)', html: 'Quantum shift: Δ<i>E</i><sub>g</sub> ≈ <i>h</i><sup>2</sup> / (8 <i>m</i>* <i>R</i><sup>2</sup>).' },
        { num: '(ii)', html: 'Effective optical gap: <i>E</i><sub>g</sub>(<i>R</i>) = <i>E</i><sub>bulk</sub> + Δ<i>E</i><sub>g</sub>.' },
        { num: '(iii)', html: 'Absorbed peak wavelength: λ<sub>abs</sub> (nm) = 1240 / <i>E</i><sub>g</sub>(<i>R</i>).' },
      ],
    },
    live: {
      sectionTitle: 'ABSORBANCE PEAK & COLLOID, LIVE',
      tabLabel: 'LIVE III',
      canvasShape: 'rect',
      canvasHeight: 220,
      defaultProbeHtml: '— tune radius R (nm) to watch absorption peak blue-shift —',
      controls: [
        {
          id: 'radiusNm',
          label: 'PARTICLE RADIUS R',
          min: 1.5,
          max: 8.5,
          step: 0.2,
          defaultValue: 4.0,
          unit: 'nm',
          presets: [
            { label: '1.8 nm · UV/Violet', value: 1.8 },
            { label: '2.5 nm · Blue', value: 2.5 },
            { label: '4.0 nm · Green', value: 4.0 },
            { label: '7.5 nm · Red', value: 7.5 },
          ],
        },
      ],
      renderMain: (ctx, W, H, dpr, params) => {
        const R = params.radiusNm ?? 4.0;
        const eg = 1.74 + 1.85 / (R * R);
        const lamPeak = Math.min(685, Math.max(405, 1240 / eg));
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = PLATE_PAPER;
        ctx.fillRect(0, 0, W, H);
        // Cuvette glow on left + nanoparticles
        const [r, g, b] = wl2rgb(lamPeak);
        ctx.fillStyle = `rgba(${r},${g},${b},0.35)`;
        ctx.strokeStyle = PLATE_INK;
        ctx.lineWidth = 1.6 * dpr;
        ctx.fillRect(28 * dpr, 30 * dpr, 94 * dpr, H - 60 * dpr);
        ctx.strokeRect(28 * dpr, 30 * dpr, 94 * dpr, H - 60 * dpr);
        for (let k = 0; k < 7; k++) {
          ctx.fillStyle = `rgb(${r},${g},${b})`;
          ctx.beginPath();
          ctx.arc((50 + ((k * 23) % 52)) * dpr, (55 + k * 21) * dpr, Math.max(2, R * 1.4) * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
        // Spectrum curve on right
        const sx = 148 * dpr;
        const sw = W - sx - 18 * dpr;
        ctx.strokeStyle = 'rgba(38,32,26,.45)';
        ctx.beginPath();
        ctx.moveTo(sx, 20 * dpr);
        ctx.lineTo(sx, H - 26 * dpr);
        ctx.lineTo(W - 14 * dpr, H - 26 * dpr);
        ctx.stroke();

        ctx.strokeStyle = `rgb(${r},${g},${b})`;
        ctx.lineWidth = 2.4 * dpr;
        ctx.beginPath();
        for (let nm = 400; nm <= 700; nm += 4) {
          const x = sx + ((nm - 400) / 300) * sw;
          const abs = 0.9 * Math.exp(-Math.pow((nm - lamPeak) / 32, 2));
          const y = H - 26 * dpr - abs * (H - 54 * dpr);
          if (nm === 400) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        return `R = <b>${R.toFixed(1)} nm</b> · E<sub>g</sub> = <b>${eg.toFixed(2)} eV</b> · Peak <span class="hit">λ<sub>abs</sub> = ${lamPeak.toFixed(0)} nm</span>`;
      },
      secondaryTitleLeft: 'BAND GAP WIDENING E_g(R)',
      secondaryTitleRight: 'ΔE_g ∝ 1 / R²',
      renderSecondary: (ctx, W, H, params) => {
        drawArchivalAxes(ctx, 28, 8, 10, 18, W, H, 'R (nm)', 'E_g (eV)');
        ctx.strokeStyle = PLATE_DEEP;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let r = 1.5; r <= 8.5; r += 0.2) {
          const eg = 1.74 + 1.85 / (r * r);
          const x = 28 + ((r - 1.5) / 7) * (W - 40);
          const y = H - 18 - ((eg - 1.6) / 1.2) * (H - 30);
          if (r === 1.5) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cr = params.radiusNm ?? 4.0;
        const ce = 1.74 + 1.85 / (cr * cr);
        ctx.fillStyle = PLATE_RUST;
        ctx.beginPath();
        ctx.arc(28 + ((cr - 1.5) / 7) * (W - 40), H - 18 - ((ce - 1.6) / 1.2) * (H - 30), 4.2, 0, Math.PI * 2);
        ctx.fill();
      },
      tableHeaderLeft: 'CONFINED DOT SIZES',
      tableHeaderRightHtml: 'λ<sub>peak</sub> = 1240 / E<sub>g</sub>',
      computeTable: (params) => {
        const curR = params.radiusNm ?? 4.0;
        const calcEg = (r: number) => 1.74 + 1.85 / (r * r);
        const rows = [1.8, 2.5, 4.0, 6.0, 8.0].map((r) => {
          const lam = Math.min(685, Math.max(405, 1240 / calcEg(r)));
          return {
            label: `R = ${r} nm`,
            glyphSvg: barGlyphSvg((lam - 400) / 300, wlCss(lam)),
            value: `${lam.toFixed(0)} nm`,
          };
        });
        const curLam = Math.min(685, Math.max(405, 1240 / calcEg(curR)));
        return {
          rows,
          summaryLeftHtml: `Sample <i>R</i> = ${curR.toFixed(1)} nm`,
          summaryRight: `${curLam.toFixed(0)} nm (${calcEg(curR).toFixed(2)} eV)`,
        };
      },
      captionHtml: 'Same chemical material shifts its optical colour continuously across the spectrum purely by size tuning.',
    },
    footnotes: [
      { glyph: 'A.', titleHtml: 'Why bulk colour stays <em>fixed</em>.', bodyHtml: 'In macroscopic solids, particle radius R ≫ exciton Bohr radius, so ΔE<sub>g</sub> ∝ 1/R² vanishes.' },
      { glyph: 'B.', titleHtml: 'Surface-to-volume synergy.', bodyHtml: 'At 2–5 nm, over 40% of atoms sit at the surface, lowering melting point and boosting reactivity simultaneously.' },
    ],
    colophonLeft: 'QUANTUM CONFINEMENT · PLATE XII',
    colophonRight: 'ΔE_g = h² / (8 m* R²) · TUNABLE BAND GAP',
  },
};
