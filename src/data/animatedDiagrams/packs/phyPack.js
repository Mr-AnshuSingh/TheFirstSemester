/* eslint-disable no-unused-vars */
import { rrect, text, drawArrow, pulse, dashLine, sineWave, movingDot, circ } from '../palette';

export function buildAnims(getPalette) {
  let C = getPalette();
function band(ctx,W,y,label,color){
  rrect(ctx,W/2-265,y,530,30,8,color==='green'?C.gfill:C.panel,color,1.5);
  text(ctx,label,W/2,y+15,11,color,'center','bold');
}
function wavefront(ctx,x0,y0,x1,y1,color,lw){
  ctx.strokeStyle=color||C.stroke;ctx.lineWidth=lw||2;
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
}

const RAW_ANIMS = {

/* 1.1 Interference by division of amplitude (thin films) */
u1_interference(ctx,t,W,H){
  text(ctx,'INTERFERENCE BY DIVISION OF AMPLITUDE \u2014 coherent beams from one wavefront',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(40,150);ctx.lineTo(300,150);ctx.stroke();
  const ph=(t/2.5)*2*Math.PI;
  for(let k=0;k<3;k++){
    ctx.strokeStyle=k===0?C.stroke:(k===1?C.orange:C.green);ctx.lineWidth=2;
    ctx.beginPath();
    for(let i=0;i<=240;i++){ const y=90+22*Math.sin(i/40*2*Math.PI+ph+k*2.1); if(i===0)ctx.moveTo(50+i,y); else ctx.lineTo(50+i,y); }
    ctx.stroke();
  }
  text(ctx,'coherent sources: constant \u0394\u03c6 \u2192 stable fringes',180,50,11,C.head,'center','bold');
  text(ctx,'bright: path diff = n\u03bb   dark: (2n\u22121)\u03bb/2',180,70,10.5,C.red,'center','bold');
  ctx.fillStyle='#e3f2fd';ctx.fillRect(340,110,260,80);
  ctx.fillStyle=C.amber;ctx.fillRect(400,120,140,60);
  text(ctx,'thin film (thickness t, refractive index \u03bc)',470,100,10.5,C.dark,'center','bold');
  ctx.strokeStyle=C.purple;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(370,190);ctx.lineTo(430,140);ctx.lineTo(430,120);ctx.stroke();
  drawArrow(ctx,430,140,505,140,C.purple,2,7);
  ctx.beginPath();ctx.moveTo(430,120);ctx.lineTo(520,140);ctx.stroke();
  text(ctx,'top reflection: \u03bb/2 phase flip (rare\u2192dense)',470,205,9.5,C.purple,'center');
  text(ctx,'inside film: extra path 2\u03bct cos r',470,220,9.5,C.purple,'center');
  rrect(ctx,40,240,430,90,8,C.gfill,C.green,1.5);
  text(ctx,'CONDITION (reflected light)',255,258,11.5,C.green,'center','bold');
  text(ctx,'2 \u03bc t cos r = n\u03bb \u2192 constructive',255,280,11,C.dark,'center','bold');
  text(ctx,'2 \u03bc t cos r = (2n\u22121)\u03bb/2 \u2192 destructive',255,300,11,C.dark,'center');
  text(ctx,'the \u03bb/2 flip at the top surface shifts the whole pattern by one fringe',255,320,9.5,C.gray,'center');
  rrect(ctx,500,240,460,90,8,C.ofill,C.orange,1.5);
  text(ctx,'WHERE YOU SEE IT',730,258,11.5,C.red,'center','bold');
  text(ctx,'soap bubbles, oil slicks, anti-reflection coatings,',730,280,10,C.dark,'center');
  text(ctx,'Newton\u2019s rings and the Michelson interferometer \u2014',730,298,10,C.dark,'center');
  text(ctx,'both are division-of-amplitude instruments',730,316,10,C.red,'center');
  const k=(t/3)%1; movingDot(ctx,370,190,520,140,t,C.orange,4,3);
  band(ctx,W,345,'Two rays from ONE original ray = division of amplitude; two rays from one WAVEFRONT (Young) = division of wavefront',C.green);
},

/* 1.2 Newton's rings and Michelson interferometer */
u1_rings(ctx,t,W,H){
  text(ctx,'NEWTON\u2019S RINGS and the MICHELSON INTERFEROMETER',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(200,80,140,Math.PI*0.25,Math.PI*0.75);ctx.stroke();
  ctx.fillStyle='#bbdefb';ctx.beginPath();ctx.moveTo(100,150);ctx.lineTo(300,150);ctx.lineTo(300,178);ctx.lineTo(100,178);ctx.closePath();ctx.fill();
  ctx.strokeStyle=C.dark;ctx.beginPath();ctx.moveTo(100,150);ctx.lineTo(300,150);ctx.moveTo(100,178);ctx.lineTo(300,178);ctx.stroke();
  text(ctx,'plano-convex lens',200,58,10,C.dark,'center','bold');
  text(ctx,'air film t (wedge-shaped)',200,165,9.5,C.stroke,'center');
  text(ctx,'glass plate',200,192,9.5,C.dark,'center');
  ctx.strokeStyle=C.purple;
  drawArrow(ctx,120,120,168,150,C.purple,2,6);
  ctx.beginPath();ctx.moveTo(168,150);ctx.lineTo(168,172);ctx.stroke();
  drawArrow(ctx,168,172,230,172,C.orange,2,6);
  text(ctx,'incident \u2192 split at glass \u2192 recombine',200,215,9.5,C.gray,'center');
  for(let i=0;i<5;i++){ ctx.strokeStyle=C.stroke;ctx.lineWidth=1.6;
    ctx.beginPath();ctx.arc(560,140,26+i*26,0,2*Math.PI);ctx.stroke(); }
  circ(ctx,560,140,4,C.red,null);
  text(ctx,'dark centre: t=0 with \u03bb/2 flip',560,200,9.5,C.red,'center','bold');
  rrect(ctx,40,230,440,110,8,C.gfill,C.green,1.5);
  text(ctx,'NEWTON\u2019S RINGS FORMULAS',260,248,11.5,C.green,'center','bold');
  text(ctx,'dark rings:  D\u2099\u00b2 = 4 n \u03bb R',260,270,11.5,C.dark,'center','bold');
  text(ctx,'bright rings: D\u2099\u00b2 = 2(2n\u22121)\u03bbR  (n = 1,2,...)',260,290,11.5,C.dark,'center','bold');
  text(ctx,'wavelength: \u03bb = (D\u2082\u2099\u208a\u2081\u00b2 \u2212 D\u2099\u00b2)/(4R)  with air film',260,312,10.5,C.red,'center','bold');
  text(ctx,'radius of curvature R from the spherometer; ring spacing \u221d \u221a(n)',260,330,9.5,C.gray,'center');
  rrect(ctx,500,230,460,110,8,C.pfill,C.purple,1.5);
  text(ctx,'MICHELSON INTERFEROMETER',730,248,11.5,C.purple,'center','bold');
  text(ctx,'beam splitter halves one beam \u2192 mirrors M1, M2',730,270,10,C.dark,'center');
  text(ctx,'recombined: moving M1 by \u03bb/2 shifts pattern',730,290,10,C.dark,'center');
  text(ctx,'by ONE fringe \u2192 d = N\u03bb/2 measures \u03bb to nm',730,310,10.5,C.red,'center','bold');
  text(ctx,'also: thickness of thin films, refractive index of gases',730,328,9.5,C.gray,'center');
  const k=(t/4)%1; circ(ctx,560,140,26+440*k,null,C.orange,1.2);
  band(ctx,W,355,'Why rings are circular: the air-film thickness t is constant on circles around the contact point \u2014 fringes of equal thickness',C.green);
},

/* 1.3 Diffraction: single slit, double slit, grating */
u1_diffraction(ctx,t,W,H){
  text(ctx,'DIFFRACTION \u2014 single slit, double slit, and the grating as a wavelength meter',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(40,190);ctx.lineTo(160,190);ctx.stroke();
  ctx.fillStyle='#1e293b';ctx.fillRect(160,110,16,56);ctx.fillRect(160,150,16,80);
  ctx.fillStyle=C.paper;ctx.fillRect(160,166,16,14);
  text(ctx,'slit a',178,240,10,C.dark,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=1.8;
  for(let k=-2;k<=2;k++){
    ctx.beginPath();
    ctx.moveTo(176,173);
    ctx.quadraticCurveTo(320,173+44*k, 470,173+60*k);
    ctx.stroke();
    circ(ctx,470+26*Math.cos((t/2)+k),173+60*k+10*Math.sin(t/2+k),3,C.orange,null);
  }
  text(ctx,'minima: a sin\u03b8 = m\u03bb  (m = 1, 2, ...)',240,80,11,C.red,'center','bold');
  text(ctx,'central maximum twice as wide as the others',240,100,10,C.dark,'center');
  rrect(ctx,520,50,440,120,8,C.gfill,C.green,1.5);
  text(ctx,'DOUBLE SLIT + GRATING',740,68,11.5,C.green,'center','bold');
  text(ctx,'double slit: interference fringes MODULATED by the',740,90,10,C.dark,'center');
  text(ctx,'single-slit envelope (missing orders when maxima coincide)',740,108,10,C.dark,'center');
  text(ctx,'grating: N slits \u2192 sharp principal maxima at',740,126,10,C.dark,'center');
  text(ctx,'d sin\u03b8 = m\u03bb   (m = 0, \u00b11, \u00b12, ...)',740,146,12.5,C.purple,'center','bold');
  rrect(ctx,520,180,440,110,8,C.pfill,C.purple,1.5);
  text(ctx,'GRATING = THE WAVELENGTH METER',740,198,11.5,C.purple,'center','bold');
  text(ctx,'measure \u03b8 of the first order \u2192 \u03bb = d sin\u03b8',740,220,10.5,C.dark,'center');
  text(ctx,'d = grating element = 1/(lines per inch or mm)',740,238,10,C.dark,'center');
  text(ctx,'e.g. 15000 lines/inch \u2192 d = 2.54cm/15000 \u2248 1.69 \u00b5m',740,256,10,C.red,'center');
  text(ctx,'higher orders \u2192 better resolution; resolving power = mN',740,274,10,C.gray,'center');
  const k=(t/5)%1;
  ctx.strokeStyle=C.orange;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(470,173+300*k-150);ctx.lineTo(520,173+300*k-150);ctx.stroke();
  band(ctx,W,305,'Fresnel (near) vs Fraunhofer (far, parallel beams, lens): the syllabus\u2019s experiments are all Fraunhofer \u2014 state it',C.green);
  band(ctx,W,335,'Lab LE-1: measure \u03bb of the source with the plane diffraction grating \u2014 quote d first, then \u03b8, then \u03bb',C.stroke);
},

/* 1.4 Rayleigh criterion and polarization */
u1_polarization(ctx,t,W,H){
  text(ctx,'RESOLVING POWER (Rayleigh criterion) and POLARIZATION (Nicol prism)',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,450,140,8,C.panel,C.stroke,1.5);
  text(ctx,'RAYLEIGH CRITERION',275,66,12,C.head,'center','bold');
  circ(ctx,150,120,42,null,C.stroke,2); circ(ctx,215,120,42,null,C.orange,2);
  text(ctx,'two Airy patterns: resolvable when the peak of',275,175,10,C.dark,'center');
  text(ctx,'one falls on the first minimum of the other',275,192,10,C.dark,'center');
  text(ctx,'\u03b8min = 1.22 \u03bb / D',330,130,14,C.red,'center','bold');
  text(ctx,'(D = aperture diameter; \u03b8 in radians)',330,150,9.5,C.gray,'center');
  rrect(ctx,520,48,440,140,8,C.gfill,C.green,1.5);
  text(ctx,'TELESCOPE RESOLVING POWER',740,66,11.5,C.green,'center','bold');
  text(ctx,'RP = D / 1.22\u03bb  \u2192 bigger aperture resolves closer pairs',740,88,10,C.dark,'center');
  text(ctx,'lab LE-3: RP = a/1.22\u03bb for the telescope objective',740,108,10,C.dark,'center');
  text(ctx,'eye: D \u2248 2 mm, \u03bb = 550 nm \u2192 \u03b8min \u2248 1 minute of arc',740,128,10,C.dark,'center');
  text(ctx,'why radio dishes are huge: \u03bb is metres \u2192 D must follow',740,148,10,C.red,'center');
  rrect(ctx,50,205,450,130,8,C.pfill,C.purple,1.5);
  text(ctx,'POLARIZATION \u2014 the transverse-wave test',275,223,11.5,C.purple,'center','bold');
  const ph=(t/2)*2*Math.PI;
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();
  for(let i=0;i<=150;i++){ const y=270+26*Math.sin(i/25*2*Math.PI+ph); if(i===0)ctx.moveTo(70+i,y); else ctx.lineTo(70+i,y); }
  ctx.stroke();
  text(ctx,'unpolarized: E oscillates in ALL transverse directions',275,255,9.5,C.dark,'center');
  ctx.strokeStyle=C.orange;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(250,270);ctx.lineTo(250,310);ctx.stroke();
  text(ctx,'after Nicol/polarizer: one plane only',275,300,9.5,C.red,'center');
  text(ctx,'double refraction (calcite): ordinary + extraordinary rays \u2192 Nicol',275,320,9.5,C.dark,'center');
  rrect(ctx,520,205,440,130,8,C.ofill,C.orange,1.5);
  text(ctx,'MALUS\u2019S LAW and the NICOL PRISM',740,223,11.5,C.red,'center','bold');
  text(ctx,'I = I\u2080 cos\u00b2\u03b8 through the analyser',740,246,12,C.dark,'center','bold');
  text(ctx,'\u03b8 = 90\u00b0 \u2192 extinction; rotate analyser to test polarization',740,266,10,C.dark,'center');
  text(ctx,'Nicol prism: calcite cut + Canada balsam \u2192 ordinary ray',740,286,10,C.dark,'center');
  text(ctx,'totally internally reflected, extraordinary ray transmitted',740,304,10,C.dark,'center');
  text(ctx,'lab LE-4: polarimeter measures specific rotation of sugar',740,324,9.5,C.gray,'center');
  band(ctx,W,352,'Polarization proves light is transverse \u2014 longitudinal waves (sound) cannot be polarized: the classic one-liner',C.green);
},

/* 2.1 Laser characteristics and Einstein coefficients */
u2_einstein(ctx,t,W,H){
  text(ctx,'LASER LIGHT vs ORDINARY LIGHT and EINSTEIN\u2019S A & B COEFFICIENTS',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,48,450,120,8,C.panel,C.stroke,1.5);
  text(ctx,'LASER: Light Amplification by Stimulated Emission of Radiation',265,66,10.5,C.head,'center','bold');
  text(ctx,'monochromatic (one \u03bb) \u2022 coherent (fixed phase)',265,88,10.5,C.dark,'center');
  text(ctx,'highly directional (low divergence) \u2022 intense',265,106,10.5,C.dark,'center');
  text(ctx,'ordinary source: spontaneous, random phase, all \u03bb, spreads',265,128,10,C.red,'center');
  text(ctx,'key mechanism: STIMULATED emission \u2014 photon triggers an identical photon',265,150,10.5,C.green,'center','bold');
  rrect(ctx,510,48,450,120,8,C.gfill,C.green,1.5);
  text(ctx,'EINSTEIN\u2019S PICTURE (two levels, E1 \u2194 E2)',735,66,11.5,C.green,'center','bold');
  text(ctx,'absorption: N1\u00b7B\u2081\u2082\u00b7\u03c1(\u03bd)   \u2191',735,90,10.5,C.dark,'center');
  text(ctx,'spontaneous emission: N2\u00b7A\u2082\u2081 (random) \u2193',735,108,10.5,C.dark,'center');
  text(ctx,'stimulated emission: N2\u00b7B\u2082\u2081\u00b7\u03c1(\u03bd) (identical clone) \u2193\u2193',735,126,10.5,C.red,'center','bold');
  text(ctx,'at equilibrium: A\u2082\u2081/B\u2082\u2081 = 8\u03c0h\u03bd\u00b3/c\u00b3   B\u2081\u2082 = B\u2082\u2081',735,148,11,C.purple,'center','bold');
  rrect(ctx,40,180,900,90,8,C.ofill,C.orange,1.5);
  text(ctx,'WHY A/B GROW WITH \u03bd\u00b3 \u2014 AND WHAT THAT BUYS THE LASER',490,198,11.5,C.red,'center','bold');
  text(ctx,'A/B \u221d \u03bd\u00b3: spontaneous emission wins at high frequency \u2192 X-ray lasers are hard, UV harder than IR',490,220,10.5,C.dark,'center');
  text(ctx,'B\u2081\u2082 = B\u2082\u2081: absorption and stimulated emission are EQUALLY likely per atom \u2192 amplification needs MORE atoms up than down',490,240,10.5,C.dark,'center');
  text(ctx,'\u2192 population inversion + the optical resonator mirror pair = the laser oscillator',490,258,10.5,C.red,'center','bold');
  const k=(t/3)%1;
  circ(ctx,490,300,9,C.paper,C.stroke,2);
  drawArrow(ctx,499,300,560,300,C.orange,2,7);
  circ(ctx,575,300,9,C.amber,C.red,2);
  drawArrow(ctx,590,300,700,300,C.amber,3,8);
  text(ctx,'one photon in \u2192 identical CLONE out (same \u03bb, same phase, same direction)',640,330,10.5,C.dark,'center','bold');
  band(ctx,W,350,'Exam line: laser coherence comes from stimulated emission cloning the photon; A/B relation shows why B\u2081\u2082 = B\u2082\u2081 and A/B \u221d \u03bd\u00b3',C.green);
},

/* 2.2 Population inversion, pumping and three lasers */
u2_lasers(ctx,t,W,H){
  text(ctx,'POPULATION INVERSION, PUMPING and the THREE LASERS OF THE SYLLABUS',W/2,24,13,C.head,'center','bold');
  const bars=[['E3 (metastable)','',70,C.purple],['E2 (metastable)','INVERTED population',130,C.orange],['E1 (ground)','most atoms normally',200,C.stroke]];
  ctx.strokeStyle=C.gray;ctx.beginPath();ctx.moveTo(60,60);ctx.lineTo(60,240);ctx.stroke();
  bars.forEach((b,i)=>{ const y=b[2];
    ctx.strokeStyle=b[3];ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(70,y);ctx.lineTo(240,y);ctx.stroke();
    text(ctx,b[0],155,y-8,9.5,b[3],'center','bold');
  });
  ctx.strokeStyle=C.orange;ctx.lineWidth=2.5;
  for(let i=0;i<4;i++){ const y=126-i*6-((t*10)%6);
    ctx.beginPath();ctx.moveTo(80,y+36);ctx.lineTo(120,y+8);ctx.stroke(); }
  text(ctx,'pump (flash lamp / discharge)',155,236,10,C.red,'center','bold');
  text(ctx,'N2 > N1 = inversion (unstable, needs pumping)',155,262,10,C.dark,'center','bold');
  rrect(ctx,300,50,320,150,8,C.gfill,C.green,1.5);
  text(ctx,'RUBY LASER (3-level)',460,68,11.5,C.green,'center','bold');
  text(ctx,'medium: Al\u2082O\u2083 + 0.05% Cr\u00b3\u207a',460,90,10,C.dark,'center');
  text(ctx,'pump: helical flash lamp',460,108,10,C.dark,'center');
  text(ctx,'\u03bb = 694.3 nm (pulsed, red)',460,126,10.5,C.red,'center','bold');
  text(ctx,'3-level: >50% atoms needed \u2192 high pump power',460,146,10,C.dark,'center');
  text(ctx,'use: early experiments, range finding',460,166,9.5,C.gray,'center');
  rrect(ctx,640,50,320,150,8,C.panel,C.stroke,1.5);
  text(ctx,'He-Ne LASER (4-level, CW)',800,68,11.5,C.head,'center','bold');
  text(ctx,'He energises, Ne lases',800,90,10,C.dark,'center');
  text(ctx,'\u03bb = 632.8 nm, continuous wave',800,108,10.5,C.red,'center','bold');
  text(ctx,'4-level: lasing level empty \u2192 low pump',800,126,10,C.dark,'center');
  text(ctx,'use: labs, barcode, alignment, holography',800,146,10,C.dark,'center');
  text(ctx,'optical resonator: two mirrors, one output',800,166,9.5,C.gray,'center');
  rrect(ctx,300,215,660,70,8,C.pfill,C.purple,1.5);
  text(ctx,'SEMICONDUCTOR LASER (GaAs)',630,232,11.5,C.purple,'center','bold');
  text(ctx,'junction diode, forward-biased: electron-hole recombination emits photons; size \u2248 mm, \u03bb set by band gap (\u2248840 nm) \u2014 CD/DVD, fibre links, printers',630,254,9.5,C.dark,'center');
  band(ctx,W,300,'3-level vs 4-level in one line: 4-level keeps the lower lasing level empty, so inversion is far cheaper to reach',C.green);
  band(ctx,W,330,'Resonator role: two mirrors feed photons back through the medium \u2192 gain > loss \u2192 oscillation (lasing)',C.stroke);
},

/* 2.3 Optical fiber: TIR, NA, types, attenuation */
u2_fiber(ctx,t,W,H,params){
  const n1 = Number(params?.n1 ?? 1.5);
  const n2 = Math.min(n1 - 0.02, Number(params?.n2 ?? 1.45));
  const na = Math.sqrt(Math.max(0.001, n1 * n1 - n2 * n2));
  const thetaA = (Math.asin(Math.min(1, na)) * 180) / Math.PI;
  const thetaC = (Math.asin(Math.min(1, n2 / n1)) * 180) / Math.PI;
  text(ctx,`OPTICAL FIBER — n₁=${n1.toFixed(2)}, n₂=${n2.toFixed(2)} | NA=${na.toFixed(3)}, θₐ=${thetaA.toFixed(1)}°, θc=${thetaC.toFixed(1)}°`,W/2,24,12.5,C.head,'center','bold');
  ctx.fillStyle='#bbdefb';ctx.fillRect(60,80,420,60);
  ctx.fillStyle='#0d47a1';ctx.fillRect(60,140,420,50);
  ctx.fillStyle='#bbdefb';ctx.fillRect(60,190,420,60);
  text(ctx,`cladding n₂ = ${n2.toFixed(2)}`,270,105,10.5,C.dark,'center','bold');
  text(ctx,`CORE n₁ = ${n1.toFixed(2)} > n₂`,270,165,11,C.paper,'center','bold');
  text(ctx,`cladding n₂ = ${n2.toFixed(2)}`,270,220,10.5,C.dark,'center','bold');
  ctx.strokeStyle=C.orange;ctx.lineWidth=2.5;
  const k=(t/2.5)%1;
  ctx.beginPath();ctx.moveTo(60,165);
  const bounceHalf=Math.max(28, 75 - Math.round((n1 - n2) * 260));
  for(let px=60,dir=1; px<480; px+=bounceHalf, dir*=-1){
    const nx=Math.min(480, px+bounceHalf);
    const ny=dir>0 ? 142 : 188;
    ctx.lineTo(nx, ny);
  }
  ctx.stroke();
  movingDot(ctx, 60, 165, 480, 165 + Math.sin(k * 12) * 18, t, C.gold, 4.5, 2.5);
  text(ctx,`rays bounce by TOTAL INTERNAL reflection: θ > θc = ${thetaC.toFixed(1)}°, sin θc = n₂/n₁`,270,266,9.8,C.dark,'center');
  rrect(ctx,520,50,440,110,8,C.gfill,C.green,1.5);
  text(ctx,'ACCEPTANCE ANGLE AND NA',740,68,11.5,C.green,'center','bold');
  text(ctx,`NA = √(${n1.toFixed(2)}² − ${n2.toFixed(2)}²) = ${na.toFixed(3)}`,740,92,12.5,C.dark,'center','bold');
  text(ctx,`θₐ = sin⁻¹(NA) = ${thetaA.toFixed(1)}° half-cone`,740,114,10.5,C.dark,'center','bold');
  text(ctx,'larger Δn = n₁ − n₂ raises NA & light gathering capacity',740,132,10,C.red,'center');
  text(ctx,'Physics Lab: measure NA by beam spot diameter',740,150,9.5,C.gray,'center');
  rrect(ctx,520,170,440,110,8,C.pfill,C.purple,1.5);
  text(ctx,'TYPES OF FIBER',740,188,11.5,C.purple,'center','bold');
  text(ctx,'single-mode: tiny core (≈9 µm), one path, longest links',740,210,10,C.dark,'center');
  text(ctx,'step-index multimode: sharp core step, modal dispersion',740,228,10,C.dark,'center');
  text(ctx,'graded-index multimode: n falls outward → paths nearly equal',740,246,10,C.dark,'center');
  text(ctx,'attenuation: absorption + scattering (Rayleigh) + bending',740,266,10,C.red,'center');
  band(ctx,W,300,'NA formula chain: sin θa = √(n₁² − n₂²); quote n₁, n₂ values then compute — the standard numerical',C.green);
  band(ctx,W,330,'Dispersion vs mode count: single-mode eliminates modal dispersion but needs laser sources and precise joints',C.stroke);
},

/* 2.4 Fiber applications and sensors */
u2_fiberapps(ctx,t,W,H){
  text(ctx,'FIBER IN THE FIELD \u2014 communication, medicine, defence, industry, sensors',W/2,24,13,C.head,'center','bold');
  const doms=[['COMMUNICATION','backbone + FTTH: THz bandwidth, low loss (\u22480.2 dB/km), no EMI, light weight, secure vs tapping',C.gfill,C.green],
              ['MEDICAL','endoscopy bundles deliver light and image inside the body; laser surgery fibres',C.panel,C.stroke],
              ['DEFENCE','periscopes, fibre-gyro guidance, secure links immune to jamming',C.ofill,C.orange],
              ['INDUSTRY','harsh-environment sensing: temperature, pressure, strain inside machines',C.pfill,C.purple]];
  doms.forEach((d,i)=>{ const x=40+(i%2)*480, y=48+Math.floor(i/2)*110;
    rrect(ctx,x,y,460,100,8,d[2],d[3],1.5);
    text(ctx,d[0],x+90,y+20,12,d[3],'center','bold');
    text(ctx,d[1].split(',').slice(0,2).join(','),x+90,y+44,9.5,C.dark,'center');
    text(ctx,d[1].split(',').slice(2).join(','),x+90,y+62,9.5,C.dark,'center');
    text(ctx,d[1].split(',')[0],x+90,y+80,9,C.gray,'center');
  });
  rrect(ctx,40,275,920,90,8,C.gfill,C.green,1.5);
  text(ctx,'FIBER-OPTIC SENSOR PRINCIPLE',500,293,11.5,C.green,'center','bold');
  text(ctx,'the measurand (temperature, pressure, strain) MODIFIES the light in the fiber \u2014 intensity, phase, wavelength or polarization',500,315,10.5,C.dark,'center');
  text(ctx,'e.g. bending loss senses pressure; Bragg wavelength shift senses strain; \u2192 read out at the detector',500,335,10.5,C.red,'center');
  text(ctx,'advantages over electronic sensors: no sparks (intrinsically safe), EMI-immune, works inside microwave ovens and reactors',500,352,9.5,C.gray,'center');
  const k=(t/4)%1; movingDot(ctx,80,375,920,375,t,C.orange,5,4);
  band(ctx,W,380,'Communication why-fiber in one breath: bandwidth, low loss, EMI immunity, security, lightness \u2014 five nouns, five marks',C.green);
},

/* 3.1 Gauss law, dielectrics and capacitors */
u3_gauss(ctx,t,W,H){
  text(ctx,'GAUSS\u2019S LAW, DIELECTRICS AND CAPACITORS',W/2,24,13,C.head,'center','bold');
  circ(ctx,170,140,60,null,C.stroke,2);
  ctx.setLineDash([4,3]); circ(ctx,170,140,90,null,C.purple,1.6); ctx.setLineDash([]);
  text(ctx,'+Q',170,140,13,C.red,'center','bold');
  drawArrow(ctx,170,50,170,80,C.purple,2,6); drawArrow(ctx,260,140,232,140,C.purple,2,6);
  text(ctx,'\u222e E\u00b7dA = Q/\u03b5\u2080',170,175,13,C.purple,'center','bold');
  text(ctx,'flux through ANY closed surface = enclosed charge / \u03b5\u2080',170,205,10,C.dark,'center','bold');
  text(ctx,'sphere: E = Q/4\u03c0\u03b5\u2080r\u00b2   sheet: E = \u03c3/2\u03b5\u2080',170,225,10.5,C.dark,'center');
  rrect(ctx,320,50,330,200,8,C.gfill,C.green,1.5);
  text(ctx,'DIELECTRIC INSIDE A CAPACITOR',485,68,11.5,C.green,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(380,110);ctx.lineTo(380,170);ctx.stroke();
  ctx.beginPath();ctx.moveTo(400,110);ctx.lineTo(400,170);ctx.stroke();
  drawArrow(ctx,405,140,470,140,C.purple,2,7);
  ctx.beginPath();ctx.moveTo(560,110);ctx.lineTo(560,170);ctx.stroke();
  text(ctx,'vacuum: C\u2080 = \u03b5\u2080A/d',480,100,10,C.dark,'center');
  text(ctx,'with dielectric: dipoles align against the field',485,192,10,C.dark,'center');
  text(ctx,'inside the dielectric E drops to E/\u03ba (relative permittivity)',485,210,10,C.dark,'center');
  text(ctx,'C = \u03ba C\u2080 = \u03ba\u03b5\u2080A/d \u2014 \u03ba multiplies capacitance',485,228,11,C.red,'center','bold');
  rrect(ctx,670,50,280,200,8,C.ofill,C.orange,1.5);
  text(ctx,'EXAM NUMBERS',810,68,11.5,C.red,'center','bold');
  text(ctx,'C = \u03ba\u03b5\u2080A/d',810,90,12,C.dark,'center','bold');
  text(ctx,'energy U = \u00bdCV\u00b2 = \u00bdQV',810,110,11,C.dark,'center');
  text(ctx,'energy density = \u00bd\u03b5\u2080\u03baE\u00b2',810,130,11,C.dark,'center');
  text(ctx,'series: 1/C = \u03a3 1/C\u1d62',810,150,10.5,C.dark,'center');
  text(ctx,'parallel: C = \u03a3 C\u1d62',810,168,10.5,C.dark,'center');
  text(ctx,'lab LE-6: measure \u03ba of a given',810,190,9.5,C.gray,'center');
  text(ctx,'dielectric material',810,204,9.5,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,390,140,556,140,t,C.purple,5,3);
  band(ctx,W,270,'Dielectric\u2019s two jobs: multiply C by \u03ba AND raise the breakdown voltage \u2014 state both, not just the formula',C.green);
  band(ctx,W,300,'Gauss symmetry picks the surface: sphere for a point charge, cylinder for a wire, slab for a sheet',C.stroke);
},

/* 3.2 Magnetic materials */
u3_magnetic(ctx,t,W,H){
  text(ctx,'MAGNETIC MATERIALS \u2014 dia, para, ferro by their response to an external field',W/2,24,13,C.head,'center','bold');
  const cls=[['DIAMAGNETIC','weakly OPPOSES the applied field; \u03c7 tiny negative; moves from strong to weak field','Cu, Bi, water, superconductors (perfect dia)',C.panel,C.stroke],
             ['PARAMAGNETIC','weakly ALIGNS with the field; \u03c7 small positive; aligns only while the field acts','Al, O\u2082, Pt',C.gfill,C.green],
             ['FERROMAGNETIC','strongly aligns via domains; \u03c7 large positive; retains magnetisation (hysteresis)','Fe, Co, Ni, Alnico magnets',C.ofill,C.orange]];
  cls.forEach((c2,i)=>{ const y=48+i*74;
    rrect(ctx,40,y,920,66,8,c2[3],c2[4],1.5);
    text(ctx,c2[0],180,y+18,12.5,c2[4],'center','bold');
    text(ctx,c2[1].split(';')[0],520,y+18,10,C.dark,'center');
    text(ctx,c2[1].split(';')[1],520,y+36,10,C.dark,'center');
    text(ctx,c2[2],830,y+18,9.5,C.gray,'center');
    text(ctx,'\u03c7 = M/H',180,y+42,10.5,c2[4],'center','bold');
  });
  rrect(ctx,40,275,450,100,8,C.pfill,C.purple,1.5);
  text(ctx,'DOMAIN PICTURE (ferro)',265,293,11.5,C.purple,'center','bold');
  text(ctx,'unmagnetised: domains point randomly \u2192 net zero',265,315,10,C.dark,'center');
  text(ctx,'field applied: domains align and GROW \u2192',265,333,10,C.dark,'center');
  text(ctx,'saturation; removal leaves remanence + hysteresis loop',265,351,10,C.red,'center');
  rrect(ctx,520,275,440,100,8,C.panel,C.stroke,1.5);
  text(ctx,'CLASSIFY FROM DATA (the exam skill)',740,293,11.5,C.head,'center','bold');
  text(ctx,'\u03c7 < 0 \u2192 dia   0 < \u03c7 \u226a 1 \u2192 para   \u03c7 \u226b 1 \u2192 ferro',740,315,11,C.dark,'center','bold');
  text(ctx,'relative permeability \u03bc\u1d63 = 1 + \u03c7; B = \u03bc\u2080\u03bc\u1d63 H',740,335,10.5,C.dark,'center');
  text(ctx,'curie temperature: above it ferro \u2192 para',740,353,10,C.red,'center');
  band(ctx,W,388,'One-liner: diamagnetic repels, paramagnetic weakly follows, ferromagnetic remembers \u2014 quote \u03c7 ranges as proof',C.green);
},

/* 3.3 Maxwell equations and Poynting vector */
u3_maxwell(ctx,t,W,H){
  text(ctx,'MAXWELL\u2019S EQUATIONS (integral form) and the POYNTING VECTOR',W/2,24,13,C.head,'center','bold');
  const eq=[['1','\u222e E\u00b7dA = Q/\u03b5\u2080','Gauss (electric): charges make E fields','flux out of a closed surface',C.stroke,C.panel],
            ['2','\u222e B\u00b7dA = 0','Gauss (magnetic): no magnetic monopoles','field lines never start or end',C.green,C.gfill],
            ['3','\u222e E\u00b7dl = \u2212d\u03a6B/dt','Faraday: changing B makes circulating E','generators, transformers',C.purple,C.pfill],
            ['4','\u222e B\u00b7dl = \u03bc\u2080(I + \u03b5\u2080 d\u03a6E/dt)','Amp\u00e8re-Maxwell: currents AND changing E make B','the displacement current fix',C.orange,C.ofill]];
  eq.forEach((e,i)=>{ const y=48+i*52;
    rrect(ctx,40,y,620,46,8,e[5],e[4],1.4);
    circ(ctx,70,y+23,14,e[4],C.paper,2); text(ctx,e[0],70,y+23,12,C.paper,'center','bold');
    text(ctx,e[1],230,y+16,12,C.dark,'center','bold');
    text(ctx,e[2],430,y+16,9.5,C.dark,'center');
    text(ctx,e[3],430,y+33,9,C.gray,'center');
  });
  rrect(ctx,680,48,280,208,8,C.panel,C.stroke,1.5);
  text(ctx,'WHAT MAXWELL UNLOCKED',820,66,11.5,C.head,'center','bold');
  text(ctx,'changing E \u2194 changing B regenerate',820,88,10,C.dark,'center');
  text(ctx,'each other \u2192 self-sustaining EM wave',820,106,10,C.dark,'center');
  text(ctx,'speed c = 1/\u221a(\u03bc\u2080\u03b5\u2080) \u2248 3\u00d710\u2078 m/s',820,126,11,C.red,'center','bold');
  text(ctx,'= the measured speed of LIGHT',820,146,10.5,C.red,'center','bold');
  text(ctx,'E \u22a5 B \u22a5 direction of travel',820,166,10,C.dark,'center');
  text(ctx,'(transverse, in phase)',820,182,9.5,C.gray,'center');
  text(ctx,'displacement current \u03b5\u2080 d\u03a6E/dt',820,204,10,C.dark,'center');
  text(ctx,'fixed Ampere\u2019s law for capacitors',820,222,9.5,C.gray,'center');
  rrect(ctx,40,270,920,90,8,C.ofill,C.orange,1.5);
  text(ctx,'POYNTING THEOREM \u2014 energy flows in the fields',500,288,11.5,C.red,'center','bold');
  text(ctx,'S = (1/\u00bc\u2080) E \u00d7 B  (units W/m\u00b2) \u2014 direction of energy transport per unit area',500,312,11.5,C.dark,'center','bold');
  text(ctx,'for a plane wave: |S| = E\u2080B\u2080/2\u03bc\u2080 averaged; intensity = average S \u2014 E and B carry equal halves of the energy',500,334,10,C.dark,'center');
  const k=(t/3)%1; movingDot(ctx,60,352,940,352,t,C.orange,5,3);
  band(ctx,W,372,'Physical significance in one line per equation: charges make E; no monopoles; \u2202B makes E curl; \u2202E (plus I) makes B curl',C.green);
},

/* 4.1 De Broglie hypothesis and uncertainty principle */
u4_debroglie(ctx,t,W,H){
  text(ctx,'DE BROGLIE\u2019S WAVE-PARTICLE DUALITY and HEISENBERG\u2019S UNCERTAINTY',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,440,120,8,C.gfill,C.green,1.5);
  text(ctx,'DE BROGLIE: every moving particle has a wave',270,66,11.5,C.green,'center','bold');
  text(ctx,'\u03bb = h / p = h / mv',270,92,14,C.dark,'center','bold');
  text(ctx,'dual nature: light proved particle-like (photoelectric),',270,114,10,C.dark,'center');
  text(ctx,'so matter should prove wave-like (electron diffraction, Davisson-Germer)',270,132,10,C.dark,'center');
  text(ctx,'faster or heavier \u2192 shorter \u03bb (wave hides for macroscopic bodies)',270,152,10,C.red,'center');
  rrect(ctx,510,48,440,120,8,C.pfill,C.purple,1.5);
  text(ctx,'HEISENBERG UNCERTAINTY PRINCIPLE',730,66,11.5,C.purple,'center','bold');
  text(ctx,'\u0394x \u00b7 \u0394p \u2265 h/4\u03c0',730,92,14,C.dark,'center','bold');
  text(ctx,'also \u0394E\u00b7\u0394t \u2265 h/4\u03c0 \u2014 conjugate pairs only',730,114,10,C.dark,'center');
  text(ctx,'NOT instrument error: a design feature of nature',730,132,10,C.red,'center','bold');
  text(ctx,'sharp position \u2192 unknowable momentum, and vice versa',730,150,10,C.dark,'center');
  rrect(ctx,50,180,900,90,8,C.ofill,C.orange,1.5);
  text(ctx,'WHY ELECTRONS NEED QUANTUM TREATMENT (the electron-in-atom size argument)',500,198,11.5,C.red,'center','bold');
  text(ctx,'electron in a 0.1 nm atom: compute \u03bb = h/mv \u2192 comparable to the atom size \u2192 wave behaviour dominates \u2192 classical orbits fail',500,220,10.5,C.dark,'center');
  text(ctx,'a cricket ball at 30 m/s: \u03bb \u2248 10\u207b\u00b3\u2074 m \u2192 10\u00b2\u2074 times smaller than the ball \u2192 classical physics fine',500,240,10.5,C.dark,'center');
  text(ctx,'uncertainty kills the Bohr orbit: exact x AND p together impossible \u2192 replace orbits with probability clouds',500,258,10.5,C.dark,'center');
  const k=(t/3)%1; movingDot(ctx,70,285,930,285,t,C.orange,5,3);
  band(ctx,W,285,'Numericals to drill: \u03bb of an accelerated electron (eV = p\u00b2/2m), and \u0394x\u00b7\u0394p comparisons \u2014 quote h = 6.63\u00d710\u207b\u00b3\u2074 Js',C.green);
  band(ctx,W,315,'Need for QM (TSO 4a): classical physics fails for microscopic systems \u2014 photoelectric effect, spectra, stability of atoms',C.stroke);
},

/* 4.2 Wave function and Schrodinger equations */
u4_schrodinger(ctx,t,W,H){
  text(ctx,'THE WAVE FUNCTION \u03c8 and SCHR\u00d6DINGER\u2019S EQUATIONS',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,450,140,8,C.panel,C.stroke,1.5);
  text(ctx,'WHAT \u03c8 MEANS',275,66,11.5,C.head,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2.5;
  ctx.beginPath();
  for(let i=0;i<=380;i++){ const y=130-30*Math.sin(i/63*2*Math.PI)*Math.exp(-i/300); if(i===0)ctx.moveTo(70+i,y); else ctx.lineTo(70+i,y); }
  ctx.stroke();
  text(ctx,'|\u03c8|\u00b2 dx = probability of finding the particle in dx',275,180,10.5,C.red,'center','bold');
  text(ctx,'normalisation: \u222b|\u03c8|\u00b2 dx = 1 (the particle exists somewhere)',275,158,10,C.dark,'center');
  text(ctx,'\u03c8 must be single-valued, finite, continuous, \u2192 0 at \u00b1\u221e',275,175,10,C.dark,'center');
  text(ctx,'\u03c8 itself is complex \u2014 only |\u03c8|\u00b2 is physical',275,192,10,C.gray,'center');
  rrect(ctx,520,48,440,140,8,C.gfill,C.green,1.5);
  text(ctx,'THE TWO EQUATIONS',740,66,11.5,C.green,'center','bold');
  text(ctx,'time-DEPENDENT:',740,90,10.5,C.dark,'center');
  text(ctx,'i\u0127 \u2202\u03c8/\u2202t = \u2212(\u0127\u00b2/2m)\u2202\u00b2\u03c8/\u2202x\u00b2 + V\u03c8',740,110,11,C.dark,'center','bold');
  text(ctx,'(full evolution of any quantum system)',740,128,9.5,C.gray,'center');
  text(ctx,'time-INDEPENDENT (stationary states):',740,148,10.5,C.dark,'center');
  text(ctx,'\u2212(\u0127\u00b2/2m)d\u00b2\u03c8/dx\u00b2 + V\u03c8 = E\u03c8',740,168,11,C.purple,'center','bold');
  rrect(ctx,50,200,900,80,8,C.pfill,C.purple,1.5);
  text(ctx,'HOW THE EQUATION IS SOLVED (the recipe examiners want to see)',500,218,11.5,C.purple,'center','bold');
  text(ctx,'write V(x) for the problem \u2192 solve in each region \u2192 apply boundary conditions (continuity of \u03c8 and d\u03c8/dx) \u2192 energy QUANTISATION falls out',500,240,10.5,C.dark,'center');
  text(ctx,'eigenvalues E = allowed energies; eigenfunctions \u03c8\u2099 = allowed standing waves \u2014 like a guitar string, but for probability',500,260,10,C.red,'center');
  const k=(t/3)%1;
  ctx.strokeStyle=C.orange;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(70,130);ctx.lineTo(70+430*k,130);ctx.stroke();
  band(ctx,W,295,'\u0127 = h/2\u03c0 = 1.055\u00d710\u207b\u00b3\u2074 Js \u2014 write the constant once and reuse; quote both equations before solving',C.green);
  band(ctx,W,325,'Boundary conditions, not boundary wishes: \u03c8 continuous everywhere, d\u03c8/dx continuous where V is finite',C.stroke);
},

/* 4.3 Particle in a box */
u4_particlebox(ctx,t,W,H,params){
  const activeN = Math.min(4, Math.max(1, Math.round(Number(params?.n ?? 2))));
  const eRatio = activeN * activeN;
  text(ctx,`PARTICLE IN A 1-D INFINITE WELL — Active state n=${activeN}, E${activeN}=${eRatio}E₁, ${activeN-1} interior nodes`,W/2,24,12.5,C.head,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(80,300);ctx.lineTo(80,78);ctx.stroke();
  ctx.beginPath();ctx.moveTo(440,300);ctx.lineTo(440,78);ctx.stroke();
  ctx.beginPath();ctx.moveTo(80,300);ctx.lineTo(440,300);ctx.stroke();
  text(ctx,'V = ∞ walls',80,68,10,C.red,'center','bold');
  text(ctx,'V = 0 inside (0 < x < L)',260,68,10,C.dark,'center');
  const cols=[C.stroke,C.green,C.purple,C.orange];
  for(let n=1;n<=4;n++){
    const isAct=n===activeN;
    ctx.strokeStyle=cols[n-1];ctx.lineWidth=isAct?3:1.4;
    ctx.beginPath();
    const baseLine=300-n*44;
    for(let i=0;i<=360;i++){ const x=80+360*i/360; const y=baseLine-(isAct?26:16)*Math.sin(n*Math.PI*i/360); if(i===0)ctx.moveTo(x,y); else ctx.lineTo(x,y); }
    ctx.stroke();
    text(ctx,`n=${n}`,466,baseLine,10,cols[n-1],'center',isAct?'bold':'normal');
  }
  const phase=(t/2)%1;
  const activeBase=300-activeN*44;
  circ(ctx,80+360*phase,activeBase-26*Math.sin(activeN*Math.PI*phase),5.5,C.orange,C.red,2);
  rrect(ctx,520,56,440,124,8,C.gfill,C.green,1.5);
  text(ctx,`SELECTED STATE n=${activeN} (${(0.376*eRatio).toFixed(2)} eV in 1 nm well)`,740,74,11,C.green,'center','bold');
  text(ctx,'ψₙ(x) = √(2/L) sin(nπx/L)',740,98,12.5,C.dark,'center','bold');
  text(ctx,`Eₙ = n²h²/8mL²  ⇒  E${activeN} = ${eRatio}·E₁`,740,120,12.5,C.purple,'center','bold');
  text(ctx,'energies scale as 1, 4, 9, 16 — NOT equally spaced',740,142,10,C.dark,'center');
  text(ctx,`interior nodes = n − 1 = ${activeN-1}; ψ(0) = ψ(L) = 0`,740,162,10,C.red,'center');
  rrect(ctx,520,190,440,100,8,C.ofill,C.orange,1.5);
  text(ctx,'WHY QUANTISATION APPEARS',740,208,11.5,C.red,'center','bold');
  text(ctx,'the wave must have ZERO amplitude at both walls → only standing',740,230,10,C.dark,'center');
  text(ctx,'waves with a whole number of half-wavelengths survive',740,248,10,C.dark,'center');
  text(ctx,'L↑ or m↑ → spacing ↓ → classical continuum recovered',740,268,10,C.gray,'center');
  band(ctx,W,312,'Ground-state energy exists (n=1, E₁ = h²/8mL²) — confined particle can never be at rest (uncertainty principle)',C.green);
  band(ctx,W,342,'Doubling box width L quarters Eₙ; 1 nm electron E₁ ≈ 0.376 eV',C.stroke);
},

/* 4.4 Tunneling */
u4_tunneling(ctx,t,W,H){
  text(ctx,'QUANTUM TUNNELING \u2014 crossing a barrier taller than the particle\u2019s energy',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(40,230);ctx.lineTo(400,230);ctx.stroke();
  ctx.fillStyle=C.amber;ctx.fillRect(180,110,90,120);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=3;
  ctx.beginPath();
  for(let i=0;i<=130;i++){ const y=230-50*Math.sin(i/21*2*Math.PI)*Math.exp(-((400-180-90-i)/130)); if(180+i<180+90){ctx.setLineDash([3,3]);} else ctx.setLineDash([]);
    if(i===0)ctx.moveTo(180+i,y); else ctx.lineTo(180+i,y); }
  ctx.stroke();ctx.setLineDash([]);
  text(ctx,'E < V\u2080 barrier',225,100,10.5,C.red,'center','bold');
  text(ctx,'incoming \u03c8',100,180,10,C.stroke,'center');
  text(ctx,'inside: \u03c8 decays e^(\u2212kx)',225,150,9.5,C.dark,'center');
  text(ctx,'transmitted!',330,150,10.5,C.green,'center','bold');
  text(ctx,'T \u2248 e^(\u22122kL), k = \u221a(2m(V\u2080\u2212E))/\u0127',225,260,12.5,C.purple,'center','bold');
  text(ctx,'thinner or lower barrier \u2192 exponentially more transmission',225,280,10,C.dark,'center');
  rrect(ctx,460,50,500,130,8,C.gfill,C.green,1.5);
  text(ctx,'WHY IT IS POSSIBLE (\u03c8 never hits zero at a finite wall)',710,68,11.5,C.green,'center','bold');
  text(ctx,'\u03c8 is continuous \u2192 it cannot drop to zero AT the barrier edge,',710,90,10,C.dark,'center');
  text(ctx,'so a decaying tail penetrates the classically forbidden region;',710,108,10,C.dark,'center');
  text(ctx,'if the barrier is thin, the tail survives to the far side and regrows \u2014 transmission',710,126,10,C.red,'center');
  text(ctx,'classical answer: E < V\u2080 \u21d2 T = 0 always; quantum answer: T > 0, decaying exponentially',710,148,10,C.dark,'center');
  rrect(ctx,460,190,500,110,8,C.ofill,C.orange,1.5);
  text(ctx,'WHERE IT SHOWS UP (quote two)',710,208,11.5,C.red,'center','bold');
  text(ctx,'\u03b1-decay of nuclei \u2022 scanning tunnelling microscope (STM)',710,230,10.5,C.dark,'center');
  text(ctx,'tunnel diodes \u2022 flash memory and Josephson junctions',710,248,10.5,C.dark,'center');
  text(ctx,'fusion in stars tunnels through the Coulomb barrier',710,266,10.5,C.dark,'center');
  text(ctx,'TSO 4f wording: particles PENETRATE classically forbidden barriers',710,286,10,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,60,230,380,230,t,C.purple,5,3);
  band(ctx,W,315,'Answer skeleton: state E < V\u2080 \u2192 decay inside \u2192 finite tail \u2192 T \u2248 e^(\u22122kL) \u2192 two applications',C.green);
},
/* 5.1 Band structures and carrier transport */
u5_bands(ctx,t,W,H){
  text(ctx,'BAND STRUCTURE (metal / semiconductor / insulator) and CARRIER TRANSPORT',W/2,24,13,C.head,'center','bold');
  const bands=[['METAL','band partially filled or overlapping \u2192 electrons free \u2192 conducts always',C.stroke],
               ['SEMICONDUCTOR','small gap Eg \u2248 1 eV \u2192 thermal excitation crosses \u2192 conducts moderately',C.orange],
               ['INSULATOR','huge gap Eg > 3 eV \u2192 almost no excitation \u2192 does not conduct',C.red]];
  bands.forEach((b,i)=>{ const y=48+i*66;
    rrect(ctx,40,y,500,58,8,i%2?C.ofill:C.panel,b[2],1.5);
    text(ctx,b[0],150,y+18,12,b[2],'center','bold');
    text(ctx,b[1].split('\u2192')[0],350,y+16,10,C.dark,'center');
    text(ctx,'\u2192'+b[1].split('\u2192')[1],350,y+34,10,C.dark,'center');
    const g0=y+34;
    ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
    ctx.strokeRect(60,g0-14,80,10); ctx.strokeRect(60,g0-2,80,10);
    if(i===0){ ctx.fillStyle=C.stroke;ctx.fillRect(60,g0-14,80,14); ctx.fillStyle=C.paper;ctx.fillRect(60,g0-14,80,4);}
    if(i===1){ ctx.fillStyle=C.gray;ctx.fillRect(60,g0-2,70,10); ctx.fillStyle=C.amber;ctx.fillRect(60,g0-14,14,10);}
    if(i===2){ ctx.fillStyle=C.gray;ctx.fillRect(60,g0-2,78,10);}
    if(i>0) text(ctx,'Eg',150,g0-10,10,C.amber,'center','bold');
  });
  rrect(ctx,560,48,400,150,8,C.gfill,C.green,1.5);
  text(ctx,'DRIFT AND DIFFUSION CURRENT',760,66,11.5,C.green,'center','bold');
  drawArrow(ctx,600,110,780,110,C.purple,2.5,8);
  text(ctx,'DRIFT: carriers move under an applied E field',760,94,10,C.dark,'center');
  text(ctx,'J_drift = \u03c3E = q n \u03bc E (\u03bc = mobility)',760,130,11,C.dark,'center','bold');
  drawArrow(ctx,600,165,780,165,C.orange,2.5,8);
  text(ctx,'DIFFUSION: carriers move from \u2197c to \u2198c concentration',760,150,10,C.dark,'center');
  text(ctx,'J_diff = \u2212q D dn/dx',760,182,11,C.dark,'center','bold');
  rrect(ctx,560,205,400,90,8,C.pfill,C.purple,1.5);
  text(ctx,'FERMI LEVEL AND DOPING',760,223,11.5,C.purple,'center','bold');
  text(ctx,'Fermi level = energy with 50% occupancy probability',760,245,10,C.dark,'center');
  text(ctx,'N-type: EF shifts UP toward the conduction band',760,263,10,C.dark,'center');
  text(ctx,'P-type: EF shifts DOWN toward the valence band',760,281,10,C.red,'center');
  band(ctx,W,305,'Why Si not wood: wood has a colossal Eg; Si\u2019s \u22481 eV gap lets thermal energy create a controllable carrier population',C.green);
  band(ctx,W,335,'Intrinsic vs extrinsic: pure Si has few pairs; doping sets the majority carrier and shifts EF \u2014 quote both shifts',C.stroke);
},

/* 5.2 Photodiode, LED, Hall effect */
u5_hall(ctx,t,W,H){
  text(ctx,'PHOTODIODE and LED + THE HALL EFFECT (carrier type and density)',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,290,120,8,C.panel,C.stroke,1.5);
  text(ctx,'LED vs PHOTODIODE',195,66,11.5,C.head,'center','bold');
  text(ctx,'LED: forward-biased junction \u2192',195,88,10,C.dark,'center');
  text(ctx,'recombination EMITS light',195,104,10,C.dark,'center');
  text(ctx,'photodiode: REVERSE-biased \u2192',195,122,10,C.dark,'center');
  text(ctx,'incoming light creates carriers \u2192 current',195,138,10,C.dark,'center');
  text(ctx,'one device, two directions of conversion',195,156,9.5,C.gray,'center');
  rrect(ctx,360,48,260,120,8,C.ofill,C.orange,1.5);
  text(ctx,'HALL EFFECT SETUP',490,66,11.5,C.red,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.strokeRect(420,90,140,50);
  drawArrow(ctx,390,115,420,115,C.purple,2,6);
  drawArrow(ctx,490,150,490,175,C.green,2,6);
  text(ctx,'I \u2192',410,108,10.5,C.purple,'center','bold');
  text(ctx,'B into page (\u2297)',490,190,10.5,C.dark,'center','bold');
  circ(ctx,475,105,5,C.amber,C.red,2); circ(ctx,505,105,5,C.amber,C.red,2);
  text(ctx,'charges deflect to one edge \u2192 Hall voltage V_H',490,152,9.5,C.dark,'center');
  rrect(ctx,640,48,310,120,8,C.gfill,C.green,1.5);
  text(ctx,'WHAT HALL GIVES YOU',795,66,11.5,C.green,'center','bold');
  text(ctx,'V_H = R_H \u00b7 I\u00b7B / t',795,88,12.5,C.dark,'center','bold');
  text(ctx,'sign of V_H \u2192 carrier TYPE:',795,108,10,C.dark,'center');
  text(ctx,'top edge negative \u2192 N-type; positive \u2192 P-type',795,126,10,C.red,'center');
  text(ctx,'R_H = 1/(nq) \u2192 carrier DENSITY n',795,146,10,C.dark,'center');
  text(ctx,'plus mobility \u03bc = \u03c3R_H',795,162,10,C.gray,'center');
  rrect(ctx,50,180,900,90,8,C.pfill,C.purple,1.5);
  text(ctx,'LAB LINKS (LE-10, LE-11)',500,198,11.5,C.purple,'center','bold');
  text(ctx,'Hall experiment: measure V_H for both polarities of B and I \u2192 sign gives the carrier type, slope gives R_H \u2192 n',500,220,10.5,C.dark,'center');
  text(ctx,'Four-probe / band-gap experiment: resistivity vs temperature of a semiconductor \u2192 plot \u2192 energy gap Eg from the slope',500,240,10.5,C.dark,'center');
  text(ctx,'why four probes: separate the current injection contacts from the voltage sensing contacts \u2192 contact resistance excluded',500,258,10,C.red,'center');
  const k=(t/3)%1; movingDot(ctx,390,115,560,115,t,C.purple,5,3);
  band(ctx,W,285,'Hall one-liner: a magnetic field pushes drifting charges sideways; the resulting transverse voltage identifies type, density and mobility',C.green);
},

/* 5.3 Solar cell */
u5_solar(ctx,t,W,H){
  text(ctx,'THE SOLAR CELL \u2014 photovoltaic conversion and its I-V characteristics',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,450,130,8,C.gfill,C.green,1.5);
  text(ctx,'HOW SUNLIGHT BECOMES CURRENT',275,66,11.5,C.green,'center','bold');
  text(ctx,'1. photon with h\u03bd > Eg absorbed in the junction',275,90,10,C.dark,'center');
  text(ctx,'2. electron-hole pair created',275,108,10,C.dark,'center');
  text(ctx,'3. built-in junction field SEPARATES the pair',275,126,10,C.dark,'center');
  text(ctx,'4. carriers swept out \u2192 current through the load',275,144,10,C.red,'center','bold');
  text(ctx,'no external bias needed \u2014 the junction IS the generator',275,162,10,C.gray,'center');
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(540,120);ctx.lineTo(950,120);ctx.stroke();
  ctx.beginPath();ctx.moveTo(560,50);ctx.lineTo(560,260);ctx.stroke();
  ctx.strokeStyle=C.purple;ctx.lineWidth=3;
  ctx.beginPath();
  for(let v=0;v<=360;v++){ const vv=v*0.35; const i=Math.max(0,4*(1-Math.exp((vv-4.2)*1.6))); const y=120-24*i;
    if(v===0)ctx.moveTo(560+v,y); else ctx.lineTo(560+v,y); }
  ctx.stroke();
  circ(ctx,560+330,120-24*0.35,5,C.orange,C.red,2);
  circ(ctx,560+245,120-24*3.4,5,C.green,'#1b5e20',2);
  text(ctx,'I',550,60,11,C.dark,'center','bold');
  text(ctx,'V',940,135,11,C.dark,'center','bold');
  text(ctx,'Voc (open-circuit)',790,160,9.5,C.orange,'center','bold');
  text(ctx,'Isc (short-circuit)',700,65,9.5,C.green,'center','bold');
  text(ctx,'maximum power point (MPP)',700,230,10.5,C.red,'center','bold');
  rrect(ctx,50,190,450,110,8,C.ofill,C.orange,1.5);
  text(ctx,'CHARACTERISTIC POINTS',275,208,11.5,C.red,'center','bold');
  text(ctx,'Voc: open circuit, I = 0 (the cell\u2019s voltage ceiling)',275,230,10,C.dark,'center');
  text(ctx,'Isc: short circuit, V = 0 (proportional to sunlight)',275,248,10,C.dark,'center');
  text(ctx,'FF = (Vmp\u00b7Imp)/(Voc\u00b7Isc) \u2014 fill factor, ideally \u2192 1',275,266,10,C.dark,'center');
  text(ctx,'efficiency = P_out/P_in (sunlight \u2248 1000 W/m\u00b2)',275,284,10,C.red,'center');
  band(ctx,W,310,'Renewability answer: no fuel, no emission, no moving parts \u2014 limited by Eg (\u22481.1 eV for Si) and intensity; quote FF',C.green);
  band(ctx,W,340,'The cell runs in the FOURTH quadrant of its own diode curve: it sources power while light shines',C.stroke);
},

/* 5.4 Nanoscale properties and classification */
u5_nano(ctx,t,W,H){
  text(ctx,'NANOSCALE \u2014 why size changes everything and how materials are classified',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,48,460,130,8,C.panel,C.stroke,1.5);
  text(ctx,'WHY THE NANOSCALE IS SPECIAL (1-100 nm)',270,66,11.5,C.head,'center','bold');
  text(ctx,'\u2022 surface-to-volume ratio explodes \u2192 chemistry speeds up',270,88,10,C.dark,'center');
  text(ctx,'\u2022 quantum confinement \u2192 effective band gap GROWS as size shrinks',270,106,10,C.red,'center');
  text(ctx,'\u2022 optical: gold turns ruby-red; absorption edge shifts (lab LE-12)',270,124,10,C.dark,'center');
  text(ctx,'\u2022 mechanical: stronger; electrical: conductance quantised',270,142,10,C.dark,'center');
  text(ctx,'bulk properties stop being size-independent \u2014 that IS nanoscience',270,162,10,C.gray,'center');
  const cls=[['0D','quantum dots: confined in ALL 3 directions \u2192 atom-like discrete levels',C.pfill,C.purple],
             ['1D','nanowires, nanotubes: confined in 2 \u2192 transport along the axis',C.gfill,C.green],
             ['2D','thin films, graphene: confined in 1 \u2192 sheet transport',C.ofill,C.orange],
             ['3D','bulk: no confinement \u2192 continuous bands',C.panel,C.stroke]];
  cls.forEach((c2,i)=>{ const y=48+i*46;
    rrect(ctx,520,y,440,40,8,c2[2],c2[3],1.5);
    text(ctx,c2[0],565,y+20,13,c2[3],'center','bold');
    text(ctx,c2[1].split(':')[0],790,y+14,10,C.dark,'center');
    text(ctx,c2[1].split(':')[1],790,y+28,9.5,C.dark,'center');
  });
  rrect(ctx,40,190,460,110,8,C.ofill,C.orange,1.5);
  text(ctx,'CONFINEMENT \u2192 BAND GAP (the key curve)',270,208,11.5,C.red,'center','bold');
  text(ctx,'particle-in-a-box logic from Unit 4:',270,230,10,C.dark,'center');
  text(ctx,'smaller box \u2192 larger E\u2081 = h\u00b2/8mL\u00b2 \u2192 larger effective gap',270,248,10.5,C.dark,'center');
  text(ctx,'\u2192 absorption/blue photoluminescence shifts to shorter \u03bb',270,266,10.5,C.red,'center');
  text(ctx,'same material, different SIZE, different colour',270,284,10.5,C.purple,'center','bold');
  const k=(t/3)%1;
  circ(ctx,120,150,26,C.amber,C.red,2); circ(ctx,200,150,16,C.orange,C.red,2); circ(ctx,265,150,9,C.red,null);
  text(ctx,'big \u2192 small: gap \u2191',200,190,10,C.dark,'center');
  band(ctx,W,315,'TSO 5e wording: unique properties = large surface-to-volume ratio + changed band gap + altered optical/electrical/mechanical behaviour',C.green);
  band(ctx,W,345,'Classification sentence: 0D dot (all three confined), 1D wire (two), 2D film (one), 3D bulk (none) \u2014 count the unconfined axes',C.stroke);
},
}; /* end ANIMS */

/* ================= topic metadata ================= */
  const wrapped = {};
  for (const [key, fn] of Object.entries(RAW_ANIMS)) {
    wrapped[key] = (ctx, t, W, H) => {
      C = getPalette();
      fn(ctx, t, W, H);
    };
  }
  return wrapped;
}
