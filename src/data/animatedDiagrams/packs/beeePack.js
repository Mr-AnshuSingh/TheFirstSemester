/* eslint-disable no-unused-vars */
import { rrect, text, drawArrow, pulse, dashLine, sineWave, movingDot, circ } from '../palette';

export function buildAnims(getPalette) {
  let C = getPalette();
function band(ctx,W,y,label,color){
  const bw=Math.min(W-48,Math.max(560,label.length*7.8+64));
  rrect(ctx,(W-bw)/2,y,bw,30,8,color==='green'?C.gfill:C.panel,color,1.5);
  text(ctx,label,W/2,y+15,11,color,'center','bold');
}
function resSym(ctx,x,y,label,color){
  ctx.strokeStyle=color||C.dark; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(x-24,y); ctx.lineTo(x-14,y); ctx.lineTo(x-12,y-8); ctx.lineTo(x-8,y+8);
  ctx.lineTo(x-4,y-8); ctx.lineTo(x,y+8); ctx.lineTo(x+4,y-8); ctx.lineTo(x+8,y+8); ctx.lineTo(x+12,y-8);
  ctx.lineTo(x+14,y); ctx.lineTo(x+24,y); ctx.stroke();
  if(label) text(ctx,label,x,y-16,10.5,color||C.dark,'center','bold');
}
function battSym(ctx,x,y,label){
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(x-10,y-12);ctx.lineTo(x-10,y+12);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x,y-8);ctx.lineTo(x,y+8);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+10,y-12);ctx.lineTo(x+10,y+12);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+20,y-8);ctx.lineTo(x+20,y+8);ctx.stroke();
  if(label) text(ctx,label,x+5,y-22,10.5,C.dark,'center','bold');
}
function indSym(ctx,x,y,label){
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.beginPath(); ctx.arc(x-16,y,7,Math.PI,2*Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(x-2,y,7,Math.PI,2*Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(x+12,y,7,Math.PI,2*Math.PI); ctx.stroke();
  if(label) text(ctx,label,x,y-16,10.5,C.dark,'center','bold');
}
function capSym(ctx,x,y,label){
  ctx.strokeStyle=C.dark;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(x-4,y-12);ctx.lineTo(x-4,y+12);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+4,y-12);ctx.lineTo(x+4,y+12);ctx.stroke();
  if(label) text(ctx,label,x,y-20,10.5,C.dark,'center','bold');
}

const RAW_ANIMS = {

/* 1.1 Circuit elements and classification */
u1_elements(ctx,t,W,H){
  text(ctx,'CIRCUIT ELEMENTS and their CLASSIFICATION',W/2,24,13,C.head,'center','bold');
  battSym(ctx,160,90,'V (source)'); resSym(ctx,320,90,'R'); indSym(ctx,470,90,'L'); capSym(ctx,610,90,'C');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.beginPath();
  ctx.moveTo(136,90);ctx.lineTo(136,122);ctx.lineTo(660,122);ctx.lineTo(660,90);ctx.lineTo(614,90);
  ctx.moveTo(180,90);ctx.lineTo(296,90);ctx.moveTo(344,90);ctx.lineTo(446,90);ctx.moveTo(494,90);ctx.lineTo(606,90);
  ctx.stroke();
  movingDot(ctx,180,90,606,90,t,C.orange,4.5,3);
  rrect(ctx,695,52,250,82,8,C.ofill,C.orange,1.4);
  text(ctx,'ENERGY FLOW RULE',820,72,11,C.red,'center','bold');
  text(ctx,'active: delivers net power (V, I)',820,92,10,C.red,'center','bold');
  text(ctx,'passive: consumes / stores (R, L, C)',820,112,10,C.green,'center','bold');
  const rows=[['R \u2014 Resistor','v = iR \u2022 dissipates energy as heat','ohmic, linear, bilateral',C.stroke,C.panel],
              ['L \u2014 Inductor','v = L di/dt \u2022 stores energy in magnetic field','opposes CHANGE of current',C.purple,C.pfill],
              ['C \u2014 Capacitor','i = C dv/dt \u2022 stores energy in electric field','opposes CHANGE of voltage',C.green,C.gfill]];
  rows.forEach((r,i)=>{ const y=170+i*52;
    rrect(ctx,60,y,880,46,8,r[4],r[3],1.5);
    text(ctx,r[0],200,y+16,11.5,r[3],'center','bold');
    text(ctx,r[1],500,y+16,10.5,C.dark,'center');
    text(ctx,r[2],820,y+16,10.5,C.gray,'center');
  });
  const kinds=[['LINEAR / NONLINEAR','v-i straight line vs curved (diode)','KVL/KCL hold for both'],
               ['UNILATERAL / BILATERAL','current flows one way vs both ways (diode vs R)','polarity matters or not'],
               ['LUMPED / DISTRIBUTED','parameters concentrated vs spread along line','all semester-1 networks are lumped']];
  kinds.forEach((k2,i)=>{ const x=60+i*297;
    rrect(ctx,x,330,280,56,8,i%2?C.ofill:C.panel,i%2?C.orange:C.stroke,1.4);
    text(ctx,k2[0],x+140,346,10.5,i%2?C.orange:C.head,'center','bold');
    text(ctx,k2[1].split(' vs ')[0]+' \u2022 '+k2[1].split(' vs ')[1].split(' (')[0],x+140,364,9,C.dark,'center');
    text(ctx,k2[2],x+140,378,8.5,C.gray,'center');
  });
  band(ctx,W,396,'Exam line: R, L, C are passive and bilateral; sources (V/I) are active; a diode is nonlinear and unilateral',C.green);
},

/* 1.2 Ohm's law and Kirchhoff's laws */
u1_kcl(ctx,t,W,H,p={}){
  const vs = Number(p.vs ?? 12);
  const current = (vs / 12).toFixed(2);
  const v1 = (2 * vs / 12).toFixed(1);
  const v2 = (4 * vs / 12).toFixed(1);
  const v3 = (6 * vs / 12).toFixed(1);
  text(ctx,'OHM\u2019S LAW, KCL AND KVL \u2014 live circuit check',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,280,120,8,C.ofill,C.orange,1.5);
  text(ctx,'OHM\u2019S LAW',190,66,12,C.red,'center','bold');
  text(ctx,'V = I R',190,90,14,C.dark,'center','bold');
  text(ctx,'at constant temperature, current',190,110,9.5,C.dark,'center');
  text(ctx,'\u221d voltage across the resistor',190,126,9.5,C.dark,'center');
  text(ctx,'limits: linearity + fixed temperature',190,148,9,C.gray,'center');
  rrect(ctx,350,48,280,120,8,C.gfill,C.green,1.5);
  text(ctx,'KCL (current law)',490,66,12,C.green,'center','bold');
  text(ctx,'\u03a3 I entering a node = \u03a3 I leaving',490,90,11,C.dark,'center','bold');
  text(ctx,'charge cannot pile up at a node',490,110,9.5,C.dark,'center');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  [[420,160],[490,150],[560,160]].forEach(p2=>{ctx.beginPath();ctx.moveTo(p2[0],p2[1]);ctx.lineTo(490,120);ctx.stroke();});
  circ(ctx,490,120,5,C.red,null);
  text(ctx,'i1 + i2 = i3 + i4',490,138,10,C.green,'center','bold');
  rrect(ctx,650,48,300,120,8,C.pfill,C.purple,1.5);
  text(ctx,'KVL (voltage law)',800,66,12,C.purple,'center','bold');
  text(ctx,'\u03a3 V around any closed loop = 0',800,90,11,C.dark,'center','bold');
  text(ctx,'energy is conserved round the loop',800,110,9.5,C.dark,'center');
  text(ctx,'sign rule: drop in direction of travel',800,128,9.5,C.dark,'center');
  text(ctx,'= +, rise = \u2212 (or vice versa \u2014 be consistent)',800,146,9,C.gray,'center');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.strokeRect(70,190,300,120);
  battSym(ctx,220,190,`${vs} V`); resSym(ctx,110,250,'R1=2\u03a9'); resSym(ctx,220,250,'R2=4\u03a9'); resSym(ctx,330,250,'R3=6\u03a9');
  ctx.beginPath();ctx.moveTo(96,190);ctx.lineTo(96,250);ctx.lineTo(86,250);ctx.moveTo(134,250);ctx.lineTo(196,250);ctx.moveTo(244,250);ctx.lineTo(306,250);ctx.moveTo(354,250);ctx.lineTo(370,250);ctx.lineTo(370,190);ctx.lineTo(230,190);ctx.stroke();
  text(ctx,`series loop: ${vs} = (2+4+6)I \u2192 I = ${current} A`,220,340,11,C.dark,'center','bold');
  rrect(ctx,420,190,530,120,8,C.panel,C.stroke,1.5);
  text(ctx,'LIVE KVL CHECK (loop drops adjust with Vs)',685,208,11.5,C.head,'center','bold');
  text(ctx,`-${vs} + ${v1} V + ${v2} V + ${v3} V = 0 V`,685,232,11,C.red,'center','bold');
  text(ctx,'one unknown \u2192 one equation; two loops \u2192 two KVL equations (mesh)',685,254,10,C.dark,'center');
  text(ctx,'KCL at the top node gives the same series current',685,272,10,C.gray,'center');
  text(ctx,'write CURRENTS first, then polarities, then laws',685,292,10,C.green,'center');
  movingDot(ctx,96,190,370,190,t*(vs/12),C.orange,5,3);
  band(ctx,W,322,'Verification habit: after solving, re-add the loop voltages \u2014 if the sum is not zero, a sign slipped',C.green);
  band(ctx,W,352,'Series: same I, V divides \u221d R. Parallel: same V, I divides \u221d 1/R (current divider).',C.stroke);
},

/* 1.3 Mesh and nodal analysis */
u1_meshnodal(ctx,t,W,H){
  text(ctx,'MESH ANALYSIS (KVL per loop) and NODAL ANALYSIS (KCL per node)',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,440,180,8,C.gfill,C.green,1.5);
  text(ctx,'MESH (loop current) METHOD',270,66,11.5,C.green,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.strokeRect(90,90,150,90); ctx.strokeRect(240,90,150,90);
  text(ctx,'I1',165,80,11,C.green,'center','bold'); text(ctx,'I2',315,80,11,C.red,'center','bold');
  ctx.strokeStyle=C.orange;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(165,135,40,(t/2)*2*Math.PI,(t/2)*2*Math.PI+1.2);ctx.stroke();
  ctx.beginPath();ctx.arc(315,135,40,(t/2+0.5)*2*Math.PI,(t/2+0.5)*2*Math.PI+1.2);ctx.stroke();
  text(ctx,'assume a circulating current per window (clockwise)',270,200,10,C.dark,'center');
  text(ctx,'KVL per mesh; shared R contributes (I1\u2212I2)R',270,216,10,C.red,'center','bold');
  rrect(ctx,510,48,440,180,8,C.panel,C.stroke,1.5);
  text(ctx,'NODAL (node voltage) METHOD',730,66,11.5,C.head,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(560,150);ctx.lineTo(640,110);ctx.lineTo(730,150);ctx.lineTo(730,180);ctx.lineTo(560,180);ctx.closePath();ctx.stroke();
  [[560,150],[640,110],[730,150]].forEach((p,i)=>circ(ctx,p[0],p[1],7,C.paper,C.stroke,2));
  text(ctx,'V0',545,160,10,C.gray,'center'); text(ctx,'V1',640,96,11,C.purple,'center','bold'); text(ctx,'V2',748,160,10,C.gray,'center');
  text(ctx,'pick reference (ground) node = 0 V',730,200,10,C.dark,'center');
  text(ctx,'KCL per non-reference node in V\u2019s',730,216,10,C.red,'center','bold');
  rrect(ctx,50,240,900,110,8,C.ofill,C.orange,1.5);
  text(ctx,'CHOOSING THE METHOD (one line wins the question)',500,258,11.5,C.red,'center','bold');
  text(ctx,'voltage sources in loops / planar circuit \u2192 MESH (equations = number of windows)',500,280,10.5,C.dark,'center');
  text(ctx,'current sources at nodes / many nodes on one rail \u2192 NODAL (equations = nodes \u2212 1)',500,300,10.5,C.dark,'center');
  text(ctx,'supernode: a voltage source between two nodes \u2192 one KCL + one constraint V1 \u2212 V2 = Vsrc',500,320,10.5,C.dark,'center');
  text(ctx,'supermesh: a current source shared by two meshes \u2192 one KVL + one constraint I1 \u2212 I2 = Isrc',500,338,10.5,C.dark,'center');
  band(ctx,W,362,'Self-check before submitting: mesh count = windows; nodal count = non-reference nodes \u2014 write that count beside your equations',C.green);
},

/* 1.4 Divider rules, source transformation, star-delta */
u1_divider(ctx,t,W,H){
  text(ctx,'DIVIDER RULES, SOURCE TRANSFORMATION, STAR-DELTA',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,300,110,8,C.gfill,C.green,1.5);
  text(ctx,'VOLTAGE DIVIDER',200,66,11.5,C.green,'center','bold');
  text(ctx,'V1 = V\u00b7R1/(R1+R2)',200,90,12,C.dark,'center','bold');
  text(ctx,'same series current shares',200,110,9.5,C.dark,'center');
  text(ctx,'the total voltage \u221d resistance',200,126,9.5,C.dark,'center');
  rrect(ctx,370,48,300,110,8,C.pfill,C.purple,1.5);
  text(ctx,'CURRENT DIVIDER',520,66,11.5,C.purple,'center','bold');
  text(ctx,'I1 = I\u00b7R2/(R1+R2)',520,90,12,C.dark,'center','bold');
  text(ctx,'same parallel voltage shares',520,110,9.5,C.dark,'center');
  text(ctx,'the total current \u221d 1/R  (OPPOSITE of V-divider!)',520,126,9.5,C.red,'center','bold');
  rrect(ctx,690,48,260,110,8,C.panel,C.stroke,1.5);
  text(ctx,'SERIES / PARALLEL',820,66,11.5,C.head,'center','bold');
  text(ctx,'series: R = R1+R2+...',820,90,10.5,C.dark,'center');
  text(ctx,'parallel: 1/R = 1/R1+1/R2+...',820,108,10.5,C.dark,'center');
  text(ctx,'two resistors: R1R2/(R1+R2)',820,126,10.5,C.dark,'center');
  rrect(ctx,50,170,440,144,8,C.ofill,C.orange,1.5);
  text(ctx,'SOURCE TRANSFORMATION',270,188,11.5,C.red,'center','bold');
  text(ctx,'V-source with series R \u2194 I-source with parallel R',270,206,10,C.dark,'center');
  battSym(ctx,135,250,'Vs, Rs'); drawArrow(ctx,188,250,245,250,C.orange,2,7);
  resSym(ctx,305,250,'Rp=Rs'); battSym(ctx,385,250,'Is=Vs/Rs');
  text(ctx,'Rp = Rs  and  Is = Vs/Rs  (or Vs = Is\u00b7Rp)',270,286,11,C.dark,'center','bold');
  text(ctx,'use it to make resistors fall into plain series/parallel',270,303,9.5,C.gray,'center');
  rrect(ctx,510,170,440,144,8,C.pfill,C.purple,1.5);
  text(ctx,'STAR (Y) \u2194 DELTA (\u0394)',730,188,11.5,C.purple,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=1.8;
  ctx.beginPath();ctx.moveTo(600,262);ctx.lineTo(640,210);ctx.lineTo(680,262);ctx.closePath();ctx.moveTo(640,210);ctx.lineTo(640,262);ctx.stroke();
  circ(ctx,600,262,4,C.paper,C.dark,1.5); circ(ctx,640,262,4,C.paper,C.dark,1.5); circ(ctx,680,262,4,C.paper,C.dark,1.5); circ(ctx,640,210,4,C.paper,C.dark,1.5);
  text(ctx,'\u2194',730,238,16,C.purple,'center','bold');
  ctx.beginPath();ctx.moveTo(780,210);ctx.lineTo(820,262);ctx.lineTo(880,262);ctx.closePath();ctx.stroke();
  circ(ctx,780,210,4,C.paper,C.dark,1.5); circ(ctx,820,262,4,C.paper,C.dark,1.5); circ(ctx,880,262,4,C.paper,C.dark,1.5);
  text(ctx,'\u0394\u2192Y: R1 = Rbc\u00b7Rca/\u03a3R\u0394      Y\u2192\u0394: multiply pairs / Ry_opp',730,284,10.5,C.dark,'center');
  text(ctx,'balanced case: R\u0394 = 3\u00b7Ry',730,302,10.5,C.red,'center','bold');
  band(ctx,W,328,'Bridge circuits that refuse series/parallel simplification are THE star-delta use case \u2014 convert, then reduce',C.green);
  band(ctx,W,364,'Divider memory hook: V takes the resistor you drop across; I takes the OPPOSITE branch resistor on top',C.stroke);
},

/* 2.1 AC quantities: waveform values */
u2_acquant(ctx,t,W,H){
  text(ctx,'AC QUANTITIES \u2014 instantaneous, peak, average, RMS, form and peak factor',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(40,200);ctx.lineTo(480,200);ctx.stroke();
  ctx.beginPath();ctx.moveTo(40,60);ctx.lineTo(40,340);ctx.stroke();
  const phase=(t/3)*2*Math.PI;
  ctx.strokeStyle=C.stroke;ctx.lineWidth=3;
  ctx.beginPath();
  for(let i=0;i<=420;i++){ const y=200-130*Math.sin(i/70*2*Math.PI+phase); if(i===0)ctx.moveTo(45+i,y); else ctx.lineTo(45+i,y); }
  ctx.stroke();
  text(ctx,'v(t) = Vm sin(\u03c9t + \u03c6)',250,40,13,C.head,'center','bold');
  text(ctx,'Vm',62,66,11,C.red,'center','bold');
  ctx.strokeStyle=C.amber;ctx.setLineDash([5,4]);
  ctx.beginPath();ctx.moveTo(40,70);ctx.lineTo(460,70);ctx.stroke();
  ctx.beginPath();ctx.moveTo(40,270);ctx.lineTo(460,270);ctx.stroke();
  ctx.setLineDash([]);
  text(ctx,'+Vm / \u2212Vm (peak)',330,60,10,C.amber,'center');
  ctx.strokeStyle=C.green;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(45,200);ctx.lineTo(465,200);ctx.stroke();
  text(ctx,'average over full cycle = 0',250,225,10,C.green,'center','bold');
  text(ctx,'half-cycle average = 0.637 Vm = 2Vm/\u03c0',250,315,10,C.green,'center');
  text(ctx,'RMS over full cycle = 0.707 Vm = Vm/\u221a2  (the DC equivalent that heats equally)',255,240,11,C.purple,'center','bold');
  ctx.strokeStyle=C.purple;ctx.setLineDash([4,3]);
  ctx.beginPath();ctx.moveTo(40,108);ctx.lineTo(460,108);ctx.stroke();ctx.setLineDash([]);
  text(ctx,'Vrms line',55,100,10,C.purple,'center');
  rrect(ctx,520,60,420,120,8,C.panel,C.stroke,1.5);
  text(ctx,'THE FOUR NUMBERS OF A SINE',730,78,11.5,C.head,'center','bold');
  text(ctx,'instantaneous: v = Vm sin\u03b8 (changes every instant)',730,100,10,C.dark,'center');
  text(ctx,'peak Vm: maximum excursion from zero',730,118,10,C.dark,'center');
  text(ctx,'average: 0 (full cycle) / 0.637 Vm (half cycle)',730,136,10,C.dark,'center');
  text(ctx,'RMS: 0.707 Vm \u2014 the value meters and the mains quote',730,154,10,C.red,'center','bold');
  rrect(ctx,520,190,420,90,8,C.gfill,C.green,1.5);
  text(ctx,'FORM FACTOR AND PEAK FACTOR',730,208,11.5,C.green,'center','bold');
  text(ctx,'form factor = RMS / average = 0.707/0.637 = 1.11',730,230,10.5,C.dark,'center');
  text(ctx,'peak factor = peak / RMS = 1/0.707 = 1.414',730,248,10.5,C.dark,'center');
  text(ctx,'quote both for the SINUSOID \u2014 the numbers are the answer',730,266,10,C.gray,'center');
  band(ctx,W,300,'Mains 230 V is RMS \u2192 peak = 230\u00d71.414 \u2248 325 V \u2014 insulation must survive the peak, meters read the RMS',C.green);
  band(ctx,W,330,'RMS meaning: the DC value producing the same heat in the same resistor (I\u00b2R averaging)',C.stroke);
},

/* 2.2 Phase and phasors */
u2_phasors(ctx,t,W,H,p={}){
  const phiDeg = Number(p.phiDeg ?? 45);
  const phiRad = (phiDeg * Math.PI) / 180;
  const regime = phiDeg > 2 ? 'i LAGS v (Inductive)' : phiDeg < -2 ? 'i LEADS v (Capacitive)' : 'In Phase (Resistive)';
  text(ctx,'PHASE AND PHASORS \u2014 lag, lead, and polar/rectangular forms',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(40,180);ctx.lineTo(420,180);ctx.stroke();
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2.5;
  ctx.beginPath();
  for(let i=0;i<=360;i++){ const y=180-90*Math.sin(i/60*2*Math.PI); if(i===0)ctx.moveTo(50+i,y); else ctx.lineTo(50+i,y); }
  ctx.stroke();
  ctx.strokeStyle=C.orange;ctx.lineWidth=2.5;
  ctx.beginPath();
  for(let i=0;i<=360;i++){ const y=180-90*Math.sin(i/60*2*Math.PI-phiRad); if(i===0)ctx.moveTo(50+i,y); else ctx.lineTo(50+i,y); }
  ctx.stroke();
  text(ctx,`${regime} · \u03c6 = ${phiDeg}\u00b0 · cos\u03c6 = ${Math.cos(phiRad).toFixed(2)}`,230,60,11,C.orange,'center','bold');
  text(ctx,'v',70,60,11.5,C.stroke,'center','bold');
  rrect(ctx,460,50,480,120,8,C.pfill,C.purple,1.5);
  text(ctx,'LIVE PHASOR VIEW',700,68,11.5,C.purple,'center','bold');
  const px=700, py=145, lenI=72;
  drawArrow(ctx,px,py,px+85,py,C.stroke,3,8);
  const ix = px + lenI*Math.cos(-phiRad);
  const iy = py - lenI*Math.sin(-phiRad);
  drawArrow(ctx,px,py,ix,iy,C.orange,3,8);
  text(ctx,'V',px+94,py,11,C.stroke,'center','bold');
  text(ctx,'I',ix+(ix>=px?10:-10),iy+(iy<=py?-8:10),11,C.red,'center','bold');
  text(ctx,`\u03c6 = ${-phiDeg}\u00b0`,px+45,py+(phiDeg>=0?16:-18),10,C.purple,'center','bold');
  text(ctx,'cos\u03c6 = power factor = R / Z',700,178,10,C.dark,'center');
  rrect(ctx,460,180,480,100,8,C.gfill,C.green,1.5);
  text(ctx,'TWO NOTATIONS \u2014 convert fluently',700,198,11.5,C.green,'center','bold');
  text(ctx,'rectangular:  V = a + jb',700,220,11,C.dark,'center');
  text(ctx,'polar:  V = |V| \u2220\u03b8   (|V| = \u221a(a\u00b2+b\u00b2), \u03b8 = atan(b/a))',700,240,11,C.dark,'center');
  text(ctx,'add in rectangular, multiply/divide in polar \u2014 that rule saves whole marks',700,260,10,C.red,'center');
  const tri=[['L: current LAGS','+90\u00b0','inductor stores magnetic energy'],
             ['C: current LEADS','\u221290\u00b0','capacitor stores electric energy'],
             ['R: in phase','0\u00b0','pure dissipation']];
  tri.forEach((r,i)=>{ const x=40+i*313;
    rrect(ctx,x,290,295,56,8,i%2?C.ofill:C.panel,i%2?C.orange:C.stroke,1.4);
    text(ctx,r[0],x+147,308,11,i%2?C.orange:C.head,'center','bold');
    text(ctx,'\u03c6 = '+r[1],x+147,326,10.5,C.dark,'center');
    text(ctx,r[2],x+147,340,8.5,C.gray,'center');
  });
  band(ctx,W,360,'ELI the ICE man: E leads I in L (inductor), I leads E in C (capacitor) \u2014 quote it for the phase question',C.green);
},

/* 2.3 Impedance, power factor, power triangle */
u2_power(ctx,t,W,H){
  text(ctx,'IMPEDANCE, ADMITTANCE, POWER FACTOR AND THE POWER TRIANGLE',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,300,130,8,C.panel,C.stroke,1.5);
  text(ctx,'SERIES R-L-C',200,66,11.5,C.head,'center','bold');
  text(ctx,'Z = R + j(XL \u2212 XC)',200,90,12.5,C.dark,'center','bold');
  text(ctx,'XL = \u03c9L = 2\u03c0fL   XC = 1/\u03c9C',200,112,10.5,C.dark,'center');
  text(ctx,'|Z| = \u221a(R\u00b2 + X\u00b2),  \u03c6 = atan(X/R)',200,132,10.5,C.dark,'center');
  text(ctx,'admittance Y = 1/Z (siemens)',200,154,10,C.gray,'center');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2.5;
  drawArrow(ctx,150,200,280,200,C.red,2.5,8);
  text(ctx,'R',215,190,11,C.red,'center','bold');
  drawArrow(ctx,280,200,280,110,C.stroke,2.5,8);
  text(ctx,'X = XL\u2212XC',290,155,11,C.stroke,'center','bold');
  drawArrow(ctx,150,200,276,114,C.orange,3,8);
  text(ctx,'|Z|',235,145,11,C.red,'center','bold');
  ctx.strokeStyle=C.purple;ctx.lineWidth=1.8;
  ctx.beginPath();ctx.arc(150,200,40,-0.4,0);ctx.stroke();
  text(ctx,'\u03c6',196,186,11,C.purple,'center','bold');
  rrect(ctx,380,48,270,130,8,C.gfill,C.green,1.5);
  text(ctx,'POWER TRIANGLE',515,66,11.5,C.green,'center','bold');
  drawArrow(ctx,420,160,540,160,C.green,3,8);
  text(ctx,'P (W) real',480,174,10.5,C.green,'center','bold');
  drawArrow(ctx,540,160,540,90,C.purple,2.5,8);
  text(ctx,'Q (VAR)',550,125,10.5,C.purple,'center','bold');
  drawArrow(ctx,420,160,536,94,C.orange,3,8);
  text(ctx,'S = VI (VA)',470,112,10.5,C.red,'center','bold');
  text(ctx,'S\u00b2 = P\u00b2 + Q\u00b2',515,175,10.5,C.dark,'center','bold');
  rrect(ctx,670,48,280,130,8,C.ofill,C.orange,1.5);
  text(ctx,'POWER FACTOR',810,66,11.5,C.red,'center','bold');
  text(ctx,'pf = cos\u03c6 = P/S',810,90,12.5,C.dark,'center','bold');
  text(ctx,'P = VI cos\u03c6  (real, does the work)',810,112,10,C.dark,'center');
  text(ctx,'Q = VI sin\u03c6  (oscillates, fills lines)',810,130,10,C.dark,'center');
  text(ctx,'lagging pf = inductive load (motors)',810,148,10,C.gray,'center');
  rrect(ctx,60,190,890,110,8,C.pfill,C.purple,1.5);
  text(ctx,'WHY POWER FACTOR IS ECONOMICS, NOT COSMETICS',505,208,11.5,C.purple,'center','bold');
  text(ctx,'for the SAME useful power P, a low pf forces a larger current I = P/(V cos\u03c6) through cables and machines',505,230,10.5,C.dark,'center');
  text(ctx,'larger I = larger I\u00b2R losses, thicker conductors, bigger transformer rating \u2192 utilities PENALISE low pf',505,250,10.5,C.dark,'center');
  text(ctx,'fix: shunt capacitors supply the lagging VARs locally, pf \u2191, current \u2193 \u2014 the lab experiment LE-3 is exactly this',505,270,10.5,C.red,'center');
  const k=(t/3)%1; movingDot(ctx,420,160,536,94,t,C.orange,5,3);
  band(ctx,W,315,'Three powers in one line: S = VI (VA) splits into P = VI cos\u03c6 (W) and Q = VI sin\u03c6 (VAR); S\u00b2 = P\u00b2 + Q\u00b2',C.green);
},

/* 2.4 Three-phase systems */
u2_threephase(ctx,t,W,H){
  text(ctx,'THREE-PHASE SYSTEMS \u2014 why three, star or delta, balanced or not',W/2,24,13,C.head,'center','bold');
  const colors=[C.stroke,C.orange,C.green];
  colors.forEach((col,i)=>{
    ctx.strokeStyle=col;ctx.lineWidth=2.5;
    ctx.beginPath();
    for(let j=0;j<=260;j++){ const y=160-60*Math.sin(j/42*2*Math.PI - i*2.094); if(j===0)ctx.moveTo(50+j,y); else ctx.lineTo(50+j,y); }
    ctx.stroke();
  });
  text(ctx,'R, Y, B: three equal sines, each 120\u00b0 apart',180,60,11,C.head,'center','bold');
  text(ctx,'sum of the three = 0 at every instant \u2192 the neutral current vanishes when balanced',230,240,10.5,C.gray,'center');
  rrect(ctx,350,50,300,120,8,C.gfill,C.green,1.5);
  text(ctx,'STAR (Y) CONNECTION',500,68,11.5,C.green,'center','bold');
  text(ctx,'VL = \u221a3 \u00d7 Vph     IL = Iph',500,92,11,C.dark,'center','bold');
  text(ctx,'neutral available \u2192 two voltages',500,114,10,C.dark,'center');
  text(ctx,'(phase 230 V, line 400 V in India)',500,132,10,C.red,'center','bold');
  text(ctx,'used for distribution',500,152,9.5,C.gray,'center');
  rrect(ctx,670,50,280,120,8,C.ofill,C.orange,1.5);
  text(ctx,'DELTA (\u0394) CONNECTION',810,68,11.5,C.red,'center','bold');
  text(ctx,'VL = Vph     IL = \u221a3 \u00d7 Iph',810,92,11,C.dark,'center','bold');
  text(ctx,'no neutral; loops carry',810,114,10,C.dark,'center');
  text(ctx,'the circulating third harmonic',810,132,10,C.dark,'center');
  text(ctx,'used for transmission/motors',810,152,9.5,C.gray,'center');
  rrect(ctx,350,180,600,110,8,C.panel,C.stroke,1.5);
  text(ctx,'WHY THREE-PHASE WON',650,198,11.5,C.head,'center','bold');
  text(ctx,'\u2022 constant total instantaneous power (single phase pulses at 2\u03c9)',650,220,10,C.dark,'center');
  text(ctx,'\u2022 three wires instead of six \u2014 material saving on every kilometre',650,238,10,C.dark,'center');
  text(ctx,'\u2022 rotating magnetic field \u2192 self-starting induction motors',650,256,10,C.dark,'center');
  text(ctx,'balanced: all three impedances equal, currents equal, neutral current = 0',650,274,10,C.red,'center','bold');
  band(ctx,W,300,'Phase sequence R\u2192Y\u2192B matters for motor direction and parallel operation \u2014 define it in the answer',C.green);
  band(ctx,W,330,'The two \u221a3 relations pair up: Y gives \u221a3 on VOLTAGE, \u0394 gives \u221a3 on CURRENT \u2014 never both at once',C.stroke);
},

/* 3.1 Electromagnetic laws and inductance */
u3_emlaws(ctx,t,W,H){
  text(ctx,'ELECTROMAGNETIC LAWS, SELF-INDUCTANCE AND MUTUAL INDUCTANCE',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,290,130,8,C.ofill,C.orange,1.5);
  text(ctx,'FARADAY\u2019S LAW',195,66,12,C.red,'center','bold');
  text(ctx,'e = \u2212N d\u03a6/dt',195,90,13,C.dark,'center','bold');
  text(ctx,'changing flux through a coil induces',195,110,10,C.dark,'center');
  text(ctx,'an EMF opposing the change (Lenz \u2212)',195,128,10,C.dark,'center');
  text(ctx,'basis of every generator and transformer',195,150,9.5,C.gray,'center');
  rrect(ctx,360,48,290,130,8,C.panel,C.stroke,1.5);
  text(ctx,'SELF-INDUCTANCE L',505,66,12,C.head,'center','bold');
  text(ctx,'L = N\u03a6 / I   (henry)',505,90,12.5,C.dark,'center','bold');
  text(ctx,'v = L di/dt \u2014 the coil\u2019s own current',505,110,10,C.dark,'center');
  text(ctx,'induces an opposing EMF',505,126,10,C.dark,'center');
  text(ctx,'energy stored = \u00bd L I\u00b2 (magnetic field)',505,146,10,C.red,'center','bold');
  rrect(ctx,670,48,280,130,8,C.gfill,C.green,1.5);
  text(ctx,'MUTUAL INDUCTANCE M',810,66,12,C.green,'center','bold');
  text(ctx,'M = N2\u03a62 / I1',810,90,12.5,C.dark,'center','bold');
  text(ctx,'current in coil 1 links coil 2:',810,110,10,C.dark,'center');
  text(ctx,'v2 = M di1/dt (and vice versa)',810,128,10,C.dark,'center');
  text(ctx,'coupling coefficient k = M/\u221a(L1L2)',810,148,10,C.red,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(120,220,34,0,2*Math.PI);ctx.stroke();
  ctx.beginPath();ctx.arc(230,220,34,0,2*Math.PI);ctx.stroke();
  ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(150,220);ctx.lineTo(200,220);ctx.stroke();ctx.setLineDash([]);
  text(ctx,'coil 1 (I1)',120,268,10,C.dark,'center');
  text(ctx,'coil 2',230,268,10,C.dark,'center');
  const k=(t/3)%1;
  circ(ctx,120+34*Math.cos(k*6.28),220+34*Math.sin(k*6.28),5,C.orange,null);
  circ(ctx,230-34*Math.cos(k*6.28),220+34*Math.sin(k*6.28),5,C.purple,null);
  rrect(ctx,330,190,620,120,8,C.pfill,C.purple,1.5);
  text(ctx,'THE FOUR LAWS IN ONE CARD',640,208,11.5,C.purple,'center','bold');
  text(ctx,'\u2022 Faraday: changing flux induces EMF (e = \u2212N d\u03a6/dt)',640,228,10.5,C.dark,'center');
  text(ctx,'\u2022 Lenz: the induced EMF OPPOSES the change (the \u2212 sign)',640,246,10.5,C.dark,'center');
  text(ctx,'\u2022 Ampere/Biot-Savart: current produces magnetic field (H = NI/l)',640,264,10.5,C.dark,'center');
  text(ctx,'\u2022 Force on conductor: F = BIl sin\u03b8 (basis of motors)',640,282,10.5,C.dark,'center');
  text(ctx,'generator = Faraday on a moving coil; motor = F = BIl on a current-carrying coil',640,300,10,C.red,'center');
  band(ctx,W,322,'Energy bookkeeping: L stores \u00bdLI\u00b2, C stores \u00bdCV\u00b2 \u2014 the two passive storages, magnetic and electric',C.green);
  band(ctx,W,352,'Transformer works only on AC: constant d\u03a6/dt = 0 \u2192 no EMF; that is the classic one-mark trap',C.stroke);
},

/* 3.2 DC machines */
u3_dcmachine(ctx,t,W,H){
  text(ctx,'DC MACHINES \u2014 one construction, two roles (generator and motor)',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(230,150,90,0,2*Math.PI);ctx.stroke();
  text(ctx,'STATOR: field poles (Yoke + poles)',230,70,10.5,C.head,'center','bold');
  ctx.beginPath();ctx.arc(230,150,58,0,2*Math.PI);ctx.stroke();
  ctx.strokeStyle=C.purple;ctx.lineWidth=2;
  for(let i=0;i<8;i++){ const a=i*Math.PI/4+(t/4)%2*0.1;
    ctx.beginPath();ctx.moveTo(230+58*Math.cos(a),150+58*Math.sin(a));ctx.lineTo(230+88*Math.cos(a),150+88*Math.sin(a));ctx.stroke(); }
  circ(ctx,230,150,10,C.orange,C.red,2);
  text(ctx,'ROTOR (armature):',230,130,9.5,C.dark,'center');
  text(ctx,'laminated core + windings',230,142,9.5,C.dark,'center');
  text(ctx,'COMMUTATOR + BRUSHES',230,158,9,C.red,'center');
  text(ctx,'convert AC in coil \u2194 DC outside',230,174,9,C.gray,'center');
  rrect(ctx,360,50,290,120,8,C.gfill,C.green,1.5);
  text(ctx,'DC GENERATOR (Faraday)',505,68,11.5,C.green,'center','bold');
  text(ctx,'mechanical input spins the coil',505,90,10,C.dark,'center');
  text(ctx,'in the field flux \u2192 e = Blv induced',505,108,10,C.dark,'center');
  text(ctx,'commutator rectifies to DC outside',505,126,10,C.dark,'center');
  text(ctx,'Eg = \u03a6ZNP/(60A)  (EMF equation)',505,146,10.5,C.red,'center','bold');
  rrect(ctx,670,50,280,120,8,C.ofill,C.orange,1.5);
  text(ctx,'DC MOTOR (F = BIl)',810,68,11.5,C.red,'center','bold');
  text(ctx,'current-carrying coil in field \u2192 force',810,90,10,C.dark,'center');
  text(ctx,'\u2192 torque \u2192 rotation; back-EMF Eb',810,108,10,C.dark,'center');
  text(ctx,'regulates the armature current',810,126,10,C.dark,'center');
  text(ctx,'V = Eb + Ia\u00b7Ra',810,146,10.5,C.red,'center','bold');
  rrect(ctx,360,180,590,110,8,C.panel,C.stroke,1.5);
  text(ctx,'CLASSIFICATION BY FIELD CONNECTION',655,198,11.5,C.head,'center','bold');
  text(ctx,'separately excited \u2022 shunt (field \u2225 armature: steady speed)',655,220,10,C.dark,'center');
  text(ctx,'series (field in series: huge starting torque \u2014 traction, cranes)',655,238,10,C.dark,'center');
  text(ctx,'compound (both \u2014 compromise)',655,256,10,C.dark,'center');
  text(ctx,'shunt = constant-speed drives, series = traction, compound = presses',655,274,10,C.red,'center');
  const k=(t/2.5); 
  ctx.strokeStyle=C.orange;ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(230,150,58,k%1*6.28,(k%1+0.25)*6.28);ctx.stroke();
  band(ctx,W,306,'Same machine, two modes: spun mechanically = generator; fed electrically = motor \u2014 state both equations',C.green);
  band(ctx,W,336,'Back-EMF logic chain: Ia\u2191 \u2192 torque\u2191 \u2192 speed\u2191 \u2192 Eb\u2191 \u2192 Ia\u2193 (self-regulating)',C.stroke);
},

/* 3.3 Transformer EMF equation and regulation */
u3_transformer(ctx,t,W,H,p={}){
  const ratio = Number(p.ratio ?? 0.5);
  const n1 = 200;
  const n2 = Math.round(n1 * ratio);
  const v2 = (220 * ratio).toFixed(0);
  text(ctx,'SINGLE-PHASE TRANSFORMER \u2014 EMF equation, ratios, regulation',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(200,160,85,0,2*Math.PI);ctx.stroke();
  ctx.strokeStyle=C.gray;ctx.setLineDash([5,4]);
  ctx.beginPath();ctx.arc(200,160,85,Math.PI*0.75,Math.PI*1.25);ctx.stroke();ctx.setLineDash([]);
  text(ctx,'CORE (laminated, low-loss)',200,60,10.5,C.head,'center','bold');
  ctx.strokeStyle=C.purple;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(155,160,55,0,2*Math.PI);ctx.stroke();
  ctx.strokeStyle=C.orange;
  ctx.beginPath();ctx.arc(245,160,55,0,2*Math.PI);ctx.stroke();
  text(ctx,'PRIMARY',155,155,10,C.purple,'center','bold');
  text(ctx,`N1=${n1}, V1=220V`,155,172,9,C.dark,'center');
  text(ctx,'SECONDARY',245,155,10,C.red,'center','bold');
  text(ctx,`N2=${n2}, V2=${v2}V`,245,172,9,C.dark,'center');
  const s=(t/3)%1;
  circ(ctx,155+55*Math.cos(s*6.28),160+55*Math.sin(s*6.28),5,C.purple,null);
  circ(ctx,245+55*Math.cos(s*6.28+0.5),160+55*Math.sin(s*6.28+0.5),5,C.orange,null);
  rrect(ctx,330,50,300,140,8,C.gfill,C.green,1.5);
  text(ctx,'EMF EQUATION',480,68,11.5,C.green,'center','bold');
  text(ctx,'E = 4.44 f \u03a6m N',480,92,13,C.dark,'center','bold');
  text(ctx,'f = supply frequency (Hz)',480,114,10,C.dark,'center');
  text(ctx,'\u03a6m = peak core flux (Wb)',480,132,10,C.dark,'center');
  text(ctx,'N = turns of that winding',480,150,10,C.dark,'center');
  text(ctx,'why 4.44 = 4 \u00d7 1.11 (form factor)',480,168,9.5,C.gray,'center');
  rrect(ctx,650,50,300,140,8,C.pfill,C.purple,1.5);
  text(ctx,'RATIOS AND REGULATION',800,68,11.5,C.purple,'center','bold');
  text(ctx,`K = N2/N1 = ${ratio.toFixed(2)} (${ratio > 1 ? 'Step-Up' : ratio < 1 ? 'Step-Down' : '1:1'})`,800,90,11,C.dark,'center','bold');
  text(ctx,`With V1 = 220 V \u2192 V2 = ${v2} V`,800,110,10,C.red,'center','bold');
  text(ctx,'regulation = (V2nl \u2212 V2fl)/V2fl',800,130,11,C.dark,'center');
  text(ctx,'\u00d7100%  \u2014 smaller is better',800,148,10,C.dark,'center');
  text(ctx,'no moving parts \u2192 efficiency \u2248 97-99%',800,168,9.5,C.gray,'center');
  rrect(ctx,100,210,860,60,8,C.ofill,C.orange,1.5);
  text(ctx,'WHY IT WORKS ONLY ON AC: E = 4.44 f \u03a6m N needs CHANGING flux \u2014 DC gives d\u03a6/dt = 0, no EMF, and N1/R winding = short circuit',530,236,10.5,C.red,'center','bold');
  text(ctx,'voltage ratio from turns: V2/V1 = N2/N1 \u2014 the transformer trades voltage for current at constant (near-constant) power',530,256,10,C.dark,'center');
  band(ctx,W,288,'KVL-style load line: as load current rises, I2\u00b7R2 drops grow, V2 falls slightly \u2014 that fall IS the regulation',C.green);
  band(ctx,W,318,'Lab LE-4: measure V1, V2 under test \u2192 turns ratio K \u2192 compare with the nameplate \u2014 write K to two decimals',C.stroke);
},

/* 3.4 Induction and fractional horsepower motors */
u3_induction(ctx,t,W,H){
  text(ctx,'INDUCTION MOTORS \u2014 the rotating field drags the rotor; slip makes it work',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(180,160,80,0,2*Math.PI);ctx.stroke();
  ctx.strokeStyle=C.purple;ctx.lineWidth=2;
  for(let i=0;i<6;i++){ const a=i*Math.PI/3;
    ctx.beginPath();ctx.moveTo(180+40*Math.cos(a),160+40*Math.sin(a));ctx.lineTo(180+80*Math.cos(a),160+80*Math.sin(a));ctx.stroke(); }
  const k=(t/2.5)%1;
  ctx.strokeStyle=C.orange;ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(180,160,40,k*6.28,k*6.28+2);ctx.stroke();
  text(ctx,'stator: 3-phase winding \u2192',180,60,10.5,C.head,'center','bold');
  text(ctx,'ROTATING magnetic field (Ns = 120f/P)',180,76,10.5,C.red,'center','bold');
  text(ctx,'rotor: short-circuited bars \u2192 induced',180,250,10,C.dark,'center');
  text(ctx,'currents \u2192 torque (no brushes!)',180,266,10,C.dark,'center');
  rrect(ctx,330,50,320,140,8,C.gfill,C.green,1.5);
  text(ctx,'SLIP \u2014 the vital gap',490,68,11.5,C.green,'center','bold');
  text(ctx,'s = (Ns \u2212 N) / Ns',490,92,13,C.dark,'center','bold');
  text(ctx,'at start N=0 \u2192 s=1 (max current)',490,114,10,C.dark,'center');
  text(ctx,'at sync N=Ns \u2192 s=0 \u2192 no torque',490,132,10,C.dark,'center');
  text(ctx,'typical running slip: 2-6%',490,150,10,C.red,'center','bold');
  text(ctx,'rotor must LAG the field to be cut by it',490,168,10,C.gray,'center');
  rrect(ctx,670,50,280,140,8,C.ofill,C.orange,1.5);
  text(ctx,'TYPES AND APPLICATIONS',810,68,11.5,C.red,'center','bold');
  text(ctx,'3-phase: pumps, compressors, industry',810,90,10,C.dark,'center');
  text(ctx,'1-phase (split-capacitor start):',810,108,10,C.dark,'center');
  text(ctx,'fans, washing machines, pumps',810,126,10,C.dark,'center');
  text(ctx,'FHP motors: universal motor \u2192 drills,',810,144,10,C.dark,'center');
  text(ctx,'mixers; shaded pole \u2192 small fans',810,162,10,C.gray,'center');
  rrect(ctx,330,200,620,80,8,C.panel,C.stroke,1.5);
  text(ctx,'WHY IT SELF-STARTS (3-\u03c6) AND WHY 1-\u03c6 DOES NOT',640,218,11.5,C.head,'center','bold');
  text(ctx,'three phases displaced 120\u00b0 create a genuinely rotating field \u2192 rotor sees a moving field and starts alone',640,240,10,C.dark,'center');
  text(ctx,'single phase only pulsates \u2192 auxiliary winding/capacitor splits it into two phases to start',640,258,10,C.red,'center');
  band(ctx,W,296,'Slip numbers tell the story: s=1 starting, s\u21920 no-load, 2-6% full load \u2014 quote the three',C.green);
  band(ctx,W,326,'Never write N = Ns at load: zero relative motion means zero induced EMF, zero torque \u2014 the motor would coast',C.stroke);
},
/* 4.1 Semiconductors and diode characteristics */
u4_diode(ctx,t,W,H){
  text(ctx,'SEMICONDUCTORS AND THE P-N JUNCTION DIODE \u2014 bias it and read its curve',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,300,130,8,C.gfill,C.green,1.5);
  text(ctx,'INTRINSIC vs EXTRINSIC',200,66,11.5,C.green,'center','bold');
  text(ctx,'pure Si: few electron-hole pairs',200,88,10,C.dark,'center');
  text(ctx,'N-type: doped with donor (P) \u2192',200,106,10,C.dark,'center');
  text(ctx,'electrons majority',200,122,10,C.dark,'center');
  text(ctx,'P-type: acceptor (B) \u2192 holes majority',200,140,10,C.dark,'center');
  text(ctx,'both stay ELECTRICALLY neutral',200,158,10,C.red,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.strokeRect(370,80,120,56); ctx.strokeRect(490,80,120,56);
  text(ctx,'P (holes)',430,104,10.5,C.purple,'center','bold');
  text(ctx,'N (electrons)',550,104,10.5,C.stroke,'center','bold');
  text(ctx,' depletion region + barrier \u2248 0.7 V (Si)',555,150,10.5,C.dark,'center','bold');
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(40,330);ctx.lineTo(480,330);ctx.stroke();
  ctx.beginPath();ctx.moveTo(260,90);ctx.lineTo(260,350);ctx.stroke();
  ctx.strokeStyle=C.stroke;ctx.lineWidth=3;
  ctx.beginPath();
  ctx.moveTo(260,330);
  for(let x=0;x<=200;x++){ const y=330-230*Math.pow(x/200,2.2); ctx.lineTo(260+x,y); }
  ctx.stroke();
  ctx.strokeStyle=C.orange;ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(260,330);ctx.lineTo(440,322);ctx.stroke();
  text(ctx,'FORWARD: knee \u2248 0.7 V, then current explodes',370,120,10.5,C.stroke,'center','bold');
  text(ctx,'REVERSE: tiny leakage, then BREAKDOWN at Vbr',380,300,10.5,C.red,'center','bold');
  text(ctx,'0.7',272,344,10,C.gray,'center');
  const k=(t/3)%1;
  circ(ctx,260+200*k,330-230*Math.pow(k,2.2),5,C.orange,C.red,2);
  rrect(ctx,530,180,420,110,8,C.pfill,C.purple,1.5);
  text(ctx,'READ THE CURVE LIKE AN EXAMINER',740,198,11.5,C.purple,'center','bold');
  text(ctx,'forward below 0.7 V \u2192 practically OFF',740,220,10,C.dark,'center');
  text(ctx,'beyond knee \u2192 diode conducts, voltage stays \u22480.7-0.8 V',740,238,10,C.dark,'center');
  text(ctx,'reverse \u2192 few \u00b5A leakage (minority carriers) until breakdown',740,256,10,C.dark,'center');
  text(ctx,'temperature \u2191 \u2192 knee voltage \u2193, leakage \u2191 (state both)',740,276,10,C.red,'center');
  band(ctx,W,368,'Breakdown is not damage by default: Zener diodes are DESIGNED to operate in breakdown for voltage regulation',C.green);
},

/* 4.2 Rectifiers, filters, Zener regulator */
u4_rectifier(ctx,t,W,H,p={}){
  const filterOn = Number(p.filterOn ?? 1) >= 0.5;
  text(ctx,'DIODE APPLICATIONS \u2014 half-wave, full-wave rectifier, filters, Zener regulator',W/2,24,13,C.head,'center','bold');
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(40,90);ctx.lineTo(480,90);ctx.stroke();
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2.5;
  ctx.beginPath();
  for(let j=0;j<=430;j++){ const y=90-55*Math.sin(j/70*2*Math.PI); if(j===0)ctx.moveTo(50+j,y); else ctx.lineTo(50+j,y); }
  ctx.stroke();
  text(ctx,'AC input',60,40,11,C.head,'center','bold');
  ctx.strokeStyle=C.green;ctx.lineWidth=2.5;
  ctx.beginPath();
  for(let j=0;j<=430;j++){ const raw=Math.sin(j/70*2*Math.PI); const y=190-55*Math.max(0,raw); if(j===0)ctx.moveTo(50+j,y); else ctx.lineTo(50+j,y); }
  ctx.stroke();
  text(ctx,'HALF-WAVE output: only positive halves, 0.318 Vm average',250,225,10.5,C.green,'center','bold');
  ctx.strokeStyle=C.purple;
  ctx.beginPath();
  for(let j=0;j<=430;j++){ const y=290-55*Math.abs(Math.sin(j/70*2*Math.PI)); if(j===0)ctx.moveTo(50+j,y); else ctx.lineTo(50+j,y); }
  ctx.stroke();
  if (filterOn) {
    ctx.strokeStyle=C.orange;ctx.lineWidth=3;
    ctx.beginPath();
    for(let j=0;j<=430;j++){
      const halfP = 35;
      const ph = (j % halfP) / halfP;
      const env = Math.abs(Math.sin(j/70*2*Math.PI));
      const smoothed = Math.max(env, 0.96 - 0.16 * ph);
      const y = 290 - 55 * smoothed;
      if(j===0)ctx.moveTo(50+j,y); else ctx.lineTo(50+j,y);
    }
    ctx.stroke();
    text(ctx,'FULL-WAVE + C-FILTER: smooth DC envelope (orange)',250,330,10.5,C.red,'center','bold');
  } else {
    text(ctx,'FULL-WAVE (unfiltered): pulsating DC, 0.636 Vm average, ripple = 0.48',250,330,10.5,C.purple,'center','bold');
  }
  rrect(ctx,520,50,430,120,8,C.gfill,C.green,1.5);
  text(ctx,'THE COMPARISON TABLE',735,68,11.5,C.green,'center','bold');
  text(ctx,'half-wave: 1 diode, efficiency \u224840%, ripple 1.21, f_ripple = f',735,90,10,C.dark,'center');
  text(ctx,'full-wave bridge: 4 diodes, \u224881%, ripple 0.48, f_ripple = 2f',735,108,10,C.dark,'center');
  text(ctx,'PIV: half = Vm, bridge = Vm (centre-tap = 2Vm)',735,126,10,C.dark,'center');
  text(ctx,'more pulses \u2192 smoother DC \u2192 easier filtering',735,148,10,C.red,'center');
  rrect(ctx,520,180,200,110,8,C.panel,C.stroke,1.5);
  text(ctx,'FILTER C',620,198,11.5,C.head,'center','bold');
  capSym(ctx,590,235,'C');
  text(ctx,filterOn ? 'C active: ripple flattened' : 'C bypassed: full ripple',620,262,9.5,filterOn?C.green:C.red,'center','bold');
  text(ctx,'bigger C = flatter output',620,276,9.5,C.dark,'center');
  rrect(ctx,750,180,200,110,8,C.ofill,C.orange,1.5);
  text(ctx,'ZENER REGULATOR',850,198,11.5,C.red,'center','bold');
  resSym(ctx,800,230,'Rs'); resSym(ctx,880,230,'Vz');
  text(ctx,'series R + Zener in reverse',850,260,9.5,C.dark,'center');
  text(ctx,'holds Vz across the load',850,274,9.5,C.dark,'center');
  const k=(t/3)%1;
  circ(ctx,50+430*k,290-55*(filterOn ? 0.9 : Math.abs(Math.sin(k*430/70*2*Math.PI))),5,C.orange,C.red,1.5);
  band(ctx,W,350,'Rectifier chain to quote: AC in \u2192 diode switch \u2192 pulsating DC \u2192 C filter \u2192 Zener clamp \u2192 usable DC',C.green);
  band(ctx,W,380,'Ripple frequency doubles in full-wave (2f): the transformer and filter both feel it \u2014 write it in the comparison',C.stroke);
},

/* 4.3 BJT operation, amplifier and switch */
u4_bjt(ctx,t,W,H){
  text(ctx,'BIPOLAR JUNCTION TRANSISTOR \u2014 structure, modes, amplifier and switch',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,290,120,8,C.panel,C.stroke,1.5);
  text(ctx,'NPN / PNP \u2014 three regions',195,66,11.5,C.head,'center','bold');
  text(ctx,'Emitter (heavily doped) \u2014 Base (thin,',195,88,10,C.dark,'center');
  text(ctx,'lightly doped) \u2014 Collector (moderate)',195,104,10,C.dark,'center');
  text(ctx,'BE junction forward, BC junction',195,122,10,C.dark,'center');
  text(ctx,'reverse (ACTIVE mode)',195,138,10,C.red,'center','bold');
  text(ctx,'IE = IB + IC  and  \u03b2 = IC/IB',195,156,11,C.dark,'center','bold');
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  [[60,200],[110,200],[160,200]].forEach(()=>{});
  ctx.strokeRect(90,190,60,26); ctx.strokeRect(150,190,26,26); ctx.strokeRect(176,190,60,26);
  text(ctx,'E',120,203,10,C.purple,'center','bold');
  text(ctx,'B',163,203,9,C.dark,'center','bold');
  text(ctx,'C',206,203,10,C.red,'center','bold');
  rrect(ctx,360,48,300,120,8,C.gfill,C.green,1.5);
  text(ctx,'CE AMPLIFIER (small signal)',510,66,11.5,C.green,'center','bold');
  text(ctx,'input at base, output at collector',510,88,10,C.dark,'center');
  text(ctx,'small IB ripple \u2192 large IC ripple',510,106,10,C.dark,'center');
  text(ctx,'voltage gain Av = \u2212\u03b2\u00b7RC/r\u2032e (180\u00b0 shift)',510,124,10,C.dark,'center');
  text(ctx,'biasing (Q-point) keeps it in the active region',510,142,10,C.red,'center');
  text(ctx,'output inverted AND magnified',510,158,10,C.gray,'center');
  rrect(ctx,680,48,270,120,8,C.ofill,C.orange,1.5);
  text(ctx,'TRANSISTOR AS SWITCH',815,66,11.5,C.red,'center','bold');
  text(ctx,'CUTOFF: IB \u2248 0 \u2192 IC \u2248 0 (open)',815,90,10,C.dark,'center');
  text(ctx,'SATURATION: IB high \u2192 VCE \u2248 0.2 V (closed)',815,108,10,C.dark,'center');
  text(ctx,'digital logic = fast switching',815,126,10,C.dark,'center');
  text(ctx,'amplifier = stay in active region',815,144,10,C.gray,'center');
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(40,260);ctx.lineTo(480,260);ctx.stroke();
  ctx.beginPath();ctx.moveTo(40,330);ctx.lineTo(40,180);ctx.stroke();
  ctx.strokeStyle=C.green;ctx.lineWidth=3;
  ctx.beginPath();
  for(let j=0;j<=420;j++){ const y=260-60*Math.sin(j/70*2*Math.PI); if(j===0)ctx.moveTo(50+j,y); else ctx.lineTo(50+j,y); }
  ctx.stroke();
  text(ctx,'input (base) \u2014 small',250,180,10.5,C.green,'center','bold');
  ctx.strokeStyle=C.purple;
  ctx.beginPath();
  for(let j=0;j<=420;j++){ const y=260-150*Math.sin(j/70*2*Math.PI); if(j===0)ctx.moveTo(50+j,y); else ctx.lineTo(50+j,y); }
  ctx.stroke();
  text(ctx,'output (collector) \u2014 larger, inverted',250,330,10.5,C.purple,'center','bold');
  rrect(ctx,520,180,430,100,8,C.pfill,C.purple,1.5);
  text(ctx,'THE THREE REGIONS ON ONE LINE',735,198,11.5,C.purple,'center','bold');
  text(ctx,'cutoff (off switch) \u2194 active (amplifier) \u2194 saturation (on switch)',735,222,11,C.dark,'center','bold');
  text(ctx,'switch application rides the two ENDS; amplifier rides the MIDDLE',735,244,10,C.red,'center');
  text(ctx,'\u03b2 = IC/IB links the small base current to the large collector current',735,262,10,C.dark,'center');
  band(ctx,W,300,'Lab link: the diode V-I experiment (LE-6) and transistor biasing share the same curve-reading discipline',C.green);
},

/* 5.1 Number systems, logic gates, Boolean algebra */
u5_gates(ctx,t,W,H,p={}){
  const a = Number(p.inA ?? 1) >= 0.5 ? 1 : 0;
  const b = Number(p.inB ?? 0) >= 0.5 ? 1 : 0;
  text(ctx,'DIGITAL LOGIC \u2014 number systems, logic gates & live truth simulator',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,46,240,134,8,C.panel,C.stroke,1.5);
  text(ctx,`LIVE TEST: A = ${a}, B = ${b}`,160,64,11,C.red,'center','bold');
  text(ctx,`AND=${a&b}   OR=${a|b}   XOR=${a^b}`,160,90,11,C.dark,'center','bold');
  text(ctx,`NAND=${1-(a&b)}  NOR=${1-(a|b)}  NOT(A)=${1-a}`,160,114,10.5,C.green,'center','bold');
  text(ctx,'1011\u2082 = B\u2081\u2086 = 11\u2081\u2080',160,144,10,C.head,'center');
  text(ctx,'1011\u2082 + 0110\u2082 = 10001\u2082',160,164,9.5,C.gray,'center');
  const gates=[['AND','1 if all 1',`Y=${a&b}`,C.stroke],['OR','1 if any 1',`Y=${a|b}`,C.green],['NOT','inverts',`A\u2032=${1-a}`,C.purple],
               ['NAND','universal',`Y=${1-(a&b)}`,C.orange],['NOR','universal',`Y=${1-(a|b)}`,C.orange],
               ['XOR','diff inputs',`Y=${a^b}`,C.stroke]];
  gates.forEach((g,i)=>{ const x=300+(i%3)*233, y=46+Math.floor(i/3)*72;
    rrect(ctx,x,y,215,62,8,i<3?C.gfill:C.ofill,g[3],1.4);
    text(ctx,g[0],x+60,y+20,11.5,g[3],'center','bold');
    text(ctx,g[1],x+145,y+20,9.5,C.dark,'center');
    text(ctx,g[2],x+60,y+42,11,C.red,'center','bold');
    text(ctx,i===3||i===4?'builds ANY gate':i===5?'sum bit of adder':'basic gate',x+145,y+42,9,C.gray,'center');
  });
  rrect(ctx,40,200,460,120,8,C.pfill,C.purple,1.5);
  text(ctx,'BOOLEAN ALGEBRA \u2014 the rules that shrink circuits',270,218,11.5,C.purple,'center','bold');
  text(ctx,'A\u00b70=0  A\u00b71=A  A+A\u2032=1  A\u00b7A\u2032=0  A+A=A  A\u00b7A=A',270,242,11,C.dark,'center');
  text(ctx,'De Morgan: (A\u00b7B)\u2032 = A\u2032+B\u2032   (A+B)\u2032 = A\u2032\u00b7B\u2032',270,264,11.5,C.red,'center','bold');
  text(ctx,'absorption: A + A\u00b7B = A \u2022 simplify THEN build the circuit',270,286,10,C.dark,'center');
  rrect(ctx,520,200,430,120,8,C.gfill,C.green,1.5);
  text(ctx,'TRUTH TABLE \u2192 GATE CIRCUIT',735,218,11.5,C.green,'center','bold');
  text(ctx,'1. write the table for every input combination',735,240,10,C.dark,'center');
  text(ctx,'2. expression from the rows where Y=1',735,258,10,C.dark,'center');
  text(ctx,'3. simplify with Boolean rules / De Morgan',735,276,10,C.dark,'center');
  text(ctx,'4. draw gates; verify by re-simulating the table',735,294,10,C.red,'center');
  const k=(t/3)%1; movingDot(ctx,60,330,930,330,t,C.orange,5,3);
  band(ctx,W,340,'Universal gates (NAND, NOR): any digital circuit can be built from them alone \u2014 the standard 5-mark question',C.green);
  band(ctx,W,370,'LED + 7-segment: common anode sinks vs common cathode sources \u2014 each segment is one LED with its own resistor',C.stroke);
},

/* 5.2 IC regulators, multimeter and CRO */
u5_ics(ctx,t,W,H){
  text(ctx,'IC REGULATORS (7805/7912), MULTIMETER AND CRO',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,300,130,8,C.ofill,C.orange,1.5);
  text(ctx,'IC 7805 (+5 V) / IC 7912 (\u221212 V)',200,66,11,C.red,'center','bold');
  text(ctx,'three-terminal linear regulators',200,88,10,C.dark,'center');
  text(ctx,'pins: IN \u2022 GND \u2022 OUT',200,106,10.5,C.red,'center','bold');
  text(ctx,'fixed positive (78xx) / negative (79xx)',200,124,10,C.dark,'center');
  text(ctx,'built-in thermal + current limiting',200,142,10,C.dark,'center');
  text(ctx,'use: bridge \u2192 filter \u2192 7805 \u2192 clean +5 V',200,160,10,C.gray,'center');
  rrect(ctx,370,48,300,130,8,C.gfill,C.green,1.5);
  text(ctx,'DIGITAL MULTIMETER (DMM)',520,66,11.5,C.green,'center','bold');
  text(ctx,'V, A, R + continuity, diode test, hFE',520,88,10,C.dark,'center');
  text(ctx,'DC/AC ranges \u2014 measure in PARALLEL',520,106,10,C.dark,'center');
  text(ctx,'for V, in SERIES for I (or clamp)',520,124,10,C.dark,'center');
  text(ctx,'auto-ranging; never measure R on a',520,142,10,C.red,'center');
  text(ctx,'live circuit',520,158,10,C.red,'center');
  rrect(ctx,690,48,260,130,8,C.pfill,C.purple,1.5);
  text(ctx,'CRO \u2014 the waveform eye',820,66,11.5,C.purple,'center','bold');
  text(ctx,'draws v(t) on screen: time/div,',820,88,10,C.dark,'center');
  text(ctx,'volts/div knobs',820,106,10,C.dark,'center');
  text(ctx,'reads amplitude, period, phase, shape',820,124,10,C.dark,'center');
  text(ctx,'probe \u00d71/\u00d710 attenuation',820,142,10,C.dark,'center');
  text(ctx,'non-destructive, high impedance',820,160,10,C.gray,'center');
  rrect(ctx,60,200,880,110,8,C.panel,C.stroke,1.5);
  text(ctx,'A COMPLETE BENCH CHAIN (how the lab experiments connect)',500,218,11.5,C.head,'center','bold');
  text(ctx,'230 V AC \u2192 transformer \u2192 bridge rectifier \u2192 C filter \u2192 7805 \u2192 steady +5 V rail for digital experiments',500,242,10.5,C.dark,'center');
  text(ctx,'DMM verifies the DC levels at each stage; CRO displays the ripple before the filter and the flatness after it',500,262,10.5,C.dark,'center');
  text(ctx,'measurement discipline: DMM for numbers, CRO for SHAPES \u2014 quote both in viva',500,282,10,C.red,'center');
  const k=(t/4)%1; movingDot(ctx,80,310,920,310,t,C.orange,5,4);
  band(ctx,W,330,'7805 vs 7912 in one line: same three pins, opposite polarity families (78xx positive, 79xx negative)',C.green);
},

/* 5.3 Sensors, transducers, power system layout */
u5_sensors(ctx,t,W,H){
  text(ctx,'SENSORS AND TRANSDUCERS + THE POWER SYSTEM LAYOUT',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,440,110,8,C.gfill,C.green,1.5);
  text(ctx,'SENSOR vs TRANSDUCER',270,66,11.5,C.green,'center','bold');
  text(ctx,'sensor: SENSES a physical quantity (thermistor,',270,88,10,C.dark,'center');
  text(ctx,'LDR, thermocouple, strain gauge, ultrasonic)',270,106,10,C.dark,'center');
  text(ctx,'transducer: CONVERTS one energy form to another',270,124,10,C.dark,'center');
  text(ctx,'\u2014 every sensor is a transducer, with signal conditioning',270,142,10,C.red,'center');
  const apps=[['temperature','thermistor/thermocouple \u2192 HVAC'],['light','LDR \u2192 street lights'],['position','LVDT \u2192 CNC'],['pressure','strain gauge \u2192 load cells']];
  apps.forEach((a,i)=>{ const x=50+i*225;
    rrect(ctx,x,170,210,50,8,i%2?C.ofill:C.panel,i%2?C.orange:C.stroke,1.3);
    text(ctx,a[0],x+105,186,10,i%2?C.orange:C.head,'center','bold');
    text(ctx,a[1],x+105,204,9,C.dark,'center');
  });
  const chain=[['GENERATION','alternators at power plants: 11-25 kV stepped UP to 220/400 kV','loss \u221d I\u00b2R \u2192 transmit at low current'],
               ['TRANSMISSION','high-voltage lines and substations over long distances','high V \u2192 low I \u2192 small losses'],
               ['DISTRIBUTION','stepped DOWN (33 kV \u2192 11 kV \u2192 415/230 V) to homes','transformers everywhere'],
               ['UTILISATION','motors, heaters, lights, electronics','the meter and the MCB guard the door']];
  chain.forEach((c2,i)=>{ const y=228+i*31;
    rrect(ctx,60,y,880,27,6,i%2?C.panel:C.gfill,i%2?C.stroke:C.green,1.3);
    text(ctx,c2[0],160,y+14,10,i%2?C.head:C.green,'center','bold');
    text(ctx,c2[1],520,y+14,9.5,C.dark,'center');
    text(ctx,c2[2],840,y+14,8.5,C.gray,'center');
    if(i<3) drawArrow(ctx,140,y+28,140,y+31,C.gray,1.5,4);
  });
  movingDot(ctx,80,352,920,352,t,C.orange,5,4);
  band(ctx,W,358,'Power sentence: generate at moderate V, step UP to travel, step DOWN to use \u2014 transformers make the whole grid possible',C.green);
  band(ctx,W,390,'Sensor example bank: thermistor (T), LDR (light), LVDT (position), strain gauge (force) \u2014 one line each is enough',C.stroke);
},

/* 5.4 Safety devices and earthing */
u5_safety(ctx,t,W,H,p={}){
  const fault = Number(p.fault ?? 1) >= 0.5;
  text(ctx,'ELECTRICAL SAFETY \u2014 fuse, MCB, MCCB and EARTHING',W/2,24,13,C.head,'center','bold');
  const dev=[['FUSE','thin wire melts on overcurrent','cheapest, single use, slow','one-time protection',C.gray,C.panel],
             ['MCB','miniature circuit breaker, trips magnetically/thermally','reusable, 0.5-125 A, homes','resettable switch',C.green,C.gfill],
             ['MCCB','moulded case breaker, adjustable trip','up to 2500 A, industry','high breaking capacity',C.orange,C.ofill],
             ['ELCB/RCCB','senses leakage to earth (mA)','protects PEOPLE not wiring','shock protection',C.purple,C.pfill]];
  dev.forEach((d,i)=>{ const x=40+i*232;
    rrect(ctx,x,48,215,110,8,d[5],d[4],1.5);
    text(ctx,d[0],x+107,66,11.5,d[4],'center','bold');
    text(ctx,d[1].split(' ').slice(0,4).join(' '),x+107,88,9,C.dark,'center');
    text(ctx,d[1].split(' ').slice(4).join(' '),x+107,100,9,C.dark,'center');
    text(ctx,d[2],x+107,118,9,C.dark,'center');
    text(ctx,d[3],x+107,140,9.5,d[4],'center','bold');
  });
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(60,180);ctx.lineTo(500,180);ctx.stroke();
  resSym(ctx,280,180,'LOAD');
  ctx.strokeStyle=fault?C.green:C.red;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(280,180);ctx.lineTo(280,220);ctx.lineTo(200,240);ctx.stroke();
  ctx.beginPath();ctx.moveTo(200,240);ctx.lineTo(180,260);ctx.stroke();
  for(let i=0;i<4;i++){ ctx.strokeStyle=fault?C.green:C.red;ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(180-6+ i*4,260);ctx.lineTo(172+ i*4,276);ctx.stroke(); }
  if (fault) {
    movingDot(ctx,280,180,200,240,t*1.5,C.green,5,2);
    text(ctx,'EARTH CONNECTED: fault current drains safely into earth (MCB/RCCB trips!)',280,300,10,C.green,'center','bold');
  } else {
    text(ctx,'EARTH BROKEN (UNSAFE): chassis sits at dangerous live voltage!',280,300,10,C.red,'center','bold');
  }
  rrect(ctx,540,170,420,140,8,C.ofill,C.orange,1.5);
  text(ctx,'SAFETY PRACTICES (the checklist)',750,188,11.5,C.red,'center','bold');
  text(ctx,'\u2022 ELCB/RCCB for people, MCB for cables, fuse as last resort',750,210,10,C.dark,'center');
  text(ctx,'\u2022 earthing keeps metal parts at 0 V \u2014 shock takes the fault path',750,228,10,C.dark,'center');
  text(ctx,'\u2022 one hand rule, dry insulating mats, discharge capacitors',750,246,10,C.dark,'center');
  text(ctx,'\u2022 never bypass the earth pin; ratings: choose MCB \u2265 load current',750,264,10,C.dark,'center');
  text(ctx,'\u2022 purpose of earthing: safety of PERSONS and stable reference voltage',750,284,10,C.red,'center');
  band(ctx,W,330,'Protection logic: overcurrent trips the breaker; earth LEAKAGE trips the RCCB \u2014 two different faults, two different devices',C.green);
  band(ctx,W,360,'Earthing methods: plate, pipe, strip \u2014 connected to the earth pit; resistance kept low for effective fault clearing',C.stroke);
},
}; /* end ANIMS */

/* ================= topic metadata ================= */
  const wrapped = {};
  for (const [key, fn] of Object.entries(RAW_ANIMS)) {
    wrapped[key] = (ctx, t, W, H, p) => {
      C = getPalette();
      fn(ctx, t, W, H, p);
    };
  }
  return wrapped;
}
