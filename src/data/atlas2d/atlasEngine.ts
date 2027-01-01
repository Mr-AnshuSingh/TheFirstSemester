// @ts-nocheck
export interface AtlasEntry {
  st: string;
  m: 'loop' | 'once' | 'still';
  cap: string;
  fm: string;
  f: (K: any, t: number) => void;
  d: number;
}

let _EXPORT_HAND: any;
let _EXPORT_MOT: any;
let _EXPORT_STYLES: Record<string, any> = {};
let E_FN: (st: string, m: 'loop' | 'once' | 'still', cap: string, fm: string, f: (K: any, t: number) => void, d?: number) => AtlasEntry;
let KIT_FN: (ctx: CanvasRenderingContext2D, stKey: string, seed: number) => any;
let DR_FN: (K: any, t: number, cfg: any) => void;

/* ================= HAND-DRAWN INK ENGINE (from scratch) =================
   Rough strokes, ink washes, paper grain, travelling dashes and pulses.
   Everything is deterministic per topic seed, so each figure is stable. */
(function(){
const INK='#2b2a28',DIM='#6b665b',RED='#c2452a',TEAL='#2a7f78',GOLD='#b8860b',PAPER='#f8f2e3';
const SER='Georgia,"Times New Roman",serif';
const TAU=Math.PI*2;

function rng(seed){let s=(seed>>>0)||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}

/* ---------- paper ---------- */
function paper(ctx,w,h,seed){
  const g=ctx.createLinearGradient(0,0,w*.35,h);
  g.addColorStop(0,'#fcf8ee');g.addColorStop(.55,'#f8f2e3');g.addColorStop(1,'#f1e8d2');
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  const r=rng(seed||7);
  ctx.save();
  for(let i=0;i<w*h/900;i++){
    ctx.fillStyle='rgba(120,104,78,'+(0.03+r()*0.05)+')';
    ctx.beginPath();ctx.arc(r()*w,r()*h,0.6+r()*1.1,0,TAU);ctx.fill();
  }
  ctx.strokeStyle='rgba(120,104,78,.022)';ctx.lineWidth=1;
  for(let x=24;x<w;x+=36){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
  for(let y=24;y<h;y+=36){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
  ctx.restore();
  const v=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.72);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(90,72,44,.10)');
  ctx.fillStyle=v;ctx.fillRect(0,0,w,h);
}

/* ---------- rough primitives ---------- */
function roughLine(ctx,x1,y1,x2,y2,o){
  o=o||{};const r=rng(o.seed||3),c=o.c||INK,w=o.w||2,amp=o.amp==null?1.6:o.amp;
  const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
  const passes=o.passes||2;
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  for(let p=0;p<passes;p++){
    const o1=(r()-.5)*amp*2,o2=(r()-.5)*amp*2,o3=(r()-.5)*amp*2;
    ctx.strokeStyle=c;ctx.globalAlpha=(o.a==null?1:o.a)*(p?0.5:1);ctx.lineWidth=w*(p?0.7:1);
    ctx.beginPath();ctx.moveTo(x1+nx*o1,y1+ny*o1);
    ctx.quadraticCurveTo((x1+x2)/2+nx*o2,(y1+y2)/2+ny*o2,x2+nx*o3,y2+ny*o3);
    ctx.stroke();
  }
  ctx.restore();
}
function roughRect(ctx,x,y,w,h,o){
  o=o||{};const r=rng(o.seed||11),j=o.j==null?2:o.j;
  if(o.f){
    ctx.save();ctx.globalAlpha=o.fa==null?0.9:o.fa;ctx.fillStyle=o.f;
    ctx.beginPath();
    const pts=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
    ctx.moveTo(pts[0][0]+(r()-.5)*j,pts[0][1]+(r()-.5)*j);
    for(let i=1;i<=4;i++){const p=pts[i%4];ctx.lineTo(p[0]+(r()-.5)*j,p[1]+(r()-.5)*j)}
    ctx.closePath();ctx.fill();ctx.restore();
  }
  roughLine(ctx,x,y,x+w,y,o);roughLine(ctx,x+w,y,x+w,y+h,o);
  roughLine(ctx,x+w,y+h,x,y+h,o);roughLine(ctx,y+h,x,y,o);
  if(o.dbl){
    ctx.save();ctx.globalAlpha=.32;
    roughLine(ctx,x+4,y+4,x+w-4,y+4,{...o,w:(o.w||2)*.55});
    roughLine(ctx,x+4,y+h-4,x+w-4,y+h-4,{...o,w:(o.w||2)*.55});
    ctx.restore();
  }
}
function roughCircle(ctx,cx,cy,rad,o){
  o=o||{};const r=rng(o.seed||5),amp=o.amp==null?2:o.amp;
  if(o.f){ctx.save();ctx.globalAlpha=o.fa==null?.85:o.fa;ctx.fillStyle=o.f;ctx.beginPath();ctx.arc(cx,cy,rad,0,TAU);ctx.fill();ctx.restore()}
  ctx.save();ctx.lineCap='round';
  const passes=o.passes||2;
  for(let p=0;p<passes;p++){
    ctx.strokeStyle=o.c||INK;ctx.globalAlpha=(o.a==null?1:o.a)*(p?.45:1);ctx.lineWidth=(o.w||2)*(p?.7:1);
    ctx.beginPath();
    const steps=28;
    for(let i=0;i<=steps;i++){
      const a=i/steps*TAU,rr=rad+(r()-.5)*amp*2;
      const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.stroke();
  }
  ctx.restore();
}
function roughPath(ctx,pts,o){
  o=o||{};ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=o.c||INK;ctx.lineWidth=o.w||2;ctx.globalAlpha=o.a==null?1:o.a;
  if(o.d)ctx.setLineDash(o.d);
  ctx.beginPath();
  pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
  ctx.stroke();ctx.setLineDash([]);ctx.restore();
}
function arrow(ctx,x1,y1,x2,y2,o){
  o=o||{};const c=o.c||INK,w=o.w||2.2,h=o.h||11;
  roughLine(ctx,x1,y1,x2,y2,{c,w,seed:o.seed||9});
  const a=Math.atan2(y2-y1,x2-x1);
  ctx.save();ctx.fillStyle=c;
  ctx.beginPath();
  ctx.moveTo(x2,y2);
  ctx.lineTo(x2-Math.cos(a-.42)*h,y2-Math.sin(a-.42)*h);
  ctx.lineTo(x2-Math.cos(a+.42)*h,y2-Math.sin(a+.42)*h);
  ctx.closePath();ctx.fill();ctx.restore();
}
function dot(ctx,x,y,rad,c,o){
  o=o||{};ctx.save();
  if(o.glow){ctx.shadowColor=c;ctx.shadowBlur=o.glow}
  ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,rad,0,TAU);ctx.fill();
  ctx.restore();
}
function dashFlow(ctx,pts,o){
  o=o||{};ctx.save();
  ctx.strokeStyle=o.c||TEAL;ctx.lineWidth=o.w||2.4;ctx.lineCap='round';
  ctx.setLineDash(o.d||[7,9]);ctx.lineDashOffset=-(o.t||0)*(o.speed||46);
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  ctx.setLineDash([]);ctx.restore();
}
function hatch(ctx,x,y,w,h,c,step){
  ctx.save();ctx.strokeStyle=c||'rgba(43,42,40,.35)';ctx.lineWidth=1.1;
  for(let i=-h;i<w;i+=step||8){ctx.beginPath();ctx.moveTo(x+i,y+h);ctx.lineTo(x+i+h,y);ctx.stroke()}
  ctx.restore();
}
function text(ctx,s,x,y,o){
  o=o||{};ctx.save();
  let sz=o.sz||14;
  ctx.font=(o.it?'italic ':'')+(o.b?'700 ':'400 ')+sz+'px '+(o.ser===false?'system-ui':SER);
  ctx.fillStyle=o.c||INK;ctx.textAlign=o.a||'center';ctx.textBaseline=o.bl||'middle';
  if(o.max){while(ctx.measureText(String(s)).width>o.max&&sz>8){sz-=.5;ctx.font=(o.it?'italic ':'')+(o.b?'700 ':'400 ')+sz+'px '+SER}}
  ctx.fillText(String(s),x,y);
  ctx.restore();
}
function caps(ctx,s,x,y,o){
  o=o||{};ctx.save();
  ctx.font='700 '+(o.sz||10)+'px '+SER;
  ctx.fillStyle=o.c||DIM;ctx.textAlign=o.a||'center';ctx.textBaseline='middle';
  ctx.letterSpacing=(o.ls==null?2.2:o.ls)+'px';
  ctx.fillText(String(s).toUpperCase(),x,y);
  ctx.restore();
}
function wrap(ctx,s,x,y,maxW,maxLines,sz,o){
  o=o||{};const words=String(s).split(/\s+/);let line='',ln=0;
  ctx.save();ctx.font=(o.b?'700 ':'400 ')+sz+'px '+SER;ctx.fillStyle=o.c||INK;
  ctx.textAlign=o.a||'center';ctx.textBaseline='middle';
  for(const w of words){
    const t=line?line+' '+w:w;
    if(ctx.measureText(t).width>maxW&&line){ctx.fillText(line,x,y+ln*(sz*1.3));ln++;line=w;if(ln>=maxLines)break}
    else line=t;
  }
  if(ln<maxLines&&line)ctx.fillText(line+(ln===maxLines-1&&words.length>3?'…':''),x,y+ln*(sz*1.3));
  ctx.restore();
}
function chip(ctx,s,x,y,o){
  o=o||{};const pad=o.pad||9,sz=o.sz||11;
  ctx.save();ctx.font='700 '+sz+'px '+SER;
  const w=Math.min(o.max||9999,ctx.measureText(s).width+pad*2),h=sz+pad*1.25;
  roughRect(ctx,x-w/2,y-h/2,w,h,{seed:o.seed||4,w:1.3,c:o.c||'rgba(43,42,40,.5)',f:o.f||'rgba(253,250,240,.9)'});
  ctx.fillStyle=o.tc||INK;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(s,x,y);
  ctx.restore();
  return w;
}
function tick(ctx,x,y,c){
  ctx.save();ctx.strokeStyle=c||TEAL;ctx.lineWidth=2.6;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x-1,y+5);ctx.lineTo(x+7,y-6);ctx.stroke();ctx.restore();
}
function shadowRect(ctx,x,y,w,h){
  ctx.save();ctx.globalAlpha=.15;ctx.fillStyle='#3a2f1d';
  ctx.fillRect(x+4,y+5,w,h);ctx.restore();
}
function fit(ctx,s,maxW,sz,b){
  let f=sz,t=String(s);
  ctx.font=(b?'700 ':'400 ')+f+'px '+SER;
  while(ctx.measureText(t).width>maxW&&f>8){f-=.5;ctx.font=(b?'700 ':'400 ')+f+'px '+SER}
  return f;
}
function leader(ctx,x1,y1,x2,y2,c){
  ctx.save();ctx.strokeStyle=c||DIM;ctx.lineWidth=1;
  ctx.setLineDash([2,3]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  ctx.setLineDash([]);ctx.fillStyle=c||DIM;ctx.beginPath();ctx.arc(x1,y1,2.2,0,TAU);ctx.fill();
  ctx.restore();
}

_EXPORT_HAND={INK,DIM,RED,TEAL,GOLD,PAPER,SER,TAU,rng,paper,roughLine,roughRect,roughCircle,roughPath,
  arrow,dot,dashFlow,hatch,text,caps,wrap,chip,leader,shadowRect,fit,tick};
})();

/* ================= MOTION CORE — time-driven simulation primitives =================
   Every animated figure is a function of time t (seconds). Nothing here is
   decorative-only: these primitives drive the actual physics/process being shown. */
(function(){
const H=_EXPORT_HAND,{INK,DIM,RED,TEAL,GOLD,SER,TAU}=H;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,p)=>a+(b-a)*p;
const ez=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;             /* ease in-out */
const ezo=p=>1-Math.pow(1-p,3);                            /* ease out    */
const ebo=p=>{const c=1.70158;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const prog=(t,P,ph)=>{P=P||6;return (((t/P)+(ph||0))%1+1)%1};   /* cyclical 0..1 */
const saw=(t,P,ph)=>{P=P||6;const p=prog(t,P,ph);return p<.5?p*2:2-2*p};
const sine=(t,w,ph)=>Math.sin((t*(w==null?1:w))+(ph||0));

/* length of polyline */
function plen(pts){let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return L}
/* point at progress p along polyline */
function ppoint(pts,p){
  let tot=plen(pts),want=clamp(p,0,1)*tot;
  for(let i=1;i<pts.length;i++){
    const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    if(want<=d||i===pts.length-1){const q=d?clamp(want/d,0,1):0;return [lerp(pts[i-1][0],pts[i][0],q),lerp(pts[i-1][1],pts[i][1],q)]}
    want-=d;
  }
  return pts[pts.length-1];
}
/* partial polyline from 0..p */
function ppart(pts,p){
  let tot=plen(pts),want=clamp(p,0,1)*tot;const out=[pts[0]];
  for(let i=1;i<pts.length;i++){
    const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    if(want<=d){const q=d?clamp(want/d,0,1):0;out.push([lerp(pts[i-1][0],pts[i][0],q),lerp(pts[i-1][1],pts[i][1],q)]);return out}
    out.push(pts[i]);want-=d;
  }
  return out;
}

/* glowing pen that traces pts progressively (loops over period P) */
function pen(ctx,pts,t,P,o){
  o=o||{};const p=prog(t,P,o.ph||0);
  const part=ppart(pts,p);
  if(part.length>1){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    ctx.strokeStyle=o.trail||'rgba(43,42,40,.30)';ctx.lineWidth=(o.w||3)*1.9;
    ctx.beginPath();part.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();ctx.restore()}
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=o.c||RED;ctx.lineWidth=o.w||3;
  ctx.beginPath();part.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();
  ctx.setLineDash([]);ctx.restore();
  const tip=ppoint(pts,p);
  H.dot(ctx,tip[0],tip[1],o.r||6,o.dot||GOLD,{glow:o.glow==null?16:o.glow});
  return tip;
}

/* travelling sine wave; k cycles across span, w rad/s temporal frequency */
function wave(ctx,x0,x1,yMid,amp,k,w,t,o){
  o=o||{};const N=Math.max(28,Math.floor((x1-x0)/3));
  if(o.fill){
    ctx.save();ctx.beginPath();ctx.moveTo(x0,yMid);
    for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=yMid-amp*Math.sin(TAU*k*(x-x0)/(x1-x0)-w*t+(o.ph||0));ctx.lineTo(x,y)}
    ctx.lineTo(x1,yMid);ctx.closePath();ctx.globalAlpha=o.fa==null?.18:o.fa;ctx.fillStyle=o.fill;ctx.fill();ctx.restore();
  }
  ctx.save();ctx.strokeStyle=o.c||INK;ctx.lineWidth=o.w||2.6;ctx.lineJoin='round';
  ctx.beginPath();
  for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=yMid-amp*Math.sin(TAU*k*(x-x0)/(x1-x0)-w*t+(o.ph||0));i?ctx.lineTo(x,y):ctx.moveTo(x,y)}
  ctx.stroke();ctx.restore();
}
/* medium particles bobbing on the wave (true phase, true motion streak) */
function bobbers(ctx,x0,x1,yMid,amp,k,w,t,n,o){
  o=o||{};for(let i=0;i<n;i++){
    const x=x0+6+(x1-x0-12)*i/(n-1);
    const ph=TAU*k*(x-x0)/(x1-x0)+(o.ph||0);
    const y=yMid-amp*Math.sin(ph-w*t);
    const yy=yMid-amp*Math.sin(ph-w*t-.7);
    H.dot(ctx,x,y,o.r||4.2,o.c||TEAL,{glow:7});
    if(o.streak!==false)H.roughLine(ctx,x,yy,x,y,{c:o.c||TEAL,w:1.4,a:.5,seed:i*7});
  }
}

/* bright packet + fading tail moving along a polyline (p = progress 0..1) */
function runner(ctx,pts,p,o){
  o=o||{};
  const part=ppart(pts,clamp(p,0,1));
  const back=part.slice(Math.max(0,part.length-5));
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=1;i<back.length;i++){
    ctx.globalAlpha=.44*i/Math.max(1,back.length-1);
    ctx.strokeStyle=o.c||GOLD;ctx.lineWidth=(o.w||4)*1.6;
    ctx.beginPath();ctx.moveTo(back[i-1][0],back[i-1][1]);ctx.lineTo(back[i][0],back[i][1]);ctx.stroke();
  }
  ctx.restore();
  const tip=ppoint(pts,clamp(p,0,1));
  H.dot(ctx,tip[0],tip[1],o.r||5.4,o.c||GOLD,{glow:o.glow==null?15:o.glow});
  return tip;
}
/* N packets spaced evenly along a polyline, all moving */
function runners(ctx,pts,n,t,P,o){
  for(let i=0;i<n;i++)runner(ctx,pts,prog(t,P,i/n),o);
}

/* expanding fading rings from (cx,cy) */
function rings2(ctx,cx,cy,t,P,maxR,n,o){
  n=n||3;o=o||{};
  for(let i=0;i<n;i++){
    const p=prog(t,P,i/n);
    H.roughCircle(ctx,cx,cy,maxR*ezo(p),{c:o.c||TEAL,w:o.w||2,a:(1-p)*(o.a==null?.75:o.a),amp:1.4,seed:i*31+(o.seed||0)});
  }
}

/* heartbeat dot */
function pulseDot(ctx,x,y,r,c,t,P){
  P=P||2;const s=r*(1+.28*Math.sin(TAU*(t/P)))+r*.2;
  ctx.save();ctx.globalAlpha=.3;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,s*1.9,0,TAU);ctx.fill();ctx.restore();
  H.dot(ctx,x,y,s,c,{glow:12});
}

/* radar/phasor sweep hand */
function sweep(ctx,cx,cy,ang,len,o){
  o=o||{};ctx.save();ctx.globalAlpha=.5;ctx.strokeStyle=o.c||RED;ctx.lineWidth=o.w||2.4;
  ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(ang)*len,cy+Math.sin(ang)*len);ctx.stroke();ctx.restore();
  return [cx+Math.cos(ang)*len,cy+Math.sin(ang)*len];
}

/* smooth curve through points (quadratic midpoints) */
function smoothPath(ctx,pts,o){
  o=o||{};ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=o.c||INK;ctx.lineWidth=o.w||2.4;if(o.a!=null)ctx.globalAlpha=o.a;
  if(o.d)ctx.setLineDash(o.d);
  ctx.beginPath();
  if(pts.length<3){pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]))}
  else{
    ctx.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length-1;i++){
      const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;
      ctx.quadraticCurveTo(pts[i][0],pts[i][1],mx,my);
    }
    ctx.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);
  }
  ctx.stroke();ctx.setLineDash([]);ctx.restore();
}

/* arrowhead only (line already drawn) */
function ahead(ctx,x,y,ang,s,c){
  ctx.save();ctx.fillStyle=c||INK;
  ctx.beginPath();ctx.moveTo(x,y);
  ctx.lineTo(x-Math.cos(ang-.42)*s,y-Math.sin(ang-.42)*s);
  ctx.lineTo(x-Math.cos(ang+.42)*s,y-Math.sin(ang+.42)*s);
  ctx.closePath();ctx.fill();ctx.restore();
}
/* motion arrow with animated dashes */
function flowArrow(ctx,x1,y1,x2,y2,o){
  o=o||{};H.roughLine(ctx,x1,y1,x2,y2,{c:o.c||DIM,w:o.w||1.6,d:o.d||[6,6],a:o.a==null?.7:o.a,seed:o.seed});
  ahead(ctx,x2,y2,Math.atan2(y2-y1,x2-x1),o.h||9,o.c||DIM);
}
/* fading motion trail for a body following fn(t)->[x,y] */
function trail(ctx,fn,t,span,o){
  o=o||{};const N=o.N||14;
  for(let i=N;i>=1;i--){
    const tt=t-i*(o.dt||span/N);
    const p=fn(tt);if(!p)continue;
    const a=(1-i/N)*(o.a==null?.55:o.a);
    ctx.save();ctx.globalAlpha=a;ctx.fillStyle=o.c||GOLD;
    ctx.beginPath();ctx.arc(p[0],p[1],(o.r||4)*(1-i/N*.6),0,TAU);ctx.fill();ctx.restore();
  }
}
/* typewriter text reveal (p 0..1) */
function type(ctx,s,x,y,o){
  o=o||{};const n=Math.round(String(s).length*clamp(o.p==null?1:o.p,0,1));
  H.text(ctx,String(s).slice(0,n),x,y,Object.assign({max:o.max},o));
}
/* count-up number (p eases to 1) */
function count(ctx,val,x,y,o){
  o=o||{};const p=ezo(clamp(o.p==null?1:o.p,0,1));
  const v=typeof val==='function'?val(p):val;
  H.text(ctx,(typeof v==='number'?v.toFixed(o.d==null?0:o.d):v),x,y,o);
}
/* dashed moving frame highlight (active cell) */
function liveFrame(ctx,x,y,w,h,c,t){
  ctx.save();ctx.strokeStyle=c||RED;ctx.lineWidth=2;ctx.lineJoin='round';
  ctx.setLineDash([6,5]);ctx.lineDashOffset=-t*40;
  ctx.strokeRect(x,y,w,h);ctx.setLineDash([]);ctx.restore();
}

_EXPORT_MOT={clamp,lerp,ez,ezo,ebo,prog,saw,sine,plen,ppoint,ppart,pen,wave,bobbers,runner,runners,
 rings2,pulseDot,sweep,smoothPath,ahead,flowArrow,trail,type,count,liveFrame};
})();


/* ================= DIAGRAM KIT — styles + high-level drawing components =================
   Every scene draws in a 1000x600 virtual space. A scene is bound to one visual style;
   motion is deliberate: LIVE loops only for truly dynamic concepts, STEP plays once,
   STATIC diagrams hold still after a gentle fade-in handled by the shell. */
(function(){
const H=_EXPORT_HAND, MO=_EXPORT_MOT, TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const FONTS={serif:'Georgia,"Times New Roman",serif',sans:'"Segoe UI",system-ui,Arial,sans-serif',mono:'"Cascadia Code",Consolas,"Courier New",monospace'};
const STYLES={
 paper:    {bg:'#f8f2e3',ink:'#2b2a28',dim:'#6b665b',acc:'#c2452a',acc2:'#2a7f78',acc3:'#b8860b',font:'serif',rough:1,tex:'paper',card:'rgba(255,253,246,.85)',name:'HAND-INKED'},
 graph:    {bg:'#fbfdff',ink:'#1d3557',dim:'#5a7184',acc:'#d62828',acc2:'#1d7a8c',acc3:'#b8860b',font:'sans',tex:'grid',grid:'#dce9f5',card:'rgba(255,255,255,.9)',name:'ENGINEERING GRID'},
 blueprint:{bg:'#12365c',ink:'#eaf4ff',dim:'#9cc3e5',acc:'#ffd166',acc2:'#7fe3ff',acc3:'#ff9f6e',font:'mono',tex:'grid',grid:'rgba(255,255,255,.07)',card:'rgba(255,255,255,.06)',name:'BLUEPRINT'},
 chalk:    {bg:'#243b32',ink:'#f2f0e4',dim:'#b9c4b4',acc:'#ffd97d',acc2:'#9fd8c3',acc3:'#f2a08c',font:'serif',rough:1,tex:'chalk',card:'rgba(255,255,255,.06)',name:'CHALKBOARD'},
 night:    {bg:'#14141f',ink:'#e8e6f0',dim:'#8f8ca8',acc:'#ff5d73',acc2:'#4dd6c1',acc3:'#ffc857',font:'sans',tex:'dark',card:'rgba(255,255,255,.06)',name:'MIDNIGHT LAB'},
 sepia:    {bg:'#f3e7cf',ink:'#4a3421',dim:'#8a6f52',acc:'#a4502e',acc2:'#5f7a4e',acc3:'#b8860b',font:'serif',rough:1,tex:'paper',card:'rgba(255,250,238,.85)',name:'OLD PARCHMENT'},
 slate:    {bg:'#f4f4f2',ink:'#23272e',dim:'#6e7681',acc:'#d64545',acc2:'#2f7f6f',acc3:'#c9930a',font:'sans',card:'rgba(255,255,255,.9)',name:'SWISS MINIMAL'},
 mint:     {bg:'#eef6f0',ink:'#1f4438',dim:'#5f7d72',acc:'#c2452a',acc2:'#2a7f78',acc3:'#b8860b',font:'sans',card:'rgba(255,255,255,.85)',name:'BOTANICAL'},
 ice:      {bg:'#eef4fa',ink:'#16324f',dim:'#5b7a99',acc:'#c2452a',acc2:'#1d7a8c',acc3:'#b8860b',font:'serif',card:'rgba(255,255,255,.85)',name:'FROSTED'},
 rose:     {bg:'#faf0ee',ink:'#4a2430',dim:'#97707c',acc:'#b03060',acc2:'#2a7f78',acc3:'#b8860b',font:'serif',rough:1,tex:'paper',card:'rgba(255,255,255,.8)',name:'ROSE QUARTZ'},
 sand:     {bg:'#f6eeda',ink:'#3f3a26',dim:'#857d5e',acc:'#b3541e',acc2:'#6b7f3a',acc3:'#b8860b',font:'serif',rough:1,tex:'paper',card:'rgba(255,252,242,.85)',name:'DESERT NOTES'},
 plum:     {bg:'#f3effa',ink:'#33254e',dim:'#7d6f9b',acc:'#a03a8c',acc2:'#2a7f78',acc3:'#b8860b',font:'sans',card:'rgba(255,255,255,.85)',name:'LAVENDER'},
 carbon:   {bg:'#1b1e24',ink:'#d8dee9',dim:'#7d8590',acc:'#ffb454',acc2:'#59c2ff',acc3:'#7fd962',font:'mono',tex:'dark',card:'rgba(255,255,255,.05)',name:'TERMINAL'},
 sage:     {bg:'#f1f3ea',ink:'#33402e',dim:'#75816b',acc:'#b3541e',acc2:'#4e7a5a',acc3:'#b8860b',font:'serif',rough:1,tex:'paper',card:'rgba(255,255,250,.85)',name:'SAGE STUDY'}
};
function alpha(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
E_FN=(st,m,cap,fm,f,d)=>({st,m,cap,fm,f,d:d||9});
KIT_FN=function(ctx,stKey,seed){
 const st=STYLES[stKey]||STYLES.paper, F=FONTS[st.font];
 const K={ctx,st,W:1000,H:600,hand:H,mot:MO,TAU};
 const dark=st.tex==='dark'||stKey==='blueprint'||stKey==='chalk';
 K.dark=dark; K.alpha=alpha;
 K.rng=s=>H.rng((seed||7)+(s||0)*97);
 /* ---------- background ---------- */
 K.bg=function(){
  ctx.fillStyle=st.bg;ctx.fillRect(0,0,1000,600);
  const r=K.rng(1);
  if(st.tex==='paper'){ctx.save();for(let i=0;i<150;i++){ctx.globalAlpha=.028+r()*.03;ctx.fillStyle=st.ink;ctx.fillRect(r()*1000,r()*600,1.4,1.4)}ctx.restore();
   const v=ctx.createRadialGradient(500,300,240,500,300,640);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,alpha(st.ink,.07));ctx.fillStyle=v;ctx.fillRect(0,0,1000,600);}
  if(st.tex==='grid'){ctx.save();ctx.strokeStyle=st.grid;ctx.lineWidth=1;ctx.beginPath();
   for(let x=40;x<1000;x+=40){ctx.moveTo(x,0);ctx.lineTo(x,600)}for(let y=40;y<600;y+=40){ctx.moveTo(0,y);ctx.lineTo(1000,y)}ctx.stroke();ctx.restore();}
  if(st.tex==='chalk'){ctx.save();for(let i=0;i<90;i++){ctx.globalAlpha=.02+r()*.05;ctx.fillStyle='#fff';ctx.fillRect(r()*1000,r()*600,2,1.2)}ctx.restore();
   const v=ctx.createRadialGradient(500,300,220,500,300,660);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.28)');ctx.fillStyle=v;ctx.fillRect(0,0,1000,600);}
  if(st.tex==='dark'){const v=ctx.createRadialGradient(500,280,200,500,300,680);v.addColorStop(0,alpha(st.acc2,.045));v.addColorStop(1,'rgba(0,0,0,.25)');ctx.fillStyle=v;ctx.fillRect(0,0,1000,600);}
  ctx.save();ctx.strokeStyle=alpha(st.ink,.3);ctx.lineWidth=1.4;
  if(stKey==='blueprint'||stKey==='carbon'){ /* corner ticks */ ctx.lineWidth=2;ctx.strokeStyle=alpha(st.ink,.5);
   [[16,16,1,1],[984,16,-1,1],[16,584,1,-1],[984,584,-1,-1]].forEach(c=>{ctx.beginPath();ctx.moveTo(c[0]+18*c[2],c[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(c[0],c[1]+18*c[3]);ctx.stroke()});}
  else{ctx.strokeRect(14,14,972,572);}
  ctx.restore();
 };
 /* ---------- text ---------- */
 K.txt=function(x,y,s,o){o=o||{};ctx.save();
  ctx.font=(o.it?'italic ':'')+(o.b?'700 ':'400 ')+(o.sz||14)+'px '+(o.mono?FONTS.mono:F);
  ctx.fillStyle=o.c||st.ink;ctx.textAlign=(o.an==='middle'?'center':(o.an||'start'));ctx.textBaseline=o.base||'alphabetic';
  if(o.alpha!=null)ctx.globalAlpha=o.alpha;
  let t=String(s);if(o.maxW){let f=o.sz||14;while(ctx.measureText(t).width>o.maxW&&f>8){f-=.5;ctx.font=(o.it?'italic ':'')+(o.b?'700 ':'400 ')+f+'px '+(o.mono?FONTS.mono:F)}}
  ctx.fillText(t,x,y);ctx.restore();};
 K.caps=function(x,y,s,o){o=o||{};ctx.save();ctx.font='700 '+(o.sz||10)+'px '+F;ctx.fillStyle=o.c||st.dim;
  ctx.textAlign=(o.an==='middle'?'center':(o.an||'start'));try{ctx.letterSpacing=(o.ls==null?2.2:o.ls)+'px'}catch(e){}
  ctx.fillText(String(s).toUpperCase(),x,y);try{ctx.letterSpacing='0px'}catch(e){}ctx.restore();};
 K.head=function(kick,title,a,s,c){if(typeof kick==='number')return head(kick,title,a,s,c); /* arrowhead form */
  K.caps(42,46,kick,{c:st.acc,sz:11});
  K.txt(42,80,title,{sz:25,b:1,maxW:916});
  K.line(42,94,958,94,{c:alpha(st.ink,.25),lw:1.2});};
 K.note=function(s){K.txt(500,585,s,{sz:12.5,it:1,c:st.dim,an:'middle',maxW:930});};
 K.fm=function(s,x,y){if(!s)return;x=x==null?500:x;y=y==null?548:y;
  ctx.save();ctx.font='700 15px '+F;const w=Math.min(920,ctx.measureText(s).width+34);ctx.restore();
  ctx.save();ctx.fillStyle=alpha(st.acc,dark?.14:.08);ctx.strokeStyle=alpha(st.acc,.75);ctx.lineWidth=1.4;
  rr(x-w/2,y-19,w,30,7);ctx.fill();ctx.stroke();ctx.restore();
  K.txt(x,y+1,s,{sz:15,b:1,c:dark?st.acc:st.ink,an:'middle',maxW:w-20});};
 K.wrap=function(x,y,s,maxW,o){o=o||{};const sz=o.sz||13.5,lh=o.lh||sz*1.4;
  ctx.save();ctx.font=(o.it?'italic ':'')+(o.b?'700 ':'400 ')+sz+'px '+F;ctx.fillStyle=o.c||st.ink;ctx.textAlign=(o.an==='middle'?'center':(o.an||'start'));
  const words=String(s).split(/\s+/);let line='',yy=y;
  for(const w of words){const t=line?line+' '+w:w;
   if(ctx.measureText(t).width>maxW&&line){ctx.fillText(line,x,yy);line=w;yy+=lh}else line=t}
  if(line)ctx.fillText(line,x,yy);ctx.restore();return yy+lh;};
 /* ---------- shapes ---------- */
 function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
 K.rr=rr;
 K.line=function(x1,y1,x2,y2,o){o=o||{};ctx.save();ctx.strokeStyle=o.c||st.ink;ctx.lineWidth=o.lw||2;ctx.lineCap='round';
  if(o.dash)ctx.setLineDash(o.dash===1?[6,5]:o.dash);
  if(st.rough&&!o.clean){ctx.restore();H.roughLine(ctx,x1,y1,x2,y2,{c:o.c||st.ink,w:o.lw||2,seed:(seed||3)+Math.round(x1+y2),amp:o.amp==null?1.2:o.amp,passes:1});return}
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore();};
 K.path=function(pts,o){o=o||{};if(pts.length<2)return;ctx.save();
  if(o.fill){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(o.close!==false)ctx.closePath();ctx.fillStyle=o.fill;ctx.fill()}
  ctx.strokeStyle=o.c||st.ink;ctx.lineWidth=o.lw||2;ctx.lineJoin='round';ctx.lineCap='round';
  if(o.dash)ctx.setLineDash(o.dash===1?[6,5]:o.dash);
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(o.close)ctx.closePath();ctx.stroke();ctx.restore();};
 K.curve=function(pts,o){o=o||{};ctx.save();ctx.strokeStyle=o.c||st.ink;ctx.lineWidth=o.lw||2.4;ctx.lineCap='round';
  if(o.dash)ctx.setLineDash(o.dash===1?[6,5]:o.dash);MO.smoothPath(ctx,pts,{});ctx.restore();};
 K.rect=function(x,y,w,h,o){o=o||{};ctx.save();
  if(o.fill){ctx.fillStyle=o.fill;rr(x,y,w,h,o.r==null?8:o.r);ctx.fill()}
  ctx.strokeStyle=o.c||st.ink;ctx.lineWidth=o.lw||2;if(o.dash)ctx.setLineDash(o.dash===1?[6,5]:o.dash);
  if(st.rough&&!o.clean){ctx.restore();H.roughRect(ctx,x,y,w,h,{c:o.c||st.ink,w:o.lw||2,f:o.fill,seed:(seed||5)+Math.round(x+y),j:1.6});return}
  rr(x,y,w,h,o.r==null?8:o.r);ctx.stroke();ctx.restore();};
 K.circ=function(x,y,r,o){o=o||{};ctx.save();
  if(o.fill){ctx.fillStyle=o.fill;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
  ctx.strokeStyle=o.c||st.ink;ctx.lineWidth=o.lw||2;if(o.dash)ctx.setLineDash(o.dash===1?[6,5]:o.dash);
  if(st.rough&&!o.clean){ctx.restore();H.roughCircle(ctx,x,y,r,{c:o.c||st.ink,w:o.lw||2,f:o.fill,seed:(seed||9)+Math.round(x+y),amp:1.4,passes:1});return}
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();ctx.restore();};
 K.arc=function(x,y,r,a0,a1,o){o=o||{};ctx.save();ctx.strokeStyle=o.c||st.ink;ctx.lineWidth=o.lw||2.4;ctx.lineCap='round';
  if(o.dash)ctx.setLineDash(o.dash===1?[6,5]:o.dash);ctx.beginPath();ctx.arc(x,y,r,a0,a1);ctx.stroke();ctx.restore();};
 K.dot=function(x,y,r,c,glow){ctx.save();if(glow){ctx.shadowColor=c||st.acc;ctx.shadowBlur=glow}
  ctx.fillStyle=c||st.acc;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.restore();};
 function head(x,y,a,s,c){ctx.save();ctx.fillStyle=c;ctx.translate(x,y);ctx.rotate(a);
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-s*1.5,s*.62);ctx.lineTo(-s*1.5,-s*.62);ctx.closePath();ctx.fill();ctx.restore()}
 K.ahead=head;
 K.arr=function(x1,y1,x2,y2,o){o=o||{};const c=o.c||st.ink,a=Math.atan2(y2-y1,x2-x1);
  K.line(x1,y1,x2-Math.cos(a)*(o.head||9),y2-Math.sin(a)*(o.head||9),{c,lw:o.lw||2,dash:o.dash,clean:o.clean});
  head(x2,y2,a,o.head||9,c);
  if(o.label){const mx=(x1+x2)/2,my=(y1+y2)/2,nx=-Math.sin(a),ny=Math.cos(a),d=o.lo==null?14:o.lo;
   K.txt(mx+nx*d,my+ny*d+4,o.label,{sz:o.sz||12,c:o.lc||c,it:o.it==null?1:o.it,an:'middle',b:o.lb});}};
 K.parr=function(pts,o){o=o||{};K.path(pts,{c:o.c,lw:o.lw,dash:o.dash});
  const n=pts.length,a=Math.atan2(pts[n-1][1]-pts[n-2][1],pts[n-1][0]-pts[n-2][0]);
  head(pts[n-1][0],pts[n-1][1],a,o.head||9,o.c||st.ink);};
 K.box=function(x,y,w,h,s,o){o=o||{};const acc=o.acc;
  K.rect(x,y,w,h,{fill:o.fill||st.card,c:acc||alpha(st.ink,.8),lw:o.lw||2,r:o.r==null?10:o.r,dash:o.dash,clean:o.clean});
  const cx=x+w/2;let cy=y+h/2;
  if(o.sub){K.txt(cx,cy-2,s,{sz:o.sz||14,b:1,an:'middle',c:o.c||st.ink,maxW:w-14});
   K.txt(cx,cy+15,o.sub,{sz:o.ssz||11,c:o.sc||st.dim,an:'middle',maxW:w-12,it:o.sit});}
  else K.txt(cx,cy+5,s,{sz:o.sz||14,b:o.b==null?1:o.b,an:'middle',c:o.c||st.ink,maxW:w-14,it:o.it});
  if(o.tag)K.caps(x+8,y-7,o.tag,{sz:8.5,c:acc||st.acc});};
 K.node=function(x,y,r,s,o){o=o||{};K.circ(x,y,r,{fill:o.fill||st.card,c:o.c||alpha(st.ink,.85),lw:o.lw||2,dash:o.dash});
  K.txt(x,y+(o.sz||13)*.36,s,{sz:o.sz||13,b:1,an:'middle',c:o.tc||o.c||st.ink,maxW:2*r-6});
  if(o.sub)K.txt(x,y+r+15,o.sub,{sz:10.5,c:st.dim,an:'middle',it:1});};
 K.chip=function(x,y,s,o){o=o||{};ctx.save();ctx.font='700 '+(o.sz||12)+'px '+F;const w=ctx.measureText(s).width+22;ctx.restore();
  ctx.save();ctx.fillStyle=o.fill||alpha(st.acc,dark?.16:.1);ctx.strokeStyle=o.c||alpha(st.acc,.8);ctx.lineWidth=1.4;
  rr(x-w/2,y-13,w,26,13);ctx.fill();ctx.stroke();ctx.restore();
  K.txt(x,y+4,s,{sz:o.sz||12,b:1,an:'middle',c:o.tc||st.ink});};
 K.tag=function(x,y,s,o){o=o||{};ctx.save();ctx.font='700 '+(o.sz||9.5)+'px '+F;const w=ctx.measureText(s).width+14;ctx.restore();
  ctx.save();ctx.fillStyle=o.fill||alpha(st.acc2,.14);rr(x,y-11,w,17,3);ctx.fill();ctx.restore();
  K.txt(x+w/2,y+2,s,{sz:o.sz||9.5,b:1,an:'middle',c:o.c||st.acc2});};
 /* ---------- motion ---------- */
 K.on=(t,delay,dur)=>MO.ezo(clamp((t-(delay||0))/(dur||.7),0,1));
 K.seq=function(t,n,dwell,start){dwell=dwell||1.2;start=start==null?.4:start;
  const raw=(t-start)/dwell,i=clamp(Math.floor(raw),0,n-1),p=clamp(raw-i,0,1);
  return {i,p,done:raw>=n,raw};};
 K.loop=(t,P,ph)=>MO.prog(t,P||6,ph||0);
 K.fade=function(p,fn){if(p<=0)return;ctx.save();ctx.globalAlpha*=clamp(p,0,1);fn();ctx.restore();};
 K.flow=function(pts,t,o){o=o||{};const n=o.n||3,sp=o.sp==null?.22:o.sp;
  if(o.base)K.path(pts,{c:alpha(o.c||st.acc,.35),lw:o.lw||2,dash:o.dash});
  for(let i=0;i<n;i++){const p=K.loop(t,1/sp,i/n);const q=MO.ppoint(pts,p);
   K.dot(q[0],q[1],o.r||3.5,o.c||st.acc,o.glow==null?8:o.glow);}};
 K.wave=function(x0,x1,ym,amp,k,w,t,o){o=o||{};MO.wave(ctx,x0,x1,ym,amp,k,w,t,Object.assign({c:st.acc,w:2.6},o));};
 K.pen=function(pts,t,P,o){return MO.pen(ctx,pts,t,P,Object.assign({c:st.acc,dot:st.acc3},o));};
 K.dash=function(pts,t,o){o=o||{};ctx.save();ctx.strokeStyle=o.c||st.acc;ctx.lineWidth=o.lw||2;ctx.lineCap='round';
  ctx.setLineDash(o.pat||[7,7]);ctx.lineDashOffset=-(t*(o.sp||30))%1000;
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.setLineDash([]);ctx.restore();};
 /* ---------- charts & structures ---------- */
 K.axes=function(x,y,w,h,o){o=o||{};
  K.arr(x,y+h,x+w+14,y+h,{c:alpha(st.ink,.75),lw:1.6,head:7});
  K.arr(x,y+h,x,y-14,{c:alpha(st.ink,.75),lw:1.6,head:7});
  if(o.xl)K.txt(x+w+10,y+h+22,o.xl,{sz:12.5,it:1,c:st.dim,an:'end'});
  if(o.yl)K.txt(x-8,y-18,o.yl,{sz:12.5,it:1,c:st.dim,an:'start'});};
 K.map=(xr,yr,x,y,w,h)=>({X:v=>x+(v-xr[0])/(xr[1]-xr[0])*w,Y:v=>y+h-(v-yr[0])/(yr[1]-yr[0])*h});
 K.plot=function(f,M,a,b,o){o=o||{};const N=o.n||120;ctx.save();ctx.strokeStyle=o.c||st.acc;ctx.lineWidth=o.lw||2.6;ctx.lineCap='round';
  if(o.dash)ctx.setLineDash(o.dash===1?[6,5]:o.dash);
  if(o.fill){ctx.beginPath();ctx.moveTo(M.X(a),M.Y(0));for(let i=0;i<=N;i++){const v=a+(b-a)*i/N;ctx.lineTo(M.X(v),M.Y(f(v)))}ctx.lineTo(M.X(b),M.Y(0));ctx.closePath();ctx.globalAlpha=o.fa==null?.14:o.fa;ctx.fillStyle=o.fill;ctx.fill();ctx.globalAlpha=1}
  ctx.beginPath();for(let i=0;i<=N;i++){const v=a+(b-a)*i/N;const X=M.X(v),Y=M.Y(f(v));i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke();ctx.restore();};
 K.tbl=function(x,y,colW,rows,o){o=o||{};const sz=o.sz||13,rh=o.rh||30,tw=colW.reduce((a,b)=>a+b,0);
  rows.forEach((row,ri)=>{const yy=y+ri*rh;
   if(ri===0&&o.head!==false){ctx.save();ctx.fillStyle=alpha(st.acc,dark?.18:.1);ctx.fillRect(x,yy,tw,rh);ctx.restore()}
   else if(ri%2===(o.head===false?1:0)){ctx.save();ctx.fillStyle=alpha(st.ink,.035);ctx.fillRect(x,yy,tw,rh);ctx.restore()}
   let xx=x;row.forEach((cell,ci)=>{K.txt(xx+colW[ci]/2,yy+rh/2+4.5,cell,{sz,b:ri===0&&o.head!==false,an:'middle',c:ri===0&&o.head!==false?(dark?st.acc:st.ink):(o.c||st.ink),maxW:colW[ci]-10});xx+=colW[ci]});});
  ctx.save();ctx.strokeStyle=alpha(st.ink,.5);ctx.lineWidth=1.3;ctx.strokeRect(x,y,tw,rh*rows.length);
  ctx.beginPath();let xx=x;for(let i=0;i<colW.length-1;i++){xx+=colW[i];ctx.moveTo(xx,y);ctx.lineTo(xx,y+rh*rows.length)}
  for(let i=1;i<rows.length;i++){ctx.moveTo(x,y+i*rh);ctx.lineTo(x+tw,y+i*rh)}ctx.stroke();ctx.restore();
  return y+rh*rows.length;};
 K.bars=function(x,y,w,h,data,o){o=o||{};const max=o.max||Math.max(...data.map(d=>d.v)),n=data.length,bw=w/n*.62;
  K.line(x,y+h,x+w,y+h,{c:alpha(st.ink,.6),lw:1.6});
  data.forEach((d,i)=>{const cx=x+w*(i+.5)/n,bh=h*d.v/max;
   ctx.save();ctx.fillStyle=o.c||alpha(st.acc,.8);if(d.c)ctx.fillStyle=d.c;rr(cx-bw/2,y+h-bh,bw,bh,3);ctx.fill();ctx.restore();
   if(d.l)K.txt(cx,y+h+16,d.l,{sz:o.sz||11,an:'middle',c:st.dim,maxW:w/n-4});
   if(o.vals!==false)K.txt(cx,y+h-bh-6,d.t!=null?d.t:d.v,{sz:o.sz||11,b:1,an:'middle',c:st.ink});});};
 K.gauge=function(x,y,r,frac,o){o=o||{};K.arc(x,y,r,Math.PI,TAU,{c:alpha(st.ink,.3),lw:7});
  K.arc(x,y,r,Math.PI,Math.PI+Math.PI*clamp(frac,0,1),{c:o.c||st.acc,lw:7});
  const a=Math.PI+Math.PI*clamp(frac,0,1);
  K.line(x,y,x+Math.cos(a)*(r-14),y+Math.sin(a)*(r-14),{c:st.ink,lw:2.4,clean:1});K.dot(x,y,4,st.ink);
  if(o.label)K.txt(x,y+22,o.label,{sz:12,b:1,an:'middle',c:o.c||st.ink});};
 K.venn=function(x,y,r,dx,l1,l2,o){o=o||{};
  K.circ(x-dx/2,y,r,{fill:alpha(st.acc,.12),c:st.acc,lw:2});
  K.circ(x+dx/2,y,r,{fill:alpha(st.acc2,.12),c:st.acc2,lw:2});
  K.txt(x-dx/2-r*.45,y+4,l1,{sz:o.sz||13,b:1,an:'middle',c:st.acc,maxW:r});
  K.txt(x+dx/2+r*.45,y+4,l2,{sz:o.sz||13,b:1,an:'middle',c:st.acc2,maxW:r});
  if(o.mid)K.txt(x,y+4,o.mid,{sz:o.msz||11.5,b:1,an:'middle',c:st.ink,maxW:dx});};
 K.pyr=function(x,y,w,h,levels,o){o=o||{};const n=levels.length;
  levels.forEach((L,i)=>{const t0=i/n,t1=(i+1)/n,w0=w*t0,w1=w*t1,y0=y+h*t0,y1=y+h*t1;
   const pts=[[x-w0/2,y0],[x+w0/2,y0],[x+w1/2,y1],[x-w1/2,y1]];
   K.path(pts,{close:1,fill:L.c||alpha(st.acc,.1+.09*i),c:alpha(st.ink,.6),lw:1.6});
   K.txt(x,(y0+y1)/2+4,L.l,{sz:o.sz||12,b:1,an:'middle',c:st.ink,maxW:w1-10});});};
 K.matrix=function(x,y,rows,o){o=o||{};const cs=o.cell||36,rh=o.rh||30,nr=rows.length,nc=rows[0].length,w=nc*cs,h=nr*rh;
  rows.forEach((row,ri)=>row.forEach((v,ci)=>{
   if(o.hl&&o.hl(ri,ci)){ctx.save();ctx.fillStyle=alpha(st.acc3,.25);ctx.fillRect(x+ci*cs,y+ri*rh,cs,rh);ctx.restore()}
   K.txt(x+ci*cs+cs/2,y+ri*rh+rh/2+5,v,{sz:o.sz||14,an:'middle',mono:o.mono,b:o.b});}));
  ctx.save();ctx.strokeStyle=o.c||st.ink;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(x-6,y-4);ctx.lineTo(x-12,y-4);ctx.lineTo(x-12,y+h+4);ctx.lineTo(x-6,y+h+4);
  ctx.moveTo(x+w+6,y-4);ctx.lineTo(x+w+12,y-4);ctx.lineTo(x+w+12,y+h+4);ctx.lineTo(x+w+6,y+h+4);ctx.stroke();ctx.restore();
  return {w,h};};
 K.code=function(x,y,lines,o){o=o||{};const sz=o.sz||13,lh=o.lh||21,w=o.w||420,h=lines.length*lh+34+(o.title?20:0);
  ctx.save();ctx.fillStyle='#1b1e24';rr(x,y,w,h,8);ctx.fill();
  if(o.title){ctx.fillStyle='#2a2f38';rr(x,y,w,24,8);ctx.fill();ctx.fillRect(x,y+12,w,12);
   ctx.fillStyle='#ff5f56';ctx.beginPath();ctx.arc(x+14,y+12,4,0,TAU);ctx.fill();
   ctx.fillStyle='#ffbd2e';ctx.beginPath();ctx.arc(x+28,y+12,4,0,TAU);ctx.fill();
   ctx.fillStyle='#27c93f';ctx.beginPath();ctx.arc(x+42,y+12,4,0,TAU);ctx.fill();
   ctx.fillStyle='#8f97a3';ctx.font='400 10px '+FONTS.mono;ctx.textAlign='center';ctx.fillText(o.title,x+w/2,y+16);}
  ctx.restore();
  lines.forEach((L,i)=>{const yy=y+(o.title?24:10)+18+i*lh;
   if(o.hl===i){ctx.save();ctx.fillStyle='rgba(255,180,84,.14)';ctx.fillRect(x+4,yy-14,w-8,lh);ctx.restore()}
   K.txt(x+14,yy,L,{sz,mono:1,c:o.cols?o.cols[i]:'#d8dee9'});});
  return h;};
 K.g2=function(x,y,cell,rows,o){o=o||{};const rh=o.rh||cell;
  rows.forEach((row,ri)=>row.forEach((v,ci)=>{
   const f=o.fill?o.fill(ri,ci,v):null;
   ctx.save();ctx.fillStyle=f||st.card;ctx.fillRect(x+ci*cell,y+ri*rh,cell,rh);
   ctx.strokeStyle=alpha(st.ink,.45);ctx.lineWidth=1.1;ctx.strokeRect(x+ci*cell,y+ri*rh,cell,rh);ctx.restore();
   if(v!=null&&v!=='')K.txt(x+ci*cell+cell/2,y+ri*rh+rh/2+4.5,v,{sz:o.sz||13,b:o.b,an:'middle',c:o.c?o.c(ri,ci,v):st.ink});}));};
 K.timeline=function(x,y,w,items,o){o=o||{};K.line(x,y,x+w,y,{c:alpha(st.ink,.6),lw:2});
  items.forEach((it,i)=>{const px=x+w*(i+.5)/items.length,up=i%2===0;
   K.dot(px,y,5,it.c||st.acc);
   K.line(px,y,px,y+(up?-26:26),{c:alpha(st.ink,.4),lw:1.2,clean:1});
   K.txt(px,y+(up?-34:42),it.l,{sz:o.sz||11.5,b:1,an:'middle',c:st.ink,maxW:w/items.length-6});
   if(it.s)K.txt(px,y+(up?-48:56),it.s,{sz:10,an:'middle',c:st.dim,maxW:w/items.length-6});});};
 K.ladder=function(x,y,w,items,o){o=o||{};const sh=o.sh||44;
  items.forEach((L,i)=>{const yy=y+i*sh,on=o.active===i;
   K.rect(x,yy,w,sh-8,{fill:on?alpha(st.acc,dark?.2:.12):st.card,c:on?st.acc:alpha(st.ink,.5),lw:on?2.4:1.5,r:8,clean:1});
   K.txt(x+14,yy+(sh-8)/2+4.5,(o.nums?(i+1)+'.  ':'')+L,{sz:o.sz||13,b:on,an:'start',c:st.ink,maxW:w-26});
   if(on&&o.arrow!==false)K.txt(x-14,yy+(sh-8)/2+5,'▸',{sz:16,b:1,c:st.acc,an:'middle'});});};
 K.dim=function(x1,y1,x2,y2,s,o){o=o||{};const c=o.c||st.dim;
  K.line(x1,y1,x2,y2,{c,lw:1.2,clean:1});
  const a=Math.atan2(y2-y1,x2-x1)+Math.PI/2;
  [[x1,y1],[x2,y2]].forEach(p=>K.line(p[0]-Math.cos(a)*5,p[1]-Math.sin(a)*5,p[0]+Math.cos(a)*5,p[1]+Math.sin(a)*5,{c,lw:1.2,clean:1}));
  K.txt((x1+x2)/2,(y1+y2)/2-6,s,{sz:o.sz||11.5,it:1,c,an:'middle'});};
 K.hatch=function(x,y,w,h,o){o=o||{};ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.strokeStyle=o.c||alpha(st.ink,.3);ctx.lineWidth=1;const step=o.step||7;
  ctx.beginPath();for(let i=-h;i<w;i+=step){ctx.moveTo(x+i,y+h);ctx.lineTo(x+i+h,y)}ctx.stroke();ctx.restore();};
 K.legend=function(x,y,items,o){o=o||{};items.forEach((it,i)=>{const yy=y+i*(o.gap||22);
  K.dot(x,yy-4,5,it.c);K.txt(x+14,yy,it.l,{sz:o.sz||12,c:st.ink});});};
 K.pie=function(x,y,r,parts,o){o=o||{};let a=-Math.PI/2,tot=parts.reduce((s,p)=>s+p.v,0);
  parts.forEach(p=>{const a1=a+TAU*p.v/tot;
   ctx.save();ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,r,a,a1);ctx.closePath();ctx.fill();
   ctx.strokeStyle=st.bg;ctx.lineWidth=2;ctx.stroke();ctx.restore();
   if(p.l){const am=(a+a1)/2;K.txt(x+Math.cos(am)*r*.65,y+Math.sin(am)*r*.65+4,p.l,{sz:o.sz||11,b:1,an:'middle',c:'#fff',maxW:r});}
   a=a1;});};
 K.leader=function(x1,y1,x2,y2,s,o){o=o||{};K.line(x1,y1,x2,y2,{c:o.c||st.dim,lw:1.1,dash:[3,3],clean:1});
  K.dot(x1,y1,2.4,o.c||st.dim);
  K.txt(x2+(o.an==='end'?-6:6),y2+4,s,{sz:o.sz||11.5,it:o.it==null?1:o.it,c:o.c||st.dim,an:o.an||'start'});};
 K.stepsDots=function(x,y,n,active){for(let i=0;i<n;i++)K.dot(x+i*16,y,4,i<=active?st.acc:alpha(st.ink,.25));};
 /* ---------- circuit elements (schematic, clean strokes) ---------- */
 const CC=()=>alpha(st.ink,.92);
 K.wire=function(pts,o){o=o||{};K.path(pts,{c:o.c||CC(),lw:o.lw||2.2,clean:1});};
 K.res=function(x1,y1,x2,y2,o){o=o||{};const c=o.c||CC(),dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
  const n=6,seg=L*.66,lead=(L-seg)/2,amp=o.amp||7;
  const pts=[[x1,y1]];const ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux;
  pts.push([x1+ux*lead,y1+uy*lead]);
  for(let i=0;i<n;i++){const d=lead+seg*(i+.5)/n,s=i%2?-1:1;pts.push([x1+ux*d+nx*amp*s,y1+uy*d+ny*amp*s])}
  pts.push([x2-ux*lead,y2-uy*lead]);pts.push([x2,y2]);
  K.path(pts,{c,lw:o.lw||2.2});
  if(o.label)K.txt((x1+x2)/2+nx*(o.lo||18),(y1+y2)/2+ny*(o.lo||18)+4,o.label,{sz:o.sz||12.5,b:1,it:1,c:o.lc||st.acc,an:'middle'});};
 K.bat=function(x,y,o){o=o||{};const c=o.c||CC(),v=o.dir==='v';
  const plates=v?[[x-16,y-5,x+16,y-5],[x-7,y+5,x+7,y+5]]:[[x-5,y-16,x-5,y+16],[x+5,y-7,x+5,y+7]];
  K.line(plates[0][0],plates[0][1],plates[0][2],plates[0][3],{c,lw:2.4,clean:1});
  K.line(plates[1][0],plates[1][1],plates[1][2],plates[1][3],{c,lw:4,clean:1});
  K.txt(v?x+24:x-14,v?y-2:y-22,'+',{sz:14,b:1,c:st.acc,an:'middle'});
  if(o.label)K.txt(v?x-30:x,v?y+4:y+34,o.label,{sz:12,b:1,it:1,c:o.lc||st.ink,an:'middle'});};
 K.src=function(x,y,r,label,o){o=o||{};K.circ(x,y,r,{c:o.c||CC(),lw:2.2,clean:1,fill:o.fill});
  if(o.ac){K.wave(x-r*.6,x+r*.6,y,r*.32,1,0,0,{c:o.c||CC(),w:2});}
  else{K.txt(x-r*.4,y+5,'+',{sz:14,b:1,c:o.c||CC(),an:'middle'});K.txt(x+r*.4,y+4,'−',{sz:15,b:1,c:o.c||CC(),an:'middle'});}
  if(label)K.txt(x,y+r+18,label,{sz:12,b:1,it:1,an:'middle',c:o.lc||st.ink});};
 K.diode=function(x,y,o){o=o||{};const c=o.c||CC(),a=o.dir||0,s=o.s||12;
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  K.line(-s*1.8,0,-s,0,{c,lw:2.2,clean:1});K.line(s,0,s*1.8,0,{c,lw:2.2,clean:1});
  ctx.fillStyle=o.fill||alpha(st.ink,.12);ctx.strokeStyle=c;ctx.lineWidth=2.2;
  ctx.beginPath();ctx.moveTo(-s,-s*.8);ctx.lineTo(s,0);ctx.lineTo(-s,s*.8);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(s,-s*.8);
  if(o.zener){ctx.lineTo(s+5,-s*.8);ctx.moveTo(s,-s*.8);ctx.lineTo(s,s*.8);ctx.lineTo(s-5,s*.8)}
  else ctx.lineTo(s,s*.8);
  ctx.stroke();
  if(o.led){K.arr(2,-s*1.1,10,-s*1.9,{c:st.acc,lw:1.6,head:5,clean:1});K.arr(9,-s*.9,17,-s*1.7,{c:st.acc,lw:1.6,head:5,clean:1});}
  if(o.zen){} ctx.restore();
  if(o.label)K.txt(x,y-(o.lo||26),o.label,{sz:12,b:1,it:1,an:'middle',c:o.lc||st.acc});};
 K.cap=function(x,y,o){o=o||{};const c=o.c||CC(),v=o.dir!=='h',g=o.g||5;
  if(v){K.line(x,y-16,x,y-g,{c,lw:2.2,clean:1});K.line(x,y+g,x,y+16,{c,lw:2.2,clean:1});
   K.line(x-13,y-g,x+13,y-g,{c,lw:2.6,clean:1});
   if(o.pol){ctx.save();ctx.strokeStyle=c;ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(x,y+g+9,13,Math.PI*1.15,Math.PI*1.85);ctx.stroke();ctx.restore()}
   else K.line(x-13,y+g,x+13,y+g,{c,lw:2.6,clean:1});}
  else{K.line(x-16,y,x-g,y,{c,lw:2.2,clean:1});K.line(x+g,y,x+16,y,{c,lw:2.2,clean:1});
   K.line(x-g,y-13,x-g,y+13,{c,lw:2.6,clean:1});K.line(x+g,y-13,x+g,y+13,{c,lw:2.6,clean:1});}
  if(o.label)K.txt(x+(v?24:0),y+(v?4:-22),o.label,{sz:12,b:1,it:1,an:v?'start':'middle',c:o.lc||st.acc});};
 K.ind=function(x,y,o){o=o||{};const c=o.c||CC(),v=o.dir==='v',n=4,r=7;
  ctx.save();ctx.strokeStyle=c;ctx.lineWidth=2.2;ctx.translate(x,y);if(v)ctx.rotate(Math.PI/2);
  K.line(-n*r-8,0,-n*r,0,{c,lw:2.2,clean:1});K.line(n*r,0,n*r+8,0,{c,lw:2.2,clean:1});
  ctx.beginPath();for(let i=0;i<n;i++)ctx.arc(-n*r+r+i*2*r,0,r,Math.PI,0);ctx.stroke();ctx.restore();
  if(o.label)K.txt(x,y-(v?0:24)+(v?0:0),o.label,{sz:12,b:1,it:1,an:'middle',c:o.lc||st.acc});};
 K.bulb=function(x,y,r,o){o=o||{};
  if(o.on){ctx.save();ctx.fillStyle=alpha(st.acc3,.3);ctx.beginPath();ctx.arc(x,y,r*1.8,0,TAU);ctx.fill();ctx.restore()}
  K.circ(x,y,r,{c:CC(),lw:2.2,clean:1,fill:o.on?alpha(st.acc3,.5):st.card});
  K.line(x-r*.55,y-r*.55,x+r*.55,y+r*.55,{c:CC(),lw:1.8,clean:1});
  K.line(x-r*.55,y+r*.55,x+r*.55,y-r*.55,{c:CC(),lw:1.8,clean:1});
  if(o.label)K.txt(x,y+r+18,o.label,{sz:11.5,it:1,an:'middle',c:st.dim});};
 K.sw=function(x,y,o){o=o||{};const c=CC();
  K.dot(x-14,y,3,c);K.dot(x+14,y,3,c);
  K.line(x-14,y,x+14,o.closed?y:y-13,{c,lw:2.2,clean:1});
  if(o.label)K.txt(x,y+22,o.label,{sz:11.5,it:1,an:'middle',c:st.dim});};
 K.meter=function(x,y,r,letter,o){o=o||{};K.circ(x,y,r,{c:o.c||CC(),lw:2.2,clean:1,fill:st.card});
  K.txt(x,y+5,letter,{sz:o.sz||15,b:1,an:'middle',c:o.tc||st.acc});};
 K.gnd=function(x,y){const c=CC();K.line(x,y,x,y+10,{c,lw:2.2,clean:1});
  K.line(x-13,y+10,x+13,y+10,{c,lw:2.4,clean:1});K.line(x-8,y+15,x+8,y+15,{c,lw:2,clean:1});K.line(x-3,y+20,x+3,y+20,{c,lw:1.8,clean:1});};
 K.fuse=function(x,y,o){o=o||{};const c=CC();
  K.rect(x-18,y-8,36,16,{c,lw:1.8,r:3,clean:1,fill:st.card});
  if(o.blown){K.line(x-18,y,x-4,y,{c,lw:1.8,clean:1});K.line(x+4,y,x+18,y,{c,lw:1.8,clean:1});K.dot(x,y,3,st.acc,10);}
  else K.line(x-18,y,x+18,y,{c,lw:1.8,clean:1});
  if(o.label)K.txt(x,y+24,o.label,{sz:11,it:1,an:'middle',c:st.dim});};
 K.coils=function(x,y,o){o=o||{};const c=o.c||CC(),n=o.n||4,r=8,gap=o.gap||26;
  ctx.save();ctx.strokeStyle=c;ctx.lineWidth=2.4;
  ctx.beginPath();for(let i=0;i<n;i++)ctx.arc(x-gap/2,y-n*r+r+i*2*r,r,Math.PI*.5,Math.PI*1.5);ctx.stroke();
  ctx.beginPath();for(let i=0;i<n;i++)ctx.arc(x+gap/2,y-n*r+r+i*2*r,r,-Math.PI*.5,Math.PI*.5);ctx.stroke();
  ctx.restore();
  K.line(x-4,y-n*r-4,x-4,y+n*r+4,{c,lw:2,clean:1});K.line(x+4,y-n*r-4,x+4,y+n*r+4,{c,lw:2,clean:1});};
 return K;
};
_EXPORT_STYLES=STYLES;
})();

/* ================= DRAWERS — the DR dispatcher =================
   Every scene config {a:'type', m:'once|loop|still', ...} is drawn here.
   Motion policy: 'loop' only where the concept itself moves; 'once' builds
   the figure step by step then holds; 'still' is a finished static figure. */
(function(){
const TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- graph function library ---------- */
function J1(x){ /* Bessel J1, power series — accurate for |x| <= 12 */
  let s=0,term=x/2;const x2=x*x/4;
  for(let k=0;k<24;k++){s+=term;term*=-x2/((k+1)*(k+2));}
  return s;
}
const airy=v=>v<1e-6?1:Math.pow(2*J1(v)/v,2);
const sinc=x=>Math.abs(x)<1e-6?1:Math.pow(Math.sin(Math.PI*x)/(Math.PI*x),2);
const FNS={
 rolle:x=>x*(x-3),
 lg2:x=>x*x/2,
 lgt:x=>1.5*x-1.125,
 prb:x=>x*x/4,
 tng:x=>x-1,
 sinc:sinc,
 sincd:x=>sinc(x)*Math.pow(Math.cos(2.5*Math.PI*x),2),
 airy:airy,
 grat:x=>{const a=Math.PI*x;const g=Math.abs(Math.sin(a))<1e-6?1:Math.pow(Math.sin(5*a)/(5*Math.sin(a)),2);return g*sinc(x/3);},
 rayl:x=>airy(x+1.9)+airy(x-1.9),
 att:x=>0.8/Math.pow(x,4)+0.30+0.5*Math.exp(-Math.pow((x-1.4)/0.045,2))+0.05*(1.8-x),
 solar:x=>{const I0=1/(Math.exp(0.52/0.1)-1);return 1-I0*(Math.exp(x/0.1)-1);},
 surfvol:x=>3/x,
 plank:x=>0.42*x+0.28,
 diode:x=>Math.min(8.4,0.00075*(Math.exp(x/0.082)-1)),
 linf:x=>0.5*x,
 dec2:x=>Math.max(0.04,2.0-0.98*x)
};
function wl2rgb(w){ /* visible wavelength nm -> css colour */
  let r=0,g=0,b=0;
  if(w<440){r=-(w-440)/60;b=1;}else if(w<490){g=(w-440)/50;b=1;}
  else if(w<510){g=1;b=-(w-510)/20;}else if(w<580){r=(w-510)/70;g=1;}
  else if(w<645){r=1;g=-(w-645)/65;}else{r=1;}
  let f=1;
  if(w<420)f=.3+.7*(w-380)/40;else if(w>700)f=.3+.7*(780-w)/80;
  const c=v=>Math.round(255*Math.pow(v*f,.8));
  return 'rgb('+c(r)+','+c(g)+','+c(b)+')';
}

/* ---------- shared chrome ---------- */
function chrome(K,c){
 K.bg();
 K.head(c.k||'TOPIC',(c.star?'★ ':'')+(c.ti||''));
}
function finish(K,c){K.fm(c.f||'');K.note(c.n||'');}
/* reveal alpha for step i in a 'once' figure */
const rv=(K,t,i,dwell)=>K.on(t,.4+i*(dwell||1.2),.6);

/* ================= artifact drawers ================= */
const D={};

/* ---- flow: horizontal process chain ---- */
D.flow=function(K,t,c){
 const L=c.L,L2=c.L2||[],n=L.length,st=K.st;
 const gap=n>4?26:40,w=(920-(n-1)*gap)/n,y=180,h=150,x0=40;
 const cy=y+h/2;
 const path=[];
 for(let i=0;i<n;i++){
  const x=x0+i*(w+gap);
  const a=c.m==='once'?rv(K,t,i):1;
  K.fade(a,()=>{
   K.box(x,y,w,h,'',{acc:i%2?st.acc2:st.acc,fill:st.card});
   K.caps(x+12,y+22,'STEP '+(i+1),{sz:8.5,c:i%2?st.acc2:st.acc});
   K.wrap(x+w/2,y+52,L[i],w-24,{sz:13.5,b:1,an:'middle',lh:17});
   if(L2[i])K.wrap(x+w/2,y+h-40,L2[i],w-20,{sz:11,it:1,an:'middle',c:st.dim,lh:14});
  });
  path.push([x,cy],[x+w,cy]);
  if(i<n-1){
   const ax=x+w,bx=x+w+gap;
   const aa=c.m==='once'?rv(K,t,i+1):1;
   K.fade(aa,()=>K.arr(ax+3,cy,bx-3,cy,{c:st.dim,lw:2,head:8}));
  }
 }
 if(c.m==='loop'){
  const pts=[];for(let i=0;i<n;i++){const x=x0+i*(w+gap);pts.push([x,cy],[x+w,cy]);}
  K.flow(pts,t,{c:st.acc3,n:4,sp:.14,r:4,glow:10});
 }
 if(c.m==='once'){const s=K.seq(t,n,1.2,.4);K.stepsDots(460,470,n,s.done?n-1:s.i);}
};

/* ---- eqnboard: numbered derivation lines ---- */
D.eqnboard=function(K,t,c){
 const L=c.L,n=L.length,st=K.st;
 const y0=150,lh=Math.min(66,380/n);
 K.line(84,y0-16,84,y0+(n-1)*lh+22,{c:K.alpha(st.ink,.25),lw:2,clean:1});
 for(let i=0;i<n;i++){
  const a=c.m==='once'?rv(K,t,i):1;
  const y=y0+i*lh;
  K.fade(a,()=>{
   K.chip(60,y+2,String(i+1),{sz:12,fill:K.alpha(st.acc,.12)});
   K.txt(108,y+7,L[i],{sz:17.5,b:1,maxW:840});
  });
  if(c.m==='once'){
   const s=K.seq(t,n,1.2,.4);
   if(!s.done&&s.i===i){
    const p=clamp(s.p*1.4,0,1);
    K.line(108,y+18,108+820*p,y+18,{c:K.alpha(st.acc,.5),lw:2,clean:1});
   }
  }
 }
};

/* ---- compare: side-by-side columns ---- */
D.compare=function(K,t,c){
 const L=c.L,B=c.B,n=L.length,st=K.st;
 const gap=24,w=(920-(n-1)*gap)/n,x0=40,y=140,h=352;
 const cols=[st.acc,st.acc2,st.acc3];
 for(let i=0;i<n;i++){
  const x=x0+i*(w+gap),cc=cols[i%3];
  K.rect(x,y,w,h,{fill:st.card,c:K.alpha(cc,.7),lw:2,r:12,clean:1});
  K.rect(x,y,w,44,{fill:K.alpha(cc,K.dark?.2:.12),c:K.alpha(cc,.7),lw:2,r:12,clean:1});
  K.txt(x+w/2,y+28,L[i],{sz:14.5,b:1,an:'middle',c:cc,maxW:w-16});
  let yy=y+72;
  (B[i]||[]).forEach(b=>{
   K.dot(x+20,yy-4,3.2,cc);
   yy=K.wrap(x+34,yy,b,w-52,{sz:12.8,lh:16.5})+12;
  });
 }
};

/* ---- tree: root -> branches -> leaves ---- */
D.tree=function(K,t,c){
 const st=K.st,ch=c.ch,lf=c.lf||[],n=ch.length;
 const rw=300,rx=500-rw/2,ry=132;
 const aRoot=c.m==='once'?K.on(t,.2,.6):1;
 const cw=Math.min(280,(920-(n-1)*30)/n),gap=(920-n*cw)/(n-1);
 const cy=268,chh=64;
 K.fade(aRoot,()=>K.box(rx,ry,rw,56,c.root,{acc:st.acc,sz:15}));
 for(let i=0;i<n;i++){
  const x=40+i*(cw+gap),cx=x+cw/2;
  const aB=c.m==='once'?K.on(t,1.2+i*.5,.6):1;
  K.fade(aB,()=>{
   K.path([[500,ry+56],[500,ry+86],[cx,ry+86],[cx,cy]],{c:K.alpha(st.ink,.55),lw:1.8});
   K.box(x,cy,cw,chh,ch[i],{acc:i%2?st.acc2:st.acc,sz:13.5});
  });
  if(lf[i]){
   const aL=c.m==='once'?K.on(t,2.6+i*.5,.6):1;
   K.fade(aL,()=>{
    K.line(cx,cy+chh,cx,cy+chh+18,{c:K.alpha(st.ink,.4),lw:1.4,clean:1});
    K.wrap(cx,cy+chh+36,lf[i],cw-8,{sz:12,it:1,an:'middle',c:st.dim,lh:15.5});
   });
  }
 }
};

/* ---- quad: 2x2 concept cards ---- */
D.quad=function(K,t,c){
 const L=c.L,Dd=c.D||[],st=K.st;
 const w=448,h=168,gap=24,x0=40,y0=140;
 const cols=[st.acc,st.acc2,st.acc3,st.acc];
 for(let i=0;i<4;i++){
  const x=x0+(i%2)*(w+gap),y=y0+Math.floor(i/2)*(h+gap),cc=cols[i];
  const a=c.m==='once'?rv(K,t,i,.9):1;
  K.fade(a,()=>{
   K.rect(x,y,w,h,{fill:st.card,c:K.alpha(cc,.65),lw:2,r:12,clean:1});
   K.rect(x,y,6,h,{fill:cc,c:cc,lw:0,r:3,clean:1});
   K.txt(x+24,y+34,L[i],{sz:15.5,b:1,c:cc,maxW:w-44});
   K.wrap(x+24,y+62,Dd[i]||'',w-48,{sz:12.8,lh:17,c:st.ink});
  });
 }
};

/* ---- ladder: numbered steps + detail panel ---- */
D.ladder=function(K,t,c){
 const L=c.L,Dd=c.D||[],n=L.length,st=K.st;
 const s=c.m==='once'?K.seq(t,n,1.2,.4):{i:n-1,p:1,done:true};
 const act=s.done?n-1:s.i;
 K.ladder(60,150,430,L,{active:act,nums:true,sh:Math.min(62,340/n),sz:13});
 const x=540,w=400;
 K.rect(x,150,w,330,{fill:st.card,c:K.alpha(st.acc,.6),lw:2,r:12,clean:1});
 K.caps(x+22,180,'STEP '+(act+1)+' OF '+n,{c:st.acc,sz:10});
 K.wrap(x+22,212,L[act],w-44,{sz:16.5,b:1,lh:21});
 K.line(x+22,268,x+w-22,268,{c:K.alpha(st.ink,.2),lw:1.2,clean:1});
 K.wrap(x+22,296,Dd[act]||'',w-44,{sz:13.5,it:1,c:st.dim,lh:19});
 if(c.m==='once')K.stepsDots(x+22,452,n,act);
};

/* ---- table: rows build one by one ---- */
D.table=function(K,t,c){
 const rows=c.rows,cw=c.cw,sz=c.sz||13,rh=c.rh||44,st=K.st;
 const tw=cw.reduce((a,b)=>a+b,0),x=(1000-tw)/2,y=150;
 let shown=rows.length;
 if(c.m==='once'){const s=K.seq(t,rows.length,1.0,.3);shown=s.done?rows.length:clamp(s.i+1,1,rows.length);}
 K.tbl(x,y,cw,rows.slice(0,shown),{sz,rh});
 if(c.m==='once'&&!K.seq(t,rows.length,1.0,.3).done){
  const yy=y+(shown-1)*rh;
  K.line(x,yy+rh,x+tw,yy+rh,{c:st.acc,lw:2.4,clean:1});
 }
};

/* ---- matrix: augmented matrix with pivot highlights ---- */
D.matrix=function(K,t,c){
 const rows=c.rows,hl=c.hl||[],st=K.st;
 const cell=62,rh=48,nr=rows.length,nc=rows[0].length;
 const w=nc*cell,x=500-w/2+30,y=190;
 let shown=hl.length;
 if(c.m==='once'){const s=K.seq(t,hl.length+1,1.1,.4);shown=s.done?hl.length:clamp(s.i,0,hl.length);}
 const hlSet={};hl.slice(0,shown).forEach(p=>hlSet[p[0]+','+p[1]]=1);
 if(c.cl)c.cl.forEach((l,i)=>{if(l)K.txt(x+i*cell+cell/2,y-16,l,{sz:13,it:1,an:'middle',c:st.dim});});
 if(c.rl)c.rl.forEach((l,i)=>{if(l)K.txt(x-34,y+i*rh+rh/2+5,l,{sz:13,it:1,an:'end',c:st.dim});});
 K.matrix(x,y,rows,{cell,rh,mono:1,sz:16,hl:(r,cc)=>hlSet[r+','+cc]});
 if(nc>3){const bx=x+(nc-1)*cell;K.line(bx,y-6,bx,y+nr*rh+6,{c:K.alpha(st.ink,.5),lw:1.4,dash:[5,4],clean:1});}
 if(c.rr){
  const a=c.m==='once'?K.on(t,.4+hl.length*1.1,.7):1;
  K.fade(a,()=>K.chip(x+w/2,y+nr*rh+44,c.rr,{sz:14}));
 }
};

/* ---- graph2d: function plot with annotations ---- */
D.graph2d=function(K,t,c){
 const st=K.st,f=FNS[c.fn]||(x=>x),f2=c.fn2?FNS[c.fn2]:null;
 const x=110,y=140,w=780,h=320;
 const M=K.map(c.xr,c.yr,x,y,w,h);
 K.axes(x,y,w,h,{xl:c.ax,yl:c.ay});
 if(c.yr[0]<0&&c.yr[1]>0)K.line(x,M.Y(0),x+w,M.Y(0),{c:K.alpha(st.ink,.3),lw:1.2,dash:[4,4],clean:1});
 if(c.xr[0]<0&&c.xr[1]>0)K.line(M.X(0),y,M.X(0),y+h,{c:K.alpha(st.ink,.3),lw:1.2,dash:[4,4],clean:1});
 const N=160,a=c.xr[0],b=c.xr[1];
 const pts=[];for(let i=0;i<=N;i++){const v=a+(b-a)*i/N;pts.push([M.X(v),M.Y(clamp(f(v),c.yr[0],c.yr[1]))]);}
 if(c.m==='once'){
  const p=K.mot.ezo(clamp(t/3.8,0,1));
  const part=K.mot.ppart(pts,p);
  K.curve(part,{c:st.acc,lw:2.8});
  if(f2){const pts2=[];for(let i=0;i<=N;i++){const v=a+(b-a)*i/N;pts2.push([M.X(v),M.Y(clamp(f2(v),c.yr[0],c.yr[1]))]);}
   K.fade(K.on(t,3.2,.8),()=>K.curve(pts2,{c:st.acc2,lw:2,dash:[7,5]}));}
 }else{
  K.curve(pts,{c:st.acc,lw:2.8});
  if(f2){const pts2=[];for(let i=0;i<=N;i++){const v=a+(b-a)*i/N;pts2.push([M.X(v),M.Y(clamp(f2(v),c.yr[0],c.yr[1]))]);}
   K.curve(pts2,{c:st.acc2,lw:2,dash:[7,5]});}
 }
 if(c.m==='loop'){
  const p=K.loop(t,7);const q=K.mot.ppoint(pts,p);
  K.line(q[0],q[1],q[0],y+h,{c:K.alpha(st.acc3,.5),lw:1.2,dash:[3,3],clean:1});
  K.dot(q[0],q[1],5,st.acc3,12);
 }
 (c.an||[]).forEach(an=>{
  const aA=c.m==='once'?K.on(t,4.2,.8):1;
  K.fade(aA,()=>{
   const X=M.X(an.x),Y=M.Y(an.y);
   K.dot(X,Y,4.5,st.acc2,8);
   const tx=X+(an.dx||0),ty=Y+(an.dy||0);
   K.line(X,Y,tx,ty,{c:K.alpha(st.dim,.8),lw:1.1,dash:[3,3],clean:1});
   K.txt(tx+(an.dx<0?-6:an.dx>0?6:0),ty+(an.dy<0?-4:12),an.l,{sz:12.5,it:1,c:st.ink,an:an.dx<0?'end':an.dx>0?'start':'middle',maxW:340});
  });
 });
};

/* ---- wave: travelling waves stacked ---- */
D.wave=function(K,t,c){
 const st=K.st,ws=c.ws,amp=c.amp||80;
 const n=ws.length,bandH=Math.min(170,360/n);
 ws.forEach((wsx,i)=>{
  const ym=170+i*bandH+bandH/2-30;
  const col=i===0?st.acc:(i===1?st.acc2:st.acc3);
  K.caps(90,ym-amp-14,wsx.l||('wave '+(i+1)),{c:col,sz:10.5});
  K.line(80,ym,920,ym,{c:K.alpha(st.ink,.2),lw:1,dash:[3,4],clean:1});
  K.wave(80,920,ym,amp*(wsx.a==null?1:wsx.a),wsx.k||1.5,2.2,t,{c:col,w:2.8,ph:wsx.ph||0,fill:col,fa:.07});
 });
 if(c.dimA){K.txt(920,150,'E ⊥ B ⊥ v',{sz:12,it:1,an:'end',c:st.dim});}
};

/* ---- rings: Newton's rings apparatus + pattern ---- */
D.rings=function(K,t,c){
 const st=K.st;
 /* left: cross-section */
 K.rect(70,392,380,26,{fill:K.alpha(st.acc2,.15),c:st.ink,lw:2,clean:1});
 K.txt(260,436,'optically flat glass plate',{sz:12,it:1,an:'middle',c:st.dim});
 K.curve([[90,392],[170,330],[260,308],[350,330],[430,392]],{c:st.ink,lw:2.6});
 K.line(90,392,90,300,{c:st.ink,lw:2.2,clean:1});K.line(430,392,430,300,{c:st.ink,lw:2.2,clean:1});
 K.curve([[90,300],[260,278],[430,300]],{c:st.ink,lw:2.2});
 K.txt(260,262,'plano-convex lens (radius R)',{sz:12.5,it:1,an:'middle',c:st.dim});
 K.leader(330,378,470,350,'air film, thickness t',{c:st.dim});
 /* incident + reflected ray, animated */
 const ray=[[260,120],[260,308]];
 K.line(260,120,260,300,{c:K.alpha(st.acc,.5),lw:1.6,dash:[5,4],clean:1});
 K.flow(ray,t,{c:st.acc,n:2,sp:.35,r:4,glow:10});
 K.arr(286,300,286,140,{c:st.acc2,lw:1.8,head:7,dash:[5,4]});
 K.txt(300,150,'reflected',{sz:11.5,it:1,c:st.acc2});
 K.txt(260,108,'monochromatic light λ',{sz:12.5,b:1,an:'middle'});
 /* right: ring pattern */
 const cx=700,cy=300,R=150;
 K.circ(cx,cy,R+14,{fill:st.card,c:K.alpha(st.ink,.5),lw:2,clean:1});
 K.circ(cx,cy,R,{fill:K.alpha(st.acc3,.28),c:'none',lw:0,clean:1});
 K.dot(cx,cy,9,st.ink);
 for(let n=1;n<=7;n++){
  const r=R*Math.sqrt(n/8);
  K.circ(cx,cy,r,{c:K.alpha(st.ink,.85),lw:5,clean:1});
 }
 K.caps(cx,cy-R-30,'REFLECTED PATTERN',{an:'middle',c:st.acc,sz:10});
 K.leader(cx+R*Math.sqrt(3/8),cy,cx+R+40,cy+120,'dark rings: Dₙ² = 4nλR',{c:st.dim});
 K.txt(cx,cy+R+40,'centre dark — λ/2 phase change on reflection',{sz:12,it:1,an:'middle',c:st.dim,maxW:360});
};

/* ---- fiber: TIR zig-zag in a fibre ---- */
D.fiber=function(K,t,c){
 const st=K.st;
 const x0=270,x1=950,yc=300,core=44;
 K.rect(x0,yc-core-30,x1-x0,core*2+60,{fill:K.alpha(st.acc2,.1),c:K.alpha(st.ink,.6),lw:1.6,clean:1});
 K.rect(x0,yc-core,x1-x0,core*2,{fill:K.alpha(st.acc3,.14),c:st.acc,lw:2,clean:1});
 K.txt(610,yc-core-44,'cladding  n₂',{sz:13,b:1,an:'middle',c:st.acc2});
 K.txt(610,yc+4,'core  n₁  (n₁ > n₂)',{sz:13,b:1,an:'middle',c:st.acc});
 /* acceptance cone */
 K.path([[120,yc],[x0,yc-core-26]],{c:K.alpha(st.dim,.7),lw:1.4,dash:[5,4]});
 K.path([[120,yc],[x0,yc+core+26]],{c:K.alpha(st.dim,.7),lw:1.4,dash:[5,4]});
 K.arc(120,yc,52,-.42,.42,{c:st.acc3,lw:2});
 K.txt(150,yc-60,'acceptance cone θ₀',{sz:12,it:1,c:st.dim});
 K.dot(120,yc,6,st.acc,10);
 K.txt(120,yc+40,'source',{sz:12,it:1,an:'middle',c:st.dim});
 /* zig-zag ray */
 const pts=[[120,yc],[x0,yc-20]];
 let up=true;
 for(let x=x0+110;x<x1-20;x+=110){pts.push([x,up?yc-core+6:yc+core-6]);up=!up;}
 pts.push([x1-10,up?yc-core+6:yc+core-6]);
 K.path(pts,{c:K.alpha(st.acc,.4),lw:1.6});
 K.flow(pts,t,{c:st.acc,n:3,sp:.16,r:4.5,glow:12});
 /* critical angle marker at first bounce */
 const bx=x0+110,by=yc-core+6;
 K.line(bx,by-26,bx,by+30,{c:K.alpha(st.ink,.4),lw:1.2,dash:[3,3],clean:1});
 K.arc(bx,by,30,Math.PI/2,Math.PI/2+.7,{c:st.acc2,lw:1.8});
 K.txt(bx+40,by-30,'θ > θc → total internal reflection',{sz:12,it:1,c:st.acc2});
};

/* ---- area: integration region with sweeping element ---- */
D.area=function(K,t,c){
 const st=K.st,x=140,y=150,w=560,h=310;
 const M=K.map(c.xr,c.yr,x,y,w,h);
 K.axes(x,y,w,h,{xl:c.ax,yl:c.ay});
 const p=K.loop(t,6);
 if(c.shape==='rect'){
  const X0=M.X(0.15),X1=M.X(1.35),Y0=M.Y(1.35),Y1=M.Y(0.15);
  K.rect(X0,Y0,X1-X0,Y1-Y0,{fill:K.alpha(st.acc,.12),c:st.acc,lw:2,clean:1});
  const sx=X0+(X1-X0)*p;
  K.rect(sx,Y0,14,Y1-Y0,{fill:K.alpha(st.acc3,.4),c:st.acc3,lw:1.4,clean:1});
  K.txt(sx+7,Y0-12,'dx',{sz:12,it:1,an:'middle',c:st.acc3});
  K.txt(X1+24,(Y0+Y1)/2,'strip of width dx',{sz:12.5,it:1,c:st.dim});
  K.txt(X1+24,(Y0+Y1)/2+18,'sweeps across R',{sz:12.5,it:1,c:st.dim});
 }else if(c.shape==='between'){
  const f1=v=>v,f2=v=>v*v/1.4;
  const pts=[];for(let i=0;i<=80;i++){const v=1.4*i/80;pts.push([M.X(v),M.Y(f1(v))]);}
  for(let i=80;i>=0;i--){const v=1.4*i/80;pts.push([M.X(v),M.Y(f2(v))]);}
  K.path(pts,{close:1,fill:K.alpha(st.acc,.12),c:st.acc,lw:2});
  K.plot(f1,M,0,1.4,{c:st.acc2,lw:2});
  K.plot(f2,M,0,1.4,{c:st.acc3,lw:2});
  K.txt(M.X(1.05),M.Y(1.2),'y = x',{sz:12.5,it:1,c:st.acc2});
  K.txt(M.X(1.2),M.Y(0.72),'y = x²/1.4',{sz:12.5,it:1,c:st.acc3});
  const horiz=c.ord==='dxdy';
  if(horiz){
   const v=0.15+1.1*p,yy=M.Y(v);
   const xl=v, xr2=Math.sqrt(1.4*v);
   K.line(M.X(xl),yy,M.X(xr2),yy,{c:st.acc3,lw:8});
   K.txt(M.X(xr2)+16,yy+4,'horizontal strip (dx dy)',{sz:12,it:1,c:st.acc3});
  }else{
   const v=0.15+1.1*p,xx=M.X(v);
   K.line(xx,M.Y(f1(v)),xx,M.Y(f2(v)),{c:st.acc3,lw:8});
   K.txt(xx+12,M.Y(1.3),'vertical strip (dy dx)',{sz:12,it:1,c:st.acc3});
  }
 }else{ /* polar */
  const cx=M.X(0.7),cy=M.Y(0.7),R=Math.min(w,h)*.42;
  K.circ(cx,cy,R,{fill:K.alpha(st.acc,.1),c:st.acc,lw:2,clean:1});
  const a0=-Math.PI/2,a1=a0+TAU*p;
  K.path([[cx,cy],[cx+Math.cos(a0)*R,cy+Math.sin(a0)*R]],{c:K.alpha(st.ink,.4),lw:1.4});
  K.path([[cx,cy],[cx+Math.cos(a1)*R,cy+Math.sin(a1)*R]],{c:st.acc3,lw:2.4});
  K.arc(cx,cy,R*.4,a0,a1,{c:st.acc3,lw:2});
  K.txt(cx+Math.cos(a1)*(R+22),cy+Math.sin(a1)*(R+22),'θ sweeps 0 → 2π',{sz:12.5,it:1,c:st.acc3,an:'middle'});
  K.txt(cx,cy+R+34,'dA = r dr dθ',{sz:13.5,b:1,an:'middle',c:st.acc});
 }
 K.txt(760,200,'the region R is fixed;',{sz:13.5,it:1,c:st.dim});
 K.txt(760,222,'only the slicing moves',{sz:13.5,it:1,c:st.dim});
};

/* ---- blocks: block diagram with feedback ---- */
D.blocks=function(K,t,c){
 const L=c.L,n=L.length,st=K.st;
 const gap=46,w=(920-(n-1)*gap)/n,y=190,h=120,x0=40,cy=y+h/2;
 const fwd=[];
 for(let i=0;i<n;i++){
  const x=x0+i*(w+gap);
  const a=c.m==='once'?rv(K,t,i):1;
  K.fade(a,()=>{
   K.box(x,y,w,h,L[i],{acc:i===Math.floor(n/2)?st.acc:st.acc2,sz:13.5});
  });
  fwd.push([x,cy],[x+w,cy]);
  if(i<n-1)K.fade(c.m==='once'?rv(K,t,i+1):1,()=>K.arr(x+w+4,cy,x+w+gap-4,cy,{c:st.dim,lw:2,head:8}));
 }
 if(c.fb){
  const fy=y+h+70;
  const fb=[[x0+(n-1)*(w+gap)+w/2,y+h],[x0+(n-1)*(w+gap)+w/2,fy],[x0+w/2,fy],[x0+w/2,y+h]];
  K.fade(c.m==='once'?K.on(t,.4+n*1.2,.7):1,()=>{
   K.path(fb,{c:K.alpha(st.acc3,.8),lw:1.8,dash:[6,5]});
   K.ahead(x0+w/2,y+h+2,-Math.PI/2,8,st.acc3);
   K.txt(500,fy+22,c.fb,{sz:12.5,it:1,an:'middle',c:st.acc3,maxW:860});
  });
  if(c.m==='loop')K.flow(fb,t,{c:st.acc3,n:2,sp:.12,r:3.5,glow:8});
 }
 if(c.m==='loop')K.flow(fwd,t,{c:st.acc,n:3,sp:.15,r:4,glow:10});
};

/* ---- stack: layered structure ---- */
D.stack=function(K,t,c){
 const L=c.L,Dd=c.D||[],n=L.length,st=K.st;
 const x=110,w=430,lh=72,y0=150;
 for(let i=0;i<n;i++){
  const y=y0+i*lh;
  const a=c.m==='once'?rv(K,t,i,.9):1;
  K.fade(a,()=>{
   const hot=i===Math.floor(n/2);
   K.rect(x,y,w,lh-10,{fill:hot?K.alpha(st.acc,.16):st.card,c:hot?st.acc:K.alpha(st.ink,.6),lw:hot?2.4:1.8,r:6,clean:1});
   K.txt(x+w/2,y+(lh-10)/2+5,L[i],{sz:13.5,b:1,an:'middle',maxW:w-20});
   K.line(x+w+14,y+(lh-10)/2,x+w+40,y+(lh-10)/2,{c:K.alpha(st.dim,.6),lw:1.2,clean:1});
   K.wrap(x+w+52,y+18,Dd[i]||'',330,{sz:12,it:1,c:st.dim,lh:15.5});
  });
 }
 if(c.m==='loop'){
  const mid=y0+Math.floor(n/2)*lh+(lh-10)/2;
  const pts=[[x+30,mid],[x+w-30,mid]];
  K.flow(pts,t,{c:st.acc3,n:3,sp:.3,r:4,glow:12});
  K.dot(x+w/2,mid,7+2*Math.sin(t*3),st.acc,14);
 }
};

/* ---- radial: hub and spokes ---- */
D.radial=function(K,t,c){
 const L=c.L,n=L.length,st=K.st;
 const cx=500,cy=300,R=205;
 K.node(cx,cy,62,c.mid,{sz:15,fill:K.alpha(st.acc,.12),c:st.acc});
 for(let i=0;i<n;i++){
  const a=-Math.PI/2+TAU*i/n;
  const sx=cx+Math.cos(a)*R,sy=cy+Math.sin(a)*R;
  const bw=252,bh=66;
  const bx=clamp(sx-bw/2,20,980-bw),by=clamp(sy-bh/2,120,470-bh);
  K.line(cx+Math.cos(a)*66,cy+Math.sin(a)*66,sx-Math.cos(a)*20,sy-Math.sin(a)*20,{c:K.alpha(st.ink,.45),lw:1.6,clean:1});
  K.box(bx,by,bw,bh,L[i],{acc:i%2?st.acc2:st.acc,sz:12.2});
  if(c.m==='loop'){
   const sp=[[cx+Math.cos(a)*70,cy+Math.sin(a)*70],[sx-Math.cos(a)*24,sy-Math.sin(a)*24]];
   K.flow(sp,t,{c:i%2?st.acc2:st.acc,n:1,sp:.25,r:3.5,glow:8,ph:i/n});
  }
 }
 if(c.m==='loop')K.dot(cx,cy,4+1.5*Math.sin(t*2.4),st.acc3,10);
};

/* ---- bands: metal / semiconductor / insulator ---- */
D.bands=function(K,t,c){
 const L=c.L,G=c.G,T=c.T,st=K.st;
 const w=280,gap=40,x0=60,y=150,h=330;
 for(let i=0;i<3;i++){
  const x=x0+i*(w+gap);
  K.rect(x,y,w,h,{fill:st.card,c:K.alpha(st.ink,.5),lw:1.8,r:10,clean:1});
  K.txt(x+w/2,y+30,L[i],{sz:14.5,b:1,an:'middle',c:[st.acc,st.acc2,st.acc3][i]});
  const vbY=y+h-70,cbH=52;
  const gapPx=G[i]===0?0:Math.min(150,G[i]*28);
  const cbY=vbY-gapPx-cbH;
  /* valence band — filled */
  K.rect(x+30,vbY,w-60,52,{fill:K.alpha(st.acc2,.3),c:st.acc2,lw:2,clean:1});
  K.hatch(x+30,vbY,w-60,52,{c:K.alpha(st.acc2,.5),step:6});
  K.txt(x+w/2,vbY+30,'valence band (full',{sz:11.5,an:'middle',c:st.ink});
  /* conduction band */
  if(G[i]===0){
   K.rect(x+30,vbY-26,w-60,52,{fill:K.alpha(st.acc,.12),c:st.acc,lw:2,clean:1});
   K.txt(x+w/2,vbY-26+20,'conduction band',{sz:11.5,an:'middle',c:st.ink});
   K.txt(x+w/2,vbY-52,'bands overlap',{sz:11.5,it:1,an:'middle',c:st.dim});
  }else{
   K.rect(x+30,cbY,w-60,cbH,{fill:K.alpha(st.acc,.08),c:st.acc,lw:2,clean:1});
   K.txt(x+w/2,cbY+24,'conduction band',{sz:11.5,an:'middle',c:st.ink});
   K.dim(x+w-14,cbY+cbH,x+w-14,vbY,'E_g',{c:st.acc3});
   K.txt(x+w/2,(cbY+cbH+vbY)/2+4,T[i],{sz:12,b:1,an:'middle',c:st.acc3,maxW:w-70});
  }
  K.txt(x+w/2,y+h+24,G[i]===0?'electrons move freely':(G[i]<2?'heat / doping bridges the gap':'almost no carriers at 300 K'),{sz:11.5,it:1,an:'middle',c:st.dim,maxW:w});
 }
};

/* ---- bars: animated bar chart ---- */
D.bars=function(K,t,c){
 const L=c.L,V=c.V,T=c.T||[],st=K.st,n=L.length;
 const x=120,y=170,w=760,h=290,max=c.vmax||Math.max.apply(null,V);
 K.line(x,y+h,x+w,y+h,{c:K.alpha(st.ink,.6),lw:1.8,clean:1});
 const bw=w/n*.56;
 for(let i=0;i<n;i++){
  const cx=x+w*(i+.5)/n;
  const a=c.m==='once'?K.on(t,.4+i*.9,.8):1;
  const bh=h*V[i]/max*a;
  let col=st.acc;
  const m=String(T[i]||'').match(/(\d{3})\s*nm/);
  if(m)col=wl2rgb(+m[1]);
  K.fade(Math.min(1,a*1.4),()=>{
   K.rr(cx-bw/2,y+h-bh,bw,bh,4);ctxFill(K,col);
   K.txt(cx,y+h+20,L[i],{sz:12,an:'middle',c:st.dim});
   if(a>.95)K.txt(cx,y+h-bh-10,T[i]||V[i],{sz:12,b:1,an:'middle',c:st.ink});
  });
 }
 K.txt(x-10,y-16,'absorption peak',{sz:12,it:1,c:st.dim,an:'start'});
};
function ctxFill(K,col){const ctx=K.ctx;ctx.save();ctx.fillStyle=col;ctx.fill();ctx.restore();}

/* ---- hall: Hall effect strip ---- */
D.hall=function(K,t,c){
 const st=K.st;
 const x=200,y=230,w=560,h=150;
 K.rect(x,y,w,h,{fill:K.alpha(st.acc2,.1),c:st.ink,lw:2.2,clean:1});
 /* B field into page */
 for(let r=0;r<3;r++)for(let cc=0;cc<8;cc++){
  const bx=x+40+cc*68,by=y+30+r*45;
  K.circ(bx,by,9,{c:K.alpha(st.dim,.7),lw:1.3,clean:1});
  K.line(bx-5,by-5,bx+5,by+5,{c:K.alpha(st.dim,.7),lw:1.3,clean:1});
  K.line(bx-5,by+5,bx+5,by-5,{c:K.alpha(st.dim,.7),lw:1.3,clean:1});
 }
 K.txt(x+w+24,y+30,'B into page',{sz:12.5,it:1,c:st.dim});
 /* current dots drifting with upward deflection */
 for(let i=0;i<6;i++){
  const p=K.loop(t,4,i/6);
  const px=x+10+p*(w-20),py=y+h/2-26*Math.sin(p*Math.PI);
  K.dot(px,py,4.5,st.acc,10);
 }
 K.arr(x-70,y+h/2,x-12,y+h/2,{c:st.acc,lw:2.4,head:9,label:'I',lc:st.acc,lo:-16});
 /* charge accumulation */
 for(let i=0;i<7;i++){K.txt(x+50+i*76,y+16,'+',{sz:14,b:1,an:'middle',c:st.acc3});K.txt(x+50+i*76,y+h-8,'−',{sz:14,b:1,an:'middle',c:st.acc2});}
 /* Hall voltage meter */
 K.line(x+w/2,y,x+w/2,y-40,{c:st.ink,lw:1.8,clean:1});
 K.line(x+w/2,y+h,x+w/2,y+h+40,{c:st.ink,lw:1.8,clean:1});
 K.meter(x+w/2,y-62,24,'V',{sz:13});
 K.txt(x+w/2+40,y-58,'V_H across the strip',{sz:12.5,it:1,c:st.dim});
 K.arr(x+w/2+60,y+h/2+10,x+w/2+60,y+h/2-40,{c:st.acc3,lw:1.8,head:7,label:'F = qv×B',lc:st.acc3,lo:60});
 K.txt(500,470,'carriers pushed sideways until the electric force balances the magnetic force',{sz:12.5,it:1,an:'middle',c:st.dim,maxW:860});
};

/* ---- statboard: three big statistics ---- */
D.statboard=function(K,t,c){
 const L=c.L,st=K.st,n=L.length,big=c.big||28;
 const gap=30,w=(920-(n-1)*gap)/n,y=170,h=280;
 for(let i=0;i<n;i++){
  const x=40+i*(w+gap);
  const a=c.m==='once'?rv(K,t,i,.9):1;
  K.fade(a,()=>{
   K.rect(x,y,w,h,{fill:st.card,c:K.alpha(st.ink,.55),lw:2,r:12,clean:1});
   K.caps(x+w/2,y+36,L[i][0],{an:'middle',c:[st.acc,st.acc2,st.acc3][i],sz:10.5});
   K.txt(x+w/2,y+110,L[i][1],{sz:big,b:1,an:'middle',c:st.ink,maxW:w-24});
   K.line(x+30,y+140,x+w-30,y+140,{c:K.alpha(st.ink,.2),lw:1.2,clean:1});
   K.wrap(x+w/2,y+172,L[i][2],w-44,{sz:12.8,it:1,an:'middle',c:st.dim,lh:17});
  });
 }
};

/* ---- well: particle in a box / tunnelling barrier ---- */
D.well=function(K,t,c){
 const st=K.st;
 if(c.kind==='barrier'){
  const y0=430,x0=110,x1=890;
  K.line(x0,y0,x1,y0,{c:K.alpha(st.ink,.6),lw:1.8,clean:1});
  const b0=430,b1=570,bTop=210;
  K.rect(b0,bTop,b1-b0,y0-bTop,{fill:K.alpha(st.acc3,.18),c:st.acc3,lw:2.2,clean:1});
  K.txt((b0+b1)/2,bTop-14,'V₀ barrier',{sz:13,b:1,an:'middle',c:st.acc3});
  K.txt((b0+b1)/2,y0+22,'width a',{sz:12,it:1,an:'middle',c:st.dim});
  const ym=330;
  K.line(x0,ym,b0,ym,{c:K.alpha(st.ink,.2),lw:1,dash:[3,4],clean:1});
  K.wave(x0,b0,ym,42,3,0,0,{c:st.acc,w:2.6});
  /* decaying inside */
  ctxSave(K);const ctx=K.ctx;
  ctx.strokeStyle=st.acc2;ctx.lineWidth=2.6;ctx.beginPath();
  for(let i=0;i<=60;i++){const x=b0+(b1-b0)*i/60;const y=ym-42*Math.exp(-2.2*(x-b0)/(b1-b0));i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
  ctx.stroke();ctxRestore(K);
  K.wave(b1,x1,ym,13,3,0,0,{c:st.acc2,w:2.6});
  K.txt(260,ym-66,'incident ψ',{sz:12.5,it:1,an:'middle',c:st.acc});
  K.txt((b0+b1)/2,ym-60,'e^{−κx} decay',{sz:12,it:1,an:'middle',c:st.acc2});
  K.txt(730,ym-40,'transmitted ψ (smaller)',{sz:12.5,it:1,an:'middle',c:st.acc2});
  K.txt(500,150,'E < V₀ — classically forbidden, yet the wave leaks through',{sz:13.5,it:1,an:'middle',c:st.dim,maxW:880});
  return;
 }
 const lv=c.lv||3;
 const x0=170,x1=630,yBot=450,wallTop=140;
 K.line(x0,wallTop,x0,yBot,{c:st.ink,lw:5,clean:1});
 K.line(x1,wallTop,x1,yBot,{c:st.ink,lw:5,clean:1});
 K.line(x0,yBot,x1,yBot,{c:st.ink,lw:3,clean:1});
 K.hatch(x0-16,wallTop,16,yBot-wallTop,{step:7});
 K.hatch(x1,wallTop,16,yBot-wallTop,{step:7});
 K.txt((x0+x1)/2,yBot+26,'L',{sz:14,b:1,an:'middle'});
 K.txt(x0-26,wallTop+10,'V = ∞',{sz:12,it:1,an:'end',c:st.dim});
 for(let n=1;n<=lv;n++){
  const a=c.m==='once'?K.on(t,.4+(n-1)*1.3,.8):1;
  const yE=yBot-30*n*n;
  K.fade(a,()=>{
   K.line(x0+8,yE,x1-8,yE,{c:K.alpha(st.ink,.35),lw:1.4,dash:[4,4],clean:1});
   K.txt(x1+22,yE+4,'n = '+n+'   Eₙ ∝ '+n*n,{sz:12.5,b:1,c:[st.acc,st.acc2,st.acc3][n-1]});
   const pts=[];for(let i=0;i<=100;i++){const x=x0+8+(x1-x0-16)*i/100;pts.push([x,yE-24*Math.sin(n*Math.PI*i/100)]);}
   K.curve(pts,{c:[st.acc,st.acc2,st.acc3][n-1],lw:2.4});
  });
 }
 K.txt(760,200,'ψₙ = √(2/L) sin(nπx/L)',{sz:13.5,b:1,c:st.ink,maxW:220});
 K.txt(760,230,'only whole half-waves fit',{sz:12.5,it:1,c:st.dim,maxW:220});
 K.txt(760,252,'between the walls',{sz:12.5,it:1,c:st.dim,maxW:220});
};
function ctxSave(K){K.ctx.save();}
function ctxRestore(K){K.ctx.restore();}

/* ================= dispatcher ================= */
DR_FN=function(K,t,c){
 chrome(K,c);
 const d=D[c.a];
 if(d)d(K,t,c);
 else D.eqnboard(K,t,{L:[c.ti||'Diagram'],m:'still'});
 finish(K,c);
};
})();

export const ATLAS_STYLES = _EXPORT_STYLES;
export const E = (...args: Parameters<typeof E_FN>) => E_FN(...args);
export const DR = (K: any, t: number, cfg: any) => DR_FN(K, t, cfg);

export function drawAtlasScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  entry: AtlasEntry,
  t: number,
  seed: number,
  fitPad: number = 10
): void {
  const st = _EXPORT_STYLES[entry.st] || _EXPORT_STYLES.paper;
  ctx.save();
  ctx.fillStyle = st.bg;
  ctx.fillRect(0, 0, w, h);
  const pad = fitPad;
  const sc = Math.min((w - pad * 2) / 1000, (h - pad * 2) / 600);
  ctx.translate((w - 1000 * sc) / 2, (h - 600 * sc) / 2);
  ctx.scale(sc, sc);
  const K = KIT_FN(ctx, entry.st, seed);
  try {
    entry.f(K, t);
  } catch (err) {
    K.bg();
    K.head('DIAGRAM', String(err).slice(0, 80));
  }
  const fade = 1 - Math.min(t / 0.6, 1);
  if (fade > 0) {
    ctx.globalAlpha = fade;
    ctx.fillStyle = st.bg;
    ctx.fillRect(0, 0, 1000, 600);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
