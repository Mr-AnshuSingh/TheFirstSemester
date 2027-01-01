// @ts-nocheck
import {
  COL, PI, sin, cos, sqrt, abs, exp, pow, lerp, v3, plane, axes,
  nd, ringPts, bx, tpos, zig, sineW, lab, ribbon, gam, arc, cylx, plot, rnd, pil,
  V3PackStep
} from './v3Helpers';

export function registerBeeeMathPhyPacks(
  PACK: Record<string, V3PackStep[]>,
  PACKCAM: Record<string, any>
) {
{
/* ---- pack: beee-a.js ---- */

PACK['beee:0']=[
 {tp:0,t:'R, L and C: the three passive elements',
  d:'A passive element can only absorb or store energy; an active one delivers it. R turns electrical energy into heat (v = iR). L stores energy in a magnetic field (v = L di/dt, energy ½LI²) and C in an electric field (i = C dv/dt, energy ½CV²). Batteries and generators are the active elements. Learn the three signature equations: every later unit uses them.',
  draw(B,i){
   const xs=[-4.3,0,4.3];
   B.L([[xs[0]-1.9,.5,0],[xs[0]-1.2,.5,0]],{c:COL.ink,w:2.2});B.L([[xs[0]+1.2,.5,0],[xs[0]+1.9,.5,0]],{c:COL.ink,w:2.2});
   B.L([[xs[1]-1.9,.5,0],[xs[1]-1.2,.5,0]],{c:COL.ink,w:2.2});B.L([[xs[1]+1.2,.5,0],[xs[1]+1.9,.5,0]],{c:COL.ink,w:2.2});
   B.L([[xs[2]-1.9,.5,0],[xs[2]-.2,.5,0]],{c:COL.ink,w:2.2});B.L([[xs[2]+.2,.5,0],[xs[2]+1.9,.5,0]],{c:COL.ink,w:2.2});
   zig(B,xs[0]-1.2,xs[0]+1.2,.5,0,6,.4,{c:COL.red,w:3});
   B.F(u=>[xs[1]-1.2+u/25.13*2.4,.5+.42*sin(u),.42*cos(u)],0,25.13,{c:COL.teal,w:2.6,seg:160});
   B.X([xs[2]-.15,.5,0],[.08,1.3,1.1],{f:COL.blue,a:.5,c:COL.blue,w:2});B.X([xs[2]+.15,.5,0],[.08,1.3,1.1],{f:COL.blue,a:.5,c:COL.blue,w:2});
   B.T([xs[0],1.6,0],'Resistance R',{b:1,sz:20,c:COL.red});B.T([xs[0],-.5,0],'v = i R',{b:1,sz:22});B.T([xs[0],-1.1,0],'dissipates as heat',{sz:16,c:COL.gray});
   B.T([xs[1],1.6,0],'Inductance L',{b:1,sz:20,c:COL.teal});B.T([xs[1],-.5,0],'v = L di/dt',{b:1,sz:22});B.T([xs[1],-1.1,0],'stores ½ L I²',{sz:16,c:COL.gray});
   B.T([xs[2],1.6,0],'Capacitance C',{b:1,sz:20,c:COL.blue});B.T([xs[2],-.5,0],'i = C dv/dt',{b:1,sz:22});B.T([xs[2],-1.1,0],'stores ½ C V²',{sz:16,c:COL.gray});
   B.T([xs[0],-1.75,0],'no energy stored',{sz:15,c:COL.gray});B.T([xs[1],-1.75,0],'current cannot jump',{sz:15,c:COL.ink});B.T([xs[2],-1.75,0],'voltage cannot jump',{sz:15,c:COL.ink});
   B.T([0,-2.9,0],'passive: R, L, C absorb or store',{b:1,sz:18,c:COL.teal});
   B.T([0,-3.5,0],'active: sources deliver energy',{b:1,sz:18,c:COL.red});
   B.dyn((t,b)=>{xs.forEach((x,k)=>{const u=(t*.45+k*.37)%1;b.D([x-1.9+u*3.8,.5,0],.12,{f:COL.gold})})});
  }},
 {tp:1,t:'Linear, nonlinear, bilateral, unilateral',
  d:'Two tests on the v–i graph classify an element. A straight line through the origin means linear (R, L and C with constant values); a curve means nonlinear (diode, lamp filament, saturated iron-core coil). If the curve is unchanged when the current is reversed the element is bilateral (resistor); if it conducts one way only it is unilateral. The diode is the standard nonlinear, unilateral element.',
  draw(B,i){
   B.T([0,2.2,0],'CLASSIFY BY THE v–i GRAPH',{b:1,sz:23});
   const xs=[-4.3,0,4.3];
   xs.forEach(x=>{B.A([x-1.5,.1,0],[x+1.6,.1,0],{c:COL.gray,w:1.5});B.A([x,-1.4,0],[x,1.5,0],{c:COL.gray,w:1.5});B.T([x+1.85,.1,0],'i',{sz:15,c:COL.gray});B.T([x+.3,1.45,0],'v',{sz:15,c:COL.gray})});
   B.L([[xs[0]-1.2,-1.1,0],[xs[0]+1.2,1.3,0]],{c:COL.teal,w:3.2});
   B.L([[xs[1]-1.3,.1,0],[xs[1],.1,0]],{c:COL.red,w:3.2});
   B.F(u=>[u,.1+(u>.5?1.1*pow((u-.5)/.8,2):.02*u),0],0,1.3,{c:COL.red,w:3.2,seg:40});
   B.F(u=>[xs[2]+u,.1+.6*u*abs(u),0],-1.3,1.3,{c:COL.gold,w:3.2,seg:60});
   B.T([xs[0],-1.9,0],'linear, bilateral',{b:1,sz:17,c:COL.teal});
   B.T([xs[1],-1.9,0],'nonlinear, unilateral',{b:1,sz:17,c:COL.red});
   B.T([xs[2],-1.9,0],'nonlinear, bilateral',{b:1,sz:17,c:COL.gold});
   B.T([xs[0],-2.5,0],'resistor R',{sz:15,c:COL.gray});B.T([xs[1],-2.5,0],'diode',{sz:15,c:COL.gray});B.T([xs[2],-2.5,0],'lamp filament',{sz:15,c:COL.gray});
   B.T([-1.3,-3.3,0],'straight line through the origin ⇒ linear',{b:1,sz:18});
   B.T([-1.3,-3.9,0],'same curve with I reversed ⇒ bilateral',{b:1,sz:18,c:COL.red});
   B.dyn((t,b)=>{const k=sin(t*1.5);
    b.D([xs[0]+1.15*k,.1+1.15*k,0],.13,{f:COL.gold});
    const u=1.3*Math.max(k,0);b.D([xs[1]+u,.1+(u>.5?1.1*pow((u-.5)/.8,2):.02*u),0],.13,{f:COL.gold});
    b.D([xs[2]+1.25*k,.1+.6*1.25*k*abs(1.25*k),0],.13,{f:COL.gold})});
  }},
 {tp:2,t:'Ohm’s law: V = IR and its two conditions',
  d:'Ohm’s law says the current through a conductor is proportional to the voltage across it: V = IR, so R = V/I. Here 12 V drives 2 A through 6 Ω, and the v–i graph is a straight line through the origin whose slope is R. The law holds only for a linear element at constant temperature. A lamp filament gets hot, its resistance rises and the line bends into a curve, so a lamp is not ohmic.',
  draw(B,i){
   B.T([0,2.2,0],'OHM’S LAW: V = I R',{b:1,sz:23});
   B.L([[-5.8,.15,0],[-5.8,.6,0],[-5.3,.6,0]],{c:COL.ink,w:2.2});B.L([[-2.9,.6,0],[-2.4,.6,0],[-2.4,-2.0,0],[-5.8,-2.0,0],[-5.8,-1.65,0]],{c:COL.ink,w:2.2});
   B.X([-5.8,-.75,0],[.35,.9,.35],{f:COL.gold});B.T([-5.8,-.5,0],'+',{b:1,sz:13});B.T([-5.8,-1.0,0],'−',{b:1,sz:13});
   B.T([-5.3,-.75,0],'12 V',{b:1,sz:16,a:'left'});
   zig(B,-5.3,-2.9,.6,0,8,.4,{c:COL.red,w:3});
   B.T([-4.1,1.25,0],'R = 6 Ω',{b:1,sz:17,c:COL.red});
   B.A([-4.6,-2.0,0],[-3.8,-2.0,0],{c:COL.gold,w:3.2});B.T([-4.1,-2.55,0],'I = 2 A',{b:1,sz:16,c:COL.gold});
   const ox=-.6,oy=-2.6;
   B.A([ox,oy,0],[5.9,oy,0],{c:COL.gray,w:1.5});B.A([ox,oy,0],[ox,1.7,0],{c:COL.gray,w:1.5});
   B.T([6.0,oy,0],'i (A)',{sz:14,c:COL.gray,a:'left'});B.T([ox+.3,1.6,0],'v (V)',{sz:14,c:COL.gray});
   B.L([[ox,oy,0],[ox+.9*2.4,oy+.28*6*2.4,0]],{c:COL.teal,w:3.2});
   B.F(u=>[ox+.9*u,oy+.28*12*pow(u/2,1.6),0],0,2.4,{c:COL.gold,w:2.6,seg:40});
   const px=ox+1.8,py=oy+3.36;
   B.L([[ox,py,0],[px,py,0]],{c:COL.gray,d:[5,4],w:1.3});B.L([[px,oy,0],[px,py,0]],{c:COL.gray,d:[5,4],w:1.3});
   B.T([ox-.15,py,0],'12 V',{sz:14,a:'right'});B.T([px+.25,oy+.2,0],'2 A',{sz:14,a:'left'});
   B.T([3.4,.3,0],'slope = R = 6 Ω',{b:1,sz:16,c:COL.teal});
   B.T([4.2,-1.1,0],'lamp: hot, R rises',{sz:15,c:COL.gold,a:'left'});
   B.T([0,-3.3,0],'valid for a linear element at constant T°',{b:1,sz:18,c:COL.red});
   B.T([0,-3.85,0],'not for a diode, a lamp or an arc: v–i is curved',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const c=2.4*(.5-.5*cos(t*1.2)),x=ox+.9*c,y=oy+1.68*c;
    b.L([[ox,y,0],[x,y,0]],{c:COL.red,d:[5,4],w:1.2});b.L([[x,oy,0],[x,y,0]],{c:COL.red,d:[5,4],w:1.2});b.D([x,y,0],.15,{f:COL.red})});
  }},
 {tp:2,t:'Kirchhoff’s laws together: two sources, one node',
  d:'Two batteries feed one load. Guess a direction for every current, then apply KCL at the top node: I₁ + I₂ = I₃. Each current comes from Ohm’s law: I₁ = (10 − V)/1, I₂ = (4 − V)/2 and I₃ = V/2. Solving gives V = 6 V, I₁ = 4 A, I₂ = −1 A and I₃ = 3 A. The negative sign is not a mistake: it means I₂ really flows the other way, so the 4 V battery is being charged.',
  draw(B,i){
   B.T([0,2.2,0],'TWO SOURCES FEED ONE LOAD',{b:1,sz:23});
   const vz=(x,y0,y1,amp,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-amp:amp),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,o)};
   B.L([[-3.8,-2.4,0],[3.8,-2.4,0]],{c:COL.ink,w:2.6});
   B.L([[-3.8,-2.4,0],[-3.8,-1.95,0]],{c:COL.ink,w:2.6});B.L([[-3.8,-1.25,0],[-3.8,.6,0],[-2.9,.6,0]],{c:COL.ink,w:2.6});
   B.L([[3.8,-2.4,0],[3.8,-1.95,0]],{c:COL.ink,w:2.6});B.L([[3.8,-1.25,0],[3.8,.6,0],[2.9,.6,0]],{c:COL.ink,w:2.6});
   B.X([-3.8,-1.6,0],[.4,.7,.4],{f:COL.gold});B.X([3.8,-1.6,0],[.4,.7,.4],{f:COL.gold});
   B.L([[-1.4,.6,0],[-.4,.6,0]],{c:COL.ink,w:2.6});B.L([[.4,.6,0],[1.4,.6,0]],{c:COL.ink,w:2.6});
   zig(B,-2.9,-1.4,.6,0,5,.32,{c:COL.red,w:3});zig(B,1.4,2.9,.6,0,5,.32,{c:COL.teal,w:3});
   B.L([[0,.6,0],[0,-.3,0]],{c:COL.ink,w:2.6});B.L([[0,-1.75,0],[0,-2.4,0]],{c:COL.ink,w:2.6});vz(0,-.3,-1.75,.3,5,{c:COL.blue,w:3});
   B.D([0,.6,0],.16,{f:COL.ink});
   B.A([-1.2,.6,0],[-.3,.6,0],{c:COL.gold,w:3.2});B.A([1.2,.6,0],[.3,.6,0],{c:COL.gold,w:3.2});B.A([0,.3,0],[0,-.1,0],{c:COL.gold,w:3.2});
   B.T([-3.8,-1.6,0],'10 V',{b:1,sz:13,c:COL.ink});B.T([3.8,-1.6,0],'4 V',{b:1,sz:13,c:COL.ink});
   B.T([-2.15,1.2,0],'R₁ = 1 Ω',{b:1,sz:16,c:COL.red});B.T([2.15,1.2,0],'R₂ = 2 Ω',{b:1,sz:16,c:COL.teal});
   B.T([0,1.3,0],'V = 6 V',{b:1,sz:19,c:COL.red});
   B.T([-1.15,.1,0],'I₁ = 4 A',{b:1,sz:15,c:COL.gold});B.T([1.15,.1,0],'I₂ = −1 A',{b:1,sz:15,c:COL.gold});
   B.T([.6,-.6,0],'I₃ = 3 A',{b:1,sz:15,c:COL.gold,a:'left'});B.T([-.6,-.6,0],'R₃ = 2 Ω',{sz:14,c:COL.blue,a:'right'});
   B.T([0,-3.1,0],'KCL: I₁ + I₂ = I₃  →  4 − 1 = 3 ✓',{b:1,sz:18});
   B.T([0,-3.7,0],'I₁ = (10−V)/1,  I₂ = (4−V)/2,  I₃ = V/2',{sz:16,c:COL.ink});
   B.dyn((t,b)=>{
    b.D([-3.8,-2.3+(t*.9)%1*2.8,0],.11,{f:COL.gold});b.D([-1.3+(t*.45)%1*1.2,.6,0],.11,{f:COL.gold});
    b.D([.1+(t*.11)%1*1.2,.6,0],.11,{f:COL.gold});b.D([3.8,.6-(t*.11)%1*2.9,0],.11,{f:COL.gold});
    b.D([0,.5-(t*.34)%1*2.8,0],.11,{f:COL.gold})});
  }},
 {tp:3,t:'Series and parallel: how resistances combine',
  d:'In series the same current passes through every resistor and the resistances simply add: 4 Ω and 2 Ω give 6 Ω, so 12 V drives 2 A, and the voltage divides in proportion to R. In parallel every resistor has the same voltage and the currents add: 6 Ω and 3 Ω give 6×3/(6+3) = 2 Ω, so 12 V drives 6 A. Remember the pair: series shares the current, parallel shares the voltage.',
  draw(B,i){
   const vz=(x,y0,y1,amp,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-amp:amp),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,o)};
   B.L([[-6,-2.2,0],[-1.6,-2.2,0],[-1.6,.5,0],[-6,.5,0],[-6,-.4,0]],{c:COL.ink,w:2.2});B.L([[-6,-2.2,0],[-6,-1.3,0]],{c:COL.ink,w:2.2});
   B.X([-6,-.85,0],[.3,.9,.3],{f:COL.gold});B.T([-6,-.85,0],'12 V',{b:1,sz:13,c:COL.ink});
   zig(B,-5.2,-4.0,.5,0,5,.35,{c:COL.red,w:3});zig(B,-3.6,-2.4,.5,0,5,.35,{c:COL.teal,w:3});
   B.T([-4.6,1.15,0],'4 Ω',{b:1,sz:17,c:COL.red});B.T([-3.0,1.15,0],'2 Ω',{b:1,sz:17,c:COL.teal});
   B.T([-3.8,1.85,0],'series',{b:1,sz:19,c:COL.teal});
   B.T([-3.8,-2.7,0],'same I = 2 A through both',{sz:15,c:COL.gray});
   B.T([-3.8,-3.25,0],'R = 4 + 2 = 6 Ω',{b:1,sz:19});
   B.T([-3.8,-3.85,0],'I = 12/6 = 2 A,  V ∝ R',{b:1,sz:17,c:COL.red});
   B.L([[1,-2.2,0],[5.6,-2.2,0],[5.6,-1.7,0]],{c:COL.ink,w:2.2});B.L([[5.6,0,0],[5.6,.5,0],[1,.5,0],[1,-.4,0]],{c:COL.ink,w:2.2});B.L([[1,-2.2,0],[1,-1.3,0]],{c:COL.ink,w:2.2});
   B.L([[3.3,.5,0],[3.3,0,0]],{c:COL.ink,w:2.2});B.L([[3.3,-1.7,0],[3.3,-2.2,0]],{c:COL.ink,w:2.2});
   vz(3.3,0,-1.7,.3,5,{c:COL.red,w:3});vz(5.6,0,-1.7,.3,5,{c:COL.teal,w:3});
   B.X([1,-.85,0],[.3,.9,.3],{f:COL.gold});B.T([1,-.85,0],'12 V',{b:1,sz:13,c:COL.ink});
   B.T([2.75,-.85,0],'6 Ω',{b:1,sz:17,c:COL.red,a:'right'});B.T([6.0,-.85,0],'3 Ω',{b:1,sz:17,c:COL.teal,a:'left'});
   B.T([3.3,1.15,0],'same 12 V across both',{sz:15,c:COL.gray});
   B.T([3.3,1.85,0],'parallel',{b:1,sz:19,c:COL.teal});
   B.T([3.3,-2.7,0],'I = 2 A + 4 A = 6 A',{sz:15,c:COL.gray});
   B.T([3.3,-3.25,0],'R = 6·3/(6+3) = 2 Ω',{b:1,sz:19});
   B.T([3.3,-3.85,0],'I = 12/2 = 6 A,  I ∝ 1/R',{b:1,sz:17,c:COL.red});
   B.dyn((t,b)=>{
    const u=(t*.2)%1*18,pts=[[-6,-2.2,0],[-6,.5,0],[-1.6,.5,0],[-1.6,-2.2,0]],L=[2.7,4.4,2.7,4.4];let d=u;
    for(let k=0;k<4;k++){if(d<=L[k]){const a=pts[k],c=pts[(k+1)%4],w=d/L[k];b.D([a[0]+(c[0]-a[0])*w,a[1]+(c[1]-a[1])*w,0],.11,{f:COL.gold});break}d-=L[k]}
    b.D([3.3,0-((t*.3)%1)*1.7,0],.11,{f:COL.gold});
    for(let k=0;k<2;k++)b.D([5.6,0-((t*.6+k*.5)%1)*1.7,0],.11,{f:COL.gold})});
  }},
 {tp:3,t:'Voltage and current sources; source transformation',
  d:'An ideal voltage source keeps its voltage fixed whatever the current; an ideal current source keeps its current fixed whatever the voltage. A real source has an internal resistance: a voltage source Vs in series with R, or a current source Is in parallel with the same R. The two are equivalent when Is = Vs/R, so 12 V with 4 Ω becomes 3 A with 4 Ω in parallel. Never try it on an ideal source.',
  draw(B,i){
   B.T([.5,2.2,0],'SOURCE TRANSFORMATION',{b:1,sz:23});
   const vz=(x,y0,y1,amp,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-amp:amp),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,o)};
   B.L([[-5.2,-.2,0],[-5.2,.45,0],[-4.4,.45,0]],{c:COL.ink,w:2.2});B.L([[-5.2,-1.3,0],[-5.2,-1.95,0],[-1.8,-1.95,0],[-1.8,-1.6,0]],{c:COL.ink,w:2.2});
   B.L([[-2.6,.45,0],[-1.8,.45,0],[-1.8,.1,0]],{c:COL.ink,w:2.2});
   B.C([-5.2,-.75,0],.55,{n:'z',c:COL.ink,w:2.4});B.T([-5.2,-.5,0],'+',{b:1,sz:14});B.T([-5.2,-1.0,0],'−',{b:1,sz:14});
   zig(B,-4.4,-2.6,.45,0,6,.35,{c:COL.gold,w:3});
   B.T([-5.2,-2.5,0],'Vs = 12 V',{b:1,sz:16,c:COL.blue});
   B.T([-3.5,1.05,0],'R = 4 Ω',{b:1,sz:16,c:COL.gold});
   B.T([-1.4,.7,0],'a',{b:1,sz:17});B.T([-1.4,-2.2,0],'b',{b:1,sz:17});
   B.L([[1.4,-.2,0],[1.4,.45,0],[5.0,.45,0],[5.0,.1,0]],{c:COL.ink,w:2.2});B.L([[1.4,-1.3,0],[1.4,-1.95,0],[5.0,-1.95,0],[5.0,-1.6,0]],{c:COL.ink,w:2.2});
   B.L([[3.6,.45,0],[3.6,0,0]],{c:COL.ink,w:2.2});B.L([[3.6,-1.5,0],[3.6,-1.95,0]],{c:COL.ink,w:2.2});vz(3.6,0,-1.5,.3,5,{c:COL.gold,w:3});
   B.C([1.4,-.75,0],.55,{n:'z',c:COL.ink,w:2.4});B.A([1.4,-1.05,0],[1.4,-.45,0],{c:COL.ink,w:2.2});
   B.T([2.75,-.75,0],'Is = 3 A',{b:1,sz:16,c:COL.green});
   B.T([4.1,-.75,0],'R = 4 Ω',{b:1,sz:16,c:COL.gold,a:'left'});
   B.T([5.4,.7,0],'a',{b:1,sz:17});B.T([5.4,-2.2,0],'b',{b:1,sz:17});
   B.A([-1.3,-.5,0],[.8,-.5,0],{c:COL.red,w:3});B.A([.8,-1.2,0],[-1.3,-1.2,0],{c:COL.teal,w:2.6});
   B.T([-.25,-.05,0],'Is = Vs/R',{b:1,sz:17,c:COL.red});B.T([-.25,-1.7,0],'Vs = Is·R',{sz:14,c:COL.teal});
   B.T([0,-3.3,0],'same R: series ↔ parallel',{b:1,sz:18});
   B.T([0,-3.85,0],'same V and I at the terminals a, b',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const u=.5-.5*cos(t*1.4);b.D([-1.3+2.1*u,-.5,0],.13,{f:COL.red});b.D([.8-2.1*u,-1.2,0],.13,{f:COL.teal})});
  }},
 {tp:4,t:'Mesh analysis with numbers: I₁ = 3.6 A, I₂ = 2.4 A',
  d:'Two windows, two circulating currents: I₁ clockwise in the left mesh and I₂ in the right. Write KVL in each mesh, remembering that the shared resistor carries I₁ − I₂: −12 + 2I₁ + 4(I₁ − I₂) = 0 and 4(I₂ − I₁) + 2I₂ = 0. Solving gives I₁ = 3.6 A and I₂ = 2.4 A, so the middle 4 Ω carries 1.2 A downwards. Check: 2×3.6 + 4×1.2 = 12 V.',
  draw(B,i){
   const vz=(x,y0,y1,amp,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-amp:amp),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,o)};
   const cw=(cx,cy,r,c)=>{const f=a=>[cx+r*cos(a),cy+r*sin(a),0];B.F(f,4.6,1.0,{c,w:2.6,seg:30});B.A(f(1.25),f(.95),{c,w:2.6})};
   B.L([[-4.2,0,0],[-4.2,.9,0],[4.2,.9,0],[4.2,-1.8,0],[-4.2,-1.8,0],[-4.2,-.9,0]],{c:COL.ink,w:2.6});
   B.X([-4.2,-.45,0],[.35,.9,.35],{f:COL.gold});B.T([-4.2,-.2,0],'+',{b:1,sz:13});B.T([-4.2,-.7,0],'−',{b:1,sz:13});
   B.T([-4.85,-.45,0],'12 V',{b:1,sz:16,a:'right'});
   B.L([[0,.9,0],[0,.5,0]],{c:COL.ink,w:2.6});B.L([[0,-1.4,0],[0,-1.8,0]],{c:COL.ink,w:2.6});vz(0,.5,-1.4,.3,5,{c:COL.red,w:3});
   B.L([[-3.2,.9,0],[-1.6,.9,0]],{c:COL.paper,w:9});zig(B,-3.2,-1.6,.9,0,6,.35,{c:COL.teal,w:3});
   B.L([[1.6,.9,0],[3.2,.9,0]],{c:COL.paper,w:9});zig(B,1.6,3.2,.9,0,6,.35,{c:COL.teal,w:3});
   B.T([-2.4,1.5,0],'R₁ = 2 Ω',{b:1,sz:15,c:COL.teal});B.T([2.4,1.5,0],'R₂ = 2 Ω',{b:1,sz:15,c:COL.teal});
   B.T([.5,-2.2,0],'R₃ = 4 Ω',{b:1,sz:15,c:COL.red,a:'left'});
   cw(-2.1,-.45,.6,COL.blue);cw(2.1,-.45,.6,COL.green);
   B.T([-2.1,-.45,0],'I₁',{b:1,sz:20,c:COL.blue});B.T([2.1,-.45,0],'I₂',{b:1,sz:20,c:COL.green});
   B.T([-2.1,-1.35,0],'I₁ = 3.6 A',{b:1,sz:14,c:COL.blue});B.T([2.1,-1.35,0],'I₂ = 2.4 A',{b:1,sz:14,c:COL.green});
   B.T([-2.6,-3.0,0],'−12 + 2I₁ + 4(I₁ − I₂) = 0',{sz:15,c:COL.blue});B.T([2.9,-3.0,0],'4(I₂ − I₁) + 2I₂ = 0',{sz:15,c:COL.green});
   B.T([0,-3.6,0],'shared 4 Ω carries I₁ − I₂ = 1.2 A down',{b:1,sz:16,c:COL.red});
   B.dyn((t,b)=>{const per=(pts,s)=>{const L=[];let tot=0;for(let k=0;k<pts.length;k++){const a=pts[k],c=pts[(k+1)%pts.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]);L.push(l);tot+=l}let d=(s%1+1)%1*tot;for(let k=0;k<pts.length;k++){if(d<=L[k]){const a=pts[k],c=pts[(k+1)%pts.length],u=d/L[k];return[a[0]+(c[0]-a[0])*u,a[1]+(c[1]-a[1])*u,0]}d-=L[k]}return[pts[0][0],pts[0][1],0]};
    b.D(per([[-4.2,-1.8,0],[-4.2,.9,0],[0,.9,0],[0,-1.8,0]],t*.3),.12,{f:COL.blue});
    b.D(per([[0,-1.8,0],[0,.9,0],[4.2,.9,0],[4.2,-1.8,0]],t*.2),.12,{f:COL.green})});
  }},
 {tp:5,t:'Nodal analysis with numbers: V₁ = 10 V, V₂ = 8 V',
  d:'Nodal analysis takes the bottom rail as 0 V (the reference) and labels the other node voltages V₁ and V₂. At each node write KCL with every current written as V/R: node 1 gives V₁/2 + (V₁ − V₂)/2 = 6 and node 2 gives V₂/2 + (V₂ − V₁)/2 = 3. Solving, V₁ = 10 V and V₂ = 8 V, so the shared 2 Ω carries (10 − 8)/2 = 1 A from node 1 to node 2.',
  draw(B,i){
   const vz=(x,y0,y1,amp,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-amp:amp),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,o)};
   const src=(x,c)=>{B.C([x,-.45,0],.5,{n:'z',c:COL.ink,w:2.4});B.A([x,-.72,0],[x,-.15,0],{c,w:2.4})};
   B.L([[-4.2,-1.8,0],[4.2,-1.8,0]],{c:COL.ink,w:2.6});
   B.L([[-4.2,.9,0],[-1.3,.9,0]],{c:COL.ink,w:2.6});B.L([[1.3,.9,0],[4.2,.9,0]],{c:COL.ink,w:2.6});
   B.L([[-4.2,-1.8,0],[-4.2,-.95,0]],{c:COL.ink,w:2.6});B.L([[-4.2,.05,0],[-4.2,.9,0]],{c:COL.ink,w:2.6});src(-4.2,COL.blue);
   B.L([[4.2,-1.8,0],[4.2,-.95,0]],{c:COL.ink,w:2.6});B.L([[4.2,.05,0],[4.2,.9,0]],{c:COL.ink,w:2.6});src(4.2,COL.green);
   B.L([[-2.1,.9,0],[-2.1,.5,0]],{c:COL.ink,w:2.6});B.L([[-2.1,-1.4,0],[-2.1,-1.8,0]],{c:COL.ink,w:2.6});vz(-2.1,.5,-1.4,.3,5,{c:COL.teal,w:3});
   B.L([[2.1,.9,0],[2.1,.5,0]],{c:COL.ink,w:2.6});B.L([[2.1,-1.4,0],[2.1,-1.8,0]],{c:COL.ink,w:2.6});vz(2.1,.5,-1.4,.3,5,{c:COL.teal,w:3});
   zig(B,-1.3,1.3,.9,0,7,.3,{c:COL.gold,w:3});
   B.D([-2.1,.9,0],.15,{f:COL.red});B.D([2.1,.9,0],.15,{f:COL.red});
   B.L([[0,-1.8,0],[0,-2.0,0]],{c:COL.ink,w:2});B.L([[-.3,-2.0,0],[.3,-2.0,0]],{c:COL.ink,w:2.2});B.L([[-.2,-2.2,0],[.2,-2.2,0]],{c:COL.ink,w:2.2});B.L([[-.1,-2.4,0],[.1,-2.4,0]],{c:COL.ink,w:2.2});
   B.T([.45,-2.2,0],'0 V',{sz:13,c:COL.gray,a:'left'});
   B.T([-5.0,-.45,0],'6 A',{b:1,sz:16,c:COL.blue,a:'right'});B.T([5.0,-.45,0],'3 A',{b:1,sz:16,c:COL.green,a:'left'});
   B.T([-2.1,1.5,0],'V₁ = 10 V',{b:1,sz:17,c:COL.red});B.T([2.1,1.5,0],'V₂ = 8 V',{b:1,sz:17,c:COL.red});
   B.T([0,1.5,0],'R₂ = 2 Ω',{sz:15,c:COL.gold});
   B.T([-3.25,-.45,0],'R₁ = 2 Ω',{sz:14,c:COL.teal});B.T([3.25,-.45,0],'R₃ = 2 Ω',{sz:14,c:COL.teal});
   B.T([0,-3.1,0],'node 1: V₁/2 + (V₁ − V₂)/2 = 6',{b:1,sz:17,c:COL.blue});
   B.T([0,-3.7,0],'node 2: V₂/2 + (V₂ − V₁)/2 = 3',{b:1,sz:17,c:COL.green});
   B.dyn((t,b)=>{
    b.D([-4.2,-1.8+(t*.6)%1*2.7,0],.11,{f:COL.blue});b.D([4.2,-1.8+(t*.3)%1*2.7,0],.11,{f:COL.green});
    b.D([-2.1,.9-(t*.2)%1*2.7,0],.11,{f:COL.teal});b.D([2.1,.9-(t*.15)%1*2.7,0],.11,{f:COL.teal});
    b.D([-1.3+(t*.1)%1*2.6,.9,0],.11,{f:COL.gold})});
  }},
 {tp:5,t:'Supernode and supermesh: a source between two nodes',
  d:'A voltage source between two non-reference nodes has no resistance, so Ohm’s law cannot give its current. Merge the two nodes into a supernode: write one KCL for the pair and add the constraint V₁ − V₂ = Vs. A current source shared by two meshes is the mirror case, a supermesh: write one KVL around both meshes and add I₁ − I₂ = Is. Each way you get two unknowns and two equations.',
  draw(B,i){
   const vz=(x,y0,y1,amp,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-amp:amp),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,o)};
   B.L([[-5.8,-1.8,0],[-1.8,-1.8,0]],{c:COL.ink,w:2.2});
   B.L([[-5.8,-1.8,0],[-5.8,-1.05,0]],{c:COL.ink,w:2.2});B.L([[-5.8,-.15,0],[-5.8,.6,0],[-4.8,.6,0]],{c:COL.ink,w:2.2});
   B.C([-5.8,-.6,0],.45,{n:'z',c:COL.ink,w:2.2});B.A([-5.8,-.85,0],[-5.8,-.35,0],{c:COL.blue,w:2.2});
   B.L([[-4.8,.6,0],[-4.1,.6,0]],{c:COL.ink,w:2.2});B.L([[-3.5,.6,0],[-1.8,.6,0],[-1.8,.2,0]],{c:COL.ink,w:2.2});
   B.X([-3.8,.6,0],[.6,.5,.3],{f:COL.gold});B.T([-3.8,.6,0],'Vs',{b:1,sz:13});
   B.L([[-4.8,.6,0],[-4.8,.2,0]],{c:COL.ink,w:2.2});vz(-4.8,.2,-1.4,.25,5,{c:COL.teal,w:2.8});B.L([[-4.8,-1.4,0],[-4.8,-1.8,0]],{c:COL.ink,w:2.2});
   vz(-1.8,.2,-1.4,.25,5,{c:COL.teal,w:2.8});B.L([[-1.8,-1.4,0],[-1.8,-1.8,0]],{c:COL.ink,w:2.2});
   B.D([-4.8,.6,0],.13,{f:COL.red});B.D([-1.8,.6,0],.13,{f:COL.red});
   B.L([[-5.3,1.1,0],[-1.3,1.1,0],[-1.3,.1,0],[-5.3,.1,0],[-5.3,1.1,0]],{c:COL.gold,d:[6,4],w:2});
   B.T([-6.45,-.6,0],'Is',{b:1,sz:15,c:COL.blue,a:'right'});
   B.T([-4.8,1.55,0],'V₁',{b:1,sz:16,c:COL.red});B.T([-1.8,1.55,0],'V₂',{b:1,sz:16,c:COL.red});
   B.T([-3.3,2.1,0],'supernode',{b:1,sz:18,c:COL.gold});
   B.T([-3.8,-2.6,0],'one KCL: Is = V₁/R₁ + V₂/R₂',{sz:15,c:COL.ink});
   B.T([-3.8,-3.2,0],'constraint: V₁ − V₂ = Vs',{b:1,sz:16,c:COL.red});
   B.L([[1.4,0,0],[1.4,.6,0],[1.9,.6,0]],{c:COL.ink,w:2.2});B.L([[2.9,.6,0],[3.9,.6,0]],{c:COL.ink,w:2.2});B.L([[4.9,.6,0],[5.6,.6,0],[5.6,-1.8,0],[1.4,-1.8,0],[1.4,-1.0,0]],{c:COL.ink,w:2.2});
   B.X([1.4,-.5,0],[.3,.9,.3],{f:COL.gold});
   zig(B,1.9,2.9,.6,0,4,.3,{c:COL.teal,w:2.8});zig(B,3.9,4.9,.6,0,4,.3,{c:COL.teal,w:2.8});
   B.L([[3.4,.6,0],[3.4,-.15,0]],{c:COL.ink,w:2.2});B.L([[3.4,-1.05,0],[3.4,-1.8,0]],{c:COL.ink,w:2.2});
   B.C([3.4,-.6,0],.45,{n:'z',c:COL.ink,w:2.2});B.A([3.4,-.85,0],[3.4,-.35,0],{c:COL.green,w:2.2});
   B.T([3.95,-.6,0],'Is',{b:1,sz:15,c:COL.green,a:'left'});
   B.L([[1.1,-2.1,0],[5.9,-2.1,0],[5.9,.9,0],[1.1,.9,0],[1.1,-2.1,0]],{c:COL.gold,d:[6,4],w:2});
   B.T([3.4,1.6,0],'supermesh',{b:1,sz:18,c:COL.gold});
   B.T([3.4,-2.6,0],'one KVL round both meshes',{sz:15,c:COL.ink});
   B.T([3.4,-3.2,0],'constraint: I₁ − I₂ = Is',{b:1,sz:16,c:COL.red});
   B.dyn((t,b)=>{
    const per=(pts,s)=>{const L=[];let tot=0;for(let k=0;k<pts.length;k++){const a=pts[k],c=pts[(k+1)%pts.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]);L.push(l);tot+=l}let d=(s%1+1)%1*tot;for(let k=0;k<pts.length;k++){if(d<=L[k]){const a=pts[k],c=pts[(k+1)%pts.length],u=d/L[k];return[a[0]+(c[0]-a[0])*u,a[1]+(c[1]-a[1])*u,0]}d-=L[k]}return[pts[0][0],pts[0][1],0]};
    b.D(per([[-5.3,.1,0],[-5.3,1.1,0],[-1.3,1.1,0],[-1.3,.1,0]],t*.25),.12,{f:COL.red});
    b.D(per([[1.1,-2.1,0],[1.1,.9,0],[5.9,.9,0],[5.9,-2.1,0]],t*.15),.12,{f:COL.red})});
  }},
 {tp:6,t:'Voltage divider: own resistor on top',
  d:'Two resistors in series across V share the same current, so each voltage is proportional to its own resistance: V₁ = V·R₁/(R₁ + R₂). With 12 V across 4 Ω and 2 Ω, V₁ = 12×4/6 = 8 V and V₂ = 12×2/6 = 4 V, and the two add up to 12 V. Watch the trap: connect a load across one resistor and the parallel combination changes the ratio.',
  draw(B,i){
   B.T([0,2.2,0],'VOLTAGE DIVIDER',{b:1,sz:23});
   const vz=(x,y0,y1,amp,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-amp:amp),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,o)};
   B.L([[-4.4,-.65,0],[-4.4,.8,0],[.4,.8,0]],{c:COL.ink,w:2.2});B.L([[-4.4,-1.55,0],[-4.4,-3.0,0],[.4,-3.0,0]],{c:COL.ink,w:2.2});
   B.X([-4.4,-1.1,0],[.35,.9,.35],{f:COL.gold});B.T([-4.4,-.85,0],'+',{b:1,sz:13});B.T([-4.4,-1.35,0],'−',{b:1,sz:13});
   B.T([-4.4,-1.95,0],'12 V',{b:1,sz:15});
   vz(.4,.8,-.4,.3,5,{c:COL.red,w:3});B.L([[.4,-.4,0],[.4,-1.6,0]],{c:COL.ink,w:2.2});vz(.4,-1.6,-3.0,.3,5,{c:COL.teal,w:3});
   B.D([.4,-1.1,0],.15,{f:COL.gold});
   B.T([.9,-.4,0],'R₁ = 4 Ω',{b:1,sz:16,c:COL.red,a:'left'});B.T([.9,-2.3,0],'R₂ = 2 Ω',{b:1,sz:16,c:COL.teal,a:'left'});
   B.A([3.2,-1.1,0],[3.2,.8,0],{c:COL.red,w:3});B.T([3.6,-.15,0],'V₁ = 8 V',{b:1,sz:18,c:COL.red,a:'left'});
   B.A([3.2,-3.0,0],[3.2,-1.1,0],{c:COL.teal,w:3});B.T([3.6,-2.05,0],'V₂ = 4 V',{b:1,sz:18,c:COL.teal,a:'left'});
   B.T([-1.6,-.4,0],'V₁ = V·R₁/(R₁ + R₂)',{b:1,sz:17});
   B.T([-1.6,-1.1,0],'V₁ = 12×4/6 = 8 V',{b:1,sz:15,c:COL.red});
   B.T([-1.6,-1.8,0],'V₂ = 12×2/6 = 4 V',{b:1,sz:15,c:COL.teal});
   B.T([-1.6,-2.5,0],'bigger R → bigger share',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=(t*.19)%1*18.6,pts=[[-4.4,-3.0,0],[-4.4,.8,0],[.4,.8,0],[.4,-3.0,0]],L=[3.8,4.8,3.8,4.8];let d=u;
    for(let k=0;k<4;k++){if(d<=L[k]){const a=pts[k],c=pts[(k+1)%4],w=d/L[k];b.D([a[0]+(c[0]-a[0])*w,a[1]+(c[1]-a[1])*w,0],.11,{f:COL.gold});break}d-=L[k]}});
  }},
 {tp:6,t:'Current divider: the other resistor on top',
  d:'Two resistors in parallel have the same voltage across them, so the current divides in inverse proportion to resistance: I₁ = I·R₂/(R₁ + R₂) — the other resistor on top. With 9 A entering 6 Ω and 3 Ω in parallel, the 6 Ω branch carries 9×3/9 = 3 A and the 3 Ω branch 9×6/9 = 6 A: the smaller resistance takes more current. Check that the two add up to 9 A.',
  draw(B,i){
   B.T([0,2.2,0],'CURRENT DIVIDER',{b:1,sz:23});
   const vz=(x,y0,y1,amp,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-amp:amp),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,o)};
   B.L([[-4.2,-2.5,0],[-4.2,-1.6,0]],{c:COL.ink,w:2.6});B.L([[-4.2,-.6,0],[-4.2,.3,0]],{c:COL.ink,w:2.6});
   B.C([-4.2,-1.1,0],.5,{n:'z',c:COL.ink,w:2.4});B.A([-4.2,-1.37,0],[-4.2,-.8,0],{c:COL.blue,w:2.4});
   B.L([[-4.2,.3,0],[3.6,.3,0]],{c:COL.ink,w:2.6});B.L([[-4.2,-2.5,0],[3.6,-2.5,0]],{c:COL.ink,w:2.6});
   B.L([[-.4,.3,0],[-.4,-.4,0]],{c:COL.ink,w:2.6});B.L([[-.4,-2.0,0],[-.4,-2.5,0]],{c:COL.ink,w:2.6});vz(-.4,-.4,-2.0,.3,6,{c:COL.red,w:3});
   B.L([[3.6,.3,0],[3.6,-.4,0]],{c:COL.ink,w:2.6});B.L([[3.6,-2.0,0],[3.6,-2.5,0]],{c:COL.ink,w:2.6});vz(3.6,-.4,-2.0,.3,6,{c:COL.teal,w:3});
   B.A([-.4,.25,0],[-.4,-.15,0],{c:COL.gold,w:3});B.A([3.6,.25,0],[3.6,-.15,0],{c:COL.gold,w:3});
   B.T([-5.0,-1.1,0],'9 A',{b:1,sz:16,c:COL.blue,a:'right'});
   B.T([-.95,-1.1,0],'6 Ω',{b:1,sz:16,c:COL.red,a:'right'});B.T([4.1,-1.1,0],'3 Ω',{b:1,sz:16,c:COL.teal,a:'left'});
   B.T([.1,-.5,0],'I₆ = 3 A',{b:1,sz:14,c:COL.gold,a:'left'});B.T([4.1,-.5,0],'I₃ = 6 A',{b:1,sz:14,c:COL.gold,a:'left'});
   B.T([-1.6,-3.3,0],'I₆ = 9 × 3/(6 + 3) = 3 A',{b:1,sz:17,c:COL.red});
   B.T([3.6,-3.3,0],'smaller R → more current',{sz:15,c:COL.gray});
   B.T([0,-3.9,0],'I₃ = 9 × 6/(6 + 3) = 6 A   ✓  3 + 6 = 9 A',{b:1,sz:17,c:COL.teal});
   B.dyn((t,b)=>{
    b.D([-4.2,-2.5+(t*.45)%1*2.8,0],.11,{f:COL.blue});
    b.D([-.4,.3-(t*.15)%1*2.8,0],.11,{f:COL.gold});
    for(let k=0;k<2;k++)b.D([3.6,.3-((t*.3+k*.5)%1)*2.8,0],.11,{f:COL.gold})});
  }},
 {tp:7,t:'Star–delta transformation with numbers',
  d:'To turn a delta into a star, each star resistor equals the product of the two delta resistors touching its terminal divided by the sum of all three. With R_AB = 12 Ω and R_BC = R_CA = 6 Ω the sum is 24 Ω, so R_A = 12×6/24 = 3 Ω, R_B = 6×12/24 = 3 Ω and R_C = 6×6/24 = 1.5 Ω. For three equal resistors the result is simply R_Δ = 3R_Y. Use the swap on a bridge network.',
  draw(B,i){
   const A=[-4.6,1.2,0],Bp=[-3.6,-1.2,0],C=[-5.6,-1.2,0];
   B.L([A,Bp],{c:COL.gold,w:3.4});B.L([Bp,C],{c:COL.teal,w:3.2});B.L([C,A],{c:COL.teal,w:3.2});
   [A,Bp,C].forEach(p=>B.D([p[0],p[1],0],.12,{f:COL.ink}));
   B.T([-4.6,1.65,0],'A',{b:1,sz:18});B.T([-3.15,-1.45,0],'B',{b:1,sz:18});B.T([-6.05,-1.45,0],'C',{b:1,sz:18});
   B.T([-2.85,0,0],'12 Ω',{b:1,sz:15,c:COL.gold,a:'left'});B.T([-4.6,-1.75,0],'6 Ω',{sz:15,c:COL.teal});B.T([-5.85,0,0],'6 Ω',{sz:15,c:COL.teal,a:'right'});
   const N=[2.4,-.6,0],A2=[2.4,1.2,0],B2=[3.8,-1.2,0],C2=[1.0,-1.2,0];
   B.L([N,A2],{c:COL.red,w:3.2});B.L([N,B2],{c:COL.red,w:3.2});B.L([N,C2],{c:COL.red,w:3.2});
   B.D([N[0],N[1],0],.12,{f:COL.ink});[A2,B2,C2].forEach(p=>B.D([p[0],p[1],0],.12,{f:COL.ink}));
   B.T([2.4,1.65,0],'A',{b:1,sz:18});B.T([4.25,-1.45,0],'B',{b:1,sz:18});B.T([.55,-1.45,0],'C',{b:1,sz:18});
   B.T([2.85,.3,0],'3 Ω',{b:1,sz:15,c:COL.red,a:'left'});B.T([3.45,-.9,0],'3 Ω',{b:1,sz:15,c:COL.red});B.T([1.35,-.9,0],'1.5 Ω',{b:1,sz:15,c:COL.red,a:'right'});
   B.A([-2.0,-.6,0],[.1,-.6,0],{c:COL.red,w:3.2});B.T([-.95,-.1,0],'Δ → Y',{b:1,sz:18,c:COL.red});
   B.T([0,-2.5,0],'R_A = 12×6/24 = 3 Ω,   R_B = 6×12/24 = 3 Ω',{b:1,sz:17});
   B.T([0,-3.1,0],'R_C = 6×6/24 = 1.5 Ω    (sum of Δ = 24 Ω)',{b:1,sz:17,c:COL.red});
   B.T([0,-3.7,0],'balanced: R_Δ = 3 R_Y   (6 Ω each → 2 Ω each)',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const u=.5-.5*cos(t*1.3);b.D([-2.0+2.1*u,-.6,0],.13,{f:COL.gold})});
  }}
];
PACK['beee:1']=[
 {tp:0,t:'Common signals: sine, square, triangle, sawtooth',
  d:'Alternating quantities come in many shapes: the sine wave of an alternator, the square wave of digital logic, and the triangle and sawtooth waves of timing and sweep circuits. Every one is described by its peak value Vm, the peak-to-peak value 2Vm, the period T and the frequency f = 1/T in hertz. A steady DC voltage is a straight line. The sine is made of a single frequency, which is why AC analysis starts with it.',
  draw(B,i){
   B.T([0,2.2,0],'COMMON WAVEFORMS',{b:1,sz:23});
   const cs=[[-3.1,.5,0],[3.1,.5,1],[-3.1,-2.3,2],[3.1,-2.3,3]],k=PI/1.4,amp=.65,cl=[COL.red,COL.teal,COL.gold,COL.blue];
   const wv=(x,c)=>{const u=x-c[0];let y;if(c[2]===0)y=amp*sin(k*u);else if(c[2]===1)y=amp*(sin(k*u)>=0?1:-1);else if(c[2]===2)y=amp*(2/PI)*Math.asin(sin(k*u));else{let r=(k*u)/(2*PI)%1;if(r<0)r+=1;y=amp*(2*r-1)}return[x,c[1]+y,0]};
   cs.forEach(c=>{B.L([[c[0]-2.8,c[1],0],[c[0]+2.8,c[1],0]],{c:COL.gray,w:1.2});B.F(x=>wv(x,c),c[0]-2.8,c[0]+2.8,{c:cl[c[2]],w:2.6,seg:120})});
   B.T([-3.1,-.55,0],'sine',{b:1,sz:17,c:COL.red});B.T([3.1,-.55,0],'square',{b:1,sz:17,c:COL.teal});B.T([-3.1,-3.35,0],'triangle',{b:1,sz:17,c:COL.gold});B.T([3.1,-3.35,0],'sawtooth',{b:1,sz:17,c:COL.blue});
   B.A([-2.4,.5,0],[-2.4,1.15,0],{c:COL.ink,w:1.5});B.A([-2.4,1.15,0],[-2.4,.5,0],{c:COL.ink,w:1.5});
   B.T([-2.7,1.35,0],'Vm',{b:1,sz:14,a:'right'});
   B.A([-5.2,1.8,0],[-2.4,1.8,0],{c:COL.gray,w:1.4});B.A([-2.4,1.8,0],[-5.2,1.8,0],{c:COL.gray,w:1.4});B.T([-3.8,1.45,0],'T = 1/f',{b:1,sz:14,c:COL.gray});
   B.T([0,-3.95,0],'f = 1/T,   peak-to-peak value = 2 Vm',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{cs.forEach(c=>{const x=c[0]-2.8+5.6*((t*.22+c[2]*.25)%1);b.L([[x,c[1]-.85,0],[x,c[1]+.85,0]],{c:COL.ink,d:[4,4],w:1.1});b.D(wv(x,c),.12,{f:COL.gold})})});
  }},
 {tp:1,t:'Instantaneous, peak, average and RMS values',
  d:'For v = Vm sin ωt the instantaneous value changes from moment to moment: at ωt = 30° it is 325 sin 30° = 162.5 V. The peak Vm is the largest value, 325 V for the 230 V mains. The average over a full cycle is zero (the halves cancel); over a half cycle it is 0.637Vm = 207 V. The RMS value is the steady DC voltage that heats a resistor equally: 230 V. Meters read RMS; insulation must survive the peak.',
  draw(B,i){
   const oy=-1.2,amp=1.5,k=PI/3;
   B.L([[-6.2,oy,0],[1.6,oy,0]],{c:COL.gray,w:1.2});
   B.F(x=>[x,oy+amp*sin(k*(x+6)),0],-6,1.4,{c:COL.red,w:2.8,seg:140});
   B.T([-2.4,.75,0],'v = 325 sin ωt  (volts)',{b:1,sz:17,c:COL.red});
   B.T([-4.6,-1.3,0],'at ωt = 30°: v = 162.5 V',{sz:15,c:COL.ink});
   B.T([-4.6,-1.95,0],'full-cycle average = 0',{sz:15,c:COL.gray});
   B.D([-5.5,-.45,0],.14,{f:COL.gold});B.L([[-5.5,oy,0],[-5.5,-.45,0]],{c:COL.gold,d:[4,4],w:1.4});
   const x0=2.6,base=-2.7;
   B.L([[1.8,base,0],[6.2,base,0]],{c:COL.gray,w:1.2});
   B.X([x0,base+.75,0],[.9,1.5,.3],{f:COL.red,a:.5});B.X([x0+1.5,base+.53,0],[.9,1.06,.3],{f:COL.teal,a:.5});B.X([x0+3.0,base+.478,0],[.9,.956,.3],{f:COL.gold,a:.5});
   B.T([x0,base+1.9,0],'325 V',{b:1,sz:15,c:COL.red});B.T([x0+1.5,base+1.45,0],'230 V',{b:1,sz:15,c:COL.teal});B.T([x0+3.0,base+1.35,0],'207 V',{b:1,sz:15,c:COL.gold});
   B.T([x0,base-.45,0],'peak Vm',{sz:14,c:COL.ink});B.T([x0+1.5,base-.45,0],'RMS',{sz:14,c:COL.ink});B.T([x0+3.0,base-.45,0],'average',{sz:14,c:COL.ink});
   B.dyn((t,b)=>{const x=-6+7.4*((t*.2)%1),y=oy+amp*sin(k*(x+6));b.L([[x,oy,0],[x,y,0]],{c:COL.gold,d:[4,4],w:1.2});b.D([x,y,0],.14,{f:COL.gold})});
  }},
 {tp:1,t:'RMS from first principles: square, mean, root',
  d:'RMS stands for root mean square, and the name is the recipe. Square the voltage: v² = Vm² sin²ωt is always positive and wiggles at twice the frequency (lower wave). Its average over a cycle is Vm²/2, the dashed line. Take the square root: Vrms = Vm/√2 = 0.707Vm. That is why the 230 V mains reaches 230 × √2 = 325 V at its peak.',
  draw(B,i){
   B.T([0,2.2,0],'RMS: ROOT OF THE MEAN OF v²',{b:1,sz:23});
   const k=PI/3;
   B.L([[-6.2,.4,0],[4.2,.4,0]],{c:COL.gray,w:1.2});B.L([[-6.2,-3.0,0],[4.2,-3.0,0]],{c:COL.gray,w:1.2});
   B.F(x=>[x,.4+.8*sin(k*x),0],-6,4,{c:COL.teal,w:2.6,seg:160});
   B.F(x=>[x,-3.0+1.5*pow(sin(k*x),2),0],-6,4,{c:COL.red,w:2.6,seg:160});
   B.L([[-6.2,-2.25,0],[4.2,-2.25,0]],{c:COL.gold,d:[6,4],w:1.8});
   B.T([4.4,1.2,0],'v = Vm sin ωt',{b:1,sz:15,c:COL.teal,a:'left'});
   B.T([4.4,-1.5,0],'v² = Vm² sin²ωt',{b:1,sz:15,c:COL.red,a:'left'});
   B.T([4.4,-2.25,0],'mean = Vm²/2',{b:1,sz:15,c:COL.gold,a:'left'});
   B.T([4.4,-3.0,0],'230 V → Vm = 325 V',{sz:15,c:COL.gray,a:'left'});
   B.T([0,-3.65,0],'Vrms = √(Vm²/2) = Vm/√2 = 0.707 Vm',{b:1,sz:18});
   B.dyn((t,b)=>{const x=-6+10*((t*.18)%1);b.L([[x,-3.3,0],[x,1.5,0]],{c:COL.ink,d:[4,4],w:1.1});
    b.D([x,.4+.8*sin(k*x),0],.13,{f:COL.teal});b.D([x,-3.0+1.5*pow(sin(k*x),2),0],.13,{f:COL.red})});
  }},
 {tp:2,t:'Form factor and peak factor: shape numbers',
  d:'Form factor = RMS/average and peak factor (crest factor) = peak/RMS describe the shape of a wave, so they differ from waveform to waveform. For the sine they are 1.11 and 1.414. A square wave is flat, so all three values coincide and both factors are 1; a triangle wave gives 1.155 and 1.732. A pointed wave has a larger peak factor. Remember that 4.44 in the transformer EMF equation is 4 × 1.11.',
  draw(B,i){
   B.T([0,2.2,0],'FORM FACTOR = RMS ÷ AVERAGE',{b:1,sz:22});B.T([0,1.65,0],'PEAK FACTOR = PEAK ÷ RMS',{b:1,sz:22,c:COL.red});
   const k=2*PI/5,rows=[[.6,0,COL.red,'sine: 1.11 and 1.414'],[-1.1,1,COL.teal,'square: 1 and 1'],[-2.8,2,COL.gold,'triangle: 1.155, 1.732']];
   rows.forEach(r=>{B.L([[-6.2,r[0],0],[2.4,r[0],0]],{c:COL.gray,w:1.2});
    B.F(x=>[x,r[0]+.6*(r[1]===0?sin(k*x):r[1]===1?(sin(k*x)>=0?1:-1):(2/PI)*Math.asin(sin(k*x))),0],-6,2.2,{c:r[2],w:2.6,seg:120});
    B.T([2.7,r[0],0],r[3],{b:1,sz:15,c:r[2],a:'left'})});
   B.T([0,-3.75,0],'4.44 = 4 × 1.11  (transformer EMF equation)',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{rows.forEach((r,j)=>{const x=-6+8.2*((t*.15+j*.3)%1);
    b.D([x,r[0]+.6*(r[1]===0?sin(k*x):r[1]===1?(sin(k*x)>=0?1:-1):(2/PI)*Math.asin(sin(k*x))),0],.13,{f:COL.ink})})});
  }},
 {tp:3,t:'Phasors: rectangular a + jb and polar |V|∠θ',
  d:'A phasor is an arrow whose length is the RMS value and whose angle is the phase. In rectangular form it is a + jb, the horizontal and vertical parts: V = 40 + j30. In polar form it is |V|∠θ: |V| = √(40² + 30²) = 50 and θ = tan⁻¹(30/40) = 36.9°, so V = 50∠36.9° V. Add and subtract in rectangular form; multiply and divide in polar form, where magnitudes multiply and angles add.',
  draw(B,i){
   B.T([0,2.2,0],'POLAR AND RECTANGULAR FORM',{b:1,sz:22});
   const O=[-2.6,-2.6,0],P=[-.2,-.8,0];
   B.A([-5.6,-2.6,0],[2.0,-2.6,0],{c:COL.gray,w:1.5});B.A([-2.6,-3.6,0],[-2.6,1.3,0],{c:COL.gray,w:1.5});
   B.T([2.2,-2.6,0],'Re',{sz:14,c:COL.gray});B.T([-2.25,1.3,0],'Im',{sz:14,c:COL.gray});
   B.A(O,P,{c:COL.red,w:3.2});
   B.L([[-.2,-2.6,0],[-.2,-.8,0]],{c:COL.gray,d:[5,4],w:1.3});B.L([[-2.6,-.8,0],[-.2,-.8,0]],{c:COL.gray,d:[5,4],w:1.3});
   B.F(a=>[-2.6+.8*cos(a),-2.6+.8*sin(a),0],0,.644,{c:COL.ink,w:1.6});
   B.T([-1.4,-2.95,0],'a = 40',{sz:15,c:COL.teal});B.T([.05,-1.9,0],'b = 30',{sz:15,c:COL.teal,a:'left'});
   B.T([-1.7,-1.35,0],'|V| = 50',{b:1,sz:16,c:COL.red});B.T([-1.55,-2.3,0],'θ',{sz:15,c:COL.ink});
   B.T([4.2,1.4,0],'V = 40 + j30  (rectangular)',{b:1,sz:16,c:COL.teal});
   B.T([4.2,.8,0],'V = 50∠36.9°  (polar)',{b:1,sz:16,c:COL.red});
   B.T([4.2,0,0],'|V| = √(a² + b²)',{sz:16});
   B.T([4.2,-.6,0],'θ = tan⁻¹(b/a)',{sz:16});
   B.T([4.2,-1.2,0],'a = |V| cos θ',{sz:16});B.T([4.2,-1.8,0],'b = |V| sin θ',{sz:16});
   B.T([4.2,-2.7,0],'add and subtract: rectangular',{sz:15,c:COL.gray});
   B.T([4.2,-3.3,0],'multiply and divide: polar',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const u=(t*.5)%1;b.D([O[0]+(P[0]-O[0])*u,O[1]+(P[1]-O[1])*u,0],.14,{f:COL.gold})});
  }},
 {tp:3,t:'In phase, lagging, leading: R, L and C',
  d:'The phase difference φ between voltage and current identifies the element. In a resistor the current is in phase with the voltage (φ = 0°); in a pure inductor it lags the voltage by 90°; in a pure capacitor it leads by 90° — ELI the ICE man: in L, E leads I, in C, I leads E. All phasors rotate together at ω, so only the angle between them matters. A series R-L-C circuit has 0° < φ < 90°, lagging when XL > XC.',
  draw(B,i){
   B.T([0,2.2,0],'ELI THE ICE MAN',{b:1,sz:23});
   const xs=[-4.2,0,4.2],cy=-.9;
   xs.forEach(x=>{B.C([x,cy,0],1.3,{n:'z',c:COL.gray,w:1.2})});
   B.T([-4.2,1.1,0],'R: in phase (φ = 0°)',{b:1,sz:16,c:COL.teal});B.T([0,1.1,0],'L: I lags V by 90°',{b:1,sz:16,c:COL.teal});B.T([4.2,1.1,0],'C: I leads V by 90°',{b:1,sz:16,c:COL.teal});
   B.T([0,-3.1,0],'red arrow = V,  teal arrow = I',{sz:15,c:COL.gray});
   B.T([0,-3.7,0],'R-L-C series: 0° < φ < 90°, lagging if XL > XC',{b:1,sz:15,c:COL.red});
   B.dyn((t,b)=>{const a=t*1.1;xs.forEach((x,k)=>{const off=k===0?0:k===1?-PI/2:PI/2;
    b.A([x,cy,0],[x+1.0*cos(a),cy+1.0*sin(a),0],{c:COL.red,w:3});
    b.A([x,cy,0],[x+1.3*cos(a+off),cy+1.3*sin(a+off),0],{c:COL.teal,w:3})})});
  }},
 {tp:4,t:'Impedance of a series R-L-C circuit, with numbers',
  d:'Impedance is the AC version of resistance: Z = R + j(XL − XC), with XL = 2πfL and XC = 1/(2πfC). Here R = 6 Ω, XL = 10 Ω and XC = 2 Ω, so Z = 6 + j8 = 10∠53.1° Ω: the circuit is inductive and the current lags. Across 230 V the current is I = V/Z = 230/10 = 23 A. Because XL rises with frequency and XC falls, the same circuit can be inductive at high frequency and capacitive at low frequency.',
  draw(B,i){
   B.L([[-6.0,-.4,0],[-6.0,.8,0],[-.8,.8,0],[-.8,-2.6,0],[-6.0,-2.6,0],[-6.0,-1.4,0]],{c:COL.ink,w:2.2});
   B.L([[-5.9,.8,0],[-4.5,.8,0]],{c:COL.paper,w:9});B.L([[-4.3,.8,0],[-2.9,.8,0]],{c:COL.paper,w:9});B.L([[-2.5,.8,0],[-2.1,.8,0]],{c:COL.paper,w:9});
   B.C([-6.0,-.9,0],.5,{n:'z',c:COL.ink,w:2.4});B.F(a=>[-6.0+.28*cos(a),-.9+.1*sin(2*a),0],0,2*PI,{c:COL.ink,w:1.8,seg:40});
   B.T([-6.7,-.9,0],'V = 230 V',{b:1,sz:13,a:'right'});
   zig(B,-5.8,-4.6,.8,0,5,.3,{c:COL.red,w:2.8});
   B.F(u=>[-4.2+u/(6*PI)*1.2,.8+.25*sin(u),.25*cos(u)],0,6*PI,{c:COL.teal,w:2.4,seg:120});
   B.L([[-2.4,1.1,0],[-2.4,.5,0]],{c:COL.blue,w:3});B.L([[-2.2,1.1,0],[-2.2,.5,0]],{c:COL.blue,w:3});
   B.T([-5.2,1.4,0],'R = 6 Ω',{b:1,sz:13,c:COL.red});B.T([-3.6,1.4,0],'XL = 10 Ω',{b:1,sz:13,c:COL.teal});B.T([-2.3,1.4,0],'XC = 2 Ω',{b:1,sz:13,c:COL.blue});
   const O=[1.0,-2.2,0],Q=[3.4,1.0,0],Pp=[3.4,-2.2,0];
   B.A(O,Pp,{c:COL.teal,w:3.4});B.A(Pp,Q,{c:COL.gold,w:3.4});B.A(O,Q,{c:COL.red,w:3.4});
   B.F(a=>[1.0+.9*cos(a),-2.2+.9*sin(a),0],0,.927,{c:COL.ink,w:1.5});
   B.T([2.2,-2.65,0],'R = 6 Ω',{b:1,sz:14,c:COL.teal});B.T([3.65,-.8,0],'X = XL − XC = 8 Ω',{b:1,sz:14,c:COL.gold,a:'left'});
   B.T([1.4,-.3,0],'Z = 10 Ω',{b:1,sz:15,c:COL.red});B.T([1.95,-1.85,0],'φ = 53.1°',{sz:13,c:COL.ink});
   B.T([3.65,-1.6,0],'I = 230/10 = 23 A',{b:1,sz:14,c:COL.red,a:'left'});
   B.T([0,-3.6,0],'Z = R + j(XL − XC) = 6 + j8 = 10∠53.1° Ω',{b:1,sz:16});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3,S=[[O,Pp],[Pp,Q],[O,Q]][k];
    b.A(S[0],S[1],{c:[COL.teal,COL.gold,COL.red][k],w:5})});
  }},
 {tp:4,t:'Admittance: Y = 1/Z = G + jB',
  d:'Admittance is the inverse of impedance, Y = 1/Z, measured in siemens. Writing Y = G + jB, the real part G is conductance and the imaginary part B is susceptance. For Z = 6 + j8 Ω: Y = 1/(6 + j8) = (6 − j8)/100 = 0.06 − j0.08 S = 0.1∠−53.1° S; the minus sign of B marks an inductive circuit. Then I = VY: 230 V × 0.1 S = 23 A. Admittances of parallel branches simply add, so parallel AC circuits are easiest in Y.',
  draw(B,i){
   B.T([0,2.2,0],'ADMITTANCE: Y = 1/Z',{b:1,sz:23});
   bx(B,[-3.6,.8,0],[3.8,1.1,.3],'Z = 6 + j8 Ω',COL.blue,{sz:16});
   bx(B,[3.4,.8,0],[4.4,1.1,.3],'Y = 0.06 − j0.08 S',COL.green,{sz:16});
   B.A([-1.5,.8,0],[1.0,.8,0],{c:COL.red,w:3});B.T([-.25,1.4,0],'Y = 1/Z',{b:1,sz:16,c:COL.red});
   const O=[-2.0,-1.0,0],P=[-.08,-1.0,0],Q=[-.08,-3.56,0];
   B.A(O,P,{c:COL.teal,w:3.2});B.A(P,Q,{c:COL.gold,w:3.2});B.A(O,Q,{c:COL.green,w:3.2});
   B.T([-1.0,-.6,0],'G = 0.06 S',{b:1,sz:14,c:COL.teal});B.T([.2,-3.0,0],'B = −0.08 S (inductive)',{b:1,sz:14,c:COL.gold,a:'left'});
   B.T([-2.25,-2.4,0],'Y = 0.1 S',{b:1,sz:14,c:COL.green,a:'right'});B.T([-.85,-1.4,0],'−53.1°',{sz:13,c:COL.ink});
   B.T([4.6,-.9,0],'Y = 1/Z = G + jB  (siemens)',{b:1,sz:15});
   B.T([4.6,-1.6,0],'G = R/(R² + X²)',{sz:15});
   B.T([4.6,-2.3,0],'B = −X/(R² + X²)',{sz:15});
   B.T([4.6,-3.0,0],'I = V·Y = 230 × 0.1 = 23 A',{b:1,sz:15,c:COL.red});
   B.T([4.6,-3.7,0],'parallel branches: admittances add',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=.5-.5*cos(t*1.3);b.D([-1.5+2.5*u,.8,0],.13,{f:COL.gold})});
  }},
 {tp:5,t:'Three-phase systems: three advantages',
  d:'Three phases won out for three reasons. Power is constant: single-phase power pulses to zero twice every cycle, but with three phases the pulses interleave and the total is a flat line, so machines run smoothly. Conductors are saved: three wires carry the same power as six single-phase wires, about half the copper. And three-phase currents produce a rotating magnetic field, which makes induction motors self-starting.',
  draw(B,i){
   B.T([0,2.2,0],'WHY THREE PHASE?',{b:1,sz:23});
   const k=PI/2.5;
   B.L([[-6.2,-2.4,0],[.6,-2.4,0]],{c:COL.gray,w:1.2});
   B.L([[-6.2,-.9,0],[.6,-.9,0]],{c:COL.red,w:3});
   B.T([-2.8,-.4,0],'3-phase total power: constant',{b:1,sz:15,c:COL.red});
   B.T([-2.8,-3.0,0],'1-phase power: pulses to zero twice a cycle',{sz:14,c:COL.gold});
   bx(B,[3.8,.9,0],[4.4,1.0,.3],'constant power',COL.teal,{sz:16});
   bx(B,[3.8,-.6,0],[4.4,1.0,.3],'fewer conductors',COL.gold,{sz:16});
   bx(B,[3.8,-2.1,0],[4.4,1.0,.3],'rotating field',COL.blue,{sz:16});
   B.T([3.8,-3.0,0],'→ self-starting induction motors',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b.F(x=>[x,-2.4+1.0*pow(sin(k*x-t*2),2),0],-6,.4,{c:COL.gold,w:2.6,seg:120})});
  }},
 {tp:6,t:'Phase sequence: R → Y → B',
  d:'Phase sequence is the order in which the three phases reach their peaks: R, then Y, then B, each a third of a cycle later. The three phasors are 120° apart; rotating anticlockwise, they pass a fixed point in the order R-Y-B. The sequence decides which way a three-phase motor turns: swap any two supply lines and the motor reverses. Alternators need the same sequence before they can be run in parallel.',
  draw(B,i){
   B.T([0,2.2,0],'PHASE SEQUENCE: R → Y → B',{b:1,sz:22});
   const C=[-3.6,-1.0,0],r=1.8;
   B.C(C,r,{n:'z',c:COL.gray,w:1.2});
   const ang=[PI/2,-PI/6,PI/6*7],nm=['1  R','2  Y','3  B'],cl=[COL.red,COL.gold,COL.blue];
   ang.forEach((a,k)=>{B.A(C,[C[0]+r*cos(a),C[1]+r*sin(a),0],{c:cl[k],w:3});B.T([C[0]+(r+.45)*cos(a),C[1]+(r+.45)*sin(a),0],nm[k],{b:1,sz:15,c:cl[k]})});
   B.T([-3.6,-3.4,0],'anticlockwise rotation',{sz:13,c:COL.gray});
   const bs=[1.0,-.6,-2.2];
   bs.forEach((yb,k)=>{B.L([[1.2,yb,0],[6.2,yb,0]],{c:COL.gray,w:1.2});B.F(x=>[x,yb+.5*sin(2*PI*(x-1.2)/4-k*2*PI/3),0],1.2,6.2,{c:cl[k],w:2.4,seg:120});B.T([.9,yb,0],['R','Y','B'][k],{b:1,sz:15,c:cl[k],a:'right'})});
   B.D([2.2,1.5,0],.12,{f:COL.ink});B.D([2.867,-.1,0],.12,{f:COL.ink});B.D([4.2,-1.7,0],.12,{f:COL.ink});
   B.T([3.7,-3.2,0],'swap two supply lines → motor reverses',{b:1,sz:15,c:COL.red});
   B.T([3.7,-3.8,0],'same sequence needed to parallel alternators',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const a=PI/2+t*.9;b.D([C[0]+r*cos(a),C[1]+r*sin(a),0],.14,{f:COL.green})});
  }},
 {tp:6,t:'Star and delta connections: where √3 comes from',
  d:'In a star connection each winding lies between a line and the neutral, so the line voltage is the phasor difference of two phase voltages 120° apart: VL = 2·Vph·cos 30° = √3·Vph, while IL = Iph. In delta each winding sits directly across two lines, so VL = Vph, and the line current is the difference of two phase currents: IL = √3·Iph. For the 400/230 V supply, 230 V per phase gives 230 × 1.732 = 400 V between lines.',
  draw(B,i){
   B.T([0,2.2,0],'STAR AND DELTA: THE √3 RELATIONS',{b:1,sz:22});
   const N=[-4.0,-.8,0],T=[[-4.0,1.4,0],[-6.0,-1.9,0],[-2.0,-1.9,0]];
   T.forEach(p=>{B.L([N,p],{c:COL.teal,w:2.8});B.D(p,.13,{f:COL.ink})});
   B.D(N,.14,{f:COL.gold});
   B.A([-6.0,-1.9,0],[-4.0,1.4,0],{c:COL.red,d:[6,4],w:2});
   B.T([-4.0,1.8,0],'R',{b:1,sz:15,c:COL.red});B.T([-6.4,-2.2,0],'Y',{b:1,sz:15,c:COL.gold});B.T([-1.6,-2.2,0],'B',{b:1,sz:15,c:COL.blue});
   B.T([-3.3,.2,0],'Vph',{b:1,sz:13,c:COL.teal,a:'left'});B.T([-5.3,-.2,0],'VL',{b:1,sz:13,c:COL.red,a:'right'});
   B.T([-4.0,-3.1,0],'star: VL = √3 Vph,  IL = Iph',{b:1,sz:15,c:COL.red});
   B.T([-4.0,-3.65,0],'230 V per phase → 400 V between lines',{sz:14,c:COL.ink});
   const D=[[3.7,1.4,0],[1.7,-1.9,0],[5.7,-1.9,0]];
   B.L([D[0],D[1]],{c:COL.teal,w:2.8});B.L([D[1],D[2]],{c:COL.teal,w:2.8});B.L([D[2],D[0]],{c:COL.teal,w:2.8});
   D.forEach(p=>B.D(p,.13,{f:COL.ink}));
   B.L([D[0],[3.7,2.0,0]],{c:COL.ink,w:2});B.L([D[1],[1.1,-2.4,0]],{c:COL.ink,w:2});B.L([D[2],[6.3,-2.4,0]],{c:COL.ink,w:2});
   B.T([3.7,2.3,0],'R',{b:1,sz:15,c:COL.red});B.T([.8,-2.6,0],'Y',{b:1,sz:15,c:COL.gold});B.T([6.6,-2.6,0],'B',{b:1,sz:15,c:COL.blue});
   B.T([5.0,-.1,0],'Iph',{b:1,sz:13,c:COL.teal,a:'left'});B.T([4.1,1.9,0],'IL',{b:1,sz:13,c:COL.red,a:'left'});
   B.T([3.7,-3.1,0],'delta: VL = Vph,  IL = √3 Iph',{b:1,sz:15,c:COL.red});
   B.T([3.7,-3.65,0],'VL = 2 Vph cos 30° = √3 Vph',{sz:14,c:COL.ink});
   B.dyn((t,b)=>{T.forEach((p,k)=>{const u=(t*.4+k/3)%1;b.D([N[0]+(p[0]-N[0])*u,N[1]+(p[1]-N[1])*u,0],.11,{f:COL.gold})});
    const u=(t*.3)%1*3,seg=Math.floor(u),w=u-seg,a=D[seg],c=D[(seg+1)%3];b.D([a[0]+(c[0]-a[0])*w,a[1]+(c[1]-a[1])*w,0],.11,{f:COL.gold})});
  }},
 {tp:6,t:'Balanced and unbalanced loads: the neutral current',
  d:'A supply is balanced when its three phase voltages are equal and 120° apart; a load is balanced when all three phase impedances are equal. The currents are then equal and 120° apart, their phasor sum is zero, and the neutral carries no current: the star point stays at 0 V even without a neutral wire. If one phase impedance differs the load is unbalanced: the star point shifts and current flows in the neutral.',
  draw(B,i){
   const cl=[COL.red,COL.gold,COL.blue];
   const mk=(cx,title,uneq)=>{
    const N=[cx,-.6,0],T=[[cx,1.2,0],[cx-1.8,-1.6,0],[cx+1.8,-1.6,0]];
    T.forEach((p,k)=>{B.L([N,p],{c:COL.ink,w:2.4});const m=[cx+(p[0]-cx)*.55,-.6+(p[1]+.6)*.55,0],c=uneq&&k===2?COL.red:COL.teal;
     B.X(m,[.7,.5,.3],{f:c,a:.5});B.T([m[0],m[1],0],'Z',{b:1,sz:13,c});
     B.D(p,.12,{f:cl[k]});B.T([p[0]+(p[0]-cx)*.3,p[1]+(k?.35:.4),0],['R','Y','B'][k],{b:1,sz:14,c:cl[k]})});
    B.D(N,.13,{f:COL.gold});B.L([[cx,-.6,0],[cx,-2.1,0]],{c:COL.ink,w:2.2});
    B.T([cx,-2.45,0],uneq?'IN ≠ 0 A: current flows':'IN = 0 A: no current',{b:1,sz:14,c:uneq?COL.red:COL.green});
    B.T([cx,2.2,0],title,{b:1,sz:15,c:COL.teal})};
   mk(-3.4,'balanced: three equal Z',false);mk(3.4,'unbalanced: one Z differs',true);
   B.T([0,-3.4,0],'balanced: equal currents 120° apart sum to zero',{b:1,sz:15});
   B.T([0,-3.95,0],'unbalanced: star point shifts, neutral carries current',{sz:14,c:COL.red});
   B.dyn((t,b)=>{[[-3.4,0],[3.4,1]].forEach(([cx,u])=>{[[cx,1.2],[cx-1.8,-1.6],[cx+1.8,-1.6]].forEach((p,k)=>{
     const w=(t*.5+k/3)%1;b.D([p[0]+(cx-p[0])*w,p[1]+(-.6-p[1])*w,0],.1,{f:cl[k]})});
     if(u){const w=(t*.6)%1;b.D([cx,-.6-w*1.8,0],.11,{f:COL.red})}})});
  }}
];
PACK['beee:2']=[
 {tp:0,t:'Magnetic field basics: flux, mmf and flux density',
  d:'A current I in a coil of N turns sets up a magnetomotive force mmf = N·I (ampere-turns), which drives a flux Φ through the iron core; the flux density is B = Φ/A (tesla). Around a straight wire the field circles the conductor: point the right thumb along the current and the curled fingers give the field direction. A coil on an iron core is an electromagnet; its north pole is where the flux leaves.',
  draw(B,i){
   B.T([0,2.2,0],'FLUX, MMF AND FLUX DENSITY',{b:1,sz:22});
   B.A([-3.5,-2.0,0],[-3.5,1.4,0],{c:COL.red,w:3.2});B.T([-3.5,1.8,0],'I',{b:1,sz:18,c:COL.red});
   B.T([-2.2,-.2,0],'B',{b:1,sz:16,c:COL.teal});
   B.T([-3.5,-2.9,0],'right-hand rule: thumb = I, fingers = B',{sz:14,c:COL.ink});
   B.T([-3.5,-3.5,0],'field circles the wire',{sz:14,c:COL.gray});
   B.X([2.6,-.2,0],[4.4,.9,.9],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.F(u=>[.8+u/(8*PI)*3.6,-.2+.75*sin(u),.75*cos(u)],0,8*PI,{c:COL.teal,w:2.4,seg:200});
   B.F(u=>[2.6+2.7*cos(u),-.2+1.9*sin(u),0],0,2*PI,{c:COL.gold,w:1.8,seg:80});
   B.A([2.6+2.7*cos(.3),-.2+1.9*sin(.3),0],[2.6+2.7*cos(.6),-.2+1.9*sin(.6),0],{c:COL.gold,w:1.8});
   B.A([2.6-2.7*cos(.3),-.2-1.9*sin(.3),0],[2.6-2.7*cos(.6),-.2-1.9*sin(.6),0],{c:COL.gold,w:1.8});
   B.T([5.3,-.2,0],'N',{b:1,sz:20,c:COL.red});B.T([-.1,-.2,0],'S',{b:1,sz:20,c:COL.blue});
   B.T([2.6,.85,0],'Φ',{b:1,sz:18,c:COL.gold});B.T([2.6,-1.35,0],'coil on an iron core',{sz:14,c:COL.teal});
   B.T([2.6,-2.5,0],'mmf = N·I ampere-turns',{b:1,sz:16});
   B.T([2.6,-3.1,0],'B = Φ / A   (tesla)',{b:1,sz:16,c:COL.teal});
   B.dyn((t,b)=>{b.D([-3.5,-2.0+((t*.5)%1)*3.4,0],.12,{f:COL.gold});
    const u=(t*.25)%1*2*PI;b.D([2.6+2.7*cos(u),-.2+1.9*sin(u),0],.13,{f:COL.red});
    [-1.2,-.2,.8].forEach((y,k)=>b.C([-3.5,y,0],.9+.12*sin(t*3+k),{n:'y',c:COL.teal,w:2}))});
  }},
 {tp:0,t:'Force on a conductor: F = B I l',
  d:'A wire of length l carrying current I in a magnetic field of flux density B feels a force F = B·I·l newtons at right angles to both current and field; in general F = BIl sin θ, largest when the wire is perpendicular to the field (θ = 90°). Here B = 0.5 T, I = 10 A and l = 0.4 m give F = 0.5 × 10 × 0.4 = 2 N. Find the direction with Fleming’s left-hand rule: first finger Field, seCond finger Current, thuMb Motion.',
  draw(B,i){
   B.T([0,2.2,0],'FORCE ON A CONDUCTOR: F = B I l',{b:1,sz:22});
   B.X([-3.2,-.4,0],[1.0,3.0,2.4],{f:COL.red,a:.3,c:COL.red,w:1.5});B.X([3.2,-.4,0],[1.0,3.0,2.4],{f:COL.blue,a:.3,c:COL.blue,w:1.5});
   B.T([-3.2,1.5,0],'N',{b:1,sz:22,c:COL.red});B.T([3.2,1.5,0],'S',{b:1,sz:22,c:COL.blue});
   [-.8,0,.8].forEach(z=>B.A([-2.6,-.4,z],[2.6,-.4,z],{c:COL.gray,w:2}));
   B.T([2.3,0,0],'B',{b:1,sz:16,c:COL.gray});
   B.X([0,-.4,0],[.25,2.4,.25],{f:COL.teal,a:.7,c:COL.teal,w:1.5});B.A([0,-1.5,0],[0,.8,0],{c:COL.teal,w:4});B.T([.4,.9,0],'I',{b:1,sz:18,c:COL.teal});
   B.A([0,-.4,0],[0,-.4,2.4],{c:COL.red,w:4});B.T([-.3,-.9,2.5,0],'F',{b:1,sz:20,c:COL.red});
   B.T([0,-2.9,0],'F = B I l sin θ    (θ = 90° here)',{b:1,sz:16});
   B.T([0,-3.5,0],'e.g. 0.5 T × 10 A × 0.4 m = 2 N',{b:1,sz:16,c:COL.red});
   B.T([0,-3.95,0],'left hand: First finger B, seCond I, thuMb = Motion',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b.D([0,-1.5+((t*.6)%1)*2.2,0],.13,{f:COL.gold});
    for(let k=0;k<4;k++)b.D([-2.6+((t*.4+k*.25)%1)*5.2,-.4,.8],.1,{f:COL.gray});
    b.A([0,-.4,0],[0,-.4,2.4+.25*sin(t*2.5)],{c:COL.red,w:5})});
  }},
 {tp:1,t:'Self and mutual inductance: worked numbers',
  d:'Self-inductance is the flux a coil links per ampere of its own current: L = NΦ/I; e.g. a 500-turn coil with 2 A and 2 mWb has L = 0.5 H. A changing current induces v = L di/dt: a rise of 2 A in 10 ms gives 0.5 × 200 = 100 V, opposing the rise (Lenz). The coil stores energy ½LI² = 1 J. When part of the flux links a second coil the coupling is mutual: M = k√(L₁L₂); with L₁ = 4 H, L₂ = 1 H and k = 0.5, M = 1 H.',
  draw(B,i){
   B.T([-3.9,1.95,0],'N = 500 turns,  I = 2 A',{b:1,sz:15,c:COL.teal});
   B.X([-3.9,.3,0],[3.4,.8,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.F(u=>[-5.2+u/(6*PI)*2.6,.3+.65*sin(u),.65*cos(u)],0,6*PI,{c:COL.red,w:2.4,seg:160});
   B.F(u=>[-3.9+2.2*cos(u),.3+1.3*sin(u),0],0,2*PI,{c:COL.gold,w:1.8,seg:80});
   B.T([-3.9,-.9,0],'Φ = 2 mWb',{b:1,sz:15,c:COL.gold});
   B.T([-3.9,-2.3,0],'L = NΦ/I = 500 × 0.002/2 = 0.5 H',{b:1,sz:15});
   B.T([-3.9,-2.9,0],'v = L di/dt → 0.5 × 200 = 100 V',{sz:15,c:COL.ink});
   B.T([-3.9,-3.5,0],'energy stored = ½ L I² = 1 J',{sz:15,c:COL.ink});
   B.X([1.6,0,0],[.5,2.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([4.6,0,0],[.5,2.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.X([3.1,1.2,0],[3.5,.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([3.1,-1.2,0],[3.5,.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.F(u=>[1.6+.75*cos(u),-.9+u/(8*PI)*1.8,.75*sin(u)],0,8*PI,{c:COL.red,w:2.2,seg:180});
   B.F(u=>[4.6+.75*cos(u),-.9+u/(8*PI)*1.8,.75*sin(u)],0,8*PI,{c:COL.teal,w:2.2,seg:180});
   B.T([1.6,1.7,0],'L₁ = 4 H',{b:1,sz:15,c:COL.red});B.T([4.6,1.7,0],'L₂ = 1 H',{b:1,sz:15,c:COL.teal});
   B.T([3.1,.2,0],'shared flux',{sz:13,c:COL.gold});
   B.T([3.1,-2.3,0],'M = k√(L₁L₂)',{b:1,sz:16});
   B.T([3.1,-2.9,0],'= 0.5 × √(4 × 1) = 1 H',{sz:15,c:COL.ink});
   B.T([3.1,-3.5,0],'k → 1 for an iron core',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const P=[[1.6,1.2],[4.6,1.2],[4.6,-1.2],[1.6,-1.2]],L=[3,2.4,3,2.4];let d=(t*.3%1)*10.8;
    for(let k=0;k<4;k++){if(d<=L[k]){const a=P[k],c=P[(k+1)%4],w=d/L[k];b.D([a[0]+(c[0]-a[0])*w,a[1]+(c[1]-a[1])*w,0],.12,{f:COL.gold});break}d-=L[k]}
    const v=(t*.25)%1*2*PI;b.D([-3.9+2.2*cos(v),.3+1.3*sin(v),0],.13,{f:COL.gold})});
  }},
 {tp:2,t:'DC machine construction: stator, rotor, commutator',
  d:'The stator of a DC machine is the yoke (frame) with the field poles and their coils, which produce the flux. The rotor is the laminated armature, mounted on a shaft. On the shaft sits the commutator, a segmented copper ring; carbon brushes press on it to connect the armature to the outside. The commutator reverses the connections every half turn, turning the AC induced in the armature into DC at the brushes.',
  draw(B,i){
   B.X([-.4,0,0],[5.2,4.0,2.6],{f:COL.gray,a:.08,c:COL.gray,w:1.2});
   B.L([[-3.6,0,0],[3.8,0,0]],{c:COL.ink,w:3});
   cylx(B,-2.0,1.2,1.2,{f:COL.teal,c:COL.teal});
   B.X([0,1.55,0],[2.4,.5,1.8],{f:COL.red,a:.35,c:COL.red,w:1.5});B.X([0,-1.55,0],[2.4,.5,1.8],{f:COL.blue,a:.35,c:COL.blue,w:1.5});
   cylx(B,1.4,2.0,.5,{f:COL.gold,c:COL.gold});
   [1.5,1.7,1.9].forEach(x=>B.C([x,0,0],.5,{n:'x',c:COL.ink,w:1}));
   B.X([1.7,.8,0],[.5,.4,.5],{f:COL.red,a:.6,c:COL.red,w:1.5});B.X([1.7,-.8,0],[.5,.4,.5],{f:COL.red,a:.6,c:COL.red,w:1.5});
   B.L([[1.7,1.0,0],[1.7,1.5,0]],{c:COL.ink,w:2});B.L([[1.7,-1.0,0],[1.7,-1.5,0]],{c:COL.ink,w:2});
   B.T([0,2.05,0],'N pole: field coil on the yoke',{sz:14,c:COL.red});
   B.T([0,-2.1,0],'S pole',{sz:14,c:COL.blue});
   B.T([-3.9,.6,0],'yoke (frame)',{sz:14,c:COL.gray,a:'right'});B.T([-3.9,-.4,0],'armature (laminated)',{sz:14,c:COL.teal,a:'right'});
   B.T([2.6,1.2,0],'brushes',{sz:14,c:COL.red,a:'left'});B.T([2.6,-1.2,0],'commutator',{sz:14,c:COL.gold,a:'left'});B.T([3.6,.4,0],'shaft',{sz:14,c:COL.ink,a:'left'});
   B.T([0,-2.9,0],'commutator + brushes: AC in the armature ↔ DC outside',{b:1,sz:15});
   B.dyn((t,b)=>{for(let k=0;k<8;k++){const a=t*2+k*PI/4,y=1.25*cos(a),z=1.25*sin(a);b.L([[-1.9,y,z],[1.1,y,z]],{c:COL.gold,w:2.2})}});
  }},
 {tp:2,t:'DC generator and motor: the two key equations',
  d:'The same machine works both ways. Driven by an engine it is a generator: conductors cut the flux and the EMF at the brushes is Eg = ΦZNP/60A; e.g. Φ = 10 mWb, Z = 200, N = 1500 rpm, P = 4, A = 2 give 100 V. Fed with DC it is a motor: the supply must overcome the back EMF of the spinning armature, V = Eb + IaRa; with 220 V, Ia = 5 A and Ra = 1 Ω, Eb = 215 V. As the motor speeds up Eb rises and Ia falls.',
  draw(B,i){
   B.T([-2.8,1.7,0],'GENERATOR',{b:1,sz:18,c:COL.teal});B.T([3.5,1.7,0],'MOTOR',{b:1,sz:18,c:COL.teal});
   cylx(B,-3.4,-2.0,.8,{f:COL.teal,c:COL.teal});cylx(B,2.8,4.2,.8,{f:COL.teal,c:COL.teal});
   B.A([-6.0,0,0],[-3.7,0,0],{c:COL.gold,w:3});B.A([-1.7,0,0],[.2,0,0],{c:COL.blue,w:3});
   B.T([-4.9,-.9,0],'mechanical power in',{sz:13,c:COL.gold});B.T([-.8,-.9,0],'DC power out',{sz:13,c:COL.blue});
   B.X([1.2,0,0],[.4,1.2,.4],{f:COL.gold});B.T([1.2,0,0],'V',{b:1,sz:13});B.A([1.5,0,0],[2.6,0,0],{c:COL.blue,w:3});
   B.A([4.4,0,0],[6.2,0,0],{c:COL.gold,w:3});B.T([2.1,-.9,0],'DC power in',{sz:13,c:COL.blue,a:'left'});B.T([5.3,-.9,0],'torque out',{sz:13,c:COL.gold});
   B.T([-2.8,.9,0],'Eg = ΦZNP / 60A',{b:1,sz:16,c:COL.red});B.T([-2.8,.3,0],'e.g. 0.01 × 200 × 1500 × 4 / 120',{sz:13,c:COL.ink});
   B.T([-2.8,-.3,0],'= 100 V',{b:1,sz:14,c:COL.red});
   B.T([3.5,.9,0],'V = Eb + IaRa',{b:1,sz:16,c:COL.red});B.T([3.5,.3,0],'e.g. 220 − 5 × 1 = 215 V',{sz:13,c:COL.ink});
   B.T([0,-2.2,0],'generator: mechanical → electrical,   motor: electrical → mechanical',{sz:14,c:COL.gray});
   B.T([0,-2.9,0],'back EMF rises with speed → armature current falls',{b:1,sz:15});
   B.T([0,-3.5,0],'Φ flux,  Z conductors,  N rpm,  P poles,  A parallel paths',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const a=t*2.5;[-2.7,3.5].forEach(x=>{b.L([[x,.6*cos(a),.6*sin(a)],[x,-.6*cos(a),-.6*sin(a)]],{c:COL.ink,w:3});b.C([x,0,0],.8,{n:'x',c:COL.teal,w:2})})});
  }},
 {tp:2,t:'DC motor types: shunt, series, compound',
  d:'DC machines are classified by how the field winding connects to the armature. Separately excited: the field has its own supply. Shunt: field in parallel with the armature — nearly constant speed (lathes, drills). Series: field in series — high starting torque, but the speed runs away at no load (traction, cranes, starters). Compound: both windings, giving torque with a safe no-load speed (presses, rolling mills).',
  draw(B,i){
   B.T([0,2.2,0],'DC MACHINE TYPES BY FIELD CONNECTION',{b:1,sz:21});
   const xs=[-4.8,-1.6,1.6,4.8],cl=[COL.blue,COL.teal,COL.red,COL.gold];
   const fld=(x,y)=>{B.X([x,y,0],[.5,.35,.3],{f:COL.teal,a:.6,c:COL.teal,w:1.2});B.T([x,y,0],'F',{b:1,sz:13,c:COL.teal})};
   xs.forEach((x,k)=>{
    B.X([x,1.3,0],[.3,.5,.3],{f:COL.gold});B.T([x,1.3,0],'V',{b:1,sz:13});
    B.L([[x-.15,1.3,0],[x-1.0,1.3,0],[x-1.0,-.6,0],[x-.8,-.6,0]],{c:COL.ink,w:2});
    B.L([[x+.15,1.3,0],[x+1.0,1.3,0],[x+1.0,-.6,0],[x+.8,-.6,0]],{c:COL.ink,w:2});
    B.C([x,-.6,0],.55,{n:'z',c:COL.ink,w:2.2});B.T([x,-.6,0],'A',{b:1,sz:13});
    if(k===0){
     fld(x+1.7,-.6);B.X([x+1.7,1.3,0],[.3,.5,.3],{f:COL.gold});B.T([x+1.7,1.3,0],'V',{b:1,sz:13});
     B.L([[x+1.7,1.05,0],[x+1.7,-.42,0]],{c:COL.ink,w:2});B.L([[x+1.7,1.55,0],[x+1.7,1.8,0],[x+1.3,1.8,0],[x+1.3,-1.3,0],[x+1.7,-1.3,0],[x+1.7,-.78,0]],{c:COL.ink,w:2});
    }else if(k===1){
     fld(x,.5);B.L([[x-1.0,.5,0],[x-.25,.5,0]],{c:COL.ink,w:2});B.L([[x+.25,.5,0],[x+1.0,.5,0]],{c:COL.ink,w:2});
    }else if(k===2){fld(x-1.0,.5)}
    else{fld(x-1.0,.2);fld(x,.9);B.L([[x-1.0,.9,0],[x-.25,.9,0]],{c:COL.ink,w:2});B.L([[x+.25,.9,0],[x+1.0,.9,0]],{c:COL.ink,w:2})}
   });
   B.T([-4.8,-1.7,0],'separately excited',{b:1,sz:14,c:cl[0]});B.T([-4.8,-2.3,0],'separate field supply',{sz:13,c:cl[0]});B.T([-4.8,-2.9,0],'variable-speed drives',{sz:13,c:COL.gray});
   B.T([-1.6,-1.7,0],'shunt',{b:1,sz:14,c:cl[1]});B.T([-1.6,-2.3,0],'nearly constant speed',{sz:13,c:cl[1]});B.T([-1.6,-2.9,0],'lathes, drills, grinders',{sz:13,c:COL.gray});
   B.T([1.6,-1.7,0],'series',{b:1,sz:14,c:cl[2]});B.T([1.6,-2.3,0],'high starting torque',{sz:13,c:cl[2]});B.T([1.6,-2.9,0],'traction, cranes, starters',{sz:13,c:COL.gray});
   B.T([4.8,-1.7,0],'compound',{b:1,sz:14,c:cl[3]});B.T([4.8,-2.3,0],'torque + safe no-load speed',{sz:13,c:cl[3]});B.T([4.8,-2.9,0],'presses, rolling mills',{sz:13,c:COL.gray});
   B.T([0,-3.6,0],'series motor at no load: weak field → dangerous overspeed',{b:1,sz:14,c:COL.red});
   B.dyn((t,b)=>{xs.forEach(x=>{const a=t*3;b.D([x+.35*cos(a),-.6+.35*sin(a),0],.1,{f:COL.gold})})});
  }},
 {tp:3,t:'Transformer construction: core type and shell type',
  d:'A transformer has no moving parts: two coils and an iron core. The core is built from laminated silicon-steel sheets, because a solid iron block would carry large eddy currents and heat up. In core-type construction the windings surround the two outer limbs; in shell type the core surrounds the windings, which sit on the centre limb. The low- and high-voltage coils are wound one over the other for tight coupling.',
  draw(B,i){
   B.T([0,2.2,0],'CORE TYPE AND SHELL TYPE',{b:1,sz:22});
   B.X([-4.6,0,0],[.5,2.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([-2.2,0,0],[.5,2.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.X([-3.4,1.2,0],[2.9,.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([-3.4,-1.2,0],[2.9,.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.F(u=>[-4.6+.75*cos(u),-.9+u/(8*PI)*1.8,.75*sin(u)],0,8*PI,{c:COL.red,w:2.2,seg:180});
   B.F(u=>[-2.2+.75*cos(u),-.9+u/(8*PI)*1.8,.75*sin(u)],0,8*PI,{c:COL.teal,w:2.2,seg:180});
   B.T([-3.4,1.85,0],'core type',{b:1,sz:15,c:COL.teal});B.T([-3.4,-1.85,0],'windings on the outer limbs',{sz:13,c:COL.ink});
   B.X([2.6,0,0],[.5,2.8,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([1.0,0,0],[.4,2.2,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([4.2,0,0],[.4,2.2,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.X([2.6,1.3,0],[3.6,.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([2.6,-1.3,0],[3.6,.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.F(u=>[2.6+.85*cos(u),-.9+u/(8*PI)*1.8,.85*sin(u)],0,8*PI,{c:COL.red,w:2.2,seg:180});
   B.F(u=>[2.6+.5*cos(u),-.9+u/(8*PI)*1.8,.5*sin(u)],0,8*PI,{c:COL.teal,w:2.2,seg:180});
   B.T([2.6,1.85,0],'shell type',{b:1,sz:15,c:COL.teal});B.T([2.6,-1.85,0],'windings on the centre limb',{sz:13,c:COL.ink});
   for(let k=0;k<6;k++)B.X([-.9+k*.1,-3.0,0],[.05,1.0,1.0],{f:COL.gold,a:.5,c:COL.gold,w:1});
   B.T([.4,-2.75,0],'laminated silicon steel',{sz:14,c:COL.gold,a:'left'});B.T([.4,-3.25,0],'cuts eddy-current loss',{sz:14,c:COL.ink,a:'left'});
   B.T([0,-3.9,0],'no moving parts → efficiency 97–99%, works only on AC',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const go=(P,M,s)=>{let d=(s%1)*(M[0]+M[1]+M[2]+M[3]);for(let k=0;k<4;k++){if(d<=M[k]){const a=P[k],c=P[(k+1)%4],w=d/M[k];b.D([a[0]+(c[0]-a[0])*w,a[1]+(c[1]-a[1])*w,0],.12,{f:COL.gold});break}d-=M[k]}};
    go([[-4.6,1.2],[-2.2,1.2],[-2.2,-1.2],[-4.6,-1.2]],[2.4,2.4,2.4,2.4],t*.25);
    go([[1.0,1.3],[2.6,1.3],[2.6,-1.3],[1.0,-1.3]],[1.6,2.6,1.6,2.6],t*.25+.5);
    go([[2.6,1.3],[4.2,1.3],[4.2,-1.3],[2.6,-1.3]],[1.6,2.6,1.6,2.6],t*.25)});
  }},
 {tp:4,t:'E = 4.44 f N Φm: the transformer EMF equation',
  d:'The core flux is sinusoidal, Φ = Φm sin ωt. Faraday’s law makes the induced EMF per turn e = −dΦ/dt a cosine wave: largest where the flux is changing fastest and zero at the flux peaks. The average EMF per turn over a quarter cycle is 4fΦm; multiplying by the form factor 1.11 gives the RMS value E = 4.44 f Φm per turn, or E = 4.44 f N Φm for N turns. E.g. 50 Hz, 500 turns and Φm = 0.01 Wb give 1110 V.',
  draw(B,i){
   const k=PI/2;
   B.L([[-6.2,.9,0],[3.0,.9,0]],{c:COL.gray,w:1.2});B.L([[-6.2,-1.6,0],[3.0,-1.6,0]],{c:COL.gray,w:1.2});
   B.F(x=>[x,.9+.7*sin(k*x),0],-6,3,{c:COL.gold,w:2.6,seg:120});
   B.F(x=>[x,-1.6-.7*cos(k*x),0],-6,3,{c:COL.red,w:2.6,seg:120});
   B.T([-4.5,2.0,0],'Φ = Φm sin ωt',{b:1,sz:15,c:COL.gold});
   B.T([-4.5,-2.6,0],'e = −N dΦ/dt',{b:1,sz:15,c:COL.red});
   B.L([[0,1.7,0],[0,-2.4,0]],{c:COL.ink,d:[5,4],w:1.3});
   B.D([0,.9,0],.13,{f:COL.gold});B.D([0,-2.3,0],.13,{f:COL.red});B.D([1,1.6,0],.13,{f:COL.gold});B.D([1,-1.6,0],.13,{f:COL.red});
   B.T([-1.4,-.35,0],'Φ = 0 → |e| is largest',{b:1,sz:14,c:COL.red,a:'right'});
   B.T([1.6,-.35,0],'Φ max → e = 0',{b:1,sz:14,c:COL.gold,a:'left'});
   B.T([4.8,1.3,0],'average per turn = 4 f Φm',{sz:14,c:COL.ink});
   B.T([4.8,.7,0],'RMS = 1.11 × 4 f Φm',{sz:14,c:COL.ink});
   B.T([4.8,-.1,0],'E = 4.44 f N Φm  (RMS)',{b:1,sz:16,c:COL.red});
   B.T([4.8,-.9,0],'e.g. 4.44 × 50 × 500',{sz:14,c:COL.ink});
   B.T([4.8,-1.5,0],'× 0.01 Wb = 1110 V',{b:1,sz:14,c:COL.red});
   B.T([4.8,-2.4,0],'4.44 = 4 × form factor',{sz:13,c:COL.gray});
   B.T([4.8,-3.1,0],'works only on AC: DC → dΦ/dt = 0',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const x=-6+9*((t*.2)%1);b.L([[x,-2.5,0],[x,1.8,0]],{c:COL.ink,d:[4,4],w:1.1});
    b.D([x,.9+.7*sin(k*x),0],.12,{f:COL.gold});b.D([x,-1.6-.7*cos(k*x),0],.12,{f:COL.red})});
  }},
 {tp:5,t:'Turns ratio, voltage ratio and current ratio',
  d:'Because both windings share the same flux, their EMFs are proportional to their turns: E₂/E₁ = N₂/N₁ = K. On load the current ratio is the inverse, I₁/I₂ = K (magnetising current ignored), so V₁I₁ = V₂I₂ and power is conserved. For a 230/115 V transformer with N₁ = 400 turns: K = 115/230 = 0.5, N₂ = 200 turns, and a 4 A secondary current means 2 A in the primary. K > 1 steps up, K < 1 steps down.',
  draw(B,i){
   B.T([0,2.2,0],'TURNS RATIO K',{b:1,sz:23});
   B.X([-1.4,0,0],[.5,2.6,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([1.4,0,0],[.5,2.6,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.X([0,1.3,0],[3.3,.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});B.X([0,-1.3,0],[3.3,.4,.8],{f:COL.gray,a:.35,c:COL.gray,w:1.5});
   B.F(u=>[-1.4+.85*cos(u),-1.0+u/(10*PI)*2.0,.85*sin(u)],0,10*PI,{c:COL.red,w:2.2,seg:200});
   B.F(u=>[1.4+.85*cos(u),-1.0+u/(10*PI)*2.0,.85*sin(u)],0,10*PI,{c:COL.teal,w:2.2,seg:200});
   B.L([[-2.2,1.0,0],[-3.2,1.0,0],[-3.2,-1.0,0],[-2.2,-1.0,0]],{c:COL.blue,w:2});B.L([[2.2,1.0,0],[3.2,1.0,0],[3.2,-1.0,0],[2.2,-1.0,0]],{c:COL.green,w:2});
   B.T([-4.4,.6,0],'V₁ = 230 V',{b:1,sz:15,c:COL.red});B.T([-4.4,0,0],'N₁ = 400 turns',{sz:14,c:COL.ink});B.T([-4.4,-.6,0],'I₁ = 2 A',{b:1,sz:15,c:COL.blue});
   B.T([4.4,.6,0],'V₂ = 115 V',{b:1,sz:15,c:COL.teal});B.T([4.4,0,0],'N₂ = 200 turns',{sz:14,c:COL.ink});B.T([4.4,-.6,0],'I₂ = 4 A',{b:1,sz:15,c:COL.green});
   B.T([0,-2.3,0],'K = N₂/N₁ = E₂/E₁ = I₁/I₂ = 0.5',{b:1,sz:16});
   B.T([0,-2.95,0],'V₁I₁ = V₂I₂:  power in = power out',{sz:15,c:COL.ink});
   B.T([0,-3.55,0],'K > 1 step-up,   K < 1 step-down',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const L=[1.8,3,1.8,3];const go=(P,s,c)=>{let d=(s%1)*9.6;for(let k=0;k<4;k++){if(d<=L[k]){const a=P[k],q=P[(k+1)%4],w=d/L[k];b.D([a[0]+(q[0]-a[0])*w,a[1]+(q[1]-a[1])*w,0],.12,{f:c});break}d-=L[k]}};
    go([[-2.2,1.0],[-3.2,1.0],[-3.2,-1.0],[-2.2,-1.0]],t*.3,COL.blue);
    go([[2.2,1.0],[3.2,1.0],[3.2,-1.0],[2.2,-1.0]],t*.6,COL.green);go([[2.2,1.0],[3.2,1.0],[3.2,-1.0],[2.2,-1.0]],t*.6+.5,COL.green)});
  }},
 {tp:5,t:'Voltage regulation: how much V₂ droops',
  d:'On load, the secondary current flowing through the winding resistance and leakage reactance makes the secondary voltage fall. Voltage regulation is this drop as a percentage of the full-load voltage: (V₂,no-load − V₂,full-load)/V₂,full-load × 100% (some books divide by the no-load value — state which you use). E.g. 240 V at no load and 230 V at full load gives 10/230 × 100 = 4.3%. Smaller means a stiffer transformer.',
  draw(B,i){
   B.T([0,2.2,0],'VOLTAGE REGULATION',{b:1,sz:23});
   const O=[-4.6,-2.6,0];
   B.A(O,[1.4,-2.6,0],{c:COL.gray,w:1.5});B.A(O,[-4.6,1.4,0],{c:COL.gray,w:1.5});
   B.T([1.5,-2.6,0],'I₂ (load)',{sz:13,c:COL.gray,a:'left'});B.T([-4.6,1.6,0],'V₂',{sz:13,c:COL.gray});
   B.L([[-4.6,.9,0],[-.4,-.2,0]],{c:COL.teal,w:3});
   B.L([[-4.6,.9,0],[-.4,.9,0]],{c:COL.gray,d:[5,4],w:1.2});B.L([[-4.6,-.2,0],[-.4,-.2,0]],{c:COL.gray,d:[5,4],w:1.2});B.L([[-.4,-2.6,0],[-.4,-.2,0]],{c:COL.gray,d:[5,4],w:1.2});
   B.D([-4.6,.9,0],.13,{f:COL.teal});B.D([-.4,-.2,0],.13,{f:COL.red});
   B.T([-4.75,.9,0],'240 V',{sz:14,a:'right',c:COL.teal});B.T([-4.75,-.2,0],'230 V',{sz:14,a:'right',c:COL.red});
   B.T([-.4,-3.05,0],'full load',{sz:13,c:COL.red});B.T([-4.2,-3.05,0],'no load',{sz:13,c:COL.teal});
   B.T([-3.2,.35,0],'ΔV = 10 V',{b:1,sz:14,c:COL.ink});
   B.T([4.4,.9,0],'regulation =',{sz:15});
   B.T([4.4,.3,0],'(V₂,nl − V₂,fl) / V₂,fl × 100%',{sz:15});
   B.T([4.4,-.5,0],'= 10/230 × 100 = 4.3%',{b:1,sz:16,c:COL.red});
   B.T([4.4,-1.4,0],'smaller = stiffer transformer',{sz:14,c:COL.ink});
   B.T([4.4,-2.1,0],'ideal transformer: 0%',{sz:14,c:COL.gray});
   B.T([4.4,-3.0,0],'state which definition you use',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const u=.5-.5*cos(t*1.2),x=-4.6+4.2*u,y=.9-1.1*u;
    b.L([[-4.6,y,0],[x,y,0]],{c:COL.gray,d:[5,4],w:1.1});b.L([[x,-2.6,0],[x,y,0]],{c:COL.gray,d:[5,4],w:1.1});b.D([x,y,0],.14,{f:COL.gold})});
  }},
 {tp:6,t:'Three-phase induction motor: rotor current and slip',
  d:'The three-phase stator winding makes a field rotating at synchronous speed Ns = 120f/P: 1500 rpm for 50 Hz, 4 poles. The rotor is a squirrel cage: short-circuited aluminium bars. The field induces currents in the bars, and each current-carrying bar is pushed by the field (F = BIl), giving torque. The rotor must lag: slip s = (Ns − N)/Ns, so at 1440 rpm s = 60/1500 = 4%. At Ns, no induced current, no torque.',
  draw(B,i){
   const C=[-1.6,-.8,0];
   B.C(C,2.6,{n:'z',c:COL.gray,w:3});B.C(C,1.6,{n:'z',c:COL.ink,w:2.4});
   B.D([-.1,-.8,0],.14,{f:COL.gold});B.L([[-.19,-.8,0],[-.01,-.8,0]],{c:COL.ink,w:1.5});B.L([[-.1,-.89,0],[-.1,-.71,0]],{c:COL.ink,w:1.5});
   B.A([-.1,-.8,0],[-.1,.2,0],{c:COL.gold,w:3.4});
   B.T([.3,-.1,0],'F = B I l',{b:1,sz:14,c:COL.gold,a:'left'});B.T([.3,-1.5,0],'induced current',{sz:13,c:COL.gold,a:'left'});
   B.T([-1.6,2.1,0],'stator: 3-phase winding',{b:1,sz:15,c:COL.gray});
   B.T([-1.6,-3.7,0],'rotor: squirrel-cage bars, end rings',{sz:13,c:COL.teal});
   B.T([4.6,1.3,0],'Ns = 120 f / P',{b:1,sz:16});
   B.T([4.6,.7,0],'= 120 × 50 / 4 = 1500 rpm',{sz:14,c:COL.ink});
   B.T([4.6,-.1,0],'s = (Ns − N) / Ns',{b:1,sz:16,c:COL.red});
   B.T([4.6,-.7,0],'= (1500 − 1440) / 1500',{sz:14,c:COL.ink});
   B.T([4.6,-1.3,0],'= 0.04 = 4%',{b:1,sz:15,c:COL.red});
   B.T([4.6,-2.2,0],'start: N = 0 → s = 1',{sz:14,c:COL.ink});
   B.T([4.6,-2.8,0],'no load: s → 0',{sz:14,c:COL.ink});
   B.T([4.6,-3.4,0],'rotor frequency = s·f = 2 Hz',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const a=t*1.5;
    b.A(C,[C[0]+2.3*cos(a),C[1]+2.3*sin(a),0],{c:COL.red,w:4});b.A(C,[C[0]-2.3*cos(a),C[1]-2.3*sin(a),0],{c:COL.red,w:3});
    const r=a*.8;for(let k=0;k<12;k++){const g=r+k*PI/6;b.L([[C[0]+1.1*cos(g),C[1]+1.1*sin(g),0],[C[0]+1.6*cos(g),C[1]+1.6*sin(g),0]],{c:COL.teal,w:2.6})}});
  }},
 {tp:6,t:'Single-phase induction motor: why it needs a start',
  d:'A single-phase winding produces only a pulsating field, equivalent to two equal fields rotating oppositely whose torques cancel at rest. So a single-phase induction motor has no starting torque. To start it, an auxiliary winding sits 90° away on the stator and is fed with a current shifted in time: higher resistance (split-phase) or a series capacitor (capacitor-start). A centrifugal switch disconnects it at speed.',
  draw(B,i){
   const A=[-3.4,-.8,0],K=[3.0,-.8,0];
   B.C(A,1.8,{n:'z',c:COL.gray,w:2.4});B.C(K,1.8,{n:'z',c:COL.gray,w:2.4});
   B.X([A[0]-1.3,A[1],0],[.4,1.0,.4],{f:COL.red,a:.5,c:COL.red,w:1.2});B.X([A[0]+1.3,A[1],0],[.4,1.0,.4],{f:COL.red,a:.5,c:COL.red,w:1.2});
   B.T([-3.4,1.5,0],'one winding: pulsating field',{b:1,sz:15,c:COL.teal});
   B.T([-3.4,-3.1,0],'no starting torque',{b:1,sz:15,c:COL.red});
   B.T([-3.4,-3.65,0],'two opposite fields cancel at rest',{sz:13,c:COL.gray});
   B.X([K[0]-1.3,K[1],0],[.4,1.0,.4],{f:COL.blue,a:.5,c:COL.blue,w:1.2});B.X([K[0]+1.3,K[1],0],[.4,1.0,.4],{f:COL.blue,a:.5,c:COL.blue,w:1.2});
   B.X([K[0],K[1]-1.3,0],[1.0,.4,.4],{f:COL.teal,a:.5,c:COL.teal,w:1.2});B.X([K[0],K[1]+1.3,0],[1.0,.4,.4],{f:COL.teal,a:.5,c:COL.teal,w:1.2});
   B.L([[3.0,.7,0],[3.0,1.1,0],[4.3,1.1,0]],{c:COL.ink,w:2});
   B.L([[4.3,1.0,0],[4.3,1.2,0]],{c:COL.ink,w:3});B.L([[4.5,1.0,0],[4.5,1.2,0]],{c:COL.ink,w:3});
   B.T([3.0,1.5,0],'main + auxiliary winding 90° apart',{b:1,sz:15,c:COL.teal});
   B.T([4.75,.75,0],'capacitor-start',{sz:13,c:COL.ink,a:'left'});
   B.T([3.0,-3.1,0],'rotating field → motor starts',{b:1,sz:15,c:COL.green});
   B.T([3.0,-3.65,0],'centrifugal switch cuts the auxiliary at speed',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const a=t*1.3;
    b.A(A,[A[0]+.9*cos(a),A[1]+.9*sin(a),0],{c:COL.gold,w:3});b.A(A,[A[0]+.9*cos(-a),A[1]+.9*sin(-a),0],{c:COL.blue,w:3});
    b.A(A,[A[0]+1.8*cos(a),A[1],0],{c:COL.red,w:4});
    b.A(K,[K[0]+1.6*cos(a),K[1]+1.6*sin(a),0],{c:COL.red,w:4})});
  }},
 {tp:7,t:'Where induction motors and FHP motors are used',
  d:'Three-phase squirrel-cage induction motors are cheap, rugged and brushless: pumps, fans, compressors, conveyors, machine tools. Fractional-horsepower motors (below about 1 hp ≈ 746 W) serve the home: capacitor motors in fans, washing machines and refrigerators; universal (series) motors that run on AC or DC and spin fast, in drills, mixers and vacuum cleaners; shaded-pole motors in small fans and hair dryers.',
  draw(B,i){
   B.T([0,2.2,0],'MOTOR APPLICATIONS',{b:1,sz:23});
   const xs=[-4.6,-1.5,1.5,4.6],cl=[COL.teal,COL.gold,COL.red,COL.blue],nm=['3-phase induction','capacitor motor','universal motor','shaded-pole motor'],
    ap=['pumps, fans, conveyors','fans, washing machines','drills, mixers, vacuums','small fans, hair dryers'],ch=['the industry workhorse','fridge compressors too','runs on AC or DC','cheapest and simplest'];
   xs.forEach((x,k)=>{cylx(B,x-.9,x+.9,.7,{f:cl[k],c:cl[k]});B.L([[x+.9,0,0],[x+1.6,0,0]],{c:COL.ink,w:2.6});
    B.T([x,1.2,0],nm[k],{b:1,sz:14,c:cl[k]});B.T([x,-1.3,0],ap[k],{sz:13,c:COL.ink});B.T([x,-1.9,0],ch[k],{sz:13,c:COL.gray})});
   B.T([0,-2.8,0],'fractional horsepower = below about 1 hp ≈ 746 W',{b:1,sz:15});
   B.T([0,-3.4,0],'FHP motors: capacitor-run, universal (series), shaded-pole',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const a=t*4;xs.forEach(x=>b.L([[x+1.5,.45*cos(a),.45*sin(a)],[x+1.5,-.45*cos(a),-.45*sin(a)]],{c:COL.ink,w:2.6}))});
  }}
];


}

{
/* ---- pack: beee-b.js ---- */
/* Extra 3D diagram steps — BEEE (beee) Units 4, 5, 6. Plain browser JS, no libraries. */
(function(){

const INK=COL.ink,RED=COL.red,TEAL=COL.teal,GOLD=COL.gold,BLUE=COL.blue,GREEN=COL.green,GRAY=COL.gray,PAPER=COL.paper;
/* ---- private drawing helpers (circuit symbols; all in the z = 0 plane) ---- */
const txt=(B,x,y,s,o)=>B.T([x,y,0],s,o);
const w=(B,x0,x1,y,o)=>B.L([[x0,y,0],[x1,y,0]],Object.assign({c:INK,w:2.2},o));            // horizontal wire
const wv=(B,x,y0,y1,o)=>B.L([[x,y0,0],[x,y1,0]],Object.assign({c:INK,w:2.2},o));            // vertical wire
const rz=(B,x,y0,y1,n,o)=>{const p=[[x,y0,0]];for(let k=0;k<n;k++)p.push([x+(k%2?-.2:.2),y0+(y1-y0)*(k+.5)/n,0]);p.push([x,y1,0]);B.L(p,Object.assign({c:INK,w:2.2},o))}; // vertical resistor
const dio=(B,p,q,o={})=>{const s=o.s||.28,c=o.c||INK,u=v3.norm(v3.sub(q,p)),n=[-u[1],u[0],0],m=v3.lerp(p,q,.5),P=(r,k)=>[r[0]+n[0]*k,r[1]+n[1]*k,0];
 const a=v3.add(m,v3.mul(u,-s*.6)),b=v3.add(m,v3.mul(u,s*.6));
 B.P([P(a,s*.8),P(a,-s*.8),b],{f:c,a:.85,nostroke:1});
 B.L([P(b,s*.8),P(b,-s*.8)],{c,w:2.6});
 if(o.z)B.L([P(b,s*.95).map((v,k)=>v-u[k]*s*.4),P(b,s*.7),P(b,-s*.7),P(b,-s*.95).map((v,k)=>v+u[k]*s*.4)],{c,w:2.4});
 if(o.led){B.A([m[0]+.1,m[1]+.35,0],[m[0]+.42,m[1]+.7,0],{c:RED,w:1.8});B.A([m[0]-.28,m[1]+.28,0],[m[0]+.04,m[1]+.63,0],{c:RED,w:1.8})}};
const bat=(B,x,y0,y1)=>{const h=y1-y0;B.L([[x-.3,y0+h*.3,0],[x+.3,y0+h*.3,0]],{c:INK,w:2.6});B.L([[x-.16,y0+h*.7,0],[x+.16,y0+h*.7,0]],{c:INK,w:2.6});wv(B,x,y0,y0+h*.3);wv(B,x,y0+h*.7,y1)}; // + at y0
const ac=(B,x,y,r)=>{B.C([x,y,0],r,{n:'z',c:INK,w:2.2});B.F(u=>[x+u*r*.6,y+r*.45*sin(u*PI*1.6),0],-1,1,{c:INK,w:1.8,seg:20})};
const gnd=(B,x,y)=>{B.L([[x-.35,y,0],[x+.35,y,0]],{c:INK,w:2.2});B.L([[x-.2,y-.16,0],[x+.2,y-.16,0]],{c:INK,w:2.2});B.L([[x-.08,y-.32,0],[x+.08,y-.32,0]],{c:INK,w:2.2})};
const capV=(B,x,y)=>{B.L([[x-.3,y+.09,0],[x+.3,y+.09,0]],{c:INK,w:2.4});B.L([[x-.3,y-.09,0],[x+.3,y-.09,0]],{c:INK,w:2.4})};
const capH=(B,x,y)=>{B.L([[x-.09,y+.3,0],[x-.09,y-.3,0]],{c:INK,w:2.4});B.L([[x+.09,y+.3,0],[x+.09,y-.3,0]],{c:INK,w:2.4})};
const coil=(B,x,y0,y1)=>B.F(u=>[x+.2*sin(u),y0+(y1-y0)*u/(4*PI),0],0,4*PI,{c:INK,w:2.2,seg:40});
const trs=(B,x,y,kind)=>{const c=INK;B.C([x,y,0],.5,{n:'z',c,w:2.2});B.L([[x-.14,y+.3,0],[x-.14,y-.3,0]],{c,w:3});B.L([[x-.75,y,0],[x-.14,y,0]],{c,w:2.2});
 B.L([[x-.14,y+.15,0],[x+.3,y+.45,0]],{c,w:2.2});wv(B,x+.3,y+.45,y+.85);
 const e0=[x-.14,y-.15,0],e1=[x+.3,y-.45,0];if(kind==='NPN')B.A(e0,e1,{c,w:2.2});else B.A(e1,e0,{c,w:2.2});
 wv(B,x+.3,y-.45,y-.85);return{b:[x-.75,y],c:[x+.3,y+.85],e:[x+.3,y-.85]}};
const lamp=(B,x,y,on)=>{B.C([x,y,0],.3,{n:'z',f:on?GOLD:null,c:INK,w:2.2,a:.9});B.L([[x-.2,y-.2,0],[x+.2,y+.2,0]],{c:INK,w:1.8});B.L([[x-.2,y+.2,0],[x+.2,y-.2,0]],{c:INK,w:1.8})};
const sw=(B,x,y,open)=>{B.D([x,y,0],.06,{f:INK});B.D([x+.6,y,0],.06,{f:INK});B.L([[x,y,0],[x+.6,y+(open?.3:0),0]],{c:INK,w:2.2})};
const along=(P,s)=>{let tot=0;const L=[];for(let k=0;k<P.length-1;k++){const d=Math.hypot(P[k+1][0]-P[k][0],P[k+1][1]-P[k][1]);L.push(d);tot+=d}let d=s*tot;
 for(let k=0;k<L.length;k++){if(d<=L[k]){const u=L[k]?d/L[k]:0;return[P[k][0]+(P[k+1][0]-P[k][0])*u,P[k][1]+(P[k+1][1]-P[k][1])*u,0]}d-=L[k]}
 return[P[P.length-1][0],P[P.length-1][1],0]};
const wave=(B,fn,x0,x1,y0,o)=>B.F(x=>[x,y0+fn(x),0],x0,x1,Object.assign({seg:100},o));
const gate=(B,x,y,k)=>{const c=INK,ob=k==='NAND'||k==='NOR',ib=k==='ORB'||k==='ANDB',base=(k==='NAND'||k==='ANDB')?'AND':(k==='NOR'||k==='ORB')?'OR':k;
 if(k==='NOT'){B.L([[x-.95,y,0],[x-.5,y,0]],{c,w:2.2});B.P([[x-.5,y+.35,0],[x-.5,y-.35,0],[x+.15,y,0]],{f:c,a:.85,nostroke:1});B.C([x+.23,y,0],.08,{n:'z',c,w:2});B.L([[x+.31,y,0],[x+.8,y,0]],{c,w:2.2});return}
 const bx=base==='XOR'?-.62:-.5,ex=bx-(ib?.16:0);[.18,-.18].forEach(dy=>{B.L([[x-.95,y+dy,0],[x+ex,y+dy,0]],{c,w:2.2});if(ib)B.C([x+ex+.08,y+dy,0],.08,{n:'z',c,w:1.8})});
 if(base==='AND'){B.L([[x-.5,y+.35,0],[x-.5,y-.35,0]],{c,w:2.2});B.L([[x-.5,y+.35,0],[x-.1,y+.35,0]],{c,w:2.2});B.L([[x-.5,y-.35,0],[x-.1,y-.35,0]],{c,w:2.2});B.F(a=>[x-.1+.45*cos(a),y+.35*sin(a),0],-PI/2,PI/2,{c,w:2.2,seg:20})}
 else{if(base==='XOR')B.F(u=>[x-.62+.2*(1-u*u),y+.35*u,0],-1,1,{c,w:2.2,seg:16});B.F(u=>[x-.5+.2*(1-u*u),y+.35*u,0],-1,1,{c,w:2.2,seg:16});B.F(u=>[x-.5+.85*cos(u*PI/2),y+.35*u,0],-1,1,{c,w:2.2,seg:20})}
 B.L([[x+.35,y,0],[x+.35+(ob?.07:.0),y,0]],{c,w:2.2});if(ob)B.C([x+.35+.15,y,0],.08,{n:'z',c,w:2});B.L([[x+.35+(ob?.23:0),y,0],[x+.8,y,0]],{c,w:2.2})};
const card=(B,cx,cy,w,h,title,lines,col,note)=>{B.P([[cx-w/2,cy+h/2,0],[cx+w/2,cy+h/2,0],[cx+w/2,cy-h/2,0],[cx-w/2,cy-h/2,0]],{f:PAPER,a:.55,c:col||GOLD,w:1.6});
 // texts stay horizontal while the card's bottom edge slopes down to the right, so the lowest line
 // needs a bottom margin that grows with its width (about 0.3 px of edge per px of text)
 const top=cy+h/2,bot=cy-h/2,n=lines.length,low=note||lines[n-1],yn=bot+.45+low.length*(note?.025:.023)*(cx>0?1:.5);
 if(note){const g=Math.min(.7,Math.max(.5,(top-.85-.6-yn)/(n-1)));txt(B,cx,yn,note,{b:1,sz:13,c:RED});
  lines.forEach((s,k)=>txt(B,cx,yn+.6+g*(n-1-k),s,{sz:13}))}
 else{const g=Math.min(.7,Math.max(.5,(top-.85-yn)/(n-1)));let y0=top-.85;if(y0-g*(n-1)<yn)y0=yn+g*(n-1);lines.forEach((s,k)=>txt(B,cx,y0-g*k,s,{sz:13}))}
 txt(B,cx,top-.3,title,{b:1,sz:14,c:col||INK})};
/* ======================= UNIT 4 — Semiconductor Devices ======================= */
PACK['beee:3']=[
{tp:0,t:'Intrinsic silicon: electrons and holes in equal pairs',
 d:'Pure (intrinsic) silicon is a poor conductor: almost every valence electron is locked in a bond and only heat frees a few electron–hole pairs, so n = p = nᵢ. The free electron is negative; the hole it leaves behind acts as a positive charge, and both carry current. Exam line: silicon sits between conductors and insulators (band gap ≈ 1.1 eV), and heating it creates more pairs.',
 draw(B,i){
  txt(B,0,2.2,'INTRINSIC Si: ELECTRONS = HOLES',{b:1,sz:23});
  const gx=[-4.6,-3.5,-2.4],gy=[-.6,.3,1.2];
  gy.forEach(y=>B.L([[gx[0]-.35,y,0],[gx[2]+.35,y,0]],{c:GRAY,w:1.6}));
  gx.forEach(x=>B.L([[x,gy[0]-.35,0],[x,gy[2]+.35,0]],{c:GRAY,w:1.6}));
  gx.forEach(x=>gy.forEach(y=>B.D([x,y,0],.17,{f:INK})));
  txt(B,-3.5,-1.4,'free electron (−)',{c:RED,b:1,sz:16});
  txt(B,-3.5,-2.0,'hole = missing electron, +',{c:GOLD,b:1,sz:15});
  txt(B,-3.5,-2.8,'holes hop: a bound electron',{sz:15});
  txt(B,-3.5,-3.4,'jumps in, so the hole moves',{sz:15});
  B.X([3.5,1.3,0],[3.6,.5,.3],{f:BLUE,a:.25});txt(B,3.5,1.3,'conduction band: empty',{sz:14});
  B.X([3.5,-.3,0],[3.6,.5,.3],{f:TEAL,a:.25});txt(B,3.5,-.3,'valence band: full',{sz:14});
  B.A([1.6,-.05,0],[1.6,1.05,0],{c:RED,w:2.4});txt(B,1.5,.5,'heat frees a pair',{sz:14,c:GRAY,a:'right'});
  txt(B,3.5,.5,'band gap ≈ 1.1 eV',{c:RED,b:1,sz:16});
  txt(B,3.5,-1.4,'n = p = nᵢ',{b:1,sz:21,c:RED});
  txt(B,3.5,-2.0,'nᵢ ≈ 1.5 × 10¹⁰ per cm³',{sz:15});
  txt(B,3.5,-2.8,'small gap → semiconductor',{sz:15,c:GRAY});
  txt(B,3.5,-3.4,'Si 1.1 eV · Ge 0.67 eV',{sz:15,c:GRAY});
  B.dyn((t,b)=>{const k=Math.floor(t/1.6),u=(t%1.6)/1.6,S=[[gx[2],gy[2]],[gx[1],gy[2]],[gx[1],gy[1]],[gx[0],gy[1]]],hp=S[k%4],hq=S[(k+1)%4];
   b.C([hp[0],hp[1],0],.11,{n:'z',c:GOLD,w:2.4});
   b.D([hq[0]+(hp[0]-hq[0])*u,hq[1]+(hp[1]-hq[1])*u,0],.09,{f:RED});
   b.D([-3.5+1.6*sin(t*.9),.3+1.1*sin(t*1.3+1),0],.1,{f:RED})});
 }},
{tp:0,t:'Doping: n-type (donors) and p-type (acceptors)',
 d:'Add about one impurity atom per million silicon atoms (doping). A donor such as phosphorus or arsenic has five valence electrons and gives one up: n-type, where electrons are the majority carriers and holes the minority. An acceptor such as boron has three and leaves a hole: p-type, with holes in the majority. Trap: both crystals are still electrically neutral, because every free charge is balanced by a fixed ion of the opposite sign.',
 draw(B,i){
  txt(B,0,2.2,'EXTRINSIC Si: DONORS OR ACCEPTORS',{b:1,sz:23});
  const lat=(b,cx,skip)=>{const gx=[cx-1.1,cx,cx+1.1],gy=[-1.1,-.2,.7];
   gy.forEach(y=>b.L([[gx[0]-.3,y,0],[gx[2]+.3,y,0]],{c:GRAY,w:1.6}));
   gx.forEach(x=>b.L([[x,gy[0]-.3,0],[x,gy[2]+.3,0]],{c:GRAY,w:1.6}));
   gx.forEach((x,i)=>gy.forEach((y,j)=>{if(!skip(i,j))b.D([x,y,0],.16,{f:INK})}))};
  const sk=(i,j)=>(i===1&&j===2)||(i===0&&j===0);
  lat(B,-3.3,sk);B.D([-3.3,.7,0],.25,{f:BLUE});B.D([-4.4,-1.1,0],.25,{f:BLUE});
  txt(B,-2.9,.35,'+',{b:1,sz:15,c:GOLD});txt(B,-3.9,-.65,'+',{b:1,sz:15,c:GOLD});
  txt(B,-3.3,1.2,'n-type: donors (P, As)',{b:1,sz:18,c:BLUE});
  txt(B,-3.3,-1.9,'donor gives a free electron',{sz:15,c:GRAY});
  txt(B,-3.3,-2.5,'majority: electrons',{b:1,sz:16,c:RED});
  txt(B,-3.3,-3.1,'minority: holes',{sz:15});
  lat(B,3.3,sk);B.D([3.3,.7,0],.25,{f:RED});B.D([2.2,-1.1,0],.25,{f:RED});
  txt(B,3.7,.35,'−',{b:1,sz:15,c:GOLD});txt(B,2.7,-.65,'−',{b:1,sz:15,c:GOLD});
  txt(B,3.3,1.2,'p-type: acceptors (B)',{b:1,sz:18,c:RED});
  txt(B,3.3,-1.9,'acceptor leaves a hole',{sz:15,c:GRAY});
  txt(B,3.3,-2.5,'majority: holes',{b:1,sz:16,c:RED});
  txt(B,3.3,-3.1,'minority: electrons',{sz:15});
  txt(B,-3.3,-3.8,'free charge + fixed ion = 0',{b:1,sz:14});txt(B,3.3,-3.8,'so the crystal stays neutral',{b:1,sz:14});
  B.dyn((t,b)=>{for(let k=0;k<3;k++)b.D([-4.3+1.9*((t*.25+k*.33)%1),-.7+.5*sin(t*1.3+k*2.1)+k*.55,0],.1,{f:RED});
   for(let k=0;k<3;k++)b.C([2.3+1.9*((t*.2+k*.37)%1),-.7+.45*sin(t*1.1+k*2.4)+k*.6,0],.1,{n:'z',c:GOLD,w:2.4})});
 }},
{tp:1,t:'p-n junction: diffusion builds the depletion layer',
 d:'Join p and n and the majority carriers diffuse across: holes from p into n, electrons from n into p. Each one that leaves uncovers a fixed ion (negative acceptor ions on the p edge, positive donor ions on the n edge), and this strip without free carriers is the depletion layer. Its field pushes the holes back, so diffusion stops, leaving a barrier potential of about 0.7 V for silicon and 0.3 V for germanium.',
 draw(B,i){
  txt(B,0,2.2,'p-n JUNCTION: DEPLETION LAYER',{b:1,sz:23});
  B.P([[-6,-1.3,0],[-.8,-1.3,0],[-.8,.9,0],[-6,.9,0]],{f:RED,a:.12,c:RED,w:1.6});
  B.P([[.8,-1.3,0],[6,-1.3,0],[6,.9,0],[.8,.9,0]],{f:BLUE,a:.12,c:BLUE,w:1.6});
  txt(B,-3.4,1.15,'p: holes majority',{c:RED,b:1,sz:17});
  txt(B,3.4,1.15,'n: electrons majority',{c:BLUE,b:1,sz:17});
  txt(B,0,1.15,'depletion layer',{c:GOLD,b:1,sz:15});
  [-.6,.05,.7].forEach(y=>{B.D([-.5,y,0],.13,{f:GOLD});txt(B,-.5,y,'−',{b:1,sz:13});B.D([.5,y,0],.13,{f:GOLD});txt(B,.5,y,'+',{b:1,sz:13})});
  [-4.6,-3.3,-2.0].forEach((x,k)=>B.C([x,.4-k*.6,0],.1,{n:'z',c:RED,w:1.8}));
  [2.0,3.3,4.6].forEach((x,k)=>B.D([x,.4-k*.6,0],.1,{f:BLUE}));
  [-3.9,-2.6].forEach((x,k)=>B.D([x,.1-k*.8,0],.08,{f:BLUE}));
  [2.6,3.9].forEach((x,k)=>B.C([x,.1-k*.8,0],.09,{n:'z',c:RED,w:1.6}));
  B.A([.3,-.95,0],[-.3,-.95,0],{c:INK,w:2.2});
  txt(B,0,-1.8,'barrier ≈ 0.7 V (Si), 0.3 V (Ge)',{b:1,sz:17,c:RED});
  txt(B,0,-2.4,'diffusion leaves fixed ions behind',{sz:15});
  txt(B,0,-3.0,'their field stops further diffusion',{sz:15});
  w(B,3.9,4.3,-3.75);dio(B,[4.3,-3.75,0],[4.7,-3.75,0]);w(B,4.7,5.3,-3.75);
  txt(B,4.7,-3.3,'anode (p) → cathode (n)',{sz:14,c:GRAY});
  B.dyn((t,b)=>{const g=Math.min(1,t/3),wd=.8*g;
   b.P([[-wd,-1.3,0],[wd,-1.3,0],[wd,.9,0],[-wd,.9,0]],{f:GOLD,a:.4,c:GOLD,w:1.2});
   for(let k=0;k<2;k++){const u=(t*.6+k*1.7)%3.4,rc=1.8+(1-g)*1.6,x=-2.6+(u<rc?u:2*rc-u);b.C([x,.35-k*1.2,0],.1,{n:'z',c:RED,w:2})}
   for(let k=0;k<2;k++){const u=(t*.6+k*1.7+1.2)%3.4,rc=1.8+(1-g)*1.6,x=2.6-(u<rc?u:2*rc-u);b.D([x,-.95+k*1.2,0],.09,{f:BLUE})}});
 }},
{tp:2,t:'Forward and reverse bias: the barrier hill',
 d:'Picture the junction as a hill of height about 0.7 V that majority carriers must climb. Forward bias (+ on p, − on n) cancels part of it: the hill shrinks to 0.7 − V, the depletion layer thins and a large current flows (mA). Reverse bias adds to it: the hill grows to 0.7 + V, the layer widens, and only the few minority carriers, rolling downhill, give the tiny leakage current (µA). Write both heights and both current sizes.',
 draw(B,i){
  txt(B,0,2.2,'BIAS CHANGES THE BARRIER HEIGHT',{b:1,sz:23});
  const h=(x,cx,H)=>-.4+H*exp(-pow((x-cx)/.8,2));
  const pan=(cx,H,wd,lab,lc,sub,fwd)=>{
   B.F(x=>[x,h(x,cx,H),0],cx-2.1,cx+2.1,{c:INK,w:2.4,seg:60});
   B.P([[cx-wd,-.62,0],[cx+wd,-.62,0],[cx+wd,-.4,0],[cx-wd,-.4,0]],{f:GOLD,a:.5,nostroke:1});
   B.L([[cx-2.3,-.4,0],[cx+2.3,-.4,0]],{c:GRAY,w:1.4});
   txt(B,cx-1.8,.1,'p',{b:1,sz:18,c:RED});txt(B,cx+1.8,.1,'n',{b:1,sz:18,c:BLUE});
   txt(B,cx,1.5,lab,{b:1,sz:17,c:lc});txt(B,cx-1.3,.6,'hill = '+sub,{b:1,sz:16,c:lc});
   wv(B,cx-2.0,-.9,-.4);wv(B,cx+2.0,-.9,-.4);w(B,cx-2.0,cx-.15,-.9);w(B,cx+.15,cx+2.0,-.9);
   B.L([[cx-.15,fwd?-.72:-.8,0],[cx-.15,fwd?-1.08:-1.0,0]],{c:INK,w:2.6});B.L([[cx+.15,fwd?-.8:-.72,0],[cx+.15,fwd?-1.0:-1.08,0]],{c:INK,w:2.6});
   txt(B,cx-.5,-1.3,fwd?'+':'−',{b:1,sz:16});txt(B,cx+.5,-1.3,fwd?'−':'+',{b:1,sz:16});
   txt(B,cx,-1.9,fwd?'thin layer → current (mA)':'wide layer → leakage (µA)',{b:1,sz:15,c:lc});
   txt(B,cx,-2.5,fwd?'majority carriers cross':'minority carriers roll down',{sz:14,c:GRAY})};
  pan(-3.2,.5,.3,'forward: + on p, − on n',GREEN,'0.7 − V',true);pan(3.2,1.0,.7,'reverse: − on p, + on n',RED,'0.7 + V',false);
  txt(B,0,-3.7,'low hill: many cross · high hill: few leak',{sz:15});
  B.dyn((t,b)=>{for(let k=0;k<3;k++){const x=-5.3+((t*.8+k*1.35)%4.2);b.D([x,h(x,-3.2,.5)+.12,0],.1,{f:RED})}
   for(let k=0;k<2;k++){const u=(t*.8+k*2.0)%4.0;if(u<2.4){const x=u<1.2?1.1+u*1.1:2.42-(u-1.2)*1.1;b.D([x,h(x,3.2,1.0)+.12,0],.1,{f:RED})}}
   for(let k=0;k<2;k++){const u=(t*.7+k*2.0)%4.0,x=5.3-u*1.0;b.D([x,h(x,3.2,1.0)+.12,0],.09,{f:BLUE})}});
 }},
{tp:3,t:'Temperature effects: lower knee, more leakage',
 d:'Draw the diode curve twice, cold and hot. The forward curve shifts left: the knee voltage falls by about 2 mV for every °C, so at the same 0.7 V a hot diode conducts far more current. The reverse leakage rises even faster, roughly doubling every 10 °C, because heat creates more minority carriers. Exam line: a diode that warms up conducts more easily, and germanium (knee ≈ 0.3 V) leaks much more than silicon.',
 draw(B,i){
  txt(B,0,2.2,'HOTTER DIODE: KNEE ↓, LEAKAGE ↑',{b:1,sz:23});
  const O=[-.6,-.9],k=3.4,Vk=T=>.7-.002*(T-25),fw=T=>V=>[O[0]+V*k,Math.min(O[1]+2.2,O[1]+exp((V-Vk(T))*8)*.1),0];
  B.A([O[0]-3.0,O[1],0],[O[0]+3.7,O[1],0],{c:INK,w:2});B.A([O[0],O[1]-1.3,0],[O[0],O[1]+2.4,0],{c:INK,w:2});
  txt(B,O[0]+3.75,O[1]+.35,'V',{b:1,sz:16,a:'left'});txt(B,O[0]-.1,O[1]+2.4,'I',{b:1,sz:16,a:'right'});
  B.F(fw(25),-1.0,1.15,{c:INK,w:2.4,seg:70});B.F(fw(100),-1.0,1.15,{c:RED,w:2.6,seg:70});
  B.L([[O[0]-3.0,O[1]-.08,0],[O[0],O[1]-.08,0]],{c:INK,w:2});B.L([[O[0]-3.0,O[1]-1.0,0],[O[0],O[1]-1.0,0]],{c:RED,w:2.4});
  const x7=O[0]+.7*k,x5=O[0]+.55*k;
  B.L([[x7,O[1],0],[x7,-1.1,0]],{c:GRAY,d:[4,3],w:1.4});B.L([[x5,O[1],0],[x5,-1.7,0]],{c:RED,d:[4,3],w:1.4});
  txt(B,x7+.05,-1.1,'knee 0.7 V at 25 °C',{sz:14,a:'left'});txt(B,x5+.05,-1.7,'knee 0.55 V at 100 °C',{sz:14,c:RED,a:'left'});
  txt(B,-2.3,-1.55,'leakage (magnified)',{sz:13,c:GRAY});
  txt(B,3.0,-2.5,'knee falls ≈ 2 mV per °C',{b:1,sz:15,c:RED});txt(B,3.0,-3.1,'leakage doubles every 10 °C',{sz:15});
  txt(B,-3.6,-2.5,'Si knee ≈ 0.7 V · Ge 0.3 V',{sz:15});txt(B,-3.6,-3.1,'a hot diode conducts more',{sz:15,c:GRAY});
  B.L([[-5.6,.9,0],[-2.4,.9,0]],{c:GRAY,w:2});B.L([[-5.6,1.0,0],[-5.6,.8,0]],{c:GRAY,w:2});B.L([[-2.4,1.0,0],[-2.4,.8,0]],{c:GRAY,w:2});
  txt(B,-5.6,1.25,'25 °C',{sz:14,a:'left',c:GRAY});txt(B,-2.4,1.25,'100 °C',{sz:14,a:'right',c:GRAY});
  B.dyn((t,b)=>{const T=25+75*(.5+.5*sin(t*.8)),xk=O[0]+Vk(T)*k;
   b.F(fw(T),-1.0,1.15,{c:TEAL,w:2,seg:70});b.L([[xk,O[1],0],[xk,.3,0]],{c:TEAL,d:[4,3],w:1.6});b.D([xk,O[1]+.1,0],.11,{f:TEAL});
   b.D([-5.6+3.2*(T-25)/75,.9,0],.14,{f:RED})});
 }},
{tp:3,t:'Breakdown: avalanche versus Zener',
 d:'Reverse-bias a diode far enough and it breaks down at a fixed voltage VBR: the current shoots up while the voltage stays constant. Avalanche breakdown (lightly doped junctions, above about 6 V): one fast carrier knocks out an electron–hole pair, and these knock out more. Zener breakdown (heavily doped junctions, below about 5 V): the intense field across a thin layer pulls electrons straight through. Zener diodes are built to work here, with a series resistor.',
 draw(B,i){
  txt(B,0,2.2,'AVALANCHE AND ZENER BREAKDOWN',{b:1,sz:23});
  const pan=(cx,wd,title,tc,layer)=>{B.P([[cx-2.0,-.1,0],[cx+2.0,-.1,0],[cx+2.0,1.2,0],[cx-2.0,1.2,0]],{f:BLUE,a:.1,c:BLUE,w:1.4});
   B.P([[cx-2.0,-.1,0],[cx-wd,-.1,0],[cx-wd,1.2,0],[cx-2.0,1.2,0]],{f:RED,a:.12,c:RED,w:1.4});
   B.P([[cx-wd,-.1,0],[cx+wd,-.1,0],[cx+wd,1.2,0],[cx-wd,1.2,0]],{f:GOLD,a:.4,c:GOLD,w:1.4});
   txt(B,cx,1.5,title,{b:1,sz:19,c:tc});txt(B,cx-1.6,.55,'p',{b:1,sz:16,c:RED});txt(B,cx+1.6,.55,'n',{b:1,sz:16,c:BLUE});
   txt(B,cx,-.5,layer,{sz:14,c:GOLD,b:1})};
  pan(-3.2,.55,'AVALANCHE',RED,'wide depletion layer');pan(3.2,.18,'ZENER',TEAL,'very thin layer');
  txt(B,-3.2,-1.1,'lightly doped junction',{sz:15});txt(B,-3.2,-1.7,'VBR above ≈ 6 V',{b:1,sz:16,c:RED});
  txt(B,-3.2,-2.4,'a fast carrier knocks out',{sz:14});txt(B,-3.2,-3.0,'more electron–hole pairs',{sz:14});
  txt(B,3.2,-1.1,'heavily doped junction',{sz:15});txt(B,3.2,-1.7,'VBR below ≈ 5 V',{b:1,sz:16,c:TEAL});
  txt(B,3.2,-2.4,'strong field pulls electrons',{sz:14});txt(B,3.2,-3.0,'straight through (tunnelling)',{sz:14});
  txt(B,0,-3.9,'I rises sharply, V stays ≈ VBR',{b:1,sz:15});
  B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3;
   for(let L=0;L<=k;L++){const m=1<<L;for(let j=0;j<m;j++){const x=-3.65+.9*(j+.5)/m,y=1.0-L*.5;b.D([x,y,0],.1,{f:RED});if(L>0){const px=-3.65+.9*((j>>1)+.5)/(m/2);b.L([[px,y+.5,0],[x,y,0]],{c:GRAY,w:1.4})}}}
   for(let j=0;j<4;j++){const x=4.3-((t*1.2+j*.5)%2.2);b.D([x,1.0-j*.5,0],.09,{f:BLUE})}});
 }},
{tp:4,t:'Half-wave rectifier: one diode, Vdc = Vm/π',
 d:'A transformer steps the mains down, a single diode passes only the positive half-cycles, and the load receives pulses separated by gaps. The average is Vdc = Vm/π = 0.318 Vm, the ripple factor is 1.21 and the efficiency only 40.6 %, with ripple at the supply frequency f. The diode must withstand a peak inverse voltage PIV = Vm when it is off. Example: Vm = 10 V gives Vdc = 3.18 V.',
 draw(B,i){
  txt(B,0,2.2,'HALF-WAVE RECTIFIER: ONE DIODE',{b:1,sz:23});
  const xL=-5.6,xR=-1.6,yT=1.3,yB=-.7,yM=.3;
  w(B,xL,-4.0,yT);dio(B,[-4.0,yT,0],[-3.2,yT,0]);w(B,-3.2,xR,yT);
  wv(B,xR,yT,.75);rz(B,xR,.75,-.15,6);wv(B,xR,-.15,yB);w(B,xR,xL,yB);
  wv(B,xL,yB,yM-.35);wv(B,xL,yM+.35,yT);ac(B,xL,yM,.35);
  txt(B,-3.6,.85,'D',{b:1,sz:17});txt(B,xR+.3,yM,'R_L',{b:1,sz:17,a:'left'});
  txt(B,xL,yT+.4,'ac in',{sz:14,c:GRAY});txt(B,xR+.3,yT-.2,'+',{b:1,sz:16,c:RED});txt(B,xR+.3,yB+.2,'−',{b:1,sz:16,c:BLUE});
  txt(B,-3.6,-1.5,'one diode → one direction',{b:1,sz:15,c:RED});
  txt(B,-3.6,-2.2,'PIV = Vm · ripple at f',{sz:15});
  txt(B,-3.6,-2.9,'output: pulses with gaps',{sz:15,c:GRAY});
  const x0=.4,x1=6.0,y0=-.1,A=1.0,f=x=>sin(2*PI*(x-x0)/2.8);
  B.L([[x0,y0,0],[x1+.2,y0,0]],{c:GRAY,w:1.4});
  wave(B,x=>A*f(x),x0,x1,y0,{c:GRAY,w:1.5});wave(B,x=>Math.max(0,A*f(x)),x0,x1,y0,{c:RED,w:3});
  B.L([[x0,y0+A/PI,0],[x1,y0+A/PI,0]],{c:TEAL,d:[6,4],w:2});
  txt(B,1.1,1.2,'Vm',{sz:14,c:GRAY});
  txt(B,3.2,-1.1,'Vdc = Vm/π = 0.318 Vm',{b:1,sz:16,c:TEAL});
  txt(B,3.2,-1.8,'ripple factor 1.21',{b:1,sz:15,c:RED});txt(B,3.2,-2.5,'efficiency 40.6 %',{b:1,sz:15,c:RED});
  txt(B,3.2,-3.2,'grey: input · red: output',{sz:14,c:GRAY});
  B.dyn((t,b)=>{const xd=x0+(t*.9)%(x1-x0),v=Math.max(0,A*f(xd));b.D([xd,y0+v,0],.12,{f:RED});
   if(v>.05){const P=[[xL,yM+.35],[xL,yT],[-4,yT],[-3.2,yT],[xR,yT],[xR,.75],[xR,-.15],[xR,yB],[xL,yB],[xL,yM-.35]];for(let k=0;k<3;k++)b.D(along(P,(t*.5+k/3)%1),.09,{f:RED})}});
 }},
{tp:5,t:'Full-wave bridge: four diodes, Vdc = 2Vm/π',
 d:'Four diodes in a ring steer every half-cycle through the load the same way: D1 and D3 conduct on one half, D2 and D4 on the other. Both halves are used, so Vdc = 2Vm/π = 0.636 Vm, the ripple factor drops to 0.48, the efficiency rises to 81.2 % and the ripple frequency doubles to 2f. Each diode sees a PIV of only Vm, but two diodes conduct at once, so expect two knee drops (about 1.4 V) in the output.',
 draw(B,i){
  txt(B,0,2.2,'BRIDGE RECTIFIER: FOUR DIODES',{b:1,sz:23});
  const cx=-3.7,cy=.4,T=[cx,cy+1.1,0],Bo=[cx,cy-1.1,0],L=[cx-1.5,cy,0],R=[cx+1.5,cy,0];
  const arm=(p,q,nm,sx,sy)=>{B.L([p,q],{c:INK,w:2.2});dio(B,p,q);txt(B,(p[0]+q[0])/2+sx,(p[1]+q[1])/2+sy,nm,{sz:13,c:GRAY})};
  arm(L,T,'D1',-.25,.2);arm(R,T,'D2',.25,.2);arm(Bo,R,'D3',.25,-.2);arm(Bo,L,'D4',-.25,-.2);
  wv(B,cx,cy+1.1,cy+.5);rz(B,cx,cy+.5,cy-.5,6);wv(B,cx,cy-.5,cy-1.1);
  txt(B,cx+.25,cy,'R_L',{b:1,sz:14,a:'left'});
  w(B,L[0],cx-2.2,cy);wv(B,cx-2.2,cy-2.0,cy);w(B,cx-2.2,cx+2.2,cy-2.0);wv(B,cx+2.2,cy-2.0,cy);w(B,cx+2.2,R[0],cy);ac(B,cx,cy-2.0,.35);
  txt(B,cx+.3,cy+.85,'+',{b:1,sz:15,c:RED});txt(B,cx+.3,cy-.85,'−',{b:1,sz:15,c:BLUE});
  txt(B,cx,cy-2.45,'ac secondary',{sz:13,c:GRAY});
  txt(B,cx,-3.1,'D1+D3 or D2+D4 conduct',{b:1,sz:15,c:RED});txt(B,cx,-3.7,'both halves, same direction',{sz:14,c:GRAY});
  const x0=.6,x1=6.0,y0=-.2,A=1.0,f=x=>sin(2*PI*(x-x0)/2.7);
  B.L([[x0,y0,0],[x1+.2,y0,0]],{c:GRAY,w:1.4});
  wave(B,x=>A*f(x),x0,x1,y0,{c:GRAY,w:1.5});wave(B,x=>A*abs(f(x)),x0,x1,y0,{c:RED,w:3});
  B.L([[x0,y0+A*.636,0],[x1,y0+A*.636,0]],{c:TEAL,d:[6,4],w:2});txt(B,1.28,.95,'Vm',{sz:14,c:GRAY});
  txt(B,3.3,-.9,'Vdc = 2Vm/π = 0.636 Vm',{b:1,sz:16,c:TEAL});txt(B,3.3,-1.6,'ripple 0.48 · η 81.2 %',{b:1,sz:15,c:RED});
  txt(B,3.3,-2.3,'ripple frequency = 2f',{sz:14});txt(B,3.3,-3.0,'PIV = Vm per diode',{sz:14});txt(B,3.3,-3.6,'two diode drops ≈ 1.4 V',{sz:14,c:GRAY});
  B.dyn((t,b)=>{const xd=x0+(t*.9)%(x1-x0),sg=f(xd)>0;
   if(sg){dio(b,L,T,{c:GOLD,s:.36});dio(b,Bo,R,{c:GOLD,s:.36})}else{dio(b,R,T,{c:GOLD,s:.36});dio(b,Bo,L,{c:GOLD,s:.36})}
   const ld=[[cx,cy+.5],[cx,cy-.5]],PA=[[cx,cy-2.0],[cx-2.2,cy-2.0],[cx-2.2,cy],L,T,...ld,Bo,R,[cx+2.2,cy],[cx+2.2,cy-2.0],[cx,cy-2.0]],
    PB=[[cx,cy-2.0],[cx+2.2,cy-2.0],[cx+2.2,cy],R,T,...ld,Bo,L,[cx-2.2,cy],[cx-2.2,cy-2.0],[cx,cy-2.0]];
   for(let k=0;k<4;k++)b.D(along(sg?PA:PB,(t*.45+k/4)%1),.09,{f:RED});b.D([xd,y0+A*abs(f(xd)),0],.12,{f:RED})});
 }},
{tp:5,t:'Centre-tap full-wave: two diodes, PIV = 2Vm',
 d:'A centre-tapped secondary provides two equal halves. D1 conducts when the upper half is positive, D2 when the lower half is positive, and both send current through the load in the same direction. The averages match the bridge: Vdc = 2Vm/π, ripple factor 0.48, ripple frequency 2f. The differences to write: it needs a costlier centre-tapped transformer, only one diode conducts at a time (one knee drop), and each diode must withstand PIV = 2Vm.',
 draw(B,i){
  txt(B,0,2.2,'CENTRE-TAP FULL-WAVE RECTIFIER',{b:1,sz:23});
  wv(B,-6.0,-.3,-.7);wv(B,-6.0,.3,.7);ac(B,-6.0,0,.3);w(B,-6.0,-5.5,.7);w(B,-6.0,-5.5,-.7);
  coil(B,-5.5,-.7,.7);coil(B,-4.7,-1.0,1.0);B.L([[-5.25,-.9,0],[-5.25,.9,0]],{c:GRAY,w:2});B.L([[-5.1,-.9,0],[-5.1,.9,0]],{c:GRAY,w:2});
  w(B,-4.7,-3.9,1.0);dio(B,[-3.9,1.0,0],[-3.3,1.0,0]);w(B,-3.3,-1.6,1.0);
  w(B,-4.7,-3.9,-1.0);dio(B,[-3.9,-1.0,0],[-3.3,-1.0,0]);w(B,-3.3,-1.6,-1.0);wv(B,-1.6,1.0,-1.0);
  w(B,-1.6,-2.3,0);zig(B,-2.3,-3.6,0,0,6,.2,{c:INK,w:2.2});w(B,-3.6,-4.7,0);
  txt(B,-3.6,1.35,'D1',{b:1,sz:15});txt(B,-3.6,-1.35,'D2',{b:1,sz:15});txt(B,-2.95,.4,'R_L',{b:1,sz:15});
  txt(B,-4.1,-.5,'centre tap = −',{sz:13});txt(B,-5.5,1.05,'primary',{sz:13,c:GRAY});txt(B,-4.7,1.35,'secondary',{sz:13,c:GRAY});
  txt(B,-6.0,-1.05,'ac in',{sz:13,c:GRAY});txt(B,-1.45,.6,'+',{b:1,sz:15,c:RED});
  txt(B,-3.5,-2.1,'one diode per half-cycle',{b:1,sz:15,c:RED});txt(B,-3.5,-2.8,'needs a centre-tapped transformer',{sz:13,c:GRAY});
  const x0=.6,x1=6.0,y0=-.2,A=1.0,f=x=>sin(2*PI*(x-x0)/2.7);
  B.L([[x0,y0,0],[x1+.2,y0,0]],{c:GRAY,w:1.4});wave(B,x=>A*f(x),x0,x1,y0,{c:GRAY,w:1.5});wave(B,x=>A*abs(f(x)),x0,x1,y0,{c:RED,w:3});
  B.L([[x0,y0+A*.636,0],[x1,y0+A*.636,0]],{c:TEAL,d:[6,4],w:2});
  txt(B,3.3,-.9,'Vdc = 2Vm/π · ripple 0.48',{b:1,sz:15,c:TEAL});txt(B,3.3,-1.6,'ripple frequency 2f · η 81.2 %',{sz:14});
  txt(B,3.3,-2.3,'centre-tap: PIV = 2Vm',{b:1,sz:15,c:RED});txt(B,3.3,-3.0,'bridge: PIV = Vm, two drops',{sz:14});txt(B,3.3,-3.6,'centre-tap: one diode drop',{sz:14});
  B.dyn((t,b)=>{const xd=x0+(t*.9)%(x1-x0),sg=f(xd)>0;
   dio(b,sg?[-3.9,1.0,0]:[-3.9,-1.0,0],sg?[-3.3,1.0,0]:[-3.3,-1.0,0],{c:GOLD,s:.36});
   const P1=[[-4.7,1.0],[-3.9,1.0],[-3.3,1.0],[-1.6,1.0],[-1.6,0],[-2.3,0],[-3.6,0],[-4.7,0],[-4.7,1.0]],
    P2=[[-4.7,-1.0],[-3.9,-1.0],[-3.3,-1.0],[-1.6,-1.0],[-1.6,0],[-2.3,0],[-3.6,0],[-4.7,0],[-4.7,-1.0]];
   for(let k=0;k<4;k++)b.D(along(sg?P1:P2,(t*.45+k/4)%1),.09,{f:RED});b.D([xd,y0+A*abs(f(xd)),0],.12,{f:RED})});
 }},
{tp:5,t:'Half-wave versus full-wave: the comparison table',
 d:'This table is the expected exam answer. Half-wave: one diode, Vdc = Vm/π, efficiency 40.6 %, ripple factor 1.21, ripple frequency f, PIV = Vm. Full-wave, bridge or centre-tap: four or two diodes, Vdc = 2Vm/π, efficiency 81.2 %, ripple factor 0.48, ripple frequency 2f. Only the PIV differs between the two full-wave circuits: Vm per diode in the bridge, 2Vm in the centre-tap. Learn the rows in this order.',
 draw(B,i){
  txt(B,0,2.2,'RECTIFIERS SIDE BY SIDE',{b:1,sz:23});
  const xs=[-6.0,-2.4,1.2,6.0],ys=[1.6,1.0,.4,-.2,-.8,-1.4,-2.0,-2.6];
  xs.forEach(x=>B.L([[x,ys[0],0],[x,ys[7],0]],{c:INK,w:1.8}));ys.forEach(y=>B.L([[xs[0],y,0],[xs[3],y,0]],{c:INK,w:1.8}));
  B.P([[xs[1],ys[0],0],[xs[3],ys[0],0],[xs[3],ys[1],0],[xs[1],ys[1],0]],{f:GOLD,a:.25,nostroke:1});
  B.P([[xs[2],ys[1],0],[xs[3],ys[1],0],[xs[3],ys[7],0],[xs[2],ys[7],0]],{f:TEAL,a:.1,nostroke:1});
  const yc=k=>(ys[k]+ys[k+1])/2;
  txt(B,-.6,yc(0),'half-wave',{b:1,sz:17,c:RED});txt(B,3.6,yc(0),'full-wave',{b:1,sz:17,c:TEAL});
  [['diodes','1','2 (CT) or 4 (bridge)'],['Vdc','Vm/π = 0.318 Vm','2Vm/π = 0.636 Vm'],['efficiency','40.6 %','81.2 %'],['ripple factor','1.21','0.48'],['ripple freq.','f','2f'],['PIV per diode','Vm','Vm bridge · 2Vm CT']]
   .forEach((r,k)=>{txt(B,-5.9,yc(k+1),r[0],{a:'left',sz:14,b:1});txt(B,-.6,yc(k+1),r[1],{sz:15,c:RED});txt(B,3.6,yc(k+1),r[2],{sz:15,c:TEAL})});
  txt(B,0,-3.3,'50 Hz mains: ripple 50 Hz or 100 Hz',{sz:15});
  txt(B,0,-3.9,'Vdc = average value over one cycle',{sz:14,c:GRAY});
  B.dyn((t,b)=>{const y=yc(Math.floor(t/1.1)%7);b.P([[xs[0]+.03,y+.27,0],[xs[3]-.03,y+.27,0],[xs[3]-.03,y-.27,0],[xs[0]+.03,y-.27,0]],{f:RED,a:.18,nostroke:1})});
 }},
{tp:6,t:'Capacitor filter: charge at the peaks, discharge between',
 d:'Connect a capacitor across the load. It charges to the peak Vm while the diode conducts, then supplies the load by discharging slowly until the next peak arrives, so the output becomes nearly flat DC with a small sawtooth ripple. A larger capacitor or a lighter load makes the ripple smaller, and a full-wave rectifier helps because peaks come twice as often. Approximation: peak-to-peak ripple ≈ I/(2fC) for full-wave and I/(fC) for half-wave.',
 draw(B,i){
  txt(B,0,2.2,'CAPACITOR FILTER: SMOOTHING',{b:1,sz:23});
  bx(B,[-4.8,.5,0],[1.4,1.1,.3],'rectifier',COL.gold,{sz:14});
  w(B,-4.1,-1.6,.9);w(B,-4.1,-1.6,.1);wv(B,-3.3,.9,.69);capV(B,-3.3,.5);wv(B,-3.3,.31,.1);
  wv(B,-2.0,.9,.72);rz(B,-2.0,.72,.28,4);wv(B,-2.0,.28,.1);
  txt(B,-3.6,.5,'C',{b:1,sz:17,a:'right'});txt(B,-1.8,.5,'R_L',{b:1,sz:17,a:'left'});
  txt(B,-3.8,1.2,'+',{b:1,sz:15,c:RED});txt(B,-3.8,-.2,'−',{b:1,sz:15,c:BLUE});
  txt(B,-3.4,-.8,'C charges to Vm at peaks',{b:1,sz:15});txt(B,-3.4,-1.5,'then feeds R_L till the next',{sz:14,c:GRAY});
  txt(B,-3.4,-2.2,'bigger C → smaller ripple',{b:1,sz:15,c:RED});txt(B,-3.4,-2.9,'lighter load → smaller too',{sz:14,c:GRAY});
  const x0=.6,x1=5.8,y0=-1.1,f=x=>sin(2*PI*(x-x0)/2.5),per=1.25,pk=x0+per/2,vr=s=>x=>{const d=((x-pk)%per+per)%per;return Math.max(1.6*abs(f(x)),1.6-s*d/per)};
  B.L([[x0,y0,0],[x1+.2,y0,0]],{c:GRAY,w:1.4});wave(B,vr(1.0),x0,x1,y0,{c:GRAY,w:1.6,d:[5,4]});wave(B,vr(.25),x0,x1,y0,{c:RED,w:3});
  txt(B,1.25,.75,'Vm',{sz:14,c:GRAY});txt(B,1.9,1.3,'C small (grey)',{sz:14,c:GRAY,b:1});txt(B,4.6,1.3,'C large (red)',{sz:14,c:RED,b:1});
  B.A([5.95,y0+1.6,0],[5.95,y0+1.35,0],{c:RED,w:1.8});txt(B,6.08,y0+1.48,'ΔV',{sz:14,c:RED,b:1,a:'left'});
  txt(B,3.2,-2.0,'ΔV ≈ I/(2fC) peak-to-peak',{sz:15});txt(B,3.2,-2.7,'full-wave: peaks twice as often',{sz:14,c:GRAY});txt(B,3.2,-3.4,'→ half the ripple of half-wave',{sz:14,c:GRAY});
  B.dyn((t,b)=>{const xd=x0+(t*.8)%(x1-x0);b.D([xd,y0+vr(.25)(xd),0],.11,{f:RED});if(abs(f(xd))>.93)b.D([-3.3,.5,0],.14,{f:GOLD})});
 }},
{tp:7,t:'Zener regulator: the series resistor takes the surplus',
 d:'A Zener diode, reverse-biased into breakdown, is connected across the load with a resistor R in series with the supply. The Zener holds the output at Vz whatever the input or the load does; R absorbs the difference Vin − Vz and the Zener current adjusts itself. Example: Vin = 12 V, Vz = 6 V, R = 200 Ω give I_R = 30 mA; a 600 Ω load takes 10 mA, so the Zener carries the other 20 mA. Rule: I_Z must stay above I_Z(min) and within the diode\'s power limit.',
 draw(B,i){
  txt(B,0,2.2,'ZENER REGULATOR: Vout = Vz',{b:1,sz:23});
  bat(B,-5.4,1.1,-1.0);w(B,-5.4,-4.6,1.1);zig(B,-4.6,-3.3,1.1,0,6,.2,{c:INK,w:2.2});w(B,-3.3,-2.4,1.1);
  wv(B,-2.4,1.1,.75);dio(B,[-2.4,.15,0],[-2.4,.75,0],{z:1});wv(B,-2.4,.15,-1.0);
  w(B,-2.4,-1.4,1.1);wv(B,-1.4,1.1,.6);rz(B,-1.4,.6,-.6,6);wv(B,-1.4,-.6,-1.0);w(B,-1.4,-5.4,-1.0);
  txt(B,-5.4,1.45,'Vin',{b:1,sz:16});txt(B,-3.95,1.45,'R',{b:1,sz:17});txt(B,-1.4,1.45,'Vout',{b:1,sz:16,c:GREEN});
  txt(B,-2.15,.45,'Vz',{b:1,sz:15,c:RED,a:'left'});txt(B,-1.15,-.1,'R_L',{b:1,sz:16,a:'left'});
  txt(B,-2.4,-1.4,'Zener (reverse)',{sz:13,c:GRAY});txt(B,-5.4,-1.4,'unregulated dc in',{sz:13,c:GRAY});
  txt(B,-3.4,-2.1,'Zener holds Vout at Vz',{b:1,sz:15,c:RED});txt(B,-3.4,-2.8,'R drops the surplus Vin − Vz',{sz:14,c:GRAY});txt(B,-3.4,-3.5,'I_Z adjusts to keep it there',{sz:14,c:GRAY});
  txt(B,3.3,1.5,'Vin: varies',{b:1,sz:15,c:RED});B.L([[1.0,-.6,0],[5.6,-.6,0]],{c:GREEN,w:3.4});txt(B,3.3,-.3,'Vout = Vz: steady',{b:1,sz:15,c:GREEN});
  txt(B,3.3,-1.4,'e.g. Vin 12 V · Vz 6 V',{sz:15});txt(B,3.3,-2.1,'R 200 Ω → I_R = 30 mA',{b:1,sz:15,c:GOLD});
  txt(B,3.3,-2.8,'R_L 600 Ω → I_L = 10 mA',{sz:14});txt(B,3.3,-3.5,'I_Z = I_R − I_L = 20 mA',{b:1,sz:15});
  B.dyn((t,b)=>{const a=.4+.2*sin(t*1.1);b.F(x=>[x,.8+a*sin(x*1.7+t*.4),0],1.0,5.6,{c:RED,w:2.6,seg:80});
   const P=[[-5.4,1.1],[-4.6,1.1],[-3.3,1.1],[-2.4,1.1],[-2.4,.75],[-2.4,.15],[-2.4,-1.0],[-5.4,-1.0]];
   for(let k=0;k<3;k++)b.D(along(P,(t*(.5+.3*sin(t*1.1))+k/3)%1),.09,{f:GOLD});
   b.D(along([[-2.4,1.1],[-1.4,1.1],[-1.4,.6],[-1.4,-.6],[-1.4,-1.0],[-2.4,-1.0]],(t*.5)%1),.09,{f:GREEN})});
 }},
{tp:8,t:'NPN and PNP: how a transistor is built and biased',
 d:'A BJT has three doped regions and two junctions. NPN: an n-type emitter, a very thin lightly doped p-type base and an n-type collector; PNP is the mirror image. The emitter is the most heavily doped and the base the thinnest, so nearly all carriers cross the base to the collector. In the symbol the emitter arrow shows conventional current: pointing out for NPN, pointing in for PNP. Active mode: base–emitter forward biased, base–collector reverse biased.',
 draw(B,i){
  txt(B,0,2.2,'NPN AND PNP TRANSISTORS',{b:1,sz:23});
  const pan=(cx,kinds,title,tc,arrow)=>{kinds.forEach((k,j)=>{const x=cx+(j-1)*1.5,c=k==='n'?BLUE:RED;B.X([x,.3,0],[j===1?.55:1.25,1.3,.6],{f:c,a:.3});B.T([x,.3,.35],k,{b:1,sz:20,c})});
   txt(B,cx,1.5,title,{b:1,sz:19,c:tc});txt(B,cx-.8,1.15,'J_E',{sz:13,c:GOLD,b:1});txt(B,cx+.8,1.15,'J_C',{sz:13,c:GOLD,b:1});
   txt(B,cx-1.5,-.7,'emitter',{sz:14,b:1});txt(B,cx,-.7,'base',{sz:14,b:1});txt(B,cx+1.5,-.7,'collector',{sz:14,b:1});
   txt(B,cx-1.5,-1.2,'heavy',{sz:13,c:GRAY});txt(B,cx,-1.2,'thin, light',{sz:13,c:GRAY});txt(B,cx+1.5,-1.2,'moderate',{sz:13,c:GRAY});
   txt(B,cx,-1.8,'E–B forward · C–B reverse',{sz:13,c:RED,b:1});
   trs(B,cx-1.9,-2.9,arrow?'NPN':'PNP');txt(B,cx-.9,-2.9,arrow?'emitter arrow points out':'emitter arrow points in',{sz:13,a:'left'})};
  pan(-3.3,['n','p','n'],'NPN',BLUE,true);pan(3.3,['p','n','p'],'PNP',RED,false);
  txt(B,0,-3.8,'arrow = conventional current',{b:1,sz:14});
  B.dyn((t,b)=>{for(let k=0;k<4;k++){const u=((t*.9+k*.5)%2)/2;b.D([-5.4+u*4.2,-.1+(k%3)*.4,0],.09,{f:BLUE});b.D([1.2+u*4.2,-.1+(k%3)*.4,0],.09,{f:RED})}});
 }},
{tp:9,t:'Common-emitter amplifier: bigger, and upside down',
 d:'The emitter is common to the input and output loops. The bias supply V_BB keeps the base–emitter junction forward biased (the Q-point) and V_CC keeps the collector junction reverse biased. A small sine at the base swings the base current; the collector current follows it β times larger, and R_C turns that into a large voltage. The output has the input\'s shape but is much bigger and shifted by 180°: when the base voltage rises, the collector voltage falls.',
 draw(B,i){
  txt(B,0,2.2,'CE AMPLIFIER: INVERTED, BIGGER',{b:1,sz:23});
  trs(B,-3.2,-.4,'NPN');
  wv(B,-2.9,.45,.5);rz(B,-2.9,.5,1.2,5);wv(B,-2.9,1.2,1.4);w(B,-2.9,-1.2,1.4);
  bat(B,-1.2,1.4,-1.25);w(B,-5.6,-1.2,-1.25);gnd(B,-2.9,-1.28);
  w(B,-3.95,-4.5,-.4);capH(B,-4.6,-.4);w(B,-4.7,-5.3,-.4);ac(B,-5.6,-.4,.3);wv(B,-5.6,-.7,-1.25);
  w(B,-2.9,-2.3,.45);capH(B,-2.2,.45);w(B,-2.1,-1.7,.45);B.D([-1.62,.45,0],.07,{f:INK});
  txt(B,-2.65,.85,'R_C',{b:1,sz:15,a:'left'});txt(B,-4.6,-.8,'C1',{sz:13});txt(B,-2.2,.05,'C2',{sz:13});
  txt(B,-5.6,.1,'V_in',{b:1,sz:16});txt(B,-1.55,.8,'Vout',{b:1,sz:16,a:'left'});txt(B,-.85,.4,'V_CC',{b:1,sz:15,a:'left'});
  txt(B,-3.5,-1.9,'V_BB bias: B–E forward',{sz:13,c:GRAY});txt(B,-3.5,-2.6,'Q-point in active region',{b:1,sz:14});txt(B,-3.5,-3.3,'R_C turns I_C into voltage',{sz:13,c:GRAY});
  B.L([[.8,1.1,0],[5.8,1.1,0]],{c:GRAY,d:[4,4],w:1.2});B.L([[.8,-.9,0],[5.8,-.9,0]],{c:GRAY,d:[4,4],w:1.2});
  B.F(x=>[x,1.1+.35*sin((x-.8)*2.4),0],.8,5.8,{c:BLUE,w:2.6,seg:80});B.F(x=>[x,-.9-.9*sin((x-.8)*2.4),0],.8,5.8,{c:RED,w:3,seg:80});
  txt(B,3.3,1.6,'input at base',{b:1,sz:15,c:BLUE});txt(B,3.3,.3,'output at collector',{b:1,sz:15,c:RED});
  txt(B,3.3,-2.1,'same shape, 180° shifted',{b:1,sz:15});txt(B,3.3,-2.8,'gain ≈ R_C / r_e',{b:1,sz:15,c:RED});
  B.dyn((t,b)=>{const xd=.8+(t*.9)%5.0,ph=sin((xd-.8)*2.4);b.D([xd,1.1+.35*ph,0],.11,{f:BLUE});b.D([xd,-.9-.9*ph,0],.12,{f:RED});
   const P=[[-1.2,1.4],[-2.9,1.4],[-2.9,1.2],[-2.9,.5],[-2.9,.45]];for(let k=0;k<2;k++)b.D(along(P,(t*(.5+.3*ph)+k/2)%1),.08,{f:RED})});
 }},
{tp:10,t:'Transistor as a switch: cut-off and saturation',
 d:'Drive an NPN transistor through a base resistor from a voltage source. With the input at 0 V no base current flows: cut-off, I_C ≈ 0 and V_CE ≈ V_CC, an open switch, and the lamp stays off. With the input high the base is overdriven: saturation, V_CE ≈ 0.2 V, a closed switch, and the lamp lights. The active region in between is only for amplifiers. Example: V_CC = 9 V and R_C = 900 Ω give I_C(sat) = 10 mA; with β = 100 the base needs I_B ≥ 0.1 mA.',
 draw(B,i){
  txt(B,0,2.2,'TRANSISTOR AS A SWITCH',{b:1,sz:23});
  bx(B,[-5.6,-.3,0],[1.0,1.0,.3],'V_in',COL.blue,{sz:15});
  w(B,-5.1,-5.0,-.3);zig(B,-5.0,-4.2,-.3,0,6,.2);w(B,-4.2,-4.1,-.3);trs(B,-3.35,-.3,'NPN');
  wv(B,-3.05,.55,.6);lamp(B,-3.05,.9,false);wv(B,-3.05,1.2,1.45);w(B,-3.05,-1.3,1.45);bat(B,-1.3,1.45,-1.15);
  w(B,-5.6,-1.3,-1.15);gnd(B,-3.05,-1.18);wv(B,-5.6,-.8,-1.15);
  txt(B,-4.6,.05,'R_B',{b:1,sz:15});txt(B,-2.7,.9,'lamp',{sz:14,a:'left'});txt(B,-.95,.85,'V_CC = 9 V',{b:1,sz:15,a:'left'});
  txt(B,-5.6,-1.55,'0 V or 5 V',{sz:13,c:GRAY});
  txt(B,-3.6,-2.1,'0 V in → cut-off, lamp off',{b:1,sz:14});txt(B,-3.6,-2.8,'5 V in → saturated, lamp on',{b:1,sz:14});txt(B,-3.6,-3.5,'e.g. V_CC 9 V, R_C 900 Ω',{sz:13,c:GRAY});
  const rx=[1.0,2.6,4.2,5.8],cs=[GRAY,TEAL,RED];
  for(let j=0;j<3;j++)B.P([[rx[j],1.0,0],[rx[j+1],1.0,0],[rx[j+1],.2,0],[rx[j],.2,0]],{f:cs[j],a:.3,c:INK,w:1.6});
  txt(B,1.8,1.35,'cut-off',{b:1,sz:14,c:GRAY});txt(B,3.4,1.35,'active',{b:1,sz:14,c:TEAL});txt(B,5.0,1.35,'saturation',{b:1,sz:14,c:RED});
  sw(B,1.5,.6,true);sw(B,4.7,.6,false);txt(B,3.4,.6,'amplifier',{sz:13,c:TEAL,b:1});
  txt(B,1.8,-.2,'V_CE = V_CC',{sz:14,b:1});txt(B,5.0,-.2,'V_CE ≈ 0.2 V',{sz:14,b:1});
  txt(B,1.8,-.8,'open switch',{sz:13,c:RED,b:1});txt(B,5.0,-.8,'closed switch',{sz:13,c:RED,b:1});
  txt(B,3.4,-1.6,'cut-off = open · saturation = closed',{sz:13,c:GRAY});
  txt(B,3.4,-2.4,'active region: amplifier only',{sz:13,c:GRAY});txt(B,3.4,-3.1,'I_C(sat) = V_CC/R_C = 10 mA',{b:1,sz:14});txt(B,3.4,-3.8,'β = 100 → I_B ≥ 0.1 mA',{b:1,sz:14,c:RED});
  B.dyn((t,b)=>{const k=Math.floor(t/2.2)%2;lamp(b,-3.05,.9,!!k);
   const x0=k?rx[2]:rx[0],x1=k?rx[3]:rx[1];b.P([[x0+.05,1.0,0],[x1-.05,1.0,0],[x1-.05,.2,0],[x0+.05,.2,0]],{f:k?RED:INK,a:.12+.1*sin(t*5),nostroke:1});
   if(k){const P=[[-5.6,-.3],[-5.0,-.3],[-4.2,-.3],[-4.1,-.3],[-3.35,-.3],[-3.05,.35],[-3.05,.6],[-3.05,1.2],[-3.05,1.45],[-1.3,1.45],[-1.3,-1.15],[-3.05,-1.15]];
    for(let j=0;j<4;j++)b.D(along(P,(t*.5+j/4)%1),.09,{f:RED})}});
 }}
];

/* ================= UNIT 5 — Digital, Analog ICs, Measurement, Safety ================= */
PACK['beee:4']=[
{tp:0,t:'Number systems: place values in base 2, 8 and 16',
 d:'Every number system has a base, and each digit is worth its face value times a power of the base. Take the decimal number 25: in binary it is 11001 = 16 + 8 + 1 (powers of 2), in octal 31 = 3 × 8 + 1 (powers of 8), and in hexadecimal 19 = 1 × 16 + 9 (powers of 16). To convert into a base, keep dividing by the base and read the remainders from the bottom up; converting back, add the place values.',
 draw(B,i){
  const rows=[['binary (base 2)',1.4,[16,8,4,2,1],[1,1,0,0,1],'16 + 8 + 1 = 25',BLUE],['octal (base 8)',0,[64,8,1],[0,3,1],'24 + 1 = 25',TEAL],['hex (base 16)',-1.4,[16,1],[1,9],'16 + 9 = 25',RED]];
  rows.forEach(([lab,y,wts,digs,sum,col])=>{txt(B,-5.9,y,lab,{a:'left',b:1,sz:14});
   digs.forEach((d,k)=>{const n=digs.length,x=.6-(n-1-k)*.8;txt(B,x,y+.45,''+wts[k],{sz:13,c:GRAY});B.P([[x-.3,y-.3,0],[x+.3,y-.3,0],[x+.3,y+.3,0],[x-.3,y+.3,0]],{f:GOLD,a:.3,c:GOLD,w:1.4});txt(B,x,y,''+d,{b:1,sz:16,c:col})});
   txt(B,3.4,y,sum,{b:1,sz:14})});
  txt(B,3.4,1.85,'place value above each digit',{sz:13,c:GRAY});
  txt(B,0,-2.6,'value = Σ digit × baseⁿ',{b:1,sz:15});txt(B,0,-3.3,'digits: binary 0,1 · octal 0–7',{sz:13,c:GRAY});txt(B,0,-4.0,'hex 0–9 then A–F (A = 10, F = 15)',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const k=Math.floor(t/1.2)%10;let j=0;rows.forEach(([lab,y,wts,digs])=>{digs.forEach((d,q)=>{if(j===k){const n=digs.length,x=.6-(n-1-q)*.8;b.P([[x-.32,y-.32,0],[x+.32,y-.32,0],[x+.32,y+.32,0],[x-.32,y+.32,0]],{f:RED,a:.35,nostroke:1})}j++})})});
 }},
{tp:0,t:'Binary addition: 1 + 1 = 10, so carry the 1',
 d:'Binary addition has only four rules: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 10 (write 0, carry 1). Add column by column from the right, exactly as in decimal. Example: 1011 + 0110 = 10001, which is 11 + 6 = 17. Check every binary answer by converting back to decimal; the common slip is forgetting the carry that leaves the last column.',
 draw(B,i){
  txt(B,-5.4,1.9,'the four rules',{b:1,sz:15});
  ['0 + 0 = 0','0 + 1 = 1','1 + 0 = 1','1 + 1 = 10'].forEach((s,k)=>txt(B,-5.4,1.3-k*.55,s,{sz:15,b:k===3,c:k===3?RED:INK}));
  txt(B,-5.4,-1.2,'write 0, carry 1',{sz:13,c:RED});txt(B,-5.4,-1.9,'digits: 0 and 1 only',{sz:13,c:GRAY});
  const X=[.6,1.4,2.2,3.0,3.8],A=[1,0,1,1],Bn=[0,1,1,0],C=[1,0,0,0,1];
  X.forEach((x,k)=>{if(k>0){txt(B,x,1.4,'1',{sz:13,c:GOLD,b:1});txt(B,x,.8,''+A[k-1],{sz:16});txt(B,x,.25,''+Bn[k-1],{sz:16,c:BLUE})}txt(B,x,-.55,''+C[k],{sz:16,b:1,c:RED})});
  B.L([[.1,0,0],[4.3,0,0]],{c:INK,w:2});
  [['carry',1.4],['A',.8],['B',.25],['sum',-.55]].forEach(([s,y])=>txt(B,-.1,y,s,{a:'right',sz:13,c:GRAY}));
  txt(B,2.2,-1.4,'11 + 6 = 17 ✓',{b:1,sz:15,c:RED});txt(B,2.2,-2.2,'add from the right, carry left',{sz:13});txt(B,2.2,-2.9,'the last carry becomes a new digit',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const k=Math.floor(t/1.6)%5,c=4-k;for(let j=4;j>=c;j--){const x=X[j];b.P([[x-.35,1.1,0],[x+.35,1.1,0],[x+.35,-.85,0],[x-.35,-.85,0]],{f:GOLD,a:(j===c?.35:.12),nostroke:1})}
   b.D([X[c],-.55,0],.11,{f:RED})});
 }},
{tp:1,t:'AND, OR, NOT: symbols, expressions, truth tables',
 d:'A logic gate produces one output from its inputs. AND (written ·) gives 1 only when every input is 1; OR (written +) gives 1 when at least one input is 1; NOT (written ′ or a bar) inverts a single input. Each gate is fully defined by its truth table, which lists every input combination. For full marks draw the symbol, write the Boolean expression and fill the table.',
 draw(B,i){
  const pan=(x,k,name,expr,rows)=>{gate(B,x,1.3,k);txt(B,x-1.0,1.3+(k==='NOT'?0:.18),'A',{b:1,sz:13,a:'right'});if(k!=='NOT')txt(B,x-1.0,1.3-.18,'B',{b:1,sz:13,a:'right'});txt(B,x+.85,1.3,'Y',{b:1,sz:13,a:'left'});
   txt(B,x,2.0,name,{b:1,sz:15});txt(B,x,.6,expr,{b:1,sz:14,c:RED});txt(B,x,.05,'A B → Y',{sz:13,c:GRAY});rows.forEach((r,j)=>txt(B,x,-.4-j*.45,r,{sz:14}));
   B.dyn((t,b)=>{const q=Math.floor(t/1.3)%rows.length,r=rows[q];b.P([[x-1.0,-.4-q*.45-.2,0],[x+1.0,-.4-q*.45-.2,0],[x+1.0,-.4-q*.45+.2,0],[x-1.0,-.4-q*.45+.2,0]],{f:GOLD,a:.3,nostroke:1});
    b.D([x-.72,1.3+(k==='NOT'?0:.18),0],.07,{f:r[0]==='1'?INK:PAPER});if(k!=='NOT')b.D([x-.72,1.3-.18,0],.07,{f:r[2]==='1'?INK:PAPER});b.D([x+.6,1.3,0],.08,{f:r[6]==='1'?RED:PAPER})})};
  pan(-4.1,'AND','AND gate','Y = A·B',['0 0 → 0','0 1 → 0','1 0 → 0','1 1 → 1']);
  pan(0,'OR','OR gate','Y = A + B',['0 0 → 0','0 1 → 1','1 0 → 1','1 1 → 1']);
  pan(4.1,'NOT','NOT gate (inverter)','Y = A′',['0 → 1','1 → 0']);
  txt(B,0,-3.0,'a truth table lists every input combination',{sz:13,c:GRAY});
 }},
{tp:1,t:'NAND, NOR and XOR: the other three gates',
 d:'NAND is an AND followed by a NOT, and NOR is an OR followed by a NOT; their outputs are the exact opposite of AND and OR, so each table has three 1s. XOR (written ⊕) gives 1 when the inputs differ, that is when an odd number of inputs are 1; it is the sum bit of a half-adder. NAND and NOR are universal gates: either one alone can build AND, OR and NOT, and so any circuit.',
 draw(B,i){
  const pan=(x,k,name,expr,rows)=>{gate(B,x,1.3,k);txt(B,x-1.0,1.48,'A',{b:1,sz:13,a:'right'});txt(B,x-1.0,1.12,'B',{b:1,sz:13,a:'right'});txt(B,x+.85,1.3,'Y',{b:1,sz:13,a:'left'});
   txt(B,x,2.0,name,{b:1,sz:15});txt(B,x,.6,expr,{b:1,sz:14,c:RED});txt(B,x,.05,'A B → Y',{sz:13,c:GRAY});rows.forEach((r,j)=>txt(B,x,-.4-j*.45,r,{sz:14}));
   B.dyn((t,b)=>{const q=Math.floor(t/1.3)%rows.length,r=rows[q];b.P([[x-1.0,-.4-q*.45-.2,0],[x+1.0,-.4-q*.45-.2,0],[x+1.0,-.4-q*.45+.2,0],[x-1.0,-.4-q*.45+.2,0]],{f:GOLD,a:.3,nostroke:1});
    b.D([x-.72,1.48,0],.07,{f:r[0]==='1'?INK:PAPER});b.D([x-.72,1.12,0],.07,{f:r[2]==='1'?INK:PAPER});b.D([x+(k==='XOR'?.6:.6),1.3,0],.08,{f:r[6]==='1'?RED:PAPER})})};
  pan(-4.1,'NAND','NAND = AND + NOT','Y = (A·B)′',['0 0 → 1','0 1 → 1','1 0 → 1','1 1 → 0']);
  pan(0,'NOR','NOR = OR + NOT','Y = (A + B)′',['0 0 → 1','0 1 → 0','1 0 → 0','1 1 → 0']);
  pan(4.1,'XOR','XOR: inputs differ','Y = A ⊕ B',['0 0 → 0','0 1 → 1','1 0 → 1','1 1 → 0']);
  txt(B,0,-2.9,'NAND and NOR are universal gates',{b:1,sz:14,c:RED});txt(B,0,-3.6,'XOR = the sum bit of a half-adder',{sz:13,c:GRAY});
 }},
{tp:2,t:'Boolean algebra: the laws used to simplify',
 d:'Boolean algebra works on 0 and 1 with AND (·), OR (+) and NOT (′). Learn the basic laws: A·1 = A, A·0 = 0, A + 1 = 1, A + 0 = A, A·A = A, A + A = A, A·A′ = 0 and A + A′ = 1. Then absorption, A + A·B = A: a term that is already present absorbs any term that contains it. Simplify the expression before drawing the circuit, because a simpler expression needs fewer gates.',
 draw(B,i){
  txt(B,-4.0,1.8,'basic laws',{b:1,sz:15});
  ['A·1 = A · A·0 = 0','A + 1 = 1 · A + 0 = A','A·A = A · A + A = A','A·A′ = 0 · A + A′ = 1','A + B = B + A · A·B = B·A','A·(B + C) = A·B + A·C'].forEach((s,k)=>txt(B,-4.0,1.2-k*.55,s,{sz:13}));
  txt(B,-4.0,-2.3,'commutative and distributive',{sz:12+1,c:GRAY});
  txt(B,3.2,1.8,'absorption: A + A·B = A',{b:1,sz:14,c:RED});
  txt(B,3.2,1.2,'A   B   A·B   A + A·B',{sz:13,c:GRAY});
  ['0   0   0   0','0   1   0   0','1   0   0   1','1   1   1   1'].forEach((s,k)=>txt(B,3.2,.65-k*.5,s,{sz:14}));
  txt(B,3.2,-1.6,'A + A·B equals A in every row',{sz:13,c:RED});
  txt(B,0,-3.0,'simplify first, then draw the circuit',{b:1,sz:14});txt(B,0,-3.7,'fewer terms → fewer gates → fewer errors',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,y=.65-k*.5;b.P([[2.1,y-.22,0],[4.3,y-.22,0],[4.3,y+.22,0],[2.1,y+.22,0]],{f:GOLD,a:.3,nostroke:1})});
 }},
{tp:2,t:'De Morgan: break the bar and swap the operator',
 d:'De Morgan\'s two theorems let you swap AND for OR under a NOT: (A·B)′ = A′ + B′ and (A + B)′ = A′·B′. In words: complement every variable, break the bar and change · to + (or + to ·). This is why a NAND gate is the same as an OR gate with inverted inputs, and it is the basis of building every gate from NAND alone. Prove each theorem with a four-row truth table.',
 draw(B,i){
  const pan=(x,title,rows,eq,note)=>{txt(B,x,1.8,title,{b:1,sz:15,c:RED});txt(B,x,1.2,'A B | first | second',{sz:12+1,c:GRAY});rows.forEach((s,k)=>txt(B,x,.65-k*.5,s,{sz:14}));
   txt(B,x,-1.2,'the last two columns match',{sz:13,c:RED});gate(B,x-1.3,-2.0,eq[0]);txt(B,x-.2,-2.0,'=',{b:1,sz:16});gate(B,x+1.1,-2.0,eq[1]);txt(B,x,-2.8,note,{sz:13,c:GRAY});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,y=.65-k*.5;b.P([[x-1.3,y-.22,0],[x+1.3,y-.22,0],[x+1.3,y+.22,0],[x-1.3,y+.22,0]],{f:GOLD,a:.3,nostroke:1})})};
  pan(-3.3,'(A·B)′ = A′ + B′',['0 0 |  0  |  1  1','0 1 |  0  |  1  1','1 0 |  0  |  1  1','1 1 |  1  |  0  0'],['NAND','ORB'],'NAND = OR of inverted inputs');
  pan(3.3,'(A + B)′ = A′·B′',['0 0 |  0  |  1  1','0 1 |  1  |  0  0','1 0 |  1  |  0  0','1 1 |  1  |  0  0'],['NOR','ANDB'],'NOR = AND of inverted inputs');
  txt(B,0,-3.5,'break the bar, swap · and +',{b:1,sz:14});txt(B,0,-4.1,'complement every variable as well',{sz:13,c:GRAY});
 }},
{tp:3,t:'LED: a forward-biased diode that gives out light',
 d:'An LED is a p-n junction diode made from gallium arsenide or similar compounds; when forward biased, electrons and holes recombine and release energy as light. It needs about 2 V across it and 10–20 mA, so always use a series resistor: R = (Vs − V_LED)/I. Example: a 5 V supply, a 2 V LED and 10 mA give R = 300 Ω. Reverse biasing gives no light, and too much current destroys it.',
 draw(B,i){
  txt(B,-3.8,1.9,'LED circuit',{b:1,sz:15});
  bat(B,-5.4,1.2,-.8);w(B,-5.4,-4.6,1.2);zig(B,-4.6,-3.4,1.2,0,6,.2);w(B,-3.4,-2.2,1.2);
  dio(B,[-2.2,1.2,0],[-2.2,.5,0],{led:1});wv(B,-2.2,.5,-.8);w(B,-2.2,-5.4,-.8);
  txt(B,-5.4,1.55,'5 V',{b:1,sz:14});txt(B,-4.0,1.55,'R',{b:1,sz:15});txt(B,-1.9,.85,'LED ≈ 2 V',{b:1,sz:13,a:'left'});
  txt(B,-3.8,-1.5,'forward biased: 2 V, 10–20 mA',{sz:13});txt(B,-3.8,-2.1,'no series R → the LED burns out',{b:1,sz:13,c:RED});
  txt(B,3.3,1.5,'R = (Vs − V_LED) / I',{b:1,sz:15});txt(B,3.3,.9,'e.g. 5 V supply, 2 V LED',{sz:13,c:GRAY});txt(B,3.3,.3,'I = 10 mA = 0.01 A',{sz:13});
  txt(B,3.3,-.4,'R = (5 − 2) / 0.01',{b:1,sz:14});txt(B,3.3,-1.0,'= 300 Ω',{b:1,sz:16,c:RED});
  txt(B,3.3,-1.9,'light from electron–hole',{sz:13,c:GRAY});txt(B,3.3,-2.4,'recombination at the junction',{sz:13,c:GRAY});txt(B,3.3,-3.2,'red, green, yellow, blue, white',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const P=[[-5.4,1.2],[-4.6,1.2],[-3.4,1.2],[-2.2,1.2],[-2.2,.5],[-2.2,-.8],[-5.4,-.8]];
   for(let k=0;k<3;k++)b.D(along(P,(t*.4+k/3)%1),.09,{f:GOLD});const s=.5+.5*sin(t*4);b.A([-2.1,1.0,0],[-1.7,1.4,0],{c:RED,w:1.8+2*s});b.A([-2.5,.95,0],[-2.1,1.35,0],{c:RED,w:1.8+2*(1-s)})});
 }},
{tp:3,t:'Seven-segment display: segments a–g show the digits',
 d:'A seven-segment display is seven LEDs arranged as a figure 8 and labelled a to g. Lighting the right set shows a digit: all except g gives 0, b and c give 1, a b g e d gives 2, a b c d g gives 3. In a common-cathode type the cathodes are joined to ground and a high level lights a segment; in a common-anode type the anodes join to the supply and a low level lights it.',
 draw(B,i){
  const cx=-3.4,cy=.4,S=1.3,seg={a:[[cx-.5*S,cy+.9*S],[cx+.5*S,cy+.9*S]],b:[[cx+.55*S,cy+.85*S],[cx+.55*S,cy+.05*S]],c:[[cx+.55*S,cy-.05*S],[cx+.55*S,cy-.85*S]],d:[[cx+.5*S,cy-.9*S],[cx-.5*S,cy-.9*S]],e:[[cx-.55*S,cy-.85*S],[cx-.55*S,cy-.05*S]],f:[[cx-.55*S,cy+.05*S],[cx-.55*S,cy+.85*S]],g:[[cx-.5*S,cy],[cx+.5*S,cy]]};
  Object.values(seg).forEach(p=>B.L([p[0].concat(0),p[1].concat(0)],{c:GRAY,w:3}));
  txt(B,cx,cy+1.15*S,'a',{sz:13,c:GRAY});txt(B,cx+.8*S,cy+.45*S,'b',{sz:13,c:GRAY});txt(B,cx+.8*S,cy-.45*S,'c',{sz:13,c:GRAY});txt(B,cx,cy-1.15*S,'d',{sz:13,c:GRAY});
  txt(B,cx-.8*S,cy-.45*S,'e',{sz:13,c:GRAY});txt(B,cx-.8*S,cy+.45*S,'f',{sz:13,c:GRAY});txt(B,cx-.75*S,cy,'g',{sz:13,c:GRAY});
  txt(B,cx,2.2,'segments a to g',{b:1,sz:14});
  txt(B,3.2,1.8,'segments lit for each digit',{b:1,sz:14});['0 → a b c d e f','1 → b c','2 → a b d e g','3 → a b c d g'].forEach((s,k)=>txt(B,3.2,1.2-k*.5,s,{sz:14}));
  txt(B,3.2,-1.1,'common cathode: 1 lights it',{b:1,sz:13});txt(B,3.2,-1.7,'common anode: 0 lights it',{b:1,sz:13});
  txt(B,3.2,-2.5,'seven LEDs in one package',{sz:13,c:GRAY});txt(B,3.2,-3.3,'meters, clocks, counters',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const D=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgcde','abc','abcdefg','abcdfg'],k=Math.floor(t/.9)%10;
   D[k].split('').forEach(s=>{const p=seg[s];b.L([p[0].concat(0),p[1].concat(0)],{c:RED,w:6})})});
 }},
{tp:4,t:'Analog and digital integrated circuits',
 d:'An integrated circuit (IC) puts many transistors, diodes, resistors and capacitors onto one small silicon chip. Analog ICs handle signals that vary continuously: the op-amp 741 (amplifier or comparator), the 555 timer and the 78xx/79xx regulators. Digital ICs handle two-level signals: logic gates such as the 7400 series, counters, registers, memories and microprocessors. Digital circuits reject noise and store data easily; analog ones suit sensors, sound and power.',
 draw(B,i){
  txt(B,-3.3,1.9,'analog ICs',{b:1,sz:16,c:RED});txt(B,3.3,1.9,'digital ICs',{b:1,sz:16,c:BLUE});
  B.F(x=>[x,.9+.45*sin((x+5.6)*2.2),0],-5.6,-1.0,{c:RED,w:2.6,seg:80});B.F(x=>[x,.9+.45*(sin((x-1.0)*2.2)>0?1:-1),0],1.0,5.6,{c:BLUE,w:2.6,seg:60});
  txt(B,-3.3,.1,'continuous values',{sz:13,c:GRAY});txt(B,3.3,.1,'two levels: 0 and 1',{sz:13,c:GRAY});
  ['op-amp 741: amplifier','555 timer','78xx / 79xx regulators'].forEach((s,k)=>txt(B,-3.3,-.7-k*.6,s,{sz:13}));
  ['7400 series logic gates','counters, registers, memory','microprocessors'].forEach((s,k)=>txt(B,3.3,-.7-k*.6,s,{sz:13}));
  txt(B,0,-3.0,'digital: noise-proof, easy to store',{b:1,sz:13});txt(B,0,-3.7,'analog: suits sensors, audio, power',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const x1=-5.6+(t*.8)%4.6,x2=1.0+(t*.8)%4.6;b.D([x1,.9+.45*sin((x1+5.6)*2.2),0],.1,{f:RED});b.D([x2,.9+.45*(sin((x2-1.0)*2.2)>0?1:-1),0],.1,{f:BLUE})});
 }},
{tp:5,t:'IC 7805 and 7912: pins, polarity and the supply chain',
 d:'The 78xx family are fixed positive linear regulators and the 79xx family fixed negative ones; the last two digits give the voltage (7805 → +5 V, 7912 → −12 V). Each has three terminals: input, ground and output. On the 7805 (TO-220 package, front view) pin 1 is IN, 2 GND, 3 OUT; on the 79xx the order is GND, IN, OUT, so always check the datasheet. The input must be about 2 V higher than the output.',
 draw(B,i){
  const chip=(x,name,pins,col)=>{B.X([x,.4,0],[2.1,1.5,.25],{f:GRAY,a:.35,c:INK,w:1.4});B.X([x,1.35,0],[.7,.5,.15],{f:GRAY,a:.7});B.T([x,.4,.15],name,{b:1,sz:15});
   [-.75,0,.75].forEach((dx,k)=>{wv(B,x+dx,-.35,-.9);txt(B,x+dx,-1.3,pins[k],{b:1,sz:13,c:col});txt(B,x+dx,-.6,''+(k+1),{sz:13,c:GRAY})})};
  chip(-3.3,'7805',['IN','GND','OUT'],GREEN);chip(3.3,'7912',['GND','IN','OUT'],RED);
  txt(B,-3.3,1.95,'+5 V regulator',{b:1,sz:14,c:GREEN});txt(B,3.3,1.95,'−12 V regulator',{b:1,sz:14,c:RED});
  txt(B,-3.3,-1.9,'78xx: positive family',{sz:13,c:GRAY});txt(B,3.3,-1.9,'79xx: negative family',{sz:13,c:GRAY});
  const ch=[['transformer',GOLD],['bridge',GOLD],['C filter',GOLD],['7805 → +5 V',GREEN]];ch.forEach(([s,c],k)=>{const x=-4.5+k*3.0;B.P([[x-1.1,-2.3,0],[x+1.1,-2.3,0],[x+1.1,-2.9,0],[x-1.1,-2.9,0]],{f:c,a:.3,c,w:1.4});txt(B,x,-2.6,s,{sz:13,b:1});if(k<3)B.A([x+1.15,-2.6,0],[x+1.85,-2.6,0],{c:INK,w:2})});
  txt(B,0,-3.7,'Vin must be ≥ Vout + 2 V',{sz:13,c:RED});txt(B,0,-4.3,'built-in current limit and thermal shutdown',{sz:13,c:RED});
  B.dyn((t,b)=>{const x=-5.6+((t*.7)%11.2);b.D([x,-2.6,0],.11,{f:RED});const k=Math.floor(t/.8)%3;[-3.3,3.3].forEach(x=>b.D([x+(k-1)*.75,-.9,0],.1,{f:GOLD}))});
 }},
{tp:6,t:'Digital multimeter: ranges and how to connect it',
 d:'A digital multimeter (DMM) measures voltage, current and resistance, and also checks continuity, diodes and transistor gain (hFE). Select the quantity and range on the rotary switch before connecting: voltage is measured in parallel across the element, current in series with it (or with a clamp probe), and resistance only with the circuit switched off. The black lead goes to COM and the red to VΩmA; the 10 A socket is for large currents.',
 draw(B,i){
  const cx=-3.6;B.X([cx,-.4,0],[2.6,4.6,.25],{f:GRAY,a:.2,c:INK,w:1.4});B.X([cx,1.4,.05],[1.8,.7,.1],{f:TEAL,a:.35});B.T([cx,1.4,.15],'12.6',{b:1,sz:14});
  B.C([cx,-.3,0],.55,{n:'z',c:INK,w:2.2});
  const L=['V⎓','V~','Ω','→|','A⎓','A~'],ang=k=>PI/2-k*PI/3;
  L.forEach((s,k)=>{const a=ang(k);B.L([[cx+cos(a)*.6,-.3+sin(a)*.6,0],[cx+cos(a)*.72,-.3+sin(a)*.72,0]],{c:INK,w:1.6});txt(B,cx+cos(a)*1.0,-.3+sin(a)*1.0,s,{sz:13})});
  [-.8,0,.8].forEach((dx,k)=>{B.C([cx+dx,-2.2,0],.12,{n:'z',c:INK,w:2});txt(B,cx+dx,-2.55,['COM','mA','VΩ'][k],{sz:13})});
  txt(B,cx,-3.1,'digital multimeter',{b:1,sz:15});
  txt(B,3.3,1.6,'voltage: in parallel',{b:1,sz:14});txt(B,3.3,1.1,'across the element',{sz:13,c:GRAY});
  txt(B,3.3,.3,'current: in series',{b:1,sz:14});txt(B,3.3,-.2,'break the loop, or use a clamp',{sz:13,c:GRAY});
  txt(B,3.3,-1.0,'resistance: circuit off',{b:1,sz:14});txt(B,3.3,-1.5,'never on a live circuit',{sz:13,c:GRAY});
  txt(B,3.3,-2.3,'leads: black COM, red VΩmA',{sz:13});txt(B,3.3,-3.0,'also: continuity, diode test, hFE',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const a=ang(Math.floor(t/1.1)%6);b.L([[cx,-.3,0],[cx+.5*cos(a),-.3+.5*sin(a),0]],{c:RED,w:4});b.D([cx,-.3,0],.09,{f:RED})});
 }},
{tp:6,t:'CRO: volts/div, time/div and reading a waveform',
 d:'A cathode-ray oscilloscope (CRO) draws the graph of a voltage against time. The volts/div knob sets the vertical scale and the time/div knob the horizontal sweep; focus, intensity and trigger keep the trace sharp and steady. Amplitude = divisions × volts/div, period = divisions × time/div, and f = 1/T. Example: 4 divisions at 2 V/div is 8 V peak-to-peak; 5 divisions at 2 ms/div is 10 ms, so 50 Hz.',
 draw(B,i){
  const cx=-2.9,cy=.6,fx=x=>cy+cos(2*PI*(x+4.9)/3.5);B.P([[-5.0,cy-1.6,0],[-.6,cy-1.6,0],[-.6,cy+1.6,0],[-5.0,cy+1.6,0]],{f:INK,a:.8,nostroke:1});
  for(let k=0;k<=6;k++){B.L([[-4.9+k*.7,cy-1.5,0],[-4.9+k*.7,cy+1.5,0]],{c:PAPER,w:.8});B.L([[-4.9,cy-1.5+k*.5,0],[-.7,cy-1.5+k*.5,0]],{c:PAPER,w:.8})}
  B.F(x=>[x,fx(x),0],-4.9,-.7,{c:RED,w:3,seg:100});
  B.A([-4.9,2.35,0],[-1.4,2.35,0],{c:BLUE,w:1.6});B.A([-1.4,2.35,0],[-4.9,2.35,0],{c:BLUE,w:1.6});B.L([[-4.9,2.15,0],[-4.9,2.5,0]],{c:BLUE,w:1.4});B.L([[-1.4,2.15,0],[-1.4,2.5,0]],{c:BLUE,w:1.4});
  txt(B,-1.3,2.35,'5 div',{sz:13,c:BLUE,a:'left',b:1});
  B.A([-5.3,1.6,0],[-5.3,-.4,0],{c:BLUE,w:1.6});B.A([-5.3,-.4,0],[-5.3,1.6,0],{c:BLUE,w:1.6});B.L([[-5.45,1.6,0],[-5.0,1.6,0]],{c:BLUE,w:1.4});B.L([[-5.45,-.4,0],[-5.0,-.4,0]],{c:BLUE,w:1.4});
  txt(B,-5.5,.6,'4 div',{sz:13,c:BLUE,a:'right',b:1});
  [-5.1,-3.6,-2.1,-.6].forEach((x,k)=>{B.C([x,-1.7,0],.22,{n:'z',c:INK,w:2});txt(B,x,-2.3,['V/div','time/div','focus','trigger'][k],{sz:13})});
  txt(B,3.4,1.8,'volts/div → height',{b:1,sz:14});txt(B,3.4,1.25,'time/div → period',{b:1,sz:14});
  txt(B,3.4,.45,'Vpp = 4 div × 2 V/div',{sz:13});txt(B,3.4,-.05,'= 8 V peak to peak',{sz:13});
  txt(B,3.4,-.8,'T = 5 div × 2 ms/div',{sz:13});txt(B,3.4,-1.3,'= 10 ms, so f = 1/T',{sz:13});txt(B,3.4,-2.0,'f = 50 Hz',{b:1,sz:16,c:RED});
  txt(B,3.4,-2.8,'the CRO shows the shape;',{sz:13,c:GRAY});txt(B,3.4,-3.3,'a DMM only gives a number',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const x=-4.9+(t*.9)%4.2;b.D([x,fx(x),0],.11,{f:GOLD})});
 }},
{tp:7,t:'Sensors and transducers: physical quantity to signal',
 d:'A sensor senses a physical quantity and responds to it; a transducer converts one form of energy into another. Every sensor is a transducer followed by a conditioning circuit (amplifier, bridge or filter) that turns its output into a usable electrical signal. Learn the example bank: thermistor and thermocouple for temperature, LDR for light, LVDT for displacement, strain gauge for force and pressure, microphone for sound.',
 draw(B,i){
  txt(B,-5.6,1.5,'physical quantity',{a:'left',b:1,sz:14});txt(B,-5.6,1.05,'temperature, light, force',{a:'left',sz:13,c:GRAY});
  B.A([-2.0,1.2,0],[-1.3,1.2,0],{c:INK,w:2});bx(B,[-.2,1.2,0],[2.0,.9,.3],'sensor',COL.teal,{sz:14});
  B.A([.8,1.2,0],[1.5,1.2,0],{c:INK,w:2});bx(B,[2.6,1.2,0],[2.0,.9,.3],'conditioning',COL.gold,{sz:13});
  B.A([3.6,1.2,0],[4.3,1.2,0],{c:INK,w:2});bx(B,[5.0,1.2,0],[1.2,.9,.3],'output',COL.green,{sz:13});
  txt(B,0,.1,'examples',{b:1,sz:14});
  ['temperature → thermistor','temperature → thermocouple','light → LDR'].forEach((s,k)=>txt(B,-3.0,-.5-k*.7,s,{sz:13}));
  ['displacement → LVDT','force → strain gauge','sound → microphone'].forEach((s,k)=>txt(B,2.6,-.5-k*.7,s,{sz:13}));
  txt(B,0,-3.2,'sensor senses · transducer converts',{b:1,sz:14});txt(B,0,-3.9,'thermocouple: active · thermistor: passive',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const P=[[-5.4,1.2],[-1.3,1.2],[1.5,1.2],[4.3,1.2],[5.6,1.2]];b.D(along(P,(t*.35)%1),.11,{f:RED});const k=Math.floor(t/1.3)%3;[[-.2,COL.teal],[2.6,COL.gold],[5.0,COL.green]].forEach(([x,c],j)=>{if(j===k)b.X([x,1.2,0],[2.0,.9,.3],{f:c,a:.35})})});
 }},
{tp:8,t:'Power system: the voltage ladder from 11 kV to 230 V',
 d:'Alternators generate power at a moderate 11–25 kV; transformers step it up to 220 or 400 kV for transmission on overhead lines; substations step it down through 33 kV and 11 kV to 415 V three-phase and 230 V single-phase for homes. The reason for high-voltage transmission: for the same power, a higher voltage means a lower current, and line loss is I²R. Example: 10 MW at 220 kV needs about 26 A, but about 525 A at 11 kV.',
 draw(B,i){
  const P=[[-6.0,-1.2],[-3.8,-1.2],[-3.8,1.6],[1.8,1.6],[1.8,-.3],[3.6,-.3],[3.6,-1.0],[4.8,-1.0],[4.8,-1.9],[6.0,-1.9]];
  B.L(P.map(p=>[p[0],p[1],0]),{c:RED,w:3});B.X([-3.8,.2,0],[.5,.5,.3],{f:GOLD,a:.45});B.X([1.8,.65,0],[.5,.5,.3],{f:GOLD,a:.45});
  B.L([[-2.8,1.6,0],[-2.8,1.0,0]],{c:INK,w:2});B.L([[-3.0,1.3,0],[-2.6,1.3,0]],{c:INK,w:2});B.L([[.8,1.6,0],[.8,1.0,0]],{c:INK,w:2});B.L([[.6,1.3,0],[1.0,1.3,0]],{c:INK,w:2});
  txt(B,-4.9,-1.7,'generation 11–25 kV',{sz:13,b:1});txt(B,-4.25,.9,'step-up',{a:'right',sz:13,c:GOLD,b:1});txt(B,-1.0,2.0,'transmission 220 / 400 kV',{sz:13,b:1});
  txt(B,1.45,1.1,'step-down',{a:'right',sz:13,c:GOLD,b:1});txt(B,2.7,.05,'33 kV',{sz:13,a:'left'});txt(B,4.2,-.6,'11 kV → distribution',{sz:13,a:'left'});txt(B,5.4,-2.4,'415 V 3φ · 230 V 1φ',{sz:13,b:1});
  txt(B,0,-2.9,'same power: higher V → lower current',{b:1,sz:14});txt(B,0,-3.6,'line loss ∝ I²R, so transmit at high V',{sz:13,c:GRAY});txt(B,0,-4.0,'e.g. 10 MW: 525 A at 11 kV, 26 A at 220 kV',{sz:13,c:GRAY});
  B.dyn((t,b)=>{for(let k=0;k<3;k++)b.D([-6.0+((t*.4+k/3)%1)*2.2,-1.2,0],.09,{f:GOLD});b.D([-3.8+((t*.15)%1)*5.6,1.6,0],.09,{f:GOLD});
   for(let k=0;k<2;k++)b.D([1.8+((t*.4+k/2)%1)*1.8,-.3,0],.09,{f:GOLD});b.D([3.6+((t*.4)%1)*1.2,-1.0,0],.09,{f:GOLD});b.D([4.8+((t*.4)%1)*1.2,-1.9,0],.09,{f:GOLD})});
 }},
{tp:9,t:'Fuse, MCB, MCCB and RCCB: who protects what',
 d:'Sort protective devices by what they protect and how they reset. A fuse is a thin wire that melts on overcurrent: cheapest, but single-use and slow. An MCB (about 0.5–125 A) trips thermally on overload and magnetically on a short circuit and resets with a switch; it protects house wiring. An MCCB does the same with adjustable trip settings and far higher breaking capacity for industry. An RCCB (ELCB) trips on a few milliamps of earth leakage and protects people.',
 draw(B,i){
  const dev=(x,name,col,kind)=>{B.X([x,.6,0],[2.2,1.6,.5],{f:col,a:.25,c:INK,w:1.6});txt(B,x,1.75,name,{b:1,sz:16,c:col});if(kind==='btn')B.C([x+.6,1.0,0],.14,{n:'z',c:RED,w:2})};
  dev(-4.65,'fuse',RED,'');dev(-1.55,'MCB',TEAL,'');dev(1.55,'MCCB',GOLD,'');dev(4.65,'RCCB (ELCB)',BLUE,'btn');
  [['melts once, cheapest','protects the cable'],['0.5–125 A · resets','thermal + magnetic'],['adjustable trip','high breaking capacity'],['trips on mA leakage','protects people']].forEach((p,k)=>{const x=-4.65+k*3.1;txt(B,x,-.7,p[0],{sz:13,b:1});txt(B,x,-1.3,p[1],{sz:13,c:GRAY})});
  txt(B,0,-2.3,'overcurrent → fuse, MCB, MCCB',{b:1,sz:14});txt(B,0,-3.0,'earth leakage → RCCB (protects people)',{b:1,sz:14,c:RED});txt(B,0,-3.7,'two faults, two devices',{sz:13,c:GRAY});
  B.dyn((t,b)=>{const k=Math.floor(t/2.4)%3,trip=k===1;
   [-1.55,1.55,4.65].forEach(x=>b.X([x,trip?1.4:1.62,0],[.3,.5,.2],{f:k===2?RED:INK,a:.7}));
   if(trip){b.L([[-4.75,.6,0],[-4.55,.6,0]],{c:PAPER,w:5});b.L([[-4.9,.6,0],[-4.75,.6,0]],{c:INK,w:1.4});b.L([[-4.55,.6,0],[-4.4,.6,0]],{c:INK,w:1.4});b.D([-4.65,.6,0],.13,{f:RED})}
   else b.L([[-4.9,.6,0],[-4.75,.6,0],[-4.6,.8,0],[-4.5,.4,0],[-4.4,.8,0],[-4.3,.6,0]],{c:INK,w:1.4});
   if(!trip)[-4.65,-1.55,1.55,4.65].forEach(x=>{for(let j=0;j<2;j++)b.D([x-.9+((t*.5+j/2)%1)*1.8,.6,0],.08,{f:GOLD})})});
 }},
{tp:10,t:'Earthing: plate and pipe methods',
 d:'Earthing joins the exposed metal parts of an installation to earth through a low-resistance electrode, so fault current flows to ground and the protective device trips instead of the case becoming live. Plate earthing: a copper or GI plate about 60 cm × 60 cm, buried upright ≥ 3 m deep in layers of charcoal and salt. Pipe earthing: a GI pipe about 38 mm wide and 2 m long, buried vertically and kept wet through a funnel. Keep the resistance low (ideally ≤ 1 Ω).',
 draw(B,i){
  B.P([[-6.2,.6,0],[6.2,.6,0],[6.2,-3.0,0],[-6.2,-3.0,0]],{f:GOLD,a:.12,nostroke:1});B.L([[-6.2,.6,0],[6.2,.6,0]],{c:INK,w:2});txt(B,5.7,.9,'ground level',{sz:13,c:GRAY});
  bx(B,[0,1.6,0],[2.4,.8,.3],'switchboard',COL.teal,{sz:13});
  B.L([[-1.2,1.2,0],[-1.2,1.0,0],[-3.2,1.0,0],[-3.2,-1.8,0]],{c:GREEN,w:3});B.L([[1.2,1.2,0],[1.2,1.0,0],[3.2,1.0,0],[3.2,.9,0]],{c:GREEN,w:3});
  B.P([[-4.0,-1.6,0],[-2.4,-1.6,0],[-2.4,-3.0,0],[-4.0,-3.0,0]],{f:INK,a:.12,nostroke:1});B.X([-3.2,-2.3,0],[.2,1.0,.9],{f:RED,a:.7});
  B.X([3.2,-.25,0],[.2,2.3,.2],{f:GRAY,a:.8});B.P([[3.0,1.1,0],[3.4,1.1,0],[3.25,.9,0],[3.15,.9,0]],{f:GRAY,a:.6,c:INK,w:1.4});
  txt(B,-2.2,-1.9,'copper or GI plate, 60 × 60 cm',{sz:13,a:'left'});txt(B,-2.2,-2.45,'buried ≥ 3 m in charcoal + salt',{sz:13,a:'left'});
  txt(B,3.5,-.3,'GI pipe 38 mm dia',{sz:13,a:'left'});txt(B,3.5,-.85,'2 m long, vertical',{sz:13,a:'left'});txt(B,3.5,-1.4,'kept wet through a funnel',{sz:13,a:'left'});txt(B,3.5,1.3,'pour water',{sz:13,a:'left',c:BLUE});
  txt(B,0,.25,'earth wire (green)',{sz:13,c:GREEN,b:1});txt(B,0,2.35,'a fault flows to earth, not through you',{b:1,sz:14});
  txt(B,0,-3.5,'low earth resistance → the fuse or MCB trips',{b:1,sz:13});
  B.dyn((t,b)=>{for(let k=0;k<3;k++)b.D([3.2,1.0-((t*.6+k/3)%1)*2.2,0],.06,{f:BLUE});b.D(along([[-1.2,1.2],[-1.2,1.0],[-3.2,1.0],[-3.2,-1.8]],(t*.5)%1),.1,{f:RED})});
 }}
];

/* ======================= UNIT 6 — BEEE Lab (LE 1–16) ======================= */
const meter=(B,x,y,l,r)=>{B.C([x,y,0],r||.28,{n:'z',c:INK,w:2});txt(B,x,y,l,{b:1,sz:13})};
const cro=(B,cx,cy,w,h,fn,col)=>{B.P([[cx-w/2,cy-h/2,0],[cx+w/2,cy-h/2,0],[cx+w/2,cy+h/2,0],[cx-w/2,cy+h/2,0]],{f:INK,a:.8,nostroke:1});B.F(x=>[x,cy+fn(x),0],cx-w/2+.1,cx+w/2-.1,{c:col||RED,w:2.4,seg:60})};
const fan=(B,x,y,a)=>{B.C([x,y,0],.42,{n:'z',c:INK,w:2.2});for(let k=0;k<3;k++){const q=a+k*2*PI/3;B.L([[x,y,0],[x+.36*cos(q),y+.36*sin(q),0]],{c:INK,w:2.6})}};
PACK['beee:5']=[
{tp:0,t:'LE-1: Identify components, verify Ohm\'s law',
 d:'First identify the parts: resistors, capacitors and inductors are passive (they absorb or store energy), batteries and supplies are active, and diodes, LEDs and transistors are active devices that need a supply. Then verify Ohm\'s law on a resistor: connect a dc supply through a rheostat, an ammeter in series and a voltmeter across the resistor, vary the voltage and record V and I. Expected: V/I is constant and equals the resistor value (e.g. 10 Ω).',
 draw(B,i){
  txt(B,-3.5,2.1,'passive components',{b:1,sz:14});
  zig(B,-5.7,-4.6,1.5,0,6,.2);txt(B,-5.15,1.0,'resistor',{sz:13});
  capH(B,-3.7,1.5);w(B,-4.3,-3.8,1.5);w(B,-3.6,-3.1,1.5);txt(B,-3.7,1.0,'capacitor',{sz:13});
  coil(B,-2.3,1.15,1.85);w(B,-3.0,-2.3,1.5);w(B,-2.3,-1.6,1.5);txt(B,-2.3,1.0,'inductor',{sz:13});
  txt(B,-3.5,.45,'active devices',{b:1,sz:14});
  dio(B,[-5.8,-.05,0],[-5.0,-.05,0]);txt(B,-5.4,-.5,'diode',{sz:13});
  dio(B,[-4.1,-.05,0],[-3.3,-.05,0],{led:1});txt(B,-3.7,-.5,'LED',{sz:13});
  trs(B,-2.4,-.05,'NPN');txt(B,-2.4,-1.1,'transistor',{sz:13});
  bat(B,-1.1,-.3,.45);txt(B,-1.1,.8,'battery',{sz:13});
  bat(B,.6,2.2,.4);w(B,.6,2.0,2.2);zig(B,1.1,2.0,2.2,0,6,.2);w(B,2.0,2.2,2.2);meter(B,2.5,2.2,'A');w(B,2.8,4.7,2.2);
  rz(B,3.7,1.9,.7,4);wv(B,3.7,2.2,1.9);wv(B,3.7,.7,.4);wv(B,4.7,.4,1.6);meter(B,4.7,1.3,'V');wv(B,4.7,1.0,.4);w(B,.6,4.7,.4);
  txt(B,.6,2.55,'dc supply',{sz:13});txt(B,1.55,2.55,'rheostat',{sz:13});txt(B,3.45,1.3,'R',{b:1,sz:14,a:'right'});
  card(B,3.5,-1.6,5.0,3.6,'readings (e.g. R = 10 Ω)',['V:  2 V     4 V     6 V','I:  0.2 A   0.4 A   0.6 A','R = V/I = 10 Ω each time'],null,'V/I constant → straight line');
  B.dyn((t,b)=>{const P=[[.6,2.2],[1.1,2.2],[2.0,2.2],[2.2,2.2],[2.8,2.2],[3.7,2.2],[3.7,1.9],[3.7,.7],[3.7,.4],[.6,.4]];for(let k=0;k<3;k++)b.D(along(P,(t*.4+k/3)%1),.09,{f:GOLD})});
 }},
{tp:1,t:'LE-2: Kirchhoff\'s laws in a series-parallel circuit',
 d:'Build a series-parallel circuit: a 12 V supply, R1 = 100 Ω in series with two 200 Ω resistors R2 and R3 in parallel. Measure the current in each branch and the voltage across each resistor, then check the two laws. KCL at node A: current in equals current out, I1 = I2 + I3 (60 mA = 30 mA + 30 mA). KVL around any closed loop: the supply equals the sum of the drops, 12 V = 6 V + 6 V. Small differences come from meter and resistor tolerances.',
 draw(B,i){
  bat(B,-5.6,1.0,-1.0);w(B,-5.6,-4.9,1.0);zig(B,-4.9,-3.7,1.0,0,6,.2);w(B,-3.7,-2.4,1.0);B.D([-2.4,1.0,0],.07,{f:INK});txt(B,-2.4,1.4,'A',{b:1,sz:13});
  wv(B,-2.4,1.0,.7);rz(B,-2.4,.7,-.5,6);wv(B,-2.4,-.5,-1.0);w(B,-2.4,-1.0,-1.0);
  wv(B,-1.0,1.0,.7);rz(B,-1.0,.7,-.5,6);wv(B,-1.0,-.5,-1.0);B.D([-1.0,-1.0,0],.07,{f:INK});txt(B,-1.0,-1.45,'B',{b:1,sz:13});
  w(B,-1.0,-5.6,-1.0);txt(B,-5.6,1.35,'12 V',{b:1,sz:13});
  txt(B,-4.3,1.4,'R₁ 100 Ω',{sz:13,b:1});txt(B,-2.1,.1,'R₂ 200 Ω',{sz:13,b:1,a:'left'});txt(B,-.7,-.1,'R₃ 200 Ω',{sz:13,b:1,a:'left'});
  txt(B,-4.3,.55,'V₁ = 6 V',{sz:13,c:RED});txt(B,-3.0,-1.45,'V₂ = V₃ = 6 V',{sz:13,c:RED});
  card(B,3.7,-.3,5.0,4.6,'what you should find',['I₁ = 60 mA, I₂ = I₃ = 30 mA','KCL at A: 60 = 30 + 30 ✓','V₁ = 6 V, V₂ = V₃ = 6 V','KVL: 12 − 6 − 6 = 0 ✓','e.g. R₁ 100 Ω, R₂ = R₃ 200 Ω'],null,'differences = tolerances');
  B.dyn((t,b)=>{const P1=[[-5.6,1.0],[-4.9,1.0],[-3.7,1.0],[-2.4,1.0]],P2=[[-2.4,1.0],[-2.4,.7],[-2.4,-.5],[-2.4,-1.0],[-1.0,-1.0],[-1.0,-1.0],[-5.6,-1.0]],P3=[[-2.4,1.0],[-1.0,1.0],[-1.0,.7],[-1.0,-.5],[-1.0,-1.0]];
   for(let k=0;k<2;k++){b.D(along(P1,(t*.4+k/2)%1),.09,{f:GOLD});b.D(along(P2,(t*.3+k/2)%1),.09,{f:GOLD})}b.D(along(P3,(t*.3+.5)%1),.09,{f:GOLD})});
 }},
{tp:2,t:'LE-3: Improve the power factor with a capacitor',
 d:'An inductive load (an iron-core choke) draws a lagging current, so its power factor is low. Connect an ac supply with an ammeter, a voltmeter and a wattmeter, then add a capacitor bank in parallel with the choke in steps. Expected: the wattmeter reading P does not change, but the line current I falls and the power factor cosφ = P/(V·I) rises towards 1. Example: at 230 V and 115 W the current drops from 1.0 A (pf 0.5) to 0.6 A (pf 0.83).',
 draw(B,i){
  const yT=.7,yB=-1.1;ac(B,-5.7,-.2,.35);wv(B,-5.7,.15,yT);wv(B,-5.7,-.55,yB);
  w(B,-5.7,-4.88,yT);meter(B,-4.4,yT,'A');w(B,-4.12,-3.28,yT);meter(B,-3.0,yT,'W');w(B,-2.72,1.2,yT);
  B.D([-1.4,yT,0],.07,{f:INK});B.D([.2,yT,0],.07,{f:INK});
  wv(B,-1.4,yT,.45);coil(B,-1.4,.45,-.85);wv(B,-1.4,-.85,yB);
  wv(B,.2,yT,.4);B.D([.2,.4,0],.05,{f:INK});B.D([.2,-.05,0],.05,{f:INK});wv(B,.2,-.05,-.16);capV(B,.2,-.25);wv(B,.2,-.34,yB);
  w(B,1.2,-5.7,yB);wv(B,1.2,.42,yT);wv(B,1.2,-.62,yB);meter(B,1.2,-.1,'V');
  txt(B,-1.4,-1.5,'choke = inductive load',{sz:13});txt(B,.4,-1.5,'C bank',{sz:13,a:'left'});txt(B,.45,.5,'switch',{sz:13,a:'left',c:GRAY});
  card(B,3.9,-.4,4.6,4.2,'readings (e.g. P = 115 W)',['C off: V = 230 V, I = 1.0 A','pf = P/(V·I) = 115/230 = 0.5','C on: I = 0.6 A, P the same','pf = 115/(230 × 0.6) = 0.83','cosφ rises towards 1']);
  txt(B,3.9,-3.55,'the capacitor supplies the lagging VARs',{b:1,sz:13,c:RED});
  B.dyn((t,b)=>{const on=Math.floor(t/3)%2;b.L([[.2,.4,0],[.2+((on?0:.15)),(on?-.05:.05),0]],{c:INK,w:2.2});
   const P=[[-5.7,.15],[-5.7,.7],[-4.4,.7],[-3.0,.7],[-1.4,.7],[-1.4,.45],[-1.4,-.85],[-1.4,-1.1],[-5.7,-1.1],[-5.7,-.55]];for(let k=0;k<(on?2:3);k++)b.D(along(P,(t*(on?.3:.5)+k/3)%1),.09,{f:GOLD});
   if(on)for(let k=0;k<2;k++)b.D(along([[.2,.7],[.2,.4],[.2,-.05],[.2,-.34],[.2,-1.1]],(t*.5+k/2)%1),.09,{f:BLUE})});
 }},
{tp:3,t:'LE-4: Voltage and turns ratio of a transformer',
 d:'Connect a single-phase transformer to an ac supply through a variac. Measure the primary voltage V1 and the secondary voltage V2 with voltmeters at no load, then repeat for several settings. Expected: the ratio K = V2/V1 is constant and equals the turns ratio N2/N1. Example: a 230 V / 115 V transformer with N1 = 400 turns gives K = 0.5, so N2 = 200 turns. On load the secondary voltage sags slightly; that drop is the voltage regulation.',
 draw(B,i){
  ac(B,-5.5,.4,.3);wv(B,-5.5,.7,1.1);w(B,-5.5,-3.4,1.1);wv(B,-5.5,-.1,-.3);w(B,-5.5,-3.4,-.3);
  coil(B,-3.4,-.3,1.1);B.L([[-3.1,-.5,0],[-3.1,1.3,0]],{c:GRAY,w:2});B.L([[-2.95,-.5,0],[-2.95,1.3,0]],{c:GRAY,w:2});coil(B,-2.6,-.3,1.1);
  w(B,-2.6,-1.3,1.1);w(B,-2.6,-1.3,-.3);B.D([-1.3,1.1,0],.06,{f:INK});B.D([-1.3,-.3,0],.06,{f:INK});
  wv(B,-4.3,.68,1.1);wv(B,-4.3,.12,-.3);meter(B,-4.3,.4,'V₁');wv(B,-1.9,.68,1.1);wv(B,-1.9,.12,-.3);meter(B,-1.9,.4,'V₂');
  txt(B,-5.5,-.65,'ac supply',{sz:13,c:GRAY});txt(B,-3.4,-.75,'primary N₁ = 400',{sz:13,b:1});txt(B,-2.6,1.5,'secondary N₂ = 200',{sz:13,b:1});
  card(B,3.6,-.2,5.0,4.4,'readings (e.g. 230/115 V unit)',['measure V₁ and V₂ at no load','V₁ = 230 V, V₂ = 115 V','K = V₂/V₁ = N₂/N₁ = 0.5','N₁ = 400 → N₂ = 200 ✓','on load V₂ sags a little']);
  txt(B,3.6,-3.35,'that sag is the voltage regulation',{b:1,sz:13,c:RED});
  B.dyn((t,b)=>{const P=[[-5.5,.7],[-5.5,1.1],[-3.4,1.1],[-3.4,-.3],[-5.5,-.3],[-5.5,-.1]];for(let k=0;k<2;k++)b.D(along(P,(t*.4+k/2)%1),.09,{f:GOLD});
   const Q=[[-2.6,1.1],[-1.3,1.1],[-1.9,1.1],[-1.9,.68],[-1.9,.12],[-1.9,-.3],[-2.6,-.3],[-2.6,1.1]];b.D(along(Q,(t*.4)%1),.09,{f:BLUE})});
 }},
{tp:4,t:'LE-5: Parts of DC and induction machines (cut-sections)',
 d:'Identify the parts on the cut-section models. DC machine: the stator yoke carries the field poles with their windings, the rotor is the armature with its coils, and the commutator and brushes feed the spinning armature, reversing the current every half turn. Three-phase induction motor: the stator is a laminated core with three-phase windings in slots, and the rotor is a squirrel cage of bars shorted by end rings. No brushes: rugged, little maintenance.',
 draw(B,i){
  const parts=(cx,cy,dc)=>{B.C([cx,cy,0],1.3,{n:'z',c:INK,w:5});for(let k=0;k<4;k++){const a=k*PI/2+PI/4;B.L([[cx+1.0*cos(a),cy+1.0*sin(a),0],[cx+1.3*cos(a),cy+1.3*sin(a),0]],{c:GOLD,w:8})}
   B.C([cx,cy,0],.7,{n:'z',c:INK,w:2.4});for(let k=0;k<8;k++){const a=k*PI/4;B.D([cx+.5*cos(a),cy+.5*sin(a),0],.07,{f:dc?RED:BLUE})}
   B.L([[cx+.7,cy,0],[cx+1.9,cy,0]],{c:INK,w:3});if(dc){B.X([cx+1.2,cy,0],[.3,.3,.3],{f:GRAY,a:.6});B.L([[cx+1.2,cy+.3,0],[cx+1.2,cy+.55,0]],{c:RED,w:3.4});B.L([[cx+1.2,cy-.3,0],[cx+1.2,cy-.55,0]],{c:RED,w:3.4})}};
  txt(B,-2.6,2.2,'DC machine',{b:1,sz:15});parts(-2.6,.3,true);txt(B,2.6,2.2,'induction motor',{b:1,sz:15});parts(2.6,.3,false);
  ['yoke','field poles','rotor','commutator','brushes'].forEach((s,k)=>txt(B,-4.2,.95-k*.5,s,{sz:13,a:'right'}));
  ['stator winding','cage rotor','air gap','shaft','no brushes'].forEach((s,k)=>txt(B,4.2,.95-k*.5,s,{sz:13,a:'left'}));
  B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5,cy=.3;
   if(k===0){b.C([-2.6,cy,0],1.3,{n:'z',c:RED,w:3});b.C([2.6,cy,0],1.3,{n:'z',c:RED,w:3})}
   if(k===1)for(let q=0;q<4;q++){const a=q*PI/2+PI/4;b.L([[-2.6+1.0*cos(a),cy+1.0*sin(a),0],[-2.6+1.3*cos(a),cy+1.3*sin(a),0]],{c:RED,w:8})}
   if(k===2){b.C([-2.6,cy,0],.7,{n:'z',c:RED,w:3});b.C([2.6,cy,0],.7,{n:'z',c:RED,w:3})}
   if(k===3){b.X([-1.4,cy,0],[.3,.3,.3],{f:RED,a:.7});b.L([[3.3,cy,0],[4.5,cy,0]],{c:RED,w:4})}
   if(k===4){b.L([[-1.4,cy+.3,0],[-1.4,cy+.55,0]],{c:RED,w:5});b.L([[-1.4,cy-.3,0],[-1.4,cy-.55,0]],{c:RED,w:5})}});
 }},
{tp:5,t:'LE-6: V–I characteristics of a p-n junction diode',
 d:'Connect the diode in forward bias: a variable dc supply, a rheostat, a milliammeter in series and a voltmeter across the diode. Raise the voltage in small steps and record I for each V, then reverse the supply and repeat with a microammeter. Expected: almost no current below about 0.7 V for silicon (0.3 V for germanium), then a steep rise; in reverse only a few microamperes. Plot I against V and read the static resistance V/I and the dynamic resistance ΔV/ΔI.',
 draw(B,i){
  bx(B,[-5.5,.9,0],[1.2,1.0,.3],'dc supply',COL.blue,{sz:13});
  w(B,-4.9,-4.5,1.2);zig(B,-4.5,-3.3,1.2,0,6,.2);w(B,-3.3,-2.68,1.2);meter(B,-2.4,1.2,'mA');w(B,-2.12,-1.0,1.2);
  wv(B,-1.0,1.2,.5);dio(B,[-1.0,-.1,0],[-1.0,.5,0]);wv(B,-1.0,-.1,-.6);w(B,-1.0,-4.9,-.6);wv(B,-4.9,-.6,.4);
  wv(B,-.1,.48,.9);w(B,-.1,-1.0,.9);meter(B,-.1,.2,'V');wv(B,-.1,-.08,-.35);w(B,-.1,-1.0,-.35);
  txt(B,-3.9,1.55,'rheostat',{sz:13});txt(B,-1.3,.2,'diode',{sz:13,a:'right'});txt(B,-2.6,-1.3,'forward: mA · reverse: µA',{sz:13,c:RED});
  const O=[-4.6,-3.4],k=2.2,fw=V=>[O[0]+V*k,Math.min(O[1]+1.4,O[1]+exp((V-.7)*8)*.1),0];
  B.A([O[0]-2.3,O[1],0],[O[0]+2.6,O[1],0],{c:INK,w:2});B.A([O[0],O[1]-.3,0],[O[0],O[1]+1.6,0],{c:INK,w:2});B.F(fw,-1.0,1.1,{c:RED,w:2.6,seg:60});
  txt(B,O[0]+2.65,O[1]+.3,'V',{b:1,sz:13,a:'left'});txt(B,O[0]-.1,O[1]+1.6,'I',{b:1,sz:13,a:'right'});txt(B,O[0]+.7*k+.1,O[1]-.3,'knee 0.7 V',{sz:13,c:GRAY,a:'left'});
  card(B,3.6,-.2,5.0,4.6,'what you should find',['forward: knee ≈ 0.7 V (Si)','germanium: ≈ 0.3 V','reverse: only µA of leakage','static R = V/I at a point','dynamic r = ΔV/ΔI'],null,'never exceed the rating');
  B.dyn((t,b)=>{const V=-1.0+((t*.5)%2.1),p=fw(V);b.D([p[0],p[1],0],.11,{f:GOLD});const P=[[-4.9,1.2],[-4.5,1.2],[-3.3,1.2],[-2.4,1.2],[-1.0,1.2],[-1.0,.5],[-1.0,-.1],[-1.0,-.6],[-4.9,-.6]];for(let q=0;q<2;q++)b.D(along(P,(t*.4+q/2)%1),.09,{f:GOLD})});
 }},
{tp:6,t:'LE-7: Half-wave and full-wave rectifiers, with and without filter',
 d:'Connect the transformer secondary to a half-wave rectifier (one diode) and then to a bridge rectifier, each with a load resistor. View the output on a CRO, then add a filter capacitor across the load and view it again. Expected: half-wave gives pulses with gaps, Vdc ≈ Vm/π, ripple factor r = 1.21; full-wave gives both halves, Vdc ≈ 2Vm/π, r = 0.48; with the capacitor the output is nearly flat DC with a small ripple at 100 Hz.',
 draw(B,i){
  coil(B,-5.9,-.6,.6);B.L([[-5.6,-.7,0],[-5.6,.7,0]],{c:GRAY,w:2});B.L([[-5.45,-.7,0],[-5.45,.7,0]],{c:GRAY,w:2});coil(B,-5.1,-.6,.6);
  w(B,-5.1,-4.5,.6);w(B,-5.1,-4.5,-.6);bx(B,[-3.9,0,0],[1.2,1.4,.3],'bridge',COL.gold,{sz:13});
  w(B,-3.3,-1.5,.6);w(B,-3.3,-1.5,-.6);rz(B,-2.4,.4,-.4,4);wv(B,-2.4,.6,.4);wv(B,-2.4,-.4,-.6);
  wv(B,-1.5,.6,.29);capV(B,-1.5,.2);wv(B,-1.5,.11,-.6);
  txt(B,-2.15,.85,'R_L',{sz:13,b:1});txt(B,-1.3,.2,'C (filter)',{sz:13,a:'left'});
  bx(B,[-3.4,-1.7,0],[1.6,.9,.3],'CRO',COL.teal,{sz:14});wv(B,-3.8,-1.25,-.6);B.L([[-3.0,-1.25,0],[-3.0,.6,0]],{c:INK,w:2});B.D([-3.0,-.6,0],.0,{f:PAPER});
  const S=[[1.7,1.1,'half-wave',x=>Math.max(0,sin(x*2.4))],[4.6,1.1,'full-wave',x=>abs(sin(x*2.4))],[1.7,-1.2,'half-wave + C',x=>{const d=((x-PI/4.8)%(PI/2.4)+PI/2.4)%(PI/2.4);return Math.max(Math.max(0,sin(x*2.4)),1-.35*d/(PI/2.4)*2)}],[4.6,-1.2,'full-wave + C',x=>{const d=((x-PI/4.8)%(PI/2.4)+PI/2.4)%(PI/2.4);return Math.max(abs(sin(x*2.4)),1-.25*d/(PI/2.4))}]];
  S.forEach(([x,y,l,f])=>{cro(B,x,y,2.4,1.5,u=>.55*f(u));txt(B,x,y-1.05,l,{sz:13,b:1})});
  card(B,-3.1,-4.2,6.0,2.8,'e.g. 12 V ac → Vm ≈ 17 V',['HW: Vdc ≈ Vm/π = 5.4 V, r = 1.21','FW: Vdc ≈ 2Vm/π = 10.8 V, r = 0.48','with C: nearly flat, Vdc ≈ Vm']);
  B.dyn((t,b)=>{S.forEach(([x,y,l,f])=>{const u=-1.1+(t*.8)%2.2;b.D([x+u,y+.55*f(u),0],.09,{f:GOLD})})});
 }},
{tp:7,t:'LE-8: Voltage regulator using a Zener diode',
 d:'Connect a variable dc supply through a series resistor (e.g. 220 Ω) to a Zener diode (e.g. 5.1 V) in reverse across a load rheostat, with voltmeters on the input and output. First vary the input from 8 V to 12 V, then vary the load resistance, noting the output each time. Expected: the output stays at the Zener voltage (about 5.1 V) while the Zener current changes. Line and load regulation are the small changes in Vout per volt of input or per amp of load current.',
 draw(B,i){
  bx(B,[-5.5,0,0],[1.3,1.6,.3],'PSU 0–15 V',COL.blue,{sz:13});
  w(B,-4.85,-3.95,.8);zig(B,-3.95,-2.8,.8,0,6,.2);w(B,-2.8,-2.0,.8);
  wv(B,-2.0,.8,.65);dio(B,[-2.0,.1,0],[-2.0,.65,0],{z:1});wv(B,-2.0,.1,-.8);
  w(B,-2.0,-1.0,.8);w(B,-1.0,-.4,.8);rz(B,-1.0,.7,-.5,6);wv(B,-1.0,.8,.7);wv(B,-1.0,-.5,-.8);
  w(B,-1.0,-.4,-.8);w(B,-1.0,-4.85,-.8);
  wv(B,-4.35,.43,.8);wv(B,-4.35,-.43,-.8);meter(B,-4.35,0,'V₁',.2);wv(B,-.4,.28,.8);wv(B,-.4,-.28,-.8);meter(B,-.4,0,'V₂',.25);
  txt(B,-3.38,1.15,'R 220 Ω',{sz:13,b:1});txt(B,-2.0,-1.15,'Zener 5.1 V',{sz:13});txt(B,-.9,1.15,'load rheostat',{sz:13,b:1});
  card(B,3.6,-.2,5.2,4.6,'observations',['input 8 → 12 V: Vout 5.1 V ± 0.1','load 1 kΩ → 200 Ω: Vout the same','only the Zener current changes','line regulation = ΔVout/ΔVin','load regulation = ΔVout per amp'],null,'keep the series resistor');
  B.dyn((t,b)=>{const v=.5+.4*sin(t*1.3),P=[[-4.85,.8],[-3.95,.8],[-2.8,.8],[-2.0,.8],[-2.0,.65],[-2.0,.1],[-2.0,-.8],[-4.85,-.8]];for(let k=0;k<3;k++)b.D(along(P,(t*v+k/3)%1),.09,{f:GOLD});
   b.D(along([[-2.0,.8],[-1.0,.8],[-1.0,.7],[-1.0,-.5],[-1.0,-.8],[-2.0,-.8]],(t*.3)%1),.09,{f:GREEN});b.F(x=>[x,.8+.15*sin(t*1.3),0],-3.3,-2.85,{c:RED,w:2.4})});
 }},
{tp:8,t:'LE-9: Input and output characteristics of a CE transistor',
 d:'Wire the transistor in common-emitter: V_BB drives the base through a rheostat and a microammeter, V_CC the collector through a rheostat and a milliammeter; voltmeters read V_BE and V_CE. Input characteristic: vary V_BE and note I_B at a fixed V_CE; it looks like a diode curve with a knee near 0.7 V. Output characteristic: fix I_B (e.g. 20, 40, 60 µA) and plot I_C against V_CE; it rises steeply, then stays flat, with I_C ≈ β·I_B.',
 draw(B,i){
  bx(B,[-5.6,.75,0],[1.0,.9,.3],'V_BB',COL.blue,{sz:13});w(B,-5.1,-4.6,.3);zig(B,-4.6,-3.6,.3,0,5,.18);meter(B,-3.1,.3,'µA',.25);w(B,-2.85,-2.2,.3);
  trs(B,-1.45,.3,'NPN');wv(B,-1.15,-.55,-.9);gnd(B,-1.15,-.93);w(B,-1.15,-5.6,-.9);wv(B,-5.6,-.9,.3);
  wv(B,-1.15,1.15,1.5);w(B,-1.15,-.94,1.5);meter(B,-.72,1.5,'mA',.22);w(B,-.5,-.3,1.5);
  bx(B,[.2,1.8,0],[1.0,.8,.3],'V_CC',COL.blue,{sz:13});wv(B,.2,1.4,1.1);rz(B,.2,1.1,.7,3);wv(B,.2,.7,-.9);w(B,.2,-1.15,-.9);
  wv(B,-4.9,.05,.3);wv(B,-4.9,-.9,-.53);meter(B,-4.9,-.24,'V_BE',.28);
  txt(B,-4.1,.65,'rheostat',{sz:13,c:GRAY});txt(B,.4,.9,'rheostat',{sz:13,c:GRAY,a:'left'});
  const O=[1.3,.1];B.A([O[0],O[1],0],[O[0]+3.1,O[1],0],{c:INK,w:2});B.A([O[0],O[1]-.3,0],[O[0],O[1]+1.9,0],{c:INK,w:2});
  [.5,1.0,1.5].forEach((a,k)=>{B.F(x=>[x,O[1]+a*(1-exp(-(x-O[0])*3)),0],O[0],O[0]+3.0,{c:RED,w:2.4,seg:40});txt(B,O[0]+3.2,O[1]+a,''+(k+1)*20+' µA',{sz:13,a:'left',c:GRAY})});
  txt(B,O[0]+3.15,O[1],'V_CE',{sz:13,a:'left'});txt(B,O[0]-.1,O[1]+1.9,'I_C',{sz:13,a:'right'});
  card(B,3.6,-2.2,5.2,2.8,'what you should find',['input: I_B vs V_BE, knee ≈ 0.7 V','output: I_C flat in the active region','I_C ≈ β·I_B, e.g. β ≈ 100']);
  B.dyn((t,b)=>{const k=Math.floor(t/2)%3,a=[.5,1,1.5][k],x=O[0]+((t*.6)%3.0);b.D([x,O[1]+a*(1-exp(-(x-O[0])*3)),0],.11,{f:GOLD});b.D([-.72,1.5,0],.09,{f:RED})});
 }},
{tp:9,t:'LE-10: Logic gates using universal (NAND) gates',
 d:'Place a 7400 quad-NAND IC on the breadboard: pin 14 to +5 V, pin 7 to ground. Connect two switches to the inputs of one NAND gate and an LED with a resistor to its output, then build NOT (both inputs tied), AND (a NAND followed by a NAND inverter) and OR (invert both inputs, then NAND) and read their truth tables from the LEDs. Expected: the outputs match the tables of NOT, AND and OR, proving that NAND alone builds any gate.',
 draw(B,i){
  B.X([-2.4,.4,0],[1.6,2.6,.25],{f:GRAY,a:.15,c:INK,w:1.4});B.T([-2.4,.4,.15],'7400',{b:1,sz:15});txt(B,-2.4,-1.35,'14 = +5 V · 7 = GND',{sz:13});
  [1.2,.4,-.4].forEach(y=>w(B,-3.5,-3.2,y));[1.2,.4,-.4].forEach(y=>w(B,-1.6,-1.3,y));
  sw(B,-5.6,1.2,false);w(B,-5.0,-4.5,1.2);dio(B,[-4.5,1.2,0],[-3.9,1.2,0],{led:1});w(B,-3.9,-3.5,1.2);txt(B,-5.9,1.2,'A',{b:1,sz:14,a:'right'});
  sw(B,-5.6,.4,false);w(B,-5.0,-4.5,.4);dio(B,[-4.5,.4,0],[-3.9,.4,0],{led:1});w(B,-3.9,-3.5,.4);txt(B,-5.9,.4,'B',{b:1,sz:14,a:'right'});
  w(B,-1.6,-1.2,.4);dio(B,[-1.2,.4,0],[-.6,.4,0],{led:1});w(B,-.6,-.3,.4);rz(B,-.3,.4,-.4,3);gnd(B,-.3,-.45);txt(B,-.9,.75,'Y',{b:1,sz:14});
  txt(B,-3.2,-1.95,'LEDs show the logic levels',{sz:13,c:GRAY});
  gate(B,3.2,1.9,'NAND');B.L([[2.6,2.08,0],[2.6,1.72,0]],{c:INK,w:2});txt(B,3.2,1.35,'NOT: tie the inputs',{sz:13,b:1});
  gate(B,2.6,.7,'NAND');w(B,3.4,3.5,.7);gate(B,4.3,.7,'NAND');txt(B,3.4,.1,'AND: NAND + inverter',{sz:13,b:1});
  gate(B,2.3,-.6,'NAND');B.L([[1.7,-.42,0],[1.7,-.78,0]],{c:INK,w:2});gate(B,2.3,-1.3,'NAND');B.L([[1.7,-1.12,0],[1.7,-1.48,0]],{c:INK,w:2});
  B.L([[3.0,-.6,0],[3.3,-.6,0],[3.3,-.85,0],[3.6,-.85,0]],{c:INK,w:2});B.L([[3.0,-1.3,0],[3.3,-1.3,0],[3.3,-1.05,0],[3.6,-1.05,0]],{c:INK,w:2});gate(B,4.3,-.95,'NAND');
  txt(B,3.4,-1.95,'OR: invert inputs, then NAND',{sz:13,b:1});
  txt(B,3.5,-2.5,'LED lit = logic 1, dark = logic 0',{sz:13,c:GRAY});txt(B,3.5,-3.1,'outputs match the truth tables',{b:1,sz:13,c:RED});
  B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4,A=k>>1,Bb=k&1;sw(b,-5.6,1.2,!A);sw(b,-5.6,.4,!Bb);
   b.D([-4.2,1.2,0],.1,{f:A?RED:PAPER});b.D([-4.2,.4,0],.1,{f:Bb?RED:PAPER});b.D([-.9,.4,0],.1,{f:(A&&Bb)?PAPER:RED});
   b.D([2.45,2.08,0],.08,{f:A?INK:PAPER});b.D([2.45,1.72,0],.08,{f:A?INK:PAPER});b.D([3.95,1.9,0],.08,{f:A?PAPER:RED})});
 }},
{tp:10,t:'LE-11: Signal parameters using a CRO',
 d:'Connect a function generator to the CRO input. Set the generator to a 1 kHz sine wave and adjust volts/div and time/div until two or three cycles fill the screen, then count divisions. Expected (e.g.): a wave 4 divisions tall at 2 V/div gives 8 V peak-to-peak, so Vm = 4 V and Vrms = Vm/√2 ≈ 2.83 V; one cycle of 5 divisions at 0.2 ms/div gives T = 1 ms, so f = 1/T = 1 kHz. The CRO also shows the shape, which a multimeter cannot.',
 draw(B,i){
  bx(B,[-5.5,.6,0],[1.2,1.0,.3],'FG 1 kHz',COL.blue,{sz:13});w(B,-4.9,-3.9,.6);
  cro(B,-2.2,.6,3.4,2.6,x=>.8*cos(2*PI*(x+3.9)/3.4));
  for(let k=0;k<=5;k++)B.L([[-3.9+k*.68,-.7,0],[-3.9+k*.68,1.9,0]],{c:PAPER,w:.8});for(let k=0;k<=4;k++)B.L([[-3.9,-.8+k*.4,0],[-.5,-.8+k*.4,0]],{c:PAPER,w:.8});
  B.A([-3.9,2.1,0],[-.5,2.1,0],{c:BLUE,w:1.6});B.A([-.5,2.1,0],[-3.9,2.1,0],{c:BLUE,w:1.6});txt(B,-.3,2.1,'5 div',{sz:13,c:BLUE,a:'left',b:1});
  B.A([-4.2,1.4,0],[-4.2,-.2,0],{c:BLUE,w:1.6});B.A([-4.2,-.2,0],[-4.2,1.4,0],{c:BLUE,w:1.6});txt(B,-4.2,1.8,'4 div',{sz:13,c:BLUE,b:1});
  card(B,3.5,-.2,5.2,4.6,'readings and formulas',['Vpp = 4 div × 2 V/div = 8 V','Vm = 4 V, Vrms = Vm/√2 ≈ 2.83 V','T = 5 div × 0.2 ms/div = 1 ms','f = 1/T = 1 kHz','Vrms = 0.707 Vm · Vavg = 0.637 Vm'],null,'count divisions first');
  B.dyn((t,b)=>{const x=-3.9+(t*.9)%3.4;b.D([x,.6+.8*cos(2*PI*(x+3.9)/3.4),0],.1,{f:GOLD});b.D([-4.9+(t*.7)%1.0,.6,0],.08,{f:GOLD})});
 }},
{tp:11,t:'LE-12: Identify cables, wires and fuses',
 d:'Wires and cables are identified by their construction and rating. A wire is a single conductor, usually PVC insulated; a cable has two or more insulated conductors together (flexible cable, three-core underground cable). Typical sizes are, for example, 1–1.5 mm² for lighting and 2.5 mm² or more for power circuits. Fuses: the rewirable kit-kat type with a fuse wire, the glass cartridge and the HRC cartridge. The rating is the current it carries without melting.',
 draw(B,i){
  txt(B,-3.2,2.0,'wires and cables',{b:1,sz:14});txt(B,-3.2,-.6,'fuses',{b:1,sz:14});
  B.X([-5.3,1.2,0],[1.4,.5,.3],{f:RED,a:.3,c:RED,w:1.2});B.L([[-5.9,1.2,0],[-4.7,1.2,0]],{c:INK,w:2});txt(B,-5.3,.7,'single-core wire',{sz:13});
  for(let k=0;k<3;k++)B.F(x=>[x,1.2+(k-1)*.12+.06*sin((x+3.3)*12),0],-3.9,-2.7,{c:INK,w:1.4,seg:40});txt(B,-3.3,.7,'flexible cable',{sz:13});
  B.C([-1.3,1.2,0],.4,{n:'z',c:INK,w:2});[0,1,2].forEach(k=>{const a=k*2*PI/3+PI/2;B.C([-1.3+.2*cos(a),1.2+.2*sin(a),0],.1,{n:'z',c:RED,w:1.6})});txt(B,-1.3,.7,'3-core cable',{sz:13});
  B.X([-5.3,-1.1,0],[1.3,.6,.2],{f:GRAY,a:.3,c:INK,w:1.2});B.L([[-5.75,-1.1,0],[-5.15,-1.1,0],[-5.0,-.95,0],[-4.85,-1.25,0],[-4.7,-.95,0],[-4.55,-1.1,0],[-4.85,-1.1,0]],{c:INK,w:1.4});txt(B,-5.3,-1.6,'kit-kat (rewirable)',{sz:13});
  B.X([-3.3,-1.1,0],[1.2,.4,.3],{f:TEAL,a:.3,c:INK,w:1.2});B.C([-3.9,-1.1,0],.2,{n:'x',c:INK,w:1.6});B.C([-2.7,-1.1,0],.2,{n:'x',c:INK,w:1.6});txt(B,-3.3,-1.6,'cartridge fuse',{sz:13});
  B.X([-1.3,-1.1,0],[1.3,.6,.3],{f:GRAY,a:.4,c:INK,w:1.2});B.X([-1.85,-1.1,0],[.2,.6,.3],{f:INK,a:.5});B.X([-.75,-1.1,0],[.2,.6,.3],{f:INK,a:.5});txt(B,-1.3,-1.6,'HRC fuse',{sz:13});
  card(B,3.6,-.1,5.2,4.6,'how to tell them apart',['wire = one insulated conductor','cable = two or more conductors','lighting: 1–1.5 mm² (e.g.)','power: 2.5 mm² or more (e.g.)','fuse rating = current it carries'],null,'replace: same rating only');
  B.dyn((t,b)=>{const k=Math.floor(t/1.3)%6,P=[[-5.3,1.2],[-3.3,1.2],[-1.3,1.2],[-5.3,-1.1],[-3.3,-1.1],[-1.3,-1.1]];b.P([[P[k][0]-.8,P[k][1]-.35,0],[P[k][0]+.8,P[k][1]-.35,0],[P[k][0]+.8,P[k][1]+.35,0],[P[k][0]-.8,P[k][1]+.35,0]],{f:GOLD,a:.3,nostroke:1})});
 }},
{tp:12,t:'LE-13: Operation of fuse, MCB and MCCB',
 d:'Connect a low-voltage variable supply through a rheostat and an ammeter to the device under test (fuse, MCB or MCCB) and raise the current slowly. Expected: the fuse wire melts and must be replaced; the MCB lever drops and can be reset; the MCCB trips at its set current and can be reset. Inside an MCB a bimetallic strip bends on a slow overload (thermal trip) and an electromagnet trips instantly on a short circuit (magnetic trip).',
 draw(B,i){
  bx(B,[-5.5,.6,0],[1.2,1.0,.3],'variable supply',COL.blue,{sz:12+1});w(B,-4.9,-4.5,.6);zig(B,-4.5,-3.3,.6,0,6,.2);meter(B,-2.7,.6,'A');w(B,-2.42,-1.8,.6);
  bx(B,[-1.1,.6,0],[1.4,1.0,.3],'',COL.gold,{sz:13});txt(B,-1.5,-.2,'fuse / MCB / MCCB',{sz:13,b:1});w(B,-.4,-.1,.6);wv(B,-.1,.6,-.6);w(B,-.1,-5.5,-.6);wv(B,-5.5,-.6,.1);
  txt(B,-3.9,.95,'rheostat',{sz:13});
  txt(B,-3.2,-1.3,'inside an MCB',{b:1,sz:14});
  w(B,-5.6,-4.9,-2.0);B.F(u=>[-4.9+u*.9,-2.0+.15*sin(u*6*PI),0],0,1,{c:INK,w:2,seg:60});w(B,-4.0,-3.7,-2.0);
  B.L([[-3.7,-2.0,0],[-3.3,-1.9,0],[-2.9,-2.1,0],[-2.6,-2.0,0]],{c:RED,w:3});B.L([[-2.6,-2.0,0],[-2.2,-2.0,0],[-2.0,-1.75,0]],{c:INK,w:2.2});
  txt(B,-4.45,-2.5,'coil: magnetic trip',{sz:13,c:GRAY});txt(B,-2.7,-3.1,'bimetallic strip: thermal trip',{sz:13,c:RED});
  card(B,3.6,-.1,5.2,4.6,'observations',['raise the current slowly','fuse: the wire melts, replace it','MCB: the lever drops, reset it','MCCB: trips at the set current','reset the breaker and repeat']);
  txt(B,3.6,-3.8,'overload = thermal · short circuit = magnetic',{b:1,sz:13,c:RED});
  B.dyn((t,b)=>{const k=Math.floor(t/3)%3,v=.3+k*.5;const P=[[-4.9,.6],[-4.5,.6],[-3.3,.6],[-2.7,.6],[-1.8,.6],[-.4,.6],[-.1,.6],[-.1,-.6],[-5.5,-.6]];if(k<2)for(let q=0;q<4;q++)b.D(along(P,(t*v+q/4)%1),.09,{f:GOLD});
   if(k===2){b.X([-1.1,.6,0],[1.4,1.0,.3],{f:RED,a:.5});b.L([[-3.3,-1.9,0],[-2.9,-2.3,0],[-2.6,-2.5,0]],{c:RED,w:3})}});
 }},
{tp:13,t:'LE-14: Earthing techniques and electrical safety',
 d:'Make an earth pit: a GI pipe (or a plate) buried vertically in layers of charcoal and salt, with a funnel to keep the soil wet, and connect the earth wire of the switchboard to it with a clamp. Safety practices on the bench: switch off before touching any wiring, use insulated tools and one hand, never bypass a fuse or MCB, test with a tester before touching, stand on a rubber mat, and if someone gets a shock cut the supply first, then help.',
 draw(B,i){
  B.P([[-6.2,.6,0],[.2,.6,0],[.2,-3.0,0],[-6.2,-3.0,0]],{f:GOLD,a:.12,nostroke:1});B.L([[-6.2,.6,0],[.2,.6,0]],{c:INK,w:2});
  bx(B,[-1.4,1.8,0],[2.0,.8,.3],'switchboard',COL.teal,{sz:13});B.L([[-2.4,1.8,0],[-3.0,1.8,0],[-3.0,.7,0],[-3.6,.7,0]],{c:GREEN,w:3});
  B.X([-3.6,-.25,0],[.2,2.3,.2],{f:GRAY,a:.8});B.P([[-3.8,1.1,0],[-3.4,1.1,0],[-3.55,.9,0],[-3.65,.9,0]],{f:GRAY,a:.6,c:INK,w:1.4});
  B.P([[-4.4,-1.4,0],[-2.8,-1.4,0],[-2.8,-3.0,0],[-4.4,-3.0,0]],{f:INK,a:.12,nostroke:1});
  txt(B,-3.9,-.4,'GI pipe 38 mm × 2 m',{sz:13,a:'right'});txt(B,-3.9,-1.6,'charcoal + salt',{sz:13,a:'right'});txt(B,-3.9,-2.3,'buried vertically',{sz:13,a:'right'});
  txt(B,-2.8,.9,'funnel: keep wet',{sz:13,c:BLUE,a:'left'});txt(B,-4.0,1.8,'earth wire',{sz:13,c:GREEN,b:1,a:'right'});
  card(B,3.4,-.5,5.6,5.0,'safety practices',['switch off before touching','use insulated tools, one hand only','never bypass a fuse or MCB','test with a tester before touching','stand on a rubber mat','shock? cut the supply first'],null,'earth first, then switch on');
  B.dyn((t,b)=>{for(let k=0;k<3;k++)b.D([-3.6,1.0-((t*.6+k/3)%1)*2.3,0],.06,{f:BLUE});b.D(along([[-2.4,1.8],[-3.0,1.8],[-3.0,.7],[-3.6,.7]],(t*.5)%1),.1,{f:RED})});
 }},
{tp:14,t:'LE-15: Wire a lamp and a fan with regulator, with fuse/MCB',
 d:'Wire a lamp and a ceiling fan from a 230 V supply through an MCB (or fuse). Live wire: MCB, then a switch; after the switch the circuit splits into the lamp and a fan regulator in series with the fan. Both return through the neutral. Expected: the lamp glows when the switch is on, the regulator changes the fan speed step by step, and a short circuit makes the MCB trip. The switch and the fuse must always be in the live wire, never in the neutral.',
 draw(B,i){
  txt(B,-6.1,1.0,'live',{sz:13,c:RED,b:1,a:'left'});txt(B,-6.1,-1.2,'neutral',{sz:13,b:1,a:'left'});
  w(B,-5.2,-4.95,1.0);bx(B,[-4.4,1.0,0],[1.1,.7,.3],'MCB',COL.teal,{sz:13});w(B,-3.85,-3.4,1.0);sw(B,-3.4,1.0,false);w(B,-2.8,-.2,1.0);
  wv(B,-.2,1.0,.9);lamp(B,-.2,.6,false);wv(B,-.2,.3,-1.2);w(B,-5.2,-.2,-1.2);
  wv(B,-2.0,1.0,.3);bx(B,[-1.9,-.1,0],[1.0,.6,.3],'regulator',COL.gold,{sz:13});w(B,-1.4,-1.32,-.1);fan(B,-.9,-.1,0);wv(B,-.9,-.52,-1.2);
  txt(B,-3.1,1.4,'switch',{sz:13});txt(B,.1,.6,'lamp',{sz:13,a:'left'});txt(B,-.9,-.75,'fan',{sz:13});
  card(B,3.5,-.1,5.4,4.6,'what to check',['switch and MCB on the live wire','lamp glows when the switch is on','regulator changes the fan speed','a short circuit trips the MCB','use fuse wire of the right rating'],null,'check the polarity first');
  B.dyn((t,b)=>{const on=Math.floor(t/2.5)%2;sw(b,-3.4,1.0,!on);lamp(b,-.2,.6,!!on);fan(b,-.9,-.1,on?t*7:0);
   if(on){const P=[[-5.2,1.0],[-4.4,1.0],[-3.4,1.0],[-.2,1.0],[-.2,.6],[-.2,-1.2],[-5.2,-1.2]];for(let k=0;k<3;k++)b.D(along(P,(t*.4+k/3)%1),.09,{f:GOLD});
    for(let k=0;k<2;k++)b.D(along([[-2.0,1.0],[-2.0,-.1],[-.9,-.1],[-.9,-1.2],[-5.2,-1.2]],(t*.35+k/2)%1),.09,{f:GOLD})}});
 }},
{tp:15,t:'LE-16: Megger handling and earth resistance measurement',
 d:'A megger is a hand-cranked (or electronic) insulation tester with its own generator, about 500 V. To measure earth resistance by the fall-of-potential method, connect terminal E to the earth electrode, C to a current spike some distance away and P to a potential spike 62 % of the way from E to C. Crank steadily and read the resistance in ohms: a low value (a few ohms) means a good earth. The same instrument tests insulation resistance in megohms.',
 draw(B,i){
  B.P([[-5.8,-.2,0],[-4.0,-.2,0],[-4.0,1.4,0],[-5.8,1.4,0]],{f:GRAY,a:.3,c:INK,w:1.6});txt(B,-4.9,1.7,'MEGGER',{b:1,sz:14});
  B.F(a=>[-4.9+.6*cos(a),.75+.3*sin(a),0],.15*PI,.85*PI,{c:INK,w:1.8,seg:20});B.C([-5.4,.3,0],.22,{n:'z',c:INK,w:2});txt(B,-4.4,.3,'crank',{sz:13});
  B.L([[-6.0,-1.0,0],[-.6,-1.0,0]],{c:INK,w:2});txt(B,-.6,-.8,'ground',{sz:13,c:GRAY,a:'right'});
  wv(B,-5.3,-.2,-1.0);B.X([-5.3,-1.9,0],[.2,1.8,.2],{f:RED,a:.7});txt(B,-5.3,-3.0,'E: earth electrode',{sz:13});
  wv(B,-4.9,-.2,-1.5);txt(B,-4.3,-1.55,'P: potential spike',{sz:13,a:'left'});wv(B,-4.5,-.2,-1.5);txt(B,-4.3,-2.15,'C: current spike',{sz:13,a:'left'});
  txt(B,-2.75,-.5,'P at 62 % of E–C',{sz:13,c:BLUE});
  card(B,3.5,-.4,5.4,4.6,'earth resistance test',['E to the electrode, C far away','P at 62 % between E and C','read ohms: a few Ω is a good earth','also tests insulation (MΩ)','crank steadily at a steady speed'],null,'disconnect the supply first');
  B.dyn((t,b)=>{const a=t*4;b.L([[-5.4,.3,0],[-5.4+.2*cos(a),.3+.2*sin(a),0]],{c:RED,w:3});const n=.5+.4*sin(t*.7);b.L([[-4.9,.8,0],[-4.9+.55*cos(PI*(.15+.7*n)),.75+.27*sin(PI*(.15+.7*n)),0]],{c:RED,w:2})});
 }}
];
})();


}

{
/* ---- pack: beee_x.js ---- */
/* ---- extra subtopic slides for BEEE; files load in name order and "_" sorts after "-", so this runs after beee-a.js / beee-b.js ---- */

(PACK['beee:4']=PACK['beee:4']||[]).push(
 {tp:9,t:'Electrical hazards and the rules of safe handling',
  d:'Four hazards: electric shock (current through the body; about 30 mA can be lethal), burns and arc flash, fire from overheated wiring or sparks, and falls after a shock. Safe handling: isolate and lock out before touching, test before touch, use insulated tools and dry gloves, keep water away from live equipment, never overload a socket, fit an RCCB (30 mA) on power circuits, and switch off before you help a shock victim.',
  draw(B,i){
   const card=(x,y,w,t,c,sz)=>{B.X([x,y,0],[w,.66,.25],{f:c,a:.26});B.T([x,y,0],t,{b:1,sz:sz||14,c:COL.ink})};
   B.T([-3.2,2.1,0],'HAZARDS',{b:1,sz:20,c:COL.red});B.T([2.8,2.1,0],'SAFE HANDLING',{b:1,sz:20,c:COL.teal});
   const hz=['ELECTRIC SHOCK','BURNS AND ARC FLASH','FIRE FROM OVERHEATING','FALLS AFTER A SHOCK'];
   hz.forEach((t,k)=>card(-3.2,1.3-k*.85,4.6,t,COL.red));
   const rl=['ISOLATE, LOCK OUT, TEST','INSULATED TOOLS, DRY HANDS','KEEP WATER AWAY','NEVER OVERLOAD A SOCKET','RCCB 30 mA ON POWER CIRCUITS','SWITCH OFF, THEN HELP'];
   rl.forEach((t,k)=>card(2.8,1.3-k*.85,5.2,t,COL.teal,13.5));
   B.A([-.6,.2,0],[0,-.2,0],{c:COL.ink,w:2.6});
   B.T([-2.9,-2.3,0],'30 mA through the chest can stop the heart',{sz:14,c:COL.red,b:1});
   B.T([-2.9,-2.85,0],'an RCCB trips before that',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,y=1.3-k*.85;b.D([-5.7,y,0],.16,{f:COL.red});b.D([.1,y,0],.16,{f:COL.teal});
    b.L([[-5.5,y-.45,0],[-.9,y-.45,0]],{c:COL.red,w:2,d:[5,4]})})}}
);
(PACK['beee:2']=PACK['beee:2']||[]).push(
 {tp:3,t:'Why transform? High voltage means low current and low loss',
  d:'Power is voltage times current, so for the same power a higher voltage means a smaller current. Sending 11 kW at 230 V needs about 48 A; at 11 kV it needs only 1 A. Line loss is I²R, so raising the voltage 48 times cuts the loss in the same cable about 2300 times, and the cable can be thinner and cheaper. That is the necessity: the generator voltage is stepped up for transmission and stepped down near the consumer.',
  draw(B,i){
   B.T([0,2,0],'P = V × I  →  I = P / V',{b:1,sz:20,c:COL.ink});
   B.X([-2.6,-.2,0],[1.4,3,.4],{f:COL.red,a:.3});B.T([-2.6,-.55,0],'48 A',{b:1,sz:18,c:COL.red});B.T([-2.6,-1.05,0],'at 230 V',{sz:14,c:COL.red});
   B.X([2.6,-1.62,0],[1.4,.16,.4],{f:COL.teal,a:.5});B.T([2.6,-1.05,0],'1 A',{b:1,sz:18,c:COL.teal});B.T([2.6,-2.1,0],'at 11 kV',{sz:14,c:COL.teal});
   B.T([0,1.3,0],'the same 11 kW',{sz:14,c:COL.gray});
   B.L([[-5.4,-1.7,0],[5.4,-1.7,0]],{c:COL.ink,w:2});
   const st=(x,t,c,sub)=>{B.X([x,-2.35,0],[2.1,.8,.3],{f:c,a:.26});B.T([x,-2.2,0],t,{b:1,sz:14});if(sub)B.T([x,-2.6,0],sub,{sz:12,c:COL.gray})};
   st(-4.4,'GENERATOR',COL.blue,'11 kV');st(-1.7,'STEP UP',COL.gold,'to 220 kV');st(1.1,'STEP DOWN',COL.gold,'to 11 kV');st(3.9,'HOMES',COL.green,'230 V');
   B.T([0,-3.4,0],'loss = I²R:  48² ≈ 2300 times less in the same cable',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{const u=(t*.5)%1,x=-5.4+10.8*u;b.D([x,-1.7,0],.15,{f:COL.gold});
    b.X([-2.6,-.2,0],[1.4,3*(.85+.15*sin(t*4)),.4],{f:COL.red,a:.12})})}}
);


}

{
/* ---- pack: beee_z2d.js ---- */
/* ---- BEEE: the 19 animated 2D diagrams (topics 1.1–5.4) rebuilt in 3D. Loads after beee-a.js / beee-b.js / beee_x.js. ---- */

(function(){
const C=COL;
/* ---- local helpers: text, cards, circuit parts, flows ---- */
const tx=(b,p,s,o)=>b.T(p,s,Object.assign({sz:16},o||{}));
const bd=(b,p,s,c,sz,o)=>{if(c&&typeof c==='object'){o=c;sz=c.sz;c=c.c}return b.T(p,s,Object.assign({b:1,sz:sz||18,c:c||C.ink},o||{}))};
const al=(P,u)=>{let L=0;const d=[];for(let i=1;i<P.length;i++){const k=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],(P[i][2]||0)-(P[i-1][2]||0));d.push(k);L+=k}let s=(((u%1)+1)%1)*L;for(let i=0;i<d.length;i++){if(s<=d[i]||i===d.length-1)return v3.lerp(P[i],P[i+1],d[i]?Math.min(1,s/d[i]):0);s-=d[i]}return P[P.length-1].slice()};
const dots=(b,P,n,sp,t,c,r)=>{for(let i=0;i<n;i++)b.D(al(P,t*sp+i/n),r||.11,{f:c||C.gold})};
const card=(b,x,y,w,h,col,a)=>b.X([x,y,0],[w,h,.35],{f:col||C.gold,a:a==null?.16:a,c:col||C.gold,w:1.6});
const slab=(b,x,c,w,h,col,a,K,d)=>{K=K||0;d=d||.35;const V=(i,j,k)=>[x+i*w/2,c+K*i*w/2+j*h/2,k*d],F=[[-1,-1,1,1,-1,1,1,1,1,-1,1,1],[-1,-1,0,1,-1,0,1,1,0,-1,1,0],[-1,1,0,1,1,0,1,1,1,-1,1,1],[-1,-1,0,1,-1,0,1,-1,1,-1,-1,1],[1,-1,0,1,1,0,1,1,1,1,-1,1],[-1,-1,0,-1,1,0,-1,1,1,-1,-1,1]];
 F.forEach(f=>b.P([0,1,2,3].map(q=>V(f[q*3],f[q*3+1],f[q*3+2])),{f:col,a:a==null?.16:a,c:col,w:1.6}))};
const coilY=(b,y0,y1,x,r,col,n,z0)=>b.F(u=>[x+r*cos(u*n*2*PI),y0+(y1-y0)*u,(z0||0)+r*sin(u*n*2*PI)],0,1,{c:col,w:2.4,seg:n*14});
const tube=(b,cy,x0,x1,r,col,w,n)=>{b.C([x0,cy,0],r,{n:'x',c:col,w:w||1.4});b.C([x1,cy,0],r,{n:'x',c:col,w:w||1.4});for(let k=0;k<(n||8);k++){const q=k/(n||8)*2*PI;b.L([[x0,cy+cos(q)*r,sin(q)*r],[x1,cy+cos(q)*r,sin(q)*r]],{c:col,w:1})}};
const disc=(b,x,y,r,col,a)=>{b.C([x,y,0],r,{n:'z',c:col,w:2});b.C([x,y,.4],r,{n:'z',f:col,a:a==null?.35:a,c:col,w:2})};
const rod=(b,p,q,r,col,a,n)=>{n=n||10;const ax=v3.norm(v3.sub(q,p)),ref=abs(ax[1])<.9?[0,1,0]:[1,0,0],u=v3.norm(v3.cross(ax,ref)),w=v3.cross(ax,u),o={f:col,a:a==null?.35:a,nostroke:true},c=(P,ang)=>v3.add(P,v3.add(v3.mul(u,cos(ang)*r),v3.mul(w,sin(ang)*r)));
 for(let i=0;i<n;i++){const a0=i/n*2*PI,a1=(i+1)/n*2*PI;b.P([c(p,a0),c(p,a1),c(q,a1),c(q,a0)],o)}
 b.L([c(p,PI/2),c(q,PI/2)],{c:col,w:1.2});b.L([c(p,-PI/2),c(q,-PI/2)],{c:col,w:1.2});b.C(q,r,{n:abs(ax[1])>.9?'y':abs(ax[0])>.9?'x':'z',c:col,w:1.4})};
const zz=(b,p,q,n,amp,o)=>{const dx=q[0]-p[0],dy=q[1]-p[1],dz=(q[2]||0)-(p[2]||0),L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,pts=[p];for(let k=0;k<n;k++){const s=.2+.6*(k+.5)/n,a=k%2?amp:-amp;pts.push([p[0]+dx*s+nx*a,p[1]+dy*s+ny*a,p[2]+dz*s])}pts.push(q);return b.L(pts,o)};
const rbox=(b,p,q,col)=>{const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,len=Math.hypot(q[0]-p[0],q[1]-p[1]),h=abs(q[0]-p[0])>abs(q[1]-p[1]);b.X([mx,my,0],h?[len*.7,.62,.5]:[.62,len*.7,.5],{f:col,a:.3,c:col,w:1.4});zz(b,[p[0],p[1],.3],[q[0],q[1],.3],5,.15,{c:col,w:2.4})};
const coil=(b,x0,x1,y,r,col,n)=>b.F(u=>[x0+(x1-x0)*u,y+r*sin(u*n*2*PI),r*cos(u*n*2*PI)],0,1,{c:col,w:2.4,seg:n*14});
const cap=(b,x,y,col)=>{b.X([x-.15,y,0],[.08,1.3,1.1],{f:col,a:.45,c:col,w:1.4});b.X([x+.15,y,0],[.08,1.3,1.1],{f:col,a:.45,c:col,w:1.4})};
const battH=(b,x,y)=>{b.X([x,y,0],[.55,1.1,.6],{f:C.gold,a:.25,c:C.gold});b.L([[x-.1,y-.5,0],[x-.1,y+.5,0]],{c:C.ink,w:3.6});b.L([[x+.14,y-.27,0],[x+.14,y+.27,0]],{c:C.ink,w:4.4})};
const battV=(b,x,y)=>{b.X([x,y,0],[1.1,.55,.6],{f:C.gold,a:.25,c:C.gold});b.L([[x-.5,y+.1,0],[x+.5,y+.1,0]],{c:C.ink,w:3.6});b.L([[x-.27,y-.14,0],[x+.27,y-.14,0]],{c:C.ink,w:4.4})};
const isrc=(b,x,y,col,vert)=>{b.C([x,y,0],.62,{n:'z',c:col,f:col,a:.25,w:2.6});if(vert)b.A([x,y-.38,0],[x,y+.38,0],{c:col||C.ink,w:2.8});else b.A([x-.38,y,0],[x+.38,y,0],{c:col||C.ink,w:2.8})};
const gnd=(b,x,y)=>{b.L([[x,y,0],[x,y-.3,0]],{c:C.ink,w:2});b.L([[x-.38,y-.3,0],[x+.38,y-.3,0]],{c:C.ink,w:2.4});b.L([[x-.22,y-.46,0],[x+.22,y-.46,0]],{c:C.ink,w:2.4});b.L([[x-.08,y-.62,0],[x+.08,y-.62,0]],{c:C.ink,w:2.4})};
const diod=(b,x,y,dir,col,on)=>{const t=[[x-.4*dir,y-.38,0],[x-.4*dir,y+.38,0],[x+.25*dir,y,0]];if(on)b.P(t,{f:col,a:.6,c:col,w:2.8});else b.P(t,{c:col,w:2.6});b.L([[x+.25*dir,y-.4,0],[x+.25*dir,y+.4,0]],{c:col,w:3});if(on)b.D([x,y,0],.12,{f:C.gold})};
const diodeAt=(b,p,q,col,on)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,vx=-uy,vy=ux,c=(s,w2)=>[p[0]+ux*s+vx*w2,p[1]+uy*s+vy*w2,0],m=L*.5,t=[c(m-.45,-.26),c(m-.45,.26),c(m+.12,0)];if(on)b.P(t,{f:col,a:.6,c:col,w:2.6});else b.P(t,{c:col,w:2.4});b.L([c(m+.12,-.3),c(m+.12,.3)],{c:col,w:2.8});if(on)b.D(c(m-.15,0),.1,{f:C.gold})};
const zener=(b,x,y,col,on)=>{const t=[[x-.38,y+.42,0],[x+.38,y+.42,0],[x,y-.22,0]];if(on)b.P(t,{f:col,a:.6,c:col,w:2.8});else b.P(t,{c:col,w:2.6});b.L([[x-.4,y-.24,0],[x+.4,y-.24,0]],{c:col,w:3});b.L([[x+.4,y-.24,0],[x+.55,y-.1,0]],{c:col,w:2.2});b.L([[x-.4,y-.24,0],[x-.55,y-.38,0]],{c:col,w:2.2});if(on)b.D([x,y+.1,0],.11,{f:C.gold})};
const loop=(b,x0,x1,y0,y1,col)=>b.L([[x0,y0,0],[x0,y1,0],[x1,y1,0],[x1,y0,0],[x0,y0,0]],{c:col||C.ink,w:2.6});
const arrow=(b,p,q,c,w)=>b.A(p,q,{c:c||C.ink,w:w||2.4});
const wave=(b,fn,x0,x1,col,o)=>b.F(x=>[x,fn(x),0],x0,x1,Object.assign({c:col,w:3,seg:90},o||{}));
const rows=(b,x,y0,dy,list)=>list.forEach((r,k)=>{const p=[x,y0-k*dy,0];r[3]?bd(b,p,r[0],r[1],r[2]):tx(b,p,r[0],{sz:r[2],c:r[1]})});
const TK=.231;                                   // slope that keeps a row level under the beee:0 camera (yaw −.5, pitch .45)

(PACK['beee:0']=PACK['beee:0']||[]).push(
/* ================= 1.1 circuit elements and their classification ================= */
 {conv:true,tp:0,t:'Active or passive: a source feeds R, L and C in series',
  d:'A voltage or current source delivers energy to the circuit, so it is the active element. R, L and C can only absorb or store energy, so they are passive. Each passive element has a signature equation: v = iR for the resistor, which dissipates energy as heat; v = L di/dt for the inductor, which opposes a change of current and stores ½LI² in its magnetic field; i = C dv/dt for the capacitor, which opposes a change of voltage and stores ½CV² in an electric field.',
  draw(B,i){
   const K=TK,y=(x,b)=>b+K*x,xs=[-3.4,-1.2,1,3.2];
   const P=[[-4.6,y(-4.6,-.1),0],[-4.6,y(-4.6,1.5),0],[4.6,y(4.6,1.5),0],[4.6,y(4.6,-.1),0],[-4.6,y(-4.6,-.1),0]];
   B.L(P,{c:C.ink,w:2.6});
   B.X([xs[0],y(xs[0],1.5),0],[1,1.3,.9],{f:C.gold,a:.42,c:C.gold});bd(B,[xs[0],y(xs[0],1.5),0],'V',C.ink,24);
   rbox(B,[xs[1]-.75,y(xs[1],1.5),0],[xs[1]+.75,y(xs[1],1.5),0],C.red);
   coil(B,xs[2]-.8,xs[2]+.8,y(xs[2],1.5),.36,C.teal,6);
   cap(B,xs[3],y(xs[3],1.5),C.blue);
   bd(B,[xs[0],y(xs[0],2.45),0],'V (source)',C.red,18);bd(B,[xs[1],y(xs[1],2.4),0],'R',C.red,22);bd(B,[xs[2],y(xs[2],2.4),0],'L',C.teal,22);bd(B,[xs[3],y(xs[3],2.4),0],'C',C.blue,22);
   [[-3.9,'R — resistor','v = iR','dissipates energy as heat','ohmic, linear, bilateral',C.red],[0,'L — inductor','v = L di/dt','stores ½ L I² (magnetic)','opposes CHANGE of current',C.teal],[3.9,'C — capacitor','i = C dv/dt','stores ½ C V² (electric)','opposes CHANGE of voltage',C.blue]].forEach(c=>{const x=c[0];bd(B,[x,y(x,-.95),0],c[1],c[5],18);bd(B,[x,y(x,-1.55),0],c[2],C.ink,19);tx(B,[x,y(x,-2.15),0],c[3],{sz:14});tx(B,[x,y(x,-2.7),0],c[4],{sz:14,c:C.gray})});
   bd(B,[0,-3.45,0],'sources (V, I) are active',C.red,17);
   bd(B,[0,-4.0,0],'R, L, C are passive:',C.teal,17);
   tx(B,[0,-4.5,0],'they absorb or store energy',{sz:14,c:C.teal});
   B.dyn((t,b)=>{dots(b,P,14,.09,t,C.gold,.1);b.X([xs[0],y(xs[0],1.5),0],[1,1.3,.9],{f:C.gold,a:.15+.3*(.5+.5*sin(t*3)),c:C.gold})});
  }},
 {conv:true,tp:1,t:'Linear or nonlinear, one way or both, lumped or spread',
  d:'Three more labels, each decided by one test. Linear means the v–i graph is a straight line, as for a resistor; a diode curves, so it is nonlinear, yet KVL and KCL hold for both. Bilateral means current flows equally well either way, as in a resistor; a diode conducts one way only, so it is unilateral and its polarity matters. Lumped means R, L or C sits in one place. The one-line answer: a diode is nonlinear and unilateral; R, L and C are linear and bilateral.',
  draw(B,i){
   const K=TK,g=(v,x)=>v+K*x,xl=-3.1;
   [[1.8,'LINEAR / NONLINEAR',['v–i line: straight (R)','or curved (diode)','KVL and KCL hold for both'],C.teal],[-.3,'UNILATERAL / BILATERAL',['current one way (diode)','or both ways (R)','polarity matters or not'],C.gold],[-2.4,'LUMPED / DISTRIBUTED',['parameters concentrated','or spread along a line','semester-1 networks: lumped'],C.blue]].forEach(k=>{slab(B,xl,g(k[0],xl),5.8,2.0,k[3],.16,K);bd(B,[xl,g(k[0]+.68,xl),0],k[1],k[3],15);tx(B,[xl,g(k[0]+.22,xl),0],k[2][0],{sz:14});tx(B,[xl,g(k[0]-.28,xl),0],k[2][1],{sz:14,c:C.gray});tx(B,[xl,g(k[0]-.78,xl),0],k[2][2],{sz:14,c:C.gray})});
   const o=[1.5,g(-.2,1.5),0];
   arrow(B,o,[5.8,g(-.2,5.8),0],C.gray,1.6);arrow(B,[1.5,g(-1.0,1.5),0],[1.5,g(1.9,1.5),0],C.gray,1.6);
   tx(B,[5.95,g(-.45,5.95),0],'i',{sz:15,c:C.gray});tx(B,[1.25,g(2.0,1.25),0],'v',{sz:15,c:C.gray});
   B.L([o,[5.3,g(1.5,5.3),0]],{c:C.teal,w:3.2});
   const dv=u=>[1.5+1.4*u,g(-.2+1.9*pow(u,7),1.5+1.4*u),0];B.F(dv,0,1,{c:C.red,w:3.2,seg:40});
   bd(B,[4.7,g(1.9,4.7),0],'R: straight line',C.teal,15);bd(B,[2.6,g(2.3,2.6),0],'diode: curved',C.red,15);
   diod(B,2.2,g(-1.1,2.2),1,C.red);arrow(B,[1.3,g(-1.1,1.3),0],[3.2,g(-1.1,3.2),0],C.red,3);bd(B,[1.1,g(-1.1,1.1),0],'✕',C.red,18);
   bd(B,[2.2,g(-1.75,2.2),0],'diode: one way only',C.red,15);
   zz(B,[4.0,g(-2.1,4.0),0],[5.4,g(-2.1,5.4),0],5,.16,{c:C.teal,w:2.6});arrow(B,[3.5,g(-2.1,3.5),0],[3.9,g(-2.1,3.9),0],C.teal,3);arrow(B,[5.9,g(-2.1,5.9),0],[5.5,g(-2.1,5.5),0],C.teal,3);
   bd(B,[4.7,g(-2.65,4.7),0],'R: both ways',C.teal,15);
   bd(B,[-1,-4.3,0],'diode: nonlinear + unilateral',C.red,18);
   bd(B,[-1,-4.9,0],'R, L, C: linear + bilateral',C.teal,18);
   B.dyn((t,b)=>{const k=sin(t*1.5),u=Math.max(0,k);b.D([1.5+1.4*u,g(-.2+1.9*pow(u,7),1.5+1.4*u),0],.13,{f:C.gold});
    const w=.5+.5*k;b.D([1.5+3.6*w,g(-.2+1.5*w,1.5+3.6*w),0],.13,{f:C.gold});
    b.D([1.3+1.9*((t*.5)%1),g(-1.1,1.3),0],.1,{f:C.red});
    const q=.5+.5*sin(t*2);b.D([3.9-.4*q,g(-2.1,3.9),0],.1,{f:C.teal});b.D([5.5+.4*q,g(-2.1,5.5),0],.1,{f:C.teal});
    const c=[1.8,-.3,-2.4][Math.floor(t/1.4)%3];slab(b,xl,g(c,xl),5.8,2.0,C.gold,.1+.12*(.5+.5*sin(t*5)),K,.5)});
  }},
/* ================= 1.2 Ohm's law, KCL, KVL ================= */
 {conv:true,tp:2,t:'Ohm’s law, KCL and KVL: the three laws of every circuit',
  d:'Ohm’s law, V = IR, says that at constant temperature the current through a resistor is proportional to the voltage across it; it holds only for a linear element at fixed temperature. Kirchhoff’s current law, applied at a node, says the current entering equals the current leaving, because charge cannot pile up. Kirchhoff’s voltage law, round any closed loop, says the voltages sum to zero because energy is conserved: count a drop as + and a rise as −, consistently.',
  draw(B,i){
   const K=TK,X=[-4.1,0,4.1],cy=-.5,cc=X.map(x=>cy+K*x);
   X.forEach((x,k)=>slab(B,x,cc[k]+.5,4.0,4.0,[C.red,C.teal,C.blue][k],.13,K));
   let LO,LK,LK2,LV;
   {const x=-4.1,c=cc[0];bd(B,[x,c+2.05,0],'OHM’S LAW',C.red,18);bd(B,[x,c+1.45,0],'V = I R',C.ink,24);
    LO=[[x-1.3,c-.5,0],[x-1.3,c+.5,0],[x+.3,c+.5,0],[x+1.3,c+.5,0],[x+1.3,c-.5,0],[x-1.3,c-.5,0]];B.L(LO,{c:C.ink,w:2.4});battH(B,x-.6,c+.5);zz(B,[x+.4,c+.5,.3],[x+1.1,c+.5,.3],5,.15,{c:C.red,w:2.6});
    arrow(B,[x-1.3,c-.15,0],[x-.4,c-.15,0],C.gold,3);tx(B,[x,c-.9,0],'at constant temperature',{sz:14});
    tx(B,[x,c-1.95,0],'current ∝ voltage',{sz:14});tx(B,[x,c-2.45,0],'across the resistor',{sz:14});tx(B,[x,c-2.95,0],'limits: linear element',{sz:14,c:C.gray});tx(B,[x,c-3.45,0],'at fixed temperature',{sz:14,c:C.gray})}
   {const x=0,c=cc[1];bd(B,[x,c+2.05,0],'KCL (current law)',C.teal,18);bd(B,[x,c+1.45,0],'Σ I in = Σ I out',C.ink,19);
    B.D([x,c+.3,0],.19,{f:C.ink});
    const T1=[x-1.4,c+1.0,0],T2=[x-1.4,c-.4,0],H1=[x-.35,c+.5,0],H2=[x-.35,c+.1,0],E1=[x+1.4,c+1.0,0],E2=[x+1.4,c-.4,0];
    arrow(B,T1,H1,C.teal,3);arrow(B,T2,H2,C.teal,3);arrow(B,H1,E1,C.red,3);arrow(B,H2,E2,C.red,3);
    bd(B,[x-1.6,c+1.05,0],'i₁',C.teal,16,{a:'right'});bd(B,[x-1.6,c-.4,0],'i₂',C.teal,16,{a:'right'});bd(B,[x+1.6,c+1.05,0],'i₃',C.red,16,{a:'left'});bd(B,[x+1.6,c-.4,0],'i₄',C.red,16,{a:'left'});
    bd(B,[x,c-.95,0],'i₁ + i₂ = i₃ + i₄',C.teal,17);
    tx(B,[x,c-1.95,0],'charge cannot pile up',{sz:14});tx(B,[x,c-2.45,0],'at a node: Σ I = 0',{sz:14,c:C.gray});tx(B,[x,c-2.95,0],'applied at every node',{sz:14});
    LK=[T1,[x,c+.3,0],E1];LK2=[T2,[x,c+.3,0],E2]}
   {const x=4.1,c=cc[2];bd(B,[x,c+2.05,0],'KVL (voltage law)',C.blue,18);bd(B,[x,c+1.45,0],'Σ V around a loop = 0',C.ink,17);
    LV=[[x-1.3,c+.6,0],[x-1.3,c-.4,0],[x+1.3,c-.4,0],[x+1.3,c+.6,0],[x-1.3,c+.6,0]];B.L(LV,{c:C.ink,w:2.4});battV(B,x-1.3,c+.1);zz(B,[x-.4,c+.6,.3],[x+.6,c+.6,.3],5,.15,{c:C.blue,w:2.6});
    tx(B,[x,c-1.0,0],'energy is conserved',{sz:14});tx(B,[x,c-1.5,0],'sign rule: drop along the',{sz:14});
    bd(B,[x,c-2.0,0],'travel = +, rise = −',C.blue,15);tx(B,[x,c-2.5,0],'(be consistent either way)',{sz:14,c:C.gray});tx(B,[x,c-3.0,0],'applied round any closed loop',{sz:14})}
   B.dyn((t,b)=>{dots(b,LO,5,.15,t,C.gold,.09);
    const c=cc[1],u=(t*.4)%1;b.D(al(LK,u),.1,{f:C.red});b.D(al(LK,(u+.5)%1),.1,{f:C.red});b.D(al(LK2,u),.1,{f:C.teal});b.D(al(LK2,(u+.5)%1),.1,{f:C.teal});
    dots(b,LV,4,.2,t,C.gold,.09)});
  }},
 {conv:true,tp:2,t:'KVL in action: 12 = 2I + 4I + 6I, so I = 1 A',
  d:'A 12 V battery drives three resistors in series: R₁ = 2 Ω, R₂ = 4 Ω and R₃ = 6 Ω. The same current I flows through all three, so KVL round the loop gives 12 = 2I + 4I + 6I and I = 1 A. Walk the loop and add the voltages: −12 + 2 + 4 + 6 = 0. One unknown needs one equation; two loops need two KVL equations (mesh analysis). Write the currents first, then the polarities, then the laws, and re-add the loop at the end to catch a slipped sign.',
  draw(B,i){
   const K=TK,y=(x,b)=>b+K*x;
   const P=[[-4.6,y(-4.6,-1.3),0],[-4.6,y(-4.6,1.3),0],[4.6,y(4.6,1.3),0],[4.6,y(4.6,-1.3),0],[-4.6,y(-4.6,-1.3),0]];
   B.L(P,{c:C.ink,w:2.6});
   battH(B,0,y(0,1.3));
   const rx=[-2.6,0,2.6],rc=[C.red,C.teal,C.blue],rn=['R₁ = 2 Ω','R₂ = 4 Ω','R₃ = 6 Ω'],dn=['drop 2 V','drop 4 V','drop 6 V'];
   rx.forEach((x,k)=>{rbox(B,[x-.75,y(x,-1.3),0],[x+.75,y(x,-1.3),0],rc[k]);bd(B,[x,y(x,-.55),0],rn[k],rc[k],16);tx(B,[x,y(x,-2.0),0],dn[k],{sz:14,c:rc[k]})});
   bd(B,[0,y(0,2.4),0],'12 V',C.ink,20);
   arrow(B,[1.6,y(1.6,1.3),0],[3.2,y(3.2,1.3),0],C.gold,3.4);bd(B,[2.5,y(2.5,2.05),0],'I = 1 A',C.gold,17);
   bd(B,[0,.15,0],'12 = 2I + 4I + 6I → I = 1 A',C.ink,19);
   rows(B,-3,y(-3,-2.75),.55,[['walk the loop, sum the drops:',C.gray,14,0],['−12 + 2I + 4I + 6I = 0',C.red,18,1],['check: −12 + 2 + 4 + 6 = 0 ✓',C.green,15,1]]);
   rows(B,3,y(3,-2.75),.55,[['write CURRENTS first, then',C.red,15,1],['polarities, then the laws',C.red,15,1],['series: same I, V ∝ R',C.ink,14,0],['parallel: same V, I ∝ 1/R',C.ink,14,0]]);
   B.dyn((t,b)=>{dots(b,P,12,.08,t,C.gold,.1);b.D(al([[-4.6,y(-4.6,1.3),0],[4.6,y(4.6,1.3),0]],(t*.25)%1),.16,{f:C.red})});
  }},
/* ================= 1.3 mesh and nodal analysis ================= */
 {conv:true,tp:4,t:'Mesh analysis: a clockwise current in every window',
  d:'Mesh analysis gives every window (mesh) of a planar circuit its own circulating current, assumed clockwise. Write KVL once per mesh; a resistor shared by two meshes carries I₁ − I₂, which is where the signs need care. The number of equations equals the number of windows. A current source shared by two meshes forms a supermesh: write one KVL round both meshes and add the constraint I₁ − I₂ = Isrc.',
  draw(B,i){
   const K=TK,y=(x,b)=>b+K*x,c=-2.7,x0=c-2.5,x1=c+2.5,yb=x=>y(x,-1.4),yt=x=>y(x,1.4);
   const P=[[x0,yb(x0),0],[x0,yt(x0),0],[x1,yt(x1),0],[x1,yb(x1),0],[x0,yb(x0),0]];B.L(P,{c:C.ink,w:2.6});
   B.L([[c,yb(c),0],[c,yt(c),0]],{c:C.ink,w:2.6});
   rbox(B,[c,y(c,-.5),0],[c,y(c,.5),0],C.red);
   battV(B,x0,y(x0,-.1));
   bd(B,[c-1.25,y(c-1.25,.55),0],'I₁',C.teal,22);bd(B,[c+1.25,y(c+1.25,.55),0],'I₂',C.gold,22);
   tx(B,[c,y(c,-2.75),0],'two windows → two equations',{sz:14,c:C.gray});
   const xr=3.5;
   rows(B,xr,y(xr,2.0),.55,[['MESH (loop current) METHOD',C.teal,14,1],['assume a circulating current',C.ink,14,0],['per window (clockwise)',C.ink,14,0],['KVL written once per mesh',C.red,15,1],['shared R: (I₁ − I₂)·R',C.red,17,1],['equations = windows',C.ink,15,1],['supermesh: a current source',C.ink,14,0],['shared by two meshes →',C.ink,14,0],['one KVL + I₁ − I₂ = Isrc',C.gold,16,1]]);
   isrc(B,1.4,y(1.4,-2.4),C.gold,1);tx(B,[1.4,y(1.4,-3.15),0],'Isrc',{sz:14,c:C.gold});
   B.dyn((t,b)=>{[c-1.25,c+1.25].forEach((x,k)=>{const col=k?C.gold:C.teal,a0=-t*1.5+k*PI,f=a=>[x+.95*cos(a),y(x,-.15)+.8*sin(a),0];b.F(f,a0-5.2,a0,{c:col,w:3,seg:40});b.A(f(a0+.2),f(a0),{c:col,w:3})});
    dots(b,P,8,.1,t,C.gold,.1)});
  }},
 {conv:true,tp:5,t:'Nodal analysis: node voltages measured from one reference',
  d:'Nodal analysis labels each node with a voltage and chooses one node as the reference (0 V). Write KCL at every other node in terms of these voltages; a current source at a node slots straight in. The number of equations is the number of nodes minus one. A voltage source connected directly between two non-reference nodes forms a supernode: one KCL round both nodes plus the constraint V₁ − V₂ = Vsrc.',
  draw(B,i){
   const K=TK,y=(x,b)=>b+K*x,rail=x=>y(x,-1.5),xa=-4.4,xb=-1.6;
   const RL=[[-5.5,rail(-5.5),0],[.8,rail(.8),0]];B.L(RL,{c:C.ink,w:2.8});gnd(B,.3,rail(.3));
   B.L([[-5.5,rail(-5.5),0],[-5.5,y(-5.5,.3),0],[-4.4,y(-4.4,1.0),0]],{c:C.ink,w:2.6});
   isrc(B,-5.5,y(-5.5,-.5),C.gold,1);bd(B,[-6.1,y(-6.1,-.5),0],'Is',{sz:15,c:C.gold,a:'right'});
   B.L([[xa,y(xa,1.0),0],[xb,y(xb,1.0),0]],{c:C.red,w:2.6});battH(B,-3.0,y(-3.0,1.0));bd(B,[-3.0,y(-3.0,1.9),0],'Vs (supernode)',C.red,15);
   B.D([xa,y(xa,1.0),0],.17,{f:C.ink});B.D([xb,y(xb,1.0),0],.17,{f:C.ink});
   bd(B,[xa,y(xa,1.65),0],'V₁',C.red,22);bd(B,[xb,y(xb,1.65),0],'V₂',C.teal,22);
   rbox(B,[xa,y(xa,.6),0],[xa,y(xa,-.5),0],C.teal);rbox(B,[xb,y(xb,.6),0],[xb,y(xb,-.5),0],C.teal);
   bd(B,[xa+.65,y(xa,.05),0],'R₁',{sz:15,c:C.teal,a:'left'});bd(B,[xb+.65,y(xb,.05),0],'R₂',{sz:15,c:C.teal,a:'left'});
   bd(B,[.3,rail(.3)-1.0,0],'V₀ = 0 V (reference)',C.gray,14);
   const xr=3.7;
   rows(B,xr,y(xr,2.0),.55,[['NODAL (node voltage) METHOD',C.teal,14,1],['pick the reference (ground)',C.ink,14,0],['node: its voltage is 0 V',C.ink,14,0],['KCL at each non-reference node',C.red,14,1],['written in the node voltages',C.ink,14,0],['equations = nodes − 1',C.ink,15,1],['supernode: a voltage source',C.ink,14,0],['between non-reference nodes',C.ink,14,0],['→ one KCL + V₁ − V₂ = Vsrc',C.gold,15,1]]);
   const p1=al([[-5.5,y(-5.5,-.5),0],[-5.5,y(-5.5,.3),0],[-4.4,y(-4.4,1.0),0]],0);
   B.dyn((t,b)=>{const u=(t*.3)%1;b.D(al([[-5.5,y(-5.5,-.5),0],[-5.5,y(-5.5,.3),0],[-4.4,y(-4.4,1.0),0]],u),.11,{f:C.gold});
    b.D(al([[xa,y(xa,1.0),0],[xa,y(xa,-1.5),0]],(t*.5)%1),.11,{f:C.teal});
    b.D(al([[xa,y(xa,1.0),0],[xb,y(xb,1.0),0]],(t*.4)%1),.11,{f:C.red});
    b.D(al([[xb,y(xb,1.0),0],[xb,y(xb,-1.5),0]],(t*.5+.4)%1),.11,{f:C.teal});
    b.D(al(RL,1-(t*.35)%1),.11,{f:C.gray});b.D(p1,.1,{f:C.paper})});
  }},
 {conv:true,tp:4,t:'Choosing the method: mesh or nodal? Supernode and supermesh',
  d:'The circuit shape decides the method. Voltage sources in the loops of a planar circuit suit mesh analysis: one equation per window. Current sources feeding nodes, or many nodes on one rail, suit nodal analysis: one equation per non-reference node. Two special cases earn marks: a voltage source between two non-reference nodes is a supernode, a current source shared by two meshes is a supermesh, each adding one constraint. Write the equation count beside your work.',
  draw(B,i){
   const K=TK,y=(x,b)=>b+K*x;
   [[-3.1,1.3,'→ MESH',['voltage sources in loops,','planar circuit','equations = windows'],C.teal],[3.1,1.3,'→ NODAL',['current sources at nodes,','many nodes on one rail','equations = nodes − 1'],C.gold],
    [-3.1,-1.3,'SUPERNODE',['voltage source between','two non-reference nodes:','one KCL + V₁ − V₂ = Vsrc'],C.blue],[3.1,-1.3,'SUPERMESH',['current source shared','by two meshes:','one KVL + I₁ − I₂ = Isrc'],C.red]].forEach(k=>{const x=k[0],c=y(x,k[1]);slab(B,x,c,5.8,2.2,k[4],.14,K);bd(B,[x,c+.75,0],k[2],k[4],18);tx(B,[x,c+.15,0],k[3][0],{sz:14});tx(B,[x,c-.35,0],k[3][1],{sz:14});bd(B,[x,c-.85,0],k[3][2],C.ink,15)});
   arrow(B,[-.5,y(0,1.3),0],[.5,y(0,1.3),0],C.gray,2.4);arrow(B,[.5,y(0,-1.3),0],[-.5,y(0,-1.3),0],C.gray,2.4);
   bd(B,[0,-3.2,0],'self-check before submitting:',C.red,16);
   bd(B,[0,-3.75,0],'mesh count = windows',C.red,16);
   bd(B,[0,-4.3,0],'nodal count = nodes − 1',C.red,16);
   tx(B,[0,-4.85,0],'write it beside your equations',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,x=[-3.1,3.1,-3.1,3.1][k],c=y(x,[1.3,1.3,-1.3,-1.3][k]);slab(b,x,c,6.0,2.4,C.gold,.12+.16*(.5+.5*sin(t*6)),K,.55);b.D([x-2.6,c+.9,0],.16,{f:C.red});
    b.D([-.5+1*((t*.5)%1),y(0,1.3),0],.1,{f:C.gray});b.D([.5-1*((t*.5+.5)%1),y(0,-1.3),0],.1,{f:C.gray})});
  }},
/* ================= 1.4 dividers, source transformation, star-delta ================= */
 {conv:true,tp:6,t:'Voltage divider and current divider: whose R goes on top?',
  d:'In a series circuit the same current flows through both resistors, so the supply voltage divides in proportion to resistance: V1 = V·R1/(R1 + R2), with the resistor’s own value on top. In a parallel circuit the voltage is the same and the current divides inversely: I1 = I·R2/(R1 + R2), with the OTHER resistor on top. Example: 9 A splits between 6 Ω and 3 Ω, so the 6 Ω branch carries 9×3/(6 + 3) = 3 A and the 3 Ω branch carries 6 A.',
  draw(B,i){
   const K=TK,y=(x,b)=>b+K*x,yt=x=>y(x,1.0),yb=x=>y(x,-.6);
   const P1=[[-5.6,yb(-5.6),0],[-5.6,yt(-5.6),0],[-.6,yt(-.6),0],[-.6,yb(-.6),0],[-5.6,yb(-5.6),0]];B.L(P1,{c:C.ink,w:2.6});
   battV(B,-5.6,y(-5.6,.2));bd(B,[-5.6,y(-5.6,1.35),0],'V',C.ink,20);
   rbox(B,[-4.6,yt(-4.6),0],[-3.4,yt(-3.4),0],C.red);rbox(B,[-2.8,yt(-2.8),0],[-1.6,yt(-1.6),0],C.teal);
   bd(B,[-4.0,y(-4.0,1.75),0],'R₁',C.red,18);bd(B,[-2.2,y(-2.2,1.75),0],'R₂',C.teal,18);
   bd(B,[-4.0,y(-4.0,.2),0],'V₁',C.gold,20);bd(B,[-4.75,y(-4.75,.5),0],'+',{sz:14});bd(B,[-3.25,y(-3.25,.5),0],'−',{sz:14});
   const P2=[[.6,yb(.6),0],[.6,yt(.6),0],[5.6,yt(5.6),0],[5.6,yb(5.6),0],[.6,yb(.6),0]];B.L(P2,{c:C.ink,w:2.6});
   isrc(B,.6,y(.6,.2),C.gold,1);bd(B,[.0,y(0,.2),0],'I = 9 A',{sz:15,c:C.gold,a:'right'});
   rbox(B,[2.5,yt(2.5),0],[2.5,yb(2.5),0],C.red);rbox(B,[4.3,yt(4.3),0],[4.3,yb(4.3),0],C.teal);
   arrow(B,[1.5,yt(1.5),0],[2.2,yt(2.2),0],C.gold,3);arrow(B,[3.3,yt(3.3),0],[4.0,yt(4.0),0],C.gold,3);
   bd(B,[2.5,y(2.5,1.75),0],'R₁ = 6 Ω',C.red,16);bd(B,[4.3,y(4.3,1.75),0],'R₂ = 3 Ω',C.teal,16);
   bd(B,[1.55,y(1.55,.2),0],'I₁ = 3 A',C.red,14);bd(B,[3.4,y(3.4,.2),0],'I₂ = 6 A',C.teal,14);
   rows(B,-3.1,y(-3.1,-1.5),.6,[['VOLTAGE DIVIDER',C.green,15,1],['V1 = V·R1/(R1+R2)',C.ink,18,1],['same series current shares',C.ink,14,0],['the total voltage ∝ resistance',C.ink,14,0]]);
   rows(B,3.1,y(3.1,-1.5),.6,[['CURRENT DIVIDER',C.gold,15,1],['I1 = I·R2/(R1+R2)',C.ink,18,1],['same parallel voltage shares',C.ink,14,0],['the total current ∝ 1/R',C.ink,14,0],['(OPPOSITE of V-divider!)',C.red,14,1]]);
   bd(B,[-3.1,y(-3.1,-4.5),0],'series: R = R1 + R2 + …',C.gray,15);bd(B,[3.1,y(3.1,-4.5),0],'parallel: 1/R = 1/R1 + 1/R2',C.gray,15);
   bd(B,[-3.1,y(-3.1,-5.05),0],'two resistors: R1R2/(R1+R2)',C.gray,15);
   B.dyn((t,b)=>{dots(b,P1,8,.1,t,C.gold,.1);
    b.D(al([[.6,yb(.6),0],[.6,yt(.6),0]],(t*.5)%1),.11,{f:C.gold});
    b.D(al([[.6,yt(.6),0],[2.5,yt(2.5),0],[2.5,yb(2.5),0],[.6,yb(.6),0]],(t*.25)%1),.11,{f:C.gold});
    [0,.5].forEach(k=>b.D(al([[.6,yt(.6),0],[5.6,yt(5.6),0],[5.6,yb(5.6),0],[.6,yb(.6),0]],(t*.5+k)%1),.11,{f:C.gold}))});
  }},
 {conv:true,tp:3,t:'Source transformation: Vs+R ↔ Is∥R',
  d:'A real voltage source is an ideal voltage source Vs in series with a resistance Rs; a real current source is an ideal current source Is in parallel with a resistance Rp. Seen from the terminals a and b they are the same source when Rp = Rs and Is = Vs/Rs (equivalently Vs = Is·Rp). Example: 6 V with 2 Ω in series becomes 3 A with 2 Ω in parallel. Use the swap to move sources out of the way so that resistors combine into plain series and parallel groups.',
  draw(B,i){
   const K=TK,y=(x,b)=>b+K*x,yt=x=>y(x,.9),yb=x=>y(x,-.9);
   B.L([[-5.6,yb(-5.6),0],[-5.6,y(-5.6,-.62),0]],{c:C.ink,w:2.6});B.L([[-5.6,y(-5.6,.62),0],[-4.3,yt(-4.3),0]],{c:C.ink,w:2.6});
   B.L([[-2.9,yt(-2.9),0],[-1.6,yt(-1.6),0]],{c:C.ink,w:2.6});B.L([[-5.6,yb(-5.6),0],[-1.6,yb(-1.6),0]],{c:C.ink,w:2.6});
   B.C([-5.6,y(-5.6,0),0],.62,{n:'z',c:C.blue,f:C.blue,a:.3,w:2.6});bd(B,[-5.6,y(-5.6,0),0],'Vs',C.paper,16);
   rbox(B,[-4.3,yt(-4.3),0],[-2.9,yt(-2.9),0],C.gold);
   B.D([-1.6,yt(-1.6),0],.15,{f:C.ink});B.D([-1.6,yb(-1.6),0],.15,{f:C.ink});
   bd(B,[-5.6,y(-5.6,-1.3),0],'Vs = 6 V (e.g.)',C.blue,14);bd(B,[-3.6,y(-3.6,1.6),0],'Rs = 2 Ω',C.gold,16);
   bd(B,[-1.25,y(-1.25,1.35),0],'a',{sz:17});bd(B,[-1.25,y(-1.25,-1.25),0],'b',{sz:17});
   const P2=[[1.6,yt(1.6),0],[5.6,yt(5.6),0],[5.6,yb(5.6),0],[1.6,yb(1.6),0],[1.6,yt(1.6),0]];B.L(P2,{c:C.ink,w:2.6});
   isrc(B,5.6,y(5.6,0),C.green,1);rbox(B,[2.6,yt(2.6),0],[4.0,yt(4.0),0],C.gold);
   B.D([1.6,yt(1.6),0],.15,{f:C.ink});B.D([1.6,yb(1.6),0],.15,{f:C.ink});
   bd(B,[5.6,y(5.6,-1.25),0],'Is = 3 A',C.green,16);bd(B,[3.3,y(3.3,1.6),0],'Rp = Rs = 2 Ω',C.gold,16);
   bd(B,[1.25,y(1.25,1.35),0],'a',{sz:17});bd(B,[1.25,y(1.25,-1.25),0],'b',{sz:17});
   arrow(B,[-1.0,y(0,.3),0],[1.0,y(0,.3),0],C.red,3);arrow(B,[1.0,y(0,-.35),0],[-1.0,y(0,-.35),0],C.red,3);
   bd(B,[-3.0,y(-3.0,-2.75),0],'V-source with series R',C.blue,17);bd(B,[3.0,y(3.0,-2.75),0],'I-source with parallel R',C.green,17);
   bd(B,[0,-3.4,0],'Rp = Rs  and  Is = Vs/Rs',C.ink,19);
   tx(B,[0,-4.0,0],'(or Vs = Is·Rp)',{sz:15,c:C.gray});
   bd(B,[0,-4.6,0],'use it to make resistors fall',C.red,15);bd(B,[0,-5.15,0],'into plain series/parallel',C.red,15);
   B.dyn((t,b)=>{const u=.5-.5*cos(t*1.4);b.D([-1.0+2*u,y(0,.3),0],.13,{f:C.red});b.D([1.0-2*u,y(0,-.35),0],.13,{f:C.red});
    b.D(al([[-5.6,y(-5.6,.62),0],[-4.3,yt(-4.3),0],[-2.9,yt(-2.9),0],[-1.6,yt(-1.6),0]],(t*.3)%1),.1,{f:C.blue});
    b.D(al([[1.6,yt(1.6),0],[5.6,yt(5.6),0]],(t*.3)%1),.1,{f:C.green});b.D(al([[1.6,yb(1.6),0],[1.6,yt(1.6),0]],(t*.3+.3)%1),.1,{f:C.green})});
  }},
 {conv:true,tp:7,t:'Star (Y) ↔ delta (Δ): the formulas and the bridge circuit',
  d:'A delta (Δ) and a star (Y) of resistors can replace each other if the resistance between any two terminals stays the same. Δ → Y: each star resistor is the product of the two adjacent delta resistors divided by the sum of all three. Y → Δ: each delta resistor is the sum of the pair products divided by the opposite star resistor. For a balanced network RΔ = 3Ry. A bridge network is the classic case: nothing is in plain series or parallel, so convert, then reduce.',  draw(B,i){
   const K=TK,y=(x,b)=>b+K*x;
   const A=[-3.4,y(-3.4,1.4),0],Bp=[-4.6,y(-4.6,-.7),0],Cp=[-2.2,y(-2.2,-.7),0];
   B.P([A,Bp,Cp],{f:C.gold,a:.14,c:C.gold,w:2});
   zz(B,A,Bp,5,.14,{c:C.ink,w:2.6});zz(B,Bp,Cp,5,.14,{c:C.ink,w:2.6});zz(B,Cp,A,5,.14,{c:C.ink,w:2.6});
   [A,Bp,Cp].forEach(p=>B.D(p,.15,{f:C.ink}));
   bd(B,[-3.4,y(-3.4,1.95),0],'A',C.ink,20);bd(B,[-5.1,y(-5.1,-1.25),0],'B',C.ink,20);bd(B,[-1.7,y(-1.7,-1.25),0],'C',C.ink,20);
   tx(B,[-4.7,y(-4.7,.45),0],'Rca',{sz:13,c:C.gray,a:'right'});tx(B,[-3.4,y(-3.4,-1.25),0],'Rbc',{sz:13,c:C.gray});tx(B,[-2.1,y(-2.1,.45),0],'Rab',{sz:13,c:C.gray,a:'left'});
   const A2=[1.0,y(1.0,1.4),0],B2=[-.1,y(-.1,-.7),0],C2=[2.1,y(2.1,-.7),0],N=[1.0,y(1.0,.45),1.2];
   zz(B,N,A2,5,.13,{c:C.red,w:2.8});zz(B,N,B2,5,.13,{c:C.red,w:2.8});zz(B,N,C2,5,.13,{c:C.red,w:2.8});
   [A2,B2,C2].forEach(p=>B.D(p,.15,{f:C.ink}));B.D(N,.18,{f:C.red});
   bd(B,[1.0,y(1.0,1.95),0],'A',C.ink,20);bd(B,[-.6,y(-.6,-1.25),0],'B',C.ink,20);bd(B,[2.6,y(2.6,-1.25),0],'C',C.ink,20);
   tx(B,[1.75,y(1.75,1.0),0],'Ra',{sz:13,c:C.red,a:'left'});tx(B,[.1,y(.1,-.75),0],'Rb',{sz:13,c:C.red,a:'right'});tx(B,[1.9,y(1.9,-.75),0],'Rc',{sz:13,c:C.red,a:'left'});
   arrow(B,[-1.7,y(0,.5),0],[-1.0,y(0,.5),0],C.gold,3);arrow(B,[-1.0,y(0,-.1),0],[-1.7,y(0,-.1),0],C.gold,3);
   bd(B,[-3.4,y(-3.4,2.55),0],'Δ (delta)',C.gold,18);bd(B,[1.0,y(1.0,2.55),0],'Y (star)',C.red,18);
   const xr=4.3;
   rows(B,xr,y(xr,2.0),.6,[['STAR (Y) ↔ DELTA (Δ)',C.teal,14,1],['Δ→Y: R1 = Rbc·Rca/ΣRΔ',C.ink,16,1],['adjacent product ÷ ΣRΔ',C.gray,14,0],['Y→Δ: Σ of pair products',C.ink,16,1],['÷ opposite Ry',C.gray,14,0],['balanced: RΔ = 3·Ry',C.red,18,1]]);
   rows(B,-1.2,y(-1.2,-2.4),.55,[['bridge circuits that refuse',C.red,15,1],['plain series/parallel:',C.ink,14,0],['convert the Δ, then reduce',C.ink,14,0]]);
   const T=[3.5,y(3.5,-2.2),0],L=[1.9,y(1.9,-3.2),0],R=[5.1,y(5.1,-3.2),0],Bm=[3.5,y(3.5,-4.1),0];
   B.P([T,L,R],{f:C.gold,a:.2,c:C.gold,w:2});B.L([L,R],{c:C.ink,w:2.2});B.C([3.5,y(3.5,-3.2),0],.3,{n:'z',c:C.ink,w:2});
   [[T,L],[T,R],[L,Bm],[R,Bm]].forEach(s=>zz(B,s[0],s[1],5,.12,{c:C.ink,w:2.2}));[T,L,R,Bm].forEach(p=>B.D(p,.13,{f:C.ink}));
   bd(B,[3.5,y(3.5,-1.75),0],'bridge: convert the gold Δ',C.gold,14);bd(B,[3.5,y(3.5,-2.65),0],'Δ',{sz:15,c:C.gold});
   const G=[-3.4,y(-3.4,.1),0];
   B.dyn((t,b)=>{const u=.5-.5*cos(t*1.3),p=v3.lerp(G,N,u);b.D(p,.17,{f:C.gold});slab(b,-3.4,y(-3.4,.1),2.6,2.4,C.gold,.14*(1-u),K,.6);slab(b,1.0,y(1.0,.45),2.6,2.4,C.red,.16*u,K,.6)});
  }}
);
(PACK['beee:1']=PACK['beee:1']||[]).push(
/* ================= 2.1 AC quantities ================= */
 {conv:true,tp:1,t:'Four numbers of a sine: instantaneous, peak, average, RMS',
  d:'For v(t) = Vm sin(ωt + φ) four values describe the wave. The instantaneous value changes every instant. The peak Vm is the maximum excursion from zero: the design value for insulation. The average over a full cycle is exactly 0; over half a cycle it is 0.637 Vm = 2Vm/π. The RMS value is 0.707 Vm = Vm/√2, the steady DC voltage that would heat a resistor equally, and the value meters and the mains quote.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,A=1.3,x0=-4.4,x1=2.4,f=(x,t)=>y(x,.2)+A*sin(1.05*(x-x0)-1.5*t);
   const ln=(v,o)=>B.L([[x0,y(x0,v),0],[x1,y(x1,v),0]],o);
   ln(.2,{c:C.gray,w:1.6});ln(.2+A,{c:C.gold,w:1.6,d:[6,4]});ln(.2-A,{c:C.gold,w:1.6,d:[6,4]});ln(.2+A*.707,{c:C.pink,w:2,d:[5,4]});
   B.L([[0,y(0,.2),0],[x1,y(x1,.2),0]],{c:C.green,w:2.6});B.L([[-.1,y(0,.2+A*.637),0],[x1,y(x1,.2+A*.637),0]],{c:C.green,w:1.8,d:[4,3]});
   B.L([[1.4,y(1.4,.2),0],[1.4,y(1.4,.2+A),0]],{c:C.ink,w:1.2,d:[3,3]});
   bd(B,[-6.0,y(-6,.2+A),0],'+Vm (peak)',C.gold,15,{a:'left'});bd(B,[-6.0,y(-6,.2-A),0],'−Vm',C.gold,15,{a:'left'});bd(B,[-6.0,y(-6,.2+A*.707),0],'Vrms = 0.707 Vm',{sz:14,c:C.pink,a:'left'});
   bd(B,[-1.0,y(-1,.2+A+.6),0],'v(t) = Vm sin(ωt + φ)',C.blue,19);
   tx(B,[-1.0,y(-1,.2-A-.5),0],'average over full cycle = 0',{sz:14,c:C.green});tx(B,[-1.0,y(-1,.2-A-1.0),0],'half-cycle average',{sz:14,c:C.green});bd(B,[-1.0,y(-1,.2-A-1.5),0],'= 0.637 Vm = 2Vm/π',C.green,15);
   bd(B,[1.65,y(1.65,.2+A+.35),0],'v now',{sz:13,c:C.ink,a:'left'});
   rows(B,4.5,y(4.5,1.9),.5,[['THE FOUR NUMBERS OF A SINE',C.teal,14,1],['instantaneous: v = Vm sin θ',C.ink,14,0],['changes every instant',C.gray,14,0],['peak Vm: maximum excursion',C.ink,14,0],['from zero',C.gray,14,0],['average: 0 (full cycle)',C.ink,14,0],['0.637 Vm (half cycle)',C.gray,14,0],['RMS: 0.707 Vm — the value',C.ink,14,0],['meters and the mains quote',C.red,14,1]]);
   B.dyn((t,b)=>{const g=x=>f(x,t);ribbon(b,g,x0,x1,.9,{f:C.blue});b.F(x=>[x,g(x),0],x0,x1,{c:C.blue,w:3,seg:100});b.D([1.4,g(1.4),0],.15,{f:C.red})});
  }},
 {conv:true,tp:2,t:'Form factor 1.11, peak factor 1.414; mains 230 V → 325 V',
  d:'Form factor = RMS ÷ average = 0.707/0.637 = 1.11 and peak factor (crest factor) = peak ÷ RMS = 1/0.707 = 1.414: quote both for the sinusoid, because other waveforms give other numbers. The 230 V mains is an RMS value, so its peak is 230 × 1.414 ≈ 325 V: insulation and capacitor ratings must survive the peak, while meters read the RMS. RMS means the DC value that produces the same heat in the same resistor.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,x0=-4.6,x1=-.4,A=1.6,f=x=>y(x,.3)+A*sin(1.35*(x-x0));
   B.L([[x0,y(x0,.3),0],[x1,y(x1,.3),0]],{c:C.gray,w:1.6});
   slab(B,(x0+x1)/2,y((x0+x1)/2,.3+A),x1-x0,.14,C.gold,.5,K,.9);slab(B,(x0+x1)/2,y((x0+x1)/2,.3-A),x1-x0,.14,C.gold,.35,K,.9);
   slab(B,(x0+x1)/2,y((x0+x1)/2,.3+A*.707),x1-x0,.12,C.pink,.55,K,.7);slab(B,(x0+x1)/2,y((x0+x1)/2,.3-A*.707),x1-x0,.12,C.pink,.4,K,.7);
   ribbon(B,f,x0,x1,.9,{f:C.blue});B.F(x=>[x,f(x),0],x0,x1,{c:C.blue,w:3,seg:100});
   bd(B,[-5.9,y(-5.9,.3+A),0],'peak 325 V',C.gold,15,{a:'left'});bd(B,[-5.9,y(-5.9,.3+A*.707),0],'RMS 230 V',{sz:14,c:C.pink,a:'left'});bd(B,[-5.9,y(-5.9,.3-A),0],'−325 V',{sz:13,c:C.gold,a:'left'});
   bd(B,[-2.5,y(-2.5,2.5),0],'mains 230 V is RMS',C.blue,16);
   bd(B,[-2.5,y(-2.5,.3-A-.55),0],'peak = 230 × 1.414 ≈ 325 V',C.red,16);
   tx(B,[-2.5,y(-2.5,.3-A-1.1),0],'insulation must survive the peak',{sz:14});tx(B,[-2.5,y(-2.5,.3-A-1.65),0],'meters read the RMS',{sz:14});
   // same heat: AC and DC fed resistors
   const yc=(x,b)=>y(x,-3.9)+0;
   B.L([[-5.4,y(-5.4,-3.4),0],[-5.4,y(-5.4,-4.4),0],[-4.4,y(-4.4,-4.4),0]],{c:C.ink,w:2.2});B.L([[-3.0,y(-3,-4.4),0],[-2.2,y(-2.2,-4.4),0],[-2.2,y(-2.2,-3.4),0],[-5.4,y(-5.4,-3.4),0]],{c:C.ink,w:2.2});
   B.C([-5.4,y(-5.4,-3.9),0],.45,{n:'z',c:C.ink,w:2.2});B.F(a=>[-5.4+a*.13,y(-5.4,-3.9)+.15*sin(a*2*PI),0],-2,2,{c:C.ink,w:1.8});
   rbox(B,[-4.4,y(-4.4,-4.4),0],[-3.0,y(-3,-4.4),0],C.red);bd(B,[-5.9,y(-5.9,-3.9),0],'AC',{sz:13,a:'left'});bd(B,[-3.7,y(-3.7,-3.9),0],'R',{sz:13,c:C.red});
   B.L([[-1.4,y(-1.4,-3.4),0],[-1.4,y(-1.4,-4.4),0],[-.4,y(-.4,-4.4),0]],{c:C.ink,w:2.2});B.L([[1.0,y(1,-4.4),0],[1.8,y(1.8,-4.4),0],[1.8,y(1.8,-3.4),0],[-1.4,y(-1.4,-3.4),0]],{c:C.ink,w:2.2});
   battV(B,-1.4,y(-1.4,-3.9));rbox(B,[-.4,y(-.4,-4.4),0],[1.0,y(1,-4.4),0],C.red);bd(B,[-1.9,y(-1.9,-3.9),0],'DC',{sz:13,a:'right'});bd(B,[.3,y(.3,-3.9),0],'R',{sz:13,c:C.red});
   bd(B,[-1.9,y(-1.9,-4.95),0],'same heat in the same R',{sz:13,c:C.red});
   slab(B,4.1,y(4.1,1.5),4.2,1.5,C.teal,.14,K);bd(B,[4.1,y(4.1,2.0),0],'FORM FACTOR',C.teal,16);tx(B,[4.1,y(4.1,1.5),0],'RMS / average',{sz:14});bd(B,[4.1,y(4.1,1.0),0],'= 0.707 / 0.637 = 1.11',C.ink,16);
   slab(B,4.1,y(4.1,-.5),4.2,1.5,C.gold,.14,K);bd(B,[4.1,y(4.1,0),0],'PEAK FACTOR',C.gold,16);tx(B,[4.1,y(4.1,-.5),0],'peak / RMS',{sz:14});bd(B,[4.1,y(4.1,-1.0),0],'= 1 / 0.707 = 1.414',C.ink,16);
   bd(B,[4.1,y(4.1,-1.9),0],'quote both for the SINUSOID',C.red,15);tx(B,[4.1,y(4.1,-2.4),0],'other waves give other numbers',{sz:14,c:C.gray});
   tx(B,[4.1,y(4.1,-3.1),0],'RMS: the DC value that heats',{sz:14});tx(B,[4.1,y(4.1,-3.6),0],'the same resistor equally',{sz:14});
   B.dyn((t,b)=>{const u=(t*.5)%1;b.D([lerp(x0,x1,(t*.25)%1),f(lerp(x0,x1,(t*.25)%1)),0],.14,{f:C.gold});
    for(let k=0;k<4;k++){const q=.5+.5*sin(t*5-k*.6);b.D([-3.7+k*.3-.45,y(-3.7,-4.1)+.2*q,0],.07+q*.04,{f:C.red});b.D([.3+k*.3-.45,y(.3,-4.1)+.2*(.5+.5*sin(t*5-k*.6-2)),0],.07+.05*(.5+.5*sin(t*5-k*.6-2)),{f:C.red})}
    b.F(a=>[-5.4+a*.13,y(-5.4,-3.9)+.15*sin(a*2*PI-6*t),0],-2,2,{c:C.gold,w:2.4})});
  }},
/* ================= 2.2 phase and phasors ================= */
 {conv:true,tp:3,t:'Phase: i lags v by φ; phasors rotate together',
  d:'Two sinusoids of the same frequency differ only by a phase angle φ. In an inductive circuit the current reaches its peak after the voltage: i lags v (ELI). A phasor is a sine wave drawn as a rotating arrow whose length is the amplitude; both arrows rotate at ω together, so only the angle between them matters, and algebra on the frozen arrows reproduces the time-domain result.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x;
   B.L([[-5.6,y(-5.6,-.2),0],[-.2,y(-.2,-.2),0]],{c:C.gray,w:1.6});
   bd(B,[-5.4,y(-5.4,1.6),0],'v',C.blue,20);bd(B,[-5.4,y(-5.4,-1.7),0],'i',C.red,20);
   bd(B,[-2.9,y(-2.9,2.1),0],'i lags v by φ (L behaviour)',C.red,16);
   tx(B,[-2.9,y(-2.9,-2.0),0],'same wave, simpler algebra',{sz:14,c:C.gray});
   slab(B,3.6,y(3.6,.1),4.6,3.4,C.teal,.08,K,.1);B.C([3.6,y(3.6,.1),0],1.4,{n:'z',c:C.gray,w:1.2});
   bd(B,[3.6,y(3.6,2.3),0],'PHASOR VIEW',C.teal,15);bd(B,[4.9,y(4.9,1.55),0],'V',C.blue,17);bd(B,[5.6,y(5.6,1.55),0],'I',C.red,17);tx(B,[3.0,y(3.0,1.55),0],'φ = angle from V to I',{sz:13,c:C.pink,a:'right'});
   bd(B,[3.6,y(3.6,-2.0),0],'rotate at ω together',{sz:14});tx(B,[3.6,y(3.6,-2.5),0],'only the angles matter',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const w=1.5*t,f=(x,ph,amp)=>[x,y(x,-.2)+amp*sin(1.25*(x+5.2)-w-ph),0];
    ribbon(b,x=>f(x,0,.9)[1],-5.2,-.2,.8,{f:C.blue});b.F(x=>f(x,0,.9),-5.2,-.2,{c:C.blue,w:3,seg:100});b.F(x=>f(x,1,.7),-5.2,-.2,{c:C.red,w:3,seg:100});
    arc(b,[-5.2,y(-5.2,-.2),0],.7,-1,0,{c:C.pink,w:2});b.T([-4.6,y(-4.6,.1),0],'φ',{b:1,sz:16,c:C.pink});
    const cx=3.6,cy=y(3.6,.1),R=1.35,rI=1.0,V=[cx+cos(w)*R,cy+sin(w)*R,0],I=[cx+cos(w-1)*rI,cy+sin(w-1)*rI,0];
    b.A([cx,cy,0],V,{c:C.blue,w:3.4});b.A([cx,cy,0],I,{c:C.red,w:3.4});b.D(V,.1,{f:C.blue});b.D(I,.1,{f:C.red});arc(b,[cx,cy,0],.6,w-1,w,{c:C.pink,w:2})});
  }},
 {conv:true,tp:3,t:'ELI the ICE man: L lags 90°, C leads 90°, R in phase',
  d:'The phase rules follow from the element equations. In an inductor v = L di/dt, so the current peaks a quarter cycle after the voltage: current LAGS by 90° (E leads I). In a capacitor i = C dv/dt, so the current peaks before the voltage: current LEADS by 90° (I leads E). In a resistor the two are in phase. Quote “ELI the ICE man” for the phase question; the element voltages of a series circuit then add as phasors to give the impedance triangle.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,X=[-4.1,0,4.1],T=[['L: current LAGS',C.teal,'φ = +90°','stores magnetic energy'],['C: current LEADS',C.gold,'φ = −90°','stores electric energy'],['R: in phase',C.blue,'φ = 0°','pure dissipation']];
   X.forEach((x,k)=>{slab(B,x,y(x,-.2),3.8,4.3,T[k][1],.1,K);B.C([x,y(x,-.45),0],1.15,{n:'z',c:C.gray,w:1.2});bd(B,[x,y(x,1.75),0],T[k][0],T[k][1],16);bd(B,[x,y(x,-2.1),0],T[k][2],C.ink,17);tx(B,[x,y(x,-2.65),0],T[k][3],{sz:14,c:C.gray})});
   bd(B,[0,-3.55,0],'ELI the ICE man',C.red,24);bd(B,[0,-4.15,0],'E leads I in L · I leads E in C',C.ink,16);
   B.dyn((t,b)=>{const w=t*.8;X.forEach((x,k)=>{const cy=y(x,-.45),d=[-PI/2,PI/2,0][k],V=[x+cos(w)*1.05,cy+sin(w)*1.05,0],I=[x+cos(w+d)*.8,cy+sin(w+d)*.8,0];
    b.A([x,cy,0],V,{c:C.blue,w:3.2});b.A([x,cy,0],I,{c:C.red,w:3.2});
    b.D(V,.1,{f:C.blue});b.D(I,.1,{f:C.red});if(k<2)b.F(a=>[x+cos(a)*.5,cy+sin(a)*.5,0],Math.min(w,w+d),Math.max(w,w+d),{c:C.pink,w:2})})});
   tx(B,[0,-2.95,0],'blue: V   red: I   pink arc: φ',{sz:13,c:C.gray});
  }},
 {conv:true,tp:3,t:'Two notations: rectangular a + jb and polar |V| ∠θ',
  d:'A phasor can be written in two ways. Rectangular form V = a + jb gives its horizontal and vertical parts; polar form V = |V| ∠θ gives its length and angle, with |V| = √(a² + b²) and θ = atan(b/a). Convert fluently between them. The working rule that saves whole marks: add and subtract in rectangular form, multiply and divide in polar form, because lengths multiply and angles add.',
  draw(B,i){
   const K=.121,cx=-2.6,cy=-.5+K*cx;
   slab(B,cx,cy,5.8,4.4,C.teal,.08,K,.1);
   arrow(B,[cx-2.7,cy,0],[cx+2.7,cy,0],C.gray,1.6);arrow(B,[cx,cy-1.9,0],[cx,cy+1.9,0],C.gray,1.6);
   tx(B,[cx+2.8,cy-.3,0],'re',{sz:13,c:C.gray,a:'left'});tx(B,[cx+.3,cy+2.0,0],'j',{sz:13,c:C.gray,a:'left'});
   rows(B,3.7,2.0+K*3.7,.52,[['TWO NOTATIONS — convert fluently',C.teal,14,1],['rectangular: V = a + jb',C.ink,15,1],['horizontal and vertical parts',C.gray,14,0],['add and subtract here',C.red,14,1],['polar: V = |V| ∠θ',C.ink,15,1],['|V| = √(a² + b²)',C.ink,15,1],['θ = atan(b/a)',C.ink,15,1],['length and angle',C.gray,14,0],['multiply and divide here',C.red,14,1],['that rule saves whole marks',C.gray,14,0]]);
   const w=.62,R=2.2,V=[cx+cos(w)*R,cy+sin(w)*R,0],H=[V[0],cy,0];
   B.L([V,H],{c:C.teal,w:1.6,d:[4,3]});B.L([H,[cx,cy,0]],{c:C.teal,w:1.6,d:[4,3]});
   arrow(B,[cx,cy,0],H,C.teal,3);arrow(B,H,V,C.teal,3);arrow(B,[cx,cy,0],V,C.red,3.6);B.F(a=>[cx+cos(a)*.7,cy+sin(a)*.7,0],0,w,{c:C.gold,w:2});
   bd(B,[(cx+V[0])/2,cy-.35,0],'a',C.teal,16);bd(B,[V[0]+.35,(cy+V[1])/2,0],'b',C.teal,16,{a:'left'});bd(B,[cx+cos(w/2)*1.0,cy+sin(w/2)*1.0,0],'θ',C.gold,15);bd(B,[cx+cos(w)*R*.5,cy+sin(w)*R*.5+.4,0],'V',C.red,17);
   B.dyn((t,b)=>{const u=(t*.4)%1;b.D(v3.lerp([cx,cy,0],V,u),.15,{f:C.gold});b.D(v3.lerp([cx,cy,0],H,u),.11,{f:C.teal});b.D(v3.lerp(H,V,u),.11,{f:C.teal})});
  }},
/* ================= 2.3 impedance, power factor, power triangle ================= */
 {conv:true,tp:4,t:'Impedance triangle and power triangle: the same shape',
  d:'For a series R-L-C load Z = R + j(XL − XC), with XL = 2πfL and XC = 1/ωC, so |Z| = √(R² + X²) and φ = atan(X/R); admittance is Y = 1/Z in siemens. Real power P = VI cosφ does the work, Q = VI sinφ oscillates between source and load, and S = VI is what the equipment must carry, with S² = P² + Q². The power triangle and the impedance triangle are the same triangle in two units: ohms and volt-amperes.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,ph=Math.atan(2.2/3.4);
   const tri=(x0,col,c1,c2)=>{const o=[x0,y(x0,-1.1),0],q=[x0+3.4,y(x0+3.4,-1.1),0],tp=[x0+3.4,y(x0+3.4,1.1),0];B.P([o,q,tp],{f:col,a:.15,c:col,w:2});arrow(B,o,q,c1,3.4);arrow(B,q,tp,c2,3.4);arrow(B,o,tp,C.gold,3.6);arc(B,o,.9,0,ph,{c:C.pink,w:2});return[o,q,tp]};
   const Z=tri(-5.4,C.teal,C.red,C.blue),Pw=tri(1.0,C.green,C.green,C.pink);
   const lab=(o,q,tp,L)=>{bd(B,[(o[0]+q[0])/2,(o[1]+q[1])/2-.45,0],L[0],L[4],17);bd(B,[q[0]+.25,(q[1]+tp[1])/2,0],L[1],L[5],15,{a:'left'});bd(B,[(o[0]+tp[0])/2-.1,(o[1]+tp[1])/2+.5,0],L[2],C.gold,17);bd(B,[o[0]+1.15,y(o[0]+1.15,-1.1)+.3,0],'φ',C.pink,16);bd(B,[o[0]+1.7,y(o[0]+1.7,-1.1)-.95,0],L[3],C.ink,14)};
   lab(Z[0],Z[1],Z[2],['R','X = XL − XC','|Z|','ohms',C.red,C.blue]);
   lab(Pw[0],Pw[1],Pw[2],['P (W) real','Q (VAR)','S = VI (VA)','volt-amperes',C.green,C.pink]);
   bd(B,[-3.7,y(-3.7,2.1),0],'IMPEDANCE TRIANGLE',C.teal,16);bd(B,[2.7,y(2.7,2.1),0],'POWER TRIANGLE',C.green,16);
   rows(B,-3.7,y(-3.7,-2.5),.5,[['Z = R + j(XL − XC)',C.ink,15,1],['XL = 2πfL   XC = 1/ωC',C.ink,14,1],['|Z| = √(R² + X²)',C.ink,14,1],['φ = atan(X/R)',C.ink,14,1],['admittance Y = 1/Z (siemens)',C.gray,14,0]]);
   rows(B,2.7,y(2.7,-2.5),.5,[['S² = P² + Q²   pf = cos φ = P/S',C.ink,14,1],['P = VI cos φ (real, does work)',C.ink,14,1],['Q = VI sin φ (fills the lines)',C.ink,14,1],['lagging pf = inductive load',C.gray,14,0],['same triangle, two unit systems',C.gray,14,0]]);
   B.dyn((t,b)=>{const u=(t*.35)%1;[Z,Pw].forEach(T=>{b.D(v3.lerp(T[0],T[2],u),.15,{f:C.gold})});b.X([Z[1][0],Z[1][1],0],[.2,2.2*(.5+.5*sin(t*1.2))+.1,.5],{f:C.blue,a:.5,c:C.blue})});
  }},
 {conv:true,tp:4,t:'Power factor is economics: the same kW, twice the current',
  d:'Power factor pf = cosφ = P/S measures how much of the apparent power S = VI does useful work. For the same useful power a low pf forces a larger current through the cables: I = P/(V cosφ). A 1 kW motor at pf 0.5 on 230 V draws 1000/(230 × 0.5) ≈ 8.7 A; a 1 kW heater at pf 1 draws 4.3 A. Larger current means larger I²R losses, thicker conductors and a bigger transformer rating, so utilities penalise low pf; shunt capacitors fix it by supplying lagging VARs locally.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x;
   const c1=[[-5.6,y(-5.6,1.3),0],[-1.2,y(-1.2,1.3),0]],c2=[[-5.6,y(-5.6,-1.3),0],[-1.2,y(-1.2,-1.3),0]];
   rod(B,c1[0],c1[1],.24,C.gray,.4);rod(B,c2[0],c2[1],.24,C.gray,.4);
   B.X([-.2,y(-.2,1.3),0],[1.6,1.4,1.2],{f:C.teal,a:.35,c:C.teal});bd(B,[-.2,y(-.2,1.3),0],'MOTOR',C.ink,15);
   B.X([-.2,y(-.2,-1.3),0],[1.6,1.4,1.2],{f:C.red,a:.3,c:C.red});bd(B,[-.2,y(-.2,-1.3),0],'HEATER',C.ink,15);
   bd(B,[-6.0,y(-6,2.1),0],'230 V supply',{sz:13,c:C.gray,a:'left'});
   bd(B,[-3.4,y(-3.4,2.3),0],'1 kW motor, pf 0.5',C.teal,16);bd(B,[-3.4,y(-3.4,.3),0],'I = 1000/(230·0.5) ≈ 8.7 A',C.teal,16);
   bd(B,[-3.4,y(-3.4,-.3),0],'1 kW heater, pf 1.0',C.red,16);bd(B,[-3.4,y(-3.4,-2.3),0],'I = 1000/230 ≈ 4.3 A',C.red,16);
   B.X([.7,y(.7,-2.6),0],[.7,.9,.7],{f:C.blue,a:.4,c:C.blue});B.L([[.7,y(.7,-1.3),0],[.7,y(.7,-2.15),0]],{c:C.blue,w:2.4});bd(B,[1.3,y(1.3,-2.6),0],'shunt C',{sz:13,c:C.blue,a:'left'});
   tx(B,[-2.6,y(-2.6,-3.3),0],'more dots = more current = more I²R loss',{sz:14,c:C.gray});
   rows(B,4.0,y(4.0,2.2),.52,[['I = P / (V cos φ)',C.red,18,1],['pf = cos φ = P/S',C.ink,15,1],['P = VI cos φ (does the work)',C.ink,14,1],['Q = VI sin φ (fills the lines)',C.ink,14,1],['lagging pf = inductive load',C.gray,14,0],['low pf → larger I²R losses,',C.ink,14,0],['thicker conductors, bigger',C.ink,14,0],['transformer rating → penalties',C.ink,14,0],['fix: shunt capacitors supply',C.red,14,1],['the lagging VARs locally:',C.red,14,1],['pf ↑, current ↓ (lab LE-3)',C.red,14,1]]);
   B.dyn((t,b)=>{dots(b,c1,9,.5,t,C.teal,.1);dots(b,c2,9,.25,t,C.red,.1);
    b.X([.7,y(.7,-2.6),0],[.7,.9,.7],{f:C.blue,a:.2+.3*(.5+.5*sin(t*4)),c:C.blue});const u=(t*.3)%1;b.D([.7,y(.7,-1.3)-(1.0*u),0],.09,{f:C.blue})});
  }},
/* ================= 2.4 three-phase systems ================= */
 {conv:true,tp:6,t:'Three-phase: three equal sines 120° apart, R → Y → B',
  d:'A three-phase supply is three sinusoids of equal amplitude displaced by a third of a cycle, 120°, in the phase sequence R → Y → B. Because they are equal and evenly spaced, their sum is zero at every instant: what one phase returns, another carries, so a balanced load needs no neutral current. The sequence matters: swapping two phases reverses a motor and upsets parallel operation.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,x0=-5.0,x1=4.6,A=1.15,f=(x,k)=>y(x,.3)+A*sin(1.0*(x-x0)-k*2*PI/3);
   B.L([[x0,y(x0,.3),0],[x1,y(x1,.3),0]],{c:C.gray,w:1.6});
   const cols=[C.red,C.gold,C.blue],zs=[1.2,0,-1.2];
   ['R','Y','B'].forEach((n,k)=>bd(B,[x0-.5,y(x0,.3)+1.55,zs[k]],n,cols[k],20));
   bd(B,[-.2,y(-.2,2.3),0],'three equal sines, 120° apart',C.ink,16);
   bd(B,[.2,y(.2,-1.75),0],'sum of the three = 0 at every instant',C.gold,15);
   tx(B,[.2,y(.2,-2.3),0],'neutral current → 0 when balanced',{sz:14,c:C.gray});
   bd(B,[.2,y(.2,-3.05),0],'phase sequence R → Y → B',C.red,16);bd(B,[5.0,y(5.0,-.55),0],'sum = 0',{sz:14,c:C.gold});
   B.dyn((t,b)=>{const g=(x,k)=>y(x,.3)+A*sin(1.0*(x-x0)-1.5*t-k*2*PI/3);
    for(let k=0;k<3;k++){const z=zs[k];for(let j=0;j<14;j++){const xa=x0+(x1-x0)*j/14,xb=x0+(x1-x0)*(j+1)/14;b.P([[xa,g(xa,k),z],[xb,g(xb,k),z],[xb,g(xb,k),z-.5],[xa,g(xa,k),z-.5]],{f:cols[k],a:.14,nostroke:true})}
     b.F(x=>[x,g(x,k),z],x0,x1,{c:cols[k],w:3,seg:100})}
    const xs=x0+1.2+((t*.25)%1)*(x1-x0-2.4);b.L([[xs,y(xs,.3-A-.3),0],[xs,y(xs,.3+A+.3),0]],{c:C.ink,w:1.2,d:[3,3]});
    const sm=[xs,y(xs,.3),0];for(let k=0;k<3;k++){const p=[xs,g(xs,k),zs[k]];b.D(p,.13,{f:cols[k]});b.L([p,sm],{c:C.gray,w:1})}
    b.D(sm,.16,{f:C.gold})});
  }},
 {conv:true,tp:6,t:'Star and delta: where the √3 goes (400 V / 230 V)',
  d:'The same three windings can be connected in star or in delta. Star (Y): the line voltage is √3 times the phase voltage, VL = √3·Vph, the line current equals the phase current, and the neutral gives two voltages, 230 V per phase and 400 V between lines in India; used for distribution. Delta (Δ): VL = Vph and IL = √3·Iph; no neutral, and the loops carry the circulating third harmonic; used for transmission and motors. Star puts the √3 on voltage, delta on current.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x;
   const N=[-3.7,y(-3.7,-.4),0],R=[-3.7,y(-3.7,1.3),0],Y=[-5.0,y(-5,-1.7),0],Bp=[-2.4,y(-2.4,-1.7),0];
   B.L([N,R],{c:C.red,w:2.6});B.L([N,Y],{c:C.gold,w:2.6});B.L([N,Bp],{c:C.blue,w:2.6});
   rbox(B,[N[0],N[1]+.3,0],[N[0],R[1]-.3,0],C.red);zz(B,[N[0]-.3,N[1]-.2,0],[Y[0]+.25,Y[1]+.3,0],5,.12,{c:C.gold,w:2.6});zz(B,[N[0]+.3,N[1]-.2,0],[Bp[0]-.25,Bp[1]+.3,0],5,.12,{c:C.blue,w:2.6});
   B.L([[N[0],N[1],0],[N[0],N[1]-.6,0]],{c:C.ink,w:2.2});gnd(B,N[0],N[1]-.6);bd(B,[N[0]+.45,N[1]-.75,0],'N (neutral)',{sz:13,a:'left'});
   [R,Y,Bp].forEach((p,k)=>{B.D(p,.15,{f:C.ink});bd(B,[p[0],p[1]+(k===0?.45:-.45),0],['R','Y','B'][k],[C.red,C.gold,C.blue][k],18)});
   B.L([[R[0]+.35,R[1],0],[Bp[0]+.35,Bp[1],0]],{c:C.pink,w:1.6,d:[5,4]});bd(B,[R[0]+.45,(R[1]+Bp[1])/2,0],'VL = 400 V',{sz:13,c:C.pink,a:'left'});
   bd(B,[N[0]-.3,(N[1]+R[1])/2,0],'Vph = 230 V',{sz:13,c:C.red,a:'right'});
   bd(B,[-3.7,y(-3.7,2.1),0],'STAR (Y)',C.teal,17);
   rows(B,-3.7,y(-3.7,-2.7),.48,[['VL = √3 × Vph     IL = Iph',C.ink,15,1],['neutral → two voltages',C.ink,14,0],['phase 230 V, line 400 V (India)',C.red,14,1],['used for distribution',C.gray,14,0]]);
   const R2=[3.3,y(3.3,1.3),0],Y2=[1.9,y(1.9,-1.2),0],B2=[4.7,y(4.7,-1.2),0];
   zz(B,R2,Y2,5,.12,{c:C.red,w:2.6});zz(B,Y2,B2,5,.12,{c:C.gold,w:2.6});zz(B,B2,R2,5,.12,{c:C.blue,w:2.6});
   [R2,Y2,B2].forEach((p,k)=>{B.D(p,.15,{f:C.ink});bd(B,[p[0],p[1]+(k===0?.45:-.45),0],['R','Y','B'][k],[C.red,C.gold,C.blue][k],18)});
   bd(B,[3.3,y(3.3,-.05),0],'Δ',{sz:22,c:C.gold});
   bd(B,[3.3,y(3.3,2.1),0],'DELTA (Δ)',C.gold,17);
   rows(B,3.3,y(3.3,-2.1),.48,[['VL = Vph     IL = √3 × Iph',C.ink,15,1],['no neutral; loops carry',C.ink,14,0],['the circulating third harmonic',C.ink,14,0],['used for transmission / motors',C.gray,14,0]]);
   bd(B,[0,-4.6,0],'Y: √3 on VOLTAGE   Δ: √3 on CURRENT',C.red,17);tx(B,[0,-5.15,0],'never both at once',{sz:14,c:C.gray});
   B.dyn((t,b)=>{dots(b,[Y,N,R],4,.35,t,C.gold,.1);dots(b,[Bp,N],3,.35,t,C.gold,.1);
    dots(b,[R2,Y2,B2,R2],9,.3,t,C.gold,.1);b.F(a=>[3.3+cos(a)*.45,y(3.3,-.05)+sin(a)*.45,0],-t*2,-t*2+4.5,{c:C.red,w:2.4});
    b.D([3.3+cos(-t*2)*.45,y(3.3,-.05)+sin(-t*2)*.45,0],.1,{f:C.red})});
  }},
 {conv:true,tp:6,t:'Why three-phase won: constant power, fewer wires',
  d:'Three-phase won for three reasons the exam asks you to list. Power delivery is constant: the three pulsations interleave, unlike single phase, which pulses at twice the line frequency. It saves conductors: three wires (four with neutral) instead of six. It produces a genuinely rotating magnetic field, which makes induction motors self-starting. Balanced means all three impedances are equal, the currents are equal and their sum, the neutral current, is zero.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x;
   B.L([[-5.6,y(-5.6,-1.0),0],[-1.4,y(-1.4,-1.0),0]],{c:C.gray,w:1.4});
   B.F(x=>[x,y(x,-1.0+.95*pow(sin(1.25*(x+5.6)),2)),0],-5.6,-1.4,{c:C.gold,w:2.6,seg:80});
   B.L([[-5.6,y(-5.6,-.05),0],[-1.4,y(-1.4,-.05),0]],{c:C.teal,w:3.6});
   bd(B,[-3.5,y(-3.5,1.1),0],'single phase: pulses at 2ω',C.gold,14);bd(B,[-3.5,y(-3.5,.55),0],'three-phase total: constant',C.teal,14);
   for(let k=0;k<6;k++)rod(B,[-5.6,y(-5.6,-1.9-k*.2),0],[-3.7,y(-3.7,-1.9-k*.2),0],.065,C.gray,.45);
   for(let k=0;k<3;k++)rod(B,[-2.9,y(-2.9,-2.0-k*.3),0],[-1.4,y(-1.4,-2.0-k*.3),0],.12,C.teal,.45);
   bd(B,[-4.65,y(-4.65,-3.45),0],'six wires',{sz:13,c:C.gray});bd(B,[-2.15,y(-2.15,-3.45),0],'three wires',C.teal,13);tx(B,[-3.5,y(-3.5,-3.95),0],'material saved every kilometre',{sz:14});
   B.C([.9,y(.9,-1.6),0],1.2,{n:'z',c:C.gray,w:1.4});bd(B,[.9,y(.9,.05),0],'rotating magnetic field',C.red,14);tx(B,[.9,y(.9,-3.2),0],'self-starting induction motors',{sz:14});
   slab(B,4.3,y(4.3,-1.0),3.6,5.0,C.gold,.12,K);
   rows(B,4.3,y(4.3,1.1),.52,[['WHY THREE-PHASE WON',C.gold,15,1],['constant total power',C.ink,14,1],['(single phase pulses at 2ω)',C.gray,14,0],['three wires instead of six',C.ink,14,1],['rotating magnetic field →',C.ink,14,1],['self-starting motors',C.ink,14,1],['balanced: all three',C.red,14,1],['impedances equal, currents',C.red,14,1],['equal, neutral current = 0',C.red,14,1]]);
   B.dyn((t,b)=>{const a=t*1.4;b.A([.9,y(.9,-1.6),0],[.9+cos(a)*1.05,y(.9,-1.6)+sin(a)*1.05,0],{c:C.red,w:3.4});
    for(let k=0;k<3;k++){const g=a-k*2*PI/3;b.D([.9+cos(g)*1.2,y(.9,-1.6)+sin(g)*1.2,0],.1,{f:[C.red,C.gold,C.blue][k]})}
    const u=(t*.4)%1;b.D([lerp(-5.6,-1.4,u),y(-3.5,-.05),0],.12,{f:C.teal});b.D([lerp(-5.6,-1.4,u),y(lerp(-5.6,-1.4,u),-1+.95*pow(sin(1.25*((lerp(-5.6,-1.4,u))+5.6)-1.6*t),2)),0],.12,{f:C.gold});
    for(let k=0;k<3;k++)b.D([lerp(-2.9,-1.4,(t*.5+k/3)%1),y(lerp(-2.9,-1.4,(t*.5+k/3)%1),-2.0-k*.3),0],.07,{f:C.teal})});
  }}
);
(PACK['beee:2']=PACK['beee:2']||[]).push(
/* ================= 3.1 electromagnetic laws and inductance ================= */
 {conv:true,tp:0,t:'Faraday and Lenz: e = −N dΦ/dt, changing flux induces EMF',
  d:'Faraday’s law: the EMF induced in a coil is e = −N dΦ/dt, proportional to the number of turns and to how fast the flux through it changes. The minus sign is Lenz’s law: the induced EMF drives a current that opposes the change causing it. This is the basis of every generator and transformer. The classic one-mark trap: a transformer works only on AC, because a constant (DC) flux gives dΦ/dt = 0, no EMF, and the winding is a short circuit.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,cy=y(-3,.4),G=[-2.8,y(-2.8,-2.0),0];
   coil(B,-4.4,-1.6,cy,.8,C.teal,8);
   B.L([[-4.4,cy-.8,0],[-4.4,y(-4.4,-2.0),0],[-3.35,y(-3.35,-2.0),0]],{c:C.ink,w:2.2});B.L([[-2.25,y(-2.25,-2.0),0],[-1.6,cy-.8,0]],{c:C.ink,w:2.2});
   B.C(G,.55,{n:'z',c:C.ink,w:2.4});tx(B,[-2.8,y(-2.8,-2.85),0],'galvanometer: induced current',{sz:13,c:C.gray});
   bd(B,[-3.0,y(-3,3.15),0],'FARADAY’S LAW',C.red,17);bd(B,[-3.0,y(-3,2.6),0],'e = −N dΦ/dt',C.ink,24);
   tx(B,[-3.0,y(-3,-3.6),0],'changing flux through a coil',{sz:14});bd(B,[-3.0,y(-3,-4.15),0],'induces an EMF that opposes',C.red,14);bd(B,[-3.0,y(-3,-4.65),0],'the change (the Lenz minus sign)',C.red,14);
   bd(B,[-3.0,cy+1.3,0],'Φ (changing flux)',{sz:14,c:C.gold});
   slab(B,3.6,y(3.6,1.2),4.8,2.4,C.red,.14,K);
   rows(B,3.6,y(3.6,2.05),.5,[['THE ONE-MARK TRAP: DC',C.red,15,1],['EMF needs CHANGING flux',C.ink,14,1],['DC: dΦ/dt = 0 → no EMF',C.ink,14,0],['primary = a short circuit',C.ink,14,0]]);
   slab(B,3.6,y(3.6,-1.7),4.8,1.9,C.teal,.14,K);
   rows(B,3.6,y(3.6,-1.1),.5,[['basis of every generator',C.teal,15,1],['and every transformer',C.teal,15,1],['generator = Faraday on a',C.gray,14,0],['moving coil',C.gray,14,0]]);
   B.dyn((t,b)=>{const L=.5+.5*sin(t*3);for(let k=0;k<4;k++){const yy=[-.35,.35,-.35,.35][k],zz=[-.35,-.35,.35,.35][k];b.A([-4.9+K*0,cy+yy,zz],[-2.2+1.0*L+K*0,cy+yy,zz],{c:C.gold,w:2.6})}
    b.L([[-4.9,cy,0],[-1.0,cy,0]],{c:C.gold,w:1,d:[3,3]});
    const a=.8*cos(t*3),N=[G[0]+.45*sin(a),G[1]+.45*cos(a),0];b.L([G,N],{c:C.red,w:3});b.D(N,.09,{f:C.red});
    b.X([3.6,y(3.6,1.2),0],[4.8,2.4,.4],{f:C.red,a:.06+.12*L,c:C.red})});
  }},
 {conv:true,tp:1,t:'Self-inductance L and mutual inductance M on one core',
  d:'Self-inductance measures how much EMF a coil’s own changing current induces in it: L = NΦ/I in henry, so v = L di/dt, and the coil stores ½LI² in its magnetic field. Mutual inductance extends this to a second coil: M = N₂Φ₂/I₁, so a changing current in coil 1 induces v₂ = M di₁/dt in coil 2 and vice versa. The coupling coefficient k = M/√(L₁L₂) measures how completely coil 1’s flux links coil 2; k → 1 for an iron core.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,cy=y(-1,1.0);
   rod(B,[-5.3,cy,0],[3.3,cy,0],.2,C.gray,.35,12);
   coil(B,-4.7,-2.7,cy,.75,C.red,7);coil(B,.7,2.7,cy,.75,C.teal,7);
   bd(B,[-3.7,y(-3.7,2.55),0],'coil 1 (I₁)',C.red,16);bd(B,[1.7,y(1.7,2.55),0],'coil 2',C.teal,16);
   tx(B,[-1,y(-1,1.5),0],'shared flux',{sz:13,c:C.gray});
   slab(B,-3.6,y(-3.6,-1.5),4.6,3.6,C.red,.12,K);
   rows(B,-3.6,y(-3.6,.1),.5,[['SELF-INDUCTANCE L',C.red,15,1],['L = NΦ / I   (henry)',C.ink,16,1],['v = L di/dt: its own current',C.ink,14,0],['induces an opposing EMF',C.ink,14,0],['energy stored = ½ L I²',C.red,15,1],['in the magnetic field',C.gray,14,0]]);
   slab(B,2.0,y(2.0,-1.5),5.2,3.6,C.teal,.12,K);
   rows(B,2.0,y(2.0,.1),.5,[['MUTUAL INDUCTANCE M',C.teal,15,1],['M = N₂Φ₂ / I₁',C.ink,16,1],['current in coil 1 links coil 2:',C.ink,14,0],['v₂ = M di₁/dt (and vice versa)',C.ink,14,0],['coupling coefficient k = M/√(L₁L₂)',C.red,14,1],['k → 1 for an iron core',C.gray,14,0]]);
   bd(B,[0,-3.6,0],'energy bookkeeping: L stores ½LI²,',C.green,15);bd(B,[0,-4.15,0],'C stores ½CV² — magnetic, electric',C.green,15);
   B.dyn((t,b)=>{const a=t*2.2;for(let k=0;k<5;k++){const q=a+k*2*PI/5;b.D([-3.7+.75*cos(q),cy+.75*sin(q),0],.1,{f:C.red});const q2=-a*1.0+k*2*PI/5+.6;b.D([1.7+.75*cos(q2),cy+.75*sin(q2),0],.1,{f:C.teal})}
    const P=[[-5.3,cy,0],[3.3,cy,0]];dots(b,P,7,.2,t,C.gold,.09)});
  }},
 {conv:true,tp:0,t:'Four laws in one card: Faraday, Lenz, Ampère, F = BIl',
  d:'Four laws cover the electromagnetics of this unit. Faraday: changing flux induces an EMF, e = −N dΦ/dt. Lenz: that EMF opposes the change, which is what the minus sign says. Ampère and Biot–Savart: an electric current produces a magnetic field, H = NI/l for a coil. Force on a conductor: F = BIl sinθ, the motor principle. A generator is Faraday’s law applied to a moving coil; a motor is F = BIl applied to a current-carrying coil.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,xl=-3.0;
   [['FARADAY',C.red,'changing flux induces EMF','e = −N dΦ/dt'],['LENZ',C.gold,'the induced EMF OPPOSES the change','that is the − sign'],['AMPÈRE / BIOT–SAVART',C.teal,'current produces a magnetic field','H = NI / l'],['FORCE ON A CONDUCTOR',C.blue,'the motor principle','F = B I l sin θ']].forEach((r,k)=>{const c=y(xl,2.0-k*1.45);slab(B,xl,c,5.8,1.3,r[1],.13,K);bd(B,[xl,c+.4,0],r[0],r[1],14);tx(B,[xl,c-.05,0],r[2],{sz:14});bd(B,[xl,c-.5,0],r[3],C.ink,14)});
   const ry=.3+K*3.2;rod(B,[1.0,ry,.3],[5.4,ry,.3],.2,C.teal,.5,12);
   [1.4,2.4,3.4,4.4].forEach(x=>arrow(B,[x,y(x,2.1),-.6],[x,y(x,-1.2),-.6],C.blue,2.4));
   bd(B,[1.0,y(1,2.4),-.6],'B',{sz:16,c:C.blue,a:'left'});arrow(B,[4.4,ry+.0,.75],[3.2,ry,.75],C.gold,3.4);bd(B,[4.6,y(4.6,ry+.5),.8],'I',{sz:16,c:C.gold,a:'left'});
   bd(B,[3.2,y(3.2,2.0),.8],'F = B I l sin θ',C.red,17);
   bd(B,[3.2,y(3.2,-1.8),0],'θ = angle between I and B',{sz:14,c:C.gray});
   bd(B,[0,-3.75,0],'generator = Faraday on a moving coil',C.red,16);bd(B,[0,-4.35,0],'motor = F = BIl on a coil in the field',C.red,16);
   B.dyn((t,b)=>{const u=(t*.6)%1;for(let k=0;k<4;k++)b.D([lerp(1.0,5.4,(u+k/4)%1),ry,.3],.1,{f:C.gold});
    const f=.6+.4*(.5+.5*sin(t*3));arrow(b,[3.2,ry+.2,.3],[3.2,ry+.2+1.6*f,.3],C.red,3.6);
    [1.4,2.4,3.4,4.4].forEach(x=>b.D([x,y(x,-1.2)+2.6*((t*.4)%1),-.6],.08,{f:C.blue}));
    const c=y(xl,2.0-(Math.floor(t/1.5)%4)*1.45);slab(b,xl,c,5.8,1.3,C.gold,.12+.1*(.5+.5*sin(t*5)),K,.5)});
  }},
/* ================= 3.2 DC machines ================= */
 {conv:true,tp:2,t:'DC machine: stator poles, rotor and the commutator',
  d:'A DC machine is one construction with two roles. The stator carries the field poles on the yoke and produces the flux. The rotor (armature) is a laminated core with windings that spin in that flux. The commutator and brushes do the crucial conversion: the coil’s internal AC becomes DC outside (generator), or outside DC becomes unidirectional torque (motor). Name the parts in this order in the exam: yoke, poles, armature, commutator, brushes.',
  draw(B,i){
   const cy=-.1;                                                 // machine axis along x at height cy
   tube(B,cy,-2.6,2.6,1.95,C.gray,1.6,10);
   B.X([0,cy+1.45,0],[2.2,.8,1.2],{f:C.red,a:.45,c:C.red});bd(B,[0,cy+1.45,1.3],'N',{sz:22,c:C.ink});
   B.X([0,cy-1.45,0],[2.2,.8,1.2],{f:C.blue,a:.45,c:C.blue});bd(B,[0,cy-1.45,1.3],'S',{sz:22,c:C.ink});
   rod(B,[-2.0,cy,0],[2.0,cy,0],1.05,C.teal,.3,18);rod(B,[-3.6,cy,0],[3.8,cy,0],.14,C.ink,.6,10);
   rod(B,[2.3,cy,0],[3.1,cy,0],.42,C.gold,.5,12);B.X([2.7,cy+.62,0],[.5,.32,.5],{f:C.ink,a:.7});B.X([2.7,cy-.62,0],[.5,.32,.5],{f:C.ink,a:.7});
   bd(B,[0,cy+2.7,0],'STATOR: field poles on the yoke',C.gray,16);
   arrow(B,[-2.6,-2.6,0],[-1.4,cy-.6,0],C.teal,1.6);bd(B,[-3.9,-2.4,0],'ROTOR (armature):',{sz:15,c:C.teal,a:'right'});bd(B,[-3.9,-2.95,0],'laminated core',{sz:14,c:C.teal,a:'right'});bd(B,[-3.9,-3.45,0],'+ windings',{sz:14,c:C.teal,a:'right'});
   arrow(B,[4.6,cy+1.5,0],[3.1,cy+.7,0],C.gold,1.6);bd(B,[4.7,cy+1.85,0],'COMMUTATOR + BRUSHES',C.gold,14);tx(B,[4.7,cy+1.3,0],'convert AC in the coil',{sz:14});tx(B,[4.7,cy+.8,0],'↔ DC outside',{sz:14});
   bd(B,[3.6,cy-1.6,0],'brush',{sz:13,c:C.ink,a:'left'});
   B.dyn((t,b)=>{const a0=t*2.4;for(let k=0;k<8;k++){const a=a0+k*PI/4,c=[k%2?C.ink:C.teal];b.L([[-2.0,cy+1.05*cos(a),1.05*sin(a)],[2.0,cy+1.05*cos(a),1.05*sin(a)]],{c,w:2.4})}
    b.L([[2.3,cy+.42*cos(a0),.42*sin(a0)],[3.1,cy+.42*cos(a0),.42*sin(a0)]],{c:C.red,w:3});b.D([1.9,cy+1.05*cos(a0),1.05*sin(a0)],.14,{f:C.red})});
  }},
 {conv:true,tp:2,t:'DC generator and DC motor: two equations, back-EMF chain',
  d:'Spun mechanically, the machine is a generator: the coil moves in the field flux, e = Blv is induced, and the commutator rectifies it to DC outside, with Eg = ΦZNP/(60A). Fed electrically, it is a motor: a current-carrying coil in the field feels F = BIl, producing torque, and the voltage balance is V = Eb + Ia·Ra. The back-EMF self-regulates the armature current: Ia↑ → torque↑ → speed↑ → Eb↑ → Ia↓. State both equations.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x;
   const pic=(cx,cy,col)=>{B.X([cx-1.9,cy,0],[.5,1.6,.9],{f:C.red,a:.35,c:C.red});bd(B,[cx-1.9,cy,1.1],'N',{sz:18,c:C.ink});B.X([cx+1.9,cy,0],[.5,1.6,.9],{f:C.blue,a:.35,c:C.blue});bd(B,[cx+1.9,cy,1.1],'S',{sz:18,c:C.ink});
    [-.5,0,.5].forEach(d=>arrow(B,[cx-1.6,cy+d*1.2,0],[cx+1.6,cy+d*1.2,0],col,1.4));B.D([cx,cy,0],.14,{f:C.ink})};
   slab(B,-3.2,y(-3.2,.5),5.6,4.4,C.green,.12,K);bd(B,[-3.2,y(-3.2,2.3),0],'DC GENERATOR (Faraday)',C.green,15);pic(-3.2,y(-3.2,1.0),C.blue);
   rows(B,-3.2,y(-3.2,-.55),.48,[['mechanical input spins the coil',C.ink,14,0],['in the field flux → e = Blv',C.ink,14,0],['commutator → DC outside',C.ink,14,0],['Eg = ΦZNP/(60A)  (EMF eq.)',C.green,15,1]]);
   slab(B,3.2,y(3.2,.5),5.6,4.4,C.red,.1,K);bd(B,[3.2,y(3.2,2.3),0],'DC MOTOR (F = BIl)',C.red,15);pic(3.2,y(3.2,1.0),C.blue);
   rows(B,3.2,y(3.2,-.55),.48,[['current-carrying coil in field →',C.ink,14,0],['force → torque → rotation;',C.ink,14,0],['back-EMF Eb regulates Ia',C.ink,14,0],['V = Eb + Ia·Ra',C.red,15,1]]);
   const ch=['Ia ↑','torque ↑','speed ↑','Eb ↑','Ia ↓'];ch.forEach((s,k)=>{const x=-4.4+k*2.2;bx(B,[x,-3.4,0],[1.7,.7,.4],s,C.gold,{sz:15});if(k<4)arrow(B,[x+.9,-3.4,0],[x+1.3,-3.4,0],C.ink,2.2)});
   tx(B,[0,-4.45,0],'back-EMF logic chain (self-regulating)',{sz:14,c:C.gray});
   bd(B,[0,-5.0,0],'spun = generator · fed = motor',C.red,15);
   B.dyn((t,b)=>{const th=t*2.5,c=Math.cos(th),s2=Math.sin(th);[-3.2,3.2].forEach((cx,j)=>{const cy=y(cx,1.0),col=j?C.red:C.teal;
     b.L([[cx-.9*c,cy+.6,-.9*s2],[cx+.9*c,cy+.6,.9*s2],[cx+.9*c,cy-.6,.9*s2],[cx-.9*c,cy-.6,-.9*s2],[cx-.9*c,cy+.6,-.9*s2]],{c:col,w:3});
     b.D([cx+.9*c,cy+.6,.9*s2],.11,{f:C.gold});b.D([cx-.9*c,cy-.6,-.9*s2],.11,{f:C.gold});
     if(j){arrow(b,[cx+.9*c,cy+.6,.9*s2],[cx+.9*c,cy+1.5,.9*s2],C.red,2.6);arrow(b,[cx-.9*c,cy-.6,-.9*s2],[cx-.9*c,cy-1.5,-.9*s2],C.red,2.6)}else{arrow(b,[cx,cy+1.1,0],[cx+.5,cy+1.5,0],C.gold,3)}});
    b.D([-4.4+2.2*((t*.9)%5),-3.0,0],.12,{f:C.red})});
  }},
 {conv:true,tp:2,t:'DC motor types: separately excited, shunt, series, compound',
  d:'The field connection decides the character of a DC machine. Separately excited: the field has its own supply. Shunt: the field is in parallel with the armature and the speed stays nearly constant, so shunt motors drive machine tools. Series: the field is in series with the armature and gives a huge starting torque, used for traction and cranes, but it must never run unloaded. Compound uses both windings as a compromise, for presses and shears.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,X=[-4.8,-1.6,1.6,4.8];
   const arm=(x,yy)=>{disc(B,x,yy,.42,C.teal,.4);bd(B,[x,yy,.6],'A',{sz:16,c:C.ink})},fld=(x0,x1,yy,col)=>coil(B,x0,x1,yy,.25,col,4);
   X.forEach((x,k)=>{const yt=y(x,1.5),yb=y(x,-.7),ym=y(x,.4);slab(B,x,y(x,.4),2.9,3.0,[C.gray,C.teal,C.red,C.gold][k],.1,K);
    // supply on the left side
    battV(B,x-1.2,y(x,.4));B.L([[x-1.2,yt,0],[x-1.2,y(x,.65),0]],{c:C.ink,w:2});B.L([[x-1.2,y(x,.15),0],[x-1.2,yb,0]],{c:C.ink,w:2});B.L([[x-1.2,yt,0],[x-.6,yt,0]],{c:C.ink,w:2});B.L([[x-1.2,yb,0],[x+1.2,yb,0],[x+1.2,yt,0]],{c:C.ink,w:2});
    if(k===0){B.L([[x+.1,yt,0],[x+1.2,yt,0]],{c:C.ink,w:2});fld(x-.6,x+.1,yt,C.gold);arm(x+.65,ym);B.L([[x+.65,yt,0],[x+.65,ym+.42,0]],{c:C.ink,w:2});B.L([[x+.65,ym-.42,0],[x+.65,yb,0]],{c:C.ink,w:2});B.L([[x+1.2,yt,0],[x+1.2,yb,0]],{c:C.ink,w:2})}
    if(k===1){fld(x-.6,x+.1,yt,C.gold);B.L([[x+.1,yt,0],[x+1.2,yt,0]],{c:C.ink,w:2});arm(x+.65,ym);B.L([[x+.65,yt,0],[x+.65,ym+.42,0]],{c:C.ink,w:2});B.L([[x+.65,ym-.42,0],[x+.65,yb,0]],{c:C.ink,w:2})}
    if(k===2){fld(x-.6,x+.1,yt,C.gold);B.L([[x+.1,yt,0],[x+1.2,yt,0]],{c:C.ink,w:2});B.L([[x+1.2,yt,0],[x+1.2,ym+.42,0]],{c:C.ink,w:2});B.L([[x+1.2,ym-.42,0],[x+1.2,yb,0]],{c:C.ink,w:2});arm(x+1.2,ym)}
    if(k===3){fld(x-.6,x+.1,yt,C.gold);B.L([[x+.1,yt,0],[x+1.2,yt,0]],{c:C.ink,w:2});B.L([[x+.55,yt,0],[x+.55,ym+.42,0]],{c:C.ink,w:2});disc(B,x+.55,ym,.3,C.gold,.4);bd(B,[x+.55,ym,.6],'Fsh',{sz:12,c:C.ink});B.L([[x+.55,ym-.3,0],[x+.55,yb,0]],{c:C.ink,w:2});B.L([[x+1.2,yt,0],[x+1.2,ym+.42,0]],{c:C.ink,w:2});B.L([[x+1.2,ym-.42,0],[x+1.2,yb,0]],{c:C.ink,w:2});arm(x+1.2,ym)}});
   const T=[['separately excited','own field supply'],['shunt: field ∥ armature','steady speed · drives'],['series: field in series','huge starting torque · traction'],['compound: both windings','compromise · presses']];
   X.forEach((x,k)=>{bd(B,[x,y(x,-1.3),0],T[k][0],[C.gray,C.teal,C.red,C.gold][k],13);tx(B,[x,y(x,-1.85),0],T[k][1],{sz:13,c:C.gray})});
   bd(B,[0,-2.9,0],'shunt = constant-speed drives,',C.red,15);bd(B,[0,-3.45,0],'series = traction, compound = presses',C.red,15);
   B.dyn((t,b)=>{X.forEach((x,k)=>{const yt=y(x,1.5),yb=y(x,-.7),ym=y(x,.4);const P=[[x-1.2,yt,0],[x+1.2,yt,0],[x+1.2,yb,0],[x-1.2,yb,0],[x-1.2,yt,0]];dots(b,P,5,.25,t+k*.1,C.gold,.09);
    b.X([x+1.2,ym,0],[.3,.3,.3],{f:C.gold,a:.2+.3*(.5+.5*sin(t*6)),c:C.gold})})});
  }},
/* ================= 3.3 single-phase transformer ================= */
 {conv:true,tp:3,t:'Single-phase transformer: laminated core, two windings',
  d:'A transformer transfers AC power between two windings through a common core with no moving parts, which is why its efficiency is about 97–99%. The core is laminated silicon steel: the thin insulated laminations cut eddy-current loss. The primary (N₁ turns, V₁) and the secondary (N₂ turns, V₂) share the core flux, so the voltage ratio follows the turns ratio V₂/V₁ = N₂/N₁: the transformer trades voltage for current at nearly constant power. It works only on AC.',
  draw(B,i){
   const cx=-1.2,zs=[-.5,0,.5],cy=-.8;
   zs.forEach(z=>{B.X([cx-1.9,cy,z],[.6,3.8,.26],{f:C.gray,a:.3,c:C.gray,w:1.2});B.X([cx+1.9,cy,z],[.6,3.8,.26],{f:C.gray,a:.3,c:C.gray,w:1.2});B.X([cx,cy+1.6,z],[4.4,.6,.26],{f:C.gray,a:.3,c:C.gray,w:1.2});B.X([cx,cy-1.6,z],[4.4,.6,.26],{f:C.gray,a:.3,c:C.gray,w:1.2})});
   coilY(B,cy-1.1,cy+1.1,cx-1.9,.75,C.red,9,-.1);coilY(B,cy-1.1,cy+1.1,cx+1.9,.75,C.teal,5,-.1);
   bd(B,[cx-1.9,cy+2.05,0],'PRIMARY',C.red,16);bd(B,[cx+1.9,cy+2.05,0],'SECONDARY',C.teal,16);
   bd(B,[cx-1.9,cy+1.6,0],'N₁ turns, V₁',{sz:14,c:C.red});bd(B,[cx+1.9,cy+1.6,0],'N₂ turns, V₂',{sz:14,c:C.teal});
   bd(B,[cx,cy+.35,.5],'Φ',{sz:20,c:C.gold});tx(B,[cx,cy-.2,.5],'flux in the core',{sz:13,c:C.gold});
   bd(B,[cx,cy+2.7,0],'CORE (laminated, low-loss)',C.gray,16);
   rows(B,3.9,1.6,.5,[['no moving parts →',C.ink,14,0],['efficiency ≈ 97–99%',C.ink,15,1],['V2/V1 = N2/N1',C.red,16,1],['trades voltage for current',C.ink,14,0],['at near-constant power',C.gray,14,0],['works only on AC',C.red,15,1]]);
   B.dyn((t,b)=>{const P=[[cx-1.6,cy+1.3,.6],[cx+1.6,cy+1.3,.6],[cx+1.6,cy-1.3,.6],[cx-1.6,cy-1.3,.6],[cx-1.6,cy+1.3,.6]];dots(b,P,10,.12,t,C.gold,.1);
    for(let k=0;k<5;k++){const q=t*3+k*2*PI/5;b.D([cx-1.9+.75*cos(q),cy-.1+.75*sin(q),-.1],.09,{f:C.red});b.D([cx+1.9+.75*cos(q+1),cy-.1+.75*sin(q+1),-.1],.09,{f:C.teal})}});
  }},
 {conv:true,tp:4,t:'EMF equation E = 4.44 f Φm N and why 4.44',
  d:'Faraday’s law applied to a sinusoidal flux gives the transformer EMF equation E = 4.44 f Φm N per winding: f is the supply frequency in hertz, Φm the peak core flux in webers and N the number of turns of that winding. The constant 4.44 is 4 × 1.11, where 1.11 is the form factor of a sine, because the RMS value of the induced EMF is 4.44 times the frequency–flux product. The equation needs a changing flux, so a transformer works only on AC.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,x0=-5.4,x1=-.4,A=.9,W=1.3,f=x=>y(x,1.1)+A*sin(W*(x-x0)),g=x=>y(x,-1.3)+.75*cos(W*(x-x0));
   B.L([[x0,y(x0,1.1),0],[x1,y(x1,1.1),0]],{c:C.gray,w:1.4});B.L([[x0,y(x0,-1.3),0],[x1,y(x1,-1.3),0]],{c:C.gray,w:1.4});
   B.L([[x0,y(x0,1.1+A),0],[x1,y(x1,1.1+A),0]],{c:C.gold,w:1.4,d:[5,4]});bd(B,[x0-.1,y(x0,1.1+A),0],'Φm',{sz:16,c:C.gold,a:'right'});
   bd(B,[x0-.1,y(x0,1.1),0],'Φ',{sz:18,c:C.gold,a:'right'});bd(B,[x0-.1,y(x0,-1.3),0],'E',{sz:18,c:C.teal,a:'right'});
   tx(B,[-2.9,y(-2.9,2.6),0],'core flux and the EMF it induces',{sz:14,c:C.gray});
   rows(B,3.6,y(3.6,2.2),.5,[['EMF EQUATION',C.teal,15,1],['E = 4.44 f Φm N',C.ink,22,1],['f = supply frequency (Hz)',C.ink,14,0],['Φm = peak core flux (Wb)',C.ink,14,0],['N = turns of that winding',C.ink,14,0],['4.44 = 4 × 1.11 (form factor)',C.red,14,1]]);
   slab(B,3.6,y(3.6,-2.4),4.8,2.2,C.red,.14,K);
   rows(B,3.6,y(3.6,-1.7),.5,[['WHY ONLY ON AC',C.red,15,1],['needs CHANGING flux',C.ink,14,1],['DC: dΦ/dt = 0, no EMF,',C.ink,14,0],['winding = short circuit',C.ink,14,0]]);
   tx(B,[-2.9,y(-2.9,-3.0),0],'E peaks where Φ crosses zero (steepest)',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const ff=x=>y(x,1.1)+A*sin(W*(x-x0)-1.5*t),gg=x=>y(x,-1.3)+.75*cos(W*(x-x0)-1.5*t);
    ribbon(b,ff,x0,x1,.8,{f:C.gold});b.F(x=>[x,ff(x),0],x0,x1,{c:C.gold,w:3,seg:90});b.F(x=>[x,gg(x),0],x0,x1,{c:C.teal,w:3,seg:90});
    const u=(t*.25)%1,xa=lerp(x0,x1,u);b.D([xa,ff(xa),0],.14,{f:C.gold});b.D([xa,gg(xa),0],.14,{f:C.teal});b.L([[xa,y(xa,1.1+A),0],[xa,y(xa,-1.3-.75),0]],{c:C.ink,w:1,d:[3,3]})});
  }},
 {conv:true,tp:5,t:'Turns ratio K and voltage regulation: 230/115 V, N₁ = 400',
  d:'The ratios: K = N₂/N₁ = E₂/E₁ = I₁/I₂; K > 1 steps up, K < 1 steps down. Example: a 230/115 V transformer with N₁ = 400 has K = 115/230 = 0.5, so N₂ = 200 turns, and the secondary current is twice the primary current. Voltage regulation = (V₂ no-load − V₂ full-load)/V₂ full-load × 100%: as load current rises the I₂R₂ drops grow and V₂ falls slightly; smaller is better. In lab LE-4 measure V₁ and V₂, compute K and compare with the nameplate.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,cx=-4.3;
   B.X([cx,0,0],[2.4,.4,.5],{f:C.gray,a:.3,c:C.gray});B.X([cx,2.0,0],[2.4,.4,.5],{f:C.gray,a:.3,c:C.gray});B.X([cx-1.0,1.0,0],[.4,2.4,.5],{f:C.gray,a:.3,c:C.gray});B.X([cx+1.0,1.0,0],[.4,2.4,.5],{f:C.gray,a:.3,c:C.gray});
   coilY(B,.5,1.5,cx-1.0,.55,C.red,8);coilY(B,.5,1.5,cx+1.0,.55,C.teal,4);
   bd(B,[cx-1.0,2.6,0],'230 V',{sz:14,c:C.red});bd(B,[cx+1.0,2.6,0],'115 V',{sz:14,c:C.teal});tx(B,[cx-1.0,-.4,0],'N₁ = 400',{sz:13,c:C.red});tx(B,[cx+1.0,-.4,0],'N₂ = ?',{sz:13,c:C.teal});
   rows(B,cx,y(cx,-1.2),.5,[['K = 115/230 = 0.5',C.ink,15,1],['step-down (K < 1)',C.red,14,1],['N₂ = 0.5 × 400 = 200 turns',C.ink,14,1],['I₁/I₂ = K ⇒ I₂ = 2·I₁',C.ink,14,1]]);
   rows(B,-.2,y(-.2,2.2),.5,[['K = N2/N1 = E2/E1 = I1/I2',C.ink,15,1],['step-up K>1 • step-down K<1',C.ink,14,0],['regulation =',C.ink,14,0],['(V2nl − V2fl)/V2fl × 100%',C.ink,15,1],['smaller is better',C.red,14,1],['no moving parts, ≈ 97–99% η',C.gray,14,0]]);
   slab(B,3.9,y(3.9,.6),4.2,3.6,C.teal,.1,K);
   arrow(B,[2.3,y(2.3,-.8),0],[5.6,y(5.6,-.8),0],C.gray,1.6);arrow(B,[2.3,y(2.3,-.8),0],[2.3,y(2.3,2.1),0],C.gray,1.6);
   bd(B,[5.4,y(5.4,1.35),0],'I₂ load',{sz:13,c:C.gray});bd(B,[2.4,y(2.4,2.35),0],'V₂',{sz:13,c:C.gray,a:'left'});
   B.F(u=>[2.4+3.1*u,y(2.4+3.1*u,1.9-.9*u),0],0,1,{c:C.teal,w:3.2,seg:20});bd(B,[2.5,y(2.5,1.25),0],'no-load',{sz:13,c:C.teal,a:'left'});bd(B,[5.4,y(5.4,.7),0],'full-load',{sz:13,c:C.teal});
   tx(B,[3.9,y(3.9,-.5),0],'as load current rises, I₂·R₂',{sz:14});tx(B,[3.9,y(3.9,-1.0),0],'drops grow, V₂ falls slightly:',{sz:14});bd(B,[3.9,y(3.9,-1.5),0],'that fall IS the regulation',C.red,14);
   bd(B,[0,-3.6,0],'Lab LE-4: measure V1, V2 → turns ratio K',C.gold,15);tx(B,[0,-4.15,0],'compare K with the nameplate',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const u=(t*.3)%1;b.D([2.4+3.1*u,y(2.4+3.1*u,1.9-.9*u),0],.15,{f:C.gold});const P=[[cx-1.0,.2,0],[cx+1.0,.2,0],[cx+1.0,1.8,0],[cx-1.0,1.8,0],[cx-1.0,.2,0]];dots(b,P,6,.15,t,C.gold,.09);
    b.D([cx+1.0,1.5+.3*(.5+.5*sin(t*4)),-.1+.55*cos(t*4)],.09,{f:C.teal})});
  }},
/* ================= 3.4 induction motors and FHP motors ================= */
 {conv:true,tp:6,t:'Rotating field drags the rotor; slip makes it work',
  d:'Three-phase currents in the stator winding create a magnetic field rotating at synchronous speed Ns = 120f/P. The short-circuited rotor bars are cut by this moving field, carry induced currents, and feel a torque: no brushes, no separate field supply. Slip s = (Ns − N)/Ns is the vital gap: at start N = 0 so s = 1 with maximum current; at N = Ns, s = 0 and there is no torque, so the rotor must lag the field. Typical running slip is 2–6%.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,cy=-.1;
   tube(B,cy,-2.8,1.9,1.85,C.gray,1.6,10);rod(B,[-2.2,cy,0],[1.6,cy,0],1.15,C.teal,.3,18);rod(B,[-3.3,cy,0],[2.6,cy,0],.16,C.ink,.6,10);
   [[PI/2,C.red,'R'],[PI/2+2*PI/3,C.gold,'Y'],[PI/2+4*PI/3,C.blue,'B']].forEach(q=>{B.X([1.9,cy+1.85*cos(q[0]),1.85*sin(q[0])],[.8,.8,.8],{f:q[1],a:.5,c:q[1]});B.T([1.9,cy+2.55*cos(q[0]),2.5*sin(q[0])],q[2],{b:1,sz:18,c:q[1]})});
   bd(B,[-.2,cy+2.7,0],'stator: 3-phase winding →',C.gray,15);bd(B,[-.2,cy+2.2,0],'ROTATING magnetic field',C.red,15);bd(B,[-.2,cy+1.7,0],'Ns = 120 f / P',C.ink,16);tx(B,[1.4,cy-2.25,0],'red arrow: field   teal: rotor',{sz:13,c:C.gray});
   bd(B,[-3.6,-2.2,0],'rotor: short-circuited bars',{sz:14,c:C.teal,a:'right'});bd(B,[-3.6,-2.7,0],'→ induced currents → torque',{sz:14,c:C.teal,a:'right'});bd(B,[-3.6,-3.2,0],'(no brushes!)',{sz:14,c:C.teal,a:'right'});
   slab(B,4.7,y(4.7,-.5),3.0,6.4,C.green,.12,K);
   rows(B,4.7,y(4.7,2.3),.5,[['SLIP — the vital gap',C.green,14,1],['s = (Ns − N) / Ns',C.ink,17,1],['start: N = 0 → s = 1',C.ink,14,0],['(maximum current)',C.gray,14,0],['sync: N = Ns → s = 0',C.ink,14,0],['→ no torque',C.gray,14,0],['typical running slip 2–6%',C.red,14,1],['rotor must LAG the field',C.ink,14,1],['to be cut by it',C.gray,14,0],['e.g. f = 50 Hz, P = 4:',C.gray,14,0],['Ns = 1500, N = 1440 rpm',C.gray,14,0],['→ s = 0.04',C.gray,14,0]]);
   B.dyn((t,b)=>{const a0=t*2.6,r0=t*2.2;for(let k=0;k<10;k++){const a=r0+k*PI/5;b.L([[-2.2,cy+1.15*cos(a),1.15*sin(a)],[1.6,cy+1.15*cos(a),1.15*sin(a)]],{c:k%2?C.ink:C.teal,w:2.2})}
    b.A([2.2,cy,0],[2.2,cy+2.3*cos(a0),2.3*sin(a0)],{c:C.red,w:4});b.A([2.2,cy,0],[2.2,cy+1.4*cos(r0),1.4*sin(r0)],{c:C.teal,w:3});
    b.D([2.2,cy+2.3*cos(a0),2.3*sin(a0)],.12,{f:C.red});b.D([2.2,cy+1.4*cos(r0),1.4*sin(r0)],.1,{f:C.teal})});
  }},
 {conv:true,tp:6,t:'Self-starting: three phases rotate, one phase only pulsates',
  d:'A three-phase induction motor starts alone because three currents displaced 120° in time, in windings displaced 120° in space, add up to a genuinely rotating field: the rotor sees a moving field and is dragged from rest. A single-phase supply only produces a pulsating field, so single-phase motors add an auxiliary winding and a capacitor that split the supply into two phases to start. Never write N = Ns at load: no relative motion means no induced EMF and no torque.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,c1=[-3.2,y(-3.2,.4),0],c2=[3.2,y(3.2,.4),0];
   slab(B,-3.2,y(-3.2,.4),5.6,4.0,C.red,.08,K);slab(B,3.2,y(3.2,.4),5.6,4.0,C.gold,.08,K);
   bd(B,[-3.2,y(-3.2,2.3),0],'3-φ: three pulsating fields',C.red,14);bd(B,[3.2,y(3.2,2.3),0],'1-φ: field only pulsates',C.gold,14);
   B.C(c1,1.25,{n:'z',c:C.gray,w:1.2});B.C(c2,1.25,{n:'z',c:C.gray,w:1.2});
   bd(B,[c1[0],c1[1]+1.5,0],'R',{sz:15,c:C.red});bd(B,[c1[0]-1.45,c1[1]-.95,0],'Y',{sz:15,c:C.gold});bd(B,[c1[0]+1.45,c1[1]-.95,0],'B',{sz:15,c:C.blue});
   B.X([c2[0]+1.55*cos(PI/4),c2[1]+1.55*sin(PI/4),0],[.5,.5,.4],{f:C.blue,a:.5,c:C.blue});bd(B,[c2[0]+2.1*cos(PI/4),c2[1]+2.1*sin(PI/4),0],'C',{sz:14,c:C.blue});
   tx(B,[-3.2,y(-3.2,-1.75),0],'genuinely rotating field → starts alone',{sz:14,c:C.red});
   tx(B,[3.2,y(3.2,-1.35),0],'no rotation by itself',{sz:14,c:C.gold});tx(B,[3.2,y(3.2,-1.85),0],'auxiliary winding + C → two phases',{sz:14,c:C.ink});
   [['3-phase: pumps,','compressors, industry'],['1-phase (capacitor start):','fans, washing machines, pumps'],['FHP: universal → drills, mixers','shaded pole → small fans']].forEach((r,k)=>{const x=-4.0+k*4.0;bd(B,[x,y(x,-2.6),0],r[0],[C.teal,C.gold,C.blue][k],13);tx(B,[x,y(x,-3.1),0],r[1],{sz:13})});
   bd(B,[0,-3.7,0],'never write N = Ns at load',C.red,15);bd(B,[0,-4.15,0],'zero relative motion → zero induced EMF',C.red,15);bd(B,[0,-4.6,0],'→ zero torque: the motor coasts',C.red,15);
   B.dyn((t,b)=>{const w=t*2;
    [[PI/2,C.red,0],[PI/2+2*PI/3,C.gold,1],[PI/2+4*PI/3,C.blue,2]].forEach(q=>{const L=Math.cos(w-q[2]*2*PI/3);b.A(c1,[c1[0]+1.2*L*cos(q[0]),c1[1]+1.2*L*sin(q[0]),0],{c:q[1],w:3})});
    b.A(c1,[c1[0]+1.2*cos(w),c1[1]+1.2*sin(w),0],{c:C.ink,w:4});b.D([c1[0]+1.2*cos(w),c1[1]+1.2*sin(w),0],.13,{f:C.ink});
    const L=Math.cos(w*1.3);b.A(c2,[c2[0],c2[1]+1.2*L,0],{c:C.gold,w:3});b.A(c2,[c2[0],c2[1]-1.2*L,0],{c:C.gold,w:3});
    const L2=.6*Math.cos(w*1.3+PI/2);b.A(c2,[c2[0]+1.25*L2*cos(PI/4),c2[1]+1.25*L2*sin(PI/4),0],{c:C.blue,w:2.6})});
  }}
);
(PACK['beee:3']=PACK['beee:3']||[]).push(
/* ================= 4.1 semiconductors and the diode ================= */
 {conv:true,tp:0,t:'Intrinsic vs extrinsic silicon; the p-n junction barrier',
  d:'Pure (intrinsic) silicon has few free carriers: a handful of electron–hole pairs. Dope it with donor atoms such as phosphorus and the electrons become the majority carriers (N-type); dope it with acceptors such as boron and holes become the majority carriers (P-type). Both stay electrically neutral, the standard check question. Joining P and N forms a depletion region with a barrier of about 0.7 V for silicon.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,X=[-4.6,-1.9,.8];
   X.forEach((x,k)=>{B.X([x,y(x,1.5),0],[2.3,1.3,1.1],{f:[C.gray,C.blue,C.red][k],a:.25,c:[C.gray,C.blue,C.red][k]})});
   const T=[['pure Si','few e⁻–hole pairs'],['N-type: donor (P)','electrons majority'],['P-type: acceptor (B)','holes majority']];
   X.forEach((x,k)=>{bd(B,[x,y(x,.55),0],T[k][0],[C.gray,C.blue,C.red][k],14);tx(B,[x,y(x,.05),0],T[k][1],{sz:14})});
   const jy=-2.3;
   B.X([-3.9,y(-3.9,jy),0],[2.6,1.7,1.5],{f:C.red,a:.35,c:C.red});B.X([-.7,y(-.7,jy),0],[2.6,1.7,1.5],{f:C.blue,a:.3,c:C.blue});B.X([-2.3,y(-2.3,jy),0],[.5,1.7,1.6],{f:C.gold,a:.55,c:C.gold});
   bd(B,[-3.9,y(-3.9,jy+.2),1.0],'P (holes)',C.ink,17);bd(B,[-.7,y(-.7,jy+.2),1.0],'N (electrons)',C.ink,17);
   bd(B,[-2.3,y(-2.3,jy-1.4),0],'depletion region + barrier ≈ 0.7 V (Si)',C.gold,14);
   bd(B,[-2.3,y(-2.3,jy+1.35),0],'JOIN P AND N: A p-n JUNCTION DIODE',C.gray,14);
   rows(B,4.2,y(4.2,-.5),.5,[['both stay ELECTRICALLY neutral',C.red,14,1],['(the standard check question)',C.gray,14,0],['doping adds carriers,',C.ink,14,0],['not net charge',C.ink,14,0],['donor: phosphorus (5 e⁻)',C.gray,14,0],['acceptor: boron (3 e⁻)',C.gray,14,0]]);
   B.dyn((t,b)=>{const jit=(k,t2)=>.08*sin(t2*7+k);[[0,4,4],[1,9,2],[2,9,2]].forEach((cfg,c)=>{const x0=X[c];for(let k=0;k<cfg[1];k++)b.D([x0-.9+(k%3)*.8+jit(k,t),y(x0,1.5)-.3+Math.floor(k/3)*.45+jit(k+9,t),.6],.08,{f:c===2?C.red:C.blue});for(let k=0;k<cfg[2];k++)b.D([x0-.5+(k%2)*.9,y(x0,1.5)-.2+Math.floor(k/2)*.5,.6],.08,{f:c===2?C.blue:(c===0?C.red:C.gold)})});
    for(let k=0;k<4;k++){const u=(t*.5+k/4)%1;b.D([-4.6+u*3.4,y(-4.6+u*3.4,jy)+.3*sin(u*6),1.0],.07,{f:C.red});b.D([-.4-u*3.4,y(-.4-u*3.4,jy)-.3*sin(u*6),1.0],.07,{f:C.blue})}});
  }},
 {conv:true,tp:1,t:'The diode V–I curve: knee at 0.7 V, breakdown at Vbr',
  d:'Read the curve in three zones. Forward: below the knee at about 0.7 V the diode is practically OFF; beyond the knee the current rises steeply while the drop stays around 0.7–0.8 V. Reverse: only a few microamps of leakage (minority carriers) flow until the breakdown voltage Vbr, where the current rises sharply. With temperature the knee voltage falls and the leakage rises: state both. Breakdown is not damage by default: Zener diodes are designed to work there.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,ox=-1.4,oy=y(-1.4,.1),A=2.0;
   slab(B,-1.2,y(-1.2,-.1),7.2,5.0,C.teal,.06,K);
   arrow(B,[-5.0,y(-5,-.1),0],[3.0,y(3,-.1),0],C.gray,1.6);arrow(B,[ox,y(ox,-2.2),0],[ox,y(ox,2.4),0],C.gray,1.6);
   bd(B,[3.1,y(3.1,-.5),0],'V',{sz:15,c:C.gray,a:'left'});bd(B,[ox-.3,y(ox,2.5),0],'I',{sz:15,c:C.gray,a:'right'});
   const fw=x=>Math.max(0,x-.55),F=x=>[x,y(x,fw(x)>0?A*pow(fw(x)/1.6,2.2):.02*x),0];
   B.F(F,0,2.4,{c:C.red,w:3.4,seg:50});ribbon(B,x=>F(x)[1],0,2.4,.6,{f:C.red});
   B.L([[ox,y(ox,0),0],[-3.1,y(-3.1,-.1),0]],{c:C.teal,w:3});B.L([[-3.1,y(-3.1,-.1),0],[-3.25,y(-3.25,-2.0),0]],{c:C.teal,w:3.4});
   B.L([[.55,y(.55,0),0],[.55,y(.55,1.9),0]],{c:C.gray,w:1.4,d:[5,4]});bd(B,[.55,y(.55,-.5),0],'0.7',{sz:14,c:C.gray});bd(B,[-1.9,y(-1.9,-2.45),0],'Vbr',{sz:14,c:C.gray,a:'left'});
   bd(B,[-4.0,y(-4,2.2),0],'FORWARD: knee ≈ 0.7 V,',C.red,14);bd(B,[-4.0,y(-4,1.7),0],'then current explodes',C.red,14);
   bd(B,[-4.0,y(-4,-2.4),0],'REVERSE: tiny leakage,',C.red,14);bd(B,[-4.0,y(-4,-2.9),0],'then BREAKDOWN at Vbr',C.red,14);
   rows(B,4.6,y(4.6,2.3),.5,[['READ THE CURVE LIKE AN EXAMINER',C.teal,13,1],['forward below 0.7 V → OFF',C.ink,14,0],['beyond knee: it conducts,',C.ink,14,0],['V stays ≈ 0.7–0.8 V',C.ink,14,0],['reverse: few µA leakage',C.ink,14,0],['(minority carriers) to Vbr',C.ink,14,0],['temperature ↑ → knee ↓,',C.red,14,1],['leakage ↑ (state both)',C.red,14,1]]);
   bd(B,[0,-3.45,0],'breakdown is not damage by default:',C.green,15);tx(B,[0,-4.0,0],'Zener diodes are DESIGNED to operate',{sz:14,c:C.green});tx(B,[0,-4.5,0],'in breakdown, for voltage regulation',{sz:14,c:C.green});
   B.dyn((t,b)=>{const u=(t*.25)%1,x=u*2.4;b.D(F(x),.15,{f:C.gold});b.L([[x,y(x,0),0],F(x)],{c:C.gray,w:1,d:[3,3]});b.D([lerp(ox,-3.25,(t*.15)%1),y(lerp(ox,-3.25,(t*.15)%1),-.1),0],.1,{f:C.teal})});
  }},
/* ================= 4.2 rectifiers, filters, zener ================= */
 {conv:true,tp:4,t:'Half-wave and full-wave bridge in 3D: the diodes that light',
  d:'A rectifier is a diode used as a switch that opens only on one half of the AC. Half-wave: one diode passes only the positive halves; the output average is 0.318 Vm and the ripple repeats at the line frequency f. Full-wave bridge: four diodes route both halves through the load in the same direction, two lighting at a time; the average is 0.636 Vm and the ripple frequency doubles to 2f. Watch which diodes glow as the input changes sign.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x;
   // half-wave (left)
   const a=[-5.6,-.8],yt=x=>y(x,2.0),yb=x=>y(x,.5);
   B.L([[a[0],yb(a[0]),0],[a[0],yt(a[0]),0],[a[1],yt(a[1]),0],[a[1],yb(a[1]),0],[a[0],yb(a[0]),0]],{c:C.ink,w:2.4});
   B.C([a[0],y(a[0],1.25),0],.5,{n:'z',c:C.ink,f:C.ink,a:.15,w:2.2});B.F(q=>[a[0]+q*.1,y(a[0],1.25)+.2*sin(q*2*PI),0],-2,2,{c:C.ink,w:1.8});
   rbox(B,[a[1],y(a[1],.85),0],[a[1],y(a[1],1.65),0],C.teal);bd(B,[a[1]-.25,y(a[1],1.25),0],'R',{sz:15,c:C.teal,a:'right'});bd(B,[a[0]-.8,y(a[0],1.25),0],'AC in',{sz:13,c:C.ink,a:'right'});
   bd(B,[-3.2,y(-3.2,2.65),0],'HALF-WAVE: 1 diode',C.red,15);
   B.L([[-5.2,y(-5.2,-.9),0],[-1.0,y(-1,-.9),0]],{c:C.gray,w:1.4});
   bd(B,[-3.1,y(-3.1,-2.0),0],'output: positive halves only',C.ink,14);bd(B,[-3.1,y(-3.1,-2.5),0],'average 0.318 Vm · f_ripple = f',C.red,14);
   // bridge (right)
   const T=[3.2,y(3.2,2.2),0],Bm=[3.2,y(3.2,-.2),0],L=[1.5,y(1.5,1.0),0],R=[4.9,y(4.9,1.0),0];
   B.L([T,[.9,y(.9,2.2),0],[.9,y(.9,-.2),0],Bm],{c:C.ink,w:2.4});B.C([.9,y(.9,1.0),0],.5,{n:'z',c:C.ink,f:C.ink,a:.15,w:2.2});B.F(q=>[.9+q*.1,y(.9,1.0)+.2*sin(q*2*PI),0],-2,2,{c:C.ink,w:1.8});
   rbox(B,[L[0]+.35,L[1],0],[R[0]-.35,R[1],0],C.teal);B.L([L,[L[0]+.35,L[1],0]],{c:C.ink,w:2.4});B.L([[R[0]-.35,R[1],0],R],{c:C.ink,w:2.4});
   [T,L,R,Bm].forEach(p=>B.D(p,.12,{f:C.ink}));bd(B,[3.2,y(3.2,1.3),0],'R',{sz:15,c:C.teal});bd(B,[.7,y(.7,-.6),0],'AC in',{sz:13,c:C.ink,a:'right'});
   bd(B,[3.2,y(3.2,2.6),0],'FULL-WAVE (bridge): 4 diodes',C.red,15);
   B.L([[1.0,y(1,-.9),0],[5.4,y(5.4,-.9),0]],{c:C.gray,w:1.4});
   bd(B,[3.2,y(3.2,-2.0),0],'output: both halves used',C.ink,14);bd(B,[3.2,y(3.2,-2.5),0],'average 0.636 Vm · f_ripple = 2f',C.red,14);
   B.dyn((t,b)=>{const ph=2*t,pos=sin(ph)>=0;diod(b,-3.3,y(-3.3,2.0),1,C.red,pos);
    diodeAt(b,T,L,C.red,pos);diodeAt(b,R,Bm,C.red,pos);diodeAt(b,Bm,L,C.red,!pos);diodeAt(b,R,T,C.red,!pos);
    const hw=x=>y(x,-.9)+1.1*Math.max(0,sin(1.7*(x+5.2)-ph)),fw=x=>y(x,-.9)+1.1*abs(sin(1.7*(x-1.0)-ph));
    b.F(x=>[x,hw(x),0],-5.2,-1.0,{c:C.green,w:3,seg:80});b.F(x=>[x,fw(x),0],1.0,5.4,{c:C.pink,w:3,seg:80});
    b.D([-5.2+((t*.5)%1)*4.2,hw(-5.2+((t*.5)%1)*4.2),0],.13,{f:C.gold});b.D([1.0+((t*.5)%1)*4.4,fw(1.0+((t*.5)%1)*4.4),0],.13,{f:C.gold})});
  }},
 {conv:true,tp:5,t:'Half-wave versus full-wave: the comparison table',
  d:'The comparison table is the exam answer. Half-wave rectifier: one diode, efficiency about 40%, ripple factor 1.21, ripple frequency f, average output 0.318 Vm. Full-wave bridge: four diodes, efficiency about 81%, ripple factor 0.48, ripple frequency 2f, average 0.636 Vm. Peak inverse voltage: Vm for the half-wave and the bridge, but 2Vm for a centre-tapped full-wave rectifier. More pulses per cycle give smoother DC that is easier to filter.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,cl=-4.0,ch=-.6,cf=3.8;
   slab(B,0,2.1,11.4,.8,C.gold,.16,K);bd(B,[cl,y(cl,2.1),0],'PROPERTY',C.gold,15);bd(B,[ch,y(ch,2.1),0],'HALF-WAVE',C.red,15);bd(B,[cf,y(cf,2.1),0],'FULL-WAVE BRIDGE',C.pink,15);
   const R=[['diodes','1','4'],['efficiency','≈ 40%','≈ 81%'],['ripple factor','1.21','0.48'],['ripple frequency','f_ripple = f','f_ripple = 2f'],['average output','0.318 Vm','0.636 Vm'],['PIV','Vm','Vm (centre-tap: 2Vm)']];
   R.forEach((r,k)=>{const c=1.4-k*.6;slab(B,0,c,11.4,.5,k%2?C.teal:C.blue,.07,K);bd(B,[cl,y(cl,c),0],r[0],C.ink,14);bd(B,[ch,y(ch,c),0],r[1],C.red,15);bd(B,[cf,y(cf,c),0],r[2],C.ink,15)});
   bd(B,[0,-2.55,0],'more pulses → smoother DC',C.red,16);bd(B,[0,-3.0,0],'→ easier filtering',C.red,16);
   tx(B,[0,-3.45,0],'write the comparison: ripple frequency',{sz:14,c:C.gray});tx(B,[0,-3.9,0],'doubles in full-wave',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%7,c=k?1.4-(k-1)*.6:2.1;slab(b,0,c,11.6,k?.6:.9,C.gold,.1+.14*(.5+.5*sin(t*5)),K,.5);b.D([-5.9,y(-5.9,c),0],.14,{f:C.red})});
  }},
 {conv:true,tp:6,t:'Filter capacitor, Zener regulator and the chain to quote',
  d:'A shunt capacitor filter charges to the peak and feeds the load between peaks, so a bigger C gives flatter DC. Regulation completes the bench: a series resistor feeds a Zener diode held in reverse breakdown, which clamps the load voltage at Vz. The chain to quote for full marks: AC in → diode switching → pulsating DC → C filter → Zener clamp → usable DC. Ripple doubling in full-wave makes filtering easier: the capacitor discharges for less time before the next peak.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,x0=-5.4,x1=-.4,base=y(-2.9,.6);
   B.L([[x0,y(x0,.6),0],[x1,y(x1,.6),0]],{c:C.gray,w:1.4});
   cap(B,-2.9,y(-2.9,2.0),C.blue);B.L([[-2.9,y(-2.9,2.65),0],[-2.9,y(-2.9,2.65),0]],{c:C.ink,w:1});
   bd(B,[-2.9,y(-2.9,2.75),0],'FILTER C',{sz:14,c:C.blue});tx(B,[-2.9,y(-2.9,-.5),0],'shunts ripple; bigger C =',{sz:14});tx(B,[-2.9,y(-2.9,-1.0),0],'flatter output',{sz:14});
   bd(B,[-4.9,y(-4.9,1.6),0],'C',{sz:15,c:C.blue,a:'right'});
   // zener regulator (right)
   const ya=x=>y(x,1.6),yb=x=>y(x,-1.0),xs=1.0,xn=3.4;
   B.L([[xs,ya(xs),0],[3.0,ya(3.0),0]],{c:C.ink,w:2.4});B.L([[3.8,ya(3.8),0],[5.2,ya(5.2),0],[5.2,yb(5.2),0],[xs,yb(xs),0],[xs,ya(xs),0]],{c:C.ink,w:2.4});
   B.C([xs,y(xs,.3),0],.5,{n:'z',c:C.ink,f:C.ink,a:.15,w:2.2});B.F(q=>[xs+q*.1,y(xs,.3)+.2*sin(q*2*PI),0],-2,2,{c:C.ink,w:1.8});
   rbox(B,[3.0,y(3,1.6),0],[3.8,y(3.8,1.6),0],C.gold);bd(B,[3.4,y(3.4,1.05),0],'Rs',{sz:14,c:C.gold});
   B.L([[4.5,ya(4.5),0],[4.5,y(4.5,1.3),0]],{c:C.ink,w:2.2});B.L([[4.5,y(4.5,.8),0],[4.5,yb(4.5),0]],{c:C.ink,w:2.2});
   zener(B,4.5,y(4.5,1.05),C.red);bd(B,[4.8,y(4.8,1.05),0],'Vz',{sz:14,c:C.red,a:'left'});
   rbox(B,[5.2,y(5.2,1.1),0],[5.2,y(5.2,-.1),0],C.teal);bd(B,[5.5,y(5.5,.5),0],'RL',{sz:13,c:C.teal,a:'left'});bd(B,[.6,y(.6,.3),0],'Vin',{sz:13,c:C.ink,a:'right'});
   bd(B,[3.1,y(3.1,2.3),0],'ZENER REGULATOR',C.red,15);tx(B,[3.1,y(3.1,-1.6),0],'series R + Zener in reverse:',{sz:14});bd(B,[3.1,y(3.1,-2.1),0],'holds Vz across the load',C.ink,14);
   // chain
   const ch=['AC in','diode switch','pulsating DC','C filter','Zener clamp','usable DC'];ch.forEach((s,k)=>{const x=-4.8+k*1.95;bx(B,[x,y(x,-3.0),0],[1.6,.7,.4],s,k===5?C.green:C.gold,{sz:13});if(k<5)arrow(B,[x+.85,y(x+.85,-3.0),0],[x+1.1,y(x+1.1,-3.0),0],C.ink,2.2)});
   tx(B,[0,y(0,-3.9),0],'the chain to quote for full marks',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const ph=2*t,raw=x=>abs(sin(1.5*(x-x0)-ph)),env=x=>{const p=(1.5*(x-x0)-ph)%(PI);return 1-1.6*p};
    b.F(x=>[x,y(x,.6)+1.4*raw(x),0],x0,x1,{c:C.pink,w:2.6,seg:90});b.F(x=>[x,y(x,.6)+1.4*Math.min(raw(x),env(x)),0],x0,x1,{c:C.teal,w:3,seg:90});
    const u=(t*.3)%1,xa=lerp(x0,x1,u);b.D([xa,y(xa,.6)+1.4*Math.min(raw(xa),env(xa)),0],.14,{f:C.gold});
    b.X([3.4,y(3.4,1.6),0],[.7,.5,.5],{f:C.gold,a:.15+.3*abs(sin(t*3)),c:C.gold});zener(b,4.5,y(4.5,1.05),C.red,true);
    b.D([1.0+((t*.6)%1)*2.0,y(1.0+((t*.6)%1)*2.0,1.6),0],.1,{f:C.gold});b.D([3.8+((t*.6)%1)*1.4,y(3.8+((t*.6)%1)*1.4,1.6),0],.1,{f:C.gold});
    b.D([-4.8+1.95*((t*.7)%6),y(0,-2.65),0],.12,{f:C.red})});
  }},
/* ================= 4.3 BJT ================= */
 {conv:true,tp:8,t:'NPN transistor: three layered slabs in the active mode',
  d:'A bipolar junction transistor is three doped regions: a heavily doped emitter, a thin lightly doped base and a moderately doped collector, as NPN or PNP. In the active mode the base–emitter junction is forward biased and the base–collector junction reverse biased. The forward-biased emitter injects carriers across the thin base; almost all continue into the collector, so a small base current commands a large collector current: IE = IB + IC and β = IC/IB.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x;
   B.X([-3.4,y(-3.4,.3),0],[2.4,2.0,1.6],{f:C.blue,a:.3,c:C.blue});B.X([-1.6,y(-1.6,.3),0],[.6,2.0,1.6],{f:C.red,a:.55,c:C.red});B.X([.6,y(.6,.3),0],[2.8,2.0,1.6],{f:C.blue,a:.25,c:C.blue});
   B.T([-3.4,y(-3.4,.3),1.7],'E',{b:1,sz:34,c:C.ink});B.T([-1.6,y(-1.6,.3),1.7],'B',{b:1,sz:28,c:C.ink});B.T([.6,y(.6,.3),1.7],'C',{b:1,sz:34,c:C.ink});
   bd(B,[-3.6,y(-3.6,-1.1),0],'Emitter',C.blue,14);bd(B,[-1.6,y(-1.6,-1.1),0],'Base',C.red,14);bd(B,[.6,y(.6,-1.1),0],'Collector',C.blue,14);
   tx(B,[-3.6,y(-3.6,-1.6),0],'heavily doped',{sz:14,c:C.gray});tx(B,[-1.2,y(-1.2,-1.6),0],'thin, lightly doped',{sz:14,c:C.gray,a:'left'});tx(B,[1.3,y(1.3,-1.6),0],'moderate',{sz:14,c:C.gray,a:'left'});
   bd(B,[-2.5,y(-2.5,1.6),0],'BE forward',{sz:14,c:C.red});bd(B,[-.5,y(-.5,1.6),0],'BC reverse',{sz:14,c:C.blue});bd(B,[-1.5,y(-1.5,2.15),0],'(ACTIVE mode)',C.ink,14);
   arrow(B,[-1.6,y(-1.6,-3.3),0],[-1.6,y(-1.6,-.8),0],C.red,3);bd(B,[-1.9,y(-1.9,-2.7),0],'IB (small)',{sz:13,c:C.red,a:'right'});
   arrow(B,[3.6,y(3.6,-2.6),0],[2.2,y(2.2,-2.6),0],C.teal,3.4);B.L([[2.0,y(2,-2.6),0],[2.0,y(2,.3),0]],{c:C.ink,w:2.2});bd(B,[3.7,y(3.7,-2.6),0],'IC (large)',{sz:13,c:C.teal,a:'left'});
   arrow(B,[-4.6,y(-4.6,.3),0],[-6.0,y(-6,.3),0],C.ink,3.4);bd(B,[-5.3,y(-5.3,-1.4),0],'IE = IB + IC',{sz:13,c:C.ink});
   rows(B,4.3,y(4.3,1.2),.55,[['IE = IB + IC',C.ink,20,1],['β = IC / IB',C.ink,20,1],['IC = β · IB',C.red,16,1],['NPN and PNP are',C.gray,14,0],['complements of each other',C.gray,14,0]]);
   B.dyn((t,b)=>{for(let k=0;k<7;k++){const u=(t*.6+k/7)%1;if(k<6)b.D([lerp(-4.5,1.8,u),y(lerp(-4.5,1.8,u),-.2)+.5*sin(k*2),.6],.1,{f:k<3?C.teal:C.gold})}const u=(t*.6)%1;b.D([-1.6,y(-1.6,-2.4+1.3*u),0],.1,{f:C.red})});
  }},
 {conv:true,tp:9,t:'CE amplifier: small base ripple → large inverted output',
  d:'In the common-emitter amplifier the input is applied at the base and the output taken at the collector. A small base-current ripple rides on the bias (the Q-point) and is mirrored as a large collector-current ripple, which the collector resistor converts into a large output voltage: inverted by 180° and magnified, with voltage gain Av = −β·RC/r′e. The Q-point bias keeps the transistor in the active region so the signal is not clipped.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x,x0=-5.4,x1=-.2;
   B.L([[x0,y(x0,1.4),0],[x1,y(x1,1.4),0]],{c:C.gray,w:1.4});B.L([[x0,y(x0,-1.0),0],[x1,y(x1,-1.0),0]],{c:C.gray,w:1.4,d:[6,4]});
   bd(B,[x0-.1,y(x0,1.4),0],'IB',{sz:14,c:C.green,a:'right'});bd(B,[x0-.1,y(x0,-1.0),0],'IC',{sz:14,c:C.pink,a:'right'});
   bd(B,[-2.8,y(-2.8,2.3),0],'input (base) — small',C.green,15);bd(B,[-2.8,y(-2.8,-2.6),0],'output (collector) — larger, inverted',C.pink,15);
   bd(B,[x1+.1,y(x1,-1.0),0],'Q-point',{sz:13,c:C.gray,a:'left'});
   rows(B,3.7,y(3.7,2.3),.5,[['CE AMPLIFIER (small signal)',C.teal,14,1],['input at base,',C.ink,14,0],['output at collector',C.ink,14,0],['small IB ripple →',C.ink,14,0],['large IC ripple',C.ink,14,0],['Av = −β·RC / r′e',C.red,17,1],['(180° phase shift)',C.ink,14,0],['bias (Q-point) keeps it',C.red,14,1],['in the active region',C.red,14,1]]);
   B.dyn((t,b)=>{const f=x=>y(x,1.4)+.45*sin(1.3*(x-x0)-2*t),g=x=>y(x,-1.0)-1.3*sin(1.3*(x-x0)-2*t);
    ribbon(b,f,x0,x1,.7,{f:C.green});ribbon(b,g,x0,x1,.7,{f:C.pink});b.F(x=>[x,f(x),0],x0,x1,{c:C.green,w:3,seg:90});b.F(x=>[x,g(x),0],x0,x1,{c:C.pink,w:3,seg:90});
    const u=(t*.25)%1,xa=lerp(x0,x1,u);b.D([xa,f(xa),0],.13,{f:C.gold});b.D([xa,g(xa),0],.13,{f:C.gold});b.L([[xa,y(xa,1.4)+.45,0],[xa,y(xa,-2.3),0]],{c:C.gray,w:1,d:[3,3]})});
  }},
 {conv:true,tp:10,t:'Transistor as a switch: cut-off and saturation at the ends',
  d:'A transistor switch rides the two ends of its characteristic. Cut-off: IB ≈ 0, so IC ≈ 0 and VCE ≈ the supply: an open contact. Saturation: the base is driven hard, VCE ≈ 0.2 V and the load sets the current: a closed contact. Digital logic is fast switching between these two states; an amplifier stays in the active region in the middle. The three regions on one line: cut-off ↔ active ↔ saturation.',
  draw(B,i){
   const K=.121,y=(x,b)=>b+K*x;
   // switch circuit (left)
   const yt=x=>y(x,2.0),yb=x=>y(x,-1.6),xa=-5.2,xb=-.6,xt=-2.6;
   battV(B,xa,y(xa,.2));B.L([[xa,y(xa,.5),0],[xa,yt(xa),0],[xt,yt(xt),0]],{c:C.ink,w:2.2});B.L([[xa,y(xa,-.1),0],[xa,yb(xa),0],[xb,yb(xb),0],[xb,y(xb,-.7),0]],{c:C.ink,w:2.2});
   rbox(B,[xt,yt(xt),0],[xt,y(xt,.9),0],C.gold);bd(B,[xt+.5,y(xt,1.5),0],'RC',{sz:13,c:C.gold,a:'left'});
   B.X([xt,y(xt,.35),0],[1.0,1.0,1.2],{f:C.blue,a:.3,c:C.blue});B.X([xt-.35,y(xt-.35,.35),0],[.25,1.0,1.2],{f:C.red,a:.6,c:C.red});B.T([xt,y(xt,.35),1.3],'Q',{b:1,sz:20,c:C.ink});
   B.L([[xt-.35,y(xt-.35,.35),0],[-4.2,y(-4.2,.35),0],[-4.2,y(-4.2,-1.0),0],[-5.6,y(-5.6,-1.0),0],[-5.6,y(-5.6,.2),0]],{c:C.red,w:2.2,d:[5,4]});bd(B,[-4.5,y(-4.5,-.5),0],'RB',{sz:13,c:C.red,a:'right'});bd(B,[-5.6,y(-5.6,-1.6),0],'Vin (base drive)',{sz:12,c:C.red});
   B.X([xb,y(xb,.2),0],[.7,.9,.7],{f:C.teal,a:.3,c:C.teal});bd(B,[xb+.75,y(xb,.2),0],'lamp',{sz:13,c:C.teal,a:'left'});gnd(B,xb,y(xb,-1.6));gnd(B,-3.4,y(-3.4,-1.6));bd(B,[xa-.5,y(xa,.2),0],'VCC',{sz:13,c:C.ink,a:'right'});
   bd(B,[-2.9,y(-2.9,2.75),0],'TRANSISTOR AS SWITCH',C.red,15);
   // three regions (right)
   const rg=[['cutoff','off switch',C.blue],['active','amplifier',C.gold],['saturation','on switch',C.red]];
   rg.forEach((r,k)=>{const x=.9+k*2.2;bx(B,[x,y(x,1.3),0],[1.9,1.0,.6],'',r[2],{sz:15});bd(B,[x,y(x,1.55),0],r[0],C.ink,15);tx(B,[x,y(x,1.1),0],r[1],{sz:13});if(k<2)arrow(B,[x+1.0,y(x+1.0,1.3),0],[x+1.2,y(x+1.2,1.3),0],C.ink,2.2)});
   bd(B,[3.3,y(3.3,.45),0],'switch rides the two ENDS;',C.red,14);bd(B,[3.3,y(3.3,-.05),0],'amplifier rides the MIDDLE',C.red,14);
   rows(B,3.3,y(3.3,-.9),.5,[['CUTOFF: IB ≈ 0 → IC ≈ 0 (open)',C.blue,14,1],['VCE ≈ supply',C.gray,14,0],['SATURATION: IB high →',C.red,14,1],['VCE ≈ 0.2 V (closed)',C.red,14,1],['digital logic = fast switching',C.ink,14,0],['amplifier = stay in active region',C.gray,14,0],['β = IC/IB links the small base',C.ink,14,0],['current to the large collector',C.ink,14,0]]);
   tx(B,[-2.9,y(-2.9,-2.4),0],'same curve-reading discipline',{sz:14,c:C.gray});tx(B,[-2.9,y(-2.9,-2.9),0],'as the diode V–I experiment (LE-6)',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const on=Math.floor(t/1.6)%2===0,lamp=.5+.5*sin(t*6);
    b.L([[-5.6,y(-5.6,.2),0],[-5.6,y(-5.6,-1.0),0]],{c:C.red,w:on?4:2});if(on)for(let k=0;k<4;k++)b.D([-5.6,y(-5.6,-.2)-k*.2+((t*.8)%1)*.2,0],.09,{f:C.red});
    b.X([xb,y(xb,.2),0],[.7,.9,.7],{f:C.teal,a:on?.3+.4*lamp:.12,c:C.teal});if(on)for(let k=0;k<5;k++)b.D([lerp(xa,xb,(t*.5+k/5)%1),yb(lerp(xa,xb,(t*.5+k/5)%1)),0],.1,{f:C.gold});
    const x=on?5.3:.9;b.D([x,y(x,2.15),0],.16,{f:C.gold});b.D([1.2,y(1.2,on?-2.4:-1.4),0],.12,{f:on?C.red:C.blue})});
  }}
);
(PACK['beee:4']=PACK['beee:4']||[]).push(
/* ================= 5.1 number systems, gates, boolean algebra ================= */
 {conv:true,tp:0,t:'Bases: 1011₂ = B₁₆ = 13₁₀ and binary addition',
  d:'A binary number is a sum of place values: 1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 13₁₀, and four bits make one hexadecimal digit, so 1011₂ = B₁₆. Binary addition needs only one new rule, 1 + 1 = 10₂: write 0 and carry 1. Example: 1011₂ + 0110₂ = 10001₂, which is 11 + 6 = 17 in decimal. Group the bits in fours from the right to convert to hex and in threes for octal.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x,bits=[1,0,1,1],vals=[8,4,2,1],xs=[-4.9,-3.9,-2.9,-1.9];
   xs.forEach((x,k)=>{B.X([x,y(x,1.5),0],[.8,.8,.4],{f:bits[k]?C.red:C.gray,a:bits[k]?.45:.15,c:bits[k]?C.red:C.gray});bd(B,[x,y(x,1.5),.5],''+bits[k],C.ink,22);bd(B,[x,y(x,.7),0],''+vals[k],C.gray,15);tx(B,[x,y(x,.25),0],k===0?'8s':k===1?'4s':k===2?'2s':'1s',{sz:13,c:C.gray})});
   bd(B,[-3.4,y(-3.4,2.5),0],'1011₂',{sz:24,c:COL.ink});bd(B,[-1.0,y(-1,1.5),0],'= 13₁₀',{sz:26,c:C.red});bd(B,[-1.0,y(-1,.9),0],'= B₁₆',{sz:22,c:C.teal});
   // binary addition grid
   const gx=[-4.2,-3.2,-2.2,-1.2,-.2],rowsB=[[1,0,1,1,0],[0,1,1,0,0],[1,0,0,0,1]];
   bd(B,[-4.9,y(-4.9,-1.4),0],'+',{sz:18});bd(B,[-4.9,y(-4.9,-2.3),0],'=',{sz:18});
   rowsB.forEach((r,ri)=>r.forEach((v,k)=>{const x=gx[k],yy=y(x,-.9-ri*.9);if(ri===2&&k===0)return;if(ri<2&&k===4)return;B.X([x,yy,0],[.7,.6,.3],{f:v?C.ink:C.gray,a:v?.4:.12,c:v?C.ink:C.gray});bd(B,[x,yy,.35],''+v,C.ink,17)}));
   tx(B,[-5.6,y(-5.6,-.1),0],'carry →',{sz:13,c:C.red,a:'right'});
   bd(B,[0,-3.6,0],'binary addition: 1 + 1 = 10 (carry 1)',C.red,16);
   tx(B,[0,-4.2,0],'1011₂ + 0110₂ = 10001₂   (11 + 6 = 17₁₀)',{sz:15,c:C.ink});
   rows(B,4.4,y(4.4,2.2),.5,[['BASES: 1011₂ = B₁₆ = 13₁₀',C.teal,14,1],['1011₂ = 1·8 + 0·4 + 1·2 + 1·1',C.ink,14,0],['= 13₁₀ = B₁₆',C.ink,14,1],['group bits in 4s → hex, in 3s → octal',C.gray,14,0],['1 + 1 = 10₂: write 0, carry 1',C.red,14,1],['1011 + 0110 = 10001₂',C.red,14,1],['= 11 + 6 = 17₁₀',C.gray,14,0]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%5,car=[0,1,1,0,1];
    for(let j=0;j<5;j++)if(car[j]){const x=gx[4-j];b.D([x,y(x,.2),0],.13,{f:j===4-k?C.red:C.gold})}
    const u=(t*.45)%1;b.D([lerp(-5.4,4.0,u),y(0,-2.95),0],.1,{f:C.teal});
    b.X([gx[4-k],y(gx[4-k],-2.7),0],[.7,.6,.3],{f:C.gold,a:.3,c:C.gold})});
  }},
 {conv:true,tp:1,t:'The six logic gates as blocks with signal tiles',
  d:'Each gate is one sentence. AND gives 1 only if all inputs are 1; OR if any input is 1; NOT inverts. NAND and NOR are AND and OR followed by NOT, and either alone can build any digital circuit, so they are universal. XOR gives 1 for an odd number of 1s: it is the sum bit of a half-adder. Read each table as signal tiles: a filled tile is 1, a hollow tile is 0; columns are A, B and the output Y.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x;
   const G=[['AND',[[0,0,0],[0,1,0],[1,0,0],[1,1,1]],'1 if all 1 · Y = A·B','basic gate',C.teal],['OR',[[0,0,0],[0,1,1],[1,0,1],[1,1,1]],'1 if any 1 · Y = A+B','basic gate',C.green],['NOT',[[0,1],[1,0]],'inverts · Y = A′','basic gate',C.blue],
            ['NAND',[[0,0,1],[0,1,1],[1,0,1],[1,1,0]],'AND then NOT · Y=(A·B)′','builds ANY gate · universal',C.gold],['NOR',[[0,0,1],[0,1,0],[1,0,0],[1,1,0]],'OR then NOT · Y=(A+B)′','builds ANY gate · universal',C.red],['XOR',[[0,0,0],[0,1,1],[1,0,1],[1,1,0]],'1 if odd 1s · Y = A⊕B','sum bit of the adder',C.pink]];
   G.forEach((g,k)=>{const x=[-4.1,0,4.1][k%3],c=[1.25,-1.95][Math.floor(k/3)]+K*x,n=g[1][0].length;
    B.X([x,c+1.3,0],[1.9,.7,.6],{f:g[4],a:.35,c:g[4]});bd(B,[x,c+1.3,.5],g[0],C.ink,17);
    g[1].forEach((r,ri)=>r.forEach((v,j)=>{const xx=x+(j-n+1)*.55+(n===2?.27:0),yy=c+.63-ri*.42,out=j===n-1;B.X([xx,yy,0],[.42,.3,.2],{f:out?C.gold:C.teal,a:v?.65:.1,c:out?C.gold:C.teal,w:1.2})}));
    bd(B,[x,c-1.1,0],g[2],g[4],13);tx(B,[x,c-1.55,0],g[3],{sz:13,c:k>=3&&k<5?C.red:C.gray})});
   tx(B,[0,-4.9,0],'columns A, B → Y · filled = 1, hollow = 0',{sz:14,c:C.gray});
   B.dyn((t,b)=>{G.forEach((g,k)=>{const x=[-4.1,0,4.1][k%3],c=[1.25,-1.95][Math.floor(k/3)]+K*x,n=g[1][0].length,ri=Math.floor(t/1.2)%g[1].length,r=g[1][ri];
     slab(b,x,c+.63-ri*.42,2.4,.38,C.gold,.14+.1*(.5+.5*sin(t*6)),K,.5);
     for(let j=0;j<n;j++){const xx=x+(j-n+1)*.55+(n===2?.27:0);if(r[j])b.D([xx,c+.63-ri*.42,.4],.07,{f:C.gold})}
     const u=(t*1.2)%1;b.D([lerp(x-.9,x+.9,u),c+.63-ri*.42+.12,.5],.06,{f:C.red})})});
  }},
 {conv:true,tp:2,t:'Boolean algebra, De Morgan and absorption',
  d:'Boolean algebra simplifies a logic expression before you build it. Constants: A·0 = 0, A·1 = A. Complements: A + A′ = 1, A·A′ = 0. Idempotence: A + A = A, A·A = A. De Morgan’s two theorems, (A·B)′ = A′ + B′ and (A + B)′ = A′·B′, break a bar and swap the operator. Absorption, A + A·B = A, removes redundant logic. Simplify first, then build the circuit; NAND and NOR are universal.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x,xl=-3.0;
   slab(B,xl,y(xl,1.4),5.8,1.3,C.teal,.14,K);bd(B,[xl,y(xl,1.85),0],'BOOLEAN ALGEBRA',C.teal,15);bd(B,[xl,y(xl,1.3),0],'A·0 = 0   A·1 = A   A + A′ = 1',C.ink,15);bd(B,[xl,y(xl,.85),0],'A·A′ = 0   A + A = A   A·A = A',C.ink,15);
   slab(B,xl,y(xl,-.4),5.8,1.4,C.gold,.14,K);bd(B,[xl,y(xl,.05),0],'De Morgan: (A·B)′ = A′ + B′',C.red,15);bd(B,[xl,y(xl,-.45),0],'(A + B)′ = A′ · B′',C.red,15);tx(B,[xl,y(xl,-.9),0],'break the bar, swap the operator',{sz:14,c:C.gray});
   slab(B,xl,y(xl,-2.1),5.8,1.3,C.blue,.14,K);bd(B,[xl,y(xl,-1.65),0],'absorption: A + A·B = A',C.ink,15);bd(B,[xl,y(xl,-2.2),0],'simplify THEN build the circuit',C.blue,14);
   // right: visual of De Morgan: gate symbols as blocks
   const xr=3.4;bd(B,[xr,y(xr,2.3),0],'De Morgan in gates',C.ink,15);
   B.X([xr-1.3,y(xr-1.3,1.3),0],[1.6,.8,.6],{f:C.teal,a:.35,c:C.teal});bd(B,[xr-1.3,y(xr-1.3,1.3),.5],'AND',{sz:15,c:C.ink});B.X([xr+1.3,y(xr+1.3,1.3),0],[1.6,.8,.6],{f:C.red,a:.35,c:C.red});bd(B,[xr+1.3,y(xr+1.3,1.3),.5],'NOT',{sz:15,c:C.ink});arrow(B,[xr-.4,y(xr-.4,1.3),0],[xr+.4,y(xr+.4,1.3),0],C.ink,2.4);
   bd(B,[xr,y(xr,.5),0],'(A·B)′  =  NAND',{sz:14,c:C.teal});
   B.X([xr-1.3,y(xr-1.3,-.9),0],[1.4,.8,.6],{f:C.red,a:.35,c:C.red});bd(B,[xr-1.3,y(xr-1.3,-.9),.5],'NOT',{sz:15,c:C.ink});B.X([xr+1.3,y(xr+1.3,-.9),0],[1.6,.8,.6],{f:C.green,a:.35,c:C.green});bd(B,[xr+1.3,y(xr+1.3,-.9),.5],'OR',{sz:15,c:C.ink});arrow(B,[xr-.5,y(xr-.5,-.9),0],[xr+.4,y(xr+.4,-.9),0],C.ink,2.4);
   bd(B,[xr,y(xr,-1.7),0],'A′ + B′  =  invert each, OR',{sz:14,c:C.green});bd(B,[xr,y(xr,-2.3),0],'same truth table ⇒ equal',{sz:14,c:C.red});
   rows(B,xr,y(xr,-3.2),.5,[['Universal gates (NAND, NOR):',C.red,14,1],['any digital circuit can be',C.ink,14,0],['built from them alone —',C.ink,14,0],['the standard 5-mark question',C.red,14,1]]);
   B.dyn((t,b)=>{const on=Math.floor(t/1.5)%2===0;const u=(t*.8)%1;
    b.D([lerp(xr-2.4,xr-2.0,u),y(xr-2.4,1.5),0],.09,{f:C.gold});b.D([lerp(xr-2.4,xr-2.0,1-u),y(xr-2.4,1.1),0],.09,{f:C.gold});
    b.X([on?xr-1.3:xr+1.3,y(on?xr-1.3:xr+1.3,1.3),0],[1.6,.8,.6],{f:C.gold,a:.25+.3*(.5+.5*sin(t*6)),c:C.gold});b.D([lerp(xr-.4,xr+.4,u),y(xr,1.3),0],.1,{f:C.red})});
  }},
 {conv:true,tp:2,t:'Truth table → gate circuit in four steps; LED and 7-segment',
  d:'Design runs in one direction. 1. Write the truth table for every input combination. 2. Write the expression from the rows where Y = 1. 3. Simplify it with the Boolean rules and De Morgan. 4. Draw the gates and verify by re-simulating the table. Displays: an LED is a forward-biased diode that lights, with its own series resistor. A seven-segment display is seven LEDs; a common-anode type sinks current into the lit segments, a common-cathode type sources it.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x,xl=-3.2;
   const st=[['1. write the table for','every input combination'],['2. expression from','the rows where Y = 1'],['3. simplify with Boolean','rules and De Morgan'],['4. draw gates; verify by','re-simulating the table']];
   st.forEach((r,k)=>{const c=y(xl,1.7-k*1.25);slab(B,xl,c,5.8,1.0,[C.teal,C.gold,C.red,C.green][k],.14,K);bd(B,[xl,c+.2,0],r[0],C.ink,14);tx(B,[xl,c-.25,0],r[1],{sz:14});if(k<3)arrow(B,[xl,y(xl,1.7-k*1.25-.55),0],[xl,y(xl,1.7-(k+1)*1.25+.55),0],C.ink,2.2)});
   bd(B,[xl,y(xl,2.75),0],'TRUTH TABLE → GATE CIRCUIT',C.ink,15);
   // 7-segment display as blocks on a slab
   const xr=3.6,cy=y(xr,.2);slab(B,xr,cy,3.2,3.6,C.ink,.1,K);
   const seg=(x0,y0,x1,y1,on)=>B.X([(x0+x1)/2,y(xr,(y0+y1)/2),0],[abs(x1-x0)||.22,abs(y1-y0)||.22,.25],{f:on?C.red:C.gray,a:on?.7:.15,c:on?C.red:C.gray,w:1.2});
   const S=[[seg,0,1.3,1,1.3,'a'],[seg,1,1.3,1,.1,'b'],[seg,1,.1,1,-1.1,'c'],[seg,0,-1.1,1,-1.1,'d'],[seg,0,-1.1,0,.1,'e'],[seg,0,.1,0,1.3,'f'],[seg,0,.1,1,.1,'g']];
   const lit={a:1,b:0,c:0,d:1,e:1,f:1,g:1};S.forEach(q=>{q[0](xr-1+q[1],cy+q[2]-.1,xr-1+q[3],cy+q[4]-.1,lit[q[5]]);bd(B,[xr-1+q[1]+(q[3]-q[1])/2+(q[1]===q[3]?(q[1]?-.3:.3):0),cy+(q[2]+q[4])/2-.1+(q[1]===q[3]?0:(q[2]>q[4]?.28:-.28)),.3],q[5],{sz:13,c:q[1]===q[3]?C.ink:C.gray})});
   bd(B,[xr,y(xr,2.4),0],'LED + 7-SEGMENT DISPLAY',C.ink,14);tx(B,[xr,y(xr,-2.1),0],'seven LEDs, each with its own resistor',{sz:13});bd(B,[xr,y(xr,-2.6),0],'anode sinks · cathode sources',C.red,13);
   tx(B,[0,-3.75,0],'lab link: LE-6 (diode V–I) and these displays',{sz:14,c:C.gray});tx(B,[0,-4.2,0],'share the same curve-reading discipline',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,c=y(xl,1.7-k*1.25);slab(b,xl,c,5.8,1.0,C.gold,.12+.12*(.5+.5*sin(t*5)),K,.5);b.D([xl-2.6,c+.3,0],.13,{f:C.red});
    const on2=Math.floor(t/2.2)%2===0;S.forEach(q=>{const o=on2?lit[q[5]]:[1,1,1,0,0,1,1]['abcdefg'.indexOf(q[5])];if(o)b.X([(xr-1+q[1]+xr-1+q[3])/2,cy+(q[2]+q[4])/2-.1,.3],[abs(q[3]-q[1])||.18,abs(q[4]-q[2])||.18,.1],{f:C.gold,a:.3+.3*(.5+.5*sin(t*4)),c:C.gold,nostroke:true})})});
  }},
/* ================= 5.2 regulators, multimeter, CRO ================= */
 {conv:true,tp:5,t:'IC 7805 and 7912: three pins, two polarity families',
  d:'IC 7805 and IC 7912 are three-terminal fixed linear regulators with pins IN, GND and OUT: the 78xx family gives a fixed positive voltage (+5 V for 7805), the 79xx family a fixed negative one (−12 V for 7912). Both have built-in thermal shutdown and current limiting. Use: bridge → filter → 7805 → clean +5 V, the supply for digital experiments. Same three pins, opposite polarity families.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x;
   const ic=(x,c,name,col,sgn)=>{B.X([x,c,0],[2.4,1.3,1.0],{f:C.ink,a:.55,c:C.ink});bd(B,[x,c,.7],name,C.paper,18);[-.8,0,.8].forEach((d,k)=>{rod(B,[x+d,c-.65,0],[x+d,c-1.15,0],.07,C.gray,.7,6)});['IN','GND','OUT'].forEach((s2,k)=>bd(B,[x-.8+k*.8,c-1.55,0],s2,{sz:14,c:C.ink}))};
   ic(-3.2,y(-3.2,1.2),'7805',C.ink,1);ic(3.2,y(3.2,1.2),'7912',C.ink,-1);
   bd(B,[-3.2,y(-3.2,2.3),0],'IC 7805 (+5 V)',C.teal,15);bd(B,[3.2,y(3.2,2.3),0],'IC 7912 (−12 V)',C.red,15);
   // input ripple (red) into IN, output flat (teal) from OUT
   B.L([[-5.6,y(-5.6,.4),0],[-4.0,y(-4.0,.4),0],[-4.0,y(-4.0,.55),0]],{c:C.red,w:2.4});B.L([[-2.4,y(-2.4,.55),0],[-2.4,y(-2.4,-.6),0],[-.6,y(-.6,-.6),0]],{c:C.teal,w:2.6});
   B.L([[.8,y(.8,.4),0],[2.4,y(2.4,.4),0],[2.4,y(2.4,.55),0]],{c:C.red,w:2.4});B.L([[4.0,y(4.0,.55),0],[4.0,y(4.0,-1.6),0],[5.6,y(5.6,-1.6),0]],{c:C.pink,w:2.6});
   bd(B,[-5.9,y(-5.9,.85),0],'ripple in',{sz:13,c:C.red,a:'right'});bd(B,[-.5,y(-.5,-.6),0],'+5 V clean',{sz:14,c:C.teal,a:'left'});bd(B,[.6,y(.6,.85),0],'ripple in',{sz:13,c:C.red,a:'right'});bd(B,[4.1,y(4.1,-1.1),0],'−12 V clean',{sz:14,c:C.pink,a:'left'});
   rows(B,0,y(0,-2.2),.45,[['pins: IN • GND • OUT',C.ink,15,1],['78xx: fixed positive',C.ink,14,0],['79xx: fixed negative',C.ink,14,0],['built-in thermal + current limiting',C.gray,14,0],['use: bridge → filter → 7805 → clean +5 V',C.red,14,1]]);
   tx(B,[0,y(0,-4.5),0],'same three pins, opposite polarity families',{sz:14,c:C.gray});tx(B,[0,y(0,-4.9),0],'(78xx positive, 79xx negative)',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const f=x=>y(x,.4)+.18*sin(6*x-4*t);b.F(x=>[x,f(x),0],-5.6,-4.0,{c:C.red,w:2.2,seg:60});b.F(x=>[x,f(x),0],.8,2.4,{c:C.red,w:2.2,seg:60});
    b.D([lerp(-5.6,-4.0,(t*.5)%1),f(lerp(-5.6,-4.0,(t*.5)%1)),0],.1,{f:C.red});b.D([lerp(.8,2.4,(t*.5)%1),f(lerp(.8,2.4,(t*.5)%1)),0],.1,{f:C.red});
    b.L([[-2.4,y(-2.4,-.6),0],[-.6,y(-.6,-.6),0]],{c:C.teal,w:3+.0*0});b.D([lerp(-2.4,-.6,(t*.5)%1),y(lerp(-2.4,-.6,(t*.5)%1),-.6),0],.11,{f:C.teal});
    b.D([lerp(4.0,5.6,(t*.5)%1),y(lerp(4.0,5.6,(t*.5)%1),-1.6),0],.11,{f:C.pink});
    b.X([-3.2,y(-3.2,1.2),0],[2.4,1.3,1.0],{f:C.gold,a:.08+.12*(.5+.5*sin(t*3)),c:C.gold});b.X([3.2,y(3.2,1.2),0],[2.4,1.3,1.0],{f:C.gold,a:.08+.12*(.5+.5*sin(t*3+2)),c:C.gold})});
  }},
 {conv:true,tp:6,t:'Digital multimeter and CRO: numbers versus shapes',
  d:'The multimeter verifies the numbers: DC and AC volts, amps, resistance and continuity, plus diode test and hFE ranges; connect it in parallel for voltage, in series for current (or use a clamp), and never measure resistance on a live circuit. The CRO verifies the shapes: volts/div sets the vertical scale, time/div the horizontal sweep, so amplitude, period, phase and distortion become visible. Its ×1/×10 probe and high input impedance avoid loading the circuit.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x;
   // DMM box
   B.X([-3.6,y(-3.6,.3),0],[2.6,2.8,1.2],{f:C.gold,a:.35,c:C.gold});slab(B,-3.6,y(-3.6,1.15),1.9,.8,C.ink,.8,K,.9);bd(B,[-3.6,y(-3.6,1.15),1.1],'12.6',{sz:20,c:C.green});
   disc(B,-4.2,y(-4.2,.1),.4,C.ink,.7);disc(B,-3.0,y(-3.0,.1),.4,C.ink,.7);bd(B,[-4.2,y(-4.2,-.7),0],'V A Ω',{sz:13});bd(B,[-3.0,y(-3.0,-.7),0],'→|·  hFE',{sz:13});
   bd(B,[-3.6,y(-3.6,2.0),0],'DIGITAL MULTIMETER (DMM)',C.gold,14);
   rows(B,-3.6,y(-3.6,-1.3),.5,[['V, A, R + continuity,',C.ink,14,0],['diode test, hFE · auto-ranging',C.ink,14,0],['V: connect in PARALLEL',C.teal,14,1],['I: connect in SERIES (or clamp)',C.red,14,1],['never measure R on a live circuit',C.red,14,1]]);
   // CRO box with screen
   B.X([3.4,y(3.4,.4),0],[3.2,3.0,1.2],{f:C.teal,a:.3,c:C.teal});slab(B,3.4,y(3.4,1.0),2.4,1.8,C.ink,.85,K,1.0);
   for(let k=-2;k<=2;k++){B.L([[3.4+k*.5,y(3.4+k*.5,.15),1.05],[3.4+k*.5,y(3.4+k*.5,1.85),1.05]],{c:C.green,w:.8});B.L([[2.3,y(2.3,1.0+k*.35),1.05],[4.5,y(4.5,1.0+k*.35),1.05]],{c:C.green,w:.8})}
   disc(B,2.6,y(2.6,-.6),.3,C.ink,.7);disc(B,3.5,y(3.5,-.6),.3,C.ink,.7);bd(B,[2.6,y(2.6,-1.15),0],'volts/div',{sz:13});bd(B,[3.5,y(3.5,-1.15),0],'time/div',{sz:13});
   bd(B,[4.2,y(4.2,-.6),0],'probe ×1 / ×10',{sz:13,c:C.gray,a:'left'});bd(B,[3.4,y(3.4,2.4),0],'CRO — the waveform eye',C.teal,14);
   rows(B,3.4,y(3.4,-1.8),.5,[['draws v(t) on the screen',C.ink,14,0],['reads amplitude, period,',C.ink,14,0],['phase, shape',C.ink,14,0],['non-destructive, high impedance',C.gray,14,0]]);
   bd(B,[0,-4.3,0],'DMM for numbers, CRO for SHAPES',{sz:20,c:C.red});tx(B,[0,-4.9,0],'quote both in the viva: one gives a value,',{sz:14,c:C.gray});tx(B,[0,-5.3,0],'the other shows the ripple',{sz:14,c:C.gray});
   B.dyn((t,b)=>{b.F(x=>[x,y(x,1.0)+.55*sin(5*(x-2.3)-3*t),1.08],2.3,4.5,{c:C.green,w:2.6,seg:80});
    slab(b,-3.6,y(-3.6,1.15),1.9,.8,C.green,.12+.1*(.5+.5*sin(t*4)),K,.95);
    b.D([lerp(2.3,4.5,(t*.5)%1),y(lerp(2.3,4.5,(t*.5)%1),1.0)+.55*sin(5*(lerp(2.3,4.5,(t*.5)%1)-2.3)-3*t),1.12],.11,{f:C.gold});b.A([-3.6,y(-3.6,-.3),.8],[-3.6+.55*cos(t*1.5),y(-3.6,-.3)+.55*sin(t*1.5),.8],{c:C.ink,w:2.4})});
  }},
 {conv:true,tp:5,t:'Bench chain: 230 V AC → transformer → bridge → 7805',
  d:'The lab experiments connect in one chain: 230 V AC → transformer → bridge rectifier → C filter → 7805 → a steady +5 V rail for the digital experiments. The multimeter verifies the DC level at each stage; the CRO displays the ripple before the filter and the flatness after it. That is the measurement discipline to quote in the viva: DMM for numbers, CRO for shapes. The 7805 and 7912 are the same three pins in opposite polarity families.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x,X=[-4.8,-2.9,-1.0,.9,2.8,4.7],N=['230 V AC','transformer','bridge','C filter','7805','+5 V rail'],CL=[C.red,C.gold,C.gold,C.blue,C.teal,C.green];
   X.forEach((x,k)=>{bx(B,[x,y(x,.2),0],[1.6,.9,.7],N[k],CL[k],{sz:13});if(k<5)arrow(B,[x+.85,y(x+.85,.2),0],[x+1.05,y(x+1.05,.2),0],C.ink,2.2)});
   const wf=[x=>.5*sin(7*x),x=>.3*sin(7*x),x=>.3*abs(sin(7*x)),x=>{const p=(7*x)%(PI);return .3-1.1*abs(p)},x=>.02,x=>.02];
   X.forEach((x,k)=>{B.L([[x-.8,y(x-.8,1.6),0],[x+.8,y(x+.8,1.6),0]],{c:C.gray,w:1});B.F(u=>[x-.8+1.6*u,y(x-.8+1.6*u,1.6)+wf[k](x-.8+1.6*u-x),0],0,1,{c:CL[k],w:2.6,seg:40})});
   bd(B,[0,3.0,0],'A COMPLETE BENCH CHAIN',{sz:16,c:C.ink});
   rows(B,0,-1.0,.5,[['DMM verifies the DC levels at each stage',C.gold,14,1],['CRO displays the ripple before the filter',C.teal,14,1],['and the flatness after it',C.teal,14,1],['measurement discipline:',C.red,14,1],['DMM for numbers, CRO for SHAPES',C.red,14,1]]);
   B.dyn((t,b)=>{const u=(t*.2)%1,x=lerp(X[0],X[5],u);b.D([x,y(x,.2),.9],.14,{f:C.gold});
    X.forEach((x,k)=>{const uu=(t*.6)%1;b.D([x-.8+1.6*uu,y(x-.8+1.6*uu,1.6)+wf[k](x-.8+1.6*uu-x),0],.1,{f:CL[k]})})});
  }},
/* ================= 5.3 sensors, transducers and the power system ================= */
 {conv:true,tp:7,t:'Sensor or transducer? Four examples with their uses',
  d:'A sensor senses a physical quantity; a transducer converts one energy form into another. Every sensor is a transducer once its output is conditioned into a usable electrical signal. Example bank for list questions: thermistor or thermocouple for temperature (HVAC), LDR for light (street lights), LVDT for position (CNC machines), strain gauge for force or pressure (load cells). Each turns the quantity into a resistance, voltage or current a circuit can scale.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x;
   slab(B,-3.0,y(-3.0,1.9),5.8,1.4,C.green,.14,K);bd(B,[-3.0,y(-3.0,2.35),0],'SENSOR',C.green,15);tx(B,[-3.0,y(-3.0,1.85),0],'SENSES a physical quantity',{sz:14});tx(B,[-3.0,y(-3.0,1.4),0],'thermistor, LDR, thermocouple…',{sz:14,c:C.gray});
   slab(B,3.0,y(3.0,1.9),5.8,1.4,C.gold,.14,K);bd(B,[3.0,y(3.0,2.35),0],'TRANSDUCER',C.gold,15);tx(B,[3.0,y(3.0,1.85),0],'CONVERTS one energy form',{sz:14});tx(B,[3.0,y(3.0,1.4),0],'to another',{sz:14,c:C.gray});
   const A=[['temperature','thermistor / thermocouple','HVAC'],['light','LDR','street lights'],['position','LVDT','CNC machines'],['pressure','strain gauge','load cells']];
   A.forEach((r,k)=>{const c=y(0,-.1-k*.85);B.X([-4.4,c,0],[1.9,.55,.5],{f:C.gold,a:.3,c:C.gold});bd(B,[-4.4,c,.4],r[0],C.ink,14);arrow(B,[-3.4,c,0],[-3.0,c,0],C.ink,2);B.X([-1.5,c,0],[2.6,.55,.5],{f:C.teal,a:.3,c:C.teal});bd(B,[-1.5,c,.4],r[1],C.ink,13);arrow(B,[-.2,c,0],[.3,c,0],C.ink,2);bd(B,[2.1,c,0],r[2],C.red,14);arrow(B,[3.1,c,0],[3.9,c,0],C.gray,1.6)});
   bd(B,[0,-3.65,0],'every sensor is a transducer,',C.red,15);bd(B,[0,-4.05,0],'with signal conditioning',C.red,15);
   tx(B,[0,-4.45,0],'quantity → device → signal → use',{sz:14,c:C.gray});
   tx(B,[0,-4.85,0],'each turns the quantity into a resistance,',{sz:14,c:C.gray});tx(B,[0,-5.25,0],'voltage or current a circuit can scale',{sz:14,c:C.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,c=y(0,-.1-k*.85);slab(b,0,c,11.4,.75,C.gold,.1+.1*(.5+.5*sin(t*5)),K,.6);
    A.forEach((r,j)=>{const cc=y(0,-.1-j*.85),u=(t*.5+j*.2)%1;b.D([lerp(-3.4,5.2,u),cc,.6],.11,{f:j===k?C.red:C.gray})})});
  }},
 {conv:true,tp:8,t:'Power system as a voltage ladder: 11 kV → 400 kV → 230 V',
  d:'Power flows generation → transmission → distribution → utilisation. Alternators generate at 11–25 kV; transformers step this up to 220/400 kV, because line loss is I²R and a high voltage means a low current for the same power. Substations step it down through 33 kV and 11 kV to the 415/230 V that reaches homes behind the meter and the MCB, where motors, heaters, lights and electronics use it. Generate at moderate V, step up to travel, step down to use.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x,base=-2.3;
   const L=[[-5.0,1.0,'11–25 kV','GENERATION',C.blue],[-3.3,3.1,'220/400 kV','STEP UP',C.gold],[-1.3,3.1,'220/400 kV','TRANSMISSION',C.gold],[.8,1.9,'33 kV','SUBSTATION',C.teal],[2.4,1.3,'11 kV','SUBSTATION',C.teal],[4.1,.6,'415/230 V','DISTRIBUTION',C.green],[5.7,.6,'230 V','HOMES',C.red]];
   B.X([0,y(0,base-.25),0],[12.6,.4,2.6],{f:C.gray,a:.15,c:C.gray,w:1.4});
   L.forEach(q=>{const x=q[0],b=y(x,base);B.X([x,b+q[1]/2,0],[1.3,q[1],1.1],{f:q[4],a:.3,c:q[4]});bd(B,[x,b+q[1]+.4,0],q[2],q[4],13);bd(B,[x,b-.75,0],q[3],C.ink,12)});
   L.slice(0,6).forEach((q,k)=>{const p=L[k+1];arrow(B,[q[0]+.6,y(q[0],base+q[1]),0],[p[0]-.6,y(p[0],base+p[1]),0],C.gray,1.6)});
   bd(B,[0,2.75,0],'THE POWER SYSTEM LAYOUT',{sz:16,c:C.ink});
   rows(B,0,-3.8,.42,[["GENERATION 11–25 kV → step UP to 220/400 kV",C.ink,14,0],['loss ∝ I²R → high V means low I',C.red,14,1],['transformers step up and down everywhere',C.gray,14,0],['the meter and the MCB guard the door',C.gray,14,0],['generate at moderate V,',C.red,14,1],['step UP to travel, step DOWN to use',C.red,14,1]]);
   B.dyn((t,b)=>{const u=(t*.12)%1,n=6,seg=Math.min(n-1,Math.floor(u*n)),w=u*n-seg,q=L[seg],p=L[seg+1],x=lerp(q[0],p[0],w),h=lerp(q[1],p[1],w);b.D([x,y(x,base+h)+.1,.9],.15,{f:C.gold});
    for(let k=0;k<4;k++){const uu=(t*.4+k/4)%1,xx=-5.9+uu*12.2;b.D([xx,y(xx,base-.1),1.4],.08,{f:C.blue})}});
  }},
/* ================= 5.4 safety ================= */
 {conv:true,tp:9,t:'Fuse, MCB, MCCB and RCCB: protective boxes that trip',
  d:'Sort them by what they protect and how they reset. The fuse is a deliberate weak link: a thin wire that melts on overcurrent, cheapest but single-use and slow. The MCB trips thermally and magnetically, is rated 0.5–125 A for homes and resets like a switch. The MCCB is the industrial version: adjustable trip, up to 2500 A, high breaking capacity. The ELCB/RCCB is a different species: it trips on a few milliamperes of earth leakage and so protects people, not wiring.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x,X=[-4.5,-1.5,1.5,4.5],cy=x=>y(x,.6);
   rod(B,[-5.9,y(-5.9,-.2),0],[5.9,y(5.9,-.2),0],.12,C.gray,.5,8);
   X.forEach((x,k)=>{B.X([x,cy(x),0],[2.2,1.5,1.0],{f:[C.gray,C.teal,C.gold,C.pink][k],a:.3,c:[C.gray,C.teal,C.gold,C.pink][k]})});
   // fuse wire, MCB lever, MCCB knob, RCCB test button
   B.L([[-5.2,cy(-5.2)+.95,0],[-3.8,cy(-3.8)+.95,0]],{c:C.ink,w:2.6});B.X([-.95,cy(-.95)+.95,0],[.3,.5,.3],{f:C.ink,a:.8});B.C([1.5,cy(1.5)+.95,.1],.28,{n:'z',c:C.ink,w:2.4});B.X([4.5,cy(4.5)+.95,0],[.5,.3,.3],{f:C.red,a:.8});
   const T=[['FUSE','thin wire melts','on overcurrent','cheap, single use','slow · one-time'],['MCB','trips thermally +','magnetically','0.5–125 A, homes','resettable switch'],['MCCB','moulded case,','adjustable trip','up to 2500 A,','high breaking capacity'],['ELCB/RCCB','senses leakage','to earth (mA)','protects PEOPLE,','not wiring · shock']];
   X.forEach((x,k)=>{bd(B,[x,y(x,1.85),0],T[k][0],[C.gray,C.teal,C.gold,C.pink][k],15);tx(B,[x,y(x,-.9),0],T[k][1],{sz:13});tx(B,[x,y(x,-1.35),0],T[k][2],{sz:13,c:C.gray});tx(B,[x,y(x,-1.85),0],T[k][3],{sz:13});bd(B,[x,y(x,-2.35),0],T[k][4],C.ink,13)});
   bd(B,[0,2.7,0],'OVERCURRENT AND SHOCK PROTECTION',{sz:15,c:C.ink});
   tx(B,[0,-3.2,0],'overcurrent trips the fuse, MCB and MCCB',{sz:14,c:C.red});tx(B,[0,-3.6,0],'earth leakage (mA) trips the RCCB',{sz:14,c:C.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%4,x=X[k],trip=(t/1.6)%1>.6;
    b.L([[-5.9,y(-5.9,-.2),0],[x,y(x,-.2),0]],{c:C.red,w:2.4});for(let j=0;j<6;j++){const u=(t*.9+j/6)%1,xx=lerp(-5.9,x,u);if(u<1)b.D([xx,y(xx,-.2),0],.1,{f:C.red})}
    b.L([[x-.7,cy(x)+.95,0],[x+.7,cy(x)+.95,0]],{c:k===0&&trip?C.paper:C.ink,w:k===0?2.6+.6*sin(t*20):2.6});
    b.X([x-.95+(k===1&&trip?.5:0),cy(x)+.95,0],[.3,.5,.3],{f:C.ink,a:.8});
    b.X([x,cy(x),0],[2.2,1.5,1.0],{f:[C.gray,C.teal,C.gold,C.pink][k],a:.12+.2*(.5+.5*sin(t*8)),c:[C.gray,C.teal,C.gold,C.pink][k]});
    if(trip){b.T([x,y(x,.3),.8],'TRIP',{b:1,sz:16,c:C.red})}} );
  }},
 {conv:true,tp:10,t:'Earthing: the fault current takes the safe path to ground',
  d:'Earthing connects every exposed metal part of equipment to an earth electrode by a low-resistance wire. If live touches the case, the fault current flows down the earth wire instead of through a person, the metal body stays near 0 V and the overcurrent device trips quickly. Methods: plate, pipe or strip electrode connected to an earth pit, resistance kept low so faults clear. Purpose: safety of persons and a stable reference voltage. Never bypass the earth pin.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x;
   B.X([0,y(0,-3.0),0],[12.4,.35,3.4],{f:C.gold,a:.18,c:C.gold,w:1.4});
   B.X([-2.4,y(-2.4,-.4),0],[2.8,2.4,1.8],{f:C.gray,a:.35,c:C.gray});bd(B,[-2.4,y(-2.4,-.4),1.3],'appliance (metal body)',{sz:13,c:C.ink});
   // supply: live (red) through a breaker box, neutral (blue)
   B.L([[-5.8,y(-5.8,2.2),0],[-4.6,y(-4.6,2.2),0],[-4.6,y(-4.6,-.4),0],[-3.8,y(-3.8,-.4),0]],{c:C.red,w:3});B.L([[-5.8,y(-5.8,1.6),0],[-5.2,y(-5.2,1.6),0],[-5.2,y(-5.2,-.9),0],[-3.8,y(-3.8,-.9),0]],{c:C.blue,w:2.6});
   B.X([-4.6,y(-4.6,1.75),0],[.9,.7,.6],{f:C.teal,a:.5,c:C.teal});bd(B,[-4.6,y(-4.6,1.75),.5],'MCB',{sz:13,c:C.paper});
   bd(B,[-5.8,y(-5.8,2.6),0],'live',{sz:13,c:C.red,a:'left'});bd(B,[-5.6,y(-5.6,1.2),0],'neutral',{sz:13,c:C.blue,a:'right'});
   // fault: live touches the case (red zigzag)
   B.L([[-4.1,y(-4.1,-.4),0],[-3.6,y(-3.6,.4),0],[-3.1,y(-3.1,-.3),0],[-2.6,y(-2.6,.3),0]],{c:C.red,w:2.4,d:[4,3]});bd(B,[-3.1,y(-3.1,.8),0],'fault: live touches case',{sz:13,c:C.red});
   // earth wire (green) from the case down to the electrode
   B.L([[-1.4,y(-1.4,-1.6),0],[1.2,y(1.2,-1.6),0],[1.2,y(1.2,-3.6),0]],{c:C.green,w:3.4});rod(B,[1.2,y(1.2,-3.2),0],[1.2,y(1.2,-5.0),0],.14,C.ink,.7,8);B.X([1.2,y(1.2,-4.6),0],[.9,.1,.9],{f:C.ink,a:.7});
   bd(B,[1.6,y(1.6,-2.2),0],'earth wire (green)',{sz:13,c:C.green,a:'left'});bd(B,[1.7,y(1.7,-3.9),0],'plate / pipe / strip in the earth pit',{sz:13,c:C.ink,a:'left'});
   bd(B,[0,2.75,0],'EARTHING: METAL BODY WIRED TO GROUND',{sz:16,c:C.ink});
   rows(B,4.3,y(4.3,2.2),.5,[['fault current takes the safe path',C.red,14,1],['metal parts stay at 0 V',C.ink,14,0],['low resistance → fast fault clearing',C.ink,14,0],['purpose: safety of PERSONS',C.green,14,1],['+ a stable reference voltage',C.gray,14,0],['never bypass the earth pin',C.red,14,1]]);
   tx(B,[-4.4,y(-4.4,-4.1),0],'ground (earth pit)',{sz:13,c:C.gray,a:'left'});
   B.dyn((t,b)=>{const P=[[-4.6,y(-4.6,2.2),0],[-4.6,y(-4.6,-.4),0],[-3.8,y(-3.8,-.4),0],[-1.4,y(-1.4,-1.6),0],[1.2,y(1.2,-1.6),0],[1.2,y(1.2,-3.6),0],[1.2,y(1.2,-4.8),0]];
    for(let k=0;k<7;k++){const u=(t*.5+k/7)%1;b.D(al(P,u),.11,{f:u<.42?C.red:C.green})}
    b.X([-4.6,y(-4.6,1.75),0],[.9,.7,.6],{f:C.gold,a:.15+.3*(.5+.5*sin(t*6)),c:C.gold});b.T([-4.6,y(-4.6,1.75),.5],'MCB',{sz:13,c:C.paper,b:1})});
  }},
 {conv:true,tp:9,t:'Protection logic: two faults, two devices; the checklist',
  d:'Protection logic: an overcurrent trips the fuse, MCB or MCCB, which protect the wiring; an earth leakage of a few milliamperes trips the RCCB, which protects people. Checklist: RCCB for people, MCB for cables, fuse as last resort; earthing keeps metal parts at 0 V; one hand rule, dry insulating mats, discharge capacitors; never bypass the earth pin; choose an MCB rated at or above the load current; earthing exists for the safety of persons.',
  draw(B,i){
   const K=.206,y=(x,b)=>b+K*x,xl=-3.1;
   slab(B,xl,y(xl,1.5),5.8,2.0,C.red,.12,K);bd(B,[xl,y(xl,2.25),0],'FAULT 1: OVERCURRENT',C.red,14);
   B.L([[-5.6,y(-5.6,1.2),0],[-.8,y(-.8,1.2),0]],{c:C.red,w:3});B.X([xl,y(xl,1.2),0],[1.2,.8,.6],{f:C.teal,a:.5,c:C.teal});bd(B,[xl,y(xl,1.2),.5],'MCB / MCCB',{sz:12,c:C.paper});bd(B,[xl,y(xl,.75),0],'trips: protects the CABLES',{sz:13,c:C.teal});
   slab(B,xl,y(xl,-1.0),5.8,2.0,C.gold,.12,K);bd(B,[xl,y(xl,-.25),0],'FAULT 2: EARTH LEAKAGE',C.gold,14);
   B.L([[-5.6,y(-5.6,-1.3),0],[-3.9,y(-3.9,-1.3),0]],{c:C.red,w:3});B.X([-4.7,y(-4.7,-1.3),0],[1.0,.7,.5],{f:C.pink,a:.5,c:C.pink});bd(B,[-4.7,y(-4.7,-1.3),.4],'RCCB',{sz:12,c:C.paper});
   B.X([-3.0,y(-3,-1.3),0],[1.4,.9,.7],{f:C.gray,a:.4,c:C.gray});bd(B,[-3.0,y(-3,-1.3),.5],'case',{sz:12,c:C.ink});B.L([[-1.6,y(-1.6,-1.3),0],[-.8,y(-.8,-1.3),0]],{c:C.red,w:3});
   B.L([[-3.0,y(-3,-1.8),0],[-3.0,y(-3,-2.3),0]],{c:C.red,w:2,d:[4,3]});gnd(B,-3.0,y(-3,-2.3));bd(B,[-2.4,y(-2.4,-2.3),0],'mA through a person',{sz:13,c:C.red,a:'left'});
   bd(B,[-3.9,y(-3.9,-1.8),0],'trips: protects PEOPLE',{sz:13,c:C.pink});
   const ck=[['• ELCB/RCCB for people, MCB for cables,','fuse as last resort'],['• earthing keeps metal parts at 0 V','— shock takes the fault path'],['• one hand rule, dry insulating mats,','discharge capacitors'],['• never bypass the earth pin;','ratings: choose MCB ≥ load current'],['• purpose of earthing: safety of PERSONS','and a stable reference voltage']];
   slab(B,3.6,y(3.6,-.1),5.0,5.6,C.blue,.1,K);bd(B,[3.6,y(3.6,2.3),0],'SAFETY PRACTICES (the checklist)',C.blue,14);
   ck.forEach((r,k)=>{const c=y(3.6,1.6-k*.85);bd(B,[3.6,c,0],r[0],C.ink,13);tx(B,[3.6,c-.4,0],r[1],{sz:13})});
   bd(B,[0,-3.9,0],'two faults, two devices — never swap',C.red,15);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%5,c=y(3.6,1.6-k*.85);slab(b,3.6,c-.2,5.0,.8,C.gold,.12+.12*(.5+.5*sin(t*5)),K,.5);
    const u=(t*.7)%1;b.D([lerp(-5.6,-3.7,u),y(-3.1,1.2),0],.11,{f:C.red});b.D([lerp(-5.6,-4.0,u),y(-4.8,-1.3),0],.11,{f:C.red});
    b.L([[-3.0,y(-3,-1.8),0],[-3.0,y(-3,-1.8)-.5*u,0]],{c:C.red,w:3});b.D([-3.0,y(-3,-1.8)-.5*u,0],.1,{f:C.red});
    b.X([xl,y(xl,1.2),0],[1.2,.8,.6],{f:C.gold,a:.15+.3*(.5+.5*sin(t*6)),c:C.gold});b.X([-4.7,y(-4.7,-1.3),0],[1.0,.7,.5],{f:C.gold,a:.15+.3*(.5+.5*sin(t*6+2)),c:C.gold})});
  }}
);
})();


}

{
/* ---- pack: math.js ---- */
/* Engineering Mathematics-I (math) — extra 3D diagram steps for all five units. */


/* ---------- file-level helpers (MT_ prefix) ---------- */
// Matrix drawn as a grid of boxes; returns cell centres. o: cw, ch, sz, hl (red cells), teal (teal cells), zero (grey cells), piv (circled), div (dashed divider after column index), f, bc
const MT_mat=(B,x,y,M,o={})=>{
 const cw=o.cw||.9,ch=o.ch||.8,R=M.length,C=M[0].length,x0=x-(C-1)/2*cw,y0=y+(R-1)/2*ch,P=[];
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){const p=[x0+c*cw,y0-r*ch,0];P.push(p);
  const hld=(o.hl||[]).some(q=>q[0]===r&&q[1]===c),tl=(o.teal||[]).some(q=>q[0]===r&&q[1]===c),zr=(o.zero||[]).some(q=>q[0]===r&&q[1]===c);
  B.X(p,[cw*.9,ch*.86,.12],{f:hld?COL.red:tl?COL.teal:zr?COL.gray:o.f||COL.gold,a:hld?.4:zr?.12:.2});
  B.T(p,String(M[r][c]),{sz:o.sz||19,b:1,c:hld?COL.red:tl?COL.teal:zr?COL.gray:COL.ink});
  if((o.piv||[]).some(q=>q[0]===r&&q[1]===c))B.C(p,.46,{n:'z',c:COL.red,w:2.4})}
 const yt=y0+ch*.56,yb=y0-(R-1)*ch-ch*.56,xl=x0-cw*.6,xr=x0+(C-1)*cw+cw*.6,bc=o.bc||COL.ink;
 B.L([[xl+.18,yt,0],[xl,yt,0],[xl,yb,0],[xl+.18,yb,0]],{c:bc,w:2.2});
 B.L([[xr-.18,yt,0],[xr,yt,0],[xr,yb,0],[xr-.18,yb,0]],{c:bc,w:2.2});
 if(o.div){const xd=x0+o.div*cw-cw*.5;B.L([[xd,yt,0],[xd,yb,0]],{c:COL.ink,w:1.8,d:[6,4]})}
 return{P,at:(r,c)=>P[r*C+c],l:xl,r:xr,t:yt,b:yb}};
const MT_hi=(B,p,s,c,sz)=>{B.X(p,[.82,.7,.12],{f:c,a:.45});B.T(p,String(s),{sz:sz||19,b:1,c})};   // highlighted matrix cell
const MT_card=(B,x,y,w,h,c,a)=>B.X([x,y,0],[w,h,.14],{f:c,a:a===undefined?.16:a});              // flat card
const MT_lv=(x,y,k)=>y+k*x;                                                                      // scene y so an item at x appears level with (0, y)
const MT_lines=(B,x,y,k,ls,dy)=>ls.forEach((l,j)=>{const s=Array.isArray(l)?l[0]:l,o=Array.isArray(l)?l[1]:{};B.T([x,MT_lv(x,y-j*(dy||.6),k),0],s,Object.assign({sz:18},o))});
const MT_ell=(cx,cy,a,b,ang,u)=>[cx+a*cos(u)*cos(ang)-b*sin(u)*sin(ang),cy+a*cos(u)*sin(ang)+b*sin(u)*cos(ang),0];   // ellipse point
const MT_lab=(B,m,s,o)=>B.T([m.r+.25,m.t+.15,0],s,Object.assign({b:1,sz:19,a:'left'},o||{}));   // label to the upper-right of a matrix (clear of the raised left end)
const MT_hi0=(B,p,c)=>B.X(p,[.82,.7,.12],{f:c,a:.45});                                           // highlight box only

/* ================= Unit 1: Basic Linear Algebra ================= */
PACK['math:0']=[
 {tp:0,t:'Elementary row operations never change the rank',
  d:'Only three moves are allowed on a matrix: swap two rows, multiply a row by a non-zero number, and add a multiple of one row to another. Each move replaces the matrix by an equivalent one, so the rank is untouched. Write every operation beside the matrix in the exam; a row that becomes all zeros exposes a row that was dependent on the others.',
  draw(B,i){const K=.27,A=[[2,4,6],[1,3,5],[4,10,16]];
   const m=MT_mat(B,-3.6,MT_lv(-3.6,.3,K),A,{cw:1,ch:.9});MT_lab(B,m,'A =',{sz:22});
   const ops=[['Rᵢ ↔ Rⱼ','swap two rows'],['Rᵢ → k Rᵢ','scale a row, k ≠ 0'],['Rᵢ → Rᵢ + k Rⱼ','add a multiple of a row']];
   ops.forEach((o,k)=>{const y=MT_lv(2.7,1.9-k*1.35,K);MT_card(B,2.7,y,3.3,1.15,COL.teal);B.T([2.7,y+.25,0],o[0],{b:1,sz:19});B.T([2.7,y-.3,0],o[1],{sz:15,c:COL.gray})});
   MT_lines(B,2.7,-2.3,K,[['column operations are allowed too',{sz:16,c:COL.gray}],['and keep the rank as well',{sz:16,c:COL.gray}]]);
   MT_lines(B,-3.4,-3.0,K,[['third move turns R₃ into a zero row',{sz:16,c:COL.ink}],['rank(A) is unchanged,',{b:1,sz:19,c:COL.red}],['and R₃ = R₁ + 2R₂ is exposed as dependent',{sz:16,c:COL.ink}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.8)%3,y=MT_lv(2.7,1.9-k*1.35,K);MT_card(b,2.7,y,3.3,1.15,COL.red,.3);
    const rows=k===0?[0,1]:k===1?[0]:[2];rows.forEach(r=>[0,1,2].forEach(c=>MT_hi(b,m.at(r,c),A[r][c],COL.red)))});
  }},
 {tp:0,t:'Echelon form: rank = number of non-zero rows',
  d:'Work down the columns: use the leading entry (pivot) of row 1 to clear everything below it, then the pivot of row 2, and so on; swap rows when a zero row blocks the staircase. The leading entries end up stepping down to the right and all-zero rows sink to the bottom. The rank is simply the count of non-zero rows: here 2, so only two of the four columns are independent.',
  draw(B,i){const K=.27,A=[[1,2,3,4],[2,4,6,8],[3,5,7,9]],E=[[1,2,3,4],[0,-1,-2,-3],[0,0,0,0]],ops=['R₂ → R₂ − 2R₁','R₃ → R₃ − 3R₁','R₂ ↔ R₃'];
   MT_lab(B,MT_mat(B,-3.5,MT_lv(-3.5,.5,K),A,{cw:.95,ch:.85}),'A',{sz:22});
   B.A([-1.15,MT_lv(-1.15,.5,K),0],[-.3,MT_lv(-.3,.5,K),0],{c:COL.ink,w:2.6});
   const e=MT_mat(B,2.0,MT_lv(2.0,.5,K),E,{cw:.95,ch:.85,piv:[[0,0],[1,1]],zero:[[2,0],[2,1],[2,2],[2,3]]});
   MT_lab(B,e,'echelon form',{sz:19,c:COL.teal});
   MT_lines(B,5.3,.9,K,ops.map(s=>[s,{sz:17,c:COL.ink}]));
   MT_lines(B,2.0,-1.55,K,[['rank(A) = 2 non-zero rows',{b:1,sz:21,c:COL.red}],['2 pivots ⇒ 2 independent columns',{sz:16,c:COL.ink}]]);
   MT_lines(B,-4.0,-1.55,K,[['rank(A) ≤ min(m, n) = 3',{sz:17,c:COL.ink}],['rank(A) = rank(Aᵀ)',{sz:17,c:COL.ink}],['a zero row ⇒ the rows are dependent',{sz:16,c:COL.gray}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,c=[0,1,0][k],r=[1,2,2][k];
    MT_hi(b,e.at(0,c),E[0][c],COL.red);MT_hi(b,e.at(Math.min(r,1),c),E[Math.min(r,1)][c],COL.gold);
    b.T([5.3,MT_lv(5.3,.9-k*.6,K),0],ops[k],{sz:17,b:1,c:COL.red})});
  }},
 {tp:1,t:'Normal form [Iᵣ 0; 0 0] by row and column operations',
  d:'The normal form goes one step further than echelon form: row operations alone cannot clear the entries to the right of the pivots, so column operations are used as well. After both, the matrix becomes an identity block Iᵣ in the top-left corner with zeros everywhere else. The rank r is the size of that identity block: here the form is [I₂ 0; 0 0], so the rank is 2.',
  draw(B,i){const K=.27,E=[[1,0,-1,-2],[0,1,2,3],[0,0,0,0]],N=[[1,0,0,0],[0,1,0,0],[0,0,0,0]];
   MT_mat(B,-3.5,MT_lv(-3.5,.5,K),E,{cw:.95,ch:.85,zero:[[2,0],[2,1],[2,2],[2,3]]});
   B.A([-1.15,MT_lv(-1.15,.5,K),0],[-.3,MT_lv(-.3,.5,K),0],{c:COL.ink,w:2.6});B.T([-.7,MT_lv(-.7,-.3,K),0],'column ops',{sz:15,c:COL.gray});
   const n=MT_mat(B,2.0,MT_lv(2.0,.5,K),N,{cw:.95,ch:.85,teal:[[0,0],[1,1]],zero:[[0,2],[0,3],[1,2],[1,3],[2,0],[2,1],[2,2],[2,3]]});
   MT_lab(B,n,'normal form',{sz:19,c:COL.teal});
   MT_lines(B,5.3,.9,K,[['rows first:',{sz:15,c:COL.gray}],['R₂ → −R₂,  R₁ → R₁ − 2R₂',{sz:15,c:COL.ink}],['then columns:',{sz:15,c:COL.gray}],['C₃ → C₃ + C₁ − 2C₂',{sz:15,c:COL.ink}],['C₄ → C₄ + C₁ − 3C₂',{sz:15,c:COL.ink}]]);
   MT_lines(B,1.7,-1.4,K,[['[ I₂  0 ;  0  0 ]',{b:1,sz:19,c:COL.teal}],['rank r = size of the I block',{b:1,sz:20,c:COL.red}],['the zeros carry no rank',{sz:16,c:COL.ink}]]);
   MT_lines(B,-4.0,-1.4,K,[['row-reduced echelon form',{b:1,sz:17,c:COL.teal}],['row operations clear below the pivots',{sz:16,c:COL.ink}],['column ops clear to the right',{sz:16,c:COL.ink}],['⇒ an I block and nothing else',{b:1,sz:17,c:COL.ink}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.8)%2;(k?[[0,2],[1,3]]:[[0,0],[1,1]]).forEach(q=>MT_hi0(b,n.at(q[0],q[1]),COL.red));b.D(n.at(0,k?2:0),.12,{f:COL.gold})});
  }},
 {tp:2,t:'Linear dependence: det = 0 or rank < number of vectors',
  d:'Put the vectors into a matrix as columns. If that square matrix has determinant 0 (equivalently, its rank is less than the number of vectors), the vectors are linearly dependent: one of them is a combination of the others. Here a₃ = 2a₁ + a₂, so the third arrow lies in the plane of the first two and adds no new direction. A non-zero determinant means independent.',
  draw(B,i){const K=.27,O=[-5.2,-1.6,0],a1=[-3.9,0,0],a2=[-2.9,-.9,0],m2=[-2.6,1.6,0],a3=[-.3,2.3,0];
   B.P([O,a1,a3,a2],{f:COL.teal,a:.1,nostroke:true});
   B.L([O,m2],{c:COL.gray,d:[5,4],w:1.8});B.L([m2,a3],{c:COL.gray,d:[5,4],w:1.8});
   B.A(O,a1,{c:COL.teal,w:3});B.A(O,a2,{c:COL.teal,w:3});B.A(O,a3,{c:COL.red,w:3.4});
   B.T([-4.1,.35,0],'a₁',{b:1,sz:21,c:COL.teal});B.T([-2.6,-1.35,0],'a₂',{b:1,sz:21,c:COL.teal});B.T([-.5,2.8,0],'a₃',{b:1,sz:21,c:COL.red});
   B.T([-4.0,1.9,0],'2a₁',{sz:15,c:COL.gray});B.T([-1.9,1.05,0],'+ a₂',{sz:15,c:COL.gray});
   MT_lines(B,-3.2,-2.5,K,[['a₃ = 2a₁ + a₂',{sz:18,c:COL.ink}],['lies in the plane of a₁ and a₂',{b:1,sz:18,c:COL.red}],['⇒ dependent: no new direction',{sz:16,c:COL.ink}]]);
   const M=[[1,1,3],[1,2,4],[1,3,5]],g=MT_mat(B,3.6,MT_lv(3.6,.5,K),M,{cw:.95,ch:.85});
   g.P.slice(0,3).forEach((p,k)=>B.T([p[0],p[1]+.75,0],['a₁','a₂','a₃'][k],{b:1,sz:17,c:k===2?COL.red:COL.teal}));
   MT_lines(B,3.6,-1.3,K,[['det [a₁ a₂ a₃] = 0',{b:1,sz:20,c:COL.red}],['or rank 2 < 3 vectors',{sz:17,c:COL.ink}],['(R₂−R₁, R₃−R₁, R₃−2R₂ → 0 row)',{sz:15,c:COL.gray}]]);
   B.T([3.6,MT_lv(3.6,-3.3,K),0],'det ≠ 0 ⇒ independent',{b:1,sz:18,c:COL.green});
   B.dyn((t,b)=>{const k=(t%3.6)/3.6;b.A(O,m2,{c:COL.gold,w:3});if(k>.5)b.A(m2,a3,{c:COL.gold,w:3});
    b.D(k<.5?v3.lerp(O,m2,k*2):v3.lerp(m2,a3,(k-.5)*2),.15,{f:COL.gold})});
  }},
 {tp:3,t:'Consistency (Rouché–Capelli): compare the two ranks',
  d:'Reduce the augmented matrix [A | B] as one array. The system AX = B is consistent only when rank(A) = rank([A | B]). Equal ranks equal to n, the number of unknowns, give a unique solution; equal ranks below n give infinitely many solutions with n − r free parameters; unequal ranks give no solution, because a row has turned into 0 = non-zero.',
  draw(B,i){const K=.27,Ab=[[1,1,1,6],[1,2,3,10],[1,2,'λ','μ']],Rd=[[1,1,1,6],[0,1,2,4],[0,0,'λ−3','μ−10']];
   MT_lab(B,MT_mat(B,-2.6,MT_lv(-2.6,1.4,K),Ab,{cw:1.1,ch:.8,div:3}),'[A | B]',{sz:19});
   B.A([-2.6,MT_lv(-2.6,.2,K),0],[-2.6,MT_lv(-2.6,-1.1,K),0],{c:COL.ink,w:2.4});
   MT_lines(B,-1.9,-.35,K,[['R₂ → R₂ − R₁',{sz:14,c:COL.ink,a:'left'}],['R₃ → R₃ − R₁',{sz:14,c:COL.ink,a:'left'}],['R₃ → R₃ − R₂',{sz:14,c:COL.ink,a:'left'}]]);
   const r=MT_mat(B,-2.6,MT_lv(-2.6,-2.4,K),Rd,{cw:1.1,ch:.8,div:3,hl:[[2,2],[2,3]]});
   const cs=[['λ ≠ 3','r(A) = r([A|B]) = 3 = n','unique solution',1.8],['λ = 3, μ = 10','r(A) = r([A|B]) = 2 < n','infinite, n − r = 1 parameter',.4],['λ = 3, μ ≠ 10','r(A) = 2, r([A|B]) = 3','ranks differ ⇒ no solution',-1.0]];
   cs.forEach(c=>{const y=MT_lv(3.9,c[3],K);MT_card(B,3.9,y,4.4,1.3,COL.teal);B.T([3.9,y+.4,0],c[0],{b:1,sz:20});B.T([3.9,y-.08,0],c[1],{sz:15,c:COL.ink});B.T([3.9,y-.52,0],c[2],{b:1,sz:16,c:COL.red})});
   MT_lines(B,3.9,-2.2,K,[['n = 3 unknowns,  r = rank',{sz:15,c:COL.gray}],['AX = 0 is always consistent (X = 0)',{sz:16,c:COL.ink}],['non-trivial solution ⇔ rank(A) < n',{b:1,sz:16,c:COL.ink}]]);
   B.T([-2.6,MT_lv(-2.6,-4.5,K),0],'the last row decides: 0 = 0 or 0 ≠ 0',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/2.2)%3,c=cs[k],y=MT_lv(3.9,c[3],K);MT_card(b,3.9,y,4.4,1.3,COL.red,.28);
    MT_hi0(b,r.at(2,2),COL.red);MT_hi0(b,r.at(2,3),COL.red);b.D([r.at(2,3)[0]+.6,MT_lv(r.at(2,3)[0],-2.4,K),0],.12,{f:COL.gold})});
  }},
 {tp:4,t:'Eigenvalues: solve the characteristic equation |A − λI| = 0',
  d:'Subtract λ from the diagonal entries of A, take the determinant and set it equal to zero: that is the characteristic equation. For a 2×2 matrix it is always λ² − (trace)λ + det A = 0. Here [[4,1],[2,3]] gives λ² − 7λ + 10 = (λ − 2)(λ − 5), so the eigenvalues are 2 and 5. Check: they add up to the trace 7 and multiply to the determinant 10.',
  draw(B,i){const K=.27;
   MT_lab(B,MT_mat(B,-4.6,MT_lv(-4.6,.6,K),[[4,1],[2,3]],{cw:.95,ch:.9}),'A',{sz:22,dy:-24});
   B.T([-3.1,MT_lv(-3.1,.6,K),0],'−',{b:1,sz:26});
   MT_lab(B,MT_mat(B,-1.4,MT_lv(-1.4,.6,K),[['4−λ',1],[2,'3−λ']],{cw:1.25,ch:.9}),'= |A − λI|',{sz:19,c:COL.teal});
      MT_lines(B,3.8,1.6,K,[['(4 − λ)(3 − λ) − 1·2 = 0',{sz:18,c:COL.ink}],['λ² − 7λ + 10 = 0',{b:1,sz:19,c:COL.ink}],['(λ − 2)(λ − 5) = 0',{sz:18,c:COL.ink}],['λ₁ = 5,   λ₂ = 2',{b:1,sz:24,c:COL.red}],['Σλ = 7 = trace A',{sz:17,c:COL.green}],['Πλ = 10 = det A',{sz:17,c:COL.green}]]);
   MT_lines(B,-2.9,-1.9,K,[['2×2 shortcut',{sz:15,c:COL.gray}],['λ² − (tr A)λ + det A = 0',{b:1,sz:19,c:COL.ink}],['triangular matrix: the eigenvalues',{sz:16,c:COL.ink}],['sit on the diagonal',{sz:16,c:COL.ink}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/2)%2,y=MT_lv(3.8,1.6-3*.6,K);b.D([3.8+(k?1.55:-1.55),y,0],.13,{f:COL.gold});b.T([3.8,MT_lv(3.8,1.6-(k?2:0)*.6,K),0],k?'(λ − 2)(λ − 5) = 0':'(4 − λ)(3 − λ) − 1·2 = 0',{sz:18,c:COL.gold,b:1})});
  }},
 {tp:4,t:'Eigenvectors: solve (A − λI)X = 0 for each eigenvalue',
  d:'For each eigenvalue λ, substitute it into A − λI and solve (A − λI)X = 0. That matrix is singular, so the system has infinitely many solutions: pick any one non-zero vector. For λ = 5 we get x = y, so X₁ = [1, 1]; for λ = 2 we get 2x + y = 0, so X₂ = [1, −2]. Acting with A only stretches these arrows: AX = λX, with the direction unchanged.',
  draw(B,i){const K=.27,O=[-4.4,-1.3,0],d1=[.9,.7,0],d2=[.55,-1.1,0];
   B.L([v3.add(O,v3.mul(d1,-1.3)),v3.add(O,v3.mul(d1,5.2))],{c:COL.gray,d:[5,4],w:1.3});B.L([v3.add(O,v3.mul(d2,-1)),v3.add(O,v3.mul(d2,2.4))],{c:COL.gray,d:[5,4],w:1.3});
   const X1=v3.add(O,d1),AX1=v3.add(O,v3.mul(d1,5)),X2=v3.add(O,d2),AX2=v3.add(O,v3.mul(d2,2));
   B.A(O,X1,{c:COL.teal,w:3});B.A(O,AX1,{c:COL.red,w:3.4});B.A(O,X2,{c:COL.teal,w:3});B.A(O,AX2,{c:COL.red,w:3.4});
   B.T([-3.0,-.3,0],'X₁',{b:1,sz:19,c:COL.teal});B.T([-.2,2.8,0],'AX₁ = 5X₁',{b:1,sz:19,c:COL.red,a:'right'});
   B.T([-3.5,-2.3,0],'X₂',{b:1,sz:19,c:COL.teal});B.T([-2.9,-3.9,0],'AX₂ = 2X₂',{b:1,sz:19,c:COL.red});
   B.T([-4.6,.9,0],'same direction,',{sz:15,c:COL.gray});B.T([-4.6,.35,0],'only stretched',{sz:15,c:COL.gray});
   const y1=MT_lv(3.0,1.3,K),y2=MT_lv(3.0,-1.7,K);
   MT_card(B,3.0,y1,5.6,2.3,COL.teal,.1);MT_card(B,3.0,y2,5.6,2.3,COL.teal,.1);
   B.T([3.0,y1+.9,0],'λ₁ = 5:   (A − 5I)X = 0',{b:1,sz:19});MT_mat(B,1.8,y1-.5,[[-1,1],[2,-2]],{cw:.8,ch:.7,sz:17});
   B.T([4.6,y1-.15,0],'−x + y = 0',{sz:17,c:COL.ink});B.T([4.6,y1-.75,0],'X₁ = [1, 1]',{b:1,sz:20,c:COL.red});
   B.T([3.0,y2+.9,0],'λ₂ = 2:   (A − 2I)X = 0',{b:1,sz:19});MT_mat(B,1.8,y2-.5,[[2,1],[0,0]],{cw:.8,ch:.7,sz:17});
   B.T([4.6,y2-.15,0],'2x + y = 0',{sz:17,c:COL.ink});B.T([4.6,y2-.75,0],'X₂ = [1, −2]',{b:1,sz:20,c:COL.red});
   B.T([3.0,MT_lv(3.0,-4.0,K),0],'a zero row ⇒ infinitely many solutions',{sz:16,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/2.4)%2;b.A(O,k?AX2:AX1,{c:COL.gold,w:5});b.D(k?AX2:AX1,.17,{f:COL.gold});
    b.T([3.0,k?y2+.9:y1+.9,0],k?'λ₂ = 2:   (A − 2I)X = 0':'λ₁ = 5:   (A − 5I)X = 0',{b:1,sz:19,c:COL.red})});
  }},
 {tp:5,t:'Cayley–Hamilton: A satisfies its own characteristic equation',
  d:'Every square matrix obeys its own characteristic equation: replace λ by the matrix A and the constant term by that multiple of I. Here A² − 7A + 10I = O. Rearranging gives powers and inverses without multiplying matrices: A² = 7A − 10I, and multiplying by A⁻¹ and isolating it gives A⁻¹ = (7I − A)/10. Verify by computing both sides.',
  draw(B,i){const K=.27;
   MT_lines(B,-3.9,1.6,K,[['λ² − 7λ + 10 = 0',{sz:20,c:COL.teal}],['↓  replace λ by A',{sz:15,c:COL.gray}],['A² − 7A + 10I = O',{b:1,sz:21,c:COL.ink}],['⇒  A² = 7A − 10I',{b:1,sz:20,c:COL.red}],['× A⁻¹:   A − 7I + 10A⁻¹ = O',{sz:16,c:COL.ink}],['⇒  A⁻¹ = (7I − A)/10',{b:1,sz:19,c:COL.teal}]]);
   B.T([1.3,MT_lv(1.3,1.4,K),0],'A² =',{sz:17,c:COL.gray});MT_mat(B,1.3,MT_lv(1.3,.2,K),[[18,7],[14,11]],{cw:.8,ch:.8});
   B.T([3.05,MT_lv(3.05,.2,K),0],'=',{b:1,sz:26});
   B.T([4.8,MT_lv(4.8,1.4,K),0],'7A − 10I =',{sz:17,c:COL.gray});MT_mat(B,4.8,MT_lv(4.8,.2,K),[[18,7],[14,11]],{cw:.8,ch:.8,f:COL.teal});
   B.T([3.05,MT_lv(3.05,-1.3,K),0],'✓ equal: the theorem holds',{b:1,sz:19,c:COL.green});
   B.T([1.0,MT_lv(1.0,-2.5,K),0],'A⁻¹ = 1/10',{sz:17,c:COL.gray});MT_mat(B,3.3,MT_lv(3.3,-2.5,K),[[3,-1],[-2,4]],{cw:.8,ch:.8});
   B.T([5.4,MT_lv(5.4,-2.5,K),0],'✓ A·A⁻¹ = I',{b:1,sz:17,c:COL.green});
   MT_lines(B,-3.9,-2.6,K,[['A³ = 7A² − 10A = 39A − 70I',{sz:16,c:COL.ink}],['higher powers without multiplying matrices',{sz:15,c:COL.gray}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.8)%2,x=k?4.8:1.3;b.X([x,MT_lv(x,.2,K),0],[2.0,1.75,.14],{f:COL.gold,a:.32});b.T([3.05,MT_lv(3.05,-1.3,K),0],'✓ equal: the theorem holds',{b:1,sz:19,c:COL.gold})});
  }},
 {tp:6,t:'Similarity and diagonalization: P⁻¹AP = D',
  d:'Two matrices are similar when one equals P⁻¹AP for some invertible P; they then share eigenvalues, trace and determinant. If A has n independent eigenvectors, place them as the columns of P. Then P⁻¹AP = D is diagonal, with the eigenvalues on the diagonal in the same order as the eigenvectors in P. Equivalently A = PDP⁻¹, the form used to compute powers.',
  draw(B,i){const K=.27,X=[-4.6,-2.5,-.4,3.3];
   B.T([-5.65,MT_lv(-5.65,.3,K),0],'⅓',{sz:22});MT_mat(B,X[0],MT_lv(X[0],.3,K),[[2,1],[1,-1]],{cw:.75,ch:.8,sz:18});
   MT_mat(B,X[1],MT_lv(X[1],.3,K),[[4,1],[2,3]],{cw:.75,ch:.8,sz:18});
   const p=MT_mat(B,X[2],MT_lv(X[2],.3,K),[[1,1],[1,-2]],{cw:.75,ch:.8,sz:18});
   B.T([1.45,MT_lv(1.45,.3,K),0],'=',{b:1,sz:26});
   const d=MT_mat(B,X[3],MT_lv(X[3],.3,K),[[5,0],[0,2]],{cw:.75,ch:.8,sz:18,f:COL.teal,piv:[[0,0],[1,1]]});
   [['P⁻¹',X[0]],['A',X[1]],['P = [X₁ X₂]',X[2]],['D',X[3]]].forEach(l=>B.T([l[1],MT_lv(l[1],1.75,K),0],l[0],{b:1,sz:19,c:l[0]==='D'?COL.teal:COL.ink}));
   MT_lines(B,0,-1.3,K,[['columns of P = eigenvectors X₁, X₂',{sz:17,c:COL.ink}],['diagonal of D = λ₁, λ₂ in the same order',{sz:17,c:COL.ink}]]);
   MT_lines(B,0,-2.75,K,[['A = PDP⁻¹:  similar matrices share',{sz:17,c:COL.ink}],['eigenvalues, trace 7 and determinant 10',{sz:17,c:COL.ink}],['diagonalizable ⇔ n independent eigenvectors',{b:1,sz:19,c:COL.red}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/2)%2;MT_hi(b,p.at(0,k),1,COL.red,18);MT_hi(b,p.at(1,k),k?-2:1,COL.red,18);MT_hi(b,d.at(k,k),k?2:5,COL.red,18);
    b.D([p.at(0,k)[0],p.at(0,k)[1]+.55,0],.11,{f:COL.gold});b.D([d.at(k,k)[0],d.at(k,k)[1]+.55,0],.11,{f:COL.gold})});
  }},
 {tp:6,t:'Powers of a matrix: Aᵏ = PDᵏP⁻¹',
  d:'Once A = PDP⁻¹, every power is easy: Aᵏ = PDᵏP⁻¹, and Dᵏ just raises each eigenvalue to the k-th power. Diagonalization needs n independent eigenvectors; distinct eigenvalues guarantee this, but a repeated eigenvalue may not: [[1,1],[0,1]] has only one eigenvector. A matrix that cannot be diagonalized still gives its powers through Cayley–Hamilton.',
  draw(B,i){const K=.27,bx=[[-4.6,'A','the matrix',COL.teal],[-1.55,'D = P⁻¹AP','diagonal now',COL.teal],[1.55,'Dᵏ','λᵢᵏ on the diagonal',COL.teal],[4.6,'Aᵏ = PDᵏP⁻¹','the power',COL.red]];
   bx.forEach((c,k)=>{const y=MT_lv(c[0],1.5,K);MT_card(B,c[0],y,2.5,1.2,c[3],.18);B.T([c[0],y+.25,0],c[1],{b:1,sz:19,c:k===3?COL.red:COL.ink});B.T([c[0],y-.3,0],c[2],{sz:14,c:COL.gray});
    if(k<3){const x0=c[0]+1.3,x1=c[0]+1.7;B.A([x0,MT_lv(x0,1.5,K),0],[x1,MT_lv(x1,1.5,K),0],{c:COL.ink,w:2.4})}});
   B.T([0,MT_lv(0,-.7,K),0],'example  A = [[4,1],[2,3]],  k = 3',{sz:16,c:COL.gray});
   B.T([-5.5,MT_lv(-5.5,-1.7,K),0],'D³ =',{sz:17,c:COL.gray});MT_mat(B,-4.1,MT_lv(-4.1,-1.7,K),[[125,0],[0,8]],{cw:.85,ch:.8,f:COL.teal});
   B.T([-2.1,MT_lv(-2.1,-1.7,K),0],'→',{b:1,sz:24});B.T([-.2,MT_lv(-.2,-1.7,K),0],'P D³ P⁻¹ =',{sz:16,c:COL.gray});
   MT_mat(B,2.2,MT_lv(2.2,-1.7,K),[[86,39],[78,47]],{cw:.85,ch:.8});B.T([4.4,MT_lv(4.4,-1.7,K),0],'= A³',{b:1,sz:20,c:COL.red});
   B.T([4.4,MT_lv(4.4,-2.35,K),0],'(= 39A − 70I)',{sz:14,c:COL.gray});
   MT_lines(B,0,-3.6,K,[['distinct eigenvalues ⇒ n independent eigenvectors ⇒ diagonalizable',{sz:16,c:COL.ink}],['repeated eigenvalue: count eigenvectors; [[1,1],[0,1]] has one',{sz:16,c:COL.red}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,x=bx[k][0];MT_card(b,x,MT_lv(x,1.5,K),2.5,1.2,COL.gold,.35)});
  }},
 {tp:7,t:'Quadratic form: canonical form by orthogonal transformation',
  d:'A quadratic form Q = ax² + 2hxy + by² has a symmetric matrix: a and b on the diagonal and half the cross-term coefficient h in each off-diagonal cell. The eigenvalues of that matrix give the canonical form Q = λ₁y₁² + λ₂y₂², reached by rotating the axes along the eigenvectors (an orthogonal transformation X = CY). Here 3x² + 2xy + 3y² becomes 4y₁² + 2y₂²: the tilted ellipse turns into an axis-aligned one.',
  draw(B,i){const K=.27,s=2.2,sa=s/2,sb=s/sqrt(2),c1=[-3.6,-.6],c2=[3.4,MT_lv(3.4,-.6,K)];
   B.L([[-5.7,-.6,0],[-1.5,-.6,0]],{c:COL.gray,w:1,d:[4,4]});B.L([[-3.6,-2.8,0],[-3.6,1.6,0]],{c:COL.gray,w:1,d:[4,4]});
   B.F(u=>MT_ell(c1[0],c1[1],sa,sb,PI/4,u),0,2*PI,{c:COL.teal,w:2.8,seg:60});
   B.L([[-4.9,-1.9,0],[-2.3,.7,0]],{c:COL.red,d:[6,4],w:1.6});B.L([[-4.9,.7,0],[-2.3,-1.9,0]],{c:COL.red,d:[6,4],w:1.6});
   B.T([-5.3,1.0,0],'X₁ = [1,1]',{sz:15,c:COL.red,a:'left'});B.T([-2.0,-2.2,0],'X₂ = [1,−1]',{sz:15,c:COL.red});
   B.T([-3.6,1.9,0],'3x² + 2xy + 3y² = 1',{b:1,sz:19,c:COL.teal});
   B.L([[1.4,c2[1],0],[5.5,c2[1],0]],{c:COL.gray,w:1,d:[4,4]});B.L([[3.4,c2[1]-2.1,0],[3.4,c2[1]+2.1,0]],{c:COL.gray,w:1,d:[4,4]});
   B.F(u=>MT_ell(c2[0],c2[1],sa,sb,0,u),0,2*PI,{c:COL.green,w:2.8,seg:60});
   B.T([5.6,c2[1]-.1,0],'y₁',{sz:15,c:COL.gray});B.T([3.7,c2[1]+2.0,0],'y₂',{sz:15,c:COL.gray});
   B.T([3.4,MT_lv(3.4,1.9,K),0],'4y₁² + 2y₂² = 1',{b:1,sz:19,c:COL.green});
   B.A([-1.3,MT_lv(-1.3,-.6,K),0],[1.1,MT_lv(1.1,-.6,K),0],{c:COL.ink,w:2.4});B.T([-.1,MT_lv(-.1,.0,K),0],'rotate the axes',{sz:15,c:COL.gray});
   B.T([-1.0,MT_lv(-1.0,2.0,K),0],'A =',{sz:17,c:COL.gray});MT_mat(B,0,MT_lv(0,2.0,K),[[3,1],[1,3]],{cw:.7,ch:.7,sz:18});
   B.T([1.2,MT_lv(1.2,2.0,K),0],'λ = 4, 2',{b:1,sz:19,c:COL.ink});
   MT_lines(B,0,-2.6,K,[['half of 2xy sits in each off-diagonal cell',{sz:16,c:COL.ink}],['both λ > 0 ⇒ positive definite',{b:1,sz:19,c:COL.red}],['rank 2 (non-zero λ), index 0 (negative λ)',{sz:16,c:COL.ink}]]);
   B.dyn((t,b)=>{const u=(t%5)/5*2*PI,p1=MT_ell(c1[0],c1[1],sa,sb,PI/4,u),p2=MT_ell(c2[0],c2[1],sa,sb,0,u);b.D(p1,.15,{f:COL.gold});b.D(p2,.15,{f:COL.gold});
    b.L([p1,p2],{c:COL.gold,d:[3,4],w:1.3})});
  }},
 {tp:7,t:'Nature of a quadratic form: signs of the eigenvalues',
  d:'The signs of the eigenvalues classify the form. All positive: positive definite, Q > 0 for every X ≠ 0. All negative: negative definite. Mixed signs: indefinite, a saddle that goes up one way and down the other. A zero eigenvalue: semi-definite. For a 2×2 form the inspection is quick: det A > 0 with positive trace is positive definite, det A > 0 with negative trace is negative definite, det A < 0 is indefinite.',
  draw(B,i){const K=.27,xs=[-5.0,-1.7,1.6,4.9],yc=xs.map(x=>MT_lv(x,-.5,K)),fns=[(x,z)=>yc[0]+(x-xs[0])*(x-xs[0])+z*z,(x,z)=>yc[1]-((x-xs[1])*(x-xs[1])+z*z),(x,z)=>yc[2]+(x-xs[2])*(x-xs[2])-z*z,(x,z)=>yc[3]+(x-xs[3])*(x-xs[3])];
   const lab=[['λ₁, λ₂ > 0','pos. definite','x² + y²',COL.teal],['λ₁, λ₂ < 0','neg. definite','−x² − y²',COL.blue],['signs mixed','indefinite','x² − y²',COL.red],['one λ = 0','semi-definite','x²',COL.gold]];
   fns.forEach((f,k)=>{B.W(f,[xs[k]-.95,xs[k]+.95],[-.95,.95],6,{c:lab[k][3],w:1.5});
    B.T([xs[k],MT_lv(xs[k],-2.1,K),0],lab[k][1],{b:1,sz:16,c:lab[k][3]});B.T([xs[k],MT_lv(xs[k],-2.65,K),0],lab[k][0],{sz:14,c:COL.ink});B.T([xs[k],MT_lv(xs[k],-3.15,K),0],lab[k][2],{sz:14,c:COL.ink})});
   MT_lines(B,0,-4.4,K,[['2×2 quick test:  det A > 0 with tr A > 0 ⇒ positive definite',{b:1,sz:16,c:COL.red}],['det A < 0 ⇒ indefinite;  det A = 0 ⇒ semi-definite',{sz:16,c:COL.ink}],['rank = number of non-zero λ,  index = number of negative λ',{sz:16,c:COL.ink}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%4;b.W(fns[k],[xs[k]-.95,xs[k]+.95],[-.95,.95],6,{c:COL.gold,w:2.8});b.T([xs[k],MT_lv(xs[k],-2.1,K),0],lab[k][1],{b:1,sz:16,c:COL.gold})});
  }}
];

/* ================= Unit 2: Differential Calculus — one variable ================= */
PACK['math:1']=[
 {tp:0,t:'Successive differentiation: derivatives that cycle or die',
  d:'Differentiating again and again gives the successive derivatives y₁, y₂, …, written yₙ or dⁿy/dxⁿ. Many functions cycle: sin x becomes cos x, then −sin x, then −cos x, and is back to sin x after four steps, so yₙ = sin(x + nπ/2). Others collapse: for y = xⁿ the nth derivative is n! and the next is 0. Differentiate two or three times, spot the pattern, then write the general term.',
  draw(B,i){const K=.11,C=[-3.4,.3,0],R=[[0,1.75,0],[2.8,0,0],[0,-1.75,0],[-2.8,0,0]],f=['y = sin x','y₁ = cos x','y₂ = −sin x','y₃ = −cos x'];
   R.forEach((p,k)=>{const q=[C[0]+p[0],C[1]+p[1],0],n=[C[0]+R[(k+1)%4][0],C[1]+R[(k+1)%4][1],0];MT_card(B,q[0],q[1],2.5,1.0,COL.teal,.2);B.T(q,f[k],{b:1,sz:19,c:COL.teal});B.A(v3.lerp(q,n,.32),v3.lerp(q,n,.68),{c:COL.ink,w:2.2})});
   B.T(C,'differentiate',{sz:15,c:COL.gray});
   MT_lines(B,2.9,2.0,K,[['yₙ = sin(x + nπ/2)',{b:1,sz:22,c:COL.red}],['a cycle of 4: each derivative shifts the phase by π/2',{sz:15,c:COL.ink}],['e.g. y₇ = sin(x + 7π/2) = −cos x',{sz:16,c:COL.ink}],['notation: yₙ = dⁿy/dxⁿ = fⁿ(x)',{sz:15,c:COL.gray}]]);
   MT_lines(B,2.9,-1.2,K,[['other standard results',{b:1,sz:17,c:COL.ink}],['y = xⁿ:   yₙ = n!,   yₙ₊₁ = 0',{sz:16,c:COL.ink}],['y = eᵃˣ:   yₙ = aⁿ eᵃˣ',{sz:16,c:COL.ink}],['y = 1/(ax + b):   yₙ = (−1)ⁿ n! aⁿ / (ax + b)ⁿ⁺¹',{sz:14,c:COL.ink}],['y = log x:   yₙ = (−1)ⁿ⁻¹ (n − 1)! / xⁿ',{sz:14,c:COL.ink}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%4,q=[C[0]+R[k][0],C[1]+R[k][1],0],n=[C[0]+R[(k+1)%4][0],C[1]+R[(k+1)%4][1],0],u=(t%1.6)/1.6;MT_card(b,q[0],q[1],2.5,1.0,COL.gold,.35);b.D(v3.lerp(q,n,.32+.36*u),.14,{f:COL.gold})});
  }},
 {tp:1,t:'Leibniz theorem: (uv)ₙ follows the binomial pattern',
  d:'The nth derivative of a product is a sum with binomial coefficients: (uv)ₙ = Σ C(n,k) uₙ₋ₖ vₖ, where uₙ₋ₖ is the (n−k)th derivative of u and vₖ the kth derivative of v. As k rises the derivatives move from u to v, exactly like the powers in (u + v)ⁿ. Read the coefficients from row n of Pascal’s triangle; for n = 4 they are 1, 4, 6, 4, 1.',
  draw(B,i){const K=.11,C=[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]];
   C.forEach((row,k)=>row.forEach((c,j)=>{const p=[-4.4+(j-k/2)*.8,1.9-k*.7,0];B.D(p,.32,{f:k===4?COL.red:COL.gold});B.T(p,String(c),{b:1,sz:16})}));
   C.forEach((row,k)=>B.T([-4.4+k/2*.8+.75,1.9-k*.7,0],'n = '+k,{sz:14,c:COL.gray,a:'left'}));
   B.T([-4.4,-1.8,0],'Pascal’s triangle',{sz:15,c:COL.gray});
   MT_lines(B,2.7,2.1,K,[['(uv)ₙ = Σₖ C(n,k) · uₙ₋ₖ · vₖ',{b:1,sz:21,c:COL.ink}],['row n = 4:   1   4   6   4   1',{b:1,sz:17,c:COL.red}],['(uv)₄ = u₄v + 4u₃v₁',{sz:18,c:COL.ink}],['+ 6u₂v₂ + 4u₁v₃ + uv₄',{sz:18,c:COL.ink}],['u-derivatives fall as v-derivatives rise',{sz:15,c:COL.gray}]]);
   MT_lines(B,2.7,-1.3,K,[['proof by induction: differentiate (uv)ₙ once',{sz:15,c:COL.ink}],['and use C(n+1, k) = C(n, k) + C(n, k−1)',{sz:15,c:COL.ink}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5;C[k].forEach((c,j)=>b.D([-4.4+(j-k/2)*.8,1.9-k*.7,0],.36,{f:COL.teal}))});
  }},
 {tp:1,t:'Leibniz at work: y = x²eˣ has only three terms',
  d:'Pick u as the factor that dies out (a polynomial) and v as the one that never does (eˣ, sin x, cos x): then the Leibniz sum stops by itself. For y = x²eˣ the third derivative of x² is 0, so only k = 0, 1, 2 survive, giving yₙ = eˣ(x² + 2nx + n(n−1)). Check with n = 2: eˣ(x² + 4x + 2) agrees with direct differentiation.',
  draw(B,i){const K=.11,cr=[[-4.3,'k = 0','C(n,0) · x² · eˣ','x² eˣ'],[-1.5,'k = 1','C(n,1) · 2x · eˣ','2nx eˣ'],[1.3,'k = 2','C(n,2) · 2 · eˣ','n(n−1) eˣ']];
   cr.forEach(c=>{const y=MT_lv(c[0],1.0,K);MT_card(B,c[0],y,2.6,1.6,COL.teal,.18);B.T([c[0],y+.5,0],c[1],{b:1,sz:18});B.T([c[0],y-.05,0],c[2],{sz:15,c:COL.ink});B.T([c[0],y-.55,0],c[3],{b:1,sz:17,c:COL.teal})});
   const y4=MT_lv(4.3,1.0,K);MT_card(B,4.3,y4,2.4,1.6,COL.gray,.12);B.T([4.3,y4+.5,0],'k ≥ 3',{b:1,sz:18,c:COL.gray});B.T([4.3,y4-.05,0],'x² has no 3rd derivative',{sz:14,c:COL.gray});B.T([4.3,y4-.55,0],'0',{b:1,sz:17,c:COL.gray});
   B.T([0,-.9,0],'yₙ = eˣ (x² + 2nx + n(n−1))',{b:1,sz:23,c:COL.red});
   MT_lines(B,0,-2.2,K,[['u = x² dies after two derivatives, v = eˣ never does',{sz:16,c:COL.ink}],['so the sum stops after three terms',{sz:16,c:COL.ink}],['another standard result:  y = eˣ sin x  ⇒  yₙ = (√2)ⁿ eˣ sin(x + nπ/4)',{sz:15,c:COL.gray}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4,x=[-4.3,-1.5,1.3,4.3][k];MT_card(b,x,MT_lv(x,1.0,K),k<3?2.6:2.4,1.6,COL.gold,.35)});
  }},
 {tp:2,t:'Rolle’s theorem: three hypotheses, and the |x| trap',
  d:'Rolle’s theorem needs three things: f continuous on the closed interval [a, b], differentiable on the open interval (a, b), and f(a) = f(b). Then some c in (a, b) has f′(c) = 0. The tent f(x) = 1 − |x| on [−1, 1] meets the first two conditions but has a corner at 0, so it is not differentiable there; the theorem does not apply, and indeed f′ is never 0.',
  draw(B,i){const K=.11,O=[-5.4,-1.4,0],f=x=>1-abs(x),P=x=>[O[0]+2.3*(x+1),O[1]+2.4*f(x),0];
   plot(B,[O[0]-.3,O[1],0],5.0,3.3,'x','f','');
   B.L([P(-1),P(0)],{c:COL.teal,w:3});B.L([P(0),P(1)],{c:COL.teal,w:3});
   B.D(P(-1),.13,{f:COL.ink});B.D(P(1),.13,{f:COL.ink});B.D(P(0),.17,{f:COL.red});
   B.T([P(-1)[0]-.3,P(-1)[1]+.4,0],'a = −1',{sz:16});B.T([P(1)[0]+.5,P(1)[1]+.35,0],'b = 1',{sz:16,a:'left'});
   B.T([P(0)[0]+.5,P(0)[1]-.35,0],'corner: no f′(0)',{b:1,sz:17,c:COL.red,a:'left'});
   B.T([-3.0,-3.0,0],'f(x) = 1 − |x| on [−1, 1],  f(−1) = f(1) = 0',{sz:16,c:COL.ink});
   B.T([-3.0,-3.6,0],'f′ = +1 on the left, −1 on the right: never 0',{sz:15,c:COL.gray});
   MT_card(B,3.4,-.2,5.0,3.6,COL.teal,.12);
   MT_lines(B,1.2,1.2,K,[['Rolle needs all three:',{b:1,sz:18,c:COL.ink,a:'left'}],['✓  continuous on [a, b]',{sz:17,c:COL.ink,a:'left'}],['✓  f(a) = f(b)',{sz:17,c:COL.ink,a:'left'}],['✗  differentiable on (a, b)',{sz:17,c:COL.red,a:'left'}],['⇒ Rolle does not apply to this f',{b:1,sz:16,c:COL.red,a:'left'}],['conclusion: some c with f′(c) = 0',{sz:14,c:COL.gray,a:'left'}]]);
   B.dyn((t,b)=>{const u=(t%3)/3,x=u<.5?-1+2*u*2:1-2*(u-.5)*2;b.D(P(x),.14,{f:COL.gold});b.C(P(0),.3+.1*sin(t*6),{n:'z',c:COL.red,w:2})});
  }},
 {tp:3,t:'Lagrange’s mean value theorem: locate the point ξ',
  d:'Lagrange drops the equal-height condition: for f continuous on [a, b] and differentiable on (a, b), some ξ in (a, b) satisfies f′(ξ) = [f(b) − f(a)]/(b − a). Geometrically the tangent at ξ is parallel to the chord joining the ends. For f(x) = x² on [1, 2] the chord slope is 3, so 2ξ = 3 and ξ = 1.5. Always write the hypotheses before the verification.',
  draw(B,i){const K=.11,O=[-5.6,-2.0,0],P=(x,y)=>[O[0]+2.6*(x-.9),O[1]+1.1*y,0];
   plot(B,[O[0],O[1],0],3.4,3.6,'x','y','');
   B.F(t=>P(t,t*t),1,2,{c:COL.teal,w:3});
   B.L([P(1,1),P(2,4)],{c:COL.gray,d:[6,5],w:2});
   const xi=1.5;B.L([P(xi-.5,xi*xi-1.5),P(xi+.5,xi*xi+1.5)],{c:COL.red,w:3});
   B.D(P(1,1),.13,{f:COL.ink});B.D(P(2,4),.13,{f:COL.ink});B.D(P(xi,2.25),.16,{f:COL.red});
   B.T([P(1,1)[0]-.55,P(1,1)[1]-.1,0],'a = 1',{sz:16});B.T([P(2,4)[0]+.4,P(2,4)[1]+.2,0],'b = 2',{sz:16});
   B.T([P(xi,2.25)[0]-.1,P(xi,2.25)[1]+.6,0],'ξ = 1.5',{b:1,sz:18,c:COL.red});
   B.T([-3.6,-3.4,0],'tangent at ξ ∥ chord AB',{sz:15,c:COL.gray});B.T([-3.6,-4.0,0],'f(x) = x² on [1, 2]',{sz:15,c:COL.gray});
   MT_lines(B,2.7,2.0,K,[['f′(ξ) = [f(b) − f(a)] / (b − a)',{b:1,sz:19,c:COL.ink}],['hypotheses: continuous on [1, 2],',{sz:15,c:COL.gray}],['differentiable on (1, 2)',{sz:15,c:COL.gray}],['[f(2) − f(1)] / (2 − 1) = (4 − 1)/1 = 3',{sz:16,c:COL.ink}],['f′(x) = 2x, so 2ξ = 3',{sz:16,c:COL.ink}],['⇒  ξ = 3/2, which lies in (1, 2) ✓',{b:1,sz:18,c:COL.red}],['use: |f(b) − f(a)| ≤ M(b − a) if |f′| ≤ M',{sz:14,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=1+u,m=2*x,p=P(x,x*x);b.D(p,.14,{f:COL.gold});b.L([[p[0]-1.2,p[1]-1.2*m*1.1/2.6,0],[p[0]+1.2,p[1]+1.2*m*1.1/2.6,0]],{c:COL.gold,w:2.4})});
  }},
 {tp:4,t:'Cauchy’s mean value theorem: two functions, one ξ',
  d:'Cauchy’s theorem applies Lagrange to two functions at once: with f and g continuous on [a, b] and differentiable on (a, b), and g′ never zero, some ξ satisfies [f(b) − f(a)]/[g(b) − g(a)] = f′(ξ)/g′(ξ). Draw the curve whose coordinates are (g(x), f(x)): the chord between the ends is parallel to the tangent at ξ. Taking g(x) = x brings back Lagrange.',
  draw(B,i){const K=.11,O=[-5.4,-1.9,0],P=(g,f)=>[O[0]+.56*(g-1),O[1]+1.0*(f-1),0];
   plot(B,[O[0],O[1],0],4.4,3.4,'g(x)','f(x)','');
   B.F(t=>P(t*t*t,t*t),1,2,{c:COL.teal,w:3});
   B.L([P(1,1),P(8,4)],{c:COL.gray,d:[6,5],w:2});
   const xi=14/9,g=xi*xi*xi,f=xi*xi,dx=3*xi*xi,dy=2*xi;
   B.L([P(g-.45*dx,f-.45*dy),P(g+.45*dx,f+.45*dy)],{c:COL.red,w:3});
   B.D(P(1,1),.13,{f:COL.ink});B.D(P(8,4),.13,{f:COL.ink});B.D(P(g,f),.16,{f:COL.red});
   B.T([P(1,1)[0]-.2,P(1,1)[1]-.5,0],'x = 1',{sz:15});B.T([P(8,4)[0],P(8,4)[1]+.5,0],'x = 2',{sz:15});
   B.T([P(g,f)[0]+.5,P(g,f)[1]-.4,0],'x = ξ',{b:1,sz:17,c:COL.red,a:'left'});
   B.T([-3.4,-3.1,0],'curve (g(x), f(x)) for x ∈ [1, 2]',{sz:15,c:COL.gray});B.T([-3.4,-3.7,0],'chord ∥ tangent at ξ',{sz:15,c:COL.gray});
   MT_lines(B,2.7,2.0,K,[['[f(b) − f(a)] / [g(b) − g(a)] = f′(ξ) / g′(ξ)',{b:1,sz:17,c:COL.ink}],['e.g. f = x², g = x³ on [1, 2]:',{sz:15,c:COL.gray}],['(4 − 1)/(8 − 1) = 2ξ / 3ξ²',{sz:17,c:COL.ink}],['3/7 = 2/(3ξ)',{sz:17,c:COL.ink}],['⇒  ξ = 14/9 ≈ 1.56 ∈ (1, 2) ✓',{b:1,sz:18,c:COL.red}],['needs g′(x) ≠ 0 on (a, b)',{sz:15,c:COL.gray}],['g(x) = x recovers Lagrange',{sz:15,c:COL.ink}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=1+u,g=x*x*x,f=x*x,dg=3*x*x,df=2*x,p=P(g,f);b.D(p,.14,{f:COL.gold});b.L([P(g-.45*dg,f-.45*df),P(g+.45*dg,f+.45*df)],{c:COL.gold,w:2.4})});
  }},
 {tp:5,t:'Indeterminate forms: only 0/0 and ∞/∞ are legal',
  d:'L’Hôpital’s rule may be applied only to the forms 0/0 and ∞/∞: then lim f/g = lim f′/g′ if the latter exists. Every other indeterminate form must first be converted algebraically. A product 0·∞ becomes a quotient by moving one factor into the denominator; ∞ − ∞ needs a common denominator or rationalisation; the powers 1^∞, 0⁰ and ∞⁰ all go through f^g = e^(g ln f), which leaves a 0·∞ product in the exponent.',
  draw(B,i){const K=.11,rows=[['0/0,  ∞/∞','already quotients','apply L’Hôpital ✓',COL.green],['0 · ∞','move one factor into the denominator','→ 0/0 or ∞/∞',COL.teal],['∞ − ∞','common denominator or rationalise','→ 0/0',COL.teal],['1^∞,  0⁰,  ∞⁰','write f^g = e^(g · ln f)','→ 0 · ∞ in the exponent',COL.teal]];
   rows.forEach((r,k)=>{const yr=1.7-k*1.5,y=MT_lv(-4.2,yr,K);MT_card(B,-4.2,y,2.9,1.2,COL.blue,.15);B.T([-4.2,y,0],r[0],{b:1,sz:19,c:COL.blue});
    const y2=MT_lv(.3,yr,K);MT_card(B,.3,y2,4.6,1.2,COL.teal,.1);B.T([.3,y2,0],r[1],{sz:15,c:COL.ink});
    const y3=MT_lv(4.6,yr,K);MT_card(B,4.6,y3,3.2,1.2,COL.teal,.15);B.T([4.6,y3,0],r[2],{b:1,sz:15,c:r[3]});
    B.A([-2.65,MT_lv(-2.65,yr,K),0],[-2.15,MT_lv(-2.15,yr,K),0],{c:COL.ink,w:2});B.A([2.7,MT_lv(2.7,yr,K),0],[2.95,MT_lv(2.95,yr,K),0],{c:COL.ink,w:2})});
   B.T([0,-4.2,0],'lim (1 + x)^(1/x) = e^(lim ln(1 + x)/x) = e¹  as x → 0',{sz:16,c:COL.ink});
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%4,yr=1.7-k*1.5;MT_card(b,-4.2,MT_lv(-4.2,yr,K),2.9,1.2,COL.gold,.3);MT_card(b,4.6,MT_lv(4.6,yr,K),3.2,1.2,COL.gold,.3)});
  }},
 {tp:5,t:'L’Hôpital’s rule worked: (1 − cos x)/x² as x → 0',
  d:'Substituting x = 0 gives 0/0, so L’Hôpital’s rule applies: differentiate the numerator and the denominator separately, never the quotient as a whole. The result sin x/2x is still 0/0, so apply the rule again: cos x/2 → 1/2. Stop as soon as the form becomes determinate and substitute. When the rule stalls, expand by series instead and read off the first surviving term.',
  draw(B,i){const K=.11,O=[-5.2,-1.3,0],P=(x,y)=>[O[0]+1.2*x,O[1]+4.2*(y-.2),0],f=x=>(1-cos(x))/(x*x);
   plot(B,[O[0]-.4,O[1]-.2,0],5.8,2.6,'x','','');
   B.F(x=>P(x,f(x)),-3.1,-.25,{c:COL.teal,w:3,seg:40});B.F(x=>P(x,f(x)),.25,3.1,{c:COL.teal,w:3,seg:40});
   B.L([[-5.4,P(0,.5)[1],0],[-.8,P(0,.5)[1],0]],{c:COL.gray,d:[6,5],w:1.6});
   B.C(P(0,.5),.13,{n:'z',c:COL.red,w:2.2});B.T([-1.0,P(0,.5)[1]+.35,0],'lim = 1/2',{b:1,sz:18,c:COL.red,a:'right'});
   B.T([-3.2,-2.6,0],'y = (1 − cos x)/x²,  a hole at x = 0',{sz:15,c:COL.gray});
   MT_lines(B,2.8,2.0,K,[['(1 − cos x)/x²  →  0/0',{sz:17,c:COL.ink}],['↓ differentiate top and bottom',{sz:14,c:COL.gray}],['sin x / 2x  →  still 0/0',{sz:17,c:COL.ink}],['↓ once more',{sz:14,c:COL.gray}],['cos x / 2  →  1/2  ✓  stop here',{b:1,sz:18,c:COL.red}],['never apply the quotient rule here',{b:1,sz:15,c:COL.red}],['series check: 1 − cos x ≈ x²/2 ⇒ 1/2',{sz:14,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=u<.5?3.1*(1-2*u):3.1*(2*u-1);b.D(P(x,f(x)),.14,{f:COL.gold})});
  }},
 {tp:6,t:'Tangent and normal of an algebraic curve at a point',
  d:'At a point of a curve the tangent has slope m = y′(x₁), and the normal, being perpendicular, has slope −1/m (if m = 0 the normal is vertical). Write both with the point-slope form y − y₁ = m(x − x₁). For y = x² at (1, 1): y′ = 2x gives m = 2, so the tangent is y = 2x − 1 and the normal is y = −½x + 3/2. Check that the two slopes multiply to −1.',
  draw(B,i){const K=.11,O=[-4.6,-1.9,0],P=(x,y)=>[O[0]+1.7*x,O[1]+1.0*y,0];
   plot(B,[O[0]-.2,O[1]-.1,0],4.6,4.0,'x','y','');
   B.F(t=>P(t,t*t),-.1,2.0,{c:COL.teal,w:3});
   B.L([P(.25,-.5),P(1.85,2.7)],{c:COL.red,w:3});B.L([P(.2,1.4),P(1.9,.55)],{c:COL.blue,w:3});
   const p0=P(1,1),d1=v3.norm([1.7,2.0,0]),d2=v3.norm([1.7,-.5,0]),m1=v3.add(p0,v3.mul(d1,.3)),m3=v3.add(p0,v3.mul(d2,.3));
   B.L([m1,v3.add(m1,v3.mul(d2,.3)),m3],{c:COL.ink,w:1.4});B.D(p0,.15,{f:COL.red});
   B.T([P(1.85,2.7)[0]+.2,P(1.85,2.7)[1],0],'tangent',{b:1,sz:17,c:COL.red,a:'left'});B.T([P(1.9,.55)[0]+.2,P(1.9,.55)[1]-.1,0],'normal',{b:1,sz:17,c:COL.blue,a:'left'});
   B.T([p0[0]-.1,p0[1]+.5,0],'(1, 1)',{sz:15,c:COL.gray});B.T([-2.3,-3.2,0],'y = x² at the point (1, 1)',{sz:15,c:COL.gray});
   MT_lines(B,3.0,2.0,K,[['y′ = 2x  ⇒  slope m = 2 at (1, 1)',{sz:16,c:COL.ink}],['tangent:  y − 1 = 2(x − 1)',{sz:16,c:COL.ink}],['⇒  y = 2x − 1',{b:1,sz:17,c:COL.red}],['normal slope = −1/m = −½',{sz:16,c:COL.ink}],['y − 1 = −½(x − 1)  ⇒  y = −½x + 3/2',{sz:15,c:COL.ink}],['m = 0: tangent horizontal, normal vertical',{sz:14,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%5)/5,x=-.1+2.1*u,p=P(x,x*x),m=2*x;b.D(p,.13,{f:COL.gold});b.L([[p[0]-.9,p[1]-.9*m/1.7,0],[p[0]+.9,p[1]+.9*m/1.7,0]],{c:COL.gold,w:2});if(abs(m)>.15)b.L([[p[0]-.8,p[1]+.8*1.7/m,0],[p[0]+.8,p[1]-.8*1.7/m,0]],{c:COL.blue,w:1.4,d:[4,4]})});
  }},
 {tp:6,t:'Polar curves: the tangent angle from tan φ = r dθ/dr',
  d:'For a curve r = r(θ), let φ be the angle between the radius vector and the tangent at a point. Then tan φ = r dθ/dr, with dθ/dr = 1/(dr/dθ). The angle ψ that the tangent makes with the initial line is ψ = θ + φ. For the cardioid r = a(1 + cos θ) at θ = π/2, dr/dθ = −a, so tan φ = −1 and φ = 3π/4.',
  draw(B,i){const K=.11,C=[-3.3,-.1,0],S=1.35,pt=th=>[C[0]+S*(1+cos(th))*cos(th),C[1]+S*(1+cos(th))*sin(th),0];
   B.L([[C[0]-.2,C[1],0],[C[0]+2.6,C[1],0]],{c:COL.gray,w:1.4});B.T([C[0]+2.5,C[1]+.3,0],'θ = 0',{sz:14,c:COL.gray});
   B.F(pt,0,2*PI,{c:COL.teal,w:3,seg:80});
   const th=PI/2,P0=pt(th);
   B.L([C,P0],{c:COL.blue,w:2.4});B.L([[P0[0]-.9,P0[1]-.9,0],[P0[0]+.9,P0[1]+.9,0]],{c:COL.red,w:3});
   arc(B,P0,.75,PI/2,5*PI/4,{c:COL.red,w:1.8});B.T([P0[0]-.95,P0[1]+.4,0],'φ',{b:1,sz:20,c:COL.red});
   arc(B,C,.7,0,PI/2,{c:COL.blue,w:1.6});B.T([C[0]+.5,C[1]+.85,0],'θ',{sz:16,c:COL.blue});
   B.T([(C[0]+P0[0])/2+.25,(C[1]+P0[1])/2,0],'r',{b:1,sz:17,c:COL.blue});B.D(P0,.15,{f:COL.red});
   B.T([-3.3,-2.7,0],'cardioid  r = a(1 + cos θ),  point at θ = π/2',{sz:15,c:COL.gray});
   MT_lines(B,2.9,2.1,K,[['tan φ = r dθ/dr = r / (dr/dθ)',{b:1,sz:18,c:COL.ink}],['r = a(1 + cos θ)  ⇒  dr/dθ = −a sin θ',{sz:15,c:COL.ink}],['at θ = π/2:  r = a,  dr/dθ = −a',{sz:15,c:COL.ink}],['tan φ = a/(−a) = −1  ⇒  φ = 3π/4',{b:1,sz:16,c:COL.red}],['ψ = θ + φ = 5π/4  ⇒  tangent slope tan ψ = 1',{sz:15,c:COL.ink}],['normal at the point: ψ + π/2',{sz:14,c:COL.gray}]]);
   B.dyn((t,b)=>{const th=(t%6)/6*2*PI,p=pt(th),r=1+cos(th),dr=-sin(th),er=[cos(th),sin(th),0],et=[-sin(th),cos(th),0],d=v3.norm(v3.add(v3.mul(er,dr*S),v3.mul(et,r*S)));
    b.L([C,p],{c:COL.gold,w:2});b.D(p,.14,{f:COL.gold});b.L([v3.add(p,v3.mul(d,-1)),v3.add(p,v3.mul(d,1))],{c:COL.red,w:2.6})});
  }},
 {tp:7,t:'Curvature κ = |y″| / (1 + y′²)^(3/2) and the two anchors',
  d:'Curvature measures how fast the tangent turns per unit arc length: κ = |y″|/(1 + y′²)^(3/2), and the radius of curvature is ρ = 1/κ. Two anchors check every answer: a straight line has κ = 0 (ρ = ∞) and a circle of radius R has κ = 1/R. On y = sin x the peak fits a unit circle (y′ = 0, y″ = −1, so κ = 1), while at the inflection point y″ = 0 and the curve is locally straight.',
  draw(B,i){const K=.11,O=[-5.6,-.4,0],P=(x,y)=>[O[0]+.95*x,O[1]+1.3*y,0];
   plot(B,[O[0]-.2,O[1]-1.5,0],6.0,3.0,'x','y','');
   B.F(x=>P(x,sin(x)),0,2*PI,{c:COL.teal,w:3,seg:60});
   B.C(P(PI/2,0),1.3,{n:'z',c:COL.red,w:2.2});B.L([P(PI-.8,.8),P(PI+.8,-.8)],{c:COL.blue,w:3});
   B.D(P(PI/2,1),.15,{f:COL.red});B.D(P(PI,0),.15,{f:COL.blue});
   B.T([P(PI/2,0)[0]+.2,P(PI/2,0)[1]-.1,0],'ρ = 1',{sz:16,c:COL.red,a:'left'});B.T([P(PI/2,1)[0],P(PI/2,1)[1]+.4,0],'κ = 1',{b:1,sz:17,c:COL.red});
   B.T([P(PI,0)[0]+.3,P(PI,0)[1]-.2,0],'κ = 0, ρ = ∞',{b:1,sz:15,c:COL.blue,a:'left'});
   B.T([-2.6,-3.4,0],'y = sin x: circle of curvature at the peak, straight at the inflection',{sz:14,c:COL.gray});
   MT_lines(B,3.1,2.1,K,[['κ = |y″| / (1 + y′²)^(3/2),   ρ = 1/κ',{b:1,sz:16,c:COL.ink}],['peak (π/2, 1): y′ = 0, y″ = −1 ⇒ κ = 1',{sz:15,c:COL.red}],['inflection (π, 0): y″ = 0 ⇒ κ = 0',{sz:15,c:COL.blue}],['anchors: line κ = 0, circle κ = 1/R',{sz:14,c:COL.gray}],['parametric: κ = |x′y″ − y′x″| / (x′² + y′²)^(3/2)',{sz:14,c:COL.ink}],['polar: κ = (r² + 2r′² − rr″) / (r² + r′²)^(3/2)',{sz:14,c:COL.ink}]]);
   B.dyn((t,b)=>{const u=(t%6)/6,x=u*2*PI,p=P(x,sin(x)),k=abs(-sin(x))/pow(1+cos(x)*cos(x),1.5),rho=1.1/Math.max(k,.36);
    const tg=v3.norm([.95,1.3*cos(x),0]),n=v3.norm([-tg[1],tg[0],0]),c=sin(x)>0?[p[0]+n[0]*rho,p[1]+n[1]*rho,0]:[p[0]-n[0]*rho,p[1]-n[1]*rho,0];
    if(rho<=2.2){b.C(c,rho,{n:'z',c:COL.gold,w:1.8});b.L([c,p],{c:COL.gray,d:[4,4],w:1.2})}else b.L([v3.add(p,v3.mul(tg,-1.6)),v3.add(p,v3.mul(tg,1.6))],{c:COL.gold,w:3});b.D(p,.14,{f:COL.gold})});
  }},
 {tp:7,t:'Curvature of parametric and polar curves: the ellipse',
  d:'For a parametric curve x = x(t), y = y(t) use κ = |x′y″ − y′x″|/(x′² + y′²)^(3/2); for a polar curve r(θ) use κ = (r² + 2r′² − rr″)/(r² + r′²)^(3/2). On the ellipse x = 3cos t, y = 2 sin t the numerator is 6 and κ = 6/(9 sin²t + 4 cos²t)^(3/2): 3/4 at the ends of the major axis, where the curve bends most, and 2/9 at the ends of the minor axis. The osculating circles make this visible.',
  draw(B,i){const K=.11,C=[-3.2,.2,0],S=.6,pt=t=>[C[0]+S*3*cos(t),C[1]+S*2*sin(t),0];
   B.F(pt,0,2*PI,{c:COL.teal,w:3,seg:72});
   B.L([[C[0]-2.1,C[1],0],[C[0]+2.1,C[1],0]],{c:COL.gray,w:1,d:[4,4]});B.L([[C[0],C[1]-1.5,0],[C[0],C[1]+1.5,0]],{c:COL.gray,w:1,d:[4,4]});
   B.C(pt(0),S*4/3,{n:'z',c:COL.red,w:2});B.C(pt(PI/2),S*9/2,{n:'z',c:COL.blue,w:2});
   B.D(pt(0),.14,{f:COL.red});B.D(pt(PI/2),.14,{f:COL.blue});
   B.T([pt(0)[0]+.35,pt(0)[1]-.5,0],'κ = 3/4',{b:1,sz:17,c:COL.red,a:'left'});B.T([pt(PI/2)[0]-.3,pt(PI/2)[1]+.4,0],'κ = 2/9',{b:1,sz:17,c:COL.blue,a:'right'});
   B.T([-.9,-3.6,0],'x = 3cos t,  y = 2 sin t',{sz:15,c:COL.gray,a:'left'});
   MT_lines(B,2.9,2.4,K,[['parametric:  κ = |x′y″ − y′x″| / (x′² + y′²)^(3/2)',{b:1,sz:15,c:COL.ink}],['x′ = −3 sin t,  y′ = 2 cos t',{sz:15,c:COL.ink}],['x″ = −3 cos t,  y″ = −2 sin t',{sz:15,c:COL.ink}],['x′y″ − y′x″ = 6 sin²t + 6 cos²t = 6',{sz:15,c:COL.ink}],['x′² + y′² = 9 sin²t + 4 cos²t',{sz:15,c:COL.ink}],['t = 0:  κ = 6/8 = 3/4  (major axis)',{b:1,sz:15,c:COL.red}],['t = π/2:  κ = 6/27 = 2/9  (minor axis)',{b:1,sz:15,c:COL.blue}],['polar:  κ = (r² + 2r′² − rr″) / (r² + r′²)^(3/2)',{sz:14,c:COL.gray}]]);
   B.dyn((t,b)=>{const tt=(t%7)/7*2*PI,p=pt(tt),c=[C[0]+S*5/3*pow(cos(tt),3),C[1]-S*5/2*pow(sin(tt),3),0],rho=S*6/pow(9*sin(tt)*sin(tt)+4*cos(tt)*cos(tt),1.5);
    b.C(c,rho,{n:'z',c:COL.gold,w:1.8});b.L([c,p],{c:COL.gray,d:[4,4],w:1.2});b.D(p,.14,{f:COL.gold})});
  }}
];

/* ================= Unit 3: Differential Calculus — several variables ================= */
PACK['math:2']=[
 {tp:0,t:'Partial derivatives: freeze the other variable',
  d:'To find fₓ, treat y as a constant and differentiate with respect to x only; for f_y, freeze x. Higher partials come from repeating this: fₓᵧ means differentiate fₓ with respect to y. For f = x³ + y³ + 3xy we get fₓ = 3x² + 3y and f_y = 3y² + 3x, and both mixed partials equal 3. Young’s theorem: the mixed partials are equal whenever they are continuous.',
  draw(B,i){const K=.29;
   const y1=MT_lv(-2.6,1.9,K);MT_card(B,-2.6,y1,4.2,1.0,COL.gold,.22);B.T([-2.6,y1,0],'f = x³ + y³ + 3xy',{b:1,sz:20});
   [['fₓ = 3x² + 3y',-4.4],['f_y = 3y² + 3x',-.8]].forEach(c=>{const y=MT_lv(c[1],.8,K);MT_card(B,c[1],y,3.2,1.0,COL.teal,.18);B.T([c[1],y,0],c[0],{b:1,sz:19,c:COL.teal});B.A([-2.6,y1-.55,0],[c[1],y+.55,0],{c:COL.ink,w:2})});
   [['fₓₓ = 6x',-5.6],['fₓᵧ = 3',-3.5],['f_yₓ = 3',-1.4],['f_yy = 6y',.7]].forEach((c,k)=>{const y=MT_lv(c[1],-.5,K),from=k<2?-4.4:-.8,fy=MT_lv(from,.8,K);MT_card(B,c[1],y,2.0,.9,k===1||k===2?COL.red:COL.teal,.18);B.T([c[1],y,0],c[0],{b:1,sz:17,c:k===1||k===2?COL.red:COL.teal});B.A([from,fy-.55,0],[c[1],y+.5,0],{c:COL.ink,w:1.8})});
   B.T([-2.6,MT_lv(-2.6,-1.7,K),0],'fₓᵧ = f_yₓ = 3',{b:1,sz:21,c:COL.red});
   B.T([-2.6,MT_lv(-2.6,-2.35,K),0],'Young’s theorem: continuous mixed partials are equal',{sz:15,c:COL.gray});
   MT_card(B,4.1,-.2,4.8,4.6,COL.teal,.1);
   MT_lines(B,2.0,1.6,K,[['how to differentiate partially',{b:1,sz:17,c:COL.ink,a:'left'}],['freeze y:  x³ → 3x²,  y³ → 0,  3xy → 3y',{sz:14,c:COL.ink,a:'left'}],['⇒  fₓ = 3x² + 3y',{b:1,sz:16,c:COL.teal,a:'left'}],['freeze x:  x³ → 0,  y³ → 3y²,  3xy → 3x',{sz:14,c:COL.ink,a:'left'}],['⇒  f_y = 3y² + 3x',{b:1,sz:16,c:COL.teal,a:'left'}],['then differentiate once more:',{sz:14,c:COL.gray,a:'left'}],['fₓᵧ = ∂/∂y (3x² + 3y) = 3',{sz:14,c:COL.ink,a:'left'}],['f_yₓ = ∂/∂x (3y² + 3x) = 3',{sz:14,c:COL.ink,a:'left'}]],.55);
   B.dyn((t,b)=>{const k=Math.floor(t/2.2)%2,x1=k?-.8:-4.4,x2=k?-1.4:-3.5;[[x2,MT_lv(x2,-.5,K)],[x1,MT_lv(x1,.8,K)],[-2.6,y1]].forEach(p=>b.D([p[0],p[1],0],.13,{f:COL.gold}))});
  }},
 {tp:1,t:'Euler’s theorem: x fₓ + y f_y = n f for homogeneous f',
  d:'A function is homogeneous of degree n when f(tx, ty) = tⁿ f(x, y): every term has the same total degree, found just by looking. Euler’s theorem then gives a one-line identity: x fₓ + y f_y = n f, where the degree n is the multiplier. Check the degree first, because it is the number that appears in the answer. For f = x³ − 3xy² (degree 3) we get x fₓ + y f_y = 3f.',
  draw(B,i){const K=.29,C=[-3.4,-.6,0],ang=.7;
   B.L([[C[0]-2.7,C[1],0],[C[0]+2.7,C[1],0]],{c:COL.gray,w:1.2});B.L([[C[0],C[1]-2.4,0],[C[0],C[1]+2.4,0]],{c:COL.gray,w:1.2});
   [1.1,1.8,2.5].forEach((r,k)=>B.C([C[0],C[1],0],r,{c:k===2?COL.red:COL.teal,w:k===2?2.6:1.6}));
   B.T([C[0]+2.9,C[1]-.2,0],'x',{sz:15,c:COL.gray});B.T([C[0]-.2,C[1]+2.6,0],'y',{sz:15,c:COL.gray});
   const P=[C[0]+1.1*cos(ang),C[1]+1.1*sin(ang),0],Q=[C[0]+2.5*cos(ang),C[1]+2.5*sin(ang),0];
   B.L([[C[0],C[1],0],[C[0]+2.9*cos(ang),C[1]+2.9*sin(ang),0]],{c:COL.gray,d:[5,4],w:1.4});B.A(C,P,{c:COL.teal,w:2.6});B.A(P,Q,{c:COL.red,w:2.6});
   B.D(P,.14,{f:COL.teal});B.D(Q,.15,{f:COL.red});
   B.T([P[0]-.5,P[1]-.45,0],'P = (x, y)',{b:1,sz:16,c:COL.teal});B.T([Q[0]+.5,Q[1]+.1,0],'tP = (tx, ty)',{b:1,sz:16,c:COL.red,a:'left'});
   B.T([C[0],MT_lv(C[0],-3.4,K),0],'f(tx, ty) = tⁿ f(x, y)',{b:1,sz:19,c:COL.ink});
   MT_lines(B,3.4,2.1,K,[['x fₓ + y f_y = n f',{b:1,sz:23,c:COL.red}],['n = degree of homogeneity',{sz:15,c:COL.gray}],['test:  f(tx, ty) = tⁿ f(x, y)',{sz:16,c:COL.ink}],['e.g.  f = x³ − 3xy²  (degree 3):',{sz:15,c:COL.ink}],['fₓ = 3x² − 3y²,   f_y = −6xy',{sz:15,c:COL.ink}],['x fₓ + y f_y = 3x³ − 3xy² − 6xy²',{sz:15,c:COL.ink}],['= 3(x³ − 3xy²) = 3 f  ✓',{b:1,sz:16,c:COL.teal}],['proof: differentiate f(tx, ty) = tⁿ f in t,',{sz:13,c:COL.gray}],['then set t = 1',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,tt=1+1.5*(.5-.5*cos(u*2*PI)),R=[C[0]+1.1*tt*cos(ang),C[1]+1.1*tt*sin(ang),0];b.A(C,R,{c:COL.gold,w:3});b.D(R,.15,{f:COL.gold})});
  }},
 {tp:1,t:'Second-order Euler: x² fₓₓ + 2xy fₓᵧ + y² f_yy = n(n−1) f',
  d:'Apply Euler’s theorem to fₓ and to f_y, which are homogeneous of degree n − 1: x fₓₓ + y f_yₓ = (n−1) fₓ and x fₓᵧ + y f_yy = (n−1) f_y. Multiply the first by x and the second by y and add: the right side becomes (n−1)(x fₓ + y f_y) = (n−1) n f. This second-order identity is what most long exam questions ask for; for degree 0 both left sides vanish.',
  draw(B,i){const K=.29;
   MT_lines(B,-2.9,2.0,K,[['Euler on fₓ (degree n − 1):',{sz:14,c:COL.gray}],['x fₓₓ + y f_yₓ = (n − 1) fₓ',{sz:16,c:COL.ink}],['Euler on f_y (degree n − 1):',{sz:14,c:COL.gray}],['x fₓᵧ + y f_yy = (n − 1) f_y',{sz:16,c:COL.ink}],['multiply by x and by y, then add:',{sz:14,c:COL.gray}],['x² fₓₓ + 2xy fₓᵧ + y² f_yy',{b:1,sz:17,c:COL.ink}],['= (n − 1)(x fₓ + y f_y) = n(n − 1) f',{b:1,sz:18,c:COL.red}],['degree 0:  both left sides are 0',{sz:14,c:COL.teal}]]);
   MT_card(B,4.0,-.3,4.6,4.8,COL.teal,.1);
   MT_lines(B,2.0,1.6,K,[['check with f = x³ − 3xy²,  n = 3',{b:1,sz:15,c:COL.ink,a:'left'}],['fₓₓ = 6x,  fₓᵧ = −6y,  f_yy = −6x',{sz:14,c:COL.ink,a:'left'}],['x²(6x) + 2xy(−6y) + y²(−6x)',{sz:14,c:COL.ink,a:'left'}],['= 6x³ − 18xy² = 6(x³ − 3xy²)',{sz:14,c:COL.ink,a:'left'}],['= 6 f = n(n − 1) f  ✓',{b:1,sz:15,c:COL.teal,a:'left'}],['m variables:  Σ xᵢ fᵢ = n f',{sz:14,c:COL.gray,a:'left'}],['and  Σ xᵢxⱼ fᵢⱼ = n(n − 1) f',{sz:14,c:COL.gray,a:'left'}],['u = f(y/x):  x uₓ + y u_y = 0',{sz:14,c:COL.ink,a:'left'}],['x² uₓₓ + 2xy uₓᵧ + y² u_yy = 0',{sz:14,c:COL.ink,a:'left'}]],.55);
   B.dyn((t,b)=>{const k=Math.floor(t/2)%2;MT_card(b,-2.9,MT_lv(-2.9,2.0-(k?3:1)*.6,K),6.4,.5,COL.gold,.3);MT_card(b,4.0,MT_lv(4.0,1.6-(k?2:1)*.55,K),4.2,.45,COL.gold,.3)});
  }},
 {tp:2,t:'Limits in two variables: every path must give the same value',
  d:'A limit as (x, y) → (0, 0) exists only when every approach path gives the same value. To disprove a limit, one bad path is enough: along y = mx the function xy/(x² + y²) equals m/(1 + m²), which still depends on m, so the limit does not exist. Curved paths such as y = kx², or polar coordinates, catch what straight lines miss. The surface shows different paths landing at different heights.',
  draw(B,i){const K=.29,fn=(x,z)=>{const d=x*x+z*z;return d<1e-9?0:2*x*z/d};
   B.W(fn,[-2.6,2.6],[-2.6,2.6],15,{c:COL.teal,w:1.1});
   B.F(u=>[u,fn(u,u),u],-2.6,2.6,{c:COL.red,w:3});B.F(u=>[u,fn(u,2*u),2*u],-1.3,1.3,{c:COL.gold,w:3});B.F(u=>[u,0,0],-2.6,2.6,{c:COL.blue,w:3});
   B.T([2.8,fn(2.6,2.6),2.6],'y = x:  limit ½',{b:1,sz:15,c:COL.red,a:'left'});B.T([1.5,fn(1.3,2.6)+.4,2.9],'y = 2x:  ⅖',{b:1,sz:15,c:COL.gold,a:'left'});B.T([2.8,.2,0],'y = 0:  0',{b:1,sz:15,c:COL.blue,a:'left'});
   B.D([0,0,0],.14,{f:COL.ink});
   B.T([-4.3,-3.7,0],'z = 2xy/(x² + y²): the height',{sz:15,c:COL.gray});B.T([-4.3,-4.3,0],'depends on the direction of approach',{sz:15,c:COL.gray});
   MT_lines(B,3.8,-1.6,K,[['along y = mx:  mx² / (x² + m²x²)',{sz:15,c:COL.ink}],['= m / (1 + m²),  still depends on m',{b:1,sz:16,c:COL.red}],['⇒ the limit does not exist',{b:1,sz:17,c:COL.red}],['one bad path disproves a limit',{sz:14,c:COL.gray}],['to prove one: polar form or squeeze',{sz:14,c:COL.gray}],['sin(x² + y²)/(x² + y²) → 1',{sz:14,c:COL.teal}]]);
   B.dyn((t,b)=>{const u=(t%5)/5,a=u*2*PI,r=2.6*(1-u),x=r*cos(a),z=r*sin(a);b.D([x,fn(x,z),z],.15,{f:COL.gold});b.L([[0,0,0],[x,fn(x,z),z]],{c:COL.gold,d:[3,4],w:1.2})});
  }},
 {tp:2,t:'Continuity and differentiability: one-way implications',
  d:'For a function of two variables the implications run one way only: differentiable implies continuous, and continuous implies the limit exists, but nothing can be reversed. Both partial derivatives can exist at a point where the function is not even continuous, so their existence does not prove differentiability. The practical sufficient condition: fₓ and f_y exist near the point and are continuous there.',
  draw(B,i){const K=.29,ch=[['differentiable',COL.red,-3.7],['continuous',COL.teal,0],['limit exists',COL.blue,3.7]];
   ch.forEach(c=>{const y=MT_lv(c[2],1.7,K);MT_card(B,c[2],y,2.9,1.2,c[1],.2);B.T([c[2],y,0],c[0],{b:1,sz:19,c:c[1]})});
   B.A([-2.15,MT_lv(-2.15,1.7,K),0],[-1.55,MT_lv(-1.55,1.7,K),0],{c:COL.green,w:2.6});B.A([1.55,MT_lv(1.55,1.7,K),0],[2.15,MT_lv(2.15,1.7,K),0],{c:COL.green,w:2.6});
   B.A([1.9,MT_lv(1.9,.9,K),0],[-1.9,MT_lv(-1.9,.9,K),0],{c:COL.red,d:[6,5],w:1.8});
   B.T([0,MT_lv(0,.35,K),0],'✗  the reverse implications fail',{b:1,sz:17,c:COL.red});
   MT_card(B,-3.4,-1.9,6.0,2.4,COL.teal,.1);MT_lines(B,-6.1,-.8,K,[['partials exist ⇏ differentiable',{b:1,sz:16,c:COL.ink,a:'left'}],['f = xy/(x² + y²),  f(0, 0) = 0:',{sz:13,c:COL.ink,a:'left'}],['fₓ(0,0) = f_y(0,0) = 0',{sz:13,c:COL.ink,a:'left'}],['yet f is discontinuous at (0, 0)',{sz:13,c:COL.red,a:'left'}],['⇒ not differentiable',{sz:13,c:COL.red,a:'left'}]],.5);
   MT_card(B,3.4,-1.9,6.0,2.4,COL.teal,.1);MT_lines(B,.7,-.8,K,[['continuous ⇏ partials exist',{b:1,sz:16,c:COL.ink,a:'left'}],['cone z = √(x² + y²): continuous at the origin',{sz:14,c:COL.ink,a:'left'}],['but fₓ(0,0) and f_y(0,0) do not exist (sharp edge)',{sz:13,c:COL.red,a:'left'}]],.55);
   B.T([0,-3.5,0],'sufficient: fₓ, f_y continuous near the point ⇒ differentiable',{b:1,sz:16,c:COL.green});
   B.dyn((t,b)=>{const u=(t%3)/3,x=-3.7+7.4*u,y=MT_lv(x,1.7,K);b.D([x,y,0],.15,{f:COL.gold});if(u>.6)b.T([0,MT_lv(0,.35,K),0],'✗  the reverse implications fail',{b:1,sz:17,c:COL.gold})});
  }},
 {tp:3,t:'Taylor’s theorem in two variables: layer by layer',
  d:'Taylor’s theorem expands f about a point (a, b) along a step (h, k): f(a+h, b+k) = f + (h fₓ + k f_y) + ½!(h² fₓₓ + 2hk fₓᵧ + k² f_yy) + …, with every derivative evaluated at (a, b). The layers are Pascal-like: two terms of order 1, three of order 2, four of order 3, each divided by the order factorial. The compact operator form writes the nth layer as [h ∂/∂x + k ∂/∂y]ⁿ f/n!.',
  draw(B,i){const K=.29,A=[-5.3,-2.3,0],Bp=[-2.6,-.8,0];
   B.L([[-5.8,-2.9,0],[-1.9,-2.9,0]],{c:COL.gray,w:1});B.L([[-5.3,-3.3,0],[-5.3,.4,0]],{c:COL.gray,w:1});
   B.A(A,Bp,{c:COL.red,w:3});B.D(A,.14,{f:COL.teal});B.D(Bp,.14,{f:COL.red});
   B.T([A[0]-.3,A[1]-.45,0],'(a, b)',{b:1,sz:16,c:COL.teal});B.T([Bp[0]+.6,Bp[1]-.1,0],'(a + h, b + k)',{b:1,sz:16,c:COL.red,a:'left'});
   B.T([(A[0]+Bp[0])/2-.6,(A[1]+Bp[1])/2+.1,0],'step (h, k)',{sz:15,c:COL.gray,a:'right'});
   B.T([-3.7,-3.8,0],'all derivatives are taken at (a, b)',{sz:15,c:COL.gray});
   MT_lines(B,3.0,2.2,K,[['f(a + h, b + k) = f(a, b)',{b:1,sz:17,c:COL.ink}],['+ (h fₓ + k f_y)',{sz:16,c:COL.teal}],['+ ½! (h² fₓₓ + 2hk fₓᵧ + k² f_yy)',{sz:15,c:COL.gold}],['+ 1/3! (h³ fₓₓₓ + 3h²k fₓₓᵧ + 3hk² fₓᵧᵧ + k³ f_yyy)',{sz:13,c:COL.pink}],['+ …  up to Rₙ',{sz:15,c:COL.gray}],['nth layer:  [h ∂/∂x + k ∂/∂y]ⁿ f(a, b) / n!',{sz:14,c:COL.ink}],['keep the 2 in 2hk fₓᵧ: two mixed orderings',{sz:13,c:COL.red}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%4,u=(t%1.6)/1.6;MT_card(b,3.0,MT_lv(3.0,2.2-(k+1)*.6,K),6.6,.5,COL.gold,.3);b.D(v3.lerp(A,Bp,k/3+u/3),.13,{f:COL.gold})});
  }},
 {tp:3,t:'Remainder forms: the tail sits at an intermediate point',
  d:'Truncating the expansion after the nth layer leaves a remainder Rₙ. In Lagrange’s form the whole tail is absorbed into one derivative of order n + 1 taken at an unknown intermediate point on the segment from (a, b) to (a + h, b + k): Rₙ = [h ∂/∂x + k ∂/∂y]ⁿ⁺¹ f(a + θh, b + θk)/(n + 1)! with 0 < θ < 1. Cauchy’s form uses a weighted average along the segment instead. Maclaurin’s form is the special case a = b = 0.',
  draw(B,i){const K=.29,A=[-5.2,-2.0,0],Bp=[-1.4,1.4,0];
   B.L([[A[0]-.5,A[1]-.4,0],[Bp[0]+.9,Bp[1]+.3,0]],{c:COL.gray,w:1.4});
   B.L([A,Bp],{c:COL.teal,w:3});B.D(A,.14,{f:COL.teal});B.D(Bp,.14,{f:COL.teal});
   B.T([A[0]-.2,A[1]-.5,0],'(a, b)',{b:1,sz:16,c:COL.teal});B.T([Bp[0]+.5,Bp[1]+.4,0],'(a + h, b + k)',{b:1,sz:16,c:COL.teal,a:'left'});
   B.T([-3.9,-3.0,0],'the remainder is evaluated somewhere on the segment',{sz:15,c:COL.gray});
   MT_card(B,3.3,-.3,5.6,5.4,COL.teal,.1);
   MT_lines(B,.9,1.2,K,[['Lagrange’s form (two variables):',{b:1,sz:15,c:COL.ink,a:'left'}],['Rₙ = 1/(n+1)!  [h ∂/∂x + k ∂/∂y]ⁿ⁺¹ f',{sz:14,c:COL.ink,a:'left'}],['evaluated at (a + θh, b + θk),  0 < θ < 1',{sz:14,c:COL.red,a:'left'}],['Cauchy’s form: weight (1 − t)ⁿ along the segment',{sz:13,c:COL.ink,a:'left'}],['one variable, Lagrange:  f⁽ⁿ⁺¹⁾(ξ) hⁿ⁺¹ / (n + 1)!',{sz:13,c:COL.gray,a:'left'}],['one variable, Cauchy:  f⁽ⁿ⁺¹⁾(a + θh) (1 − θ)ⁿ hⁿ⁺¹ / n!',{sz:13,c:COL.gray,a:'left'}],['Maclaurin:  a = b = 0,  h = x,  k = y',{b:1,sz:14,c:COL.teal,a:'left'}]],.6);
   B.dyn((t,b)=>{const u=(t%4)/4,th=.5-.5*cos(u*2*PI);b.D(v3.lerp(A,Bp,th),.17,{f:COL.red});b.L([A,v3.lerp(A,Bp,th)],{c:COL.red,d:[4,4],w:1.4})});
  }},
 {tp:4,t:'Maclaurin’s theorem in two variables: expand eˣ sin y',
  d:'Maclaurin’s theorem is Taylor’s theorem with the centre at the origin: put a = b = 0 and replace h, k by x, y. For f = eˣ sin y the only non-zero derivatives at (0, 0) are f_y = 1, fₓᵧ = 1, fₓₓᵧ = 1 and f_yyy = −1, so the expansion to third order is y + xy + ½x²y − y³/6 + … The same answer comes from multiplying the series of eˣ and sin y and keeping the terms of total degree at most 3.',
  draw(B,i){const K=.29,f=(x,z)=>Math.max(-2.4,Math.min(2.4,.55*exp(x+4)*sin(z+1.2)));
   B.W(f,[-5.7,-2.3],[-3.6,1.2],14,{c:COL.teal,w:1.1});B.D([-4,0,-1.2],.15,{f:COL.red});
   B.T([-4.0,-4.2,0],'z = eˣ sin y near the origin',{sz:15,c:COL.gray});
   MT_lines(B,2.6,2.2,K,[['eˣ sin y = y + xy + ½x²y − y³/6 + …',{b:1,sz:17,c:COL.red}],['(0, 0):  f = 0,  fₓ = 0,  f_y = 1',{sz:15,c:COL.ink}],['fₓₓ = 0,  fₓᵧ = 1,  f_yy = 0',{sz:15,c:COL.ink}],['fₓₓₓ = 0,  fₓₓᵧ = 1,  fₓᵧᵧ = 0,  f_yyy = −1',{sz:14,c:COL.ink}],['first layer:  x·0 + y·1 = y',{sz:14,c:COL.teal}],['second layer:  ½ (0 + 2xy + 0) = xy',{sz:14,c:COL.teal}],['third layer:  1/6 (0 + 3x²y + 0 − y³)',{sz:14,c:COL.teal}]]);
   MT_card(B,3.6,-3.0,5.8,1.6,COL.gold,.12);
   MT_lines(B,1.0,-2.5,K,[['shortcut: multiply the one-variable series',{b:1,sz:15,c:COL.ink,a:'left'}],['(1 + x + x²/2 + …)(y − y³/6 + …)  = same terms ✓',{sz:14,c:COL.ink,a:'left'}]],.5);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3;MT_card(b,2.6,MT_lv(2.6,2.2-(k+4)*.6,K),7.0,.5,COL.gold,.25)});
  }},
 {tp:5,t:'Maxima and minima: the rt − s² test on x³ + y³ − 3xy',
  d:'Stationary points satisfy fₓ = 0 and f_y = 0. Then with r = fₓₓ, s = fₓᵧ and t = f_yy at the point, the sign of rt − s² decides: positive with r > 0 a minimum, positive with r < 0 a maximum, negative a saddle point, zero no conclusion. For f = x³ + y³ − 3xy the stationary points are (0, 0) and (1, 1): the first is a saddle (rt − s² = −9), the second a minimum with f = −1.',
  draw(B,i){const K=.29,f=(x,z)=>{const v=.9*(x*x*x+z*z*z-3*x*z);return Math.max(-2.3,Math.min(2.3,v))};
   B.W(f,[-1.6,1.8],[-1.6,1.8],18,{c:COL.teal,w:1.1});
   B.D([0,0,0],.17,{f:COL.red});B.D([1,f(1,1),1],.17,{f:COL.green});
   B.T([-.4,.5,0],'saddle (0, 0)',{b:1,sz:16,c:COL.red});B.T([1.3,f(1,1)-.5,1.7],'minimum (1, 1, −1)',{b:1,sz:15,c:COL.green,a:'left'});
   MT_lines(B,3.6,2.0,K,[['fₓ = 3x² − 3y = 0,  f_y = 3y² − 3x = 0',{sz:13,c:COL.ink}],['⇒ y = x² and x = y²:  (0, 0),  (1, 1)',{sz:14,c:COL.ink}],['r = fₓₓ = 6x,  s = fₓᵧ = −3,  t = f_yy = 6y',{sz:13,c:COL.ink}],['(0, 0):  rt − s² = 0 − 9 < 0',{sz:14,c:COL.red}],['⇒ saddle point',{b:1,sz:15,c:COL.red}],['(1, 1):  rt − s² = 36 − 9 = 27 > 0',{sz:14,c:COL.green}],['r = 6 > 0 ⇒ minimum,  f = −1',{b:1,sz:15,c:COL.green}]]);
   B.T([-3.2,-3.9,0],'z = x³ + y³ − 3xy',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/2.4)%2,p=k?[1,f(1,1),1]:[0,0,0];b.D(p,.2,{f:COL.gold});MT_card(b,3.6,MT_lv(3.6,2.0-(k?5:4)*.6,K),6.2,.5,COL.gold,.22)});
  }},
 {tp:5,t:'Classifying stationary points: the D = rt − s² table',
  d:'Solve fₓ = f_y = 0, then evaluate r = fₓₓ, s = fₓᵧ, t = f_yy at each stationary point and form D = rt − s². D > 0 with r > 0: a minimum (bowl); D > 0 with r < 0: a maximum (dome); D < 0: a saddle; D = 0: the test fails and the point must be examined directly. Quote this table in the answer: the method marks are given for the logic even when the arithmetic slips.',
  draw(B,i){const K=.29,xs=[-5.0,-1.7,1.6,4.9],yc=xs.map(x=>MT_lv(x,.2,K)),fns=[(x,z)=>yc[0]+(x-xs[0])*(x-xs[0])+z*z,(x,z)=>yc[1]-((x-xs[1])*(x-xs[1])+z*z),(x,z)=>yc[2]+(x-xs[2])*(x-xs[2])-z*z,(x,z)=>yc[3]+(x-xs[3])*(x-xs[3])];
   const lab=[['D > 0, r > 0','minimum','bowl',COL.teal],['D > 0, r < 0','maximum','dome',COL.blue],['D < 0','saddle point','up one way, down the other',COL.red],['D = 0','test fails','decide directly',COL.gold]];
   fns.forEach((f,k)=>{B.W(f,[xs[k]-.95,xs[k]+.95],[-.95,.95],6,{c:lab[k][3],w:1.5});
    B.T([xs[k],MT_lv(xs[k],-1.4,K),0],lab[k][1],{b:1,sz:17,c:lab[k][3]});B.T([xs[k],MT_lv(xs[k],-1.95,K),0],lab[k][0],{sz:15,c:COL.ink,b:1});B.T([xs[k],MT_lv(xs[k],-2.45,K),0],lab[k][2],{sz:13,c:COL.gray})});
   MT_lines(B,0,-3.9,K,[['D = rt − s²,  with r = fₓₓ,  s = fₓᵧ,  t = f_yy at the point',{b:1,sz:16,c:COL.red}],['absolute extremes on a closed region: also check the boundary',{sz:15,c:COL.ink}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%4;b.W(fns[k],[xs[k]-.95,xs[k]+.95],[-.95,.95],6,{c:COL.gold,w:2.8});b.T([xs[k],MT_lv(xs[k],-1.4,K),0],lab[k][1],{b:1,sz:17,c:COL.gold})});
  }},
 {tp:6,t:'Lagrange multipliers: a level curve touches the constraint',
  d:'To extremise f subject to g = c, solve ∇f = λ∇g together with the constraint: fₓ = λgₓ, f_y = λg_y, g = c. Geometrically the optimum is where a level curve of f just touches the constraint curve, so their normals are parallel. Here f = xy on the line x + y = 10 gives y = λ and x = λ, so x = y = 5 and the maximum is 25, with λ = 5: the rate at which the optimum grows per unit of budget.',
  draw(B,i){const K=.29,C=[-3.2,-.4],S=(x,y)=>[C[0]+.5*(x-5),C[1]+.5*(y-5),0];
   B.F(x=>S(x,10-x),0,10,{c:COL.blue,w:3,seg:2});
   [12,18,22].forEach(c=>B.F(x=>S(x,c/x),c/10,10,{c:COL.teal,w:1.4}));
   B.F(x=>S(x,25/x),2.5,10,{c:COL.red,w:2.8});
   const P=S(5,5);B.D(P,.16,{f:COL.red});B.A(P,S(7.5,7.5),{c:COL.red,w:3});
   B.T([S(7.7,7.7)[0],S(7.7,7.7)[1],0],'∇f = 5∇g',{b:1,sz:16,c:COL.red,a:'left'});
   B.T([S(10,0)[0]+.35,S(10,0)[1]-.35,0],'x + y = 10',{b:1,sz:16,c:COL.blue,a:'left'});
   B.T([S(3.3,7.6)[0]-.3,S(3.3,7.6)[1],0],'xy = 25',{b:1,sz:15,c:COL.red,a:'right'});
   B.T([S(9,2)[0]+.3,S(9,2)[1]-.15,0],'xy = 18',{sz:13,c:COL.teal,a:'left'});B.T([S(3.5,5.1)[0]-.3,S(3.5,5.1)[1]-.2,0],'xy = 12',{sz:13,c:COL.teal,a:'right'});
   B.T([-1.0,-4.8,0],'hyperbolas xy = c cross the line; only xy = 25 touches it',{sz:15,c:COL.gray});
   MT_lines(B,3.6,2.1,K,[['fₓ = λ gₓ:   y = λ',{sz:15,c:COL.ink}],['f_y = λ g_y:   x = λ',{sz:15,c:COL.ink}],['g = c:   x + y = 10',{sz:15,c:COL.ink}],['⇒  x = y = 5,  λ = 5',{b:1,sz:17,c:COL.red}],['maximum of f = xy is 25',{b:1,sz:16,c:COL.red}],['three equations, three unknowns x, y, λ',{sz:13,c:COL.gray}],['eliminate λ early (divide the equations)',{sz:13,c:COL.gray}],['λ = how fast the optimum changes',{sz:13,c:COL.teal}],['when the budget 10 is increased',{sz:13,c:COL.teal}]]);
   B.dyn((t,b)=>{const u=(t%5)/5,X=10*u,Y=10-X,c=X*Y;b.F(x=>S(x,c/x),Math.max(c/10,.05),10,{c:COL.gold,w:1.6});const p=S(X,Y);b.D(p,.15,{f:COL.gold});b.A(p,[p[0]+.5*Y*.5,p[1]+.5*X*.5,0],{c:COL.gold,w:2.4})});
  }},
 {tp:6,t:'Lagrange multipliers on a closed curve: four candidates',
  d:'On a closed constraint the Lagrange equations usually give several candidates, and both a maximum and a minimum appear. Extremise f = xy subject to x² + y² = 2: the equations y = 2λx and x = 2λy force x² = y², so x = ±y, and the constraint gives the four points (±1, ±1). There f equals 1 at (1, 1) and (−1, −1), the maximum, and −1 at (1, −1) and (−1, 1), the minimum. Compare the values to decide which is which.',
  draw(B,i){const K=.29,C=[-3.4,-.3,0],S=1.3,P=(x,y)=>[C[0]+S*x,C[1]+S*y,0];
   B.L([[C[0]-2.2,C[1],0],[C[0]+2.2,C[1],0]],{c:COL.gray,w:1,d:[4,4]});B.L([[C[0],C[1]-2.2,0],[C[0],C[1]+2.2,0]],{c:COL.gray,w:1,d:[4,4]});
   B.C(C,S*sqrt(2),{n:'z',c:COL.blue,w:3});
   B.F(x=>P(x,1/x),.5,2,{c:COL.red,w:2.4});B.F(x=>P(x,1/x),-2,-.5,{c:COL.red,w:2.4});
   B.F(x=>P(x,-1/x),.5,2,{c:COL.green,w:2.4});B.F(x=>P(x,-1/x),-2,-.5,{c:COL.green,w:2.4});
   [[1,1,COL.red],[-1,-1,COL.red],[1,-1,COL.green],[-1,1,COL.green]].forEach(q=>{const p=P(q[0],q[1]);B.D(p,.15,{f:q[2]});B.A(p,[p[0]+S*q[1]*.5,p[1]+S*q[0]*.5,0],{c:q[2],w:2.4})});
   B.T([P(1,1)[0]+.5,P(1,1)[1]+.3,0],'max f = 1',{b:1,sz:16,c:COL.red,a:'left'});B.T([P(1,-1)[0]+.5,P(1,-1)[1]-.3,0],'min f = −1',{b:1,sz:16,c:COL.green,a:'left'});
   B.T([C[0]-.3,C[1]+2.3,0],'x² + y² = 2',{sz:15,c:COL.blue,a:'right'});B.T([C[0]-2.0,C[1]-1.7,0],'xy = 1',{sz:14,c:COL.red});B.T([C[0]-2.3,C[1]+.9,0],'xy = −1',{sz:14,c:COL.green,a:'right'});
   MT_lines(B,3.8,2.1,K,[['f = xy,   g = x² + y² = 2',{sz:15,c:COL.ink}],['fₓ = λ gₓ:   y = 2λx',{sz:15,c:COL.ink}],['f_y = λ g_y:   x = 2λy',{sz:15,c:COL.ink}],['divide:  y/x = x/y  ⇒  x² = y²',{sz:15,c:COL.ink}],['x = ±y  with  x² + y² = 2',{sz:15,c:COL.ink}],['⇒ (1, 1), (−1, −1), (1, −1), (−1, 1)',{b:1,sz:15,c:COL.red}],['f = 1 (maximum)  and  f = −1 (minimum)',{b:1,sz:15,c:COL.ink}],['∇f ∥ ∇g at every candidate',{sz:13,c:COL.gray}],['a closed curve gives both max and min',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const a=(t%6)/6*2*PI,x=sqrt(2)*cos(a),y=sqrt(2)*sin(a),p=P(x,y);b.D(p,.15,{f:COL.gold});b.A(p,[p[0]+S*y*.5,p[1]+S*x*.5,0],{c:COL.gold,w:2.6})});
  }}
];

/* ================= Unit 4: Integral Calculus ================= */
PACK['math:3']=[
 {tp:0,t:'Leibniz rule with fixed limits: differentiate under ∫',
  d:'When the limits a and b do not depend on x, the derivative of I(x) = ∫ f(t, x) dt is simply the integral of the partial derivative: dI/dx = ∫ ∂f/∂x dt. Each thin strip of width dt changes its height by (∂f/∂x) dx when x changes by dx, and adding all strips gives the integral of ∂f/∂x. In the picture the integrand grows with x and the shaded band is the change produced by a small step in x.',
  draw(B,i){const K=.28,O=[-5.6,-2.2,0],P=(t,y)=>[O[0]+4.6*t,O[1]+2.4*y,0],f=(t,x)=>.7+.4*x*(.6+.5*sin(t*2.4));
   plot(B,[O[0]-.3,O[1]-.2,0],5.2,3.4,'t','','');
   for(let k=0;k<12;k++){const t0=k/12,t1=(k+1)/12;B.P([P(t0,f(t0,0)),P(t1,f(t1,0)),P(t1,f(t1,1)),P(t0,f(t0,1))],{f:COL.gold,a:.25,nostroke:true})}
   B.F(t=>P(t,f(t,0)),0,1,{c:COL.teal,w:3});B.F(t=>P(t,f(t,1)),0,1,{c:COL.red,w:3});
   B.T([P(0,0)[0]-.35,P(0,0)[1]-.3,0],'a',{sz:15});B.T([P(1,0)[0]+.4,P(1,0)[1]+.3,0],'b',{sz:15});
   B.T([P(.3,f(.3,0))[0]-.5,P(.3,f(.3,0))[1]-.3,0],'x = x₁',{sz:14,c:COL.teal,a:'right'});B.T([P(.3,f(.3,1))[0]-.5,P(.3,f(.3,1))[1]+.3,0],'x = x₂',{sz:14,c:COL.red,a:'right'});
   B.T([-4.6,-4.2,0],'each strip’s height changes by (∂f/∂x) dx',{sz:14,c:COL.gray});
   MT_lines(B,3.0,2.2,K,[['d/dx ∫_a^b f(t, x) dt  =  ∫_a^b ∂f/∂x dt',{b:1,sz:16,c:COL.ink}],['fixed limits: the ends do not move',{sz:14,c:COL.gray}],['so only the change of the integrand counts',{sz:14,c:COL.gray}],['needs f and ∂f/∂x continuous',{sz:14,c:COL.gray}],['integral equations: differentiate both',{sz:14,c:COL.ink}],['sides with this rule and solve the ODE',{sz:14,c:COL.ink}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=.5-.5*cos(u*2*PI);for(let k=0;k<12;k++){const t0=k/12,t1=(k+1)/12;b.P([P(t0,f(t0,0)),P(t1,f(t1,0)),P(t1,f(t1,x)),P(t0,f(t0,x))],{f:COL.red,a:.25,nostroke:true})}b.F(t2=>P(t2,f(t2,x)),0,1,{c:COL.red,w:3})});
  }},
 {tp:0,t:'Leibniz rule with variable limits: three contributions',
  d:'When the limits themselves depend on x, two more terms appear: dI/dx = ∫ ∂f/∂x dt + f(b, x)·b′(x) − f(a, x)·a′(x). The upper limit sweeps new area in (a plus sign) and the lower limit sweeps area out (a minus sign). With an integrand free of x only the two end terms remain, for example d/dx ∫₀^{x²} e^{−t²} dt = e^{−x⁴}·2x. Write the three contributions on separate lines.',
  draw(B,i){const K=.28,O=[-5.6,-2.0,0],P=(t,y)=>[O[0]+4.6*t,O[1]+1.9*y,0],f=t=>.9+.6*sin(t*2.2+.5),a=x=>.2+.15*x,bb=x=>.72+.22*x;
   plot(B,[O[0]-.3,O[1]-.2,0],5.4,3.0,'t','','');
   const band=(t0,t1,col,al,bb)=>{for(let k=0;k<6;k++){const s0=t0+(t1-t0)*k/6,s1=t0+(t1-t0)*(k+1)/6;(bb||B).P([P(s0,0),P(s1,0),P(s1,f(s1)),P(s0,f(s0))],{f:col,a:al,nostroke:true})}};
   band(a(0),bb(0),COL.teal,.3);band(bb(0),bb(1),COL.red,.5);band(a(0),a(1),COL.blue,.5);
   B.F(t=>P(t,f(t)),0,1,{c:COL.ink,w:2.6});
   B.T([P((bb(0)+bb(1))/2,f(.8))[0],P((bb(0)+bb(1))/2,f(.8))[1]+.35,0],'+ f(b)·b′(x)',{b:1,sz:14,c:COL.red});B.T([P((a(0)+a(1))/2,f(.3))[0],P((a(0)+a(1))/2,f(.3))[1]+.35,0],'− f(a)·a′(x)',{b:1,sz:14,c:COL.blue});
   B.A(P(bb(0),0),P(bb(1),0),{c:COL.red,w:2.4});B.A(P(a(0),0),P(a(1),0),{c:COL.blue,w:2.4});
   B.T([P(.46,0)[0],P(.46,0)[1]-.45,0],'I(x): area from a(x) to b(x)',{sz:13,c:COL.teal});
   B.T([-4.2,-4.2,0],'moving ends sweep area in (+) and out (−)',{sz:14,c:COL.gray});
   MT_lines(B,3.0,2.2,K,[['dI/dx = ∫ ∂f/∂x dt',{sz:15,c:COL.ink}],['+ f(b, x)·b′(x) − f(a, x)·a′(x)',{b:1,sz:16,c:COL.ink}],['integrand free of x: only the end terms',{sz:14,c:COL.gray}],['e.g.  d/dx ∫₀^{x²} e^{−t²} dt',{sz:14,c:COL.ink}],['= e^{−(x²)²}·2x − 0 = 2x e^{−x⁴}',{b:1,sz:15,c:COL.teal}],['sign trap: + upper, − lower',{b:1,sz:14,c:COL.red}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=.5-.5*cos(u*2*PI);band(a(x),bb(x),COL.gold,.4,b);b.L([P(a(x),0),P(a(x),f(a(x)))],{c:COL.blue,w:3});b.L([P(bb(x),0),P(bb(x),f(bb(x)))],{c:COL.red,w:3})});
  }},
 {tp:1,t:'Double integral over a region: inner limits from the strip',
  d:'A double integral over a plane region is written as two repeated integrals: ∬ f dA = ∫ [∫ f dy] dx. Sketch the region first; a vertical strip at x enters at the lower curve y₁(x) and leaves at the upper curve y₂(x), which gives the inner limits, while the outer limits are the smallest and largest x of the region. Here ∫₀¹ ∫_{x²}^{x} xy dy dx evaluates to 1/24.',
  draw(B,i){const K=.28,C=[-3.6,-1.6],s=2.6,P=(x,y)=>[C[0]+s*x,C[1]+s*y,0];
   B.L([P(-.2,0),P(1.3,0)],{c:COL.gray,w:1.4});B.L([P(0,-.2),P(0,1.3)],{c:COL.gray,w:1.4});
   B.T([P(1.4,0)[0],P(1.4,0)[1]-.15,0],'x',{sz:15,c:COL.gray});B.T([P(0,1.4)[0]-.25,P(0,1.4)[1],0],'y',{sz:15,c:COL.gray});
   B.P(Array.from({length:16},(_,k)=>P(k/15,k/15)).concat(Array.from({length:16},(_,k)=>P(1-k/15,(1-k/15)*(1-k/15)))),{f:COL.gold,a:.25,nostroke:true});
   B.F(x=>P(x,x),0,1,{c:COL.teal,w:3,seg:2});B.F(x=>P(x,x*x),0,1,{c:COL.red,w:3,seg:30});
   for(let k=0;k<=5;k++){const x=.1+k*.16;B.L([P(x,x*x),P(x,x)],{c:COL.teal,w:1.8})}
   B.T([P(.8,.8)[0]+.3,P(.8,.8)[1]+.1,0],'y = x',{sz:14,c:COL.teal,a:'left'});B.T([P(.6,.36)[0]+.2,P(.6,.36)[1]-.1,0],'y = x²',{sz:14,c:COL.red,a:'left'});
   B.T([C[0]+1.3,-3.1,0],'vertical strip: y from x² to x,  x from 0 to 1',{sz:14,c:COL.gray});
   MT_lines(B,3.4,2.2,K,[['∬_R xy dA = ∫₀¹ [ ∫_{x²}^{x} xy dy ] dx',{b:1,sz:15,c:COL.ink}],['inner:  x [y²/2] from x² to x = (x³ − x⁵)/2',{sz:13,c:COL.teal}],['outer:  ∫₀¹ (x³ − x⁵)/2 dx',{sz:14,c:COL.ink}],['= ½ (1/4 − 1/6) = 1/24',{b:1,sz:17,c:COL.red}],['sketch first: the strip gives the inner limits',{sz:14,c:COL.gray}],['rectangle + f = g(x)h(y): the integral splits',{sz:14,c:COL.gray}],['into a product of two simple integrals',{sz:14,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=u,p1=P(x,x*x),p2=P(x,x);b.L([p1,p2],{c:COL.gold,w:3});b.D(p1,.12,{f:COL.gold});b.D(p2,.12,{f:COL.gold})});
  }},
 {tp:2,t:'Change of order: the same region with the strips turned',
  d:'Changing the order means describing the same region with the strips running the other way; the new inner limits come from solving the boundary curves for the other variable, never from the old formula. For ∫₀¹ ∫_{√x}^{1} e^{y³} dy dx the inner integral cannot be done, so turn the strips: y runs from 0 to 1 and, for each y, x runs from 0 to y². Now the inner integral is y²e^{y³}, and the answer is (e − 1)/3.',
  draw(B,i){const K=.28,s=2.3,cy=-1.3;
   const reg=(cx,col,horiz)=>{const P=(x,y)=>[cx+s*x,cy+s*y,0];B.F(x=>P(x,sqrt(x)),0,1,{c:COL.ink,w:2.6,seg:30});B.L([P(0,0),P(0,1)],{c:COL.ink,w:2});B.L([P(0,1),P(1,1)],{c:COL.ink,w:2});
    B.P(Array.from({length:14},(_,k)=>P(k/13,1)).concat(Array.from({length:14},(_,k)=>P(1-k/13,sqrt(1-k/13)))),{f:col,a:.22,nostroke:true});
    if(horiz){for(let k=0;k<=5;k++){const y=.08+k*.18;B.L([P(0,y),P(y*y,y)],{c:col,w:1.8})}}else{for(let k=0;k<=5;k++){const x=.05+k*.19;B.L([P(x,sqrt(x)),P(x,1)],{c:col,w:1.8})}}return P};
   const P1=reg(-4.6,COL.red,false),P2=reg(1.4,COL.teal,true);
   B.T([P1(.5,0)[0],cy-1.0,0],'given:  y from √x to 1,  x from 0 to 1',{sz:13,c:COL.red,b:1});B.T([P1(.5,0)[0],cy-1.55,0],'inner ∫ e^{y³} dy: impossible',{sz:13,c:COL.gray});
   B.T([P2(.5,0)[0],cy-1.0,0],'new:  x from 0 to y²,  y from 0 to 1',{sz:13,c:COL.teal,b:1});B.T([P2(.5,0)[0],cy-1.55,0],'inner ∫ e^{y³} dx = y² e^{y³}: easy',{sz:13,c:COL.gray});
   B.T([-4.6+s*1.08,cy-.1,0],'x',{sz:14,c:COL.gray});B.T([-4.6-.3,cy+s*1.05,0],'y',{sz:14,c:COL.gray});
   MT_lines(B,0,2.6,K,[['∫₀¹ ∫_{√x}^{1} e^{y³} dy dx  =  ∫₀¹ ∫₀^{y²} e^{y³} dx dy',{b:1,sz:15,c:COL.ink}],['= ∫₀¹ y² e^{y³} dy  =  [ e^{y³}/3 ]₀¹  =  (e − 1)/3',{sz:14,c:COL.red}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=.05+.9*u,y=x*x;b.L([P1(x,sqrt(x)),P1(x,1)],{c:COL.gold,w:3});b.L([P2(0,y),P2(y,y)],{c:COL.gold,w:3})});
  }},
 {tp:3,t:'Polar coordinates: dA = r dr dθ and the Gaussian integral',
  d:'In polar coordinates x = r cosθ, y = r sinθ the area element becomes dA = r dr dθ: the extra factor r is the Jacobian and the most forgotten item of the unit. Round regions turn into constant limits: the disc x² + y² ≤ a² is 0 ≤ r ≤ a, 0 ≤ θ ≤ 2π. Squaring the Gaussian integral makes it a double integral over the plane, which separates in polar coordinates: I² = 2π·½ = π, so ∫ e^{−x²} dx = √π.',
  draw(B,i){const K=.28,O=[-5.8,-1.9,0],P=(x,y)=>[O[0]+.9*(x+3.2),O[1]+2.4*y,0];
   plot(B,[O[0]-.2,O[1]-.2,0],6.0,2.5,'x','','');
   B.F(x=>P(x,exp(-x*x)),-3.2,3.2,{c:COL.teal,w:3,seg:50});B.T([-2.8,1.0,0],'e^{−x²}',{sz:15,c:COL.teal});B.T([-3.0,-2.9,0],'area = √π',{b:1,sz:15,c:COL.red});
   const C=[2.3,-.6,.2];[.9,1.8,2.7].forEach(r=>B.C(C,r,{c:COL.teal,w:1.4}));
   for(let a=0;a<6;a++)B.A(C,[C[0]+cos(a*PI/3)*3.1,0,C[2]+sin(a*PI/3)*3.1],{c:COL.gray,w:1.2});
   B.P([[1.8*cos(.5),0,1.8*sin(.5)],[2.7*cos(.5),0,2.7*sin(.5)],[2.7*cos(.9),0,2.7*sin(.9)],[1.8*cos(.9),0,1.8*sin(.9)]].map(p=>[p[0]+C[0],p[1],p[2]+C[2]]),{f:COL.red,a:.45,c:COL.red,w:2});
   B.T([C[0]+3.5,0,C[2]-.2],'x',{sz:15,c:COL.gray});B.T([C[0]-.2,0,C[2]+3.5],'y',{sz:15,c:COL.gray});B.T([C[0]+2.6,0,C[2]-2.5],'dA = r dr dθ',{b:1,sz:15,c:COL.red});
   MT_lines(B,3.9,2.5,K,[['I² = ∬ e^{−(x² + y²)} dx dy over the plane',{sz:13,c:COL.ink}],['= ∫₀^{2π} ∫₀^∞ e^{−r²} r dr dθ',{sz:13,c:COL.ink}],['= 2π · [ −e^{−r²}/2 ]₀^∞ = π',{sz:13,c:COL.ink}],['⇒  I = √π   (and Γ(½) = √π)',{b:1,sz:16,c:COL.red}],['disc:  0 ≤ r ≤ a,  0 ≤ θ ≤ 2π',{sz:13,c:COL.teal}]]);
   B.dyn((t,b)=>{const u=(t%5)/5,th=u*PI/2,r=1+2*u,p=[C[0]+r*cos(th),0,C[2]+r*sin(th)];b.D(p,.14,{f:COL.gold});b.L([C,p],{c:COL.gold,w:1.6})});
  }},
 {tp:4,t:'Triple integral: a tetrahedron x + y + z ≤ 1 has volume 1/6',
  d:'A triple integral ∭ f dV is three repeated integrals whose limits describe the solid: the innermost limits are the bottom and top surfaces above a point of the base, the next ones the edges of the base, and the outermost the full range of the first variable. For the tetrahedron x + y + z ≤ 1 this gives ∫₀¹ ∫₀^{1−x} ∫₀^{1−x−y} dz dy dx = 1/6. Always draw the solid and read the limits off it.',
  draw(B,i){const K=.28,s=2.2,xo=-.8,V=[[xo,0,0],[xo+s,0,0],[xo,0,s],[xo,s,0]];
   B.P([V[0],V[1],V[3]],{f:COL.teal,a:.18});B.P([V[0],V[2],V[3]],{f:COL.teal,a:.14});B.P([V[1],V[2],V[3]],{f:COL.red,a:.3,c:COL.red,w:2.4});
   B.L([V[0],V[1],V[2],V[0]],{c:COL.ink,w:1.6,d:[5,4]});[V[1],V[2],V[3]].forEach(v=>B.L([V[0],v],{c:COL.ink,w:2}));
   const col=(x,y)=>{const h=s*(1-x/s-y/s);return[[xo+x,0,y],[xo+x,h,y]]};B.L(col(.66,.44),{c:COL.red,w:3.2});B.D([xo+.66,0,.44],.11,{f:COL.red});
   B.T([xo+s+.45,.1,0],'x',{sz:15,c:COL.gray});B.T([xo-.1,.1,s+.5],'y',{sz:15,c:COL.gray});B.T([xo-.25,s+.35,0],'z = 1 − x − y',{sz:14,c:COL.red,a:'right'});
   B.T([xo-.4,-1.2,1.6],'column: z from 0 to 1 − x − y',{sz:14,c:COL.gray});
   MT_lines(B,3.6,2.3,K,[['V = ∫₀¹ ∫₀^{1−x} ∫₀^{1−x−y} dz dy dx',{b:1,sz:14,c:COL.ink}],['inner:  1 − x − y',{sz:14,c:COL.teal}],['middle:  ∫₀^{1−x} (1 − x − y) dy = (1 − x)²/2',{sz:12,c:COL.teal}],['outer:  ∫₀¹ (1 − x)²/2 dx = 1/6',{sz:14,c:COL.teal}],['= ⅓ × base area ½ × height 1  ✓',{sz:13,c:COL.gray}],['limits come from the solid, not from f',{sz:13,c:COL.gray}],['order dz dy dx: a vertical column first',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=.1+.9*(u<.5?u*2:2-u*2),y=.12+.4*(1-x);const h=s*(1-x-y);b.L([[xo+s*x,0,s*y],[xo+s*x,h,s*y]],{c:COL.gold,w:3.2});b.D([xo+s*x,0,s*y],.11,{f:COL.gold})});
  }},
 {tp:5,t:'Cylindrical polar coordinates: dV = r dz dr dθ',
  d:'Cylindrical coordinates keep z as the height and describe the base by polar coordinates: x = r cosθ, y = r sinθ. The volume element is dV = r dz dr dθ, with the Jacobian r coming from the base exactly as in double integrals. Choose them when the solid has a natural axis: a cylinder, a cone or a paraboloid. For the cylinder r ≤ a, 0 ≤ z ≤ h the integral of dV is πa²h, the familiar volume.',
  draw(B,i){const K=.28,C=[-3.0,-1.9,-.6],R=1.6,H=2.2;
   B.Y(C,R,H,{f:COL.teal,c:COL.teal});
   B.L([[C[0]-2.2,C[1],C[2]],[C[0]+2.4,C[1],C[2]]],{c:COL.gray,w:1.4});B.L([[C[0],C[1],C[2]-2.2],[C[0],C[1],C[2]+2.4]],{c:COL.gray,w:1.4});B.A([C[0],C[1],C[2]],[C[0],C[1]+H+.6,C[2]],{c:COL.gray,w:1.6});
   B.T([C[0]+2.6,C[1],C[2]],'x',{sz:15,c:COL.gray});B.T([C[0],C[1],C[2]+2.6],'y',{sz:15,c:COL.gray});B.T([C[0]-.3,C[1]+H+.8,C[2]],'z',{sz:15,c:COL.gray});
   const ep=[C[0]+cos(.8),C[1]+H*.45,C[2]+sin(.8)];B.X(ep,[.4,.5,.3],{f:COL.red,a:.5});
   B.L([[C[0],C[1]+H*.45,C[2]],ep],{c:COL.red,w:2.4});B.T([(C[0]+ep[0])/2-.4,(C[1]+ep[1])/2+.15,C[2]],'r',{b:1,sz:17,c:COL.red});
   B.T([ep[0]+.6,ep[1]+.55,ep[2]],'dV = r dz dr dθ',{b:1,sz:14,c:COL.red,a:'left'});B.T([ep[0]+.6,ep[1]+.05,ep[2]],'sides dr, r dθ, dz',{sz:13,c:COL.gray,a:'left'});
   B.T([C[0],C[1]-.7,C[2]+2.6],'cylinder  r ≤ a,  0 ≤ z ≤ h',{sz:14,c:COL.gray});
   MT_lines(B,3.7,2.3,K,[['x = r cosθ,  y = r sinθ,  z = z',{sz:14,c:COL.ink}],['dV = r dz dr dθ',{b:1,sz:17,c:COL.red}],['V = ∫₀^{2π} ∫₀^a ∫₀^h r dz dr dθ',{sz:13,c:COL.ink}],['= 2π · a²/2 · h = πa²h',{b:1,sz:15,c:COL.teal}],['use for solids with an axis:',{sz:13,c:COL.gray}],['cylinder, cone, paraboloid',{sz:13,c:COL.gray}],['paraboloid z = r²:  z from 0 to r²',{sz:13,c:COL.ink}],['cone z = r under z = h:  z from r to h',{sz:13,c:COL.ink}]]);
   B.dyn((t,b)=>{const th=t*.9,ep=[C[0]+cos(th),C[1]+H*.45,C[2]+sin(th)];b.X(ep,[.4,.5,.3],{f:COL.gold,a:.6});b.L([[C[0],C[1]+H*.45,C[2]],[ep[0],ep[1],ep[2]]],{c:COL.gold,w:2})});
  }},
 {tp:5,t:'Spherical polar coordinates: dV = ρ² sinφ dρ dφ dθ',
  d:'Spherical coordinates give a point by its distance ρ from the origin, the angle φ down from the +z axis and the azimuth θ: x = ρ sinφ cosθ, y = ρ sinφ sinθ, z = ρ cosφ. The volume element is dV = ρ² sinφ dρ dφ dθ: ρ² because shells grow with the square of the radius, sinφ because rings shrink towards the poles. Use it for spheres and cones with the apex at the origin; the full sphere gives 4πa³/3.',
  draw(B,i){const K=.28,C=[-2.8,-.3,-.4],R=2.0;
   ['y','x','z'].forEach(n=>B.C(C,R,{n,c:COL.teal,w:1.4}));
   B.L([[C[0],C[1]-R-.3,C[2]],[C[0],C[1]+R+.4,C[2]]],{c:COL.gray,w:1.4});B.T([C[0]-.3,C[1]+R+.6,C[2]],'z',{sz:15,c:COL.gray});B.T([C[0]+R+.4,C[1],C[2]],'x',{sz:15,c:COL.gray});B.T([C[0],C[1],C[2]+R+.5],'y',{sz:15,c:COL.gray});
   const ph=PI/3,pt=[C[0]+R*sin(ph),C[1]+R*cos(ph),C[2]];
   B.A(C,pt,{c:COL.red,w:3});B.D(pt,.15,{f:COL.red});
   B.C([C[0],pt[1],C[2]],R*sin(ph),{n:'y',c:COL.gold,w:2.2});B.L([[C[0],pt[1],C[2]],[pt[0],pt[1],pt[2]]],{c:COL.gold,d:[5,4],w:1.6});
   arc(B,C,.9,0,ph,{c:COL.red,w:1.6});B.T([C[0]+1.0,C[1]+.35,C[2]],'φ',{b:1,sz:18,c:COL.red});B.T([(C[0]+pt[0])/2-.1,(C[1]+pt[1])/2+.3,C[2]],'ρ',{b:1,sz:18,c:COL.red});
   B.T([C[0]+.2,pt[1]+.25,C[2]+R*sin(ph)],'ρ sinφ',{sz:13,c:COL.gold,a:'left'});
   B.T([C[0],C[1]-R-1.0,C[2]+1.8],'sphere ρ ≤ a;  cone z = √(x² + y²) is φ = π/4',{sz:14,c:COL.gray});
   MT_lines(B,3.9,2.4,K,[['x = ρ sinφ cosθ,  y = ρ sinφ sinθ,  z = ρ cosφ',{sz:12,c:COL.ink}],['dV = ρ² sinφ dρ dφ dθ',{b:1,sz:17,c:COL.red}],['element sides:  dρ,  ρ dφ,  ρ sinφ dθ',{sz:13,c:COL.ink}],['φ: 0 to π from the +z axis,  θ: 0 to 2π',{sz:13,c:COL.ink}],['sphere:  ∫₀^{2π} ∫₀^π ∫₀^a ρ² sinφ dρ dφ dθ',{sz:12,c:COL.ink}],['= 2π · 2 · a³/3 = 4πa³/3',{b:1,sz:15,c:COL.teal}],['cone above z = √(x² + y²):  φ ≤ π/4',{sz:13,c:COL.teal}],['check which letter your book uses for φ and θ',{sz:13,c:COL.red}]]);
   B.dyn((t,b)=>{const th=t*.8,r=R*sin(ph),p=[C[0]+r*cos(th),pt[1],C[2]+r*sin(th)];b.L([[C[0],pt[1],C[2]],p],{c:COL.gold,w:1.6});b.L([C,[C[0]+R*sin(ph)*cos(th),C[1]+R*cos(ph),C[2]+R*sin(ph)*sin(th)]],{c:COL.gold,w:2});b.D(p,.13,{f:COL.gold})});
  }},
 {tp:6,t:'Beta function: B(m, n) = ∫₀¹ x^(m−1)(1 − x)^(n−1) dx',
  d:'The Beta function is the area under x^(m−1)(1 − x)^(n−1) between 0 and 1, for m and n positive. Recognise it whenever an integrand is a power of x times a power of (1 − x). It is symmetric in m and n because replacing x by 1 − x swaps the two factors. The substitution x = sin²θ turns it into the trigonometric form that handles every integral of powers of sin and cos over 0 to π/2.',
  draw(B,i){const K=.28,O=[-5.6,-2.0,0],P=(x,y)=>[O[0]+4.2*x,O[1]+1.6*y,0];
   plot(B,[O[0]-.3,O[1]-.1,0],4.8,3.6,'x','','');
   B.F(x=>P(x,x*(1-x)*3),0,1,{c:COL.teal,w:3,seg:30});
   B.F(x=>P(x,Math.min(2.2,.9/sqrt(x*(1-x)))),.02,.98,{c:COL.red,w:3,seg:40});
   B.F(x=>P(x,1),0,1,{c:COL.gray,d:[5,4],w:1.4});
   B.T([P(.5,.78)[0],P(.5,.78)[1]-.4,0],'B(2, 2) = 1/6',{sz:14,c:COL.teal});B.T([P(.5,1.85)[0],P(.5,1.85)[1]+.3,0],'B(½, ½) = π',{sz:14,c:COL.red});B.T([P(.8,1)[0]+.1,P(.8,1)[1]+.25,0],'B(1, 1) = 1',{sz:14,c:COL.gray,a:'left'});
   B.T([-3.4,-3.9,0],'areas under  x^(m−1)(1 − x)^(n−1)  on [0, 1]',{sz:14,c:COL.gray});
   MT_lines(B,3.2,2.3,K,[['B(m, n) = ∫₀¹ x^(m−1)(1 − x)^(n−1) dx',{b:1,sz:15,c:COL.ink}],['m, n > 0;  symmetric:  B(m, n) = B(n, m)',{sz:14,c:COL.ink}],['x = sin²θ  ⇒  ∫₀^{π/2} sin^(2m−1)θ cos^(2n−1)θ dθ',{sz:13,c:COL.ink}],['= ½ B(m, n)',{sz:14,c:COL.teal}],['read 2m − 1 and 2n − 1 off the powers',{sz:13,c:COL.gray}],['e.g. ∫₀¹ x²(1 − x)³ dx = B(3, 4) = 1/60',{sz:13,c:COL.ink}],['other form:  ∫₀^∞ x^(m−1)/(1 + x)^(m+n) dx',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=u;b.D(P(x,x*(1-x)*3),.13,{f:COL.gold});if(x>.02&&x<.98)b.D(P(x,Math.min(2.2,.9/sqrt(x*(1-x)))),.13,{f:COL.gold})});
  }},
 {tp:7,t:'Gamma function: Γ(n + 1) = nΓ(n), factorials for every n',
  d:'The Gamma function Γ(n) = ∫₀^∞ e^{−x} x^(n−1) dx extends the factorial to non-integers. Integration by parts gives the recurrence Γ(n + 1) = nΓ(n); since Γ(1) = 1, this yields Γ(n + 1) = n! for whole numbers. The curve e^{−x}x^(n−1) is the integrand, so the area under it is Γ(n). At n = ½ the integrand blows up at 0, yet the area is finite: √π.',
  draw(B,i){const K=.28,O=[-5.6,-2.0,0],P=(x,y)=>[O[0]+.85*x,O[1]+1.0*y,0];
   plot(B,[O[0]-.3,O[1]-.2,0],5.6,3.4,'x','Γ','');
   [[1,COL.teal],[2,COL.blue],[3,COL.red]].forEach(c=>{B.F(x=>P(x,Math.min(3.6,exp(-x)*pow(x,c[0]-1))),.001,6.4,{c:c[1],w:2.6,seg:60})});
   B.T([-4.9,1.2,0],'n = 1: area 1',{sz:14,c:COL.teal});B.T([-2.6,1.6,0],'n = 2: area 1',{sz:14,c:COL.blue});B.T([-2.1,.5,0],'n = 3: area 2',{sz:14,c:COL.red});
   B.T([-3.8,-4.2,0],'area under each curve = Γ(n)',{sz:14,c:COL.gray});
   MT_lines(B,3.2,2.3,K,[['Γ(n) = ∫₀^∞ e^{−x} x^(n−1) dx,   n > 0',{b:1,sz:15,c:COL.ink}],['by parts:  Γ(n + 1) = n Γ(n)',{sz:14,c:COL.ink}],['Γ(1) = 1  ⇒  Γ(n + 1) = n!',{b:1,sz:15,c:COL.teal}],['Γ(½) = √π ≈ 1.77',{sz:14,c:COL.gold}],['Γ(0), Γ(−1), … are infinite',{sz:14,c:COL.gray}],['e.g. Γ(7/2) = 5/2 · 3/2 · 1/2 · √π = 15√π/8',{sz:13,c:COL.ink}],['repeated use of the recurrence',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%5)/5,n=1+3*u;b.F(x=>P(x,Math.min(3.6,exp(-x)*pow(x,n-1))),.001,6.4,{c:COL.gold,w:3,seg:60})});
  }},
 {tp:8,t:'Elliptic integrals: arc length with no elementary answer',
  d:'An elliptic integral has the form F(k, φ) = ∫₀^φ dθ/√(1 − k² sin²θ) with 0 < k < 1; it is complete when φ = π/2 and is then written K(k). Such integrals arise from the arc length of an ellipse and the exact period of a pendulum, and they cannot be expressed by elementary functions, so they are evaluated by series or tables. In the exam write the definition, the incomplete and complete forms, and where they arise.',
  draw(B,i){const K=.28,C=[-3.2,-.2,0],a=2.3,b=1.35,pt=t=>[C[0]+a*cos(t),C[1]+b*sin(t),0];
   B.F(pt,0,2*PI,{c:COL.teal,w:3,seg:80});
   B.L([[C[0]-a-.4,C[1],0],[C[0]+a+.4,C[1],0]],{c:COL.gray,w:1,d:[4,4]});B.L([[C[0],C[1]-b-.4,0],[C[0],C[1]+b+.4,0]],{c:COL.gray,w:1,d:[4,4]});
   B.L([pt(5.2),pt(5.75)],{c:COL.red,w:5});B.D(pt(5.2),.13,{f:COL.red});
   B.T([pt(5.5)[0]+.4,pt(5.5)[1]-.35,0],'ds',{b:1,sz:16,c:COL.red,a:'left'});B.T([C[0],C[1]+b+.45,0],'ellipse  a = 2.3,  b = 1.35',{sz:13,c:COL.gray});
   const O=[-1.4,-2.2,0],P=(x,y)=>[O[0]+2.6*x,O[1]+1.4*y,0];
   plot(B,[O[0]-.2,O[1]-.2,0],2.9,2.6,'θ','','');
   B.F(t=>P(t,1/sqrt(1-.75*sin(t)*sin(t))),0,PI/2,{c:COL.red,w:3,seg:40});
   B.T([P(1.05,2.15)[0]-.1,P(1.05,2.15)[1],0],'1/√(1 − k² sin²θ)',{sz:13,c:COL.red,a:'right'});B.T([O[0]+1.4,O[1]-.65,0],'k = sin 60°',{sz:13,c:COL.gray});
   MT_lines(B,4.3,2.5,K,[['F(k, φ) = ∫₀^φ dθ / √(1 − k² sin²θ)',{b:1,sz:15,c:COL.ink}],['incomplete:  0 < φ < π/2',{sz:13,c:COL.ink}],['complete:  K(k) = F(k, π/2)',{b:1,sz:14,c:COL.teal}],['ellipse arc length:  a ∫ √(1 − e² sin²θ) dθ',{sz:13,c:COL.ink}],['pendulum period:  T = 4√(L/g) · K(sin(θ₀/2))',{sz:13,c:COL.ink}],['no elementary antiderivative: use series',{sz:13,c:COL.gray}],['or tables of K(k)',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%6)/6*2*PI,p=pt(u);b.D(p,.15,{f:COL.gold});b.F(t2=>pt(t2),0,u,{c:COL.gold,w:1.6,seg:40})});
  }},
 {tp:9,t:'Beta–Gamma relation: B(m, n) = Γ(m)Γ(n)/Γ(m + n)',
  d:'The bridge formula B(m, n) = Γ(m)Γ(n)/Γ(m + n) turns every Beta integral into Gamma values, that is into factorials and √π. The usual route for a trigonometric integral: match the powers of sin and cos to the trigonometric form, write the integral as ½ B(m, n), then convert. For ∫₀^{π/2} sin⁴θ dθ we get ½ B(5/2, ½) = ½ Γ(5/2)Γ(½)/Γ(3) = 3π/16.',
  draw(B,i){const K=.28,O=[-5.6,-1.8,0],P=(x,y)=>[O[0]+3.2*x,O[1]+1.9*y,0];
   plot(B,[O[0]-.3,O[1]-.2,0],3.8,2.6,'θ','','');
   for(let k=0;k<16;k++){const t0=k/16*PI/2,t1=(k+1)/16*PI/2;B.P([[P(t0,0)[0],O[1]-.2,0],[P(t1,0)[0],O[1]-.2,0],P(t1,pow(sin(t1),4)),P(t0,pow(sin(t0),4))],{f:COL.teal,a:.25,nostroke:true})}
   B.F(t=>P(t,pow(sin(t),4)),0,PI/2,{c:COL.teal,w:3,seg:40});
   B.T([P(1.2,.95)[0],P(1.2,.95)[1]+.3,0],'sin⁴θ',{sz:15,c:COL.teal});B.T([-3.9,-3.6,0],'shaded area = ∫₀^{π/2} sin⁴θ dθ = 3π/16',{sz:14,c:COL.gray});
   MT_lines(B,3.0,2.5,K,[['B(m, n) = Γ(m) Γ(n) / Γ(m + n)',{b:1,sz:18,c:COL.red}],['2m − 1 = 4,  2n − 1 = 0  ⇒  m = 5/2,  n = ½',{sz:13,c:COL.ink}],['∫₀^{π/2} sin⁴θ dθ = ½ B(5/2, ½)',{sz:14,c:COL.ink}],['= ½ Γ(5/2) Γ(½) / Γ(3)',{sz:14,c:COL.ink}],['Γ(5/2) = 3√π/4,  Γ(½) = √π,  Γ(3) = 2',{sz:13,c:COL.ink}],['= ½ · (3√π/4)(√π) / 2 = 3π/16',{b:1,sz:15,c:COL.teal}],['name the substitution in the answer:',{sz:13,c:COL.gray}],['x = sin²θ,  dx = 2 sinθ cosθ dθ',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,x=u*PI/2;b.D(P(x,pow(sin(x),4)),.14,{f:COL.gold});b.L([[P(x,0)[0],O[1]-.2,0],P(x,pow(sin(x),4))],{c:COL.gold,w:1.4})});
  }},
 {tp:9,t:'General properties: reflection and duplication formulas',
  d:'Two formulas complete the Gamma family. The reflection formula Γ(n)Γ(1 − n) = π/sin(nπ) connects n and 1 − n; with n = ½ it gives Γ(½)² = π, hence Γ(½) = √π, and it shows that Γ blows up at every non-positive integer. The duplication formula Γ(n)Γ(n + ½) = 2^(1−2n)√π Γ(2n) links n and 2n. For Beta: B(m, n) = B(n, m) and B(m, n) = B(m+1, n) + B(m, n+1).',
  draw(B,i){const K=.28,O=[-5.4,-1.9,0],P=(x,y)=>[O[0]+1.5*(x+2.4),O[1]+.75*y,0];
   plot(B,[O[0]-.2,O[1]-.3,0],7.6,3.7,'x','Γ','');
   [[-2.4,-1.06],[-.94,-.06],[.06,3.2]].forEach(rg=>B.F(x=>P(x,Math.max(-3,Math.min(4.6,gam(x)))),rg[0],rg[1],{c:COL.teal,w:2.6,seg:60}));
   [-2,-1,0].forEach(n=>{B.L([[P(n,0)[0],P(n,-3)[1],0],[P(n,0)[0],P(n,4.6)[1],0]],{c:COL.red,d:[5,4],w:1.2});B.T([P(n,0)[0],P(n,0)[1]-.55,0],'pole',{sz:13,c:COL.red})});
   B.D(P(.5,1.77),.13,{f:COL.gold});B.T([P(.5,1.77)[0]-.2,P(.5,1.77)[1]+.35,0],'Γ(½) = √π',{sz:13,c:COL.gold,a:'right'});
   B.T([-2.6,-4.4,0],'Γ(x) for x < 0: alternating signs, poles at 0, −1, −2',{sz:14,c:COL.gray});
   MT_lines(B,3.4,2.1,K,[['Γ(n) Γ(1 − n) = π / sin(nπ)',{b:1,sz:15,c:COL.red}],['reflection formula;  n = ½ gives Γ(½) = √π',{sz:13,c:COL.ink}],['poles at n = 0, −1, −2, …',{sz:13,c:COL.ink}],['Γ(n) Γ(n + ½) = 2^(1−2n) √π Γ(2n)',{b:1,sz:14,c:COL.teal}],['duplication formula (Legendre)',{sz:13,c:COL.ink}],['B(m, n) = B(n, m)',{sz:13,c:COL.ink}],['B(m, n) = B(m+1, n) + B(m, n+1)',{sz:13,c:COL.ink}],['B(m, n) = Γ(m)Γ(n)/Γ(m+n)',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%6)/6,x=-2.3+5.4*u,y=Math.max(-3,Math.min(4.6,gam(x)));if(abs(x)<.06||abs(x+1)<.06||abs(x+2)<.06)return;b.D(P(x,y),.14,{f:COL.gold})});
  }}
];

/* ================= Unit 5: Vector Calculus ================= */
PACK['math:4']=[
 {tp:0,t:'Scalar and vector fields: a number or a vector per point',
  d:'A scalar field gives one number at each point, such as temperature T(x, y, z); a vector field gives a vector, such as the velocity of a fluid. On a contour map of a scalar field the lines join points of equal value, and the field changes fastest across them. A vector field is drawn as arrows whose length is the magnitude, forming sources, sinks or whirls. Gradient, divergence and curl start from these two objects.',
  draw(B,i){const K=.27;
   const C1=[-3.4,-.3,.3];[.8,1.4,2.0].forEach(r=>B.C(C1,r,{c:COL.teal,w:1.8}));B.D(C1,.14,{f:COL.red});
   [[.8,'T = 80'],[1.4,'T = 60'],[2.0,'T = 40']].forEach(q=>B.T([C1[0]+q[0]*.72,0,C1[2]+q[0]*.72],q[1],{sz:13,c:COL.teal}));
   B.T([-3.4,-1.7,.4],'scalar field: one number per point',{b:1,sz:15,c:COL.teal});B.T([-3.4,-2.3,.4],'contours join equal values (temperature)',{sz:13,c:COL.gray});
   const C2=[2.8,-.3,.3];for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const x=a*.9,z=b*.9,r=sqrt(x*x+z*z);if(r<.4)continue;const p=[C2[0]+x,0,C2[2]+z];B.A(p,[p[0]-z/r*.45,0,p[2]+x/r*.45],{c:COL.red,w:2})}
   B.T([2.8,-1.7,.4],'vector field: one vector per point',{b:1,sz:15,c:COL.red});B.T([2.8,-2.3,.4],'F = (−y, x, 0): the arrows whirl round the axis',{sz:13,c:COL.gray});
   B.T([0,2.2,0],'scalar field  f(x, y, z) → R        vector field  F(x, y, z) → R³',{sz:15,c:COL.ink});
   MT_lines(B,0,-4.5,K,[['examples: temperature, pressure, density  |  velocity, force, electric field',{sz:14,c:COL.gray}],['gradient turns a scalar field into a vector field;',{sz:14,c:COL.ink}],['divergence turns a vector field into a scalar; curl keeps it a vector',{sz:14,c:COL.ink}]]);
   B.dyn((t,b)=>{const a=t*1.2;b.D([C1[0]+1.4*cos(a),0,C1[2]+1.4*sin(a)],.13,{f:COL.gold});b.D([C2[0]+1.35*cos(a),0,C2[2]+1.35*sin(a)],.13,{f:COL.gold})});
  }},
 {tp:0,t:'Gradient: steepest ascent, normal to level surfaces',
  d:'The gradient turns a scalar field into a vector field: ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z). At each point it points in the direction of steepest increase, its magnitude is the rate of increase in that direction, and it is perpendicular to the level surface f = constant through the point. For f = xyz at (1, −1, 2) we get ∇f = (yz, xz, xy) = (−2, 2, −1), whose magnitude is 3.',
  draw(B,i){const K=.27,C=[-3.0,-.4,-.3],R=1.73;
   ['y','x','z'].forEach(n=>B.C(C,R,{n,c:COL.teal,w:1.3}));
   const P=[C[0]+R/sqrt(3),C[1]+R/sqrt(3),C[2]+R/sqrt(3)];plane(B,P,[1,1,1],1.1,{f:COL.gold,a:.3});
   B.A(P,v3.add(P,v3.mul(v3.norm([1,1,1]),1.3)),{c:COL.red,w:3.2});B.D(P,.15,{f:COL.red});
   B.T([P[0]+.9,P[1]+1.4,P[2]],'∇f',{b:1,sz:20,c:COL.red});
   B.T([C[0],C[1]-R-.8,C[2]],'f = x² + y² + z²:  ∇f = (2x, 2y, 2z) points radially out',{sz:14,c:COL.gray});
   B.T([C[0],C[1]-R-1.4,C[2]],'the gold sheet is the tangent plane to the level surface f = 3',{sz:14,c:COL.gold});
   MT_lines(B,3.9,2.3,K,[['∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)',{b:1,sz:17,c:COL.ink}],['direction of steepest increase;',{sz:14,c:COL.ink}],['magnitude = rate of increase that way',{sz:14,c:COL.ink}],['always ⊥ to the level surface f = c',{b:1,sz:15,c:COL.gold}],['e.g. f = xyz:  ∇f = (yz, xz, xy)',{sz:14,c:COL.ink}],['at (1, −1, 2):  ∇f = (−2, 2, −1)',{b:1,sz:15,c:COL.red}],['|∇f| = √(4 + 4 + 1) = 3',{sz:14,c:COL.teal}],['direction cosines: −⅔, ⅔, −⅓',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,ph=u*2*PI,n=v3.norm([cos(ph),.6,sin(ph)]),p=v3.add(C,v3.mul(n,R));b.A(p,v3.add(p,v3.mul(n,1.1)),{c:COL.gold,w:3});b.D(p,.13,{f:COL.gold})});
  }},
 {tp:1,t:'Divergence: ∇·F measures net outflow per unit volume',
  d:'The divergence of a vector field F = P î + Q ĵ + R k̂ is the scalar ∇·F = ∂P/∂x + ∂Q/∂y + ∂R/∂z. Physically it is the net outflow per unit volume at a point: positive at a source, where more field leaves than enters, negative at a sink, and zero for an incompressible (solenoidal) field, in which what flows in flows out again. For F = x î + y ĵ + z k̂ the divergence is 3 everywhere.',
  draw(B,i){const K=.27,xs=[-4.3,0,4.3],cs=[[.8,COL.red,'source:  ∇·F > 0','F = (x, y, 0),  ∇·F = 2'],[-.8,COL.blue,'sink:  ∇·F < 0','F = (−x, −y, 0),  ∇·F = −2'],[0,COL.teal,'no net outflow:  ∇·F = 0','F = (−y, x, 0),  ∇·F = 0']];
   xs.forEach((x,k)=>{const c=cs[k],C=[x,-.9,.4];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const px=a*.9,pz=b*.9,r=sqrt(px*px+pz*pz),p=[C[0]+px,0,C[2]+pz],v=c[0]===0?[-pz/r*.5,0,px/r*.5]:[px/r*.5*c[0],0,pz/r*.5*c[0]];B.A(p,v3.add(p,v),{c:c[1],w:2.2})}
    B.T([x,MT_lv(x,2.0,K),0],c[2],{b:1,sz:16,c:c[1]});B.T([x,MT_lv(x,1.4,K),0],c[3],{sz:13,c:COL.gray})});
   MT_lines(B,0,-2.1,K,[['∇·F = ∂P/∂x + ∂Q/∂y + ∂R/∂z   (a scalar)',{b:1,sz:16,c:COL.ink}],['physical meaning: net outflow per unit volume at a point',{sz:14,c:COL.ink}],['F = x î + y ĵ + z k̂  ⇒  ∇·F = 3  everywhere',{sz:14,c:COL.teal}],['∇·F = 0: solenoidal = incompressible fluid (continuity equation)',{sz:14,c:COL.gray}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%3,x=xs[k],c=cs[k],C=[x,-.9,.4];for(let a=-1;a<=1;a++)for(let bb=-1;bb<=1;bb++){if(!a&&!bb)continue;const px=a*.9,pz=bb*.9,r=sqrt(px*px+pz*pz),p=[C[0]+px,0,C[2]+pz],v=c[0]===0?[-pz/r*.5,0,px/r*.5]:[px/r*.5*c[0],0,pz/r*.5*c[0]];b.A(p,v3.add(p,v),{c:COL.gold,w:3})}});
  }},
 {tp:1,t:'Curl from a determinant; irrotational means conservative',
  d:'The curl of F = P î + Q ĵ + R k̂ is the vector given by the determinant whose rows are î, ĵ, k̂, the three partial derivatives and P, Q, R: ∇×F = (R_y − Q_z, P_z − R_x, Q_x − P_y). Physically it measures local rotation: its magnitude is twice the angular speed of a tiny paddle wheel. Zero curl means irrotational and conservative, so F = ∇φ for some potential. Two identities: ∇×(∇f) = 0 and ∇·(∇×F) = 0.',
  draw(B,i){const K=.27;
   MT_mat(B,-3.6,MT_lv(-3.6,.9,K),[['î','ĵ','k̂'],['∂/∂x','∂/∂y','∂/∂z'],['P','Q','R']],{cw:1.15,ch:.85,f:COL.teal,sz:17});B.T([-3.6,-2.0,0],'the determinant gives ∇×F',{sz:15,c:COL.teal,b:1});
   MT_lines(B,1.2,.9,K,[['∇×F = (R_y − Q_z) î + (P_z − R_x) ĵ',{b:1,sz:13,c:COL.ink}],['+ (Q_x − P_y) k̂',{b:1,sz:13,c:COL.ink}],['expand the determinant along the top row',{sz:13,c:COL.gray}],['e.g. F = xy î + yz ĵ + zx k̂',{sz:14,c:COL.ink}],['∇×F = −y î − z ĵ − x k̂',{b:1,sz:14,c:COL.red}],['F = x î + y ĵ + z k̂  ⇒  ∇×F = 0: irrotational',{sz:13,c:COL.teal}],['∇×F = 0 ⇔ F = ∇φ for a potential φ',{sz:13,c:COL.teal}]]);
   const C=[-3.6,-2.4,1.8];for(let a=0;a<8;a++){const th=a*PI/4,p=[C[0]+cos(th)*1.2,0,C[2]+sin(th)*1.2];B.A(p,[p[0]-sin(th)*.45,0,p[2]+cos(th)*.45],{c:COL.teal,w:2})}
   B.T([-3.6,-1.8,3.2],'rotation → curl ≠ 0',{sz:13,c:COL.teal});
   MT_lines(B,2.6,-3.2,K,[['identities:  ∇×(∇f) = 0,   ∇·(∇×F) = 0',{b:1,sz:14,c:COL.ink}],['|∇×F| = twice the angular speed of a paddle wheel',{sz:13,c:COL.gray}],['Laplacian:  ∇²f = ∇·(∇f);  ∇²f = 0 ⇒ harmonic',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const a=t*2;for(let k=0;k<4;k++){const th=a+k*PI/2;b.L([[C[0],0,C[2]],[C[0]+cos(th)*.7,0,C[2]+sin(th)*.7]],{c:COL.red,w:3})}b.D([C[0],0,C[2]],.1,{f:COL.red})});
  }},
 {tp:2,t:'Tangent plane and normal to a surface z = f(x, y)',
  d:'To get the tangent plane at a point of the surface z = f(x, y), write the surface as F(x, y, z) = z − f(x, y) = 0; its normal is ∇F = (−fₓ, −f_y, 1), evaluated at the point. The plane consists of all points r satisfying ∇F·(r − r₁) = 0, which expands to z − z₁ = fₓ(x − x₁) + f_y(y − y₁). For z = x² + y² at (1, 1, 2) this gives z = 2x + 2y − 2.',
  draw(B,i){const K=.27,f=(x,z)=>Math.min(2.5,x*x+z*z);
   B.W(f,[-1.5,1.5],[-1.5,1.5],14,{c:COL.teal,w:1.1});
   const P=[1,2,1];plane(B,P,[2,-1,2],1.3,{f:COL.gold,a:.35});
   B.A(P,v3.add(P,v3.mul(v3.norm([2,-1,2]),1.3)),{c:COL.red,w:3});B.D(P,.15,{f:COL.red});
   B.T([.8,3.2,1.2],'normal ∇F = (2, 2, −1)',{b:1,sz:14,c:COL.red,a:'right'});B.T([2.4,1.0,1.6],'tangent plane',{sz:13,c:COL.gold,a:'left'});
   B.T([-1.2,-1.3,1.9],'z = x² + y²',{sz:14,c:COL.teal});
   MT_lines(B,3.9,2.4,K,[['F = z − f(x, y) = 0,   ∇F = (−fₓ, −f_y, 1)',{b:1,sz:14,c:COL.ink}],['tangent plane at (x₁, y₁, z₁):  ∇F · (r − r₁) = 0',{sz:13,c:COL.ink}],['z − z₁ = fₓ(x − x₁) + f_y(y − y₁)',{sz:14,c:COL.teal}],['z = x² + y² at (1, 1, 2):  fₓ = 2x = 2,  f_y = 2y = 2',{sz:13,c:COL.ink}],['z − 2 = 2(x − 1) + 2(y − 1)',{sz:13,c:COL.ink}],['⇒  z = 2x + 2y − 2',{b:1,sz:16,c:COL.red}],['normal line:  (x − 1)/2 = (y − 1)/2 = (z − 2)/(−1)',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const s=.9+.3*sin(t*3);b.A(P,v3.add(P,v3.mul(v3.norm([2,-1,2]),s)),{c:COL.gold,w:3.4});b.D(P,.17,{f:COL.gold})});
  }},
 {tp:2,t:'Directional derivative: ∇f · û, largest along the gradient',
  d:'The directional derivative is the rate of change of f in a given direction: ∂f/∂s = ∇f·û with û a unit vector. It is largest when û points along ∇f, where it equals |∇f|, and zero along any direction tangent to a level surface. For f = xy + yz + zx at (1, 1, 1), ∇f = (2, 2, 2); toward the point (2, 0, 3) the direction is (1, −1, 2)/√6, so the derivative is 4/√6 ≈ 1.63, while the maximum is 2√3.',
  draw(B,i){const K=.27,C=[-3.0,-.5,-.2],R=1.73;
   ['y','x','z'].forEach(n=>B.C(C,R,{n,c:COL.teal,w:1.2}));
   const P=[C[0]+1,C[1]+1,C[2]+1];plane(B,P,[1,1,1],1.5,{f:COL.gold,a:.25});
   const n1=v3.norm([1,1,1]);B.A(P,v3.add(P,v3.mul(n1,1.3)),{c:COL.red,w:3.2});
   const u1=v3.norm([1,-1,2]),u2=v3.norm([1,-1,0]);B.A(P,v3.add(P,v3.mul(u2,1.6)),{c:COL.green,w:3});
   B.A(P,v3.add(P,v3.mul(n1,1.3*(4/sqrt(6))/(2*sqrt(3)))),{c:COL.gold,w:5});
   B.D(P,.15,{f:COL.red});
   B.T([P[0]+1.5,P[1]+1.5,P[2]],'∇f',{b:1,sz:19,c:COL.red});B.T([P[0]+1.5,P[1]+.7,P[2]+1.3],'û',{b:1,sz:19,c:COL.blue});B.T([P[0]+1.7,P[1]+.1,P[2]-1.0],'tangent: DD = 0',{sz:13,c:COL.green,a:'left'});B.T([P[0]-.1,P[1]+.2,P[2]+1.9],'DD = ∇f·û',{sz:13,c:COL.gold});
   B.T([C[0],C[1]-R-.8,C[2]],'level surface through (1, 1, 1) and its tangent plane',{sz:14,c:COL.gray});
   MT_lines(B,3.9,2.4,K,[['∂f/∂s = ∇f · û    (û a unit vector)',{b:1,sz:16,c:COL.ink}],['f = xy + yz + zx  ⇒  ∇f = (y + z, x + z, x + y)',{sz:13,c:COL.ink}],['at (1, 1, 1):  ∇f = (2, 2, 2),  |∇f| = 2√3',{sz:13,c:COL.ink}],['toward (2, 0, 3):  a = (1, −1, 2),  |a| = √6',{sz:13,c:COL.ink}],['DD = (2 − 2 + 4)/√6 = 4/√6 ≈ 1.63',{b:1,sz:14,c:COL.gold}],['largest DD = |∇f| = 2√3 along ∇f',{sz:13,c:COL.red}],['along the level surface:  DD = 0',{sz:13,c:COL.green}],['always put û = a/|a| first',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%6)/6,th=u*2*PI,dir=v3.add(v3.mul(n1,cos(th)),v3.mul(u2,sin(th)));b.A(P,v3.add(P,v3.mul(dir,1.6)),{c:COL.blue,w:3});b.A(P,v3.add(P,v3.mul(n1,1.3*cos(th))),{c:COL.gold,w:5});b.D(v3.add(P,v3.mul(dir,1.6)),.12,{f:COL.blue})});
  }},
 {tp:3,t:'Line, surface and volume integrals: three different sums',
  d:'A line integral adds a field along a curve: ∫_C F·dr is the work done by F moving along C, with dr a tiny step along the curve. A surface integral adds flux through a sheet: ∬_S F·n dS, with n the unit normal and dS a patch of area. A volume integral adds over a solid: ∭_V f dV, with dV a tiny box. Each is computed by parametrising the curve, the surface or the solid and turning it into repeated ordinary integrals.',
  draw(B,i){const K=.27,A=[-5.4,-1.4,1.0];
   B.F(t=>[A[0]+.9*t,A[1]+1.5*sin(t/3*PI)*.9,0],0,3,{c:COL.teal,w:3,seg:30});
   for(let k=0;k<4;k++){const t=.4+k*.75,p=[A[0]+.9*t,A[1]+1.5*sin(t/3*PI)*.9,0];B.A(p,[p[0]+.5,p[1]+.35*cos(t/3*PI),0],{c:COL.red,w:2})}
   B.T([-4.0,MT_lv(-4.0,2.0,K),0],'line integral',{b:1,sz:16,c:COL.teal});B.T([-4.0,MT_lv(-4.0,-2.5,K),0],'∫_C F·dr',{b:1,sz:16,c:COL.red});B.T([-4.0,MT_lv(-4.0,-3.1,K),0],'work along the curve',{sz:13,c:COL.gray});
   const sf=(x,z)=>.4*sin(x*1.4)*cos(z*1.4)+.6;B.W(sf,[-1.3,1.3],[-1.1,1.1],6,{c:COL.teal,w:1.2});
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const x=a*.9,z=b*.8,y=sf(x,z);B.A([x,y,z],[x,y+.55,z],{c:COL.red,w:1.8})}
   B.T([0,MT_lv(0,2.0,K),0],'surface integral',{b:1,sz:16,c:COL.teal});B.T([0,MT_lv(0,-2.5,K),0],'∬_S F·n dS',{b:1,sz:16,c:COL.red});B.T([0,MT_lv(0,-3.1,K),0],'flux through the sheet',{sz:13,c:COL.gray});
   const C=[4.2,-.2,.2];B.X(C,[2.0,1.8,2.0],{f:COL.teal,a:.2,c:COL.teal,w:2});
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)B.D([C[0]+a*.6,C[1]+b*.55,C[2]+c*.6],.08,{f:COL.red});
   B.T([4.2,MT_lv(4.2,2.0,K),0],'volume integral',{b:1,sz:16,c:COL.teal});B.T([4.2,MT_lv(4.2,-2.5,K),0],'∭_V f dV',{b:1,sz:16,c:COL.red});B.T([4.2,MT_lv(4.2,-3.1,K),0],'total amount inside the solid',{sz:13,c:COL.gray});
   B.T([2.0,-4.3,0],'parametrise the curve, the surface or the solid, then integrate',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%4)/4,t2=u*3,p=[A[0]+.9*t2,A[1]+1.5*sin(t2/3*PI)*.9,0];b.D(p,.14,{f:COL.gold});for(let a=-1;a<=1;a++)for(let bb=-1;bb<=1;bb++){const x=a*.9,z=bb*.8,y=sf(x,z);b.A([x,y,z],[x,y+.55+.2*sin(t*3),z],{c:COL.gold,w:2.2})}b.D([C[0]+.6*sin(t*2),C[1]+.55*cos(t*1.3),C[2]+.6*sin(t*1.7)],.11,{f:COL.gold})});
  }},
 {tp:4,t:'Green’s theorem verified: circulation equals ∬(Qₓ − P_y) dA',
  d:'Green’s theorem converts a line integral around a closed plane curve into a double integral over the region it encloses: ∮ P dx + Q dy = ∬ (∂Q/∂x − ∂P/∂y) dA, the curve being traversed anticlockwise. Verify it for P = −y, Q = x on the unit circle: along the curve −y dx + x dy equals dt, so the circulation is 2π; and ∂Q/∂x − ∂P/∂y = 2, whose integral over the unit disc is also 2π.',
  draw(B,i){const K=.27,C=[-3.2,-.6,.4],R=1.9;
   B.C(C,R,{f:COL.teal,a:.12,nostroke:true});B.C(C,R,{c:COL.teal,w:2.6});
   for(let a=0;a<12;a++){const th=a*PI/6,p=[C[0]+R*cos(th),0,C[2]+R*sin(th)];B.A(p,[p[0]-sin(th)*.5,0,p[2]+cos(th)*.5],{c:COL.red,w:2.4})}
   for(let a=0;a<6;a++){const th=a*PI/3+.26,p=[C[0]+cos(th),0,C[2]+sin(th)];B.A(p,[p[0]-sin(th)*.55,0,p[2]+cos(th)*.55],{c:COL.teal,w:2.2})}
   B.D(C,.12,{f:COL.ink});B.T([C[0]+.2,0,C[2]+R+.9],'C: unit circle, anticlockwise',{sz:13,c:COL.red});B.T([C[0],0,C[2]-R-.9],'D: the disc inside',{sz:13,c:COL.teal});
   B.T([-3.2,-2.8,2.6],'field arrows F = (−y, x) turn with the curve',{sz:13,c:COL.gray});
   MT_lines(B,3.5,2.4,K,[['∮_C P dx + Q dy = ∬_D (∂Q/∂x − ∂P/∂y) dA',{b:1,sz:15,c:COL.ink}],['P = −y,  Q = x,  C: x = cos t, y = sin t',{sz:13,c:COL.ink}],['−y dx + x dy = (sin²t + cos²t) dt = dt',{sz:13,c:COL.teal}],['∮ = ∫₀^{2π} dt = 2π',{b:1,sz:15,c:COL.teal}],['∂Q/∂x − ∂P/∂y = 1 − (−1) = 2',{sz:13,c:COL.red}],['∬_D 2 dA = 2 · π(1)² = 2π  ✓',{b:1,sz:15,c:COL.red}],['anticlockwise C is the positive orientation',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const th=t*1.2,p=[C[0]+R*cos(th),0,C[2]+R*sin(th)];b.D(p,.15,{f:COL.gold});b.A(p,[p[0]-sin(th)*.8,0,p[2]+cos(th)*.8],{c:COL.gold,w:3})});
  }},
 {tp:4,t:'Green’s theorem as a shortcut: line integral becomes area',
  d:'Green’s theorem is most useful backwards: when the line integral is long but ∂Q/∂x − ∂P/∂y is simple, integrate over the area instead. For ∮ x²y dx − xy² dy around the unit circle the direct parametrisation is heavy, but P = x²y, Q = −xy² gives ∂Q/∂x − ∂P/∂y = −(x² + y²), so the integral is −∬ r² dA = −∫₀^{2π}∫₀^1 r³ dr dθ = −π/2. Traversing the curve clockwise flips the sign.',
  draw(B,i){const K=.27,C=[-3.2,-.6,.4],R=1.9;
   B.C(C,R,{c:COL.teal,w:2.4});for(let a=0;a<12;a++){const th=a*PI/6+.26,p=[C[0]+R*cos(th),0,C[2]+R*sin(th)];B.A(p,[p[0]-sin(th)*.45,0,p[2]+cos(th)*.45],{c:COL.red,w:2.2})}
   [.6,1.1,1.6].forEach(r=>B.C(C,r,{c:COL.gold,w:1.2,d:[4,4]}));
   B.P([[C[0]+1.1*cos(.5),0,C[2]+1.1*sin(.5)],[C[0]+1.6*cos(.5),0,C[2]+1.6*sin(.5)],[C[0]+1.6*cos(1.0),0,C[2]+1.6*sin(1.0)],[C[0]+1.1*cos(1.0),0,C[2]+1.1*sin(1.0)]],{f:COL.red,a:.45,c:COL.red,w:2});
   B.T([C[0]+2.0,0,C[2]+1.3],'ring r dr dθ',{sz:13,c:COL.gold,a:'left'});
   B.T([-3.2,-2.4,2.6],'the same disc, sliced into rings for the area integral',{sz:13,c:COL.gray});
   MT_lines(B,3.6,2.4,K,[['∮_C x²y dx − xy² dy,   C: unit circle, anticlockwise',{sz:13,c:COL.ink}],['P = x²y,  Q = −xy²',{sz:13,c:COL.ink}],['∂Q/∂x − ∂P/∂y = −y² − x² = −(x² + y²)',{sz:13,c:COL.red}],['∮ = ∬_D −(x² + y²) dA',{sz:13,c:COL.ink}],['= −∫₀^{2π} ∫₀^1 r² · r dr dθ   (dA = r dr dθ)',{sz:13,c:COL.ink}],['= −2π · ¼ = −π/2',{b:1,sz:15,c:COL.red}],['clockwise instead: +π/2 (the sign flips)',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%4)/4,r=.3+1.5*(.5-.5*cos(u*2*PI));b.C(C,r,{c:COL.gold,w:2.4})});
  }},
 {tp:5,t:'Stokes’ theorem verified: rim circulation equals curl flux',
  d:'Stokes’ theorem lifts Green’s theorem to a surface in space: ∮_C F·dr = ∬_S (∇×F)·n dS, where the rim C and the normal n are linked by the right-hand rule. Verify it for F = −y î + x ĵ over the unit disc: ∇×F = 2k̂, so the surface integral is 2 times the area π, i.e. 2π; and the rim integral ∮ −y dx + x dy is the same 2π computed in Green’s theorem. Compute both sides and state the orientation.',
  draw(B,i){const K=.27,C=[-3.0,-.5,.2],R=1.9;
   B.C(C,R,{f:COL.teal,a:.18,nostroke:true});B.C(C,R,{c:COL.red,w:3});
   for(let a=0;a<12;a++){const th=a*PI/6,p=[C[0]+R*cos(th),0,C[2]+R*sin(th)];B.A(p,[p[0]-sin(th)*.5,0,p[2]+cos(th)*.5],{c:COL.red,w:2.2})}
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(a*a+b*b>2)continue;const p=[C[0]+a,0,C[2]+b];B.A(p,[p[0],p[1]+.9,p[2]],{c:COL.gold,w:2.2})}
   B.A([C[0]+R+.4,0,C[2]],[C[0]+R+.4,1.6,C[2]],{c:COL.gold,w:2.4});B.T([C[0]+R+.7,1.4,C[2]],'n = k̂',{b:1,sz:15,c:COL.gold});
   B.T([C[0],0,C[2]+R+.5],'C: the rim, anticlockwise',{sz:13,c:COL.red});B.T([-3.0,-2.3,2.4],'S: flat disc on the rim,  ∇×F = 2k̂ everywhere',{sz:13,c:COL.gray});
   MT_lines(B,3.7,2.4,K,[['∮_C F·dr = ∬_S (∇×F)·n dS',{b:1,sz:16,c:COL.ink}],['F = −y î + x ĵ  ⇒  ∇×F = 2k̂',{sz:13,c:COL.ink}],['flat disc:  n = k̂,  so (∇×F)·n = 2',{sz:13,c:COL.teal}],['∬ 2 dS = 2 · π = 2π',{b:1,sz:15,c:COL.teal}],['rim:  ∮ −y dx + x dy = 2π  (Green)  ✓',{b:1,sz:14,c:COL.red}],['right-hand rule: fingers along C, thumb = n',{sz:13,c:COL.gray}],['reversing C or n flips the sign',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const th=t*1.2,p=[C[0]+R*cos(th),0,C[2]+R*sin(th)];b.D(p,.15,{f:COL.gold});b.A(p,[p[0]-sin(th)*.8,0,p[2]+cos(th)*.8],{c:COL.gold,w:3})});
  }},
 {tp:5,t:'Stokes’ theorem: any cap with the same rim works',
  d:'The surface in Stokes’ theorem may be any surface bounded by the curve C: an awkward curved cap can be replaced by the flat disc on the same rim, because ∇×F has zero divergence, so the two surface integrals cancel over the closed surface between them. Keep the orientation: right-hand fingers along C, thumb along n. For F = (−y, x, 0) the paraboloid z = 1 − x² − y² over the unit circle and the flat disc both give 2π.',
  draw(B,i){const K=.27,C=[-3.0,-.9,.2],R=1.9,h=r=>1.1*(1-r*r/(R*R));
   B.C(C,R,{c:COL.red,w:3});B.C(C,R,{f:COL.gold,a:.12,nostroke:true});
   for(let a=0;a<12;a++){const th=a*PI/6,p=[C[0]+R*cos(th),0,C[2]+R*sin(th)];B.A(p,[p[0]-sin(th)*.45,0,p[2]+cos(th)*.45],{c:COL.red,w:2})}
   [.6,1.2,1.8].forEach(r=>B.F(th=>[C[0]+r*cos(th),C[1]+h(r),C[2]+r*sin(th)],0,2*PI,{c:COL.teal,w:1.3,seg:40}));
   for(let a=0;a<8;a++)B.F(u=>[C[0]+u*R*cos(a*PI/4),C[1]+h(u*R),C[2]+u*R*sin(a*PI/4)],0,1,{c:COL.teal,w:1.1,seg:12});
   B.T([C[0],C[1]+1.5,C[2]],'paraboloid cap z = 1 − x² − y²',{sz:13,c:COL.teal});B.T([C[0]+R+.2,0,C[2]-1.0],'flat disc',{sz:13,c:COL.gold,a:'right'});B.T([C[0],0,C[2]+R+.5],'rim C, anticlockwise',{sz:13,c:COL.red});
   B.T([-3.0,-2.7,2.4],'both surfaces give ∬(∇×F)·n dS = 2π',{sz:13,c:COL.gray});
   MT_lines(B,3.7,2.4,K,[['∮_C F·dr = ∬_{S₁} (∇×F)·n dS = ∬_{S₂} (∇×F)·n dS',{b:1,sz:13,c:COL.ink}],['for every pair of surfaces S₁, S₂ with the same rim C',{sz:13,c:COL.ink}],['because ∇·(∇×F) = 0: the closed surface',{sz:13,c:COL.gray}],['formed by S₁ and S₂ together has zero flux',{sz:13,c:COL.gray}],['exam use: replace an awkward cap by the flat disc',{b:1,sz:14,c:COL.teal}],['F = (−y, x, 0): paraboloid and disc both give 2π',{sz:13,c:COL.red}],['keep the orientation: the right-hand rule links C and n',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const u=(t%5)/5,s=Math.sin(u*PI),hh=r=>1.1*s*(1-r*r/(R*R));[.6,1.2,1.8].forEach(r=>b.F(th=>[C[0]+r*cos(th),C[1]+hh(r),C[2]+r*sin(th)],0,2*PI,{c:COL.gold,w:1.6,seg:40}))});
  }},
 {tp:6,t:'Gauss divergence theorem verified: flux out of a sphere',
  d:'The divergence theorem converts the flux of F through a closed surface into an integral over the enclosed volume: ∯_S F·n dS = ∭_V ∇·F dV, with n the outward normal. Verify it for F = x î + y ĵ + z k̂ over the unit sphere: on the sphere F is itself the unit normal, so F·n = 1 and the flux is the surface area 4π; inside, ∇·F = 3 and ∭ 3 dV = 3 times 4π/3 = 4π. Compute both sides separately and show that they agree.',
  draw(B,i){const K=.27,C=[-3.0,-.3,-.2],R=1.9;
   ['y','x','z'].forEach(n=>B.C(C,R,{n,c:COL.teal,w:1.3}));
   const dirs=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]];
   dirs.forEach(d=>{const p=v3.add(C,v3.mul(d,R*.95));B.A(p,v3.add(p,v3.mul(v3.norm(d),.9)),{c:COL.red,w:2.6})});
   B.D(C,.13,{f:COL.ink});
   B.T([C[0]+R+.3,C[1]-.3,C[2]],'F·n dS',{sz:14,c:COL.red,a:'left'});B.T([-3.0,-2.8,2.0],'unit sphere, outward normal everywhere',{sz:13,c:COL.gray});
   MT_lines(B,3.7,2.4,K,[['∯_S F·n dS = ∭_V ∇·F dV',{b:1,sz:16,c:COL.ink}],['F = x î + y ĵ + z k̂,  S: the unit sphere',{sz:13,c:COL.ink}],['on S:  n = F,  so F·n = |F|² = 1',{sz:13,c:COL.teal}],['∯ 1 dS = 4π(1)² = 4π',{b:1,sz:15,c:COL.teal}],['∇·F = 1 + 1 + 1 = 3',{sz:13,c:COL.red}],['∭ 3 dV = 3 · (4π/3) = 4π  ✓',{b:1,sz:15,c:COL.red}],['n must point outward',{sz:13,c:COL.gray}]]);
   B.dyn((t,b)=>{const s=.6+.35*sin(t*3);dirs.forEach(d=>{const p=v3.add(C,v3.mul(d,R*.95));b.A(p,v3.add(p,v3.mul(v3.norm(d),s)),{c:COL.gold,w:3})})});
  }},
 {tp:6,t:'Gauss’ theorem evaluated: flux through a cube',
  d:'For a closed surface the flux ∯ F·n dS equals the volume integral of the divergence. For F = x² î + y² ĵ + z² k̂ through the cube 0 ≤ x, y, z ≤ 1: ∇·F = 2(x + y + z), whose integral over the unit cube is 2(½ + ½ + ½) = 3; directly, the three faces on the coordinate planes contribute nothing since F vanishes there, and each opposite face contributes 1. If ∇·F = 0, the flux through any closed surface is zero.',
  draw(B,i){const K=.27,C=[-3.0,-.3,-.3],h=1.0;
   B.X(C,[2,2,2],{f:COL.teal,a:.12,c:COL.teal,w:2});
   const Fc=(o,sz,col,al)=>B.X(o,sz,{f:col,a:al,nostroke:true});
   Fc([C[0]+h,C[1],C[2]],[.08,2,2],COL.red,.4);Fc([C[0],C[1]+h,C[2]],[2,.08,2],COL.red,.4);Fc([C[0],C[1],C[2]+h],[2,2,.08],COL.red,.4);
   Fc([C[0]-h,C[1],C[2]],[.08,2,2],COL.gray,.3);Fc([C[0],C[1]-h,C[2]],[2,.08,2],COL.gray,.3);Fc([C[0],C[1],C[2]-h],[2,2,.08],COL.gray,.3);
   [[h+.1,0,0],[0,h+.1,0],[0,0,h+.1],[-h-.1,0,0],[0,-h-.1,0],[0,0,-h-.1]].forEach((d,k)=>{const p=v3.add(C,d),n=v3.mul(v3.norm(d),.8);B.A(p,v3.add(p,n),{c:k<3?COL.red:COL.gray,w:2.6})});
   B.T([C[0]+h+1.2,C[1]+.4,C[2]],'flux out: 1 each',{sz:13,c:COL.red,a:'left'});B.T([C[0]-h-1.6,C[1]-1.9,C[2]-1.6],'faces at 0: flux 0',{sz:13,c:COL.gray});
   B.T([-3.0,-2.8,2.0],'unit cube,  F = (x², y², z²)',{sz:13,c:COL.gray});
   MT_lines(B,3.7,2.4,K,[['∯_S F·n dS = ∭_V ∇·F dV',{b:1,sz:16,c:COL.ink}],['F = x² î + y² ĵ + z² k̂,  cube 0 ≤ x, y, z ≤ 1',{sz:13,c:COL.ink}],['∇·F = 2x + 2y + 2z',{sz:13,c:COL.red}],['∭ 2(x + y + z) dV = 2(½ + ½ + ½) = 3',{b:1,sz:14,c:COL.red}],['direct: the faces x = 0, y = 0, z = 0 give flux 0',{sz:13,c:COL.gray}],['faces x = 1, y = 1, z = 1 give ∬ 1 dS = 1 each',{sz:13,c:COL.teal}],['total 3 ✓',{b:1,sz:13,c:COL.teal}],['∇·F = 0 ⇒ flux through any closed surface is 0',{b:1,sz:13,c:COL.gold}]]);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3,d=[[h,0,0],[0,h,0],[0,0,h]][k];b.X(v3.add(C,d),[d[0]?.08:2,d[1]?.08:2,d[2]?.08:2],{f:COL.gold,a:.4,nostroke:true})});
  }}
];


}

{
/* ---- pack: math_z2d.js ---- */
/* Engineering Mathematics-I (math) — the 18 animated 2D diagrams (2D topics 1.1–5.2) rebuilt as 3D slides. */

/* ---------- file-local helpers (Z2_ prefix). K = the unit camera's level slope: an item at x is placed at y + K*x so a row looks level on screen ---------- */
const Z2_y=(x,y,K)=>y+K*x;
const Z2_T=(B,x,y,K,s,o)=>B.T([x,y+K*x,0],s,o);                                   // text, level with (0,y)
const Z2_L=(B,x,y,K,ls,dy)=>ls.forEach((l,j)=>{const s=Array.isArray(l)?l[0]:l,o=Array.isArray(l)?l[1]:{};Z2_T(B,x,y-j*(dy||.6),K,s,Object.assign({sz:16},o))});   // stack of lines
const Z2_box=(B,x,y,K,w,h,d,c,a)=>{if(a===undefined)a=.18;const X=[x-w/2,x+w/2],Y=[y-h/2,y+h/2],Z=[-d/2,d/2],q=(i,j,k)=>[X[i],Y[j]+K*X[i],Z[k]],F=[[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],[[0,1,0],[1,1,0],[1,1,1],[0,1,1]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,0,0],[0,1,0],[0,1,1],[0,0,1]]];F.forEach(f=>B.P(f.map(p=>q(p[0],p[1],p[2])),{f:c,a}))};   // card / block: every corner is level-compensated, so wide cards stay level
const Z2_hi=(b,p,s,c,sz,cw,ch)=>{b.X(p,[cw||.76,ch||.6,.56],{f:c,a:.42});b.T(p,String(s),{sz:sz||18,b:1,c})};   // lit tile
const Z2_num=(B,x,y,K,n,c)=>{B.C([x,y+K*x,0],.3,{n:'z',f:c,a:.95});Z2_T(B,x,y,K,''+n,{b:1,sz:16,c:COL.paper})};
const Z2_arr=(B,x0,x1,y,K,o)=>B.A([x0,y+K*x0,0],[x1,y+K*x1,0],Object.assign({c:COL.ink,w:2.4},o||{}));
const Z2_lab=(B,m,s,K,o)=>Z2_T(B,m.r+.15,m.t+.1,K,s,Object.assign({b:1,sz:18,a:'left'},o||{}));   // label right of a matrix
// matrix: number tiles (small blocks) standing on a slab. o: cw, ch, sz, piv (red ring), hl (red), teal, zero (grey), div (dashed after column), hdiv (dashed under row), f, nc, slab
const Z2_mat=(B,x,y,K,M,o={})=>{
 const cw=o.cw||.9,ch=o.ch||.78,R=M.length,C=M[0].length,x0=x-(C-1)/2*cw,yt=y+(R-1)/2*ch,P=[];
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){const px=x0+c*cw,p=[px,Z2_y(px,yt-r*ch,K),0];P.push(p);
  const hl=(o.hl||[]).some(q=>q[0]===r&&q[1]===c),tl=(o.teal||[]).some(q=>q[0]===r&&q[1]===c),zr=(o.zero||[]).some(q=>q[0]===r&&q[1]===c);
  B.X(p,[cw*.84,ch*.76,.5],{f:hl?COL.red:tl?COL.teal:zr?COL.gray:o.f||COL.gold,a:hl?.45:zr?.16:.26});
  B.T(p,String(M[r][c]),{sz:o.sz||18,b:1,c:hl?COL.red:tl?COL.teal:zr?COL.gray:o.nc||COL.ink});
  if((o.piv||[]).some(q=>q[0]===r&&q[1]===c))B.C(p,.42,{n:'z',c:COL.red,w:2.2})}
 const ys=y-(R-1)/2*ch-ch*.66,yb=ys+.16,xt=yt+ch*.5;
 if(o.slab!==false)Z2_box(B,x,ys,K,C*cw+.4,.14,1.0,o.sc||COL.teal,o.sa===undefined?.2:o.sa);B.L([[x,Z2_y(x,ys,K),-.1],[x,Z2_y(x,ys,K)+.001,-.1]],{c:COL.teal,w:.1});
 [[x0-cw*.66,1],[x0+(C-1)*cw+cw*.66,-1]].forEach(q=>{const X=q[0],e=X+q[1]*.18;B.L([[e,Z2_y(e,xt,K),0],[X,Z2_y(X,xt,K),0],[X,Z2_y(X,yb,K),0],[e,Z2_y(e,yb,K),0]],{c:COL.ink,w:2})});
 if(o.div!==undefined){const xd=x0+o.div*cw-cw*.5;B.L([[xd,Z2_y(xd,xt,K),0],[xd,Z2_y(xd,yb,K),0]],{c:COL.ink,w:1.6,d:[6,4]})}
 if(o.hdiv!==undefined){const yh=yt-(o.hdiv+1)*ch+ch*.5;B.L([[x0-cw*.5,Z2_y(x0-cw*.5,yh,K),0],[x0+(C-1)*cw+cw*.5,Z2_y(x0+(C-1)*cw+cw*.5,yh,K),0]],{c:COL.ink,w:1.6,d:[6,4]})}
 return{P,at:(r,c)=>P[r*C+c],l:x0-cw*.7,r:x0+(C-1)*cw+cw*.7,t:yt,b:ys,x,y,cw,ch}};

/* ================= Unit 1: Basic Linear Algebra — 2D topics 1.1–1.4 ================= */
(PACK['math:0']=PACK['math:0']||[]).push(
 {conv:true,tp:0,t:'Rank by echelon: A → row operations → echelon form, rank 3',
  d:'Elementary row operations never change the rank, so reduce A one step at a time and write every operation beside the matrix. Starting from A = [[1,2,3],[2,4,7],[3,7,11]], R₂ → R₂ − 2R₁ and R₃ → R₃ − R₁ give [[1,2,3],[0,0,1],[0,1,2]]; swapping R₂ and R₃, then R₃ → R₃ − R₂, gives the echelon form [[1,2,3],[0,1,2],[0,0,1]]. Its three non-zero rows mean rank 3. Each missing operation line costs a mark.',
  draw(B,i){const K=.31,A=[[1,2,3],[2,4,7],[3,7,11]],A1=[[1,2,3],[0,0,1],[0,1,2]],A2=[[1,2,3],[0,1,2],[0,0,1]],X=[-4.2,0,4.2],y=-.1,o={cw:.85,ch:.78};
   const ms=[Z2_mat(B,X[0],y,K,A,Object.assign({},o,{piv:[[0,0]]})),Z2_mat(B,X[1],y,K,A1,Object.assign({},o,{piv:[[0,0],[1,2]]})),Z2_mat(B,X[2],y,K,A2,Object.assign({},o,{piv:[[0,0],[1,1],[2,2]]}))];
   const ops=[['R₂ → R₂ − 2R₁','R₃ → R₃ − R₁'],['swap R₂ ↔ R₃','R₃ → R₃ − R₂']],gx=[-2.1,2.1];
   ops.forEach((op,k)=>{Z2_arr(B,gx[k]-.65,gx[k]+.65,y,K);Z2_L(B,gx[k],1.7,K,op,.6)});
   const caps=['A (given)','after R₂ − 2R₁, R₃ − 3R₁','swap R₂ ↔ R₃: ECHELON'];caps.forEach((s,k)=>Z2_T(B,X[k],-2.1,K,s,{sz:15,c:COL.gray}));
   Z2_L(B,0,-3.05,K,[['rank = non-zero rows = 3',{b:1,sz:21,c:COL.red}],['leading 1s stagger',{sz:15}],['down-right, row by row',{sz:15}]],.58);
   B.dyn((t,b)=>{const u=(t%6)/3,k=Math.min(1,Math.floor(u)),w=u-Math.floor(u),x=lerp(gx[k]-.65,gx[k]+.65,Math.min(1,w*1.5));
    b.D([x,y+K*x,0],.15,{f:COL.gold});Z2_L(b,gx[k],1.7,K,ops[k].map(s=>[s,{b:1,c:COL.red}]),.6);
    (k===0?[[1,0,'0'],[1,1,'0'],[2,0,'0'],[2,1,'1'],[2,2,'2']]:[[1,0,'0'],[1,1,'1'],[1,2,'2'],[2,0,'0'],[2,1,'0']]).forEach(q=>Z2_hi(b,ms[k+1].at(q[0],q[1]),q[2],COL.red,18,.72,.6))});
  }},
 {conv:true,tp:1,t:'Normal form [Iᵣ 0; 0 0]: rank = size of the identity block',
  d:'The normal (canonical) form goes further than echelon form: using row AND column operations, the matrix is squeezed to [Iᵣ 0; 0 0], an identity block in the corner and zeros elsewhere, and the rank r is the size of that block. Inspection rules: in row-echelon form count the non-zero rows; in normal form measure Iᵣ; rank ≤ min(m, n) for any m×n matrix; elementary row and column operations both keep the rank.',
  draw(B,i){const K=.31,N=[[1,0,0],[0,1,0],[0,0,0]];
   const m=Z2_mat(B,-3.9,.4,K,N,{cw:.95,ch:.85,teal:[[0,0],[0,1],[1,0],[1,1]],zero:[[0,2],[1,2],[2,0],[2,1],[2,2]],div:2,hdiv:1});
   Z2_T(B,-3.9,2.7,K,'NORMAL (canonical) FORM',{b:1,sz:18,c:COL.pink});
   Z2_T(B,-1.4,.825,K,'[ Iᵣ | 0 ]',{b:1,sz:20,c:COL.teal,a:'left'});Z2_T(B,-1.4,-.45,K,'[ 0  | 0 ]',{b:1,sz:20,c:COL.gray,a:'left'});
   Z2_T(B,-3.9,-1.95,K,'size of Iᵣ = rank r',{b:1,sz:20,c:COL.red});
   Z2_box(B,-3.9,-3.45,K,6.0,1.85,.3,COL.green,.14);
   Z2_L(B,-3.9,-2.9,K,[['Exam trace:',{b:1,sz:17,c:COL.green}],['write each row operation',{sz:15}],['missing op = lost mark',{b:1,sz:15,c:COL.red}]],.55);
   Z2_T(B,3.6,2.45,K,'RANK BY INSPECTION RULES',{b:1,sz:18,c:COL.green});
   const rules=[['Row echelon:','count the non-zero rows'],['Normal form:','size of the Iᵣ block'],['Any m×n matrix:','rank ≤ min(m, n)'],['Row AND column ops:','both keep the rank']];
   rules.forEach((r,k)=>{const yy=1.5-k*1.45;Z2_box(B,3.6,yy,K,5.2,1.3,.3,COL.teal,.14);Z2_L(B,3.6,yy+.25,K,[[r[0],{b:1,sz:16}],[r[1],{sz:15,c:COL.ink}]],.5)});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,yy=1.5-k*1.45;Z2_box(b,3.6,yy,K,5.2,1.3,.3,COL.red,.28);
    Z2_L(b,3.6,yy+.25,K,[[rules[k][0],{b:1,sz:16,c:COL.red}],[rules[k][1],{sz:15,c:COL.red}]],.5);
    const j=Math.floor(t/.65)%2;Z2_hi(b,m.at(j,j),1,COL.red,18,.8,.65)});
  }},
 {conv:true,tp:3,t:'Consistency of AX = B: compare r(A) with r([A | B])',
  d:'A system AX = B is consistent exactly when rank(A) = rank([A | B]) (Rouché–Capelli). Reduce the augmented matrix [A | B] as one array so the same row operations serve both ranks, then compare. Equal ranks equal to n give a unique solution; equal ranks below n give infinitely many with n − r free parameters (set x₃ = k and express the rest); unequal ranks mean no solution. Homogeneous AX = 0 is always consistent.',
  draw(B,i){const K=.31;
   const ch=[['System AX = B','n unknowns, m eqns',COL.teal],['Compute both ranks','r(A) and r([A | B])',COL.gold],['compare r(A), r([A|B])','Rouché–Capelli test',COL.teal]],cx=[-4.4,0,4.4];
   ch.forEach((c,k)=>{const x=cx[k];Z2_box(B,x,2.1,K,3.1,1.5,.5,c[2],.2);Z2_T(B,x,2.42,K,c[0],{b:1,sz:17,c:k===1?COL.red:COL.ink});Z2_T(B,x,1.8,K,c[1],{sz:14,c:COL.gray});if(k<2)Z2_arr(B,x+1.75,cx[k+1]-1.75,2.1,K)});
   const rows=[['r(A) ≠ r([A|B])','e.g. x+y=2, 2x+2y=5','INCONSISTENT','no solution','“a row says 0 = 1”',COL.red],
    ['r(A) = r([A|B]) = n','write one answer vector','CONSISTENT','UNIQUE solution','n = number of unknowns',COL.green],
    ['r(A) = r([A|B]) < n','set x₃ = k, express rest','CONSISTENT','INFINITE solutions','n − r free parameters',COL.pink]];
   rows.forEach((r,k)=>{const yy=.6-k*1.4;Z2_box(B,0,yy,K,12.0,1.35,.3,r[5],.13);Z2_num(B,-6.0,yy,K,k+1,r[5]);
    Z2_T(B,-3.1,yy+.3,K,r[0],{b:1,sz:18});Z2_T(B,-3.1,yy-.34,K,r[1],{sz:14,c:COL.gray});
    Z2_T(B,.7,yy+.3,K,r[2],{b:1,sz:19,c:r[5]});Z2_T(B,.7,yy-.34,K,r[3],{sz:15,c:r[5]});
    Z2_T(B,4.4,yy+.3,K,r[4],{sz:15,c:COL.ink})});
   Z2_L(B,0,-3.2,K,[['Homogeneous AX = 0:',{b:1,sz:17,c:COL.green}],['always consistent, X = 0',{sz:15}],['non-trivial only if r(A) < n',{sz:15,c:COL.red}]],.6);
   B.dyn((t,b)=>{const k=Math.floor(t/2)%3,w=(t%2)/2,yy=.6-k*1.4;Z2_box(b,0,yy,K,12.0,1.35,.3,COL.red,.22);Z2_num(b,-6.0,yy,K,k+1,COL.red);
    Z2_T(b,.7,yy+.3,K,rows[k][2],{b:1,sz:19,c:COL.red});Z2_box(b,cx[k],2.1,K,3.1,1.5,.5,COL.red,.14);Z2_T(b,cx[k],2.42,K,ch[k][0],{b:1,sz:17,c:COL.red});
    const x=k<2?lerp(cx[k]+1.75,cx[k+1]-1.75,Math.min(1,w*1.5)):cx[2]-1.75;b.D([x,2.1+K*x,0],.15,{f:COL.gold})});
  }},
 {conv:true,tp:3,t:'Rouché–Capelli worked: x+y=2 with three second equations',
  d:'Reduce [A | B] as one matrix and read off both ranks. With x + y = 2, a second equation 2x + 2y = 5 reduces to the row 0 = 1: r(A) = 1 but r([A|B]) = 2, so the system is inconsistent. 2x + 2y = 4 reduces to 0 = 0: both ranks are 1 < n = 2, giving infinitely many solutions with x = k, y = 2 − k, one free parameter. x − y = 0 keeps rank 2 = n: the unique solution x = y = 1.',
  draw(B,i){const K=.31,X=[-4.2,0,4.2];
   const S=[{A:[[1,1,2],[2,2,5]],R:[[1,1,2],[0,0,1]],op:'R₂ → R₂ − 2R₁',cap:'x+y=2, 2x+2y=5',rk:'r(A) = 1,  r([A|B]) = 2',vd:['INCONSISTENT','a row says 0 = 1'],c:COL.red},
    {A:[[1,1,2],[2,2,4]],R:[[1,1,2],[0,0,0]],op:'R₂ → R₂ − 2R₁',cap:'x+y=2, 2x+2y=4',rk:'r = 1 = 1 < n = 2',vd:['INFINITE solutions','x = k,  y = 2 − k'],c:COL.green},
    {A:[[1,1,2],[1,-1,0]],R:[[1,1,2],[0,-2,-2]],op:'R₂ → R₂ − R₁',cap:'x+y=2, x−y=0',rk:'r = 2 = 2 = n',vd:['UNIQUE solution','x = 1,  y = 1'],c:COL.teal}];
   const ms=S.map((s,k)=>{Z2_T(B,X[k],2.85,K,s.cap,{b:1,sz:15,c:COL.gray});
    Z2_mat(B,X[k],1.7,K,s.A,{cw:.95,ch:.75,div:2});B.A([X[k],.5+K*X[k],0],[X[k],-.15+K*X[k],0],{c:COL.ink,w:2.4});
    Z2_T(B,X[k]+.4,-.02,K,s.op,{sz:14,c:COL.ink,a:'left'});
    const m=Z2_mat(B,X[k],-1.1,K,s.R,{cw:.95,ch:.75,div:2,zero:s.R[1].map((v,c)=>v===0&&c<2?[1,c]:null).filter(Boolean)});
    Z2_L(B,X[k],-2.75,K,[[s.rk,{b:1,sz:15}],[s.vd[0],{b:1,sz:17,c:s.c}],[s.vd[1],{sz:15,c:s.c}]],.58);return m});
   B.dyn((t,b)=>{const k=Math.floor(t/2)%3,w=(t%2)/2,x=X[k],yy=lerp(.5,-.15,Math.min(1,w*1.6));
    b.D([x,yy+K*x,0],.14,{f:COL.gold});ms[k].P.slice(3).forEach((p,j)=>Z2_hi(b,p,S[k].R[1][j],COL.red,18,.8,.58));
    Z2_T(b,x,-3.33,K,S[k].vd[0],{b:1,sz:17,c:COL.red})});
  }},
 {conv:true,tp:4,t:'Eigenvalues → Cayley–Hamilton → Diagonalization: the chain',
  d:'Eigenvalues are the roots of the characteristic equation |A − λI| = 0; for a 2×2 matrix it is λ² − (trace)λ + det = 0, and its roots λ₁, λ₂ are the eigenvalues. Cayley–Hamilton replaces λ by A: A² − (tr A)A + (det A)I = 0, a machine for powers and the inverse. Diagonalization writes A = P D P⁻¹, with the eigenvectors as the columns of P and the eigenvalues on the diagonal of D. Follow the dot: this is the order to write them.',
  draw(B,i){const K=.31,X=[-4.2,0,4.2];
   const bl=[['1. CHARACTERISTIC EQ.',COL.teal,[['|A − λI| = 0',{b:1,sz:20}],['for 2×2: λ² − (tr)λ',{sz:15}],['+ det = 0',{sz:15}],['λ₁, λ₂: the eigenvalues',{sz:15,c:COL.gray}]]],
    ['2. CAYLEY–HAMILTON',COL.green,[['A obeys its own equation',{sz:15}],['A² − (tr A)A',{sz:15}],['+ (det A)I = 0',{b:1,sz:17}],['find A³, A⁴ … and A⁻¹',{sz:15,c:COL.gray}]]],
    ['3. DIAGONALIZATION',COL.pink,[['A = P D P⁻¹',{b:1,sz:22}],['P columns = eigenvectors',{sz:15}],['D diagonal = eigenvalues',{sz:15}]]]];
   bl.forEach((c,k)=>{Z2_box(B,X[k],.25,K,3.3,3.0,.9,c[1],.22);Z2_T(B,X[k],2.15,K,c[0],{b:1,sz:16,c:c[1]});Z2_L(B,X[k],1.3,K,c[2],.58)});
   B.dyn((t,b)=>{const u=(t%6)/3,k=Math.min(1,Math.floor(u)),w=u-Math.floor(u),x=lerp(X[k]+1.75,X[k+1]-1.75,Math.min(1,w*1.4));
    b.D([x,.25+K*x,0],.16,{f:COL.gold});const j=Math.min(2,k+(w>.5?1:0));Z2_box(b,X[j],.25,K,3.3,3.0,.9,COL.red,.14);Z2_T(b,X[j],2.15,K,bl[j][0],{b:1,sz:16,c:COL.red});
    b.A([X[k]+1.7,.25+K*(X[k]+1.7),0],[X[k+1]-1.7,.25+K*(X[k+1]-1.7),0],{c:COL.gold,w:4})});
  }},
 {conv:true,tp:5,t:'Worked chain: λ² − 5λ + 6 = 0 → A³ = 19A − 30I, A⁻¹',
  d:'Cayley–Hamilton says a square matrix satisfies its own characteristic equation. With trace 5 and determinant 6, λ² − 5λ + 6 = 0 gives λ = 2, 3, so A² − 5A + 6I = 0. Multiply by A: A³ = 5A² − 6A = 19A − 30I. Multiply by A⁻¹ and rearrange: A⁻¹ = (5I − A)/6. For powers use Aᵏ = P Dᵏ P⁻¹ with Dᵏ = diag(λ₁ᵏ, λ₂ᵏ). The example matrix A = [[1,1],[−2,4]] checks every line.',
  draw(B,i){const K=.31;
   Z2_T(B,-4.2,3.05,K,'e.g. A with λ = 2, 3',{b:1,sz:16,c:COL.gray});
   const LY=[1.95,0,-1.95],Ms=[[[1,1],[-2,4]],[[-1,5],[-10,14]],[[-11,19],[-38,46]]],ms=Ms.map((M,k)=>Z2_mat(B,-4.9,LY[k],K,M,{cw:1,ch:.75,nc:k?COL.gray:COL.ink}));
   const lb=[['A',{b:1,sz:20}],['A² = 5A − 6I',{b:1,sz:17,c:COL.gray}],['A³ = 19A − 30I',{b:1,sz:17,c:COL.gray}]];lb.forEach((l,k)=>Z2_T(B,-3.6,LY[k],K,l[0],Object.assign({a:'left'},l[1])));
   Z2_T(B,2.4,2.75,K,'worked chain (in order)',{b:1,sz:17,c:COL.red});
   const cr=[['λ² − 5λ + 6 = 0 → λ = 2, 3','char. eq. (tr 5, det 6)'],['C-H: A² − 5A + 6I = 0','A³ = 5A² − 6A = 19A − 30I'],['× A⁻¹: A − 5I + 6A⁻¹ = 0','A⁻¹ = (5I − A)/6'],['power: Aᵏ = P Dᵏ P⁻¹','Dᵏ = diag(λ₁ᵏ, λ₂ᵏ)']];
   cr.forEach((c,k)=>{const yy=1.7-k*1.25;Z2_box(B,2.4,yy,K,5.6,1.15,.3,COL.gold,.14);Z2_T(B,2.4,yy+.22,K,c[0],{b:1,sz:17});Z2_T(B,2.4,yy-.26,K,c[1],{b:1,sz:15,c:k===0?COL.gray:COL.red})});
   Z2_L(B,2.4,-3.2,K,[['distinct λ ⇒ diagonalizable',{b:1,sz:17,c:COL.green}],['repeated λ may work too:',{sz:15,c:COL.gray}],['with enough eigenvectors',{sz:15,c:COL.gray}]],.55);
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,yy=1.7-k*1.25;Z2_box(b,2.4,yy,K,5.6,1.15,.3,COL.red,.26);Z2_T(b,2.4,yy+.22,K,cr[k][0],{b:1,sz:17,c:COL.red});
    const j=Math.max(0,k-1);ms[j].P.forEach((p,q)=>Z2_hi(b,p,Ms[j][q>>1][q&1],COL.red,18,.84,.57));b.D([-2.4,LY[j]+.5+K*-2.4,0],.14,{f:COL.gold})});
  }},
 {conv:true,tp:6,t:'Diagonalization: A = P D P⁻¹, and Aᵏ = P Dᵏ P⁻¹',
  d:'Stack the eigenvectors as columns of P and the eigenvalues on the diagonal of D, and A = P D P⁻¹: similarity by P turns A into a diagonal matrix. For the example (e.g. A = [[1,1],[−2,4]]), λ = 2 gives X₁ = [1, 1] and λ = 3 gives X₂ = [1, 2], so P = [[1,1],[1,2]] and D = diag(2, 3); multiply out and A reappears. Then Aᵏ = P Dᵏ P⁻¹. Distinct eigenvalues guarantee this works; a repeated one needs enough independent eigenvectors.',
  draw(B,i){const K=.31,X=[-4.6,-1.6,1.4,4.4];
   const P=Z2_mat(B,X[0],1.0,K,[[1,1],[1,2]],{cw:.9,ch:.75,f:COL.teal}),D=Z2_mat(B,X[1],1.0,K,[[2,0],[0,3]],{cw:.9,ch:.75,teal:[[0,0],[1,1]],zero:[[0,1],[1,0]]});
   Z2_mat(B,X[2],1.0,K,[[2,-1],[-1,1]],{cw:.9,ch:.75,f:COL.teal});Z2_mat(B,X[3],1.0,K,[[1,1],[-2,4]],{cw:.9,ch:.75,hl:[[0,0],[0,1],[1,0],[1,1]]});
   [['P',X[0]],['D',X[1]],['P⁻¹',X[2]],['A = P D P⁻¹',X[3]]].forEach(l=>Z2_T(B,l[1],2.35,K,l[0],{b:1,sz:18,c:l[0][0]==='A'?COL.red:COL.ink}));
   [['×',-3.1],['×',-.1],['=',2.9]].forEach(s=>Z2_T(B,s[1],1.0,K,s[0],{b:1,sz:24}));
   Z2_L(B,-3.2,-.75,K,[['P columns = eigenvectors',{b:1,sz:17,c:COL.teal}],['X₁ = [1, 1] (λ = 2)',{sz:15}],['X₂ = [1, 2] (λ = 3)',{sz:15}],['D diagonal = eigenvalues',{sz:15,c:COL.gray}]],.6);
   Z2_L(B,3.2,-.75,K,[['power: Aᵏ = P Dᵏ P⁻¹',{b:1,sz:17}],['Dᵏ = diag(λ₁ᵏ, λ₂ᵏ)',{b:1,sz:15,c:COL.red}],['distinct λ ⇒ diagonalizable',{b:1,sz:16,c:COL.green}],['repeated λ may work too:',{sz:15,c:COL.gray}],['with enough eigenvectors',{sz:15,c:COL.gray}]],.6);
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%2;
    Z2_hi(b,P.at(0,k),k?1:1,COL.red,18,.76,.58);Z2_hi(b,P.at(1,k),k?2:1,COL.red,18,.76,.58);Z2_hi(b,D.at(k,k),k?3:2,COL.red,18,.76,.58);
    b.D([P.at(0,k)[0],P.at(0,k)[1]+.5,0],.12,{f:COL.gold});b.D([D.at(k,k)[0],D.at(k,k)[1]+.5,0],.12,{f:COL.gold});
    Z2_T(b,-3.2,-1.35-k*.6,K,k?'X₂ = [1, 2] (λ = 3)':'X₁ = [1, 1] (λ = 2)',{sz:15,b:1,c:COL.red})});
  }},
 {conv:true,tp:7,t:'Quadratic form Q = XᵀAX: the form, its matrix, four natures',
  d:'A quadratic form Q = XᵀAX = ax² + 2hxy + by² has a symmetric matrix: a and b on the diagonal, half the cross-term coefficient h in each off-diagonal cell. The eigenvalues λ₁, λ₂ of that matrix decide everything. Both positive: positive definite, Q > 0 for every X ≠ 0. Both negative: negative definite. Opposite signs: indefinite, Q takes both signs. One eigenvalue zero: semi-definite, with a degenerate direction.',
  draw(B,i){const K=.31;
   Z2_box(B,-4.0,.65,K,4.4,3.9,.4,COL.teal,.14);Z2_T(B,-4.0,2.2,K,'THE FORM',{b:1,sz:17,c:COL.teal});
   Z2_T(B,-4.0,1.7,K,'Q = a x² + 2h xy + b y²',{b:1,sz:18});
   const m=Z2_mat(B,-5.1,.85,K,[['a','h'],['h','b']],{cw:.8,ch:.7,sz:18});
   Z2_T(B,-3.9,.85,K,'A (symmetric)',{sz:15,c:COL.gray,a:'left'});Z2_T(B,-4.0,-1.0,K,'λ₁, λ₂ decide everything',{sz:15,c:COL.red,b:1});
   const rows=[['λ₁ > 0, λ₂ > 0','POSITIVE DEFINITE','Q > 0 for all X ≠ 0',COL.green],['λ₁ < 0, λ₂ < 0','NEGATIVE DEFINITE','Q < 0 for all X ≠ 0',COL.red],['λ₁, λ₂: opposite signs','INDEFINITE','Q takes both signs',COL.pink],['one λ = 0','SEMI-DEFINITE','degenerate direction',COL.gray]];
   rows.forEach((r,k)=>{const yy=1.75-k*1.5;Z2_box(B,2.9,yy,K,6.0,1.35,.3,r[3],.13);Z2_T(B,1.3,yy+.25,K,r[0],{b:1,sz:15});Z2_T(B,4.3,yy+.25,K,r[1],{b:1,sz:16,c:r[3]});Z2_T(B,2.9,yy-.25,K,r[2],{sz:14,c:COL.gray})});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,yy=1.75-k*1.5;Z2_box(b,2.9,yy,K,6.0,1.35,.3,COL.red,.22);Z2_T(b,4.3,yy+.25,K,rows[k][1],{b:1,sz:16,c:COL.red});
    const q=m.P[k];Z2_hi(b,q,['a','h','h','b'][k],COL.red,18,.68,.54)});
  }},
 {conv:true,tp:7,t:'Worked: Q = 2x² + 4xy + 5y² is positive definite',
  d:'Classify by eigenvalues without completing the square. For Q = 2x² + 4xy + 5y² the matrix is A = [2 2; 2 5]; the characteristic equation λ² − 7λ + 6 = (λ − 1)(λ − 6) = 0 gives λ = 1 and 6 (they add to the trace 7 and multiply to the determinant 6). Both positive, so Q is positive definite: the bowl sits above Q = 0 for every X ≠ 0. Its canonical form is y₁² + 6y₂², rank 2 (two non-zero λ), index 0 (no negative λ).',
  draw(B,i){const K=.31;
   Z2_T(B,-4.2,2.75,K,'Q = 2x² + 4xy + 5y²',{b:1,sz:19});
   Z2_mat(B,-4.6,1.55,K,[[2,2],[2,5]],{cw:.9,ch:.75});Z2_T(B,-3.2,1.55,K,'A = [2 2; 2 5]',{b:1,sz:15,a:'left'});
   Z2_L(B,-4.2,-.1,K,[['λ² − 7λ + 6 = 0',{b:1,sz:17}],['(λ − 1)(λ − 6) = 0',{sz:15}],['λ₁ = 1,  λ₂ = 6',{b:1,sz:20,c:COL.red}],['tr A = 7 = λ₁ + λ₂',{sz:15,c:COL.gray}],['det A = 6 = λ₁ λ₂',{sz:15,c:COL.gray}]],.6);
   const f=(x,z)=>{const u=x-2.4;return .12*(2*u*u+4*u*z+5*z*z)-2.4};B.W(f,[1.1,3.7],[-1.3,1.3],8,{c:COL.green,w:1.5});
   Z2_T(B,2.4,2.75,K,'POSITIVE DEFINITE',{b:1,sz:19,c:COL.green});Z2_T(B,2.4,2.15,K,'canonical form:',{sz:15,c:COL.gray});Z2_T(B,2.4,1.6,K,'Q = y₁² + 6y₂²',{b:1,sz:21,c:COL.red});
   Z2_T(B,2.4,1.05,K,'rank 2,  index 0',{b:1,sz:16,c:COL.ink});
   Z2_L(B,2.4,-3.35,K,[['Q > 0 for all X ≠ 0',{sz:15,c:COL.green}],['λ₁ = 1 along y₁,  λ₂ = 6 along y₂',{sz:14,c:COL.gray}]],.55);
   B.dyn((t,b)=>{const a=t*.9,x=1.15*cos(a),z=1.15*sin(a),y=f(2.4+x,z);b.D([2.4+x,y+.1,z],.16,{f:COL.red});b.L([[2.4,-2.4,0],[2.4+x,y,z]],{c:COL.red,w:1.2,d:[4,3]})});
  }},
 {conv:true,tp:7,t:'Orthogonal reduction X = CY: no cross term, rank and index',
  d:'Orthogonal reduction X = CY, with C orthogonal (CᵀC = I) and the unit eigenvectors of A as its columns, removes the cross term: Q = λ₁y₁² + λ₂y₂², the canonical form. The rank of the form is the number of non-zero eigenvalues and the index is the number of negative ones. The eigenvector directions are the principal axes of the conic Q = const. For 2×2, tr A = λ₁ + λ₂ and det A = λ₁λ₂ classify the form at a glance.',
  draw(B,i){const K=.31;
   Z2_T(B,-3.4,2.65,K,'ORTHOGONAL REDUCTION',{b:1,sz:18,c:COL.pink});
   Z2_L(B,-3.4,2.05,K,[['X = C Y,  C orthogonal',{b:1,sz:18}],['CᵀC = I; columns = unit',{sz:15}],['eigenvectors of A)',{sz:15}],['Q = λ₁ y₁² + λ₂ y₂²',{b:1,sz:20,c:COL.pink}],['no cross term;',{sz:15}],['coefficients are the λ’s',{sz:15}],['rank(A) = # non-zero λ',{b:1,sz:16,c:COL.ink}],['index = # negative λ',{b:1,sz:16,c:COL.ink}]],.58);
   // the conic Q = const for A = [2 2; 2 5] on a board that faces the camera; its axes are the eigenvector directions
   const bd=(u,v)=>[3.2+.825*u-.271*v,.15+K*3.2+.877*v,-.565*u-.395*v],a1=[-2,1],a2=[1,2],n1=1/sqrt(5),A=1.6,Bm=.65;
   const el=u=>bd(A*cos(u)*a1[0]*n1+Bm*sin(u)*a2[0]*n1,A*cos(u)*a1[1]*n1+Bm*sin(u)*a2[1]*n1);
   B.P([bd(-2.2,-1.45),bd(2.2,-1.45),bd(2.2,1.45),bd(-2.2,1.45)],{f:COL.gold,a:.12,c:COL.gold,w:1.2});
   B.F(el,0,2*PI,{c:COL.teal,w:2.8,seg:60});
   B.L([bd(-2.1*a1[0]*n1,-2.1*a1[1]*n1),bd(2.1*a1[0]*n1,2.1*a1[1]*n1)],{c:COL.red,d:[6,4],w:1.8});
   B.L([bd(-1.15*a2[0]*n1,-1.15*a2[1]*n1),bd(1.15*a2[0]*n1,1.15*a2[1]*n1)],{c:COL.pink,d:[6,4],w:1.8});
   B.T(bd(2.1*a1[0]*n1,2.1*a1[1]*n1),'y₁: X₁ = [−2, 1]',{sz:14,c:COL.red,b:1,dy:-14});
   B.T(bd(1.15*a2[0]*n1,1.15*a2[1]*n1),'y₂: X₂ = [1, 2]',{sz:14,c:COL.pink,b:1,dy:16});
   Z2_T(B,3.2,2.65,K,'principal axes:',{b:1,sz:18,c:COL.teal});Z2_T(B,3.2,2.1,K,'= eigenvector directions',{sz:15});
   Z2_L(B,3.2,-1.75,K,[['2×2 shortcut',{b:1,sz:16,c:COL.green}],['tr A = λ₁+λ₂,  det A = λ₁λ₂',{b:1,sz:15,c:COL.green}],['det > 0, tr > 0: positive',{sz:15}],['det < 0 ⇒ indefinite',{sz:15}],['det = 0 ⇒ semi-definite',{sz:15}]],.55);
   B.dyn((t,b)=>{const u=(t%5)/5*2*PI,p=el(u);
    b.D(p,.14,{f:COL.red});b.L([bd(0,0),p],{c:COL.red,w:1.4});const j=Math.floor(t/2.5)%2;
    b.L(j?[bd(-1.15*a2[0]*n1,-1.15*a2[1]*n1),bd(1.15*a2[0]*n1,1.15*a2[1]*n1)]:[bd(-2.1*a1[0]*n1,-2.1*a1[1]*n1),bd(2.1*a1[0]*n1,2.1*a1[1]*n1)],{c:COL.gold,w:3.4})});
  }}
);

/* ================= Unit 2: Differential Calculus — one variable — 2D topics 2.1–2.4 ================= */
(PACK['math:1']=PACK['math:1']||[]).push(
 {conv:true,tp:1,t:'Leibniz theorem: (uv)ₙ = Σ C(n,k) uₙ₋ₖ vₖ, binomial pattern',
  d:'The nth derivative of a product follows the binomial expansion: (uv)ₙ = Σ C(n,k) uₙ₋ₖ vₖ, where the derivatives on u fall as those on v rise, and C(n,k) = n!/(k!(n−k)!). The first term pairs uₙ with v⁰, each step drops one more u and raises v, and the last term is u with vₙ. Strategy: pick u as the factor that dies after a few derivatives (a polynomial) and v as the never-dying factor (eˣ, sin, cos), so the series stops by itself.',
  draw(B,i){const K=.11,X=[-4.65,-1.55,1.55,4.65];
   Z2_box(B,0,2.25,K,9.0,1.5,.4,COL.teal,.14);Z2_T(B,0,2.6,K,'(uv)ₙ = Σ C(n,k) uₙ₋ₖ vₖ',{b:1,sz:21,c:COL.teal});Z2_T(B,0,1.95,K,'C(n,k) = n! / (k!(n−k)!)',{sz:15});
   const cells=[['uₙ  v','pair uₙ with v⁰'],['uₙ₋₁  v₁','drop a u, raise v'],['uₙ₋₂  v₂','…'],['u  vₙ','last term: u, vₙ']];
   cells.forEach((c,k)=>{const cc=k%2?COL.pink:COL.green;Z2_box(B,X[k],.1,K,2.3,2.0,.5,cc,.18);Z2_T(B,X[k],.7,K,c[0],{b:1,sz:20,c:cc});Z2_T(B,X[k],.1,K,c[1],{sz:14,c:COL.ink});Z2_T(B,X[k],-.5,K,'C(n,'+k+')',{sz:14,c:COL.gray});if(k<3)Z2_arr(B,X[k]+1.25,X[k+1]-1.25,.1,K,{c:COL.gray,w:2})});
   Z2_L(B,0,-1.7,K,[['u = the dying factor,',{sz:16,c:COL.ink}],['v = the undying factor',{sz:16,c:COL.ink}],['(eˣ, sin, cos)',{sz:15,c:COL.gray}]],.55);
   B.dyn((t,b)=>{const k=Math.floor(t/1.0)%4,x=lerp(X[0],X[3],(t%4)/4),cc=k%2?COL.pink:COL.green;
    Z2_box(b,X[k],.1,K,2.3,2.0,.5,COL.red,.2);Z2_T(b,X[k],.7,K,cells[k][0],{b:1,sz:20,c:COL.red});b.D([x,1.3+K*x,0],.15,{f:COL.gold})});
  }},
 {conv:true,tp:1,t:'Standard result: yₙ of x²eˣ is eˣ(x² + 2nx + n(n−1))',
  d:'Take u = x², which has only two live derivatives, and v = eˣ, which never dies: every term with uₙ₋ₖ for k ≥ 3 vanishes, so the Leibniz series stops after three terms and yₙ = eˣ(x² + 2nx + n(n−1)). Other exam favourites: y = eˣ sin x has yₙ = (√2)ⁿ eˣ sin(x + nπ/4), and y = (ax+b)/(cx+d) has yₙ = (−1)ⁿ⁻¹ cⁿ⁻¹ n! (cx+d)⁻ⁿ. Build these from y₁, y₂ and then prove them by Leibniz induction.',
  draw(B,i){const K=.11,X=[-4.5,-1.5,1.5,4.5];
   Z2_box(B,0,2.1,K,8.0,1.9,.4,COL.green,.14);Z2_T(B,0,2.65,K,'STANDARD RESULT',{b:1,sz:16,c:COL.green});Z2_T(B,0,2.1,K,'y = x² eˣ',{b:1,sz:17});Z2_T(B,0,1.5,K,'⇒  yₙ = eˣ(x² + 2nx + n(n−1))',{b:1,sz:17,c:COL.red});
   const tr=[['k = 0','C(n,0) · x² · eˣ','x² eˣ'],['k = 1','C(n,1) · 2x · eˣ','2nx eˣ'],['k = 2','C(n,2) · 2 · eˣ','n(n−1) eˣ'],['k ≥ 3','uₙ₋ₖ = 0','the series stops']];
   tr.forEach((c,k)=>{const cc=k===3?COL.gray:COL.teal;Z2_box(B,X[k],-.1,K,2.7,2.0,.5,cc,.16);Z2_T(B,X[k],.55,K,c[0],{b:1,sz:16,c:cc});Z2_T(B,X[k],0,K,c[1],{sz:14,c:COL.ink});Z2_T(B,X[k],-.6,K,c[2],{b:1,sz:14,c:k===3?COL.gray:COL.teal})});
   Z2_T(B,0,-1.55,K,'u = x² dies in two steps,  v = eˣ never does',{sz:15,c:COL.gray});
   Z2_box(B,0,-3.2,K,11.8,2.5,.4,COL.gold,.14);Z2_T(B,0,-2.25,K,'OTHER EXAM FAVOURITES',{b:1,sz:16,c:COL.red});
   Z2_L(B,-3.0,-2.85,K,[['y = eˣ sin x',{b:1,sz:15}],['yₙ = (√2)ⁿ eˣ sin(x + nπ/4)',{sz:14,c:COL.ink}]],.55);
   Z2_L(B,3.0,-2.85,K,[['y = (ax+b)/(cx+d)',{b:1,sz:15}],['yₙ = (−1)ⁿ⁻¹ cⁿ⁻¹n! (cx+d)⁻ⁿ',{sz:14,c:COL.ink}]],.55);
   Z2_T(B,0,-4.05,K,'build from y₁, y₂, then prove it by induction',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%4,cc=k===3?COL.gray:COL.teal;Z2_box(b,X[k],-.1,K,2.7,2.0,.5,COL.red,.22);Z2_T(b,X[k],.55,K,tr[k][0],{b:1,sz:16,c:COL.red});
    if(k<3)Z2_T(b,X[k],-.6,K,tr[k][2],{b:1,sz:14,c:COL.red});b.D([X[k]+1.0,1.25+K*(X[k]+1.0),0],.14,{f:COL.gold})});
  }},
 {conv:true,tp:2,t:'Rolle’s theorem: f(a) = f(b) forces a flat tangent at ξ',
  d:'Rolle needs three hypotheses: f continuous on the closed interval [a, b], differentiable on the open interval (a, b), and f(a) = f(b). Then some ξ in (a, b) has f′(ξ) = 0: the tangent there is parallel to the x-axis. Geometrically, equal endpoint heights force the smooth arc to level out somewhere at its top. In a verification question, state all three hypotheses first, then find the ξ value.',
  draw(B,i){const K=.11,O=[-5.9,-.9],f=x=>2.4*(1-pow((x-2.9)/2.9,2)),g=(x,y)=>[O[0]+x,O[1]+y+K*(O[0]+x),0];
   B.P([g(-.45,-.55),g(6.25,-.55),g(6.25,3.1),g(-.45,3.1)],{f:COL.gold,a:.1,c:COL.gold,w:1.2});
   B.A(g(-.3,0),g(6.1,0),{c:COL.gray,w:1.6});B.A(g(0,-.3),g(0,2.95),{c:COL.gray,w:1.6});
   B.F(x=>g(x,f(x)),0,5.8,{c:COL.teal,w:3,seg:60});
   B.L([g(0,f(0)),g(5.8,f(5.8))],{c:COL.gray,d:[5,4],w:1.4});
   B.L([g(2.2,f(2.9)),g(3.6,f(2.9))],{c:COL.red,w:3.2});
   B.D(g(0,f(0)),.13,{f:COL.red});B.D(g(5.8,f(5.8)),.13,{f:COL.red});B.D(g(2.9,f(2.9)),.15,{f:COL.red});
   B.T(g(0,-.45),'a',{b:1,sz:18});B.T(g(5.8,-.45),'b',{b:1,sz:18});B.T(g(2.9,-.45),'ξ',{b:1,sz:18,c:COL.red});
   B.T(g(2.9,f(2.9)+.6),'tangent at ξ:  f′(ξ) = 0',{b:1,sz:16,c:COL.red});B.T(g(4.5,f(0)+.5),'f(a) = f(b)',{sz:15,c:COL.gray});
   Z2_T(B,3.2,2.3,K,'ROLLE: f(a) = f(b)',{b:1,sz:19,c:COL.teal});
   Z2_box(B,3.2,.6,K,5.0,2.6,.4,COL.teal,.14);
   Z2_L(B,3.2,1.55,K,[['needs:',{sz:14,c:COL.gray}],['continuous on [a, b]',{sz:15}],['differentiable in (a, b)',{sz:15}],['and f(a) = f(b)',{sz:15}]],.5);
   Z2_T(B,3.2,-.35,K,'f′(ξ) = 0,   ξ ∈ (a, b)',{b:1,sz:20,c:COL.red});
   Z2_L(B,3.2,-1.4,K,[['equal endpoint heights',{sz:15,c:COL.ink}],['⇒ a horizontal tangent',{b:1,sz:15,c:COL.ink}]],.55);
   B.dyn((t,b)=>{const x=5.8*((t%4.5)/4.5),p=g(x,f(x));b.D(p,.16,{f:COL.gold});const pl=1+.3*sin(t*3);
    b.L([g(2.9-.7*pl,f(2.9)),g(2.9+.7*pl,f(2.9))],{c:COL.red,w:4});b.D(g(2.9,f(2.9)),.17,{f:COL.red})});
  }},
 {conv:true,tp:3,t:'Lagrange’s mean value theorem: tangent parallel to the chord',
  d:'Lagrange’s mean value theorem needs f continuous on [a, b] and differentiable on (a, b). Then some ξ in (a, b) has f′(ξ) equal to the slope of the chord from A = (a, f(a)) to B = (b, f(b)): f(b) − f(a) = (b − a) f′(ξ). Watch the moving tangent: it is parallel to the chord exactly at ξ. Rolle is the special case f(a) = f(b), where the chord is flat.',
  draw(B,i){const K=.11,O=[-5.9,-2.3],f=x=>.8+.18*x+.045*x*x,fp=x=>.18+.09*x,g=(x,y)=>[O[0]+x,O[1]+y+K*(O[0]+x),0],xi=2.9;
   B.P([g(-.45,-.55),g(6.25,-.55),g(6.25,3.8),g(-.45,3.8)],{f:COL.gold,a:.1,c:COL.gold,w:1.2});
   B.A(g(-.3,0),g(6.1,0),{c:COL.gray,w:1.6});B.A(g(0,-.3),g(0,3.65),{c:COL.gray,w:1.6});
   B.F(x=>g(x,f(x)),0,5.8,{c:COL.teal,w:3,seg:60});
   B.L([g(0,f(0)),g(5.8,f(5.8))],{c:COL.pink,d:[6,4],w:2});
   B.L([g(xi-1.5,f(xi)-1.5*fp(xi)),g(xi+1.5,f(xi)+1.5*fp(xi))],{c:COL.red,w:3.2});
   B.D(g(0,f(0)),.13,{f:COL.red});B.D(g(5.8,f(5.8)),.13,{f:COL.red});B.D(g(xi,f(xi)),.15,{f:COL.red});
   B.T(g(0,-.45),'A (a)',{b:1,sz:16});B.T(g(5.8,-.45),'B (b)',{b:1,sz:16});B.T(g(xi,-.45),'ξ',{b:1,sz:18,c:COL.red});
   B.T(g(1.0,1.0),'chord A → B',{b:1,sz:15,c:COL.pink});B.T(g(xi+.3,f(xi)+.9),'tangent at ξ ∥ chord',{b:1,sz:15,c:COL.red});
   Z2_T(B,3.2,2.55,K,'LAGRANGE: slope theorem',{b:1,sz:19,c:COL.green});
   Z2_L(B,3.2,2.05,K,[['chord slope=[f(b)−f(a)]/(b−a)',{sz:15,c:COL.ink}],['f′(ξ) = chord slope  somewhere',{b:1,sz:16}],['f(b) − f(a) = (b − a) f′(ξ)',{b:1,sz:18,c:COL.red}]],.6);
   Z2_box(B,3.2,-1.0,K,5.0,1.4,.4,COL.green,.14);
   Z2_L(B,3.2,-.75,K,[['Rolle: the special case',{sz:15,c:COL.ink}],['f(a) = f(b):  flat chord',{sz:15,c:COL.ink}]],.55);
   Z2_L(B,3.2,-2.3,K,[['needs: continuous on [a, b],',{sz:14,c:COL.gray}],['differentiable on (a, b)',{sz:14,c:COL.gray}]],.5);
   B.dyn((t,b)=>{const u=(t%5.5)/5.5,x=5.8*u,y=f(x),m=fp(x);b.D([O[0]+x,O[1]+y+K*(O[0]+x),0],.16,{f:COL.gold});
    const nl=1/sqrt(1+m*m);b.L([g(x-1.3*nl,y-1.3*m*nl),g(x+1.3*nl,y+1.3*m*nl)],{c:COL.gold,w:2.6});const on=abs(x-xi)<.35;
    b.L([g(xi-1.5,f(xi)-1.5*fp(xi)),g(xi+1.5,f(xi)+1.5*fp(xi))],{c:on?COL.gold:COL.red,w:on?5:3.2})});
  }},
 {conv:true,tp:4,t:'Cauchy’s mean value theorem: two functions, one ξ',
  d:'Cauchy’s mean value theorem takes two functions f and g, both continuous on [a, b] and differentiable on (a, b) with g′(x) ≠ 0 inside: then some ξ satisfies [f(b) − f(a)]/[g(b) − g(a)] = f′(ξ)/g′(ξ). Lagrange is recovered when g(x) = x. In verification questions state the hypotheses first, then find the ξ value: those lines carry marks. The standard trap: f(x) = |x| on [−1, 1] is not differentiable at 0, so Rolle does not apply.',
  draw(B,i){const K=.11,O=[-5.9,-2.3],f=x=>.8+.18*x+.045*x*x,fp=x=>.18+.09*x,gg=x=>.6+.3*x+.02*x*x,gp=x=>.3+.04*x,g=(x,y)=>[O[0]+x,O[1]+y+K*(O[0]+x),0],xi=2.87;
   B.P([g(-.45,-.55),g(6.25,-.55),g(6.25,3.8),g(-.45,3.8)],{f:COL.gold,a:.1,c:COL.gold,w:1.2});
   B.A(g(-.3,0),g(6.1,0),{c:COL.gray,w:1.6});B.A(g(0,-.3),g(0,3.65),{c:COL.gray,w:1.6});
   B.F(x=>g(x,f(x)),0,5.8,{c:COL.teal,w:3,seg:60});B.F(x=>g(x,gg(x)),0,5.8,{c:COL.gold,w:2.2,d:[6,4],seg:60});
   B.L([g(0,f(0)),g(5.8,f(5.8))],{c:COL.teal,d:[4,4],w:1.4});B.L([g(0,gg(0)),g(5.8,gg(5.8))],{c:COL.gold,d:[4,4],w:1.4});
   B.L([g(xi-1.3,f(xi)-1.3*fp(xi)),g(xi+1.3,f(xi)+1.3*fp(xi))],{c:COL.red,w:3});
   B.D(g(xi,f(xi)),.15,{f:COL.red});B.D(g(xi,gg(xi)),.15,{f:COL.red});
   B.T(g(0,-.45),'a',{b:1,sz:16});B.T(g(5.8,-.45),'b',{b:1,sz:16});B.T(g(xi,-.45),'ξ',{b:1,sz:18,c:COL.red});
   B.T(g(4.9,4.0),'f (solid),  g (dashed)',{sz:14,c:COL.gray});B.T(g(xi+.3,f(xi)+.8),'tangent to f at ξ',{b:1,sz:14,c:COL.red});
   Z2_T(B,3.2,2.5,K,'CAUCHY: two functions',{b:1,sz:19,c:COL.pink});
   Z2_L(B,3.2,1.9,K,[['[f(b)−f(a)]/[g(b)−g(a)]',{b:1,sz:17}],['= f′(ξ) / g′(ξ)',{b:1,sz:20,c:COL.red}],['g′(ξ) ≠ 0 on (a, b);',{sz:15,c:COL.ink}],['Lagrange when g(x) = x',{sz:15,c:COL.ink}]],.58);
   Z2_box(B,3.2,-1.1,K,5.0,1.8,.4,COL.green,.14);
   Z2_L(B,3.2,-.72,K,[['verification: hypotheses',{b:1,sz:15,c:COL.green}],['FIRST, then find the ξ value',{sz:14}],['hypothesis lines = marks',{sz:14}]],.5);
   Z2_box(B,3.2,-3.25,K,5.0,2.1,.4,COL.red,.14);
   Z2_L(B,3.2,-2.55,K,[['Typical trap: f(x) = |x|',{b:1,sz:15,c:COL.red}],['on [−1, 1]: fails at 0 —',{sz:14}],['not differentiable at 0,',{sz:14}],['so Rolle does not apply',{sz:14}]],.46);
   B.dyn((t,b)=>{const u=(t%5)/5,x=5.8*u,y=f(x),m=fp(x),p=g(x,y);b.D(p,.16,{f:COL.gold});const nl=1/sqrt(1+m*m);b.L([g(x-1.1*nl,y-1.1*m*nl),g(x+1.1*nl,y+1.1*m*nl)],{c:COL.gold,w:2.4});
    b.D(g(u*5.8,gg(u*5.8)),.13,{f:COL.gold})});
  }},
 {conv:true,tp:5,t:'L’Hôpital: only 0/0 and ∞/∞ qualify; convert the rest',
  d:'L’Hôpital’s rule applies directly only to the forms 0/0 and ∞/∞: then lim f/g = lim f′/g′, differentiating the numerator and the denominator separately. Every other indeterminate form must first be converted to a quotient: 0·∞ becomes ∞/(1/0), ∞−∞ goes over a common denominator, and 1^∞, 0⁰ and ∞⁰ all go through e^(lim g·ln f), with the master form lim f^g = e^(lim (f−1)g) for 1^∞. Convert first, then differentiate.',
  draw(B,i){const K=.11;
   const F=[['0/0','direct',COL.teal],['∞/∞','direct',COL.teal],['0·∞','= ∞/(1/0)',COL.pink],['∞−∞','common denominator',COL.pink],['1^∞','e^(lim (f−1)·g)',COL.gold],['0⁰','e^(lim g·ln f)',COL.gold],['∞⁰','e^(lim g·ln f)',COL.gold]];
   const pos=k=>[k<4?-3.1:3.1,1.75-(k%4)*1.45];
   Z2_T(B,-3.1,2.65,K,'quotient forms',{b:1,sz:17,c:COL.teal});Z2_T(B,3.1,2.65,K,'exponential forms',{b:1,sz:17,c:COL.gold});
   F.forEach((c,k)=>{const p=pos(k);Z2_box(B,p[0],p[1],K,5.6,1.3,.4,c[2],.16);Z2_T(B,p[0],p[1]+.24,K,c[0],{b:1,sz:19,c:c[2]});Z2_T(B,p[0],p[1]-.25,K,c[1],{sz:15})});
   Z2_box(B,3.1,-2.6,K,5.6,1.3,.4,COL.red,.16);
   Z2_L(B,3.1,-2.25,K,[['convert first, then',{b:1,sz:15,c:COL.red}],['d/dx top & bottom separately',{sz:13,c:COL.ink}]],.5);
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%7,c=F[k],p=pos(k);Z2_box(b,p[0],p[1],K,5.6,1.3,.4,COL.red,.24);Z2_T(b,p[0],p[1]+.24,K,c[0],{b:1,sz:19,c:COL.red});
    Z2_T(b,p[0],p[1]-.25,K,c[1],{sz:15,b:1,c:COL.red});b.D([p[0]+2.0,p[1]+.24+K*(p[0]+2.0),0],.13,{f:COL.gold})});
  }},
 {conv:true,tp:5,t:'L’Hôpital worked: lim (1−cos x)/x² = 1/2 in two steps',
  d:'Watch the two-step chain. lim (1 − cos x)/x² as x → 0 is 0/0. Step 1: differentiate top and bottom separately, giving sin x / 2x (still 0/0). Step 2: again, giving cos x / 2, which is 1/2 on substituting x = 0. Never differentiate the quotient as a whole: that is the classic lost mark. When L’Hôpital loops forever, expand sin x, cos x, eˣ, ln(1+x) to the needed order instead (e.g. lim tan x / x = 1 in one line).',
  draw(B,i){const K=.11;
   const cr=[['WORKED:  lim (1 − cos x)/x²','as x → 0   [0/0]',2.3],['→  sin x / 2x','step 1: d/dx top and bottom',.75],['→  cos x / 2  →  1/2','step 2: substitute x = 0',-.8]];
   cr.forEach((c,k)=>{Z2_box(B,-2.7,c[2],K,5.6,1.4,.4,k===2?COL.red:COL.green,.14);Z2_T(B,-2.7,c[2]+.3,K,c[0],{b:1,sz:k===2?18:17,c:k===2?COL.red:k===0?COL.green:COL.ink});Z2_T(B,-2.7,c[2]-.3,K,c[1],{sz:14,c:COL.gray});if(k<2)B.A([-2.7,c[2]-.75+K*-2.7,0],[-2.7,c[2]-1.1+K*-2.7,0],{c:COL.ink,w:2.2})});
   Z2_L(B,-2.7,-2.05,K,[['never differentiate',{b:1,sz:16,c:COL.red}],['the QUOTIENT as a whole',{b:1,sz:16,c:COL.red}],['— the classic lost mark',{sz:15,c:COL.ink}]],.55);
   Z2_box(B,3.4,1.05,K,5.4,3.2,.4,COL.gold,.14);
   Z2_L(B,3.4,2.3,K,[['series version',{b:1,sz:16,c:COL.red}],['expand sin x, cos x,',{sz:15}],['eˣ, ln(1+x)',{sz:15}],['to the needed order —',{sz:15}],['works when L’Hôpital',{sz:15}],['loops forever',{sz:15}],['e.g. lim tan x / x = 1',{sz:13,c:COL.gray}]],.5);
   Z2_box(B,3.4,-2.75,K,5.4,2.7,.4,COL.teal,.14);
   Z2_L(B,3.4,-1.75,K,[['the chain',{b:1,sz:15,c:COL.teal}],['identify form → convert →',{sz:14}],['d/dx top and bottom →',{sz:14}],['substitute; repeat only',{sz:14}],['if still indeterminate',{sz:14}]],.46);
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%3,c=cr[k];Z2_box(b,-2.7,c[2],K,5.6,1.4,.4,COL.red,.24);Z2_T(b,-2.7,c[2]+.3,K,c[0],{b:1,sz:k===2?18:17,c:COL.red});
    b.D([-2.7+2.9,c[2]+.3+K*(-2.7+2.9),0],.14,{f:COL.gold})});
  }},
 {conv:true,tp:6,t:'Tangent and normal at P(x, y): slopes m and −1/m',
  d:'At a point of a curve the tangent has slope m = dy/dx and the normal has slope −1/m, so each is found by one substitution into the point-slope form: y − y₁ = m(x − x₁) and y − y₁ = (−1/m)(x − x₁). For a polar curve r = f(θ) the tangent angle satisfies tan φ = r dθ/dr, and the pedal distance from the pole to the tangent is p = r sin φ. Watch the point move along the parabola: the two lines stay perpendicular.',
  draw(B,i){const K=.11,O=[-3.5,-2.3],f=x=>.5*x*x,g=(x,y)=>[O[0]+x,O[1]+y+K*(O[0]+x),0],x0=1.2;
   B.P([g(-2.7,-.5),g(2.7,-.5),g(2.7,3.3),g(-2.7,3.3)],{f:COL.gold,a:.1,c:COL.gold,w:1.2});
   B.A(g(-2.6,0),g(2.6,0),{c:COL.gray,w:1.6});B.A(g(0,-.3),g(0,3.15),{c:COL.gray,w:1.6});
   B.F(x=>g(x,f(x)),-2.4,2.4,{c:COL.teal,w:3,seg:60});
   B.L([g(x0-1.5,f(x0)-1.5*x0),g(x0+1.5,f(x0)+1.5*x0)],{c:COL.red,d:[5,4],w:1.8});B.L([g(x0-.9,f(x0)+.9/x0),g(x0+.9,f(x0)-.9/x0)],{c:COL.pink,d:[5,4],w:1.8});
   B.D(g(x0,f(x0)),.15,{f:COL.red});B.T(g(x0+.55,f(x0)+.75),'P(x, y)',{b:1,sz:16,c:COL.red});
   B.T(g(x0+1.9,f(x0)+1.9*x0),'tangent: dy/dx = m',{b:1,sz:14,c:COL.red});B.T(g(x0-1.3,f(x0)+1.3/x0),'normal: −1/m',{b:1,sz:14,c:COL.pink});
   Z2_L(B,3.3,2.6,K,[['y − y₁ = m(x − x₁)',{b:1,sz:18}],['y − y₁ = (−1/m)(x − x₁)',{b:1,sz:18}],['polar tangent:',{sz:15,c:COL.gray}],['tan φ = r dθ/dr',{b:1,sz:17}],['⇒ p = r sin φ  (pedal)',{b:1,sz:17,c:COL.teal}]],.62);
   Z2_box(B,3.3,-1.3,K,5.4,1.4,.4,COL.teal,.14);
   Z2_L(B,3.3,-1.05,K,[['slope m = y′ at the point;',{sz:14}],['the normal swaps 0 and ∞',{sz:14,c:COL.gray}]],.5);
   B.dyn((t,b)=>{const x=-1.7+3.4*((t%6)/6),y=f(x),p=g(x,y);
    const nl=1/sqrt(1+x*x);b.L([g(x-1.4*nl,y-1.4*x*nl),g(x+1.4*nl,y+1.4*x*nl)],{c:COL.red,w:2.8});b.L([g(x-1.1*x*nl,y+1.1*nl),g(x+1.1*x*nl,y-1.1*nl)],{c:COL.pink,w:2.8});b.D(p,.17,{f:COL.gold})});
  }},
 {conv:true,tp:7,t:'Curvature κ = |y′′|/(1 + y′²)^(3/2), ρ = 1/κ and its circle',
  d:'Curvature measures how fast the tangent turns per unit arc length: κ = |y′′|/(1 + y′²)^(3/2), and the radius of curvature is ρ = 1/κ. The circle of curvature has radius ρ and its centre on the normal, at (x₁ − y′(1+y′²)/y′′, y₁ + (1+y′²)/y′′): it is the circle that fits the bend most tightly, and long questions ask for its equation. The chord of curvature parallel to the x-axis is 2ρ cos ψ. Watch the circle shrink where the parabola bends hardest.',
  draw(B,i){const K=.11,O=[-3.5,-2.9],f=x=>.5*x*x,g=(x,y)=>[O[0]+x,O[1]+y+K*(O[0]+x),0];
   B.P([g(-2.7,-.5),g(2.7,-.5),g(2.7,4.0),g(-2.7,4.0)],{f:COL.gold,a:.1,c:COL.gold,w:1.2});
   B.A(g(-2.6,0),g(2.6,0),{c:COL.gray,w:1.6});B.A(g(0,-.3),g(0,3.85),{c:COL.gray,w:1.6});
   B.F(x=>g(x,f(x)),-2.4,2.4,{c:COL.teal,w:3,seg:60});
   B.C(g(0,1),1,{n:'z',c:COL.gray,d:[5,4],w:1.6});B.L([g(0,0),g(0,1)],{c:COL.gray,d:[4,3],w:1.3});B.T(g(.2,.5),'ρ',{b:1,sz:18,c:COL.red});
   B.T(g(-2.3,3.4),'circle of curvature',{b:1,sz:14,c:COL.red});
   Z2_L(B,3.4,2.45,K,[['CURVATURE κ',{b:1,sz:19,c:COL.green}],['how fast a tangent turns',{sz:15,c:COL.gray}],['κ = |y′′| / (1 + y′²)^(3/2)',{b:1,sz:17}],['ρ = 1/κ   (radius of curvature)',{b:1,sz:16,c:COL.red}],['circle of curvature: radius ρ,',{sz:14}],['centre on the normal at',{sz:14}],['(x₁ − y′(1+y′²)/y′′,',{sz:14}],['y₁ + (1+y′²)/y′′)',{sz:14}],['chord of curvature (∥ x-axis)',{sz:14,c:COL.gray}],['= 2ρ cos ψ',{sz:14,c:COL.gray}]],.56);
   B.dyn((t,b)=>{const x=-.75+1.5*((t%6)/6),y=f(x),r=pow(1+x*x,1.5),c=g(x-x*(1+x*x),y+1+x*x),p=g(x,y),nl=1/sqrt(1+x*x);
    b.C(c,r,{n:'z',c:COL.red,w:2.2});b.L([g(x-1.3*x*nl,y+1.3*nl),g(x+1.3*x*nl,y-1.3*nl)],{c:COL.pink,d:[5,4],w:1.6});
    b.L([p,c],{c:COL.red,w:1.3});b.D(p,.17,{f:COL.gold});
    b.L([g(x-1.3*nl,y-1.3*x*nl),g(x+1.3*nl,y+1.3*x*nl)],{c:COL.gold,w:2.6})});
  }},
 {conv:true,tp:7,t:'Curvature of parametric and polar curves; the two anchors',
  d:'For a parametric curve x(t), y(t) use κ = (x′y′′ − y′x′′)/(x′² + y′²)^(3/2); for a polar curve r = f(θ) use κ = (r² + 2r′² − r r′′)/(r² + r′²)^(3/2). Police every answer with the two anchors: a straight line has y′′ = 0 so κ = 0 (the tangent never turns), and a circle of radius R has κ = 1/R (it turns exactly one radian per unit arc length). Any computed curvature that violates these is wrong.',
  draw(B,i){const K=.11,O=[.2,-2.6],g=(x,y)=>[O[0]+x,O[1]+y+K*(O[0]+x),0];
   B.P([g(-.5,-.5),g(6.3,-.5),g(6.3,4.2),g(-.5,4.2)],{f:COL.gold,a:.1,c:COL.gold,w:1.2});
   B.F(x=>g(x,.25*x+.4),-.3,6.1,{c:COL.teal,w:3});B.C(g(4.4,2.9),.9,{n:'z',c:COL.red,w:3});
   B.T(g(1.3,.25*1.3+.4+.4),'line: κ = 0',{b:1,sz:15,c:COL.teal});B.T(g(4.4,4.0),'circle: κ = 1/R',{b:1,sz:15,c:COL.red});B.T(g(5.4,2.9),'R',{sz:15,c:COL.red});
   Z2_L(B,-3.4,2.75,K,[['PARAMETRIC CURVES x(t), y(t)',{b:1,sz:16,c:COL.green}],['κ = (x′ y′′ − y′ x′′)',{b:1,sz:17}],['/ (x′² + y′²)^(3/2)',{b:1,sz:17}],['for r = f(θ):',{sz:15,c:COL.gray}],['κ = (r² + 2r′² − r r′′)',{b:1,sz:17,c:COL.teal}],['/ (r² + r′²)^(3/2)',{b:1,sz:17,c:COL.teal}],['straight line: κ = 0;',{b:1,sz:16,c:COL.ink}],['circle radius R: κ = 1/R',{b:1,sz:16,c:COL.ink}],['check with the anchors',{sz:14,c:COL.gray}]],.6);
   B.dyn((t,b)=>{const u=(t%5)/5,x=-.3+6.4*u;b.D(g(x,.25*x+.4),.16,{f:COL.gold});b.L([g(x-.8,.25*(x-.8)+.4),g(x+.8,.25*(x+.8)+.4)],{c:COL.gold,w:3});
    const a=t*1.3,c=g(4.4,2.9),p=g(4.4+.9*cos(a),2.9+.9*sin(a));b.D(p,.16,{f:COL.gold});b.L([c,p],{c:COL.gold,w:1.4});b.L([g(4.4+.9*cos(a)-.6*sin(a),2.9+.9*sin(a)+.6*cos(a)),g(4.4+.9*cos(a)+.6*sin(a),2.9+.9*sin(a)-.6*cos(a))],{c:COL.gold,w:3})});
  }}
);

/* ================= Unit 3: Differential Calculus — several variables — 2D topics 3.1–3.4 ================= */
(PACK['math:2']=PACK['math:2']||[]).push(
 {conv:true,tp:1,t:'Euler’s theorem: homogeneous degree n ⇒ x fₓ + y f_y = n f',
  d:'A function is homogeneous of degree n when f(tx, ty) = tⁿ f(x, y): every term has the same total degree. Euler’s theorem then says x fₓ + y f_y = n f, and for m variables Σ xᵢ fₓᵢ = n f. The picture shows a degree-2 surface: scaling x and y by t scales f by t², so the height on the surface grows quadratically as the point moves out along a ray. Check the degree first: the degree is the multiplier in the answer.',
  draw(B,i){const K=.33;
   Z2_box(B,-3.3,1.9,K,5.6,2.0,.5,COL.teal,.16);Z2_T(B,-3.3,2.55,K,'HOMOGENEOUS OF DEGREE n',{b:1,sz:16,c:COL.teal});Z2_T(B,-3.3,1.95,K,'f(tx, ty) = tⁿ f(x, y)',{b:1,sz:19});Z2_L(B,-3.3,1.3,K,[['test: every term of f',{sz:14,c:COL.gray}],['has total degree n',{sz:14,c:COL.gray}]],.45);
   Z2_arr(B,-.3,1.3,1.9,K,{c:COL.ink,w:2.6});
   Z2_box(B,3.5,1.9,K,5.0,2.0,.5,COL.green,.16);Z2_T(B,3.5,2.55,K,'EULER (first order)',{b:1,sz:16,c:COL.green});Z2_T(B,3.5,1.95,K,'x fₓ + y f_y = n f',{b:1,sz:21});Z2_T(B,3.5,1.2,K,'m variables: Σ xᵢ fₓᵢ = n f',{sz:14,c:COL.ink});
   // degree-2 surface z = x² + y² with its level circles; the height on a ray grows as t²
   const C=[0,-3.6,0],f=(x,z)=>{const u=x-C[0],v=z-C[2];return C[1]+.3*(u*u+v*v)};B.W(f,[-2.1,2.1],[-2.1,2.1],8,{c:COL.teal,w:1.3});
   [.9,1.5,2.0].forEach(r=>B.C([C[0],f(C[0]+r,C[2]),C[2]],r,{n:'y',c:COL.gray,w:1.2,d:[5,4]}));B.A([C[0]-2.4,C[1],C[2]],[C[0]+2.4,C[1],C[2]],{c:COL.gray,w:1.2});B.A([C[0],C[1],C[2]-2.4],[C[0],C[1],C[2]+2.4],{c:COL.gray,w:1.2});
   B.T([C[0]+2.6,C[1],C[2]],'x',{sz:15,c:COL.gray});B.T([C[0],C[1],C[2]+2.6],'y',{sz:15,c:COL.gray});
   B.T([2.9,-1.75,.0],'f = x² + y²: degree 2',{b:1,sz:15,c:COL.teal});
   B.T([-3.0,-2.75,1.6],'level curves f = c',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const w=(t%4)/4,sc=.3+1.6*w,q=[C[0]+sc,C[1],C[2]+sc],p=[q[0],f(q[0],q[2]),q[2]];
    b.L([[C[0],C[1],C[2]],q],{c:COL.gold,w:2});b.L([q,p],{c:COL.red,w:2.2});b.D(p,.16,{f:COL.red});
    const d=lerp(-.3,1.3,w);b.D([d,1.9+K*d,0],.15,{f:COL.gold})});
  }},
 {conv:true,tp:1,t:'Euler: proof sketch, second-order form, degree-0 example',
  d:'The proof is two lines: put X = tx, Y = ty in f(tx, ty) = tⁿ f(x, y), differentiate both sides with respect to t by the chain rule, then set t = 1. Applying Euler again to fₓ, which is homogeneous of degree n − 1, gives the second-order form x² fₓₓ + 2xy fₓᵧ + y² f_yy = n(n−1) f. Degree-0 forms such as (x+y)/(x−y), or u = f(y/x, z/x), satisfy x fₓ + y f_y = 0 directly.',
  draw(B,i){const K=.33;
   Z2_box(B,-3.3,.8,K,5.6,4.4,.5,COL.pink,.16);Z2_T(B,-3.3,2.75,K,'PROOF SKETCH (quote it)',{b:1,sz:16,c:COL.pink});
   Z2_L(B,-3.3,2.15,K,[['put X = tx, Y = ty in',{sz:14}],['f(tx, ty) = tⁿ f(x, y),',{sz:14}],['differentiate both sides',{sz:14}],['w.r.t. t, then set t = 1 —',{sz:14}],['chain rule gives Euler',{sz:14,c:COL.red,b:1}],['works for m variables',{sz:13,c:COL.gray}]],.5);
   Z2_box(B,3.4,1.7,K,5.2,2.2,.5,COL.red,.14);Z2_T(B,3.4,2.45,K,'SECOND-ORDER EXTENSION',{b:1,sz:16,c:COL.red});
   Z2_L(B,3.4,1.85,K,[['x² fₓₓ + 2xy fₓᵧ + y² f_yy',{b:1,sz:16}],['= n(n−1) f',{b:1,sz:17,c:COL.red}],['apply Euler again to fₓ',{sz:13,c:COL.gray}],['with degree n−1 (then n→n−1)',{sz:13,c:COL.gray}]],.48);
   Z2_box(B,3.4,-.8,K,5.2,2.2,.5,COL.green,.14);
   Z2_L(B,3.4,-.05,K,[['example: f = (x+y)/(x−y)',{b:1,sz:15,c:COL.green}],['→ degree 0 ⇒ x fₓ + y f_y = 0',{b:1,sz:14}],['check the degree FIRST —',{sz:13,c:COL.gray}],['it is the whole answer',{sz:13,c:COL.gray}]],.48);
   Z2_box(B,3.4,-3.2,K,5.2,1.8,.5,COL.gold,.16);
   Z2_L(B,3.4,-2.6,K,[['Composite trap:',{b:1,sz:15,c:COL.red}],['u = f(y/x, z/x): homogeneous',{sz:13}],['⇒ x uₓ + y u_y + z u_z = 0',{b:1,sz:14,c:COL.ink}],['by degree 0',{sz:13,c:COL.gray}]],.46);
   Z2_T(B,-3.3,-2.2,K,'x uₓ + y u_y + z u_z = n u',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4,c=[[-3.3,.8,5.6,4.4],[3.4,1.7,5.2,2.2],[3.4,-.8,5.2,2.2],[3.4,-3.2,5.2,1.8]][k];
    Z2_box(b,c[0],c[1],K,c[2],c[3],.5,COL.red,.2);b.D([c[0]+c[2]/2-.3,c[1]+c[3]/2-.3+K*(c[0]+c[2]/2-.3),0],.13,{f:COL.gold})});
  }},
 {conv:true,tp:2,t:'Limits in two variables: every path must give the same value',
  d:'A two-variable limit exists only when every approach path gives the same value. Watch two paths approach the origin: along y = mx the function xy/(x² + y²) tends to m/(1 + m²), which depends on m, so the limit does not exist; sin(x² + y²)/(x² + y²) tends to 1 on every path, so that limit exists. Curved paths such as y = kx² catch what straight paths miss. To disprove a limit, one path with a different value is enough.',
  draw(B,i){const K=.33,O=[-3.1,-1.6,.3],fl=(x,z)=>[O[0]+x,O[1],O[2]+z];
   B.P([fl(-3.6,-2.5),fl(3.6,-2.5),fl(3.6,2.5),fl(-3.6,2.5)],{f:COL.teal,a:.1,c:COL.teal,w:1.2});
   B.A(fl(-3.4,0),fl(3.4,0),{c:COL.gray,w:1.4});B.A(fl(0,-2.4),fl(0,2.4),{c:COL.gray,w:1.4});B.T(fl(3.55,0),'x',{sz:15,c:COL.gray});B.T(fl(0,2.6),'y',{sz:15,c:COL.gray});
   B.F(u=>fl(-3.2+3.2*u,-2.2+2.2*u),0,1,{c:COL.green,w:2.6,d:[6,4],seg:30});
   B.F(u=>fl(-3.2+3.2*u,-2.2+2.2*u*u),0,1,{c:COL.pink,w:2.6,d:[6,4],seg:30});
   B.D(fl(0,0),.16,{f:COL.red});B.A(fl(0,0),[O[0],O[1]+1.1,O[2]],{c:COL.red,w:2});
   B.T(fl(-3.1,-1.3),'path 1: y = m x',{b:1,sz:15,c:COL.green});B.T(fl(-1.9,.5),'path 2: y = k x²',{b:1,sz:15,c:COL.pink});
   B.T(fl(1.5,.5),'(0, 0) in question',{b:1,sz:15,c:COL.red});
   Z2_T(B,3.4,2.4,K,'two paths, two values',{b:1,sz:17,c:COL.ink});Z2_T(B,3.4,1.8,K,'⇒ LIMIT DOES NOT EXIST',{b:1,sz:20,c:COL.red});
   Z2_box(B,3.4,.3,K,5.2,1.9,.5,COL.red,.14);Z2_L(B,3.4,.6,K,[['xy/(x²+y²) → m/(1+m²)',{b:1,sz:16,c:COL.red}],['depends on m (fails)',{sz:14,c:COL.gray}]],.55);
   Z2_box(B,3.4,-1.8,K,5.2,1.9,.5,COL.green,.14);Z2_L(B,3.4,-1.5,K,[['sin(x²+y²)/(x²+y²) → 1',{b:1,sz:15,c:COL.green}],['on every path (exists)',{sz:14,c:COL.gray}]],.55);
   Z2_T(B,3.4,-3.4,K,'every path must agree',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=1-(t%3)/3,p1=fl(-3.2*u,-2.2*u),p2=fl(-3.2*u,-2.2*u*u);
    b.D(p1,.15,{f:COL.green});b.D(p2,.15,{f:COL.pink});b.D(fl(0,0),.17+0.05*sin(t*4),{f:COL.red})});
  }},
 {conv:true,tp:2,t:'Limits → continuity → partials → differentiability',
  d:'Examiners ask in this order. Limit: approach along every straight path y = mx and curved paths; all must agree. Continuity: lim = f(a, b), the approached value equals the defined value. Partials: fₓ and f_y exist as one-variable limits along each axis direction. Differentiability: df = fₓ dx + f_y dy + o(√(dx² + dy²)); continuity of the partials is a sufficient condition. The implications run one way only: differentiable ⇒ continuous ⇒ limit exists.',
  draw(B,i){const K=.33;
   const st=[['LIMIT',['all paths must agree','(y = m x, y = k x², …)'],1.85],['CONTINUITY',['lim = f(a, b)','the limit equals f(a, b)'],.45],['PARTIALS',['fₓ, f_y exist as limits','one variable at a time'],-.95],['DIFFᵀ',['df = fₓ dx + f_y dy','+ o(√(dx²+dy²))'],-2.5]];
   st.forEach((s,k)=>{const cc=k%2?COL.green:COL.teal;Z2_box(B,-1.4,s[2],K,9.0,1.3,.4,cc,.14);Z2_num(B,-5.6,s[2],K,k+1,cc);
    Z2_T(B,-3.9,s[2],K,s[0],{b:1,sz:17,c:cc});s[1].forEach((l,j)=>Z2_T(B,-1.1,s[2]+.27-.54*j,K,l,{sz:14,b:j===0,c:j===0?COL.ink:COL.gray}))});
   Z2_L(B,2.0,-2.5,K,[['continuous partials',{sz:13,c:COL.gray}],['⇒ sufficient',{sz:13,c:COL.gray}]],.45);
   Z2_box(B,4.8,-.3,K,2.8,5.6,.4,COL.red,.14);
   Z2_L(B,4.8,2.0,K,[['disprove a limit:',{b:1,sz:13,c:COL.red}],['ONE bad path',{b:1,sz:14,c:COL.ink}],['is enough',{sz:13,c:COL.ink}],['prove one:',{b:1,sz:13,c:COL.red}],['squeeze theorem',{sz:13,c:COL.ink}],['or polar bounds',{sz:13,c:COL.ink}]],.55);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,s=st[k];Z2_box(b,-1.4,s[2],K,9.0,1.3,.4,COL.red,.2);Z2_num(b,-5.6,s[2],K,k+1,COL.red);
    Z2_T(b,-3.9,s[2],K,s[0],{b:1,sz:17,c:COL.red});b.D([4.8,2.0-.55*(k%6)+K*4.8,0],.13,{f:COL.gold})});
  }},
 {conv:true,tp:3,t:'Taylor expansion of f(a+h, b+k): layer by layer',
  d:'Expand about (a, b) by adding layers of higher order: the constant f(a, b), the first-order slope h fₓ + k f_y, the second-order bend ½(h² fₓₓ + 2hk fₓᵧ + k² f_yy) and so on, every derivative evaluated at (a, b). Maclaurin’s expansion is the special case (a, b) = (0, 0). Keep the 2hk pairing: dropping the 2 is the standard algebra slip. Watch the dot collect the terms in order.',
  draw(B,i){const K=.33;
   Z2_T(B,-3.1,3.0,K,'f(a+h, b+k) =',{b:1,sz:20});
   const L=[['f(a, b)','constant anchor',-3.1,1.35,COL.teal],['h fₓ + k f_y','first-order slope',3.1,1.35,COL.green],['1/2![h²fₓₓ+2hk fₓᵧ+k²f_yy]','second-order bend',-3.1,-.75,COL.pink],['1/3![h fₓ + k f_y]³','operator form • compact',3.1,-.75,COL.gold]];
   L.forEach((c,k)=>{Z2_box(B,c[2],c[3],K,5.6,1.8,.5,c[4],.18);Z2_T(B,c[2],c[3]+.35,K,c[0],{b:1,sz:k===2?15:18,c:c[4]});Z2_T(B,c[2],c[3]-.35,K,c[1],{sz:14,c:COL.ink})});
   Z2_T(B,0,1.35,K,'+',{b:1,sz:26});Z2_T(B,0,-.75,K,'+',{b:1,sz:26});Z2_T(B,3.1,.35,K,'+',{b:1,sz:26});Z2_T(B,-3.1,-2.4,K,'…  + Rₙ',{b:1,sz:17,c:COL.gray});
   Z2_L(B,0,-2.9,K,[['Maclaurin: (a, b) = (0, 0)',{b:1,sz:16,c:COL.green}],['all derivatives at (a, b)',{sz:14,c:COL.gray}],['quadratic layer → D = rt − s² test',{sz:14,c:COL.gray}]],.55);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,c=L[k],n=L[(k+1)%4];Z2_box(b,c[2],c[3],K,5.6,1.8,.5,COL.red,.2);
    const u=(t%1.3)/1.3,x=lerp(c[2],n[2],Math.min(1,u*1.4)),y=lerp(c[3],n[3],Math.min(1,u*1.4));b.D([x,y+K*x,0],.15,{f:COL.gold})});
  }},
 {conv:true,tp:3,t:'Operator notation, remainder forms and uses of Taylor',
  d:'The operator form [h∂/∂x + k∂/∂y]ⁿ f(a, b)/n! saves space: write n = 1, 2, 3 explicitly and finish “+ … to Rₙ”. The Lagrange form of the remainder absorbs the whole tail into the (n+1)-th derivative at an intermediate point on the segment from (a, b) to (a+h, b+k); the Leibniz form keeps an explicit Rₙ. Uses: the second-order maxima/minima test, error estimates and small-approximation physics models.',
  draw(B,i){const K=.33;
   Z2_box(B,-3.3,1.55,K,5.6,2.5,.5,COL.gold,.16);Z2_T(B,-3.3,2.55,K,'OPERATOR NOTATION',{b:1,sz:16,c:COL.red});
   Z2_T(B,-3.3,1.95,K,'[h∂/∂x + k∂/∂y]ⁿ f(a,b) / n!',{b:1,sz:15});Z2_L(B,-3.3,1.3,K,[['write n = 1, 2, 3 terms,',{sz:14}],['then “+ … to Rₙ”',{sz:14,c:COL.gray}]],.5);
   Z2_box(B,-3.3,-1.3,K,5.6,2.2,.5,COL.green,.14);Z2_T(B,-3.3,-.55,K,'USES',{b:1,sz:16,c:COL.green});
   Z2_L(B,-3.3,-1.15,K,[['2nd-order max/min test',{sz:14}],['error estimates',{sz:14}],['physics approximations',{sz:14}]],.45);
   Z2_box(B,3.3,1.1,K,5.4,3.6,.5,COL.pink,.16);Z2_T(B,3.3,2.65,K,'REMAINDER FORMS',{b:1,sz:16,c:COL.pink});
   Z2_L(B,3.3,2.05,K,[['Lagrange form: tail →',{b:1,sz:14,c:COL.ink}],['(n+1)th derivative at a',{sz:14}],['point on the segment',{sz:14}],['(a,b) → (a+h, b+k)',{sz:13,c:COL.gray}],['Leibniz form keeps an Rₙ',{b:1,sz:14,c:COL.ink}],['explicit in the answer',{sz:13,c:COL.gray}]],.48);
   // the segment from (a, b) to (a+h, b+k) on the floor, with the intermediate point
   const O=[3.3,-2.9,.3],fl=(x,z)=>[O[0]+x,O[1],O[2]+z];
   B.P([fl(-2.5,-1.3),fl(2.5,-1.3),fl(2.5,1.3),fl(-2.5,1.3)],{f:COL.teal,a:.1,c:COL.teal,w:1.2});
   B.L([fl(-2,-.6),fl(2,.6)],{c:COL.ink,w:2.4});B.D(fl(-2,-.6),.14,{f:COL.teal});B.D(fl(2,.6),.14,{f:COL.teal});
   B.T(fl(-2.1,-.85),'(a, b)',{sz:14,b:1,c:COL.teal});B.T(fl(2.0,.95),'(a+h, b+k)',{sz:14,b:1,c:COL.teal});B.T(fl(0,-.1),'intermediate point',{sz:13,c:COL.red});
   B.dyn((t,b)=>{const u=(t%4)/4,p=fl(lerp(-2,2,u),lerp(-.6,.6,u));b.D(p,.16,{f:COL.red});const k=Math.floor(t/1.5)%3;
    if(k<2){const c=[[-3.3,1.55,5.6,2.5],[-3.3,-1.3,5.6,2.2]][k];Z2_box(b,c[0],c[1],K,c[2],c[3],.5,COL.red,.18)}else Z2_box(b,3.3,1.1,K,5.4,3.6,.5,COL.red,.18)});
  }},
 {conv:true,tp:5,t:'Free extremum: stationary point, then D = rt − s² decides',
  d:'First solve fₓ = 0 AND f_y = 0 simultaneously: the stationary points, where the tangent plane is horizontal. Then compute r = fₓₓ, s = fₓᵧ, t = f_yy at each and apply the discriminant D = rt − s²: D > 0 with r < 0 is a maximum, D > 0 with r > 0 a minimum, D < 0 a saddle point, D = 0 the test fails. Quoting the table’s logic earns the method marks even when the arithmetic slips.',
  draw(B,i){const K=.33,C=[-3.6,-2.7,0],f=(x,z)=>{const u=x-C[0],v=z-C[2];return C[1]+1.5-.3*(u*u+v*v)};
   B.W(f,[C[0]-2.1,C[0]+2.1],[C[2]-2.1,C[2]+2.1],8,{c:COL.teal,w:1.3});
   const P=[C[0],f(C[0],C[2]),C[2]];B.P([[C[0]-.6,P[1],C[2]-.6],[C[0]+.6,P[1],C[2]-.6],[C[0]+.6,P[1],C[2]+.6],[C[0]-.6,P[1],C[2]+.6]],{f:COL.gold,a:.35,c:COL.gold,w:1.2});
   B.D(P,.17,{f:COL.red});B.T([C[0]+.9,P[1]+.5,C[2]],'stationary P',{b:1,sz:15,c:COL.red});B.T([C[0]-1.6,P[1]+.35,C[2]-1.2],'tangent plane flat',{sz:13,c:COL.gold});
   B.T([C[0]+2.3,C[1],C[2]],'x',{sz:14,c:COL.gray});B.T([C[0],C[1],C[2]+2.3],'y',{sz:14,c:COL.gray});
   Z2_T(B,3.1,2.75,K,'r = fₓₓ,   s = fₓᵧ,   t = f_yy',{b:1,sz:16});Z2_T(B,3.1,2.15,K,'D = rt − s²',{b:1,sz:22,c:COL.ink});
   const rows=[['D > 0,  r < 0','MAXIMUM',COL.green],['D > 0,  r > 0','MINIMUM',COL.green],['D < 0','SADDLE',COL.red],['D = 0','test fails',COL.gray]];
   rows.forEach((r,k)=>{const yy=1.05-k*1.15;Z2_box(B,3.1,yy,K,5.4,1.05,.4,r[2],.14);Z2_T(B,1.9,yy,K,r[0],{b:1,sz:15});Z2_T(B,4.3,yy,K,r[1],{b:1,sz:17,c:r[2]})});
   Z2_T(B,3.1,-3.7,K,'at P: fₓ = 0 and f_y = 0',{b:1,sz:15,c:COL.red});
   B.dyn((t,b)=>{const a=t*1.2,x=C[0]+1.2*cos(a),z=C[2]+1.2*sin(a),p=[x,f(x,z),z];
    b.D(p,.15,{f:COL.gold});b.L([P,p],{c:COL.gold,d:[4,3],w:1.2});b.D(P,.17+0.05*sin(t*4),{f:COL.red});
    const k=Math.floor(t/1.2)%4;Z2_box(b,3.1,1.05-k*1.15,K,5.4,1.05,.4,COL.red,.2);Z2_T(b,4.3,1.05-k*1.15,K,rows[k][1],{b:1,sz:17,c:COL.red})});
  }},
 {conv:true,tp:6,t:'Lagrange multipliers: a level curve of f touches g = c',
  d:'To extremise f subject to g(x, y) = c, look for the point where a level curve of f just touches the constraint curve: there their normals align, which is ∇f = λ ∇g. Solve fₓ = λ gₓ, f_y = λ g_y together with g = c: three equations for three unknowns. Then compare the values of f at all the candidates, including boundary points of a closed region, before announcing the maximum or minimum.',
  draw(B,i){const K=.33,O=[-3.0,-1.6,.2],fl=(x,z)=>[O[0]+x,O[1],O[2]+z],el=(cx,cz,a,b2,u)=>fl(cx+a*cos(u),cz+b2*sin(u));
   B.P([fl(-3.1,-2.3),fl(3.1,-2.3),fl(3.1,2.3),fl(-3.1,2.3)],{f:COL.teal,a:.08,c:COL.teal,w:1.2});
   B.F(u=>el(0,0,2.0,1.3,u),0,2*PI,{c:COL.gold,w:3,seg:60});
   [.55,1.1,1.65].forEach((r,j)=>B.F(u=>el(.9,0,r,.73*r,u),0,2*PI,{c:COL.gray,w:1.4,d:[6,4],seg:50}));
   const T=fl(2,0);B.D(T,.17,{f:COL.red});
   B.A(T,[T[0]+1.3,T[1],T[2]],{c:COL.red,w:3});B.A(T,[T[0]+1.3*1.0,T[1],T[2]+0.0],{c:COL.gold,w:3,d:[3,3]});
   B.T(fl(0,-1.75),'g(x, y) = c  (constraint)',{b:1,sz:14,c:COL.gold});B.T(fl(-1.9,1.6),'level curves f = const',{sz:13,c:COL.gray});B.T(fl(2.9,-.5),'∇f = λ ∇g',{b:1,sz:15,c:COL.red});
   Z2_T(B,3.4,2.4,K,'LAGRANGE MULTIPLIERS',{b:1,sz:16,c:COL.pink});Z2_T(B,3.4,1.9,K,'extremum with g = const',{sz:14,c:COL.gray});
   Z2_L(B,3.4,1.3,K,[['tangent point: ∇f = λ ∇g',{b:1,sz:16,c:COL.red}],['solve fₓ = λ gₓ, f_y = λ g_y, g = c',{sz:14}],['3 equations, 3 unknowns',{sz:14,c:COL.ink}],['eliminate λ early',{sz:13,c:COL.gray}]],.58);
   Z2_box(B,3.4,-1.8,K,5.2,1.9,.5,COL.pink,.14);
   Z2_L(B,3.4,-1.5,K,[['geometric memory:',{b:1,sz:14,c:COL.pink}],['the level curve of f',{sz:14}],['TOUCHES the constraint —',{sz:14}],['gradients line up',{sz:14}]],.48);
   B.dyn((t,b)=>{const a=(t%5)/5*2*PI,p=el(0,0,2.0,1.3,a);b.D(p,.16,{f:COL.gold});b.L([fl(0,0),p],{c:COL.gold,d:[4,3],w:1.2});
    const s=1+.25*sin(t*3);b.A(T,[T[0]+1.3*s,T[1],T[2]],{c:COL.red,w:4});b.A(T,[T[0]+1.3*s,T[1],T[2]+.001],{c:COL.gold,w:4,d:[3,3]});b.D(T,.17,{f:COL.red})});
  }},
 {conv:true,tp:6,t:'Exam recipe: stationary points → D test → Lagrange, compare',
  d:'The recipe for an extremum question. 1. Find the stationary points from fₓ = f_y = 0. 2. Classify each with D = rt − s²; the sign of r decides between maximum and minimum. 3. For a constrained extremum solve ∇f = λ ∇g with g = c, then compare the values of f at all candidates, boundary points included. Geometrically, at the constrained extremum the level curve of f touches the constraint and the gradients line up.',
  draw(B,i){const K=.33;
   const st=[['1',['stationary points:','fₓ = f_y = 0 (solve together)'],2.0,COL.teal],['2',['classify with D = rt − s²','(sign of r decides)'],.4,COL.green],['3',['constrained: ∇f = λ ∇g,','compare f at candidates'],-1.2,COL.pink]];
   st.forEach((s,k)=>{Z2_box(B,-.6,s[2],K,10.0,1.35,.5,s[3],.16);Z2_num(B,-5.4,s[2],K,s[0],s[3]);Z2_T(B,-2.0,s[2]+.27,K,s[1][0],{b:1,sz:16,c:s[3]});Z2_T(B,-2.0,s[2]-.3,K,s[1][1],{sz:14,c:COL.ink});
    if(k<2)Z2_arr(B,.8,s[2]-.72,.8,s[2]-1.05,K,{c:COL.ink,w:2.2})});
   Z2_box(B,2.4,.9,K,4.0,3.8,.4,COL.gold,.12);Z2_T(B,2.4,2.35,K,'EXAM RECIPE',{b:1,sz:16,c:COL.green});Z2_T(B,2.4,1.85,K,'free → constrained',{sz:14,c:COL.gray});
   Z2_L(B,2.4,1.25,K,[['compare f at candidates',{sz:14,c:COL.ink}],['include boundary points',{sz:14,c:COL.ink}],['before the final answer',{sz:14,c:COL.ink}]],.5);
   Z2_L(B,-.6,-2.3,K,[['geometric memory:',{b:1,sz:14,c:COL.gray}],['the level curve of f',{sz:14,c:COL.gray}],['TOUCHES the constraint —',{sz:14,c:COL.gray}],['gradients line up',{sz:14,c:COL.gray}]],.4);
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%3,s=st[k];Z2_box(b,-.6,s[2],K,10.0,1.35,.5,COL.red,.2);Z2_num(b,-5.4,s[2],K,s[0],COL.red);
    const n=st[Math.min(2,k+1)],u=(t%1.4)/1.4,y=lerp(s[2],n[2],k<2?Math.min(1,u*1.3):1);b.D([.8,y+K*.8,0],.15,{f:COL.gold})});
  }}
);

/* ================= Unit 4: Integral Calculus — 2D topics 4.1–4.4 ================= */
(PACK['math:3']=PACK['math:3']||[]).push(
 {conv:true,tp:0,t:'Leibniz rule: limits a(x), b(x) move; three contributions',
  d:'For I(x) = ∫ f(t, x) dt from a(x) to b(x), the derivative has three contributions: dI/dx = ∫ ∂f/∂x dt + f(b, x)·b′(x) − f(a, x)·a′(x). Watch the two limits slide along the t-axis: the upper limit b(x) sweeps new values in (a plus sign), the lower limit a(x) sweeps old values out (a minus sign), and the integrand itself may change with x. Write the three contributions on separate lines; the sign pattern is where marks die.',
  draw(B,i){const K=.32,X0=-5.6,X1=5.6,L=X1-X0,Y=-.6;
   Z2_box(B,0,2.3,K,11.6,1.5,.5,COL.teal,.16);Z2_T(B,-3.4,2.62,K,'I(x) = ∫ f(t, x) dt',{b:1,sz:19,c:COL.teal});Z2_T(B,-3.4,1.98,K,'t from a(x) to b(x)',{sz:14,c:COL.gray});
   Z2_T(B,2.6,2.62,K,'dI/dx = ∫ ∂f/∂x dt',{b:1,sz:17});Z2_T(B,2.6,1.98,K,'+ f(b,x)·b′(x) − f(a,x)·a′(x)',{b:1,sz:17,c:COL.red});
   Z2_box(B,0,Y,K,L+.8,.16,.5,COL.gray,.2);Z2_T(B,4.9,-.1,K,'t-axis',{sz:15,c:COL.gray,a:'left'});B.A([X0-.3,Y+K*(X0-.3),0],[X1+.1,Y+K*(X1+.1),0],{c:COL.ink,w:2});
   const bx=X0+L*.6,ax=X0+L*.25;
   B.D([ax,Y+.3+K*ax,0],.14,{f:COL.green});B.D([bx,Y+.3+K*bx,0],.14,{f:COL.gold});B.T([ax,Y+.75+K*ax,0],'a(x)',{b:1,sz:15,c:COL.green});B.T([bx,Y+.75+K*bx,0],'b(x)',{b:1,sz:15,c:COL.gold});
   Z2_T(B,ax,-1.5,K,'a(x) moving lower limit',{b:1,sz:14,c:COL.green});Z2_T(B,bx,-1.5,K,'b(x) moving upper limit',{b:1,sz:14,c:COL.gold});
   Z2_T(B,-1.0,-2.1,K,'THREE CONTRIBUTIONS TO dI/dx',{b:1,sz:16,c:COL.green});
   const rows=[['1.  ∫ ∂f/∂x dt','integrand changes with x',COL.teal],['2.  + f(b,x)·b′(x)','upper limit sweeps in',COL.gold],['3.  − f(a,x)·a′(x)','lower limit sweeps out',COL.green]];
   rows.forEach((r,k)=>{const yy=-2.85-k*.6;Z2_T(B,-4.2,yy,K,r[0],{b:1,sz:15,c:r[2]});Z2_T(B,1.4,yy,K,r[1],{sz:14,c:COL.ink})});
   Z2_T(B,4.9,-2.85,K,'signs: upper limit +',{sz:14,c:COL.red,b:1});Z2_T(B,4.9,-3.45,K,'lower limit −',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{const w=2*PI*t/2.4,bx=X0+L*(.6+.3*sin(w)),ax=X0+L*(.25+.18*sin(w+1)),ya=Y+.3;
    Z2_box(b,(ax+bx)/2,Y+.08,K,bx-ax,.16,.9,COL.gold,.3);b.D([ax,ya+K*ax,0],.15,{f:COL.green});b.D([bx,ya+K*bx,0],.15,{f:COL.gold});
    const k=Math.floor(t/1.2)%3;Z2_T(b,-4.2,-2.85-k*.6,K,rows[k][0],{b:1,sz:15,c:COL.red});b.D([bx,ya+K*bx,0],.15,{f:COL.red})});
  }},
 {conv:true,tp:0,t:'Leibniz rule: fixed limits; L’Hôpital on integral quotients',
  d:'With constant limits a′ = b′ = 0 and only the ∫ ∂f/∂x term survives; if the integrand has no x either, the derivative is simply f(b)·b′ − f(a)·a′. That is why ∫₀ˣ e^(−t²) dt differentiates to e^(−x²), and why a 0/0 quotient ∫₀ˣ f / ∫₀ˣ g falls to L’Hôpital with derivatives f(x) and g(x). Differentiate an integral equation the same way: d/dx of both sides, then solve the ODE that appears.',
  draw(B,i){const K=.32;
   Z2_box(B,-3.3,2.1,K,5.6,1.8,.5,COL.teal,.16);Z2_L(B,-3.3,2.65,K,[['constant limits: a, b fixed',{b:1,sz:15,c:COL.teal}],['⇒ a′ = b′ = 0',{sz:14}],['only the ∫ ∂f/∂x term remains',{b:1,sz:14,c:COL.ink}]],.55);
   Z2_box(B,-3.3,-1.1,K,5.6,3.8,.5,COL.gold,.16);
   Z2_L(B,-3.3,.3,K,[['EXAM TRICK:',{b:1,sz:15,c:COL.red}],['UNDEFINED LIMITS',{b:1,sz:15,c:COL.red}],['∫₀¹ xⁿ/(∫₀¹ …) forms:',{sz:14}],['limit by L’Hôpital: the',{sz:14}],['d/dx of the integral is',{sz:14}],['f(b,x)b′ − f(a,x)a′',{b:1,sz:14,c:COL.red}],['(Leibniz again)',{sz:13,c:COL.gray}]],.45);
   Z2_box(B,3.3,.6,K,5.4,4.2,.5,COL.green,.14);Z2_T(B,3.3,2.25,K,'e.g.  ∫₀ˣ e^(−t²) dt',{b:1,sz:16,c:COL.green});
   Z2_T(B,2.2,1.55,K,'d/dx →',{b:1,sz:16,c:COL.gray});Z2_T(B,4.3,1.55,K,'e^(−x²)',{b:1,sz:22,c:COL.red});
   Z2_L(B,3.3,.85,K,[['integrand has no x;',{sz:14}],['lower limit fixed (a′ = 0)',{sz:14}],['only + f(b)·b′ = e^(−x²)·1',{b:1,sz:14,c:COL.ink}]],.45);
   Z2_L(B,3.3,-.7,K,[['∫₀ˣ f / ∫₀ˣ g  is 0/0:',{b:1,sz:14}],['L’Hôpital ⇒ f(x) / g(x)',{b:1,sz:14,c:COL.red}]],.45);
   Z2_box(B,3.3,-3.0,K,5.4,1.8,.5,COL.pink,.16);
   Z2_L(B,3.3,-2.55,K,[['integral equation?',{b:1,sz:15,c:COL.pink}],['d/dx both sides,',{sz:14}],['then solve the ODE',{sz:14}]],.45);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,c=[[-3.3,2.1,5.6,1.8],[-3.3,-1.1,5.6,3.8],[3.3,.6,5.4,4.2]][k];Z2_box(b,c[0],c[1],K,c[2],c[3],.5,COL.red,.16);
    b.D([lerp(2.5,3.6,(t%1.5)/1.5),1.55+K*3.0,0],.14,{f:COL.gold})});
  }},
 {conv:true,tp:1,t:'Double integral, vertical strip: y first, inner limits f(x)',
  d:'∬ f dA over a plane region is computed strip by strip. A vertical strip at x runs from y = y₁(x) up to y = y₂(x): the inner limits are functions of x, the outer limits x = a to b are constants. Integrate the inner (y) integral first, then the outer. Everything starts with the sketch: draw the region, then choose the strip direction. Watch the strip slide: its length changes with x.',
  draw(B,i){const K=.32,Ox=-5.4,OY=-2.6,Oz=1.2,g=x=>1.7*(1-pow((x-2.4)/2.4,2)),fl=(x,y)=>[Ox+x,OY,Oz-y];
   B.P([fl(-.5,-.4),fl(5.6,-.4),fl(5.6,2.6),fl(-.5,2.6)],{f:COL.gold,a:.08,c:COL.gold,w:1.2});
   B.A(fl(-.3,0),fl(5.4,0),{c:COL.gray,w:1.4});B.A(fl(0,-.3),fl(0,2.4),{c:COL.gray,w:1.4});B.T(fl(5.5,0),'x',{sz:15,c:COL.gray});B.T(fl(0,2.55),'y',{sz:15,c:COL.gray});
   const poly=[fl(0,0)];for(let j=0;j<=20;j++)poly.push(fl(4.8*j/20,g(4.8*j/20)));B.P(poly,{f:COL.teal,a:.2,c:COL.teal,w:2});
   B.T(fl(3.6,.35),'R',{b:1,sz:18,c:COL.teal});B.T(fl(-.15,-.3),'a',{b:1,sz:15});B.T(fl(4.95,-.3),'b',{b:1,sz:15});B.T(fl(1.2,1.9),'y = y₂(x)',{sz:14,c:COL.teal,b:1});B.T(fl(2.6,-.32),'y = y₁(x) = 0',{sz:13,c:COL.gray});
   Z2_T(B,3.6,2.65,K,'VERTICAL STRIP (y first)',{b:1,sz:17,c:COL.gold});
   Z2_L(B,3.6,2.0,K,[['∫ [ ∫ f dy ] dx',{b:1,sz:20}],['y = y₁(x) → y₂(x),',{sz:15}],['x = a → b',{sz:15}],['inner limits = functions of x',{b:1,sz:15,c:COL.red}]],.58);
   Z2_box(B,3.6,-1.5,K,5.2,1.9,.5,COL.teal,.14);
   Z2_L(B,3.6,-1.15,K,[['sketch R, then strip;',{sz:14}],['inner y-integral first,',{sz:14}],['outer x-integral last',{sz:14}]],.45);
   B.dyn((t,b)=>{const s=2.4+1.9*sin(t*.7),u=(t%2)/2,y0=0,y1=g(s),yy=lerp(y0,y1,u),top=.5;
    b.P([fl(s-.07,y0),fl(s+.07,y0),fl(s+.07,y1),fl(s-.07,y1)],{f:COL.gold,a:.5,c:COL.gold,w:1.5});
    const q0=fl(s,y0),q1=fl(s,y1);b.P([[q0[0]-.07,OY,q0[2]],[q0[0]+.07,OY,q0[2]],[q1[0]+.07,OY+top,q1[2]],[q1[0]-.07,OY+top,q1[2]]],{f:COL.gold,a:.3,nostroke:true});
    b.L([q0,[q0[0],OY+top,q0[2]]],{c:COL.gold,w:2});b.L([q1,[q1[0],OY+top,q1[2]]],{c:COL.gold,w:2});b.L([[q0[0],OY+top,q0[2]],[q1[0],OY+top,q1[2]]],{c:COL.gold,w:2.4});
    b.D([fl(s,yy)[0],OY+.15+top*u,Oz-yy],.15,{f:COL.red})});
  }},
 {conv:true,tp:2,t:'Double integral, horizontal strip: x first; change the order',
  d:'Turn the strip horizontal and the roles swap: a strip at y runs from x = x₁(y) to x = x₂(y), the inner limits are now functions of y and the outer limits y = c to d are constants. Changing the order of integration means re-describing the same region with the strips turned: solve the boundary curves for the other variable. Do it whenever the inner limits come out messy, or when the inner integral cannot be done in the original order.',
  draw(B,i){const K=.32,Ox=-5.4,OY=-2.6,Oz=1.2,g=x=>1.7*(1-pow((x-2.4)/2.4,2)),g1=y=>2.4-2.4*sqrt(1-y/1.7),g2=y=>2.4+2.4*sqrt(1-y/1.7),fl=(x,y)=>[Ox+x,OY,Oz-y];
   B.P([fl(-.5,-.4),fl(5.6,-.4),fl(5.6,2.6),fl(-.5,2.6)],{f:COL.gold,a:.08,c:COL.gold,w:1.2});
   B.A(fl(-.3,0),fl(5.4,0),{c:COL.gray,w:1.4});B.A(fl(0,-.3),fl(0,2.4),{c:COL.gray,w:1.4});B.T(fl(5.5,0),'x',{sz:15,c:COL.gray});B.T(fl(0,2.55),'y',{sz:15,c:COL.gray});
   const poly=[fl(0,0)];for(let j=0;j<=20;j++)poly.push(fl(4.8*j/20,g(4.8*j/20)));B.P(poly,{f:COL.green,a:.18,c:COL.green,w:2});
   B.T(fl(3.7,.3),'R (same region)',{b:1,sz:15,c:COL.green});B.T(fl(-.2,-.3),'0',{sz:14});B.T(fl(4.95,-.3),'4.8',{sz:14});B.T(fl(.1,1.75),'y = g(x)',{sz:14,c:COL.green,b:1});
   Z2_T(B,3.6,2.65,K,'HORIZONTAL: x first',{b:1,sz:17,c:COL.green});
   Z2_L(B,3.6,2.0,K,[['∫ [ ∫ f dx ] dy',{b:1,sz:20,c:COL.green}],['x = x₁(y) → x₂(y),',{sz:15}],['y = c → d',{sz:15}],['inner limits = functions of y',{b:1,sz:15,c:COL.red}]],.58);
   Z2_box(B,3.6,-1.5,K,5.2,1.9,.5,COL.green,.14);
   Z2_L(B,3.6,-1.15,K,[['messy inner limits?',{b:1,sz:14,c:COL.green}],['→ change the order: same R,',{sz:14}],['limits re-read',{sz:14}]],.45);
   B.dyn((t,b)=>{const s=.85+.7*sin(t*.7),u=(t%2)/2,x0=g1(s),x1=g2(s),xx=lerp(x0,x1,u),top=.5;
    b.P([fl(x0,s-.07),fl(x1,s-.07),fl(x1,s+.07),fl(x0,s+.07)],{f:COL.gold,a:.5,c:COL.gold,w:1.5});
    b.L([fl(x0,s),[fl(x0,s)[0],OY+top,Oz-s]],{c:COL.gold,w:2});b.L([fl(x1,s),[fl(x1,s)[0],OY+top,Oz-s]],{c:COL.gold,w:2});
    b.L([[fl(x0,s)[0],OY+top,Oz-s],[fl(x1,s)[0],OY+top,Oz-s]],{c:COL.gold,w:2.4});
    b.D([fl(xx,s)[0],OY+.15+top*u,Oz-s],.15,{f:COL.red})});
  }},
 {conv:true,tp:3,t:'Polar conversion: x = r cosθ, y = r sinθ, dx dy = r dr dθ',
  d:'For round regions switch to polar coordinates: x = r cosθ, y = r sinθ, and the area element becomes dx dy = r dr dθ. Never forget the Jacobian r: write it as a separate line, because forgetting it is the most common error in the unit. Recipe: sketch R, choose the strip, write the limits inside-out and integrate the inner integral first. Symmetry helps: an even integrand over a symmetric region doubles the half-region answer, an odd one kills it to 0.',
  draw(B,i){const K=.32,O=[-3.0,-2.3,1.0],fl=(r,a)=>[O[0]+r*cos(a),O[1],O[2]-r*sin(a)];
   B.P([[O[0]-.3,O[1],O[2]+1.8],[O[0]+3.4,O[1],O[2]+1.8],[O[0]+3.4,O[1],O[2]-2.7],[O[0]-.3,O[1],O[2]-2.7]],{f:COL.gold,a:.08,c:COL.gold,w:1.2});
   B.A([O[0]-.3,O[1],O[2]+.6],[O[0]+3.3,O[1],O[2]+.6],{c:COL.gray,w:1.4});B.A([O[0],O[1],O[2]+.9],[O[0],O[1],O[2]-3.0],{c:COL.gray,w:1.4});B.T([O[0]+3.4,O[1],O[2]+.6],'x',{sz:15,c:COL.gray});B.T([O[0],O[1],O[2]-3.15],'y',{sz:15,c:COL.gray});
   [1.0,2.0,3.0].forEach(r=>B.C([O[0],O[1],O[2]+.6],r,{n:'y',c:COL.teal,w:1.4}));[0,PI/6,PI/3,PI/2,2*PI/3,5*PI/6,PI].forEach(a=>B.L([[O[0],O[1],O[2]+.6],fl(3.1,a+PI/2)],{c:COL.teal,w:1.1}));
   B.T([O[0]+1.9,O[1],O[2]+.6-1.55],'r',{b:1,sz:16,c:COL.teal});B.T([O[0]+.75,O[1],O[2]+.6-.35],'θ',{b:1,sz:16,c:COL.teal});B.T([O[0]+.2,O[1],O[2]+.6+.3],'O',{sz:14,c:COL.gray});
   Z2_T(B,3.4,2.65,K,'POLAR CONVERSION',{b:1,sz:17,c:COL.pink});
   Z2_L(B,3.4,2.0,K,[['x = r cosθ,   y = r sinθ',{b:1,sz:17}],['dx dy = r dr dθ',{b:1,sz:20,c:COL.pink}],['remember the Jacobian r!',{b:1,sz:15,c:COL.red}]],.62);
   Z2_box(B,3.4,-1.3,K,5.2,2.0,.5,COL.green,.14);
   Z2_L(B,3.4,-.85,K,[['sketch R → strip (V or H) →',{b:1,sz:14,c:COL.green}],['limits inside-out →',{sz:14}],['integrate inner first',{sz:14}]],.5);
   Z2_L(B,3.4,-3.0,K,[['even f, sym. R: doubles',{sz:14,c:COL.ink}],['odd f kills it to 0',{sz:14,c:COL.ink}]],.5);
   B.dyn((t,b)=>{const a=PI/2*(t%4)/4,r=3.0*(t%4)/4,p=[O[0]+r*cos(a),O[1]+.1,O[2]+.6-r*sin(a)];
    b.L([[O[0],O[1],O[2]+.6],p],{c:COL.gold,w:2.4});b.F(u=>[O[0]+1.1*cos(u),O[1]+.05,O[2]+.6-1.1*sin(u)],PI/2,a+PI/2,{c:COL.red,w:2.4,seg:20});
    b.D(p,.16,{f:COL.red})});
  }},
 {conv:true,tp:5,t:'Cylindrical coordinates (r, θ, z): dV = r dz dr dθ',
  d:'Cylindrical coordinates keep z and replace x, y by polar coordinates: x = r cosθ, y = r sinθ, z = z, and the volume element is dV = r dz dr dθ. The Jacobian r appears again, exactly the r of the polar plane element. Use cylindrical coordinates when the region shows a cylinder axis (a cylinder, a cone or a paraboloid with a natural axis): θ runs around the axis, r runs out from it, z climbs along it.',
  draw(B,i){const K=.32,C=[-3.3,-3.4,.3],R=1.3,H=2.6;
   B.Y(C,R,H,{f:COL.teal,c:COL.teal});B.L([C,[C[0],C[1]+H+.5,C[2]]],{c:COL.ink,w:1.6,d:[5,4]});
   B.T([C[0]+.25,C[1]+H+.7,C[2]],'z',{b:1,sz:17,c:COL.green});B.T([C[0]+R+1.0,C[1]-.1,C[2]],'x',{sz:14,c:COL.gray});B.T([C[0],C[1]-.1,C[2]+R+1.0],'y',{sz:14,c:COL.gray});
   B.A([C[0]-R-.3,C[1],C[2]],[C[0]+R+1.2,C[1],C[2]],{c:COL.gray,w:1.2});B.A([C[0],C[1],C[2]-R-.3],[C[0],C[1],C[2]+R+1.2],{c:COL.gray,w:1.2});
   B.T([C[0]+R*.55*cos(.9)+.2,C[1]+.3,C[2]+R*.55*sin(.9)],'r',{b:1,sz:17,c:COL.red});B.T([C[0]+1.05,C[1]+.1,C[2]-.35],'θ',{b:1,sz:16,c:COL.gold});
   Z2_T(B,3.3,2.7,K,'CYLINDRICAL (r, θ, z)',{b:1,sz:17,c:COL.teal});
   Z2_L(B,3.3,2.05,K,[['x = r cosθ, y = r sinθ, z = z',{b:1,sz:15}],['dV = r dz dr dθ',{b:1,sz:21,c:COL.pink}],['Jacobian r again —',{sz:14,c:COL.gray}],['the same r as polar',{sz:14,c:COL.gray}]],.6);
   Z2_box(B,3.3,-1.7,K,5.2,2.0,.5,COL.teal,.14);
   Z2_L(B,3.3,-1.35,K,[['use when the region has',{sz:14}],['an axis: cylinder, cone,',{sz:14}],['paraboloid',{sz:14}]],.45);
   B.dyn((t,b)=>{const th=t*1.1,ph=(t%3)/3,p=[C[0]+R*cos(th),C[1]+H,C[2]+R*sin(th)];
    b.L([C,[C[0]+R*cos(th),C[1],C[2]+R*sin(th)]],{c:COL.red,w:2.4});b.F(u=>[C[0]+.8*cos(u),C[1]+.05,C[2]+.8*sin(u)],0,th%(.6),{c:COL.red,w:1.6,seg:10});
    b.F(u=>[C[0]+.8*cos(u),C[1]+.05,C[2]+.8*sin(u)],0,(th%(2*PI)),{c:COL.gold,w:2,seg:30});b.D(p,.16,{f:COL.gold});b.D([C[0],C[1]+H*ph,C[2]],.15,{f:COL.red})});
  }},
 {conv:true,tp:5,t:'Spherical coordinates (ρ, θ, φ): dV = ρ² sinφ dρ dφ dθ',
  d:'Spherical coordinates measure the distance ρ from the origin, the azimuth θ round the vertical axis and the angle φ from the +z axis: x = ρ sinφ cosθ, y = ρ sinφ sinθ, z = ρ cosφ. The volume element is dV = ρ² sinφ dρ dφ dθ: the ρ² because shells grow with the square of the radius, the sinφ because rings shrink towards the poles. φ runs from 0 to π, θ from 0 to 2π. Use spherical coordinates for spheres, cones and anything else with radial symmetry.',
  draw(B,i){const K=.32,C=[-3.4,-1.5,.2],R=1.6;
   [-1.1,-.6,0,.6,1.1].forEach(h=>B.C([C[0],C[1]+h,C[2]],sqrt(R*R-h*h),{n:'y',c:COL.green,w:1.1}));B.C(C,R,{n:'z',c:COL.green,w:1.6});B.C(C,R,{n:'x',c:COL.green,w:1.1});
   B.L([C,[C[0],C[1]+R+.6,C[2]]],{c:COL.ink,w:1.4,d:[5,4]});B.T([C[0]+.2,C[1]+R+.85,C[2]],'z',{b:1,sz:16,c:COL.green});
   B.A([C[0],C[1]-R-.2,C[2]],[C[0]+R+1.2,C[1]-R-.2,C[2]],{c:COL.gray,w:1.2});B.A([C[0],C[1]-R-.2,C[2]-R-.3],[C[0],C[1]-R-.2,C[2]+R+1.0],{c:COL.gray,w:1.2});B.T([C[0]+R+1.3,C[1]-R-.2,C[2]],'x',{sz:14,c:COL.gray});B.T([C[0],C[1]-R-.2,C[2]+R+1.1],'y',{sz:14,c:COL.gray});
   B.T([C[0]+.45,C[1]+.5,C[2]],'ρ',{b:1,sz:17,c:COL.red});B.T([C[0]+1.0,C[1]+.45,C[2]],'φ',{b:1,sz:16,c:COL.red});B.T([C[0]+1.25,C[1]-R+.2,C[2]-.5],'θ',{b:1,sz:16,c:COL.gold});
   Z2_T(B,3.3,2.7,K,'SPHERICAL (ρ, θ, φ)',{b:1,sz:17,c:COL.green});
   Z2_L(B,3.3,2.05,K,[['x = ρ sinφ cosθ',{b:1,sz:15}],['y = ρ sinφ sinθ,  z = ρ cosφ',{b:1,sz:15}],['dV = ρ² sinφ dρ dφ dθ',{b:1,sz:17,c:COL.pink}],['φ from +z axis (0..π),',{sz:14,c:COL.gray}],['θ from +x (0..2π)',{sz:14,c:COL.gray}]],.56);
   Z2_box(B,3.3,-1.8,K,5.2,2.0,.5,COL.green,.14);
   Z2_L(B,3.3,-1.45,K,[['spheres, cones, anything',{sz:14}],['with radial symmetry',{sz:14}],['(symmetric about a point)',{sz:13,c:COL.gray}]],.45);
   B.dyn((t,b)=>{const ph=PI/2*(.5-.5*cos(t*.9)),th=t*.6,fy=C[1]-R-.2;
    b.L([C,[C[0],C[1]+R,C[2]]],{c:COL.green,w:2});const p=[C[0]+R*sin(ph)*cos(th),C[1]+R*cos(ph),C[2]+R*sin(ph)*sin(th)];
    b.A(C,p,{c:COL.red,w:2.6});b.F(u=>[C[0]+.9*sin(u),C[1]+.9*cos(u),C[2]],0,ph,{c:COL.red,w:2,seg:20});
    b.L([[C[0],fy,C[2]],[C[0]+R*sin(ph)*cos(th),fy,C[2]+R*sin(ph)*sin(th)]],{c:COL.gold,d:[4,3],w:1.4});
    b.F(u=>[C[0]+1.1*cos(u),fy+.03,C[2]+1.1*sin(u)],0,th%(.8),{c:COL.gold,w:2,seg:20});b.F(u=>[C[0]+1.1*cos(u),fy+.03,C[2]+1.1*sin(u)],0,th%(2*PI),{c:COL.gold,w:2,seg:30});
    b.D(p,.16,{f:COL.gold})});
  }},
 {conv:true,tp:5,t:'Sphere volume 4πa³/3 and the cone φ = π/4: the checks',
  d:'The standard verification anchor: the volume of a sphere of radius a is ∫∫∫ ρ² sinφ dρ dφ dθ over ρ from 0 to a, φ from 0 to π, θ from 0 to 2π, which comes to 4πa³/3; compute it once and reuse it as a check. Convert boundaries on the fly: a sphere of radius a is ρ = a, and the cone z ≤ √(x² + y²) is the boundary φ = π/4. Full-marks pattern: write the Jacobian, then the φ and θ ranges, and integrate ρ innermost.',
  draw(B,i){const K=.32,C=[-3.4,-1.7,.2],R=1.6,rc=R*cos(PI/4),hc=R*sin(PI/4);
   [-1.1,-.6,0,.6,1.1].forEach(h=>B.C([C[0],C[1]+h,C[2]],sqrt(R*R-h*h),{n:'y',c:COL.green,w:1.1}));B.C(C,R,{n:'z',c:COL.green,w:1.4});
   for(let k=0;k<12;k++){const a=k/12*2*PI;B.L([C,[C[0]+rc*cos(a),C[1]+hc,C[2]+rc*sin(a)]],{c:COL.gold,w:1.4})}
   B.C([C[0],C[1]+hc,C[2]],rc,{n:'y',c:COL.gold,w:2.6});B.L([C,[C[0],C[1]+R+.5,C[2]]],{c:COL.ink,w:1.4,d:[5,4]});B.T([C[0]+.2,C[1]+R+.75,C[2]],'+z',{b:1,sz:15,c:COL.green});
   B.T([C[0]-2.2,C[1]-.3,C[2]-.4],'sphere ρ = a',{b:1,sz:14,c:COL.green});B.T([C[0]+1.2,C[1]+hc+.15,C[2]+rc+.6],'cone φ = π/4',{b:1,sz:14,c:COL.gold});
   B.T([C[0]+.4,C[1]+.5,C[2]],'ρ',{b:1,sz:17,c:COL.red});B.T([C[0]+1.0,C[1]+.45,C[2]],'φ',{b:1,sz:16,c:COL.red});
   Z2_T(B,3.3,2.7,K,'sphere, radius a:',{b:1,sz:16,c:COL.green});
   Z2_L(B,3.3,2.1,K,[['∫∫∫ ρ² sinφ dρ dφ dθ',{b:1,sz:15}],['= 4πa³/3  — your check',{b:1,sz:18,c:COL.red}],['cone z ≤ √(x²+y²)',{b:1,sz:15,c:COL.gold}],['→ φ = π/4 boundary',{b:1,sz:15,c:COL.gold}],['sphere radius a → ρ = a',{sz:14,c:COL.ink}]],.58);
   Z2_box(B,3.3,-2.1,K,5.2,2.4,.5,COL.teal,.14);
   Z2_L(B,3.3,-1.5,K,[['full marks pattern:',{b:1,sz:15,c:COL.teal}],['write the Jacobian,',{sz:14}],['the φ/θ ranges, THEN',{sz:14}],['integrate ρ innermost',{sz:14}]],.45);
   B.dyn((t,b)=>{const ph=PI/2*(.5-.5*cos(t*.9)),th=.8,on=abs(ph-PI/4)<.08;
    b.F(u=>[C[0]+.9*sin(u),C[1]+.9*cos(u),C[2]],0,ph,{c:COL.red,w:2.2,seg:20});const p=[C[0]+R*sin(ph)*cos(th),C[1]+R*cos(ph),C[2]+R*sin(ph)*sin(th)];
    b.A(C,p,{c:COL.red,w:2.4});b.D(p,.16,{f:COL.gold});
    b.C([C[0],C[1]+hc,C[2]],rc,{n:'y',c:on?COL.red:COL.gold,w:on?4:2.6})});
  }},
 {conv:true,tp:6,t:'Beta and Gamma: the two defining integrals as areas',
  d:'Beta is a two-variable integral over a finite interval, B(m, n) = ∫₀¹ x^(m−1)(1−x)^(n−1) dx, convergent for m > 0, n > 0 and symmetric in m and n. Gamma extends the factorial to non-integers, Γ(n) = ∫₀^∞ e^(−x) x^(n−1) dx, with Γ(n+1) = n Γ(n) = n!, Γ(½) = √π, and divergence at 0 and the negative integers. The ribbons are the areas under e.g. x(1−x) and x e^(−x); watch the integrals sweep them out.',
  draw(B,i){const K=.32,base=-2.6;
   B.L([[-5.7,base+K*-5.7,0],[-1.6,base+K*-1.6,0]],{c:COL.ink,w:1.6});B.L([[.5,base+K*.5,0],[6.0,base+K*6.0,0]],{c:COL.ink,w:1.6});
   B.T([-1.5,base-.45+K*-1.5,0],'x',{sz:15,c:COL.gray});B.T([6.1,base-.45+K*6.1,0],'x',{sz:15,c:COL.gray});B.T([-5.6,base-.45+K*-5.6,0],'0',{sz:14,c:COL.gray});B.T([-1.6,base-.45+K*-1.6,0],'1',{sz:14,c:COL.gray});B.T([.5,base-.45+K*.5,0],'0',{sz:14,c:COL.gray});
   const fb=x=>{const u=(x+5.2)/3.2;return base+1.9*4*u*(1-u)+K*x},fg=x=>{const u=(x-.8)/4.8;return base+1.9*(u*exp(-u))/.37+K*x};
   ribbon(B,fb,-5.2,-2.0,.9,{f:COL.teal});B.F(x=>[x,fb(x),0],-5.2,-2.0,{c:COL.teal,w:3});ribbon(B,fg,.8,5.6,.9,{f:COL.green});B.F(x=>[x,fg(x),0],.8,5.6,{c:COL.green,w:3});
   B.T([-3.6,base+.9+K*-3.6,0],'B(m, n)',{b:1,sz:18,c:COL.teal});B.T([2.2,base+.9+K*2.2,0],'Γ(n)',{b:1,sz:18,c:COL.green});
   Z2_T(B,-3.3,2.75,K,'BETA (two-variable)',{b:1,sz:16,c:COL.teal});
   Z2_L(B,-3.3,2.1,K,[['B(m,n) = ∫₀¹ x^(m−1)',{b:1,sz:15}],['· (1−x)^(n−1) dx',{b:1,sz:15}],['converges for m > 0, n > 0',{sz:14}],['symmetry: B(m,n) = B(n,m)',{sz:14,c:COL.ink}]],.56);
   Z2_T(B,3.3,2.75,K,'GAMMA (factorial)',{b:1,sz:16,c:COL.green});
   Z2_L(B,3.3,2.1,K,[['Γ(n) = ∫₀^∞ e^(−x)',{b:1,sz:15}],['· x^(n−1) dx',{b:1,sz:15}],['Γ(n+1) = n Γ(n);  Γ(n+1) = n!',{b:1,sz:14,c:COL.ink}],['Γ(½) = √π   •   Γ(0), Γ(−n) diverge',{sz:14,c:COL.red}]],.56);
   Z2_T(B,0,-.35,K,'e.g. m = n = 2: x(1−x) on [0, 1]   •   n = 2: x e⁻ˣ on [0, ∞)',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%4)/4,xb=lerp(-5.2,-2.0,u),xg=lerp(.8,5.6,u);
    b.L([[xb,base+K*xb,0],[xb,fb(xb),0]],{c:COL.red,w:2});b.L([[xg,base+K*xg,0],[xg,fg(xg),0]],{c:COL.red,w:2});b.D([xb,fb(xb),0],.15,{f:COL.red});b.D([xg,fg(xg),0],.15,{f:COL.red});
    b.F(x=>[x,fb(x),0],-5.2,xb,{c:COL.red,w:4,seg:30});b.F(x=>[x,fg(x),0],.8,xg,{c:COL.red,w:4,seg:30})});
  }},
 {conv:true,tp:9,t:'Bridge B(m,n) = Γ(m)Γ(n)/Γ(m+n), trig form, other forms',
  d:'The bridge formula B(m, n) = Γ(m)Γ(n)/Γ(m+n) does the actual evaluating: memorise this one line, because half of all Beta–Gamma problems are it in disguise. For powers of sine and cosine use the trig form ∫₀^π/2 sin^(2m−1)θ cos^(2n−1)θ dθ = ½ B(m, n), with x = sin²θ: read m and n off the exponents, e.g. ∫₀^π/2 sin⁴θ dθ = 3π/16. Other forms: ∫₀^∞ x^(m−1)/(1+x)^(m+n) dx, and the duplication formula.',
  draw(B,i){const K=.32;
   Z2_box(B,0,2.5,K,10.4,2.0,.6,COL.pink,.2);Z2_T(B,0,3.05,K,'BRIDGE:',{b:1,sz:14,c:COL.pink});Z2_T(B,0,2.45,K,'B(m,n) = Γ(m) Γ(n) / Γ(m+n)',{b:1,sz:22,c:COL.pink});Z2_T(B,0,1.85,K,'memorise this one line',{sz:14,c:COL.gray});
   Z2_box(B,-3.3,-.7,K,5.6,3.5,.5,COL.gold,.16);Z2_T(B,-3.3,.65,K,'TRIG FORM (sin & cos)',{b:1,sz:15,c:COL.red});
   Z2_L(B,-3.3,.05,K,[['∫₀^π/2 sin^(2m−1)θ',{b:1,sz:14}],['· cos^(2n−1)θ dθ = ½ B(m,n)',{b:1,sz:14}],['(with x = sin²θ)',{sz:13,c:COL.gray}],['e.g. ∫₀^π/2 sin⁴θ dθ:',{b:1,sz:14,c:COL.ink}],['m = 5/2, n = ½ → ½ B(5/2, ½)',{sz:13}],['= 3π/16',{b:1,sz:16,c:COL.red}]],.43);
   Z2_box(B,3.3,-.7,K,5.6,3.5,.5,COL.teal,.16);Z2_T(B,3.3,.65,K,'OTHER FORMS (state one)',{b:1,sz:15,c:COL.teal});
   Z2_L(B,3.3,.05,K,[['B(m,n) = ∫₀^∞ x^(m−1)',{b:1,sz:14}],['/ (1+x)^(m+n) dx',{b:1,sz:14}],['same integral via y = 1 − x',{sz:13,c:COL.gray}],['duplication: Γ(n)Γ(n+½)',{b:1,sz:14}],['= 2^(1−2n) √π Γ(2n)',{b:1,sz:14}],['name the substitution',{sz:13,c:COL.red}]],.43);
   Z2_L(B,0,-2.9,K,[['pattern matches:',{b:1,sz:15,c:COL.green}],['substitute till it looks',{sz:14}],['like a Beta or a Gamma',{sz:14}]],.5);
   B.dyn((t,b)=>{const x=lerp(-4.6,4.6,(t%3.5)/3.5);b.L([[-4.6,2.12+K*-4.6,0],[x,2.12+K*x,0]],{c:COL.gold,w:3});b.D([x,2.12+K*x,0],.1,{f:COL.gold});
    const k=Math.floor(t/1.75)%2;Z2_box(b,k?3.3:-3.3,-.7,K,5.6,3.5,.5,COL.red,.16)});
  }}
);
(PACK['math:4']=PACK['math:4']||[]).push(
 {conv:true,tp:0,t:'Gradient ∇f: level curves, the uphill arrow, ∂f/∂s = ∇f·ê',
  d:'∇ = î ∂/∂x + ĵ ∂/∂y + k̂ ∂/∂z has three faces: ∇f turns a scalar field into a vector, ∇·F a vector field into a scalar, ∇×F a vector into a vector. The gradient ∇f is perpendicular to the level surface f = c and points up the hill, along the steepest ascent; the directional derivative ∂f/∂s = ∇f·ê is its component along ê, and the tangent plane to z = f(x, y) is ⊥ to ∇f. Watch the dot climb along ∇f: it crosses every level curve at right angles.',
  draw(B,i){const K=.31,C=[-2.4,-3.1,.2],R=2.4,H=2.1,f=(x,z)=>{const u=x-C[0],v=z-C[2];return C[1]+H*Math.max(0,1-(u*u+v*v)/(R*R))};
   Z2_box(B,-2.6,2.0,K,6.2,1.9,.5,COL.ink,.1);Z2_T(B,-2.6,2.45,K,'∇ OPERATOR, THREE FACES',{b:1,sz:15,c:COL.ink});Z2_T(B,-2.6,2.0,K,'∇ = î ∂/∂x + ĵ ∂/∂y',{b:1,sz:17});Z2_T(B,-2.2,1.55,K,'+ k̂ ∂/∂z',{b:1,sz:17});
   Z2_T(B,3.3,2.35,K,'GRADIENT ∇f',{b:1,sz:17,c:COL.green});
   Z2_box(B,3.3,.9,K,5.4,2.0,.5,COL.green,.12);
   Z2_L(B,3.3,1.45,K,[['∇f:  scalar → vector',{b:1,sz:15,c:COL.green}],['∇·F:  vector → scalar',{b:1,sz:15,c:COL.gold}],['∇×F:  vector → vector',{b:1,sz:15,c:COL.blue}]],.55);
   Z2_box(B,3.3,-2.3,K,5.4,3.4,.5,COL.teal,.12);
   Z2_L(B,3.3,-1.1,K,[['level curves f = c',{b:1,sz:15,c:COL.teal}],['∇f ⊥ level surface,',{b:1,sz:14}],['points up the hill',{sz:14}],['directional derivative',{sz:14,c:COL.gray}],['∂f/∂s = ∇f·ê',{b:1,sz:16,c:COL.red}],['tangent plane to z = f(x,y):',{sz:13,c:COL.gray}],['∇f is its normal',{sz:14}]],.42);
   // the hill z = f(x, y): level rings, the drop line z = f(x, y), and ∇f perpendicular to the ring, pointing uphill
   for(let k=1;k<=5;k++){const r=R*k/5;B.C([C[0],f(C[0]+r,C[2]),C[2]],r,{n:'y',c:COL.teal,w:1.1})}
   for(let k=0;k<10;k++){const a=k*PI/5;B.F(u=>[C[0]+R*(1-u)*cos(a),f(C[0]+R*(1-u)*cos(a),C[2]+R*(1-u)*sin(a)),C[2]+R*(1-u)*sin(a)],0,1,{c:COL.teal,w:1.1,seg:14})}
   B.C([C[0],C[1],C[2]],R,{n:'y',c:COL.teal,w:1.6});
   const h0=.9,r0=R*sqrt(1-h0/H),a0=.5,P0=[C[0]+r0*cos(a0),C[1]+h0,C[2]+r0*sin(a0)],nx=-cos(a0),nz=-sin(a0);
   B.C([C[0],C[1]+h0,C[2]],r0,{n:'y',c:COL.teal,w:2.4});
   B.L([P0,[P0[0],C[1],P0[2]]],{c:COL.gray,w:1.3,d:[4,3]});
   B.A([P0[0],P0[1]+.02,P0[2]],[P0[0]+nx*1.4,P0[1]+.02,P0[2]+nz*1.4],{c:COL.red,w:2.8});
   B.T([P0[0]+nx*.7,P0[1]+.5,P0[2]+nz*.7],'∇f',{b:1,sz:18,c:COL.red});B.T([P0[0]+nx*.7,P0[1]-.05,P0[2]+nz*.7],'steepest ascent',{sz:13,c:COL.gray});
   B.T([P0[0]+.15,(P0[1]+C[1])/2,P0[2]+.1],'z = f(x, y)',{sz:13,c:COL.gray,a:'left'});
   B.T([-4.95,C[1]+.8+K*-4.95,1.3],'level curves f = c',{sz:14,c:COL.teal,b:1,a:'right'});
   B.dyn((t,b)=>{const s=(t%3)/3,path=[];for(let j=0;j<=12;j++){const ss=s*j/12,rr=r0*(1-ss),hh=H*(1-rr*rr/(R*R));path.push([C[0]+rr*cos(a0),C[1]+hh,C[2]+rr*sin(a0)])}
    const r=r0*(1-s),h=H*(1-r*r/(R*R)),p=path[12];
    b.L(path,{c:COL.red,w:2.6});b.D(p,.16,{f:COL.gold});if(r>.05)b.C([C[0],C[1]+h,C[2]],r,{n:'y',c:COL.gold,w:2.2});
    b.A([P0[0],P0[1]+.02,P0[2]],[P0[0]+nx*1.4,P0[1]+.02,P0[2]+nz*1.4],{c:COL.red,w:2.8});
    const k=Math.floor(t/1.5)%3;Z2_box(b,3.3,1.45-k*.55,K,5.4,.5,.5,COL.red,.18)});
  }},
 {conv:true,tp:1,t:'Divergence ∇·F: net outflow; curl ∇×F: paddle-wheel spin',
  d:'Divergence ∇·F measures the net outflow per unit volume: positive at a source, negative at a sink, zero for incompressible flow. Curl ∇×F measures the local rotation — the spin of a paddle wheel placed in the field. ∇×F = 0 makes the field irrotational, hence conservative, so F = ∇φ for a potential φ. Identities worth marks: ∇×∇f = 0 and ∇·(∇×F) = 0. The Laplacian ∇²f = ∇·(∇f) closes the set: ∇²f = 0 is the steady-state temperature equation.',
  draw(B,i){const K=.31,Q=[-3.0,.3,0],s=.9,lp=(x,y,z)=>[x,y+K*x,z];
   Z2_box(B,-3.0,.3,K,1.8,1.8,1.8,COL.gold,.16);
   const dirs=[[-1,0,0],[1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
   dirs.forEach(d=>B.A(lp(Q[0]+d[0]*s,Q[1]+d[1]*s,Q[2]+d[2]*s),lp(Q[0]+d[0]*(s+.7),Q[1]+d[1]*(s+.7),Q[2]+d[2]*(s+.7)),{c:COL.gold,w:2.2}));
   Z2_T(B,-3.0,2.35,K,'DIVERGENCE ∇·F',{b:1,sz:17,c:COL.gold});
   Z2_T(B,-3.0,-1.85,K,'net outflow/unit volume',{b:1,sz:14,c:COL.ink});Z2_T(B,-3.0,-2.3,K,'positive = source,',{sz:14,c:COL.red});Z2_T(B,-3.0,-2.7,K,'negative = sink',{sz:14,c:COL.blue});
   // the paddle wheel, built in the camera-facing plane
   const W=[2.6,.3,0],pw=(u,v)=>[W[0]+.825*u-.271*v,W[1]+K*W[0]+.878*v,W[2]-.565*u-.395*v];
   B.F(a=>pw(1.1*cos(a),1.1*sin(a)),0,2*PI,{c:COL.blue,w:2.2,seg:40});
   Z2_T(B,2.6,2.35,K,'CURL ∇×F',{b:1,sz:17,c:COL.blue});
   Z2_T(B,2.6,-1.4,K,'paddle-wheel spin',{b:1,sz:15,c:COL.blue});Z2_T(B,2.6,-1.85,K,'∇×F = 0 ⇒ F conservative',{b:1,sz:14,c:COL.ink});Z2_T(B,2.6,-2.3,K,'⇒ F = ∇φ  (irrotational)',{b:1,sz:14,c:COL.red});
   Z2_box(B,-2.9,-3.9,K,5.8,1.7,.5,COL.green,.14);
   Z2_L(B,-2.9,-3.5,K,[['Identities worth marks:',{b:1,sz:14,c:COL.green}],['∇×∇f = 0,  ∇·(∇×F) = 0',{b:1,sz:14}],['quote when verifying',{sz:13,c:COL.gray}]],.4);
   Z2_box(B,2.9,-3.9,K,5.8,1.7,.5,COL.ink,.1);
   Z2_L(B,2.9,-3.5,K,[['Laplacian ∇²f = ∇·(∇f)',{b:1,sz:14,c:COL.ink}],['harmonic when ∇²f = 0',{b:1,sz:14}],['(steady-state temperature)',{sz:13,c:COL.gray}]],.4);
   B.dyn((t,b)=>{const u=(t%2.5)/2.5,x=lerp(-5.3,-.8,u);
    if(x>-5.2)b.L([lp(Math.max(-5.3,x-.7),Q[1],0),lp(x,Q[1],0)],{c:COL.red,w:2.4});b.D(lp(x,Q[1],0),.15,{f:COL.red});
    const th=t*1.5;for(let k=0;k<4;k++)b.L([pw(0,0),pw(1.1*cos(th+k*PI/2),1.1*sin(th+k*PI/2))],{c:COL.blue,w:2});
    [0,PI].forEach(o=>{b.F(a=>pw(1.1*cos(a),1.1*sin(a)),th+o,th+o+.8,{c:COL.red,w:2.2,seg:12});b.A(pw(1.1*cos(th+o+.62),1.1*sin(th+o+.62)),pw(1.1*cos(th+o+.8),1.1*sin(th+o+.8)),{c:COL.red,w:2.2})});
    b.D(pw(0,0),.14,{f:COL.paper})});
  }},
 {conv:true,tp:4,t:'Green (plane): ∮ P dx + Q dy = ∬ (∂Q/∂x − ∂P/∂y) dA',
  d:'Green’s theorem in the plane: ∮_C (P dx + Q dy) = ∬_D (∂Q/∂x − ∂P/∂y) dA. C must be closed — the boundary of the plane region D — and positively oriented, anticlockwise, so that D stays on your left. The left-hand side is the circulation of the field (P, Q) round C; the right-hand side is the total curl of the field inside D. Watch the rim dot go anticlockwise: that orientation makes the two sides agree; every little swirl inside D adds to it.',
  draw(B,i){const K=.31,O=[-2.9,-.9,0],Rx=2.6,Rz=1.9,rim=a=>[O[0]+Rx*cos(a),O[1],O[2]+Rz*sin(a)];
   Z2_T(B,-2.9,2.25,K,'THE THREE BIG THEOREMS',{b:1,sz:16,c:COL.ink});Z2_L(B,-2.9,1.75,K,[['boundary data replaces',{sz:13,c:COL.gray}],['interior data',{sz:13,c:COL.gray}]],.42);
   const pts=[];for(let k=0;k<=40;k++)pts.push(rim(k/40*2*PI));B.P(pts,{f:COL.teal,a:.2,c:COL.teal,w:1,nostroke:true});B.L(pts,{c:COL.green,w:2.6});
   const sw=[[-1.2,-.5],[1.0,-.4],[-.1,.9]];sw.forEach(q=>B.C([O[0]+q[0],O[1]+.02,O[2]+q[1]],.32,{n:'y',c:COL.gold,w:1.5}));
   B.T([O[0],O[1]+.05,O[2]+.3],'D',{b:1,sz:18,c:COL.teal});const rc=rim(2.7);B.T([rc[0],rc[1]+.25,rc[2]],'C',{b:1,sz:18,c:COL.green});
   Z2_T(B,-2.9,-3.3,K,'circulation = total curl in D',{b:1,sz:15,c:COL.ink});
   Z2_T(B,-2.9,-3.75,K,'positively oriented:',{sz:14,c:COL.gray});Z2_T(B,-2.9,-4.2,K,'(anticlockwise)',{b:1,sz:15,c:COL.red});
   Z2_T(B,3.3,2.4,K,'GREEN (plane)',{b:1,sz:17,c:COL.green});
   Z2_T(B,3.3,1.8,K,'∮_C (P dx + Q dy)',{b:1,sz:19});Z2_T(B,3.3,1.2,K,'= ∬_D (∂Q/∂x − ∂P/∂y) dA',{b:1,sz:17,c:COL.red});
   Z2_box(B,3.3,-.4,K,5.4,2.2,.5,COL.green,.12);
   Z2_L(B,3.3,.25,K,[['closed curve C = boundary',{b:1,sz:14,c:COL.green}],['of the plane region D',{sz:14}],['positively oriented',{sz:14}],['(anticlockwise)',{b:1,sz:14,c:COL.red}]],.45);
   B.dyn((t,b)=>{const a=-2*PI*(t%4)/4,p=rim(a),q=[p[0]+sin(a)*.7,p[1],p[2]-cos(a)*.7];
    b.F(u=>rim(u),a,a+.7,{c:COL.gold,w:3,seg:10});b.D(p,.17,{f:COL.gold});b.A(p,q,{c:COL.gold,w:2.6});b.D(p,.09,{f:COL.red});
    sw.forEach((s,k)=>{const th=-t*2+k*2.1,c=[O[0]+s[0],O[1]+.03,O[2]+s[1]];b.L([c,[c[0]+.32*cos(th),c[1],c[2]+.32*sin(th)]],{c:COL.gold,w:2});b.D(c,.07,{f:COL.gold})})});
  }},
 {conv:true,tp:5,t:'Stokes (open surface): ∮ F·dr = ∬ (∇×F)·n dS',
  d:'Stokes’ theorem: ∮_C F·dr = ∬_S (∇×F)·n dS. Here S is an open surface (the cap) and C is the rim curve that bounds it. Orientation matters: the direction of travel round the rim must match the normal n of the cap by the right-hand rule — curl the fingers of your right hand along C and the thumb points along n. Any cap with the same rim gives the same answer, so choose the flattest cap available; Green’s theorem is simply the flat cap lying in the plane.',
  draw(B,i){const K=.31,O=[-2.6,-1.5,.2],R=2.2,ca=.72,cap=(a,r)=>[O[0]+r*cos(a),O[1]+ca*sqrt(R*R-r*r),O[2]+r*sin(a)],rim=u=>[O[0]+R*cos(u),O[1],O[2]+R*sin(u)];
   for(let k=1;k<=3;k++){const r=R*k/4;B.F(u=>cap(u,r),0,2*PI,{c:COL.blue,w:1.1,seg:40})}
   for(let k=0;k<8;k++)B.F(u=>cap(k*PI/4,R*(1-u)),0,1,{c:COL.blue,w:1.1,seg:12});
   B.F(rim,-.6,2.54,{c:COL.ink,w:2.6,seg:30});B.F(rim,2.54,5.68,{c:COL.ink,w:1.6,d:[5,4],seg:30});
   const top=[O[0],O[1]+ca*R,O[2]];B.A(top,[top[0],top[1]+1.2,top[2]],{c:COL.red,w:2.8});B.T([top[0]+.3,top[1]+1.3,top[2]],'n',{b:1,sz:18,c:COL.red});
   const sp=cap(2.9,1.3);B.T([sp[0],sp[1]+.15,sp[2]],'S: cap surface',{b:1,sz:14,c:COL.blue});const rp=rim(.2);B.T([rp[0],rp[1]+.25,rp[2]],'C: rim curve',{b:1,sz:14,c:COL.ink});
   Z2_T(B,3.3,2.4,K,'STOKES (open surface)',{b:1,sz:17,c:COL.blue});
   Z2_T(B,3.3,1.8,K,'∮_C F·dr = ∬_S (∇×F)·n dS',{b:1,sz:17});
   Z2_box(B,3.3,-.3,K,5.4,3.4,.5,COL.blue,.12);
   Z2_L(B,3.3,.7,K,[['S: cap surface, C: rim curve',{b:1,sz:14,c:COL.blue}],['orientation:',{sz:14,c:COL.gray}],['rim direction matches n',{sz:14}],['(right-hand rule)',{sz:14,c:COL.gray}],['any cap, same rim:',{sz:14}],['→ the same answer',{b:1,sz:14,c:COL.red}]],.45);
   B.dyn((t,b)=>{const a=-2*PI*(t%4)/4,p=[rim(a)[0],O[1]+.03,rim(a)[2]],q=[p[0]+sin(a)*.7,p[1],p[2]-cos(a)*.7];
    b.F(u=>[rim(u)[0],O[1]+.03,rim(u)[2]],a,a+.7,{c:COL.gold,w:3,seg:10});b.D(p,.17,{f:COL.gold});b.A(p,q,{c:COL.gold,w:2.6});
    const g=(t%1.5)/1.5;b.D([top[0],top[1]+.15+.65*g,top[2]],.14,{f:COL.gold});
    const ph=PI/2*(.5-.5*cos(t*.9)),th=t*.6,r=R*.6,sd=[O[0]+r*sin(ph)*cos(th),O[1]+ca*sqrt(R*R-r*r*sin(ph)*sin(ph)),O[2]+r*sin(ph)*sin(th)];b.D(sd,.15,{f:COL.red})});
  }},
 {conv:true,tp:6,t:'Gauss (closed surface): ∯ F·n dS = ∭ (∇·F) dV',
  d:'The Gauss divergence theorem: ∯_S F·n dS = ∭_V (∇·F) dV for a closed surface S with outward normal n — the total flux out of S equals the total divergence inside V. Verification recipe for all three: parametrise the boundary or surface, compute both sides, state orientation assumptions. Check ∇×F = 0 or ∇·F = 0 first — a zero answer is a one-line proof, not a mistake. Choose by geometry: plane region → Green, surface with a rim → Stokes, closed surface → Gauss.',
  draw(B,i){const K=.31,C=[-2.8,-.1,.2],R=1.7;
   [-1.15,-.6,0,.6,1.15].forEach(h=>B.C([C[0],C[1]+h,C[2]],sqrt(R*R-h*h),{n:'y',c:COL.blue,w:1.1}));B.C(C,R,{n:'z',c:COL.blue,w:1.5});B.C(C,R,{n:'x',c:COL.blue,w:1.1});
   const dirs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
   dirs.forEach(d=>B.A([C[0]+d[0]*R,C[1]+d[1]*R,C[2]+d[2]*R],[C[0]+d[0]*(R+.5),C[1]+d[1]*(R+.5),C[2]+d[2]*(R+.5)],{c:COL.blue,w:2.2}));
   B.T([C[0],C[1]+R+.8,C[2]],'n',{b:1,sz:16,c:COL.blue});B.T([C[0]+R+.9,C[1]+.1,C[2]],'n',{b:1,sz:16,c:COL.blue});
   Z2_T(B,3.3,2.4,K,'GAUSS (closed surface)',{b:1,sz:17,c:COL.blue});
   Z2_T(B,3.3,1.8,K,'∯_S F·n dS = ∭_V (∇·F) dV',{b:1,sz:17});
   Z2_L(B,3.3,1.05,K,[['closed surface, outward n',{b:1,sz:14,c:COL.blue}],['total flux out of S',{sz:14,c:COL.gray}],['= total divergence in V',{b:1,sz:14,c:COL.ink}]],.45);
   Z2_box(B,3.3,-2.1,K,5.4,3.6,.5,COL.gold,.12);
   Z2_L(B,3.3,-.65,K,[['VERIFICATION RECIPE',{b:1,sz:15,c:COL.red}],['1. parametrise C or S',{sz:14}],['2. compute both sides',{sz:14}],['3. state orientation',{sz:14}],['first check ∇×F = 0 or ∇·F = 0',{b:1,sz:14,c:COL.red}],['zero ⇒ one-line proof,',{sz:14}],['not a mistake',{sz:14}]],.45);
   Z2_box(B,-2.8,-4.0,K,5.8,2.3,.5,COL.green,.12);
   Z2_L(B,-2.8,-3.3,K,[['Choose by geometry:',{b:1,sz:14,c:COL.green}],['plane region → Green',{sz:14}],['surface + rim → Stokes',{sz:14}],['closed box → Gauss',{b:1,sz:14}]],.45);
   B.dyn((t,b)=>{const g=(t%1.5)/1.5;dirs.forEach(d=>b.D([C[0]+d[0]*(R+.5*g),C[1]+d[1]*(R+.5*g),C[2]+d[2]*(R+.5*g)],.14,{f:COL.gold}));
    const ph=PI/2*(.5-.5*cos(t*.9)),th=t*.6,p=[C[0]+R*sin(ph)*cos(th),C[1]+R*cos(ph),C[2]+R*sin(ph)*sin(th)];b.A(C,p,{c:COL.red,w:2.2,d:[4,3]});b.D(p,.16,{f:COL.red});
    const k=Math.floor(t/1.5)%3;Z2_box(b,3.3,-1.1-k*.45,K,5.4,.42,.5,COL.red,.18)});
  }}
);


}

{
/* ---- pack: phy-a.js ---- */

PACK['phy:0']=[
// ---------- U1 Wave Optics ----------
{tp:0,t:'Thin film: one ray, two reflected rays',
 d:'A ray striking a thin film (index μ, thickness t) is partly reflected at the top; the rest is refracted, reflected at the bottom and refracted out: one wave split in two. The second ray has an extra path 2μt cos r, and the top reflection (rarer to denser) adds a λ/2 flip. In reflected light the film is bright when 2μt cos r = (2n−1)λ/2 and dark when 2μt cos r = nλ; at t → 0 it is dark, the top of a soap film.',
 draw(B,i){
  B.T([0,2.2,0],'Thin film: Δ = 2μt cos r + λ/2',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.P([[-6.2,-.6,0],[-2,-.6,0],[-2,.4,0],[-6.2,.4,0]],{f:COL.blue,a:.2,c:COL.blue,w:1.2});
  const P=[-4.2,.4],Q=[-3.63,-.6],R=[-3.06,.4];
  A([-5.6,2.0],P,{c:COL.gold,w:2.6});
  A(P,[-2.8,1.8],{c:COL.teal,w:2.4});
  A(P,Q,{c:COL.teal,w:2});A(Q,R,{c:COL.teal,w:2});A(R,[-1.93,1.66],{c:COL.red,w:2.6});
  A(Q,[-3.1,-1.6],{c:COL.gray,w:1.4,d:[5,4]});
  L([[-4.2,-.5],[-4.2,1.35]],{c:COL.gray,d:[4,4],w:1.2});
  A([-5.85,-.55],[-5.85,.35],{c:COL.ink,w:1.6});A([-5.85,.35],[-5.85,-.55],{c:COL.ink,w:1.6});
  T(-6.05,-.1,'t',{sz:18,b:1});
  T(-5.7,.95,'air',{sz:14,c:COL.gray});T(-5.4,-1.2,'air',{sz:14,c:COL.gray});
  T(-2.4,-.1,'film μ',{sz:14,c:COL.blue,b:1});
  T(-4.7,1.15,'i',{sz:16,b:1});T(-3.3,-.45,'r',{sz:16,b:1});
  T(-3.0,1.05,'ray 1',{sz:14,c:COL.teal,b:1});T(-1.5,1.5,'ray 2',{sz:14,c:COL.red,b:1});
  T(-2.6,-1.9,'transmitted',{sz:13,c:COL.gray});
  T(3.6,1.5,'extra path: 2μt cos r',{sz:17,b:1});
  T(3.6,.9,'+ λ/2 phase flip at the top',{sz:15,c:COL.red});T(3.6,.45,'surface (rarer → denser)',{sz:15,c:COL.red});
  T(3.6,-.2,'bright (reflected light):',{sz:14,c:COL.gray});
  T(3.6,-.8,'2μt cos r = (2n−1)λ/2',{sz:20,b:1,c:COL.teal});
  T(3.6,-1.5,'dark (reflected light):',{sz:14,c:COL.gray});
  T(3.6,-2.1,'2μt cos r = nλ',{sz:20,b:1,c:COL.teal});
  T(3.6,-2.9,'t → 0 ⇒ dark:',{sz:14,c:COL.gray});T(3.6,-3.4,'black film top, dark ring centre',{sz:14,c:COL.gray});
  T(3.6,-4.0,'each λ needs its own t ⇒ colours',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%4)/4;
   if(u<.4){const k=u/.4;b.D([-5.6+1.4*k,2-1.6*k,0],.14,{f:COL.gold});return}
   const k=(u-.4)/.6;b.D([-4.2+1.4*k,.4+1.4*k,0],.14,{f:COL.teal});
   const e=[[-4.2,.4],[-3.63,-.6],[-3.06,.4],[-1.93,1.66]],s=k*3,j=Math.min(2,Math.floor(s)),f=s-j;
   b.D([e[j][0]+(e[j+1][0]-e[j][0])*f,e[j][1]+(e[j+1][1]-e[j][1])*f,0],.14,{f:COL.red})});
 }},
{tp:0,t:'Two ways to make two coherent sources',
 d:'Interference needs two coherent sources: waves with a constant phase difference. Both are taken from one source. Division of amplitude splits one ray into two rays with a thin film or a half-silvered plate (Newton\'s rings, Michelson). Division of wavefront lets one wavefront pass through two openings (Young\'s double slit). The fringes only move energy around: dark bands lose what bright bands gain.',
 draw(B,i){
  B.T([0,2.25,0],'Two ways to make coherent sources',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o),D=(p,o)=>B.D([p[0],p[1],0],.1,o);
  A([-5.8,.3],[-4.15,.3],{c:COL.gold,w:2.6});
  L([[-3.5,1.1],[-4.4,-.5]],{c:COL.teal,w:3.2});
  A([-3.95,.3],[-2.7,1.5],{c:COL.red,w:2.2});
  A([-3.95,.3],[-1.8,.3],{c:COL.teal,w:2.2});
  T(-1.5,1.1,'half reflected',{sz:13,c:COL.red});
  T(-2.0,-.25,'half transmitted',{sz:13,c:COL.teal});
  T(-3.6,-1.0,'division of amplitude',{b:1,sz:16,c:COL.teal});
  T(-3.6,-1.55,'thin film, Newton\'s rings',{sz:14});T(-3.6,-2.1,'Michelson, wedge film',{sz:14});
  [.4,-.2].forEach(y=>A([.5,y],[1.4,y],{c:COL.gold,w:2}));
  L([[1.6,-.9],[1.6,-.32]],{c:COL.ink,w:3});L([[1.6,-.08],[1.6,.28]],{c:COL.ink,w:3});L([[1.6,.52],[1.6,1.0]],{c:COL.ink,w:3});
  T(.5,.85,'one wavefront',{sz:13,c:COL.gold});
  T(1.15,-.55,'S₁',{sz:13,b:1});T(1.15,.7,'S₂',{sz:13,b:1});
  L([[5.6,-1.0],[5.6,1.1]],{c:COL.ink,w:2});
  [-.8,-.4,0,.4,.8].forEach((y,k)=>D([5.45,y],{f:k%2?COL.ink:COL.red}));
  T(5.6,1.4,'screen',{sz:13});
  T(3.6,-1.0,'division of wavefront',{b:1,sz:16,c:COL.gold});
  T(3.6,-1.55,'Young\'s double slit:',{sz:14});T(3.6,-2.1,'two slits, one wavefront',{sz:14});
  T(0,-3.3,'same source ⇒ constant phase difference ⇒ coherent',{sz:15,b:1});
  T(0,-3.9,'fringes only redistribute energy: bright gain = dark loss',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%3)/3;
   if(u<.5){const k=u*2;b.D([-5.8+1.85*k,.3,0],.13,{f:COL.gold})}else{const k=(u-.5)*2;
    b.D([-3.95-1.25*k,.3+1.2*k,0],.13,{f:COL.red});b.D([-3.95+2.15*k,.3,0],.13,{f:COL.teal})}
   for(let k=0;k<3;k++){const r=((t*.9+k*.6)%1.8)+.05,o={c:k%2?COL.red:COL.teal,w:1.4};
    b.F(a=>[1.6+cos(a)*r,-.2+sin(a)*r,0],-PI/2,PI/2,o);b.F(a=>[1.6+cos(a)*r,.4+sin(a)*r,0],-PI/2,PI/2,o)}});
 }},
{tp:1,t:'Newton’s rings: λ from two ring diameters',
 d:'Count the dark rings outward from the dark centre: the nth has diameter Dₙ with Dₙ² = 4nλR, because the air film thickness is t = r²/2R and darkness needs 2t = nλ. So Dₙ² plotted against n is a straight line through the origin of slope 4λR, and two rings remove any error in locating the centre: λ = (D²ₙ₊ₚ − D²ₙ)/(4pR). E.g. R = 1 m, D₄ = 3.07 mm, D₉ = 4.61 mm give λ = 589 nm.',
 draw(B,i){
  B.T([0,2.2,0],'Newton’s rings: λ from two diameters',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o);
  const cx=-3.6,cy=-.6;
  for(let n=1;n<=9;n++)B.C([cx,cy,0],sqrt(n)*.55,{n:'z',c:COL.ink,w:2.2});
  B.D([cx,cy,0],.12,{f:COL.ink});
  L([[cx-1.1,cy],[cx+1.1,cy]],{c:COL.red,w:2.4});
  L([[cx-1.65,cy],[cx+1.65,cy]],{c:COL.teal,w:1.6,d:[6,4]});
  T(cx,-2.8,'red: D₄   dashed: D₉',{sz:16,b:1});
  T(cx,-3.4,'rings crowd outward: D ∝ √n',{sz:14,c:COL.gray});
  T(3.6,1.5,'Dₙ² = 4nλR  (dark rings)',{b:1,sz:18});
  T(3.6,.9,'λ = (D²ₙ₊ₚ − D²ₙ)/(4pR)',{b:1,sz:18,c:COL.red});
  T(3.6,.3,'e.g. R = 1 m, p = 5',{sz:14,c:COL.gray});
  T(3.6,-.3,'D₄ = 3.07,  D₉ = 4.61 mm',{sz:15});
  T(3.6,-.9,'⇒ λ = 589 nm',{sz:18,b:1,c:COL.red});
  T(3.6,-1.4,'film t = r²/2R; dark: 2t = nλ',{sz:14,c:COL.gray});
  plot(B,[.6,-3.8,0],4.2,1.9,'n','D²ₙ');
  for(let n=1;n<=9;n++)B.D([.6+n*.46,-3.8+n*.21,0],.09,{f:n===4||n===9?COL.red:COL.ink});
  L([[.6,-3.8],[4.74,-1.91]],{c:COL.red,w:2});
  T(3.0,-3.1,'slope = 4λR',{sz:14,c:COL.red});
  B.dyn((t,b)=>{const n=1+Math.floor(t/.6)%9,r=sqrt(n)*.55;
   b.C([cx,cy,0],r,{n:'z',c:COL.red,w:3.2});b.D([cx+r,cy,0],.13,{f:COL.red})});
 }},
{tp:2,t:'Michelson interferometer: count the fringes',
 d:'Light from the source meets the half-silvered plate M at 45° and splits into two beams: one to the fixed mirror M₂, one to the movable mirror M₁. They return, recombine at M and the fringes are seen in the telescope. Moving M₁ by λ/2 changes that path by λ (there and back), so one fringe crosses the field: d = Nλ/2. E.g. a 0.3 mm shift with 1000 fringes gives λ = 2d/N = 600 nm. Plate C equalises the glass path.',
 draw(B,i){
  B.T([0,2.2,0],'Michelson: d = Nλ/2, so λ = 2d/N',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-3.7,.1],[-2.3,-1.3]],{c:COL.teal,w:3.2});
  L([[-4.15,.1],[-2.75,-1.3]],{c:COL.gray,w:1.6,d:[5,4]});
  A([-5.8,-.6],[-3.5,-.6],{c:COL.gold,w:2.4});
  A([-3,-.6],[-.8,-.6],{c:COL.gold,w:2.4});
  A([-.8,-.48],[-3,-.48],{c:COL.red,w:2});
  A([-3,-.6],[-3,1.0],{c:COL.gold,w:2.4});
  A([-2.86,1.0],[-2.86,-.6],{c:COL.red,w:2});
  A([-3,-.6],[-3,-2.3],{c:COL.teal,w:2.8});
  L([[-.7,-1.2],[-.7,0]],{c:COL.ink,w:4});
  L([[-3.5,1.1],[-2.5,1.1]],{c:COL.ink,w:4});
  A([-1.3,-2.1],[-.1,-2.1],{c:COL.gray,w:1.6});A([-.1,-2.1],[-1.3,-2.1],{c:COL.gray,w:1.6});
  T(-5.7,-.1,'S',{sz:19,b:1,c:COL.gold});T(-5.4,-1.1,'source',{sz:13,c:COL.gray});
  T(-4.4,1.1,'M₂ fixed',{sz:14,b:1});T(-.7,-1.65,'M₁ movable',{sz:14,b:1});
  T(-3.95,.45,'M',{sz:16,b:1,c:COL.teal});T(-4.55,.45,'C',{sz:16,b:1,c:COL.gray});
  T(-3,-2.75,'telescope',{sz:13,c:COL.teal,b:1});
  T(3.6,1.5,'move M₁ by d ⇒',{sz:15});T(3.6,1.0,'N fringes cross the field',{sz:15});
  T(3.6,.3,'d = Nλ/2',{sz:22,b:1,c:COL.red});
  T(3.6,-.4,'e.g. d = 0.3 mm, N = 1000',{sz:14});
  T(3.6,-1.0,'λ = 2d/N = 600 nm',{sz:17,b:1});
  T(3.6,-1.8,'M: half-silvered plate, 45°',{sz:14,c:COL.gray});
  T(3.6,-2.3,'C: compensating plate,',{sz:14,c:COL.gray});T(3.6,-2.8,'equal glass path in both arms',{sz:14,c:COL.gray});
  T(3.6,-3.5,'measures λ, thickness, n of a gas',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%4)/4,tri=u<.5?u*2:2-u*2,dx=.12*sin(t*1.5);
   b.L([[-.7+dx,-1.2,0],[-.7+dx,0,0]],{c:COL.ink,w:4});
   b.D([lerp(-3,-.8+dx,tri),-.54,0],.13,{f:COL.gold});
   b.D([-2.93,lerp(-.6,1.0,tri),0],.13,{f:COL.gold});
   b.D([-3,lerp(-.6,-2.3,(u*2)%1),0],.13,{f:COL.red})});
 }},
{tp:3,t:'Single slit: central maximum is 2λD/a wide',
 d:'Light passing a slit of width a spreads out. The first dark fringe on a screen at distance D is at sinθ = λ/a, that is a height y₁ = λD/a, and the central bright band is twice as wide as the others: 2λD/a. E.g. a = 0.2 mm, λ = 500 nm, D = 1 m gives y₁ = 2.5 mm and a 5 mm central band. The secondary maxima are very weak, about 1/22 and 1/61 of the central intensity. A narrower slit gives a wider pattern.',
 draw(B,i){
  B.T([0,2.2,0],'Single slit: central band = 2λD/a',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o);
  L([[-5.2,-3.4],[-5.2,1.4]],{c:COL.ink,w:1,d:[2,5]});
  T(-5.2,1.7,'slit width a',{sz:14,b:1});
  L([[-.3,-3.5],[-.3,1.7]],{c:COL.ink,w:2});T(.35,1.4,'screen',{sz:14});
  T(-2.9,-3.6,'dotted ray → first dark fringe y₁',{sz:13,c:COL.gray});
  const sinc=x=>abs(x)<1e-4?1:sin(x)/x;
  B.dyn((t,b)=>{const h=.375+.125*sin(t*1.1),y1=.385/h,ll=(p,o)=>b.L(p.map(q=>[q[0],q[1],0]),o),aa=(p,q,o)=>b.A([p[0],p[1],0],[q[0],q[1],0],o);
   ll([[-5.2,-h],[-5.2,-3.3]],{c:COL.ink,w:4});ll([[-5.2,h],[-5.2,1.3]],{c:COL.ink,w:4});
   [-.6,0,.6].forEach(k=>aa([-6.1,k*h],[-5.4,k*h],{c:COL.gold,w:2}));
   aa([-5.5,-h+.02],[-5.5,h-.02],{c:COL.red,w:1.4});aa([-5.5,h-.02],[-5.5,-h+.02],{c:COL.red,w:1.4});
   ll([[-5.2,0],[-.3,y1]],{c:COL.gray,d:[5,4],w:1.2});ll([[-5.2,0],[-.3,-y1]],{c:COL.gray,d:[5,4],w:1.2});
   b.F(y=>[-.3+1.6*pow(sinc(PI*y/y1),2),y,0],-3.4,1.6,{c:COL.red,w:3,seg:100});
   b.D([-.3,y1,0],.1,{f:COL.ink});b.D([-.3,-y1,0],.1,{f:COL.ink})});
  T(4.0,1.5,'minima: a sinθ = mλ',{sz:19,b:1});
  T(4.0,1.0,'m = 1, 2, 3 …',{sz:14,c:COL.gray});
  T(4.0,.4,'first minimum: y₁ = λD/a',{sz:16});
  T(4.0,-.3,'central width = 2λD/a',{sz:18,c:COL.red,b:1});
  T(4.0,-.8,'(twice the secondary maxima)',{sz:13,c:COL.gray});
  T(4.0,-1.6,'e.g. a = 0.2 mm, λ = 500 nm',{sz:14,c:COL.gray});
  T(4.0,-2.1,'D = 1 m ⇒ y₁ = 2.5 mm',{sz:15});
  T(4.0,-2.6,'central band 5 mm wide',{sz:15});
  T(4.0,-3.3,'secondary maxima weak:',{sz:14,c:COL.gray});
  T(4.0,-3.8,'I₁ ≈ I₀/22,  I₂ ≈ I₀/61',{sz:15});
 }},
{tp:3,t:'Double slit: fringes inside a diffraction envelope',
 d:'Two slits of width a separated by d each diffract the light, and the two diffracted beams interfere. The result is fine two-slit fringes (d sinθ = mλ) whose heights follow the single-slit envelope (a sinθ = mλ). Where an interference maximum falls on a diffraction minimum that order is missing: with d = 2a the orders m = 2, 4, 6… vanish. In the exam sketch both: the dotted envelope and the fringes beneath it.',
 draw(B,i){
  B.T([0,2.2,0],'Double slit: fringes in an envelope',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-5.6,-3.3],[-5.6,.03]],{c:COL.ink,w:3});L([[-5.6,.27],[-5.6,.53]],{c:COL.ink,w:3});L([[-5.6,.77],[-5.6,.95]],{c:COL.ink,w:3});
  A([-6.2,.4],[-5.75,.4],{c:COL.gold,w:2});
  T(-4.3,1.05,'slits: width a, gap d',{sz:13});
  const xc=1.0,base=-2.8,sinc=x=>abs(x)<1e-4?1:sin(x)/x,I=s=>{const e=abs(sinc(1.2*s));return 1.9*cos(2.4*s)**2*e};
  L([[-3.0,base],[5.6,base]],{c:COL.ink,w:1.5});
  T(-3.4,base,'I',{sz:14,b:1});
  ribbon(B,x=>base+I(x-xc),xc-3.6,xc+4.6,.5,{f:COL.red});
  B.F(x=>[x,base+I(x-xc),0],xc-3.6,xc+4.6,{c:COL.red,w:2.6,seg:160});
  B.F(x=>[x,base+1.9*abs(sinc(1.2*(x-xc))),0],xc-3.6,xc+4.6,{c:COL.gold,w:1.8,d:[6,5],seg:120});
  T(xc,base-.35,'m = 0',{sz:13});[1.31,3.93].forEach(s=>{T(xc+s,base-.35,''+Math.round(s/1.31),{sz:13});T(xc-s,base-.35,''+Math.round(s/1.31),{sz:13})});
  T(xc+2.62,base+.6,'m = 2 missing',{sz:13,c:COL.red,b:1});T(xc-2.62,base+.6,'missing',{sz:13,c:COL.red,b:1});
  T(1.0,-3.75,'position on screen →',{sz:13,c:COL.gray});
  T(3.6,1.5,'fringes: d sinθ = mλ',{sz:17,b:1,c:COL.red});
  T(3.6,.9,'envelope (one slit): a sinθ = mλ',{sz:14,c:COL.gold});
  T(3.6,.2,'d = 2a ⇒ m = 2, 4, 6 … missing',{sz:15,b:1});
  B.dyn((t,b)=>{const x=xc+3.4*sin(t*.9),y=base+I(x-xc);
   b.L([[x,base,0],[x,y,0]],{c:COL.teal,w:1.4});b.D([x,y,0],.13,{f:COL.gold})});
 }},
{tp:4,t:'Circular aperture: Airy disc and rings',
 d:'A round hole of diameter D does not give a sharp point of light: the pattern is a bright central disc (the Airy disc) with faint concentric rings. The first dark ring lies at sinθ = 1.22λ/D; the 1.22 comes from the round shape. The disc holds about 84% of the light. E.g. D = 2 mm and λ = 550 nm seen 1 m away give a disc radius 1.22λL/D ≈ 0.34 mm. A smaller hole makes a bigger disc; this blur limits resolution.',
 draw(B,i){
  B.T([0,2.2,0],'Circular hole: Airy disc and rings',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o);
  const J1=u=>{let term=u/2,s=term;for(let k=0;k<18;k++){term*=-(u/2)*(u/2)/((k+1)*(k+2));s+=term}return s};
  const I=r=>{const u=abs(r)<1e-6?1e-6:r*6.386,a=2*J1(u)/u;return a*a};
  const cx=-3.6,cy=-.9;
  B.C([cx,cy,0],.6,{n:'z',f:COL.red,a:.55});B.C([cx,cy,0],.85,{n:'z',c:COL.gold,w:6});B.C([cx,cy,0],1.28,{n:'z',c:COL.gold,w:4});
  B.C([cx,cy,0],.6,{n:'z',c:COL.ink,w:1.2});
  T(cx,cy,'Airy disc',{sz:13,b:1});T(-2.6,0,'faint rings',{sz:13,c:COL.gold,b:1});
  T(-5.7,.75,'first dark ring',{sz:13,c:COL.ink});L([[-5.2,.6],[-4.15,-.4]],{c:COL.ink,w:1.2});
  L([[cx-1.75,-3.7],[cx+1.75,-3.7]],{c:COL.ink,w:1.4});
  B.F(x=>[x,-3.7+1.3*I(x-cx),0],cx-1.6,cx+1.6,{c:COL.red,w:2.6,seg:120});
  T(-1.3,-3.7,'intensity',{sz:13,c:COL.red,b:1});
  T(3.6,1.5,'first dark ring:',{sz:15});
  T(3.6,.9,'sinθ = 1.22λ/D',{sz:21,b:1,c:COL.red});
  T(3.6,.3,'D = diameter of the hole',{sz:14,c:COL.gray});
  T(3.6,-.4,'Airy disc ≈ 84% of the light',{sz:15});
  T(3.6,-1.0,'disc radius r₁ = 1.22λL/D',{sz:15});
  T(3.6,-1.8,'e.g. D = 2 mm, λ = 550 nm',{sz:14,c:COL.gray});
  T(3.6,-2.3,'L = 1 m ⇒ r₁ ≈ 0.34 mm',{sz:15,b:1});
  T(3.6,-3.1,'smaller hole ⇒ bigger disc',{sz:15});
  T(3.6,-3.7,'this blur limits resolution',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const r=1.5*sin(t*.8),y=-3.7+1.3*I(r);
   b.D([cx,cy+r,0],.11,{f:COL.ink});b.L([[cx+r,-3.7,0],[cx+r,y,0]],{c:COL.teal,w:1.2});b.D([cx+r,y,0],.12,{f:COL.gold})});
 }},
{tp:5,t:'Grating numbers: 15000 lines per inch',
 d:'First turn the ruling into the grating element: d = width / number of lines, so 15000 lines per inch gives d = 2.54 cm/15000 ≈ 1.69 µm. The bright orders satisfy d sinθ = mλ, so with λ = 500 nm: m = 1 at 17.2°, m = 2 at 36.2°, m = 3 at 62.4°. Because sinθ cannot exceed 1 the largest order is m < d/λ = 3.4, so three orders appear on each side. Measuring θ then gives λ = d sinθ/m.',
 draw(B,i){
  B.T([0,2.2,0],'Grating numbers: 15000 lines/inch',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o),D=(p,o)=>B.D([p[0],p[1],0],.07,o);
  L([[-5.4,-3.3],[-5.4,.9]],{c:COL.teal,w:4});
  for(let k=0;k<15;k++)D([-5.4,-3.15+k*.28],{f:COL.paper});
  A([-6.1,-2.2],[-5.6,-2.2],{c:COL.gold,w:2.4});
  T(-5.4,-3.6,'grating',{sz:13,c:COL.teal,b:1});
  const G=[-5.2,-2.2],th=[0,17.2,36.2,62.4].map(d=>d*PI/180);
  th.forEach((a,m)=>{const e=[G[0]+3.6*cos(a),G[1]+3.6*sin(a)];A(G,e,{c:m?COL.red:COL.ink,w:m?2.4:1.8});T(e[0]+(m===3?-.9:.55),e[1]+(m===3?.1:.2),'m = '+m,{sz:15,b:1,c:m?COL.red:COL.ink})});
  T(-2.4,-3.3,'orders fan out from the grating',{sz:13,c:COL.gray});
  T(3.6,1.5,'grating element',{sz:13,c:COL.gray});
  T(3.6,1.0,'d = 2.54 cm / 15000 = 1.69 µm',{sz:16,b:1});
  T(3.6,.4,'d sinθ = mλ,  λ = 500 nm',{sz:15});
  T(3.6,-.3,'m = 1: θ = 17.2°',{sz:15});
  T(3.6,-.9,'m = 2: θ = 36.2°',{sz:15});
  T(3.6,-1.5,'m = 3: θ = 62.4°',{sz:15});
  T(3.6,-2.3,'largest order: m < d/λ = 3.4',{sz:15,c:COL.red,b:1});
  T(3.6,-2.9,'⇒ 3 orders each side of m = 0',{sz:14,c:COL.red});
  T(3.6,-3.7,'λ = d sinθ / m',{sz:18,b:1});
  B.dyn((t,b)=>{th.forEach((a,m)=>{const k=(t*.45+m*.25)%1;b.D([G[0]+3.6*k*cos(a),G[1]+3.6*k*sin(a),0],.11,{f:m?COL.red:COL.ink})})});
 }},
{tp:5,t:'Grating: resolving power = mN',
 d:'With N illuminated slits every principal maximum becomes a narrow line of width proportional to 1/N, so two close wavelengths split into separate lines. The resolving power is λ/Δλ = mN: the order m times the number of illuminated lines N. E.g. 15000 lines in the second order give 30000, so at 500 nm the smallest wavelength difference seen is Δλ = λ/mN ≈ 0.017 nm. Hence a wide grating with all lines lit.',
 draw(B,i){
  B.T([0,2.2,0],'Grating: resolving power = mN',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o);
  const base=-2.4,f=(x,N)=>{const p=x*1.2,d=N*sin(p),n=sin(N*p);return abs(d)<1e-6?1:(n/d/N)**2};
  L([[-5.6,base],[5.6,base]],{c:COL.ink,w:1.4});
  B.F(x=>[x,base+2.4*f(x,3),0],-4.6,4.6,{c:COL.gold,w:1.8,d:[6,5],seg:200});
  T(-3.4,1.2,'dashed: N = 3 lines → broad',{sz:13,c:COL.gold});
  T(3.4,1.2,'red, blue: two wavelengths',{sz:13,c:COL.ink});
  T(0,.6,'illuminated slits N (growing):',{sz:13,b:1});
  T(0,-3.3,'λ/Δλ = mN,   e.g. m = 2, N = 15000',{sz:16,b:1});
  T(0,-3.9,'⇒ 30000, so at 500 nm Δλ ≈ 0.017 nm',{sz:15,c:COL.red,b:1});
  B.dyn((t,b)=>{const N=2+Math.floor((t%6)/1.2);
   b.F(x=>[x,base+2.4*f(x,N),0],-5.5,5.5,{c:COL.red,w:2.6,seg:220});
   b.F(x=>[x,base+2.4*f(x-.42,N),0],-5.5,5.5,{c:COL.blue,w:2.2,seg:220});
   for(let k=0;k<N;k++)b.D([(k-(N-1)/2)*.24,.15,0],.09,{f:COL.ink})});
 }},
{tp:6,t:'Rayleigh criterion: just resolved at 1.22λ/D',
 d:'A telescope turns every point into an Airy disc. Two points are just resolved when the centre of one disc falls on the first dark ring of the other, so their angular separation is θ = 1.22λ/D. Closer than this they merge into one blur. The resolving power D/(1.22λ) grows with the aperture and with shorter wavelength, hence the wide mirrors of big telescopes. The eye (D ≈ 2 mm) resolves about 1 minute of arc.',
 draw(B,i){
  B.T([0,2.2,0],'Rayleigh criterion: θ = 1.22λ/D',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o);
  const J1=u=>{let term=u/2,s=term;for(let k=0;k<32;k++){term*=-(u/2)*(u/2)/((k+1)*(k+2));s+=term}return s};
  const I=r=>{const u=abs(r)<1e-6?1e-6:r*8.515,a=2*J1(u)/u;return a*a};
  const pan=(cx,s)=>{[-s/2,s/2].forEach(dx=>{B.C([cx+dx,.3,0],.42,{n:'z',f:COL.red,a:.5});B.C([cx+dx,.3,0],.63,{n:'z',c:COL.gold,w:3})});
   L([[cx-1.5,-1.8],[cx+1.5,-1.8]],{c:COL.ink,w:1.2});
   B.F(x=>[x,-1.8+1.3*(I(x-s/2)+I(x+s/2)),0],-1.5,1.5,{c:COL.red,w:2.2,seg:100})};
  pan(-4,1.5);pan(4,.35);
  T(-4,1.0,'well separated',{sz:14,b:1});T(0,1.0,'at the limit',{sz:14,b:1});T(4,1.0,'too close',{sz:14,b:1});
  T(-4,-2.3,'resolved',{sz:15,b:1,c:COL.green});T(0,-2.3,'just resolved',{sz:15,b:1,c:COL.gold});T(4,-2.3,'not resolved',{sz:15,b:1,c:COL.red});
  T(0,-3.0,'θ = 1.22λ/D  ⇒  power = D/(1.22λ)',{sz:16,b:1});
  T(0,-3.5,'eye: D ≈ 2 mm ⇒ θ ≈ 1 arc minute',{sz:14,c:COL.gray});
  T(0,-4.0,'bigger D or shorter λ resolves more',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const s=.75+.3*(.5+.5*sin(t*.9));
   [-s/2,s/2].forEach(dx=>{b.C([dx,.3,0],.42,{n:'z',f:COL.red,a:.5});b.C([dx,.3,0],.63,{n:'z',c:COL.gold,w:3})});
   L([[-1.5,-1.8],[1.5,-1.8]],{c:COL.ink,w:1.2});
   b.F(x=>[x,-1.8+1.3*(I(x-s/2)+I(x+s/2)),0],-1.5,1.5,{c:COL.red,w:2.2,seg:100});
   b.A([-.5,-2.8,0],[.5,-2.8,0],{c:COL.gold,w:1.6})});
 }},
{tp:7,t:'Polarisation proves light is a transverse wave',
 d:'Unpolarised light vibrates in every direction across its path; a polariser passes one direction only, giving plane-polarised light. Only a transverse wave can be blocked by the orientation of a slit: a longitudinal wave such as sound pushes along the path and passes through any slit. So polarisation proves that light is transverse. It is produced by reflection (Brewster: tan iₚ = μ), scattering or double refraction.',
 draw(B,i){
  B.T([0,2.2,0],'Polarisation: light is transverse',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  [.6,-2.4].forEach(y0=>{L([[-1.6,y0+.4],[-1.6,y0+.7]],{c:COL.ink,w:4});L([[-1.6,y0-.7],[-1.6,y0-.4]],{c:COL.ink,w:4})});
  L([[-1.6,-1.6],[-1.6,-.2]],{c:COL.ink,w:4});
  L([[-1.95,-.9],[-1.25,-.9]],{c:COL.gold,w:5});
  L([[-1.3,-.9],[-.4,-.9]],{c:COL.red,w:2,d:[4,4]});
  L([[-1.95,-2.4],[-1.25,-2.4]],{c:COL.gold,w:4});
  T(-1.1,1.45,'slit',{sz:13});
  T(-4.0,1.2,'up-and-down vibration',{sz:13,c:COL.teal});
  T(-4.0,-.45,'same vibration, but the slit',{sz:13,c:COL.red});T(-4.0,-1.5,'is now horizontal',{sz:13,c:COL.red});
  T(-4.0,-3.1,'sound: vibration along the path',{sz:13,c:COL.gold});
  T(-.6,.6,'passes',{sz:15,b:1,c:COL.teal});T(-.6,-2.4,'passes',{sz:15,b:1,c:COL.gold});
  A([-1.35,-1.15],[-.85,-.65],{c:COL.red,w:2.4});A([-.85,-1.15],[-1.35,-.65],{c:COL.red,w:2.4});T(-.5,-1.3,'blocked',{sz:15,b:1,c:COL.red});
  T(3.6,1.5,'transverse: E vibrates',{sz:14});T(3.6,1.0,'across the path',{sz:14});
  T(3.6,.4,'unpolarised: every direction',{sz:14,c:COL.gray});
  T(3.6,-.2,'plane-polarised: one plane',{sz:15,b:1,c:COL.red});
  T(3.6,-1.0,'sound is longitudinal ⇒',{sz:13,c:COL.gray});T(3.6,-1.5,'it cannot be polarised',{sz:13,c:COL.gray});
  T(3.6,-2.3,'three ways to polarise light:',{sz:13,b:1});
  T(3.6,-2.8,'reflection (Brewster: tan iₚ = μ)',{sz:13});
  T(3.6,-3.3,'scattering · double refraction',{sz:13});
  B.dyn((t,b)=>{const ph=t*3;
   b.F(x=>[x,.6+.25*sin(3*x-ph),0],-6.0,-1.9,{c:COL.teal,w:2.6,seg:60});b.F(x=>[x,.6+.25*sin(3*x-ph),0],-1.3,-.4,{c:COL.teal,w:2.6,seg:30});
   b.F(x=>[x,-.9+.25*sin(3*x-ph),0],-6.0,-1.9,{c:COL.red,w:2.6,seg:60});
   for(let k=0;k<18;k++){const x=-6.0+k*.33+.1*sin(3*k*.33-ph);if(x<-2.0||x>-1.2)b.D([x,-2.4,0],.08,{f:COL.gold})}});
 }},
{tp:7,t:'Double refraction: ordinary and extraordinary rays',
 d:'In a calcite crystal one incoming ray splits into two. The ordinary (O) ray obeys Snell\'s law, with one index μₒ = 1.658. The extraordinary (E) ray breaks Snell\'s law: its index varies from 1.486 to 1.658 with direction. The two rays are polarised at right angles, so a crystal laid on a dot shows two images. Along the optic axis both travel at the same speed. Calcite is a negative crystal: Vₑ > Vₒ, so μₑ < μₒ.',
 draw(B,i){
  B.T([0,2.2,0],'Double refraction: O ray and E ray',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.P([[-5.2,-2.2,0],[-2.2,-2.2,0],[-1.2,.6,0],[-4.2,.6,0]],{f:COL.gold,a:.1,c:COL.gold,w:2});
  A([-2.8,1.5],[-2.8,.65],{c:COL.gold,w:2.4});
  L([[-2.8,.6],[-2.8,-2.2]],{c:COL.teal,w:2.6});A([-2.8,-2.2],[-2.8,-3.3],{c:COL.teal,w:2.6});
  L([[-2.8,.6],[-3.7,-2.2]],{c:COL.red,w:2.6});A([-3.7,-2.2],[-3.7,-3.3],{c:COL.red,w:2.6});
  T(-1.8,.15,'calcite',{sz:13,c:COL.gold,b:1});
  T(-3.9,1.25,'one ray in',{sz:13,c:COL.gold});
  T(-1.5,-1.3,'O ray μₒ = 1.658',{sz:15,c:COL.teal,b:1});
  T(-4.9,-.9,'E ray μₑ = 1.486',{sz:15,c:COL.red,b:1});
  T(-3.3,-3.7,'two images of one dot',{sz:14,b:1});
  T(3.6,1.5,'O ray: obeys Snell, μₒ = 1.658',{sz:16,c:COL.teal,b:1});
  T(3.6,.9,'E ray: breaks Snell, μₑ = 1.486',{sz:16,c:COL.red,b:1});
  T(3.6,.3,'optic axis: along it O and E',{sz:14,c:COL.gray});T(3.6,-.2,'travel at the same speed',{sz:14,c:COL.gray});
  T(3.6,-1.0,'both rays are plane-polarised',{sz:15});T(3.6,-1.5,'at right angles to each other',{sz:15});
  T(3.6,-2.3,'negative crystal: Vₑ > Vₒ',{sz:15,c:COL.red});T(3.6,-2.8,'so μₑ < μₒ (calcite)',{sz:15,c:COL.red});
  T(3.6,-3.5,'quartz is positive (μₑ > μₒ)',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%4)/4;
   if(u<.3){const k=u/.3;b.D([-2.8,1.5-.85*k,0],.13,{f:COL.gold});return}
   const k=(u-.3)/.7;b.D([-2.8,.6-3.9*k,0],.13,{f:COL.teal});
   const e=[[-2.8,.6],[-3.7,-2.2],[-3.7,-3.3]],s=k*2,j=Math.min(1,Math.floor(s)),f=s-j;
   b.D([lerp(e[j][0],e[j+1][0],f),lerp(e[j][1],e[j+1][1],f),0],.13,{f:COL.red})});
 }},
{tp:8,t:'Nicol prism: only the E ray gets through',
 d:'A Nicol prism is a calcite crystal cut and cemented back with Canada balsam (μ = 1.55). Inside, the light splits into the O ray (μₒ = 1.658) and the E ray (μₑ = 1.486). The O ray meets the balsam film beyond its critical angle, sinθc = 1.55/1.658 (θc ≈ 69°), so it is totally reflected to the blackened side and absorbed. The E ray (μₑ < 1.55) passes straight through, so the emergent light is plane-polarised.',
 draw(B,i){
  B.T([0,2.2,0],'Nicol prism: only E ray passes',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.P([[-6,-2,0],[-2.4,-2,0],[-1.8,-.2,0],[-5.4,-.2,0]],{f:COL.gold,a:.12,c:COL.gold,w:2});
  L([[-5.83,-1.5],[-1.9,-.5]],{c:COL.ink,w:3});
  L([[-3.8,-.2],[-1.8,-.2]],{c:COL.ink,w:7});
  A([-6.2,-1.1],[-5.75,-1.1],{c:COL.gold,w:2.4});
  L([[-5.7,-1.1],[-2.1,-1.1]],{c:COL.teal,w:2.6});A([-2.1,-1.1],[-1.0,-1.1],{c:COL.teal,w:3});
  L([[-5.7,-1.1],[-4.26,-1.1]],{c:COL.red,w:2.2});A([-4.26,-1.1],[-2.77,-.2],{c:COL.red,w:2.4});
  T(-5.0,-.55,'calcite',{sz:13,c:COL.gold,b:1});
  T(-4.2,-1.75,'Canada balsam μ = 1.55',{sz:13,c:COL.ink});
  T(-2.8,.1,'blackened side',{sz:13});
  T(-3.0,-.65,'O ray',{sz:13,c:COL.red,b:1});
  T(0,-.7,'polarised E ray out',{sz:13,c:COL.teal,b:1});
  T(3.8,1.5,'O ray: μₒ = 1.658 > 1.55',{sz:16,c:COL.red,b:1});
  T(3.8,.9,'meets balsam beyond θc ⇒ TIR',{sz:14,c:COL.red});
  T(3.8,.3,'sinθc = 1.55/1.658, θc ≈ 69°',{sz:14,c:COL.red});
  T(3.8,-.5,'E ray: μₑ = 1.486 < 1.55',{sz:16,c:COL.teal,b:1});
  T(3.8,-1.0,'no TIR ⇒ it passes through',{sz:14,c:COL.teal});
  T(3.8,-1.8,'output: plane-polarised light',{sz:15,b:1});
  T(3.8,-2.4,'use as polariser or analyser',{sz:14});
  T(3.8,-3.2,'polariser + analyser ⇒ Malus',{sz:14,c:COL.gray});
  T(3.8,-3.7,'I = I₀ cos²θ',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%4)/4;
   if(u<.25){const k=u/.25;b.D([-6.2+.5*k,-1.1,0],.13,{f:COL.gold});return}
   const k=(u-.25)/.75;b.D([-5.7+4.7*k,-1.1,0],.13,{f:COL.teal});
   const e=[[-5.7,-1.1],[-4.26,-1.1],[-2.77,-.2]],s=k*2,j=Math.min(1,Math.floor(s)),f=s-j;
   b.D([lerp(e[j][0],e[j+1][0],f),lerp(e[j][1],e[j+1][1],f),0],.13,{f:COL.red})});
 }}
];
PACK['phy:1']=[
// ---------- U2 Lasers and Optical Fibre ----------
{tp:0,t:'Laser light: monochromatic, coherent, directional, intense',
 d:'Laser light differs from lamp light in four ways. It is monochromatic (one wavelength), coherent (all the waves in step, with a constant phase difference), directional (a narrow beam that stays parallel) and intense (the power is concentrated into a tiny spot). All four follow from stimulated emission: every new photon is an exact copy of the one that triggered it, same frequency, same phase and same direction.',
 draw(B,i){
  B.T([0,2.2,0],'Laser light: four properties',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.D([-5.6,.6,0],.22,{f:COL.gold});T(-5.6,.1,'lamp',{sz:13,b:1});
  for(let k=0;k<7;k++){const a=-.5+k*.167,c=k%2?COL.gold:COL.gray;A([-5.3,.6],[-5.3+2*cos(a),.6+2*sin(a)],{c,w:1.8})}
  T(-1.6,.9,'incoherent: many λ,',{sz:14,c:COL.gray});T(-1.6,.35,'all directions',{sz:14,c:COL.gray});
  bx(B,[-5.7,-2.3,0],[1.0,1.0,.4],'laser',COL.red,{sz:13});
  A([-5.1,-2.3],[.2,-2.3],{c:COL.red,w:5});
  T(-2.4,-3.2,'one λ, in phase, parallel, intense',{sz:14,c:COL.red,b:1});
  T(3.8,1.3,'1  monochromatic: one λ',{sz:15,b:1});
  T(3.8,.7,'2  coherent: waves in step',{sz:15,b:1});
  T(3.8,.1,'3  directional: narrow beam',{sz:15,b:1});
  T(3.8,-.5,'4  intense: power in a small spot',{sz:15,b:1});
  T(3.8,-1.3,'all four come from stimulated',{sz:14,c:COL.gray});
  T(3.8,-1.9,'emission: each new photon',{sz:14,c:COL.gray});
  T(3.8,-2.5,'is a copy of the first',{sz:14,c:COL.gray});
  T(3.8,-3.3,'a laser pointer is not just a',{sz:13,c:COL.gray});
  T(3.8,-3.8,'brighter lamp: it is one colour',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{for(let k=0;k<7;k++){const a=-.5+k*.167,r=.4+1.6*((t*.5+k*.37)%1);b.D([-5.3+r*cos(a),.6+r*sin(a),0],.1,{f:k%2?COL.gold:COL.gray})}
   for(let k=0;k<5;k++)b.D([-5.1+5.3*((t*.6+k/5)%1),-2.3,0],.11,{f:COL.red})});
 }},
{tp:1,t:'Einstein coefficients: three rates, two relations',
 d:'Einstein compared the three ways light interacts with an atom in thermal equilibrium. Absorption happens at a rate N₁B₁₂ρ, spontaneous emission at N₂A₂₁ (random, all directions) and stimulated emission at N₂B₂₁ρ. Matching this to Planck\'s law gives B₁₂ = B₂₁, so absorption and stimulated emission are equally likely, and A₂₁/B₂₁ = 8πhν³/c³. Because normally N₁ ≫ N₂, absorption wins unless the population is inverted.',
 draw(B,i){
  B.T([0,2.2,0],'Einstein A and B: three rates',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-5.4,-2.6],[-1.0,-2.6]],{c:COL.ink,w:3});L([[-5.4,.4],[-1.0,.4]],{c:COL.ink,w:3});
  T(-.7,-2.6,'E₁',{sz:16,b:1});T(-.7,.4,'E₂',{sz:16,b:1});
  for(let k=0;k<4;k++){B.D([-4.2+k*.2,-2.3,0],.1,{f:COL.teal});B.D([-2.9+k*.2,-2.3,0],.1,{f:COL.teal})}
  for(let k=0;k<2;k++)B.D([-4.2+k*.3,.7,0],.1,{f:COL.red});
  A([-4.6,-2.4],[-4.6,.2],{c:COL.gold,w:3});
  A([-3.2,.2],[-3.2,-2.4],{c:COL.red,w:3});
  A([-1.8,.2],[-1.8,-2.4],{c:COL.teal,w:3});
  B.F(x=>[x,.95+.1*sin(8*x),0],-2.9,-.7,{c:COL.gold,w:2});A([-1.0,.95],[-.65,.95],{c:COL.gold,w:2});
  B.F(x=>[x,-3.1+.1*sin(8*x),0],-2.6,-.9,{c:COL.gold,w:2});B.F(x=>[x,-3.35+.1*sin(8*x+.5),0],-2.6,-.9,{c:COL.gold,w:2});A([-1.1,-3.1],[-.75,-3.1],{c:COL.gold,w:2});
  [[-5.0,-1.1,'1'],[-2.85,-1.1,'2'],[-1.45,-1.1,'3']].forEach(p=>{B.C([p[0],p[1],0],.2,{n:'z',c:COL.ink,w:1.5});T(p[0],p[1],p[2],{sz:13,b:1})});
  T(3.8,1.3,'1  absorption: N₁B₁₂ρ',{sz:15,b:1,c:COL.gold});
  T(3.8,.7,'2  spontaneous: N₂A₂₁',{sz:15,b:1,c:COL.red});
  T(3.8,.1,'3  stimulated: N₂B₂₁ρ',{sz:15,b:1,c:COL.teal});
  T(3.8,-.7,'B₁₂ = B₂₁',{sz:20,b:1,c:COL.red});
  T(3.8,-1.4,'A₂₁/B₂₁ = 8πhν³/c³',{sz:18,b:1,c:COL.red});
  T(3.8,-2.2,'B\'s equal but N₁ ≫ N₂ normally:',{sz:14,c:COL.gray});
  T(3.8,-2.8,'absorption wins ⇒ need N₂ > N₁',{sz:14});
  T(3.8,-3.6,'A/B ∝ ν³ ⇒ X-ray lasers are hard',{sz:14});
  B.dyn((t,b)=>{const u=(t%3)/3;
   b.D([-4.6,-2.4+2.6*u,0],.12,{f:COL.gold});
   b.D([-3.2,.2-2.6*((u+.5)%1),0],.12,{f:COL.red});
   b.D([-1.8,.2-2.6*u,0],.12,{f:COL.teal});
   const x=-2.9+2.3*((t*.6)%1);b.D([x,.95+.1*sin(8*x),0],.1,{f:COL.gold})});
 }},
{tp:2,t:'Population inversion and pumping: the metastable level',
 d:'A laser needs more atoms in the upper level than in the lower one: population inversion. It is made by pumping, which lifts atoms to a short-lived high level that quickly decays into a metastable level, where atoms stay long enough to pile up. Pumping can be optical (a flash lamp), electrical (a discharge) or an electric current (a semiconductor). Two levels are never enough: at best N₁ = N₂, so there is no net gain.',
 draw(B,i){
  B.T([0,2.2,0],'Population inversion: pump and wait',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-5.6,-3.2],[-1.4,-3.2]],{c:COL.ink,w:3});L([[-5.6,-1.0],[-1.4,-1.0]],{c:COL.ink,w:3});L([[-5.6,1.0],[-1.4,1.0]],{c:COL.ink,w:3});
  T(-1.1,-3.2,'E₁',{sz:16,b:1});T(-1.1,-1.0,'E₂',{sz:16,b:1});T(-1.1,1.0,'E₃',{sz:16,b:1});
  A([-4.9,-3.0],[-4.9,.8],{c:COL.gold,w:3});
  A([-3.7,.8],[-3.7,-.8],{c:COL.gray,w:2.2,d:[5,4]});
  A([-2.5,-1.2],[-2.5,-3.0],{c:COL.red,w:4});
  T(-5.5,-1.1,'pump',{sz:13,b:1,c:COL.gold});
  T(-2.7,.1,'fast decay',{sz:13,c:COL.gray});
  T(-1.3,-2.2,'laser',{sz:13,b:1,c:COL.red});
  T(-4.3,-1.5,'metastable: long life',{sz:13,c:COL.teal});
  [-3.4,-3.1].forEach(x=>B.D([x,-2.95,0],.1,{f:COL.teal}));
  [-5.5,-5.2,-3.4,-3.1,-2.8].forEach(x=>B.D([x,-.75,0],.1,{f:COL.red}));
  B.D([-3.0,1.25,0],.1,{f:COL.gold});
  T(3.8,1.3,'E₂ is metastable: atoms linger',{sz:15});
  T(3.8,.7,'so N₂ builds up above N₁',{sz:15});
  T(3.8,-.1,'pumping methods:',{sz:15,b:1});
  T(3.8,-.7,'optical flash lamp (ruby)',{sz:14});
  T(3.8,-1.3,'electric discharge (He–Ne)',{sz:14});
  T(3.8,-1.9,'injection current (diode)',{sz:14});
  T(3.8,-2.7,'two levels are never enough:',{sz:15,b:1,c:COL.red});
  T(3.8,-3.3,'at best N₁ = N₂ ⇒ no gain',{sz:14,c:COL.red});
  T(3.8,-4.0,'inverted medium amplifies light',{sz:14});
  B.dyn((t,b)=>{const u=(t%3)/3;
   b.D([-4.9,-3.0+3.8*u,0],.12,{f:COL.gold});
   b.D([-3.7,.8-1.6*((u+.4)%1),0],.12,{f:COL.gray});
   b.D([-2.5,-1.2-1.8*((u+.2)%1),0],.12,{f:COL.red})});
 }},
{tp:3,t:'Optical resonator: the cavity selects the wavelength',
 d:'The resonator is two mirrors around the amplifying medium. Photons travelling along the axis bounce back and forth, triggering more stimulated emission on every pass, while light going sideways is lost. A steady wave builds up only if a whole number of half-wavelengths fits between the mirrors: L = qλ/2, which picks the allowed frequencies, spaced by c/2L. The laser oscillates once the gain per pass exceeds the mirror losses.',
 draw(B,i){
  B.T([0,2.2,0],'Optical resonator: L = qλ/2',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-5.4,-2.2],[-5.4,.4]],{c:COL.ink,w:5});L([[-.8,-2.2],[-.8,.4]],{c:COL.gray,w:5});
  B.X([-3.1,-.9,0],[4.2,1.4,1.2],{f:COL.teal,a:.18});
  T(-5.4,.75,'mirror 100%',{sz:13});T(-.8,.75,'mirror 98%',{sz:13});T(-2.8,-2.0,'gain medium',{sz:13,c:COL.teal,b:1});
  A([-5.2,-2.7],[-1.0,-2.7],{c:COL.gray,w:1.5});A([-1.0,-2.7],[-5.2,-2.7],{c:COL.gray,w:1.5});T(-3.1,-3.15,'L',{sz:15,b:1});
  A([-.8,-.9],[1.1,-.9],{c:COL.red,w:4});T(.3,-.4,'laser beam',{sz:13,c:COL.red,b:1});
  T(3.8,1.3,'photons bounce along the axis,',{sz:14});
  T(3.8,.8,'amplified on every pass',{sz:14});
  T(3.8,.1,'L = qλ/2',{sz:20,b:1,c:COL.red});
  T(3.8,-.6,'a whole number of half-waves',{sz:13,c:COL.gray});
  T(3.8,-1.1,'must fit in the cavity',{sz:13,c:COL.gray});
  T(3.8,-1.8,'allowed frequencies Δν = c/2L',{sz:15,b:1});
  T(3.8,-2.4,'e.g. L = 30 cm ⇒ Δν = 500 MHz',{sz:14});
  T(3.8,-3.2,'oscillation when gain > losses',{sz:14,b:1});
  T(3.8,-3.8,'off-axis light is lost ⇒ narrow beam',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const q=6,x0=-5.4,x1=-.8;
   b.F(x=>[x,-.9+.5*cos(q*PI*(x-x0)/(x1-x0))*cos(t*3),0],x0,x1,{c:COL.gold,w:2.6,seg:80});
   for(let k=0;k<3;k++){const u=(t*.45+k/3)%1,xx=u<.5?lerp(x0,x1,u*2):lerp(x1,x0,u*2-1);b.D([xx,-.9,0],.11,{f:COL.red})}
   b.D([-.8+1.9*((t*.8)%1),-.9,0],.12,{f:COL.red})});
 }},
{tp:4,t:'Ruby laser: a three-level system, 694.3 nm',
 d:'The ruby laser uses Cr³⁺ ions in sapphire, Al₂O₃. A flash lamp lifts the ions from the ground state E₁ to a broad pump band E₃; they decay quickly to the metastable level E₂, where they stay about a millisecond and pile up. The laser transition E₂ → E₁ gives red light of 694.3 nm. Because the lower level is the ground state, more than half of the ions must be pumped out before inversion is reached, so the ruby laser works in pulses.',
 draw(B,i){
  B.T([0,2.2,0],'Ruby laser: a three-level scheme',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-5.6,-3.0],[-1.2,-3.0]],{c:COL.ink,w:3});L([[-5.6,-.6],[-1.2,-.6]],{c:COL.ink,w:3});
  B.X([-2.6,1.1,0],[2.8,.22,.2],{f:COL.gold,a:.5});
  T(-.9,-3.0,'E₁',{sz:16,b:1});T(-.9,-.6,'E₂',{sz:16,b:1});T(-.9,1.1,'E₃',{sz:16,b:1});
  A([-4.5,-2.8],[-4.5,1.0],{c:COL.gold,w:3});
  A([-3.2,.9],[-3.2,-.4],{c:COL.gray,w:2.2,d:[5,4]});
  A([-2.0,-.8],[-2.0,-2.8],{c:COL.red,w:4});
  T(-5.4,1.3,'flash lamp',{sz:13,b:1,c:COL.gold});T(-5.4,.8,'≈ 550 nm',{sz:13,c:COL.gold});
  T(-2.3,.3,'fast decay',{sz:13,c:COL.gray});
  T(-2.4,-.2,'metastable ≈ 10⁻³ s',{sz:13,c:COL.teal});
  T(-1.0,-1.9,'laser 694.3 nm',{sz:13,b:1,c:COL.red});
  [-3.9,-3.6].forEach(x=>B.D([x,-2.75,0],.1,{f:COL.teal}));
  [-5.7,-5.5,-5.3,-5.1,-4.1,-3.8,-2.9,-2.5].forEach(x=>B.D([x,-.35,0],.1,{f:COL.red}));
  T(3.8,1.3,'Cr³⁺ ions in Al₂O₃ (ruby)',{sz:15,b:1});
  T(3.8,.7,'pump: flash lamp → E₃',{sz:14});
  T(3.8,.1,'E₃ decays fast to E₂',{sz:14});
  T(3.8,-.5,'E₂ metastable, ~10⁻³ s',{sz:14});
  T(3.8,-1.3,'laser: E₂ → E₁, 694.3 nm',{sz:15,b:1,c:COL.red});
  T(3.8,-2.1,'lower level = ground state',{sz:14});
  T(3.8,-2.7,'⇒ over half the ions must be',{sz:14,c:COL.red});
  T(3.8,-3.3,'pumped ⇒ pulsed output only',{sz:14,c:COL.red});
  B.dyn((t,b)=>{const u=(t%3)/3;
   b.D([-4.5,-2.8+3.8*u,0],.12,{f:COL.gold});
   b.D([-3.2,.9-1.3*((u+.4)%1),0],.12,{f:COL.gray});
   b.D([-2.0,-.8-2*((u+.2)%1),0],.12,{f:COL.red})});
 }},
{tp:5,t:'He–Ne laser: four levels and continuous 632.8 nm',
 d:'In a He–Ne laser a discharge makes electrons collide with helium atoms, exciting them to a long-lived level at 20.61 eV. Excited helium hands its energy to neon when they collide, because neon has a level (3s, 20.66 eV) at almost the same energy. Neon then lases from 3s down to 2p at 632.8 nm. The 2p level empties fast to the ground state, so only a few neon atoms need exciting and the laser runs continuously.',
 draw(B,i){
  B.T([0,2.2,0],'He–Ne laser: 632.8 nm, continuous',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-5.8,-3.0],[-.6,-3.0]],{c:COL.ink,w:3});
  L([[-5.8,.6],[-3.6,.6]],{c:COL.ink,w:3});
  L([[-2.8,-1.6],[-.6,-1.6]],{c:COL.ink,w:3});T(-.3,-1.6,'2p',{sz:13,b:1});
  L([[-2.8,-.4],[-.6,-.4]],{c:COL.ink,w:2});T(-.3,-.4,'2s',{sz:13});
  L([[-2.8,.6],[-.6,.6]],{c:COL.ink,w:3});T(-.3,.6,'3s',{sz:13,b:1});
  T(-4.7,1.0,'He',{sz:15,b:1});T(-.8,1.0,'Ne',{sz:15,b:1});
  A([-5.4,-2.8],[-5.4,.4],{c:COL.gold,w:3});T(-4.4,-2.0,'e⁻ impact',{sz:13,c:COL.gold});
  A([-3.5,.85],[-2.9,.85],{c:COL.gold,w:3});T(-3.2,1.4,'energy transfer',{sz:13,c:COL.gold,b:1});
  A([-1.6,.4],[-1.6,-1.4],{c:COL.red,w:4});T(-.9,-.9,'632.8 nm',{sz:13,b:1,c:COL.red});
  A([-2.4,-1.8],[-2.4,-2.8],{c:COL.gray,w:2,d:[5,4]});
  T(-1.3,-2.3,'fast to ground',{sz:13,c:COL.gray});
  T(-5.7,-2.75,'ground',{sz:12,c:COL.gray});
  T(3.8,1.3,'discharge electrons excite He',{sz:14});
  T(3.8,.7,'He (20.61 eV) hands energy to Ne',{sz:14});
  T(3.8,.1,'Ne 3s (20.66 eV) is the upper level',{sz:14});
  T(3.8,-.6,'laser: Ne 3s → 2p, 632.8 nm',{sz:15,b:1,c:COL.red});
  T(3.8,-1.3,'also 1.15 µm and 3.39 µm',{sz:14});
  T(3.8,-2.1,'four-level: lower level 2p empties',{sz:14,b:1});
  T(3.8,-2.7,'fast, so a weak pump keeps',{sz:14,c:COL.gray});
  T(3.8,-3.3,'the inversion ⇒ runs continuously',{sz:14,c:COL.gray});
  T(3.8,-4.0,'low power, excellent red beam',{sz:14});
  B.dyn((t,b)=>{const u=(t%4)/4;
   if(u<.3){const k=u/.3;b.D([-5.4,-2.8+3.2*k,0],.12,{f:COL.gold});return}
   if(u<.55){const k=(u-.3)/.25;b.D([-3.5-.6*k,.85,0],.12,{f:COL.gold});return}
   const k=(u-.55)/.45;b.D([-1.6,.4-1.8*k,0],.12,{f:COL.red})});
 }},
{tp:6,t:'Semiconductor laser: light from recombination',
 d:'A semiconductor laser is a GaAs p–n junction driven by a forward current. Electrons from the n side and holes from the p side meet in a thin layer at the junction and recombine, each recombination emitting a photon of energy equal to the band gap, so λ = hc/Eg and for GaAs λ ≈ 840 nm. The cleaved end faces of the crystal are flat and parallel and act as the cavity mirrors. The pump is the injection current.',
 draw(B,i){
  B.T([0,2.2,0],'Semiconductor laser: recombination',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.X([-3.4,.3,0],[4.6,1.2,2.0],{f:COL.blue,a:.22});
  B.X([-3.4,-.9,0],[4.6,1.2,2.0],{f:COL.red,a:.22});
  B.X([-3.4,-.3,0],[4.6,.14,2.0],{f:COL.teal,a:.55});
  L([[-5.72,-1.5],[-5.72,.9]],{c:COL.gray,w:3});L([[-1.08,-1.5],[-1.08,.9]],{c:COL.gray,w:3});
  T(-6.0,.95,'+',{sz:20,b:1,c:COL.red});T(-6.0,-1.55,'−',{sz:20,b:1,c:COL.blue});
  T(-3.4,1.25,'forward-biased GaAs junction',{sz:14});
  T(-2.2,.6,'p side: holes',{sz:13,c:COL.blue,b:1});T(-2.2,-1.2,'n side: electrons',{sz:13,c:COL.red,b:1});
  T(-3.4,-2.1,'cleaved faces = mirrors',{sz:13,c:COL.gray});
  A([-1.08,-.3],[1.0,-.3],{c:COL.red,w:4});T(.4,.15,'λ ≈ 840 nm',{sz:13,c:COL.red,b:1});
  T(3.8,1.3,'pump = the injection current',{sz:15,b:1});
  T(3.8,.7,'electrons + holes recombine',{sz:14});
  T(3.8,.1,'in the junction layer',{sz:14});
  T(3.8,-.6,'photon energy = band gap Eg',{sz:14});
  T(3.8,-1.3,'λ = hc / Eg',{sz:18,b:1,c:COL.red});
  T(3.8,-2.0,'e.g. GaAs: λ ≈ 840 nm',{sz:14});
  T(3.8,-2.8,'cleaved facets form the cavity',{sz:14});
  T(3.8,-3.4,'tiny, efficient, needs high current',{sz:14,c:COL.gray});
  T(3.8,-4.0,'uses: fibre links, CD, DVD',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{for(let k=0;k<4;k++){const u=(t*.5+k/4)%1;b.D([-5.2+k*1.1,-1.5+1.1*u,0],.1,{f:COL.red});b.D([-4.8+k*1.1,.9-1.1*u,0],.1,{f:COL.blue})}
   for(let k=0;k<5;k++){const u=(t*.9+k/5)%1;b.D([-1.08+2.1*u,-.3,0],.11,{f:COL.gold})}});
 }},
{tp:7,t:'Total internal reflection and the critical angle',
 d:'Light is guided because the core index n₁ is higher than the cladding index n₂. A ray hitting the core wall at an angle θ larger than the critical angle is totally reflected and stays inside; at a smaller angle part of it refracts into the cladding and is lost. The critical angle follows from Snell\'s law at 90°: sinθc = n₂/n₁. E.g. n₁ = 1.50, n₂ = 1.47 give θc ≈ 78.5°, so only rays nearly parallel to the axis are guided.',
 draw(B,i){
  B.T([0,2.2,0],'TIR: sinθc = n₂/n₁ at the core wall',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.P([[-6.2,-.6,0],[1.0,-.6,0],[1.0,.6,0],[-6.2,.6,0]],{f:COL.teal,a:.3,c:COL.teal,w:1.2});
  B.P([[-6.2,.6,0],[1.0,.6,0],[1.0,1.2,0],[-6.2,1.2,0]],{f:COL.gray,a:.18,c:COL.gray,w:1});
  B.P([[-6.2,-1.2,0],[1.0,-1.2,0],[1.0,-.6,0],[-6.2,-.6,0]],{f:COL.gray,a:.18,c:COL.gray,w:1});
  A([-6.1,-.6],[-5.4,.6],{c:COL.red,w:2});A([-5.4,.6],[-4.9,1.3],{c:COL.red,w:2});A([-5.4,.6],[-5.0,-.6],{c:COL.red,w:1,d:[4,4]});
  A([-5.6,-.6],[-2.4,.6],{c:COL.gold,w:2.6});A([-2.4,.6],[.8,-.6],{c:COL.gold,w:2.6});
  L([[-2.4,.2],[-2.4,1.15]],{c:COL.ink,d:[3,3],w:1.2});
  T(-1.9,1.5,'θ > θc',{sz:14,b:1,c:COL.gold});
  T(-4.8,-1.7,'θ < θc: refracts out',{sz:13,c:COL.red});T(-1.6,-1.7,'θ > θc: TIR',{sz:13,c:COL.gold,b:1});
  T(-1.4,-.25,'core n₁ = 1.50',{sz:13,c:COL.teal,b:1});T(-3.8,.9,'cladding n₂ = 1.47',{sz:13,c:COL.gray});
  T(3.8,1.3,'guiding needs n₁ > n₂',{sz:15,b:1});
  T(3.8,.7,'and a hit angle beyond θc:',{sz:14});
  T(3.8,0,'sinθc = n₂/n₁',{sz:20,b:1,c:COL.red});
  T(3.8,-.8,'e.g. n₁ = 1.50, n₂ = 1.47',{sz:14});
  T(3.8,-1.4,'sinθc = 0.98, θc ≈ 78.5°',{sz:14,b:1});
  T(3.8,-2.2,'θ < θc: light refracts out',{sz:14,c:COL.red});
  T(3.8,-2.8,'θ > θc: TIR, no loss',{sz:14,c:COL.gold,b:1});
  T(3.8,-3.5,'so only near-axial rays are guided',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%4)/4;
   if(u<.3){const k=u/.3;b.D([-6.1+.7*k,-.6+1.2*k,0],.12,{f:COL.red});b.D([-5.4-.5*k,.6+.7*k,0],.12,{f:COL.red});return}
   const e=[[-5.6,-.6],[-2.4,.6],[.8,-.6]],s=(u-.3)/.7*2,j=Math.min(1,Math.floor(s)),f=s-j;
   b.D([lerp(e[j][0],e[j+1][0],f),lerp(e[j][1],e[j+1][1],f),0],.12,{f:COL.gold})});
 }},
{tp:7,t:'Acceptance angle and numerical aperture',
 d:'Rays entering the fibre end must land on the core wall at more than the critical angle, which only happens if they arrive inside a cone around the axis. Its half-angle is the acceptance angle θa, and its sine is the numerical aperture, NA = sinθa = √(n₁² − n₂²). NA measures the light-gathering power of the fibre: a bigger n₁ − n₂ collects more light. E.g. n₁ = 1.50 and n₂ = 1.47 give NA = 0.30 and θa ≈ 17.4°.',
 draw(B,i){
  B.T([0,2.2,0],'Numerical aperture: NA = sinθa',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.P([[-3.6,-.6,0],[1.6,-.6,0],[1.6,.6,0],[-3.6,.6,0]],{f:COL.teal,a:.3,c:COL.teal,w:1.2});
  B.P([[-3.6,.6,0],[1.6,.6,0],[1.6,1.2,0],[-3.6,1.2,0]],{f:COL.gray,a:.18,c:COL.gray,w:1});
  B.P([[-3.6,-1.2,0],[1.6,-1.2,0],[1.6,-.6,0],[-3.6,-.6,0]],{f:COL.gray,a:.18,c:COL.gray,w:1});
  L([[-3.6,-1.3],[-3.6,1.3]],{c:COL.ink,w:2});
  L([[-3.6,0],[-6.2,1.35]],{c:COL.gold,d:[6,4],w:1.6});L([[-3.6,0],[-6.2,-1.35]],{c:COL.gold,d:[6,4],w:1.6});
  L([[-3.6,0],[-6.2,0]],{c:COL.gray,d:[2,4],w:1});
  A([-6.2,.9],[-3.7,.08],{c:COL.gold,w:2.4});
  A([-3.6,0],[.6,.6],{c:COL.gold,w:2.4});A([.6,.6],[1.6,.46],{c:COL.gold,w:2.4});
  T(-5.0,.25,'θa',{sz:15,b:1,c:COL.gold});
  T(-4.6,-1.85,'acceptance cone',{sz:13,c:COL.gold,b:1});
  T(-6.0,-.35,'air',{sz:13,c:COL.gray});
  T(-1.9,-.3,'core n₁',{sz:13,c:COL.teal,b:1});T(-1.9,.9,'cladding n₂',{sz:13,c:COL.gray});
  T(-.4,1.55,'θ > θc at the wall',{sz:13,c:COL.gold});
  T(3.8,1.3,'rays inside the cone are guided;',{sz:14});
  T(3.8,.75,'outside it they leak out',{sz:14});
  T(3.8,0,'NA = sinθa = √(n₁² − n₂²)',{sz:16,b:1,c:COL.red});
  T(3.8,-.8,'e.g. n₁ = 1.50, n₂ = 1.47',{sz:14});
  T(3.8,-1.4,'NA = √(2.25 − 2.16) = 0.30',{sz:14,b:1});
  T(3.8,-2.0,'θa = sin⁻¹(0.30) ≈ 17.4°',{sz:14,b:1});
  T(3.8,-2.8,'larger n₁ − n₂ ⇒ larger NA',{sz:14});
  T(3.8,-3.4,'⇒ more light collected',{sz:14});
  T(3.8,-4.0,'same n₁, n₂ gave θc ≈ 78.5°',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%3)/3,e=[[-6.2,.9],[-3.6,0],[.6,.6],[1.6,.46]],s=u*3,j=Math.min(2,Math.floor(s)),f=s-j;
   b.D([lerp(e[j][0],e[j+1][0],f),lerp(e[j][1],e[j+1][1],f),0],.12,{f:COL.gold})});
 }},
{tp:8,t:'Types of optical fibre: single-mode, step-index, graded-index',
 d:'A step-index fibre has a core of constant index n₁ and a sharp drop to n₂ in the cladding. A very thin core (≈ 8 µm) carries one mode only: single-mode, no modal spreading, but a laser source is needed. A wide core (50 µm) carries many modes: step-index multimode, whose path lengths smear pulses (modal dispersion). A graded-index fibre lowers the index gradually towards the cladding, so longer paths catch up and pulses stay sharp.',
 draw(B,i){
  B.T([0,2.2,0],'Three types of optical fibre',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o);
  const pan=(cx,name,kind)=>{
   L([[cx-1.6,0,0],[cx+1.6,0,0]],{c:COL.gray,w:2});
   if(kind===2)B.F(x=>[x,.9*Math.max(0,1-pow((x-cx)/.9,2)),0],cx-.9,cx+.9,{c:COL.teal,w:2.6,seg:40});
   else{const w=kind===0?.3:.9;B.L([[cx-w,0,0],[cx-w,.9,0],[cx+w,.9,0],[cx+w,0,0]],{c:COL.teal,w:2.6})}
   T(cx+.1,1.3,'index profile',{sz:12,c:COL.gray});
   const c0=kind===0?-.1:.35;
   B.P([[cx-1.6,-2.6,0],[cx+1.6,-2.6,0],[cx+1.6,-.9,0],[cx-1.6,-.9,0]],{f:COL.gray,a:.15,nostroke:1});
   B.P([[cx-1.6,-1.75-c0,0],[cx+1.6,-1.75-c0,0],[cx+1.6,-1.75+c0,0],[cx-1.6,-1.75+c0,0]],{f:COL.teal,a:.35,c:COL.teal,w:1});
   if(kind===0)L([[cx-1.6,-1.75,0],[cx+1.6,-1.75,0]],{c:COL.gold,w:2.2});
   else if(kind===1){L([[cx-1.6,-1.75,0],[cx+1.6,-1.75,0]],{c:COL.gold,w:2.2});L([[cx-1.6,-1.75,0],[cx-1.25,-2.08,0],[cx-.9,-1.42,0],[cx-.55,-2.08,0],[cx-.2,-1.42,0],[cx+.15,-2.08,0],[cx+.5,-1.42,0],[cx+.85,-2.08,0],[cx+1.2,-1.42,0],[cx+1.55,-2.08,0]],{c:COL.red,w:2})}
   else{B.F(x=>[x,-1.75+.32*sin(PI*(x-cx)/1.1),0],cx-1.6,cx+1.6,{c:COL.red,w:2,seg:60});B.F(x=>[x,-1.75-.15*sin(PI*(x-cx)/1.1+.6),0],cx-1.6,cx+1.6,{c:COL.gold,w:2,seg:60})}
   T(cx,-3.1,name,{sz:14,b:1})};
  pan(-4.2,'single-mode',0);pan(0,'multimode step-index',1);pan(4.2,'graded-index multimode',2);
  T(0,-3.6,'modal dispersion: pulses smear in step-index multimode',{sz:13,c:COL.red});
  T(0,-4.0,'graded index: all paths take nearly the same time',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%3)/3;
   b.D([-5.8+3.2*u,-1.75,0],.12,{f:COL.gold});
   b.D([-1.6+3.2*u,-1.75,0],.12,{f:COL.gold});
   const zz=x=>{const p=(x+1.6)/.7,s=p-Math.floor(p);return s<.5?-1.75-.33*s*2:-2.08+.33*(s-.5)*2},xz=-1.6+3.2*u*.8;
   b.D([xz,zz(xz),0],.12,{f:COL.red});
   b.D([2.6+3.2*u,-1.75+.32*sin(PI*(3.2*u-1.6)/1.1),0],.12,{f:COL.red});
   b.D([2.6+3.2*u*.96,-1.75-.15*sin(PI*(3.2*u*.96-1.6)/1.1+.6),0],.12,{f:COL.gold})});
 }},
{tp:9,t:'Propagation mechanism and attenuation in fibre',
 d:'Inside the fibre light travels as meridional rays, which cross the axis, or skew rays, which spiral around it. On the way power is lost: absorption by impurities, Rayleigh scattering (∝ 1/λ⁴) and bending loss when the fibre bends too tightly. Attenuation is quoted in decibels per kilometre: α = (10/L) log₁₀(Pin/Pout). E.g. 100 µW in and 10 µW out after 5 km means α = 2 dB/km; modern fibre is about 0.2 dB/km.',
 draw(B,i){
  B.T([0,2.2,0],'Attenuation: α = (10/L) log₁₀(Pin/Pout)',{b:1,sz:22});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.P([[-6.2,-.5,0],[1.2,-.5,0],[1.2,.5,0],[-6.2,.5,0]],{f:COL.teal,a:.3,c:COL.teal,w:1.2});
  T(-6.2,.95,'Pin',{sz:14,b:1,c:COL.gold});T(.8,.95,'Pout',{sz:14,b:1,c:COL.gray});
  [-4.9,-2.9,-.9].forEach(x=>A([x,.5],[x,.8],{c:COL.gray,w:1.6}));
  T(-4.9,1.1,'absorption',{sz:13,c:COL.gray});T(-2.9,1.1,'scattering',{sz:13,c:COL.gray});T(-.9,1.1,'bending',{sz:13,c:COL.gray});
  T(-2.5,-1.0,'fewer and fewer photons reach the far end',{sz:13,c:COL.gray});
  T(3.8,1.3,'rays: meridional (cross the axis)',{sz:14});
  T(3.8,.75,'and skew (spiral) rays',{sz:14});
  T(3.8,0,'α = (10/L) log₁₀(Pin/Pout)',{sz:15,b:1,c:COL.red});
  T(3.8,-.55,'attenuation in dB per km',{sz:13,c:COL.gray});
  T(3.8,-1.3,'e.g. 100 µW in, 10 µW out after 5 km',{sz:14});
  T(3.8,-1.9,'α = (10/5) log₁₀ 10 = 2 dB/km',{sz:14,b:1});
  T(3.8,-2.7,'losses: absorption, Rayleigh',{sz:14});
  T(3.8,-3.3,'scattering (∝ 1/λ⁴), bending',{sz:14});
  T(3.8,-4.0,'modern fibre ≈ 0.2 dB/km',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{for(let k=0;k<12;k++){const u=(t*.3+k/12)%1,x=-6.2+7.4*u;if(x<-6.2+7*rnd(k))b.D([x,0,0],.11,{f:COL.gold})}});
 }},
{tp:10,t:'Applications of optical fibres',
 d:'Optical fibres carry phone calls, internet backbone and fibre-to-the-home traffic because light at about 10¹⁵ Hz offers an enormous bandwidth. Their five advantages are huge bandwidth, low loss (≈ 0.2 dB/km), immunity to electromagnetic interference, security (a tapped fibre leaks light) and lightness. In medicine a bundle carries light in and an image out for endoscopy; in defence they give jam-proof links and gyroscopes.',
 draw(B,i){
  B.T([0,2.2,0],'Optical fibres: why we use them',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o);
  bx(B,[-5.4,.7,0],[1.3,.8,.4],'laser',COL.red,{sz:13});
  B.X([-2.9,.7,0],[3.3,.3,.3],{f:COL.teal,a:.55});
  bx(B,[-.4,.7,0],[1.3,.8,.4],'detector',COL.green,{sz:13});
  T(-2.9,1.25,'light pulses: phone, internet, TV',{sz:13,c:COL.teal});
  bx(B,[-4.7,-1.4,0],[2.8,.8,.3],'telecom, FTTH',COL.gold,{sz:14});
  bx(B,[-1.5,-1.4,0],[2.8,.8,.3],'endoscopy',COL.gold,{sz:14});
  bx(B,[-4.7,-2.8,0],[2.8,.8,.3],'secure links',COL.gold,{sz:14});
  bx(B,[-1.5,-2.8,0],[2.8,.8,.3],'fibre sensors',COL.gold,{sz:14});
  T(-3.1,-3.6,'one fibre replaces tonnes of copper',{sz:13,c:COL.gray});
  T(3.8,1.3,'five advantages:',{sz:15,b:1});
  T(3.8,.7,'1  enormous bandwidth',{sz:14});
  T(3.8,.1,'2  low loss ≈ 0.2 dB/km',{sz:14});
  T(3.8,-.5,'3  immune to electromagnetic interference',{sz:14});
  T(3.8,-1.1,'4  secure: hard to tap',{sz:14});
  T(3.8,-1.7,'5  light and thin',{sz:14});
  T(3.8,-2.5,'glass carries light, not charge:',{sz:14,c:COL.gray});
  T(3.8,-3.1,'safe near high voltage and in MRI',{sz:14,c:COL.gray});
  T(3.8,-3.9,'endoscope: light in, image out',{sz:14});
  B.dyn((t,b)=>{for(let k=0;k<4;k++)b.D([-4.75+3.7*((t*.5+k/4)%1),.7,0],.11,{f:COL.gold})});
 }},
{tp:10,t:'Fibre-optic sensors: the measurand changes the light',
 d:'The fibre is both transmission line and sensor: the measurand (temperature, strain, pressure, rotation) changes the intensity, phase, wavelength or polarisation of the guided light, and a detector reads the change. In a fibre Bragg grating, stripes of spacing Λ reflect the wavelength λB = 2nΛ; strain or heating shifts Λ and so shifts λB. A bent fibre loses light (pressure sensor); a coil senses rotation by a phase shift.',
 draw(B,i){
  B.T([0,2.2,0],'Fibre-optic sensors: how they work',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  bx(B,[-5.5,-.6,0],[1.2,.8,.4],'source',COL.gold,{sz:13});
  B.X([-2.9,-.6,0],[3.8,.3,.3],{f:COL.teal,a:.55});
  bx(B,[-.2,-.6,0],[1.2,.8,.4],'detector',COL.green,{sz:13});
  A([-3.9,.15],[-2.1,.15],{c:COL.red,w:2});A([-2.1,.15],[-3.9,.15],{c:COL.red,w:2});
  T(-3.0,.55,'strain or temperature',{sz:13,c:COL.red,b:1});
  T(-3.0,1.05,'Fibre Bragg grating',{sz:13,b:1});
  T(-2.9,-1.5,'reflected λB shifts with strain',{sz:13,c:COL.red});
  T(-2.9,-2.1,'or intensity / phase changes',{sz:13,c:COL.gray});
  T(3.8,1.3,'the measurand changes the light:',{sz:14});
  T(3.8,.75,'intensity, phase, wavelength',{sz:14});
  T(3.8,.2,'or polarisation',{sz:14});
  T(3.8,-.5,'Fibre Bragg grating:',{sz:15,b:1});
  T(3.8,-1.1,'λB = 2nΛ; strain or heat',{sz:14});
  T(3.8,-1.7,'shift Λ ⇒ shift λB',{sz:14});
  T(3.8,-2.5,'microbend: pressure ⇒ loss',{sz:14});
  T(3.8,-3.1,'gyroscope: rotation ⇒ phase',{sz:14});
  T(3.8,-3.9,'no sparks ⇒ safe in transformers',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const sp=.24+.03*sin(t*1.5);
   for(let k=0;k<6;k++)b.L([[-3.6+k*sp,-.78,0],[-3.6+k*sp,-.42,0]],{c:COL.ink,w:2});
   for(let k=0;k<4;k++){const u=(t*.4+k/4)%1;b.D([-4.9+4.1*u,-.6,0],.11,{f:COL.gold})}
   for(let k=0;k<3;k++){const u=(t*.4+k/3)%1;b.D([-3.0-1.9*u,-.78,0],.1,{f:COL.red})}});
 }}
];
PACK['phy:2']=[
// ---------- U3 Electromagnetism and Propagation of Waves ----------
{tp:0,t:'Gauss’ law: flux through a closed surface',
 d:'Gauss\' law says the total electric flux through any closed surface equals the charge enclosed divided by ε₀: ∮E·dA = Q/ε₀. Charges outside send their lines in one side and out the other, so they add nothing. The law turns symmetry into a field formula: around a point charge the surface is a sphere, E is the same everywhere on it and parallel to dA, so E × 4πr² = Q/ε₀ and E = Q/(4πε₀r²).',
 draw(B,i){
  B.T([0,2.2,0],'Gauss’ law: ∮E·dA = Q/ε₀',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o),C=[-3.6,-.8];
  B.C([C[0],C[1],0],1.5,{n:'y',c:COL.gold,w:1.4});B.C([C[0],C[1],0],1.5,{n:'x',c:COL.gold,w:1.4});B.C([C[0],C[1],0],1.5,{n:'z',c:COL.gold,w:1.6});
  B.D([C[0],C[1],0],.18,{f:COL.red});T(-3.2,-.5,'Q',{sz:15,b:1,c:COL.red});
  B.P([[-2.8,0,0],[-2.3,0,0],[-2.3,.5,0],[-2.8,.5,0]],{f:COL.red,a:.5});
  A([-2.55,.25],[-1.9,.9],{c:COL.red,w:2.4});A([-2.55,.25],[-1.6,1.2],{c:COL.gold,w:2.6});
  T(-1.75,.3,'dA',{sz:14,b:1,c:COL.red});T(-1.45,1.4,'E',{sz:15,b:1,c:COL.gold});
  T(-3.6,-2.75,'Gaussian surface',{sz:13,c:COL.gold,b:1});
  T(3.8,1.3,'flux through a closed surface',{sz:14});
  T(3.8,.75,'depends only on the charge inside',{sz:14});
  T(3.8,0,'Φ = ∮E·dA = Q/ε₀',{sz:18,b:1,c:COL.red});
  T(3.8,-.8,'on a sphere E is parallel to dA',{sz:14});
  T(3.8,-1.35,'and the same everywhere:',{sz:14});
  T(3.8,-2.0,'E × 4πr² = Q/ε₀',{sz:15,b:1});
  T(3.8,-2.6,'⇒ E = Q/(4πε₀r²)',{sz:15,b:1,c:COL.red});
  T(3.8,-3.4,'charge outside: lines in = lines out',{sz:13,c:COL.gray});
  T(3.8,-3.95,'⇒ its net flux is zero',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const r=1.5+.12*sin(t*1.2);b.C([C[0],C[1],0],r,{n:'z',c:COL.gold,w:2});
   for(let k=0;k<8;k++){const a=k*PI/4,l=.8*pow(1.5/r,2);b.A([C[0]+.4*cos(a),C[1]+.4*sin(a),0],[C[0]+(.4+l)*cos(a),C[1]+(.4+l)*sin(a),0],{c:COL.gold,w:2})}});
 }},
{tp:0,t:'Applying Gauss’ law: sphere, cylinder and pillbox',
 d:'Gauss\' law gives a field formula only when the symmetry of the charge lets E be constant over a simple surface. For a point charge the surface is a sphere and E ∝ 1/r²; for an infinite line of charge it is a coaxial cylinder and E = λ/(2πε₀r), falling as 1/r; for an infinite sheet it is a pillbox and E = σ/(2ε₀), the same at every distance. Pick the surface whose shape follows the charge, then write flux = charge/ε₀.',
 draw(B,i){
  B.T([0,2.2,0],'Gauss’ law: sphere, wire, sheet',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o);
  T(-4.2,1.15,'point charge: sphere',{sz:13,b:1});T(0,1.15,'line charge: cylinder',{sz:13,b:1});T(4.2,1.15,'sheet charge: pillbox',{sz:13,b:1});
  B.D([-4.2,-.3,0],.16,{f:COL.red});
  B.X([0,-.3,0],[.2,2.4,.2],{f:COL.red,a:.6});
  T(.35,-1.6,'λ',{sz:14,b:1,c:COL.red});
  B.P([[2.7,-.3,-1.0],[5.7,-.3,-1.0],[5.7,-.3,1.0],[2.7,-.3,1.0]],{f:COL.red,a:.35,c:COL.red,w:1.2});
  T(4.2,-.3,'σ',{sz:15,b:1,c:COL.red});
  T(-4.2,-2.4,'E = Q/4πε₀r²',{sz:13,b:1});T(0,-2.4,'E = λ/2πε₀r',{sz:13,b:1});T(4.2,-2.4,'E = σ/2ε₀',{sz:13,b:1});
  T(-4.2,-3.0,'falls as 1/r²',{sz:12,c:COL.gray});T(0,-3.0,'falls as 1/r',{sz:12,c:COL.gray});T(4.2,-3.0,'same everywhere',{sz:12,c:COL.gray});
  T(0,-3.7,'symmetry picks the surface; E is constant on it',{sz:14,b:1});
  B.dyn((t,b)=>{const s=1+.25*sin(t);
   b.C([-4.2,-.3,0],s,{n:'z',c:COL.gold,w:1.8,d:[6,4]});
   for(let k=0;k<6;k++){const a=k*PI/3+.3,l=.6*pow(1/s,2);b.A([-4.2+.25*cos(a),-.3+.25*sin(a),0],[-4.2+(.25+l)*cos(a),-.3+(.25+l)*sin(a),0],{c:COL.gold,w:2})}
   b.C([0,.6,0],.9*s,{n:'y',c:COL.gold,w:1.8,d:[6,4]});b.C([0,-1.2,0],.9*s,{n:'y',c:COL.gold,w:1.8,d:[6,4]});
   b.L([[-.9*s,-1.2,0],[-.9*s,.6,0]],{c:COL.gold,w:1.4,d:[6,4]});b.L([[.9*s,-1.2,0],[.9*s,.6,0]],{c:COL.gold,w:1.4,d:[6,4]});
   [[1,0],[-1,0],[.7,.7],[-.7,-.7]].forEach(d=>b.A([.15*d[0],-.3+.15*d[1],0],[(.25+.6/s)*d[0],-.3+(.25+.6/s)*d[1],0],{c:COL.gold,w:2}));
   b.X([4.2,-.3,0],[1.2*s,1.6,1.0*s],{f:COL.gold,a:.15});
   [-1,0,1].forEach(k=>{b.A([4.2+k*.9,-.3,0],[4.2+k*.9,-.3+.9,0],{c:COL.gold,w:2.4});b.A([4.2+k*.9,-.3,0],[4.2+k*.9,-.3-.9,0],{c:COL.gold,w:2.4})})});
 }},
{tp:1,t:'Dielectric in a capacitor: κ multiplies the capacitance',
 d:'A dielectric slab between the plates polarises: its molecules become dipoles lined up with the field, and the bound charges on its faces weaken the field inside to E₀/κ. For the same charge the voltage falls by κ, so the capacitance rises by κ: κ = C/C₀ and C = κε₀A/d. E.g. plates of 100 cm² one millimetre apart give C₀ = 88.5 pF in air, and 531 pF with mica (κ = 6) between them. κ also raises the breakdown voltage.',
 draw(B,i){
  B.T([0,2.2,0],'Dielectric: C = κε₀A/d',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.X([-3.65,1.0,0],[3.3,.16,1.8],{f:COL.red,a:.5});B.X([-3.65,-1.6,0],[3.3,.16,1.8],{f:COL.blue,a:.5});
  [-5.0,-3.65,-2.3].forEach(x=>{T(x,1.3,'+',{sz:18,b:1,c:COL.red});T(x,-1.9,'−',{sz:18,b:1,c:COL.blue})});
  A([-5.6,-1.5],[-5.6,.9],{c:COL.ink,w:1.6});A([-5.6,.9],[-5.6,-1.5],{c:COL.ink,w:1.6});T(-5.95,-.3,'d',{sz:15,b:1});
  T(-5.0,1.65,'area A',{sz:13});
  T(-3.65,-2.75,'slab: dielectric, κ > 1',{sz:13,c:COL.gold,b:1});
  T(3.8,1.3,'dipoles align ⇒ bound charges',{sz:14});
  T(3.8,.75,'weaken the field inside: E₀/κ',{sz:14});
  T(3.8,0,'κ = C/C₀ (dielectric constant)',{sz:15,b:1});
  T(3.8,-.7,'C = κε₀A/d',{sz:20,b:1,c:COL.red});
  T(3.8,-1.5,'e.g. A = 100 cm², d = 1 mm',{sz:14});
  T(3.8,-2.1,'C₀ = ε₀A/d = 88.5 pF',{sz:14});
  T(3.8,-2.7,'mica κ = 6 ⇒ C = 531 pF',{sz:14,b:1,c:COL.red});
  T(3.8,-3.5,'same charge, less voltage ⇒ more C',{sz:13,c:COL.gray});
  T(3.8,-4.0,'κ also raises the breakdown voltage',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const k=.5+.5*sin(t*.9),xs=-3.65+3.0*(1-k);
   b.X([xs,-.3,0],[2.6,2.2,1.4],{f:COL.gold,a:.25});
   for(let i=0;i<3;i++)for(let j=0;j<2;j++){const x=xs-.8+i*.8,z=-.35+j*.7,a0=(rnd(i*2+j)-.5)*2.4*(1-k),dx=.3*cos(a0),dy=.3*sin(a0);
    b.A([x-dx,-.3-dy,z],[x+dx,-.3+dy,z],{c:COL.ink,w:1.8})}});
 }},
{tp:1,t:'Energy stored in a capacitor: U = ½CV²',
 d:'Charging a capacitor means the battery pushes charge onto the plates; that work is stored as field energy between the plates. The stored energy is U = ½CV², which also equals ½QV and Q²/2C, with density u = ½ε₀E² in the field. E.g. a 531 pF capacitor charged to 100 V stores U = ½ × 531 pF × 100² ≈ 2.7 µJ. Combining rules run opposite to resistors: capacitances add in parallel, reciprocals in series.',
 draw(B,i){
  B.T([0,2.2,0],'Energy stored: U = ½CV²',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-5.2,-1.6],[-5.2,1.2]],{c:COL.ink,w:5});L([[-3.4,-1.6],[-3.4,1.2]],{c:COL.ink,w:5});
  L([[-5.2,-1.6],[-5.2,-2.4],[-4.6,-2.4]],{c:COL.ink,w:2});L([[-4.0,-2.4],[-3.4,-2.4],[-3.4,-1.6]],{c:COL.ink,w:2});
  L([[-4.6,-2.2],[-4.6,-2.6]],{c:COL.ink,w:3});L([[-4.0,-2.3],[-4.0,-2.5]],{c:COL.ink,w:3});
  T(-4.3,-3.0,'battery V',{sz:13,b:1});T(-5.6,1.45,'+',{sz:16,b:1,c:COL.red});T(-3.0,1.45,'−',{sz:16,b:1,c:COL.blue});
  T(-4.3,-3.6,'charge builds up on the plates',{sz:12,c:COL.gray});
  plot(B,[-2.0,-3.6,0],3.0,2.6,'V','U');
  B.F(v=>[-2.0+3*v,-3.6+2.6*v*v,0],0,1,{c:COL.red,w:2.6,seg:40});
  T(3.8,1.3,'work done charging is stored',{sz:14});
  T(3.8,.75,'as field energy between the plates',{sz:14});
  T(3.8,0,'U = ½CV² = ½QV = Q²/2C',{sz:15,b:1,c:COL.red});
  T(3.8,-.7,'energy density u = ½ε₀E²',{sz:14,b:1});
  T(3.8,-1.5,'e.g. C = 531 pF, V = 100 V',{sz:14});
  T(3.8,-2.1,'U = ½ × 531 pF × 100²',{sz:14});
  T(3.8,-2.7,'= 2.7 µJ',{sz:14,b:1,c:COL.red});
  T(3.8,-3.5,'parallel: capacitances add',{sz:14});
  T(3.8,-4.0,'series: 1/C adds (unlike R)',{sz:14});
  B.dyn((t,b)=>{const k=.5+.5*sin(t*.9),v=.5+.5*sin(t*.9);
   for(let i=0;i<6;i++)if(i<6*k)b.D([-5.0,-1.2+i*.45,0],.1,{f:COL.red});
   for(let i=0;i<6;i++)if(i<6*k)b.D([-3.6,-1.2+i*.45,0],.1,{f:COL.blue});
   b.D([-2.0+3*v,-3.6+2.6*v*v,0],.12,{f:COL.gold})});
 }},
{tp:2,t:'Magnetic fields: wire, loop and solenoid',
 d:'A current makes a magnetic field B (in tesla). Around a straight wire the field lines are circles centred on the wire, with B = μ₀I/2πr; the right-hand rule gives the direction (thumb I, fingers B). A loop or a long solenoid concentrates the field inside, where it is nearly uniform with B = μ₀nI (n turns per metre). Magnetic lines never start or end: they close on themselves, running N to S outside a magnet.',
 draw(B,i){
  B.T([0,2.2,0],'Magnetic fields: wire and solenoid',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  B.A([-5.2,-2.6,0],[-5.2,1.2,0],{c:COL.gold,w:3});T(-5.2,1.45,'I',{sz:15,b:1,c:COL.gold});
  [.8,1.4,2.0].forEach(r=>B.C([-5.2,-.7,0],r,{n:'y',c:COL.red,w:1.6}));
  B.A([-5.7,-.7,1.95],[-4.7,-.7,1.95],{c:COL.red,w:2.4});B.A([-4.7,-.7,-1.95],[-5.7,-.7,-1.95],{c:COL.red,w:2.4});
  T(-3.3,1.0,'B circles the current',{sz:13,c:COL.red,b:1});
  T(-3.3,.45,'right-hand rule: thumb = I',{sz:12,c:COL.gray});T(-3.3,0,'fingers curl with B',{sz:12,c:COL.gray});
  for(let k=0;k<6;k++)B.C([-1.6+k*.6,-1.2,0],.8,{n:'x',c:COL.teal,w:2.2});
  B.A([-1.9,-1.2,0],[1.6,-1.2,0],{c:COL.red,w:2.4});
  T(-.1,.15,'solenoid',{sz:13,c:COL.teal,b:1});T(-.1,-2.5,'uniform B inside',{sz:13,c:COL.red,b:1});T(-.1,-3.1,'B = μ₀nI',{sz:14,b:1,c:COL.red});
  T(3.8,1.3,'B is measured in tesla (T)',{sz:14});
  T(3.8,.7,'straight wire: B = μ₀I/2πr',{sz:15,b:1});
  T(3.8,.1,'field circles around the current',{sz:14});
  T(3.8,-.6,'loop or solenoid: B = μ₀nI',{sz:15,b:1});
  T(3.8,-1.2,'(n = turns per metre)',{sz:13,c:COL.gray});
  T(3.8,-1.9,'uniform field inside a long coil',{sz:14});
  T(3.8,-2.7,'B lines never start or end:',{sz:13,c:COL.gray});
  T(3.8,-3.3,'they close on themselves',{sz:13,c:COL.gray});
  T(3.8,-4.0,'flux Φ = B·A (weber)',{sz:14});
  B.dyn((t,b)=>{for(let k=0;k<5;k++)b.D([-5.2,-2.6+3.8*((t*.5+k/5)%1),0],.1,{f:COL.gold});
   const s=.6+.4*sin(t*2);b.A([-5.7,-.7,1.95],[-4.7,-.7,1.95],{c:COL.red,w:2.4*s+1});b.A([-4.7,-.7,-1.95],[-5.7,-.7,-1.95],{c:COL.red,w:2.4*s+1});
   b.D([-1.9+3.5*((t*.4)%1),-1.2,0],.12,{f:COL.red})});
 }},
{tp:2,t:'Forces in a magnetic field: charges and currents',
 d:'A charge q moving with speed v in a field B feels F = qvB sinθ, perpendicular to both v and B; with v at right angles to B the force always points to the centre, so the charge travels in a circle of radius r = mv/qB. A straight wire of length L carrying I feels F = BIL sinθ (Fleming\'s left-hand rule: first finger B, second finger I, thumb F). The force is biggest at θ = 90° and zero when the motion is along the field.',
 draw(B,i){
  B.T([0,2.2,0],'Forces in a magnetic field',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o),cx=-4.4,cy=-.8;
  [-6.0,-4.9,-3.8,-2.7].forEach(x=>[.6,-.8,-2.2].forEach(y=>T(x,y,'×',{sz:14,c:COL.gray})));
  B.C([cx,cy,0],1.0,{n:'z',c:COL.red,w:2.4});
  A([cx,.2],[cx-.8,.2],{c:COL.gold,w:2.4});A([cx,.2],[cx,-.6],{c:COL.teal,w:2.6});
  T(cx-1.05,.45,'v',{sz:15,b:1,c:COL.gold});T(cx+.95,-.3,'F',{sz:15,b:1,c:COL.teal});
  T(cx,1.1,'B into the page (×)',{sz:13,c:COL.gray});
  T(cx,-3.1,'charge q: circle, r = mv/qB',{sz:12,c:COL.red,b:1});
  [-1.4,-.4,.6].forEach(x=>[-.2,-1.6].forEach(y=>T(x,y,'×',{sz:14,c:COL.gray})));
  B.L([[-2.0,-.8,0],[1.2,-.8,0]],{c:COL.gold,w:4});T(.9,-1.15,'I',{sz:15,b:1,c:COL.gold});
  B.A([-.4,-.8,0],[-.4,.3,0],{c:COL.teal,w:3});T(-.4,.65,'F = BIL sinθ',{sz:13,b:1,c:COL.teal});
  T(-.4,-2.6,'wire: pushed sideways',{sz:12,c:COL.teal});
  T(3.8,1.3,'on a moving charge:',{sz:14});
  T(3.8,.7,'F = qvB sinθ',{sz:17,b:1,c:COL.red});
  T(3.8,.1,'⊥ to both v and B',{sz:14});
  T(3.8,-.5,'⇒ circle of radius r = mv/qB',{sz:14});
  T(3.8,-1.3,'on a current-carrying wire:',{sz:14});
  T(3.8,-1.9,'F = BIL sinθ',{sz:17,b:1,c:COL.red});
  T(3.8,-2.6,'Fleming\'s left-hand rule:',{sz:14,b:1});
  T(3.8,-3.2,'first finger B, second I,',{sz:14,c:COL.gray});
  T(3.8,-3.8,'thumb F',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const a=t*1.4;b.D([cx+cos(a),cy+sin(a),0],.13,{f:COL.red});
   b.A([cx+cos(a),cy+sin(a),0],[cx+cos(a)-.6*sin(a),cy+sin(a)+.6*cos(a),0],{c:COL.gold,w:2});
   b.A([cx+cos(a),cy+sin(a),0],[cx+.4*cos(a),cy+.4*sin(a),0],{c:COL.teal,w:2});
   const f=.5+.5*sin(t*2);b.A([-.4,-.8,0],[-.4,-.8+1.1*f,0],{c:COL.teal,w:3})});
 }},
{tp:3,t:'Diamagnetic, paramagnetic, ferromagnetic: reading χ',
 d:'Materials are classified by susceptibility χ = M/H. Diamagnetics have χ small and negative: the field induces a magnetisation opposite to itself, so they are weakly repelled and drift from strong to weak field (Bi, Cu, water). Paramagnetics have χ small and positive: atomic moments partly line up, so they are weakly attracted (Al, O₂). Ferromagnetics have χ ≫ 1 and are strongly attracted (Fe, Co, Ni). μr = 1 + χ.',
 draw(B,i){
  B.T([0,2.2,0],'χ = M/H: three classes of material',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o);
  const pan=(cx,name,sub,dir)=>{[-1.6,-1.1,-.5,.3,1.2].forEach((x,k)=>B.A([cx+x,-1.5,0],[cx+x,1.0,0],{c:COL.gold,w:1.6}));
   T(cx,-2.1,name,{sz:15,b:1});T(cx,-2.65,sub,{sz:13,c:COL.gray})};
  pan(-4.2,'diamagnetic','χ ≈ −10⁻⁵, repelled',1);pan(0,'paramagnetic','χ ≈ +10⁻⁵, attracted',-1);pan(4.2,'ferromagnetic','χ ≫ 1, strongly attracted',-1);
  T(-5.5,1.4,'strong field',{sz:12,c:COL.gold,b:1});T(-2.9,1.4,'weak',{sz:12,c:COL.gray});
  T(0,-3.4,'χ = M/H,   μᵣ = 1 + χ,   B = μ₀μᵣH',{sz:15,b:1,c:COL.red});
  T(0,-4.0,'Bi, Cu, water   ·   Al, O₂   ·   Fe, Co, Ni',{sz:14});
  B.dyn((t,b)=>{const k=.5+.5*sin(t);
   [[-4.2,1,.3],[0,-1,.15],[4.2,-1,.5]].forEach(([cx,d,amp])=>{const x=cx+.3+d*amp*k;
    b.X([x,-.3,0],[.6,.5,.6],{f:COL.teal,a:.4});b.A([x+.4*d,-.3,0],[x+(.4+.9)*d,-.3,0],{c:COL.red,w:2.6})})});
 }},
{tp:3,t:'Ferromagnetism: domains, hysteresis and Curie temperature',
 d:'Ferromagnetics owe their huge χ to domains: regions already magnetised. As the field H grows the walls move and the domains turn until M saturates; when H is removed the alignment partly remains (remanence Br), and a reverse field −Hc (coercivity) is needed to wipe it out. The B–H loop encloses the energy lost per cycle. Above the Curie temperature thermal agitation breaks the domains up and the material becomes paramagnetic.',
 draw(B,i){
  B.T([0,2.2,0],'Domains, hysteresis loop, Curie point',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  for(let k=0;k<=4;k++){L([[-6.0+k*.7,-2.6],[-6.0+k*.7,.2]],{c:COL.gray,w:1});L([[-6.0,-2.6+k*.7],[-3.2,-2.6+k*.7]],{c:COL.gray,w:1})}
  T(-4.6,.75,'domains: arrows = magnetisation',{sz:12,b:1});
  A([-6.0,-3.1],[-3.2,-3.1],{c:COL.gold,w:2.4});T(-2.9,-3.1,'H',{sz:15,b:1,c:COL.gold});
  L([[-2.0,-1.2],[1.0,-1.2]],{c:COL.ink,w:1.6});L([[-2.0,-2.4],[-2.0,1.2]],{c:COL.ink,w:1.6});
  T(1.3,-1.2,'H',{sz:14,b:1});T(-2.25,1.5,'B',{sz:14,b:1});
  const pts=[];for(let k=0;k<=40;k++){const H=-1+2*k/40;pts.push([-2.0+1.5*H,-1.2+1.2*Math.tanh(3*(H+.3)),0])}
   for(let k=40;k>=0;k--){const H=-1+2*k/40;pts.push([-2.0+1.5*H,-1.2+1.2*Math.tanh(3*(H-.3)),0])}
  L(pts,{c:COL.red,w:2.4});
  T(-1.65,-.3,'Br',{sz:13,b:1,c:COL.red});T(-1.45,-1.55,'Hc',{sz:13,b:1,c:COL.red});T(-.7,.3,'saturation',{sz:12,c:COL.gray});
  T(3.8,1.3,'domains: regions already magnetised',{sz:14});
  T(3.8,.75,'H grows: walls move, domains turn',{sz:14});
  T(3.8,.1,'⇒ M saturates',{sz:14});
  T(3.8,-.6,'H removed: remanence Br remains',{sz:14,b:1,c:COL.red});
  T(3.8,-1.3,'−Hc (coercivity) demagnetises',{sz:14});
  T(3.8,-2.0,'loop area = energy lost per cycle',{sz:14});
  T(3.8,-2.8,'above the Curie temperature',{sz:14,b:1});
  T(3.8,-3.4,'domains break up ⇒ paramagnetic',{sz:14,c:COL.red});
  T(3.8,-4.0,'Fe 770 °C, Ni 358 °C, Co 1115 °C',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const H=Math.sin(t*.8);
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=-5.65+i*.7,y=-2.25+j*.7,a0=(rnd(i*4+j)-.5)*2.4,th=H>=0?a0*(1-abs(H)):PI-a0*(1-abs(H)),dx=.25*cos(th),dy=.25*sin(th);
    b.A([x-dx,y-dy,0],[x+dx,y+dy,0],{c:COL.teal,w:2.2})}
   const k=Math.floor((t*.25%1)*82),p=pts[k];b.D([p[0],p[1],0],.12,{f:COL.gold})});
 }},
{tp:4,t:'Displacement current: Maxwell’s fix to Ampère’s law',
 d:'While a capacitor charges, current flows in the wires but not through the gap. Ampère\'s law ∮B·dl = μ₀I gives the right B for a surface that cuts the wire and the wrong answer (zero) for a surface that slips between the plates. Maxwell repaired this by treating the changing electric flux as a current, the displacement current ID = ε₀dΦE/dt. Hence ∮B·dl = μ₀(I + ε₀dΦE/dt), and in empty space a changing E can create B.',
 draw(B,i){
  B.T([0,2.2,0],'Displacement current in a capacitor',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),L=(p,o)=>B.L(p.map(q=>[q[0],q[1],0]),o),A=(p,q,o)=>B.A([p[0],p[1],0],[q[0],q[1],0],o);
  L([[-5.6,-.3],[-5.6,.8],[-1.8,.8]],{c:COL.ink,w:2});L([[-.8,.8],[0,.8],[0,-2.2],[-5.6,-2.2],[-5.6,-1.5]],{c:COL.ink,w:2});
  bx(B,[-5.6,-.9,0],[1.0,1.2,.4],'V',COL.gold,{sz:14});
  L([[-1.8,-.1],[-1.8,1.7]],{c:COL.ink,w:5});L([[-.8,-.1],[-.8,1.7]],{c:COL.ink,w:5});
  zig(B,-4.6,-3.2,.8,0,6,.2,{c:COL.ink});
  B.C([-3.0,.8,0],1.0,{n:'y',f:COL.red,a:.15});B.C([-3.0,.8,0],1.0,{n:'y',c:COL.red,w:2});
  B.C([-1.3,.8,0],.9,{n:'x',c:COL.teal,d:[5,4],w:1.8});
  T(-5.0,1.1,'I',{sz:14,b:1,c:COL.gold});T(-3.0,-.1,'surface 1: I crosses',{sz:12,c:COL.red});T(-1.3,-.55,'surface 2: E changes, no I',{sz:12,c:COL.teal});
  T(-2.6,-2.8,'charge grows on the plates',{sz:12,c:COL.gray});
  T(3.8,1.3,'Ampère: ∮B·dl = μ₀I works for',{sz:14});
  T(3.8,.75,'surface 1 (the wire crosses it)',{sz:14});
  T(3.8,0,'but fails for surface 2:',{sz:14,b:1,c:COL.red});
  T(3.8,-.6,'no conduction current in the gap',{sz:14,c:COL.red});
  T(3.8,-1.4,'Maxwell: a changing E is a',{sz:14});
  T(3.8,-2.0,'current too: ID = ε₀ dΦE/dt',{sz:14,b:1});
  T(3.8,-2.8,'∮B·dl = μ₀(I + ε₀ dΦE/dt)',{sz:15,b:1,c:COL.red});
  T(3.8,-3.5,'same B for every surface; and',{sz:13,c:COL.gray});
  T(3.8,-4.0,'changing E can make B in vacuum',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const q=.5+.5*sin(t*1.2);
   for(let k=0;k<6;k++){const u=(t*.5+k/6)%1;let p;if(u<.25)p=[-5.6,-.3+1.1*(u*4)];else if(u<.7)p=[-5.6+3.8*((u-.25)*2.22),.8];else p=[-1.8+1.0*((u-.7)*3.33),.8];b.D([p[0],p[1],0],.1,{f:COL.gold})}
   [.3,.8,1.3].forEach(y=>b.A([-1.7,y,0],[-1.7+.9*q,y,0],{c:COL.teal,w:2.4}));
   for(let i=0;i<4;i++)if(i<4*q){b.D([-1.8,.2+i*.45,0],.1,{f:COL.red});b.D([-.8,.2+i*.45,0],.1,{f:COL.blue})}});
 }},
{tp:4,t:'Maxwell’s equations: what each one says',
 d:'Maxwell\'s four equations each carry one sentence. Gauss\'s law for E: field lines begin and end on charges. Gauss\'s law for B: no magnetic monopoles, so B lines never begin or end. Faraday\'s law: a changing magnetic field creates a circulating electric field. Ampère–Maxwell: currents and changing electric fields create a circulating magnetic field. In free space the last two feed each other and give electromagnetic waves.',
 draw(B,i){
  B.T([0,2.2,0],'Maxwell’s equations in words',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o);
  const rows=[[1.2,'Gauss (E)','∮E·dA = Q/ε₀','E lines begin and end on charges'],[.3,'Gauss (B)','∮B·dA = 0','no monopoles: B lines close on themselves'],[-.6,'Faraday','∮E·dl = −dΦB/dt','a changing B creates a circulating E'],[-1.5,'Ampère–Maxwell','∮B·dl = μ₀(I + ε₀dΦE/dt)','currents and changing E create a circling B']];
  rows.forEach(r=>{T(-5.3,r[0],r[1],{sz:13,b:1,c:COL.gold});T(-2.4,r[0],r[2],{sz:14,b:1,c:COL.red});T(3.2,r[0],r[3],{sz:13})});
  T(0,-2.5,'in free space (Q = 0, I = 0) the last two',{sz:14});
  T(0,-3.1,'feed each other ⇒ electromagnetic waves',{sz:15,b:1,c:COL.red});
  T(0,-3.8,'c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s = speed of light',{sz:15,b:1,c:COL.red});
  B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,y=rows[k][0];b.X([.2,y,0],[11.6,.75,.2],{f:COL.gold,a:.14})});
 }},
{tp:5,t:'Electromagnetic wave: how E and B keep each other going',
 d:'An electromagnetic wave needs no medium because its fields create each other. A changing electric field makes a circulating magnetic field (Ampère–Maxwell), and that changing magnetic field makes a circulating electric field (Faraday). The disturbance so pushes itself forward through empty space at c = 1/√(μ₀ε₀). E and B are at right angles to each other and to the direction of travel, rise and fall together, and E = cB.',
 draw(B,i){
  B.T([0,2.2,0],'How E and B keep each other going',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o);
  T(-4.8,.45,'E',{sz:15,b:1,c:COL.gold});T(-2.4,.45,'B',{sz:15,b:1,c:COL.red});T(0,.45,'E',{sz:15,b:1,c:COL.gold});
  T(-4.8,-2.3,'changing E makes B',{sz:12,c:COL.red});T(-2.4,-2.9,'changing B makes E',{sz:12,c:COL.gold});T(0,-2.3,'wave moves on →',{sz:12,c:COL.ink,b:1});
  T(3.8,1.3,'Ampère–Maxwell: a changing E',{sz:14,b:1});
  T(3.8,.75,'creates a circulating B',{sz:14});
  T(3.8,.1,'Faraday: that changing B',{sz:14,b:1});
  T(3.8,-.45,'creates a circulating E',{sz:14});
  T(3.8,-1.2,'and so on: the wave feeds itself',{sz:14,b:1,c:COL.red});
  T(3.8,-1.9,'no medium needed: it travels',{sz:13,c:COL.gray});
  T(3.8,-2.4,'through empty space',{sz:13,c:COL.gray});
  T(3.8,-3.2,'E ⊥ B ⊥ direction of travel',{sz:14});
  T(3.8,-3.8,'E = cB,  speed c = 1/√(μ₀ε₀)',{sz:14,b:1,c:COL.red});
  B.dyn((t,b)=>{const s=Math.sin(t*2.2);
   [[-4.8,0],[-2.4,1],[0,2]].forEach(([x,k])=>{const p=1+.8*Math.max(0,Math.sin(t*2.2-k*.7));
    if(k!==1){b.A([x,-.9-.9*s,0],[x,-.9+.9*s,0],{c:COL.gold,w:2.4*p});b.C([x,-.9,0],1.0,{n:'y',c:COL.red,w:1.6});b.A([x-.45,-.9,.95],[x+.45,-.9,.95*s],{c:COL.red,w:2.2*p})}
    else{b.A([x,-.9,-.8*s,0],[x,-.9,.8*s,0],{c:COL.red,w:2.4*p});b.C([x,-.9,0],1.0,{n:'x',c:COL.gold,w:1.6});b.A([x,.1-.4*s,-.0,0],[x,.1+.4*s,0],{c:COL.gold,w:2.2*p})}})});
 }},
{tp:5,t:'The electromagnetic spectrum and the speed of light',
 d:'Electromagnetic waves come in every wavelength: radio, microwaves, infrared, visible light (about 400–700 nm), ultraviolet, X-rays and gamma rays, all the same phenomenon travelling at the same speed c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s. Because fλ = c, a shorter wavelength means a higher frequency: 500 nm light oscillates 6 × 10¹⁴ times a second. All of them are transverse waves with E ⊥ B ⊥ direction and E = cB.',
 draw(B,i){
  B.T([0,2.2,0],'The electromagnetic spectrum',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o);
  const bands=[[-6.0,-3.2,COL.gray,'radio',.65],[-3.2,-1.6,COL.teal,'micro',-.65],[-1.6,-.2,COL.red,'IR',.65],[-.2,.4,COL.gold,'visible',-.65],[.4,1.6,COL.blue,'UV',.65],[1.6,3.6,COL.ink,'X-rays',.65],[3.6,6.0,COL.pink,'γ rays',-.65]];
  bands.forEach(b=>{B.P([[b[0],-.3,0],[b[1],-.3,0],[b[1],.3,0],[b[0],.3,0]],{f:b[2],a:.45,c:b[2],w:1.2});T((b[0]+b[1])/2,b[4],b[3],{sz:13,b:1})});
  T(-4.6,-1.15,'km',{sz:12,c:COL.gray});T(-2.4,-1.15,'cm',{sz:12,c:COL.gray});T(-.9,-1.15,'µm',{sz:12,c:COL.gray});T(1.0,-1.15,'nm',{sz:12,c:COL.gray});T(4.8,-1.15,'pm',{sz:12,c:COL.gray});
  T(-5.2,-1.7,'longer λ',{sz:12,c:COL.gray});T(5.2,-1.7,'shorter λ',{sz:12,c:COL.gray});
  T(-3.0,-2.3,'c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s',{sz:15,b:1,c:COL.red});
  T(-3.0,-2.9,'same speed for every λ: f λ = c',{sz:14});
  T(-3.0,-3.5,'e.g. λ = 500 nm ⇒ f = 6 × 10¹⁴ Hz',{sz:14});
  T(3.4,-2.3,'all EM waves are transverse:',{sz:14});
  T(3.4,-2.9,'E ⊥ B ⊥ travel,  E = cB',{sz:14});
  T(3.4,-3.5,'sunlight ≈ 1 kW/m² ⇒',{sz:14,c:COL.gray});
  T(3.4,-4.0,'E ≈ 610 V/m, B ≈ 2 µT',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const x=-6.0+12*((t*.25)%1);b.D([x,0,0],.12,{f:COL.ink});b.F(u=>[u,.18*sin((x-u)*6),0],Math.max(-6.0,x-1.4),x,{c:COL.ink,w:1.4,seg:20})});
 }},
{tp:6,t:'Poynting theorem and the Poynting vector',
 d:'The Poynting vector S = (1/μ₀)E × B = E × H gives the energy flowing per second through each square metre, in the direction the wave travels. Poynting\'s theorem is energy bookkeeping for a volume: energy flowing out equals the energy the fields give to charges inside minus the increase of stored field energy. For a plane wave the average is S = ½ε₀cE₀², so a 1 kV/m field carries about 1.3 kW/m², roughly sunlight.',
 draw(B,i){
  B.T([0,2.2,0],'Poynting vector: S = (1/μ₀) E × B',{b:1,sz:23});
  const T=(x,y,s,o)=>B.T([x,y,0],s,o),A=(p,q,o)=>B.A(p,q,o);
  B.X([-3.6,-.9,0],[3.2,2.2,2.2],{f:COL.teal,a:.12});
  A([-3.6,-1.8,0],[-3.6,0,0],{c:COL.gold,w:3});A([-3.6,-.9,-.8],[-3.6,-.9,.8],{c:COL.red,w:3});A([-3.6,-.9,0],[-.6,-.9,0],{c:COL.teal,w:3.4});
  T(-3.95,.3,'E',{sz:15,b:1,c:COL.gold});B.T([-3.6,-.9,1.25],'B',{sz:15,b:1,c:COL.red});T(-1.2,-.5,'S',{sz:16,b:1,c:COL.teal});
  A([-6.1,-.9,0],[-5.3,-.9,0],{c:COL.blue,w:2.4});T(-5.7,-.4,'energy in',{sz:12,c:COL.blue,b:1});
  A([-.6,-.9,0],[.3,-.9,0],{c:COL.green,w:2.4});T(-.15,-1.4,'energy out',{sz:12,c:COL.green,b:1});
  A([-3.6,-2.0,0],[-3.6,-2.7,0],{c:COL.red,w:2.4});T(-3.6,-3.1,'work on charges',{sz:12,c:COL.red,b:1});
  T(-3.6,-3.8,'stored energy u = ½ε₀E² + B²/2μ₀',{sz:12,c:COL.gray});
  T(3.8,1.3,'S = (1/μ₀) E × B = E × H',{sz:16,b:1,c:COL.red});
  T(3.8,.7,'energy flow per second per m²',{sz:14});
  T(3.8,.1,'pointing where the wave travels',{sz:14});
  T(3.8,-.6,'E ⊥ B ⇒ S ⊥ to both',{sz:14});
  T(3.8,-1.4,'plane wave: S_avg = ½ ε₀ c E₀²',{sz:14,b:1});
  T(3.8,-2.0,'e.g. E₀ = 1 kV/m ⇒ S ≈ 1.3 kW/m²',{sz:14});
  T(3.8,-2.8,'Poynting theorem: energy out',{sz:14,b:1});
  T(3.8,-3.4,'= energy given to charges',{sz:14});
  T(3.8,-4.0,'− increase of field energy',{sz:14});
  B.dyn((t,b)=>{const s=Math.sin(t*2.4);
   b.A([-3.6,-.9-.9*s,0],[-3.6,-.9+.9*s,0],{c:COL.gold,w:3});b.A([-3.6,-.9,-.8*s],[-3.6,-.9,.8*s],{c:COL.red,w:3});
   for(let k=0;k<5;k++){const x=-6.0+5.6*((t*.4+k/5)%1);b.D([x,-.9,0],.11,{f:COL.teal})}});
 }}
];


}

{
/* ---- pack: phy-b.js ---- */

PACK['phy:3']=[
// ---------------- U4 Quantum Mechanics ----------------
{tp:0,t:'Why classical physics fails at the atom',
 d:"A classical electron orbiting the nucleus is accelerating all the time, so it should radiate, lose energy and spiral inward - yet atoms are stable and emit sharp spectral lines instead of a rainbow. Hot bodies misbehaved too: classical theory predicted endless energy at short wavelengths (the ultraviolet catastrophe). Planck's way out was that energy comes in quanta, E = hν.",
 draw(B,i){
  B.T([0,2.2,0],'Classical physics fails at the atom',{b:1,sz:22});
  const C=[-3.4,-.9,0];
  B.T([-3.4,1.4,0],'a circling electron radiates',{sz:15});
  B.T([-3.4,.85,0],'⇒ spirals in: atom unstable',{sz:15,b:1,c:COL.red});
  B.F(a=>{const r=1.9-.42*a/PI;return[C[0]+cos(a)*r,C[1]+sin(a)*r*.7,0]},0,4*PI,{c:COL.gray,w:1.5,seg:200});
  B.D(C,.2,{f:COL.red});
  B.A([1.6,-1,0],[5.4,-1,0],{c:COL.ink,w:1.6});B.A([1.6,-1,0],[1.6,1.1,0],{c:COL.ink,w:1.6});
  B.T([5.7,-1.2,0],'λ',{sz:14,c:COL.gray});B.T([1.1,1.3,0],'intensity',{sz:13,c:COL.gray});
  B.F(l=>[1.6+l,-1+1.1*Math.min(1.75,.26/l),0],.14,3.8,{c:COL.red,w:2.2,seg:140});
  B.F(l=>[1.6+l,-1+1.1*1940*pow(l,-5)/(exp(7.95/l)-1),0],.3,3.8,{c:COL.teal,w:2.6,seg:140});
  B.T([3.6,1.6,0],'hot body: UV catastrophe',{b:1,sz:15});
  B.T([3.0,1.0,0],'classical: → ∞',{sz:13,c:COL.red});B.T([4.9,.35,0],'Planck: E = hν',{sz:13,c:COL.teal,b:1});
  B.T([3.5,-1.65,0],'atoms emit sharp lines',{b:1,sz:15});
  B.P([[1.6,-2.1,0],[5.4,-2.1,0],[5.4,-2.5,0],[1.6,-2.5,0]],{f:COL.ink,a:.85,nostroke:1});
  [[2.1,COL.pink],[2.8,COL.blue],[3.6,COL.teal],[4.8,COL.red]].forEach(s=>B.L([[s[0],-2.17,0],[s[0],-2.43,0]],{c:s[1],w:4}));
  B.T([3.5,-2.95,0],'H lines 410 434 486 656 nm',{sz:13,c:COL.gray});
  B.T([0,-3.4,0],'Fix: energy is quantised',{b:1,sz:18,c:COL.red});
  B.T([0,-3.95,0],'E = nhν — Planck, 1900',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%5)/5,a=u*4*PI,r=1.9-1.7*u;b.D([C[0]+cos(a)*r,C[1]+sin(a)*r*.7,0],.12,{f:COL.ink});if(u>.9)b.D(C,.25+(u-.9)*4,{f:COL.gold})});
 }},
{tp:1,t:'Davisson–Germer: electrons act as waves',
 d:"Davisson and Germer fired electrons at a nickel crystal and found them bouncing preferentially at one angle, just as X-rays do from the same atomic rows. With 54 V electrons the peak came at φ = 50°, and d sinφ with d = 0.215 nm gave λ = 0.165 nm - the same as de Broglie's λ = h/√(2meV) ≈ 1.23/√V nm = 0.167 nm. Learn 1.23/√V (nm) for the numericals.",
 draw(B,i){
  B.X([-4.8,.2,0],[1.1,.8,.7],{f:COL.blue,a:.3});B.T([-4.8,.9,0],'electron gun',{sz:15,c:COL.blue,b:1});B.T([-4.8,-.55,0],'V = 54 V',{sz:14,c:COL.blue});
  B.A([-4.2,.2,0],[-2.6,.2,0],{c:COL.blue,w:2});
  B.X([-2.1,-.5,0],[.6,1.4,.8],{f:COL.gray,a:.35});B.T([-2.1,-1.5,0],'nickel crystal',{sz:15,c:COL.gray});
  for(let k=0;k<4;k++)B.D([-2.45,-.8+k*.5,0],.11,{f:COL.ink});
  [.35,.65,.95].forEach(r=>B.F(a=>[-2.4+cos(a)*r,.2+sin(a)*r,0],-1.1,1.9,{c:COL.teal,w:1.2,seg:40}));
  B.F(a=>[-2.4+cos(a)*1.6,.2+sin(a)*1.6,0],-.4,1,{c:COL.gray,w:1.2,d:[5,4],seg:40});
  const cp=[-2.4+cos(.8728)*1.6,.2+sin(.8728)*1.6,0];
  B.X(cp,[.5,.4,.5],{f:COL.teal,a:.5});B.T([cp[0]+.3,cp[1]+.45,0],'collector (current peak)',{sz:13,c:COL.teal,b:1});
  B.T([-.9,1.0,0],'φ = 50°',{sz:15,c:COL.red,b:1});
  B.T([-3.4,-2.5,0],'electrons diffract like X-rays',{sz:15,c:COL.gray});
  B.T([-3.4,-3.1,0],'the atomic rows act as a grating',{sz:15,c:COL.gray});
  bx(B,[3.7,1.5,0],[5.0,.7,.3],'λ = h/√(2meV) ≈ 1.23/√V nm',COL.gold,{sz:17});
  B.T([3.7,.75,0],'V = 54 V ⇒ λ = 0.167 nm',{b:1,sz:15,c:COL.teal});
  B.T([3.7,.15,0],'Ni rows: d = 0.215 nm',{sz:15});
  B.T([3.7,-.45,0],'peak at φ = 50°:',{sz:15});
  B.T([3.7,-1.05,0],'d sinφ = 0.165 nm ✓ same',{b:1,sz:15,c:COL.red});
  B.T([3.7,-1.8,0],'electron in a hydrogen atom',{sz:14,c:COL.gray});
  B.T([3.7,-2.35,0],'λ ≈ 0.33 nm ≈ 2πr: nλ = 2πr',{sz:14,c:COL.gray});
  B.T([3.7,-2.9,0],'cricket ball: λ ≈ 10⁻³⁴ m',{sz:14,c:COL.gray});
  B.T([3.7,-3.55,0],'tiny ⇒ quantum, big ⇒ classical',{b:1,sz:15,c:COL.red});
  B.dyn((t,b)=>{for(let j=0;j<4;j++){const u=(t*.9+j/4)%1;b.D([-4.2+1.6*u,.2,0],.09,{f:COL.blue})}const v=(t%1.6)/1.6;b.D([-2.4+1.027*v,.2+1.229*v,0],.07,{f:COL.teal})});
 }},
{tp:2,t:'Uncertainty principle: Δx·Δp ≥ h/4π',
 d:"The trade-off has an exact form: Δx·Δp ≥ h/4π, with ΔE·Δt ≥ h/4π beside it. The graph plots the two uncertainties: a state squeezed in position must be tall in momentum, so no cloud can sit below the hyperbola. For an electron localised to 0.1 nm (an atom) this forces Δp ≥ 5 × 10⁻²⁵ kg m/s, roughly 600 km/s in speed - a definite Bohr orbit is impossible.",
 draw(B,i){
  B.T([0,2.2,0],'Δx·Δp ≥ h/4π  and  ΔE·Δt ≥ h/4π',{b:1,sz:22});
  const O=[-5.4,-3,0];
  B.A([O[0],O[1],0],[-.8,O[1],0],{c:COL.ink,w:1.6});B.A([O[0],O[1],0],[O[0],1.3,0],{c:COL.ink,w:1.6});
  B.T([-.45,O[1],0],'Δx',{sz:16,c:COL.gray,b:1});B.T([O[0],1.6,0],'Δp',{sz:16,c:COL.gray,b:1});
  const pts=[[O[0],O[1],0]];for(let k=0;k<=40;k++){const u=.5+4.1*k/40;pts.push([O[0]+u,O[1]+2/u,0])}pts.push([O[0]+4.6,O[1],0]);
  B.P(pts,{f:COL.red,a:.08,nostroke:1});
  B.F(u=>[O[0]+u,O[1]+2/u,0],.5,4.6,{c:COL.red,w:2.4,seg:100});
  B.T([-4.4,-2.5,0],'forbidden: Δx·Δp < h/4π',{sz:13,c:COL.red});
  B.T([-2.9,.9,0],'small Δx ⇒ large Δp',{sz:15,c:COL.red,b:1});B.T([-2.2,-1.6,0],'large Δx ⇒ small Δp',{sz:15,c:COL.teal,b:1});
  B.T([3.6,1.5,0],'e⁻ in an atom: Δx ≈ 0.1 nm',{b:1,sz:15});
  B.T([3.6,.9,0],'Δp ≥ h/(4πΔx)',{sz:15});B.T([3.6,.3,0],'= 5.3 × 10⁻²⁵ kg m/s',{sz:15});
  B.T([3.6,-.3,0],'⇒ Δv ≥ 6 × 10⁵ m/s',{sz:15,b:1,c:COL.red});
  B.T([3.6,-.9,0],'no definite Bohr orbit possible',{sz:14,c:COL.gray});
  B.T([3.6,-1.8,0],'ΔE·Δt ≥ h/4π: energy–time',{b:1,sz:15});
  B.T([3.6,-2.4,0],'excited atom lives Δt ≈ 10⁻⁸ s',{sz:14,c:COL.gray});
  B.T([3.6,-3.0,0],'⇒ level width ΔE ≥ ħ/Δt',{sz:15,c:COL.red});
  B.T([3.6,-3.55,0],'≈ 7 × 10⁻⁸ eV: lines not sharp',{sz:14,c:COL.gray});
  B.dyn((t,b)=>{const pr=n=>{const x=sin(n*12.9898+4.1414)*43758.5453;return x-Math.floor(x)};const s=.5+.5*sin(t*.9),u=.8+3*s,v=2/u;for(let j=0;j<26;j++){const a=j/26*2*PI+pr(j)*.5,r=sqrt(pr(j*5+2));b.D([O[0]+u+cos(a)*r*u*.3,O[1]+v+sin(a)*r*v*.3,0],.09,{f:j%3?COL.pink:COL.red})}});
 }},
{tp:3,t:'Wave function: |ψ|² is a probability',
 d:"ψ(x) is a probability amplitude: it can be positive or negative, and only |ψ|² can be measured. Born's rule says |ψ|²dx is the chance of finding the particle between x and x + dx, so it turns up most often where |ψ|² is large and never at a node. Because the particle must be somewhere, ψ is normalised: ∫|ψ|²dx = 1; a valid ψ is single-valued, finite and continuous.",
 draw(B,i){
  B.T([0,2.2,0],'Wave function: |ψ|² is a probability',{b:1,sz:22});
  const g=x=>exp(-pow((x+3.3)/1.2,2)/2),base=-1.6,top=x=>base+1.8*pow(g(x),2);
  B.L([[-6.2,base,0],[-.2,base,0]],{c:COL.ink,w:1.6});B.T([0,base,0],'x',{sz:14,c:COL.gray});
  const pts=[[-6.2,base,0],[-.2,base,0]];for(let k=0;k<=40;k++){const x=-.2-6*k/40;pts.push([x,top(x),0])}
  B.P(pts,{f:COL.red,a:.22,nostroke:1});
  B.F(x=>[x,top(x),0],-6.2,-.2,{c:COL.red,w:2.2,seg:80});
  B.F(x=>[x,base+1*g(x),0],-6.2,-.2,{c:COL.gray,w:1.2,d:[5,4],seg:60});
  B.F(x=>[x,base-1*g(x),0],-6.2,-.2,{c:COL.gray,w:1.2,d:[5,4],seg:60});
  B.F(x=>[x,base+1*g(x)*cos(5*(x+3.3)),0],-6.2,-.2,{c:COL.teal,w:2,seg:180});
  B.T([-5.6,-.45,0],'ψ(x): + or −',{sz:14,c:COL.teal,b:1});B.T([-.3,-.6,0],'|ψ|²: where it is found',{sz:14,c:COL.red,b:1});
  B.T([-3.2,-3.1,0],'each flash = one position measurement',{sz:14,c:COL.gray});
  B.T([-3.2,-3.65,0],'the hits pile up following |ψ|²',{sz:14,c:COL.gray});
  bx(B,[3.9,1.25,0],[4.4,1.2,.3],'',COL.gold);
  B.T([3.9,1.55,0],'|ψ|² dx = chance of',{sz:16,b:1});B.T([3.9,.95,0],'finding it in x … x + dx',{sz:16,b:1});
  B.T([3.9,.3,0],'∫|ψ|² dx = 1 (normalised)',{sz:16,b:1,c:COL.red});
  B.T([3.9,-.35,0],'ψ itself is not measurable;',{sz:14,c:COL.gray});B.T([3.9,-.9,0],'only |ψ|² has meaning',{sz:14,c:COL.gray});
  B.T([3.9,-1.6,0],'a valid ψ must be:',{b:1,sz:15});
  B.T([3.9,-2.2,0],'single-valued, finite,',{sz:15});B.T([3.9,-2.75,0],'continuous, → 0 at ±∞',{sz:15});
  B.T([2.0,-3.5,0],'✓',{sz:18,c:COL.green,b:1});B.F(x=>[x,-3.5+.18*sin(4*(x-2.6)),0],2.4,3.6,{c:COL.teal,w:2,seg:40});
  B.T([4.3,-3.5,0],'✗',{sz:18,c:COL.red,b:1});B.F(x=>[x,-3.5+(x<4.9?.18:-.12)+.03*sin(9*x),0],4.7,5.9,{c:COL.red,w:2,seg:60});
  B.dyn((t,b)=>{const pr=n=>{const x=sin(n*12.9898+4.1414)*43758.5453;return x-Math.floor(x)};const k=Math.floor(t/.3)%28;const hit=j=>{const z=sqrt(-2*Math.log(pr(j*7+3)))*cos(2*PI*pr(j*13+5));return -3.3+.85*z};
   for(let j=0;j<k;j++){const x=hit(j);if(x>-.6||x<-6)continue;b.D([x,base,0],.07,{f:COL.gray})}
   const x=hit(k);if(x<=-.6&&x>=-6)b.D([x,base,0],.17,{f:COL.gold})});
 }},
{tp:4,t:'Schrödinger equation: the time-dependent form',
 d:"The time-dependent Schrödinger equation is quantum mechanics' version of F = ma: knowing ψ at one instant, it tells you ψ at every later time. The left side is the rate of change of ψ; the right side adds the curvature term (kinetic energy) and the potential energy term Vψ. A wave packet therefore moves and spreads, exactly as the animated packet does.",
 draw(B,i){
  B.T([0,2.2,0],'Schrödinger equation: time-dependent',{b:1,sz:22});
  B.X([-4.4,1.15,0],[2.2,.65,.3],{f:COL.gold,a:.28});B.T([-4.4,1.15,0],'iħ ∂ψ/∂t',{sz:20,b:1});
  B.T([-3.0,1.15,0],'=',{sz:22,b:1});
  B.X([-.6,1.15,0],[3.6,.65,.3],{f:COL.teal,a:.28});B.T([-.6,1.15,0],'−(ħ²/2m) ∂²ψ/∂x²',{sz:18,b:1,c:COL.teal});
  B.T([1.5,1.15,0],'+',{sz:22,b:1});
  B.X([3.3,1.15,0],[2.4,.65,.3],{f:COL.red,a:.25});B.T([3.3,1.15,0],'V(x) ψ',{sz:20,b:1,c:COL.red});
  B.T([-4.4,.5,0],'change in time',{sz:13,c:COL.gray});B.T([-.6,.5,0],'kinetic energy',{sz:13,c:COL.gray});B.T([3.3,.5,0],'potential energy',{sz:13,c:COL.gray});
  B.L([[-6.2,-1,0],[6.2,-1,0]],{c:COL.gray,w:1.2});
  B.P([[1.4,-1,0],[6.2,-1,0],[6.2,-.6,0],[1.4,-.6,0]],{f:COL.red,a:.15,nostroke:1});B.T([5.7,-1.3,0],'V(x)',{sz:13,c:COL.red});B.T([6.0,-.75,0],'x',{sz:13,c:COL.gray});
  B.F(x=>[x,-1+exp(-pow((x+4.2)/.7,2)/2)*cos(6*x),0],-6.2,-2,{c:COL.teal,w:1.4,d:[6,4],seg:120});
  B.T([-6.0,-.05,0],'ψ(x, 0)',{sz:13,c:COL.teal,a:'left'});
  B.T([0,-2.4,0],'know ψ now ⇒ ψ at any later time',{sz:17,b:1});
  B.T([0,-3.0,0],'like F = ma, but first order in time',{sz:14,c:COL.gray});
  B.T([0,-3.6,0],'ψ is complex; only |ψ|² is measurable',{b:1,sz:16,c:COL.red});
  B.dyn((t,b)=>{const u=t%6,x0=-4.2+u*1.6,s=.7+.07*u;const xa=Math.max(-6.2,x0-3*s),xb=Math.min(6.2,x0+3*s);
   b.F(x=>[x,-1+.7/s*exp(-pow((x-x0)/s,2)/2)*cos(6*(x-x0)-3*t),0],xa,xb,{c:COL.teal,w:2.6,seg:160});
   b.F(x=>[x,-1+.7/s*exp(-pow((x-x0)/s,2)/2),0],xa,xb,{c:COL.gray,w:1.2,d:[5,4],seg:60});
   b.F(x=>[x,-1-.7/s*exp(-pow((x-x0)/s,2)/2),0],xa,xb,{c:COL.gray,w:1.2,d:[5,4],seg:60})});
 }},
{tp:4,t:'Schrödinger equation: the time-independent form',
 d:"For stationary states put ψ(x,t) = ψ(x)e^(−iEt/ħ) into the time-dependent equation and the time drops out, leaving −(ħ²/2m)d²ψ/dx² + Vψ = Eψ. Read it as kinetic energy + potential energy = total energy. Solving it is a recipe: write V(x), solve in each region, then match ψ and dψ/dx at every finite step (ψ = 0 at an infinite wall) - and only certain energies E survive.",
 draw(B,i){
  B.T([0,2.2,0],'Time-independent Schrödinger equation',{b:1,sz:22});
  B.X([-3.5,1.15,0],[3.4,.65,.3],{f:COL.teal,a:.28});B.T([-3.5,1.15,0],'−(ħ²/2m) d²ψ/dx²',{sz:17,b:1,c:COL.teal});
  B.T([-1.55,1.15,0],'+',{sz:22,b:1});
  B.X([-.5,1.15,0],[1.6,.65,.3],{f:COL.red,a:.25});B.T([-.5,1.15,0],'V(x) ψ',{sz:19,b:1,c:COL.red});
  B.T([.55,1.15,0],'=',{sz:22,b:1});
  B.X([1.7,1.15,0],[1.6,.65,.3],{f:COL.gold,a:.3});B.T([1.7,1.15,0],'E ψ',{sz:20,b:1});
  B.T([-3.5,.5,0],'kinetic energy',{sz:13,c:COL.gray});B.T([-.5,.5,0],'potential',{sz:13,c:COL.gray});B.T([1.7,.5,0],'total energy',{sz:13,c:COL.gray});
  const xs=-3,k1=2.4,k2=k1*sqrt(1/1.9),A2=.5/sqrt(sqrt(1/1.9)),E=-.5;
  B.L([[-6.2,-2.4,0],[xs,-2.4,0],[xs,-1.5,0],[-.6,-1.5,0]],{c:COL.ink,w:2.6});
  B.L([[-6.2,E,0],[-.6,E,0]],{c:COL.red,w:1.4,d:[6,4]});B.T([-.35,E,0],'E',{sz:16,c:COL.red,b:1});
  B.T([-2.6,-1.2,0],'V₀',{sz:15,b:1});
  B.F(x=>[x,E+(x<xs?.5*cos(k1*(x-xs)):A2*cos(k2*(x-xs))),0],-6.2,-.6,{c:COL.teal,w:2.4,seg:160});
  B.D([-3.05,-.5,0],.09,{f:COL.gold});
  B.T([-3.4,-3.1,0],'ψ and dψ/dx stay continuous here',{sz:13,b:1});
  B.T([-3.4,-3.7,0],'infinite wall: ψ = 0 there',{sz:14,c:COL.red});
  const rec=['1  write V(x) for the problem','2  solve in each region','3  match ψ and dψ/dx at edges','4  only some E survive: Eₙ, ψₙ'];
  rec.forEach((s,k)=>bx(B,[3.9,.1-.75*k,0],[4.6,.62,.3],s,COL.gold,{sz:15}));
  B.T([3.9,-2.75,0],'from ψ(x,t) = ψ(x)·e^(−iEt/ħ) in the',{sz:12,c:COL.gray});B.T([3.9,-3.25,0],'time-dependent equation',{sz:12,c:COL.gray});B.T([3.9,-3.8,0],'boundary conditions force quantisation',{sz:12,c:COL.gray});
  B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4;b.X([3.9,.1-.75*k,0],[4.7,.7,.35],{f:COL.red,a:.3})});
 }},
{tp:5,t:'Particle in a box: |ψ|² shows where it is',
 d:"The box wave functions ψₙ = √(2/L) sin(nπx/L) are standing waves, but the physics is in |ψₙ|² = (2/L)sin²(nπx/L): the particle is most likely where the ribbon is tall and is never found at a node - n − 1 of them for state n, plus the two walls. Each |ψₙ|² has unit area, ∫|ψₙ|²dx = 1. Mix two states and the probability actually sloshes back and forth.",
 draw(B,i){
  B.T([0,2.2,0],'In the box, |ψ|² tells where it is',{b:1,sz:22});
  const x0=-4.6,L=3.8,bs=[.6,-.7,-2],col=[COL.red,COL.gold,COL.teal];
  B.X([x0,-.8,0],[.25,5,.4],{f:COL.gray,a:.5});B.X([x0+L,-.8,0],[.25,5,.4],{f:COL.gray,a:.5});
  [1,2,3].forEach(n=>{const b=bs[n-1],pts=[[x0,b,0],[x0+L,b,0]];for(let k=0;k<=40;k++){const x=x0+L-L*k/40;pts.push([x,b+1.05*pow(sin(n*PI*(x-x0)/L),2),0])}
   B.P(pts,{f:col[n-1],a:.35,nostroke:1});B.L([[x0,b,0],[x0+L,b,0]],{c:COL.ink,w:1.4});
   for(let k=1;k<n;k++)B.D([x0+L*k/n,b,0],.1,{f:COL.ink});
   B.T([x0-.2,b,0],'n='+n+', '+(n-1)+' nodes',{sz:13,a:'right',b:1,c:col[n-1]})});
  B.T([-2.7,-3.45,0],'ψₙ = √(2/L) sin(nπx/L)',{sz:14});
  const X0=1.4,L2=4.4,b2=-.9;
  B.T([3.6,1.6,0],'n = 1 and n = 2 together',{b:1,sz:15});B.T([3.6,1.0,0],'the probability sloshes',{sz:14,c:COL.gray});
  B.X([X0,-.3,0],[.25,2.2,.4],{f:COL.gray,a:.5});B.X([X0+L2,-.3,0],[.25,2.2,.4],{f:COL.gray,a:.5});
  B.L([[X0,b2,0],[X0+L2,b2,0]],{c:COL.ink,w:1.4});
  B.T([3.6,-1.9,0],'|ψₙ|² = (2/L) sin²(nπx/L)',{sz:14});
  B.T([3.6,-2.5,0],'∫|ψₙ|² dx = 1: it is somewhere',{sz:14,c:COL.gray});
  B.T([3.6,-3.1,0],'never found at a node',{sz:15,b:1,c:COL.red});
  B.dyn((t,b)=>{const ph=t*2.2,d=x=>{const s1=sin(PI*x/L2),s2=sin(2*PI*x/L2);return .5*(s1*s1+s2*s2+2*s1*s2*cos(ph))};
   const pts=[[X0,b2,0],[X0+L2,b2,0]];for(let k=0;k<=60;k++){const x=L2-L2*k/60;pts.push([X0+x,b2+1.5*d(x),0])}
   b.P(pts,{f:COL.teal,a:.35,nostroke:1});b.F(x=>[X0+x,b2+1.5*d(x),0],0,L2,{c:COL.teal,w:2,seg:90})});
 }},
{tp:5,t:'Particle in a box: E₁ ≈ 0.376 eV in a 1 nm box',
 d:"The energies follow from fitting whole half-wavelengths between the walls: L = nλ/2 gives p = h/λ = nh/2L, and E = p²/2m = n²h²/8mL². For an electron in a 1 nm box E₁ = h²/8mL² ≈ 0.376 eV, and E₂, E₃ sit at 4 and 9 times that. Since E ∝ 1/L², doubling the box divides every level by 4 - the numbers to quote in the exam.",
 draw(B,i){
  B.T([0,2.2,0],'Eₙ = n²h²/8mL²: smaller box, higher E',{b:1,sz:22});
  const chain=['ψ = 0 at both walls','L = nλ/2: whole half-waves','p = h/λ = nh/2L','E = p²/2m = n²h²/8mL²'];
  chain.forEach((s,k)=>{bx(B,[-3.7,.95-.75*k,0],[4.6,.6,.3],s,k===3?COL.red:COL.gold,{sz:15});if(k<3)B.A([-3.7,.62-.75*k,0],[-3.7,.42-.75*k,0],{c:COL.gray,w:2})});
  B.T([-3.7,-2.05,0],'E₁ > 0: a trapped particle',{sz:15,b:1});B.T([-3.7,-2.6,0],'can never be at rest',{sz:15,b:1});
  B.T([-3.7,-3.35,0],'1 nm box: E₁ 0.376, E₂ 1.50,',{sz:13,c:COL.gray});B.T([-3.7,-3.9,0],'E₃ 3.38 eV  (1 : 4 : 9)',{sz:13,c:COL.gray});
  const px=l=>1.4+1.9*l,py=e=>-2.6+2.4*e;
  B.A([1.4,-2.6,0],[5.8,-2.6,0],{c:COL.ink,w:1.6});B.A([1.4,-2.6,0],[1.4,1.5,0],{c:COL.ink,w:1.6});
  B.T([.9,-2.95,0],'L (nm)',{sz:13,c:COL.gray});B.T([1.9,1.75,0],'E₁ (eV)',{sz:13,c:COL.gray});
  B.F(l=>[px(l),py(.376/(l*l)),0],.45,2.3,{c:COL.red,w:2.6,seg:120});
  [[.5,'0.5'],[1,'1']].forEach(p=>{B.D([px(p[0]),py(.376/(p[0]*p[0])),0],.11,{f:COL.ink});B.T([px(p[0]),-2.95,0],p[1],{sz:13,c:COL.gray})});
  B.D([px(2),py(.094),0],.11,{f:COL.ink});
  B.L([[1.4,py(.376),0],[px(1),py(.376),0]],{c:COL.gray,w:1.2,d:[4,4]});
  B.T([3.5,-1.35,0],'1 nm: E₁ = 0.376 eV',{sz:14,b:1,c:COL.red});B.T([4.0,-.7,0],'2 nm: 0.094 eV (÷ 4)',{sz:14});
  B.T([3.6,-3.6,0],'double L ⇒ every level ÷ 4',{b:1,sz:15,c:COL.red});
  B.dyn((t,b)=>{const l=1.5+.5*sin(t*.7);b.D([px(l),py(.376/(l*l)),0],.16,{f:COL.gold});b.L([[1.4,py(.376/(l*l)),0],[px(l),py(.376/(l*l)),0]],{c:COL.gold,w:1.6})});
 }},
{tp:6,t:'Tunnelling: T ≈ e^(−2kL), thin barriers leak',
 d:"A particle with E < V₀ has zero chance classically, yet its wave function cannot stop abruptly at the barrier: it decays inside as e^(−kx) with k = √(2m(V₀−E))/ħ, and whatever amplitude survives at the far side comes out. The transmission probability is T ≈ e^(−2kL). For a 1 eV electron barrier each extra 0.23 nm cuts T by ten, so only thin barriers leak appreciably.",
 draw(B,i){
  B.T([0,2.2,0],'T ≈ e^(−2kL): only thin barriers leak',{b:1,sz:22});
  B.T([-3.2,1.5,0],'electron with V₀ − E = 1 eV:',{sz:14});B.T([-3.2,1.0,0],'k = √(2m(V₀−E))/ħ = 5.1 nm⁻¹',{sz:13,c:COL.gray});
  B.L([[-6.2,-2.2,0],[0,-2.2,0]],{c:COL.gray,w:1.2});
  B.X([-3.2,-.65,0],[1.5,2.9,.4],{f:COL.gold,a:.3});B.T([-3.2,.45,0],'V₀',{sz:16,b:1});
  B.L([[-6.2,-.4,.36],[0,-.4,.36]],{c:COL.red,w:1.4,d:[6,4]});B.T([.25,-.4,0],'E',{sz:16,c:COL.red,b:1});
  B.F(x=>[x,-.4+.45*(x<-3.95?cos(5*x):x<-2.45?exp(-2.3*(x+3.95)):.03*cos(5*x)),.36],-6.2,0,{c:COL.teal,w:2.4,seg:200});
  B.A([-3.95,-2.45,0],[-2.45,-2.45,0],{c:COL.ink,w:1.6});B.A([-2.45,-2.45,0],[-3.95,-2.45,0],{c:COL.ink,w:1.6});
  B.T([-3.2,-2.85,0],'L = barrier width',{sz:13});B.T([-3.2,-3.5,0],'ψ decays as e^(−kx) inside',{sz:13,c:COL.teal});
  const B0=-2.2,bs=[[.1,.36],[.3,.046],[.5,.006],[1,.000036]],lab=['0.36','0.05','0.006','4 × 10⁻⁵'];
  B.L([[1.3,B0,0],[6.1,B0,0]],{c:COL.ink,w:1.6});
  bs.forEach((b,k)=>{const x=1.95+k*1.1,h=2.4*(-Math.log10(b[1]))/4.45;B.X([x,B0+h/2,0],[.6,h,.5],{f:COL.red,a:.35});B.T([x,B0+h+.3,0],lab[k],{sz:13,b:1,c:COL.red});B.T([x,B0-.35,0],'L = '+b[0]+' nm',{sz:13,c:COL.gray})});
  B.T([3.7,1.5,0],'T = e^(−2kL), log scale',{b:1,sz:15});B.T([3.7,1.0,0],'each extra 0.23 nm ⇒ T ÷ 10',{sz:13,c:COL.gray});
  B.T([3.7,-3.4,0],'thin + light ⇒ strong tunnelling',{sz:14,b:1,c:COL.red});
  B.dyn((t,b)=>{const u=t%4;if(u<1.4)b.D([-6+2.05*u/1.4,-.4,.36],.15,{f:COL.ink});else if(u<2.4){const v=(u-1.4);b.D([-3.95+1.5*v,-.4,.36],.15*exp(-1.5*v),{f:COL.ink})}else if(u<3.4)b.D([-2.45+2.4*(u-2.4),-.4,.36],.04,{f:COL.ink})});
 }},
{tp:6,t:'Tunnelling at work: four applications',
 d:"Alpha decay: the α particle sits inside the nucleus below the Coulomb barrier and tunnels through it, so half-lives range from 10⁻³ to 10¹⁷ years. In a scanning tunnelling microscope electrons tunnel from a tip to the surface and the current's e^(−2kL) sensitivity maps single atoms. A tunnel diode's current falls as its voltage rises, and flash memory keeps bits as electrons tunnelled into a floating gate.",
 draw(B,i){
  B.T([0,2.2,0],'Tunnelling at work',{b:1,sz:22});
  B.T([-3.4,1.6,0],'α-decay',{b:1,sz:16,c:COL.gold});B.T([3.4,1.6,0],'STM: scanning tunnelling microscope',{b:1,sz:14,c:COL.gold});
  // (a) alpha decay: Coulomb barrier
  const hill=[[-5.3,.3],[-4.9,1.0],[-4.1,1.3],[-3.3,1.0],[-2.7,.55],[-2.1,.3]];
  B.P(hill.concat([[-2.1,.3],[-5.3,.3]]).map(p=>[p[0],p[1],0]),{f:COL.gold,a:.25,nostroke:1});
  B.L(hill.map(p=>[p[0],p[1],0]),{c:COL.gold,w:2.4});
  for(let k=0;k<6;k++){const a=k*2*PI/6;B.D([-5.7+.13*cos(a),.45+.13*sin(a),0],.1,{f:k<2?COL.red:COL.teal})}
  B.L([[-5.6,.45,0],[-1.9,.45,0]],{c:COL.red,w:1.2,d:[5,4]});B.T([-1.7,.45,0],'E',{sz:14,c:COL.red,b:1});
  B.T([-3.4,-.1,0],'the α tunnels through the',{sz:13});B.T([-3.4,-.65,0],'Coulomb barrier of the nucleus',{sz:13});
  // (b) STM
  B.F(x=>[x,.2+.08*cos(7*x),0],1.2,5.6,{c:COL.ink,w:2.2,seg:120});
  B.P([[3.0,1.25,0],[3.8,1.25,0],[3.4,.7,0]],{f:COL.gray,a:.4});
  B.A([3.4,.3,0],[3.4,.62,0],{c:COL.teal,w:2.4,d:[4,3]});
  B.T([3.4,-.1,0],'gap L: current I ∝ e^(−2kL)',{sz:13});B.T([3.4,-.65,0],'maps single atoms',{sz:13,c:COL.red,b:1});
  // (c) tunnel diode
  B.T([-3.4,-1.5,0],'Tunnel diode',{b:1,sz:16,c:COL.gold});B.T([3.4,-1.4,0],'Flash memory',{b:1,sz:16,c:COL.gold});
  B.A([-5.6,-3.5,0],[-3.9,-3.5,0],{c:COL.ink,w:1.4});B.A([-5.6,-3.5,0],[-5.6,-2.1,0],{c:COL.ink,w:1.4});
  B.T([-3.65,-3.5,0],'V',{sz:13,c:COL.gray});B.T([-5.75,-1.95,0],'I',{sz:13,c:COL.gray});
  const f=u=>u<.4?pow(u/.4,1.4):u<.75?1-.75*(u-.4)/.35:.25+3*pow(u-.75,2);
  const dpts=[[-4.56,-3.5,0]];for(let k=0;k<=20;k++){const u=.4+.35*k/20;dpts.push([-5.6+1.7*u,-3.5+1.3*f(u),0])}dpts.push([-4.33,-3.5,0]);
  B.P(dpts,{f:COL.red,a:.18,nostroke:1});
  B.F(u=>[-5.6+1.7*u,-3.5+1.3*f(u),0],0,1,{c:COL.teal,w:2.4,seg:80});
  B.T([-2.2,-2.35,0],'current falls while',{sz:13});B.T([-2.2,-2.95,0],'voltage rises: negative',{sz:13});B.T([-2.2,-3.55,0],'resistance → fast switching',{sz:13});
  // (d) flash memory
  B.X([3.4,-2.3,0],[2.6,.22,.4],{f:COL.teal,a:.35});B.T([3.4,-2.3,0],'control gate',{sz:13});
  B.X([3.4,-2.62,0],[2.6,.22,.4],{f:COL.gold,a:.4});B.T([3.4,-2.62,0],'floating gate',{sz:13});
  B.X([3.4,-2.82,0],[2.6,.1,.4],{f:COL.gray,a:.5});B.T([5.1,-2.82,0],'oxide',{sz:13,c:COL.gray});
  B.X([3.4,-3.2,0],[2.6,.45,.4],{f:COL.blue,a:.3});B.T([3.4,-3.2,0],'source · channel · drain',{sz:13});
  B.T([3.4,-1.75,0],'electrons tunnel up through the oxide',{sz:13,c:COL.red});
  B.T([3.4,-3.8,0],'and stay trapped for years: a stored bit',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{
   const u=t%4;b.D([-5.5+3.5*u/4,.45,0],.12,{f:COL.red});
   for(let j=0;j<3;j++){const v=(t*1.5+j/3)%1;b.D([3.4+.6*sin(t*1.2),.3+.35*v,0],.06,{f:COL.teal})}
   const w=(t%4)/4;b.D([-5.6+1.7*w,-3.5+1.3*f(w),0],.11,{f:COL.gold});
   for(let j=0;j<4;j++){const v=(t*.5+j/4)%1;b.D([2.6+j*.5,-2.67+.14*v,0],.07,{f:v>.9?COL.ink:COL.blue})}
  });
 }}
];
PACK['phy:4']=[
// ---------------- U5 Semiconductors and Nano-materials ----------------
{tp:0,t:'Metal, semiconductor, insulator: resistance',
 d:"The band picture explains the numbers: a metal conducts hugely (resistivity around 10⁻⁸ Ω·m), an insulator barely (above 10⁸ Ω·m), and a semiconductor sits in between and can be tuned. The exam trap is temperature: heating a metal lowers its conductivity because electrons are scattered more, while heating a semiconductor raises conductivity because more electron-hole pairs cross the gap.",
 draw(B,i){
  B.T([0,2.2,0],'Metal, semiconductor, insulator',{b:1,sz:22});
  B.A([-4.6,-3.4,0],[-4.6,1.3,0],{c:COL.ink,w:1.6});B.T([-3.7,-3.4,0],'ρ in Ω·m',{sz:12,c:COL.gray,a:'left'});
  B.X([-4.2,-2.9,0],[.8,.6,.3],{f:COL.blue,a:.5});B.T([-4.8,-2.9,0],'metal',{sz:14,b:1,a:'right'});B.T([-3.7,-2.9,0],'≈ 10⁻⁸',{sz:13,a:'left'});
  B.X([-4.2,-.8,0],[.8,2.2,.3],{f:COL.gold,a:.5});B.T([-4.8,-.8,0],'semiconductor',{sz:14,b:1,a:'right'});B.T([-3.7,-.8,0],'10⁻⁴ … 10⁴',{sz:13,a:'left'});
  B.X([-4.2,1.0,0],[.8,.6,.3],{f:COL.red,a:.5});B.T([-4.8,1.0,0],'insulator',{sz:14,b:1,a:'right'});B.T([-3.7,1.0,0],'> 10⁸',{sz:13,a:'left'});
  B.A([1,-2.6,0],[5.8,-2.6,0],{c:COL.ink,w:1.6});B.A([1,-2.6,0],[1,1.3,0],{c:COL.ink,w:1.6});
  B.T([5.6,-2.9,0],'T',{sz:13,c:COL.gray});B.T([.75,1.45,0],'ρ',{sz:14,c:COL.gray});
  B.L([[1.3,-2.1,0],[5.5,-.5,0]],{c:COL.blue,w:2.4});
  B.F(x=>[x,-2.6+3.3*exp(-.6*(x-1.3)),0],1.3,5.5,{c:COL.red,w:2.4,seg:80});
  B.T([3.4,1.55,0],'E_g: Si 1.1 eV, diamond 5.5 eV',{sz:13,b:1});
  B.T([3.2,1.0,0],'semiconductor: ρ falls',{sz:13,b:1,c:COL.red});B.T([4.7,-.25,0],'metal: ρ rises',{sz:13,b:1,c:COL.blue});
  B.T([3.5,-3.3,0],'heated metal: more scattering',{sz:13,c:COL.gray});
  B.T([3.5,-3.85,0],'heated semiconductor: more pairs',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%5)/5,x=1.3+4.2*u;b.D([x,-2.1+1.6*u,0],.12,{f:COL.blue});b.D([x,-2.6+3.3*exp(-.6*(x-1.3)),0],.12,{f:COL.red})});
 }},
{tp:1,t:'Intrinsic, n-type and p-type semiconductors',
 d:"A pure (intrinsic) semiconductor has equal numbers of electrons and holes, n = p = nᵢ, made by thermal pair generation. Add donor atoms with five valence electrons (P, As) and the extra electron needs almost no energy to escape: the crystal becomes n-type. Add acceptors with three (B, Ga) and a hole is ready in every bond: p-type. Doping sets which carrier is the majority, and n·p = nᵢ² still holds.",
 draw(B,i){
  B.T([0,2.2,0],'Intrinsic, n-type and p-type',{b:1,sz:22});
  const pr=n=>{const x=sin(n*12.9898+4.1414)*43758.5453;return x-Math.floor(x)},Y=-.3;
  const panel=(cx,dop)=>{
   B.L([[cx-.8,Y-.6,0],[cx+.8,Y-.6,0],[cx+.8,Y+.6,0],[cx-.8,Y+.6,0],[cx-.8,Y-.6,0]],{c:COL.gray,w:1.4});
   [[cx-.8,Y-.6],[cx+.8,Y-.6],[cx-.8,Y+.6]].forEach(p=>B.D([p[0],p[1],0],.16,{f:COL.teal}));
   B.D([cx+.8,Y+.6,0],.2,{f:dop==='n'?COL.red:dop==='p'?COL.blue:COL.teal});
   B.D([cx,Y-.6,0],.06,{f:COL.ink});if(dop!=='p')B.D([cx,Y+.6,0],.06,{f:COL.ink});B.D([cx-.8,Y,0],.06,{f:COL.ink});B.D([cx+.8,Y,0],.06,{f:COL.ink});
  };
  panel(-4.1);panel(0,'n');panel(4.1,'p');
  const lab=(cx,a,b,c)=>{B.T([cx,1.5,0],a,{sz:14,b:1});B.T([cx,-1.5,0],b,{sz:14,b:1,c:COL.red});B.T([cx,-2.1,0],c,{sz:13,c:COL.gray})};
  lab(-4.1,'intrinsic (pure Si)','n = p = nᵢ','electron–hole pairs made by heat');
  lab(0,'n-type: donor (P, As)','electron = majority carrier','its fifth electron escapes easily');
  lab(4.1,'p-type: acceptor (B, Ga)','hole = majority carrier','one bond short of an electron');
  B.T([0,-3.35,0],'doping: about 1 foreign atom per 10⁶–10⁸ Si atoms',{sz:13});
  B.T([0,-3.9,0],'n·p = nᵢ² (mass action law) holds for any doping',{sz:13,b:1,c:COL.gold});
  B.dyn((t,b)=>{const u=(t%4)/4,a=t*5;
   b.D([-4.1+.5*u,Y-.6+.5*u,0],.11,{f:COL.blue});b.C([-4.1,Y-.6,0],.1,{n:'z',c:COL.red,w:1.6});
   const r=u<.5?.4:.4+2.2*(u-.5);b.D([.8+cos(a)*r,Y+.6+sin(a)*r*.7,0],.11,{f:COL.blue});
   const k=Math.floor(t/1.5)%2,v=(t%1.5)/1.5,A=[.4,Y+.6],Bp=[.8,Y],H=k?Bp:A,S=k?A:Bp;   // hole sits at H; an electron hops from S into it
   b.C([H[0],H[1],0],.1,{n:'z',c:COL.red,w:1.6});b.D([lerp(S[0],H[0],v),lerp(S[1],H[1],v),0],.11,{f:COL.blue});
  });
 }},
{tp:2,t:'Drift current: J = qnμE',
 d:"Drift is the current an electric field produces: the field accelerates the carriers and collisions with the lattice limit them to an average drift speed v_d = μE, where μ is the mobility. The current density is J = qnμE for electrons and J = qpμE for holes; both add. Ohm's law follows, σ = qnμ. Electrons drift opposite to E and holes along it, yet both currents point the same way.",
 draw(B,i){
  B.T([0,2.2,0],'Drift current: J = qnμE',{b:1,sz:22});
  B.X([-2.2,-.2,0],[7,2,1.2],{f:COL.gold,a:.2});
  B.A([-5.2,1.35,0],[.8,1.35,0],{c:COL.red,w:2.4});B.T([1.2,1.35,0],'E',{sz:16,b:1,c:COL.red,a:'left'});
  B.T([-2.2,-1.95,0],'electrons drift opposite to E',{sz:13,c:COL.blue});B.T([-2.2,-2.55,0],'holes drift along E',{sz:13,c:COL.red});
  bx(B,[4.4,1.2,0],[3.4,.65,.3],'J = q n μ E',COL.gold,{sz:17});
  B.T([4.4,.5,0],'v_d = μE: drift speed',{sz:13});B.T([4.4,-.1,0],'μ = mobility, n = density',{sz:13});
  B.T([4.4,-.8,0],'both carriers add up:',{sz:13});B.T([4.4,-1.4,0],'J = q(nμₙ + pμₚ)E',{sz:14,b:1,c:COL.red});
  B.T([4.4,-2.1,0],'Ohm: σ = qnμ, J = σE',{sz:13,b:1});B.T([4.4,-2.8,0],'random motion + a slow drift',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const L=6.6;for(let j=0;j<7;j++){const x=1.1-((t*.6+j*.95)%L),y=-.9+((j*7)%5)*.4+.08*sin(t*6+j);b.D([x,y,.7],.09,{f:COL.blue})}
   for(let j=0;j<4;j++){const x=-5.5+((t*.4+j*1.6)%L),y=-.8+((j*3)%4)*.45+.08*cos(t*6+j);b.C([x,y,.7],.1,{n:'z',c:COL.red,w:1.6})}});
 }},
{tp:2,t:'Diffusion current: J = qD dn/dx',
 d:"Diffusion needs no field: carriers random-walk from where they are crowded to where they are sparse, and the resulting current density is J = qD dn/dx, proportional to the concentration gradient. D is the diffusion constant, and the Einstein relation links it to the mobility: D/μ = kT/q (about 26 mV at room temperature). In a p-n junction, diffusion and drift currents cancel at equilibrium.",
 draw(B,i){
  B.T([0,2.2,0],'Diffusion current: J = qD dn/dx',{b:1,sz:22});
  B.X([-2.2,-.4,0],[7,1.6,1.2],{f:COL.gold,a:.2});
  B.L([[-5.7,.4,0],[1.3,.4,0]],{c:COL.ink,w:1.2});
  B.F(x=>[x,.4+1.2*exp(-(x+5.7)/2),0],-5.7,1.3,{c:COL.red,w:2.4,seg:80});
  B.T([-3.2,1.25,0],'n(x): crowded → sparse',{sz:13,c:COL.red,b:1});
  B.T([-2.2,-1.95,0],'carriers spread from crowded',{sz:13});B.T([-2.2,-2.55,0],'to sparse regions, with no field',{sz:13});
  bx(B,[4.4,1.2,0],[3.4,.65,.3],'J = q D dn/dx',COL.gold,{sz:17});
  B.T([4.4,.5,0],'D = diffusion constant',{sz:13});B.T([4.4,-.1,0],'flow runs down the gradient',{sz:13});
  B.T([4.4,-.8,0],'Einstein relation:',{sz:13});B.T([4.4,-1.4,0],'D/μ = kT/q ≈ 26 mV',{sz:14,b:1,c:COL.red});
  B.T([4.4,-2.2,0],'in a junction at equilibrium:',{sz:13});B.T([4.4,-2.8,0],'J_drift + J_diff = 0',{sz:14,b:1});
  B.dyn((t,b)=>{const pr=n=>{const x=sin(n*12.9898+4.1414)*43758.5453;return x-Math.floor(x)},u=(t%5)/5;
   for(let j=0;j<12;j++){let x=-5.5+2.5*pr(j)*pr(j)+u*(1.5+2.5*pr(j+40))+.1*sin(t*7+j);if(x>1.1)x=1.1;b.D([x,-1+pr(j+20)*1.1+.06*cos(t*7+j),.7],.09,{f:COL.blue})}});
 }},
{tp:2,t:'Fermi level: the 50% occupancy energy',
 d:"The Fermi level E_F is the energy at which a state has exactly a 50% chance of being occupied: the Fermi-Dirac probability F(E) = 1/(1 + e^((E − E_F)/kT)) is ½ there, nearly 1 below it and nearly 0 above it. Its position is set by doping: near mid-gap in an intrinsic crystal, pushed up towards the conduction band by donors (n-type) and pulled down towards the valence band by acceptors (p-type).",
 draw(B,i){
  B.T([0,2.2,0],'Fermi level: 50% occupancy',{b:1,sz:22});
  const O=[-5.6,-3.2,0],fy=E=>O[1]+4.2/(1+exp((E+3)/.35));
  B.A([O[0],O[1],0],[-.4,O[1],0],{c:COL.ink,w:1.6});B.A([O[0],O[1],0],[O[0],1.1,0],{c:COL.ink,w:1.6});
  B.T([-.15,O[1],0],'E',{sz:14,c:COL.gray});B.T([O[0]-.15,1.1,0],'1',{sz:12,c:COL.gray,a:'right'});B.T([O[0]-.15,-1.1,0],'½',{sz:13,c:COL.gray,a:'right'});
  B.F(E=>[E,fy(E),0],-5.6,-.4,{c:COL.red,w:2.6,seg:100});
  B.L([[-3,O[1],0],[-3,1.1,0]],{c:COL.gray,w:1.2,d:[5,4]});B.L([[O[0],-1.1,0],[-3,-1.1,0]],{c:COL.gray,w:1.2,d:[5,4]});
  B.D([-3,-1.1,0],.12,{f:COL.gold});B.T([-3,O[1]-.38,0],'E_F',{sz:14,b:1,c:COL.gold});
  B.T([-3,1.3,0],'F(E) = 1/(1 + e^((E−E_F)/kT))',{sz:13,b:1});
  const bd=(x,ef,lab)=>{B.L([[x-.8,.9,0],[x+.8,.9,0]],{c:COL.gold,w:3});B.L([[x-.8,-.9,0],[x+.8,-.9,0]],{c:COL.blue,w:3});B.L([[x-.8,ef,0],[x+.8,ef,0]],{c:COL.red,w:2,d:[6,4]});B.T([x,-1.4,0],lab,{sz:13,b:1})};
  B.T([.5,.9,0],'CB',{sz:12,c:COL.gold,b:1,a:'right'});B.T([.5,-.9,0],'VB',{sz:12,c:COL.blue,b:1,a:'right'});
  bd(1.6,0,'intrinsic');bd(3.7,.55,'n-type');bd(5.8,-.55,'p-type');
  B.T([3.7,-2.3,0],'donors push E_F up (n-type)',{sz:13,b:1,c:COL.red});B.T([3.7,-2.9,0],'acceptors pull E_F down (p-type)',{sz:13,b:1,c:COL.blue});
  B.T([3.7,-3.5,0],'intrinsic: E_F near mid-gap',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const E=-3+2.2*sin(t*.6);b.L([[E,O[1],0],[E,fy(E),0]],{c:COL.gold,w:1.4,d:[3,3]});b.D([E,fy(E),0],.13,{f:COL.gold})});
 }},
{tp:3,t:'Photodiode: light becomes current',
 d:"A photodiode is a p-n junction run in reverse bias. Photons with hν > E_g falling on or near the junction create electron-hole pairs, and the strong field of the depletion region sweeps the electron to the n side and the hole to the p side before they can recombine. The result is a photocurrent proportional to the light intensity, with almost no external bias needed: the mirror image of an LED.",
 draw(B,i){
  B.T([0,2.2,0],'Photodiode: light becomes current',{b:1,sz:22});
  B.X([-4.4,-.2,0],[2.6,2,1.4],{f:COL.red,a:.25});B.X([.4,-.2,0],[2.6,2,1.4],{f:COL.teal,a:.25});B.X([-2,-.2,0],[1.6,2,1.4],{f:COL.gold,a:.45});
  B.T([-4.4,1.15,0],'p',{sz:18,b:1,c:COL.red});B.T([.4,1.15,0],'n',{sz:18,b:1,c:COL.teal});B.T([-2,1.5,0],'photons hν > E_g',{sz:13,b:1,c:COL.gold});
  B.T([-2,-1.8,0],'depletion region',{sz:13,b:1,c:COL.gold});
  B.L([[-4.4,-1.2,0],[-4.4,-2.7,0],[-2.7,-2.7,0]],{c:COL.ink,w:2});B.L([[-2.3,-2.7,0],[.4,-2.7,0],[.4,-1.2,0]],{c:COL.ink,w:2});
  B.L([[-2.7,-3.05,0],[-2.7,-2.35,0]],{c:COL.ink,w:2.2});B.L([[-2.3,-2.92,0],[-2.3,-2.48,0]],{c:COL.ink,w:3.4});
  B.T([-2.5,-3.4,0],'reverse bias',{sz:13,b:1});B.T([-.9,-2.45,0],'I',{sz:14,b:1,c:COL.red});
  B.A([-1.3,.6,.8],[-2.7,.6,.8],{c:COL.red,w:2.2});
  B.T([4.4,1.5,0],'reverse-biased p-n junction',{sz:13,b:1});B.T([4.4,.9,0],'photons make e⁻–hole pairs',{sz:13});B.T([4.4,.3,0],'the junction field sweeps',{sz:13});
  B.T([4.4,-.3,0],'them out: photocurrent',{sz:13});B.T([4.4,-.9,0],'I ∝ light intensity',{sz:14,b:1,c:COL.red});
  B.T([4.4,-1.7,0],'uses: light meters, remotes,',{sz:13,c:COL.gray});B.T([4.4,-2.3,0],'optical-fibre receivers',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{for(let j=0;j<3;j++){const u=(t*1.1+j/3)%1;b.D([-2.6+j*.5+.08*sin(t*9+j),1.9-2.4*u,1.6],.1,{f:COL.gold})}
   for(let j=0;j<3;j++){const u=(t*.8+j/3)%1,y=-.6+j*.4;b.D([-1.9+2*u,y,.8],.09,{f:COL.blue});b.C([-2.1-2*u,y,.8],.1,{n:'z',c:COL.red,w:1.6})}});
 }},
{tp:4,t:'n-p-n transistor: base current controls collector',
 d:"A bipolar junction transistor is two p-n junctions back to back. In an n-p-n transistor the emitter-base junction is forward biased, so electrons pour into the very thin base; almost all diffuse across before recombining and are collected by the reverse-biased collector-base junction. The collector current is nearly the emitter current (α = I_C/I_E ≈ 0.98), while a small base current controls a much larger collector current (β = I_C/I_B ≈ 100): amplification.",
 draw(B,i){
  B.T([0,2.2,0],'n-p-n transistor',{b:1,sz:22});
  B.X([-3.9,-.2,0],[3,2,1.4],{f:COL.teal,a:.3});B.X([-1.5,-.2,0],[1.2,2,1.4],{f:COL.red,a:.35});B.X([.9,-.2,0],[3,2,1.4],{f:COL.teal,a:.3});
  B.X([-2.35,-.2,0],[.2,2,1.4],{f:COL.gold,a:.5});B.X([-.65,-.2,0],[.2,2,1.4],{f:COL.gold,a:.5});
  B.T([-3.9,-1.85,0],'emitter (n)',{sz:14,b:1,c:COL.teal});B.T([-1.5,-1.85,0],'base (p): thin',{sz:14,b:1,c:COL.red});B.T([.9,-1.85,0],'collector (n)',{sz:14,b:1,c:COL.teal});
  B.L([[-5.4,-.2,0],[-6.1,-.2,0]],{c:COL.ink,w:2.2});B.L([[2.4,-.2,0],[3.1,-.2,0]],{c:COL.ink,w:2.2});B.L([[-1.5,.8,0],[-1.5,1.2,0]],{c:COL.ink,w:2.2});
  B.T([-5.8,.15,0],'E',{sz:15,b:1});B.T([2.8,.15,0],'C',{sz:15,b:1});B.T([-1.5,1.45,0],'B',{sz:15,b:1});
  B.T([-1.5,-2.6,0],'β = I_C / I_B ≈ 100',{sz:15,b:1,c:COL.red});B.T([-1.5,-3.2,0],'a small I_B controls a large I_C',{sz:13});B.T([-1.5,-3.8,0],'⇒ amplifier or electronic switch',{sz:13});
  B.T([4.6,1.5,0],'emitter–base: forward',{sz:13,b:1});B.T([4.6,.9,0],'collector–base: reverse',{sz:13,b:1});B.T([4.6,.3,0],'electrons cross the thin',{sz:13});B.T([4.6,-.3,0],'base; only a few recombine',{sz:13});
  B.T([4.6,-1.1,0],'I_C ≈ I_E,  I_B ≪ I_E',{sz:14,b:1,c:COL.red});B.T([4.6,-1.7,0],'α = I_C / I_E ≈ 0.98',{sz:13});
  B.dyn((t,b)=>{for(let j=0;j<8;j++){const x=-5.2+((t*1.2+j*.95)%7.5),y=-.9+((j*5)%5)*.4;if(j===3&&x>-2.3&&x<-.7)continue;b.D([x,y,.8],.09,{f:COL.blue})}
   for(let j=0;j<2;j++){const u=(t*.9+j/2)%1;b.C([-1.5+.5*sin(u*6),1.4-.6*u,.8],.08,{n:'z',c:COL.red,w:1.4})}});
 }},
{tp:5,t:'LED: recombination emits light',
 d:"An LED is a forward-biased p-n junction made from a direct-gap semiconductor. Electrons injected into the p side fall from the conduction band into holes in the valence band, releasing the band-gap energy as a photon: hν ≈ E_g, so λ (nm) ≈ 1240/E_g (eV). The colour is therefore decided by the material, not by the current: GaAs gives infrared, GaAsP red, InGaN blue.",
 draw(B,i){
  B.T([0,2.2,0],'LED: recombination emits light',{b:1,sz:22});
  B.L([[-6,.8,0],[.4,.8,0]],{c:COL.gold,w:3});B.L([[-6,-1.2,0],[.4,-1.2,0]],{c:COL.blue,w:3});
  B.T([-2.8,1.25,0],'conduction band',{sz:13,b:1,c:COL.gold});B.T([-2.8,-1.65,0],'valence band',{sz:13,b:1,c:COL.blue});
  B.A([-4.6,-1.2,0],[-4.6,.8,0],{c:COL.ink,w:1.6});B.A([-4.6,.8,0],[-4.6,-1.2,0],{c:COL.ink,w:1.6});B.T([-4.3,-.2,0],'E_g',{sz:15,b:1,a:'left'});
  for(let k=0;k<5;k++)B.D([-5.6+k*.9,.5,0],.09,{f:COL.blue});
  for(let k=0;k<5;k++)B.C([-5.2+k*.9,-.9,0],.1,{n:'z',c:COL.red,w:1.6});
  B.T([-2.8,-2.3,0],'forward bias injects electrons;',{sz:13});B.T([-2.8,-2.9,0],'they recombine with holes: hν = E_g',{sz:13,b:1,c:COL.red});
  bx(B,[4.1,1.2,0],[4.4,.65,.3],'hν = E_g  →  λ = 1240 / E_g (nm)',COL.gold,{sz:15});
  B.T([4.1,.5,0],'InGaN 2.7 eV → 460 nm blue',{sz:13});B.T([4.1,-.1,0],'GaAsP 1.9 eV → 650 nm red',{sz:13});B.T([4.1,-.7,0],'GaAs 1.42 eV → 873 nm infrared',{sz:13});
  B.T([4.1,-1.5,0],'colour = material choice',{sz:14,b:1,c:COL.red});B.T([4.1,-2.2,0],'LED works in forward bias:',{sz:13});B.T([4.1,-2.8,0],'the opposite of a photodiode',{sz:13});
  B.dyn((t,b)=>{const u=(t%2.5)/2.5,x=-3.4+.9*(Math.floor(t/2.5)%3)-.9;if(u<.5)b.D([x,.5-1.4*u,0],.12,{f:COL.blue});
   else{const v=(u-.5)*2;b.A([x,-.9+v*.6,0],[x+v*.5,-.9+v*1.1,0],{c:COL.gold,w:2.4})}});
 }},
{tp:6,t:'Hall effect: V_H = R_H I B / t',
 d:"Pass a current I along a conducting slab of thickness t and put a magnetic field B across it. The Lorentz force F = qvB pushes the moving carriers sideways until the charge piled on one edge produces a transverse field E_H = vB that balances it. The resulting Hall voltage is V_H = IB/(nqt) = R_H·I·B/t, with R_H = 1/(nq). Its sign gives the carrier type, its size gives the carrier density.",
 draw(B,i){
  B.T([0,2.2,0],'Hall effect: V_H = R_H I B / t',{b:1,sz:22});
  B.X([-2.6,-.2,0],[6,2.2,1.2],{f:COL.gold,a:.2});
  B.A([-5.9,1.35,0],[-3.4,1.35,0],{c:COL.ink,w:2.6});B.T([-6.2,1.35,0],'I',{sz:16,b:1,a:'right'});
  for(let k=0;k<3;k++)B.A([-4.4+k*1.6,.2,1.9],[-4.4+k*1.6,.2,.7],{c:COL.teal,w:2.4});
  B.T([-2.4,.9,2.1],'B (into the slab)',{sz:13,b:1,c:COL.teal});
  for(let k=0;k<5;k++){B.D([-5+k,.88,.7],.08,{f:COL.blue});B.C([-5+k,-1.28,.7],.08,{n:'z',c:COL.red,w:1.4})}
  B.A([1.1,-1,.8],[1.1,.6,.8],{c:COL.red,w:2.4});B.T([1.4,.8,.8],'V_H',{sz:15,b:1,c:COL.red,a:'left'});
  B.T([-2.6,-2.1,0],'electrons pile on the top edge',{sz:13});B.T([-2.6,-2.7,0],'so it goes negative: V_H < 0',{sz:13,b:1,c:COL.blue});
  B.T([4.3,1.5,0],'1  F = q v B (Lorentz force)',{sz:13});B.T([4.3,.9,0],'2  E_H = v B (force balance)',{sz:13});B.T([4.3,.3,0],'3  V_H = v B d',{sz:13});B.T([4.3,-.3,0],'4  I = n q v · (t d)',{sz:13});
  bx(B,[4.3,-1.0,0],[4.4,.65,.3],'V_H = IB/(nqt) = R_H I B/t',COL.gold,{sz:15});
  B.T([4.3,-1.8,0],'R_H = 1/(nq) → carrier density',{sz:13,b:1,c:COL.red});B.T([4.3,-2.4,0],'μ = σ R_H → mobility',{sz:13});B.T([4.3,-3.0,0],'t = thickness, d = width',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{for(let j=0;j<6;j++){const x=.2-((t*.9+j*1.1)%5.6),y0=-.9+((j*3)%4)*.35+.5*(.2-x)/5.6;b.D([x,Math.min(.8,y0),.7],.09,{f:COL.blue})}});
 }},
{tp:6,t:'Hall voltage sign tells the carrier type',
 d:"The sign of the Hall voltage identifies the carrier. Take current along +x and B into the slab: both electrons and holes are pushed towards the same (top) edge, but electrons make it negative while holes make it positive, so V_H has opposite signs for n-type and p-type material. Historically this is how conduction by holes was proved. In the exam, state the drift direction of each carrier and apply F = qv × B.",
 draw(B,i){
  B.T([0,2.2,0],'Hall sign: electrons or holes?',{b:1,sz:22});
  const bar=cx=>{B.X([cx,-.3,0],[4.4,1.6,.8],{f:COL.gold,a:.2});B.A([cx-2.5,1.15,0],[cx-.9,1.15,0],{c:COL.ink,w:2.4});B.T([cx+.3,1.15,0],'I →,  B into slab',{sz:13,b:1});
   for(let k=0;k<2;k++)B.A([cx-1+2*k,.3,1.5],[cx-1+2*k,.3,.5],{c:COL.teal,w:2.2})};
  bar(-3.4);bar(3.4);
  for(let k=0;k<4;k++){const x=-4.9+k;B.T([x,.55,0],'−',{sz:16,b:1,c:COL.blue});B.T([x,-1.15,0],'+',{sz:16,b:1,c:COL.red});const x2=1.9+k;B.T([x2,.55,0],'+',{sz:16,b:1,c:COL.red});B.T([x2,-1.15,0],'−',{sz:16,b:1,c:COL.blue})}
  B.T([-3.4,-1.7,0],'n-type: electrons',{sz:14,b:1,c:COL.blue});B.T([3.4,-1.7,0],'p-type: holes',{sz:14,b:1,c:COL.red});
  B.T([-3.4,-2.3,0],'top edge −  ⇒  V_H < 0',{sz:14,b:1});B.T([3.4,-2.3,0],'top edge +  ⇒  V_H > 0',{sz:14,b:1});
  B.T([0,-3.4,0],'both carriers are pushed to the same edge',{sz:13});B.T([0,-3.95,0],'but carry opposite charge: opposite sign',{sz:13,b:1,c:COL.gold});
  B.dyn((t,b)=>{for(let j=0;j<5;j++){const x=-1.2-((t*.9+j*1.1)%4),y0=-1+((j*3)%3)*.3+.3*(x+5.6)/4;b.D([x,Math.min(.4,y0),.5],.09,{f:COL.blue})}
   for(let j=0;j<5;j++){const x=1.2+((t*.7+j*1.1)%4),y0=-1+((j*3)%3)*.3+.3*(5.6-x)/4;b.C([x,Math.min(.4,y0),.5],.1,{n:'z',c:COL.red,w:1.6})}});
 }},
{tp:7,t:'Solar cell: I–V curve and fill factor',
 d:"Drawn with the current negative, a solar cell's I–V curve lies in the fourth quadrant: it delivers power instead of consuming it. The intercepts are the short-circuit current I_sc (at V = 0, proportional to light intensity) and the open-circuit voltage V_oc (at I = 0, about 0.6 V for silicon). The maximum power point sits on the knee; the fill factor FF = V_mp·I_mp/(V_oc·I_sc) measures how square the curve is, and efficiency = P_max/P_in.",
 draw(B,i){
  B.T([0,2.2,0],'Solar cell: I–V curve and fill factor',{b:1,sz:22});
  const O=[-1.4,1,0],f=u=>1-pow(u,8),px=u=>O[0]+6.2*u,py=u=>O[1]-4.4*f(u);
  B.A([O[0],O[1],0],[5.8,O[1],0],{c:COL.ink,w:1.6});B.A([O[0],O[1]-4.4,0],[O[0],O[1]+.6,0],{c:COL.ink,w:1.6});
  B.T([5.8,O[1]+.35,0],'V',{sz:14,c:COL.gray});B.T([O[0]-.3,O[1]+.5,0],'I',{sz:14,c:COL.gray});
  B.F(u=>[px(u),py(u),0],0,1,{c:COL.teal,w:2.6,seg:100});
  B.T([O[0]+.3,py(0)-.35,0],'I_sc',{sz:14,b:1,a:'left'});B.T([px(1),O[1]+.35,0],'V_oc',{sz:14,b:1});
  const um=.763,xm=px(um),ym=py(um);
  B.P([[O[0],O[1],0],[xm,O[1],0],[xm,ym,0],[O[0],ym,0]],{f:COL.gold,a:.25,nostroke:1});
  B.L([[O[0],ym,0],[xm,ym,0]],{c:COL.gray,w:1.2,d:[4,4]});B.L([[xm,O[1]-4.4,0],[xm,ym,0]],{c:COL.gray,w:1.2,d:[4,4]});
  B.D([xm,ym,0],.14,{f:COL.gold});B.T([xm,ym-.45,0],'MPP',{sz:14,b:1,c:COL.gold});
  B.T([O[0]+.25,ym+.3,0],'I_mp',{sz:12,a:'left',c:COL.gray});B.T([xm,O[1]-4.75,0],'V_mp',{sz:12,c:COL.gray});
  B.T([-4.3,1.25,0],'FF = V_mp I_mp / (V_oc I_sc)',{sz:14,b:1,c:COL.red});
  B.T([-4.3,.6,0],'e.g. I_sc 3 A, V_oc 0.6 V',{sz:13});B.T([-4.3,0,0],'MPP 0.5 V × 2.7 A = 1.35 W',{sz:13});B.T([-4.3,-.6,0],'FF = 1.35 / 1.8 = 0.75',{sz:14,b:1});
  B.T([-4.3,-1.3,0],'I_sc ∝ light intensity',{sz:13});B.T([-4.3,-1.9,0],'V_oc ≈ 0.6 V (Si): set by E_g',{sz:13});B.T([-4.3,-2.5,0],'no battery: the cell is the source',{sz:13});
  B.T([-4.3,-3.1,0],'η = P_max / P_in, sun ≈ 1000 W/m²',{sz:13});B.T([-4.3,-3.6,0],'fourth quadrant: power is delivered',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%6)/6;b.D([px(u),py(u),0],.13,{f:COL.ink})});
 }},
{tp:8,t:'The nanoscale: 1 to 100 nm',
 d:"Nanoscience works between 1 and 100 nm - from a few atoms across up to a virus. At this scale a large fraction of a particle's atoms sit on its surface, and electrons are confined to a space comparable with their wavelength, so size itself becomes a knob that tunes optical, electrical and chemical properties. Seeing and moving things here needs special tools: electron microscopes, scanning tunnelling and atomic force microscopes.",
 draw(B,i){
  B.T([0,2.2,0],'The nanoscale: 1 to 100 nm',{b:1,sz:22});
  const L=['0.1 nm','1 nm','10 nm','100 nm','1 μm','10 μm','100 μm','1 mm'];
  B.L([[-6,-.5,0],[6,-.5,0]],{c:COL.ink,w:2});
  L.forEach((s,k)=>{const x=-6+12*k/7;B.L([[x,-.62,0],[x,-.38,0]],{c:COL.ink,w:1.4});B.T([x,-.95,0],s,{sz:12,c:COL.gray})});
  B.P([[-4.29,-.8,0],[-.86,-.8,0],[-.86,-.2,0],[-4.29,-.2,0]],{f:COL.gold,a:.35,nostroke:1});
  B.T([-2.6,-.5,0],'nanoscale 1–100 nm',{sz:13,b:1});
  const up=(x,y,s)=>{B.L([[x,-.5,0],[x,y-.3,0]],{c:COL.gray,w:1});B.T([x,y,0],s,{sz:13,b:1})},dn=(x,y,s)=>{B.L([[x,-.5,0],[x,y+.3,0]],{c:COL.gray,w:1});B.T([x,y,0],s,{sz:13,b:1})};
  up(-6,1.0,'atom 0.1 nm');up(-3.0,1.45,'quantum dot 5 nm');up(.86,1.0,'bacterium 1 μm');up(4.7,1.45,'hair width 80 μm');
  dn(-3.75,-1.6,'DNA 2 nm');dn(-.86,-2.1,'virus 100 nm');dn(2.3,-1.6,'red blood cell 7 μm');
  B.T([0,-3.0,0],'1 nm = 10⁻⁹ m: a few atoms wide',{sz:13});B.T([0,-3.6,0],'size itself tunes the properties',{sz:14,b:1,c:COL.red});
  B.dyn((t,b)=>{b.C([-2.6+1.5*sin(t*.5),-.5,0],.5,{n:'z',c:COL.gold,w:2.4})});
 }},
{tp:9,t:'Nanomaterials: all surface (surface-to-volume ratio)',
 d:"Cut a cube into smaller cubes and the total volume stays the same while the surface area grows: a 1 cm cube turned into 1 nm cubes has 10⁷ times more surface. That is why a 3 nm particle has about half its atoms on the surface and a 10 nm one only about 17%: surface atoms have fewer bonds, so nanomaterials melt at lower temperatures and make better catalysts than the bulk.",
 draw(B,i){
  B.T([0,2.2,0],'Nanomaterials: all surface',{b:1,sz:22});
  B.X([-5,-.2,0],[1.6,1.6,1.6],{f:COL.teal,a:.3});B.T([-5,-1.45,0],'1 cm cube',{sz:14,b:1});
  B.A([-3.9,-.2,0],[-3.1,-.2,0],{c:COL.ink,w:2.2});
  B.X([-2.1,-.2,0],[1.6,1.6,1.6],{f:COL.red,a:.2});
  [-.53,.53].forEach(d=>{B.L([[-2.1+d,-1,.8],[-2.1+d,.6,.8]],{c:COL.red,w:1.2});B.L([[-2.9,-.2+d,.8],[-1.3,-.2+d,.8]],{c:COL.red,w:1.2});B.L([[-2.1+d,.6,-.8],[-2.1+d,.6,.8]],{c:COL.red,w:1.2});B.L([[-2.9,.6,d*.75],[-1.3,.6,d*.75]],{c:COL.red,w:1.2})});
  B.T([-2.1,-1.45,0],'1 nm cubes: 10⁷ × surface',{sz:13,b:1,c:COL.red});
  B.T([-3.5,-2.3,0],'surface / volume ∝ 1 / size',{sz:14,b:1});B.T([-3.5,-2.9,0],'surface atoms have fewer bonds:',{sz:13});B.T([-3.5,-3.5,0],'lower melting point, better catalysts',{sz:13});
  B.A([1.2,-3.2,0],[5.8,-3.2,0],{c:COL.ink,w:1.6});B.A([1.2,-3.2,0],[1.2,1.3,0],{c:COL.ink,w:1.6});
  B.T([3.2,-3.6,0],'diameter (nm)',{sz:12,c:COL.gray});B.T([2.4,1.5,0],'atoms on the surface (%)',{sz:12,c:COL.gray});
  B.F(d=>[1.2+4.4*d/10,-3.2+3.8*(1-pow(1-.6/d,3)),0],.7,10,{c:COL.red,w:2.6,seg:100});
  [[3,.49],[10,.17]].forEach(p=>{B.D([1.2+4.4*p[0]/10,-3.2+3.8*p[1],0],.11,{f:COL.ink});B.T([1.2+4.4*p[0]/10,-3.9,0],''+p[0],{sz:12,c:COL.gray})});
  B.T([3.3,-.5,0],'3 nm: about half the atoms',{sz:13,b:1,c:COL.red});B.T([4.3,-1.2,0],'10 nm: only ≈ 17%',{sz:13});
  B.dyn((t,b)=>{b.X([-2.1,-.2,0],[1.6,1.6,1.6],{f:COL.red,a:.15+.15*sin(t*2.5)})});
 }},
{tp:9,t:'Quantum confinement: smaller dot, bluer light',
 d:"Squeeze an electron into a box of side L and its lowest energy rises as 1/L² - the particle-in-a-box result. In a semiconductor nanocrystal that raises the conduction band and lowers the valence band, so the effective band gap grows as the dot shrinks and both absorption and emission shift to shorter wavelengths: the same material glows blue when small and red when large. Gold nanoparticles turn ruby-red for a related (plasmon) reason.",
 draw(B,i){
  B.T([0,2.2,0],'Smaller dot: wider gap, bluer light',{b:1,sz:22});
  const ds=[[-5,.28,COL.blue,'2 nm','blue 477 nm'],[-3.2,.42,COL.green,'3 nm','green 528 nm'],[-1.3,.6,COL.red,'6 nm','red 636 nm']];
  ds.forEach(d=>{B.D([d[0],-.2,0],d[1],{f:d[2]});B.T([d[0],-1.4,0],d[3],{sz:14,b:1});B.T([d[0],1.2,0],d[4],{sz:13,b:1,c:d[2]})});
  B.T([-3.2,-2.2,0],'E₁ = h²/8mL²: smaller L ⇒ higher level',{sz:13});
  B.T([-3.2,-2.8,0],'⇒ effective E_g grows ⇒ blue shift',{sz:13,b:1,c:COL.red});
  B.T([4.3,1.6,0],'CdSe dots (e.g.): E_g widens',{sz:13,b:1});
  const bd=(y,g,lab)=>{B.L([[3.1,y+g,0],[5.7,y+g,0]],{c:COL.gold,w:3});B.L([[3.1,y-g,0],[5.7,y-g,0]],{c:COL.blue,w:3});B.A([4.4,y-g,0],[4.4,y+g,0],{c:COL.ink,w:1.4});B.A([4.4,y+g,0],[4.4,y-g,0],{c:COL.ink,w:1.4});B.T([2.9,y,0],lab,{sz:13,b:1,a:'right'})};
  bd(.9,.6,'2 nm: 2.6 eV');bd(-.3,.5,'3 nm: 2.35 eV');bd(-1.5,.42,'6 nm: 1.95 eV');
  B.T([4.4,-2.4,0],'photon energy = E_g: hc/λ',{sz:13});B.T([4.4,-3.0,0],'absorption edge shifts too',{sz:13,c:COL.gray});B.T([4.4,-3.6,0],'LE-12: size → absorption colour',{sz:13,c:COL.gray});
  B.dyn((t,b)=>{ds.forEach((d,k)=>{b.C([d[0],-.2,0],d[1]*1.9,{n:'z',f:d[2],a:.3+.25*sin(t*2.4+k*2),w:1})})});
 }},
{tp:10,t:'Classification: 0D quantum dots, 1D nanowires',
 d:"Nanostructures are classified by how many directions the electrons are free to move in. A quantum dot confines the electron in all three directions (0D): it has discrete, atom-like energy levels, which is why its colour depends on its size. A nanowire or nanotube confines it in two directions only (1D): electrons travel freely along the axis. Count the free directions to name the dimension.",
 draw(B,i){
  B.T([0,2.2,0],'0D quantum dots, 1D nanowires',{b:1,sz:22});
  B.C([-3.8,-.3,0],.9,{n:'z',c:COL.teal,w:2.6});B.C([-3.8,-.3,0],.9,{n:'y',c:COL.teal,w:1.4});
  B.C([-3.8,-.3,0],.55,{n:'z',c:COL.red,w:1.2,d:[4,4]});B.C([-3.8,-.3,0],.25,{n:'z',c:COL.red,w:1.2,d:[4,4]});
  [[-3.8,1.0],[-3.8,-1.6],[-4.9,-.3],[-2.7,-.3]].forEach(p=>B.D([p[0],p[1],0],.07,{f:COL.gray}));
  B.T([-3.8,1.4,0],'0D quantum dot',{sz:15,b:1,c:COL.teal});
  B.T([-3.8,-2.3,0],'confined in x, y and z',{sz:13});B.T([-3.8,-2.9,0],'discrete, atom-like levels',{sz:13,b:1,c:COL.red});
  B.X([2.4,-.3,0],[6,.5,.5],{f:COL.red,a:.35});
  B.T([2.4,.9,0],'1D nanowire / nanotube',{sz:15,b:1,c:COL.red});
  B.T([2.4,-2.3,0],'confined in y and z only',{sz:13});B.T([2.4,-2.9,0],'free to move along the axis x',{sz:13,b:1,c:COL.red});
  B.T([-3.8,-3.5,0],'the dimension = number of free directions',{sz:14,b:1,c:COL.gold});
  B.dyn((t,b)=>{for(let k=0;k<3;k++){const r=.15+.55*((t*.6+k/3)%1);b.C([-3.8,-.3,0],r,{n:'z',c:COL.red,w:1.6})}b.F(x=>[x+.3,-.3+.12*sin(4*x-4*t),.35],-.5,5.3,{c:COL.teal,w:2.2,seg:80})});
 }},
{tp:10,t:'Classification: 2D thin films, 3D bulk',
 d:"Confine electrons in only one direction and you have a 2D nanostructure: a thin film, a quantum well or a sheet of graphene, where carriers roam freely in the plane and occupy subbands. With no confinement at all the material is ordinary 3D bulk with continuous bands. So the full classification is 0D dots, 1D wires, 2D films and 3D bulk - the number counts the directions in which the electron is free.",
 draw(B,i){
  B.T([0,2.2,0],'2D thin films, 3D bulk',{b:1,sz:22});
  B.T([0,1.55,0],'dimension = number of free directions',{sz:14,b:1,c:COL.gold});
  B.X([-3.7,-.2,0],[4,.3,2.6],{f:COL.gold,a:.35});
  B.T([-3.7,-1.6,0],'2D thin film, graphene, quantum well',{sz:13,b:1,c:COL.gold});
  B.T([-3.7,-2.3,0],'confined in y only',{sz:13});B.T([-3.7,-2.9,0],'free in the x–z plane: subbands',{sz:13,b:1,c:COL.red});
  B.X([3.6,-.2,0],[2.6,2.6,2.6],{f:COL.gray,a:.2});
  B.T([3.6,-2.4,0],'3D bulk: no confinement',{sz:13,b:1,c:COL.gray});B.T([3.6,-2.95,0],'free in x, y, z: continuous bands',{sz:13,b:1,c:COL.red});
  B.T([-2.4,-3.9,0],'0D → 1D → 2D → 3D: more freedom, more bulk-like',{sz:14,b:1});
  B.dyn((t,b)=>{for(let j=0;j<6;j++){const a=t*.9+j;b.D([-3.7+1.7*sin(a*1.3),-.2+.05*sin(t*8+j),1.1*cos(a*1.7)],.09,{f:COL.red})}
   for(let j=0;j<6;j++){const a=t*.9+j*2;b.D([3.6+.9*sin(a*1.3),-.2+.9*sin(a*1.1),.9*cos(a*1.7)],.09,{f:COL.blue})}});
 }}
];
PACK['phy:5']=[
// ---------------- U6 Engineering Physics Lab ----------------
{tp:0,t:'Diffraction grating: λ = d sinθ on a spectrometer',
 d:"Set the grating normal to the collimator, then swing the telescope to the first-order image on each side and read both angles: the diffracted beam turns through 2θ = θ(left) − θ(right). With the grating element d (e.g. 15000 lines per inch gives d = 2.54 cm/15000 = 1.69 μm), λ = d sinθ. For sodium light θ ≈ 20.4° and λ ≈ 589 nm. Use a narrow slit and a telescope focused for parallel rays.",
 draw(B,i){
  B.T([0,2.2,0],'Diffraction grating: λ = d sinθ',{b:1,sz:22});
  const C=[-3.6,-1,0],th=.356,R=2.6,E=s=>[C[0]+R*cos(th),C[1],s*R*sin(th)];
  B.C([-3.6,-1.3,0],2.3,{n:'y',c:COL.gray,w:2});B.C([-3.6,-1.3,0],.45,{n:'y',c:COL.gray,w:1.4});
  B.X([-5.4,-1,0],[1.8,.45,.45],{f:COL.teal,a:.4});B.X([-6.3,-1,0],[.1,.7,.7],{f:COL.ink,a:.5});
  B.X([-3.6,-.5,0],[.12,1.4,.9],{f:COL.gold,a:.55});
  B.A([-4.4,-1,0],[-3.75,-1,0],{c:COL.gold,w:2.4});
  B.L([C,[-1,0,0].map((v,k)=>k?v+C[k]:C[k])],{c:COL.gray,w:1.2,d:[5,4]});
  [1,-1].forEach(s=>{B.L([C,E(s)],{c:COL.teal,w:1.4,d:[6,4]});B.F(a=>[C[0]+1.3*cos(a),C[1],s*1.3*sin(a)],0,th,{c:COL.red,w:1.6,seg:30});B.T([C[0]+1.55*cos(th/2),C[1]+.25,s*1.55*sin(th/2)],'θ',{sz:14,b:1,c:COL.red})});
  B.T([-5.4,-.4,0],'collimator',{sz:13,b:1,c:COL.teal});B.T([-3.6,.55,0],'grating, normal to the beam',{sz:12,b:1,c:COL.gold});
  B.T([-.9,-.4,.9],'telescope',{sz:13,b:1,c:COL.teal});B.T([-1.6,-1.7,0],'straight through',{sz:12,c:COL.gray});
  B.T([-5.9,-2.0,0],'slit + sodium source',{sz:12,c:COL.gray});
  bx(B,[3.9,1.3,0],[3.4,.65,.3],'d sinθ = n λ',COL.gold,{sz:17});
  B.T([3.9,.6,0],'15000 lines per inch:',{sz:13});B.T([3.9,0,0],'d = 2.54 cm / 15000',{sz:13});B.T([3.9,-.6,0],'= 1.69 μm',{sz:13,b:1});
  B.T([3.9,-1.3,0],'first order: θ = 20.4°',{sz:13});B.T([3.9,-1.9,0],'λ = 1.69 μm × sin 20.4°',{sz:13});B.T([3.9,-2.5,0],'= 589 nm (sodium yellow)',{sz:13,b:1,c:COL.red});
  B.T([3.9,-3.2,0],'2θ = θ(left) − θ(right)',{sz:13,b:1});B.T([3.9,-3.8,0],'narrow slit, level table, focus ∞',{sz:12,c:COL.gray});
  B.dyn((t,b)=>{const a=th*sin(t*.7),e=[C[0]+R*cos(a),C[1],R*sin(a)];b.L([C,e],{c:COL.teal,w:7});b.X(e,[.7,.5,.5],{f:COL.teal,a:.6});b.L([e,[e[0]+.5*cos(a),e[1],e[2]+.5*sin(a)]],{c:COL.teal,w:4})});
 }},
{tp:1,t:'Newton’s rings: D² plotted against ring number',
 d:"Focus the travelling microscope on the rings and move the cross-wire to the left and right edges of several dark rings, reading the microscope scale each time. Ring diameter Dₙ satisfies Dₙ² = 4nλR, so a graph of Dₙ² against n is a straight line through the origin whose slope is 4λR. Using the difference D₂₀² − D₁₀² removes the problem of the unclear centre: λ = (D₂₀² − D₁₀²)/(4·10·R).",
 draw(B,i){
  B.T([0,2.2,0],'Newton’s rings: D² against ring number',{b:1,sz:22});
  const cx=-4.3,cy=-.4;
  [.28,.55,.82,1.1,1.38,1.66].forEach((r,k)=>B.C([cx,cy,0],r,{n:'z',c:k%2?COL.teal:COL.ink,w:k%2?1.2:2}));
  B.D([cx,cy,0],.16,{f:COL.ink});
  B.L([[cx-2.1,cy,0],[cx+2.1,cy,0]],{c:COL.gray,w:1,d:[3,4]});B.L([[cx,cy-1.9,0],[cx,cy+1.9,0]],{c:COL.gray,w:1,d:[3,4]});
  B.T([cx+2.3,.9,0],'rings seen from above',{sz:12,c:COL.gray,a:'left'});B.T([cx+.3,-2.5,0],'dark centre (touch point)',{sz:12,c:COL.gray});
  B.T([cx,-3.1,0],'e.g. R = 1 m, λ = 589 nm:',{sz:13});B.T([cx,-3.7,0],'D₁₀ = 4.9 mm, D₂₀ = 6.9 mm',{sz:13,b:1});
  B.A([.6,-2.4,0],[5.8,-2.4,0],{c:COL.ink,w:1.6});B.A([.6,-2.4,0],[.6,1.3,0],{c:COL.ink,w:1.6});
  B.T([5.6,-2.75,0],'n',{sz:13,c:COL.gray});B.T([.9,1.55,0],'Dₙ²',{sz:13,c:COL.gray});
  B.L([[.6,-2.4,0],[5.4,.6,0]],{c:COL.red,w:2.4});
  [1,2,3,4,5].forEach(k=>B.D([.6+k*.96,-2.4+k*.6,0],.1,{f:COL.teal}));
  B.T([4.4,.9,0],'slope = 4λR',{sz:14,b:1,c:COL.red});B.T([3.2,1.55,0],'Dₙ² = 4 n λ R  (dark rings)',{sz:13,b:1});
  B.T([3.2,-3.2,0],'λ = (D₂₀² − D₁₀²) / (4 · 10 · R)',{sz:13});B.T([3.2,-3.8,0],'cross-wire on each ring edge',{sz:12,c:COL.gray});
  B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4,r=[1.1,1.1,1.66,1.66][k],s=[-1,1,-1,1][k];b.L([[cx+s*r,cy-1.2,0],[cx+s*r,cy+1.2,0]],{c:COL.gold,w:2.4});b.D([cx+s*r,cy,0],.1,{f:COL.gold})});
 }},
{tp:2,t:'Resolving power of a telescope',
 d:"A telescope separates two point sources only if their images, each a diffraction disc of radius about 1.22λ/D, do not overlap too much. The smallest resolvable angle is θ_min = 1.22λ/D, where D is the diameter of the objective, and the resolving power is RP = D/(1.22λ). In the experiment two pinholes a distance d apart, viewed from a distance x, are just resolved when d/x equals θ_min.",
 draw(B,i){
  B.T([0,2.2,0],'Resolving power of a telescope',{b:1,sz:22});
  B.X([-2.2,-.2,0],[.15,1.8,1.8],{f:COL.teal,a:.5});B.X([-1.2,-.2,0],[1.4,1.5,1.5],{f:COL.gray,a:.25});B.X([-.2,-.2,0],[.5,.8,.8],{f:COL.gray,a:.5});
  B.T([-2.2,1.0,0],'objective, diameter D',{sz:12,b:1,c:COL.teal});B.T([-.3,.95,0],'eyepiece',{sz:12,c:COL.gray});
  B.D([-5.8,.25,0],.12,{f:COL.gold});B.D([-5.8,-.65,0],.12,{f:COL.gold});
  B.L([[-5.8,.25,0],[-2.2,-.2,0]],{c:COL.gold,w:1.4});B.L([[-5.8,-.65,0],[-2.2,-.2,0]],{c:COL.gold,w:1.4});
  B.T([-5.8,.7,0],'two pinholes',{sz:13,b:1,c:COL.gold});B.A([-5.1,-1.3,0],[-5.1,.9,0],{c:COL.gray,w:1.4});B.T([-4.7,.9,0],'d',{sz:13,c:COL.gray,a:'left'});
  B.L([[-5.8,-1.6,0],[-2.2,-1.6,0]],{c:COL.gray,w:1.2,d:[5,4]});B.A([-5.8,-1.6,0],[-2.2,-1.6,0],{c:COL.gray,w:1.2});B.T([-4,-1.3,0],'x',{sz:13,c:COL.gray});
  B.T([-4.2,-2.5,0],'just resolved when θ = d / x',{sz:13,b:1});
  const sp=[[1.5,1.9,'resolved'],[3.4,1.0,'just resolved'],[5.3,.5,'unresolved']];
  sp.forEach(p=>{B.C([p[0]-p[1]/2,.2,0],.45,{n:'z',f:COL.teal,a:.5});B.C([p[0]+p[1]/2,.2,0],.45,{n:'z',f:COL.red,a:.5});B.T([p[0],-.55,0],p[2],{sz:13,b:1})});
  B.T([3.4,-1.5,0],'θ_min = 1.22 λ / D',{sz:15,b:1,c:COL.red});B.T([3.4,-2.1,0],'RP = D / (1.22 λ)',{sz:14,b:1});
  B.T([3.4,-2.8,0],'e.g. D = 5 cm, λ = 550 nm',{sz:13});B.T([3.4,-3.4,0],'RP ≈ 74 000',{sz:13,b:1,c:COL.red});B.T([3.4,-3.95,0],'bigger objective ⇒ finer detail',{sz:12,c:COL.gray});
  B.dyn((t,b)=>{const y=-.65+.35*(.5+.5*sin(t*.8));b.D([-5.8,y,0],.12,{f:COL.red});b.L([[-5.8,y,0],[-2.2,-.2,0]],{c:COL.red,w:1.2,d:[4,3]})});
 }},
{tp:3,t:'Polarimeter: specific rotation of sugar',
 d:"Plane-polarised sodium light passes through a tube of sugar solution and its plane of vibration is rotated through an angle θ. Find θ by turning the analyser until both halves of the half-shade field match again, once with water in the tube and once with the solution. The specific rotation is S = θ/(l·c), with l the tube length in decimetres and c the concentration in g/cm³; for cane sugar at 20 °C S is about +66.5°.",
 draw(B,i){
  B.T([0,2.2,0],'Polarimeter: specific rotation',{b:1,sz:22});
  B.X([-5.6,-.2,0],[.6,.8,.8],{f:COL.gold,a:.4});B.X([-4.4,-.2,0],[.12,1.2,1.2],{f:COL.teal,a:.5});B.X([-4.0,-.2,0],[.08,1.0,1.0],{f:COL.gold,a:.5});
  B.X([-2.2,-.2,0],[3.4,.9,.9],{f:COL.blue,a:.25});B.X([.2,-.2,0],[.12,1.2,1.2],{f:COL.red,a:.5});B.X([1.2,-.2,0],[.8,.7,.7],{f:COL.gray,a:.4});
  B.L([[-5.2,-.2,0],[-4.5,-.2,0]],{c:COL.gold,w:2.4});B.L([[-.5,-.2,0],[.1,-.2,0]],{c:COL.gold,w:2.4});B.L([[.3,-.2,0],[.8,-.2,0]],{c:COL.gold,w:2.4});
  const lab=[[-5.6,'Na lamp'],[-4.4,'polariser'],[-2.2,'sugar solution tube'],[.2,'analyser'],[1.3,'eye']];
  lab.forEach(p=>B.T([p[0],-.95,0],p[1],{sz:12,c:COL.gray}));
  B.T([-3.3,.9,0],'half-shade plate',{sz:11,c:COL.gold,b:1});
  B.A([-4.4,.5,0],[-4.4,1.4,0],{c:COL.teal,w:2.4});B.T([-4.9,1.0,0],'plane of',{sz:11,c:COL.teal,a:'right'});B.T([-4.9,.75,0],'vibration',{sz:11,c:COL.teal,a:'right'});
  B.A([-.4,.5,0],[-1.3,1.2,0],{c:COL.red,w:2.4});B.T([-1.1,1.5,0],'rotated by θ',{sz:12,b:1,c:COL.red});
  B.F(a=>[-4.4+.8*cos(a),.9+.5*sin(a),0],-.3,.95,{c:COL.gray,w:1.2,seg:20});
  bx(B,[4.3,1.3,0],[3.4,.65,.3],'S = θ / (l · c)',COL.gold,{sz:17});
  B.T([4.3,.6,0],'θ = rotation in degrees',{sz:13});B.T([4.3,0,0],'l = tube length (dm)',{sz:13});B.T([4.3,-.6,0],'c = concentration (g/cm³)',{sz:13});
  B.T([4.3,-1.3,0],'cane sugar: S = +66.5°',{sz:13,b:1});B.T([4.3,-1.9,0],'e.g. 20 cm tube, 0.2 g/cm³:',{sz:13});B.T([4.3,-2.5,0],'θ = 66.5 × 2 × 0.2 = 26.6°',{sz:13,b:1,c:COL.red});
  B.T([4.3,-3.2,0],'turn the analyser until both halves',{sz:12,c:COL.gray});B.T([4.3,-3.75,0],'of the field look equally bright',{sz:12,c:COL.gray});
  B.dyn((t,b)=>{const a=.47*(.5+.5*sin(t*.9));b.A([.2-.5*sin(a),-.2+.5*cos(a),0],[.2+.5*sin(a),-.2-.5*cos(a),0],{c:COL.red,w:2.8})});
 }},
{tp:4,t:'Numerical aperture of an optical fibre',
 d:"Light enters a fibre only if it falls inside the acceptance cone of half-angle θₐ, set by the core index n₁ and the cladding index n₂: sinθₐ = NA = √(n₁² − n₂²). Outside the cone the ray is not totally internally reflected at the core-cladding boundary and leaks away. In the virtual lab the cone is found from the diverging output spot; for n₁ = 1.50 and n₂ = 1.47, NA ≈ 0.30 and θₐ ≈ 17.4°.",
 draw(B,i){
  B.T([0,2.2,0],'Numerical aperture of an optical fibre',{b:1,sz:22});
  B.X([-1.8,-.3,0],[7,.8,.8],{f:COL.gray,a:.2});B.X([-1.8,-.3,0],[7,.3,.3],{f:COL.blue,a:.6});
  B.D([-6.2,-.3,0],.14,{f:COL.gold});B.L([[-6.2,-.3,0],[-5.3,-.3,0]],{c:COL.gold,w:2});
  B.L([[-6.2,-.3,0],[-5.3,.02,0]],{c:COL.gold,w:1.4,d:[5,4]});B.L([[-6.2,-.3,0],[-5.3,-.62,0]],{c:COL.gold,w:1.4,d:[5,4]});
  B.L([[-6.2,-.3,0],[-5.3,.5,0],[-4.6,.9,0]],{c:COL.red,w:1.6,d:[5,4]});
  B.L([[-5.3,.02,0],[-4.2,-.44,0],[-3.1,-.16,0],[-2.0,-.44,0],[-.9,-.16,0],[.2,-.44,0],[1.3,-.16,0],[1.7,-.3,0]],{c:COL.gold,w:2.2});
  B.T([-5.6,.7,0],'θₐ',{sz:15,b:1,c:COL.red});B.T([-6.0,-1.0,0],'laser + pinhole',{sz:12,c:COL.gray});
  B.T([-2.4,.5,0],'core  n₁ = 1.50',{sz:12,b:1,c:COL.blue});B.T([-2.4,-1.35,0],'cladding  n₂ = 1.47',{sz:12,c:COL.gray});B.T([-3.3,1.1,0],'outside the cone: lost',{sz:12,b:1,c:COL.red,a:'left'});
  bx(B,[4.3,1.3,0],[3.8,.65,.3],'NA = √(n₁² − n₂²) = n₁ sin θₐ',COL.gold,{sz:15});
  B.T([4.3,.6,0],'n₁ = 1.50, n₂ = 1.47:',{sz:13});B.T([4.3,0,0],'NA = √(2.25 − 2.16)',{sz:13});B.T([4.3,-.6,0],'= 0.30',{sz:14,b:1,c:COL.red});
  B.T([4.3,-1.3,0],'θₐ = sin⁻¹(0.30) = 17.4°',{sz:13,b:1});B.T([4.3,-2.0,0],'rays inside the cone are guided',{sz:12});B.T([4.3,-2.6,0],'by total internal reflection',{sz:12});
  B.T([4.3,-3.3,0],'larger NA ⇒ more light collected',{sz:12,c:COL.gray});B.T([4.3,-3.85,0],'but more signal spreading',{sz:12,c:COL.gray});
  B.dyn((t,b)=>{const P=[[-5.3,.02,0],[-4.2,-.44,0],[-3.1,-.16,0],[-2.0,-.44,0],[-.9,-.16,0],[.2,-.44,0],[1.3,-.16,0],[1.7,-.3,0]];const u=(t%3)/3*(P.length-1),k=Math.min(P.length-2,Math.floor(u));b.D(v3.lerp(P[k],P[k+1],u-k),.1,{f:COL.gold});
   const v=(t%1.5)/1.5;if(v<.5)b.D(v3.lerp(P[0],P[1],v*2),.08,{f:COL.red})});
 }},
{tp:5,t:'Dielectric constant of a slab',
 d:"Measure the capacitance of a parallel-plate capacitor with air between the plates (C₀) and again with the dielectric slab filling the gap (C). The dielectric constant, also called the relative permittivity, is κ = C/C₀ = ε_r: the slab polarises and reduces the field, so more charge is stored for the same voltage. From C = κε₀A/d the slab's κ follows directly, e.g. 225 pF/50 pF = 4.5.",
 draw(B,i){
  B.T([0,2.2,0],'Dielectric constant: κ = C / C₀',{b:1,sz:22});
  B.X([-4.6,0,0],[.1,2.2,1.6],{f:COL.teal,a:.5});B.X([-2.6,0,0],[.1,2.2,1.6],{f:COL.teal,a:.5});
  B.X([-1.2,0,0],[1.6,1.9,1.3],{f:COL.red,a:.3});
  B.L([[-4.6,-1.1,0],[-4.6,-2.0,0],[-4.4,-2.4,0]],{c:COL.ink,w:2});B.L([[-2.6,-1.1,0],[-2.6,-2.0,0],[-2.8,-2.4,0]],{c:COL.ink,w:2});
  B.X([-3.6,-2.5,0],[1.6,.9,.8],{f:COL.blue,a:.35});B.T([-3.6,-2.5,0],'LCR meter',{sz:12,b:1,c:COL.blue});B.T([-3.6,-3.2,0],'reads C₀, then C',{sz:12,c:COL.gray});
  B.T([-5.2,1.45,0],'plates',{sz:12,b:1,c:COL.teal,a:'right'});B.T([-1.2,1.3,0],'dielectric slab',{sz:12,b:1,c:COL.red});
  bx(B,[3.5,1.3,0],[3.6,.65,.3],'κ = C / C₀ = ε_r',COL.gold,{sz:17});
  B.T([3.5,.6,0],'C = κ ε₀ A / d',{sz:14,b:1});B.T([3.5,0,0],'slab in the gap ⇒ C rises by κ',{sz:13});
  B.T([3.5,-.7,0],'e.g. C₀ = 50 pF, C = 225 pF',{sz:13});B.T([3.5,-1.3,0],'κ = 225 / 50 = 4.5',{sz:14,b:1,c:COL.red});
  B.T([3.5,-2.0,0],'air 1 · glass 4–7 · water ≈ 80',{sz:13});B.T([3.5,-2.7,0],'slab must fill the gap fully',{sz:12,c:COL.gray});B.T([3.5,-3.3,0],'keep the leads short and dry',{sz:12,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%5)/5,x=u<.4?-1.2-2.4*(u/.4):u<.8?-3.6:-3.6+2.4*((u-.8)/.2);b.X([x,0,0],[1.7,1.9,1.3],{f:COL.red,a:.45})});
 }},
{tp:6,t:'Planck’s constant from the photoelectric effect',
 d:"Light of known frequency ν falls on the cathode of a photocell and electrons are ejected with a maximum kinetic energy hν − φ. Make the anode negative and increase the stopping potential V₀ until the current just reaches zero: then eV₀ = hν − φ. Repeat for several colours; the graph of V₀ against ν is a straight line of slope h/e, which gives Planck's constant.",
 draw(B,i){
  B.T([0,2.2,0],'Planck’s constant: eV₀ = hν − φ',{b:1,sz:22});
  const cx=-3.6,cy=-.4;
  B.C([cx,cy,0],1.4,{n:'z',c:COL.gray,w:2});
  B.F(a=>[cx-.5+.9*cos(a),cy+.9*sin(a),0],-1.1,1.1,{c:COL.gold,w:4,seg:40});
  B.L([[cx+.8,cy-.5,0],[cx+.8,cy+.5,0]],{c:COL.teal,w:4});
  B.A([-6,-1.9,0],[-4.9,-1.0,0],{c:COL.gold,w:2.2});B.A([-6.1,-1.3,0],[-5.0,-.5,0],{c:COL.gold,w:2.2});
  B.L([[cx-.9,cy-.9,0],[-4.6,-2.2,0],[-3.3,-2.2,0]],{c:COL.ink,w:1.8});B.L([[cx+.8,cy+.5,0],[-2.6,1.0,0],[-1.6,1.0,0],[-1.6,-2.9,0],[-2.3,-2.9,0]],{c:COL.ink,w:1.8});
  B.L([[-3.3,-2.45,0],[-3.3,-1.95,0]],{c:COL.ink,w:2});B.L([[-2.3,-2.35,0],[-2.3,-2.05,0]],{c:COL.ink,w:3.2});B.L([[-2.9,-2.2,0],[-2.7,-2.2,0]],{c:COL.ink,w:1.8});
  B.T([-4.9,1.35,0],'cathode (coated)',{sz:12,b:1,c:COL.gold});B.T([-2.3,1.35,0],'anode ring',{sz:12,b:1,c:COL.teal});B.T([-2.8,-3.3,0],'stopping voltage −V₀',{sz:12,b:1});
  B.T([-6.0,-2.5,0],'light of frequency ν',{sz:12,b:1,c:COL.gold});
  bx(B,[3.7,1.3,0],[3.4,.65,.3],'eV₀ = hν − φ',COL.gold,{sz:17});
  B.T([3.7,.6,0],'V₀ against ν: straight line',{sz:13});B.T([3.7,0,0],'slope = h / e',{sz:14,b:1,c:COL.red});B.T([3.7,-.6,0],'intercept on ν axis: ν₀ = φ/h',{sz:13});
  B.T([3.7,-1.3,0],'h = 6.63 × 10⁻³⁴ J s',{sz:13});B.T([3.7,-2.0,0],'e.g. φ = 1.9 eV, 405 nm light:',{sz:13});B.T([3.7,-2.6,0],'V₀ = 3.06 − 1.9 = 1.16 V',{sz:13,b:1,c:COL.red});
  B.T([3.7,-3.3,0],'below ν₀ no electrons at all',{sz:13});B.T([3.7,-3.9,0],'I ∝ intensity, V₀ depends on ν',{sz:13,b:1});
  B.dyn((t,b)=>{for(let j=0;j<3;j++){const u=(t*1.2+j/3)%1;b.D(v3.lerp([-6,-1.9,0],[-4.9,-1.0,0],u),.09,{f:COL.gold})}
   for(let j=0;j<3;j++){const u=(t*.8+j/3)%1;b.D([-4.4+.75*sin(PI*u),-.6+j*.4,0],.09,{f:COL.blue})}});
 }},
{tp:7,t:'Stern–Gerlach experiment (virtual lab)',
 d:"A beam of silver atoms from a hot oven is collimated by a slit and sent through an inhomogeneous magnetic field, then caught on a plate. Each atom carries a magnetic moment, so in a field that varies across the beam it feels a force that depends on the moment's orientation. Classically the orientations are random and should give a continuous smear; instead two separate spots appear: the angular momentum (spin) takes only two directions. This is space quantisation.",
 draw(B,i){
  B.T([0,2.2,0],'Stern–Gerlach: space quantisation',{b:1,sz:22});
  const y0=-.3;
  B.X([-5.8,y0,0],[1.0,1.0,1.0],{f:COL.red,a:.4});B.X([-4.9,y0+.4,0],[.1,.5,.5],{f:COL.ink,a:.5});B.X([-4.9,y0-.4,0],[.1,.5,.5],{f:COL.ink,a:.5});
  B.L([[-4.4,y0,0],[2.6,y0,0]],{c:COL.gray,w:1.2,d:[5,4]});
  B.P([[-3.0,.75,-.6],[-1.0,.75,-.6],[-2.0,.05,-.6]],{f:COL.red,a:.4});B.P([[-3.0,.75,.6],[-1.0,.75,.6],[-2.0,.05,.6]],{f:COL.red,a:.4});
  B.L([[-3.0,.75,-.6],[-3.0,.75,.6]],{c:COL.ink,w:1.6});B.L([[-1.0,.75,-.6],[-1.0,.75,.6]],{c:COL.ink,w:1.6});B.L([[-2.0,.05,-.6],[-2.0,.05,.6]],{c:COL.ink,w:1.6});
  B.X([-2.0,y0-1.0,0],[2.0,.3,1.2],{f:COL.blue,a:.4});
  B.X([2.6,y0,0],[.15,2.6,1.4],{f:COL.gold,a:.5});B.D([2.6,y0+.7,.2],.14,{f:COL.ink});B.D([2.6,y0-.7,.2],.14,{f:COL.ink});
  B.T([-5.8,.6,0],'oven: Ag atoms',{sz:12,b:1,c:COL.red});B.T([-4.9,.5,0],'slit',{sz:11,c:COL.gray});B.T([-2.0,1.1,0],'N (knife edge)',{sz:12,b:1,c:COL.red});B.T([-2.0,-2.0,0],'S (flat pole)',{sz:12,b:1,c:COL.blue});
  B.T([3.0,1.3,0],'plate',{sz:12,b:1,c:COL.gold});B.T([2.6,-2.5,0],'two spots: spin up, spin down',{sz:12,b:1});
  bx(B,[5.0,1.3,0],[2.6,.65,.3],'F = μ · dB/dz',COL.gold,{sz:15});
  B.T([5.0,.6,0],'atoms carry a',{sz:12});B.T([5.0,.1,0],'magnetic moment μ',{sz:12});B.T([5.0,-.5,0],'uniform B: no force',{sz:12});B.T([5.0,-1.0,0],'non-uniform B: deflects',{sz:12});
  B.T([5.0,-1.7,0],'classical: a smear',{sz:12,c:COL.gray});B.T([5.0,-2.3,0],'observed: two spots',{sz:12,b:1,c:COL.red});B.T([5.0,-2.9,0],'⇒ μ has only two',{sz:12,b:1,c:COL.red});B.T([5.0,-3.4,0],'allowed directions',{sz:12,b:1,c:COL.red});
  B.dyn((t,b)=>{for(let j=0;j<6;j++){const x=-4.3+((t*1.1+j*.75)%7.3),s=j%2?1:-1,d=x<-3?0:x<-1?.7*s*(x+3)/2:.7*s;b.D([x,y0+d,.1],.09,{f:COL.ink})}});
 }},
{tp:8,t:'p-n junction I–V characteristic: circuit and curve',
 d:"Connect the diode in forward bias through a potentiometer and a milliammeter, with a voltmeter across it, and record I as V is increased in small steps; the current stays tiny until about 0.7 V for silicon and then rises steeply. Reverse the battery for the reverse characteristic: only a microampere of leakage until breakdown. Plot I against V and read off the knee voltage and the static resistance V/I at a chosen point.",
 draw(B,i){
  B.T([0,2.2,0],'p-n junction I–V characteristic',{b:1,sz:22});
  const path=[[-5.6,-1.5,0],[-5.6,.3,0],[-4.7,.3,0],[-2.9,.3,0],[-1.6,.3,0],[-1.1,.3,0],[-.2,.3,0],[-.2,-1.5,0],[-5.6,-1.5,0]];
  B.L(path,{c:COL.ink,w:1.8});zig(B,-4.7,-2.9,.3,0,6,.22,{c:COL.ink,w:1.8});
  B.L([[-5.6,-1.25,0],[-5.6,-.75,0]],{c:COL.ink,w:2.2});B.L([[-5.6,-1.15,0],[-5.6,-.85,0]],{c:COL.ink,w:1.2});B.L([[-5.2,-1.0,0],[-5.2,-1.25,0]],{c:COL.ink,w:1.2});
  B.C([-2.3,.3,0],.4,{n:'z',c:COL.blue,w:2});B.T([-2.3,.3,0],'mA',{sz:12,b:1,c:COL.blue});
  B.P([[-1.1,.08,0],[-1.1,.52,0],[-.62,.3,0]],{f:COL.teal,a:.6});B.L([[-.62,.05,0],[-.62,.55,0]],{c:COL.teal,w:2.6});
  B.L([[-1.1,.52,0],[-1.1,1.4,0],[-.35,1.4,0],[-.35,.55,0]],{c:COL.red,w:1.4});B.C([-.72,1.4,0],.35,{n:'z',c:COL.red,w:2});B.T([-.72,1.4,0],'V',{sz:12,b:1,c:COL.red});
  B.T([-5.9,-1.8,0],'battery',{sz:12,c:COL.gray});B.T([-3.8,.95,0],'potentiometer',{sz:12,c:COL.gray});B.T([-.85,-.3,0],'diode',{sz:12,b:1,c:COL.teal});B.T([-2.5,-1.2,0],'forward bias',{sz:12,c:COL.gray});
  const ox=2.6,oy=-1,fx=v=>ox+v,fy=I=>oy+I;
  B.A([ox-1.4,oy,0],[ox+3.2,oy,0],{c:COL.ink,w:1.6});B.A([ox,oy-1.3,0],[ox,oy+2.4,0],{c:COL.ink,w:1.6});
  B.T([ox+3.1,oy-.35,0],'V',{sz:13,c:COL.gray});B.T([ox-.3,oy+2.4,0],'I',{sz:13,c:COL.gray});
  B.L([[ox-1.2,oy-.08,0],[ox,oy-.08,0]],{c:COL.teal,w:2.4});B.L([[ox-1.2,oy-.08,0],[ox-1.2,oy-1.25,0]],{c:COL.teal,w:2.4});
  B.F(v=>[fx(v),fy(2.2*pow(Math.max(0,(v-.95)/1.25),4)),0],0,2.2,{c:COL.teal,w:2.6,seg:80});
  B.T([ox-.95,oy-1.55,0],'breakdown',{sz:11,c:COL.gray});B.T([ox+1.25,oy-1.55,0],'reverse: leakage only',{sz:11,c:COL.gray});
  B.T([ox+1.55,oy+.45,0],'knee ≈ 0.7 V (Si)',{sz:12,b:1,c:COL.red});
  B.T([4.0,-3.2,0],'static R = V/I, dynamic r = ΔV/ΔI',{sz:12,b:1});B.T([4.0,-3.8,0],'steps of 0.05 V near the knee',{sz:12,c:COL.gray});
  B.T([-3.0,-2.3,0],'reverse: battery swapped, microammeter',{sz:12});B.T([-3.0,-2.9,0],'current tiny until breakdown',{sz:12});B.T([-3.0,-3.5,0],'never exceed the diode’s maximum current',{sz:12,c:COL.gray});
  B.dyn((t,b)=>{const u=(t%4)/4*(path.length-1),k=Math.min(path.length-2,Math.floor(u));b.D(v3.lerp(path[k],path[k+1],u-k),.1,{f:COL.gold});
   const v=(t%3)/3*2.2;b.D([fx(v),fy(2.2*pow(Math.max(0,(v-.95)/1.25),4)),0],.11,{f:COL.red})});
 }},
{tp:9,t:'Hall effect experiment: the setup',
 d:"The Hall probe, a thin semiconductor slab, sits in the gap of an electromagnet. Drive a constant current I through the slab along its length and measure the voltage across its width with a microvoltmeter; that is V_H. With I fixed, V_H is proportional to B, and with B fixed it is proportional to I. The slope gives R_H = V_H·t/(I·B), hence the carrier density n = 1/(R_H·q), and the sign of V_H gives the carrier type.",
 draw(B,i){
  B.T([0,2.2,0],'Hall effect experiment: the setup',{b:1,sz:22});
  B.X([-1.5,-.5,-1.5],[2.4,2.2,.6],{f:COL.red,a:.3});B.X([-1.5,-.5,1.5],[2.4,2.2,.6],{f:COL.blue,a:.3});
  B.X([-1.5,.8,0],[2.4,.4,3.6],{f:COL.gray,a:.25});
  B.X([-1.5,-.5,0],[1.6,.3,1.0],{f:COL.gold,a:.7});
  B.L([[-2.3,-.5,0],[-2.9,-.5,0],[-2.9,-2.0,0],[-2.1,-2.0,0]],{c:COL.ink,w:1.8});B.L([[-.7,-.5,0],[-.1,-.5,0],[-.1,-2.0,0],[-.9,-2.0,0]],{c:COL.ink,w:1.8});
  B.X([-1.5,-2.3,0],[1.6,.7,.8],{f:COL.blue,a:.35});B.T([-1.5,-2.3,0],'constant current I',{sz:11,b:1,c:COL.blue});
  B.L([[-2.0,-.35,0],[-2.0,.3,0],[1.5,.3,0],[1.5,-.4,0]],{c:COL.red,w:1.4});B.L([[-2.0,-.65,0],[-2.0,-1.4,0],[2.7,-1.4,0],[2.7,-1.0,0]],{c:COL.red,w:1.4});
  B.X([2.1,-.7,0],[1.6,.8,.8],{f:COL.teal,a:.4});B.T([2.1,-.7,0],'μV meter',{sz:11,b:1,c:COL.teal});B.T([2.1,-1.7,0],'V_H',{sz:13,b:1,c:COL.red});
  B.T([-.2,.75,-1.5],'N',{sz:16,b:1,c:COL.red});B.T([-.2,.75,1.5],'S',{sz:16,b:1,c:COL.blue});
  B.T([-1.5,-1.3,0],'Hall probe (thin slab)',{sz:11,b:1,c:COL.gold});
  const st=['1  fix I, vary B: V_H ∝ B','2  fix B, vary I: V_H ∝ I','3  slope → R_H = V_H t /(I B)','4  carrier density n = 1/(R_H q)','5  sign of V_H → carrier type','6  mobility μ = σ R_H'];
  st.forEach((s,k)=>B.T([4.8,1.5-.65*k,0],s,{sz:12,b:k===3||k===4,c:k===3||k===4?COL.red:COL.ink}));
  B.T([4.8,-2.7,0],'zero the offset with B = 0 first',{sz:11,c:COL.gray});B.T([4.8,-3.2,0],'keep the sample current small',{sz:11,c:COL.gray});B.T([4.8,-3.7,0],'thin probe ⇒ larger V_H',{sz:11,c:COL.gray});
  B.dyn((t,b)=>{for(let j=0;j<5;j++){const x=-.7-((t*.8+j*.8)%1.6),y=-.55+.12*Math.min(1,(x+.7)/1.6);b.D([x,y,.55],.07,{f:COL.blue})}});
 }},
{tp:10,t:'Energy band gap by the four-probe method',
 d:"Four equally spaced probes press on the semiconductor sample. Pass a current I through the outer probes and measure the voltage V between the inner ones with a high-resistance meter, so no current flows through the voltage contacts and contact resistance does not spoil the reading. The resistivity follows from ρ = 2πS·V/I (S the probe spacing). Because ρ ∝ e^(E_g/2kT), a plot of ln ρ against 1/T is a straight line of slope E_g/2k.",
 draw(B,i){
  B.T([0,2.2,0],'Energy band gap: four-probe method',{b:1,sz:22});
  B.Y([-3.2,-1.0,0],1.7,.2,{f:COL.gray});
  B.X([-3.2,-.4,0],[5.0,2.4,3.4],{f:COL.red,a:.08});
  const px=[-4.4,-3.6,-2.8,-2.0];px.forEach((x,k)=>{B.Y([x,-.8,0],.06,1.6,{f:COL.ink});B.T([x,1.05,0],''+(k+1),{sz:13,b:1})});
  B.L([[-4.4,-.8,0],[-4.6,-2.1,0],[-4.3,-2.1,0]],{c:COL.ink,w:1.6});B.L([[-2.0,-.8,0],[-1.8,-2.1,0],[-3.1,-2.1,0]],{c:COL.ink,w:1.6});
  B.X([-3.7,-2.4,0],[1.6,.7,.8],{f:COL.blue,a:.35});B.T([-3.7,-2.4,0],'constant I',{sz:11,b:1,c:COL.blue});
  B.L([[-3.6,-.8,0],[-3.9,-1.6,0],[-1.4,-1.6,0],[-1.2,-1.9,0]],{c:COL.teal,w:1.4});B.L([[-2.8,-.8,0],[-3.0,-1.3,0],[-.9,-1.3,0],[-.6,-1.9,0]],{c:COL.teal,w:1.4});
  B.X([-.9,-2.3,0],[1.6,.7,.8],{f:COL.teal,a:.4});B.T([-.9,-2.3,0],'mV meter',{sz:11,b:1,c:COL.teal});
  B.T([-5.7,-.3,0],'oven',{sz:12,b:1,c:COL.red,a:'right'});B.T([-5.7,-.85,0],'wafer on a heater',{sz:11,c:COL.gray,a:'right'});B.T([-.4,.5,0],'probe spacing S',{sz:12,c:COL.gray,a:'left'});
  bx(B,[3.6,1.3,0],[3.8,.65,.3],'ρ = 2π S · V / I',COL.gold,{sz:16});
  B.T([3.6,.6,0],'outer probes carry I, inner',{sz:12});B.T([3.6,.1,0],'probes read V: no contact',{sz:12});B.T([3.6,-.4,0],'resistance in the result',{sz:12});
  B.T([3.6,-1.1,0],'heat 40 → 150 °C, log ρ vs 1/T',{sz:12});B.T([3.6,-1.7,0],'ρ ∝ e^(E_g / 2kT): slope = E_g / 2k',{sz:12,b:1,c:COL.red});
  B.T([3.6,-2.4,0],'e.g. slope 4000 K ⇒ E_g ≈ 0.69 eV',{sz:12,b:1});B.T([3.6,-3.1,0],'thin sample: ρ = 4.5 t · V / I',{sz:11,c:COL.gray});B.T([3.6,-3.6,0],'sharp probes, gentle pressure',{sz:11,c:COL.gray});
  B.dyn((t,b)=>{for(let j=0;j<6;j++){const u=(t*.5+j/6)%1,x=-4.4+2.4*u,z=(j%3-1)*.7*sin(PI*u);b.D([x,-.7,z],.08,{f:COL.blue})}});
 }},
{tp:11,t:'Nanoparticle size changes light absorption',
 d:"Grow semiconductor nanoparticles (e.g. CdSe) and take the absorption spectrum at each stage. Small particles absorb at shorter wavelengths: quantum confinement raises the effective band gap, so the absorption peak sits in the blue. As the particles grow the peak shifts towards the red. Following the peak with a colorimeter or spectrophotometer therefore measures the particle size, the same effect that makes quantum dots of different sizes glow in different colours.",
 draw(B,i){
  B.T([0,2.2,0],'Nanoparticle size changes absorption',{b:1,sz:22});
  const cs=[[-5.4,COL.blue,'2 nm','peak 450 nm'],[-4.0,COL.green,'4 nm','peak 520 nm'],[-2.6,COL.red,'6 nm','peak 600 nm']];
  cs.forEach(c=>{B.X([c[0],-.8,0],[1.0,1.8,.6],{f:c[1],a:.35});B.T([c[0],-2.0,0],c[2],{sz:13,b:1});B.T([c[0],-2.55,0],c[3],{sz:12,c:c[1],b:1})});
  B.T([-4.0,1.05,0],'same material, growing particles',{sz:12,b:1});B.T([-4.0,.6,0],'(colours mark the absorbed light)',{sz:11,c:COL.gray});
  B.T([-4.0,-3.3,0],'smaller ⇒ wider E_g ⇒ blue peak',{sz:12});B.T([-4.0,-3.9,0],'larger particles ⇒ peak shifts to red',{sz:12,b:1,c:COL.red});
  const ox=.4,oy=-3.2,px=l=>ox+(l-350)/300*5.0,py=a=>oy+3.8*a;
  B.A([ox,oy,0],[5.8,oy,0],{c:COL.ink,w:1.6});B.A([ox,oy,0],[ox,1.3,0],{c:COL.ink,w:1.6});
  B.T([5.4,oy-.35,0],'λ (nm)',{sz:12,c:COL.gray});B.T([1.3,1.55,0],'absorbance',{sz:12,c:COL.gray});
  [[450,.95,COL.blue,'450'],[520,.8,COL.green,'520'],[600,.65,COL.red,'600']].forEach(p=>{B.F(l=>[px(l),py(p[1]*exp(-pow((l-p[0])/45,2))),0],380,700,{c:p[2],w:2.4,seg:90});B.T([px(p[0]),py(p[1])+.3,0],p[3],{sz:11,b:1,c:p[2]})});
  [400,500,600].forEach(l=>{B.L([[px(l),oy,0],[px(l),oy-.12,0]],{c:COL.ink,w:1.2});B.T([px(l),oy-.4,0],''+l,{sz:11,c:COL.gray})});
  B.dyn((t,b)=>{cs.forEach((c,k)=>{const u=(t%5)/5,r=.06+.1*u*(1+k*.3);for(let j=0;j<4;j++){const a=j*1.7+k,r1=.6*rnd0(j+k*4);b.D([c[0]+.3*cos(a*2.1),-1.5+1.4*((j*.37+k*.21)%1),.35],r,{f:c[1]})}})});
  function rnd0(n){return (sin(n*7.3)*.5+.5)}
 }}
];


}

{
/* ---- pack: phy_z2d.js ---- */

/* ---- 2D animated diagrams (Engineering Physics) rebuilt as 3D slides ---- */
{
const ZT=(b,x,y,s,o)=>b.T([x,y,0],s,Object.assign({sz:15},o||{}));
const ZB=(b,x,y,s,o)=>b.T([x,y,0],s,Object.assign({sz:16,b:1},o||{}));
const ZC=(b,x,y,w,h,c,a,o)=>b.P([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0]],Object.assign({f:c,a:a==null?.2:a,c:c,w:1.4},o||{}));
const ZA=(b,x0,y0,x1,y1,c,w,o)=>b.A([x0,y0,0],[x1,y1,0],Object.assign({c:c||COL.ink,w:w||2.2},o||{}));
const ZL=(b,pts,c,w,o)=>b.L(pts.map(p=>[p[0],p[1],p[2]||0]),Object.assign({c:c||COL.ink,w:w||2},o||{}));
// dot; accepts both ZD(b,x,y,colour,r[,z]) and the z-first order ZD(b,x,y,z,colour,r)
const ZD=(b,x,y,c,r,z)=>{if(typeof c==='number'&&typeof r==='string'){const zz=c;c=r;r=z;z=zz}return b.D([x,y,z||0],r||.16,{f:c||COL.red})};
// titled panel (card in the z=0 plane): title row + n lines .44 apart; yt = top edge. returns bottom edge
const ZP=(b,x,yt,w,c,title,lines,o)=>{o=o||{};const n=lines.length,h=o.h||(.34+.44*n+.3),y=yt-h/2;ZC(b,x,y,w,h,c,o.a,o);ZB(b,x,yt-.34,title,{c:o.tc||c,sz:o.tsz||16});lines.forEach((s,k)=>ZT(b,x,yt-.34-.44*(k+1),s,{sz:o.sz||14,c:o.lc||COL.ink}));return yt-h};
const ZLerp=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u),0];
// cylinder lying along x with its axis at height y
const ZCX=(b,x0,x1,r,y,o)=>{const n=16;for(let i=0;i<n;i++){const a0=i/n*2*PI,a1=(i+1)/n*2*PI;b.P([[x0,y+cos(a0)*r,sin(a0)*r],[x1,y+cos(a0)*r,sin(a0)*r],[x1,y+cos(a1)*r,sin(a1)*r],[x0,y+cos(a1)*r,sin(a1)*r]],Object.assign({a:.16,nostroke:true},o))}};

(PACK['phy:0']=PACK['phy:0']||[]).push(
 {conv:true,tp:0,t:'Thin film: one ray splits into two reflected rays',
  d:'One ray meets a thin film (thickness t, refractive index μ) and splits: part reflects at the top surface, part enters the film, reflects at the bottom and comes out parallel to the first. Both come from the same wave, so they are coherent — constant phase difference — and give stable fringes, bright where the path difference is nλ and dark where it is (2n−1)λ/2. Trap: the top reflection is rare → dense, so it carries a λ/2 phase flip.',
  draw(B,i){
   B.X([-2.8,-.75,0],[6.4,.9,3],{f:COL.blue,a:.22});
   ZB(B,-1.25,-.75,'thin film  t, μ',{sz:16});
   ZA(B,.1,-1.2,.1,-.3,COL.gray,1.6);ZB(B,.42,-.75,'t',{sz:16,c:COL.gray});
   ZL(B,[[-4,-1.75],[-4,1.05]],COL.gray,1.4,{d:[5,4]});
   ZA(B,-5.6,.66,-4,-.3,COL.gold,2.6);
   ZA(B,-4,-.3,-1.9,.96,COL.red,2.6);
   ZL(B,[[-4,-.3],[-3.3,-1.2],[-2.6,-.3]],COL.teal,2.4);
   ZA(B,-2.6,-.3,-.5,.96,COL.teal,2.6);
   ZT(B,-5.2,1.1,'incident ray',{c:COL.gold,b:1});
   ZB(B,-1.9,1.32,'ray 1',{c:COL.red});ZB(B,-.5,1.32,'ray 2',{c:COL.teal});
   ZB(B,-4.42,.25,'i',{sz:16,c:COL.ink});ZB(B,-3.75,-1,'r',{sz:16,c:COL.ink});
   ZT(B,-4,-1.6,'normal',{sz:13,c:COL.gray});
   ZP(B,3.9,1.9,4.6,COL.gold,'COHERENT SOURCES',['constant Δφ → stable fringes','bright: path diff = nλ','dark: (2n−1)λ/2']);
   ZP(B,3.9,0,4.6,COL.red,'RAY 1 · TOP SURFACE',['λ/2 phase flip','rare → dense medium']);
   ZP(B,3.9,-1.75,4.6,COL.teal,'RAY 2 · INSIDE THE FILM',['extra path 2μt cos r','reflects at the bottom']);
   B.dyn((t,b)=>{const k=(t%4)/4,I0=[-5.6,.66,0],P0=[-4,-.3,0],R1=[-1.9,.96,0],path=[[0,0],[.7,-.9],[1.4,0],[3.5,1.26]];
    if(k<.35){ZD(b,-5.6+1.6*k/.35,.66-.96*k/.35,COL.gold,.2);ZD(b,-4,-.3,COL.red,.12);ZD(b,-4,-.3,COL.teal,.12)}
    else{const u=(k-.35)/.65,s=u*4.73;let q=[0,0],left=s;for(let j=1;j<path.length;j++){const dx=path[j][0]-path[j-1][0],dy=path[j][1]-path[j-1][1],len=Math.hypot(dx,dy);if(left<=len){q=[path[j-1][0]+dx*left/len,path[j-1][1]+dy*left/len];break}left-=len;q=path[j].slice()}
     ZD(b,-4+q[0],-.3+q[1],COL.teal,.2);ZD(b,-4+2.1*u,-.3+1.26*u,COL.red,.2);
     const p=.1+.08*Math.sin(t*8);b.D([-4,-.3,0],p+.1,{f:COL.gold})}
    b.D([-4,-.3,0],.22+.1*(.5+.5*Math.sin(t*6)),{f:COL.gold})});
  }},
 {conv:true,tp:0,t:'Thin-film conditions: bright, dark and the flip',
  d:'Inside the film the second ray travels the extra path 2μt cos r, and the λ/2 flip at the top shifts the whole pattern by one fringe. So in reflected light the film is bright where 2μt cos r = nλ and dark where 2μt cos r = (2n−1)λ/2; soap-bubble colours move as the film drains. You see this in bubbles, oil slicks and anti-reflection coatings; Newton\'s rings and the Michelson split one ray (division of amplitude), Young\'s slits split one wavefront.',
  draw(B,i){
   ZP(B,-3.3,1.9,5.6,COL.red,'CONDITION (reflected)',['2μt cos r = nλ → constructive','2μt cos r = (2n−1)λ/2','→ destructive']);
   const x0=-5.9,x1=-.7,y0=-3.3,y1=-2.05,n=10,w=(x1-x0)/n;
   B.X([-3.3,(y0+y1)/2,0],[x1-x0+.3,y1-y0+.2,.3],{f:COL.paper,a:.5});
   ZB(B,-3.3,-1.7,'reflected-light fringes',{sz:16});
   ZT(B,-3.3,-3.72,'the λ/2 flip at the top',{sz:14,c:COL.gray});
   ZT(B,-3.3,-4.08,'shifts it by one fringe',{sz:14,c:COL.red,b:1});
   ZP(B,3.9,1.9,4.6,COL.gold,'WHERE YOU SEE IT',['soap bubbles, oil slicks','anti-reflection coatings','Newton\'s rings and','Michelson: division of','amplitude']);
   ZP(B,3.9,-1.15,4.6,COL.blue,'DIVISION OF WAVEFRONT',['Young\'s slits: two rays','from one wavefront']);
   ZP(B,3.9,-2.9,4.6,COL.teal,'DIVISION OF AMPLITUDE',['two rays from one ray']);
   B.dyn((t,b)=>{const sh=(Math.floor(t/1.6)%2)*w/2;for(let j=0;j<=n;j++){const x=x0+(j-1)*w+sh;b.P([[x,y0,.2],[x+w/2,y0,.2],[x+w/2,y1,.2],[x,y1,.2]],{f:j%2?COL.ink:COL.gold,a:.5,nostroke:1})}
    const j=Math.floor((t%3.2)/1.6);ZD(b,3.9,[1.0,-2.1,-3.6][j],COL.red,.14)});
  }}
);
(PACK['phy:0']=PACK['phy:0']||[]).push(
 {conv:true,tp:1,t:"Newton's rings: an air film between lens and plate",
  d:'A plano-convex lens rests curved-face down on a flat glass plate, leaving a thin air film that thickens outward. Light coming down splits: one part reflects at the lower surface of the lens, the rest at the top of the plate, and the two recombine. At the contact point t = 0, so the only difference is the λ/2 phase flip and the centre is dark. Because t is constant on circles around the contact point, the fringes are circular — fringes of equal thickness.',
  draw(B,i){
   const cx=-3.2,f=(x,z)=>-.9+(x*x+z*z)/11.27;
   B.X([cx,-1.1,0],[6,.4,4.2],{f:COL.teal,a:.22});
   B.T([cx,-1.1,2.13],'glass plate',{sz:15,b:1,c:COL.teal});
   B.W(f,[cx-1.8,cx+1.8],[-1.8,1.8],8,{c:COL.blue,w:1.3});
   B.P([[cx-1.8,.3,-1.8],[cx+1.8,.3,-1.8],[cx+1.8,.3,1.8],[cx-1.8,.3,1.8]],{f:COL.blue,a:.25,c:COL.blue,w:1.6});
   [[-1.8,-1.8],[1.8,-1.8],[1.8,1.8],[-1.8,1.8]].forEach(q=>B.L([[cx+q[0],f(q[0],q[1]),q[1]],[cx+q[0],.3,q[1]]],{c:COL.blue,w:1.3}));
   B.T([cx,.33,1.1],'plano-convex lens',{sz:15,b:1,c:COL.blue});
   ZA(B,-5.8,1.5,-4.9,-.64,COL.gold,2.6);
   ZA(B,-4.9,-.64,-4.9,.9,COL.red,2.4);
   ZL(B,[[-4.9,-.64],[-4.7,-.9]],COL.teal,2.4);ZA(B,-4.7,-.9,-4.7,.9,COL.teal,2.4);
   ZB(B,-5.55,1.75,'incident',{sz:15,c:COL.gold});
   ZB(B,-3.3,.9,'recombined',{sz:14,c:COL.ink});
   ZA(B,-.1,-.6,-.95,-.6,COL.ink,1.6);ZT(B,.5,-.6,'air film t',{b:1,c:COL.ink});
   ZD(B,cx,-.9,COL.red,.14);
   ZB(B,cx,-2.3,'dark centre: t = 0',{sz:15,c:COL.red});ZT(B,cx,-2.65,'only the λ/2 flip',{c:COL.red});
   ZP(B,3.9,1.9,4.6,COL.gold,'LIGHT PATH',['ray 1 reflects at lens,','ray 2 at the plate —','they recombine above']);
   ZP(B,3.9,-.3,4.6,COL.red,'DARK CENTRE',['t = 0: only the λ/2 flip','⇒ the centre is dark']);
   ZP(B,3.9,-2.05,4.6,COL.teal,'WHY CIRCULAR?',['t is constant on circles','equal-thickness fringes','ring spacing ∝ √(n)']);
   B.dyn((t,b)=>{const k=(t%4)/4;
    if(k<.35){const u=k/.35;ZD(b,-5.8+.9*u,1.5-2.14*u,COL.gold,.2)}
    else{const u=(k-.35)/.65;ZD(b,-4.9,-.64+1.54*Math.min(1,u*2),COL.red,.2);
     const v=Math.min(1,u*1.3);ZD(b,-4.9+.2*Math.min(1,v*2),v<.5?-.64-.26*(v*2):-.9+1.8*((v-.5)*2),COL.teal,.2)}
    b.D([cx,-.9,0],.2+.08*Math.sin(t*6),{f:COL.gold})});
  }},
 {conv:true,tp:1,t:"Ring diameters: dark rings Dₙ² = 4nλR",
  d:'Measure the diameters of the dark rings: with the air film Dₙ² = 4nλR, and the bright rings follow Dₙ² = 2(2n−1)λR for n = 1, 2, 3, … The diameter grows as √n, so the rings crowd together outward — the standard sketch. In the exam take R from the spherometer, measure two ring diameters and quote λ = (D²ₙ₊₁ − Dₙ²)/4R; a dark centre is the sign that the λ/2 flip has been included.',
  draw(B,i){
   const cx=-2.8,cy=-.9,r=n=>.62*sqrt(n);
   B.C([cx,cy,0],2.1,{n:'z',f:COL.paper,a:.55,c:COL.gray,w:1.2});
   for(let n=1;n<=6;n++){B.C([cx,cy,.02],r(n),{n:'z',c:COL.ink,w:2.4});if(n<6)B.C([cx,cy,.02],r(n+.5),{n:'z',c:COL.gold,w:1.4})}
   ZD(B,cx,cy,COL.ink,.14);
   [[1,-1.5],[3,-.9],[6,-.3]].forEach(q=>{ZL(B,[[cx+r(q[0]),cy,.04],[-.3,q[1],.04]],COL.red,1.4);ZB(B,.3,q[1],'D'+['₁','₂','₃','₄','₅','₆'][q[0]-1],{sz:15,c:COL.red})});
   ZB(B,cx,1.55,'ring pattern, from above',{sz:15,c:COL.ink});
   ZB(B,cx,-3.35,'dark centre: t = 0',{sz:15,c:COL.red});ZT(B,cx,-3.7,'only the λ/2 flip',{c:COL.red});
   ZP(B,3.9,1.9,4.6,COL.gold,"NEWTON'S RINGS FORMULAS",['dark rings: Dₙ² = 4 n λ R','bright: Dₙ² = 2(2n−1)λR','(n = 1, 2, 3, …)']);
   ZP(B,3.9,-.3,4.6,COL.teal,'λ FROM RING DIAMETERS',['λ = (D²ₙ₊₁ − Dₙ²)/4R','with the air film;','R from the spherometer']);
   ZP(B,3.9,-2.45,4.6,COL.red,'SPACING',['Dₙ ∝ √n: rings crowd','closer together outward']);
   B.dyn((t,b)=>{const n=1+Math.floor(t/1.1)%6,rr=r(n);
    b.C([cx,cy,.05],rr,{n:'z',c:COL.red,w:3.6});
    b.A([cx,cy,.05],[cx+rr,cy,.05],{c:COL.red,w:1.8});b.A([cx,cy,.05],[cx-rr,cy,.05],{c:COL.red,w:1.8});
    ZD(b,cx+rr,cy,COL.red,.14)});
  }},
 {conv:true,tp:2,t:'Michelson: move M1 by λ/2, count one fringe',
  d:'A beam splitter halves one beam: one half goes to the movable mirror M1, the other to M2, and the two come back, recombine and reach the eye. Each time M1 moves by λ/2 the returning wave gains a full wavelength of path and the pattern shifts by exactly one fringe, so d = Nλ/2 turns a counted number of fringes into a wavelength measured to a nanometre. The same instrument measures film thicknesses and the refractive index of a gas.',
  draw(B,i){
   const bx=-1.6,by=0;
   B.X([-5.0,by,0],[1.0,.8,.8],{f:COL.gold,a:.3});ZB(B,-5.0,-.75,'source',{sz:15,c:COL.gold});
   ZA(B,-4.5,by,bx-.45,by,COL.gold,2.6);
   const A=[bx-.53,by-.53],Bp=[bx+.53,by+.53],q=z=>[[A[0],A[1],z],[Bp[0],Bp[1],z],[Bp[0]+.1,Bp[1]-.1,z],[A[0]+.1,A[1]-.1,z]];
   B.P(q(-.5),{f:COL.blue,a:.2,c:COL.blue,w:1.4});B.P(q(.5),{f:COL.blue,a:.35,c:COL.blue,w:1.6});
   q(.5).forEach(p=>B.L([p,[p[0],p[1],-.5]],{c:COL.blue,w:1.2}));
   ZT(B,-3.6,by+.72,'beam splitter',{b:1,c:COL.blue});
   B.X([2.4,by,0],[.14,1.4,1.0],{f:COL.teal,a:.3});ZB(B,2.4,by+.95,'M2',{sz:16,c:COL.teal});
   ZA(B,bx,by,2.3,by,COL.teal,2.6);
   B.X([bx,-2.4,0],[1.2,.5,.8],{f:COL.green,a:.3});ZB(B,bx,-3.0,'recombined → eye',{sz:15,c:COL.green});
   ZA(B,bx,by,bx,-2.1,COL.green,2.6);
   ZA(B,bx,by,bx,1.3,COL.blue,2.6);
   ZB(B,-3.4,1.5,'M1 (movable)',{sz:16,c:COL.blue});
   ZA(B,-.5,1.25,-.5,1.7,COL.red,1.8);ZT(B,-.2,1.5,'d',{sz:15,c:COL.red,b:1});
   ZT(B,1.3,1.5,'λ/2 → one fringe',{sz:14,c:COL.red,b:1});
   ZP(B,4.5,1.9,3.6,COL.gold,'MICHELSON',['splitter halves one beam','→ mirrors M1, M2']);
   ZP(B,4.5,.15,3.6,COL.red,'COUNT FRINGES',['M1 moves λ/2 → 1 fringe','d = Nλ/2 → λ to nm']);
   ZP(B,4.5,-1.6,3.6,COL.teal,'ALSO MEASURES',['thickness of thin films','refractive index (gases)']);
   B.dyn((t,b)=>{const k=(t%4)/4,N=Math.floor((t%4.5)/1.5),dy=.15*N;
    b.X([bx,1.5+dy,0],[1.4,.14,1.0],{f:COL.blue,a:.3});
    for(let j=0;j<N;j++)ZD(b,bx+.9+.35*j,-2.4,COL.red,.13);
    let g=[-4.5,by],bl=[bx,by],tl=[bx,by],gr=[bx,by];
    if(k<.3){g=[-4.5+(2.9)*k/.3,by]}
    else if(k<.65){const u=(k-.3)/.35,s=Math.sin(PI*u);bl=[bx,by+1.5*s];tl=[bx+(2.4-bx)*s,by]}
    else{gr=[bx,by-2.4*(k-.65)/.35]}
    ZD(b,g[0],g[1],COL.gold,.2);ZD(b,bl[0],bl[1],COL.blue,.2);ZD(b,tl[0],tl[1],COL.teal,.2);ZD(b,gr[0],gr[1],COL.green,.2)});
  }}
);
(PACK['phy:0']=PACK['phy:0']||[]).push(
 {conv:true,tp:3,t:'Single slit: minima at a sinθ = mλ',
  d:'Diffraction is the bending of light at an edge; Fraunhofer means parallel beams brought to a focus by a lens — every experiment in the syllabus is Fraunhofer, so say so. A slit of width a sends light into a broad central maximum with weaker side bands, and darkness wherever a sinθ = mλ (m = 1, 2, …). Sketch mark: the central maximum is twice as wide as any other band, because the first minima lie at m = ±1 on both sides of the centre.',
  draw(B,i){
   const sx=-3.0,I=u=>{const x=PI*u/.9;return x===0?1:pow(sin(x)/x,2)};
   B.X([sx,1.1,0],[.25,1.4,1.2],{f:COL.teal,a:.3});B.X([sx,-1.1,0],[.25,1.4,1.2],{f:COL.teal,a:.3});
   ZA(B,sx-.45,-.4,sx-.45,.4,COL.ink,1.6);ZA(B,sx-.45,.4,sx-.45,-.4,COL.ink,1.6);ZB(B,sx-.78,0,'a',{sz:16});
   ZB(B,sx,-2.15,'slit of width a',{sz:15,c:COL.teal});
   for(let j=0;j<3;j++)ZL(B,[[-5.6+.6*j,-1.3],[-5.6+.6*j,1.3]],COL.gold,1.6);
   ZT(B,-4.8,1.62,'plane wavefronts',{c:COL.gold,b:1});
   ZA(B,sx+.15,0,1.0,0,COL.gold,2.4);
   [.9,1.8,-.9,-1.8].forEach(y=>ZL(B,[[sx+.15,0],[1.0,y]],COL.gray,1.4,{d:[5,4]}));
   ZT(B,-1.0,.62,'θ₁',{b:1,c:COL.gray});
   B.X([1.35,0,0],[.5,4.4,.6],{f:COL.paper,a:.55});
   B.P([[1.1,-.9,.32],[1.6,-.9,.32],[1.6,.9,.32],[1.1,.9,.32]],{f:COL.gold,a:.55,nostroke:1});
   [[.9,1.8,.3],[1.8,2.2,.18],[-.9,-1.8,.3],[-1.8,-2.2,.18]].forEach(q=>B.P([[1.1,q[0],.32],[1.6,q[0],.32],[1.6,q[1],.32],[1.1,q[1],.32]],{f:COL.gold,a:q[2],nostroke:1}));
   B.F(u=>[1.75+.9*I(u),u,.35],-2.2,2.2,{c:COL.red,w:2,seg:80});
   ZB(B,1.35,-2.55,'screen',{sz:15,c:COL.gray});
   ZB(B,2.15,2.45,'intensity',{sz:13,c:COL.red});
   ZP(B,4.5,1.9,3.4,COL.gold,'SINGLE SLIT',['minima: a sinθ = mλ','(m = 1, 2, …)']);
   ZP(B,4.5,.15,3.4,COL.red,'CENTRAL MAXIMUM',['twice as wide as','the other bands']);
   ZP(B,4.5,-1.6,3.4,COL.teal,'FRAUNHOFER (FAR)',['parallel beams + lens;','Fresnel = near field;','lab work is Fraunhofer']);
   B.dyn((t,b)=>{const ph=(t%2)/2;
    for(let j=0;j<4;j++){const x=-5.9+.6*j+.6*ph;if(x<sx-.2)ZL(b,[[x,-1.3],[x,1.3]],COL.gold,1.8)}
    for(let j=0;j<3;j++){const r=.3+1.3*((ph+j/3)%1);b.F(u=>[sx+.15+r*cos(u),r*sin(u),0],-PI/2,PI/2,{c:COL.teal,w:1.4,seg:24})}
    const p=.5+.5*Math.sin(t*5);b.P([[1.1,-.9,.34],[1.6,-.9,.34],[1.6,.9,.34],[1.1,.9,.34]],{f:COL.gold,a:.2+.4*p,nostroke:1})});
  }},
 {conv:true,tp:3,t:'Double slit: fringes under the single-slit envelope',
  d:'Two slits multiply two effects. The pair produces interference fringes at d sinθ = mλ, but each slit still diffracts, so the fringes sit inside the single-slit envelope a sinθ = mλ. Where a fringe maximum would land on an envelope minimum the order is missing — here d = 2a, so m = 2, 4, … vanish. In the exam draw fine fringes with a dashed envelope over them and mark the missing order.',
  draw(B,i){
   const sx=-3.0,E=u=>{const x=PI*u/1.8;return x===0?1:pow(sin(x)/x,2)},F=u=>E(u)*pow(cos(PI*u/.9),2);
   [[1.35,.9],[0,.6],[-1.35,.9]].forEach(q=>B.X([sx,q[0],0],[.25,q[1],1.2],{f:COL.teal,a:.3}));
   ZA(B,sx-.45,.3,sx-.45,.9,COL.ink,1.4);ZA(B,sx-.45,.9,sx-.45,.3,COL.ink,1.4);ZB(B,sx-.45,1.12,'a',{sz:15});
   ZA(B,sx-.85,-.6,sx-.85,.6,COL.red,1.6);ZA(B,sx-.85,.6,sx-.85,-.6,COL.red,1.6);ZB(B,sx-1.18,0,'d',{sz:16,c:COL.red});
   ZB(B,sx,-2.15,'double slit',{sz:15,c:COL.teal});
   for(let j=0;j<3;j++)ZL(B,[[-5.6+.6*j,-1.3],[-5.6+.6*j,1.3]],COL.gold,1.6);
   ZT(B,-4.8,1.62,'plane wavefronts',{c:COL.gold,b:1});
   B.X([1.35,0,0],[.5,4.4,.6],{f:COL.paper,a:.55});
   for(let k=-2;k<=2;k++){const c=k*.9,e=E(c);B.P([[1.1,c-.4,.32],[1.6,c-.4,.32],[1.6,c+.4,.32],[1.1,c+.4,.32]],e>0?{f:COL.gold,a:.25+.4*e,nostroke:1}:{f:COL.ink,a:.45,nostroke:1})}
   B.F(u=>[1.75+.9*F(u),u,.35],-2.2,2.2,{c:COL.red,w:2,seg:120});
   B.F(u=>[1.75+.9*E(u),u,.35],-2.2,2.2,{c:COL.gray,w:1.6,d:[6,4],seg:60});
   ZA(B,.2,-2.5,1.05,-1.95,COL.red,1.8);ZB(B,-.05,-2.65,'missing order (m = 2)',{sz:14,c:COL.red});
   ZT(B,2.2,2.45,'envelope',{sz:13,c:COL.gray});ZT(B,2.2,2.1,'fringes',{sz:13,c:COL.red});
   ZP(B,4.5,1.9,3.4,COL.gold,'DOUBLE SLIT',['interference fringes','MODULATED by the','single-slit envelope']);
   ZP(B,4.5,-.3,3.4,COL.red,'MISSING ORDERS',['where a fringe maximum','falls on an envelope','minimum (here m = 2)']);
   ZP(B,4.5,-2.45,3.4,COL.teal,'CONDITIONS',['fringes: d sinθ = mλ','envelope: a sinθ = mλ']);
   B.dyn((t,b)=>{const ph=(t%2)/2;
    for(let j=0;j<4;j++){const x=-5.9+.6*j+.6*ph;if(x<sx-.2)ZL(b,[[x,-1.3],[x,1.3]],COL.gold,1.8)}
    for(let j=0;j<3;j++){const r=.3+1.3*((ph+j/3)%1);
     b.F(u=>[sx+.15+r*cos(u),.6+r*sin(u),0],-PI/2,PI/2,{c:COL.teal,w:1.3,seg:24});
     b.F(u=>[sx+.15+r*cos(u),-.6+r*sin(u),0],-PI/2,PI/2,{c:COL.pink,w:1.3,seg:24})}
    const y=1.8*Math.sin(t*1.6);ZD(b,1.35,y,COL.red,.14)});
  }},
 {conv:true,tp:5,t:'Grating: sharp orders at d sinθ = mλ measure λ',
  d:'A grating is N parallel slits with spacing d = 1/(lines per unit length); the waves from all of them reinforce only at d sinθ = mλ (m = 0, ±1, ±2, …), so the light is concentrated into sharp bright orders instead of broad bands. It is the wavelength meter of the lab: quote d first, then θ, then λ = d sinθ. Example: 15000 lines per inch gives d = 2.54 cm/15000 ≈ 1.69 µm. Higher orders and more lines resolve better: resolving power = mN.',
  draw(B,i){
   const sx=-3.0,ox=sx+.1;
   for(let j=0;j<8;j++)B.X([sx,-1.575+.45*j,0],[.2,.25,1.0],{f:COL.teal,a:.35});
   ZA(B,sx-.5,-1.35,sx-.5,-.9,COL.red,1.4);ZA(B,sx-.5,-.9,sx-.5,-1.35,COL.red,1.4);ZB(B,sx-.82,-1.12,'d',{sz:15,c:COL.red});
   ZB(B,sx,-2.15,'grating: N slits',{sz:15,c:COL.teal});
   for(let j=0;j<3;j++)ZL(B,[[-5.6+.6*j,-1.3],[-5.6+.6*j,1.3]],COL.gold,1.6);
   ZT(B,-4.8,1.62,'plane wavefronts',{c:COL.gold,b:1});
   const ord=[[1.0,0],[.4,1.4],[.4,-1.4],[-1.66,1.52],[-1.66,-1.52]];
   ord.forEach(q=>ZA(B,ox,0,q[0],q[1],COL.red,2.2));
   ZB(B,1.45,0,'m = 0',{sz:15,c:COL.red});ZB(B,.95,1.72,'m = 1',{sz:15,c:COL.red});ZB(B,.95,-1.72,'m = −1',{sz:15,c:COL.red});
   ZB(B,-1.9,1.85,'m = 2',{sz:15,c:COL.red});ZB(B,-1.1,-1.3,'m = −2',{sz:15,c:COL.red});
   ZT(B,-.6,.3,'θ₁',{b:1,c:COL.gray});
   ZP(B,4.2,1.9,4.0,COL.gold,'THE WAVELENGTH METER',['N slits → sharp maxima','d sinθ = mλ','(m = 0, ±1, ±2, …)']);
   ZP(B,4.2,-.3,4.0,COL.teal,'MEASURE λ',['θ of the first order →','λ = d sinθ','d = 1/(lines per mm)']);
   ZP(B,4.2,-2.45,4.0,COL.red,'e.g. 15000 LINES/INCH',['d = 2.54 cm/15000 ≈ 1.69 µm','resolving power = mN']);
   B.dyn((t,b)=>{const ph=(t%2)/2,m=Math.floor(t/1.3)%5;
    for(let j=0;j<4;j++){const x=-5.9+.6*j+.6*ph;if(x<sx-.2)ZL(b,[[x,-1.3],[x,1.3]],COL.gold,1.8)}
    const q=ord[m],u=ph;b.A([ox,0,0],[lerp(ox,q[0],.4+.6*u),lerp(0,q[1],.4+.6*u),0],{c:COL.gold,w:4});
    ZD(b,lerp(ox,q[0],u),lerp(0,q[1],u),COL.gold,.17)});
  }}
);
(PACK['phy:0']=PACK['phy:0']||[]).push(
 {conv:true,tp:6,t:'Rayleigh criterion: two sources just resolved',
  d:'Every aperture blurs a point source into an Airy disc, so two close sources can merge. They are just resolved when the peak of one Airy pattern falls on the first minimum of the other: θmin = 1.22λ/D (D = aperture diameter, θ in radians). A telescope\'s resolving power is RP = D/1.22λ (lab LE-3: a/1.22λ); bigger D or shorter λ resolves closer pairs, which is why radio dishes are huge. Eye: D ≈ 2 mm, λ = 550 nm → θmin ≈ 1 minute of arc.',
  draw(B,i){
   const cx=-3.1,bl=-1.6;
   ZL(B,[[-5.9,bl],[.4,bl]],COL.gray,1.6);ZL(B,[[-5.9,bl],[-5.9,1.2]],COL.gray,1.6);
   ZT(B,-5.4,-1.98,'intensity',{sz:13,c:COL.gray});ZT(B,0,-1.98,'angle →',{sz:13,c:COL.gray});
   ZB(B,cx,1.95,'two point sources',{sz:15,c:COL.ink});
   ZT(B,cx,-2.45,'eye: D ≈ 2 mm, λ = 550 nm',{c:COL.ink});ZB(B,cx,-2.85,'→ θmin ≈ 1 minute of arc',{sz:15,c:COL.red});
   ZP(B,3.9,1.9,4.6,COL.gold,'RAYLEIGH CRITERION',['peak of one Airy pattern','on the first minimum','of the other']);
   ZP(B,3.9,.15,4.6,COL.red,'JUST RESOLVED WHEN',['θmin = 1.22 λ / D','(D = aperture; θ in radians)']);
   ZP(B,3.9,-1.6,4.6,COL.teal,'TELESCOPE RP',['RP = D / 1.22λ (lab: a/1.22λ)','bigger D → closer pairs','radio: metre λ → huge D']);
   B.dyn((t,b)=>{const s=1+2*(.5-.5*cos(2*PI*t/8)),I=(u,c)=>{const x=PI*(u-c);return x===0?1:pow(sin(x)/x,2)},h=u=>1.3*(I(u,s/2)+I(u,-s/2));
    const pts=[];for(let k=0;k<=60;k++){const u=-2.7+5.4*k/60;pts.push([cx+u,bl+h(u),0])}
    b.P(pts.concat([[cx+2.7,bl,0],[cx-2.7,bl,0]]),{f:COL.red,a:.3,nostroke:1});
    b.L(pts,{c:COL.red,w:2.4});
    b.F(u=>[cx+u,bl+1.3*I(u,s/2),-.4],-2.7,2.7,{c:COL.blue,w:1.4,seg:60});
    b.F(u=>[cx+u,bl+1.3*I(u,-s/2),-.4],-2.7,2.7,{c:COL.green,w:1.4,seg:60});
    ZD(b,cx+s/2,1.5,COL.blue,.2);ZD(b,cx-s/2,1.5,COL.green,.2);
    ZD(b,cx,bl+h(0),COL.gold,.14)});
  }},
 {conv:true,tp:7,t:"Polarization: one plane of E, then Malus's law",
  d:'Unpolarized light has its electric field oscillating in all transverse directions; a polarizer (a Nicol prism) passes only the component in one plane. An analyser turned by θ passes I = I₀ cos²θ, with complete extinction at 90° — rotating the analyser and watching the beam dim is the operational test for polarization. Only transverse waves can be polarized: longitudinal sound cannot. Lab LE-4: a polarimeter measures the specific rotation of sugar.',
  draw(B,i){
   ZL(B,[[-5.9,0],[2.1,0]],COL.gray,1.2,{d:[4,4]});
   B.X([-2.2,0,0],[.22,1.6,1.4],{f:COL.gold,a:.3});ZL(B,[[-2.2,-.7,0],[-2.2,.7,0]],COL.ink,2.6);
   B.X([.8,0,0],[.22,1.6,1.4],{f:COL.gold,a:.3});
   ZB(B,-4.3,1.35,'unpolarized light',{sz:15,c:COL.blue});
   ZT(B,-4.3,-1.3,'E in ALL transverse',{sz:14,c:COL.blue});ZT(B,-4.3,-1.65,'directions',{sz:14,c:COL.blue});
   ZB(B,-2.2,1.15,'polarizer',{sz:15,c:COL.gold});ZB(B,-.6,-1.3,'one plane only',{sz:15,c:COL.teal});
   ZB(B,.8,1.15,'analyser',{sz:15,c:COL.gold});ZB(B,1.6,-1.3,'output',{sz:15,c:COL.green});
   ZP(B,4.3,1.9,3.8,COL.gold,'POLARIZATION',['unpolarized: E in ALL','transverse directions','polarizer → one plane']);
   ZP(B,4.3,-.3,3.8,COL.red,'MALUS LAW',['I = I₀ cos²θ','θ = 90° → extinction','rotate analyser to test']);
   ZP(B,4.3,-2.45,3.8,COL.teal,'LIGHT IS TRANSVERSE',['longitudinal sound','cannot be polarized']);
   B.dyn((t,b)=>{const w=t*5,th=t*.9,L=.55*(.6+.4*Math.sin(w)),ang=[0,PI/4,PI/2,3*PI/4];
    [-5.5,-4.7,-3.9,-3.1].forEach((x,j)=>ang.forEach((a,k)=>{const l=L*(.5+.5*Math.sin(w+k*1.3+j));ZL(b,[[x,-l*cos(a),-l*sin(a)],[x,l*cos(a),l*sin(a)]],COL.blue,1.8)}));
    [-1.4,-.6,.2].forEach(x=>ZL(b,[[x,-L,0],[x,L,0]],COL.teal,2.2));
    const c=Math.cos(th),s=Math.sin(th);ZL(b,[[.8,-.7*c,-.7*s],[.8,.7*c,.7*s]],COL.red,2.8);
    const lo=abs(c)*L;[1.3,1.7].forEach(x=>ZL(b,[[x,-lo*c,-lo*s],[x,lo*c,lo*s]],COL.green,2.2));
    b.D([2.1,0,0],.08+.18*c*c,{f:COL.green})});
  }},
 {conv:true,tp:8,t:'Nicol prism: calcite and Canada balsam pick one ray',
  d:'The Nicol prism polarizes by double refraction. A calcite crystal is cut and rejoined with a layer of Canada balsam: the ordinary ray meets the layer beyond the critical angle and is totally internally reflected to the blackened side, while the extraordinary ray passes through, plane-polarized. Exam: calcite + Canada balsam → ordinary ray totally internally reflected, extraordinary ray transmitted. Lab LE-4: a polarimeter measures the specific rotation of sugar.',
  draw(B,i){
   B.X([-2.7,0,0],[3.8,2.2,1.6],{f:COL.teal,a:.18});
   B.P([[-3.9,1.1,-.8],[-1.5,-1.1,-.8],[-1.5,-1.1,.8],[-3.9,1.1,.8]],{f:COL.gold,a:.55,c:COL.gold,w:1.4});
   ZA(B,-5.8,0,-4.6,0,COL.gold,2.6);
   ZL(B,[[-4.6,0,0],[-2.7,0,0]],COL.blue,2.4);ZA(B,-2.7,0,-2.6,-1.1,COL.blue,2.4);
   ZL(B,[[-4.6,0,0],[-2.5,-.18,0],[-.8,-.4,0]],COL.green,2.4);ZA(B,-.8,-.4,.4,-.5,COL.green,2.6);
   ZB(B,-2.7,1.45,'Nicol prism (calcite)',{sz:15,c:COL.teal});
   ZT(B,-5.3,.95,'Canada balsam',{sz:14,b:1,c:COL.gold});ZA(B,-4.45,1.0,-3.95,1.1,COL.gold,1.6);
   ZT(B,-5.3,-.65,'double refraction',{sz:14,c:COL.gray});
   ZB(B,-1.3,-1.5,'ordinary ray → TIR',{sz:14,c:COL.blue});ZA(B,-2.1,-1.4,-2.55,-1.15,COL.blue,1.4);
   ZB(B,.9,-.9,'extraordinary ray out',{sz:14,c:COL.green});ZB(B,.9,-1.3,'plane-polarized',{sz:14,c:COL.green});
   ZT(B,-2.7,-2.2,'lab LE-4: polarimeter →',{sz:14,c:COL.gray});ZT(B,-2.7,-2.6,'specific rotation, sugar',{sz:14,c:COL.gray});
   ZP(B,4.3,1.9,3.8,COL.gold,'NICOL PRISM',['calcite cut, rejoined','Canada balsam']);
   ZP(B,4.3,.15,3.8,COL.blue,'ORDINARY RAY',['totally internally','reflected at the balsam','layer']);
   ZP(B,4.3,-2.05,3.8,COL.green,'EXTRAORDINARY RAY',['transmitted →','plane-polarized light']);
   B.dyn((t,b)=>{const k=(t%4)/4,p=.5+.5*Math.sin(t*6);
    b.P([[-3.9,1.1,-.81],[-1.5,-1.1,-.81],[-1.5,-1.1,.81],[-3.9,1.1,.81]],{f:COL.gold,a:.15+.25*p,nostroke:1});
    if(k<.3){ZD(b,-5.8+1.2*k/.3,0,COL.gold,.2)}
    else{const u=(k-.3)/.7;ZD(b,-4.6+1.9*Math.min(1,u*1.6),u<.625?0:-(1.1*((u-.625)/.375)),COL.blue,.2);
     const v=Math.min(1,u*1.2);ZD(b,v<.53?lerp(-4.6,-2.5,v/.53):lerp(-2.5,.4,(v-.53)/.47),v<.53?lerp(0,-.18,v/.53):lerp(-.18,-.5,(v-.53)/.47),COL.green,.2)}});
  }}
);
(PACK['phy:1']=PACK['phy:1']||[]).push(
 {conv:true,tp:0,t:'Laser light vs ordinary light: four tell-tale properties',
  d:'LASER stands for Light Amplification by Stimulated Emission of Radiation. Laser light is monochromatic (one λ), coherent (fixed phase), highly directional (low divergence) and intense; an ordinary source emits spontaneously, in all directions, at random phase and at many wavelengths. All four properties trace back to one mechanism — stimulated emission, in which a photon makes an excited atom release an identical clone.',
  draw(B,i){
   B.X([-4.9,1.0,0],[1.0,.8,.8],{f:COL.gold,a:.3});ZB(B,-4.9,1.0,'laser',{sz:16,c:COL.ink});
   [.8,1.0,1.2].forEach(y=>ZA(B,-4.3,y,.6,y,COL.gold,2.4));
   ZB(B,-1.9,1.6,'highly directional',{sz:15,c:COL.gold});
   ZT(B,-1.9,-.5,'coherent, fixed phase',{sz:14,c:COL.red,b:1});
   B.D([-4.9,-1.3,0],.3,{f:COL.gray});ZB(B,-4.9,-1.9,'ordinary source',{sz:15,c:COL.gray});
   [[-.3,-.5],[.1,-1.3],[-.3,-2.1],[-1.3,-2.7]].forEach(q=>ZA(B,-4.7,-1.3,q[0],q[1],COL.gray,1.8));
   ZT(B,-1.9,-3.5,'random phase, all λ',{sz:14,c:COL.gray,b:1});
   ZP(B,3.9,1.9,4.6,COL.gold,'LASER',['Light Amplification by','Stimulated Emission','of Radiation']);
   ZP(B,3.9,-.3,4.6,COL.red,'FOUR PROPERTIES',['monochromatic, coherent,','directional, intense']);
   ZP(B,3.9,-2.05,4.6,COL.teal,'ORDINARY SOURCE',['spontaneous, random','phase; all λ, spreads out']);
   B.dyn((t,b)=>{const ph=-4*t;
    sineW(b,-4.3,.6,.1,.3,8,ph,{c:COL.red,w:2.4});
    sineW(b,-4.3,-2.7,-3.0,.3,8,ph,{c:COL.gray,w:2});sineW(b,-2.7,-1.0,-3.0,.3,6,ph+2.1,{c:COL.gray,w:2});sineW(b,-1.0,.6,-3.0,.3,10,ph+4.4,{c:COL.gray,w:2});
    const u=(t%1.5)/1.5;[.8,1.0,1.2].forEach(y=>ZD(b,-4.3+4.9*u,y,COL.gold,.13));
    [[-.3,-.5,0],[.1,-1.3,.4],[-.3,-2.1,.15],[-1.3,-2.7,.7]].forEach(q=>{const v=(u+q[2])%1;ZD(b,-4.7+(-4.7-q[0])*-v,-1.3+(q[1]+1.3)*v,COL.gray,.12)})});
  }},
 {conv:true,tp:1,t:"Einstein's picture: absorption, spontaneous, stimulated",
  d:'Einstein treated an atom with two levels E₁ and E₂ in a radiation field of density ρ(ν). Three processes compete: absorption at rate N₁B₁₂ρ(ν) lifts an atom; spontaneous emission N₂A₂₁ happens at random, in a random direction; stimulated emission N₂B₂₁ρ(ν) is triggered by a photon and releases an identical clone — same λ, same phase, same direction. That cloning is what makes laser light coherent. Learn the three rates with their arrows: ↑, ↓, ↓↓.',
  draw(B,i){
   B.X([-3.2,-1.4,0],[4.4,.16,1.2],{f:COL.teal,a:.3});B.X([-3.2,.8,0],[4.4,.16,1.2],{f:COL.teal,a:.3});
   ZB(B,-5.85,-1.32,'E₁',{sz:16,c:COL.teal});ZB(B,-5.85,.88,'E₂',{sz:16,c:COL.teal});
   [-5.0,-4.4,-3.8,-3.3,-2.6,-1.9,-1.4].forEach(x=>ZD(B,x,-1.2,COL.blue,.13));
   [-4.4,-3.3,-1.9].forEach(x=>ZD(B,x,1.0,COL.red,.13));
   ZB(B,-5.3,1.6,'absorption',{sz:15,c:COL.blue});ZB(B,-3.5,1.6,'spontaneous',{sz:15,c:COL.red});ZB(B,-1.5,1.6,'stimulated',{sz:15,c:COL.gold});
   ZA(B,-5.9,-.9,-5.15,-.9,COL.gold,2.4);
   ZL(B,[[-3.3,1.0],[-4.1,1.7]],COL.gold,2,{d:[5,4]});
   ZA(B,-2.75,1.25,-2.05,1.25,COL.gold,2.4);ZA(B,-1.75,1.25,-.9,1.25,COL.gold,2.4);ZA(B,-1.75,1.0,-.9,1.0,COL.gold,2.4);
   ZP(B,3.9,1.9,4.6,COL.blue,'ABSORPTION',['N₁ · B₁₂ · ρ(ν)   ↑','a photon lifts an atom']);
   ZP(B,3.9,.15,4.6,COL.red,'SPONTANEOUS EMISSION',['N₂ · A₂₁   ↓ (random)','random time, direction']);
   ZP(B,3.9,-1.6,4.6,COL.gold,'STIMULATED EMISSION',['N₂ · B₂₁ · ρ(ν)   ↓↓','identical clone: same λ,','same phase, direction']);
   B.dyn((t,b)=>{const k=Math.floor(t/2)%3,u=(t%2)/2;
    if(k===0){ZD(b,-5.9+.75*Math.min(1,u*2),-.9,COL.gold,.18);ZD(b,-5.0,u<.5?-1.2:lerp(-1.2,1,(u-.5)*2),COL.blue,.2)}
    else if(k===1){ZD(b,-3.3,u<.5?lerp(1,-1.2,u*2):-1.2,COL.red,.2);ZD(b,-3.3-.8*u,1+.7*u,COL.gold,.18)}
    else{ZD(b,-2.75+.7*Math.min(1,u*2),1.25,COL.gold,.18);ZD(b,-1.9,u<.5?1:lerp(1,-1.2,(u-.5)*2),COL.red,.2);
     const v=Math.max(0,(u-.5)*2);ZD(b,-1.75+.85*v,1.25,COL.gold,.18);ZD(b,-1.75+.85*v,1.0,COL.gold,.18)}});
  }},
 {conv:true,tp:1,t:'A/B ∝ ν³ and B₁₂ = B₂₁: why a laser needs inversion',
  d:'At thermal equilibrium Einstein\'s argument gives two relations: A₂₁/B₂₁ = 8πhν³/c³ and B₁₂ = B₂₁. The first says spontaneous emission grows as ν³, so it overwhelms stimulated emission at high frequency — X-ray lasers are hard and UV is harder than IR. The second says absorption and stimulated emission are equally likely per atom; since N₁ ≫ N₂, amplification needs a population inversion — more atoms up than down — plus resonator mirrors: the laser oscillator.',
  draw(B,i){
   ZL(B,[[-5.8,-1.0],[-.6,-1.0]],COL.gray,1.4);ZL(B,[[-5.8,-1.0],[-5.8,1.9]],COL.gray,1.4);
   B.F(u=>[-5.8+5.2*u,-1.0+2.9*u*u*u,0],0,1,{c:COL.red,w:2.6});
   ZT(B,-5.3,2.1,'A₂₁/B₂₁ ∝ ν³',{b:1,c:COL.red});ZT(B,-.9,-1.4,'ν →',{sz:13,c:COL.gray});
   [['IR',-4.9],['vis',-3.9],['UV',-2.9],['X-ray',-1.7]].forEach(q=>ZT(B,q[1],-1.4,q[0],{sz:13,c:COL.gray}));
   ZB(B,-2.3,1.7,'spontaneous emission',{sz:14,c:COL.red});ZB(B,-2.3,1.35,'wins at high ν',{sz:14,c:COL.red});
   B.X([-5.8,-3.1,0],[.15,.9,.5],{f:COL.teal,a:.4});B.X([-1.0,-3.1,0],[.15,.9,.5],{f:COL.teal,a:.4});
   ZL(B,[[-5.7,-3.1],[-1.1,-3.1]],COL.gold,1.6,{d:[5,4]});
   ZT(B,-3.4,-2.2,'inversion + 2 mirrors',{sz:14,c:COL.teal,b:1});ZT(B,-3.4,-2.6,'= the laser oscillator',{sz:14,c:COL.teal,b:1});
   ZT(B,-3.4,-3.85,'optical resonator',{sz:13,c:COL.gray});
   ZP(B,3.9,1.9,4.6,COL.red,'AT EQUILIBRIUM',['A₂₁/B₂₁ = 8πhν³/c³','B₁₂ = B₂₁']);
   ZP(B,3.9,.15,4.6,COL.gold,'A/B ∝ ν³',['high ν: spontaneous wins','X-ray lasers are hard;','UV harder than IR']);
   ZP(B,3.9,-2.0,4.6,COL.teal,'B₁₂ = B₂₁ → INVERSION',['absorption = stimulated','emission (per atom), so','MORE atoms up than down']);
   B.dyn((t,b)=>{const u=(t%4)/4;ZD(b,-5.8+5.2*u,-1+2.9*u*u*u,COL.gold,.16);
    const v=(t%2)/2,x=v<.5?lerp(-5.7,-1.1,v*2):lerp(-1.1,-5.7,(v-.5)*2);ZD(b,x,-3.1,COL.gold,.14);
    ZD(b,-1.9,-1.2,COL.blue,.13)});
  }}
);
(PACK['phy:1']=PACK['phy:1']||[]).push(
 {conv:true,tp:2,t:'Population inversion: pumping fills a metastable level',
  d:'Inversion is engineered, not left to chance. A pump — a flash lamp for ruby, a discharge for He–Ne, a forward current for a diode — lifts atoms to a short-lived upper level E₃ that decays into the metastable level E₂, where atoms linger long enough to pile up. When N₂ exceeds N₁ the medium amplifies. Normally almost all atoms sit in E₁, so the inverted state is unstable and survives only while the pump keeps working.',
  draw(B,i){
   [[-4.8,0],[-.4,1]].forEach(d=>{const cx=d[0],inv=d[1];[1.2,-.2,-1.6].forEach(y=>B.X([cx,y-.1,0],[2.4,.12,1.0],{f:COL.teal,a:.3}));
    const xs=[cx-.3,cx+.05,cx+.4,cx+.75],n=inv?[1,4,1]:[4,1,0];
    [-1.6,-.2,1.2].forEach((y,k)=>{for(let j=0;j<n[k];j++)ZD(B,xs[j],y,k===1?COL.red:COL.blue,.14)});
    ZA(B,cx-1.05,-1.6,cx-1.05,1.2,COL.gold,2.2);ZA(B,cx+1.05,1.2,cx+1.05,-.2,COL.gray,1.6,{d:[5,4]});ZA(B,cx+1.05,-.3,cx+1.05,-1.5,COL.red,2.2)});
   [['E₃',1.2],['E₂ (metastable)',-.2],['E₁ (ground)',-1.6]].forEach(q=>ZT(B,-3.45,q[1],q[0],{b:1,c:COL.teal,a:'left'}));
   ZB(B,-4.8,1.8,'pump: lamp or discharge',{sz:14,c:COL.gold});
   ZB(B,-.4,1.8,'INVERTED population',{sz:15,c:COL.red});
   ZT(B,-4.8,-2.35,'normally: most in E₁',{b:1});ZB(B,-.4,-2.05,'N₂ > N₁ = inversion',{sz:15,c:COL.red});ZT(B,-.4,-2.4,'unstable, needs pumping',{c:COL.red});
   ZP(B,3.9,1.9,4.6,COL.gold,'PUMPING',['flash lamp (ruby),','discharge (He–Ne),','forward current (diode)']);
   ZP(B,3.9,-.3,4.6,COL.teal,'METASTABLE LEVEL',['long lifetime → atoms','accumulate there']);
   ZP(B,3.9,-2.05,4.6,COL.red,'INVERSION N₂ > N₁',['unstable: needs constant','pumping to maintain']);
   B.dyn((t,b)=>{const k=(t%4)/4,cx=-.4,p=.5+.5*Math.sin(t*6);
    b.X([cx,-.3,0],[2.4,.12,1.0],{f:COL.red,a:.15+.25*p});
    if(k<.3)ZD(b,cx-1.05,lerp(-1.6,1.2,k/.3),COL.gold,.2);
    else if(k<.45)ZD(b,lerp(cx-1.05,cx+.75,(k-.3)/.15),1.2,COL.gold,.2);
    else if(k<.65)ZD(b,cx+.75,lerp(1.2,-.2,(k-.45)/.2),COL.red,.2);
    else if(k<.85)ZD(b,cx+.75,lerp(-.2,-1.6,(k-.65)/.2),COL.blue,.2);
    else ZD(b,lerp(cx+.75,cx-1.05,(k-.85)/.15),-1.6,COL.blue,.16)});
  }},
 {conv:true,tp:4,t:'Ruby laser: a 3-level system pumped by a flash lamp',
  d:'The ruby laser is the 3-level example. The medium is sapphire Al₂O₃ doped with 0.05% Cr³⁺; a helical flash lamp lifts chromium ions from the ground state E₁ to the pump band E₃, they drop fast into the metastable E₂, and the inversion built there lases back to E₁ at λ = 694.3 nm in red pulses. Because the lower lasing level is the ground state, more than half of all atoms must be lifted out of it, so the pump power is high. Use: early experiments, range finding.',
  draw(B,i){
   cylx(B,-4.6,-1.6,.32,{f:COL.red,a:.3});
   B.X([-4.72,0,0],[.12,1.1,1.1],{f:COL.teal,a:.5});B.X([-1.48,0,0],[.12,1.1,1.1],{f:COL.teal,a:.3});
   ZA(B,-1.4,0,.4,0,COL.red,2.6);ZB(B,-.5,.45,'λ = 694.3 nm',{sz:15,c:COL.red});
   ZB(B,-3.1,1.2,'ruby rod: Cr³⁺ in Al₂O₃',{sz:14,c:COL.red});
   ZT(B,-2.75,-1.0,'helical flash lamp',{b:1,c:COL.gold});ZT(B,-4.72,-1.0,'mirror',{sz:13,c:COL.teal});
   [-1.9,-2.6,-3.4].forEach(y=>B.X([-2.7,y-.07,0],[3.8,.1,.9],{f:COL.teal,a:.3}));
   [['E₃ pump band',-1.9],['E₂ metastable',-2.6],['E₁ ground',-3.4]].forEach(q=>ZT(B,-4.75,q[1],q[0],{sz:13,b:1,c:COL.teal,a:'right'}));
   ZA(B,-4.2,-3.4,-4.2,-1.9,COL.gold,2.2);ZA(B,-1.4,-1.9,-1.4,-2.6,COL.gray,1.6,{d:[5,4]});ZA(B,-1.4,-2.65,-1.4,-3.35,COL.red,2.2);
   ZT(B,-3.5,-2.65,'pump',{sz:13,c:COL.gold,b:1});ZT(B,-.7,-2.25,'fast decay',{sz:13,c:COL.gray});ZT(B,-.55,-3.0,'laser transition',{sz:13,c:COL.red,b:1});
   ZP(B,3.9,1.9,4.6,COL.red,'RUBY LASER (3-LEVEL)',['medium: Al₂O₃ + 0.05% Cr³⁺','pump: helical flash lamp','λ = 694.3 nm (pulsed, red)']);
   ZP(B,3.9,-.3,4.6,COL.gold,'WHY SO MUCH PUMP?',['lower lasing level is','the ground state → more','than 50% of atoms lifted']);
   ZP(B,3.9,-2.45,4.6,COL.teal,'USE',['early experiments,','range finding']);
   B.dyn((t,b)=>{const p=.5+.5*Math.sin(t*9),k=(t%4)/4;
    b.F(u=>[-4.6+3*u,.62*cos(10*PI*u),.62*sin(10*PI*u)],0,1,{c:COL.gold,w:1.4+1.4*p,seg:120});
    ZD(b,-4.6+3*abs(Math.sin(2.2*t)),0,0,COL.gold,.14);
    b.A([-1.4,0,0],[.4,0,0],{c:COL.red,w:1.5+2.5*p});
    if(k<.3)ZD(b,-4.2,lerp(-3.4,-1.9,k/.3),COL.gold,.18);
    else if(k<.45)ZD(b,lerp(-4.2,-1.4,(k-.3)/.15),-1.9,COL.gold,.18);
    else if(k<.7)ZD(b,-1.4,lerp(-1.9,-2.6,(k-.45)/.25),COL.red,.18);
    else if(k<.9)ZD(b,-1.4,lerp(-2.6,-3.4,(k-.7)/.2),COL.blue,.18);
    else ZD(b,lerp(-1.4,-4.2,(k-.9)/.1),-3.4,COL.blue,.16)});
  }},
 {conv:true,tp:5,t:'He–Ne laser: 4 levels, continuous wave at 632.8 nm',
  d:'The He–Ne laser is the 4-level example. A discharge excites helium, whose metastable level hands its energy to neon — He energises, Ne lases — and the neon lasing transition ends on a level that is normally empty and quickly drains to the ground state, so a modest pump keeps the inversion steady: continuous wave at λ = 632.8 nm. A 4-level scheme keeps the lower lasing level empty, so inversion is far cheaper than in ruby. Use: labs, barcode, alignment, holography.',
  draw(B,i){
   cylx(B,-5.0,-1.2,.28,{f:COL.pink,a:.3});
   B.X([-5.1,0,0],[.12,1.0,1.0],{f:COL.teal,a:.5});B.X([-1.1,0,0],[.12,1.0,1.0],{f:COL.teal,a:.3});
   ZA(B,-1.0,0,.4,0,COL.red,2.6);ZB(B,-.3,.45,'λ = 632.8 nm (CW)',{sz:15,c:COL.red});
   ZB(B,-3.1,1.1,'He + Ne discharge tube',{sz:14,c:COL.pink});ZT(B,-3.1,-.85,'discharge pumps the He',{b:1,c:COL.gold});
   [-1.6,-2.3,-3.0,-3.7].forEach(y=>B.X([-2.7,y-.06,0],[3.6,.1,.9],{f:COL.teal,a:.3}));
   [['E₃: He metastable',-1.6],['E₂: upper lasing',-2.3],['E₁: lower (empty)',-3.0],['E₀: ground',-3.7]].forEach(q=>ZT(B,-4.85,q[1],q[0],{sz:13,b:1,c:COL.teal,a:'right'}));
   ZA(B,-4.2,-3.7,-4.2,-1.6,COL.gold,2.2);ZA(B,-1.4,-1.6,-1.4,-2.3,COL.gray,1.6,{d:[5,4]});ZA(B,-1.4,-2.35,-1.4,-2.95,COL.red,2.2);ZA(B,-1.4,-3.05,-1.4,-3.65,COL.gray,1.4,{d:[5,4]});
   ZT(B,-3.5,-2.65,'discharge pump',{sz:13,c:COL.gold,b:1});ZT(B,-.7,-1.95,'He → Ne transfer',{sz:13,c:COL.gray});ZT(B,-.65,-2.65,'lasing',{sz:13,c:COL.red,b:1});ZT(B,-.45,-3.35,'fast to ground',{sz:13,c:COL.gray});
   ZP(B,3.9,1.9,4.6,COL.pink,'He–Ne LASER (4-LEVEL)',['He energises, Ne lases','λ = 632.8 nm, continuous wave']);
   ZP(B,3.9,.15,4.6,COL.gold,'WHY SO LITTLE PUMP?',['lower lasing level is','EMPTY → inversion cheap','(low pump power)']);
   ZP(B,3.9,-2.05,4.6,COL.teal,'USE',['labs, barcode, alignment','holography']);
   B.dyn((t,b)=>{const p=.5+.5*Math.sin(t*7),k=(t%4)/4;
    cylx(b,-5.0,-1.2,.2,{f:COL.gold,a:.1+.3*p});
    ZD(b,-5.0+3.8*abs(Math.sin(2.2*t)),0,0,COL.gold,.14);
    b.A([-1.0,0,0],[.4,0,0],{c:COL.red,w:1.5+2*p});
    if(k<.3)ZD(b,-4.2,lerp(-3.7,-1.6,k/.3),COL.gold,.18);
    else if(k<.45)ZD(b,lerp(-4.2,-1.4,(k-.3)/.15),-1.6,COL.gold,.18);
    else if(k<.62)ZD(b,-1.4,lerp(-1.6,-2.3,(k-.45)/.17),COL.red,.18);
    else if(k<.8)ZD(b,-1.4,lerp(-2.3,-3.0,(k-.62)/.18),COL.blue,.18);
    else if(k<.92)ZD(b,-1.4,lerp(-3.0,-3.7,(k-.8)/.12),COL.blue,.18);
    else ZD(b,lerp(-1.4,-4.2,(k-.92)/.08),-3.7,COL.blue,.16)});
  }},
 {conv:true,tp:6,t:'Semiconductor laser and the resonator: gain beats loss',
  d:'The GaAs semiconductor laser fits in a forward-biased junction diode about a millimetre across: electrons and holes recombine at the junction and emit photons whose wavelength is set by the band gap, λ ≈ 840 nm. Uses: CD/DVD, fibre links, printers. The optical resonator — two mirrors, one partly transmitting — feeds photons back through the medium; when gain exceeds loss the light builds into oscillation and leaves through the partial mirror.',
  draw(B,i){
   B.X([-3.2,.27,0],[4,.46,1.2],{f:COL.pink,a:.3});B.X([-3.2,-.27,0],[4,.46,1.2],{f:COL.blue,a:.3});B.X([-3.2,0,0],[4,.06,1.2],{f:COL.gold,a:.5});
   B.X([-5.3,0,0],[.1,1.1,1.2],{f:COL.teal,a:.5});B.X([-1.1,0,0],[.1,1.1,1.2],{f:COL.teal,a:.3});
   ZA(B,-1.0,0,.6,0,COL.red,2.6);ZB(B,-.2,.45,'λ ≈ 840 nm',{sz:15,c:COL.red});ZT(B,-.2,.82,'band gap sets λ',{sz:13,c:COL.gray});
   ZB(B,-3.2,.72,'p-type  (+)',{sz:14,c:COL.pink});ZB(B,-3.2,-.72,'n-type  (−)',{sz:14,c:COL.blue});
   ZB(B,-3.2,1.2,'forward-biased junction',{sz:15,c:COL.ink});
   ZT(B,-3.2,-1.15,'e⁻ + h⁺ recombine',{sz:14,c:COL.gold,b:1});ZT(B,-3.2,-1.5,'at the junction → light',{sz:14,c:COL.gold,b:1});
   ZT(B,-5.3,-.72,'mirror',{sz:13,c:COL.teal});ZT(B,0,-1.15,'partial mirror',{sz:13,c:COL.teal});
   ZP(B,3.9,1.9,4.6,COL.gold,'SEMICONDUCTOR (GaAs)',['forward-biased junction','e⁻ + h⁺ recombine →','photons; λ from the gap','≈ 840 nm; size ≈ mm']);
   ZP(B,3.9,-.75,4.6,COL.red,'USE',['CD/DVD, fibre, printers']);
   ZP(B,3.9,-2.05,4.6,COL.teal,'OPTICAL RESONATOR',['two mirrors, one output;','photons fed back: gain >','loss → lasing']);
   B.dyn((t,b)=>{const u=(t%3)/3,x=-4.9+3.6*u;
    ZD(b,x,lerp(-.45,.02,Math.min(1,u*3)),COL.blue,.12);ZD(b,x+.4,lerp(.45,.02,Math.min(1,u*3)),COL.pink,.12);
    const v=Math.max(0,(u-.3)/.7);ZD(b,-4.9+3.6*v,0,COL.gold,.15);
    const p=.5+.5*Math.sin(t*8);b.A([-1.0,0,0],[.6,0,0],{c:COL.red,w:1.5+2*p})});
  }}
);
(PACK['phy:1']=PACK['phy:1']||[]).push(
 {conv:true,tp:7,t:'Optical fibre: light bounces by total internal reflection',
  d:'An optical fibre is a glass core of refractive index n₁ wrapped in cladding of lower index n₂. A ray inside the core that meets the boundary at more than the critical angle, sinθc = n₂/n₁, is totally internally reflected — nothing is lost at the bounce — and it zigzags along the fibre for kilometres. The whole of fibre communication rests on this one condition: n₁ > n₂ and an angle at the boundary larger than θc.',
  draw(B,i){
   cylx(B,-5.6,.4,.75,{f:COL.teal,a:.14});cylx(B,-5.6,.4,.45,{f:COL.blue,a:.35});
   B.T([-1.9,0,.5],'CORE  n₁ > n₂',{sz:15,b:1,c:COL.blue});
   ZB(B,-5.2,1.05,'cladding n₂',{sz:14,c:COL.teal});ZB(B,-.6,-1.05,'cladding n₂',{sz:14,c:COL.teal});
   const zp=[];for(let k=0;k<=9;k++)zp.push([-5.6+.66*k,k%2?-.4:(k?.4:0)]);
   ZL(B,zp,COL.red,2.4);
   ZL(B,[[-4.28,-.75],[-4.28,.2]],COL.gray,1.4,{d:[5,4]});ZB(B,-4.05,-.05,'θ',{sz:15,c:COL.ink});
   ZB(B,-1.6,1.68,'total internal',{sz:15,c:COL.red});ZB(B,-1.6,1.33,'reflection',{sz:15,c:COL.red});ZT(B,-3.6,-1.5,'θ > critical angle θc',{c:COL.ink,b:1});
   ZP(B,3.9,1.9,4.6,COL.blue,'TIR CONDITION',['angle at the boundary > θc','sinθc = n₂/n₁','needs n₁ > n₂']);
   ZP(B,3.9,-.3,4.6,COL.gold,'AT EVERY BOUNCE',['reflected wholly back','into the core: no loss']);
   ZP(B,3.9,-2.05,4.6,COL.teal,'PROPAGATION',['light enters the core,','bounces along it by TIR']);
   B.dyn((t,b)=>{const u=(t%3)/3,k=Math.min(8,Math.floor(u*9)),f=u*9-k;
    ZD(b,lerp(zp[k][0],zp[k+1][0],f),lerp(zp[k][1],zp[k+1][1],f),0,COL.gold,.16);
    cylx(b,-5.6,.4,.45,{f:COL.blue,a:.08+.12*(.5+.5*Math.sin(t*4))})});
  }},
 {conv:true,tp:7,t:'Acceptance angle and NA: the standard numerical chain',
  d:'The acceptance cone is the entry-side view of the same geometry: rays arriving within θa refract into the core at angles that still exceed θc, so they stay guided, and sinθa = √(n₁² − n₂²) = NA, the light-gathering power — a larger NA gathers more light. Standard numerical: with n₁ = 1.50 and n₂ = 1.47, NA = √(1.50² − 1.47²) = √0.0891 ≈ 0.30, so θa = sin⁻¹(0.30) ≈ 17.4°. Quote n₁ and n₂ first, then compute; lab LE-5 measures NA of a given fibre.',
  draw(B,i){
   B.C([.6,0,0],.6,{n:'x',f:COL.blue,a:.5,c:COL.blue,w:2});B.C([.6,0,0],.95,{n:'x',f:COL.teal,a:.15,c:COL.teal,w:1.4});
   ZL(B,[[.6,0,0],[-3.6,0,0]],COL.gray,1.2,{d:[5,4]});
   B.C([-2.6,0,0],1.4,{n:'x',c:COL.gold,w:2});
   for(let j=0;j<8;j++)ZL(B,b0(j),COL.gold,1.2)
   ZB(B,-1.4,1.9,'acceptance cone',{sz:15,c:COL.gold});ZB(B,-.3,.4,'θa',{sz:15,c:COL.red});
   ZT(B,-1.4,-1.8,'light entering within',{c:COL.ink});ZT(B,-1.4,-2.15,'the cone stays guided',{c:COL.ink});ZT(B,-1.4,-2.5,'by TIR',{c:COL.ink});ZT(B,-1.4,-2.95,'lab LE-5 (virtual): NA',{sz:13,c:COL.gray});
   ZP(B,3.9,1.9,4.6,COL.gold,'GIVEN',['n₁ = 1.50,   n₂ = 1.47']);
   ZP(B,3.9,.6,4.6,COL.teal,'NA = sinθa',['sinθa = √(n₁² − n₂²) = NA','= √(1.50² − 1.47²)','= √0.0891 ≈ 0.30']);
   ZP(B,3.9,-1.6,4.6,COL.red,'ACCEPTANCE ANGLE',['θa = sin⁻¹(0.30) ≈ 17.4°','bigger NA → more light']);
   function b0(j){const a=j/8*2*PI;return[[.6,0,0],[-2.6,1.4*cos(a),1.4*sin(a)]]}
   B.dyn((t,b)=>{const a=t*.8;ZL(b,[[.6,0,0],[-2.6,1.4*cos(a),1.4*sin(a)]],COL.red,2.6);
    const u=(t%2)/2;ZD(b,lerp(.6,-2.6,u),1.4*u*cos(a),1.4*u*sin(a),COL.red,.16);
    b.C([-2.6,0,0],1.4,{n:'x',c:COL.gold,w:1.2+.1*(2+2*Math.sin(t*5))})});
  }},
 {conv:true,tp:8,t:'Types of fibre: single-mode, step-index, graded-index',
  d:'The three types trade bandwidth against ease. A single-mode fibre has a tiny core (≈ 9 µm) carrying one path: no modal dispersion and the longest links, but it needs laser sources and precise joints. A step-index multimode fibre has a sharp core step and many paths of different lengths, so pulses smear (modal dispersion). A graded-index fibre makes n fall outward so the paths are nearly equal. Attenuation comes from absorption, Rayleigh scattering and bending.',
  draw(B,i){
   const ys=[1.3,.1,-1.1],x0=-5.6,x1=-1.0;
   ZCX(B,x0,x1,.45,ys[0],{f:COL.teal,a:.14});ZCX(B,x0,x1,.12,ys[0],{f:COL.blue,a:.4});
   ZL(B,[[x0,ys[0],0],[x1,ys[0],0]],COL.red,2.4);
   ZB(B,-.4,ys[0],'single-mode',{sz:15,c:COL.ink});ZT(B,-.4,ys[0]-.35,'tiny core ≈ 9 µm,',{sz:14});ZT(B,-.4,ys[0]-.7,'one path',{sz:14});
   ZCX(B,x0,x1,.45,ys[1],{f:COL.teal,a:.14});ZCX(B,x0,x1,.3,ys[1],{f:COL.blue,a:.4});
   const zz=[];for(let k=0;k<=6;k++)zz.push([x0+(x1-x0)*k/6,ys[1]+(k%2?-.26:.26)]);
   ZL(B,zz,COL.red,2);ZL(B,[[x0,ys[1],0],[x1,ys[1],0]],COL.gold,2);
   ZB(B,-.4,ys[1],'step-index multimode',{sz:15,c:COL.ink});ZT(B,-.4,ys[1]-.35,'sharp step → dispersion',{sz:14});
   ZCX(B,x0,x1,.45,ys[2],{f:COL.teal,a:.14});ZCX(B,x0,x1,.3,ys[2],{f:COL.blue,a:.25});ZCX(B,x0,x1,.15,ys[2],{f:COL.blue,a:.3});
   B.F(u=>[x0+(x1-x0)*u,ys[2]+.24*sin(6*PI*u),0],0,1,{c:COL.red,w:2});B.F(u=>[x0+(x1-x0)*u,ys[2]-.24*sin(6*PI*u),0],0,1,{c:COL.gold,w:2});
   ZB(B,-.4,ys[2],'graded-index multimode',{sz:15,c:COL.ink});ZT(B,-.4,ys[2]-.35,'n falls outward →',{sz:14});ZT(B,-.4,ys[2]-.7,'nearly equal paths',{sz:14});
   ZP(B,-2.3,-2.3,6.6,COL.teal,'ATTENUATION (LOSS)',['absorption + Rayleigh','scattering, bending loss']);
   ZP(B,3.9,1.9,4.6,COL.gold,'SINGLE-MODE',['no modal dispersion,','longest links, but needs','laser + precise joints']);
   ZP(B,3.9,-.3,4.6,COL.red,'STEP-INDEX MULTIMODE',['many paths of different','lengths → pulses smear','(modal dispersion)']);
   ZP(B,3.9,-2.3,4.6,COL.green,'GRADED-INDEX',['n falls outward → paths','nearly equal → faster']);
   B.dyn((t,b)=>{const u=(t%3)/3;
    ZD(b,lerp(x0,x1,u),ys[0],0,COL.red,.15);
    const k=Math.min(5,Math.floor(u*6)),f=u*6-k;ZD(b,lerp(zz[k][0],zz[k+1][0],f),lerp(zz[k][1],zz[k+1][1],f),0,COL.red,.15);
    ZD(b,lerp(x0,x1,u*.8),ys[1],0,COL.gold,.15);
    ZD(b,lerp(x0,x1,u),ys[2]+.24*sin(6*PI*u),0,COL.red,.15);ZD(b,lerp(x0,x1,u),ys[2]-.24*sin(6*PI*u),0,COL.gold,.15)});
  }}
);
(PACK['phy:1']=PACK['phy:1']||[]).push(
 {conv:true,tp:10,t:'Fibre in the field: four application areas',
  d:'Organise the applications by the five advantages: enormous bandwidth, low loss of about 0.2 dB/km, immunity to electromagnetic interference, security against tapping and lightness. They explain telecom backbone, fibre-to-the-home, endoscopes (light in, image out), laser-surgery fibres, jam-proof defence links and fibre gyros, and in-machine sensors. Communication in one breath: bandwidth, low loss, EMI immunity, security, lightness — five nouns, five marks.',
  draw(B,i){
   ZCX(B,-5.8,.6,.26,0,{f:COL.teal,a:.14});ZCX(B,-5.8,.6,.14,0,{f:COL.blue,a:.4});
   const bx=(x,y,c,title,lines)=>{B.X([x,y,0],[2.6,1.5,.4],{f:c,a:.2});ZB(B,x,y+.5,title,{sz:15,c});lines.forEach((q,k)=>ZT(B,x,y+.12-.36*k,q,{sz:13}))};
   bx(-4.4,1.45,COL.gold,'COMMUNICATION',['backbone + FTTH','THz bandwidth,','≈ 0.2 dB/km loss']);
   bx(-1.2,1.45,COL.pink,'MEDICAL',['endoscopy bundles:','light in, image out;','laser surgery fibres']);
   bx(-4.4,-1.95,COL.teal,'DEFENCE',['periscopes,','fibre-gyro guidance,','jam-proof secure links']);
   bx(-1.2,-1.95,COL.green,'INDUSTRY',['harsh environments:','temperature, pressure,','strain inside machines']);
   [[-4.4,1],[-1.2,1],[-4.4,-1],[-1.2,-1]].forEach(q=>ZA(B,q[0],.3*q[1],q[0],.62*q[1],COL.ink,1.6));
   ZP(B,3.9,1.9,4.6,COL.gold,'WHY FIBRE: FIVE NOUNS',['bandwidth, low loss,','EMI immunity, security,','lightness — five marks']);
   ZP(B,3.9,-.3,4.6,COL.teal,'COMMUNICATION',['THz bandwidth','low loss ≈ 0.2 dB/km','no EMI, light weight,','secure vs tapping']);
   B.dyn((t,b)=>{const u=(t%2)/2;ZD(b,lerp(-5.8,.6,u),0,0,COL.gold,.13);
    const k=Math.floor(t/1.4)%4,q=[[-4.4,1.45],[-1.2,1.45],[-4.4,-1.95],[-1.2,-1.95]][k];
    b.P([[q[0]-1.36,q[1]-.81,.21],[q[0]+1.36,q[1]-.81,.21],[q[0]+1.36,q[1]+.81,.21],[q[0]-1.36,q[1]+.81,.21]],{c:COL.red,w:3,f:COL.red,a:.08})});
  }},
 {conv:true,tp:10,t:'Fibre-optic sensor: the measurand modifies the light',
  d:'In a fibre-optic sensor the quantity to be measured acts on the guided light itself — it changes the intensity, phase, wavelength or polarization — and a detector reads the change: bending loss senses pressure, a Bragg-grating wavelength shift senses strain or temperature. The fibre is both the transmission line and the transducer. It carries no current: no sparks (intrinsically safe), EMI-immune, so it works inside microwave ovens, transformers and reactors.',
  draw(B,i){
   B.X([-5.5,0,0],[.8,.7,.7],{f:COL.gold,a:.3});B.X([1.5,0,0],[.8,.7,.7],{f:COL.green,a:.3});
   ZB(B,-5.5,-.65,'source',{sz:14,c:COL.gold});ZB(B,1.5,-.65,'detector',{sz:14,c:COL.green});
   ZCX(B,-5.1,-.7,.22,0,{f:COL.teal,a:.14});ZCX(B,-5.1,-.7,.12,0,{f:COL.blue,a:.4});ZCX(B,.1,1.1,.22,0,{f:COL.teal,a:.14});ZCX(B,.1,1.1,.12,0,{f:COL.blue,a:.4});
   const bend=u=>[-.7+.8*u,-.28*sin(PI*u),0];B.F(u=>bend(u),0,1,{c:COL.teal,w:9});B.F(u=>bend(u),0,1,{c:COL.blue,w:4});
   for(let j=0;j<5;j++)B.X([-2.6+.2*j,0,0],[.06,.3,.3],{f:COL.gold,a:.6});
   ZB(B,-2.2,.62,'Bragg grating',{sz:14,c:COL.gold});ZT(B,-2.2,-.62,'strain or heat shifts λ',{sz:13,c:COL.gray});
   ZA(B,-3.1,.95,-2.6,.4,COL.red,1.8);ZA(B,-1.3,.95,-1.8,.4,COL.red,1.8);ZT(B,-2.2,1.15,'strain',{sz:13,c:COL.red,b:1});
   ZA(B,-.3,1.0,-.3,-.1,COL.red,2);ZB(B,.3,.9,'pressure',{sz:14,c:COL.red});ZT(B,-.3,-.72,'bend → intensity drops',{sz:13,c:COL.gray});
   ZB(B,-4.0,1.8,'the measurand modifies',{sz:15,c:COL.ink});ZB(B,-4.0,1.45,'the light in the fibre',{sz:15,c:COL.ink});
   ZP(B,4.3,1.9,3.6,COL.gold,'WHAT CHANGES',['intensity, phase,','wavelength, polarization']);
   ZP(B,4.3,.15,3.6,COL.red,'EXAMPLES',['bending loss → pressure','Bragg shift → strain','read out at the detector']);
   ZP(B,4.3,-2.0,3.6,COL.teal,'VS ELECTRONIC SENSORS',['no sparks, EMI-immune:','works in microwave ovens','and reactors']);
   B.dyn((t,b)=>{const u=(t%3)/3,x=lerp(-5.1,1.1,u),y=x>-.7&&x<.1?-.28*sin(PI*(x+.7)/.8):0;
    const p=.5+.5*Math.sin(t*7);b.A([-.3,1.0,0],[-.3,-.1,0],{c:COL.red,w:1.2+1.6*p});
    ZD(b,x,y,0,x<-2.1?COL.gold:COL.red,x>.1?.09:.14)});
  }}
);
(PACK['phy:2']=PACK['phy:2']||[]).push(
 {conv:true,tp:0,t:"Gauss's law: flux through any closed surface is Q/ε₀",
  d:"Gauss's law is bookkeeping that turns symmetry into field values: the flux of E through any closed surface equals the enclosed charge over ε₀, ∮E·dA = Q/ε₀. Choose the Gaussian surface to match the symmetry — a sphere for a point charge, a cylinder for a wire, a slab for a sheet — and E falls out: E = Q/4πε₀r² for a sphere and E = σ/2ε₀ for an infinite sheet. Trap: the law holds for any closed surface, but only a symmetric one makes the sum easy.",
  draw(B,i){
   const c=[-2.6,0,0],r=1.6;
   B.C(c,r,{n:'y',c:COL.teal,w:1.2,d:[6,4]});B.C(c,r,{n:'x',c:COL.teal,w:1.4});B.C(c,r,{n:'z',c:COL.teal,w:1.8});
   const dirs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0],[.7,-.5,.5],[-.7,.5,-.5]];
   dirs.forEach(d=>{const n=v3.norm(d);B.A(v3.add(c,v3.mul(n,r)),v3.add(c,v3.mul(n,2.2)),{c:COL.red,w:2.2})});
   ZD(B,c[0],c[1],c[2],COL.red,.22);B.T([-2.6,.55,0],'+Q',{sz:18,b:1,c:COL.red});
   ZD(B,-1.62,1.13,.57,COL.gold,.12);ZB(B,-.85,1.4,'dA',{sz:15,c:COL.gold});
   ZB(B,-2.6,-2.25,'Gaussian surface',{sz:15,c:COL.teal});ZT(B,-2.6,-2.6,'flux of E through it',{sz:14,c:COL.ink});
   ZP(B,3.9,1.9,4.6,COL.red,"GAUSS'S LAW",['∮ E·dA = Q/ε₀','flux: ANY closed surface','= enclosed charge / ε₀']);
   ZP(B,3.9,-.3,4.6,COL.teal,'MATCH THE SYMMETRY',['sphere → point charge','cylinder → wire','slab → sheet']);
   ZP(B,3.9,-2.45,4.6,COL.gold,'RESULTS',['sphere: E = Q/4πε₀r²','sheet: E = σ/2ε₀']);
   B.dyn((t,b)=>{const a=t*1.2,p=.5+.5*Math.sin(t*5);
    dirs.forEach(d=>{const n=v3.norm(d);b.A(v3.add(c,v3.mul(n,r)),v3.add(c,v3.mul(n,2.2)),{c:COL.gold,w:1.2+2*p})});
    ZD(b,c[0]+r*cos(a),c[1],c[2]+r*sin(a),COL.gold,.16)});
  }},
 {conv:true,tp:1,t:'Dielectric in a capacitor: E falls to E/κ, C rises by κ',
  d:"A dielectric between the plates polarises: its molecules are dipoles that align against the applied field, so bound surface charges cancel part of E and the field inside the slab drops to E/κ (κ = relative permittivity). The same charge now needs less voltage, so the capacitance rises from C₀ = ε₀A/d to C = κC₀ = κε₀A/d. State both jobs of the dielectric: it multiplies C by κ AND raises the breakdown voltage of the gap.",
  draw(B,i){
   B.X([-2.4,1.0,0],[4.2,.16,1.6],{f:COL.teal,a:.4});B.X([-2.4,-1.0,0],[4.2,.16,1.6],{f:COL.teal,a:.4});
   for(let j=0;j<4;j++){ZB(B,-4.1+j*1.1,1.0,'+',{sz:18,c:COL.red});ZB(B,-4.1+j*1.1,-1.0,'−',{sz:18,c:COL.blue})}
   ZB(B,-5.05,1.0,'+Q',{sz:15,c:COL.red});ZB(B,-5.05,-1.0,'−Q',{sz:15,c:COL.blue});
   for(let j=0;j<6;j++)ZA(B,-4.3+j*.8,-.9,-4.3+j*.8,.9,COL.red,2);
   ZT(B,-4.78,0,'E₀',{b:1,c:COL.red});
   ZB(B,-2.4,1.5,'plate (+)',{sz:14,c:COL.teal});ZB(B,-2.4,-1.62,'dielectric slab (κ)',{sz:14,c:COL.blue});ZT(B,-2.4,-1.97,'dipoles align against E',{sz:14,c:COL.ink});
   ZP(B,3.9,1.9,4.6,COL.gold,'VACUUM',['C₀ = ε₀A/d']);
   ZP(B,3.9,.6,4.6,COL.blue,'WITH DIELECTRIC',['dipoles align against E','E inside drops to E/κ','C = κC₀ = κε₀A/d','κ multiplies C']);
   ZP(B,3.9,-2.0,4.6,COL.red,"DIELECTRIC'S TWO JOBS",['multiplies C by κ','AND raises the breakdown','voltage — state both']);
   B.dyn((t,b)=>{const u=t%6,z=u<4.5?2.2*(1-Math.min(1,u/2)):2.2*((u-4.5)/1.5),al=Math.min(1,Math.max(0,(u-1.2)/1.5));
    b.X([-2.4,0,z],[4.0,1.7,1.2],{f:COL.blue,a:.18});
    for(let i=0;i<4;i++)for(let k=0;k<2;k++){const x=-4.0+i*1.1,y=-.45+k*.9,th=(1-al)*(i%2?.9:-.9),sx=.2*sin(th),cy=.2*cos(th);
     b.L([[x-sx,y-cy,z+.62],[x+sx,y+cy,z+.62]],{c:COL.ink,w:2});b.D([x+sx,y+cy,z+.62],.07,{f:COL.blue});b.D([x-sx,y-cy,z+.62],.07,{f:COL.red})}});
  }},
 {conv:true,tp:1,t:'Capacitor exam numbers: energy, series, parallel, κ',
  d:'The number panel to memorise: C = κε₀A/d, stored energy U = ½CV² = ½QV, energy density ½ε₀κE², and the combination rules, which run opposite to resistors — capacitors add directly in parallel, C = ΣCᵢ, and reciprocally in series, 1/C = Σ 1/Cᵢ. Lab LE-6 measures the dielectric constant of a given material as κ = C/C₀. With a battery still connected, inserting a slab keeps V fixed: C and ½CV² rise by κ and the battery supplies extra charge.',
  draw(B,i){
   const pl=(x,y)=>B.X([x,y,0],[1.4,.1,.9],{f:COL.teal,a:.4});
   pl(-4.3,1.4);pl(-4.3,1.0);pl(-4.3,.4);pl(-4.3,0);
   ZL(B,[[-3.6,1.0],[-3.6,.4]],COL.ink,2);ZL(B,[[-5.0,1.4],[-5.0,1.7]],COL.ink,2);ZL(B,[[-5.0,0],[-5.0,-.3]],COL.ink,2);
   ZB(B,-5.45,1.2,'C₁',{sz:14,c:COL.teal});ZB(B,-5.45,.2,'C₂',{sz:14,c:COL.teal});
   ZB(B,-4.3,-.7,'SERIES',{sz:15,c:COL.teal});ZB(B,-4.3,-1.1,'1/C = Σ 1/Cᵢ',{sz:15,c:COL.red});
   pl(-2.2,.9);pl(-2.2,.3);pl(-1.0,.9);pl(-1.0,.3);
   ZL(B,[[-2.9,.95],[-.3,.95]],COL.ink,2);ZL(B,[[-2.9,.25],[-.3,.25]],COL.ink,2);
   ZB(B,-2.2,.6,'C₁',{sz:13,c:COL.teal});ZB(B,-1.0,.6,'C₂',{sz:13,c:COL.teal});
   ZB(B,-1.6,-.7,'PARALLEL',{sz:15,c:COL.teal});ZB(B,-1.6,-1.1,'C = Σ Cᵢ',{sz:15,c:COL.red});
   ZP(B,-2.9,-1.6,5.8,COL.gold,'ENERGY',['U = ½CV² = ½QV','energy density = ½ε₀κE²']);
   ZP(B,3.9,1.9,4.6,COL.red,'EXAM NUMBERS',['C = κε₀A/d','U = ½CV² = ½QV','energy density = ½ε₀κE²']);
   ZP(B,3.9,-.3,4.6,COL.teal,'COMBINATIONS',['series: 1/C = Σ 1/Cᵢ','parallel: C = Σ Cᵢ','(opposite to resistors)']);
   ZP(B,3.9,-2.45,4.6,COL.gold,'LAB LE-6',['measure κ of a given','dielectric material','κ = C/C₀']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3,y=[1.1,-1.0,-3.15][k];ZD(b,3.9,y,COL.red,.14);
    const p=.1+.06*Math.sin(t*6);
    [[-4.3,1.46],[-4.3,1.06],[-4.3,.46],[-4.3,.06]].forEach(q=>{b.D([q[0],q[1],.5],p,{f:COL.red});b.D([q[0],q[1],-.5],p,{f:COL.red})});
    [[-2.2,.96],[-1.0,.96],[-2.2,.36],[-1.0,.36]].forEach(q=>{b.D([q[0],q[1],.5],p,{f:COL.blue});b.D([q[0],q[1],-.5],p,{f:COL.blue})})});
  }}
);
(PACK['phy:2']=PACK['phy:2']||[]).push(
 {conv:true,tp:3,t:'Dia, para, ferro: classify by the response to a field',
  d:'Materials are classified by their susceptibility χ = M/H. Diamagnets acquire a magnetisation opposite to the field: χ is tiny and negative, they are weakly repelled and move to weaker field — Cu, Bi, water, superconductors (perfect diamagnets). Paramagnets align weakly with the field and only while it acts: χ small and positive — Al, O₂, Pt. Ferromagnets align strongly through domains, χ ≫ 1, and remember the field (hysteresis) — Fe, Co, Ni.',
  draw(B,i){
   const col=[[-4.2,'DIAMAGNETIC',COL.blue,'weakly OPPOSES the field','χ tiny negative','moves to weaker field','Cu, Bi, water,','superconductors'],
              [0,'PARAMAGNETIC',COL.teal,'weakly ALIGNS with B','χ small positive','only while B acts','Al, O₂, Pt'],
              [4.2,'FERROMAGNETIC',COL.red,'strongly, via domains','χ large positive','retains it (hysteresis)','Fe, Co, Ni,','Alnico magnets']];
   col.forEach(q=>{const x=q[0];B.X([x,.9,0],[2.2,1.0,1.0],{f:q[2],a:.18});
    ZB(B,x,1.9,q[1],{sz:16,c:q[2]});ZT(B,x,.1,q[3],{sz:14,c:q[2],b:1});ZT(B,x,-.3,q[4],{sz:14});ZT(B,x,-.7,q[5],{sz:14});ZT(B,x,-1.1,q[6],{sz:13,c:COL.gray});if(q[7])ZT(B,x,-1.45,q[7],{sz:13,c:COL.gray})});
   ZC(B,0,-1.95,7.0,.7,COL.gold,.25);ZB(B,0,-1.95,'χ = M / H   (susceptibility)',{sz:17,c:COL.ink});
   ZT(B,6.0,1.5,'applied field B₀ →',{sz:13,c:COL.gold,a:'right'});
   B.dyn((t,b)=>{const p=.5+.5*cos(2*PI*t/6);
    col.forEach((q,k)=>{const x=q[0];[-1.5,0,1.5].forEach(dx=>{b.A([x+dx-.7,.9,.55],[x+dx+.7,.9,.55],{c:COL.gold,w:.8+2.4*p})});
     const len=k===0?-.3*p:k===1?.35*p:.9*Math.max(p,.75),n=Math.abs(len)>.05?3:0;
     for(let j=0;j<n;j++){const y=.6+.3*j;b.A([x-len,y,.55],[x+len,y,.55],{c:COL.red,w:2.4})}})});
  }},
 {conv:true,tp:3,t:'Ferromagnetic domains: random, aligned, then remanence',
  d:'Ferromagnets owe their huge χ to domains — regions that are magnetised internally already. Unmagnetised, the domains point randomly and the net magnetisation is zero. Apply a field and the domains aligned with it grow at the expense of the others until the sample saturates. Remove the field and the alignment largely remains: remanence, and the B–H curve traces a hysteresis loop — the material remembers its field history.',
  draw(B,i){
   const x0=-5.4,x1=-1.0,y0=-1.0,y1=1.0;
   B.X([-3.2,0,0],[4.4,2.0,1.0],{f:COL.teal,a:.12});
   for(let i=1;i<4;i++)ZL(B,[[x0+i*1.1,y0,.5],[x0+i*1.1,y1,.5]],COL.teal,1.2);ZL(B,[[x0,0,.5],[x1,0,.5]],COL.teal,1.2);
   ZB(B,-3.2,1.6,'ferromagnetic sample',{sz:15,c:COL.teal});
   ZT(B,-3.2,-1.5,'unmagnetised: random',{sz:14});ZT(B,-3.2,-1.85,'domains → net zero',{sz:14});ZT(B,-3.2,-2.2,'field on: domains align',{sz:14});ZT(B,-3.2,-2.55,'and GROW → saturation',{sz:14});ZT(B,-3.2,-2.9,'field off: remanence',{sz:14});ZT(B,-3.2,-3.25,'remains (hysteresis)',{sz:14});
   const c=[3.4,-.8],sc=1.25,f=(h,bb)=>[c[0]+h*sc,c[1]+bb*sc,0];
   ZL(B,[f(-2.2,0),f(2.2,0)],COL.gray,1.4);ZL(B,[f(0,-1.4),f(0,1.5)],COL.gray,1.4);
   B.F(u=>f(u,1.1*Math.tanh(1.5*(u-.6))),-1.9,1.9,{c:COL.red,w:2.4,seg:40});B.F(u=>f(u,1.1*Math.tanh(1.5*(u+.6))),1.9,-1.9,{c:COL.blue,w:2.4,seg:40});
   ZB(B,3.4,1.9,'hysteresis loop',{sz:16,c:COL.red});
   ZT(B,3.05,.75,'B',{sz:14,c:COL.gray,b:1});ZT(B,5.9,-1.3,'H →',{sz:14,c:COL.gray});
   ZT(B,5.0,.72,'saturation',{sz:13,c:COL.ink});ZT(B,4.0,.25,'Bᵣ remanence',{sz:13,c:COL.ink});ZT(B,4.2,-1.12,'Hc',{sz:13,c:COL.ink});ZT(B,2.6,-1.12,'−Hc',{sz:13,c:COL.ink});
   B.dyn((t,b)=>{const k=Math.floor(t/2)%3;let al=0,field=0;
    if(k===1){al=Math.min(1,(t%2)/1.2);field=1}else if(k===2){al=1;field=0}
    for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=x0+.55+i*1.1,y=-.5+j*1.0,ra=[.3,2.2,-1.0,1.4,-2.5,.8,-.4,2.8][i*2+j],an=lerp(ra,0,al),l=.35+.2*al;
     b.A([x-l*cos(an),y-l*sin(an),.55],[x+l*cos(an),y+l*sin(an),.55],{c:COL.red,w:2.4})}
    b.A([x0,1.3,.5],[x1,1.3,.5],{c:COL.gold,w:1+3*field});
    const u=(t%4)/4,h=u<.5?lerp(-1.9,1.9,u*2):lerp(1.9,-1.9,(u-.5)*2),bb=u<.5?1.1*Math.tanh(1.5*(h-.6)):1.1*Math.tanh(1.5*(h+.6));ZD(b,c[0]+h*sc,c[1]+bb*sc,COL.gold,.15)});
  }},
 {conv:true,tp:3,t:'Classify from data: χ < 0 dia, 0 < χ ≪ 1 para, χ ≫ 1 ferro',
  d:'The exam skill is reading data. χ < 0 → diamagnetic; 0 < χ ≪ 1 → paramagnetic; χ ≫ 1 → ferromagnetic, with μᵣ = 1 + χ and B = μ₀μᵣH linking χ to B. Above the Curie temperature heat destroys the domain order and ferro becomes para. Example: χ = −2×10⁻⁵ is diamagnetic (water, bismuth): it is weakly pushed from stronger to weaker field. One-liner: diamagnetic repels, paramagnetic weakly follows, ferromagnetic remembers.',
  draw(B,i){
   const y=-.3;
   ZL(B,[[-6.0,y],[6.0,y]],COL.gray,1.6);
   ZC(B,-4.3,y,3.2,1.2,COL.blue,.2);ZC(B,-.3,y,4.6,1.2,COL.teal,.2);ZC(B,4.3,y,3.2,1.2,COL.red,.2);
   ZB(B,-4.3,y+.3,'χ < 0 → dia',{sz:16,c:COL.blue});ZB(B,-.3,y+.3,'0 < χ ≪ 1 → para',{sz:16,c:COL.teal});ZB(B,4.3,y+.3,'χ ≫ 1 → ferro',{sz:16,c:COL.red});
   ZT(B,-4.3,y-.25,'repelled',{sz:13,c:COL.gray});ZT(B,-.3,y-.25,'weakly follows',{sz:13,c:COL.gray});ZT(B,4.3,y-.25,'remembers',{sz:13,c:COL.gray});
   ZT(B,-5.9,y+.95,'χ = M / H →',{sz:14,c:COL.gray,a:'left'});
   ZC(B,0,1.5,9.0,.7,COL.gold,.25);ZB(B,0,1.5,'μᵣ = 1 + χ     B = μ₀ μᵣ H',{sz:18,c:COL.ink});
   ZP(B,-3.1,-1.9,5.8,COL.teal,'CURIE TEMPERATURE',['above it ferro → para','(heat destroys domains)']);
   ZP(B,3.1,-1.9,5.8,COL.red,'e.g. χ = −2×10⁻⁵',['χ < 0 → diamagnetic','pushed to weaker field','(water, bismuth)']);
   B.dyn((t,b)=>{const u=(t%6)/6,x=u<1/3?lerp(-5.8,-3.0,u*3):u<2/3?lerp(-2.5,2.0,(u-1/3)*3):lerp(2.8,5.8,(u-2/3)*3);
    const k=x<-2.6?0:x<2.6?1:2,z=[[-4.3,3.2],[-.3,4.6],[4.3,3.2]][k];
    b.P([[z[0]-z[1]/2,y-.6,.05],[z[0]+z[1]/2,y-.6,.05],[z[0]+z[1]/2,y+.6,.05],[z[0]-z[1]/2,y+.6,.05]],{c:COL.red,w:3});
    ZD(b,x,y+.02,COL.gold,.16)});
  }}
);
(PACK['phy:2']=PACK['phy:2']||[]).push(
 {conv:true,tp:4,t:"Maxwell's four equations in integral form, one line each",
  d:"Each equation carries one physical sentence worth a mark. Gauss (electric): charges make E — the flux out of any closed surface is Q/ε₀. Gauss (magnetic): no monopoles, so ∮B·dA = 0 and field lines never start or end. Faraday: a changing B curls E, ∮E·dl = −dΦB/dt — generators and transformers. Ampère–Maxwell: currents AND a changing E curl B — the displacement current ε₀dΦE/dt fixes the law for a capacitor gap and lets a changing E make B in empty space.",
  draw(B,i){
   const cell=(x,y,n,name,col,eq,l1,l2,l3)=>{ZC(B,x,y,6.0,2.4,col,.12);
    ZB(B,x+1.0,y+.85,n+' · '+name,{sz:15,c:col});ZB(B,x+1.0,y+.4,eq,{sz:16,c:COL.ink});ZT(B,x+1.0,y-.02,l1,{sz:14});ZT(B,x+1.0,y-.38,l2,{sz:14});if(l3)ZT(B,x+1.0,y-.74,l3,{sz:14})};
   cell(-3.1,.95,'1','GAUSS (electric)',COL.red,'∮ E·dA = Q/ε₀','charges make E; flux out','of any closed surface');
   cell(3.1,.95,'2','GAUSS (magnetic)',COL.blue,'∮ B·dA = 0','no magnetic monopoles;','field lines never start','or end');
   cell(-3.1,-1.75,'3','FARADAY',COL.teal,'∮ E·dl = −dΦB/dt','changing B makes','circulating E','generators, transformers');
   cell(3.1,-1.75,'4','AMPÈRE–MAXWELL',COL.gold,'∮ B·dl = μ₀(I + ε₀ dΦE/dt)','currents AND changing E','make B','displacement current fix');
   const px=-5.2,px2=1.0;
   ZD(B,px,.95,COL.red,.16);B.C([px,.95,0],.8,{n:'z',c:COL.teal,w:1.4,d:[5,4]});
   [[0,.8],[0,-.8],[.8,0],[-.8,0]].forEach(d=>B.A([px+d[0]*.5,.95+d[1]*.5,0],[px+d[0]*1.05,.95+d[1]*1.05,0],{c:COL.red,w:2}));
   B.C([px2,.95,0],.7,{n:'z',c:COL.blue,w:2.6});ZD(B,px2+.5,.95+.49,COL.blue,.12);
   B.C([px,-1.75,0],.7,{n:'z',c:COL.teal,w:1.4,d:[5,4]});B.A([px,-2.45,0],[px,-1.0,0],{c:COL.blue,w:2.2});B.A([px-.35,-2.45,0],[px-.35,-1.0,0],{c:COL.blue,w:1.4});B.A([px+.35,-2.45,0],[px+.35,-1.0,0],{c:COL.blue,w:1.4});
   B.A([px+.7,-1.75,0],[px+.5,-1.25,0],{c:COL.red,w:2.4});B.A([px-.5,-2.25,0],[px-.7,-1.75,0],{c:COL.red,w:2.4});
   ZL(B,[[px2-.8,-1.75,0],[px2+.8,-1.75,0]],COL.ink,2.6);B.C([px2,-1.75,0],.7,{n:'x',c:COL.blue,w:2});
   B.A([px2+.7,-1.75,.0],[px2+.49,-1.75+.5,.0],{c:COL.blue,w:2.2});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,q=[[-3.1,.95],[3.1,.95],[-3.1,-1.75],[3.1,-1.75]][k],p=.5+.5*Math.sin(t*6);
    b.P([[q[0]-3.0,q[1]-1.2,.05],[q[0]+3.0,q[1]-1.2,.05],[q[0]+3.0,q[1]+1.2,.05],[q[0]-3.0,q[1]+1.2,.05]],{c:COL.red,w:3});
    [[0,.8],[0,-.8],[.8,0],[-.8,0]].forEach(d=>b.A([px+d[0]*.5,.95+d[1]*.5,0],[px+d[0]*(.7+.5*p),.95+d[1]*(.7+.5*p),0],{c:COL.gold,w:2.4}));
    const a=t*1.5;ZD(b,px2+.7*cos(a),.95+.7*sin(a),COL.gold,.14);
    b.A([px+.7,-1.75,0],[px+.5,-1.25,0],{c:COL.gold,w:1.5+2*p});b.A([px-.5,-2.25,0],[px-.7,-1.75,0],{c:COL.gold,w:1.5+2*p});
    const u=(t%1.5)/1.5;ZD(b,lerp(px2-.8,px2+.8,u),-1.75,0,COL.gold,.14)});
  }},
 {conv:true,tp:5,t:'Electromagnetic wave: E and B regenerate each other',
  d:"A changing E makes B, whose change makes E again: a self-sustaining wave that needs no medium. Maxwell's equations give its speed as c = 1/√(μ₀ε₀) ≈ 3×10⁸ m/s — the measured speed of light, so light is an electromagnetic wave. The wave is transverse, with E ⊥ B ⊥ the direction of travel, and E and B are in phase. The displacement-current term ε₀dΦE/dt is what lets a changing E create B in vacuum; without it the wave could not exist.",
  draw(B,i){
   ZL(B,[[-5.9,0,0],[1.0,0,0]],COL.gray,1.4,{d:[5,4]});
   ZB(B,-5.9,1.05,'E',{sz:18,c:COL.red});B.T([-5.9,-.5,1.5],'B',{sz:18,b:1,c:COL.blue});
   ZT(B,-2.4,-1.5,'direction of travel →',{sz:14,c:COL.gray});
   ZT(B,-2.4,-1.95,'E ⊥ B ⊥ v, in phase',{sz:14,c:COL.ink,b:1});
   ZP(B,4.3,1.9,3.6,COL.gold,'WHAT MAXWELL UNLOCKED',['changing E ↔ changing B','regenerate each other →','self-sustaining EM wave']);
   ZP(B,4.3,-.3,3.6,COL.red,'SPEED',['c = 1/√(μ₀ε₀)','≈ 3×10⁸ m/s','= the speed of LIGHT']);
   ZP(B,4.3,-2.45,3.6,COL.teal,'DISPLACEMENT CURRENT',['ε₀ dΦE/dt fixed Ampère\'s','law for capacitors']);
   B.dyn((t,b)=>{const w=t*2.2,k=1.6,A=.9,x0=-5.9,x1=1.0,pe=[],pb=[];
    for(let j=0;j<=40;j++){const x=x0+(x1-x0)*j/40,v=A*sin(k*x-w);pe.push([x,v,0]);pb.push([x,0,v])}
    b.P(pe.concat([[x1,0,0],[x0,0,0]]),{f:COL.red,a:.25,nostroke:1});b.L(pe,{c:COL.red,w:2.6});
    b.P(pb.concat([[x1,0,0],[x0,0,0]]),{f:COL.blue,a:.25,nostroke:1});b.L(pb,{c:COL.blue,w:2.6});
    const u=(t%2)/2;ZD(b,lerp(x0,x1,u),0,0,COL.green,.16)});
  }},
 {conv:true,tp:6,t:'Poynting vector: S = (1/μ₀) E × B carries the energy',
  d:"Poynting's theorem says the energy flows in the fields, and the Poynting vector S = (1/μ₀)E × B (watts per square metre) points along that flow — the energy transported per unit area per second. For a plane wave the averaged value is |S| = E₀B₀/2μ₀, which is the intensity, and E and B carry equal halves of the energy. Right-hand rule: fingers along E, curl to B, thumb gives S.",
  draw(B,i){
   const o=[-2.6,-.6,0];
   B.A([o[0],o[1],o[2]],[o[0],o[1]+1.9,o[2]],{c:COL.red,w:3});B.A([o[0],o[1],o[2]],[o[0],o[1],o[2]+1.5],{c:COL.blue,w:3});B.A([o[0],o[1],o[2]],[o[0]+3.4,o[1],o[2]],{c:COL.green,w:3});
   ZB(B,o[0]-.45,o[1]+2.5,'E',{sz:18,c:COL.red});B.T([o[0]-.45,o[1]-.6,2.0],'B',{sz:18,b:1,c:COL.blue});ZB(B,o[0]+3.1,o[1]+.6,'S = (1/μ₀) E × B',{sz:15,c:COL.green});
   ZT(B,o[0],o[1]-2.3,'E × B: right-hand rule → S',{sz:14,c:COL.gray});
   ZP(B,4.3,1.9,3.6,COL.green,'POYNTING THEOREM',['energy flows in fields','S = (1/μ₀) E × B','units W/m²','direction of energy flow','per unit area']);
   ZP(B,4.3,-1.2,3.6,COL.gold,'PLANE WAVE',['|S| = E₀B₀/2μ₀ averaged','intensity = average S','E and B carry equal','halves of the energy']);
   B.dyn((t,b)=>{const p=.6+.4*abs(Math.sin(t*3));
    b.A([o[0],o[1],o[2]],[o[0],o[1]+.9+2*p,o[2]],{c:COL.red,w:3});b.A([o[0],o[1],o[2]],[o[0],o[1],o[2]+.8+1.6*p],{c:COL.blue,w:3});
    for(let j=0;j<4;j++){const u=((t*.6+j/4)%1);ZD(b,o[0]+3.2*u,o[1],o[2],COL.green,.15)}});
  }}
);
(PACK['phy:3']=PACK['phy:3']||[]).push(
 {conv:true,tp:1,t:'De Broglie: every moving particle has a wave, λ = h/p',
  d:"De Broglie's step is symmetry: light, long a wave, shows particle behaviour (photoelectric effect), so matter too is a wave: λ = h/p = h/mv for every moving particle. Davisson–Germer saw electron diffraction and confirmed it. Faster or heavier means a shorter λ, so the wave hides for macroscopic bodies. Numerical to drill: an electron accelerated through V volts has eV = p²/2m, so λ = h/√(2meV) ≈ 1.23/√V nm — about 0.123 nm for 100 V.",
  draw(B,i){
   const rows=[[1.1,'slow electron',1.2,.6],[0,'fast electron',.6,2.2],[-1.1,'heavy particle',.4,1.2]];
   rows.forEach(r=>{ZT(B,-5.9,r[0]+.5,r[1],{sz:14,c:COL.ink,a:'right',b:1})});
   ZA(B,-3.7,1.6,-2.5,1.6,COL.gray,1.4);ZA(B,-2.5,1.6,-3.7,1.6,COL.gray,1.4);ZB(B,-3.1,1.78,'λ',{sz:15,c:COL.gray});
   ZB(B,-2.6,-1.95,'faster or heavier → shorter λ',{sz:14,c:COL.red});ZT(B,-2.6,-2.3,'the wave hides for',{sz:14,c:COL.gray});ZT(B,-2.6,-2.65,'macroscopic bodies',{sz:14,c:COL.gray});
   ZP(B,3.9,1.9,4.6,COL.red,'DE BROGLIE',['λ = h / p = h / mv','every moving particle','has a wave']);
   ZP(B,3.9,.15,4.6,COL.gold,'DUAL NATURE',['light: particle-like','(photoelectric effect);','matter proves wave-like','(Davisson–Germer)']);
   ZP(B,3.9,-2.45,4.6,COL.teal,'e.g. ELECTRON AT 100 V',['λ = h/√(2meV) ≈ 1.23/√V nm','≈ 0.123 nm']);
   B.dyn((t,b)=>{rows.forEach((r,k)=>{const kx=2*PI/r[2],w=r[3]*t*3;ZL(b,[[-5.9,r[0]],[-.4,r[0]]],COL.gray,1,{d:[3,4]});
    sineW(b,-4.8,-.4,r[0],.32,kx,-w,{c:k===2?COL.teal:COL.red,w:2.4});ZD(b,-2.6,r[0]+.32*sin(kx*-2.6-w),COL.gold,.15)})});
  }},
 {conv:true,tp:2,t:'Heisenberg: Δx·Δp ≥ h/4π is nature, not instrument error',
  d:"The uncertainty principle is the wave picture made quantitative: a wave packet localised in a small Δx needs many wavelengths, so its momentum spread Δp is large; one pure wavelength spreads over all space, so Δx is large. Hence Δx·Δp ≥ h/4π, with the energy–time pair ΔE·Δt ≥ h/4π alongside — it holds for conjugate pairs only. It is not measurement clumsiness but a design feature of nature: a sharp position means an unknowable momentum, and vice versa.",
  draw(B,i){
   ZL(B,[[-5.9,.6],[-.4,.6]],COL.gray,1.2,{d:[4,4]});
   ZB(B,-3.1,1.95,'wave packet: spread Δx',{sz:15,c:COL.ink});
   ZB(B,-3.1,-.35,'Δx: narrow packet',{sz:14,c:COL.red});
   B.X([-3.1,-1.3,0],[5.2,.14,.3],{f:COL.paper,a:.6});ZB(B,-3.1,-1.95,'momentum spread Δp:',{sz:14,c:COL.blue});ZB(B,-3.1,-2.3,'(many wavelengths)',{sz:14,c:COL.blue});
   ZP(B,3.9,1.9,4.6,COL.red,'HEISENBERG UNCERTAINTY',['Δx · Δp ≥ h/4π','also ΔE · Δt ≥ h/4π','conjugate pairs only']);
   ZP(B,3.9,-.3,4.6,COL.gold,'NOT INSTRUMENT ERROR',['nature, not instruments:','sharp position →','unknowable momentum,','and vice versa']);
   ZP(B,3.9,-2.95,4.6,COL.teal,'WAVE PICTURE',['localised packet: many λ,','large Δp; one pure λ:','spread out, large Δx']);
   B.dyn((t,b)=>{const w=.3+.95*(.5-.5*cos(2*PI*t/6)),c=-3.1,y0=.6,ph=-t*6;
    const env=u=>y0+.8*exp(-pow((u-c)/w,2)),psi=u=>env(u)*sin(9*u+ph)-y0*.0;
    b.F(u=>[u,y0+.8*exp(-pow((u-c)/w,2))*sin(9*u+ph),0],-5.9,-.4,{c:COL.red,w:2.4,seg:90});
    b.F(u=>[u,env(u),0],-5.9,-.4,{c:COL.gray,w:1.2,d:[5,4],seg:60});b.F(u=>[u,y0-(env(u)-y0),0],-5.9,-.4,{c:COL.gray,w:1.2,d:[5,4],seg:60});
    const hw=Math.min(2.6,.22/w);b.P([[c-hw,-1.37,.2],[c+hw,-1.37,.2],[c+hw,-1.23,.2],[c-hw,-1.23,.2]],{f:COL.blue,a:.6,nostroke:1});
    ZD(b,c,y0+.8*sin(ph),COL.gold,.14)});
  }},
 {conv:true,tp:0,t:'Why electrons need quantum mechanics: the size argument',
  d:"An electron in a 0.1 nm atom has λ = h/mv comparable to the atom, so wave behaviour dominates and classical orbits fail; a cricket ball at 30 m/s has λ ≈ 10⁻³⁴ m, 10²⁴ times smaller than the ball, so classical physics is fine. Uncertainty kills the Bohr orbit — exact position and momentum cannot coexist — so orbits become probability clouds (h = 6.63×10⁻³⁴ Js). Classical physics fails for microscopic systems: photoelectric effect, spectra, stability of atoms.",
  draw(B,i){
   const c=[-4.4,.3,0];
   B.C(c,1.0,{n:'z',c:COL.teal,w:1.2,d:[5,4]});ZD(B,c[0],c[1],c[2],COL.red,.18);
   ZB(B,c[0],1.9,'electron, 0.1 nm atom',{sz:15,c:COL.ink});
   ZB(B,c[0],-1.0,'λ ≈ atom size',{sz:14,c:COL.red});ZT(B,c[0],-1.35,'wave behaviour dominates',{sz:14});ZT(B,c[0],-1.7,'classical orbits fail',{sz:14,c:COL.gray});
   B.A([-2.6,.3,0],[.2,.3,0],{c:COL.gray,w:2.4});ZB(B,-1.2,1.0,'cricket ball, 30 m/s',{sz:15,c:COL.ink});
   ZB(B,-1.2,-.35,'λ ≈ 10⁻³⁴ m',{sz:14,c:COL.red});ZT(B,-1.2,-.7,'10²⁴× smaller than the ball',{sz:14});ZT(B,-1.2,-1.05,'classical physics fine',{sz:14,c:COL.gray});
   ZB(B,-2.8,-2.1,'uncertainty kills the',{sz:14,c:COL.red});ZB(B,-2.8,-2.45,'Bohr orbit:',{sz:14,c:COL.red});ZT(B,-2.8,-2.8,'exact x AND p cannot',{sz:14});ZT(B,-2.8,-3.15,'coexist → probability',{sz:14});ZT(B,-2.8,-3.5,'clouds replace orbits',{sz:14});
   ZP(B,3.9,1.9,4.6,COL.gold,'NUMERICALS TO DRILL',['electron accelerated','through V: eV = p²/2m','→ λ = h/√(2meV);','Δx·Δp comparisons;','h = 6.63×10⁻³⁴ Js']);
   ZP(B,3.9,-1.2,4.6,COL.red,'NEED FOR QUANTUM THEORY',['classical physics fails','microscopic systems:','photoelectric effect,','spectra, stable atoms']);
   B.dyn((t,b)=>{b.F(u=>[c[0]+1.0*cos(u),c[1]+1.0*sin(u)+.07*sin(8*u-t*3),0],0,2*PI,{c:COL.red,w:2.2,seg:80});
    const a=t*1.4;ZD(b,c[0]+cos(a),c[1]+sin(a),0,COL.gold,.13);
    for(let j=0;j<10;j++){const ph=j*2.4+Math.floor(t*2)*1.7,r=.75+.3*(.5+.5*sin(ph*3.1));b.D([c[0]+r*cos(ph),c[1]+r*sin(ph),0],.06,{f:COL.teal})}
    const u=(t%2)/2,x=lerp(-2.6,.2,u);ZD(b,x,.3,0,COL.gray,.22);ZD(b,x,.3+.02*sin(40*t),0,COL.gray,.05)});
  }}
);
(PACK['phy:3']=PACK['phy:3']||[]).push(
 {conv:true,tp:3,t:'The wave function: |ψ|² dx is a probability',
  d:"ψ is not a material wave but a probability amplitude: Born's rule says |ψ|² dx is the probability of finding the particle in the interval dx, so only |ψ|² is physical — ψ itself is complex. To qualify, ψ must be normalised, ∫|ψ|² dx = 1 (the particle exists somewhere) and well-behaved: single-valued, finite, continuous and vanishing at ±∞. Exam trap: never quote ψ itself as something measurable.",
  draw(B,i){
   const y0=-1.2,f=u=>2.2*exp(-pow((u+3.1)/1.1,2));
   ZL(B,[[-5.9,y0],[-.3,y0]],COL.gray,1.4);ZL(B,[[-5.9,y0],[-5.9,1.4]],COL.gray,1.4);
   B.F(u=>[u,y0+f(u),0],-5.9,-.3,{c:COL.red,w:2.6,seg:60});
   ZB(B,-3.1,1.9,'|ψ|²: probability density',{sz:15,c:COL.ink});
   ZT(B,-.9,-1.55,'x →',{sz:13,c:COL.gray});ZT(B,-5.6,-1.55,'0',{sz:13,c:COL.gray});
   ZB(B,-3.1,1.32,'dx',{sz:14,c:COL.ink});ZB(B,-3.1,-2.0,'∫|ψ|² dx = 1 (normalised)',{sz:14,c:COL.red});ZT(B,-3.1,-2.35,'the particle exists',{sz:14,c:COL.gray});
   ZP(B,3.9,1.9,4.6,COL.red,'WHAT ψ MEANS',['|ψ|² dx = probability of','finding it in dx']);
   ZP(B,3.9,.15,4.6,COL.gold,'ψ MUST BE',['single-valued, finite,','continuous, → 0 at ±∞']);
   ZP(B,3.9,-1.6,4.6,COL.teal,'ONLY |ψ|² IS PHYSICAL',['ψ itself is complex']);
   B.dyn((t,b)=>{const xs=-3.1+1.5*sin(t*.5),y0=-1.2;
    b.P([[xs-.15,y0,.05],[xs+.15,y0,.05],[xs+.15,y0+f(xs),.05],[xs-.15,y0+f(xs),.05]],{f:COL.gold,a:.55,nostroke:1});
    b.L([[xs,y0+.9,.05],[xs,y0+1.6,.05]],COL.ink,1.6);
    const r=((sin(t*12.9898)*43758.5453)%1+1)%1;const xp=-3.1+1.4*(sin(t*2.1)+cos(t*.9))*.5;
    ZD(b,xp,y0+.25,COL.teal,.13)});
  }},
 {conv:true,tp:4,t:"Schrödinger's equations: evolving ψ and stationary states",
  d:"The two Schrödinger equations split the workload. The time-dependent one, iħ∂ψ/∂t = −(ħ²/2m)∂²ψ/∂x² + Vψ, first order in time and second in space, evolves any quantum system — quantum mechanics' F = ma. The time-independent one, −(ħ²/2m)d²ψ/dx² + Vψ = Eψ, is an eigenvalue problem whose solutions are the stationary states: allowed energies E with their eigenfunctions ψ. Write ħ = h/2π = 1.055×10⁻³⁴ Js once and reuse it; quote both equations before solving.",
  draw(B,i){
   ZL(B,[[-5.9,.2],[-2.9,.2]],COL.gray,1.2,{d:[4,4]});ZL(B,[[-2.4,.2],[.6,.2]],COL.gray,1.2,{d:[4,4]});
   ZB(B,-4.4,1.4,'time-DEPENDENT: evolves',{sz:14,c:COL.red});ZB(B,-.9,1.4,'INDEPENDENT: stationary',{sz:14,c:COL.teal});
   ZT(B,-4.4,-.95,'evolves any system',{sz:14,c:COL.gray});ZT(B,-.9,-.95,'eigenvalue problem → allowed E',{sz:14,c:COL.gray});
   ZP(B,3.9,1.9,4.6,COL.red,'TIME-DEPENDENT',['iħ ∂ψ/∂t =','−(ħ²/2m)∂²ψ/∂x² + Vψ','(evolves any system)']);
   ZP(B,3.9,-.3,4.6,COL.teal,'TIME-INDEPENDENT',['−(ħ²/2m)d²ψ/dx² + Vψ = Eψ']);
   ZP(B,3.9,-1.65,4.6,COL.gold,'CONSTANT',['ħ = h/2π = 1.055×10⁻³⁴ Js','write it once and reuse;','quote both equations']);
   B.dyn((t,b)=>{const ph=-t*5;
    b.F(u=>[-2.4+3.0*u,.2+.9*sin(3*PI*u)*cos(t*4),0],0,1,{c:COL.teal,w:2.4,seg:60});
    const c=-4.4+.6*sin(t*1.2);b.F(u=>[-5.9+3.0*u,.2+.9*exp(-pow((-5.9+3.0*u-c)/.5,2))*sin(14*u+ph),0],0,1,{c:COL.red,w:2.4,seg:80});
    ZD(b,c,.2,COL.gold,.13)});
  }},
 {conv:true,tp:4,t:"How Schrödinger's equation is solved: the exam recipe",
  d:'The recipe examiners want verbatim: write V(x) for the problem, solve the equation in each region, apply the boundary conditions — ψ and dψ/dx continuous where V is finite, ψ = 0 at an infinite wall — and energy quantisation falls out of the conditions rather than being inserted. The answers are energy eigenvalues E (allowed energies) and normalised eigenfunctions ψₙ: standing waves like a guitar string\'s, but carrying probability.',
  draw(B,i){
   const tiles=[['1','write V(x)'],['2','solve in each region'],['3','boundary conditions'],['4','quantisation emerges']];
   tiles.forEach((q,k)=>{const x=-4.65+3.1*k;B.X([x,1.3,0],[2.8,1.0,.35],{f:COL.gold,a:.22});ZB(B,x-1.0,1.55,q[0],{sz:17,c:COL.red});ZT(B,x+.1,1.12,q[1],{sz:13,b:1});
    if(k<3)ZA(B,x+1.45,1.3,x+1.6,1.3,COL.ink,2.2)});
   ZT(B,2.5,.45,'ψ and dψ/dx continuous',{sz:13,c:COL.ink});ZT(B,2.5,.1,'where V is finite',{sz:13,c:COL.ink});
   ZL(B,[[-5.2,-.3],[-5.2,-3.3],[-1.2,-3.3],[-1.2,-.3]],COL.teal,2.6);ZB(B,-3.2,-.02,'V(x): the potential well',{sz:14,c:COL.teal});
   [[-2.95,1,'ψ₁'],[-2.45,2,'ψ₂'],[-1.95,3,'ψ₃']].forEach(q=>{ZL(B,[[-5.2,q[0]],[-1.2,q[0]]],COL.gray,1,{d:[3,4]});ZB(B,-.85,q[0],q[2],{sz:14,c:COL.red})});
   ZP(B,3.3,-.4,5.6,COL.gold,'OUTCOME',['eigenvalues E:','the allowed energies','eigenfunctions ψₙ:','standing waves like a','guitar string, but for','probability']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,x=-4.65+3.1*k;
    b.P([[x-1.4,.8,.2],[x+1.4,.8,.2],[x+1.4,1.8,.2],[x-1.4,1.8,.2]],{c:COL.red,w:3});
    [[-2.95,1],[-2.45,2],[-1.95,3]].forEach((q,j)=>{const amp=.2*(.6+.4*cos(t*3+j*2.1));b.F(u=>[-5.2+4.0*u,q[0]+amp*sin(q[1]*PI*u),0],0,1,{c:COL.red,w:2.4,seg:40})});
    const u=(t%2)/2;ZD(b,lerp(-5.2,-1.2,u),-2.95+.2*sin(PI*u)*cos(t*3),0,COL.gold,.12)});
  }}
);
(PACK['phy:3']=PACK['phy:3']||[]).push(
 {conv:true,tp:5,t:'Particle in a box: standing waves and quantised energies',
  d:'A particle between infinite walls (V = 0 inside, ∞ outside) is the model solution every exam wants. The walls force ψ = 0 at x = 0 and x = L, so only sine waves with a whole number of half-wavelengths fit — that is where the integer n comes from. Normalisation fixes the amplitude: ψₙ(x) = √(2/L) sin(nπx/L), and the energies are Eₙ = n²h²/8mL² for n = 1, 2, 3, … The state n has n − 1 nodes and the particle never appears exactly at the walls.',
  draw(B,i){
   const x0=-5.2,x1=-.8,L=x1-x0;
   B.X([x0-.15,0,0],[.3,3.6,1.4],{f:COL.teal,a:.35});B.X([x1+.15,0,0],[.3,3.6,1.4],{f:COL.teal,a:.35});
   ZB(B,x0-.15,2.1,'V = ∞ wall',{sz:14,c:COL.teal});ZB(B,x1+.15,2.1,'V = ∞ wall',{sz:14,c:COL.teal});
   [-1,0,1].forEach((y,k)=>{ZL(B,[[x0,y],[x1,y]],COL.gray,1,{d:[3,4]});ZB(B,-.1,y,'n = '+(k+1),{sz:14,c:COL.red})});
   ZD(B,x0+L/2,0,COL.red,.1);ZD(B,x0+L/3,1,COL.red,.1);ZD(B,x0+2*L/3,1,COL.red,.1);
   ZA(B,x0,-2.2,x1,-2.2,COL.ink,1.6);ZA(B,x1,-2.2,x0,-2.2,COL.ink,1.6);ZB(B,-3.0,-1.9,'L',{sz:15,c:COL.ink});
   ZT(B,-3.0,-2.6,'V = 0 inside (0 < x < L)',{sz:14,c:COL.ink});ZT(B,-3.0,-3.0,'nodes = n − 1',{sz:14,c:COL.red,b:1});
   ZP(B,3.9,1.9,4.6,COL.red,'RESULTS',['ψₙ(x) = √(2/L) sin(nπx/L)','Eₙ = n²h²/8mL²','n = 1, 2, 3, …']);
   ZP(B,3.9,-.3,4.6,COL.gold,'ENERGIES SCALE AS',['1, 4, 9, 16 —','NOT equally spaced']);
   ZP(B,3.9,-2.0,4.6,COL.teal,'READING THE WAVES',['node count = n − 1;','never AT the walls','(ψ = 0 there)']);
   B.dyn((t,b)=>{const n=Math.floor(t/1.5)%3,y=[-1,0,1][n];
    b.P([[x0,y-.5,.1],[x1,y-.5,.1],[x1,y+.5,.1],[x0,y+.5,.1]],{c:COL.gold,w:2});
    [-1,0,1].forEach((yy,k)=>b.F(u=>[x0+L*u,yy+.42*sin((k+1)*PI*u)*cos(t*3+k*2.1),0],0,1,{c:k===n?COL.red:COL.teal,w:2.6,seg:50}));
    const u=(t%2)/2;ZD(b,x0+L*u,-1+.42*sin(PI*u)*cos(t*3),0,COL.gold,.13)});
  }},
 {conv:true,tp:5,t:'Energy levels of the box: 1, 4, 9, 16 — not equally spaced',
  d:'Substituting back gives Eₙ = n²h²/8mL², so the levels climb as 1, 4, 9, 16 — not equally spaced: the gaps grow as 3E₁, 5E₁, 7E₁. The ground state E₁ = h²/8mL² is not zero — a confined particle can never sit still, the uncertainty principle at work. Doubling L quarters every energy: an electron in a 1 nm box has E₁ ≈ 0.376 eV, in a 2 nm box ≈ 0.094 eV. Larger L or m shrinks the spacing until the levels merge into the classical continuum.',
  draw(B,i){
   ZL(B,[[-5.6,-3.0],[-5.6,1.75]],COL.gray,1.4);ZB(B,-5.3,1.85,'E',{sz:15,c:COL.gray});
   const ys=[-2.52,-1.36,-.28,1.48];
   ys.forEach((y,k)=>{B.X([-3.6,y-.06,0],[4,.12,.8],{f:COL.teal,a:.35});ZT(B,-5.75,y,'n = '+(k+1),{sz:13,c:COL.teal,a:'right'});
    ZT(B,-1.5,y,['E₁ = h²/8mL²','E₂ = 4E₁','E₃ = 9E₁','E₄ = 16E₁'][k],{sz:14,c:COL.red,b:1,a:'left'})});
   [[0,'3E₁'],[1,'5E₁'],[2,'7E₁']].forEach(q=>{ZA(B,-4.8,ys[q[0]],-4.8,ys[q[0]+1],COL.gold,1.4);ZA(B,-4.8,ys[q[0]+1],-4.8,ys[q[0]],COL.gold,1.4);ZB(B,-4.2,(ys[q[0]]+ys[q[0]+1])/2,q[1],{sz:13,c:COL.gold})});
   ZT(B,-3.6,-3.25,'ground state E₁ > 0:',{sz:14,c:COL.ink,b:1});ZT(B,-3.6,-3.6,'cannot rest: Δx·Δp',{sz:14,c:COL.ink,b:1});
   ZP(B,3.9,1.9,4.6,COL.red,'ENERGY FORMULA',['Eₙ = n²h²/8mL²','Eₙ ∝ n² / (mL²)']);
   ZP(B,3.9,.15,4.6,COL.gold,'SCALING',['doubled L quarters E','larger L or m → spacing ↓','→ classical continuum']);
   ZP(B,3.9,-2.05,4.6,COL.teal,'e.g. ELECTRON, 1 nm BOX',['E₁ ≈ 0.376 eV','in a 2 nm box: E₁ ≈ 0.094 eV']);
   B.dyn((t,b)=>{const ph=(t%8)/8,n=ph<.5?Math.min(3,Math.floor(ph*8)):3-Math.min(3,Math.floor((ph-.5)*8)),y=ys[n];
    b.X([-3.6,y+.14,0],[4,.06,.8],{f:COL.gold,a:.5});
    const seg=ph*8-Math.floor(ph*8),yy=n<3?lerp(y,ys[Math.min(3,n+1)],seg):y;ZD(b,-2.2,yy+.2,COL.red,.16)});
  }},
 {conv:true,tp:5,t:'Why quantisation appears: whole half-wavelengths only',
  d:'Quantisation is not assumed; it falls out of the walls. The wave must have zero amplitude at both infinite walls, and only standing waves with a whole number of half-wavelengths between them satisfy that — any other wavelength leaves ψ ≠ 0 at a wall and is rejected. The lowest survivor is n = 1 with E₁ = h²/8mL²: a confined particle cannot sit still. As L or m grows the spacing shrinks and the levels merge into the classical continuum.',
  draw(B,i){
   const x0=-5.4,x1=-.6,L=x1-x0;
   B.X([x0-.15,0,0],[.3,3.8,1.2],{f:COL.teal,a:.35});B.X([x1+.15,0,0],[.3,3.8,1.2],{f:COL.teal,a:.35});
   ZB(B,x0-.15,2.2,'V = ∞',{sz:14,c:COL.teal});ZB(B,x1+.15,2.2,'V = ∞',{sz:14,c:COL.teal});
   [1,0,-1].forEach(y=>ZL(B,[[x0,y],[x1,y]],COL.gray,1,{d:[3,4]}));
   B.F(u=>[x0+L*u,.4*sin(1.5*PI*u),0],0,1,{c:COL.red,w:2.2,d:[6,4],seg:60});B.F(u=>[x0+L*u,-1+.4*sin(2.5*PI*u),0],0,1,{c:COL.red,w:2.2,d:[6,4],seg:60});
   ZB(B,-3.0,1.62,'n = 2: two half-λ fits',{sz:14,c:COL.teal});ZB(B,-3.0,.62,'1.5 half-λ — rejected',{sz:14,c:COL.red});ZB(B,-3.0,-.38,'2.5 half-λ — rejected',{sz:14,c:COL.red});
   ZD(B,x1,-.4,COL.red,.12);ZD(B,x1,-.6,COL.red,.12);ZT(B,-3.0,-1.6,'ψ ≠ 0 at the wall → rejected',{sz:14,c:COL.red,b:1});
   ZP(B,3.9,1.9,4.6,COL.teal,'WHY QUANTISATION APPEARS',['ψ = 0 at both walls →','only whole half-λ waves','survive']);
   ZP(B,3.9,-.5,4.6,COL.red,'GROUND STATE',['n = 1,  E₁ = h²/8mL²','a confined particle can','never rest (uncertainty)']);
   ZP(B,3.9,-2.75,4.6,COL.gold,'CLASSICAL LIMIT',['L↑ or m↑ → spacing ↓','→ classical continuum']);
   B.dyn((t,b)=>{b.F(u=>[x0+L*u,1+.42*sin(2*PI*u)*cos(t*3),0],0,1,{c:COL.teal,w:2.8,seg:60});
    const p=.5+.5*Math.sin(t*6);ZD(b,x1,-.4,COL.red,.1+.08*p);ZD(b,x1,-.6,COL.red,.1+.08*p);
    ZD(b,x0+L*((t%2)/2),1+.42*sin(2*PI*((t%2)/2))*cos(t*3),0,COL.gold,.13)});
  }}
);
(PACK['phy:3']=PACK['phy:3']||[]).push(
 {conv:true,tp:6,t:'Quantum tunnelling: ψ leaks through a barrier taller than E',
  d:"Classically, a particle with E < V₀ is reflected: transmission zero. Quantum mechanically ψ must be continuous, so it cannot vanish at the barrier edge; inside the forbidden region the solution decays, ψ ∝ e^(−kx) with k = √(2m(V₀−E))/ħ, and if the barrier of width L is thin the tail still has amplitude at the far side, where it regrows into a travelling wave. The transmission probability is T ≈ e^(−2kL): thinner or lower barriers transmit exponentially more.",
  draw(B,i){
   const bx0=-3.0,bx1=-1.6,E=-.6,A=.55,k=.9;
   B.X([(bx0+bx1)/2,-.1,0],[bx1-bx0,2.6,1.4],{f:COL.gold,a:.3});
   ZB(B,-2.3,1.5,'V₀',{sz:16,c:COL.gold});
   ZL(B,[[-5.8,E],[.8,E]],COL.red,1.4,{d:[6,4]});ZB(B,-5.3,E+.38,'E < V₀',{sz:14,c:COL.red});
   ZL(B,[[-5.8,-2.0],[.8,-2.0]],COL.gray,1.2);
   ZA(B,bx0,-2.3,bx1,-2.3,COL.ink,1.4);ZA(B,bx1,-2.3,bx0,-2.3,COL.ink,1.4);ZB(B,-2.3,-2.62,'L',{sz:15,c:COL.ink});
   ZB(B,-4.7,.95,'incoming ψ',{sz:14,c:COL.teal});ZB(B,-.3,.95,'transmitted!',{sz:14,c:COL.green});ZT(B,-2.3,.55,'ψ ∝ e^(−kx)',{sz:14,c:COL.gold,b:1});
   ZP(B,3.9,1.9,4.6,COL.red,'TRANSMISSION',['T ≈ e^(−2kL)','k = √(2m(V₀−E))/ħ']);
   ZP(B,3.9,.15,4.6,COL.gold,'DEPENDENCE',['thinner or lower barrier','→ exponentially more']);
   ZP(B,3.9,-1.6,4.6,COL.teal,'MECHANISM',['ψ is continuous — it','cannot vanish at a wall','→ a decaying tail']);
   B.dyn((t,b)=>{const ph=-t*5,v=A*sin(ph),tl=exp(-k*(bx1-bx0));
    b.F(u=>[-5.8+(bx0+5.8)*u,E+A*sin(ph+4*(-5.8+(bx0+5.8)*u-bx0)),0],0,1,{c:COL.teal,w:2.4,seg:60});
    b.F(u=>[bx0+(bx1-bx0)*u,E+v*exp(-k*(bx1-bx0)*u),0],0,1,{c:COL.gold,w:2.4,seg:20});b.F(u=>[bx0+(bx1-bx0)*u,E-v*exp(-k*(bx1-bx0)*u),0],0,1,{c:COL.gold,w:2.4,seg:20});
    b.F(u=>[bx1+(.8-bx1)*u,E+v*tl*sin(ph+4*(bx1+(.8-bx1)*u-bx1)),0],0,1,{c:COL.green,w:2.4,seg:40});
    const u=(t%3)/3,x=lerp(-5.8,.8,u),y=x<bx0?E+A*sin(ph+4*(x-bx0)):x<bx1?E+v*exp(-k*(x-bx0)):E+v*tl*sin(ph+4*(x-bx1));ZD(b,x,y,0,COL.red,.14)});
  }},
 {conv:true,tp:6,t:'Why tunnelling is possible and how T depends on L',
  d:"ψ never hits zero at a finite wall. Because ψ is continuous it cannot drop to zero at the barrier edge, so a decaying tail penetrates the classically forbidden region; if the barrier is thin the tail survives to the far side and regrows — transmission. Classical answer: E < V₀ means T = 0 always; quantum answer: T > 0, decaying exponentially with L through T ≈ e^(−2kL). Hence an STM's current is an exponentially sensitive ruler.",
  draw(B,i){
   const E=-.9,A=.5,k=.9;
   ZL(B,[[-5.8,E],[-.4,E]],COL.red,1.4,{d:[6,4]});ZB(B,-5.3,E+.38,'E < V₀',{sz:14,c:COL.red});
   ZL(B,[[-5.8,-2.4],[-.4,-2.4]],COL.gray,1.2);
   ZB(B,-4.6,-2.75,'barrier width L varies',{sz:14,c:COL.gold});
   ZL(B,[[1.2,-.1],[1.2,1.9]],COL.gray,1.4);ZL(B,[[1.2,-.1],[6.0,-.1]],COL.gray,1.4);
   B.F(u=>[1.2+4.6*u,-.1+1.8*exp(-1.8*u*2.6),0],0,1,{c:COL.red,w:2.6,seg:50});
   ZB(B,3.6,1.7,'T ≈ e^(−2kL)',{sz:15,c:COL.red});ZT(B,.95,1.75,'T',{sz:14,c:COL.gray,b:1});ZT(B,5.9,-.4,'L →',{sz:14,c:COL.gray});
   ZP(B,3.7,-.75,4.8,COL.red,'CLASSICAL vs QUANTUM',['classical: E < V₀ ⇒ T = 0','quantum: T > 0, exponentially']);
   ZP(B,3.7,-2.5,4.8,COL.teal,'WHY IT IS POSSIBLE',['ψ continuous → decaying tail','thin barrier → tail regrows']);
   B.dyn((t,b)=>{const ph=-t*5,v=A*sin(ph),w=lerp(.5,1.9,.5+.5*sin(t*.7)),bx0=-3.2-w/2,bx1=-3.2+w/2,tl=exp(-k*w);
    b.X([-3.2,-.2,0],[w,2.4,1.2],{f:COL.gold,a:.3});b.T([-3.2,1.25,0],'V₀',{sz:16,b:1,c:COL.gold});
    b.F(u=>[-5.8+(bx0+5.8)*u,E+A*sin(ph+4*(-5.8+(bx0+5.8)*u-bx0)),0],0,1,{c:COL.teal,w:2.4,seg:60});
    b.F(u=>[bx0+(bx1-bx0)*u,E+v*exp(-k*(bx1-bx0)*u),0],0,1,{c:COL.gold,w:2.4,seg:20});b.F(u=>[bx0+(bx1-bx0)*u,E-v*exp(-k*(bx1-bx0)*u),0],0,1,{c:COL.gold,w:2.4,seg:20});
    b.F(u=>[bx1+(-.4-bx1)*u,E+v*tl*sin(ph+4*(bx1+(-.4-bx1)*u-bx1)),0],0,1,{c:COL.green,w:2.4,seg:40});
    const Lw=w/.9;ZD(b,1.2+4.6*Lw/2.6,-.1+1.8*exp(-1.8*Lw),0,COL.gold,.15)});
  }},
 {conv:true,tp:6,t:'Where tunnelling shows up, and the answer skeleton',
  d:"Answer skeleton: E < V₀ → ψ decays inside → a finite tail reaches the far side → T ≈ e^(−2kL) → two applications. Quote two at least: α-decay (through the nuclear Coulomb barrier), the scanning tunnelling microscope (current falls exponentially with the gap; images single atoms), tunnel diodes, flash memory and Josephson junctions, and fusion in stars, where protons tunnel through their repulsion. TSO wording: particles PENETRATE classically forbidden barriers.",
  draw(B,i){
   const apps=[['α-DECAY','of nuclei'],['STM','images single atoms'],['TUNNEL DIODES',''],['FLASH MEMORY','Josephson junctions'],['FUSION IN STARS','Coulomb barrier']];
   apps.forEach((a,k)=>{const x=-5.0+2.5*k;B.X([x,1.1,0],[2.2,1.4,.4],{f:k%2?COL.teal:COL.gold,a:.2});ZB(B,x,1.35,a[0],{sz:13,c:k%2?COL.teal:COL.gold});if(a[1])ZT(B,x,.9,a[1],{sz:13})});
   const ch=[['E < V₀',COL.red],['decay inside',COL.gold],['finite tail',COL.gold],['T ≈ e^(−2kL)',COL.red],['two applications',COL.green]];
   ch.forEach((c,k)=>{const x=-5.0+2.5*k;ZC(B,x,-1.0,2.2,.7,c[1],.3);ZT(B,x,-1.0,c[0],{sz:13,b:1,c:COL.ink});if(k<4)ZA(B,x+1.15,-1.0,x+1.35,-1.0,COL.ink,2)});
   ZB(B,0,-2.0,'particles PENETRATE',{sz:14,c:COL.red});ZB(B,0,-2.35,'forbidden barriers (TSO)',{sz:14,c:COL.red});ZT(B,0,-2.7,'TSO wording; put it in',{sz:14,c:COL.gray});ZT(B,0,-3.05,'line 1 of the answer',{sz:14,c:COL.gray});
   ZT(B,0,-3.45,'STM: a 0.1 nm gap change',{sz:14,c:COL.ink});ZT(B,0,-3.8,'enormous current change',{sz:14,c:COL.ink});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5,x=-5.0+2.5*k;
    b.P([[x-1.1,.4,.22],[x+1.1,.4,.22],[x+1.1,1.8,.22],[x-1.1,1.8,.22]],{c:COL.red,w:3});
    const u=(t%2.5)/2.5,xx=lerp(-5.0,5.0,u);ZD(b,xx,-1.0,COL.red,.14)});
  }}
);
(PACK['phy:4']=PACK['phy:4']||[]).push(
 {conv:true,tp:0,t:'Band structure: metal, semiconductor, insulator as shelves',
  d:'The band picture classifies materials: allowed energies bunch into bands separated by gaps, and what matters is where the electrons sit. A metal\'s highest band is partially filled or overlaps the next, so electrons find empty states easily and it always conducts. A semiconductor has a gap of about 1 eV that thermal energy can cross, so it conducts moderately and controllably. An insulator\'s gap exceeds 3 eV: almost nothing crosses, so it does not conduct.',
  draw(B,i){
   const col=[[-4.2,'METAL',COL.gold],[-0,'SEMICONDUCTOR',COL.teal],[4.2,'INSULATOR',COL.gray]];
   col.forEach(q=>{const x=q[0];ZB(B,x,1.9,q[1],{sz:16,c:q[2]});B.X([x,0,0],[3.2,.1,1.0],{f:COL.teal,a:.35})});
   B.X([-4.2,.35,0],[3.2,.1,1.0],{f:COL.teal,a:.35});B.X([0,1.2,0],[3.2,.1,1.0],{f:COL.teal,a:.35});B.X([4.2,1.5,0],[3.2,.1,1.0],{f:COL.teal,a:.35});
   for(let j=0;j<8;j++){ZD(B,-5.65+j*.36,0.12,COL.blue,.1);ZD(B,-1.45+j*.36,0.12,COL.blue,.1);ZD(B,2.75+j*.36,0.12,COL.blue,.1)}
   [[0,1.2,'Eg ≈ 1 eV'],[4.2,1.5,'Eg > 3 eV']].forEach(g=>{ZA(B,g[0]+1.35,0,g[0]+1.35,g[1],COL.red,1.4);ZA(B,g[0]+1.35,g[1],g[0]+1.35,0,COL.red,1.4);ZT(B,g[0]+1.1,g[1]/2,g[2],{sz:13,c:COL.red,b:1,a:'right'})});
   ZA(B,-.6,.15,-.6,1.1,COL.gold,2);
   const lines=[['band partly filled or','overlapping: electrons','free → conducts always'],['small gap ≈ 1 eV:','thermal excitation','crosses → conducts','moderately'],['huge gap → almost no','excitation → does not','conduct']];
   lines.forEach((l,k)=>l.forEach((tx,j)=>ZT(B,col[k][0],-.7-.35*j,tx,{sz:14,c:k===0?COL.gold:COL.ink})));
   B.dyn((t,b)=>{for(let j=0;j<8;j++){const x=-5.65+((j*.36+t*.35)%2.9);ZD(b,x,.2,COL.gold,.1)}
    const k=(t%3)/3;ZD(b,-.6,k<.5?lerp(.12,1.3,k*2):lerp(1.3,.12,(k-.5)*2),COL.gold,.13);ZD(b,-.6,.12,COL.red,.1);
    const q=(t%2)/2,h=.35*sin(PI*q);ZD(b,3.2,.12+h,COL.gray,.1)});
  }},
 {conv:true,tp:2,t:'Carrier transport: drift and diffusion',
  d:'Carriers move by exactly two channels, and both formulas belong in the answer. Drift: an applied field drags carriers with mobility μ, J_drift = σE = qnμE — electrons one way, holes the other. Diffusion: carriers spill from crowded to sparse regions, J_diff = −qD dn/dx. In a semiconductor both add to the total current. The Fermi level (next slide) is the occupancy reference that doping moves.',
  draw(B,i){
   B.X([-3,1.0,0],[5.2,.9,1.0],{f:COL.teal,a:.15});
   ZB(B,-5.6,1.85,'DRIFT',{sz:16,c:COL.blue,a:'left'});ZA(B,-3.6,1.8,-.8,1.8,COL.gold,2.4);ZB(B,-.5,1.8,'E',{sz:16,c:COL.gold});
   ZT(B,-3.0,.3,'carriers drift along E',{sz:14,c:COL.ink});
   B.X([-3,-1.3,0],[5.2,.9,1.0],{f:COL.teal,a:.15});
   ZB(B,-5.6,-.45,'DIFFUSION',{sz:16,c:COL.red,a:'left'});ZT(B,-3.0,-2.0,'carriers spill from high',{sz:14,c:COL.ink});ZT(B,-3.0,-2.35,'to low concentration',{sz:14,c:COL.ink});
   B.F(u=>[-5.6+5.2*u,-2.5-1.0*u*u,0],0,1,{c:COL.red,w:2.2});ZT(B,-1.0,-2.95,'n(x)',{sz:13,c:COL.red,b:1});ZT(B,-.5,-3.4,'x →',{sz:13,c:COL.gray});
   ZP(B,4.3,1.9,3.6,COL.blue,'DRIFT',['carriers move under','an applied E field','J_drift = σE = q n μ E','(μ = mobility)']);
   ZP(B,4.3,-.75,3.6,COL.red,'DIFFUSION',['carriers move from high','to low concentration','J_diff = −q D dn/dx']);
   B.dyn((t,b)=>{for(let j=0;j<9;j++){const x=-5.6+((j*.55+t*.7)%5.2);ZD(b,x,1.0+.25*sin(j*2.1),COL.blue,.1)}
    for(let j=0;j<4;j++){const x=-5.6+((5.2-(j*1.2+t*.4)%5.2));ZD(b,x,1.0+.25*cos(j*1.7),COL.red,.1)}
    const u=(t%4)/4,sp=2.6*(1-Math.pow(1-u,2));for(let j=0;j<12;j++){const x0=-5.5+2.4*pow(j/11,2),x=x0+sp*(.6+.4*sin(j));if(x<-.5)ZD(b,x,-1.3+.25*sin(j*1.3),j%3?COL.red:COL.blue,.1)}});
  }},
 {conv:true,tp:2,t:'Fermi level and doping: EF moves up for N, down for P',
  d:'The Fermi level is the energy with 50% occupancy probability; doping moves it. In intrinsic (pure) silicon it sits mid-gap and there are few electron–hole pairs. Donors in N-type fill the upper states and push EF up toward the conduction band; acceptors in P-type empty the valence band and pull EF down toward it — quote both shifts. Why Si, not wood: wood has a colossal gap; silicon\'s ≈ 1 eV gap lets thermal energy create a controllable carrier population.',
  draw(B,i){
   B.X([-3.3,1.3,0],[4.6,.1,1.0],{f:COL.teal,a:.35});B.X([-3.3,-1.0,0],[4.6,.1,1.0],{f:COL.teal,a:.35});
   ZB(B,-3.3,1.95,'EF: 50% occupancy energy',{sz:14,c:COL.ink});
   ZT(B,-.9,1.3,'conduction band',{sz:13,c:COL.teal,a:'left',b:1});ZT(B,-.9,-1.0,'valence band',{sz:13,c:COL.teal,a:'left',b:1});
   ZA(B,-1.2,-1.0,-1.2,1.3,COL.red,1.4);ZA(B,-1.2,1.3,-1.2,-1.0,COL.red,1.4);ZT(B,-1.5,.15,'Eg',{sz:13,c:COL.red,b:1,a:'right'});
   ZT(B,-3.3,-1.75,'why Si, not wood?',{sz:14,c:COL.ink});ZT(B,-3.3,-2.1,'wood: colossal Eg;',{sz:14,c:COL.ink});ZT(B,-3.3,-2.45,'Si ≈ 1 eV → controllable',{sz:14,c:COL.ink});ZT(B,-3.3,-2.8,'carrier population',{sz:14,c:COL.ink});
   ZP(B,4.3,1.9,3.6,COL.teal,'INTRINSIC (pure Si)',['EF in the middle of','the gap; few e–h pairs']);
   ZP(B,4.3,.15,3.6,COL.blue,'N-TYPE (donors)',['EF shifts UP toward','the conduction band']);
   ZP(B,4.3,-1.6,3.6,COL.red,'P-TYPE (acceptors)',['EF shifts DOWN toward','the valence band']);
   B.dyn((t,b)=>{const st=Math.floor(t/2)%3,y=[.15,.9,-.6][st],c=[COL.teal,COL.blue,COL.red][st];
    b.L([[-5.6,y,.1],[-1.0,y,.1]],{c:COL.gold,w:3,d:[8,5]});
    if(st===1)for(let j=0;j<4;j++)ZD(b,-5.2+j*.9,.95,COL.blue,.1);if(st===2)for(let j=0;j<4;j++)ZD(b,-5.2+j*.9,-.7,COL.red,.1);
    const cy=[1.1,-.65,-2.4][st];b.P([[2.6,cy-.75,.05],[6.0,cy-.75,.05],[6.0,cy+.75,.05],[2.6,cy+.75,.05]],{c:COL.gold,w:3});
    ZD(b,-3.3,y+.2,COL.gold,.13)});
  }}
);
(PACK['phy:4']=PACK['phy:4']||[]).push(
 {conv:true,tp:5,t:'LED vs photodiode: one junction, both ways',
  d:'The two junction devices are mirror images. The LED runs FORWARD: electrons recombine with holes and release the band-gap energy as photons, so the colour (λ) is a materials choice set by Eg. The photodiode runs REVERSE: incident photons with hν > Eg create electron–hole pairs that the junction field sweeps out as a photocurrent. Emission and detection are the same physics — one device, two directions of conversion between electrical energy and light.',
  draw(B,i){
   const dev=(x,t1,lines,plus)=>{B.X([x,.6,0],[2.4,1.0,1.2],{f:COL.pink,a:.3});B.X([x,-.6,0],[2.4,1.0,1.2],{f:COL.blue,a:.3});B.X([x,0,0],[2.4,.06,1.2],{f:COL.gold,a:.5});
    ZB(B,x,1.5,'p',{sz:14,c:COL.pink});ZB(B,x,-1.5,'n',{sz:14,c:COL.blue});ZB(B,x-1.55,1.0,plus?'+':'−',{sz:20,c:plus?COL.red:COL.blue});ZB(B,x-1.55,-1.0,plus?'−':'+',{sz:20,c:plus?COL.blue:COL.red});
    ZB(B,x,1.95,t1,{sz:16,c:plus?COL.red:COL.teal});lines.forEach((l,k)=>ZT(B,x,-1.95-.35*k,l,{sz:14,c:COL.ink}))};
   dev(-4.3,'LED',['forward-biased junction','recombination → light'],true);
   dev(1.1,'PHOTODIODE',['REVERSE bias → light in','creates carriers →','current'],false);
   [[.6,.0,1.9,.9],[.6,0,2.0,0],[.6,0,1.9,-.9]].forEach(q=>B.A([-4.3+q[0],q[1],0],[-4.3+q[2],q[3],0],{c:COL.gold,w:2.4}));
   [[.6,.0,1.9,.9],[.6,0,2.0,0],[.6,0,1.9,-.9]].forEach(q=>B.A([1.1+q[2],q[3],0],[1.1+q[0],q[1],0],{c:COL.gold,w:2.4}));
   ZB(B,-2.2,.9,'photons out',{sz:13,c:COL.gold});ZB(B,3.2,.9,'photons in',{sz:13,c:COL.gold});
   ZP(B,4.6,-.6,3.0,COL.gold,'ONE DEVICE,',['two directions of','conversion:','electrical ⇄ light']);
   B.dyn((t,b)=>{const u=(t%2)/2;
    [-.3,.1,.5].forEach((dx,k)=>{const v=(u+k*.33)%1;ZD(b,-4.3+dx,lerp(-.9,-.05,v),0,COL.blue,.1);ZD(b,-4.3+dx+.2,lerp(.9,.05,v),0,COL.pink,.1)});
    [[.6,.0,1.9,.9],[.6,0,2.0,0],[.6,0,1.9,-.9]].forEach((q,k)=>{const v=((u*1.3+k*.3)%1);ZD(b,-4.3+lerp(q[0],q[2],v),lerp(q[1],q[3],v),0,COL.gold,.12)});
    [[.6,.0,1.9,.9],[.6,0,2.0,0],[.6,0,1.9,-.9]].forEach((q,k)=>{const v=((u*1.1+k*.25)%1);ZD(b,1.1+lerp(q[2],q[0],v),lerp(q[3],q[1],v),0,COL.gold,.12)});
    [-.3,.1,.5].forEach((dx,k)=>{const v=(u*1.3+k*.33)%1;ZD(b,1.1+dx,lerp(-.05,-.9,v),0,COL.blue,.1);ZD(b,1.1+dx+.2,lerp(.05,.9,v),0,COL.pink,.1)})});
  }},
 {conv:true,tp:6,t:'Hall effect: a magnetic field pushes charges sideways',
  d:"Current I flows along a conducting slab and a magnetic field B is applied into the page. Each moving charge feels F = qv × B and is pushed sideways; charges pile up on one edge until their transverse field balances the Lorentz force, and a Hall voltage V_H appears across the slab, transverse to both I and B. Its sign gives the carrier type: a negative top edge means the carriers are electrons (N-type), a positive top edge means holes (P-type).",
  draw(B,i){
   B.X([-2.4,0,0],[4.6,.7,2.4],{f:COL.teal,a:.25});
   B.A([-5.9,0,0],[-4.8,0,0],{c:COL.red,w:2.6});ZB(B,-5.4,.45,'I →',{sz:15,c:COL.red});
   [-3.6,-2.4,-1.2].forEach(x=>B.A([x,.6,1.9],[x,.6,-.5],{c:COL.blue,w:2.2}));
   ZB(B,-2.4,1.3,'B into the page (⊗)',{sz:14,c:COL.blue});
   B.X([1.6,0,0],[.9,.7,.6],{f:COL.gold,a:.35});ZB(B,1.6,0,'V_H',{sz:15,c:COL.gold});
   ZL(B,[[-.1,.35,0],[1.15,.25,0]],COL.ink,2);ZL(B,[[-.1,-.35,0],[1.15,-.25,0]],COL.ink,2);
   for(let j=0;j<6;j++)ZD(B,-4.2+j*.7,.4,0,COL.blue,.09);
   ZT(B,-.5,.62,'−',{sz:18,c:COL.blue,b:1});ZT(B,-.15,-.62,'+',{sz:18,c:COL.red,b:1});
   ZB(B,-2.4,-.95,'charges pile on one edge',{sz:14,c:COL.ink});ZT(B,-2.4,-1.35,'top edge − → electrons',{sz:14,c:COL.red});ZT(B,-2.4,-1.7,'(N-type)',{sz:14,c:COL.red});
   ZP(B,4.35,1.9,3.7,COL.red,'HALL VOLTAGE',['V_H = R_H · I·B / t','transverse to I and B']);
   ZP(B,4.35,-.1,3.7,COL.teal,'FORCE',['F = q v × B','pushes drifting charges','sideways until balanced']);
   ZP(B,4.35,-2.2,3.7,COL.gold,'ONE-LINER',['a magnetic field pushes','charges drift sideways;','V_H identifies type,','density and mobility']);
   B.dyn((t,b)=>{for(let j=0;j<7;j++){const u=(t*.45+j/7)%1,x=lerp(-4.7,-.2,u),y=lerp(-.3,.3,u*u);ZD(b,x,y,.3,COL.blue,.11)}
    const p=.5+.5*Math.sin(t*6);for(let j=0;j<6;j++)b.D([-4.2+j*.7,.4,-.3],.07+.05*p,{f:COL.blue});
    b.A([1.6,.5,0],[1.6,.9,0],{c:COL.gold,w:1+3*p})});
  }},
 {conv:true,tp:6,t:'What the Hall voltage gives, and the two lab links',
  d:'The Hall voltage V_H = R_H·I·B/t is a diagnostic: its sign identifies the carrier type (the proof that some conductors conduct by holes), its magnitude gives R_H = 1/(nq), hence the density n, with mobility μ = σR_H for free. Lab LE-10 measures V_H for both polarities of B and I: sign → type, slope → R_H → n. Lab LE-11 is the four-probe band-gap experiment: resistivity versus temperature is plotted and Eg read from the slope; four probes exclude contact resistance.',
  draw(B,i){
   ZL(B,[[-5.2,-2.0],[-5.2,1.6]],COL.gray,1.4);ZL(B,[[-5.2,-.6],[-.8,-.6]],COL.gray,1.4);
   ZL(B,[[-4.4,-1.3],[-1.6,1.3]],COL.red,2.6);
   ZT(B,-5.45,1.5,'V_H',{sz:14,c:COL.gray,b:1,a:'right'});ZT(B,-.75,-.95,'B',{sz:14,c:COL.gray,b:1});ZT(B,-1.9,1.6,'slope = R_H·I/t',{sz:13,c:COL.red,b:1});ZT(B,-4.5,-1.55,'−B, −V_H',{sz:13,c:COL.gray});
   B.X([-3.0,-2.85,0],[4.6,.5,.8],{f:COL.teal,a:.25});
   [[-4.8,COL.red,'I'],[-3.9,COL.gold,'V'],[-2.1,COL.gold,'V'],[-1.2,COL.red,'I']].forEach(q=>{B.X([q[0],-2.3,0],[.14,.6,.5],{f:q[1],a:.6});ZB(B,q[0],-1.95,q[2],{sz:13,c:q[1]})});
   ZT(B,-3.0,-3.3,'outer probes inject I,',{sz:14,c:COL.ink});ZT(B,-3.0,-3.65,'inner probes sense V →',{sz:14,c:COL.ink});ZT(B,-3.0,-4.0,'no contact resistance',{sz:14,c:COL.gray});
   ZP(B,4.35,1.9,3.7,COL.red,'WHAT HALL GIVES YOU',['sign of V_H → carrier TYPE','R_H = 1/(nq) → density n','plus mobility μ = σR_H']);
   ZP(B,4.35,-.3,3.7,COL.teal,'LAB LE-10: HALL',['measure V_H for both','polarities of B and I →','sign → type, slope → n']);
   ZP(B,4.35,-2.45,3.7,COL.gold,'LAB LE-11: BAND GAP',['resistivity vs T → plot:','Eg from the slope','no contact resistance']);
   B.dyn((t,b)=>{const u=(t%3)/3,s=u<.5?lerp(-1,1,u*2):lerp(1,-1,(u-.5)*2);ZD(b,-3.0+1.4*s,-.6+1.3*s,COL.gold,.15);
    const p=.5+.5*Math.sin(t*7);[[-4.8],[-1.2]].forEach(q=>b.D([q[0],-2.85,.45],.08+.06*p,{f:COL.red}));[[-3.9],[-2.1]].forEach(q=>b.D([q[0],-2.85,.45],.06+.05*(1-p),{f:COL.gold}))});
  }}
);
(PACK['phy:4']=PACK['phy:4']||[]).push(
 {conv:true,tp:7,t:'Solar cell: how sunlight becomes current, no bias needed',
  d:'A solar cell absorbs photons with hν > Eg in and around the junction; each creates an electron–hole pair, and the built-in junction field separates the pair — electrons to the n side, holes to the p side — so carriers are swept out and a current flows through the load. No external bias is needed: the junction itself is the generator. It runs in the fourth quadrant of its own diode curve, sourcing power while light shines.',
  draw(B,i){
   B.X([-3.4,.2,0],[4.4,.5,2.4],{f:COL.blue,a:.3});B.X([-3.4,-.1,0],[4.4,.06,2.4],{f:COL.gold,a:.5});B.X([-3.4,-.6,0],[4.4,.5,2.4],{f:COL.pink,a:.3});
   B.T([-3.4,.2,1.28],'n-layer',{sz:15,b:1,c:COL.blue});B.T([-3.4,-.6,1.28],'p-layer',{sz:15,b:1,c:COL.pink});
   [-4.8,-3.4,-2.0].forEach(x=>B.A([x,1.6,0],[x,.55,0],{c:COL.gold,w:2.4}));
   ZB(B,-3.4,1.9,'sunlight: photons with hν > Eg',{sz:15,c:COL.gold});
   B.A([-5.2,.4,0],[-5.2,-.8,0],{c:COL.teal,w:2.4});ZT(B,-4.9,-.9,'built-in field E',{sz:13,c:COL.teal,b:1});
   ZL(B,[[-1.2,.45,0],[.4,.45,0],[.4,.2,0]],COL.ink,2);ZL(B,[[-1.2,-.85,0],[.4,-.85,0],[.4,-.6,0]],COL.ink,2);
   B.X([.4,-.2,0],[.7,.7,.6],{f:COL.green,a:.35});ZB(B,.4,-.2,'load',{sz:14,c:COL.ink});
   const chips=['1  photon absorbed','2  e–h pair created','3  field separates','4  current → load'];
   chips.forEach((c,k)=>{const x=-4.9+2.7*k;ZC(B,x,-1.75,2.5,.6,k%2?COL.teal:COL.gold,.3);ZT(B,x,-1.75,c,{sz:13,b:1});if(k<3)ZA(B,x+1.3,-1.75,x+1.4,-1.75,COL.ink,2)});
   ZP(B,-3.3,-2.7,5.8,COL.red,'NO EXTERNAL BIAS NEEDED',['the junction IS the generator']);
   B.dyn((t,b)=>{const u=(t%2)/2;
    [-4.8,-3.4,-2.0].forEach((x,k)=>{const v=(u+k*.3)%1;ZD(b,x,lerp(1.6,.55,v),0,COL.gold,.13);const w=(v-.6)/.4;
     if(w>0){ZD(b,x+.25,lerp(-.1,.6,w),0,COL.blue,.11);ZD(b,x-.1,lerp(-.1,-.6,w),0,COL.pink,.11)}});
    const k=Math.floor(t/1.2)%4,x=-4.9+2.7*k;b.P([[x-1.25,-2.05,.05],[x+1.25,-2.05,.05],[x+1.25,-1.45,.05],[x-1.25,-1.45,.05]],{c:COL.red,w:3});
    const s=(t*.6)%1;let px,py;if(s<.4){px=lerp(-1.2,.4,s/.4);py=.45}else if(s<.6){px=.4;py=lerp(.45,-.6,(s-.4)/.2)}else{px=lerp(.4,-1.2,(s-.6)/.4);py=-.85}
    ZD(b,px,py,0,COL.green,.13)});
  }},
 {conv:true,tp:7,t:'Solar cell I–V curve: Isc, Voc, MPP and the fill factor',
  d:'The I–V curve of an illuminated cell sits in the fourth quadrant: it delivers current at a positive voltage. Key points: Isc (V = 0), proportional to sunlight; Voc (I = 0), the voltage ceiling; the maximum power point. The fill factor FF = (Vmp·Imp)/(Voc·Isc) measures how square the curve is, ideally → 1; efficiency = P_out/P_in with sunlight ≈ 1000 W/m². Renewable: no fuel, no emission, no moving parts — limited by Eg (≈ 1.1 eV for Si) and intensity.',
  draw(B,i){
   const O=[-1.8,1.5],f=v=>[O[0]+2.4*v,O[1]-3.0*(1-pow(v,8)),0];
   ZL(B,[[O[0],O[1]-3.6],[O[0],O[1]+.4]],COL.gray,1.4);ZL(B,[[O[0]-.4,O[1]],[O[0]+2.9,O[1]]],COL.gray,1.4);
   B.F(u=>f(u),0,1,{c:COL.red,w:2.8,seg:60});
   ZL(B,[[O[0],f(.76)[1]],[f(.76)[0],f(.76)[1]],[f(.76)[0],O[1]]],COL.gold,1.6,{d:[5,4]});
   ZD(B,O[0],O[1]-3.0,COL.red,.14);ZD(B,O[0]+2.4,O[1],COL.red,.14);ZD(B,f(.76)[0],f(.76)[1],COL.gold,.15);
   ZT(B,O[0]+2.45,O[1]+.35,'Voc (open-circuit)',{sz:14,c:COL.red,b:1,a:'left'});ZB(B,O[0],O[1]-3.4,'Isc (short-circuit)',{sz:14,c:COL.red});
   ZB(B,f(.76)[0]+.4,f(.76)[1]-.35,'MPP',{sz:14,c:COL.gold,a:'left'});ZT(B,O[0]+2.9,O[1]-.4,'V →',{sz:14,c:COL.gray});ZT(B,O[0]-.3,O[1]-1.4,'I ↓',{sz:14,c:COL.gray,a:'right'});
   ZT(B,-.8,-2.55,'renewable: no fuel,',{sz:13,c:COL.ink});ZT(B,-.8,-2.9,'no emission, no moving',{sz:13,c:COL.ink});ZT(B,-.8,-3.25,'parts; limited by Eg',{sz:13,c:COL.ink});ZT(B,-.8,-3.6,'(Si ≈ 1.1 eV), intensity',{sz:13,c:COL.ink});ZT(B,-.8,-3.95,'in the 4th quadrant',{sz:13,c:COL.gray});
   ZP(B,4.5,1.9,3.4,COL.red,'CHARACTERISTIC POINTS',['Voc: open circuit, I = 0','Isc: short circuit, V = 0','(∝ sunlight)','maximum power point']);
   ZP(B,4.5,-.75,3.4,COL.gold,'FILL FACTOR',['FF = (Vmp·Imp)/(Voc·Isc)','ideally → 1']);
   ZP(B,4.5,-2.45,3.4,COL.teal,'EFFICIENCY',['P_out / P_in','sunlight ≈ 1000 W/m²']);
   B.dyn((t,b)=>{const u=(t%4)/4,v=u<.5?u*2:2-u*2,p=[O[0]+2.4*v,O[1]-3.0*(1-pow(v,8)),0];ZD(b,p[0],p[1],0,COL.blue,.15);
    b.L([[O[0],f(.76)[1],.05],[f(.76)[0],f(.76)[1],.05],[f(.76)[0],O[1],.05]],{c:COL.gold,w:1+2*(.5+.5*Math.sin(t*5))})});
  }}
);
(PACK['phy:4']=PACK['phy:4']||[]).push(
 {conv:true,tp:9,t:'Why the nanoscale (1–100 nm) is special',
  d:'Between 1 and 100 nm two things change at once. The surface-to-volume ratio explodes — most atoms sit on the surface, so chemistry speeds up. And quantum confinement makes the effective band gap grow as the size shrinks, so gold turns ruby-red and the absorption edge shifts (lab LE-12). Materials become mechanically stronger and electrical conductance becomes quantised. Bulk properties stop being size-independent — that IS nanoscience.',
  draw(B,i){
   B.X([-4.6,.4,0],[1.8,1.8,1.8],{f:COL.gold,a:.3});
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)ZD(B,-5.2+i*.6,.4-.6+j*.6,.92,COL.ink,.08);
   ZB(B,-4.6,-.85,'bulk: few surface atoms',{sz:14,c:COL.ink});
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){B.X([-1.9+i*.6,.05+j*.6,-.3+k*.6],[.5,.5,.5],{f:COL.red,a:.3});ZD(B,-1.9+i*.6,.05+j*.6,COL.ink,.06,-.3+k*.6)}
   ZB(B,-1.6,-.85,'nano: most atoms on the',{sz:14,c:COL.ink});ZB(B,-1.6,-1.2,'surface',{sz:14,c:COL.ink});ZT(B,-1.6,-1.55,'→ chemistry speeds up',{sz:14,c:COL.red,b:1});
   ZT(B,-3.1,-2.2,'properties stop being',{sz:14,c:COL.ink});ZT(B,-3.1,-2.55,'size-independent — that',{sz:14,c:COL.ink});ZT(B,-3.1,-2.9,'IS nanoscience',{sz:14,c:COL.ink});
   ZP(B,3.9,1.9,4.6,COL.gold,'WHY NANOSCALE IS SPECIAL',['(1–100 nm)','surface/volume explodes','→ chemistry speeds up']);
   ZP(B,3.9,-.3,4.6,COL.teal,'QUANTUM CONFINEMENT',['effective band gap GROWS','as size shrinks']);
   ZP(B,3.9,-2.0,4.6,COL.red,'WHAT CHANGES',['gold turns ruby-red,','absorption edge shifts,','stronger, quantised']);
   B.dyn((t,b)=>{const u=(t%3)/3,p=.5+.5*Math.sin(t*6);
    b.X([-4.6,.4,0],[1.8,1.8,1.8],{f:COL.gold,a:.05+.1*p});
    for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)b.X([-1.9+i*.6,.05+j*.6,-.3+k*.6],[.5,.5,.5],{f:COL.red,a:.1+.2*p});
    const x=lerp(-3.6,-2.4,u);ZD(b,x,.4+.8*sin(PI*u),0,COL.teal,.15)});
  }},
 {conv:true,tp:9,t:'Confinement → band gap: smaller size, larger gap, new colour',
  d:'Confinement changes the band gap by particle-in-a-box logic from Unit 4: a smaller box means a larger E₁ = h²/8mL², so the effective gap grows as the particle shrinks. The absorption and the blue photoluminescence therefore shift to shorter λ — the same material in a different size shows a different colour. TSO wording: unique properties = large surface-to-volume ratio + changed band gap + altered optical, electrical and mechanical behaviour.',
  draw(B,i){
   ZL(B,[[-5.6,-2.6],[-.4,-2.6]],COL.gray,1.4);ZL(B,[[-5.6,-2.6],[-5.6,1.9]],COL.gray,1.4);
   B.F(u=>[-5.4+4.8*u,-1.6+3.0*u*u,0],0,1,{c:COL.red,w:2.8,seg:50});
   ZL(B,[[-5.6,-1.6],[-5.4+4.8*.0,-1.6]],COL.gray,1);ZL(B,[[-5.6,-1.6],[-.6,-1.6]],COL.gray,1.2,{d:[5,4]});
   ZT(B,-5.35,-1.3,'bulk Eg',{sz:13,c:COL.gray,a:'left'});ZT(B,-5.4,-2.95,'big',{sz:13,c:COL.gray});ZT(B,-.4,-2.95,'small →',{sz:13,c:COL.gray});
   ZB(B,-3.0,1.6,'big → small: gap ↑',{sz:15,c:COL.red});ZT(B,-5.35,1.75,'effective gap',{sz:13,c:COL.gray,a:'left'});
   ZD(B,-.3,1.3,0,COL.gold,.3);ZD(B,.7,1.3,0,COL.red,.2);ZD(B,1.5,1.3,0,COL.blue,.13);
   ZT(B,.6,.75,'same material, different',{sz:13,c:COL.ink});ZT(B,.6,.4,'SIZE, different colour',{sz:13,c:COL.ink});
   [[-.5,-.6],[.5,-.6]].forEach(q=>ZL(B,[[q[0]-.5,q[1]],[q[0]+.5,q[1]]],COL.teal,2.6));
   ZL(B,[[-.5,-1.1],[.5,-1.1]],COL.teal,2.6);ZL(B,[[.5,-1.1],[1.5,-1.1]],COL.teal,2.6);
   ZB(B,0,-1.4,'big',{sz:13,c:COL.teal});ZB(B,1.0,-1.4,'small',{sz:13,c:COL.teal});ZT(B,.5,-2.05,'gap ↑',{sz:13,c:COL.red,b:1});
   ZP(B,4.4,1.9,3.4,COL.teal,'PARTICLE-IN-A-BOX LOGIC',['smaller box → larger','E₁ = h²/8mL² →','larger effective gap']);
   ZP(B,4.4,.15,3.4,COL.red,'CONSEQUENCE',['absorption / blue','photoluminescence shifts','to shorter λ']);
   ZP(B,4.4,-2.0,3.4,COL.gold,'TSO 5e WORDING',['large surface/volume,','changed band gap,','altered behaviour']);
   B.dyn((t,b)=>{const u=(t%4)/4,v=u<.5?u*2:2-u*2;ZD(b,-5.4+4.8*v,-1.6+3.0*v*v,0,COL.gold,.15);
    const g=-.6-.5*v;b.L([[.5,g,0],[1.5,g,0]],{c:COL.teal,w:2.6});b.L([[1.5,-1.1,0],[1.5,g,0]],{c:COL.red,w:1.6,d:[5,4]});b.L([[.5,-1.1,0],[.5,g,0]],{c:COL.red,w:1.6,d:[5,4]});
    b.D([1.5,1.3,0],.13+.08*(1-v),{f:COL.blue});b.D([-.3,1.3,0],.3-.1*(1-v),{f:COL.gold})});
  }},
 {conv:true,tp:10,t:'Classification: 0D dot, 1D wire, 2D film, 3D bulk',
  d:'Count the unconfined axes. 0D: a quantum dot is confined in all three directions and has atom-like discrete levels. 1D: nanowires and nanotubes are confined in two, so transport runs along the axis. 2D: thin films and graphene are confined in one, giving sheet transport. 3D: bulk material has no confinement and therefore continuous bands. The classification sentence to quote: 0D dot (all three confined), 1D wire (two), 2D film (one), 3D bulk (none).',
  draw(B,i){
   const xs=[-4.6,-1.6,1.4,4.4];
   ZD(B,xs[0],.5,0,COL.red,.4);
   ZCX(B,xs[1]-1.2,xs[1]+1.2,.18,.5,{f:COL.teal,a:.5});
   B.X([xs[2],.5,0],[2.0,.08,1.6],{f:COL.blue,a:.45});
   B.X([xs[3],.5,0],[1.4,1.4,1.4],{f:COL.gold,a:.3});
   [1.25,1.55,1.85].forEach((y,k)=>ZD(B,xs[0],y,0,COL.red,.13));
   [1.3,1.6,1.9].forEach(y=>ZL(B,[[xs[1]-.4,y,0],[xs[1]+.4,y,0]],COL.teal,2));
   [1.4,1.8].forEach(y=>ZL(B,[[xs[2]-.8,y,0],[xs[2]+.8,y,0]],COL.blue,2.4));
   B.P([[xs[3]-.8,1.2,0],[xs[3]+.8,1.2,0],[xs[3]+.8,1.9,0],[xs[3]-.8,1.9,0]],{f:COL.gold,a:.5,nostroke:1});
   const L=[['0D','quantum dots','confined in ALL 3','atom-like levels'],['1D','nanowires, nanotubes','confined in 2','transport along the axis'],['2D','thin films, graphene','confined in 1','→ sheet transport'],['3D','bulk','no confinement','→ continuous bands']];
   L.forEach((l,k)=>{ZB(B,xs[k],-.6,l[0],{sz:17,c:[COL.red,COL.teal,COL.blue,COL.gold][k]});ZT(B,xs[k],-1.1,l[1],{sz:13,b:1});ZT(B,xs[k],-1.48,l[2],{sz:13});ZT(B,xs[k],-1.86,l[3],{sz:13,c:COL.gray})});
   ZT(B,0,-2.5,'count unconfined axes:',{sz:14,c:COL.ink});ZT(B,0,-2.85,'dot 0, wire 1, film 2,',{sz:14,c:COL.ink});ZT(B,0,-3.2,'bulk 3',{sz:14,c:COL.ink});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,x=xs[k],c=[COL.red,COL.teal,COL.blue,COL.gold][k];
    b.P([[x-1.45,-2.3,.05],[x+1.45,-2.3,.05],[x+1.45,2.1,.05],[x-1.45,2.1,.05]],{c:c,w:3});
    const u=(t%2)/2;b.D([xs[0],.5,0],.42+.06*Math.sin(t*6),{f:COL.red});ZD(b,xs[1]-1.2+2.4*u,.5,0,COL.gold,.13);ZD(b,xs[2]-.9+1.8*u,.58,.5-.9*u,COL.gold,.13);
    for(let j=0;j<4;j++)ZD(b,xs[3]+.5*sin(t*1.5+j*1.6),.5+.5*cos(t*1.2+j),.5*sin(t+j*.8),COL.gold,.11)});
  }}
);
}


}

}
