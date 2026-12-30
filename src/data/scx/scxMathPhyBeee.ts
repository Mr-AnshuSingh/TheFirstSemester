// @ts-nocheck
import { SceneDefinition } from '@/types/syllabus';
import {
  COL,
  PI,
  sin,
  cos,
  sqrt,
  abs,
  exp,
  pow,
  lerp,
  v3,
  plane,
  axes,
  nd,
  ringPts,
  bx,
  tpos,
  zig,
  sineW,
  lab,
  ribbon,
  gam,
  arc,
  cylx,
  plot,
  rnd,
  pil,
} from './scxHelpers';

export const SCX_MATH_PHY_BEEE: Record<string, SceneDefinition> = {};
SCX_MATH_PHY_BEEE['math:0']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Row ops drive A to Echelon form',d:'Three row moves never change the rank or the solutions: swap two rows, scale a row, add a multiple of one row to another. Walk A = [[1,2,3],[2,4,6],[1,1,1]] down to U and the pivot count 2 is the rank - write the operation beside every arrow.',only:true},
{t:'Normal form: the identity block',d:'Push the same reduction further and the matrix becomes [I_r, 0; 0, 0] - the normal form. The size r of the identity block is the rank, here 2. Rank by Echelon and rank by Normal form must agree; examiners often ask for both routes on one matrix.',only:true},
{t:'Dependent or independent?',d:'Vectors v1, v2, v3 in R3 are independent only if c1v1 + c2v2 + c3v3 = 0 forces every c = 0. If one vector is a combination of the others - here v3 = v1 + v2 - the set is dependent and its determinant is zero.',only:true},
{t:'Consistency: compare two ranks',d:'Build the augmented matrix (A|b) and compare: rank A = rank (A|b) = n gives a unique solution; both ranks equal but below n gives infinitely many; unequal ranks means no solution. This three-way test is the standard 5-mark answer.',only:true},
{t:'Eigenvalues: det(A - lam I) = 0',d:'Solve det(A - lam I) = 0. For A = [[2,1],[1,2]]: (2-lam)^2 - 1 = 0 gives lam = 3 and lam = 1, with eigenvectors [1,1] and [1,-1]. The base diagram showed the direction effect; this is the computation the examiner marks.',only:true},
{t:'Cayley-Hamilton: A obeys its equation',d:'Every square matrix satisfies its own characteristic equation. With lam^2 - 4 lam + 3 = 0, the matrix claim is A^2 - 4A + 3I = 0. Put lam = 0 in the same equation and it also hands you the inverse: A inverse = (4I - A)/3.',only:true},
{t:'Similar matrices share eigenvalues',d:'B = P^-1 A P is similar to A: same characteristic polynomial, trace and determinant. When A has n independent eigenvectors, A = P D P^-1 with D diagonal, and powers become cheap: A^k = P D^k P^-1. Diagonalisability, not invertibility, is the question.',only:true},
{t:'Quadratic form to canonical form',d:'Q = 2x^2 + 2y^2 + 2xy has matrix [[2,1],[1,2]], eigenvalues 3 and 1, so after an orthogonal rotation Q = 3u^2 + 1v^2. Two positive signs classify an ellipse; mixed signs a hyperbola; a zero gives a parabola.',only:true}],
build(B){
 const M=(mx,x0,y0,hl)=>{mx.forEach((row,r)=>row.forEach((v,c)=>{const px=x0+c*.85,py=y0+.85-r*.85,h=hl&&hl.some(p=>p[0]===r&&p[1]===c);B.X([px,py,0],[.74,.6,.3],{f:h?COL.gold:COL.paper,a:h?.6:.4,c:COL.ink,w:1.4});B.T([px,py,0],v,{sz:15,b:h?1:0})}))};
 B.s(0);lab(B,[0,3.4,0],'ROW REDUCTION: A TO U',{sz:23,c:COL.red});
 M([['1','2','3'],['2','4','6'],['1','1','1']],-5.4,1.9);B.T([-4.55,3.05,0],'A',{sz:20,b:1});
 B.A([-3,1.9,0],[-1.8,1.9,0],{c:COL.red,w:2.6});B.T([-2.4,2.4,0],'R2-2R1, R3-R1',{sz:15,c:COL.red,b:1});
 M([['1','2','3'],['0','-1','-2'],['0','0','0']],-.3,1.9,[[0,0],[1,1]]);B.T([.55,3.05,0],'U',{sz:20,b:1,c:COL.red});
 B.X([3,1.9,0],[1.7,2.3,1.2],{f:COL.teal,a:.22,c:COL.teal});B.T([3,1.9,0],'2 pivots',{sz:18,b:1,c:COL.teal});B.T([3,1.1,0],'rank = 2',{sz:20,b:1});
 B.T([0,-1.1,0],'swap / scale / add: rank and solutions survive',{sz:18,b:1});
 B.T([0,-1.9,0],'pivot rows 1 and 2 carry all the information',{sz:17,c:COL.gray});
 B.T([0,-2.8,0],'rank 2 < 3 unknowns signals dependent rows',{sz:17,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.6)%1;b.D([-3+u*1.2,1.9,0],.12,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'NORMAL FORM [I2 0; 0 0]',{sz:23,c:COL.red});
 M([['1','0','0'],['0','1','0'],['0','0','0']],-3.6,1.9,[[0,0],[1,1]]);B.T([-2.75,3.05,0],'N',{sz:20,b:1});
 B.T([-2.75,.1,0],'I_r block (gold) = rank',{sz:17,c:COL.gold,b:1});
 B.A([-1,1.9,0],[.2,1.9,0],{c:COL.ink,w:2.4});B.T([-.4,2.4,0],'same rank 2',{sz:15,c:COL.gray});
 B.X([3.1,1.9,0],[3,2.3,1.2],{f:COL.gold,a:.2,c:COL.gold});
 B.T([3.1,2.7,0],'rank by normal form',{sz:18,b:1});B.T([3.1,1.9,0],'r of I-block = 2',{sz:18});B.T([3.1,1.1,0],'matches echelon',{sz:17,c:COL.gray});
 B.T([0,-1.3,0],'echelon pivots and identity-block size always agree',{sz:18,b:1});
 B.T([0,-2.2,0],'in the exam show both reductions for full marks',{sz:17,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'DEPENDENT VS INDEPENDENT',{sz:23,c:COL.red});
 B.L([[0,-1.6,0],[0,2.6,0]],{c:COL.gray,w:1.6});B.L([[-4.4,-1.6,0],[4.6,-1.6,0]],{c:COL.gray,w:1.6});
 B.A([0,-1.6,0],[1.6,1.9,0],{c:COL.teal,w:2.8});B.T([2,2.2,0],'v1',{sz:20,b:1,c:COL.teal});
 B.A([0,-1.6,0],[2.6,.9,0],{c:COL.gold,w:2.8});B.T([3.1,.7,0],'v2',{sz:20,b:1,c:COL.gold});
 B.A([0,-1.6,0],[4.2,2.8,0],{c:COL.red,w:2.8});B.T([4.5,3.05,0],'v3 = v1 + v2',{sz:18,b:1,c:COL.red});
 B.P([[0,-1.6,0],[1.6,1.9,0],[4.2,2.8,0],[2.6,.9,0]],{f:COL.red,a:.14});
 B.T([1.2,3.15,0],'one lies in the span of the others',{sz:17,c:COL.red});
 B.A([-2.6,-1.6,0],[-3.9,1.4,0],{c:COL.blue,w:2.6});B.T([-4.4,1.8,0],'w1',{sz:19,b:1,c:COL.blue});
 B.A([-2.6,-1.6,0],[-1.4,.2,0],{c:COL.green,w:2.6});B.T([-1,.1,0],'w2',{sz:19,b:1,c:COL.green});
 B.T([-3.5,-2.4,0],'w1, w2: no combination collapses',{sz:16,c:COL.ink});
 B.T([2.9,-2.4,0],'det = 0 is the dependence alarm',{sz:17,b:1,c:COL.teal});
 B.T([0,-3.4,0],'independent: c1w1 + c2w2 = 0 forces c1 = c2 = 0',{sz:17,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'THE RANK TEST FOR CONSISTENCY',{sz:22,c:COL.red});
 bx(B,[0,2.3,0],[4.6,1.1,1],'rank A  vs  rank (A|b)',COL.gold,{sz:18});
 B.T([0,1.3,0],'augment with b, reduce both',{sz:15,c:COL.gray});
 [['unique','both = n',COL.green,-4.3],['infinite','equal, below n',COL.gold,0],['none','unequal',COL.red,4.3]].forEach(o=>{
  bx(B,[o[3],-.5,0],[3,1.3,1],o[0],o[2],{sz:20});B.T([o[3],-1.6,0],o[1],{sz:16,c:COL.gray});
  B.A([o[3]*.35,1.6,0],[o[3],.35,0],{c:COL.ink,w:2.2})});
 B.T([0,-2.7,0],'example: rank 2 = rank(A|b) 2, n = 3 -> a line of solutions',{sz:17,b:1,c:COL.gold});
 B.T([0,-3.5,0],'never say many solutions without quoting both ranks',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const i=Math.floor(t)%3,x=[-4.3,0,4.3][i];b.D([x,-.5,0],.12,{f:[COL.green,COL.gold,COL.red][i]})});
 B.s(4);lab(B,[0,3.4,0],'EIGENVALUES OF [[2,1],[1,2]]',{sz:22,c:COL.red});
 [['2','1'],['1','2']].forEach((row,r)=>row.forEach((v,c)=>{B.X([-5.6+c*.8,2.3-r*.8,0],[.7,.6,.3],{f:COL.paper,a:.5,c:COL.ink,w:1.4});B.T([-5.6+c*.8,2.3-r*.8,0],v,{sz:15})}));
 B.T([-5.2,3.05,0],'A',{sz:19,b:1});
 B.T([-2.5,2.5,0],'det(A - lam I) = 0',{sz:19,b:1,c:COL.red});
 B.T([-2.5,1.6,0],'(2-lam)^2 - 1 = 0',{sz:19});
 B.T([-2.5,.7,0],'lam = 3 and lam = 1',{sz:20,b:1,c:COL.teal});
 B.L([[.9,-2.1,0],[.9,2.2,0]],{c:COL.gray,w:1.4});B.L([[-.4,-2.1,0],[5.2,-2.1,0]],{c:COL.gray,w:1.4});
 B.A([.9,-2.1,0],[2.6,-.5,0],{c:COL.teal,w:2.8});B.T([3,-.5,0],'lam=3: [1,1]',{sz:17,b:1,c:COL.teal});
 B.A([.9,-2.1,0],[2.6,-1.5,0],{c:COL.gold,w:2.8});B.T([3,-1.9,0],'lam=1: [1,-1]',{sz:17,b:1,c:COL.gold});
 B.T([5,-.6,0],'Av = lam v',{sz:20,b:1,c:COL.red});
 B.T([0,-3.4,0],'trace 4 = 3+1 and det 3 = 3x1 are your instant checks',{sz:17,c:COL.gray});
 B.s(5);lab(B,[0,3.4,0],'CAYLEY-HAMILTON IN ACTION',{sz:23,c:COL.red});
 B.T([0,2.7,0],'lam^2 - 4lam + 3 = 0   ->   A^2 - 4A + 3I = 0',{sz:21,b:1,c:COL.red});
 [['A^2',-4.6,COL.teal],['- 4A',-1.6,COL.gold],['+ 3I',1.4,COL.blue],['= 0',4.2,COL.red]].forEach(bx2=>{
  B.X([bx2[1],1.3,0],[1.8,1.2,1],{f:bx2[2],a:.25,c:bx2[2]});B.T([bx2[1],1.3,0],bx2[0],{sz:22,b:1,c:bx2[2]})});
 B.T([0,-.2,0],'lam = 0 in the same equation: 3I = 4A - A^2 = A(4I - A)',{sz:17,c:COL.gray});
 B.X([0,-1.9,0],[4.6,1.1,1.1],{f:COL.green,a:.25,c:COL.green});
 B.T([0,-1.9,0],'A^-1 = (4I - A) / 3',{sz:21,b:1,c:COL.green});
 B.T([0,-3,0],'= [[2/3,-1/3],[-1/3,2/3]]   check: A times this = I',{sz:18});
 B.T([0,-3.6,0],'also kills powers: reduce A^5 until only A and I remain',{sz:17,c:COL.teal});
 B.s(6);lab(B,[0,3.4,0],'DIAGONALISATION A = P D P^-1',{sz:23,c:COL.red});
 bx(B,[-4.8,1.7,0],[2,1.5,1.2],'A',COL.teal,{sz:24});
 B.A([-3.6,1.7,0],[-2.2,1.7,0],{c:COL.ink,w:2.6});B.T([-2.9,2.2,0],'P^-1 A P',{sz:16,c:COL.gray});
 bx(B,[-1,1.7,0],[2.2,1.5,1.2],'D',COL.gold,{sz:24});B.T([-1,.5,0],'diag(3,1)',{sz:17,c:COL.gray});
 B.T([3.6,2.9,0],'kept: trace 4, det 3',{sz:17,c:COL.gray});B.T([3.6,2.2,0],'eigenvalues 3, 1',{sz:17,c:COL.gray});
 B.T([3.6,1.3,0],'P columns = eigenvectors',{sz:16,c:COL.teal,b:1});
 B.T([0,-.6,0],'possible exactly when A has n independent eigenvectors',{sz:18,b:1});
 B.X([0,-2.3,0],[7.6,1.1,1],{f:COL.paper,a:.4,c:COL.ink,w:1.6});
 B.T([0,-2.3,0],'A^k = P D^k P^-1  ->  powers become diagonal work',{sz:18,b:1,c:COL.red});
 B.T([0,-3.4,0],'repeated eigenvalue, too few vectors -> not diagonalisable',{sz:16,c:COL.gray});
 B.s(7);lab(B,[0,3.4,0],'QUADRATIC FORMS AND CONICS',{sz:23,c:COL.red});
 B.T([-3.9,2.8,0],'Q = 2x^2 + 2y^2 + 2xy',{sz:19,b:1});
 B.T([-3.9,1.9,0],'matrix [[2,1],[1,2]]',{sz:17,c:COL.gray});
 B.T([-3.9,1.1,0],'eigen rotation ->',{sz:17,c:COL.teal});
 B.T([-3.9,.3,0],'Q = 3u^2 + v^2',{sz:19,b:1,c:COL.teal});
 B.C([-3.9,-1.6,0],.95,{n:'z',c:COL.green,w:2.4});B.T([-3.9,-2.9,0],'+,+: ellipse',{sz:16,b:1,c:COL.green});
 B.L([[-1.6,-2.2,0],[-1.2,-1.5,0],[-1.6,-.8,0],[-1.2,-.1,0],[-1.6,.6,0],[-1.2,1.3,0],[-1.6,2,0]],{c:COL.red,w:2.4});
 B.L([[2.4,-2.2,0],[2,-1.5,0],[2.4,-.8,0],[2,-.1,0],[2.4,.6,0],[2,1.3,0],[2.4,2,0]],{c:COL.red,w:2.4});
 B.T([.4,-.4,0],'+,-: hyperbola',{sz:16,b:1,c:COL.red});
 B.T([5,-1.6,0],'one zero sign:',{sz:16,c:COL.gold});B.T([5,-2.3,0],'parabola',{sz:16,b:1,c:COL.gold});
 B.T([0,-3.6,0],'classify by the signs of the canonical coefficients',{sz:17,b:1});
 B.dyn((t,b)=>{const a=t*.8;b.D([-3.9+Math.cos(a)*.95,-1.6+Math.sin(a)*.95,0],.1,{f:COL.gold})});
}};
SCX_MATH_PHY_BEEE['math:1']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Successive derivatives stack up',d:'Differentiate again and again: y = x^4 gives 4x^3, 12x^2, 24x, 24, then 0. Each rung is one more order; write y_n for the n-th derivative. Higher orders feed Taylor series, curvature and the Leibnitz theorem that follows.',only:true},
{t:'Leibnitz: the n-th product rule',d:'For the n-th derivative of a product, (uv)_n = u_n v + C(n,1) u_(n-1) v_1 + C(n,2) u_(n-2) v_2 + ... - binomial coefficients on the derivatives, exactly like expanding (u + v)^n. Polynomials partner best: their derivatives die.',only:true},
{t:'Cauchy MVT: ratio of two rates',d:'For f and g smooth on [a, b]: (f(b)-f(a)) / (g(b)-g(a)) = f\'(c)/g\'(c) for some c inside. Take g(x) = x and Lagrange falls out; take f(b) = g(b) = 0 and L-Hopital follows - that is how the three mean value theorems nest.',only:true},
{t:'Tangents, normals and polar angle',d:'At (x1, y1) on y = f(x): tangent y - y1 = m(x - x1) with m = dy/dx; normal swaps to -1/m. For a polar curve r = f(theta), the angle psi between radius and tangent obeys tan(psi) = r / (dr/dtheta).',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'DIFFERENTIATE DOWN THE STAIRS',{sz:23,c:COL.red});
 B.T([-4.9,2.9,0],'y = x^4',{sz:20,b:1});
 [['y1 = 4x^3',COL.teal],['y2 = 12x^2',COL.gold],['y3 = 24x',COL.blue],['y4 = 24',COL.green],['y5 = 0',COL.gray]].forEach((s2,i)=>{
  const y=2.2-i*.95;B.X([-4.9,y,0],[2.6,.72,.9],{f:s2[1],a:.22,c:s2[1]});B.T([-4.9,y,0],s2[0],{sz:19,b:1,c:s2[1]});
  if(i<4)B.A([-4.9,y-.38,0],[-4.9,y-.62,0],{c:COL.ink,w:2})});
 B.A([-3.2,1.4,0],[-2.1,1.4,0],{c:COL.red,w:2.6});
 B.T([1.4,2.9,0],'each rung lowers the power by one',{sz:17,c:COL.gray});
 B.T([1.4,2.1,0],'y_n notation for the n-th rung',{sz:18,b:1});
 B.T([1.4,1.3,0],'orders feed: Taylor, curvature,',{sz:17});B.T([1.4,.6,0],'Leibnitz, differential equations',{sz:17});
 B.T([1.4,-.5,0],'polynomials hit zero',{sz:17});B.T([1.4,-1.2,0],'which makes them ideal partners',{sz:17,c:COL.teal});
 B.T([0,-3.4,0],'exam: find y_n of x^4? answer stops at y4 = 24',{sz:17,b:1,c:COL.gold});
 B.s(1);lab(B,[0,3.4,0],'LEIBNITZ: BINOMIAL ON DERIVATIVES',{sz:23,c:COL.red});
 B.T([0,2.7,0],'(uv)_n = u_n v + C(n,1) u_(n-1) v_1 + C(n,2) u_(n-2) v_2 + ...',{sz:19,b:1,c:COL.red});
 [['1',0],['n',1],['C(n,2)',2]].forEach((c2,i)=>{
  B.X([-4.2+i*1.5,.9,0],[1.3,1.5,1],{f:COL.teal,a:.25,c:COL.teal});B.T([-4.2+i*1.5,.9,0],c2[0],{sz:19,b:1});
  B.T([-4.2+i*1.5,-.3,0],'on u pair',{sz:14,c:COL.gray});B.T([-4.2+i*1.5,-.9,0],'term '+i,{sz:14,c:COL.gray})});
 B.A([1.4,.9,0],[2.6,.9,0],{c:COL.ink,w:2.4});
 B.X([4.4,.9,0],[2.6,1.5,1],{f:COL.gold,a:.25,c:COL.gold});
 B.T([4.4,.9,0],'mirror terms',{sz:17,b:1,c:COL.gold});B.T([4.4,-.3,0],'on v derivatives',{sz:14,c:COL.gray});
 B.T([0,-2.1,0],'y = x^2 e^(3x): y_n = e^(3x) [ 3^n x^2 + 2n 3^(n-1) x + n(n-1) 3^(n-2) ]',{sz:17,b:1,c:COL.teal});
 B.T([0,-3,0],'coefficients 1, n, C(n,2) - the Pascal row, same as (u+v)^n',{sz:17,c:COL.gray});
 B.T([0,-3.6,0],'stop the sum when the u-derivatives hit zero',{sz:16,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'CAUCHY MEAN VALUE THEOREM',{sz:23,c:COL.red});
 B.F(x=>[x,-.2+x*.35+.4*Math.sin(x*.8),0],-5.6,3.4,{c:COL.teal,w:2.6});
 B.F(x=>[x,-2.4+x*.18,0],-5.6,3.4,{c:COL.gold,w:2.6});
 B.T([4.4,1.4,0],'f(x)',{sz:18,b:1,c:COL.teal});B.T([4.4,-2.5,0],'g(x)',{sz:18,b:1,c:COL.gold});
 [[-3.9,-1.9],[-1.2,.7]].forEach((p,i)=>{B.D([p[0],p[1],0],.13,{f:COL.ink});B.T([p[0],p[1]+.4,0],i?'b':'a',{sz:17,b:1})});
 B.L([[-3.9,-1.9,0],[-1.2,.7,0]],{c:COL.red,w:2.4,d:[5,4]});
 B.T([-3.5,-1.3,0],'ratio of chords =',{sz:16,c:COL.gray});
 B.X([2.3,.4,0],[.3,.3,.3],{f:COL.red,a:.9});B.T([2.9,.9,0],'c',{sz:19,b:1,c:COL.red});
 B.T([0,3.1,0],'(f(b)-f(a)) / (g(b)-g(a))  =  f\'(c) / g\'(c)',{sz:20,b:1,c:COL.red});
 B.T([0,-3,0],'g = x -> Lagrange;   f(b) = g(b) = 0 -> L-Hopital',{sz:18,b:1,c:COL.teal});
 B.T([0,-3.6,0],'three theorems, one nested family',{sz:16,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'TANGENT, NORMAL, POLAR ANGLE',{sz:23,c:COL.red});
 B.F(x=>[x,.25*x*x*.28-.8,0],-4.6,3.4,{c:COL.ink,w:2.8});
 B.T([3.8,-.6,0],'y = f(x)',{sz:18,c:COL.gray});
 const px=-1.1,py=-.8;
 B.D([px,py,0],.14,{f:COL.red});B.T([px,py-.45,0],'(x1,y1)',{sz:16,c:COL.red,b:1});
 B.A([px,py,0],[px+2.3,py+.85,0],{c:COL.teal,w:2.8});B.T([px+2.5,py+.55,0],'tangent m',{sz:17,b:1,c:COL.teal});
 B.A([px,py,0],[px-.7,py-1.55,0],{c:COL.gold,w:2.8});B.T([px-.9,py-1.9,0],'normal -1/m',{sz:17,b:1,c:COL.gold});
 B.T([2.9,1.9,0],'m = dy/dx',{sz:19,b:1,c:COL.teal});
 B.T([2.9,1.1,0],'polar: tan(psi) = r / (dr/dtheta)',{sz:17,c:COL.gold,b:1});
 B.T([2.9,.3,0],'psi = angle radius-to-tangent',{sz:15,c:COL.gray});
 B.T([0,-3,0],'tangent touches, normal crosses at right angles',{sz:18,b:1});
 B.T([0,-3.6,0],'quote both equations in the answer for full marks',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const u=(Math.sin(t*1.3)+1)/2;b.D([px+u*2.3,py+u*.85,0],.1,{f:COL.gold})});
}};
SCX_MATH_PHY_BEEE['math:2']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Euler theorem for homogeneous f',d:'f is homogeneous of degree n when f(tx, ty) = t^n f(x, y). Then Euler says x f_x + y f_y = n f. Check f = x^2 + y^2: f_x = 2x, f_y = 2y, so x(2x) + y(2y) = 2(x^2 + y^2) = 2f. One-line verification, easy marks.',only:true},
{t:'Limits depend on the path',d:'In two variables you can reach (0,0) along any path. For xy/(x^2+y^2): along y = mx the value is m/(1+m^2), which changes with the slope - so the limit does not exist. Continuity and differentiability require every path to agree.',only:true},
{t:'Taylor expansion in two variables',d:'f(a+h, b+k) = f + h f_x + k f_y + (h^2 f_xx + 2hk f_xy + k^2 f_yy)/2 + ... . The first-order line is the tangent plane; the quadratic block is the correction. Maclaurin is the special case a = b = 0.',only:true},
{t:'Classify critical points: rt - s^2',d:'Solve f_x = f_y = 0 for the candidates, then set r = f_xx, s = f_xy, t = f_yy. rt - s^2 > 0 with r > 0 is a minimum, > 0 with r < 0 a maximum, < 0 a saddle; rt - s^2 = 0 needs further testing. The base scene showed the saddle - this is the marking recipe.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'EULER: x f_x + y f_y = n f',{sz:23,c:COL.red});
 B.T([0,2.6,0],'f(tx, ty) = t^n f(x, y)   ->   x f_x + y f_y = n f',{sz:20,b:1,c:COL.red});
 B.X([-4.2,1,0],[3.4,1.4,1],{f:COL.teal,a:.22,c:COL.teal});
 B.T([-4.2,1.55,0],'f = x^2 + y^2',{sz:18,b:1,c:COL.teal});B.T([-4.2,.45,0],'degree n = 2',{sz:16,c:COL.gray});
 B.A([-2.3,1,0],[-1,1,0],{c:COL.ink,w:2.6});B.T([-1.65,1.5,0],'verify',{sz:15,c:COL.gray});
 B.X([1.6,1,0],[4,1.4,1],{f:COL.gold,a:.22,c:COL.gold});
 B.T([1.6,1.55,0],'x(2x) + y(2y) = 2(x^2+y^2)',{sz:16,b:1});B.T([1.6,.45,0],'= 2 f   correct',{sz:17,b:1,c:COL.green});
 B.T([0,-1.3,0],'the degree n is read off the highest total power',{sz:17,b:1});
 B.T([0,-2.2,0],'companion result: x f_xx + 2xy f_xy + y f_yy = n(n-1) f',{sz:17,c:COL.teal});
 B.T([0,-3.3,0],'state the theorem, then verify - two marks each',{sz:16,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'THE LIMIT IS PATH-DEPENDENT',{sz:23,c:COL.red});
 B.W((x,z)=>-.9-.015*(x*x+z*z)+.9*Math.exp(-((x-1.6)*(x-1.6)+z*z)*.12),[-5.5,3.5],[-1.6,1.6],12,{c:COL.gray,w:1.1});
 B.T([3.6,2.2,0],'approach (0,0)',{sz:17,c:COL.gray,b:1});
 B.F(u=>[u*.999,2.2-2.2*u,0],0,1,{c:COL.teal,w:2.8});B.T([1.3,1.2,0],'path y = mx',{sz:16,b:1,c:COL.teal});
 B.F(u=>[u,2.2-u*u*1.1,0],0,1,{c:COL.gold,w:2.8});B.T([3.2,1.2,0],'path y = x^2',{sz:16,b:1,c:COL.gold});
 B.D([0,2.2,0],.14,{f:COL.red});B.T([.4,2.55,0],'(0,0)',{sz:16,c:COL.red,b:1});
 B.X([-3.4,-1.6,0],[4.2,1.5,1],{f:COL.paper,a:.45,c:COL.ink,w:1.6});
 B.T([-3.4,-1.6,0],'xy / (x^2 + y^2)  along y = mx  ->  m / (1+m^2)',{sz:16,b:1});
 B.T([0,-3.1,0],'answer changes with m -> limit does not exist',{sz:18,b:1,c:COL.red});
 B.T([0,-3.6,0],'always try y = mx and y = x^2 first',{sz:16,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'TAYLOR IN TWO VARIABLES',{sz:23,c:COL.red});
 B.T([0,2.8,0],'f(a+h, b+k) = f + h f_x + k f_y + (h^2 f_xx + 2hk f_xy + k^2 f_yy)/2 + ...',{sz:17,b:1,c:COL.red});
 B.T([-4.4,1.8,0],'first order =',{sz:17,c:COL.gray});B.T([-4.4,1.1,0],'tangent plane',{sz:18,b:1,c:COL.teal});
 B.T([-4.4,.1,0],'second order =',{sz:17,c:COL.gray});B.T([-4.4,-.6,0],'quadratic correction',{sz:18,b:1,c:COL.gold});
 B.T([-4.4,-1.6,0],'Maclaurin: a = b = 0',{sz:16,c:COL.blue,b:1});
 B.W((x,z)=>-.6-.04*x*x-.04*z*z,[-1.2,1.2],[-1,1],10,{c:COL.teal,w:1.6});
 B.P([[-1.2,-.6,-1],[1.2,-.6,-1],[1.2,-.6,1],[-1.2,-.6,1]],{f:COL.teal,a:.18});
 B.D([0,-.6,0],.13,{f:COL.red});B.T([.5,-.35,0],'(a,b)',{sz:15,c:COL.red,b:1});
 B.T([0,-3.3,0],'two-variable Taylor = one-variable Taylor, twice over',{sz:17,b:1,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'CRITICAL POINTS: rt - s^2 TEST',{sz:22,c:COL.red});
 B.T([0,2.8,0],'solve f_x = 0, f_y = 0   then   r = f_xx,  s = f_xy,  t = f_yy',{sz:18,b:1});
 [['rt-s^2 > 0, r > 0','minimum',COL.green,-4.6],['rt-s^2 > 0, r < 0','maximum',COL.blue,-1.5],['rt-s^2 < 0','saddle',COL.red,1.6],['rt-s^2 = 0','test again',COL.gold,4.6]].forEach((o,i)=>{
  B.X([o[3],1,0],[2.9,1.3,1],{f:o[2],a:.25,c:o[2]});B.T([o[3],1.25,0],o[0],{sz:15,b:1});
  B.T([o[3],.35,0],o[1],{sz:18,b:1,c:o[2]})});
 B.T([0,-1,0],'f = x^3 + y^3 - 3xy: candidates (0,0) and (1,1)',{sz:17,b:1});
 B.T([0,-1.8,0],'at (1,1): rt-s^2 = 27 > 0, r = 6 > 0 -> minimum, f = -1',{sz:17,c:COL.green,b:1});
 B.T([0,-2.6,0],'at (0,0): rt-s^2 = -9 < 0 -> saddle',{sz:17,c:COL.red,b:1});
 B.T([0,-3.5,0],'write r, s, t values explicitly before concluding',{sz:16,c:COL.gray});
}};
SCX_MATH_PHY_BEEE['math:3']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Leibnitz: differentiate the limits',d:'d/dx of the integral from a(x) to b(x) of f(x,t) dt equals f(x, b) b\' - f(x, a) a\' plus the integral of df/dx. Moving limits contribute boundary terms - forget them and the whole answer collapses. The constant-limit case keeps only the integral term.',only:true},
{t:'Triple integral: mass of a solid',d:'Volume integral of density over a solid gives its mass. Set the inner limits first, then outward: dz, then dr, then dtheta for cylinders, where dV = r dz dr dtheta. Draw the region before writing a single limit.',only:true},
{t:'Elliptic integrals: arc length',d:'Arc length of an ellipse x = a sin(theta) gives a times the integral of sqrt(1 - e^2 sin^2 theta) - no elementary closed form. These are the elliptic integrals E(k) and F(k), first and second kind; the pendulum period hides F(k) too.',only:true},
{t:'Beta, Gamma and the bridge',d:'Gamma: Gamma(n+1) = n!, extended to fractions. Beta: B(m,n) = integral 0 to 1 of x^(m-1) (1-x)^(n-1) dx. The bridge: B(m,n) = Gamma(m) Gamma(n) / Gamma(m+n). Symmetry is free: B(m,n) = B(n,m).',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'DIFFERENTIATING UNDER THE SIGN',{sz:22,c:COL.red});
 B.T([0,2.7,0],'d/dx  integral a(x)..b(x) of f(x,t) dt',{sz:19,b:1,c:COL.red});
 B.L([[-4.6,1.2,0],[-1,1.2,0]],{c:COL.ink,w:2.8});B.T([-2.8,1.75,0],'a(x)',{sz:17,b:1,c:COL.gold});B.T([-1.1,1.75,0],'b(x)',{sz:17,b:1,c:COL.teal});
 B.T([-2.8,.6,0],'f(x, t) dt',{sz:17,c:COL.gray});
 B.A([-1,1.2,0],[-.2,1.2,0],{c:COL.teal,w:2.4});B.T([-1.6,1.9,0],'b\'(x)',{sz:14,c:COL.teal});
 B.A([-3.8,1.2,0],[-4.6,1.2,0],{c:COL.gold,w:2.4});B.T([-4.4,1.9,0],'a\'(x)',{sz:14,c:COL.gold});
 B.X([2.8,1.4,0],[3.4,1,1],{f:COL.teal,a:.25,c:COL.teal});B.T([2.8,1.4,0],'f(x,b) b\'',{sz:16,b:1,c:COL.teal});
 B.X([2.8,.1,0],[3.4,1,1],{f:COL.gold,a:.25,c:COL.gold});B.T([2.8,.1,0],'f(x,a) a\'',{sz:16,b:1,c:COL.gold});
 B.T([0,-.9,0],'plus  integral a..b of  df/dx  dt',{sz:18,b:1});
 B.T([0,-1.9,0],'constant limits: boundary terms vanish, only the inner integral stays',{sz:16,c:COL.gray});
 B.T([0,-2.8,0],'worked check: I(a) = int 0..1 e^(-at) dt, both routes give 2/e - 1',{sz:16,c:COL.teal,b:1});
 B.dyn((t,b)=>{const u=(t*.5)%1;b.D([-4.6+u*3.6,1.2,0],.12,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'TRIPLE INTEGRALS: LIMITS OUTWARD',{sz:22,c:COL.red});
 B.X([-4,1.3,0],[2.6,1.9,1.9],{f:COL.teal,a:.2,c:COL.teal});
 B.T([-4,2.6,0],'solid E',{sz:17,b:1,c:COL.teal});
 B.T([-4,.6,0],'mass = triple integral of rho dV',{sz:15,c:COL.gray});
 B.T([1.6,2.9,0],'order: z inside, r, then theta',{sz:17,b:1});
 B.T([1.6,2.1,0],'cylindrical: dV = r dz dr dtheta',{sz:18,b:1,c:COL.gold});
 B.T([1.6,1.3,0],'x = r cos(theta), y = r sin(theta)',{sz:16});
 B.T([1.6,.5,0],'spherical: dV = r^2 sin(phi) dr dtheta dphi',{sz:16,c:COL.blue,b:1});
 B.T([0,-1.1,0],'draw the shadow of the solid on the xy-plane first',{sz:17,b:1,c:COL.red});
 B.T([0,-1.9,0],'inner limits may depend on outer variables - never the reverse',{sz:17,c:COL.gray});
 B.T([0,-2.7,0],'unit cube: integral 0..1 three times = 1 - sanity check your limits',{sz:16,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.4)%1;b.D([-4+ (u-.5)*2.6,1.3,0],.12,{f:COL.gold})});
 B.s(2);lab(B,[0,3.4,0],'ELLIPTIC INTEGRALS E(k), F(k)',{sz:23,c:COL.red});
 B.C([-3.2,.9,0],1.9,{n:'z',c:COL.teal,w:2.6});
 B.T([-3.2,3.15,0],'x = a sin(theta), y = b cos(theta)',{sz:15,c:COL.gray});
 B.F(u=>{const th=u*1.2;return [-3.2+1.9*Math.sin(th),.9+1.9*.55*Math.cos(th),0]},0,1.2,{c:COL.red,w:3});
 B.T([-1.4,2.5,0],'arc L',{sz:17,b:1,c:COL.red});
 B.T([2.6,2.7,0],'L = a integral sqrt(1 - e^2 sin^2 theta) dtheta',{sz:16,b:1,c:COL.gold});
 B.T([2.6,1.9,0],'e = sqrt(1 - b^2/a^2)  eccentricity',{sz:15,c:COL.gray});
 B.T([2.6,1,0],'E(k): second kind (arc length)',{sz:16,b:1,c:COL.teal});
 B.T([2.6,.2,0],'F(k): first kind (pendulum time)',{sz:16,b:1,c:COL.blue});
 B.T([2.6,-.6,0],'no elementary closed form',{sz:15,c:COL.red,b:1});
 B.T([0,-2.5,0],'the simple pendulum period T = 4 sqrt(L/g) F(k) - k small -> 2 pi sqrt(L/g)',{sz:16,b:1});
 B.T([0,-3.4,0],'name the integral kind when asked, not just "not integrable"',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const th=(t*.9)%1.2;const th2=th*.6;b.D([-3.2+1.9*Math.sin(th), .9+1.9*.55*Math.cos(th),0],.11,{f:COL.gold})});
 B.s(3);lab(B,[0,3.4,0],'BETA AND GAMMA: THE BRIDGE',{sz:23,c:COL.red});
 B.X([-4.3,1.6,0],[3.2,1.7,1.1],{f:COL.teal,a:.22,c:COL.teal});
 B.T([-4.3,2.1,0],'Gamma',{sz:20,b:1,c:COL.teal});B.T([-4.3,1.2,0],'Gamma(n+1) = n!',{sz:16});B.T([-4.3,.5,0],'Gamma(1/2) = sqrt(pi)',{sz:15,c:COL.gray});
 B.X([4.3,1.6,0],[3.4,1.7,1.1],{f:COL.gold,a:.22,c:COL.gold});
 B.T([4.3,2.1,0],'Beta',{sz:20,b:1,c:COL.gold});B.T([4.3,1.2,0],'B(m,n) = int 0..1',{sz:15});B.T([4.3,.5,0],'x^(m-1)(1-x)^(n-1) dx',{sz:15,c:COL.gray});
 B.A([-2.5,1.6,0],[2.5,1.6,0],{c:COL.red,w:2.8});
 B.X([0,2.9,0],[5.6,.9,1],{f:COL.red,a:.25,c:COL.red});
 B.T([0,2.9,0],'B(m,n) = Gamma(m) Gamma(n) / Gamma(m+n)',{sz:17,b:1,c:COL.red});
 B.T([0,-.9,0],'symmetry is free: B(m,n) = B(n,m)',{sz:18,b:1,c:COL.green});
 B.T([0,-1.8,0],'B(2,3) = 1/12  and  Gamma(2)Gamma(3)/Gamma(5) = 2/24 = 1/12',{sz:17,c:COL.teal,b:1});
 B.T([0,-2.7,0],'fractions: Gamma halves connect to factorial doubles via duplication',{sz:16,c:COL.gray});
 B.T([0,-3.5,0],'state the bridge, then substitute - the standard 5-marker',{sz:16,c:COL.gray});
}};
SCX_MATH_PHY_BEEE['math:4']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Directional derivative and tangent plane',d:'D_u f = gradient f dot u-hat: the rate of change along unit direction u. It is largest when u points along the gradient, zero across it. For a level surface F(x,y,z) = c, the tangent plane at r0 is gradient F dot (r - r0) = 0.',only:true},
{t:'Line integral: work along a path',d:'The line integral of F over C sums F dot dr - the work done along the curve. It is path-independent exactly when F is conservative, F = gradient of some potential; around any closed loop a conservative field gives zero. Check that test before integrating.',only:true},
{t:'Surface and volume integrals',d:'The surface integral sums F dot n-hat dS - flux through the patch, with n-hat the unit normal. Parametrise with r(u,v): dS = |r_u x r_v| du dv. Triple integrals total what sits inside; flux through a closed surface is Gauss territory.',only:true},
{t:'Green theorem, verified by hand',d:'Closed line integral of (M dx + N dy) equals the double integral of (N_x - M_y) over the enclosed region, anticlockwise boundary. Verify with M = -y, N = x on the unit disc: N_x - M_y = 2, integral = 2 x area = 2 pi.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'DIRECTIONAL DERIVATIVE',{sz:23,c:COL.red});
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)B.T([-1.4+i*1.4,-.9+j*1.1,0],'.'.repeat(1),{sz:14,c:COL.gray});
 B.F(u=>[u*3.4,(u*3.4)*(u*3.4)*.22-1.8,0],-1,1,{c:COL.teal,w:2.6});
 B.D([-.6,.35,0],.15,{f:COL.red});B.T([-.3,.8,0],'P',{sz:18,b:1,c:COL.red});
 B.A([-.6,.35,0],[.9,1.15,0],{c:COL.teal,w:3});B.T([1.3,1.4,0],'grad f',{sz:18,b:1,c:COL.teal});
 B.A([-.6,.35,0],[.9,-.05,0],{c:COL.gold,w:2.8});B.T([1.35,-.35,0],'direction u',{sz:17,b:1,c:COL.gold});
 B.T([2.9,2.3,0],'D_u f = grad f . u-hat',{sz:19,b:1,c:COL.red});
 B.T([2.9,1.4,0],'max when u is along grad f',{sz:16,c:COL.gray});
 B.T([2.9,.6,0],'tangent plane: grad F . (r - r0) = 0',{sz:16,b:1,c:COL.blue});
 B.T([0,-3,0],'f = x^2+y^2 at (1,1): grad (2,2), rate along (1,1)/sqrt2 = 2 sqrt2',{sz:16,c:COL.teal,b:1});
 B.T([0,-3.6,0],'unit vector first - examiners deduct for forgetting it',{sz:16,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'WORK ALONG A CURVE',{sz:23,c:COL.red});
 B.F(u=>{const th=-1.2+u*2.4;return [Math.cos(th)*3.2,-.4+Math.sin(th)*1.8,0]},0,1,{c:COL.ink,w:3});
 B.T([4,1,0],'path C',{sz:18,b:1,c:COL.gray});
 B.L([[-3.2,-2.2,0],[3.2,-2.2,0]],{c:COL.gray,w:1.4,d:[4,3]});
 for(let i=0;i<5;i++){const th=-1.2+(i+.5)*2.4/5;const x=Math.cos(th)*3.2,y=-.4+Math.sin(th)*1.8;
  B.A([x,y,0],[x+.5,y+.55,0],{c:COL.teal,w:2.2});B.T([x+.5,y-.35,0],'F',{sz:15,c:COL.teal,b:1})}
 B.T([0,2.9,0],'work = integral over C of  F . dr',{sz:20,b:1,c:COL.red});
 B.T([-4.6,.4,0],'conservative?',{sz:17,b:1,c:COL.gold});
 B.T([-4.6,-.4,0],'F = grad f  ->  depends only on endpoints',{sz:15,c:COL.gray});
 B.T([-4.6,-1.2,0],'closed loop then gives 0',{sz:15,c:COL.teal,b:1});
 B.T([0,-3,0],'curl zero is the quick conservative check (Unit 4 ties in)',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.4)%1;const th=-1.2+u*2.4;const x=Math.cos(th)*3.2,y=-.4+Math.sin(th)*1.8;b.D([x,y,0],.12,{f:COL.gold})});
 B.s(2);lab(B,[0,3.4,0],'FLUX THROUGH A SURFACE',{sz:23,c:COL.red});
 B.P([[-4.6,.6,0],[-1,.9,0],[.4,-.4,0],[-3,-.7,0]],{f:COL.teal,a:.22,c:COL.teal,w:2});
 B.T([-2.1,1.4,0],'surface S, dS = |r_u x r_v| du dv',{sz:15,c:COL.gray});
 for(let i=0;i<4;i++){const px=-4+i*1.1;B.A([px,.35,0],[px,.35+1.2,0],{c:COL.blue,w:2.4});B.T([px+.3,1.3,0],'n-hat',{sz:14,c:COL.blue,b:1})}
 B.T([.4,2.5,0],'flux = double integral of  F . n-hat  dS',{sz:18,b:1,c:COL.red});
 B.X([4.3,-.7,0],[2.2,1.6,1.6],{f:COL.gold,a:.2,c:COL.gold});
 [[-.8,-.1,-.5,-.7],[.8,-.1,.5,-.7],[-.8,1.2,-.5,1.5],[.8,1.2,.5,1.5]].forEach(a2=>B.A([4.3+a2[0],a2[1],.8],[4.3+a2[2],a2[3],.8],{c:COL.red,w:2}));
 B.T([4.3,1.4,0],'closed surface:',{sz:16,c:COL.gray});B.T([4.3,.7,0],'outward flux = Gauss',{sz:15,b:1,c:COL.red});
 B.T([0,-3,0],'orient n-hat outward for closed surfaces, consistently for open ones',{sz:16,b:1});
 B.T([0,-3.6,0],'parametrise, compute r_u x r_v, then integrate - three marking steps',{sz:16,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'GREEN THEOREM VERIFIED',{sz:23,c:COL.red});
 B.T([0,2.9,0],'closed integral (M dx + N dy)  =  double integral (N_x - M_y) dA',{sz:18,b:1,c:COL.red});
 B.C([-3.4,.4,0],1.5,{n:'z',c:COL.teal,w:2.8});
 B.A([-3.4,1.9,0],[-2.4,1.55,0],{c:COL.teal,w:2.2});B.T([-3.9,2.35,0],'anticlockwise',{sz:14,c:COL.teal,b:1});
 B.T([-3.4,.4,0],'R',{sz:17,b:1,c:COL.teal});
 B.X([1.8,1.4,0],[4.4,1.5,1],{f:COL.paper,a:.45,c:COL.ink,w:1.6});
 B.T([1.8,1.7,0],'M = -y,   N = x   on the unit disc',{sz:16,b:1});
 B.T([1.8,.9,0],'N_x - M_y = 1 - (-1) = 2',{sz:16,c:COL.teal,b:1});
 B.T([1.8,.1,0],'double integral = 2 x area = 2 pi',{sz:16,b:1,c:COL.gold});
 B.T([1.8,-.7,0],'direct: (sin^2 + cos^2) dt = 2 pi  agrees',{sz:15,c:COL.gray});
 B.T([0,-2.2,0],'boundary anticlockwise, region on your left - signs live or die here',{sz:17,b:1,c:COL.gray});
 B.T([0,-3.1,0],'Green is the 2-D face of Stokes - quote the link for the extra mark',{sz:16,c:COL.teal,b:1});
 B.dyn((t,b)=>{const a=t*.8;const px=-3.4+Math.cos(a)*1.5,py=.4+Math.sin(a)*1.5;b.D([px,py,0],.11,{f:COL.gold})});
}};
SCX_MATH_PHY_BEEE['phy:0']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Division of amplitude: thin films',d:'Light hitting a thin film splits at the top and bottom surfaces; the two beams recombine with a path difference 2nt cos r. Soap bubbles and oil films colour this way - same beam, divided amplitude, interference by path difference. Brightness alternates as thickness or angle changes.',only:true},
{t:'Michelson: count wavelengths with mirrors',d:'A beam splitter sends light along two perpendicular arms to mirrors M1 and M2; the recombined fringes shift one full fringe each time the mirror moves by lambda/2, because the path changes 2d. Moving M1 by a known distance counts fringes and measures wavelength.',only:true},
{t:'Young double slit: fringes by geometry',d:'Two slits d apart on a screen D away give bright fringes spaced beta = lambda D / d. Path difference d sin theta = m lambda for bright, (m + 1/2) lambda for dark. With lambda 600 nm, d 0.2 mm, D 1 m: beta = 3 mm - measurable with a scale.',only:true},
{t:'Circular aperture: the Airy disc',d:'A round hole diffracts light into a central Airy disc ringed by faint circles; the first dark ring sits at sin theta = 1.22 lambda / a. Smaller aperture, bigger disc. Every circular telescope or camera lens images stars through this pattern.',only:true},
{t:'Rayleigh criterion: resolving power',d:'Two point sources are just resolved when the peak of one Airy pattern falls on the first dark ring of the other: theta_min = 1.22 lambda / D. Bigger telescope diameter D or shorter wavelength resolves finer detail - that single formula is the answer.',only:true},
{t:'Double refraction: ordinary and extraordinary',d:'In calcite one incoming ray splits into two: the o-ray obeys Snell law in every direction; the e-ray travels with a direction-dependent speed. Looking through the crystal you see two images - the crystal has two refractive indices.',only:true},
{t:'Nicol prism: one polarisation out',d:'A calcite crystal cut and rejoined with Canada balsam: the o-ray hits the balsam above its critical angle and is totally reflected away; only the e-ray (plane polarised) emerges. Two Nicols crossed give zero light - analyser and polariser.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'THIN FILM: SPLIT AND RECOMBINE',{sz:22,c:COL.red});
 B.L([[-6,1.5,0],[6,1.5,0]],{c:COL.gray,w:2});
 B.P([[-6,.9,0],[6,.9,0],[6,.2,0],[-6,.2,0]],{f:COL.blue,a:.25});
 B.T([0,.55,0],'film, thickness t, index n',{sz:14,c:COL.blue,b:1});
 B.A([-4.5,3,0],[-3.2,1.7,0],{c:COL.gold,w:2.4});
 B.A([-3.2,1.5,0],[-3.2,1.1,0],{c:COL.teal,w:2.2});B.A([-3.2,1.1,0],[-2.6,2.4,0],{c:COL.teal,w:2.2});
 B.A([-3.2,1.5,0],[-1.6,2.6,0],{c:COL.gold,w:2.2});B.T([-1.2,2.9,0],'beam 2 (bottom bounce)',{sz:14,c:COL.gold,b:1});
 B.T([-4.9,3.2,0],'beam 1 (top bounce)',{sz:14,c:COL.teal,b:1});
 B.T([1.9,2.2,0],'path difference = 2 n t cos r',{sz:17,b:1,c:COL.red});
 B.T([1.9,1.4,0],'constructive: 2nt cos r = m lambda',{sz:14});
  B.T([0,-1.5,0],'soap bubble colours = thickness map',{sz:16,b:1});
  B.T([0,-2.6,0],'cos r term: colour bands curve across the film',{sz:15,c:COL.gray});
  B.T([0,-3.6,0],'amplitude divided, path difference decides',{sz:14,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'MICHELSON INTERFEROMETER',{sz:22,c:COL.red});
 B.D([-.6,1.2,0],.22,{f:COL.gold}); B.T([-.6,1.85,0],'beam splitter',{sz:14,c:COL.gold,b:1});
 B.A([-4.5,1.2,0],[-1,1.2,0],{c:COL.teal,w:2.4}); B.T([-4.6,1.7,0],'source',{sz:14,b:1,c:COL.teal});
 B.A([-.2,1.6,0],[3.4,2.8,0],{c:COL.teal,w:2.4});B.L([[3.4,2.8,0],[4.6,2.8,0]],{c:COL.red,w:3}); B.T([4,3.3,0],'M2',{sz:14,b:1,c:COL.red});
 B.A([-.2,.8,0],[-.2,-1.6,0],{c:COL.teal,w:2.4});B.L([[-.9,-1.6,0],[.5,-1.6,0]],{c:COL.red,w:3}); B.T([1.1,-1.6,0],'M1 (movable)',{sz:14,b:1,c:COL.red});
 B.A([-.2,1,0],[-3.2,-.4,0],{c:COL.green,w:2.2}); B.T([-3.7,-.9,0],'eye: fringes',{sz:14,b:1,c:COL.green});
  B.T([0,-3.2,0],'shift 1 fringe = move M1 by lambda / 2',{sz:17,b:1,c:COL.red});
  B.T([0,-3.7,0],'count N fringes over distance d: lambda = 2d / N',{sz:14,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.5)%1;b.L([[3.4,2.8,0],[4.6+ (u-.5)*.4,2.8,0]],{c:COL.red,w:3})});
 B.s(2);lab(B,[0,3.4,0],'DOUBLE SLIT GEOMETRY',{sz:22,c:COL.red});
 B.L([[-4.6,2.4,0],[-4.4,2.15,0],[-4.2,2.4,0],[-4,2.15,0],[-3.8,2.4,0]],{c:COL.teal,w:2});
  B.T([-4.2,3.05,0],'two slits, separation d',{sz:14,c:COL.teal,b:1});
 B.L([[6,-2.6,0],[6,2.6,0]],{c:COL.gray,w:2.4}); B.T([6.3,.9,0],'screen, distance D',{sz:13,c:COL.gray});
 for(let k=-2;k<=2;k++)B.D([6,k*.55,0],.12,{f:k%2===0?COL.gold:COL.gray});
  B.T([6.5,1.7,0],'bright beta apart',{sz:13,c:COL.gold,b:1});
 B.A([-.2,1.6,0],[2,1.05,0],{c:COL.teal,w:2});B.A([-.2,1.2,0],[2,0,0],{c:COL.gold,w:2});
 B.A([-.2,.8,0],[2,-1,0],{c:COL.teal,w:2});
 B.L([[0,-2.2,0],[0,1.9,0]],{c:COL.gray,w:1.3}); B.T([.3,-2.2,0],'centre O',{sz:13,c:COL.gray});
  B.T([2.9,2.6,0],'beta = lambda D / d',{sz:18,b:1,c:COL.red});
  B.T([2.9,1.8,0],'d sin(theta) = m lambda  bright',{sz:13});
  B.T([2.9,1,0],'600 nm, d = .2 mm, D = 1 m:',{sz:13});
  B.T([2.9,.3,0],'beta = 3 mm',{sz:14,b:1,c:COL.green});
  B.T([0,-3.5,0],'fringe spacing shrinks if d grows - quote the inverse link',{sz:14,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'CIRCULAR APERTURE: AIRY DISC',{sz:21,c:COL.red});
 for(let k=0;k<4;k++)B.C([0,1,0],1.5-k*.45,{n:'z',c:k===0?COL.gold:COL.gray,w:k===0?3:1.6});
 B.T([0,1,0],'Airy disc',{sz:14,b:1,c:COL.gold});
 B.A([-3.4,2.6,0],[-.6,1.6,0],{c:COL.teal,w:2.2});B.L([[-4.4,2.4,0],[-4,2.8,0],[-3.6,2.4,0],[-3.2,2.8,0],[-2.8,2.4,0]],{c:COL.teal,w:2});
  B.T([-4.4,3.2,0],'aperture radius a',{sz:14,c:COL.teal,b:1});
  B.T([4.1,2.6,0],'first dark ring:',{sz:15,b:1});
  B.T([4.1,1.8,0],'sin(theta) = 1.22 lambda / a',{sz:16,b:1,c:COL.red});
  B.T([4.1,1,0],'small a -> fat disc',{sz:14,c:COL.gray});
  B.T([0,-1.6,0],'rings carry 16 percent of the light - the disc, 84',{sz:15,b:1});
  B.T([0,-2.8,0],'this blur sets every circular-lens limit next',{sz:14,c:COL.teal});
 B.dyn((t,b)=>{const u=t%1;b.D([Math.cos(u*6.28)*1.5,1+Math.sin(u*6.28)*1.5,0],.1,{f:COL.gold})});
 B.s(4);lab(B,[0,3.4,0],'RAYLEIGH: JUST RESOLVED',{sz:22,c:COL.red});
 for(let k=0;k<3;k++){const x=-4.3+k*1.5;B.C([x,1.6,0],.62,{n:'z',c:COL.gray,w:1.6});B.C([x,1.6,0],.3,{n:'z',c:k===1?COL.gold:COL.teal,w:2.2})}
  B.T([-4.3,2.7,0],'unresolved',{sz:13,c:COL.teal,b:1});
  B.T([-2.8,2.7,0],'just resolved',{sz:13,c:COL.gold,b:1});
  B.T([-1.3,2.7,0],'resolved',{sz:13,c:COL.teal,b:1});
  B.T([2.9,2.6,0],'theta_min = 1.22 lambda / D',{sz:17,b:1,c:COL.red});
  B.T([2.9,1.8,0],'D = telescope mirror diameter',{sz:13,c:COL.gray});
  B.T([2.9,1,0],'lambda 550 nm, D 5 m: 1.3e-7 rad',{sz:13});
  B.T([2.9,.2,0],'resolving power = 1/theta_min = D/(1.22 lambda)',{sz:13,b:1,c:COL.teal});
  B.T([0,-1.5,0],'big D wins: why observatories build giant mirrors',{sz:15,b:1});
  B.T([0,-2.7,0],'quote the criterion in words, then the formula',{sz:14,c:COL.gray});
 B.s(5);lab(B,[0,3.4,0],'CALCITE: TWO REFRACTED RAYS',{sz:21,c:COL.red});
 B.P([[-2.6,-.4,0],[1.8,-.4,0],[.6,-2.6,0],[-3.8,-2.6,0]],{f:COL.paper,a:.35,c:COL.ink,w:1.6});
  B.T([-.8,-1.5,0],'calcite crystal',{sz:14,c:COL.ink,b:1});
 B.A([-2.4,2.9,0],[-1,1.6,0],{c:COL.gold,w:2.4}); B.T([-2.6,3.2,0],'one ray in',{sz:14,b:1,c:COL.gold});
 B.A([-.2,1.4,0],[-.6,-.6,0],{c:COL.teal,w:2.2});B.A([-.6,-.8,0],[-1,-2.2,0],{c:COL.teal,w:2.2});
  B.T([-1.9,-2.5,0],'o-ray: Snell everywhere',{sz:13,c:COL.teal,b:1});
 B.A([-.2,1.4,0],[.8,-.6,0],{c:COL.blue,w:2.2});B.A([.8,-.8,0],[1.6,-2.4,0],{c:COL.blue,w:2.2});
  B.T([2.4,-2.5,0],'e-ray: speed depends on direction',{sz:13,c:COL.blue,b:1});
  B.T([0,1.9,0],'two images through a calcite block',{sz:15,b:1,c:COL.red});
  B.T([0,-3.6,0],'optic axis: direction where o and e speeds agree',{sz:14,c:COL.gray});
 B.s(6);lab(B,[0,3.4,0],'NICOL PRISM',{sz:23,c:COL.red});
 B.P([[-4.6,-.6,0],[1.4,-.6,0],[2.4,-2.2,0],[-3.6,-2.2,0]],{f:COL.paper,a:.35,c:COL.ink,w:1.6});
 B.L([[-3.4,-.6,0],[-1,-2.2,0]],{c:COL.gold,w:2.4});
  B.T([-1.6,-1.2,0],'Canada balsam layer',{sz:13,c:COL.gold,b:1});
 B.A([-5.9,1.9,0],[-3.4,.9,0],{c:COL.teal,w:2.4}); B.T([-5.6,2.5,0],'unpolarised in',{sz:13,c:COL.teal,b:1});
 B.A([-2.2,-.9,0],[-2.9,-1.9,0],{c:COL.red,w:2.2}); B.T([-4,-2.1,0],'o-ray reflected out',{sz:13,c:COL.red,b:1});
 B.A([.2,-.9,0],[3.4,-.9,0],{c:COL.blue,w:2.6}); B.T([4.3,-.5,0],'e-ray out:',{sz:14,c:COL.blue,b:1});
  B.T([4.3,-1.3,0],'plane polarised',{sz:14,b:1,c:COL.blue});
  B.T([0,2.5,0],'balsam n between o and e: o-ray dies by TIR',{sz:15,b:1});
  B.T([0,-3.6,0],'crossed Nicols: polariser + analyser at 90 deg = dark',{sz:14,c:COL.teal});
}};
SCX_MATH_PHY_BEEE['phy:1']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'What makes laser light special',d:'Four words: monochromatic (one wavelength), coherent (all in step), highly directional (tiny divergence), intense (energy in one mode). Ordinary bulbs fail all four. Every laser answer should open with this list and one contrast sentence.',only:true},
{t:'Einstein A and B coefficients',d:'Spontaneous emission rate = A21 N2 (random, incoherent). Stimulated rate = B21 N2 rho(nu) - the photon triggers an identical twin. Absorption = B12 N1 rho. At equilibrium B12 = B21, and A21/B21 = 8 pi h nu^3 / c^3 - higher frequency favours spontaneous loss.',only:true},
{t:'Pumping beats the A21 drain',d:'To invert, the upper level N2 must exceed N1 - unnatural, since A21 drains it. Pump hard: flash lamp (ruby, optical), electric discharge (He-Ne), or current injection (diode). Two-level pumping saturates; three- and four-level schemes succeed.',only:true},
{t:'The resonator selects one mode',d:'Two mirrors bounce the light thousands of times: gain per round trip must exceed losses. The axial standing-wave condition L = m lambda/2 cleans the spectrum to a single mode; the half-silvered mirror leaks out the working beam.',only:true},
{t:'He-Ne: discharge pumping at 632.8 nm',d:'Electric current excites He atoms; resonant collisions hand the energy to Ne atoms, inverting Ne levels. The famous transition drops to lambda 632.8 nm red. Low power but superb coherence - metrology and alignment use it.',only:true},
{t:'Semiconductor laser: current in, light out',d:'Heavily doped p-n junction: forward current floods the active region with electrons and holes; recombination emits photons, and cleaved facets act as mirrors. Size of a grain of rice, driven by milliamps - every barcode scanner and optical disc.',only:true},
{t:'Acceptance angle and NA',d:'Core index n1, cladding n2: light inside the acceptance cone undergoes total internal reflection at the core-cladding wall. NA = sqrt(n1^2 - n2^2) = sin(theta_a). Example: n1 1.5, n2 1.45 gives NA 0.383, theta_a about 22.5 degrees.',only:true},
{t:'Fibre types, losses, and sensors',d:'Single-mode: tiny core, one path, best for long haul. Multimode step-index: many paths, modal dispersion. Graded-index: bent profile equalises speeds. Losses: absorption, scattering (Rayleigh), bending. Twist a fibre and light leaks - the fibre-optic sensor principle.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'FOUR TRADEMARKS OF LASER',{sz:22,c:COL.red});
 [['mono','one wavelength',COL.teal,-4.5],['coherent','in step, phase locked',COL.gold,-1.5],['directional','tiny divergence',COL.blue,1.5],['intense','power in one mode',COL.red,4.5]].forEach(s2=>{
  bx(B,[s2[2],1.9,0],[2.6,1.3,1],s2[0].toUpperCase(),s2[2],{sz:17});B.T([s2[2],.9,0],s2[1],{sz:13,c:COL.gray})});
 sineW(B,-5.9,-1.3,1.1,3,0,{c:COL.teal,w:2});
 sineW(B,-5.9,-1.3,1.1,3,0,{c:COL.red,w:2,d:[4,3]});
  B.T([0,-2.4,0],'bulb: many lambdas, random phase, all directions',{sz:15,c:COL.gray});
  B.T([0,-3.4,0],'laser: one lambda, same phase, one direction',{sz:15,b:1,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'EINSTEIN A21, B21, B12',{sz:22,c:COL.red});
 bx(B,[-4.7,2.3,0],[3,1.1,1],'N2 upper',COL.red,{sz:16});
 bx(B,[-4.7,-.7,0],[3,1.1,1],'N1 lower',COL.teal,{sz:16});
 B.A([-3.2,1.7,0],[-3.2,-.1,0],{c:COL.gold,w:2.4}); B.T([-3.9,.8,0],'A21: spontaneous',{sz:13,c:COL.gold,b:1});
  B.T([-.7,2.3,0],'B21: stimulated',{sz:14,c:COL.blue,b:1});
 B.A([-.4,1.7,0],[-.4,-.1,0],{c:COL.blue,w:2.4});
 B.A([-.4,-.1,0],[-.4,1.7,0],{c:COL.teal,w:2.4}); B.T([.3,.8,0],'B12: absorption up',{sz:13,c:COL.teal,b:1});
  B.T([3.7,2.5,0],'B12 = B21 (always)',{sz:14,b:1});
  B.T([3.7,1.7,0],'A21/B21 = 8 pi h nu^3 / c^3',{sz:13,b:1,c:COL.red});
  B.T([3.7,.9,0],'rate = B21 N2 rho(nu)',{sz:13});
  B.T([3.7,.1,0],'twin photons: coherent!',{sz:13,b:1,c:COL.gold});
  B.T([0,-1.9,0],'nu^3 punishes high frequencies - green lasers are harder than red',{sz:14,c:COL.gray});
  B.T([0,-3.1,0],'stimulated twin: same direction, same phase, same lambda',{sz:14,b:1,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.8)%1;b.D([-3.2,1.7-1.8*u,0],.12,{f:COL.gold})});
 B.s(2);lab(B,[0,3.4,0],'PUMPING SCHEMES',{sz:23,c:COL.red});
 [['flash lamp','optical (ruby)',COL.teal,-4.3],['discharge','electrical (He-Ne)',COL.gold,-1.4],['current','injection (diode)',COL.blue,1.5]].forEach(p=>{
  bx(B,[p[2],2.2,0],[2.5,1.2,1],p[0],p[2],{sz:14});B.T([p[2],1.2,0],p[1],{sz:12,c:COL.gray})});
  B.T([4.5,2.6,0],'2-level: saturates',{sz:14,b:1,c:COL.red});
  B.T([4.5,1.8,0],'absorption balances pump',{sz:12,c:COL.gray});
  B.T([4.5,1,0],'3-level: ruby works, inefficient',{sz:12,c:COL.teal});
  B.T([4.5,.2,0],'4-level: fast drain, easy inversion',{sz:12,b:1,c:COL.green});
  B.T([0,-1.3,0],'goal: N2 > N1 - population inversion',{sz:16,b:1,c:COL.red});
  B.T([0,-2.5,0],'name the pump AND the level scheme in the answer',{sz:14,c:COL.gray});
  B.T([0,-3.6,0],'inversion + resonator = laser oscillator',{sz:14,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'RESONATOR: GAIN BEATS LOSS',{sz:21,c:COL.red});
 B.L([[-4.9,1.5,0],[-4.9,-.9,0]],{c:COL.teal,w:3});B.L([[4.9,1.5,0],[4.9,-.9,0]],{c:COL.red,w:3});
  B.T([-4.9,2,0],'mirror 100 percent',{sz:12,c:COL.teal,b:1});
  B.T([4.9,2,0],'output mirror ~98',{sz:12,c:COL.red,b:1});
 for(let i=0;i<5;i++)B.A([-4.5+i*1.8,1.1,0],[-2.9+i*1.8,1.1,0],{c:COL.gold,w:2});
 for(let i=0;i<5;i++)B.A([4.5-i*1.8,-.5,0],[2.9-i*1.8,-.5,0],{c:COL.gold,w:2});
 B.A([.2,1.1,0],[2.2,-.3,0],{c:COL.gold,w:2,d:[4,3]}); B.T([2.9,-.9,0],'beam out',{sz:13,b:1,c:COL.gold});
  B.T([0,-2.3,0],'standing wave: L = m lambda / 2 - one mode survives',{sz:15,b:1,c:COL.teal});
  B.T([0,-3.4,0],'gain round trip > reflection + scattering losses',{sz:14,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'He-Ne AT 632.8 nm',{sz:22,c:COL.red});
 bx(B,[-4.9,1.7,0],[2.4,1.4,1.1],'He atoms',COL.teal,{sz:16});
 bx(B,[-1.6,1.7,0],[2.4,1.4,1.1],'Ne atoms',COL.gold,{sz:16});
 B.A([-3.6,1.7,0],[-2.9,1.7,0],{c:COL.red,w:2.4}); B.T([-3.25,2.7,0],'collision hands energy',{sz:12,c:COL.red,b:1});
  B.T([-4.9,.4,0],'discharge pump: electrons hit He',{sz:12,c:COL.gray});
  B.T([-1.6,.4,0],'Ne upper level fills -> inversion',{sz:12,c:COL.teal,b:1});
 sineW(B,1.9,1.7,.5,3,0,{c:COL.red,w:2.6});
  B.T([3.9,2.6,0],'lambda = 632.8 nm',{sz:16,b:1,c:COL.red});
  B.T([3.9,1.8,0],'red, continuous, mW power',{sz:13,c:COL.gray});
  B.T([3.9,1,0],'alignment, interferometry, barcode',{sz:12,c:COL.teal});
  B.T([0,-1.7,0],'He does not lase - it is the energy courier',{sz:15,b:1});
  B.T([0,-3,0],'contrast ruby: three-level, pulsed, 694.3 nm flash-pumped',{sz:14,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.7)%1;b.D([-3.6+u*.7,1.7,0],.1,{f:COL.gold})});
 B.s(5);lab(B,[0,3.4,0],'DIODE LASER: THE JUNCTION',{sz:21,c:COL.red});
 B.X([-4.9,1.6,0],[2.6,1.8,1.3],{f:COL.gold,a:.3,c:COL.gold});
  B.T([-4.9,2.8,0],'p-side',{sz:14,b:1,c:COL.gold});
 B.X([.3,1.6,0],[2.6,1.8,1.3],{f:COL.teal,a:.3,c:COL.teal});
  B.T([.3,2.8,0],'n-side',{sz:14,b:1,c:COL.teal});
 for(let i=0;i<7;i++)B.D([-4.6+i*.62,1.3,0],.1,{f:COL.gray});
  B.T([-2.3,.7,0],'active region: e + h -> photon',{sz:12,b:1,c:COL.red});
 B.L([[-2.3,1.6,0],[1.6,1.6,0]],{c:COL.red,w:2});
  B.T([1.9,1.6,0],'cleaved facets = mirrors',{sz:12,c:COL.gray,b:1});
  B.T([3.9,2.6,0],'mA current drives it',{sz:13,b:1,c:COL.teal});
  B.T([3.9,1.8,0],'lambda by band gap of the material',{sz:12,c:COL.gray});
  B.T([3.9,1,0],'GaAs ~ 850 nm, InGaAsP for 1.3-1.55 um fibre windows',{sz:11,c:COL.blue});
  B.T([0,-1.5,0],'rice-grain size, direct electrical pumping, cheapest photon factory',{sz:14,b:1});
  B.T([0,-2.7,0],'uses: scanners, printers, fibre links, laser pointers',{sz:13,c:COL.teal});
 B.s(6);lab(B,[0,3.4,0],'ACCEPTANCE CONE AND NA',{sz:21,c:COL.red});
 B.L([[0,-2.6,0],[0,2.6,0]],{c:COL.gray,w:1.4});
 B.L([[-1.6,2.6,0],[-1.6,2.2,0],[1.6,2.2,0],[1.6,2.6,0]],{c:COL.teal,w:2});
  B.T([0,3,0],'core n1, cladding n2',{sz:13,c:COL.teal,b:1});
 B.L([[-1.6,.4,0],[1.6,.4,0]],{c:COL.gold,w:2}); B.T([2.2,.4,0],'cladding',{sz:11,c:COL.gold});
 B.L([[-.4,-.6,0],[-.4,-1.9,0],[1.6,-1.9,0],[1.6,-.6,0]],{c:COL.gold,w:1.8,d:[4,3]});
 B.A([-4.5,-1.9,0],[-.6,-1.9,0],{c:COL.red,w:2.4}); B.T([-4.9,-1.4,0],'ray within theta_a',{sz:12,c:COL.red,b:1});
 for(let k=0;k<4;k++)B.A([-.4+ (k+.5)*.5,-.9-k*.2,0],[-.4+(k+.5)*.5-.01,-1.6,0],{c:COL.blue,w:1.8});
  B.T([3.3,1.4,0],'NA = sqrt(n1^2 - n2^2)',{sz:16,b:1,c:COL.red});
  B.T([3.3,.6,0],'n1 1.5, n2 1.45 -> NA 0.383',{sz:13});
  B.T([3.3,-.2,0],'theta_a = sin^-1(NA) = 22.5 deg',{sz:13,b:1,c:COL.green});
  B.T([0,-3.3,0],'outside the cone: refracts out, no guiding',{sz:14,b:1,c:COL.gray});
  B.T([0,-3.7,0],'NA collects light; it does not equal bandwidth',{sz:12,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.4)%1;b.D([-4.5+u*3.9,-1.9,0],.11,{f:COL.gold})});
 B.s(7);lab(B,[0,3.4,0],'FIBRE FAMILIES AND LOSSES',{sz:21,c:COL.red});
 [['single mode','tiny core, one path',COL.teal,-4.4],['multimode step','many paths, dispersion',COL.gold,-1.4],['graded index','profile bends paths equal',COL.blue,1.6]].forEach(f2=>{
  bx(B,[f2[2],2,0],[2.6,1.3,1],f2[0],f2[2],{sz:13});B.T([f2[2],1,0],f2[1],{sz:11,c:COL.gray})});
  B.T([4.7,2.4,0],'long haul: single mode',{sz:12,b:1,c:COL.teal});
  B.T([4.7,1.6,0],'campus links: multimode',{sz:12});
  B.T([4.7,.8,0],'1.55 um window: lowest loss',{sz:12,b:1,c:COL.green});
  B.T([0,-.7,0],'losses: absorption, Rayleigh scattering, bending',{sz:15,b:1,c:COL.red});
  B.T([0,-1.8,0],'bend the fibre -> light leaks -> intensity sensor',{sz:14,b:1,c:COL.gold});
  B.T([0,-2.9,0],'sensors: temperature, pressure, rotation (gyroscope), strain',{sz:13,c:COL.teal});
  B.T([0,-3.6,0],'immunity to EMI is the classic advantage line',{sz:13,c:COL.gray});
}};
SCX_MATH_PHY_BEEE['phy:2']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Gauss: flux counts the charge inside',d:'Electric flux through any closed surface equals the enclosed charge over epsilon0: q / eps0. A point charge gives E = q / 4 pi eps0 r^2; a sheet gives a constant field. Choose the surface to match the symmetry - sphere, cylinder or pillbox.',only:true},
{t:'Gauss in dielectric: use D',d:'Inside matter, free charge and bound charge both appear, so Gauss uses the displacement field: closed surface integral of D = q_free, with D = eps0 E + P = eps eps0 E. Bound charge hides inside P - the displacement absorbs it.',only:true},
{t:'Magnetic fields: currents make them',d:'Biot-Savart: dB from a current element falls as 1/r^2 and wraps around the wire. Ampere: the closed line integral of B = mu0 I_enclosed - straight wire gives B = mu0 I / 2 pi r; solenoid gives B = mu0 n I inside. Right-hand thumb sets the direction.',only:true},
{t:'Poynting theorem: energy flow',d:'The Poynting vector S = (1/mu0) E x B (or E x H) points the direction energy flows; its magnitude is watts per square metre. The theorem says incoming surface flux = field energy lost + Joule heat - energy bookkeeping for fields.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'GAUSS COUNTS CHARGE',{sz:23,c:COL.red});
 B.C([0,1.1,0],1.9,{n:'z',c:COL.teal,w:2.6});
 B.D([0,1.1,0],.2,{f:COL.red}); B.T([.45,1.35,0],'q enclosed',{sz:14,c:COL.red,b:1});
 for(let i=0;i<8;i++){const a=i*PI/4;B.A([Math.cos(a)*1.9,1.1+Math.sin(a)*1.9,0],[Math.cos(a)*2.6,1.1+Math.sin(a)*2.6,0],{c:COL.gold,w:1.8})}
  B.T([0,3.4,0],'flux = q / eps0',{sz:18,b:1,c:COL.red});
  B.T([2.9,2.6,0],'point charge: E = q/4 pi eps0 r^2',{sz:13,b:1});
  B.T([2.9,1.8,0],'infinite sheet: E = sigma/2 eps0',{sz:13});
  B.T([2.9,1,0],'match surface to symmetry',{sz:13,c:COL.gray});
  B.T([0,-1.3,0],'charge outside the surface contributes zero net flux',{sz:15,b:1});
  B.T([0,-2.5,0],'draw the Gaussian surface first, then compute',{sz:14,c:COL.teal});
  B.T([0,-3.5,0],'symmetric cases only - remember the three shapes',{sz:13,c:COL.gray});
 B.dyn((t,b)=>{const a=t*1.4;b.A([Math.cos(a)*1.9,1.1+Math.sin(a)*1.9,0],[Math.cos(a)*2.7,1.1+Math.sin(a)*2.7,0],{c:COL.gold,w:2.2})});
 B.s(1);lab(B,[0,3.4,0],'D = eps0 E + P',{sz:23,c:COL.red});
 B.L([[-5.6,1.5,0],[-1.6,1.5,0]],{c:COL.ink,w:2});B.L([[-5.6,-.7,0],[-1.6,-.7,0]],{c:COL.ink,w:2});
 B.P([[-1.6,1.9,0],[1.8,1.9,0],[1.8,-1.1,0],[-1.6,-1.1,0]],{f:COL.gold,a:.25});
  B.T([.1,.4,0],'dielectric',{sz:14,c:COL.gold,b:1});
  B.T([-3.6,.4,0],'+ and - free plates',{sz:13,c:COL.gray});
 for(let i=0;i<5;i++){B.A([-1+i*.5,1.6,0],[-1+i*.5,.9,0],{c:COL.teal,w:1.6});}
 for(let i=0;i<5;i++)B.A([-1+i*.5,1.6,0],[-1+i*.5,.9,0],{c:COL.teal,w:1.6});
  B.T([3.3,2.4,0],'D field: free charge only',{sz:14,b:1,c:COL.red});
  B.T([3.3,1.6,0],'D = eps0 E + P = eps eps0 E',{sz:14,b:1});
  B.T([3.3,.8,0],'P: polarisation of the medium',{sz:13,c:COL.gray});
  B.T([3.3,0,0],'bound charge hides inside P',{sz:13,c:COL.teal});
  B.T([0,-1.9,0],'closed integral of D = q_free enclosed',{sz:16,b:1,c:COL.red});
  B.T([0,-3.1,0],'capacitor with dielectric: C = K C0, K = relative permittivity',{sz:14,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'CURRENTS MAKE B',{sz:23,c:COL.red});
 B.L([[0,2.4,0],[0,-2.4,0]],{c:COL.teal,w:2.6}); B.T([.4,2.7,0],'wire, current I up',{sz:13,c:COL.teal,b:1});
 for(let i=0;i<4;i++){const r=.7+i*.5;B.C([0,.4,0],r,{n:'z',c:COL.gold,w:1.8})}
 B.A([1.7,.4,0],[2.2,.9,0],{c:COL.gold,w:2}); B.T([2.6,1.3,0],'B wraps around',{sz:13,c:COL.gold,b:1});
  B.T([2.9,.2,0],'B = mu0 I / 2 pi r',{sz:15,b:1});
  B.T([2.9,-.6,0],'Ampere: line integral B = mu0 I_enc',{sz:13});
  B.T([2.9,-1.4,0],'solenoid: B = mu0 n I inside',{sz:13});
  B.T([2.9,-2.2,0],'Biot-Savart: 1/r^2 element law',{sz:13});
  B.T([0,-3.4,0],'right-hand thumb: current up, B anticlockwise seen from top',{sz:13,c:COL.teal,b:1});
 B.dyn((t,b)=>{const a=t*2;b.C([0,.4,0],.9,{n:'z',c:COL.gold,w:1.8});b.A([Math.cos(a)*.9,.4+Math.sin(a)*.9,0],[Math.cos(a+.5)*.9,.4+Math.sin(a+.5)*.9,0],{c:COL.gold,w:2})});
 B.s(3);lab(B,[0,3.4,0],'POYNTING: S = (1/mu0) E x B',{sz:20,c:COL.red});
 B.A([0,1.5,0],[2.6,1.5,0],{c:COL.teal,w:2.8}); B.T([2.9,1.9,0],'E (vertical oscillation)',{sz:12,c:COL.teal,b:1});
 B.A([0,1.5,0],[0,1.5,0],{c:COL.blue,w:0});
 B.A([0,1.5,0],[0,1.5,0],{c:COL.gold,w:0});
 B.A([0,1.2,0],[.0,.9,0],{c:COL.blue,w:0});
 B.L([[0,1.5,0],[0,1.5,0]],{c:COL.blue,w:0});
 B.L([[0,1.5,0],[0,1.5,0]],{c:COL.gold,w:0});
 B.A([0,1.5,0],[0,1.5,0],{c:COL.blue,w:0});
 B.A([0,1.5,0],[0,1.5,0],{c:COL.gold,w:0});
 B.L([[-.4,1.5,0],[-.4,1.5,0]],{c:COL.blue,w:0});
 sineW(B,-5.9,1.9,.45,5.9,0,{c:COL.teal,w:2});
 sineW(B,-5.9,-.3,.45,5.9,0,{c:COL.blue,w:2});
  B.T([-4.9,3.1,0],'E field wave',{sz:13,c:COL.teal,b:1});
  B.T([-4.9,-.9,0],'B field wave (crossed)',{sz:13,c:COL.blue,b:1});
 B.A([-1.5,.8,0],[1.7,.8,0],{c:COL.red,w:3}); B.T([2.1,.8,0],'S: energy flow, W/m^2',{sz:13,c:COL.red,b:1});
  B.T([3.3,-.4,0],'theorem: incoming flux =',{sz:13});
  B.T([3.3,-1.2,0],'d(field energy)/dt + Joule heat',{sz:13,b:1});
  B.T([0,-2.6,0],'E x B by right-hand rule - E, B, S mutually perpendicular',{sz:14,b:1,c:COL.teal});
  B.T([0,-3.5,0],'wave carries momentum too: pressure = S/c',{sz:13,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.6)%1;b.D([-1.5+u*3.2,.8,0],.12,{f:COL.gold})});
}};
SCX_MATH_PHY_BEEE['phy:3']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Where classical physics cracked',d:'Blackbody radiation needed quantised energy (Planck), the photoelectric effect needed photon momentum hits (Einstein), atoms needed discrete orbits (Bohr). Classical waves and particles cannot explain these three - that is the opening line of every quantum answer.',only:true},
{t:'Wave function psi and |psi|^2',d:'psi(x,t) carries everything knowable about a particle; |psi|^2 is the probability density - find the particle where |psi|^2 is big. Normalisation: total probability integrates to 1. psi must be single-valued, finite and continuous.',only:true},
{t:'Time-dependent Schrodinger equation',d:'i hbar d(psi)/dt = H psi, with H = -(hbar^2/2m) d^2/dx^2 + V(x): kinetic term from curvature, potential term as is. It is the quantum law of motion - linear, first order in time, deterministic for psi itself.',only:true},
{t:'Time-independent: eigenvalue problem',d:'Stationary states put psi = phi(x) e^(-iEt/hbar): the spatial part obeys H phi = E phi. Bound systems give discrete E_n - the particle-in-a-box spectrum n^2 h^2 / 8 m L^2 falls out of demanding phi vanish at the walls.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'THREE CLASSICAL FAILURES',{sz:22,c:COL.red});
 [['blackbody','energy quantised (Planck)',COL.red,-4.3],['photoelectric','photon kicks electrons',COL.gold,-1.4],['atom lines','discrete orbits (Bohr)',COL.blue,1.6]].forEach(f2=>{
  bx(B,[f2[2],1.9,0],[2.5,1.3,1],f2[0],f2[2],{sz:15});B.T([f2[2],.9,0],f2[1],{sz:12,c:COL.gray})});
  B.T([0,-.6,0],'classical: continuous energy, waves only for light',{sz:15,c:COL.gray});
  B.T([0,-1.7,0],'quantum: E = h nu, matter waves, probabilities',{sz:15,b:1,c:COL.teal});
  B.T([0,-3,0],'open the answer with the failure, then the fix',{sz:14,c:COL.teal,b:1});
  B.T([0,-3.7,0],'h = 6.63e-34 J s - quote it once',{sz:13,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'|psi|^2 = PROBABILITY',{sz:22,c:COL.red});
 B.F(u=>[u*9-4.5,1.2*Math.exp(-u*u*8)+ (u>.45&&u<.62? -.9*1:0),0],0,1,{c:COL.teal,w:2.4});
 B.L([[-4.5,-.5,0],[4.5,-.5,0]],{c:COL.gray,w:1.6});
  B.T([0,2.7,0],'psi(x): complex amplitude',{sz:15,b:1,c:COL.teal});
 B.F(u=>[u*9-4.5,-1.5+1.8*Math.exp(-u*u*16),0],0,1,{c:COL.red,w:2.4});
  B.T([0,-2.1,0],'|psi|^2: real probability density',{sz:15,b:1,c:COL.red});
  B.T([3.9,1.4,0],'integral over all x = 1',{sz:13,b:1,c:COL.gold});
  B.T([3.9,.6,0],'single-valued, finite, continuous',{sz:13,c:COL.gray});
  B.T([0,-3.4,0],'measure where the red curve is tall - never psi itself',{sz:13,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.35)%1;b.D([-4.5+u*9,-1.5+1.8*Math.exp(-Math.pow((u-.5)*4,2)*4),0],.12,{f:COL.gold})});
 B.s(2);lab(B,[0,3.4,0],'i hbar d(psi)/dt = H psi',{sz:22,c:COL.red});
 B.T([0,2.7,0],'H = - (hbar^2 / 2m) d^2/dx^2  +  V(x)',{sz:17,b:1,c:COL.red});
  B.T([-3.9,1.6,0],'curvature term = kinetic energy',{sz:14,c:COL.teal,b:1});
  B.T([-3.9,.8,0],'wiggle faster -> higher energy',{sz:13,c:COL.gray});
  B.T([2.9,1.6,0],'V(x) added as it stands',{sz:14,c:COL.gold,b:1});
  B.T([2.9,.8,0],'first order in time: one psi, one future',{sz:13,c:COL.gray});
  B.T([0,-1,0],'linear: superpose two solutions, still a solution',{sz:14,b:1});
  B.T([0,-2.1,0],'hbar = h / 2 pi = 1.055e-34 J s',{sz:13,c:COL.teal});
  B.T([0,-3.3,0],'write H before solving - structure earns marks',{sz:13,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'H phi = E phi',{sz:23,c:COL.red});
 B.T([0,2.9,0],'psi = phi(x) e^(-i E t / hbar)',{sz:18,b:1,c:COL.red});
  B.T([-4.3,1.7,0],'stationary states:',{sz:14,b:1});
  B.T([-4.3,.9,0],'|psi|^2 frozen in time',{sz:13,c:COL.gray});
  B.T([-4.3,.1,0],'phase spins, density does not',{sz:13,c:COL.teal});
 for(let k=0;k<3;k++){const n2=k+1;
  B.F(u=>[.9+u*3.6, .1+n2*1.5*Math.sin(n2*PI*u*2)* (1-u)*.8 * (n2===1?1:(u<.5?1:-1))*0 + .1+n2*1.4*Math.abs(Math.sin(n2*PI*u)),0],0,1,{c:COL.gold,w:2})}
  B.T([4.6,2.4,0],'bound -> discrete E_n',{sz:14,b:1,c:COL.gold});
  B.T([4.6,1.6,0],'box: E_n = n^2 h^2 / 8 m L^2',{sz:13,b:1});
  B.T([4.6,.8,0],'nodes increase with n',{sz:13,c:COL.gray});
  B.T([0,-1.9,0],'boundary conditions quantise the energies - nothing else does',{sz:14,b:1,c:COL.teal});
  B.T([0,-3.2,0],'E1 lowest, En scales n^2: E3 = 9 E1',{sz:13,c:COL.gray});
}};
SCX_MATH_PHY_BEEE['phy:4']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Two currents inside the diode',d:'Diffusion: carriers slide from crowded to sparse regions (n-side electrons cross into p). Drift: the built-in electric field sweeps minority carriers back. Equilibrium means diffusion = drift exactly - that balance is the zero-current p-n junction state.',only:true},
{t:'Photodiode: light in, current out',d:'Reverse-biased junction: photons create electron-hole pairs in the depletion region; the field sweeps them out as a photocurrent proportional to light intensity. Fast response, linear in intensity - detectors and optical receivers.',only:true},
{t:'LED: recombination emits photons',d:'Forward-biased junction: injected electrons recombine with holes and release the energy as light. Colour is set by the band gap - GaAs infrared, GaP green, GaN blue. Small band gap = longer wavelength.',only:true},
{t:'B-J-T: two junctions, three terminals',d:'N-P-N sandwich: emitter (heavily doped), thin base, collector. Forward-bias emitter-base, reverse-bias base-collector: small base current Ib controls large collector current Ic, beta = Ic/Ib. Amplifier in the active region, switch in cutoff/saturation.',only:true},
{t:'Nanoscale: surface beats bulk',d:'Shrink a grain to 10 nm and a huge fraction of atoms sit on the surface: surface-to-volume ratio explodes, melting points drop, chemistry accelerates. Confined electrons also widen the effective band gap - gold nanoparticles turn red-purple.',only:true},
{t:'0D, 1D, 2D, 3D nano-family',d:'Quantum dot: all three dimensions nanoscale (0D). Nanowire or nanotube: one long axis (1D). Nanosheet or graphene: one atom thin (2D). Bulk nanostructured material: nanograins inside (3D). Size tunes the band gap step by step.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'DIFFUSION VS DRIFT',{sz:23,c:COL.red});
 B.X([-4.6,1.4,0],[3.2,2,1.2],{f:COL.gold,a:.3,c:COL.gold}); B.T([-4.6,2.7,0],'p side',{sz:14,b:1,c:COL.gold});
 B.X([.4,1.4,0],[3.2,2,1.2],{f:COL.teal,a:.3,c:COL.teal}); B.T([.4,2.7,0],'n side',{sz:14,b:1,c:COL.teal});
 B.P([[-1.4,2.4,0],[-.1,2.4,0],[-.1,.4,0],[-1.4,.4,0]],{f:COL.paper,a:.5,c:COL.ink});
 B.T([-.75,1.4,0],'depletion',{sz:12,c:COL.gray});
 for(let i=0;i<5;i++)B.A([-4+rnd(i*7)*2,1+rnd(i*13)*.9,0],[-.2+rnd(i*3)*.6,1.2+rnd(i*5)*.4,0],{c:COL.blue,w:1.6});
 B.A([.6+rnd(9)*2.2,1.2+rnd(11)*.8,0],[-.2,1.4,0],{c:COL.red,w:1.6});
  B.T([-3.4,-.6,0],'diffusion: crowded -> sparse (blue)',{sz:13,c:COL.blue,b:1});
  B.T([-3.4,-1.4,0],'drift: field sweeps minorities (red)',{sz:13,c:COL.red,b:1});
  B.T([0,-2.6,0],'equilibrium: diffusion current = drift current',{sz:15,b:1,c:COL.teal});
  B.T([0,-3.5,0],'forward bias tilts the balance -> net current flows',{sz:13,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'PHOTODIODE',{sz:23,c:COL.red});
 B.A([-4.7,2.3,0],[-2.7,2.3,0],{c:COL.gold,w:2.6}); B.T([-4.4,2.8,0],'photons in',{sz:13,c:COL.gold,b:1});
 B.X([-2.3,1.5,0],[3.6,2,1.3],{f:COL.paper,a:.4,c:COL.ink});
  B.T([-2.3,2.8,0],'reverse-biased junction',{sz:12,b:1});
 for(let i=0;i<6;i++)B.D([-2+rnd(i*7)*2.8,1.3+rnd(i*5)*.5,0],.11,{f:COL.blue});
 B.A([.6,1.4,0],[2.6,1.4,0],{c:COL.red,w:2.6}); B.T([3,1.8,0],'photocurrent out',{sz:13,c:COL.red,b:1});
  B.T([.7,.5,0],'e-h pairs swept by the field',{sz:12,c:COL.blue,b:1});
  B.T([0,-1.3,0],'response linear in light intensity, fast (ns)',{sz:15,b:1});
  B.T([0,-2.5,0],'uses: camera sensors, optical fibre receivers, smoke detectors',{sz:13,c:COL.teal});
  B.T([0,-3.5,0],'reverse bias widens depletion = better collection',{sz:13,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.8)%1;b.D([-4.7+u*2,2.3-u*.5,0],.1,{f:COL.gold})});
 B.s(2);lab(B,[0,3.4,0],'LED COLOUR = BAND GAP',{sz:21,c:COL.red});
 B.X([-4.9,1.6,0],[2.2,1.8,1.2],{f:COL.gold,a:.3,c:COL.gold}); B.T([-4.9,2.7,0],'p',{sz:15,b:1,c:COL.gold});
 B.X([.1,1.6,0],[2.2,1.8,1.2],{f:COL.teal,a:.3,c:COL.teal}); B.T([.1,2.7,0],'n',{sz:15,b:1,c:COL.teal});
 B.A([-2,1.6,0],[-.6,1.6,0],{c:COL.red,w:2.2}); B.T([-1.3,1.2,0],'forward I',{sz:12,c:COL.red,b:1});
 B.L([[-2,1.6,0],[-2,.4,0]],{c:COL.gold,w:2.4}); B.T([3.9,2.7,0],'recombination -> photon',{sz:13,c:COL.red,b:1});
  B.T([3.9,1.9,0],'lambda = hc / Eg',{sz:15,b:1,c:COL.gold});
  B.T([3.9,1.1,0],'GaAs: IR ~ 870 nm',{sz:12});
  B.T([3.9,.3,0],'GaN: blue ~ 470 nm',{sz:12});
  B.T([0,-1.4,0],'bigger band gap -> shorter wavelength',{sz:15,b:1,c:COL.teal});
  B.T([0,-2.6,0],'efficiency high, life long, switch fast - why lighting changed',{sz:13,c:COL.gray});
  B.T([0,-3.5,0],'white LED = blue chip + yellow phosphor',{sz:13,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'N-P-N SANDWICH',{sz:23,c:COL.red});
 [['E','emitter: heavy dope',COL.red,-4.9],['B','base: thin, light dope',COL.gold,-2.3],['C','collector: big area',COL.teal,.1]].forEach(t2=>{
  bx(B,[t2[2],1.9,0],[1.9,1.4,1],t2[0],t2[2],{sz:20});B.T([t2[2],.9,0],t2[1],{sz:11,c:COL.gray})});
 B.A([-3.9,1.9,0],[-3.3,1.9,0],{c:COL.green,w:2.2}); B.T([-3.6,2.6,0],'F-B junction 1',{sz:11,c:COL.green,b:1});
 B.A([-1.3,1.9,0],[-.7,1.9,0],{c:COL.red,w:2.2}); B.T([-1,2.6,0],'R-B junction 2',{sz:11,c:COL.red,b:1});
 B.A([1.3,1.9,0],[2.5,1.9,0],{c:COL.blue,w:2.6}); B.T([2.9,2.4,0],'Ic out',{sz:12,c:COL.blue,b:1});
  B.T([2.9,1.2,0],'Ic = beta x Ib',{sz:15,b:1,c:COL.blue});
  B.T([2.9,.4,0],'beta ~ 100-300 typical',{sz:12,c:COL.gray});
  B.T([0,-1.1,0],'thin base is the trick: carriers overshoot into the collector',{sz:14,b:1});
  B.T([0,-2.3,0],'active: amplifier.  cutoff/saturation: switch',{sz:13,c:COL.teal,b:1});
  B.T([0,-3.4,0],'PNP identical with all polarities reversed',{sz:13,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'SURFACE-TO-VOLUME EXPLODES',{sz:20,c:COL.red});
 B.X([-4.7,1.7,0],[2.6,2.2,1.2],{f:COL.teal,a:.25,c:COL.teal});
  B.T([-4.7,3.1,0],'bulk: few surface atoms',{sz:12,c:COL.gray});
 B.T([-4.7,.4,0],'1 cm cube: S/V = 6/cm',{sz:12,b:1});
 B.X([.9,1.7,0],[1,1,1],{f:COL.gold,a:.35,c:COL.gold});
 for(let i=0;i<8;i++)B.D([.45+rnd(i*3)*.9,1.25+rnd(i*7)*.9,0],.08,{f:COL.red});
  B.T([.9,3.1,0],'10 nm cube: most atoms on faces',{sz:12,c:COL.red,b:1});
 B.T([.9,.4,0],'S/V = 600/cm - x100',{sz:12,b:1,c:COL.gold});
  B.T([3.9,2.6,0],'consequences:',{sz:13,b:1});
  B.T([3.9,1.9,0],'melting point drops',{sz:12});
  B.T([3.9,1.2,0],'catalysis accelerates',{sz:12});
  B.T([3.9,.5,0],'band gap widens (quantum)',{sz:12,b:1,c:COL.blue});
  B.T([0,-1.7,0],'gold nano: red-purple glass colour from plasmon + gap shift',{sz:13,c:COL.gold,b:1});
  B.T([0,-2.9,0],'1-100 nm defines the nanoworld',{sz:13,c:COL.teal});
  B.T([0,-3.6,0],'quote the S/V jump - it is the whole mechanism',{sz:12,c:COL.gray});
 B.s(5);lab(B,[0,3.4,0],'NANO BY DIMENSIONS',{sz:23,c:COL.red});
 B.D([0,2,0],.5,{f:COL.gold}); B.T([0,1.2,0],'0D quantum dot',{sz:13,b:1,c:COL.gold});
 B.L([[2.6,2.5,0],[5.4,2.5,0]],{c:COL.teal,w:3}); B.T([4,1.7,0],'1D nanowire/tube',{sz:13,b:1,c:COL.teal});
 B.P([[-5.9,1.9,0],[-2.9,2.3,0],[-2.9,1.7,0],[-5.9,1.3,0]],{f:COL.blue,a:.35});
  B.T([-4.4,.9,0],'2D sheet: graphene',{sz:13,b:1,c:COL.blue});
 B.X([-.6,-1.6,0],[3.4,1.8,1.4],{f:COL.paper,a:.3,c:COL.ink});
  B.T([-.6,-2.9,0],'3D bulk nano-grained',{sz:13,b:1});
  B.T([3.3,-1.6,0],'smaller dot -> bigger gap',{sz:13,b:1,c:COL.red});
  B.T([3.3,-2.3,0],'-> bluer emitted light',{sz:13,c:COL.red});
  B.T([0,-3.6,0],'count nanoscale dimensions to classify: 0, 1, 2, 3',{sz:13,c:COL.teal,b:1});
}};
SCX_MATH_PHY_BEEE['phy:5']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Telescope resolving power bench',d:'Two slits illuminated by sodium light form fringes; the telescope resolves them when both are visible distinctly. Resolving power = 1/theta_min, theta from slit separation and focal length. Compare readings for two slit spacings - the LE wants the ratio.',only:true},
{t:'Polarimeter: sugar rotates light',d:'Polariser, sugar solution tube, analyser: the solution rotates the plane of polarisation by theta = l rho S, with l the tube length and rho concentration. Rotate the analyser to restore darkness and read the angle - specific rotation follows.',only:true},
{t:'Numerical aperture, virtual lab',d:'Launch a laser into the fibre at increasing angles; light escapes beyond the acceptance cone. Measure the exit spot diameter at distance D and the fibre end diameter d: NA = d / sqrt(4 D^2 + d^2) - the virtual lab plots exactly this.',only:true},
{t:'Dielectric constant of a slab',d:'Charge a parallel-plate capacitor, measure C0 in air and C with the slab fully inserted: K = C / C0 = eps_r. The DE dielectric constant kit reads capacitance directly - insert materials, tabulate K, compare with theory.',only:true},
{t:'Stern-Gerlach: spin is quantised',d:'Silver atoms through a non-uniform magnetic field split into exactly two spots - not a smear. The magnetic moment has only two orientations (spin up/down). Classical physics predicts a continuous band; the two dots are the quantum fact.',only:true},
{t:'Nanoparticle size changes colour',d:'Same material, different particle sizes, different absorbed wavelengths: selenium or gold colloids shift from red to blue as size shrinks (quantum confinement widens the gap). The LE compares absorption spectra of two sizes - colour is the readout.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'RESOLVING POWER BENCH',{sz:21,c:COL.red});
 sineW(B,-5.9,2,.4,1.6,0,{c:COL.gold,w:2});
  B.T([-3.9,2.9,0],'sodium lamp',{sz:13,c:COL.gold,b:1});
 B.L([[-1.7,2.4,0],[-1.5,2,0],[-1.3,2.4,0],[-1.1,2,0],[-.9,2.4,0]],{c:COL.teal,w:2});
  B.T([-1.3,3,0],'two slits',{sz:12,c:COL.teal,b:1});
 B.X([1.9,1.7,0],[1.6,1.8,1.2],{f:COL.blue,a:.25,c:COL.blue});
  B.T([1.9,2.9,0],'telescope',{sz:13,b:1,c:COL.blue});
 B.L([[3.3,1.7,0],[4.5,1.7,0]],{c:COL.gray,w:2}); B.T([5.1,1.7,0],'eyepiece',{sz:12,c:COL.gray});
 B.D([4,1.7,0],.1,{f:COL.gold});B.D([4,1.15,0],.1,{f:COL.gold});
  B.T([4.6,1.1,0],'two spots: resolved',{sz:12,c:COL.gold,b:1});
  B.T([0,-.7,0],'resolving power = 1 / theta_min',{sz:15,b:1,c:COL.red});
  B.T([0,-1.9,0],'repeat for two slit separations, take the ratio',{sz:13,c:COL.teal});
  B.T([0,-3.1,0],'theta from geometry: a / f of the objective',{sz:13,c:COL.gray});
  B.T([0,-3.7,0],'report both values and their ratio',{sz:12,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'POLARIMETER',{sz:23,c:COL.red});
 B.C([-4.9,1.6,0],.4,{n:'z',c:COL.teal,w:2.6}); B.T([-4.9,2.5,0],'polariser',{sz:12,c:COL.teal,b:1});
 B.X([-2.9,1.6,0],[2.4,.9,1],{f:COL.gold,a:.25,c:COL.gold});
  B.T([-2.9,2.5,0],'sugar solution tube, length l',{sz:12,c:COL.gold,b:1});
 sineW(B,-.5,1.6,.4,3.6,0,{c:COL.blue,w:2}); B.T([3.6,1.1,0],'plane rotated by theta',{sz:12,c:COL.blue,b:1});
 B.C([3.4,1.6,0],.4,{n:'z',c:COL.red,w:2.6}); B.T([3.4,.5,0],'analyser: turn to dark',{sz:12,c:COL.red,b:1});
  B.T([5.2,2.5,0],'theta = l rho S',{sz:15,b:1,c:COL.red});
  B.T([5.2,1.7,0],'S = specific rotation',{sz:12,c:COL.gray});
  B.T([5.2,.9,0],'rho = concentration',{sz:12});
  B.T([0,-.9,0],'darker to brighter: read the analyser angle at minimum light',{sz:13,b:1});
  B.T([0,-2.2,0],'two concentrations -> verify theta scales with rho',{sz:13,c:COL.teal});
  B.T([0,-3.4,0],'optical activity: chiral molecules twist the plane',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'NA FROM A SCREEN SPOT',{sz:21,c:COL.red});
 B.L([[-4.9,1.6,0],[-3.1,1.6,0]],{c:COL.teal,w:3}); B.T([-4,2.2,0],'fibre end',{sz:12,c:COL.teal,b:1});
 B.A([-3.1,1.6,0],[1.9,1.6,0],{c:COL.red,w:2.4,d:[5,4]}); B.T([-1,1.2,0],'distance D',{sz:12,c:COL.red,b:1});
 B.X([1.9,1.6,0],[.4,2.6,1],{f:COL.gold,a:.3,c:COL.gold});
  B.T([1.9,-.1,0],'spot diameter d',{sz:12,c:COL.gold,b:1});
  B.T([4.4,2.4,0],'NA = d / sqrt(4D^2 + d^2)',{sz:14,b:1,c:COL.red});
  B.T([4.4,1.6,0],'D 30 cm, d 12 cm ->',{sz:12});
  B.T([4.4,.9,0],'NA = 0.196',{sz:13,b:1,c:COL.green});
  B.T([0,-1.5,0],'the cone of light leaving the fibre is the acceptance cone, reversed',{sz:13,b:1});
  B.T([0,-2.7,0],'virtual lab: measure two diameters, compute, compare NA spec',{sz:12,c:COL.teal});
  B.T([0,-3.6,0],'larger NA gathers more light but adds dispersion',{sz:12,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'K = C / C0',{sz:23,c:COL.red});
 B.L([[-4.9,1.9,0],[-4.9,.7,0],[-1.9,.7,0],[-1.9,1.9,0]],{c:COL.teal,w:2.2});
  B.T([-3.4,.3,0],'plates in air: C0',{sz:13,c:COL.teal,b:1});
 B.P([[-4.6,2.4,0],[-2.2,2.4,0],[-2.2,3,0],[-4.6,3,0]],{f:COL.gold,a:.3});
  B.T([-3.4,2.7,0],'slab in: C',{sz:12,c:COL.gold,b:1});
 B.A([-.9,1.5,0],[.3,1.5,0],{c:COL.ink,w:2.4}); B.T([-.3,2.1,0],'same plates',{sz:12,c:COL.gray});
  B.T([1.9,2.5,0],'K = C / C0',{sz:17,b:1,c:COL.red});
  B.T([1.9,1.7,0],'glass ~ 5, mica ~ 6, water ~ 80',{sz:12,c:COL.teal});
  B.T([1.9,.9,0],'K rises with polarisability',{sz:12});
  B.T([1.9,.1,0],'C = K C0 = K eps0 A / t',{sz:12,b:1});
  B.T([0,-1.7,0],'kit reads C directly - insert slab fully, no air gaps',{sz:13,b:1});
  B.T([0,-3,0],'table: material, thickness, C, K',{sz:12,c:COL.teal});
  B.T([0,-3.7,0],'high-K dielectrics shrink capacitors',{sz:12,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'STERN-GERLACH: TWO DOTS',{sz:20,c:COL.red});
 bx(B,[-4.9,1.7,0],[2.2,1.2,1],'Ag oven',COL.teal,{sz:15});
 B.A([-3.6,1.7,0],[-2.5,1.7,0],{c:COL.gray,w:2.4});
 B.X([-.9,1.7,0],[2.6,1.4,1.2],{f:COL.gold,a:.25,c:COL.gold});
  B.T([-.9,2.7,0],'non-uniform B (sharp wedge)',{sz:11,c:COL.gold,b:1});
 B.A([1.7,1.7,0],[3.4,1.7,0],{c:COL.gray,w:2});
 B.P([[4,-.2,0],[6,-.2,0],[6,.3,0],[4,.3,0]],{f:COL.gray,a:.25});
 B.D([5.6,.15,0],.12,{f:COL.red});B.D([5.6,-.15,0],.12,{f:COL.blue});
  B.T([6.3,.5,0],'two spots only!',{sz:13,b:1,c:COL.red});
  B.T([0,-1.1,0],'classical prediction: continuous smear - falsified',{sz:14,b:1,c:COL.gray});
  B.T([0,-2.2,0],'spin quantised: up / down along the field',{sz:14,b:1,c:COL.teal});
  B.T([0,-3.4,0],'virtual lab: field gradient deflects m_z = +- 1/2 hbar',{sz:12,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.5)%1;b.D([-2.5+u*4.2,1.7,0],.1,{f:COL.gold})});
 B.s(5);lab(B,[0,3.4,0],'SIZE TUNES COLOUR',{sz:22,c:COL.red});
 B.C([-4.4,1.7,0],.9,{n:'z',c:COL.red,w:2.6});
 for(let i=0;i<5;i++)B.D([-4.9+rnd(i*7)*1,1.7+rnd(i*3)*.8,0],.14,{f:COL.red});
  B.T([-4.4,.3,0],'big particles ~ 20 nm',{sz:12,c:COL.red,b:1});
 B.C([-.9,1.7,0],.55,{n:'z',c:COL.gold,w:2.6});
 for(let i=0;i<4;i++)B.D([-1.2+rnd(i*5)*.6,1.7+rnd(i*9)*.5,0],.1,{f:COL.gold});
  B.T([-.9,.3,0],'medium ~ 10 nm',{sz:12,c:COL.gold,b:1});
 B.C([2.4,1.7,0],.3,{n:'z',c:COL.blue,w:2.6});
  B.T([2.4,.3,0],'small ~ 4 nm',{sz:12,c:COL.blue,b:1});
  B.T([4.3,2.7,0],'smaller dot -> wider gap',{sz:12,b:1,c:COL.teal});
  B.T([4.3,1.9,0],'absorbs bluer light',{sz:12});
   B.T([4.3,1.1,0],'transmits/reddens the rest',{sz:12});
  B.T([0,-1.7,0],'quantum confinement: gap ~ 1/size^2',{sz:14,b:1,c:COL.red});
  B.T([0,-3,0],'LE: two colloid vials, spectra side by side, note the shift',{sz:12,c:COL.teal});
  B.T([0,-3.7,0],'same chemistry, different size, different optics',{sz:12,c:COL.gray});
}};
SCX_MATH_PHY_BEEE['beee:0']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Active supplies, passive sinks',d:'Active elements deliver energy - the independent voltage source V and current source I, plus the battery. Passive elements absorb or store it: R dissipates as heat, L stores in a magnetic field, C stores in an electric field. Name the class before analysing any circuit.',only:true},
{t:'Sort elements on one grid',d:'Linear means the v-i graph is a straight line (R, L, C); a diode is nonlinear. Bilateral behaves the same with reversed current (R, L, C); a diode is unilateral - it conducts one way only. So R, L, C sit in one corner and the diode sits opposite.',only:true},
{t:'Series, parallel and source moves',d:'Series: same current, R adds, sources add algebraically. Parallel: same voltage, 1/R adds, currents add. A voltage source V with series R becomes a current source V/R with parallel R - source transformation - turning mixed networks into one solvable form.',only:true},
{t:'Nodal analysis: one node voltage',d:'Pick the reference node, label node voltages, write KCL at each node: currents out = 0. Example: (V1-10)/6 + V1/3 + V1/6 = 0 multiplies through to 4 V1 = 10, so V1 = 2.5 V. Fewer equations than mesh for many-parallel circuits.',only:true},
{t:'Current divider: two parallel arms',d:'The entering current I splits inversely with resistance: I1 = I x R2/(R1 + R2), I2 = I x R1/(R1 + R2). The smaller arm grabs the larger share. Worked: 12 A into 4 ohm and 8 ohm parallel arms gives 8 A and 4 A.',only:true},
{t:'Voltage divider: series share',d:'Two resistors in series split the source by resistance: V1 = Vs x R1/(R1 + R2). With 10 V across 6 ohm and 4 ohm: 6 V and 4 V. The divider is the bias network of every amplifier and the reference of every sensor read.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'ACTIVE VS PASSIVE',{sz:23,c:COL.red});
 B.X([-4.4,1.7,0],[2.6,1.6,1.2],{f:COL.red,a:.25,c:COL.red});B.T([-4.4,1.7,0],'V, I sources',{sz:17,b:1});B.T([-4.4,.6,0],'active: deliver',{sz:15,c:COL.gray});
 B.X([0,1.7,0],[2.6,1.6,1.2],{f:COL.gold,a:.25,c:COL.gold});B.T([0,1.7,0],'battery',{sz:17,b:1});B.T([0,.6,0],'active: converts',{sz:15,c:COL.gray});
 B.X([4.4,1.7,0],[3.4,1.6,1.2],{f:COL.teal,a:.25,c:COL.teal});B.T([4.4,2.2,0],'R  L  C',{sz:18,b:1,c:COL.teal});B.T([4.4,1.1,0],'passive: absorb / store',{sz:14,c:COL.gray});
 B.T([-3,3,0],'deliver energy',{sz:15,c:COL.red,b:1});
 B.T([0,-1.3,0],'R: heat now.  L: magnetic field.  C: electric field',{sz:17,b:1});
 B.T([0,-2.3,0],'passive elements can never push net energy into a circuit',{sz:16,c:COL.gray});
 B.T([0,-3.3,0],'exam opener: classify before you compute',{sz:16,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.7)%1;b.D([-4.4+u*3.6,1.7,0],.11,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'ELEMENT CLASSIFICATION GRID',{sz:22,c:COL.red});
 B.L([[-5.6,1,0],[5.6,1,0]],{c:COL.ink,w:1.8});B.L([[-.3,-2.4,0],[-.3,3,0]],{c:COL.ink,w:1.8});
 B.T([-3.4,3.05,0],'linear',{sz:16,b:1,c:COL.teal});B.T([2.6,3.05,0],'nonlinear',{sz:16,b:1,c:COL.red});
 B.T([-.3,-2.7,0],'bilateral vs unilateral split',{sz:14,c:COL.gray});
 B.T([-3.4,2.3,0],'R, L, C',{sz:19,b:1,c:COL.teal});B.T([-3.4,1.7,0],'v-i straight line',{sz:14,c:COL.gray});
 B.T([-3.4,-1.7,0],'also bilateral:',{sz:14,c:COL.gray});B.T([-3.4,-2.2,0],'same both directions',{sz:14});
 B.T([2.6,2.3,0],'diode',{sz:19,b:1,c:COL.red});B.T([2.6,1.7,0],'conducts one way',{sz:14,c:COL.gray});
 B.T([2.6,-1.7,0],'unilateral: arrow',{sz:14,c:COL.gray});B.T([2.6,-2.2,0],'direction matters',{sz:14});
 B.T([0,-3.4,0],'state the pair of words for each element - easy 2 marks',{sz:16,b:1,c:COL.gold});
 B.s(2);lab(B,[0,3.4,0],'SOURCE TRANSFORMATION',{sz:22,c:COL.red});
 B.C([-4.5,1.9,0],.45,{n:'z',c:COL.red,w:2.4});B.T([-4.5,1.9,0],'+',{sz:19,b:1,c:COL.red});
 B.T([-4.5,2.6,0],'Vs',{sz:16,b:1});
 B.L([[-3.9,1.9,0],[-3.1,1.9,0]],{c:COL.ink,w:2.4});zig(B,-3.1,-1.9,1.9,0,4,.3,{c:COL.ink,w:2.2});
 B.T([-2.5,2.6,0],'Rs',{sz:15,b:1});
 B.A([-3.9,.9,0],[3.9,.9,0],{c:COL.ink,w:2.4});B.T([0,1.2,0],'equivalent',{sz:15,c:COL.gray,b:1});
 B.T([4.5,2.6,0],'Is = Vs / Rs',{sz:16,b:1,c:COL.teal});
 B.C([4.5,1.9,0],.45,{n:'z',c:COL.teal,w:2.4});B.T([4.5,1.9,0],'I',{sz:16,b:1,c:COL.teal});
 for(let i=0;i<3;i++)B.A([5.3,1.4+i*.35,0],[5.9,1.4+i*.35,0],{c:COL.teal,w:2});
 zig(B,3.1,3.9,1.9,0,4,.3,{c:COL.ink,w:2.2});B.T([3.5,1.3,0],'Rs parallel',{sz:14,c:COL.gray});
 B.T([0,-1.3,0],'10 V with 5 ohm series -> 2 A with 5 ohm parallel',{sz:17,b:1,c:COL.teal});
 B.T([0,-2.2,0],'series R for a V source, parallel R for an I source',{sz:16,c:COL.gray});
 B.T([0,-3.2,0],'use it to merge branches before mesh or nodal work',{sz:16,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'NODAL ANALYSIS AT V1',{sz:23,c:COL.red});
 B.D([-3.5,1.6,0],.2,{f:COL.gold});B.T([-3.5,2.2,0],'V1',{sz:19,b:1,c:COL.gold});
 B.T([-4.9,.2,0],'ref = 0 V',{sz:14,c:COL.gray});
 [[-4.9,1.6],[-3.5,.2],[-2.1,1.6]].forEach(p=>B.D([p[0],p[1],0],.12,{f:COL.ink}));
 B.A([-4.6,1.6,0],[-3.8,1.6,0],{c:COL.red,w:2.4});B.T([-4.3,2.05,0],'10 V',{sz:15,b:1,c:COL.red});
 zig(B,-4.9,-3.5,1.6,0,4,.22,{c:COL.ink,w:2});B.T([-4.2,1.15,0],'6 ohm',{sz:13,c:COL.gray});
 zig(B,-3.5,1.1,1.6,0,4,.22,{c:COL.ink,w:2});B.T([-2.3,1.15,0],'3 ohm',{sz:13,c:COL.gray});
 zig(B,-3.5,1.1,-2.2,0,4,.22,{c:COL.ink,w:2});B.T([-2.3,-.6,0],'6 ohm',{sz:13,c:COL.gray});
 B.L([[-4.9,1.6,0],[-4.9,.2,0]],{c:COL.ink,w:2});B.L([[-3.5,1.6,0],[-3.5,.2,0]],{c:COL.ink,w:2});B.L([[-2.1,1.6,0],[-2.1,.2,0]],{c:COL.ink,w:2});B.L([[-4.9,.2,0],[-2.1,.2,0]],{c:COL.ink,w:2});
 B.T([1.9,2.5,0],'(V1-10)/6 + V1/3 + V1/6 = 0',{sz:17,b:1,c:COL.teal});
 B.T([1.9,1.6,0],'x6:  (V1-10) + 2V1 + V1 = 0',{sz:16});
 B.T([1.9,.8,0],'4 V1 = 10',{sz:16});
 B.T([1.9,0,0],'V1 = 2.5 V',{sz:20,b:1,c:COL.green});
 B.T([0,-1.6,0],'KCL at every non-reference node = one equation each',{sz:16,b:1});
 B.T([0,-2.6,0],'currents LEAVING the node sum to zero - signs live there',{sz:15,c:COL.gray});
 B.T([0,-3.4,0],'prefer nodal when many branches meet few nodes',{sz:15,c:COL.teal});
 B.s(4);lab(B,[0,3.4,0],'CURRENT DIVIDER',{sz:23,c:COL.red});
 B.A([-5.2,1.4,0],[-3.6,1.4,0],{c:COL.red,w:3});B.T([-4.4,1.85,0],'I = 12 A',{sz:17,b:1,c:COL.red});
 B.D([-3.6,1.4,0],.15,{f:COL.ink});
 zig(B,-3.6,-1.9,2.4,0,4,.22,{c:COL.teal,w:2.2});B.T([-2.75,2.85,0],'R1 = 4',{sz:15,b:1,c:COL.teal});
 zig(B,-3.6,-1.9,.4,0,4,.22,{c:COL.gold,w:2.2});B.T([-2.75,.85,0],'R2 = 8',{sz:15,b:1,c:COL.gold});
 B.L([[-3.6,2.4,0],[-3.6,.4,0]],{c:COL.ink,w:2});B.L([[-1.9,2.4,0],[-1.9,.4,0]],{c:COL.ink,w:2});B.L([[-3.6,2.4,0],[-1.9,2.4,0]],{c:COL.ink,w:2});B.L([[-3.6,.4,0],[-1.9,.4,0]],{c:COL.ink,w:2});
 B.T([1.6,2.6,0],'I1 = 12 x 8/12 = 8 A',{sz:17,b:1,c:COL.teal});
 B.T([1.6,1.8,0],'I2 = 12 x 4/12 = 4 A',{sz:17,b:1,c:COL.gold});
 B.T([1.6,1,0],'opposite resistor on top',{sz:15,c:COL.gray});
 B.T([0,-.5,0],'the smaller arm takes the bigger share of current',{sz:17,b:1});
 B.T([0,-1.5,0],'works for any number of parallel arms via conductances',{sz:16,c:COL.gray});
 B.T([0,-2.7,0],'check: I1 + I2 = 12 A always',{sz:16,b:1,c:COL.teal});
 B.T([0,-3.6,0],'quote the formula before substituting - method marks',{sz:15,c:COL.gray});
 B.s(5);lab(B,[0,3.4,0],'VOLTAGE DIVIDER',{sz:23,c:COL.red});
 B.C([-5.3,1.6,0],.4,{n:'z',c:COL.red,w:2.4});B.T([-5.3,1.6,0],'+',{sz:18,b:1,c:COL.red});B.T([-5.3,2.4,0],'10 V',{sz:15,b:1});
 zig(B,-4.9,-3.3,1.6,0,4,.25,{c:COL.teal,w:2.4});B.T([-4.1,2.2,0],'R1 = 6',{sz:16,b:1,c:COL.teal});
 zig(B,-3.3,-1.9,1.6,0,4,.25,{c:COL.gold,w:2.4});B.T([-2.6,.5,0],'R2 = 4',{sz:16,b:1,c:COL.gold});
 B.L([[-5.3,2,0],[-5.3,.2,0]],{c:COL.ink,w:2});B.L([[-3.3,1.6,0],[-1.7,1.6,0]],{c:COL.ink,w:2});B.L([[-1.7,1.6,0],[-1.7,.2,0]],{c:COL.ink,w:2});B.L([[-5.3,.2,0],[-1.7,.2,0]],{c:COL.ink,w:2});
 B.T([1.7,2.6,0],'V1 = 10 x 6/10 = 6 V',{sz:17,b:1,c:COL.teal});
 B.T([1.7,1.8,0],'V2 = 10 x 4/10 = 4 V',{sz:17,b:1,c:COL.gold});
 B.T([1.7,1,0],'own resistor on top',{sz:15,c:COL.gray});
 B.T([0,-.5,0],'same R across same I: V is proportional to R',{sz:17,b:1});
 B.T([0,-1.5,0],'the bias chain of amplifiers is exactly this divider',{sz:16,c:COL.gray});
 B.T([0,-2.7,0],'loaded divider: add the load in parallel to R2 first',{sz:16,b:1,c:COL.teal});
 B.T([0,-3.6,0],'6 + 4 = 10 V - always close the loop as a check',{sz:15,c:COL.gray});
}};
SCX_MATH_PHY_BEEE['beee:1']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Signals you must recognise',d:'DC is a flat line; the sine repeats smoothly; the square flips between two levels; the triangular ramps linearly both ways. Each has a period T and frequency f = 1/T. Name the waveform from a CRO trace - a classic first lab question.',only:true},
{t:'Phasors: rectangular and polar',d:'A phasor is a complex number: rectangular 30 + j40, polar 50 at angle 53.13 degrees. Magnitude r = sqrt(30^2 + 40^2), angle = atan(40/30). Convert freely - addition likes rectangular, multiplication likes polar.',only:true},
{t:'Impedance and admittance',d:'Z = R + jX with X_L = omega L and X_C = -1/(omega C); Y = 1/Z = G + jB. Inductive Z tilts up (lagging current), capacitive tilts down (leading). Give Z in polar form: 3 + j4 ohm is 5 at 53.13 degrees.',only:true},
{t:'Phase sequence and balance',d:'Three-phase supplies are labelled R, Y, B reaching peak in order - the phase sequence. Balanced: all magnitudes equal, exactly 120 degrees apart, neutral current zero. Unbalanced loads force current through the neutral and need separate treatment.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'FOUR SIGNALS, ONE TIME AXIS',{sz:22,c:COL.red});
 sineW(B,-6,-2.4,2.2,.5,2.2,0,{c:COL.teal,w:2.4});B.T([-4.2,3,0],'sine',{sz:16,b:1,c:COL.teal});
 B.L([[-2,-2.7,0],[-1.1,-2.7,0],[-1.1,.9,0],[-.2,.9,0],[-.2,-2.7,0],[.7,-2.7,0],[.7,.9,0],[1.6,.9,0]],{c:COL.gold,w:2.2}); B.T([-.2,3,0],'square',{sz:16,b:1,c:COL.gold});
  B.L([[2.2,1.8,0],[3.2,-2.6,0],[4.2,1.8,0],[5.2,-2.6,0],[6.2,1.8,0]],{c:COL.blue,w:2.2});B.T([4.2,3,0],'triangular',{sz:16,b:1,c:COL.blue});
 B.L([[-6,-1.6,0],[6,-1.6,0]],{c:COL.gray,w:1.4,d:[5,4]});B.T([5.6,-1.2,0],'t',{sz:15,c:COL.gray});
 B.T([-5.7,-1.2,0],'DC: flat',{sz:15,b:1,c:COL.gray});
 B.T([0,-3.2,0],'period T -> frequency f = 1/T; amplitude is the peak height',{sz:16,b:1});
 B.T([0,-3.7,0],'CRO question: measure T between two identical crests',{sz:15,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'PHASOR: TWO CLOTHES, ONE NUMBER',{sz:21,c:COL.red});
 B.L([[-4.9,-.9,0],[.5,-.9,0]],{c:COL.gray,w:1.6});B.L([[-2.2,-2.2,0],[-2.2,2.4,0]],{c:COL.gray,w:1.6});
 B.A([-2.2,-.9,0],[.5,1.2,0],{c:COL.red,w:3});B.T([.8,1.4,0],'50 at 53.1 deg',{sz:16,b:1,c:COL.red});
 B.L([[.5,1.2,0],[.5,-.9,0]],{c:COL.gold,w:2});B.T([.5,-1.3,0],'j40',{sz:15,b:1,c:COL.gold});
 B.T([-2.9,.4,0],'30',{sz:15,b:1,c:COL.teal});
 B.T([-3.6,2.4,0],'rect: 30 + j40',{sz:17,b:1,c:COL.teal});
 B.T([-3.6,1.6,0],'polar: 50 /_ 53.13',{sz:17,b:1,c:COL.gold});
 B.T([3.4,2.2,0],'r = sqrt(30^2 + 40^2) = 50',{sz:15,b:1});
 B.T([3.4,1.4,0],'theta = atan(40/30) = 53.13',{sz:15});
  B.T([3.4,.6,0],'add in rect, multiply in polar',{sz:15,b:1,c:COL.blue});
 B.T([0,-3,0],'voltage leads current by theta in an inductive load',{sz:16,b:1,c:COL.gray});
 B.T([0,-3.6,0],'write units and the degree symbol every time',{sz:15,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'Z = R + jX,  Y = 1/Z',{sz:23,c:COL.red});
 B.L([[-5.6,-.5,0],[5.6,-.5,0]],{c:COL.gray,w:1.6});B.L([[0,-2.4,0],[0,2.6,0]],{c:COL.gray,w:1.6});
 B.A([0,-.5,0],[2.6,.9,0],{c:COL.teal,w:3});B.T([2.9,1.2,0],'Z: 3 + j4',{sz:17,b:1,c:COL.teal});
 B.A([0,-.5,0],[2.6,-1.6,0],{c:COL.gold,w:3});B.T([2.9,-1.9,0],'Z: 3 - j4',{sz:17,b:1,c:COL.gold});
 B.T([.3,1.3,0],'X_L = +j omega L',{sz:14,c:COL.teal,b:1});
 B.T([.3,-1.9,0],'X_C = -j/(omega C)',{sz:14,c:COL.gold,b:1});
 B.T([0,2.9,0],'above axis: inductive, current lags',{sz:16,b:1,c:COL.teal});
  B.T([0,-3.2,0],'3 + j4 ohm = 5 /_ 53.13 deg;  Y = 1/Z = 0.12 - j0.16 S',{sz:16,b:1,c:COL.red});
 B.T([0,-3.7,0],'admittance Y = G + jB: flip the sign of the j part and divide by |Z|^2',{sz:14,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'PHASE SEQUENCE R-Y-B',{sz:22,c:COL.red});
 [[-3.9,'R',COL.red],[0,'Y',COL.gold],[3.9,'B',COL.blue]].forEach(p=>{
  B.C([p[0],1.6,0],.5,{n:'z',c:p[2],w:2.6});B.T([p[0],1.6,0],p[1],{sz:20,b:1,c:p[2]})});
 B.A([-3.3,2.1,0],[-.6,2.1,0],{c:COL.gray,w:2,d:[5,4]});B.A([.6,2.1,0],[3.3,2.1,0],{c:COL.gray,w:2,d:[5,4]});
 B.T([0,2.7,0],'peaks arrive R, then Y, then B',{sz:16,b:1});
 sineW(B,-6,-.8,.6,3,0,{c:COL.red,w:2}); sineW(B,-6,-.8,.6,3,2.09,{c:COL.gold,w:2});
 sineW(B,-6,-.8,.6,3,4.19,{c:COL.blue,w:2});
 B.T([0,-1.9,0],'balanced: equal magnitudes, 120 deg apart, neutral current = 0',{sz:16,b:1,c:COL.teal});
  B.T([0,-2.8,0],'unbalanced load: neutral carries the leftover current',{sz:16,b:1,c:COL.red});
 B.T([0,-3.6,0],'motors run the reverse way if two supply lines swap',{sz:15,c:COL.gray});
}};
SCX_MATH_PHY_BEEE['beee:2']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Fleming two-hand memory trick',d:'Right hand = generator (motion makes current): thumb motion, first finger field, middle finger current. Left hand = motor (current makes motion): same fingers, force on the thumb. Field B is always the first finger - the hands sort the machines.',only:true},
{t:'Self and mutual inductance',d:'Self: a changing current in a coil induces an opposing EMF, e = -L di/dt; L in henrys. Mutual: a second coil nearby picks up e2 = -M di1/dt. More turns, an iron core, and closer coupling all raise both L and M.',only:true},
{t:'DC machine: name the parts',d:'Yoke (frame and flux path), pole shoes with field winding, armature core with conductors in slots, commutator (copper segments) plus carbon brushes that rectify the coil EMF. Shunt, series and compound field connections classify the machine.',only:true},
{t:'Transformer EMF equation',d:'Flux Phi = Phi_m sin(omega t) links N turns: E_rms = 4.44 f N Phi_m. Example: 50 Hz, 200 turns, 0.02 Wb gives E = 4.44 x 50 x 200 x 0.02 = 888 V. The same equation on the secondary with N2 gives E2 - the ratio follows.',only:true},
{t:'Ratios and voltage regulation',d:'a = N1/N2 = E1/E2 = I2/I1 (currents inverse to turns). 230 V to 46 V is a = 5, so 10 A out draws 2 A in. Regulation = (V_no-load - V_full-load)/V_full-load x 100 percent - a good transformer sits near 2 to 5 percent.',only:true},
{t:'Induction motors and slip',d:'Stator three-phase winding spins a field at Ns = 120 f/P: 50 Hz, 4 poles -> 1500 rpm. The rotor chases it at N, and slip s = (Ns - N)/Ns: 1440 rpm gives s = 4 percent. No slip, no torque - the rotor must lag. FHP motors run fans and pumps.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'FLEMING RIGHT AND LEFT HANDS',{sz:21,c:COL.red});
 B.X([-4.6,1.4,0],[3.4,2.6,1.2],{f:COL.teal,a:.2,c:COL.teal});
 B.T([-4.6,3,0],'RIGHT hand: generator',{sz:16,b:1,c:COL.teal});
 [['thumb: motion',2.15],['first: field B',1.55],['middle: current',.95]].forEach((r,i)=>B.T([-5.6,1.9-i*.6,0],r[0],{sz:15}));
 B.X([1.6,1.4,0],[3.4,2.6,1.2],{f:COL.gold,a:.2,c:COL.gold});
 B.T([1.6,3,0],'LEFT hand: motor',{sz:16,b:1,c:COL.gold});
 [['thumb: force',2.15],['first: field B',1.55],['middle: current',.95]].forEach((r,i)=>B.T([.9,1.9-i*.6,0],r[0],{sz:15}));
 B.T([0,-.9,0],'B is always the first finger - motion in, current out (right)',{sz:16,b:1});
  B.T([0,-1.8,0],'current in, motion out (left)',{sz:16,b:1});
 B.T([0,-2.9,0],'gen-set coil and motor armature are the same loop with opposite jobs',{sz:15,c:COL.gray});
 B.T([0,-3.6,0],'draw the hand sketch in the exam - it earns the mark',{sz:15,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'SELF AND MUTUAL INDUCTANCE',{sz:22,c:COL.red});
 for(let i=0;i<6;i++)B.C([-4.2+i*.5,1.6,0],.45,{n:'x',c:COL.teal,w:2});
 B.T([-3.2,2.6,0],'coil 1: i1 changing',{sz:16,b:1,c:COL.teal});
  B.T([-3.2,-.3,0],'e1 = -L di1/dt',{sz:17,b:1,c:COL.teal});
 for(let i=0;i<6;i++)B.C([1.6+i*.5,1.6,0],.45,{n:'x',c:COL.gold,w:2});
  B.T([2.6,2.6,0],'coil 2 nearby',{sz:16,b:1,c:COL.gold});
 B.A([.1,1.6,0],[1.2,1.6,0],{c:COL.gray,w:2,d:[5,4]});B.T([.6,2.05,0],'flux link',{sz:13,c:COL.gray});
 B.T([2.6,-.3,0],'e2 = -M di1/dt',{sz:17,b:1,c:COL.gold});
  B.T([0,-1.7,0],'L grows with N^2 and with the iron core',{sz:16,b:1});
 B.T([0,-2.7,0],'M = k sqrt(L1 L2): coupling k reaches 1 on a common iron core',{sz:15,c:COL.teal});
  B.T([0,-3.6,0],'minus signs are Lenz: induced effects oppose their cause',{sz:15,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'DC MACHINE PARTS',{sz:23,c:COL.red});
 B.C([-3.2,.9,0],2.1,{n:'z',c:COL.gray,w:2.6});
 B.C([-3.2,.9,0],1.5,{n:'z',c:COL.teal,w:2});
 B.T([-3.2,.9,0],'armature',{sz:15,b:1,c:COL.teal});
 for(let i=0;i<4;i++){const a=i*PI/2+.4;B.C([-3.2+Math.cos(a)*1.9,.9+Math.sin(a)*1.9,0],.32,{n:'z',c:COL.red,w:2.4})}
  B.T([-3.2,3.25,0],'poles (red) + yoke',{sz:14,b:1,c:COL.red});
 B.C([-3.2,.9,0],2.35,{n:'z',c:COL.gold,w:1.8,d:[4,3]});
 B.T([1.9,2.7,0],'commutator + brushes:',{sz:15,b:1,c:COL.gold});
  B.T([1.9,2,0],'copper segments rectify',{sz:14,c:COL.gray});
 B.T([1.9,1.3,0],'carbon brushes press on them',{sz:14,c:COL.gray});
  B.T([1.9,.4,0],'yoke: frame + flux return path',{sz:14,c:COL.gray});
 B.T([1.9,-.4,0],'field types: shunt / series / compound',{sz:14,b:1,c:COL.teal});
  B.T([0,-2,0],'shunt: steady speed.  series: huge starting torque (trains)',{sz:16,b:1});
  B.T([0,-3.2,0],'label a cut-section with all five parts - the lab LE asks exactly this',{sz:14,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'E = 4.44 f N Phi_m',{sz:23,c:COL.red});
 sineW(B,-5.6,1.7,.7,3,0,{c:COL.gold,w:2.4});B.T([-3.2,2.7,0],'flux Phi(t)',{sz:15,b:1,c:COL.gold});
 B.T([-5.2,.6,0],'Phi_m peak',{sz:14,c:COL.gray});
  B.T([1.2,2.6,0],'E_rms = 4.44 f N Phi_m',{sz:19,b:1,c:COL.red});
 B.T([1.2,1.6,0],'50 Hz, N1 = 200, Phi_m = 0.02 Wb',{sz:15});
 B.T([1.2,.8,0],'E1 = 4.44 x 50 x 200 x 0.02',{sz:16});
 B.T([1.2,0,0],'= 888 V',{sz:19,b:1,c:COL.green});
  B.T([0,-1.5,0],'same equation with N2 gives E2 - both share one core and one f',{sz:15,c:COL.gray});
  B.T([0,-2.5,0],'4.44 = 4 x form factor 1.11 - that is where the constant hides',{sz:15,b:1,c:COL.teal});
  B.T([0,-3.5,0],'quote units: f in Hz, Phi in Wb, E in volts',{sz:14,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'RATIOS AND REGULATION',{sz:22,c:COL.red});
 bx(B,[-4.7,1.7,0],[2.2,1.4,1.1],'230 V, 200 t',COL.teal,{sz:14});
 bx(B,[-1,1.7,0],[2.2,1.4,1.1],'46 V, 40 t',COL.gold,{sz:14});
 B.A([-3.5,1.7,0],[-2.3,1.7,0],{c:COL.ink,w:2.4}); B.T([-2.9,2.7,0],'iron core',{sz:13,c:COL.gray});
  B.T([-2.9,.6,0],'a = N1/N2 = 5',{sz:17,b:1,c:COL.red});
  B.T([1.7,2.6,0],'E1/E2 = 5  =  V1/V2',{sz:16,b:1});
  B.T([1.7,1.8,0],'I2/I1 = 5:  10 A out needs 2 A in',{sz:15});
  B.T([1.7,.9,0],'power in = power out (ideal)',{sz:14,c:COL.gray});
 B.X([4.3,.9,0],[3,1.5,1],{f:COL.green,a:.25,c:COL.green});
  B.T([4.3,1.9,0],'VR = (Vnl - Vfl)/Vfl x 100',{sz:13,b:1,c:COL.green});
  B.T([4.3,.6,0],'good transformer: 2 - 5 percent',{sz:13,c:COL.gray});
  B.T([0,-1.5,0],'turns up or down: step-up has N2 > N1',{sz:16,b:1});
  B.T([0,-2.6,0],'load more -> terminal voltage sags a little - that is regulation',{sz:15,c:COL.gray});
  B.T([0,-3.6,0],'lab: measure both voltages with one multimeter, divide, compare to 5',{sz:14,c:COL.teal});
 B.s(5);lab(B,[0,3.4,0],'SLIP MAKES TORQUE',{sz:23,c:COL.red});
  B.C([0,1.3,0],2.1,{n:'y',c:COL.gray,w:2.2});B.T([0,1.3,0],'stator',{sz:14,c:COL.gray});
 B.C([0,1.3,0],1.5,{n:'y',c:COL.teal,w:2.4});B.T([0,1.3,0],'rotor',{sz:14,b:1,c:COL.teal});
 B.dyn((t,b)=>{for(let i=0;i<3;i++){const a=t*1.2+i*2.09;b.A([Math.cos(a)*1.9,1.3,Math.sin(a)*1.9],[Math.cos(a+.3)*2.4,1.3,Math.sin(a+.3)*2.4],{c:COL.red,w:2.4})}});
  B.T([3.9,2.7,0],'Ns = 120 f / P',{sz:18,b:1,c:COL.red});
 B.T([3.9,1.9,0],'50 Hz, 4 poles -> 1500 rpm',{sz:15});
  B.T([3.9,1.1,0],'s = (1500-1440)/1500 = 4 percent',{sz:15,b:1,c:COL.teal});
  B.T([3.9,.3,0],'s = 0 -> no relative motion -> no torque',{sz:14,c:COL.gray});
  B.T([0,-1.7,0],'induction motor never reaches synchronous speed',{sz:16,b:1});
  B.T([0,-2.7,0],'pumps, fans, compressors, lathes; FHP motors: mixers, drills',{sz:15,c:COL.teal});
  B.T([0,-3.6,0],'name the parts on the cut-section model in the lab answer',{sz:14,c:COL.gray});
}};
SCX_MATH_PHY_BEEE['beee:3']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Pure crystal vs doped crystal',d:'Intrinsic silicon: electrons and holes equal, conduction poor. Doping changes everything: add phosphorus (5 valence) for N-type - electrons are majority; add boron (3 valence) for P-type - holes are majority. Both stay electrically neutral overall.',only:true},
{t:'The p-n junction forms a depletion wall',d:'Join P to N: electrons diffuse across, leaving fixed ions and a depletion region with a built-in potential of about 0.7 V for silicon. That wall is what the applied bias either grows or shrinks - the diode story follows.',only:true},
{t:'Temperature and breakdown',d:'Reverse leakage roughly doubles every 10 degrees C rise; heat is the diode enemy. Push reverse voltage far enough: avalanche breakdown multiplies carriers by collision; Zener breakdown is a heavy-doping effect and is non-destructive if current is limited.',only:true},
{t:'Half-wave rectifier by the numbers',d:'One diode passes alternate half-cycles. V_dc = Vm/pi = 0.318 Vm, ripple factor 1.21, efficiency only 40.6 percent, and the output frequency equals the input - half the work, half the quality. Draw input and output on the same time axis.',only:true},
{t:'Full-wave: two humps per cycle',d:'Centre-tap or bridge: both half-cycles arrive as positive humps. V_dc = 2Vm/pi = 0.637 Vm, ripple 0.48, efficiency 81.2 percent, output frequency double the input. The bridge uses four diodes and no centre-tapped winding.',only:true},
{t:'Capacitor filter fills the dips',d:'A capacitor across the load charges to the peak and holds the output up while the hump falls - ripple drops sharply. Bigger C or bigger load R gives slower discharge and smoother DC: the lab compares outputs with and without it.',only:true},
{t:'Zener diode holds the voltage',d:'Zener runs in reverse breakdown, where its voltage stays nearly constant (5.1 V typical). A series resistor drops the excess; the load takes V_Z. If the input rises, the Zener simply eats more current - the voltage barely moves.',only:true},
{t:'BJT amplifier, then switch',d:'CE amplifier: small base wiggle drives a large collector swing, output inverted 180 degrees, gain from beta and Rc. As a switch the same BJT sits at two extremes: cutoff (off, no current) and saturation (on, full current) - digital logic lives here.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'INTRINSIC VS DOPED',{sz:23,c:COL.red});
 B.X([-4.6,1.7,0],[2.6,2.2,1.2],{f:COL.paper,a:.35,c:COL.ink});
  B.T([-4.6,3.1,0],'pure Si',{sz:16,b:1});
 for(let i=0;i<8;i++)B.D([-5.5+rnd(i*3)*1.9,1+rnd(i*7)*1.4,0],.1,{f:COL.teal});
  B.T([-4.6,.3,0],'electrons = holes',{sz:14,c:COL.gray});
 B.T([-4.6,-.9,0],'poor conductor',{sz:15,b:1,c:COL.gray});
 B.X([1.6,1.7,0],[2.6,2.2,1.2],{f:COL.teal,a:.3,c:COL.teal});
  B.T([1.6,3.1,0],'N-type: + P (5 e)',{sz:16,b:1,c:COL.teal});
 for(let i=0;i<12;i++)B.D([.7+rnd(i*5)*1.9,1+rnd(i*11)*1.4,0],.1,{f:COL.blue});
  B.T([1.6,.3,0],'electrons majority',{sz:14,c:COL.blue,b:1});
 B.X([4.2,1.7,0],[2.6,2.2,1.2],{f:COL.gold,a:.3,c:COL.gold});
   B.T([4.2,3.1,0],'P-type: + B (3 e)',{sz:16,b:1,c:COL.gold});
 for(let i=0;i<12;i++)B.D([3.4+rnd(i*13)*1.7,1+rnd(i*17)*1.4,0],.12,{f:COL.red});
   B.T([4.2,.3,0],'holes majority',{sz:14,c:COL.red,b:1});
   B.T([0,-1.7,0],'pentavalent donor -> N.  trivalent acceptor -> P',{sz:16,b:1});
   B.T([0,-2.7,0],'both types are neutral: doping adds atoms, not net charge',{sz:15,c:COL.gray});
   B.T([0,-3.6,0],'lab: identify P and N sides from the diode band',{sz:14,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'THE DEPLETION WALL',{sz:23,c:COL.red});
 B.X([-4.6,1.5,0],[3.2,2.4,1.3],{f:COL.gold,a:.3,c:COL.gold});
  B.T([-4.6,3,0],'P side',{sz:17,b:1,c:COL.gold});
 B.X([-.1,1.5,0],[1.9,2.4,1.3],{f:COL.paper,a:.4,c:COL.ink});
  B.T([-.1,3,0],'depletion',{sz:15,b:1,c:COL.ink});
 B.X([2.4,1.5,0],[3.2,2.4,1.3],{f:COL.teal,a:.3,c:COL.teal});
  B.T([2.4,3,0],'N side',{sz:17,b:1,c:COL.teal});
  B.T([-.1,1.5,0],'ions only',{sz:13,c:COL.gray});
  B.T([-.1,.9,0],'no free carriers',{sz:13,c:COL.gray});
  B.T([0,-.6,0],'built-in potential ~ 0.7 V for silicon',{sz:17,b:1,c:COL.red});
  B.T([0,-1.6,0],'forward bias shrinks the wall; reverse bias grows it',{sz:16,b:1});
  B.T([0,-2.7,0],'diffusion builds the wall, drift balances it at rest',{sz:15,c:COL.gray});
  B.T([0,-3.6,0],'the band edge marks the anode; current exits the cathode',{sz:14,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'HEAT AND BREAKDOWN',{sz:23,c:COL.red});
  B.T([-3.7,2.7,0],'leakage x 2 per +10 C',{sz:16,b:1,c:COL.red});
 sineW(B,-5.9,1.7,.5,5.2,0,{c:COL.red,w:2.2}); B.T([-5.7,1,0],'hotter: more carriers',{sz:13,c:COL.gray});
 B.C([1.4,1.9,0],.5,{n:'z',c:COL.blue,w:2.6});  B.T([1.4,1.9,0],'e-',{sz:14,b:1,c:COL.blue});
 B.A([1.9,1.9,0],[3.4,1.9,0],{c:COL.blue,w:2}); B.T([2.7,2.3,0],'hits atom',{sz:13,c:COL.gray});
 B.D([3.8,1.9,0],.14,{f:COL.blue});B.D([3.8,1.4,0],.14,{f:COL.blue});B.D([3.8,2.4,0],.14,{f:COL.blue});
  B.T([3.8,1,0],'avalanche: 1 -> 3',{sz:14,b:1,c:COL.blue});
  B.T([5.4,2.7,0],'Zener vs avalanche',{sz:15,b:1,c:COL.gold});
 B.T([5.4,1.9,0],'Zener: heavy doping,',{sz:13});B.T([5.4,1.3,0],'flat, safe if limited',{sz:13});
  B.T([5.4,.5,0],'avalanche: harsh, needs care',{sz:13});
  B.T([0,-1.5,0],'reverse current without a series resistor = destroyed diode',{sz:16,b:1});
  B.T([0,-2.6,0],'regulators exploit Zener breakdown - that is why it exists',{sz:15,c:COL.teal});
  B.T([0,-3.6,0],'temperature rise lowers the forward drop slightly',{sz:14,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'HALF-WAVE BY THE NUMBERS',{sz:22,c:COL.red});
 sineW(B,-5.9,2.1,.6,3,0,{c:COL.teal,w:2.2}); B.T([-3.9,3.1,0],'input: full sine',{sz:15,b:1,c:COL.teal});
 sineW(B,-5.9,-.6,.6,3,0,{c:COL.gold,w:2.4});
 B.L([[-5.9,-.6,0],[-2.7,-.6,0]],{c:COL.gray,w:1.4});
  B.T([-.2,-.1,0],'output: positive humps only',{sz:15,b:1,c:COL.gold});
  B.T([2.7,2.7,0],'Vdc = Vm / pi = 0.318 Vm',{sz:16,b:1,c:COL.gold});
  B.T([2.7,1.9,0],'ripple factor 1.21',{sz:15});
  B.T([2.7,1.1,0],'efficiency 40.6 percent',{sz:15});
  B.T([2.7,.3,0],'f_out = f_in',{sz:15,c:COL.gray});
  B.T([0,-1.7,0],'one diode, one half-cycle, the worst DC of the family',{sz:16,b:1});
  B.T([0,-2.8,0],'PIV check: the diode must survive reverse peak',{sz:15,c:COL.teal});
  B.T([0,-3.7,0],'quote Vdc formula first, then substitute Vm',{sz:14,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.5)%1;const th=u*2*PI;b.L([[ -5.9+u*3.2, 2.1+.6*Math.sin(th),0],[-5.9+u*3.2+.01,-.6+(Math.sin(th)>0?.6*Math.sin(th):0),0]],{c:COL.gold,w:1.8})});
 B.s(4);lab(B,[0,3.4,0],'FULL-WAVE: BOTH HUMPS',{sz:22,c:COL.red});
 sineW(B,-5.9,2.1,.6,3,0,{c:COL.teal,w:2.2}); B.T([-4,3.1,0],'input',{sz:14,b:1,c:COL.teal});
 B.L([[-5.9,-.9,0],[-2.7,-.9,0]],{c:COL.gray,w:1.3});
 for(let k=0;k<3;k++)sineW(B,-5.9+k*1.07,-.9,.5,1.07,0,{c:COL.gold,w:2.2});
 sineW(B,-5.9,-.9,.5,3.2,0,{c:COL.gold,w:2.2});
  B.T([-.3,-.4,0],'output: 2 humps / cycle',{sz:14,b:1,c:COL.gold});
  B.T([2.9,2.7,0],'Vdc = 2Vm / pi = 0.637 Vm',{sz:15,b:1,c:COL.gold});
  B.T([2.9,1.9,0],'ripple 0.48, efficiency 81.2',{sz:14});
  B.T([2.9,1.1,0],'f_out = 2 f_in',{sz:14});
  B.T([2.9,.3,0],'bridge: 4 diodes, no centre tap',{sz:14,c:COL.teal});
  B.T([0,-1.7,0],'twice the DC, half the ripple - the standard choice',{sz:16,b:1});
  B.T([0,-2.8,0],'bridge PIV per diode is only Vm',{sz:15,c:COL.teal});
  B.T([0,-3.7,0],'trace one positive and one negative half in the answer',{sz:14,c:COL.gray});
 B.s(5);lab(B,[0,3.4,0],'CAPACITOR FILTER',{sz:22,c:COL.red});
 for(let k=0;k<3;k++)sineW(B,-5.9+k*1.05,1.9,.45,1.05,0,{c:COL.gold,w:1.8});
  B.T([-3.4,2.9,0],'without C',{sz:14,c:COL.gold,b:1});
 sineW(B,-5.9,-.8,.35,3,0,{c:COL.green,w:2.6});
  B.T([-3.4,-1.7,0],'with C: slow decay, small ripple',{sz:14,b:1,c:COL.green});
 B.X([1.9,1.9,0],[1.1,1.1,1],{f:COL.blue,a:.3,c:COL.blue});
 B.L([[1.35,1.9,0],[.6,1.9,0]],{c:COL.ink,w:2});B.L([[2.45,1.9,0],[3.2,1.9,0]],{c:COL.ink,w:2});
  B.T([1.9,2.9,0],'C charges to peak',{sz:14,b:1,c:COL.blue});
  B.T([1.9,.9,0],'holds load during the dip',{sz:13,c:COL.gray});
  B.T([5,1.9,0],'bigger C or R load',{sz:14,b:1,c:COL.teal});
  B.T([5,1.1,0],'-> smoother DC',{sz:14,c:COL.teal});
  B.T([0,-3,0],'lab: CRO shows flat-ish line with C, humps without',{sz:15,b:1,c:COL.teal});
  B.T([0,-3.7,0],'surge current at switch-on is why a small series R joins in',{sz:14,c:COL.gray});
 B.s(6);lab(B,[0,3.4,0],'ZENER REGULATOR',{sz:23,c:COL.red});
 B.C([-4.9,1.7,0],.4,{n:'z',c:COL.red,w:2.4});B.T([-4.9,1.7,0],'+',{sz:17,b:1,c:COL.red});B.T([-4.9,2.5,0],'Vin',{sz:14,b:1});
 zig(B,-4.2,-2.9,1.7,0,4,.25,{c:COL.ink,w:2.2}); B.T([-3.5,2.4,0],'Rs',{sz:14,b:1});
 B.L([[-2.9,1.7,0],[-1.7,1.7,0]],{c:COL.ink,w:2});
 B.C([-1.3,1.7,0],.45,{n:'z',c:COL.gold,w:2.6}); B.T([-1.3,.9,0],'Vz 5.1 V',{sz:14,b:1,c:COL.gold});
  B.T([-1.3,2.6,0],'reverse breakdown',{sz:12,c:COL.gray});
 B.L([[-1.3,1.25,0],[-1.3,.6,0],[-.5,.6,0]],{c:COL.gold,w:2});
 B.L([[.4,1.7,0],[1.6,1.7,0]],{c:COL.ink,w:2});
 B.X([2.4,1.7,0],[1.6,1.2,1],{f:COL.green,a:.3,c:COL.green}); B.T([2.4,1.7,0],'load',{sz:14,b:1,c:COL.green});B.T([2.4,.9,0],'gets Vz',{sz:13,c:COL.gray});
  B.T([4.6,2.6,0],'Vin up ->',{sz:15});
 B.T([4.6,1.9,0],'Zener eats more I',{sz:15,b:1,c:COL.gold});
  B.T([4.6,1.1,0],'Vout stays ~ Vz',{sz:15,b:1,c:COL.green});
  B.T([0,-.8,0],'Rs drops the extra: (Vin - Vz) / (Iz + Il)',{sz:16,b:1});
  B.T([0,-1.9,0],'Vin 12 V, Vz 5.1 V, load 1 k: about 6.9 V across Rs',{sz:15,c:COL.teal,b:1});
  B.T([0,-3,0],'Zener must never take the whole supply alone - Rs protects it',{sz:15,c:COL.gray});
  B.T([0,-3.7,0],'lab: vary Vin, watch Vout hold - that is regulation on the bench',{sz:14,c:COL.teal});
 B.s(7);lab(B,[0,3.4,0],'AMPLIFIER AND SWITCH',{sz:22,c:COL.red});
 B.L([[-4.9,2.1,0],[-4.9,.5,0]],{c:COL.ink,w:2});zig(B,-4.9,-3.4,2.1,0,4,.22,{c:COL.ink,w:2}); B.T([-4.2,2.6,0],'Rc',{sz:13,b:1});
 B.C([-3.1,1.1,0],.45,{n:'z',c:COL.teal,w:2.6}); B.T([-3.1,1.1,0],'Q',{sz:15,b:1,c:COL.teal});
 sineW(B,-4.6,-.9,.3,1.2,0,{c:COL.gold,w:2}); B.T([-4.3,-1.5,0],'small base input',{sz:13,c:COL.gold});
 sineW(B,-1.9,-.9,.5,1.4,PI,{c:COL.red,w:2.4}); B.T([-1.2,-1.9,0],'big output, inverted',{sz:13,c:COL.red});
  B.T([1.3,2.6,0],'CE amplifier',{sz:15,b:1,c:COL.teal});
  B.T([1.3,1.9,0],'gain from beta and Rc',{sz:13,c:COL.gray});
  B.T([1.3,1.2,0],'180 degree inversion',{sz:13,c:COL.red,b:1});
  B.T([1.3,.4,0],'input at base, output at collector',{sz:12,c:COL.gray});
  B.T([5.3,2.6,0],'as switch',{sz:15,b:1,c:COL.gold});
  B.T([5.3,1.9,0],'cutoff: Ib = 0, off',{sz:13});
  B.T([5.3,1.2,0],'saturation: on, full Ic',{sz:13});
  B.T([5.3,.4,0],'LED and relay drivers live here',{sz:12,c:COL.gray});
  B.T([0,-2.9,0],'same transistor, two duties: linear swing or two-state click',{sz:15,b:1});
  B.T([0,-3.7,0],'lab: plot Ic vs Vce for several Ib - the output characteristic',{sz:13,c:COL.teal});
}};
SCX_MATH_PHY_BEEE['beee:4']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Bases: 2, 8, 16, one bridge',d:'Binary 1011 = 11 decimal; octal groups 3 bits (1011 -> 13 octal); hex groups 4 bits (1011 -> B hex). Addition carries at 2: 1011 + 0110 = 10001. Engineers read hex because one digit names exactly four bits.',only:true},
{t:'Boolean algebra squeezes logic',d:'A + 0 = A, A x 1 = A, A + A\' = 1, A x A\' = 0; De Morgan: (A + B)\' = A\' x B\' and (A x B)\' = A\' + B\'. Absorption: A + A B = A. Fewer terms, fewer gates, cheaper chip - simplification is the exam skill.',only:true},
{t:'Seven-segment: one LED per bar',d:'Segments a to g light in patterns to show 0-9: digit 8 is all seven, digit 1 is b and c. A decoder chip or Boolean logic maps each BCD input to its bars. Common anode or common cathode decides the driving side.',only:true},
{t:'Analog chips, digital chips',d:'Analog ICs amplify and regulate continuously: op-amps, 555 timers, the 78xx regulator family. Digital ICs switch between 0 and 1: gates, flip-flops, counters, microprocessors. Same silicon discipline, two signal philosophies.',only:true},
{t:'Multimeter and CRO at work',d:'The DMM reads V, I, R and continuity - set the range before touching. The CRO draws voltage against time: count divisions for amplitude and period, then f = 1/T. Both instruments front every BEEE lab table.',only:true},
{t:'Sensors turn physics into volts',d:'A transducer converts one energy form to an electrical signal: thermistor (temperature), LDR (light), strain gauge (force), LVDT (position), thermocouple (heat to voltage). Conditioning circuitry then scales the signal for the meter or ADC.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'2 - 8 - 16 ARE ONE FAMILY',{sz:22,c:COL.red});
  B.T([-3.9,2.7,0],'binary 1011',{sz:17,b:1,c:COL.teal});
 [['= 11 decimal',1.9],['= 13 octal (3 bits)',1.1],['= B hex (4 bits)',.3]].forEach((r,i)=>B.T([-3.9,r[1],0],r[0],{sz:16}));
  B.T([-3.9,-.6,0],'bits group from the right',{sz:13,c:COL.gray});
  B.T([1.7,2.7,0],'addition carries at 2',{sz:16,b:1,c:COL.gold});
  B.T([1.7,1.9,0],'  1011',{sz:16});
 B.T([1.7,1.2,0],'+ 0110',{sz:16});
 B.L([[.7,.8,0],[3.1,.8,0]],{c:COL.ink,w:1.6});
  B.T([1.7,.2,0],' 10001 = 17',{sz:16,b:1,c:COL.green});
  B.T([1.7,-.6,0],'carries: 1+1=0 carry 1',{sz:13,c:COL.gray});
  B.T([0,-1.9,0],'hex digit = 4 bits exactly: F = 1111, 2F = 0010 1111 = 47',{sz:15,b:1,c:COL.teal});
  B.T([0,-3,0],'convert binary -> octal -> hex without passing through decimal',{sz:14,c:COL.teal});
  B.T([0,-3.7,0],'show the grouping strokes in the answer',{sz:13,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'BOOLEAN LAWS THAT PAY',{sz:22,c:COL.red});
 [['A + 0 = A',COL.teal,-4.4,2.5],['A x 1 = A',COL.teal,-1.5,2.5],['A + A\' = 1',COL.gold,1.4,2.5],['A x A\' = 0',COL.gold,4.3,2.5]].forEach(l2=>{
  B.X([l2[2],l2[3],0],[2.6,1,.8],{f:l2[1],a:.25,c:l2[1]});B.T([l2[2],l2[3],0],l2[0],{sz:16,b:1})});
 B.X([0,.7,0],[7.4,1.1,1],{f:COL.red,a:.2,c:COL.red});
  B.T([0,1.1,0],'De Morgan: (A + B)\' = A\' x B\'    (A x B)\' = A\' + B\'',{sz:16,b:1});
  B.T([0,-.1,0],'absorption: A + A B = A',{sz:16,b:1,c:COL.gold});
  B.T([0,-1.2,0],'A + A\'B = A + B  - the favourite simplification question',{sz:15,c:COL.teal});
  B.T([0,-2.5,0],'every saved term is a saved gate on the chip',{sz:15,b:1});
  B.T([0,-3.5,0],'prove the last one with a truth table if challenged',{sz:14,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'SEVEN SEGMENTS a-g',{sz:22,c:COL.red});
 const seg={a:[-5.4,2.5,.9,0],b:[-4.5,1.9,0,.8],c:[-4.5,.9,0,.8],d:[-5.4,.3,.9,0],e:[-6.3,.9,0,.8],f:[-6.3,1.9,0,.8],g:[-5.4,1.4,.9,0]};
 [['a',1],['b',1],['c',1],['d',1],['e',1],['f',1],['g',1]].forEach(s2=>{
  const g=seg[s2[0]];const horiz=g[3]===0;
  B.X([g[0],g[1],0],horiz?[g[2],.22,.3]:[.22,g[3],.3],{f:COL.red,a:.6,c:COL.red,w:1.6});
  B.T([g[0]+(horiz?0:.5),g[1]+(horiz?.45:0),0],s2[0],{sz:12,c:COL.gray})});
  B.T([-5.4,-.9,0],'digit 8: all seven bars',{sz:15,b:1,c:COL.red});
  B.T([-5.4,-1.7,0],'digit 1: only b and c',{sz:15,b:1,c:COL.gold});
 B.X([.4,2,0],[2.6,1.2,1],{f:COL.teal,a:.25,c:COL.teal});
 B.T([.4,2,0],'BCD -> decoder',{sz:14,b:1,c:COL.teal});
 B.A([1.9,2,0],[2.9,2,0],{c:COL.ink,w:2.2});
 B.X([4.3,2,0],[2.6,1.2,1],{f:COL.gold,a:.25,c:COL.gold});
 B.T([4.3,2,0],'7 bars light',{sz:14,b:1,c:COL.gold});
  B.T([3.4,.9,0],'common anode: pull bars LOW',{sz:13,c:COL.gray});
  B.T([3.4,.2,0],'common cathode: pull HIGH',{sz:13,c:COL.gray});
  B.T([0,-2.7,0],'truth table: BCD input 0-9 vs segments on each time',{sz:15,b:1});
  B.T([0,-3.6,0],'LED = one diode; a resistor limits its current always',{sz:14,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'ANALOG ICs VS DIGITAL ICs',{sz:22,c:COL.red});
 B.X([-4.5,1.5,0],[3.4,2.6,1.3],{f:COL.teal,a:.22,c:COL.teal});
  B.T([-4.5,2.9,0],'analog ICs',{sz:17,b:1,c:COL.teal});
 ['op-amp 741','555 timer','78xx regulators'].forEach((t2,i)=>B.T([-4.5,2-i*.6,0],t2,{sz:14}));
  B.T([-4.5,-.5,0],'signals vary continuously',{sz:13,c:COL.gray});
 B.X([1.5,1.5,0],[3.4,2.6,1.3],{f:COL.gold,a:.22,c:COL.gold});
  B.T([1.5,2.9,0],'digital ICs',{sz:17,b:1,c:COL.gold});
 ['gates and flip-flops','counters, registers','microprocessors'].forEach((t2,i)=>B.T([1.5,2-i*.6,0],t2,{sz:14}));
  B.T([1.5,-.5,0],'two states only: 0 and 1',{sz:13,c:COL.gray});
  B.T([0,-1.7,0],'7805 outputs +5 V, 7912 outputs -12 V - the lab regulator pair',{sz:15,b:1,c:COL.blue});
  B.T([0,-2.8,0],'ADC and DAC are the bridge between the two worlds',{sz:15,c:COL.teal});
  B.T([0,-3.7,0],'name one IC of each kind in the answer',{sz:13,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'DMM AND CRO',{sz:23,c:COL.red});
 bx(B,[-4.6,1.8,0],[3,1.5,1.1],'DMM',COL.teal,{sz:22});
 ['V, I, R','continuity beep','diode test'].forEach((t2,i)=>B.T([-4.6,.7-i*.5,0],t2,{sz:14}));
  B.T([-4.6,-1.4,0],'pick the range first',{sz:13,c:COL.gray});
 bx(B,[1.6,1.8,0],[3.4,1.5,1.1],'CRO',COL.gold,{sz:22});
 sineW(B,.4,.2,.4,2.6,0,{c:COL.teal,w:2});
  B.T([1.6,.7,0],'voltage vs time on screen',{sz:13,c:COL.gray});
  B.T([4.6,2.2,0],'amplitude: count divisions',{sz:13,b:1});
  B.T([4.6,1.4,0],'period T: crest to crest',{sz:13,b:1});
  B.T([4.6,.6,0],'f = 1/T',{sz:14,b:1,c:COL.red});
  B.T([0,-2.3,0],'lab LE: read Vpp and T off the CRO, compute f',{sz:15,b:1,c:COL.teal});
  B.T([0,-3.3,0],'probe x10 multiplies the reading by 10',{sz:13,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.6)%1;b.D([.4+u*2.6,.2+.4*Math.sin(u*2*PI),0],.1,{f:COL.gold})});
 B.s(5);lab(B,[0,3.4,0],'SENSORS TO SIGNALS',{sz:22,c:COL.red});
 [['thermistor','temperature',COL.red,-4.9],['LDR','light',COL.gold,-2.4],['strain gauge','force',COL.teal,.1],['LVDT','position',COL.blue,2.6]].forEach(s2=>{
  bx(B,[s2[2],1.9,0],[2.2,1.2,1],s2[0],s2[2],{sz:13});B.T([s2[2],1,0],s2[1],{sz:13,c:COL.gray})});
 B.A([3.9,1.9,0],[4.6,1.9,0],{c:COL.ink,w:2.2});
 bx(B,[5.5,1.9,0],[2,1.2,1],'mV signal',COL.green,{sz:13});
  B.T([0,-.3,0],'transducer: one energy form -> electrical',{sz:16,b:1});
  B.T([0,-1.4,0],'thermocouple: two metals, heat -> EMF directly',{sz:14,c:COL.teal});
  B.T([0,-2.5,0],'conditioning: bridge, amplifier, filter, then ADC',{sz:14,c:COL.gray});
  B.T([0,-3.5,0],'sensor + circuit + meter = a complete measurement chain',{sz:14,b:1,c:COL.teal});
}};
SCX_MATH_PHY_BEEE['beee:5']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Bench: name every component',d:'Resistor bands give value; electrolytic capacitor shows polarity stripe; diode band marks the cathode; transistor TO-92 pins are E-B-C. Cables by colour and rating, fuses by current. Identify, then measure - the lab LE starts exactly here.',only:true},
{t:'Diode V-I curve on the bench',d:'Vary the supply, record I for each V: almost nothing until ~0.7 V, then a steep rise. Reverse: microamp leakage until breakdown. Plot V on x and I on y - the knee is the reading every examiner wants quoted.',only:true},
{t:'Zener regulator on the bench',d:'Series R plus Zener across the load: raise Vin from 8 to 12 V and watch the load voltage hold near Vz. Record Iz and Il at each step - the lab asks for the regulation table, not just one reading.',only:true},
{t:'CE characteristics: two curves',d:'Input: Ib vs Vbe at fixed Vce - a diode-like curve. Output: Ic vs Vce for several Ib - flat rising lines; their spacing shows beta. Pick the operating point Q in the middle of the active region for amplifier use.',only:true},
{t:'Universal gates on the breadboard',d:'NAND wired as NOT (join inputs), as AND (NAND + NOT), as OR (invert both inputs then NAND). Two ICs 7400 give every gate - build one, verify with a truth table, and the LE is signed off.',only:true},
{t:'CRO readings and megger',d:'On the CRO: Vpp = vertical divisions x scale; T = horizontal divisions x timebase; f = 1/T. The megger pumps high DC into earth electrodes and reads resistance directly - healthy earth stays under a few ohms.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'IDENTIFY BEFORE MEASURE',{sz:21,c:COL.red});
 zig(B,-5.8,-4.4,1.9,0,4,.28,{c:COL.teal,w:2.4}); B.T([-5.1,2.5,0],'resistor: colour bands',{sz:13,b:1,c:COL.teal});
 B.X([-1.7,1.9,0],[1,1.3,1],{f:COL.blue,a:.3,c:COL.blue});B.L([[-1.7,2.6,0],[-1.7,3.1,0]],{c:COL.ink,w:2});
  B.T([-1.7,.9,0],'electrolytic: stripe = minus',{sz:12,c:COL.blue,b:1});
 B.C([.9,1.9,0],.35,{n:'z',c:COL.gold,w:2.4});B.L([[.55,1.9,0],[.9,1.9,0]],{c:COL.gold,w:2});
  B.T([.9,1,0],'diode: band = cathode',{sz:12,c:COL.gold,b:1});
 bx(B,[3.3,1.9,0],[1.4,1.4,.9],'Q',COL.teal,{sz:20});
 ['E','B','C'].forEach((p,i)=>B.T([2.7+i*.6,.9,0],p,{sz:12,c:COL.gray}));
  B.T([3.3,.3,0],'TO-92: E B C pins',{sz:12,c:COL.teal,b:1});
  B.T([5.6,1.9,0],'red live, black neutral,',{sz:12,c:COL.gray});
  B.T([5.6,1.3,0],'green earth',{sz:12,c:COL.green,b:1});
  B.T([0,-1.3,0],'fuse rating: current it sacrifices itself at',{sz:15,b:1});
  B.T([0,-2.4,0],'measure resistance only with power OFF',{sz:15,c:COL.red,b:1});
  B.T([0,-3.5,0],'colour code: BBROY Great Britain Very Good Wife',{sz:13,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'DIODE V-I ON THE BENCH',{sz:21,c:COL.red});
 B.L([[0,-2.4,0],[0,2.6,0]],{c:COL.gray,w:1.6});B.L([[-5.6,.2,0],[5.6,.2,0]],{c:COL.gray,w:1.6});
 B.F(u=>[u*2.2,.2+ (u>.35? Math.exp((u-.35)*6)*.1*9:0),0],0,1,{c:COL.teal,w:2.6});
  B.T([2.9,1.9,0],'forward: knee ~ 0.7 V',{sz:14,b:1,c:COL.teal});
  B.T([2.9,1.1,0],'then current climbs steeply',{sz:13,c:COL.gray});
 B.L([[-2.2,.2,0],[-2.2,-.9,0]],{c:COL.gold,w:2.2});
  B.T([-2.9,-1.4,0],'reverse: tiny leakage',{sz:14,b:1,c:COL.gold});
  B.T([-4.9,-2.3,0],'breakdown further right of scale',{sz:12,c:COL.gray});
  B.T([0,3.1,0],'record V, step by step, note I each time',{sz:15,b:1});
  B.T([0,-3.5,0],'graph: V on x, I on y, quote the knee voltage in words',{sz:13,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'ZENER TABLE TASK',{sz:21,c:COL.red});
 [['Vin 8 V','Vz 5.1 V',COL.teal,-4.3],['Vin 10 V','Vz 5.1 V',COL.gold,-1.4],['Vin 12 V','Vz 5.1 V',COL.red,1.5]].forEach(r2=>{
  bx(B,[r2[2],2.1,0],[2.4,1.2,1],r2[0],r2[2],{sz:14});B.T([r2[2],1.2,0],r2[1],{sz:14,b:1,c:COL.green})});
  B.T([4.6,2.5,0],'Vout holds ~ Vz',{sz:15,b:1,c:COL.green});
  B.T([4.6,1.7,0],'while Vin climbs 50 percent',{sz:13,c:COL.gray});
  B.T([4.6,.9,0],'record Iz and Il too',{sz:13,b:1,c:COL.teal});
  B.T([0,-.6,0],'Rs = (Vin - Vz) / (Iz + Il) - verify one row by hand',{sz:15,b:1});
  B.T([0,-1.7,0],'the lab mark: a regulation TABLE, not a single reading',{sz:15,c:COL.red,b:1});
  B.T([0,-2.9,0],'plot Vout vs Vin: flat after knee = the regulation picture',{sz:14,c:COL.teal});
  B.T([0,-3.7,0],'limit Iz below the diode max or it burns',{sz:13,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'CE INPUT AND OUTPUT CURVES',{sz:20,c:COL.red});
  B.T([-3.9,3,0],'input: Ib vs Vbe (Vce fixed)',{sz:13,b:1,c:COL.teal});
 B.F(u=>[u*3-4.9, .2+Math.exp(u*5-2.2)*1.4,0],0,1,{c:COL.teal,w:2.4});
  B.T([-3.9,.9,0],'like a diode curve',{sz:12,c:COL.gray});
  B.T([1.5,3,0],'output: Ic vs Vce, per Ib',{sz:13,b:1,c:COL.gold});
 for(let k=0;k<3;k++){const y0=.4+k*.5;
  B.F(u=>[1.5+u*4, y0+u*.25,0],0,1,{c:COL.gold,w:1.8});
    B.T([1.1,y0,0],'Ib'+(k+1),{sz:11,c:COL.gray})}
  B.T([4.6,1.6,0],'spacing = beta',{sz:13,b:1,c:COL.red});
  B.T([4.6,.9,0],'pick Q mid-active',{sz:13,b:1});
  B.T([0,-1.6,0],'two plots, one table each - the LE wants both',{sz:14,b:1});
  B.T([0,-2.8,0],'active region: amplifier.  cutoff/saturation: switch',{sz:13,c:COL.teal});
  B.T([0,-3.7,0],'label axes with units before drawing anything',{sz:12,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'NAND BUILDS EVERY GATE',{sz:21,c:COL.red});
 [['NOT','both inputs joined',COL.teal,-4.4],['AND','NAND then NOT',COL.gold,-1.4],['OR','invert both, then NAND',COL.blue,1.6]].forEach(g2=>{
  bx(B,[g2[2],1.9,0],[2.6,1.3,1],g2[0],g2[2],{sz:18});B.T([g2[2],.9,0],g2[1],{sz:12,c:COL.gray})});
 bx(B,[4.9,1.9,0],[2.6,1.3,1],'2 x IC 7400',COL.green,{sz:14});
  B.T([0,-.5,0],'truth table per build: 4 rows, all checked with LEDs',{sz:15,b:1});
  B.T([0,-1.7,0],'NOR is universal too - either chip family works',{sz:14,c:COL.gray});
  B.T([0,-2.9,0],'draw each wiring sketch beside its truth table in the record',{sz:13,c:COL.teal});
  B.T([0,-3.7,0],'float inputs lie - tie them high or low',{sz:13,c:COL.gray});
 B.dyn((t,b)=>{const i=Math.floor(t)%3,x=[-4.4,-1.4,1.6][i];b.D([x,1.9,0],.12,{f:COL.gold})});
 B.s(5);lab(B,[0,3.4,0],'CRO MATHS AND MEGGER',{sz:21,c:COL.red});
 sineW(B,-5.9,1.7,.7,2.6,0,{c:COL.teal,w:2.2});
  B.T([-4.6,2.9,0],'Vpp = 2 x divisions x scale',{sz:13,b:1,c:COL.teal});
  B.T([-4.6,.4,0],'T = divisions x timebase',{sz:13,b:1,c:COL.gold});
  B.T([-4.6,-.4,0],'f = 1/T',{sz:14,b:1,c:COL.red});
  B.T([1.9,1.7,0],'sample: 6 div at 5 V/div',{sz:13});
  B.T([1.9,1,0],'-> 30 V peak-to-peak',{sz:13,b:1});
 B.X([5.1,1.7,0],[1.6,1.8,1.2],{f:COL.green,a:.25,c:COL.green});
  B.T([5.1,2.9,0],'megger',{sz:15,b:1,c:COL.green});
  B.T([5.1,1,0],'high DC test voltage',{sz:12});
  B.T([5.1,.3,0],'earth under a few ohms',{sz:12,b:1,c:COL.teal});
  B.T([0,-1.8,0],'megger measures earth electrode resistance directly',{sz:14,b:1});
  B.T([0,-2.9,0],'always discharge the megger lead after testing',{sz:13,c:COL.red,b:1});
  B.T([0,-3.7,0],'timebase knob changes T reading - quote it in the answer',{sz:12,c:COL.gray});
}};
