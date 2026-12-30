/* eslint-disable no-unused-vars */
import { rrect, text, drawArrow, pulse, dashLine, sineWave, movingDot, circ } from '../palette';

export function buildAnims(getPalette) {
  let C = getPalette();
/* ---- local helpers (beyond shell helpers rrect/text/drawArrow/pulse/dashLine/sineWave/movingDot/circ) ---- */
function band(ctx,W,y,label,color){
  const bw=Math.min(W-48,Math.max(520,label.length*7.8+64));
  rrect(ctx,(W-bw)/2,y,bw,30,8,color==='green'?C.gfill:C.panel,color,1.5);
  text(ctx,label,W/2,y+15,11,color,'center','bold');
}
function axes(ctx,x0,y0,w,h){
  ctx.strokeStyle=C.gray;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+w,y0);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x0,y0+h);ctx.lineTo(x0,y0+h-0.001);ctx.stroke();
  drawArrow(ctx,x0,y0,x0+w,y0,C.gray,1.5,6);
  drawArrow(ctx,x0,y0+h,x0,y0,C.gray,1.5,6);
}
function mat(ctx,x,y,rows,hi,cw,ch,fs){
  cw=cw||46;ch=ch||26;fs=fs||12;
  const H=rows.length*ch, W=cw*(rows[0].length||1);
  ctx.strokeStyle=C.dark;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(x+8,y);ctx.lineTo(x,y);ctx.lineTo(x,y+H);ctx.lineTo(x+8,y+H);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+W+4,y);ctx.lineTo(x+W+12,y);ctx.lineTo(x+W+12,y+H);ctx.lineTo(x+W+4,y+H);ctx.stroke();
  rows.forEach((r,i)=>{ r.forEach((v,j)=>{
    const isHi = hi && hi.some(p=>p[0]===i&&p[1]===j);
    text(ctx,String(v),x+j*cw+22,y+i*ch+ch/2,fs,isHi?C.red:C.dark,'center',isHi?'bold':'normal');
    if(isHi) circ(ctx,x+j*cw+22,y+i*ch+ch/2,11,null,C.orange,1.5);
  });});
}
function tagbox(ctx,x,y,w,label,color,fill){
  rrect(ctx,x,y,w,26,6,fill||C.panel,color,1.5);
  text(ctx,label,x+w/2,y+13,11,color,'center','bold');
}

const RAW_ANIMS = {

/* 1.1 Rank by echelon and normal form */
u1_rank(ctx,t,W,H){
  text(ctx,'RANK OF A MATRIX — elementary row operations never change the rank',W/2,26,13,C.head,'center','bold');
  const A=[[1,2,3],[2,4,7],[3,7,11]];
  const A1=[[1,2,3],[0,0,1],[0,1,2]];
  const A2=[[1,2,3],[0,1,2],[0,0,1]];
  const y0=70;
  mat(ctx,60,y0,A,[[0,0]],48,28,12); text(ctx,'A (given)',110,y0+92,11,C.gray,'center');
  mat(ctx,290,y0,A1,[[0,0],[1,2]],48,28,12); text(ctx,'after R2-2R1, R3-3R1',340,y0+92,11,C.gray,'center');
  mat(ctx,560,y0,A2,[[0,0],[1,1],[2,2]],48,28,12); text(ctx,'swap R2 and R3: ECHELON',610,y0+92,11,C.gray,'center');
  const k=(t/3)%1;
  movingDot(ctx,175,y0+40,275,y0+40,t,C.orange,5,3);
  movingDot(ctx,445,y0+40,545,y0+40,t+1.5,C.orange,5,3);
  tagbox(ctx,150,y0-30,110,'R2\u2192R2-2R1',C.stroke); tagbox(ctx,420,y0-30,110,'R3\u2192R3-R2',C.stroke);
  text(ctx,'rank = number of non-zero rows = 3  (leading 1s stagger down-right)',W/2,y0+125,12,C.dark,'center','bold');
  rrect(ctx,150,225,320,110,8,C.pfill,C.purple,1.5);
  text(ctx,'NORMAL (canonical) FORM',310,245,12,C.purple,'center','bold');
  mat(ctx,190,262,[[1,0,0],[0,1,0],[0,0,0]],null,40,22,11);
  text(ctx,'[ I r | 0 ]',400,275,12,C.dark,'center','bold');
  text(ctx,'[ 0   | 0 ]',400,300,12,C.dark,'center','bold');
  text(ctx,'size of Ir = rank r',310,326,10.5,C.gray,'center');
  rrect(ctx,530,225,320,110,8,C.gfill,C.green,1.5);
  text(ctx,'RANK BY INSPECTION RULES',690,245,12,C.green,'center','bold');
  text(ctx,'\u2022 Row echelon: count non-zero rows',690,265,10.5,C.dark,'center');
  text(ctx,'\u2022 Normal form: size of the identity block',690,283,10.5,C.dark,'center');
  text(ctx,'\u2022 rank \u2264 min(m, n) for any m\u00d7n matrix',690,301,10.5,C.dark,'center');
  text(ctx,'\u2022 Elementary row AND column ops keep rank',690,319,10.5,C.dark,'center');
  band(ctx,W,355,'Exam trace: write every row operation beside the matrix — each op costs one mark if missing',C.green);
},

/* 1.2 Consistency of a linear system */
u1_consist(ctx,t,W,H){
  text(ctx,'CONSISTENCY OF AX = B — compare rank(A) with rank([A | B])',W/2,26,13,C.head,'center','bold');
  rrect(ctx,60,60,220,54,8,C.panel,C.stroke,1.5);
  text(ctx,'System AX = B',170,80,12,C.head,'center','bold');
  text(ctx,'n unknowns, m equations',170,98,10.5,C.dark,'center');
  drawArrow(ctx,280,87,340,87,C.stroke,2);
  rrect(ctx,340,60,240,54,8,C.ofill,C.orange,1.5);
  text(ctx,'Compute both ranks',460,80,12,C.red,'center','bold');
  text(ctx,'r(A) and r([A | B])',460,98,10.5,C.dark,'center');
  drawArrow(ctx,580,87,640,87,C.stroke,2);
  const p=pulse(t,1.6);
  rrect(ctx,640,60,300,54,8,C.panel2,C.stroke,1.5+0.8*p);
  text(ctx,'Compare r(A) vs r([A | B])',790,80,12,C.head,'center','bold');
  text(ctx,'Rouch\u00e9-Capelli test',790,98,10.5,C.dark,'center');
  const b=(t/2.8)%1; movingDot(ctx,60,115,940,115,t,C.orange,5,2.8);
  const rows=[
    ['r(A) \u2260 r([A|B])','INCONSISTENT — no solution','\u201csum row gives 0 = 5\u201d',C.red,C.ofill],
    ['r(A) = r([A|B]) = n','CONSISTENT — UNIQUE solution','n = number of unknowns',C.green,C.gfill],
    ['r(A) = r([A|B]) < n','CONSISTENT — INFINITE solutions','n \u2212 r free parameters',C.purple,C.pfill]];
  rows.forEach((r,i)=>{ const y=140+i*62;
    rrect(ctx,60,y,880,54,8,r[4],r[3],1.5);
    circ(ctx,88,y+27,13,r[3],C.paper,2); text(ctx,String(i+1),88,y+27,12,C.paper,'center','bold');
    text(ctx,r[0],200,y+20,12,C.dark,'center','bold');
    text(ctx,r[1],560,y+20,12,r[3],'center','bold');
    text(ctx,r[2],830,y+20,10.5,C.gray,'center');
    text(ctx,i===0?'\u2022 example: x+y=2, 2x+2y=5':(i===1?'\u2022 write the single answer vector':'\u2022 set x3 = k, express the rest'),200,y+40,10.5,C.gray,'center');
  });
  band(ctx,W,340,'Homogeneous AX = 0 is ALWAYS consistent: trivial X = 0, and non-trivial only when r(A) < n',C.green);
},

/* 1.3 Eigenvalues, Cayley-Hamilton, diagonalization */
u1_eigen(ctx,t,W,H){
  text(ctx,'EIGENVALUES \u2192 CAYLEY-HAMILTON \u2192 DIAGONALIZATION',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,52,300,120,8,C.panel,C.stroke,1.5);
  text(ctx,'1. CHARACTERISTIC EQUATION',190,72,11.5,C.head,'center','bold');
  text(ctx,'|A \u2212 \u03bbI| = 0',190,94,13,C.dark,'center','bold');
  text(ctx,'for 2\u00d72: \u03bb\u00b2 \u2212 (trace)\u03bb + det = 0',190,118,10.5,C.dark,'center');
  text(ctx,'roots \u03bb1, \u03bb2 are the eigenvalues',190,138,10.5,C.gray,'center');
  rrect(ctx,355,52,300,120,8,C.gfill,C.green,1.5);
  text(ctx,'2. CAYLEY-HAMILTON',505,72,11.5,C.green,'center','bold');
  text(ctx,'A satisfies its own equation:',505,94,10.5,C.dark,'center');
  text(ctx,'A\u00b2 \u2212 (tr A)A + (det A)I = 0',505,114,12,C.dark,'center','bold');
  text(ctx,'use it to find A\u00b3, A\u2074 ... and A\u207b\u00b9',505,136,10.5,C.gray,'center');
  rrect(ctx,670,52,290,120,8,C.pfill,C.purple,1.5);
  text(ctx,'3. DIAGONALIZATION',815,72,11.5,C.purple,'center','bold');
  text(ctx,'A = P D P\u207b\u00b9',815,94,13,C.dark,'center','bold');
  text(ctx,'P = eigenvectors as columns',815,118,10.5,C.dark,'center');
  text(ctx,'D = eigenvalues on the diagonal',815,138,10.5,C.dark,'center');
  const k=(t/3)%1;
  movingDot(ctx,340,112,355,112,t,C.orange,5,3);
  movingDot(ctx,655,112,670,112,t+1.5,C.orange,5,3);
  rrect(ctx,40,192,920,120,8,C.ofill,C.orange,1.5);
  text(ctx,'WORKED CHAIN — write these lines in this order for full marks',500,210,11.5,C.red,'center','bold');
  text(ctx,'char. eq.:  \u03bb\u00b2 \u2212 5\u03bb + 6 = 0   \u2192   \u03bb = 2, 3',300,232,12,C.dark,'center');
  text(ctx,'C-H:  A\u00b2 \u2212 5A + 6I = 0   \u21d2   A\u00b3 = 5A\u00b2 \u2212 6A = 19A \u2212 30I',300,254,12,C.dark,'center');
  text(ctx,'A\u207b\u00b9:  multiply A\u00b2 \u2212 5A + 6I = 0 by A\u207b\u00b9   \u21d2   A\u207b\u00b9 = (5I \u2212 A)/6',300,276,12,C.dark,'center');
  text(ctx,'power:  A\u1d4f = P D\u1d4f P\u207b\u00b9  with  D\u1d4f = diag(\u03bb1\u1d4f, \u03bb2\u1d4f)',300,298,12,C.dark,'center');
  band(ctx,W,338,'Distinct eigenvalues \u21d2 diagonalizable; repeated \u03bb may still work if enough independent eigenvectors',C.green);
},

/* 1.4 Quadratic forms */
u1_qform(ctx,t,W,H){
  text(ctx,'QUADRATIC FORM Q = X\u1d40AX — nature from the eigenvalue signs',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,50,290,105,8,C.panel,C.stroke,1.5);
  text(ctx,'THE FORM',185,68,11.5,C.head,'center','bold');
  text(ctx,'Q = a x\u00b2 + 2h xy + b y\u00b2',185,90,12,C.dark,'center','bold');
  text(ctx,'matrix A = [ a  h ; h  b ]  (symmetric)',185,112,10.5,C.dark,'center');
  text(ctx,'eigenvalues \u03bb1, \u03bb2 decide everything',185,134,10.5,C.gray,'center');
  const rows=[['\u03bb1 > 0, \u03bb2 > 0','POSITIVE DEFINITE','Q > 0 for all X \u2260 0',C.green,C.gfill],
              ['\u03bb1 < 0, \u03bb2 < 0','NEGATIVE DEFINITE','Q < 0 for all X \u2260 0',C.red,C.ofill],
              ['\u03bb1, \u03bb2 opposite signs','INDEFINITE','Q takes both signs',C.purple,C.pfill],
              ['one \u03bb = 0','SEMI-DEFINITE','degenerate direction',C.gray,C.panel]];
  rows.forEach((r,i)=>{ const y=50+i*50;
    rrect(ctx,360,y,330,44,8,r[4],r[3],1.5);
    text(ctx,r[0],470,y+15,11,C.dark,'center','bold');
    text(ctx,r[1],610,y+15,11,r[3],'center','bold');
    text(ctx,r[2],600,y+33,10,C.gray,'center');
  });
  rrect(ctx,720,50,240,200,8,C.pfill,C.purple,1.5);
  text(ctx,'ORTHOGONAL REDUCTION',840,70,11.5,C.purple,'center','bold');
  text(ctx,'X = C Y,  C orthogonal',840,94,11.5,C.dark,'center','bold');
  text(ctx,'(C\u1d40C = I, columns = unit',840,112,10,C.gray,'center');
  text(ctx,'eigenvectors of A)',840,126,10,C.gray,'center');
  text(ctx,'Q = \u03bb1 y1\u00b2 + \u03bb2 y2\u00b2',840,152,12.5,C.purple,'center','bold');
  text(ctx,'canonical form — no cross',840,176,10.5,C.dark,'center');
  text(ctx,'term; coefficients are the \u03bb',840,192,10.5,C.dark,'center');
  text(ctx,'rank(A) = # non-zero \u03bb',840,216,10.5,C.dark,'center');
  text(ctx,'index = # negative \u03bb',840,234,10.5,C.dark,'center');
  const k=(t/3)%1; movingDot(ctx,330,102,360,102,t,C.orange,5,3);
  band(ctx,W,270,'Shortcut for 2\u00d72: tr A = \u03bb1+\u03bb2 and det A = \u03bb1\u03bb2 — sign of det and tr alone classify the form',C.green);
  band(ctx,W,300,'Principal axes: the eigenvector directions are the axes of the conic Q = const (ellipse/hyperbola)',C.stroke);
},

/* 2.1 Successive differentiation and Leibnitz theorem */
u2_leibnitz(ctx,t,W,H){
  text(ctx,'LEIBNIZ THEOREM — nth derivative of a product',W/2,26,13,C.head,'center','bold');
  rrect(ctx,80,55,840,74,8,C.panel,C.stroke,2);
  text(ctx,'(u v)\u2099 = C(n,0) u\u2099 v + C(n,1) u\u2099\u208b\u2081 v\u2081 + ... + C(n,k) u\u2099\u208b\u1d4f v\u1d4f + ... + C(n,n) u v\u2099',500,85,13.5,C.head,'center','bold');
  text(ctx,'same shape as the binomial expansion — coefficients C(n,k) = n!/(k!(n\u2212k)!)',500,116,11,C.gray,'center');
  const cells=[[80,'u\u2099','v','pair u\u2099 with v\u2070'],[300,'u\u2099\u208b\u2081','v\u2081','drop one more u, raise v'],[520,'u\u2099\u208b\u2082','v\u2082','\u2026'],[740,'u','v\u2099','last term: u with v\u2099']];
  cells.forEach((c,i)=>{ const y=150+ (i%2)*0;
    rrect(ctx,c[0],150,190,64,8,i%2?C.pfill:C.gfill,i%2?C.purple:C.green,1.5);
    text(ctx,c[1],c[0]+95,172,14,C.dark,'center','bold');
    text(ctx,c[2],c[0]+95,192,13,C.dark,'center');
    text(ctx,'C(n,'+i+')',c[0]+95,150+80,10.5,C.gray,'center');
  });
  const k=(t/4)%1; const xs=[175,395,615,835];
  movingDot(ctx,xs[Math.floor(k*4)],145,xs[Math.min(3,Math.floor(k*4)+1)],145,t,C.orange,5,4);
  rrect(ctx,80,240,420,105,8,C.gfill,C.green,1.5);
  text(ctx,'STANDARD RESULT (memorise)',290,258,11.5,C.green,'center','bold');
  text(ctx,'y = x\u00b2 e\u02e3   \u21d2   y\u2099 = e\u02e3( x\u00b2 + 2nx + n(n\u22121) )',290,282,12,C.dark,'center','bold');
  text(ctx,'take u = x\u00b2 (only two derivatives live), v = e\u02e3',290,304,10.5,C.dark,'center');
  text(ctx,'every u\u2099\u208b\u1d4f with k \u2265 3 vanishes — series stops',290,322,10.5,C.gray,'center');
  rrect(ctx,540,240,380,105,8,C.ofill,C.orange,1.5);
  text(ctx,'OTHER EXAM FAVOURITES',730,258,11.5,C.red,'center','bold');
  text(ctx,'y = e\u02e3 sin x  \u2192  y\u2099 = (\u221a2)\u207f e\u02e3 sin(x + n\u03c0/4)',730,280,11,C.dark,'center');
  text(ctx,'y = (ax+b)/(cx+d) \u2192 y\u2099 = (\u22121)\u207f\u207b\u00b9 c\u207f\u207b\u00b9n! (cx+d)\u207b\u207f',730,300,11,C.dark,'center');
  text(ctx,'build from y\u2081, y\u2082 and then PROVE by Leibniz induction',730,320,10.5,C.gray,'center');
  band(ctx,W,360,'Pick u = the factor that dies after few derivatives, v = the never-dying factor (e\u02e3, sin, cos)',C.green);
},

/* 2.2 Mean value theorems */
u2_mvt(ctx,t,W,H){
  text(ctx,'ROLLE  \u2192  LAGRANGE  \u2192  CAUCHY — one picture each',W/2,24,13,C.head,'center','bold');
  const bx=40;
  rrect(ctx,bx,50,300,210,8,C.panel,C.stroke,1.5);
  text(ctx,'ROLLE: f(a) = f(b)',bx+150,66,11.5,C.head,'center','bold');
  axes(ctx,bx+40,140,220,150);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(bx+50,120);ctx.bezierCurveTo(bx+110,60,bx+210,60,bx+270,120);ctx.stroke();
  circ(ctx,bx+50,120,5,C.orange,C.red,1.5); circ(ctx,bx+270,120,5,C.orange,C.red,1.5);
  const cx=bx+150; 
  ctx.strokeStyle=C.red;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-30,96);ctx.lineTo(cx+30,96);ctx.stroke();
  circ(ctx,cx,96,5,C.paper,C.red,2);
  text(ctx,'tangent parallel to x-axis at \u03be',bx+150,86,10,C.red,'center');
  text(ctx,'f\u2032(\u03be) = 0',bx+150,175,12,C.dark,'center','bold');
  text(ctx,'needs: continuous on [a,b],',bx+150,197,10,C.gray,'center');
  text(ctx,'differentiable on (a,b), f(a)=f(b)',bx+150,212,10,C.gray,'center');
  rrect(ctx,360,50,300,210,8,C.gfill,C.green,1.5);
  text(ctx,'LAGRANGE: the slope theorem',510,66,11.5,C.green,'center','bold');
  axes(ctx,400,140,220,150);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(415,150);ctx.bezierCurveTo(470,80,560,90,605,120);ctx.stroke();
  circ(ctx,415,150,5,C.orange,C.red,1.5); circ(ctx,605,120,5,C.orange,C.red,1.5);
  ctx.strokeStyle=C.purple;ctx.setLineDash([5,4]);ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(405,158);ctx.lineTo(615,103);ctx.stroke();ctx.setLineDash([]);
  const pk=(t/3)%1; movingDot(ctx,415,150,605,120,t,C.orange,4,3);
  text(ctx,'chord A\u2192B slope = [f(b)\u2212f(a)]/(b\u2212a)',510,86,10,C.purple,'center');
  text(ctx,'f\u2032(\u03be) = chord slope somewhere',510,175,11.5,C.dark,'center','bold');
  text(ctx,'Rolle is the special case f(a)=f(b)',510,197,10,C.gray,'center');
  rrect(ctx,680,50,280,210,8,C.pfill,C.purple,1.5);
  text(ctx,'CAUCHY: two functions',820,66,11.5,C.purple,'center','bold');
  axes(ctx,720,140,200,150);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(735,160);ctx.bezierCurveTo(780,70,860,70,895,130);ctx.stroke();
  circ(ctx,735,160,5,C.orange,C.red,1.5); circ(ctx,895,130,5,C.orange,C.red,1.5);
  ctx.strokeStyle=C.red;ctx.setLineDash([5,4]);ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(725,170);ctx.lineTo(905,118);ctx.stroke();ctx.setLineDash([]);
  text(ctx,'[f(b)\u2212f(a)]/[g(b)\u2212g(a)] = f\u2032(\u03be)/g\u2032(\u03be)',820,175,11,C.dark,'center','bold');
  text(ctx,'g\u2032(\u03be) \u2260 0 on (a,b); Lagrange',820,197,10,C.gray,'center');
  text(ctx,'recovered when g(x) = x',820,212,10,C.gray,'center');
  band(ctx,W,290,'Verification questions: state hypotheses FIRST, then find the \u03be value — hypothesis lines carry marks',C.green);
  band(ctx,W,320,'Typical trap: f(x) = |x| on [\u22121,1] fails differentiability at 0, so Rolle does not apply',C.orange);
},

/* 2.3 Indeterminate forms and L'Hopital */
u2_lhopital(ctx,t,W,H){
  text(ctx,'L\u2019H\u00d4PITAL — only 0/0 and \u221e/\u221e qualify directly; convert everything else',W/2,24,13,C.head,'center','bold');
  const forms=[['0/0','direct','\u221e/\u221e','direct'],['0\u00b7\u221e','= \u221e/(1/0)','\u221e\u2212\u221e','common denominator'],
               ['1^\u221e','e^(lim (f\u22121)\u00b7g)','0\u2070','e^(lim g\u00b7ln f)'],['\u221e\u2070','e^(lim g\u00b7ln f)','\u2212','\u2212']];
  forms.forEach((f,i)=>{ const col=i%2, row=Math.floor(i/2); const x=40+col*480, y=52+row*86;
    rrect(ctx,x,y,455,78,8,col?C.pfill:C.panel,col?C.purple:C.stroke,1.5);
    text(ctx,f[0],x+60,y+24,14,col?C.purple:C.head,'center','bold');
    text(ctx,f[1],x+180,y+24,11,C.dark,'center');
    text(ctx,f[2],x+300,y+24,14,col?C.purple:C.head,'center','bold');
    text(ctx,f[3],x+395,y+24,10.5,C.dark,'center');
    text(ctx,'convert first, then differentiate numerator and denominator separately',x+227,y+52,10,C.gray,'center');
  });
  rrect(ctx,40,220,560,110,8,C.gfill,C.green,1.5);
  text(ctx,'WORKED:  lim (1\u2212cos x)/x\u00b2  as x\u21920  [0/0]',320,238,11.5,C.green,'center','bold');
  text(ctx,'step 1:  \u2192  sin x / 2x   (differentiate top and bottom separately!)',320,262,11.5,C.dark,'center');
  text(ctx,'step 2:  \u2192  cos x / 2  \u2192  1/2',320,284,11.5,C.dark,'center','bold');
  text(ctx,'never differentiate the QUOTIENT as a whole — that is the classic lost mark',320,308,10.5,C.red,'center');
  rrect(ctx,620,220,340,110,8,C.ofill,C.orange,1.5);
  text(ctx,'SERIES VERSION (stronger)',790,238,11.5,C.red,'center','bold');
  text(ctx,'expand sin x, cos x, e\u02e3, ln(1+x)',790,260,11,C.dark,'center');
  text(ctx,'to the needed order — works when',790,280,11,C.dark,'center');
  text(ctx,'L\u2019Hopital loops forever',790,300,11,C.dark,'center');
  text(ctx,'e.g. lim tan x / x = 1 in one line',790,318,10.5,C.gray,'center');
  const k=(t/2.5)%1; movingDot(ctx,105,392,895,392,t,C.orange,5,2.5);
  band(ctx,W,340,'Chain: identify form \u2192 convert \u2192 d/dx top and bottom \u2192 substitute \u2192 repeat only if still indeterminate',C.green);
},

/* 2.4 Tangents, normals and curvature */
u2_curvature(ctx,t,W,H){
  text(ctx,'TANGENT, NORMAL AND CURVATURE at a point of a curve',W/2,24,13,C.head,'center','bold');
  axes(ctx,60,120,360,240);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(80,110);ctx.bezierCurveTo(160,40,300,60,400,140);ctx.stroke();
  const px=250,py=68;
  circ(ctx,px,py,6,C.orange,C.red,2); text(ctx,'P(x,y)',px+40,py-10,11,C.red,'center','bold');
  ctx.strokeStyle=C.red;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(px-90,py+38);ctx.lineTo(px+90,py-38);ctx.stroke();
  text(ctx,'tangent: dy/dx = m',px+95,py-42,10.5,C.red,'center','bold');
  ctx.strokeStyle=C.purple;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(px-55,py-52);ctx.lineTo(px+55,py+50);ctx.stroke();
  text(ctx,'normal: slope \u22121/m',px-95,py-60,10.5,C.purple,'center','bold');
  text(ctx,'y \u2212 y\u2081 = m(x \u2212 x\u2081)  and  y \u2212 y\u2081 = (\u22121/m)(x \u2212 x\u2081)',240,205,12,C.dark,'center','bold');
  text(ctx,'polar tangent: tan \u03c6 = r d\u03b8/dr \u21d2 p = r sin \u03c6 (pedal)',240,228,11,C.gray,'center');
  rrect(ctx,470,50,470,180,8,C.gfill,C.green,1.5);
  text(ctx,'CURVATURE \u03ba — how fast the tangent TURNS',705,68,11.5,C.green,'center','bold');
  text(ctx,'\u03ba = |y\u2032\u2032| / (1 + y\u2032\u00b2)^3/^2',705,94,14,C.dark,'center','bold');
  text(ctx,'radius of curvature  \u03c1 = 1/\u03ba',705,120,12.5,C.dark,'center','bold');
  text(ctx,'circle of curvature: radius \u03c1, centre on the normal',705,142,11,C.dark,'center');
  text(ctx,'at (x\u2081,y\u2081): centre = ( x\u2081 \u2212 y\u2032(1+y\u2032\u00b2)/y\u2032\u2032 , y\u2081 + (1+y\u2032\u00b2)/y\u2032\u2032 )',705,164,10.5,C.dark,'center');
  text(ctx,'Chord of curvature (parallel to x-axis) = 2\u03c1 cos \u03c8',705,186,10.5,C.gray,'center');
  circ(ctx,px+55,py+55,55,null,C.amber,2);
  text(ctx,'\u03c1',px+55,py+55,12,C.amber,'center','bold');
  rrect(ctx,470,240,470,110,8,C.panel,C.stroke,1.5);
  text(ctx,'PARAMETRIC CURVES x(t), y(t)',705,258,11.5,C.head,'center','bold');
  text(ctx,'\u03ba = ( x\u2032 y\u2032\u2032 \u2212 y\u2032 x\u2032\u2032 ) / ( x\u2032\u00b2 + y\u2032\u00b2 )^3/^2',705,282,12.5,C.dark,'center','bold');
  text(ctx,'for r = f(\u03b8):  \u03ba = (r\u00b2 + 2r\u2032\u00b2 \u2212 r r\u2032\u2032)/(r\u00b2 + r\u2032\u00b2)^3/^2',705,306,11.5,C.dark,'center');
  text(ctx,'straight line: \u03ba = 0;  circle radius R: \u03ba = 1/R',705,328,10.5,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,80,110,400,140,t,C.orange,5,3);
  band(ctx,W,368,'Check answers with the two anchors: line \u03ba = 0 and circle \u03ba = 1/R — every curve problem ends there',C.green);
},

/* 3.1 Euler theorem on homogeneous functions */
u3_euler(ctx,t,W,H){
  text(ctx,'EULER\u2019S THEOREM for homogeneous functions',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,50,420,90,8,C.panel,C.stroke,1.5);
  text(ctx,'HOMOGENEOUS OF DEGREE n',260,68,11.5,C.head,'center','bold');
  text(ctx,'f(tx, ty) = t\u207f f(x, y)',260,94,14,C.dark,'center','bold');
  text(ctx,'test: every term of f has total degree n',260,120,10.5,C.gray,'center');
  rrect(ctx,510,50,430,90,8,C.gfill,C.green,1.5);
  text(ctx,'EULER (first order)',725,68,11.5,C.green,'center','bold');
  text(ctx,'x f_x + y f_y = n f',725,94,14,C.dark,'center','bold');
  text(ctx,'m variables: \u03a3 x\u1d62 f_x\u1d62 = n f',725,120,11.5,C.dark,'center');
  const k=(t/3)%1; movingDot(ctx,470,95,510,95,t,C.orange,5,3);
  rrect(ctx,50,155,420,110,8,C.pfill,C.purple,1.5);
  text(ctx,'PROOF SKETCH (1 line, quote it)',260,172,11.5,C.purple,'center','bold');
  text(ctx,'put X = tx in f(tx,ty) = t\u207f f and',260,194,11,C.dark,'center');
  text(ctx,'differentiate both sides w.r.t. t,',260,212,11,C.dark,'center');
  text(ctx,'then set t = 1 — the \u2022 chain rule gives Euler',260,230,11,C.dark,'center');
  text(ctx,'works for any number of variables',260,248,10.5,C.gray,'center');
  rrect(ctx,510,155,430,110,8,C.ofill,C.orange,1.5);
  text(ctx,'SECOND-ORDER EXTENSION',725,172,11.5,C.red,'center','bold');
  text(ctx,'x\u00b2 f_xx + 2xy f_xy + y\u00b2 f_yy = n(n\u22121) f',725,196,12,C.dark,'center','bold');
  text(ctx,'deduced by applying Euler again to f_x',725,220,10.5,C.dark,'center');
  text(ctx,'with degree n\u22121 (then n\u2192n\u22121)',725,240,10.5,C.gray,'center');
  rrect(ctx,240,285,520,60,8,C.panel2,C.stroke,1.5);
  text(ctx,'example: f = (x+y)/(x\u2212y) \u2192 degree 0 \u21d2 x f_x + y f_y = 0',500,307,12,C.head,'center','bold');
  text(ctx,'check homogeneity degree FIRST — the degree is the whole answer',500,330,10.5,C.gray,'center');
  band(ctx,W,375,'Composite trap: u = f(y/x, z/x) is homogeneous; then x u_x + y u_y + z u_z = 0 by degree 0',C.green);
},

/* 3.2 Limit, continuity, differentiability in several variables */
u3_lcd(ctx,t,W,H){
  text(ctx,'LIMITS IN TWO VARIABLES — path dependence is the whole story',W/2,24,13,C.head,'center','bold');
  axes(ctx,80,130,380,240);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(80,370,170,1.5*Math.PI,2*Math.PI);ctx.stroke();
  circ(ctx,80,370,6,C.orange,C.red,2); text(ctx,'(0,0) point in question',170,390,11,C.red,'center','bold');
  ctx.strokeStyle=C.green;ctx.setLineDash([6,4]);
  ctx.beginPath();ctx.moveTo(85,365);ctx.lineTo(240,230);ctx.stroke();
  ctx.strokeStyle=C.purple;
  ctx.beginPath();ctx.moveTo(85,365);ctx.lineTo(250,320);ctx.stroke();
  ctx.setLineDash([]);
  text(ctx,'path 1: y = m x',240,222,11,C.green,'center','bold');
  text(ctx,'path 2: y = k x\u00b2',255,312,11,C.purple,'center','bold');
  text(ctx,'two paths \u21d2 two different values \u21d2 LIMIT DOES NOT EXIST',270,60,12.5,C.red,'center','bold');
  text(ctx,'sin(x\u00b2+y\u00b2)/(x\u00b2+y\u00b2) \u2192 1 on every path (exists);',270,84,11,C.gray,'center');
  text(ctx,'xy/(x\u00b2+y\u00b2) \u2192 m/(1+m\u00b2), depends on m (fails)',270,104,11,C.gray,'center');
  const steps=[['1','LIMIT','approach along every straight path y = m x and curved paths; all must agree'],
               ['2','CONTINUITY','lim = f(a,b): the approached value equals the defined value at the point'],
               ['3','PARTIALS','f_x, f_y exist as one-variable limits in each axis direction'],
               ['4','DIFF\u1d40','f differentiable when df = f_x dx + f_y dy + o(\u221a(dx\u00b2+dy\u00b2)); continuity of partials suffices']];
  steps.forEach((s,i)=>{ const y=150+i*62;
    rrect(ctx,520,y,420,54,8,i%2?C.gfill:C.panel,i%2?C.green:C.stroke,1.5);
    circ(ctx,548,y+27,14,i%2?C.green:C.stroke,C.paper,2);
    text(ctx,s[0],548,y+27,12,C.paper,'center','bold');
    text(ctx,s[1],640,y+20,12,i%2?C.green:C.head,'center','bold');
    text(ctx,s[2].slice(0,44),780,y+20,10,C.dark,'center');
    text(ctx,s[2].slice(44),780,y+38,10,C.dark,'center');
  });
  band(ctx,W,405,'Disprove a limit: ONE path with a different value is enough. Prove one: squeeze theorem or polar bounds',C.green);
},

/* 3.3 Taylor's theorem of several variables */
u3_taylor(ctx,t,W,H){
  text(ctx,'TAYLOR EXPANSION of f(x,y) about a point (a, b)',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,50,900,120,8,C.panel,C.stroke,2);
  text(ctx,'f(a+h, b+k) = f(a,b) + [h f_x + k f_y](a,b) + 1/2![ h\u00b2 f_xx + 2hk f_xy + k\u00b2 f_yy ](a,b) + 1/3![...] + ...',500,80,13,C.head,'center','bold');
  text(ctx,'Maclaurin: the (a,b) = (0,0) case',500,108,11.5,C.dark,'center');
  text(ctx,'remainders: Lagrange form absorbs the tail into the (n+1)-th derivative at an intermediate point; Leibniz form keeps an explicit R\u2099',500,132,10.5,C.gray,'center');
  const boxes=[[90,'f(a,b)','constant anchor',C.stroke,C.panel],[330,'h f_x + k f_y','first-order slope',C.green,C.gfill],[570,'1/2![h\u00b2f_xx+2hk f_xy+k\u00b2f_yy]','second-order bend',C.purple,C.pfill],[810,'1/3! [h f_x + k f_y]\u00b3','operator form \u2022 compact',C.orange,C.ofill]];
  boxes.forEach((b,i)=>{ const x=b[0], w=200;
    rrect(ctx,x-70,190,w,84,8,b[4],b[3],1.5);
    text(ctx,b[1],x,212,11.5,b[3],'center','bold');
    const words=b[2].split(' ');
    text(ctx,words[0],x,236,9.5,C.gray,'center');
    text(ctx,words.slice(1).join(' '),x,250,9.5,C.gray,'center');
    if(i<3) drawArrow(ctx,x+130,232,x+150,232,C.gray,1.5,6);
  });
  const k=(t/4)%1; movingDot(ctx,120,232,860,232,t,C.orange,5,4);
  rrect(ctx,140,290,720,64,8,C.ofill,C.orange,1.5);
  text(ctx,'OPERATOR NOTATION saves space in the exam:  [h\u2202/\u2202x + k\u2202/\u2202y]\u207f f(a,b) / n!',500,312,12.5,C.dark,'center','bold');
  text(ctx,'write n = 1, 2, 3 terms explicitly, then \u201c+ \u2026 to R\u2099\u201d',500,334,10.5,C.gray,'center');
  band(ctx,W,375,'Uses: local maxima/minima second-order test, error estimates, small-approximation physics models',C.green);
},

/* 3.4 Maxima/minima and Lagrange multipliers */
u3_maxlag(ctx,t,W,H,params){
  const rVal = Number(params?.r ?? 4);
  const sVal = Number(params?.s ?? 2);
  const tVal = Number(params?.t_yy ?? 3);
  const disc = rVal * tVal - sVal * sVal;
  const regimeIdx = disc > 0 ? (rVal < 0 ? 0 : 1) : disc < 0 ? 2 : 3;
  const regimeName = ['LOCAL MAXIMUM', 'LOCAL MINIMUM', 'SADDLE POINT', 'TEST FAILS'][regimeIdx];
  text(ctx,`FREE EXTREMUM (r=${rVal}, s=${sVal}, t=${tVal} => D=${disc.toFixed(1)} : ${regimeName}) & LAGRANGE`,W/2,24,12.5,C.head,'center','bold');
  axes(ctx,60,140,340,200);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(80,300);ctx.bezierCurveTo(140,180,220,150,300,180);ctx.bezierCurveTo(340,195,370,250,390,300);ctx.stroke();
  const px=220,py=152;
  circ(ctx,px,py,6,C.orange,C.red,2); text(ctx,'stationary P',px,py-14,10.5,C.red,'center','bold');
  text(ctx,`r = f_xx = ${rVal},  s = f_xy = ${sVal},  t = f_yy = ${tVal}`,230,60,11,C.head,'center','bold');
  text(ctx,`D = r·t − s² = (${rVal})(${tVal}) − (${sVal})² = ${disc}`,230,82,12,C.dark,'center','bold');
  const rows=[['D>0, r<0','MAXIMUM'],['D>0, r>0','MINIMUM'],['D<0','SADDLE'],['D=0','test fails']];
  rows.forEach((r,i)=>{ const y=106+i*28; const isOn = i===regimeIdx;
    if(isOn) rrect(ctx,74,y-14,312,24,5,C.ofill,C.orange,1.3);
    text(ctx,r[0],150,y,11.5,isOn?C.red:C.dark,'center','bold');
    text(ctx,r[1],300,y,11.5,isOn?C.red:(i===2?C.red:C.green),'center','bold');
  });
  text(ctx,'at P: f_x = 0 AND f_y = 0 first!',230,330,11,C.gray,'center');
  rrect(ctx,470,50,470,186,8,C.pfill,C.purple,1.5);
  text(ctx,'LAGRANGE MULTIPLIERS \u2014 f extremum with g = const',705,68,11.5,C.purple,'center','bold');
  ctx.strokeStyle=C.orange;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.ellipse(705,134,84,48,0,0,2*Math.PI);ctx.stroke();
  text(ctx,'g(x,y) = c (constraint)',705,196,10.5,C.red,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.setLineDash([4,3]);
  ctx.beginPath();ctx.ellipse(705,134,52,28,0,0,2*Math.PI);ctx.stroke();
  ctx.beginPath();ctx.ellipse(705,134,112,62,0,0,2*Math.PI);ctx.stroke();
  ctx.setLineDash([]);
  text(ctx,'level curves f = const',845,84,10,C.stroke,'center');
  const pk=(t/3)%1; circ(ctx,705+84*Math.cos(2*Math.PI*pk),134+48*Math.sin(2*Math.PI*pk),6,C.paper,C.red,2);
  circ(ctx,705+84*Math.cos(0),134+48*Math.sin(0),7,C.red,'#b71c1c',2);
  text(ctx,'tangent point: \u2207f = \u03bb \u2207g',795,138,10.5,C.red,'center','bold');
  text(ctx,'solve f_x=\u03bb g_x, f_y=\u03bb g_y, g=c (use 3 eqs for \u03bb)',705,218,10,C.dark,'center','bold');
  rrect(ctx,470,248,470,104,8,C.gfill,C.green,1.5);
  text(ctx,'EXAM RECIPE',705,266,11.5,C.green,'center','bold');
  text(ctx,'1. stationary points from f_x = f_y = 0',705,286,11,C.dark,'center');
  text(ctx,'2. classify with D = rt \u2212 s\u00b2 (sign of r decides)',705,306,11,C.dark,'center');
  text(ctx,'3. constrained: \u2207f = \u03bb\u2207g, then compare f values at candidates',705,326,11,C.dark,'center');
  band(ctx,W,368,'Geometric memory: at the constrained extremum the level curve of f TOUCHES the constraint — gradients line up',C.green);
},
/* 4.1 Differentiation under the integral sign — Leibniz rule */
u4_leibnizrule(ctx,t,W,H){
  text(ctx,'DIFFERENTIATION UNDER THE INTEGRAL SIGN — Leibniz rule with variable limits',W/2,24,13,C.head,'center','bold');
  rrect(ctx,60,50,880,64,8,C.panel,C.stroke,2);
  text(ctx,'I(x) = \u222b f(t,x) dt,   t from a(x) to b(x)',150,82,14,C.head,'center','bold');
  text(ctx,'dI/dx = \u222b \u2202f/\u2202x dt  +  f(b,x)\u00b7b\u2032(x)  \u2212  f(a,x)\u00b7a\u2032(x)',620,82,13.5,C.head,'center','bold');
  text(ctx,'constant limits: a,b fixed \u21d2 a\u2032 = b\u2032 = 0 \u2192 only the integral term survives',500,130,11.5,C.dark,'center','bold');
  const xs=[130,930];
  ctx.strokeStyle=C.amber;ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(xs[0],170);ctx.lineTo(xs[1],170);ctx.stroke();
  const kb=(t/3)%1, ka=((t+1.5)/3)%1;
  const bxp=xs[0]+(xs[1]-xs[0])*(0.6+0.3*Math.sin((t/2.4)*2*Math.PI));
  const axp=xs[0]+(xs[1]-xs[0])*(0.25+0.18*Math.sin((t/2.4)*2*Math.PI+1));
  ctx.strokeStyle=C.green;ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(axp,165);ctx.lineTo(bxp,165);ctx.stroke();
  text(ctx,'a(x) moving lower limit',axp,190,10.5,C.green,'center','bold');
  text(ctx,'b(x) moving upper limit',bxp,190,10.5,C.orange,'center','bold');
  circ(ctx,axp,170,6,C.green,'#1b5e20',2); circ(ctx,bxp,170,6,C.orange,C.red,2);
  text(ctx,'t-axis',xs[1]+8,170,10.5,C.gray,'center');
  rrect(ctx,60,215,560,105,8,C.gfill,C.green,1.5);
  text(ctx,'THREE CONTRIBUTIONS TO dI/dx',340,233,11.5,C.green,'center','bold');
  text(ctx,'1. \u222b \u2202f/\u2202x dt — the integrand itself changes with x',340,254,11,C.dark,'center');
  text(ctx,'2. + f(b,x) b\u2032(x) — upper limit sweeps in new values',340,274,11,C.dark,'center');
  text(ctx,'3. \u2212 f(a,x) a\u2032(x) — lower limit sweeps out old values',340,294,11,C.dark,'center');
  text(ctx,'signs: upper limit contributes +, lower limit contributes \u2212',340,312,10.5,C.gray,'center');
  rrect(ctx,650,215,290,105,8,C.ofill,C.orange,1.5);
  text(ctx,'EXAM TRICK: UNDEFINED LIMITS',795,233,11.5,C.red,'center','bold');
  text(ctx,'\u222b\u2080\u00b9 x\u207f/(\u222b\u2080\u00b9 \u2026) forms:',795,256,11,C.dark,'center');
  text(ctx,'take the limit by L\u2019Hopital, where',795,276,11,C.dark,'center');
  text(ctx,'the derivative of the integral is',795,296,11,C.dark,'center');
  text(ctx,'f(b,x)b\u2032 \u2212 f(a,x)a\u2032 (Leibniz again)',795,312,11,C.dark,'center');
  band(ctx,W,340,'Differentiate an integral equation the same way: d/dx of both sides, then solve the ODE that appears',C.green);
},

/* 4.2 Double integrals and change of order */
u4_double(ctx,t,W,H){
  text(ctx,'DOUBLE INTEGRAL — strips, change of order, polar coordinates',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,50,300,200,8,C.panel,C.stroke,1.5);
  text(ctx,'VERTICAL STRIP (y first)',190,66,11.5,C.head,'center','bold');
  axes(ctx,70,230,240,150);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(90,230);ctx.bezierCurveTo(120,150,200,130,290,150);ctx.stroke();
  ctx.strokeStyle=C.orange;ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(160,230);ctx.lineTo(160,146);ctx.stroke();
  text(ctx,'\u222b [ \u222b f dy ] dx   (y = y\u2081(x) \u2192 y\u2082(x), x = a \u2192 b)',190,262,12,C.dark,'center','bold');
  text(ctx,'inner limits = functions of x',190,282,10,C.gray,'center');
  rrect(ctx,360,50,300,200,8,C.gfill,C.green,1.5);
  text(ctx,'HORIZONTAL STRIP (x first)',510,66,11.5,C.green,'center','bold');
  axes(ctx,390,230,240,150);
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(410,230);ctx.bezierCurveTo(440,150,520,130,610,150);ctx.stroke();
  ctx.strokeStyle=C.purple;ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(400,185);ctx.lineTo(590,168);ctx.stroke();
  text(ctx,'\u222b [ \u222b f dx ] dy   (x = x\u2081(y) \u2192 x\u2082(y), y = c \u2192 d)',510,262,12,C.dark,'center','bold');
  text(ctx,'change order when inner limits are messy',510,282,10,C.gray,'center');
  rrect(ctx,680,50,260,200,8,C.pfill,C.purple,1.5);
  text(ctx,'POLAR CONVERSION',810,66,11.5,C.purple,'center','bold');
  text(ctx,'x = r cos\u03b8,  y = r sin\u03b8',810,90,12,C.dark,'center','bold');
  text(ctx,'dx dy = r dr d\u03b8',810,112,12.5,C.purple,'center','bold');
  text(ctx,'never forget the Jacobian r!',810,132,10.5,C.red,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=1.5;
  for(let i=1;i<4;i++){ctx.beginPath();ctx.arc(810,230,i*20,Math.PI,2*Math.PI);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(810-60,230);ctx.lineTo(810+60,230);ctx.stroke();
  ctx.beginPath();ctx.moveTo(810,230);ctx.lineTo(810+60*Math.cos(-0.5),230+60*Math.sin(-0.5));ctx.stroke();
  text(ctx,'\u03b8',810+66,230+60*Math.sin(-0.5)-8,11,C.dark,'center');
  text(ctx,'r',810+26,208,11,C.dark,'center','bold');
  movingDot(ctx,160,230,160,146,t,C.orange,4,1.5);
  band(ctx,W,280,'Recipe: sketch R \u2192 strip (vertical or horizontal) \u2192 limits inside-out \u2192 integrate inner first',C.green);
  band(ctx,W,308,'Symmetry saves whole questions: even f over symmetric R doubles the integral; odd f kills it to 0',C.stroke);
},

/* 4.3 Triple integrals: cylindrical and spherical */
u4_triple(ctx,t,W,H){
  text(ctx,'TRIPLE INTEGRAL \u2014 cylindrical and spherical coordinate boxes',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,50,420,230,8,C.panel,C.stroke,1.5);
  text(ctx,'CYLINDRICAL (r, \u03b8, z)',260,68,12,C.head,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(200,180,80,28,0,0,2*Math.PI);ctx.stroke();
  ctx.beginPath();ctx.moveTo(120,180);ctx.lineTo(120,110);ctx.stroke();
  ctx.beginPath();ctx.moveTo(280,180);ctx.lineTo(280,110);ctx.stroke();
  ctx.beginPath();ctx.ellipse(200,110,80,28,0,Math.PI,2*Math.PI);ctx.stroke();
  drawArrow(ctx,200,180,285,168,C.orange,2,7);
  text(ctx,'r',240,178,12,C.red,'center','bold');
  drawArrow(ctx,200,180,140,150,C.purple,2,7);
  text(ctx,'\u03b8',140,146,12,C.purple,'center','bold');
  drawArrow(ctx,200,110,200,80,C.green,2,7);
  text(ctx,'z',210,84,12,C.green,'center','bold');
  text(ctx,'x = r cos\u03b8, y = r sin\u03b8, z = z',260,96,11.5,C.dark,'center','bold');
  text(ctx,'dV = r dz dr d\u03b8',260,124,13,C.purple,'center','bold');
  text(ctx,'Jacobian r again — the same r as polar',260,146,10,C.gray,'center');
  text(ctx,'use when region shows a cylinder axis',260,166,10.5,C.gray,'center');
  rrect(ctx,510,50,430,230,8,C.gfill,C.green,1.5);
  text(ctx,'SPHERICAL (\u03c1, \u03b8, \u03c6)',725,68,12,C.green,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(650,190,70,0,2*Math.PI);ctx.stroke();
  ctx.setLineDash([4,3]);
  ctx.beginPath();ctx.ellipse(650,190,70,20,0,0,2*Math.PI);ctx.stroke();
  ctx.beginPath();ctx.ellipse(650,190,26,70,0,0,2*Math.PI);ctx.stroke();
  ctx.setLineDash([]);
  drawArrow(ctx,650,190,650+70*Math.cos(-0.5),190+70*Math.sin(-0.5),C.orange,2,7);
  text(ctx,'\u03c1',650+50*Math.cos(-0.5)-12,190+50*Math.sin(-0.5),11,C.red,'center','bold');
  ctx.strokeStyle=C.purple;ctx.beginPath();ctx.arc(650,190,30,-0.9,0);ctx.stroke();
  text(ctx,'\u03c6',685,168,11,C.purple,'center','bold');
  text(ctx,'x = \u03c1 sin\u03c6 cos\u03b8',725,96,11.5,C.dark,'center');
  text(ctx,'y = \u03c1 sin\u03c6 sin\u03b8, z = \u03c1 cos\u03c6',725,114,11.5,C.dark,'center');
  text(ctx,'dV = \u03c1\u00b2 sin\u03c6 d\u03c1 d\u03c6 d\u03b8',725,138,13,C.purple,'center','bold');
  text(ctx,'\u03c6 measured from +z axis (0..\u03c0), \u03b8 from +x (0..2\u03c0)',725,162,10,C.gray,'center');
  text(ctx,'use for spheres, cones, anything symmetric',725,182,10.5,C.gray,'center');
  rrect(ctx,140,290,720,56,8,C.ofill,C.orange,1.5);
  text(ctx,'volume example: sphere radius a = \u222b\u222b\u222b \u03c1\u00b2 sin\u03c6 d\u03c1 d\u03c6 d\u03b8 = 4\u03c0a\u00b3/3 — quote this as your check',500,310,12,C.dark,'center','bold');
  text(ctx,'unit conversions on the fly: cone z \u2264 \u221a(x\u00b2+y\u00b2) \u2192 \u03c6 = \u03c0/4 boundary in spherical',500,332,10.5,C.gray,'center');
  band(ctx,W,368,'Full marks pattern: write the Jacobian, the \u03c6/\u03b8 ranges, THEN integrate \u03c1 innermost',C.green);
},

/* 4.4 Beta and Gamma functions */
u4_beta(ctx,t,W,H){
  text(ctx,'BETA AND GAMMA — definitions, properties, the bridge formula',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,50,430,120,8,C.panel,C.stroke,1.5);
  text(ctx,'BETA (two-variable integral)',265,68,11.5,C.head,'center','bold');
  text(ctx,'B(m,n) = \u222b\u2080\u00b9 x^(m\u22121) (1\u2212x)^(n\u22121) dx',265,94,12.5,C.dark,'center','bold');
  text(ctx,'converges for m > 0, n > 0',265,118,10.5,C.gray,'center');
  text(ctx,'symmetry: B(m,n) = B(n,m)',265,140,11,C.dark,'center');
  rrect(ctx,520,50,430,120,8,C.gfill,C.green,1.5);
  text(ctx,'GAMMA (factorial extension)',735,68,11.5,C.green,'center','bold');
  text(ctx,'\u0393(n) = \u222b\u2080^\u221e e^(\u2212x) x^(n\u22121) dx',735,94,12.5,C.dark,'center','bold');
  text(ctx,'\u0393(n+1) = n \u0393(n);  \u0393(n+1) = n!',735,118,11.5,C.dark,'center');
  text(ctx,'\u0393(1/2) = \u221a\u03c0  \u2022  \u0393(0), \u0393(\u2212n) diverge',735,140,11,C.dark,'center');
  rrect(ctx,150,185,700,64,8,C.pfill,C.purple,2);
  text(ctx,'BRIDGE:  B(m,n) = \u0393(m) \u0393(n) / \u0393(m+n)',500,212,15,C.purple,'center','bold');
  text(ctx,'memorise this one line — half of all Beta/Gamma exam problems are it in disguise',500,236,10.5,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,320,217,680,217,t,C.orange,5,3);
  rrect(ctx,50,262,440,105,8,C.ofill,C.orange,1.5);
  text(ctx,'TRIG FORM (use for powers of sin, cos)',270,280,11.5,C.red,'center','bold');
  text(ctx,'\u222b\u2080^\u03c0/2 sin^(2m\u22121)\u03b8 cos^(2n\u22121)\u03b8 d\u03b8 = \u00bd B(m,n)',270,302,11.5,C.dark,'center');
  text(ctx,'(= \u00bd B(m,n) with x = sin\u00b2\u03b8)',270,324,10.5,C.gray,'center');
  text(ctx,'odd/even power trick: read off m, n from the powers',270,344,10.5,C.dark,'center');
  rrect(ctx,530,262,420,105,8,C.panel,C.stroke,1.5);
  text(ctx,'OTHER FORMS (state one when asked)',740,280,11.5,C.head,'center','bold');
  text(ctx,'B(m,n) = \u222b\u2080^\u221e x^(m\u22121)/(1+x)^(m+n) dx',740,302,11.5,C.dark,'center');
  text(ctx,'B(m,n) = \u222b\u2080\u00b9 x^(m\u22121)(1\u2212x)^(n\u22121) dx via y = 1\u2212x',740,322,10.5,C.dark,'center');
  text(ctx,'duplication: \u0393(n)\u0393(n+\u00bd) = 2^(1\u22122n) \u221a\u03c0 \u0393(2n)',740,344,10.5,C.dark,'center');
  band(ctx,W,384,'Problems are pattern matches: substitute until the integrand looks like a Beta or a Gamma integrand',C.green);
},

/* 5.1 Gradient, divergence, curl */
u5_graddivcurl(ctx,t,W,H){
  text(ctx,'\u2207 OPERATOR AND ITS THREE FACES: gradient, divergence, curl',W/2,24,13,C.head,'center','bold');
  rrect(ctx,60,48,880,40,8,C.panel,C.stroke,1.5);
  text(ctx,'\u2207 = \u00ee \u2202/\u2202x + \u0135 \u2202/\u2202y + k\u0302 \u2202/\u2202z   \u2022   \u2207f scalar\u2192vector,  \u2207\u00b7F vector\u2192scalar,  \u2207\u00d7F vector\u2192vector',500,68,12,C.head,'center','bold');
  rrect(ctx,50,105,300,230,8,C.gfill,C.green,1.5);
  text(ctx,'GRADIENT \u2207f',200,122,12,C.green,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(200,190,70,45,0.3,0,2*Math.PI);ctx.stroke();
  ctx.beginPath();ctx.ellipse(200,190,42,26,0.3,0,2*Math.PI);ctx.stroke();
  text(ctx,'level curves f = c',200,246,10,C.gray,'center');
  drawArrow(ctx,200,190,200+62*Math.cos(-0.55),190+62*Math.sin(-0.55),C.red,2.5,8);
  text(ctx,'\u2207f \u22a5 surface, points up the hill',200,142,10,C.red,'center');
  text(ctx,'directional derivative \u2202f/\u2202s = \u2207f\u00b7\u00ea',200,268,10.5,C.dark,'center');
  text(ctx,'steepest ascent; tangent plane z: \u2207f \u22a5 plane normal',200,288,10,C.gray,'center');
  rrect(ctx,370,105,300,230,8,C.ofill,C.orange,1.5);
  text(ctx,'DIVERGENCE \u2207\u00b7F',520,122,12,C.red,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=1.8;
  ctx.strokeRect(455,170,130,90);
  drawArrow(ctx,415,215,455,215,C.orange,2,7); drawArrow(ctx,585,215,625,215,C.orange,2,7);
  drawArrow(ctx,520,155,520,170,C.orange,2,7); drawArrow(ctx,520,260,520,275,C.orange,2,7);
  const k=(t/2)%1; movingDot(ctx,415,215,625,215,t,C.red,4,2);
  text(ctx,'net outflow per unit volume',520,308,10.5,C.dark,'center');
  text(ctx,'positive = source, negative = sink',520,288,10.5,C.dark,'center');
  rrect(ctx,690,105,250,230,8,C.pfill,C.purple,1.5);
  text(ctx,'CURL \u2207\u00d7F',815,122,12,C.purple,'center','bold');
  circ(ctx,815,205,34,null,C.purple,2);
  drawArrow(ctx,815+34*Math.cos(t*2),205+34*Math.sin(t*2),815+34*Math.cos(t*2+0.6),205+34*Math.sin(t*2+0.6),C.purple,2.5,7);
  drawArrow(ctx,815-34*Math.cos(t*2),205-34*Math.sin(t*2),815-34*Math.cos(t*2+0.6),205-34*Math.sin(t*2+0.6),C.purple,2.5,7);
  circ(ctx,815,205,4,C.purple,null);
  text(ctx,'paddle-wheel spin',815,258,10.5,C.dark,'center');
  text(ctx,'\u2207\u00d7F = 0 \u21d2 F conservative \u21d2 F = \u2207\u03c6',815,282,10,C.dark,'center');
  text(ctx,'irrotational field',815,300,10,C.gray,'center');
  band(ctx,W,352,'Identities worth marks: \u2207\u00d7\u2207f = 0 and \u2207\u00b7(\u2207\u00d7F) = 0 — quote them in verification questions',C.green);
  band(ctx,W,382,'Laplacian \u2207\u00b2f = \u2207\u00b7(\u2207f): harmonic when \u2207\u00b2f = 0 (steady-state temperature)',C.stroke);
},

/* 5.2 Green, Stokes, Gauss theorems */
u5_theorems(ctx,t,W,H){
  text(ctx,'THE THREE BIG THEOREMS — boundary data replaces interior data',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,50,300,230,8,C.gfill,C.green,1.5);
  text(ctx,'GREEN (plane)',190,66,12,C.green,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(190,150,80,55,0,0,2*Math.PI);ctx.stroke();
  const k1=(t/3)%1;
  const ang1=2*Math.PI*k1;
  circ(ctx,190+80*Math.cos(ang1),150+55*Math.sin(ang1),5,C.orange,C.red,2);
  drawArrow(ctx,190+80*Math.cos(ang1),150+55*Math.sin(ang1),190+80*Math.cos(ang1+0.35),150+55*Math.sin(ang1+0.35),C.orange,2,7);
  text(ctx,'\u222e_C (P dx + Q dy) = \u222c_D (\u2202Q/\u2202x \u2212 \u2202P/\u2202y) dA',190,190,11.5,C.dark,'center','bold');
  text(ctx,'closed curve C = boundary of plane region D',190,214,10,C.gray,'center');
  text(ctx,'positively oriented (anticlockwise)',190,232,10,C.gray,'center');
  text(ctx,'circulation = total curl in D',190,252,10.5,C.dark,'center');
  rrect(ctx,360,50,300,230,8,C.panel,C.stroke,1.5);
  text(ctx,'STOKES (open surface)',510,66,12,C.head,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(510,140,85,50,0,Math.PI,2*Math.PI);ctx.stroke();
  ctx.setLineDash([4,3]);
  ctx.beginPath();ctx.ellipse(510,140,85,50,0,0,Math.PI);ctx.stroke();
  ctx.setLineDash([]);
  const ang2=2*Math.PI*((t/4)%1);
  drawArrow(ctx,510,160,510+40*Math.cos(ang2),160+16*Math.sin(ang2),C.orange,2,7);
  text(ctx,'S: cap surface, C: rim curve',510,200,10,C.gray,'center');
  text(ctx,'\u222e_C F\u00b7dr = \u222c_S (\u2207\u00d7F)\u00b7n dS',510,222,12,C.dark,'center','bold');
  text(ctx,'orientation: rim direction matches n (right-hand rule)',510,244,9.5,C.gray,'center');
  text(ctx,'any cap with the same rim gives the same answer',510,262,10,C.dark,'center');
  rrect(ctx,680,50,280,230,8,C.pfill,C.purple,1.5);
  text(ctx,'GAUSS (closed surface)',820,66,12,C.purple,'center','bold');
  ctx.strokeStyle=C.stroke;ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(820,140,60,0,2*Math.PI);ctx.stroke();
  for(let i=0;i<6;i++){ const a=i*1.05+0.3;
    drawArrow(ctx,820+50*Math.cos(a),140+50*Math.sin(a),820+74*Math.cos(a),140+74*Math.sin(a),C.purple,2,6);
  }
  text(ctx,'\u222f_S F\u00b7n dS = \u222d_V (\u2207\u00b7F) dV',820,222,12,C.dark,'center','bold');
  text(ctx,'closed surface: outward normal n',820,244,10,C.gray,'center');
  text(ctx,'total flux = total divergence in V',820,262,10.5,C.dark,'center');
  rrect(ctx,140,290,720,58,8,C.ofill,C.orange,1.5);
  text(ctx,'VERIFICATION RECIPE: parametrise the boundary/surface \u2192 compute both sides \u2192 state orientation assumptions',500,312,12,C.dark,'center','bold');
  text(ctx,'check \u2207\u00d7F = 0 or \u2207\u00b7F = 0 first — a zero answer is a one-line proof, not a mistake',500,334,10.5,C.gray,'center');
  band(ctx,W,368,'Choose by geometry: plane region \u2192 Green; surface with rim \u2192 Stokes; closed box \u2192 Gauss',C.green);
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
