// @ts-nocheck
import {
  COL, PI, sin, cos, sqrt, abs, exp, pow, lerp, v3, plane, axes,
  nd, ringPts, bx, tpos, zig, sineW, lab, ribbon, gam, arc, cylx, plot, rnd, pil,
  V3DynCallback
} from './v3Helpers';

export function buildV3PackDyn(): Record<string, Record<number, V3DynCallback>> {
  const PACKDYN: Record<string, Record<number, V3DynCallback>> = {};

const DY_ai_ease=u=>1-Math.pow(1-Math.min(1,Math.max(0,u)),3); // ease-out cubic
PACKDYN['ai:0']={
 1:(t,b)=>{ // PEAS: the agent hands out its four description words in turn (P→E→A→S); sensors feed in, actions go out
  const T=1.5,k=Math.floor(t/T)%4,u=(t%T)/T;
  const B4=[[-3.4,1.6,COL.red],[3.4,1.6,COL.gold],[-3.4,-1.8,COL.blue],[3.4,-1.8,COL.green]],I4=[[-1.1,.4],[1.1,.4],[-1.1,-.45],[1.1,-.45]];
  const [x,y,col]=B4[k],ex=x>0?x-.6:x+.6,iy=I4[k][1],ix=I4[k][0];
  const g=.22*(1-cos(2*PI*u))/2;b.X([0,0,0],[2.2*(1+g),1.6*(1+g),1.6*(1+g)],{c:COL.teal,w:2.6}); // the agent pulses once per word
  if(u<.62){const e=DY_ai_ease(u/.5);let px,py,r; // the word travels out along the dashed line, then sinks into its box
   if(u<.5){px=ix+(ex-ix)*e;py=iy+(y-iy)*e;r=.17}else{const s=(u-.5)/.12;px=ex+(x-ex)*s;py=y;r=.17*(1-s)}
   b.D([px,py,0],r,{f:col})}
  if(u>.45){const s=(u-.45)/.55;b.C([x,y,-.78],.8+.55*s,{n:'z',f:col,a:.5*(1-s),nostroke:1})} // glow behind the active word
  const f=(t*.55)%1;b.D([2.8-1.7*f,-1.8+1.35*f,0],.11,{f:COL.green});b.D([-1.1-1.7*f,-.45-1.35*f,0],.11,{f:COL.blue}); // sensors → agent → actuators
 },
 2:(t,b)=>{ // Types of environment: each scale is set in turn; the vacuum (teal) stays near the easy end, the taxi (red) slides to the hard end
  const T=1.25,k=Math.floor(t/T)%6,u=(t%T)/T,y=2.8-k*1.1,e=DY_ai_ease(u/.6);
  const tx=[1.2,-3,-3,-3,-3,-3][k],rx=[2.4,3,3,3,3,3][k];
  b.L([[-3,y,0],[3,y,0]],{c:COL.gold,w:4.5});
  b.D([-3+(tx+3)*e,y,0],.24,{f:COL.teal});b.D([-3+(rx+3)*e,y,0],.24,{f:COL.red});
  const s=Math.max(0,(u-.6)/.4);b.C([tx,y,0],.32+.4*s,{n:'z',c:COL.teal,w:2.4});b.C([rx,y,0],.32+.4*s,{n:'z',c:COL.red,w:2.4});
 },
 3:(t,b)=>{ // Five kinds of agent: a climber walks up the ladder step by step; each step up handles harder environments
  const T=6.5,p=(t%T)/T*5,k=Math.floor(p)%5,w=p-Math.floor(p),xs=[-4,-2,0,2,4],top=[-1.5,-.1,1.3,2.7,4.1],cs=[COL.gray,COL.gold,COL.teal,COL.blue,COL.red],z=.8;
  let q;
  if(w<.55)q=[xs[k]-.85+1.7*(w/.55),top[k],z];
  else{const s=(w-.55)/.45,n=(k+1)%5;q=[xs[k]+.85+(xs[n]-xs[k]-1.7)*s,top[k]+(top[n]-top[k])*s+(k===4?1.8:.7)*sin(PI*s),z]}
  b.D(q,.22,{f:COL.red});
  const g=.15*(1-cos(2*PI*w))/2,h=1.4+k*1.4;b.X([xs[k],top[k]-h/2,0],[1.7+g,h+g,1.6+g],{c:cs[k],w:2.6});
 }};
const DY_ai_cl=u=>u<0?0:u>1?1:u,DY_ai_io=u=>{u=DY_ai_cl(u);return u*u*(3-2*u)},DY_ai_ob=(b,c,s,prog,col)=>{const g=.28*sin(PI*DY_ai_cl(prog));b.X(c,[s[0]+g,s[1]+g,s[2]+g],{c:col,w:2.6})}; // outline pulse around a box
PACKDYN['ai:1']={
 2:(t,b)=>{ // A*: cost-so-far dots leave S for A and B, the f bars fill, the lower bar f(B)=5 is chosen and the token runs S→B→G
  const T=6,tt=t%T,S=[-4.5,0,0],A=[0,2.2,0],Bn=[0,-2.2,0],G=[4.5,0,0];
  const u1=DY_ai_io(tt/1.3),fill=DY_ai_io((tt-1.4)/1.1)*(1-DY_ai_io((tt-5.5)/.5)),u3=DY_ai_io((tt-3.4)/2);
  if(tt<.7)b.C(S,.32+.5*sin(PI*tt/.7),{n:'z',c:COL.gold,w:2.4}); // S pulses
  if(tt<1.3){b.D(v3.lerp(S,A,u1),.16,{f:COL.red});b.D(v3.lerp(S,Bn,u1),.16,{f:COL.teal})} // g adds up on the way
  const pa=DY_ai_cl((tt-1.3)/.7);
  if(tt>1.3&&pa<1){b.C(A,.32+.5*sin(PI*pa),{n:'z',c:COL.gold,w:2.4});b.C(Bn,.32+.5*sin(PI*pa),{n:'z',c:COL.gold,w:2.4})} // h is read off
  if(fill>0){const h1=2.4*fill,h2=2*fill;b.X([.9,.3+h1/2,0],[.44,h1,.44],{f:COL.red,a:.7,nostroke:1});b.X([.9,-1.2+h2/2,0],[.44,h2,.44],{f:COL.teal,a:.7,nostroke:1})}
  const ps=DY_ai_cl((tt-2.5)/.9);if(ps>0&&ps<1)DY_ai_ob(b,[.9,-.2,0],[.5,2,.5],ps,COL.teal); // lowest f wins
  if(tt>3.4&&tt<5.5){const P=s=>s<.5?v3.lerp(S,Bn,s*2):v3.lerp(Bn,G,(s-.5)*2);b.D(P(u3),.23,{f:COL.red});for(let i=1;i<=3;i++)b.D(P(Math.max(0,u3-.07*i)),.15-.03*i,{f:COL.gold})}
  const pg=DY_ai_cl((tt-5.4)/.7);if(tt>5.4&&pg<1)b.C(G,.32+.6*sin(PI*pg),{n:'z',c:COL.gold,w:2.6});
 },
 3:(t,b)=>{ // Minimax with alpha-beta: the left leaf's 3 backs up to MAX; the right MIN can only show ≤ 2, so its next branch is cut
  const T=7.5,tt=t%T,ph=(a,c)=>DY_ai_cl((tt-a)/(c-a)),Lf=[-4.2,-2,0],Lf2=[1.8,-2,0],LM=[-3,.8,0],RM=[3,.8,0],MX=[0,3,0];
  const p1=ph(0,.8),p2=ph(.6,1.4),p3=ph(1.4,2.1),p4=ph(2.1,2.9),p5=ph(2.9,3.5),p6=ph(3.5,4.3),p7=ph(4.1,4.9),p8=ph(4.9,5.5),p9=ph(5.5,6.1),p11=ph(6.0,6.6);
  if(p1<1)DY_ai_ob(b,Lf,[.8,.8,.5],p1,COL.teal);
  if(p2>0&&p2<1)b.D(v3.lerp([-4.2,-1.6,0],[-3,.4,0],p2),.16,{f:COL.red});
  if(p3>0&&p3<1)DY_ai_ob(b,LM,[1.4,.8,.6],p3,COL.gold);
  if(p4>0&&p4<1)b.D(v3.lerp([-3,1.2,0],[0,2.6,0],p4),.18,{f:COL.red}); // 3 goes up: alpha = 3
  if(p5>0&&p5<1)DY_ai_ob(b,MX,[1.4,.8,.6],p5,COL.gold);
  if(p6>0&&p6<1)DY_ai_ob(b,Lf2,[.8,.8,.5],p6,COL.teal);
  if(p7>0&&p7<1)b.D(v3.lerp([1.8,-1.6,0],[3,.4,0],p7),.16,{f:COL.red});
  if(p8>0&&p8<1)DY_ai_ob(b,RM,[1.4,.8,.6],p8,COL.gold);
  if(p9>0&&p9<1)b.D(v3.lerp([3,1.2,0],[0,2.6,0],p9),.16,{f:COL.gray}); // ≤ 2 goes up and loses to 3
  if(p11>0&&p11<1)DY_ai_ob(b,MX,[1.4,.8,.6],p11,COL.red); // MAX keeps 3
  const pc=ph(6.1,6.6),pd=DY_ai_io((tt-6.3)/1.1);
  if(pc>0){const m=[3.6,-.55,0],L=.38*pc;b.L([[3,.4,0],[4.2,-1.5,0]],{c:COL.red,w:2.2,d:[4,4]});b.L([[m[0]+.845*L,m[1]+.534*L,0],[m[0]-.845*L,m[1]-.534*L,0]],{c:COL.red,w:3.4});
   if(pd>0&&pd<1){const s=(pd<.5?pd*2:2-pd*2)*.44;b.D([3+1.2*s,.4-1.9*s,0],.12,{f:COL.gray})}} // the next branch is cut: a dot tries it and is turned back
 }};
PACKDYN['ai:2']={
 2:(t,b)=>{ // Semantic network: Tweety's token climbs the is-a links (Canary → Bird → Animal), Bird lends "can fly", and the property flies back down to Tweety
  const T=6,tt=t%T,P=[[-5,-2.6,0],[-2.8,-2,0],[-2.8,.6,0],[0,3,0]],cs=[COL.green,COL.red,COL.gold,COL.gold];
  const sg=Math.min(2,Math.floor(tt/.6)),fr=tt/.6-sg;
  if(tt<1.8){b.D(v3.lerp(P[sg],P[sg+1],DY_ai_io(fr)),.2,{f:COL.green});b.C(P[sg+1],.4+.35*sin(PI*fr),{n:'z',c:cs[sg+1],w:2.6})}
  const p2=DY_ai_cl((tt-1.8)/.6),p3=DY_ai_cl((tt-2.2)/.7);
  if(tt>1.8&&p2<1)b.D([-2.4+1.5*DY_ai_io(p2),.6,0],.17,{f:COL.teal}); // Bird → "can fly"
  if(tt>2.2&&p3<1)DY_ai_ob(b,[0,.6,0],[1.8,.7,.5],p3,COL.teal);
  const Q=u=>{const w=1-u;return[2*w*u*-5.5+u*u*-5,w*w*.25-2*w*u*.3+u*u*-2.6,0]}; // "can fly" → Tweety, an inheritance arc
  if(tt>2.6){const fly=DY_ai_io((tt-2.6)/1.4),ret=DY_ai_io((tt-5)/1),s0=Math.min(fly,ret);
   if(fly>0&&ret<1)b.F(Q,s0,fly,{c:COL.green,w:1.6,d:[4,3],seg:24});if(fly<1)b.D(Q(fly),.2,{f:COL.green})}
  const p4=DY_ai_cl((tt-4)/1.2);if(tt>4&&p4<1)b.C(P[0],.4+.45*sin(PI*p4),{n:'z',c:COL.green,w:2.8}); // Tweety can fly
 },
 3:(t,b)=>{ // Resolution: clause pairs light up in order and their resolvents travel down the arrows: Q∨R, then R; adding ¬R ends in □ — R is proved
  const T=6.5,tt=t%T,ph=(a,c)=>DY_ai_cl((tt-a)/(c-a)),io=DY_ai_io,S=[2.2,.8,.5];
  const C=[[-4.5,3,0],[-1.5,3,0],[1.5,3,0],[4.5,3,0],[-3,.6,0],[0,-1.4,0],[2.2,-3.3,0]];
  const pA=ph(0,1.2),pB=ph(1.15,1.9),pC=ph(1.85,3.1),pD=ph(3.05,3.8),pE=ph(3.75,5.0),pF=ph(4.95,6.3);
  if(pA<1){DY_ai_ob(b,C[0],S,pA,COL.teal);DY_ai_ob(b,C[1],S,pA,COL.teal)}
  if(pB>0&&pB<1)DY_ai_ob(b,C[4],S,pB,COL.gold);
  if(pC>0&&pC<1)DY_ai_ob(b,C[2],S,pC,COL.teal);
  if(pD>0&&pD<1)DY_ai_ob(b,C[5],S,pD,COL.gold);
  if(pE>0&&pE<1)DY_ai_ob(b,C[3],S,pE,COL.red);
  if(pF>0&&pF<1){DY_ai_ob(b,C[6],S,pF,COL.red);b.C(C[6],.5+.9*pF,{n:'z',c:COL.red,w:2.4})}
  if(pF>.3)DY_ai_ob(b,C[5],S,(pF-.3)/.7,COL.green); // R is proved
  const d1=io(ph(.3,1.2)),d2=io(ph(2.2,3.1)),d3=io(ph(4.1,5.0));
  if(d1>0&&d1<1){b.D(v3.lerp([-4.5,2.6,0],[-3,1,0],d1),.15,{f:COL.teal});b.D(v3.lerp([-1.5,2.6,0],[-3,1,0],d1),.15,{f:COL.teal})}
  if(d2>0&&d2<1){b.D(v3.lerp([-3,.2,0],[0,-1,0],d2),.15,{f:COL.teal});b.D(v3.lerp([1.5,2.6,0],[0,-1,0],d2),.15,{f:COL.teal})}
  if(d3>0&&d3<1){b.D(v3.lerp([0,-1.8,0],[2.2,-2.9,0],d3),.15,{f:COL.teal});b.D(v3.lerp([4.5,2.6,0],[2.2,-2.9,0],d3),.15,{f:COL.red})}
 }};
PACKDYN['ai:3']={
 0:(t,b)=>{ // Bayes: a scan counts the positives (9 teal vs 89 red), both counts travel across, and the posterior bar 9/98 builds up
  const T=6,tt=t%T,sc=DY_ai_io(tt/3),tr=DY_ai_io((tt-3)/1.4),pp=DY_ai_cl((tt-4.4)/1.6);
  if(tt<3)b.L([[-4.2,4.45*sc,0],[1,4.45*sc,0]],{c:COL.ink,w:2,d:[5,4]}); // scan line
  if(tt>0){const h1=Math.min(4.45*sc,1.8),h2=Math.min(4.45*sc,4.45);if(h1>.03)b.X([-3,.18+h1/2,0],[1.3,h1,1.3],{f:COL.teal,a:.7,nostroke:1});if(h2>.03)b.X([-.8,h2/2,0],[1.3,h2,1.3],{f:COL.red,a:.6,nostroke:1})}
  if(tr>0){const h=1.4*tr,r=2*tr;if(h>.03)b.X([3.4,h/2,0],[1.3,h,1.3],{f:COL.teal,a:.7,nostroke:1});if(r>.03)b.X([3.4,h+r/2,0],[1.3,r,1.3],{f:COL.red,a:.6,nostroke:1})}
  if(tr<1){b.D([-2.3+5*tr,1.98-.58*tr,0],.18,{f:COL.teal});b.D([-.1+2.8*tr,4.45-1.05*tr,0],.18,{f:COL.red})} // the counts move across
  if(pp>0&&pp<1)DY_ai_ob(b,[3.4,1.7,0],[1.4,3.4,1.4],pp,COL.teal);
 },
 1:(t,b)=>{ // Bayesian network: causes push evidence down the arrows (B,E → A → J,M), then an observed call pulls belief back up (J → A → B,E)
  const T=6,tt=t%T,ph=(a,c)=>DY_ai_cl((tt-a)/(c-a)),io=DY_ai_io,B=[-3.4,2.4,0],E=[3.4,2.4,0],A=[0,.4,0],J=[-3,-2.2,0],M=[3,-2.2,0];
  const d1=io(ph(0,1)),pA=ph(1,1.6),d2=io(ph(1.5,2.5)),pJ=ph(2.5,3.1),d3=io(ph(3.1,4.1)),pA2=ph(4.1,4.6),d4=io(ph(4.5,5.5)),pB=ph(5.4,6);
  if(tt<1){b.D(v3.lerp(B,A,d1),.17,{f:COL.teal});b.D(v3.lerp(E,A,d1),.17,{f:COL.teal})}
  if(tt>=.98&&pA<1)b.C(A,.45+.4*sin(PI*pA),{n:'z',c:COL.gold,w:2.6});
  if(tt>1.5&&tt<2.5){b.D(v3.lerp(A,J,d2),.17,{f:COL.teal});b.D(v3.lerp(A,M,d2),.17,{f:COL.teal})}
  if(tt>=2.48&&tt<3.1){b.C(J,.45+.4*sin(PI*pJ),{n:'z',c:COL.teal,w:2.6});b.C(M,.45+.4*sin(PI*pJ),{n:'z',c:COL.teal,w:2.6})}
  if(tt>3.1&&tt<4.1)b.D(v3.lerp(J,A,d3),.17,{f:COL.red}); // John calls: the evidence travels back up
  if(tt>=4.08&&pA2<1)b.C(A,.45+.4*sin(PI*pA2),{n:'z',c:COL.red,w:2.6});
  if(tt>4.5&&tt<5.5){b.D(v3.lerp(A,B,d4),.17,{f:COL.red});b.D(v3.lerp(A,E,d4),.17,{f:COL.red})}
  if(tt>=5.38){b.C(B,.45+.4*sin(PI*pB),{n:'z',c:COL.red,w:2.6});b.C(E,.45+.4*sin(PI*pB),{n:'z',c:COL.red,w:2.6})}
 },
 2:(t,b)=>{ // Fuzzy sets: the temperature sweeps between 10 °C and 24 °C; blue, gold and red rings ride the cold, warm and hot triangles, showing μ as a height
  const temp=17+7*sin(t*1.05),X=-5+temp*.25,mu=(x,a,b2,c)=>x<=a||x>=c?0:x<b2?(x-a)/(b2-a):(c-x)/(c-b2),Y=m=>-1.5+4.3*m;
  const R=[[-.21,COL.blue,mu(temp,-10,0,18)],[-.07,COL.gold,mu(temp,10,22,34)],[.07,COL.red,mu(temp,20,40,60)]];
  b.L([[X,-1.5,0],[X,-1.0,0]],{c:COL.ink,w:3.2});b.L([[X,-1.5,0],[X,Y(Math.max(R[0][2],R[1][2],R[2][2]))+.35,0]],{c:COL.ink,w:1.2,d:[2,3]}); // the moving thermometer
  R.forEach(([dx,c,m])=>{if(m>.02)b.L([[X+dx,-1.5,0],[X+dx,Y(m),0]],{c,w:2.2});b.C([X+dx,Y(m),0],.15,{n:'z',c,w:2.6})});
 }};
const DY_ai_h=n=>{const s=sin(n*12.9898)*43758.5453;return s-Math.floor(s)}; // deterministic hash in [0,1)
PACKDYN['ai:4']={
 0:(t,b)=>{ // Three ways machines learn: a teacher pointer checks each labelled example in turn; unlabelled dots are assigned to two centres; the agent follows the arrows to the reward and back
  const SD=[],UD=[];for(let i=0;i<8;i++){SD.push([-5.2+2*DY_ai_h(i+1),-1+1.6*DY_ai_h(i+11),-.7+1.4*DY_ai_h(i+21)]);UD.push([-1+2*DY_ai_h(i+31),-1+1.6*DY_ai_h(i+41),-.7+1.4*DY_ai_h(i+51)])}
  const k=Math.floor(t/.6)%8,pu=(t%.6)/.6; // supervised: labelled examples (teal / red), pointed at in turn
  SD.forEach((p,i)=>{const on=i===k,c=i%2?COL.teal:COL.red;b.D(p,on?.17:.12+.02*sin(t*3+i),{f:c});if(on)b.C(p,.22+.25*sin(PI*pu),{n:'z',c,w:2.4})});
  b.A([-4.2,1.3,.4],SD[k],{c:COL.ink,w:2,d:[5,4]});
  const CA=UD.filter(p=>p[0]<0),CB=UD.filter(p=>p[0]>=0),mean=a=>[0,1,2].map(j=>a.reduce((s,p)=>s+p[j],0)/a.length),mA=mean(CA),mB=mean(CB);
  const ph=Math.floor(t/1.5)%2,f=(t%1.5)/1.5,act=ph?CB:CA,mc=ph?mB:mA,cc=ph?COL.gold:COL.teal; // unsupervised: find the groups
  UD.forEach(p=>b.D(p,.12,{f:COL.gray}));
  act.forEach((p,i)=>{const e=DY_ai_io(f*3-i*.15);if(e>0)b.L([mc,v3.lerp(mc,p,Math.min(1,e))],{c:cc,w:2.2,d:[6,3]});if(f>.4)b.C(p,.2+.15*sin(PI*(f-.4)/.6),{n:'z',c:cc,w:2.2})});
  b.X(mA,[.22,.22,.22],{f:COL.teal,a:.9});b.X(mB,[.22,.22,.22],{f:COL.gold,a:.9});if(f>.1&&f<.7)DY_ai_ob(b,ph?mB:mA,[.22,.22,.22],(f-.1)/.6,cc);
  const A0=[3.2,-1.2,0],A1=[4.3,-.2,0],RW=[5.2,.9,0],u=(t%4.5)/4.5,io=DY_ai_io;let ag; // reinforcement: act, get the reward, try again
  if(u<.27)ag=v3.lerp(A0,A1,io(u/.27));else if(u<.5)ag=v3.lerp(A1,RW,io((u-.27)/.23));else if(u<.67)ag=RW;else if(u<.83)ag=v3.lerp(RW,A1,io((u-.67)/.16));else ag=v3.lerp(A1,A0,io((u-.83)/.17));
  b.D(ag,.3,{f:COL.teal});const pr=(u-.5)/.17;if(pr>0&&pr<1)b.C(RW,.2+.35*sin(PI*pr),{n:'z',c:COL.gold,w:2.6});
 },
 3:(t,b)=>{ // Regression, k-NN, trees: the red line settles into the best fit while the residuals shrink, the 3 nearest neighbours vote for a query point, a split sweeps into place
  const T=6.5,tt=t%T,ps=[[-4,-1.5],[-3,-.5],[-2,-1],[-1,.2],[0,.1],[1,1.2],[2,.8],[3,1.9],[4,1.5]];
  const m=.37*(DY_ai_io(tt/2.5)*(1-DY_ai_io((tt-6)/.5))),Y=x=>m*x+.2;
  b.L([[-4.6,Y(-4.6),0],[4.6,Y(4.6),0]],{c:COL.red,w:3.4});
  ps.forEach((p,i)=>{if(abs(p[1]-Y(p[0]))>.03)b.L([[p[0],p[1],0],[p[0],Y(p[0]),0]],{c:COL.red,w:1.4,d:[3,3]});b.D([p[0],p[1],0],.14+.04*sin(t*3+i),{f:COL.teal})});
  const Q=[1.5,.3,0],NB=[[2,.8,0],[1,1.2,0],[0,.1,0]],q=DY_ai_cl((tt-2.5)/.3)*(1-DY_ai_cl((tt-5.2)/.3)); // k-NN with k = 3
  if(q>0){b.D(Q,.18*q,{f:COL.gold});NB.forEach((n,i)=>{const e=DY_ai_io((tt-2.8-i*.5)/.5);if(e>0)b.L([Q,v3.lerp(Q,n,Math.min(1,e))],{c:COL.teal,w:1.8});const g=(tt-3.3-i*.5)/.6;if(g>0&&g<1)b.C(n,.2+.2*sin(PI*g),{n:'z',c:COL.teal,w:2.4})})}
  const sx=-4.5+5*DY_ai_io((tt-4.8)/1);if(tt>4.8)b.L([[sx,-2.4,0],[sx,2.3,0]],{c:COL.gold,w:2.4,d:[6,4]}); // tree: split on the best feature
 }};
const DY_pps_cl=u=>u<0?0:u>1?1:u,DY_pps_io=u=>{u=DY_pps_cl(u);return u*u*(3-2*u)},DY_pps_ob=(b,c,s,prog,col)=>{const g=.28*sin(PI*DY_pps_cl(prog));b.X(c,[s[0]+g,s[1]+g,s[2]+g],{c:col,w:2.6})};
PACKDYN['pps:0']={
 1:(t,b)=>{ // Loops: the Fibonacci bars grow one by one; while bar k grows, bars k−1 and k−2 (a and b) pulse: next = a + b
  const T=6,tt=t%T,V=[1,1,2,3,5,8,13],X=i=>-4.8+i*1.5,g=DY_pps_io(tt/4.2)*7,back=DY_pps_io((tt-5.4)/.6);
  for(let i=0;i<7;i++){const h=V[i]*.4*DY_pps_cl(g-i)*(1-back);if(h>.02)b.X([X(i),-2+h/2,0],[1.0,h,1.0],{f:COL.teal,a:.7,nostroke:1})}
  const k=Math.floor(g);
  if(k<7&&back===0){
   if(k>=1)DY_pps_ob(b,[X(k-1),-2+V[k-1]*.2,0],[1.1,V[k-1]*.4,1.1],g-k,COL.gold);if(k>=2)DY_pps_ob(b,[X(k-2),-2+V[k-2]*.2,0],[1.1,V[k-2]*.4,1.1],g-k,COL.gold);
   b.D([X(k),-2+V[k]*.4*DY_pps_cl(g-k)+.15,.6],.16,{f:COL.red})} // the loop counter rides the top of the growing bar
  else if(k>=7)b.D([X(6),-2+V[6]*.4*(1-back)+.15,.6],.16,{f:COL.red}); // … and follows the last bar back down
 },
 2:(t,b)=>{ // Type casting: the result token crosses from the int box to the float box (the cast) and back; the .5 that int division drops keeps falling
  const u=(t%3)/3,io=DY_pps_io;let p,c;
  if(u<.47){const e=io(u/.47);p=[-1.3+2.6*e,0,.4];c=COL.red}else if(u<.53){p=[1.3,0,.4];c=COL.teal}else{const e=io((u-.53)/.47);p=[1.3-2.6*e,0,.4];c=COL.teal}
  b.D(p,.2,{f:c});
  if(u>.47&&u<.75)DY_pps_ob(b,[3,0,0],[3.4,2.4,1.2],(u-.47)/.28,COL.teal);
  if(u<.2)DY_pps_ob(b,[-3,0,0],[3.4,2.4,1.2],u/.2,COL.red);
  const f=(t%1.5)/1.5;b.D([-1.55,-.35-1.4*f*f,.7],.11*(1-DY_pps_cl((f-.85)/.15)),{f:COL.gold});
 }};
PACKDYN['pps:1']={
 2:(t,b)=>{ // Strings: pointers p and q swap the end characters and step inwards until they meet; meanwhile a scan dot walks the string and stops at ’\0’
  const T=4.8,tt=t%T,s=Math.floor(tt/1.2),u=(tt%1.2)/1.2,io=DY_pps_io,X=i=>-4.2+i*1.6;
  const K=[[-4.2,2.2],[-2.6,.6],[-1,-1],[-1,-1],[-4.2,2.2]],e=u<.85?0:io((u-.85)/.15),px=K[s][0]+(K[s+1][0]-K[s][0])*e,qx=K[s][1]+(K[s+1][1]-K[s][1])*e;
  b.A([px,1.9,0],[px,1.0,0],{c:COL.red,w:3.2});b.A([qx,1.9,0],[qx,1.0,0],{c:COL.teal,w:3.2}); // p (red) and q (teal)
  const pi=Math.round((K[s][0]+4.2)/1.6),qi=Math.round((K[s][1]+4.2)/1.6);
  if(s<2){if(u<.4){DY_pps_ob(b,[X(pi),0,0],[1.3,1.3,1.3],u/.4,COL.red);DY_pps_ob(b,[X(qi),0,0],[1.3,1.3,1.3],u/.4,COL.teal)} // the pair being swapped
   const w=io((u-.3)/.55);if(w>0&&w<1){b.D([X(pi)+(X(qi)-X(pi))*w,1+1.3*sin(PI*w),0],.18,{f:COL.red});b.D([X(qi)+(X(pi)-X(qi))*w,1+sin(PI*w),0],.18,{f:COL.teal})}}
  if(s===2&&u<.6)b.C([-1,0,.68],.5+.35*sin(PI*u/.6),{n:'z',c:COL.gold,w:2.8}); // p and q meet: the string is reversed
  const z=(t%2)/2;b.C([3.8,0,.68],.45+.3*sin(PI*z),{n:'z',c:COL.red,w:2.4}); // the terminator ’\0’
  const v=(t%3.6)/3.6,sx=v<.8?-4.2+8*io(v/.8):3.8;b.D([sx,-.5,.7],.13,{f:COL.ink});if(v>=.8)b.C([3.8,-.5,.7],.2+.25*sin(PI*(v-.8)/.2),{n:'z',c:COL.red,w:2.2}); // walk until ’\0’
 }};
PACKDYN['pps:2']={
 1:(t,b)=>{ // Call by value: a copy of the value drops into x and a change cannot climb back up; call by reference: the pointer keeps writing into the original
  const u=(t%3)/3,io=DY_pps_io;
  if(u<.9)b.D([-3,.1-.65*io(u/.9),0],.17,{f:COL.gold}); // the value is copied down into x
  if(u>.9&&u<1.5)DY_pps_ob(b,[-3,-1,0],[2,.9,1],(u-.9)/.6,COL.red); // x = 9 …
  if(u>1.5&&u<2.4){const w=(u-1.5)/.9,s=w<.5?io(w*2):1-io((w-.5)*2);b.D([-3,-.55+.35*s,0],.15,{f:COL.red})} // …but the change never reaches a
  if(u<.9||(u>1.5&&u<2.1)){const w=u<.9?io(u/.9):io((u-1.5)/.6);b.D([3.6,-.6+.8*w,0],.17,{f:COL.teal})} // the pointer writes up into a
  if(u>.9&&u<1.5)DY_pps_ob(b,[3,.6,0],[2,.9,1],(u-.9)/.6,COL.teal); // *p = 9 changes the original
 }};
PACKDYN['pps:3']={
 0:(t,b)=>{ // struct: a scan walks the members side by side while the sizeof bracket grows underneath; union: the members take turns occupying the one shared space
  const T=3.6,tt=t%T,u=DY_pps_cl(tt/3),xs=-5+8.4*u,fin=DY_pps_cl((tt-3)/.6);
  b.L([[-5,.5,.5],[xs,.5,.5]],{c:COL.red,w:2.4});b.D([xs,.9,.55],.14,{f:COL.red}); // the scan and the growing "size so far" bracket
  const M=[[-3.6,1.2,0,COL.teal],[-.8,1.2,0,COL.gold],[2,1.2,0,COL.red]];
  M.forEach(m=>{if(tt<3){if(xs>m[0]-1.35&&xs<=m[0]+1.35)b.X([m[0],1.2,0],[2.84,1.14,1.14],{c:m[3],w:2.6})}else DY_pps_ob(b,[m[0],1.2,0],[2.7,1,1],fin,m[3])}); // all three add up
  const k=Math.floor(tt/1.2)%3,pr=(tt%1.2)/1.2,U=[[-3.9,-2.2,0,2.7,1,1,COL.teal],[-3.9,-2.2,.3,2.7,.8,1,COL.gold],[-4.6,-2.2,.6,.7,.6,1,COL.red]][k];
  DY_pps_ob(b,[U[0],U[1],U[2]],[U[3],U[4],U[5]],pr,U[6]); // one valid member at a time
 },
 1:(t,b)=>{ // Files: records leave the program (fprintf) and stack up on the disk, are read back one by one (fscanf), then the file is closed
  const T=6,tt=t%T,io=DY_pps_io;
  for(let j=0;j<2;j++){const w0=j*1.0,w1=w0+.8,r0=2.6+(1-j)*1.2,r1=r0+.9;
   if(tt>=w0&&tt<w1)b.D([-3.1+5.7*io((tt-w0)/.8),.4,0],.17,{f:COL.red}); // write: program → disk
   if(tt>=w1&&tt<r0+.3){const g=DY_pps_cl((tt-w1)/.25)*(1-DY_pps_cl((tt-r0)/.3)),h=.45*g;if(g>0)b.Y([3,.45*j,0],1.4,h,{f:j?COL.teal:COL.gold,c:COL.ink})} // the record lands on the stack
   if(tt>=r0&&tt<r1)b.D([2.6-5.7*io((tt-r0)/.9),-.4,0],.17,{f:COL.teal})} // read: disk → program
  const pc=DY_pps_cl((tt-4.7)/1.3);if(tt>4.7&&pc<1){b.C([3,0,0],1.45+.3*sin(PI*pc),{n:'y',c:COL.ink,w:2.4});DY_pps_ob(b,[-4.2,0,0],[2.2,1.4,1],pc,COL.blue)} // fclose
 }};
PACKDYN['pps:4']={
 0:(t,b)=>{ // Class and objects: a copy of the blueprint flies to each object site and the object builds up; deposit() tokens then reach the private balance from outside
  const T=5,tt=t%T,io=DY_pps_io,OX=[0,3.4];
  for(let i=0;i<2;i++){const fl=DY_pps_cl((tt-i*2)/1.2),bd=DY_pps_cl((tt-i*2-1.2)/.8);
   if(fl>0&&fl<1){const e=io(fl),p=[-4+(OX[i]+4)*e,.3*sin(PI*e),.9*sin(PI*e)];b.X(p,[2.6,3,.4],{c:COL.gold,w:2.2});b.D([p[0]+.9,p[1],p[2]+.3],.14,{f:COL.gold})} // the blueprint copy travels
   if(bd>0&&bd<1){const k=.2+.9*io(bd);b.X([OX[i],0,0],[2.4*k,2.4*k,2.4*k],{c:COL.teal,w:2.6});if(k>.6)DY_pps_ob(b,[OX[i],0,0],[1.2,1.2,1.2],(k-.6)/.4,COL.red)}} // the object grows into place
  if(tt%2<.6)DY_pps_ob(b,[-4,0,0],[2.6,3,.4],(tt%2)/.6,COL.gold); // the class emits a copy
  OX.forEach((x,i)=>{const d=((t/1.2)+i*.5)%1;if(d<.7)b.D([x+1.9-1.3*io(d/.7),.4,.1],.12,{f:COL.green});if(d>.6&&d<1)DY_pps_ob(b,[x,0,0],[1.2,1.2,1.2],(d-.6)/.4,COL.red)}); // deposit() → balance
 },
 2:(t,b)=>{ // Static members: each object reports to the one shared count and the value returns to every object; a friend from outside is allowed to look inside
  const T=4.5,tt=t%T,io=DY_pps_io,OX=[-4,0,4];
  OX.forEach((x,i)=>{const d=io((tt-.3*i)/.9);if(d<1)b.D([x*(1-d),.7-1.9*d,0],.15,{f:COL.red});
   const r=io((tt-1.95-.1*i)/.9);if(r<1)b.D([x*r,-1.2+1.9*r,0],.15,{f:COL.teal});
   if(tt>2.9+.1*i&&tt<3.5+.1*i)DY_pps_ob(b,[x,1.4,0],[2,1.4,1.2],(tt-2.9-.1*i)/.6,COL.teal)});
  [0,.3,.6].forEach(o=>{if(tt>o+.9&&tt<o+1.3)DY_pps_ob(b,[0,-1.8,0],[3.4,1,1.2],(tt-o-.9)/.4,COL.red)}); // count++ three times
  if(tt>1.5&&tt<2.0)DY_pps_ob(b,[0,-1.8,0],[3.4,1,1.2],(tt-1.5)/.5,COL.gold);
  const fd=DY_pps_cl((tt-3.0)/.8);if(fd>0&&fd<1)b.D([5.1,-1.3+2.2*io(fd),0],.14,{f:COL.gray});if(tt>3.8)DY_pps_ob(b,[4,1.4,0],[2,1.4,1.2],(tt-3.8)/.7,COL.gray); // the friend looks in
 }};
PACKDYN['pps:5']={
 0:(t,b)=>{ // Five types of inheritance: each mini-tree lights up in turn while inheritance dots flow down its arrows level by level; in the hybrid diamond D receives two copies
  const T=6,tt=t%T,k=Math.floor(tt/1.2),u=(tt%1.2)/1.2,io=DY_pps_io,X=[-5.2,-2.6,0,2.8,5.6];
  const TR=[[[0,1.8],[0,.2]],[[-.8,1.8],[.8,1.8],[0,.2]],[[0,2.4],[0,1.2],[0,0]],[[0,1.8],[-.9,.2],[.9,.2]],[[0,2.4],[-.8,1.2],[.8,1.2],[0,0]]],E=[[[0,1]],[[0,2],[1,2]],[[0,1],[1,2]],[[0,1],[0,2]],[[0,1],[0,2],[1,3],[2,3]]];
  const N=TR[k].map(p=>[X[k]+p[0],p[1],0]),dep=N.map(()=>0);E[k].forEach(([a,c])=>dep[c]=dep[a]+1);
  E[k].forEach(([a,c])=>{const s0=dep[a]*.4,w=DY_pps_cl((u-s0)/.4);if((s0===0||w>0)&&w<1)b.D(v3.lerp([N[a][0],N[a][1]-.35,0],[N[c][0],N[c][1]+.4,0],io(w)),.14,{f:COL.red});
   const g=(u-s0-.4)/.3;if(g>0&&g<1)DY_pps_ob(b,[N[c][0],N[c][1],0],[.9,.6,.5],g,COL.red)});
  if(k===4&&u>.8)DY_pps_ob(b,[N[3][0],N[3][1],0],[.9,.6,.5],(u-.8)/.2,COL.gold); // D ends up with two copies of A (the diamond problem)
  if(u>.65)DY_pps_ob(b,[N[0][0],N[0][1],0],[.9,.6,.5],(u-.65)/.35,COL.gold); // virtual base class: one shared copy
 },
 1:(t,b)=>{ // Polymorphism: the base-class pointer p calls area() on each shape in turn, and each answers with its own version at run time
  const T=4.5,tt=t%T,k=Math.floor(tt/1.5),u=(tt%1.5)/1.5,io=DY_pps_io,XS=[-.6,2.2,5],CS=[COL.teal,COL.red,COL.blue];
  const w=io(u/.4);if(w<1)b.D(v3.lerp([-3.2,2,0],[XS[k],.9,0],w),.17,{f:COL.red}); // p->area()
  if(u<.3)DY_pps_ob(b,[-4.4,2,0],[2.4,.8,.6],u/.3,COL.gold);
  if(u>.38&&u<1){const x=XS[k],c=CS[k],g=.25*sin(PI*(u-.38)/.62);if(k===0)b.C([x,0,0],.8+g,{n:'z',c,w:2.6});else if(k===1)DY_pps_ob(b,[x,0,0],[1.5,1.5,.5],(u-.38)/.62,c);else b.P([[x-.9*(1+g),-.7*(1+g),0],[x+.9*(1+g),-.7*(1+g),0],[x,.9*(1+g),0]],{c,w:2.6})}
  if(u>.55){const e=io((u-.55)/.35),x=XS[k];b.L([[x-1.1*e,-1.62,0],[x+1.1*e,-1.62,0]],{c:CS[k],w:2.6})} // that version ran
 },
 2:(t,b)=>{ // Exceptions: the token runs try → throw, then jumps across to catch, which handles it; templates: int, float and char each drop into the one template
  const u=(t%3)/3,io=DY_pps_io;
  if(u<.3)b.D([-4.4,1-.8*io(u/.3),0],.17,{f:COL.red});else if(u<.6){const w=io((u-.3)/.3);b.D([-3.4+w,-.3+1.2*sin(PI*w),0],.17,{f:COL.red})}
  if(u<.3)DY_pps_ob(b,[-4.4,1.5,0],[1.8,.8,.6],u/.3,COL.teal);if(u>.3&&u<.6)DY_pps_ob(b,[-4.4,-.3,0],[1.8,.8,.6],(u-.3)/.3,COL.red);if(u>.6&&u<1)DY_pps_ob(b,[-1.4,-.3,0],[1.8,.8,.6],(u-.6)/.4,COL.gold);
  [[2.2,3,COL.teal],[4,4,COL.gold],[5.8,5,COL.red]].forEach(([x,x2,c],i)=>{const w=DY_pps_cl((u-.1-i*.2)/.3);if(w>0&&w<1)b.D([x+(x2-x)*io(w),.7-1.2*io(w),0],.14,{f:c});const g=(u-.4-i*.2)/.3;if(g>0&&g<1)DY_pps_ob(b,[4,-.9,0],[5.2,.9,.8],g,COL.gray)});
 }};


/* ---- animations for original slides: beee-uhv.js ---- */

/* ---- helpers shared by the animations in this file (prefix DY_beee) ---- */
const DY_beee_cl=(v,a,c)=>Math.max(a,Math.min(c,v));
const DY_beee_ez=u=>{u=DY_beee_cl(u,0,1);return u<.5?2*u*u:1-pow(-2*u+2,2)/2}; // ease in-out
const DY_beee_pp=(pts,u)=>{ // point at fraction u (0..1) of the arc length of a polyline
  const L=[0];for(let i=1;i<pts.length;i++){const a=pts[i-1],c=pts[i];L.push(L[i-1]+sqrt((c[0]-a[0])**2+(c[1]-a[1])**2+(c[2]-a[2])**2))}
  const tot=L[L.length-1]||1,d=DY_beee_cl(u,0,1)*tot;
  for(let i=1;i<pts.length;i++)if(d<=L[i]||i===pts.length-1)return v3.lerp(pts[i-1],pts[i],L[i]>L[i-1]?(d-L[i-1])/(L[i]-L[i-1]):0);
  return pts[0]};
const DY_beee_ring=(b,p,r,c,w)=>{if(r>.02&&w>.05)b.C(p,r,{n:'z',c,w})}; // expanding pulse ring

PACKDYN['beee:0']={
 1:(t,b)=>{ // KVL: walk once round the loop and track the potential as height (up 12 V, down 8 V, down 4 V, back to 0)
  const hs=.3,W=[[-3,0,2],[-3,12*hs,-2],[0,12*hs,-2],[3,4*hs,-2],[3,0,2],[-3,0,2]];
  const acc=[0,.2,.32,.52,.7,.85],d=Math.min((t%8)/8,.85);let seg=4,uu=1;
  for(let i=0;i<5;i++)if(d>=acc[i]&&d<acc[i+1]){seg=i;uu=(d-acc[i])/(acc[i+1]-acc[i])}
  const p=v3.lerp(W[seg],W[seg+1],DY_beee_ez(uu));
  const trail=[W[0]];for(let i=0;i<seg;i++)trail.push(W[i+1]);trail.push(p);
  b.L(trail,{c:COL.gold,w:4.6}); // the part of the red potential line already walked
  if(seg<4){const a=W[seg],c=W[seg+1],col=[COL.teal,COL.ink,COL.red,COL.teal][seg];
   b.P([[a[0],0,a[2]],[c[0],0,c[2]],c,a],{f:col,a:.1+.22*sin(PI*uu),nostroke:true}); // active wall pulses
   b.L([a,c],{c:col,w:3.4+2*sin(PI*uu)})}
  b.L([[p[0],0,p[2]],p],{c:COL.ink,w:1.6,d:[4,3]}); // height = potential here
  b.D(p,.22,{f:COL.gold});
 },
 2:(t,b)=>{ // KCL: 3 dots + 2 dots flow into the junction, 5 dots flow out; the junction stores nothing
  for(let i=0;i<3;i++)b.D(v3.lerp([-4,1.6,0],[-.4,.1,0],(t*.5+i/3)%1),.14,{f:COL.teal});
  for(let i=0;i<2;i++)b.D(v3.lerp([-4,-1.6,0],[-.4,-.1,0],(t*.5+i/2)%1),.14,{f:COL.red});
  for(let i=0;i<5;i++)b.D(v3.lerp([.4,0,0],[4.2,0,0],(t*.5+i/5)%1),.17,{f:COL.gold});
  const k=(t*.5)%1;DY_beee_ring(b,[0,0,0],.3+k*.7,COL.red,2.4*(1-k));
 },
 3:(t,b)=>{ // star–delta: current circulates round the delta, the equivalence is carried across, and the same terminals light on both sides
  const tri=[[-5,-1,0],[-2,-1,0],[-3.5,1.6,0]],T=[[4,1.8,0],[2.7,-.9,0],[5.3,-.9,0]],c=[4,0,0];
  for(let i=0;i<3;i++)b.D(DY_beee_pp([tri[0],tri[1],tri[2],tri[0]],(t*.4+i/3)%1),.15,{f:COL.red}); // delta current
  const k=Math.floor(t/1.2)%3,f=(t/1.2)%1,s=sin(PI*f);
  [tri[k],T[k]].forEach(p=>b.D(p,.26+.22*Math.sin(PI*f),{f:COL.red})); // terminal A, B or C behaves the same on both sides
  b.L([c,T[k]],{c:COL.red,w:1.2+3.4*s}); // star: the centre feeds terminal k along its arm
  b.D(v3.lerp(c,T[k],DY_beee_ez(f*1.4)),.14,{f:COL.gold});
  const g=(t/3)%1;b.D(v3.lerp([-1.3,0,0],[1.4,0,0],g),.14,{f:COL.gold}); // Δ → Y …
  b.D(v3.lerp([1.4,.6,0],[-1.3,.6,0],(g+.5)%1),.12,{f:COL.gold}); // … and Y → Δ
 },
 4:(t,b)=>{ // mesh analysis: I₁ and I₂ each circulate round their own window, so they pass in opposite directions through the shared resistor
  const zz=[[0,1,0],[.3,.833,0],[-.3,.5,0],[.3,.167,0],[-.3,-.167,0],[.3,-.5,0],[-.3,-.833,0],[0,-1,0]];
  const left=[[-4,-1.6,0],[0,-1.6,0],[0,-1,0],...zz.slice().reverse(),[0,1.6,0],[-4,1.6,0],[-4,-1.6,0]]; // mesh 1: up through the shared branch
  const right=[[0,-1.6,0],[4,-1.6,0],[4,1.6,0],[0,1.6,0],[0,1,0],...zz,[0,-1.6,0]]; // mesh 2: down through it
  for(let i=0;i<6;i++){const u=(t*.3+i/6)%1;b.D(DY_beee_pp(left,u),.13,{f:COL.teal});b.D(DY_beee_pp(right,u),.13,{f:COL.gold})}
  const a=.5+t*1.9;
  b.A([-2,0,0],[-2+cos(a)*.7,sin(a)*.7,0],{c:COL.teal,w:2.4});
  b.A([2,0,0],[2+cos(a)*.7,sin(a)*.7,0],{c:COL.gold,w:2.4});
  const k=(t*.6)%1;DY_beee_ring(b,[0,0,0],.3+k*.4,COL.red,2.2*(1-k));
 }};
PACKDYN['beee:1']={
 2:(t,b)=>{ // RMS: a scan dot runs along the sine and its height is projected on the v axis, while the levels Vm, V_rms and V_avg light up in turn
  const u=(t/4)%1,x=-4.2+8.4*u,v=2*sin(PI*x/4.2);
  b.L([[x,0,0],[x,v,0]],{c:COL.red,w:2.2});
  b.L([[0,v,0],[x,v,0]],{c:COL.gray,w:1.2,d:[4,4]});
  b.D([x,v,0],.17,{f:COL.teal});b.D([0,v,0],.13,{f:COL.ink});
  const k=Math.floor(t/1.6)%3,f=(t/1.6)%1,y=[2,2*.707,2*.637][k],c=[COL.ink,COL.red,COL.gold][k];
  b.L([[-4.2,y,0],[4.5,y,0]],{c,w:.8+3.2*sin(PI*f)}); // the dashed level thickens
  b.L([[-4.45,0,0],[-4.45,y*DY_beee_ez(f*1.6),0]],{c,w:5}); // and a bar grows to its height
 },
 3:(t,b)=>{ // power triangle: φ opens and closes; P stays while Q and S follow, and the impedance triangle behind keeps the same angle
  const ph=.53*(.5-.5*cos(t*1.1)),q=Math.tan(ph); // φ: 0 → 30° → 0
  const tip=[2.5,-1.5+5.5*q,0],tip2=[1.5,-1.5+4.5*q,-3];
  b.A([-3,-1.5,0],[2.5,-1.5,0],{c:COL.red,w:4}); // P (fixed)
  b.A([2.5,-1.5,0],tip,{c:COL.gold,w:4}); // Q
  b.A([-3,-1.5,0],tip,{c:COL.ink,w:3}); // S
  b.F(a=>[-3+cos(a)*.72,-1.5+sin(a)*.72,0],0,ph,{c:COL.red,w:2.8,seg:24}); // the angle φ
  b.A([-3,-1.5,-3],tip2,{c:COL.teal,w:3}); // Z
  b.A([1.5,-1.5,-3],tip2,{c:COL.teal,w:3.4}); // X
  b.F(a=>[-3+cos(a)*.68,-1.5+sin(a)*.68,-3],0,ph,{c:COL.teal,w:2.2,seg:24}); // same angle
  const pf=(cos(ph)-.5)/.5; // cosφ rises as φ closes (scale .5 … 1)
  b.L([[-3,-2.75,0],[2.5,-2.75,0]],{c:COL.gray,w:2});
  b.L([[-3,-2.75,0],[lerp(-3,2.5,pf),-2.75,0]],{c:COL.green,w:5});
 }};
PACKDYN['beee:3']={
 2:(t,b)=>{ // diode V–I curve: the operating point sweeps from breakdown through the leakage region, past the knee and up the steep forward branch
  const u=(t/7)%1;let x,y;
  if(u<.2){x=-4.2;y=lerp(-2,-.4,u/.2)} // Zener region: the voltage stays put while the current varies
  else if(u<.45){const k=(u-.2)/.25;x=lerp(-4.2,0,k);y=lerp(-.4,-.05,Math.min(1,k*4))} // tiny leakage
  else{x=3.2*((u-.45)/.55);y=Math.max(0,(exp((x-1.5)*1.8)-1)*.25)} // forward: flat, then steep
  const r=.18*Math.min(1,u/.04,(1-u)/.04); // shrink while it jumps back to the start
  b.L([[x,0,0],[x,y,0]],{c:COL.gray,w:1.2,d:[4,4]});b.L([[0,y,0],[x,y,0]],{c:COL.gray,w:1.2,d:[4,4]}); // read V and I off the axes
  if(u<.2){b.L([[-4.2,-.05,0],[-4.2,-2,0]],{c:COL.teal,w:3+.6*sin(t*8)});DY_beee_ring(b,[-4.2,-1.2,0],.2+.35*(u/.2),COL.teal,2)} // Zener holds the voltage
  if(u>=.45){const k=(u-.45)/.55;if(k<.45)DY_beee_ring(b,[1.5,0,0],.2+.6*k/.45,COL.red,2.4*(1-k/.45))} // the knee
  b.D([x,y,0],Math.max(.02,r),{f:COL.gold});
 }};
PACKDYN['beee:4']={
 0:(t,b)=>{ // Boolean cube: a dot walks the edges in Gray-code order (one input flips at a time) and lights each corner; 111, where AND = 1, gets a red pulse
  const pt=n=>[((n>>2&1)-.5)*3.6,((n>>1&1)-.5)*3.6,((n&1)-.5)*3.6],g=[0,1,3,2,6,7,5,4];
  const k=Math.floor(t)%8,f=t%1,m=Math.min(1,f/.6),c=g[(k+1)%8];
  const p=v3.lerp(pt(g[k]),pt(c),DY_beee_ez(m));
  for(let i=0;i<=k;i++)b.D(pt(g[i]),g[i]===7?.3:.24,{f:g[i]===7?COL.red:COL.gold}); // corners visited so far stay lit
  if(m>=1){const q=pt(c),h=(f-.6)/.4;b.D(q,(c===7?.34:.27)+.16*Math.sin(PI*h),{f:c===7?COL.red:COL.teal})} // arrived at this corner
  b.D(p,.17,{f:COL.teal});
 },
 1:(t,b)=>{ // NAND is universal: a signal dot runs along each row in turn, every gate it passes lights up, and the output appears at the end
  const tt=t%7.5,row=Math.floor(tt/2.5),f=(tt%2.5)/2.5,u=Math.min(1,f*1.25);
  const px=(x,x0,x1)=>Math.max(0,Math.sin(PI*DY_beee_cl((x-x0)/(x1-x0),0,1))),gate=(c,p)=>{if(p>.02)b.X(c,[1.4,.9,.5],{f:COL.red,a:.1+.35*p,c:COL.red,w:1.2+1.6*p})};
  if(row===0){const x=lerp(-4.6,-.6,u);b.D([x,2.4,0],.14,{f:COL.teal});gate([-2.5,2.4,0],px(x,-3.2,-1.8))} // NOT: tie both inputs together
  if(row===1){const x=lerp(-3.2,1.2,u);b.D([x,.2,0],.14,{f:COL.teal});gate([-2.5,.2,0],px(x,-3.2,-1.8));gate([-.3,.2,0],px(x,-1,-.4))} // AND: NAND then NOT
  if(row===2){let x=0; // OR: invert both inputs, then NAND
   if(u<.3){const q=u/.3;x=lerp(-3.9,-2.5,q);b.D([x,-1.6,0],.14,{f:COL.teal});b.D([x,-2.5,0],.14,{f:COL.teal})}
   else if(u<.55){const q=(u-.3)/.25;b.D(v3.lerp([-2.5,-1.6,0],[-1.7,-2,0],q),.14,{f:COL.teal});b.D(v3.lerp([-2.5,-2.5,0],[-1.7,-2,0],q),.14,{f:COL.teal});x=-1.7}
   else{x=lerp(-1.7,.6,(u-.55)/.45);b.D([x,-2,0],.14,{f:COL.teal})}
   gate([-3.2,-1.6,0],u<.3?Math.sin(PI*u/.3):0);gate([-3.2,-2.5,0],u<.3?Math.sin(PI*u/.3):0);gate([-1,-2,0],px(x,-1.7,-.3))}
  if(f>.8){const h=(f-.8)/.2;DY_beee_ring(b,[[-.3,2.4,0],[1,.2,0],[.8,-2,0]][row],.15+.45*h,COL.teal,2.4*(1-h))}
 },
 2:(t,b)=>{ // 7805: the wobbling input signal arrives dot by dot and pours in through IN; an even, steady stream leaves on the +5 V line
  const wave=x=>1+sin(x*8)*.15+sin(x*1.3)*.5;
  for(let i=0;i<5;i++){const x=3.6*((t*.45+i/5)%1);b.D([-6+x,wave(x),0],.12,{f:COL.red})} // noisy input travelling along the wire
  b.D(v3.lerp([-3,2,0],[-1.8,.9,0],(t*.9)%1),.13,{f:COL.red}); // into the IN pin
  for(let i=0;i<4;i++)b.D(v3.lerp([2,.6,0],[6,.6,0],(t*.5+i/4)%1),.13,{f:COL.teal}); // steady output
  const k=Math.floor(t/.9)%3,f=(t%.9)/.9;DY_beee_ring(b,[-1+k,-1.1,0],.25+.35*f,COL.gold,2.2*(1-f)); // IN, GND, OUT in turn
  b.X([0,0,0],[3.4,1.2,2],{f:COL.teal,a:.05+.1*(.5+.5*sin(t*3)),c:COL.teal,w:1.4});
 },
 3:(t,b)=>{ // power flows: generator → step-up → lines (fewer, slower dots = lower current, so less loss) → step-down → homes
  const sag=x=>.3-Math.sin((x+2.8)/1.6*PI)*.18,sp=t*.45;
  [[[-4.6,-.7,0],[-3.85,-.7,0]],[[2,.3,0],[2.95,-.3,0]],[[3.85,-.6,0],[5.2,-.6,0],[5.2,-.4,0]],[[3.85,-.6,0],[6.2,-.6,0],[6.2,-.4,0]]].forEach(s=>b.L(s,{c:COL.gray,w:1.4,d:[4,3]}));
  for(let i=0;i<6;i++)b.D(v3.lerp([-4.6,-.7,0],[-3.85,-.7,0],(sp*2+i/6)%1),.1,{f:COL.red}); // before the step-up: many dots
  for(let i=0;i<3;i++){const x=-3+5*((sp+i/3)%1);b.D([x,sag(x),0],.14,{f:COL.red})} // on the line: few dots
  for(let i=0;i<3;i++){b.D(v3.lerp([2,.3,0],[2.95,-.3,0],(sp+i/3)%1),.14,{f:COL.red});b.D(DY_beee_pp([[3.85,-.6,0],[5.2,-.6,0],[5.2,-.4,0]],(sp+i/3)%1),.14,{f:COL.red})}
  for(let i=0;i<2;i++)b.D(DY_beee_pp([[3.85,-.6,0],[6.2,-.6,0],[6.2,-.4,0]],(sp+i/2+.3)%1),.14,{f:COL.red});
  const a=t*4;b.A([-5.4,.2,0],[-5.4+cos(a)*.6,.2,sin(a)*.6],{c:COL.teal,w:2.4}); // the generator spins
  const k=Math.floor(t/.9)%5,f=(t%.9)/.9,g=[COL.teal,COL.gold,COL.red,COL.gold,COL.gray][k]; // each stage lights in turn
  [[-5.4,-.7,0],[-3.4,-.9,0],[0,-.2,0],[3.4,-.9,0],[5.7,-1,0]].forEach((p,i)=>{if(i===k)DY_beee_ring(b,p,.3+.5*f,g,2.5*(1-f))});
 },
 4:(t,b)=>{ // protection: fault current runs live → device → appliance → earth wire → rod until the device trips; the body is then safe, and it resets
  const tt=t%6,trip=tt>=3&&tt<4.5;
  const path=[[-6,1.3,0],[-4.5,1.3,0],[-3.3,.6,0],[-2.6,.6,0],[-2.6,-.8,0],[-2.6,-1.7,0],[-2,-1.4,0],[-2,-1.9,0],[2.5,-1.9,0],[2.5,-2.4,0],[2.5,-3.2,0]];
  if(!trip)for(let i=0;i<7;i++){const p=DY_beee_pp(path,(t*.6+i/7)%1);b.D(p,.13,{f:p[1]<-1.3&&p[0]>-2.1?COL.green:COL.red})}
  b.X([-2,-.2,0],[2.6,2.4,2],{f:trip?COL.teal:COL.red,a:.08+.1*(.5+.5*sin(t*(trip?3:9))),c:trip?COL.teal:COL.red,w:1.6}); // the body: live, then safe
  b.X([-5.2,1.3,0],[.8,.6,.6],{f:trip?COL.red:COL.teal,a:.35+.2*(.5+.5*sin(t*5)),c:trip?COL.red:COL.teal,w:2}); // the device: trips, then resets
  if(tt>=3&&tt<3.6){const h=(tt-3)/.6;DY_beee_ring(b,[-5.2,1.3,0],.4+.5*h,COL.red,3*(1-h))}
  if(tt>=4.5&&tt<5.1){const h=(tt-4.5)/.6;DY_beee_ring(b,[-5.2,1.3,0],.4+.5*h,COL.teal,3*(1-h))}
 }};
PACKDYN['beee:5']={
 0:(t,b)=>{ // Ohm on the bench: the reading slides along the straight line (dashed guides to the axes), current goes round the loop and the meters swing
  const u=.5-.5*cos(t*.9),P=v3.lerp([-4.6,-2.4,0],[-.4,1.6,0],u);
  b.L([[-4.6,P[1],0],P],{c:COL.gray,w:1.2,d:[4,4]});b.L([[P[0],-2.4,0],P],{c:COL.gray,w:1.2,d:[4,4]});
  b.D(P,.18,{f:COL.red});
  [[-3.8,-1.6],[-2.8,-.65],[-1.7,.35],[-.9,1.15]].forEach(q=>{const d=sqrt((q[0]-P[0])**2+(q[1]-P[1])**2);if(d<.45)DY_beee_ring(b,[q[0],q[1],0],.15+.3*(d/.45),COL.teal,2)}); // measured points
  const zp=[[2,1.6,0]];for(let i=0;i<6;i++)zp.push([2+2*(i+.5)/6,1.6+(i%2?-.3:.3),0]);zp.push([4,1.6,0]);
  const loop=[[1,-1.6,0],[1,1.6,0],...zp,[5,1.6,0],[5,-1.6,0],[1,-1.6,0]]; // up the left, through the resistor, down through the ammeter
  for(let i=0;i<8;i++)b.D(DY_beee_pp(loop,(t*.35+i/8)%1),.11,{f:COL.gold});
  const ang=lerp(2.5,.64,u); // needles swing with the reading
  b.A([5,-.4,0],[5+cos(ang)*.55,-.4+sin(ang)*.55,0],{c:COL.ink,w:2});
  b.A([3,-.1,0],[3+cos(ang)*.55,-.1+sin(ang)*.55,0],{c:COL.ink,w:2});
 },
 2:(t,b)=>{ // transformer: the primary current runs along its coil and induces one in the secondary; on the left the lag angle φ shrinks as the capacitor current is added
  const u=(t*.5)%1;
  b.D([1+cos(u*20)*.5,-.8+u*2.6,sin(u*20)*.5],.14,{f:COL.red});
  b.D([3.6+cos(u*12)*.5,-.8+u*2.6,sin(u*12)*.5],.14,{f:COL.teal});
  b.X([2.3,.3,0],[3.4,3,1.4],{f:COL.gray,a:.06+.08*(.5+.5*sin(t*4)),c:COL.gray,w:1.2}); // flux in the core
  const f=.5-.5*cos(t*1.2),ang=lerp(-.69,-.32,f),L=lerp(2.98,2.85,f);
  b.A([-4.5,0,0],[-4.5+cos(ang)*L,sin(ang)*L,0],{c:COL.green,w:3.4}); // the current phasor swings towards V
  b.F(a=>[-4.5+cos(a)*.8,sin(a)*.8,0],ang,0,{c:COL.green,w:2.4,seg:16}); // … so φ shrinks
  b.D([-4.5+cos(ang)*L,sin(ang)*L,0],.14,{f:COL.green});
 },
 3:(t,b)=>{ // safety bench: overload current flows through each device in turn; the fuse melts, the MCB trips and resets, the MCCB carries the big current; the earth test drains into the rod
  const tt=t%9,k=Math.floor(tt/3),f=(tt%3)/3,dx=[-4.4,-1.8,.8][k],c=[COL.red,COL.teal,COL.gold][k],n=k===2?7:5;
  const off=(k===0&&f>.62)||(k===1&&f>.5&&f<.8); // the fuse melts once; the MCB trips, then resets at .8
  if(!off)for(let i=0;i<n;i++)b.D([lerp(dx-1.3,dx+1.3,(tt*.8+i/n)%1),0,0],k===2?.16:.13,{f:c});
  if(k===0){b.X([dx,0,0],[1.6,1.4,1],{f:COL.red,a:.25+.25*Math.sin(PI*Math.min(1,f/.62)),c:COL.red,w:2});
   if(f>.62&&f<.9){const h=(f-.62)/.28;DY_beee_ring(b,[dx,0,0],.3+.6*h,COL.red,3*(1-h))}}
  if(k===1){const tr=f>.5&&f<.8;b.X([dx,0,0],[1.6,2,1],{f:tr?COL.red:COL.teal,a:.3,c:tr?COL.red:COL.teal,w:2});
   if(f>.5&&f<.7){const h=(f-.5)/.2;DY_beee_ring(b,[dx,0,0],.3+.6*h,COL.red,3*(1-h))}if(f>=.8){const h=(f-.8)/.2;DY_beee_ring(b,[dx,0,0],.3+.6*h,COL.teal,3*(1-h))}}
  if(k===2)b.X([dx,0,0],[1.6,2.8,1],{f:COL.gold,a:.3+.15*(.5+.5*sin(t*6)),c:COL.gold,w:2});
  for(let i=0;i<3;i++)b.D(DY_beee_pp([[3.4,.4,0],[4.2,-.2,0],[4.2,-1,0],[4.2,-2.2,0]],(t*.5+i/3)%1),.1,{f:COL.green}); // megger test current into the earth
 }};
PACKDYN['uhv:0']={
 1:(t,b)=>{ // happiness and prosperity: right understanding (the base) feeds both columns; they rise together and hold the continuous state above
  const u=(t%4)/4;
  for(let i=0;i<3;i++){const f=(u+i/3)%1,y=-1.8+3.6*DY_beee_ez(f); // pulses climb each column
   b.D([-2.6,y,.9],.2-.06*f,{f:COL.teal});b.D([2.6,y,.9],.2-.06*f,{f:COL.gold})}
  const s=Math.sin(PI*Math.min(1,u/.25));b.D([-2.6,-1.8,.9],.2+.25*s,{f:COL.teal});b.D([2.6,-1.8,.9],.2+.25*s,{f:COL.gold}); // fed from the base
  const g=DY_beee_cl((u-.55)/.25,0,1)*(1-DY_beee_cl((u-.9)/.1,0,1)); // the bar on top glows once the pulses have arrived
  b.X([0,2.1,0],[6,.4,1.2],{f:COL.red,a:.12+.3*g,c:COL.red,w:1.4});
  b.X([-2.6,0,0],[1.6,4,1.6],{f:COL.teal,a:.04+.1*g,c:COL.teal,w:1.2});b.X([2.6,0,0],[1.6,4,1.6],{f:COL.gold,a:.04+.1*g,c:COL.gold,w:1.2});
 }};
PACKDYN['uhv:1']={
 0:(t,b)=>{ // Self and Body: the Self controls and cares for the Body (Sanyam, red) and the Body serves in return (Swasthya, green)
  const u=(t%4)/4,red=u<.5,f=red?u*2:(u-.5)*2,A=red?[[-1.2,.5,0],[1.2,.5,0]]:[[1.2,-.5,0],[-1.2,-.5,0]],c=red?COL.red:COL.green;
  for(let i=0;i<3;i++)b.D(v3.lerp(A[0],A[1],DY_beee_cl(f*1.3-i*.15,0,1)),.13,{f:c});
  b.L([A[0],A[1]],{c,w:1+2*Math.sin(PI*f)});
  const g=DY_beee_cl((f-.7)/.2,0,1);b.X([red?3:-3,0,0],[3.4,3.4,1.8],{f:c,a:.08+.12*g,c,w:1.4}); // the receiving side lights up
 },
 1:(t,b)=>{ // the common mistake: Body things (facility) are pushed into the Self's need for happiness and bounce off — it never works; prosperity needs both
  const u=(t%3)/3;let drawn=0;
  for(let i=0;i<3;i++){const tau=u*1.5-i*.12;if(tau<0||tau>1.35)continue;
   if(tau<=1)b.D([lerp(2,-2.4,tau),-1.6,0],.15,{f:COL.gold});
   else{const k=(tau-1)/.35;b.D([lerp(-2.4,-1.7,k),-1.6+.25*Math.sin(PI*k),0],.15*(1-k),{f:COL.gold})} // … and bounces away
   drawn++}
  const rej=Math.max(0,1-abs(u-.72)/.12);b.X([-3,0,0],[3,2.6,1.6],{f:COL.red,a:.1+.2*rej,c:COL.red,w:1.4+2*rej}); // "never works": the Self pushes back
  const g=DY_beee_cl((u-.85)/.1,0,1); // prosperity = understanding + enough facility: both together
  if(g>0){b.X([-3,0,0],[3,2.6,1.6],{f:COL.teal,a:.06+.12*g,c:COL.teal,w:1.2});b.X([3,0,0],[3,2.6,1.6],{f:COL.gold,a:.06+.12*g,c:COL.gold,w:1.2})}
  if(!drawn)b.D([2,-1.6,0],.15,{f:COL.gold});
 }};
PACKDYN['uhv:2']={
 0:(t,b)=>{ // nine values: trust (the centre) sends a pulse out to each value in turn; the eight values also hold hands round the ring
  const P=ringPts(8,3.1),k=Math.floor(t/.7)%8,f=(t%.7)/.7;
  b.D(v3.lerp([0,0,0],P[k],DY_beee_ez(f*1.4)),.14,{f:COL.gold}); // trust → value k
  b.L([[0,0,0],P[k]],{c:COL.gold,w:1+2.2*Math.sin(PI*f)});
  b.D(P[k],.3+.3*Math.max(0,Math.sin(PI*(f-.3)/.7)),{f:COL.teal}); // the value lights up
  b.D([0,0,0],.6+.15*Math.sin(PI*f),{f:COL.red}); // trust pulses
  b.D(DY_beee_pp([...P,P[0]],(t*.15)%1),.16,{f:COL.teal}); // round the ring
 },
 1:(t,b)=>{ // family → community → nation → world family: harmony starts at "me" and grows outward, each circle lighting up as the wave reaches it
  const u=(t%4)/4,R=[1.2,2,2.8,3.6],C=[COL.blue,COL.teal,COL.gold,COL.red],r=3.6*u;
  b.C([0,0,0],r,{n:'z',c:COL.ink,w:2.4}); // the wave
  b.D([r,0,0],.16,{f:COL.red});b.D([-r,0,0],.16,{f:COL.red});
  R.forEach((rr,i)=>{const d=(r-rr)/.5;if(d>0&&d<1)b.C([0,0,0],rr,{n:'z',c:C[i],w:2.6+3*Math.sin(PI*d)})});
 },
 2:(t,b)=>{ // five dimensions: the baton passes round the five dimensions of endeavour; each lights up as it takes its turn, all held by the undivided society
  const P=ringPts(5,2.9),C=[COL.red,COL.gold,COL.teal,COL.blue,COL.green],k=Math.floor(t/.9)%5,f=(t%.9)/.9,m=DY_beee_ez(f/.7);
  const a=P[k],c=P[(k+1)%5];
  b.L([a,c],{c:C[k],w:1.5+1.5*Math.sin(PI*f)});
  b.D(v3.lerp(a,c,m),.16,{f:COL.ink});
  const g=DY_beee_cl((f-.6)/.15,0,1);b.X([c[0],c[1],0],[2,.7,.7],{f:C[(k+1)%5],a:.35+.35*g,c:C[(k+1)%5],w:1.2+1.6*g});
  b.L([[0,0,0],v3.lerp([0,0,0],c,m)],{c:COL.gray,w:1.2,d:[3,3]});
  b.D([0,0,0],.25+.12*Math.sin(PI*f),{f:COL.red});
 }};
PACKDYN['uhv:3']={
 0:(t,b)=>{ // four orders: a parcel cycles up through the orders (material → plant → animal → human) and returns, each order lighting as it passes
  const Y=[-2.4,-.7,1,2.7],W=[8,6.4,4.8,3.2],C=[COL.gray,COL.green,COL.gold,COL.red],F=1.4,K=-1.5;
  const path=[[-3.5,-2.75,F],[-3.5,-1.85,F],[-2.7,-1.85,F],[-2.7,.15,F],[-1.9,.15,F],[-1.9,2.15,F],[-1.1,2.15,F],[-1.1,3.25,F], // up the left ends
   [-1.1,3.4,K],[1.1,3.4,K],[1.1,3.25,F], // over the top, behind the slabs
   [1.1,2.15,F],[1.9,2.15,F],[1.9,.15,F],[2.7,.15,F],[2.7,-1.85,F],[3.5,-1.85,F],[3.5,-2.75,F], // down the right ends
   [3.5,-2.92,K],[-3.5,-2.92,K],[-3.5,-2.75,F]]; // and back along the bottom, behind the material order
  const p=DY_beee_pp(path,(t%8)/8);
  b.L(path,{c:COL.gray,w:1.2,d:[4,4]});
  for(let i=0;i<4;i++){let g=abs(p[1]-Y[i])<.6?1-abs(p[1]-Y[i])/.6:0;if(g>.02)b.X([0,Y[i],0],[W[i],1.1,2.6],{f:C[i],a:.4*g,c:C[i],w:2*g})}
  b.D(p,.18,{f:COL.ink});
 },
 1:(t,b)=>{ // mutual fulfilment: each order passes to the next round the loop (ink arrows) and gives back the other way (grey arrows) — fulfilment is two-way
  const o=[[-3,-1.6,0],[-3,1.8,0],[3,1.8,0],[3,-1.6,0]],C=[COL.gray,COL.green,COL.gold,COL.red];
  for(let i=0;i<4;i++){const a=o[i],c=o[(i+1)%4],A=v3.lerp(a,c,.2),B=v3.lerp(a,c,.8),u=(t*.5+i*.25)%1;
   b.D(v3.lerp(A,B,u),.15,{f:COL.ink}); // forward: feeds the next order …
   b.D(v3.lerp([B[0],B[1]+.15,0],[A[0],A[1]+.15,0],(t*.25+i*.25+.5)%1),.11,{f:C[(i+1)%4]}); // … and gives back
   const h=u<.15?1-u/.15:0;if(h>0)b.D(c,.55+.25*h,{f:C[(i+1)%4]})} // the receiver lights up
 },
 2:(t,b)=>{ // existence: units in space interact — a pulse crosses from one unit to another along each link in turn, while space itself ripples
  const U=[[-3.5,1.5,-1],[0,2.4,1],[3.4,1.2,0],[-2,-1.2,1],[1.5,-1.6,-1],[4,-2,1]],L=[[0,1],[0,3],[0,5],[1,2],[1,4],[2,3],[2,5],[3,4],[4,5]];
  const k=Math.floor(t/.8)%9,f=(t%.8)/.8,[i,j]=L[k],m=DY_beee_ez(f/.6);
  b.L([U[i],U[j]],{c:COL.gold,w:1+2.5*Math.sin(PI*Math.min(1,f/.9))});
  b.D(v3.lerp(U[i],U[j],m),.14,{f:COL.gold});
  const h=Math.max(0,1-abs(f-.6)/.25);b.D(U[j],.35+.3*h,{f:COL.red});b.D(U[i],.35+.15*h,{f:COL.teal});
  b.C([0,0,0],5*((t%5)/5),{n:'z',c:COL.gray,w:1.2}); // space ripples out to the rim
 }};
PACKDYN['uhv:4']={
 0:(t,b)=>{ // natural acceptance → … → universal human order: a ball climbs the five steps, lighting each as it lands, and rests on the top step
  const tt=t%6,k=Math.min(4,Math.floor(tt)),f=tt-k,X=i=>-4+2*i,Y=i=>-1.8+1.5*i,C=[COL.teal,COL.gold,COL.blue,COL.green,COL.red];
  let x=X(0),y=Y(0)-.4;
  if(k<4){const m=DY_beee_ez(f);x=lerp(X(k),X(k+1),m);y=lerp(Y(k)-.4,Y(k+1)-.4,m)+.9*Math.sin(PI*m)}else{x=X(4);y=Y(4)-.4}
  for(let i=0;i<=k;i++){const g=i<k?1:Math.max(0,Math.sin(PI*Math.min(1,f/.5)));b.X([X(i),-2.4+.9*i,0],[1.8,1.2+1.2*i,1.8],{f:C[i],a:.15+.3*g,c:C[i],w:1.4})}
  if(k===4)DY_beee_ring(b,[X(4),Y(4)-.7,0],.3+.6*Math.min(1,f/.6),COL.red,2.5*(1-Math.min(1,f/.6))); // arrived: universal human order
  b.D([x,y,1],.17,{f:COL.ink});
 },
 1:(t,b)=>{ // strategy for transition: the individual's three steps light in order, the change passes across, then society's three steps light in order
  const tt=t%8,hl=(x,y,g,c)=>{if(g>.02)b.X([x,y,.9],[3.6,.6,.06],{f:c,a:.32*g,c:c,w:1.3*g})},fade=tt>7.4?Math.max(0,1-(tt-7.4)/.6):1;
  for(let i=0;i<3;i++){const y=.6-.9*i;
   hl(-3.4,y,DY_beee_cl((tt-.9*i)/.3,0,1)*fade,COL.teal);
   hl(3.4,y,DY_beee_cl((tt-3.7-.9*i)/.3,0,1)*fade,COL.gold)}
  if(tt>=2.7&&tt<3.7){const m=DY_beee_ez((tt-2.7)/1);b.L([[-1,-.8,0],[1,-.8,0]],{c:COL.red,w:3+3*Math.sin(PI*m)});b.D([lerp(-1,1,m),-.8,0],.16,{f:COL.red})} // grows outward
  else b.D([tt<2.7?-1:1,-.8,0],.14+.04*Math.sin(t*6),{f:COL.red});
 }};


/* ---- animations for original slides: math-cfet.js ---- */

/* helpers for the mathematics animations (prefix DY_math) */
const DY_math_basis=n=>{const a=abs(n[1])<.9?[0,1,0]:[1,0,0],u=v3.norm(v3.cross(n,a)),v=v3.norm(v3.cross(n,u));return[u,v]};
const DY_math_sheet=(P,n,s)=>{const[u,v]=DY_math_basis(n);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[P[0]+u[0]*i*s+v[0]*j*s,P[1]+u[1]*i*s+v[1]*j*s,P[2]+u[2]*i*s+v[2]*j*s])};
const DY_math_pulse=(t,T)=>sin(PI*((t/T)%1)); // 0 -> 1 -> 0 once per period T

PACKDYN['math:0']={
0:(t,b)=>{ // three sheets: dots walk along the pairwise intersection lines and meet at ONE corner; the sheets light up in turn
 const N=[[1,.3,.2],[-.2,1,.4],[.3,-.2,1]],K=[COL.teal,COL.gold,COL.pink],cw=cos(2*PI*t/4);
 for(let i=0;i<3;i++){const j=(i+1)%3,d=v3.norm(v3.cross(N[i],N[j]));let L=9;
  [i,j].forEach(k=>{const[u,v]=DY_math_basis(N[k]);L=Math.min(L,2.6/Math.max(abs(d[0]*u[0]+d[1]*u[1]+d[2]*u[2]),abs(d[0]*v[0]+d[1]*v[1]+d[2]*v[2])))});
  b.L([v3.mul(d,-L),v3.mul(d,L)],{c:K[i],w:1.4,d:[5,4]});
  b.D(v3.mul(d,L*cw),.15,{f:K[i]})}
 const k=Math.floor(t/1.33)%3,p=DY_math_pulse(t,1.33);
 b.P(DY_math_sheet([0,0,0],N[k],2.6),{f:K[k],a:.06+.2*p,c:K[k],w:1.5+2*p});
 b.C([0,0,0],.25+.65*abs(cw),{c:COL.red,w:3});
 b.D([0,0,0],.2+.12*(1-abs(cw)),{f:COL.red});
},
1:(t,b)=>{ // sheets sharing a line: a solution dot slides along the common line and leaves a trail; the sheets light up in turn
 const N=[[1,0,0],[0,1,0],[1,1,0]],K=[COL.teal,COL.gold,COL.pink],w=2*PI/5,z=tt=>2.4*sin(w*tt);
 for(let j=8;j>=1;j--)b.D([0,0,z(t-j*.14)],.05+.11*(1-j/9),{f:COL.red});
 b.D([0,0,z(t)],.17,{f:COL.red});b.C([0,0,z(t)],.34,{c:COL.red,w:2});
 const k=Math.floor(t/1.6)%3,p=DY_math_pulse(t,1.6);
 b.P(DY_math_sheet([0,0,0],N[k],2.4),{f:K[k],a:.06+.2*p,c:K[k],w:1.5+2*p});
},
2:(t,b)=>{ // parallel sheets: two candidates slide along the two intersection lines, but the gap between them never closes
 const n=[1,.2,.3],u=v3.norm(v3.cross(n,[0,1,0])),k=-n[1]/(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]-n[1]*n[1]);
 const ph=h=>{const a=k*h,bb=h-a*n[1];return[a*n[0],a*n[1]+bb,a*n[2]]},A=ph(1.1),B=ph(-1.1),s=2.4*cos(2*PI*t/6);
 b.L([v3.add(A,v3.mul(u,-2.5)),v3.add(A,v3.mul(u,2.5))],{c:COL.teal,w:1.6});
 b.L([v3.add(B,v3.mul(u,-2.5)),v3.add(B,v3.mul(u,2.5))],{c:COL.gold,w:1.6});
 const pa=v3.add(A,v3.mul(u,s)),pb=v3.add(B,v3.mul(u,s)),f=(1.1-1.1*cos(PI*t/1.5))/2.2;
 b.L([pa,pb],{c:COL.red,w:2,d:[6,5]});b.D(pa,.15,{f:COL.teal});b.D(pb,.15,{f:COL.gold});
 b.D([pa[0]+(pb[0]-pa[0])*f,pa[1]+(pb[1]-pa[1])*f,pa[2]+(pb[2]-pa[2])*f],.11,{f:COL.red});
 const kk=Math.floor(t/1.6)%3,K2=[COL.teal,COL.gold,COL.pink],cc=[DY_math_sheet([0,1.1,0],[0,1,0],2.6),DY_math_sheet([0,-1.1,0],[0,1,0],2.6),DY_math_sheet([0,0,0],n,2.6)],p=DY_math_pulse(t,1.6);
 b.P(cc[kk],{f:K2[kk],a:.06+.2*p,c:K2[kk],w:1.5+2*p});
},
3:(t,b)=>{ // eigenvectors: v travels round the circle while Av travels round the ellipse; they line up only on the two eigenvector lines
 const a=2*PI*t/8,vv=aa=>[1.4*cos(aa),0,1.4*sin(aa)],Av=aa=>[2.8*cos(aa)+1.4*sin(aa),0,1.4*cos(aa)+2.8*sin(aa)];
 b.F(x=>vv(a-.7+.7*x),0,1,{c:COL.teal,w:3.5,seg:16});b.F(x=>Av(a-.7+.7*x),0,1,{c:COL.red,w:4,seg:16});
 const v=vv(a),q=Av(a);b.L([v,q],{c:COL.gray,w:1.5,d:[4,4]});
 b.A([0,0,0],v,{c:COL.teal,w:2.5});b.A([0,0,0],q,{c:COL.red,w:3});b.D(v,.11,{f:COL.teal});b.D(q,.14,{f:COL.red});
 const ang=Math.atan2(v[2],v[0]);let fl=0;[PI/4,-PI/4,3*PI/4,-3*PI/4].forEach(e=>{let d=abs(ang-e);d=Math.min(d,2*PI-d);fl=Math.max(fl,1-d/.35)});
 if(fl>0){b.C(q,.18+.22*(1-fl),{c:COL.gold,w:3});b.L([v3.mul(v,-1.6),v3.mul(v,1.6)],{c:COL.gold,w:2,d:[6,4]})}
}};
PACKDYN['math:1']={
0:(t,b)=>{ // Rolle: a point walks the hill with its tangent turning; at the top the tangent is flat, and a and b pulse together (same height)
 const u=(t/6)%1,x=-3+6*(u+.12*sin(2*PI*u)),f=x=>2.2*sin(PI*(x+3)/6),fp=x=>2.2*PI/6*cos(PI*(x+3)/6),y=f(x),s=fp(x),fl=1-Math.min(1,abs(s)/.9);
 b.L([[x-.9,y-.9*s,.02],[x+.9,y+.9*s,.02]],{c:COL.red,w:2+2*fl});
 b.L([[x,0,.02],[x,y,.02]],{c:COL.gray,w:1.5,d:[5,4]});b.D([x,0,.02],.07,{f:COL.gray});
 b.D([x,y,.02],.14,{f:COL.red});
 if(fl>0)b.C([x,y,.02],.2+.25*(1-fl),{n:'z',c:COL.gold,w:2.5});
 const p=DY_math_pulse(t,3),r=.18+.22*p;
 b.C([-3,0,0],r,{n:'z',c:COL.gray,w:2});b.C([3,0,0],r,{n:'z',c:COL.gray,w:2});
 b.D([-3,0,0],.09+.05*p,{f:COL.teal});b.D([3,0,0],.09+.05*p,{f:COL.teal});
},
1:(t,b)=>{ // Lagrange: the tangent slides along the curve; where it is parallel to the chord (vertical gap largest) both flash
 const u=(t/6)%1,x=-3+6*(u+.12*sin(2*PI*u)),g=x=>1.2*sin(.9*x)+.35*x,gp=x=>1.08*cos(.9*x)+.35,m=(g(3)-g(-3))/6,y=g(x),s=gp(x),fl=1-Math.min(1,abs(s-m)/.25),cy=g(-3)+m*(x+3);
 b.L([[x-1.1,cy-1.1*m,.02],[x+1.1,cy+1.1*m,.02]],{c:COL.gray,w:1.2,d:[6,5]});
 b.L([[x-.9,y-.9*s,.02],[x+.9,y+.9*s,.02]],{c:COL.red,w:2+2*fl});
 b.L([[x,cy,.02],[x,y,.02]],{c:COL.gray,w:1.5,d:[5,4]});b.D([x,cy,.02],.07,{f:COL.gray});
 b.D([x,y,.02],.14,{f:COL.red});
 if(fl>0){b.L([[-3,g(-3)+.02,.02],[3,g(3)+.02,.02]],{c:COL.gold,w:3.5});b.C([x,y,.02],.2+.25*(1-fl),{n:'z',c:COL.gold,w:2.5})}
},
2:(t,b)=>{ // curvature: the point slides along the parabola carrying its circle of curvature (gold arc + radius); at the vertex it is exactly the red circle
 const x=1.2*sin(2*PI*t/6),y=x*x/4,rho=2*pow(1+x*x/4,1.5),cx=-x*x*x/4,cy=2+.75*x*x,a0=Math.atan2(y-cy,x-cx),fl=1-Math.min(1,abs(x)/.12);
 b.F(a=>[cx+cos(a)*rho,cy+sin(a)*rho,.02],a0-.8,a0+.8,{c:COL.gold,w:2.5,seg:24});
 b.L([[cx,cy,.02],[x,y,.02]],{c:COL.gold,w:1.5,d:[5,4]});b.D([cx,cy,.02],.08,{f:COL.gold});
 b.D([x,y,.02],.13,{f:COL.red});
 if(fl>0)b.F(a=>[cos(a)*2,2+sin(a)*2,.03],0,2*PI,{c:COL.gold,w:3.5,seg:40});
},
3:(t,b)=>{ // L'Hôpital: both graphs are probed at the same x; as x -> 0 the heights (and the slopes) become equal
 const x=2.6*pow(sin(2*PI*t/8),3),sx=sin(x),c=cos(x),fl=1-Math.min(1,abs(x)/.15);
 b.L([[x-.8,sx-.8*c,.02],[x+.8,sx+.8*c,.02]],{c:COL.gold,w:2});
 b.L([[x,0,.02],[x,sx,.02]],{c:COL.teal,w:3});b.L([[x,0,-.78],[x,x,-.78]],{c:COL.red,w:3});
 b.D([x,sx,.02],.13,{f:COL.teal});b.D([x,x,-.78],.13,{f:COL.red});
 if(fl>0){b.C([0,0,.02],.25+.25*(1-fl),{n:'z',c:COL.gold,w:2.5});b.L([[-1.1,-1.1,.02],[1.1,1.1,.02]],{c:COL.gold,w:.5+2*fl,d:[6,4]})}
}};
const DY_math_hill=(x,z)=>1.9*exp(-(x*x+z*z)/3.2);
PACKDYN['math:2']={
0:(t,b)=>{ // a tangent patch spirals up the hill and flattens as it reaches the peak; a level ring runs down the slope
 const u=(t/6)%1,r=3*(1-u),th=2*PI*1.5*u,x=r*cos(th),z=r*sin(th),y=DY_math_hill(x,z),a=.45,tx=[a,-y*a*2*x/3.2,0],tz=[0,-y*a*2*z/3.2,a];
 b.P([[x-tx[0]-tz[0],y-tx[1]-tz[1],z-tx[2]-tz[2]],[x+tx[0]-tz[0],y+tx[1]-tz[1],z+tx[2]-tz[2]],[x+tx[0]+tz[0],y+tx[1]+tz[1],z+tx[2]+tz[2]],[x-tx[0]+tz[0],y-tx[1]+tz[1],z-tx[2]+tz[2]]],{f:COL.gold,a:.3,c:COL.gold,w:2});
 b.L([[x,0,z],[x,y,z]],{c:COL.gray,w:1.5,d:[5,4]});b.D([x,0,z],.07,{f:COL.gray});b.D([x,y,z],.15,{f:COL.red});
 const fl=1-Math.min(1,r/.5);if(fl>0)b.C([0,1.9,0],.2+.4*(1-fl),{c:COL.gold,w:3});
 const rho=.5+2.8*((t*.3)%1);b.F(q=>[cos(q)*rho,DY_math_hill(cos(q)*rho,sin(q)*rho)+.02,sin(q)*rho],0,2*PI,{c:COL.blue,w:2,seg:48});
},
1:(t,b)=>{ // partial derivatives: one walker rides the red slice (y frozen) with its turning tangent, another rides the blue slice (x frozen)
 const s=3.5*sin(2*PI*t/8),x=s,y=DY_math_hill(x,1),hx=-y*2*x/3.2,z=s,y2=DY_math_hill(1.3,z),hz=-y2*2*z/3.2,xa=Math.max(-3.5,x-.7),xb=Math.min(3.5,x+.7),za=Math.max(-3.5,z-.7),zb=Math.min(3.5,z+.7);
 b.L([[xa,y+hx*(xa-x),1.02],[xb,y+hx*(xb-x),1.02]],{c:COL.red,w:2.5});b.L([[x,0,1],[x,y,1]],{c:COL.red,w:1.2,d:[5,4]});b.D([x,y,1.02],.14,{f:COL.red});
 b.L([[1.3,y2+hz*(za-z),za],[1.3,y2+hz*(zb-z),zb]],{c:COL.blue,w:2.5});b.L([[1.3,0,z],[1.3,y2,z]],{c:COL.blue,w:1.2,d:[5,4]});b.D([1.3,y2,z],.14,{f:COL.blue});
},
2:(t,b)=>{ // saddle: the flat gold patch marks the stationary point; a teal ball rolls up the 'up' direction and returns, a red ball rolls away down the 'down' direction
 const u=(t/4)%1,side=Math.floor(t/4)%2?1:-1,xt=2.8*sin(PI*u),zr=side*3*u*u;
 b.P([[-1.1,0,-1.1],[1.1,0,-1.1],[1.1,0,1.1],[-1.1,0,1.1]],{f:COL.gold,a:.1+.06*sin(2*PI*u),c:COL.gold,w:1.5});
 b.L([[-2.8,0,0],[2.8,0,0]],{c:COL.teal,w:1,d:[4,4]});b.L([[0,0,-3],[0,0,3]],{c:COL.red,w:1,d:[4,4]});
 b.D([xt,.24*xt*xt,0],.15,{f:COL.teal});b.D([0,-.24*zr*zr,zr],.15,{f:COL.red});
},
3:(t,b)=>{ // Lagrange: a ball rolls along the red path to its lowest point while the gold level circle shrinks until it just touches the constraint line
 const bw=(x,z)=>.28*(x*x+z*z),ph=(t/6)%1,q=ph<.5?ph*2:(ph-.5)*2,from=ph<.5?-1.4:2.4,e=1-pow(1-q,2.2),x=from+(.5-from)*e,z=1-x;
 b.D([x,bw(x,z)+.05,z],.15,{f:COL.red});b.A([x,0,z],[x*1.25,0,z*1.25],{c:COL.teal,w:2.2});
 const rho=2.1+(sqrt(.5)-2.1)*Math.min(1,ph/.5);b.C([0,.28*rho*rho,0],rho,{c:COL.gold,w:2.5});
 if(rho>sqrt(.5)+.01){const d=sqrt(rho*rho-.5);b.D([.5+d,bw(.5+d,.5-d)+.03,.5-d],.09,{f:COL.gold});b.D([.5-d,bw(.5-d,.5+d)+.03,.5+d],.09,{f:COL.gold})}
}};
PACKDYN['math:3']={
0:(t,b)=>{ // a strip of columns is added at a time (x first, then z); covered strips stay tinted, so the volume is built up as a sum
 const f=(x,z)=>.5+.22*(x*x+z*z),ph=(t/4)%1,sw=Math.floor(t/4)%2,slot=Math.min(6,Math.floor(ph*7)),fr=ph*7-Math.floor(ph*7),xz=i=>-2.7+i*.9;
 for(let k=0;k<7;k++){const o=k<slot?{f:COL.gold,a:.13,nostroke:true}:k===slot?{f:COL.red,a:.12+.18*sin(PI*fr),c:COL.red,w:1.5}:null;if(!o)continue;
  for(let i=0;i<7;i++){const x=sw?xz(k):xz(i),z=sw?xz(i):xz(k);b.X([x,f(x,z)/2,z],[.8,f(x,z),.8],o)}}
 const c=xz(slot),px=sw?c:-2.7+5.4*fr,pz=sw?-2.7+5.4*fr:c;
 if(sw)b.L([[c,.02,-3.15],[c,.02,3.15]],{c:COL.red,w:3});else b.L([[-3.15,.02,c],[3.15,.02,c]],{c:COL.red,w:3});
 b.D([px,f(px,pz)+.1,pz],.14,{f:COL.red});
},
1:(t,b)=>{ // change of order: a vertical strip sweeps the left triangle while a horizontal strip sweeps the same triangle on the right
 const u=(t/5)%1,xs=-3.3+2.8*u,zs=.3+2.7*u,zl=-3+Math.max(0,xs+3.3)*(2.7/2.8),xr=.5+(zs-.3)*(2.8/2.7);
 b.P([[-3.3,.02,-3],[xs,.02,-3],[xs,.02,zl]],{f:COL.gold,a:.2,nostroke:true});
 b.P([[.5,.02,.3],[3.3,.02,.3],[3.3,.02,zs],[xr,.02,zs]],{f:COL.gold,a:.2,nostroke:true});
 b.L([[xs,.04,-3],[xs,.04,zl]],{c:COL.teal,w:3.5});b.D([xs,.04,zl],.13,{f:COL.teal});b.D([xs,.04,-3],.1,{f:COL.teal});
 b.L([[xr,.04,zs],[3.3,.04,zs]],{c:COL.red,w:3.5});b.D([xr,.04,zs],.13,{f:COL.red});b.D([3.3,.04,zs],.1,{f:COL.red});
},
2:(t,b)=>{ // polar coordinates: the patch dA sweeps round the disc along a spiral; its arc side (r dθ) grows with r while its radial side (dr) does not
 const th=2*PI*t/2.5,r=.4+2.4*((t/8)%1),dr=.4,dt=.16,P=(q,s)=>[q*cos(s),.02,q*sin(s)];
 b.L([[0,0,0],P(r,th)],{c:COL.gray,w:1.2,d:[4,4]});
 b.P([P(r-dr,th-dt),P(r+dr,th-dt),P(r+dr,th+dt),P(r-dr,th+dt)],{f:COL.red,a:.45,c:COL.red,w:2.4});
 b.A(P(r-dr,th-dt),P(r+dr,th-dt),{c:COL.gold,w:2.5});b.F(q=>P(r+dr,q),th-dt,th+dt,{c:COL.blue,w:3,seg:8});
 b.D(P(r,th),.1,{f:COL.ink});
},
3:(t,b)=>{ // spherical coordinates: the point moves out along its r-arrow while θ (down from the vertical axis) and φ (round it) are drawn as arcs; a wire shell grows with r
 const u=(t/6)%1,r=2.4*u,th=1.1+.6*sin(2*PI*u),ph=2*PI*u,sn=sin(th),P=[r*sn*cos(ph),r*cos(th),r*sn*sin(ph)],F=[P[0],0,P[2]],rs=Math.max(.05,r);
 b.C([0,0,0],rs,{c:COL.gold,w:1.5});b.C([0,0,0],rs,{n:'x',c:COL.gold,w:1.5});b.C([0,0,0],rs,{n:'z',c:COL.gold,w:1.5});
 b.A([0,0,0],P,{c:COL.red,w:3});b.L([[0,0,0],F],{c:COL.gray,w:1.5,d:[5,4]});b.L([F,P],{c:COL.gray,w:1.5,d:[5,4]});b.D(P,.14,{f:COL.red});
 b.F(q=>[.7*sin(q)*cos(ph),.7*cos(q),.7*sin(q)*sin(ph)],0,th,{c:COL.blue,w:2.5,seg:12});
 const fa=q=>[.9*cos(q),0,.9*sin(q)];if(ph<=PI)b.F(fa,0,ph,{c:COL.green,w:2.5,seg:24});else b.F(fa,ph,2*PI,{c:COL.green,w:2.5,seg:24});
},
4:(t,b)=>{ // Gamma: the curve is traced left to right, the integer points flash as the trace passes, and Γ(n+1) = n·Γ(n) climbs like a staircase
 const x=.25+3.85*((t/7)%1),X=q=>q*1.1-3.2,Y=g=>Math.min(4.2,g)*.9;
 b.F(q=>[X(q),Y(gam(q)),.02],.25,x,{c:COL.gold,w:3.5,seg:60});b.D([X(x),Y(gam(x)),.02],.15,{f:COL.gold});
 [1,2,3,4].forEach(n=>{const d=x-n;if(d>0&&d<.6)b.C([X(n),gam(n)*.9,.02],.15+.5*d/.6,{n:'z',c:COL.red,w:2.5})});
 const d5=x-.5;if(d5>0&&d5<.6)b.C([X(.5),gam(.5)*.9,.02],.15+.5*d5/.6,{n:'z',c:COL.gold,w:2.5});
 for(let n=1;n<=3;n++){if(x<=n)continue;const g0=gam(n)*.9,xe=Math.min(x,n+1);
  b.L([[X(n),g0,.03],[X(xe),g0,.03]],{c:COL.blue,w:2,d:[5,4]});if(x>=n+1)b.L([[X(n+1),g0,.03],[X(n+1),gam(n+1)*.9,.03]],{c:COL.blue,w:2,d:[5,4]})}
}};
PACKDYN['math:4']={
0:(t,b)=>{ // gradient: a walker circles the hill and its gradient arrow always points at the peak, square to the contour; a turning probe û shows the directional derivative
 const ph=2*PI*t/8,x=2.2*cos(ph),z=2.2*sin(ph),y=DY_math_hill(x,z),ua=2*PI*t/4,ux=cos(ua),uz=sin(ua),dd=-(x*ux+z*uz)/2.2;
 b.L([[x,0,z],[x,y,z]],{c:COL.gray,w:1.2,d:[4,4]});b.D([x,y,z],.15,{f:COL.red});
 b.A([x,0,z],[x*.62,0,z*.62],{c:COL.red,w:3});b.A([x,y,z],[x*.62,DY_math_hill(x*.62,z*.62)+.3,z*.62],{c:COL.red,w:3});
 b.A([x,0,z],[x+.55*ux,.02,z+.55*uz],{c:COL.gold,w:2});
 const tip=[x+.55*ux,.1+.8*abs(dd),z+.55*uz];b.L([[x+.55*ux,.1,z+.55*uz],tip],{c:dd>0?COL.gold:COL.gray,w:3});b.D(tip,.09,{f:dd>0?COL.gold:COL.gray});
},
1:(t,b)=>{ // divergence: particles stream out of the centre in every direction, cross the gold closed surface and spread out; the source pulses like a tap
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){if(!i&&!j&&!k)continue;const p=v3.norm([i,j,k]),hz=((sin(i*12.9898+j*78.233+k*37.719)*43758.5453)%1+1)%1,u=(t*.35+hz)%1,r=.25+2.5*u;
  b.D(v3.mul(p,r),.13*(1.5/(1.5+r))*(.5+.5*Math.min(1,u*4)),{f:COL.red})}
 b.C([0,0,0],1.6+.08*sin(2*PI*t/2),{c:COL.gold,w:2.5});b.C([0,0,0],1.6+.08*sin(2*PI*t/2),{n:'x',c:COL.gold,w:2.5});
 b.D([0,0,0],.2+.08*sin(2*PI*t),{f:COL.red});
},
3:(t,b)=>{ // Green: a dot circulates while its radius sweeps out the area; Stokes: a spoke sweeps the surface stretched over the loop; Gauss: arrows grow out through the closed surface
 const a=2*PI*t/4,G=[-3.8,0,-1.5],gp=[G[0]+cos(a)*1.2,.03,G[2]+sin(a)*1.2];
 b.F(q=>[G[0]+cos(q)*1.2,.03,G[2]+sin(q)*1.2],a-.6,a,{c:COL.teal,w:3.5,seg:12});b.L([[G[0],.03,G[2]],gp],{c:COL.teal,w:2.5});
 b.P([[G[0],.03,G[2]]].concat(Array.from({length:9},(_,i)=>{const q=a-.5+i*.5/8;return[G[0]+cos(q)*1.2,.02,G[2]+sin(q)*1.2]})),{f:COL.teal,a:.35,nostroke:true});b.D(gp,.13,{f:COL.teal});
 const sp=[cos(a)*1.2,.9,sin(a)*1.2];b.L([[0,.1,0],sp],{c:COL.gold,w:2.5});b.D(sp,.13,{f:COL.red});b.D([cos(a)*.6,.5,sin(a)*.6],.1,{f:COL.gold});
 b.F(q=>[cos(q)*1.2,.9,sin(q)*1.2],a-.6,a,{c:COL.red,w:3.5,seg:12});
 const g=(t/2)%1,L=1.3*Math.min(1,g*1.6),C=[3.8,.4,-1],rs=Math.max(.05,L);
 [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(d=>b.A(C,v3.add(C,v3.mul(d,L)),{c:COL.gold,w:2.5}));
 b.C(C,rs,{c:COL.gold,w:1.5});b.C(C,rs,{n:'x',c:COL.gold,w:1.5});
}};
/* helpers for the computer-fundamentals animations (prefix DY_cfet) */
const DY_cfet_sm=q=>q*q*(3-2*q);
PACKDYN['cfet:0']={
1:(t,b)=>{ // memory hierarchy: a data item climbs disk → RAM → cache → registers (each level flashes as it arrives), then drops back; the 'faster' arrow carries a pulse
 const Y=[2.4,.8,-.8,-2.4],W=[1.6,3.2,5,7],K=[COL.red,COL.gold,COL.teal,COL.blue],sm=DY_cfet_sm,u=(t/8)%1,A=[.1875,.375,.5625,1];
 let y=2.4;if(u<.1875)y=-2.4+1.6*sm(u/.1875);else if(u<.375)y=-.8+1.6*sm((u-.1875)/.1875);else if(u<.5625)y=.8+1.6*sm((u-.375)/.1875);else if(u<.625)y=2.4;else y=2.4-4.8*sm((u-.625)/.375);
 for(let i=0;i<4;i++){const d=i===3?u:(u-A[i]+1)%1,p=d<.1?sin(PI*d/.1):0;if(p>0)b.X([0,Y[i],0],[W[i],1.1,2.4],{f:K[i],a:.15*p,c:K[i],w:1+2.5*p})}
 b.D([0,y,1.3],.17,{f:COL.red});b.C([0,y,1.3],.3,{n:'y',c:COL.red,w:1.5});
 b.D([6.2,-2.8+5.8*((t*.5)%1),.2],.1,{f:COL.red});
},
2:(t,b)=>{ // cache: one request climbs the bars in turn at a steady pace, so the tall bars (RAM, disk) take visibly longer; a bar flashes when its top is reached
 const H=[.3,.9,1.9,3.6],X=[-4.2,-1.4,1.4,4.2],K=[COL.red,COL.gold,COL.teal,COL.blue],tot=H[0]+H[1]+H[2]+H[3],u=(t/8)%1;
 let acc=0,i=3,q=1;for(let k=0;k<4;k++){const d=H[k]/tot;if(u<acc+d){i=k;q=(u-acc)/d;break}acc+=d}
 const y=-1.8+H[i]*q;
 for(let k=0;k<4;k++){const cur=k===i,p=cur?sin(PI*q):.45;b.X([X[k],H[k]/2-1.8,0],[1.5,H[k],1.5],{f:K[k],a:.12*p,c:K[k],w:cur?1.5+2*q:1})}
 b.L([[X[i],-1.8,.8],[X[i],y,.8]],{c:COL.red,w:3});b.D([X[i],y,.8],.15,{f:COL.red});
 if(q>.85)b.C([X[i],H[i]-1.8,.8],.15+.35*(q-.85)/.15,{n:'z',c:COL.red,w:2.5});
}};
const DY_cfet_ring=(b,p,r,c,w)=>b.C(p,r,{n:'z',c,w});
PACKDYN['cfet:1']={
0:(t,b)=>{ // binary: every bit is visited in turn; a dot climbs its bar to its place value and the bit switches on (lit bits stay red, the others flash on and go dark again)
 const bits=[0,1,0,0,1,0,0,0],ph=(t/8)%1,i=Math.min(7,Math.floor(ph*8)),fr=ph*8-i,x=-4.2+i*1.2,h=.5+(7-i)*.38,on=bits[i]===1||fr>=.5,cl=Math.min(1,fr*2),c=on?COL.red:COL.gray;
 b.X([x,h/2-1.6,0],[.9,h,.9],{f:c,a:.12+.22*sin(PI*fr),c,w:1.5+1.5*sin(PI*fr)});
 b.L([[x,-1.6,.5],[x,-1.6+h*cl,.5]],{c,w:3});b.D([x,-1.6+h*cl,.5],.12,{f:c});
 if(fr>.5)DY_cfet_ring(b,[x,h-1.6,.5],.15+.35*(fr-.5)*2,c,2.5);
 [1,4].forEach(k=>{const xx=-4.2+k*1.2,hh=.5+(7-k)*.38;b.X([xx,hh/2-1.6,0],[.9,hh,.9],{f:COL.red,a:.08+.08*sin(2*PI*t/2+k),nostroke:true})});
},
1:(t,b)=>{ // decimal to binary: the halving chain lights up row by row (quotient drops to the next row, remainder goes to its box), then the remainders are read upward along the arrow
 const ds=[45,22,11,5,2,1],rm=[1,0,1,1,0,1],Y=i=>2.6-i*1.15,W=v=>1+sqrt(v)*.4,u=(t/8)%1;
 if(u<.5625){const q=u/.5625*6,i=Math.min(5,Math.floor(q)),f=q-i,p=sin(PI*f);
  b.X([-2.6,Y(i),0],[W(ds[i]),.8,.8],{f:COL.teal,a:.1+.2*p,c:COL.teal,w:1.5+2*p});
  if(i<5)b.D([-2.6,Y(i)+(Y(i+1)-Y(i))*f,.5],.13,{f:COL.teal});
  b.D([-2.6+W(ds[i])/2+.6+(2.4-(-2.6+W(ds[i])/2+.6))*f,Y(i),.5],.12,{f:rm[i]?COL.red:COL.gray});
  for(let k=0;k<=i;k++){const last=k===i,fl=last&&f>.5?sin(PI*(f-.5)*2):0;
   b.X([2.4,Y(k),0],[.7,.7,.7],{f:rm[k]?COL.red:COL.gray,a:last?.45*fl:.25,c:rm[k]?COL.red:COL.gray,w:last?1+2*fl:1})}
 }else{const q=(u-.5625)/.4375,y=-3.2+6.3*q;b.D([3.6,y,.2],.15,{f:COL.red});
  for(let k=0;k<6;k++){const d=Y(k)-y;if(d<0&&d>-.9){const fl=sin(PI*(-d)/.9);b.X([2.4,Y(k),0],[.7,.7,.7],{f:rm[k]?COL.red:COL.gray,a:.45*fl,c:rm[k]?COL.red:COL.gray,w:1+2*fl})}}}
},
2:(t,b)=>{ // 2's complement wheel: a counter steps round the 16 patterns (teal 0..7, red −8..−1) while a gold dot swings from +5 to −5 along the negation arrow
 const R=3,pa=i=>PI/2-i/16*2*PI,step=Math.floor(t/.45)%16,fr=(t/.45)%1,a=pa(step),c=step<8?COL.teal:COL.red,p=[cos(a)*R,sin(a)*R,0],p0=[cos(pa(step+15))*R,sin(pa(step+15))*R,0];
 b.L([p0,p],{c,w:2.5});DY_cfet_ring(b,p,.36+.1*sin(PI*fr),c,2.5);b.D(p,.3,{f:c});
 const s=(1-cos(2*PI*t/4))/2,P5=[cos(pa(5))*R,sin(pa(5))*R,0],M5=[cos(pa(11))*R,sin(pa(11))*R,0],g=v3.lerp(P5,M5,s);b.D(g,.15,{f:COL.gold});
 const e=Math.max(0,1-Math.min(s,1-s)/.12);if(e>0)DY_cfet_ring(b,s<.5?P5:M5,.4+.3*(1-e),COL.gold,3);
},
3:(t,b)=>{ // ASCII: the bits of 'H' and then 'i' are read one after another (memory stores the bytes in order); a box flashes as the read head passes it
 const bs=['01001000','01101001'],Y=[1.4,-1.2],k=Math.floor(t/.5)%16,fr=(t/.5)%1,r=Math.floor(k/8),i=k%8,x=-3.4+i*.95,one=bs[r][i]==='1',c=one?COL.red:COL.gray,p=sin(PI*fr);
 b.X([x,Y[r],0],[.8,.8,.8],{f:c,a:.1+.25*p,c,w:1.5+1.5*p});b.D([x,Y[r],.5],.1,{f:c});
 b.D([-3.4+(i+fr)*.95,Y[r]+.6,.3],.07,{f:COL.red});
 if(i===7&&fr>.6)DY_cfet_ring(b,[5,Y[r],0],.2+.5*(fr-.6)/.4,COL.red,2.5);
}};
const DY_cfet_L=[[2.7,COL.red],[1,COL.gold],[-.7,COL.teal],[-2.4,COL.blue]];
PACKDYN['cfet:2']={
0:(t,b)=>{ // software layers: a request travels up through the layers and a response comes back down; each layer flashes as something passes through it
 const u=(t/4)%1,up=u<.5,q=DY_cfet_sm(up?u*2:(u-.5)*2),y=up?-2.4+5*q:2.6-5*q;
 DY_cfet_L.forEach(([ly,c])=>{const d=abs(y-ly);if(d<.6){const p=1-d/.6;b.X([0,ly,0],[7,1.1,3],{f:c,a:.08+.14*p,c,w:1+2*p})}});
 b.D([up?4.6:4.1,y,.2],.16,{f:up?COL.red:COL.blue});
},
1:(t,b)=>{ // four kinds of OS at work: batch — the next job is carried from the queue into the CPU; time-sharing — the CPU slice visits each user in turn; distributed — a message hops between computers; real-time — the hand sweeps to its deadline
 const q=Math.floor(t/1.2)%3,f=(t/1.2)%1,xq=-5,pf=sin(PI*f);
 b.X([xq-.8,1-q*.8,0],[.7,.5,.4],{f:COL.gold,a:.15+.15*pf,c:COL.gold,w:1+1.5*pf});
 b.D([xq-.3+1.1*f,0,.3],.13,{f:COL.gold});if(f>.8)DY_cfet_ring(b,[xq+1.1,0,0],.35+.3*(f-.8)/.2,COL.teal,2.5);
 const xt=-1.7,k=Math.floor(t)%4,g=t%1,an=(k+DY_cfet_sm(g>.8?(g-.8)/.2:0))*PI/2,cols=[COL.red,COL.gold,COL.teal,COL.blue];
 b.L([[xt,0,0],[xt+cos(an)*1.1,sin(an)*1.1,0]],{c:COL.red,w:2.5});DY_cfet_ring(b,[xt+cos(k*PI/2)*1.1,sin(k*PI/2)*1.1,0],.3+.1*sin(PI*g),cols[k],2.5);
 const xd=1.7,P=[[xd-.9,.8],[xd+.9,.8],[xd,-.8],[xd+.1,.1]],E=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]],h=Math.floor(t/.7)%6,hf=(t/.7)%1,e=E[h];
 b.D([P[e[0]][0]+(P[e[1]][0]-P[e[0]][0])*hf,P[e[0]][1]+(P[e[1]][1]-P[e[0]][1])*hf,.2],.12,{f:COL.teal});
 if(hf>.85)DY_cfet_ring(b,[P[e[1]][0],P[e[1]][1],0],.25+.2*(hf-.85)/.15,COL.teal,2);
 const xr=5,tu=(t/3)%1,fl=Math.max(0,1-Math.min(tu,1-tu)/.06);
 b.L([[xr,.1,0],[xr+.6*sin(2*PI*tu),.1+.6*cos(2*PI*tu),.1]],{c:COL.red,w:3});if(fl>0)DY_cfet_ring(b,[xr,.1,0],1+.2*(1-fl),COL.green,3);
},
3:(t,b)=>{ // memory management: the free holes (fragmentation) light up one after another while a token moves inside each process block; in the file tree a request runs down from the drive to each folder in turn
 const seg=[['P1',2,COL.teal],['free',1,COL.gray],['P2',3,COL.gold],['free',1,COL.gray],['P3',2,COL.red],['free',2,COL.gray]];let y=3,hi=0,pi=0;const act=Math.floor(t/1.2)%3,actP=Math.floor(t/1.2+.5)%3;
 seg.forEach(([l,h,c])=>{const top=y,bot=y-h*.8,ctr=(top+bot)/2;y-=h*.8+.05;
  if(l==='free'){const p=hi===act?sin(PI*((t/1.2)%1)):0;hi++;if(p>0)b.X([-2,ctr,0],[2.8,top-bot,1.4],{f:COL.gold,a:.1+.2*p,c:COL.gold,w:1+2*p,d:[6,4]})}
  else{const ph=2*PI*t/(2.5+pi*.7)+pi*pi;b.D([-2+.6*sin(ph),bot+.3+(top-bot-.6)*(.5+.5*cos(ph*1.3)),.8],.1,{f:c});
   if(pi===actP){const p=.3+.2*sin(2*PI*t/1.2);b.X([-2,ctr,0],[2.8,top-bot,1.4],{f:c,a:.08*p,c,w:1.5})}pi++}});
 const side=Math.floor(t/1.5)%2,u=(t/1.5)%1,tg=side?[4.4,0,0]:[2.8,0,0];
 b.D(v3.lerp([3.6,1.2,0],tg,DY_cfet_sm(u)),.11,{f:COL.green});
}};
PACKDYN['cfet:3']={
2:(t,b)=>{ // LAN → MAN → WAN: a radio pulse spreads out from the computer and changes colour as it crosses each range, while packets orbit on every ring
 const C=[0,-.6,0],rho=3.5*((t/4)%1),c=rho<1.1?COL.green:rho<2.3?COL.gold:COL.red;
 b.C(C,Math.max(.05,rho),{c,w:3});b.C(C,Math.max(.04,rho*.985),{c,w:1});
 [[1.1,COL.green,.9],[2.3,COL.gold,.55],[3.5,COL.red,.35]].forEach(([r,cc,w],i)=>{const a=w*t*2*PI/2+i*2.1;b.D([cos(a)*r,-.6,sin(a)*r],.12,{f:cc})});
 b.D([0,-.5,0],.2+.08*sin(2*PI*t*2),{f:COL.ink});
},
3:(t,b)=>{ // typing a URL: 1 'name?' → DNS, 2 IP address ← DNS, 3 HTTP request runs along the dashed route to the server, 4 the page comes back; the four octets flash in turn
 const u=(t/6)%1,sm=DY_cfet_sm,box=(x,p)=>{if(p>0)b.X([x,1.2,0],[1.8,1.2,.9],{f:COL.gold,a:.2*p,c:COL.gold,w:1+2*p})};let d=null,c=COL.teal;
 if(u<.2){d=v3.lerp([-4,1.5,.2],[-1.2,1.5,.2],sm(u/.2));box(-5,.5);box(-.2,u>.15?sin(PI*(u-.15)/.05):0)}
 else if(u<.4){d=v3.lerp([-1.2,.9,.2],[-4,.9,.2],sm((u-.2)/.2));c=COL.red;box(-.2,.5);box(-5,u>.35?sin(PI*(u-.35)/.05):0)}
 else{const back=u>=.7,q=(back?(u-.7):(u-.4))/.3,rte=back?[[4.6,.5],[4.6,-1],[-5,-1],[-5,.5]]:[[-5,.5],[-5,-1],[4.6,-1],[4.6,.5]],s=q*3,i=Math.min(2,Math.floor(s)),f=s-i;
  d=[rte[i][0]+(rte[i+1][0]-rte[i][0])*f,rte[i][1]+(rte[i+1][1]-rte[i][1])*f,.2];c=COL.gold;box(back?4.6:-5,.3);box(back?-5:4.6,q>.83?sin(PI*(q-.83)/.17):0)}
 if(d)b.D(d,.16,{f:c});
 const k=Math.floor(t/.5)%4,f=(t/.5)%1,p=sin(PI*f);b.X([-3.6+k*2.4,-2.9,0],[2,.8,.6],{f:COL.teal,a:.15+.2*p,c:COL.teal,w:1.5+1.5*p});
}};
PACKDYN['cfet:4']={
1:(t,b)=>{ // CIA triad: threats fly in along the three red arrows and are stopped at the triangle by a green shield flash; each corner pulses in turn as it holds
 const A=[[-1.2,3.2,0],[4.6,-2.4,0],[-4.6,-2.4,0]],B=[[0,2.6,0],[3,-2,0],[-3,-2,0]],T=[[-.94,2.56,0],[3.59,-1.92,0],[-3.59,-1.92,0]],K=[COL.red,COL.teal,COL.blue],T3=[[0,2.6,0],[-3,-2,0],[3,-2,0]];
 for(let i=0;i<3;i++){const u=((t/3)+i/3)%1,p=v3.lerp(A[i],T[i],DY_cfet_sm(Math.min(1,u/.7)));b.D([p[0],p[1],.2],.15*(1-.45*u),{f:COL.red});
  const e=u>.6?sin(PI*Math.min(1,(u-.6)/.35)):0;if(e>0)DY_cfet_ring(b,[B[i][0],B[i][1],.3],.45+.35*(1-e),COL.green,3);
  if(Math.floor(t/1.5)%3===i)DY_cfet_ring(b,[B[i][0],B[i][1],.1],.5+.15*sin(2*PI*((t/1.5)%1)),K[i],2.5)}
 b.P(T3,{f:COL.green,a:.03+.07*(1-cos(2*PI*t/3))/2,nostroke:true});
}};


/* ---- animations for original slides: phy-eic.js ---- */

/* ---- helpers for the physics / constitution animations (prefixed, all files share one script) ---- */
const DY_phy_mix=(a,b,k)=>{const h=s=>[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)],A=h(a),B=h(b);k=Math.max(0,Math.min(1,k));return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'};
const DY_phy_bump=(x,w)=>exp(-(x/w)*(x/w));
const DY_phy_cyc=(t,per,ph)=>((t/per+(ph||0))%1+1)%1;
PACKDYN['phy:0']={
 1:(t,b)=>{ // Newton's rings: a dot walks outwards over the lens and each ring flares as it passes; light drops in and reflects back up
  const u=DY_phy_cyc(t,6),x=sqrt(8*u);
  for(let n=1;n<=8;n++){const g=DY_phy_bump(u-n/8,.045);b.C([0,.03,0],sqrt(n),{c:DY_phy_mix(n%2?COL.ink:COL.red,COL.gold,g),w:(n%2?2.4:1.4)+2.8*g})}
  [[-1.5,0],[1.5,0],[0,1.5],[0,-1.5]].forEach((p,j)=>{const v=DY_phy_cyc(t,2.4,j*.25);b.D([p[0],4.2-4.1*v,p[1]],.13,{f:COL.gold});const w=DY_phy_cyc(t,2.4,j*.25+.5);b.D([p[0],.1+4.1*w,p[1]],.1,{f:COL.red})});
  b.L([[x,2.2,0],[x,.05,0]],{c:COL.gold,w:1.4,d:[4,4]});b.D([x,.06,0],.12,{f:COL.ink});b.D([x,2.3,0],.16,{f:COL.gold});
 },
 2:(t,b)=>{ // Single slit: light leaves the slit in every direction, brightest along the axis; the lobes light in turn and a scan runs along the pattern
  const sinc=x=>{const u=x*2.2;return abs(u)<1e-3?1:(sin(u)/u)**2};
  for(let i=-6;i<=6;i++){const X=i*.5,I=sinc(X);if(I<.02)continue;for(let j=0;j<3;j++){const v=(t*.45+j/3)%1,p=v3.lerp([0,0,-.2],[X,-3,-7],v);b.D(p,.05+.16*I,{f:DY_phy_mix(COL.red,COL.gold,I)})}}
  const k=Math.floor(t/1.5)%3,g=exp(-pow((t%1.5)/.35,2)),lb=[[-1.43,1.43],[1.43,2.85],[-2.85,-1.43]][k];
  const pts=[[lb[0],-3,-7]];for(let i=0;i<=24;i++){const X=lb[0]+(lb[1]-lb[0])*i/24;pts.push([X,-3+4.6*sinc(X),-7])}pts.push([lb[1],-3,-7]);
  if(g>.03)b.P(pts,{f:COL.gold,a:.35*g,c:DY_phy_mix(COL.red,COL.gold,g),w:1.6});
  const xs=-3.3+6.6*DY_phy_cyc(t,7),ys=-3+4.6*sinc(xs);b.L([[xs,-3,-7],[xs,ys,-7]],{c:COL.ink,w:1.2,d:[3,3]});b.D([xs,ys,-7],.15,{f:COL.red});
 },
 3:(t,b)=>{ // Grating: a wavefront sweeps up to the grating, every slit emits at the same moment and the wavelets arrive together at one order, which flares
  const per=1.4,k=Math.floor(t/per)%5,n=[0,1,-1,2,-2][k],u=(t%per)/per,x=n*1.7,h=[.35,.7,1,.7,.35][n+2]*3.6;
  if(u<.25){const z=.6*(1-u/.25);b.L([[-1.3,1.5,z],[1.3,1.5,z]],{c:COL.gold,w:2.4});b.L([[-1.3,-1.5,z],[1.3,-1.5,z]],{c:COL.gold,w:2.4})}
  const fl=DY_phy_bump(u-.25,.1);
  for(let i=-3;i<=3;i++)b.D([i*.35,0,0],.1+.22*fl,{f:COL.gold});
  const v=Math.max(0,Math.min(1,(u-.25)/.5));
  for(let i=-3;i<=3;i++){const p=v3.lerp([i*.35,0,0],[x,-1,-7],v);b.D(p,.11,{f:COL.gold})}
  const g=DY_phy_bump(u-.78,.16);
  if(g>.02)b.L([[x,-3,-7],[x,-3+h,-7]],{c:DY_phy_mix(COL.red,COL.gold,g),w:5+6*g});
 },
 4:(t,b)=>{ // Polarisation: natural light vibrates in every direction, only the vertical survives the polariser, the analyser passes the cosθ component
  const an=.7,ux=cos(an),uy=sin(an),A=.7,tr=A*sin(an),ph=t*5,w=z=>sin(2.4*z-ph);
  for(let a=0;a<8;a++){const g=a*PI/8,s=sin(t*5+a*1.3)*.7;b.D([cos(g)*s,sin(g)*s,-7],.11,{f:COL.ink})}
  for(let j=0;j<4;j++){const z=-7+4*DY_phy_cyc(t,2.8,j/4);b.D([0,0,z],.1,{f:COL.gold})}
  b.D([0,.9*sin(t*5),-5],.12,{f:COL.teal});
  b.F(z=>[0,A*w(z),z],-2.9,1.4,{c:COL.teal,w:2.6,seg:70});
  b.F(z=>[ux*tr*w(z),uy*tr*w(z),z],1.6,4.6,{c:COL.gold,w:2.8,seg:70});
  arc(b,[0,0,1.5],1.3,an,PI/2,{c:COL.red,w:2});
  const aa=an+(PI/2-an)*DY_phy_cyc(t,2);b.D([cos(aa)*1.3,sin(aa)*1.3,1.5],.12,{f:COL.red});
 }
};
/* a photon drawn as a short squiggle travelling along direction ang from point p; only the part with arclength in [0,L] is drawn, so it grows out of / vanishes into an atom */
const DY_phy_photon=(b,p,ang,h,L,smin)=>{const s0=Math.max(smin||0,h-.9),s1=Math.min(L,h);if(s1<=s0)return;const dx=cos(ang),dy=sin(ang),n=14,pts=[];for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n,q=.14*sin(s*7);pts.push([p[0]+dx*s-dy*q,p[1]+dy*s+dx*q,p[2]])}b.L(pts,{c:COL.gold,w:3});
 if(h>0&&h<L)b.A([p[0]+dx*(h-.25),p[1]+dy*(h-.25),p[2]],[p[0]+dx*(h+.2),p[1]+dy*(h+.2),p[2]],{c:COL.gold,w:2.6})};
/* arclength parametrisation of a polyline: {len, cum, at(s)} */
const DY_phy_poly=pts=>{const cum=[0];for(let i=1;i<pts.length;i++){const a=pts[i-1],q=pts[i];cum.push(cum[i-1]+Math.hypot(q[0]-a[0],q[1]-a[1],q[2]-a[2]))}const L=cum[cum.length-1];return{len:L,cum,at:s=>{s=Math.max(0,Math.min(L,s));let i=1;while(i<cum.length-1&&cum[i]<s)i++;const a=pts[i-1],q=pts[i],u=(s-cum[i-1])/((cum[i]-cum[i-1])||1);return v3.lerp(a,q,u)}}};
const DY_phy_hash=n=>abs(sin(n*12.9898)*43758.5453)%1;
const DY_phy_ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
PACKDYN['phy:1']={
 0:(t,b)=>{ // Three ways light meets an atom: the processes play in turn - photon in, atom jumps or drops, photon(s) out; a marker slides under the active one
  const P=2.4,k=Math.floor(t/P)%3,u=(t/P)%1,xs=[-4,0,4],x=xs[k],mv=DY_phy_ease(u/.15),mx=lerp(xs[(k+2)%3],x,mv),cyc=Math.floor(t/(P*3));
  b.L([[mx-1.5,-3.05,0],[mx+1.5,-3.05,0]],{c:COL.gold,w:3.4});
  b.C([x,k===0?-1.4:1.8,0],.34+.08*sin(t*4),{n:'z',c:COL.gold,w:1.6});
  if(k===0){ // absorption: the photon slides down the wavy path, turns in, is swallowed and the atom jumps to E2
   DY_phy_photon(b,[-5.4,1.5,0],-PI/2,(u/.3)*3.6,2.7,-.7);
   if(u>=.3&&u<.4){const v=(u-.3)/.1;b.D([-5.4+1.15*v,-1.2,0],.13,{f:COL.gold})}
   const up=u<.4?0:DY_phy_ease((u-.4)/.15),dn=u<.88?0:DY_phy_ease((u-.88)/.12),y=-1.4+3.2*(up-dn);
   if(u>.38)b.D([-4,y,0],.22,{f:DY_phy_mix(COL.teal,COL.red,up-dn)});
  }else if(k===1){ // spontaneous: the excited atom waits a while (different each cycle), drops and a photon leaves in a direction that changes from cycle to cycle
   const w=.15+.25*DY_phy_hash(cyc),an=[0,.35,-.35,.65][cyc%4],dn=DY_phy_ease((u-w)/.12),up=DY_phy_ease((u-.92)/.08),y=1.8-3.2*(dn-up);
   b.D([0,y,0],.22,{f:DY_phy_mix(COL.teal,COL.red,1-(dn-up))});
   DY_phy_photon(b,[.3,-.7,0],an,((u-w-.06)/.5)*3.5,2.6);
  }else{ // stimulated: the passing photon reaches the excited atom, which drops and emits a clone: two identical photons leave together
   DY_phy_photon(b,[1.6,2.7,0],0,(u/.35)*3.0,2.1,-.7);
   const dn=DY_phy_ease((u-.35)/.1),up=DY_phy_ease((u-.92)/.08),y=1.8-3.2*(dn-up);
   b.D([4,y,0],.22,{f:DY_phy_mix(COL.teal,COL.red,1-(dn-up))});
   const h2=((u-.43)/.45)*2.7;DY_phy_photon(b,[4.4,.2,0],0,h2,1.8);DY_phy_photon(b,[4.4,.55,0],0,h2,1.8);
  }
 },
 1:(t,b)=>{ // Population inversion: normal side - one atom hops up, light is swallowed, the atom falls back; inverted side - a pump stream keeps lifting atoms while a passing photon comes out doubled
  const T=4,u=(t/T)%1;
  const up=DY_phy_ease((u-.1)/.2),dn=DY_phy_ease((u-.7)/.15),y=-1.4+3.2*(up-dn);
  b.D([-4.6,y,0],.2,{f:DY_phy_mix(COL.teal,COL.red,up-dn)});
  DY_phy_photon(b,[-5.1,-.2,0],0,((u-.35)/.3)*2.2,1.3);
  DY_phy_photon(b,[-4.4,1.9,0],PI/4,((u-.74)/.22)*2.2,1.3);
  for(let j=0;j<3;j++){const pu=DY_phy_cyc(t,1.6,j/3);b.D([3.8+(j-1)*.5,-1.9+3.9*pu,.3],.13,{f:COL.gold})}
  DY_phy_photon(b,[1.3,.3,0],0,((u-.3)/.25)*3.3,2.4);
  {const pd=DY_phy_ease((u-.55)/.1),pr=DY_phy_ease((u-.93)/.07);b.D([3.1,1.8-3.2*(pd-pr),0],.2,{f:DY_phy_mix(COL.teal,COL.red,1-(pd-pr))})}
  {const h=((u-.58)/.3)*2.8;DY_phy_photon(b,[4.2,.1,0],0,h,1.9);DY_phy_photon(b,[4.2,.45,0],0,h,1.9)}
 },
 3:(t,b)=>{ // Optical fibre: photons enter inside the acceptance cone, bounce along the core by total internal reflection (a ring at each bounce) and shrink as the signal attenuates
  const pts=[[-6.7,0,0],[-5,0,0],[-3.9,.5,0],[-2.3,-.5,0],[-.7,.5,0],[.9,-.5,0],[2.5,.5,0],[4.1,-.5,0],[5,0,0]],path=DY_phy_poly(pts),L=path.len;
  for(let i=0;i<5;i++){const s=DY_phy_cyc(t,6,i/5)*L,p=path.at(s),k=s/L,col=DY_phy_mix(COL.gold,COL.gray,k*.55);
   b.L([path.at(Math.max(0,s-.9)),path.at(Math.max(0,s-.45)),p],{c:col,w:2.8-1.6*k});
   b.D(p,.18-.09*k,{f:col});
   for(let j=2;j<pts.length-1;j++){const d=s-path.cum[j];if(d>=0&&d<.35)b.C(pts[j],.1+.5*d/.35,{n:'z',c:COL.gold,w:2*(1-d/.35)})}
  }
 }
};
PACKDYN['phy:2']={
 0:(t,b)=>{ // Dielectric: the field flows from + to -, strong in the vacuum gap, weak inside the slab where the dipoles' own field (gold, backwards) opposes it; the dipoles breathe
  const rows=[-1.2,0,1.2];
  rows.forEach((y,r)=>{for(let j=0;j<3;j++){const u=(t*.7+j/3+r*.11)%1;b.D([-2.9+1.6*u,y,1.9],.13,{f:COL.ink})}});
  rows.forEach((y,r)=>{for(let j=0;j<2;j++){const u=(t*.35+j/2+r*.23)%1;b.D([-1.1+2.2*u,y,1.9],.075,{f:COL.ink});const w=(t*.35+j/2+.5+r*.23)%1;b.D([1.1-2.2*w,y,1.9],.075,{f:COL.gold})}});
  rows.forEach((y,r)=>{for(let j=0;j<2;j++){const u=(t*.45+j/2+r*.17)%1;b.D([1.3+1.6*u,y,1.9],.09,{f:COL.ink})}});
  const s=.45+.1*(.5+.5*sin(t*3));
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j+=2){b.D([-s,i*1.1,j*.9],.09,{f:COL.blue});b.D([s,i*1.1,j*.9],.09,{f:COL.red})}
 },
 1:(t,b)=>{ // Dia, para, ferro: the field B pulses; paramagnetic needles wobble and partly turn into line with it; the field threads thinly through the diamagnet and densely through the ferromagnet
  const B=.5+.5*sin(t*1.1-PI/2),bx=[-4,0,4];
  for(let j=0;j<4;j++){const u=(t*(.3+.5*B)+j/4)%1;b.D([-6.2,-1.8+3.6*u,2],.1+.07*B,{f:COL.gold})}
  bx.forEach((x,m)=>{const n=m===0?1:2,spd=[.3,.6,1][m];for(let c=0;c<n;c++){const X=x+(n===1?0:(c?.4:-.4)),nj=m===2?3:2;for(let j=0;j<nj;j++){const u=(t*spd+j/nj+c*.17)%1;b.D([X,-1.7+3.4*u,0],.08+.04*spd,{f:COL.gold})}}});
  for(let i=0;i<9;i++){ // paramagnetic: hide the static snapshot arrow, draw the live needle
   const ix=-.8+(i%3)*.8,iz=-.5+Math.floor(i/3)*.5,th=DY_phy_hash(i+5.3),s=DY_phy_ease(((B*.5+.4)-th)/.08+.5),a=(1-s)*PI+.14*(1-B*.7)*sin(t*6+i*2.1);
   b.P([[ix-.16,-.8,iz+.02],[ix+.16,-.8,iz+.02],[ix+.16,.6,iz+.02],[ix-.16,.6,iz+.02]],{f:DY_phy_mix(COL.paper,COL.gray,.13),a:1,nostroke:true});
   const dy=.32*cos(a),dx=.32*sin(a);
   b.A([ix-dx,-.1-dy,iz+.04],[ix+dx,-.1+dy,iz+.04],{c:s>.5?COL.teal:COL.red,w:2.6});
  }
  const k=Math.floor(t/1.5)%3;bx.forEach((x,i)=>{if(i===k)b.L([[x-1.3,-2.65,0],[x+1.3,-2.65,0]],{c:COL.gold,w:2.6+1.6*(1-(t%1.5)/1.5)})});
 },
 2:(t,b)=>{ // Maxwell: field lines grow out of the charge, magnetic loops circulate, a pulsing B drives a circulating E, current flows up the wire wrapped by circulating B; the pictures light up in turn
  const k=Math.floor(t/1.5)%4,gs=[[-4,-.5],[4,-.5],[-4,-4.4],[4,-4.4]];
  b.L([[gs[k][0]-1.3,gs[k][1],0],[gs[k][0]+1.3,gs[k][1],0]],{c:COL.gold,w:2.4+2*(1-(t%1.5)/1.5)});
  for(let s=0;s<6;s++){const a=s*PI/3;for(let j=0;j<2;j++){const u=(t*.6+j/2)%1,r=.3+1.6*u;b.D([-4+cos(a)*r,1.8+sin(a)*r,0],.1-.04*u,{f:COL.ink})}}
  for(let s=1;s<=3;s++){const rx=.9+s*.4,ry=.35+s*.35;for(let j=0;j<2;j++){const a=t*(1.7-s*.2)+j*PI+s;b.D([4+cos(a)*rx,1.8+sin(a)*ry,0],.1,{f:COL.teal})}}
  const Bf=.5+.5*sin(t*1.2);
  for(let j=0;j<4;j++){const u=(t*.8+j/4)%1;b.D([-4,-3+1.7*u,.6],.07+.06*Bf,{f:COL.teal})}
  for(let j=0;j<3;j++){const a=-1.6*sin(t*1.2)+j*2*PI/3;b.D([-4+cos(a)*1.35,-2.1+sin(a)*1.35,0],.11,{f:COL.red})}
  for(let j=0;j<5;j++){const u=(t*.8+j/5)%1;b.D([4,-3.8+3.2*u,0],.11,{f:COL.ink})}
  [.7,1.2].forEach((r,s)=>{for(let j=0;j<3;j++){const a=-t*(1.7-s*.3)+j*2*PI/3;b.D([4+cos(a)*r,-2.1,sin(a)*r],.1,{f:COL.teal})}});
 }
};
PACKDYN['phy:3']={
 0:(t,b)=>{ // De Broglie: a one-wavelength packet (gold) rides round the n = 5 orbit; another travels along the free electron's wave
  const a0=t*1.2,n=14,pts=[];for(let i=0;i<=n;i++){const a=a0-.63+1.26*i/n,r=2.2+.35*sin(5*a);pts.push([cos(a)*r,.02,sin(a)*r])}
  b.L(pts,{c:COL.gold,w:3.6});b.D([cos(a0)*2.2,.1,sin(a0)*2.2],.14,{f:COL.gold});
  const x0=-5.5+3.2*DY_phy_cyc(t,5.3),xs=Math.max(-5.5,x0-.8),xe=Math.min(-2.3,x0+.8),m=20,w=[];
  for(let i=0;i<=m;i++){const x=xs+(xe-xs)*i/m;w.push([x,sin(7*x)*.5+.02,-4.4])}
  if(xe>xs)b.L(w,{c:COL.gold,w:3.6});b.D([Math.max(-5.5,Math.min(-2.3,x0)),sin(7*x0)*.5+.1,-4.4],.13,{f:COL.ink});
 },
 1:(t,b)=>{ // Uncertainty: the envelopes breathe - as a packet spreads in space its momentum peak narrows and vice versa; top and bottom take turns
  const top=Math.floor(t/3)%2===0,pu=.5+.5*sin(t*1.4),g=top?1:.35,gg=top?.35:1;
  const sx=.5+.18*pu,sp=.8/sx,sx2=6+2.5*pu,sp2=.3/sx2;
  b.F(x=>[x,2.6+1.2*exp(-x*x/sx),0],-3.2,3.2,{c:DY_phy_mix(COL.gray,COL.gold,g),w:2.4,seg:60});b.F(x=>[x,2.6-1.2*exp(-x*x/sx),0],-3.2,3.2,{c:DY_phy_mix(COL.gray,COL.gold,g),w:2.4,seg:60});
  b.F(x=>[x,.9+1.2*exp(-x*x/(2*sp)),0],-3.8,3.8,{c:DY_phy_mix(COL.gray,COL.gold,g),w:2.4,seg:80});
  b.F(x=>[x,-1+1.2*exp(-x*x/sx2),0],-3.9,3.9,{c:DY_phy_mix(COL.gray,COL.gold,gg),w:2.4,seg:60});b.F(x=>[x,-1-1.2*exp(-x*x/sx2),0],-3.9,3.9,{c:DY_phy_mix(COL.gray,COL.gold,gg),w:2.4,seg:60});
  b.F(x=>[x,-2.8+1.2*exp(-x*x/(2*sp2)),0],-1.6,1.6,{c:DY_phy_mix(COL.gray,COL.gold,gg),w:2.4,seg:80});
 },
 2:(t,b)=>{ // Particle in a box: the levels light up in turn; on each level the standing wave glows, its probability cloud fills and a particle bounces between the walls, faster at higher n
  const k=Math.floor(t/2)%3,n=k+1,E=-3.2+n*n*.42,c=[COL.teal,COL.gold,COL.red][k],gl=DY_phy_mix(c,COL.gold,.6);
  const pts=[[-3.15,E,0]];for(let i=0;i<=60;i++){const x=-3.15+6.3*i/60;pts.push([x,E+.55*sin(n*PI*(x+3.15)/6.3),0])}pts.push([3.15,E,0]);
  b.P(pts,{f:c,a:.22,c:gl,w:4});
  b.L([[-3.15,E,0],[3.15,E,0]],{c:DY_phy_mix(COL.gray,COL.gold,.8),w:2,d:[4,4]});
  b.D([3.15*sin(t*1.2*n),E,0],.16,{f:COL.gold});b.D([3.75,E,0],.1,{f:COL.gold});
 }
};
/* a soft dot (flat disc in the xy plane) that can fade; perimeter of an axis-aligned rectangle as a function of fraction 0..1 */
const DY_phy_fdot=(b,p,r,c,a)=>{if(a<=.01)return;b.C(p,r,{n:'z',f:c,a:Math.min(1,a),nostroke:true})};
const DY_phy_rect=(x0,x1,y0,y1,z)=>{const w=x1-x0,h=y1-y0,P=2*(w+h);return f=>{let s=(((f%1)+1)%1)*P;if(s<w)return[x0+s,y0,z];s-=w;if(s<h)return[x1,y0+s,z];s-=h;if(s<w)return[x1-s,y1,z];s-=w;return[x0,y1-s,z]}};
PACKDYN['phy:4']={
 0:(t,b)=>{ // Metal, semiconductor, insulator: metal electrons stream freely; in the semiconductor heat lifts an electron over the small gap (leaving a hole) and it falls back; in the insulator an electron tries and fails; the tags light up in turn
  const T=3.2,u=(t/T)%1,k=Math.floor(t/1.5)%3,bx=[-4.2,0,4.2];
  b.L([[bx[k]-1.2,-3.35,0],[bx[k]+1.2,-3.35,0]],{c:COL.gold,w:2.6+1.6*(1-(t%1.5)/1.5)});
  for(let i=0;i<8;i++)b.D([-5.3+((i*.45+t*.5)%1.9),-1.2,.3-(i%2)*.5],.1,{f:COL.teal});
  const xe=-.3,up=DY_phy_ease(u/.25),dn=DY_phy_ease((u-.5)/.2),y=-1.55+1.55*(up-dn);
  b.D([xe+.35*(up-dn),y,.1],.11,{f:COL.teal});
  if(u>.25)DY_phy_fdot(b,[xe,-1.75,.1],.12,COL.red,1-dn);
  const tr=sin(PI*Math.max(0,Math.min(1,(u-.3)/.4)));
  b.D([4.2+.2*sin(t),-1.55+.5*tr,.1],.11,{f:COL.teal});
 },
 1:(t,b)=>{ // Doping: donor electrons hop into the CB and drift along it (n-type); VB electrons hop up to the acceptor level, leaving holes that drift along the VB (p-type); the Fermi levels pulse
  const pu=.5+.5*sin(t*2.2);
  b.L([[-5.6,1.35,0],[-1.6,1.35,0]],{c:COL.red,w:2+2.4*pu,d:[6,4]});b.L([[1.6,-1.35,0],[5.6,-1.35,0]],{c:COL.red,w:2+2.4*(1-pu),d:[6,4]});
  for(let j=0;j<4;j++){const u=(t/1.6+j/4)%1,fa=Math.min(1,(1-u)/.2),xd=-5.2+j*.9,up=DY_phy_ease(u/.3);
   DY_phy_fdot(b,[xd+(u>.3?Math.min(1.1,(u-.3)/.7*1.3):0),1.55+.27*up,.1],.12,COL.teal,fa);
   const v=(t/1.6+j/4+.5)%1,fb=Math.min(1,(1-v)/.2),xa=2.0+j*.9,vu=DY_phy_ease(v/.3);
   DY_phy_fdot(b,[xa,-1.82+.27*vu,.1],.12,COL.teal,fb);
   if(v>.3)DY_phy_fdot(b,[xa-Math.min(1.1,(v-.3)/.7*1.3),-1.82,.1],.12,COL.red,fb);
  }
 },
 4:(t,b)=>{ // Solar cell: photons stream down and each frees an electron-hole pair at the junction; the electron is swept into the n layer, round the external circuit (through the load) and back to recombine with the hole in the p layer
  const T=7;
  [-1.4,0,1.4].forEach((x,j)=>{const tau=(t/T+j/3)%1*T;
   DY_phy_photon(b,[x,4.6,.6],-PI/2,tau/1.2*4.2,3.3);
   if(tau<1.2||tau>6.6)return;
   const a=Math.min(1,(6.6-tau)/.3),sw=DY_phy_ease((tau-1.2)/.3),d0=2.4-x,path=DY_phy_poly([[-2.4,1.2,0],[-4.2,1.2,0],[-4.2,-2.4,0],[4.2,-2.4,0],[4.2,-1.3,0],[3.4,-.3,0],[x+.5,-.3,0]]),s=d0+path.len*Math.max(0,(tau-1.5)/4.8);
   // electron: up into the n layer, then left to the contact, round the wire, back through the p layer
   const e=s<d0?[x-s,1.2,0]:path.at(s-d0);
   DY_phy_fdot(b,[lerp(x,e[0],sw),lerp(.9,e[1],sw),0],.13,COL.teal,a);
   DY_phy_fdot(b,[x+.5,lerp(.5,-.3,sw),0],.13,COL.red,a);
   const dl=abs(s-(2.4-x+3.6));if(dl<.6)b.C([-4.2,-.6,0],.5+.3*(1-dl/.6),{n:'z',c:COL.gold,w:3*(1-dl/.6)});
  });
 },
 5:(t,b)=>{ // Nanomaterials: the quantum dot breathes - smaller means a wider gap and a bluer colour - and emits light rings; electrons run along the nanowire; surface atoms are traced round the bulk cube
  const k=.5+.5*sin(t*1.3),c=DY_phy_mix(COL.red,COL.blue,k);
  for(let j=0;j<2;j++){const f=(t*.6+j*.5)%1;b.C([0,0,0],.7+1.0*f,{c:DY_phy_mix(c,COL.paper,f*.7),w:2.6*(1-f)})}
  b.D([0,0,0],.75-.25*k,{f:c});
  for(let j=0;j<5;j++)b.D([4,-2.2+4.4*((t*.5+j/5)%1),.2],.11,{f:COL.teal});
  const per=DY_phy_rect(-5.2,-2.8,-1.2,1.2,1.22);for(let j=0;j<8;j++)b.D(per(t*.25+j/8),.1,{f:COL.gold});
 }
};
PACKDYN['phy:5']={
 0:(t,b)=>{ // Optics bench: the travelling microscope's measuring line sweeps across the rings and each ring flares as it is crossed; the spectrometer's telescope turns and an order lights when it points at it
  const x=-3.5+sin(t*.7)*1.05,ax=abs(x+3.5);
  b.L([[x,.72,0],[x,-1.35,0]],{c:COL.gold,w:1.6,d:[4,4]});b.D([x,-1.33,0],.1,{f:COL.gold});
  for(let n=1;n<=9;n++){const r=.33*sqrt(n),g=DY_phy_bump(ax-r,.09);b.C([-3.5,-1.36,0],r,{c:DY_phy_mix(n%2?COL.teal:COL.red,COL.gold,g),w:1.2+2.4*g})}
  const a=.45+.38*sin(t*.6),e=[2.5+2.7*cos(a),-1.12,2.7*sin(a)];
  b.L([[2.5,-1.12,0],e],{c:COL.gold,w:2.4});b.D(e,.16,{f:COL.gray});
  [.12,.45,.78].forEach(o=>{const g=DY_phy_bump(a-o,.08),p=[2.5+2.2*cos(o),-1.1,2.2*sin(o)];b.D(p,.1+.12*g,{f:DY_phy_mix(COL.red,COL.gold,g)});if(g>.05)b.L([[2.5,-1.1,0],p],{c:DY_phy_mix(COL.red,COL.gold,g),w:1.6})});
 },
 1:(t,b)=>{ // Planck: the data points flash one by one (one frequency at a time); two markers far apart slide along the best-fit line and the rise-over-run triangle between them breathes
  const pts=[[-2.6,-1.55],[-1.2,-.7],[.4,.25],[1.9,1.05],[2.7,1.5]],k=Math.floor(t/.8)%5;
  pts.forEach((p,i)=>{const g=i===k?1-(t%.8)/.8:0;b.D([p[0],p[1]+sin(p[0]*7)*.12,0],.1+.1*g,{f:DY_phy_mix(COL.teal,COL.gold,g)})});
  const sp=.5+.5*sin(t*.9),s1=.08+.2*sp,s2=.92-.2*sp,P=s=>[-3.2+6.3*s,-1.8+3.6*s,0],A=P(s1),Bp=P(s2),C=[Bp[0],A[1],0];
  b.L([A,C,Bp],{c:COL.gold,w:2,d:[5,4]});b.D(A,.14,{f:COL.gold});b.D(Bp,.14,{f:COL.gold});
 },
 2:(t,b)=>{ // Diode: the voltage is swept and a dot rides the I-V curve, flaring at the knee; Hall: V_H bars grow one after another as B steps up and a dot rides the line
  const x=-5.2+4.1*DY_phy_cyc(t,5),y=-2.4+Math.max(.02,(exp((x+5.2)*1.1)-1)*.04);
  b.L([[x,-2.4,0],[x,y,0]],{c:COL.gold,w:1.2,d:[3,3]});b.D([x,y,0],.14,{f:COL.gold});
  const kn=DY_phy_bump(x+2.7,.3);if(kn>.05)b.C([-2.9,-1.94,0],.45+.3*(1-kn),{n:'z',c:COL.red,w:3*kn});
  const w=(t%4)/4;
  for(let j=1;j<=4;j++){const X=.6+j*.84,h=(X-.6)*4/4.2,g=DY_phy_ease((w*4-j*.6)/.9);if(g<=0)continue;b.L([[X,-2.4,0],[X,-2.4+h*g,0]],{c:COL.teal,w:5});b.D([X,-2.4+h*g,0],.12,{f:COL.teal})}
  b.D([.6+4.2*DY_phy_cyc(t,2.5),-2.4+4*DY_phy_cyc(t,2.5),0],.13,{f:COL.gold});
 },
 3:(t,b)=>{ // Band gap: the data points flash in turn; two markers far apart slide along the best-fit line and the slope triangle between them breathes (ln ρ falls as the sample warms)
  const pts=[[-2.8,1.55],[-1.4,.75],[0,-.05],[1.5,-.9],[2.7,-1.5]],k=Math.floor(t/.8)%5;
  pts.forEach((p,i)=>{const g=i===k?1-(t%.8)/.8:0;b.D([p[0],p[1]+sin(p[0]*5)*.1,0],.1+.1*g,{f:DY_phy_mix(COL.teal,COL.gold,g)})});
  const sp=.5+.5*sin(t*.9),s1=.08+.2*sp,s2=.92-.2*sp,P=s=>[-3.2+6.3*s,1.9-3.6*s,0],A=P(s1),Bp=P(s2),C=[Bp[0],A[1],0];
  b.L([A,C,Bp],{c:COL.gold,w:2,d:[5,4]});b.D(A,.14,{f:COL.gold});b.D(Bp,.14,{f:COL.gold});
 }
};
PACKDYN['eic:0']={
 0:(t,b)=>{ // Preamble temple: the five pillars light in turn, then the four base steps, then the roof; gold motes rise up the pillars - the authority comes from the people
  const P=.7,k=Math.floor(t/P)%10,g=exp(-((t%P)/P)*3);
  for(let i=0;i<5;i++){const x=-3.6+i*1.8;if(k===i)b.X([x,-.1,0],[.74,3.44,.74],{f:COL.gold,a:.45*g,c:COL.gold,w:2.4});const u=(t*.35+i*.2)%1;b.D([x,-1.7+3.2*u,.42],.09,{f:COL.gold})}
  for(let i=0;i<4;i++){if(k===5+i)b.X([0,-2.6+i*.28,0],[9.64-i*.5,.3,3.64-i*.2],{f:COL.gold,a:.45*g,c:COL.gold,w:2.4})}
  if(k===9)b.P([[-5.2,1.6,0],[0,3.4,0],[5.2,1.6,0]],{f:COL.gold,a:.35*g,c:COL.gold,w:2.6});
 },
 1:(t,b)=>{ // Timeline: a dot runs along the axis and each milestone lights up as it passes, staying lit until the run fades and restarts
  const u=DY_phy_cyc(t,6),x=-5.6+11.4*u,fa=u<.9?1:(1-u)/.1,ms=[[-5,1.4],[-.8,2.6],[2.4,3.6],[5,2.2]],nx=ms.find(m=>m[0]>x);
  if(nx)b.C([nx[0],-1.6+nx[1]+.3,0],.14+.08*sin(t*5),{n:'z',c:COL.gold,w:1.8});
  b.D([x,-1.6,0],.16,{f:COL.red});b.L([[-5.6,-1.6,0],[x,-1.6,0]],{c:COL.gold,w:4});
  ms.forEach(m=>{if(x<m[0])return;const lit=Math.min(1,(x-m[0])/.5);b.X([m[0],-1.6+m[1]/2,0],[.64,m[1]+.04,.64],{f:COL.gold,a:(.35+.15*sin(t*4))*lit*fa,c:COL.gold,w:2*fa});if(lit<1)b.C([m[0],-1.6+m[1]+.3,0],.15+.4*lit,{n:'z',c:COL.gold,w:2.4*(1-lit)})});
 },
 2:(t,b)=>{ // Salient features: a spoke turns round the ring from feature to feature; each box lights up as the spoke reaches it
  const n=8,ps=ringPts(n,3.1),f=DY_phy_cyc(t,5.6)*n,k=Math.floor(f)%n,g=1-(f%1),q=v3.lerp(ps[(k+n-1)%n],ps[k],Math.min(1,(f%1)*2.2));
  b.L([[0,0,0],q],{c:COL.gold,w:2,d:[5,4]});b.D(q,.16,{f:COL.gold});
  b.X(ps[k],[1.56,.86,.86],{f:COL.gold,a:.4*g,c:COL.gold,w:2.4});
 }
};
PACKDYN['eic:1']={
 0:(t,b)=>{ // Fundamental Rights: the six groups light in turn; from each a plea travels to the centre (Art. 32, the right to go straight to the Supreme Court), which glows when it arrives
  const P=1.1,k=Math.floor(t/P)%6,u=(t%P)/P,an=PI/2-k/6*2*PI,x=cos(an)*3.4,z=sin(an)*3.4;
  b.X([x,0,z],[2.26,.76,1.26],{f:COL.gold,a:.35*(1-u*.5),c:COL.gold,w:2.4});
  const v=DY_phy_ease(u/.5);b.D([lerp(x*.7,x*.1,v),lerp(0,.55,v),lerp(z*.7,z*.1,v)],.13,{f:COL.gold});
  const g=u<.5?0:exp(-(u-.5)*2.5);if(g>.03)b.Y([0,-.3,0],.96,.86,{f:COL.gold,a:.4*g,c:COL.gold});
 },
 1:(t,b)=>{ // Fundamental Duties: eleven pillars stand up one by one around the ring while a runner carries on round; the eleventh (86th Amendment) flashes red
  const P=.6,n=11,k=Math.floor(t/P)%n,u=(t%P)/P,a0=PI/2,a=a0-k/n*2*PI,x=cos(a)*3.2,z=sin(a)*3.2,c=k===10?COL.red:COL.gold,h=.3+.9*sin(PI*u);
  b.Y([x,-.3,z],.34,h,{f:c,a:.45,c});
  if(k===10)b.C([x,.75,z],.3+.9*u,{n:'y',c:COL.red,w:3*(1-u)});
  const aa=a0-(k+u)/n*2*PI;b.D([cos(aa)*3.2,.85,sin(aa)*3.2],.14,{f:COL.red});
 }
};
PACKDYN['eic:2']={
 0:(t,b)=>{ // Balance: weights drop alternately onto the two pans, so the beam (gold) tips towards the heavier side and rocks back; whenever it passes level the pivot glows - harmony
  const per=2*PI/1.2,d=.32*sin(t*1.2),lv=exp(-pow(d/.05,2)),ph=t%per;
  b.L([[-4.2,1.7-d,0],[4.2,1.7+d,0]],{c:COL.gold,w:3.4});
  [[-4.2,ph],[4.2,(ph-per/2+per)%per]].forEach(([x,p])=>{if(p>per/2)return;const u=p/.6,y=u<1?3.1-2.2*DY_phy_ease(u):.98-(x<0?d:-d);b.X([x,y,0],[.5,.4,.5],{f:COL.gold,a:.9,c:COL.gold,w:1.2})});
  b.C([0,1.6,0],.5+.3*(1-lv),{n:'z',c:COL.gold,w:3.4*lv});
 },
 1:(t,b)=>{ // Three families: principles stream down from Part IV into every family box; the families light up in turn
  const k=Math.floor(t/1.6)%3,bx=[-4.6,0,4.6];
  bx.forEach((x,i)=>{if(i===k)b.X([x,0,0],[3.46,4.66,1.46],{f:COL.gold,a:.25*(1-(t%1.6)/1.6),c:COL.gold,w:2.2});
   [-.9,0,.9].forEach((dx,c)=>{for(let j=0;j<3;j++){const u=(t*.45+j/3+c*.13+i*.07)%1;b.D([x+dx,2.7-4.9*u,.78],.09,{f:COL.gold})}})});
 }
};
PACKDYN['eic:3']={
 0:(t,b)=>{ // Who runs a state: authority flows from the Governor down to the Council of Ministers and the Legislature; the CM answers to the Assembly (red dot on the arrow); the boxes light in turn
  const k=Math.floor(t/1.2)%3,bb=[[0,3,2.86],[-3,.6,3.46],[3,.6,3.46]],g=1-(t%1.2)/1.2;
  b.X([bb[k][0],bb[k][1],0],[bb[k][2],.96,.86],{f:COL.gold,a:.35*g,c:COL.gold,w:2.2});
  [[-3,1.1],[3,1.1]].forEach(q=>{for(let i=0;i<3;i++){const u=(t*.6+i/3)%1;b.D([lerp(0,q[0],u),lerp(2.5,q[1],u),0],.1,{f:COL.gold})}});
  const v=DY_phy_cyc(t,2.2);b.D([-1.3+2.6*v,.6,0],.14,{f:COL.red});b.C([1.3,.6,0],.15+.3*v,{n:'z',c:COL.red,w:2*(1-v)});
 },
 2:(t,b)=>{ // How a bill moves: the bill sits in the Assembly through its readings, goes to the Council, then to the Governor, who assents; a money bill only starts in the Assembly; the Council's recommendation goes back
  const u=(t%6)/6,X=[-4.4,0,4.4];
  let p=null,gl=[0,0,0],f=-1;
  if(u<.25){p=[-4.4,1.4,0];gl[0]=1;f=u/.25}
  else if(u<.37){const v=DY_phy_ease((u-.25)/.12);p=[lerp(-3.3,-1.1,v),1.4,0]}
  else if(u<.62){p=[0,1.4,0];gl[1]=1;f=(u-.37)/.25}
  else if(u<.73){const v=DY_phy_ease((u-.62)/.11);p=[lerp(1.1,3.3,v),1.4,0]}
  else{p=[4.4,1.4,0];gl[2]=1}
  if(u<.92)b.D(p,.17,{f:COL.gold});
  if(f>=0){const q=(f*3)%1;b.C(p,.25+.45*q,{n:'z',c:COL.gold,w:2.6*(1-q)})}
  X.forEach((x,i)=>{if(gl[i])b.X([x,1.4,0],[2.06,.86,.76],{f:COL.gold,a:.3,c:COL.gold,w:2.2})});
  if(u>.73&&u<.92){const q=(u-.73)/.19;b.C([4.4,1.4,0],.4+.9*q,{n:'z',c:COL.red,w:3*(1-q)})}
  const m=DY_phy_cyc(t,3);b.D([-4.4,.6-2*m,0],.13,{f:COL.red});
  const r=DY_phy_cyc(t,3,.5);b.D([lerp(-3.4,-1,r),-2.6,0],.1,{f:COL.gold});
 }
};
PACKDYN['eic:4']={
 0:(t,b)=>{ // Three routes: a climber rides the "harder" arrow and each lane glows as it passes its level; a runner crosses every lane, slowest on the hardest
  const v=DY_phy_cyc(t,4.5),cy=lerp(-2.6,3.4,v),cz=lerp(1,-1.8,v);
  b.D([-5,cy,cz],.15,{f:COL.red});
  for(let i=0;i<3;i++){const y=-2.4+i*2.1,z=-i*.9,h=.45+(i+1)*.2,g=DY_phy_bump(cy-(y+.3),.5);if(g>.03)b.X([0,y,z],[8.06,h+.04,1.66],{f:COL.gold,a:.35*g,c:COL.gold,w:2.2});
   const u=DY_phy_cyc(t,3*(i+1));b.D([-3.9+7.8*u,y+h/2-.2,z+.85],.12,{f:COL.gold})}
 },
 1:(t,b)=>{ // Six amendments: year by year the bars fill up from the ground as the timeline dot reaches them; after a pause the chart resets
  const u=(t%8)/8,am=[[3,COL.red],[2.4,COL.gold],[2,COL.teal],[1.6,COL.blue],[2.6,COL.green],[1.8,COL.pink]];
  b.D([-4.8+2*Math.min(6,u*8),-2.4,0],.15,{f:COL.red});
  am.forEach((a,i)=>{const s=u*8-i+.15,g=DY_phy_ease(s);if(g<=0)return;const x=-4.8+i*2;b.X([x,-2.4+a[0]*g/2,0],[.84,a[0]*g+.02,.84],{f:a[1],a:.75,c:a[1],w:1.4});if(s<1.3)b.C([x,-2.4+a[0]*g+.3,0],.2+.4*Math.min(1,s),{n:'z',c:a[1],w:2.4*(1-Math.min(1,s))})});
 }
};


  return PACKDYN;
}
