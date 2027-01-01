// @ts-nocheck
import {
  COL, PI, sin, cos, sqrt, abs, exp, pow, lerp, v3, plane, axes,
  nd, ringPts, bx, tpos, zig, sineW, lab, ribbon, gam, arc, cylx, plot, rnd, pil,
  V3PackStep
} from './v3Helpers';

export function registerCfetEicPpsUhvAiPacks(
  PACK: Record<string, V3PackStep[]>,
  PACKCAM: Record<string, any>
) {
{
/* ---- pack: cfet.js ---- */

/* ---- cfet helpers (file-local; CF_ prefix) ---- */
const CF_tx=(B,x,y,s,o)=>B.T([x,y,0],s,Object.assign({sz:16},o||{}));
const CF_b=(B,x,y,s,o)=>B.T([x,y,0],s,Object.assign({sz:17,b:1},o||{}));
const CF_card=(B,x,y,w,h,c,a,d)=>B.P([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0]],{f:c,a:a==null?.22:a,c:c,w:1.2,d});
const CF_cells=(B,x0,y,vals,step,w,c,a,o)=>vals.forEach((v,k)=>{if(v===' ')return;CF_card(B,x0+k*step,y,w,.62,c,a);CF_tx(B,x0+k*step,y,v,Object.assign({sz:15,b:1},o||{}))});
const CF_pill=(B,x,y,w,s,c,sz,tc)=>{CF_card(B,x,y,w,.6,c,.3);B.T([x,y,0],s,{b:1,sz:sz||16,c:tc||COL.ink})};
const CF_arr=(B,x0,y0,x1,y1,c,w,d)=>B.A([x0,y0,0],[x1,y1,0],{c:c||COL.ink,w:w||2.2,d});
const CF_line=(B,x0,y0,x1,y1,c,w,d)=>B.L([[x0,y0,0],[x1,y1,0]],{c:c||COL.ink,w:w||2.2,d});
const CF_ring=(B,x,y,w,h,c,sw)=>B.L([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0],[x-w/2,y-h/2,0]],{c:c||COL.gold,w:sw||3});

PACK['cfet:0']=[
 {tp:0,t:'Classification: by working principle and by size',
  d:'Computers are classified two ways. By working principle: analog measures a continuous quantity, digital counts discrete values, hybrid does both, like an ICU monitor. By size and power: supercomputer for weather forecasting, mainframe for bank ledgers, mini for a department, micro for personal use, and embedded microcontrollers inside cars and washing machines. Exam tip: draw the tree with one example per leaf.',
  draw(B,i){
   CF_b(B,0,2,'COMPUTER',{sz:22});
   CF_line(B,0,1.75,0,1.5);CF_line(B,-2.9,1.5,3.3,1.5);CF_line(B,-2.9,1.5,-2.9,1.3);CF_line(B,3.3,1.5,3.3,1.3);
   CF_b(B,-2.9,1.05,'by working principle',{c:COL.teal});CF_b(B,3.3,1.05,'by size and power',{c:COL.gold});
   const LL=[['analog','thermometer',COL.teal],['digital','PCs, phones',COL.blue],['hybrid','ICU patient monitor',COL.green]],RL=[['supercomputer','weather forecasting',COL.red],['mainframe','bank ledgers',COL.gold],['mini','a department',COL.teal],['micro','cars, appliances',COL.blue]];
   CF_line(B,-2.9,.78,-5.6,.78);CF_line(B,-5.6,.78,-5.6,-1.5);CF_line(B,3.3,.78,.4,.78);CF_line(B,.4,.78,.4,-2.25);
   LL.forEach((l,k)=>{const y=.3-k*.9;CF_line(B,-5.6,y,-5.2,y);CF_card(B,-4,y,2.4,.68,l[2],.3);CF_b(B,-4,y,l[0],{sz:16});CF_tx(B,-1.3,y,l[1],{sz:14,c:COL.gray})});
   RL.forEach((l,k)=>{const y=.3-k*.85;CF_line(B,.4,y,.8,y);CF_card(B,2,y,2.4,.68,l[2],.3);CF_b(B,2,y,l[0],{sz:16});CF_tx(B,4.9,y,l[1],{sz:14,c:COL.gray})});
   CF_tx(B,0,-3.9,'by purpose: general-purpose (a PC) or special-purpose (an ATM, a washing machine)',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%7,y=k<3?.3-k*.9:.3-(k-3)*.85,x=k<3?-4:2;CF_ring(b,x,y,2.55,.8,COL.gold,3)});
  }},
 {tp:0,t:'Five functional units: the IPOS cycle',
  d:'A computer is five cooperating units. Input feeds data in; memory holds the program and data while they are processed; the CPU processes them through its control unit (directs traffic) and ALU (calculates and compares); output presents the result; storage keeps it permanently. Follow the arrows: Input → Process → Output → Storage (IPOS). Trap: storage is not memory; memory is temporary, storage is permanent.',
  draw(B,i){
   CF_card(B,0,1.7,3.6,.7,COL.blue,.3);CF_b(B,-.6,1.7,'MEMORY',{sz:17,c:COL.blue});CF_tx(B,2.6,1.7,'program + data',{sz:14,c:COL.gray,a:'left'});
   CF_card(B,0,0,4.4,1.7,COL.gray,.15);CF_b(B,1.9,.6,'CPU',{sz:17});
   CF_card(B,-1.1,-.15,1.9,.9,COL.teal,.3);CF_b(B,-1.1,.05,'control unit',{sz:15,c:COL.teal});CF_tx(B,-1.1,-.4,'directs traffic',{sz:13,c:COL.gray});
   CF_card(B,1.1,-.15,1.9,.9,COL.red,.3);CF_b(B,1.1,.05,'ALU',{sz:17,c:COL.red});CF_tx(B,1.1,-.4,'calculates',{sz:13,c:COL.gray});
   CF_card(B,-5,0,1.6,1.1,COL.green,.3);CF_b(B,-5,0,'Input',{sz:17,c:COL.green});CF_tx(B,-5,-.85,'keyboard, mouse',{sz:14,c:COL.gray});
   CF_card(B,5,0,1.6,1.1,COL.green,.3);CF_b(B,5,0,'Output',{sz:17,c:COL.green});CF_tx(B,5,-.85,'monitor, printer',{sz:14,c:COL.gray});
   CF_card(B,0,-2.4,3.6,.7,COL.gold,.3);CF_b(B,-.6,-2.4,'STORAGE',{sz:17,c:COL.gold});CF_tx(B,2.6,-2.4,'disk, SSD: permanent',{sz:14,c:COL.gray,a:'left'});
   CF_arr(B,-4.2,0,-2.2,0);CF_arr(B,2.2,0,4.2,0);
   CF_arr(B,-.5,.85,-.5,1.35,COL.blue);CF_arr(B,.5,1.35,.5,.85,COL.blue);CF_arr(B,-.5,-.85,-.5,-2.05,COL.gold);CF_arr(B,.5,-2.05,.5,-.85,COL.gold);
   CF_b(B,0,-3.4,'Input → Process → Output → Storage (IPOS)',{sz:18,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%4,u=(t/1.6)%1,S=[[[-5,0],[-2.2,0]],[[-.5,.85],[-.5,1.35]],[[2.2,0],[4.2,0]],[[-.5,-.85],[-.5,-2.05]]][k],p=u<.5?v3.lerp([S[0][0],S[0][1],0],[S[1][0],S[1][1],0],u*2):v3.lerp([S[1][0],S[1][1],0],[S[0][0],S[0][1],0],u*2-1);b.D(p,.16,{f:COL.red})});
  }},
 {tp:1,t:'CPU organisation: ALU, control unit, registers and buses',
  d:'Three blocks inside the CPU work together. The ALU does the arithmetic and logic. The control unit (CU) does no computing: it fetches and decodes instructions and sends timing signals, drawn dashed, to every other block. Registers (PC, IR, MAR, MDR, ACC) are tiny, fast stores. The CPU talks to memory and I/O over three buses: address (where), data (what) and control (when). Practise drawing it and naming the buses.',
  draw(B,i){
   CF_card(B,-4.6,.2,2.2,3.2,COL.blue,.25);CF_b(B,-4.6,1.3,'MEMORY',{c:COL.blue});CF_tx(B,-4.6,.8,'instructions',{sz:14,c:COL.gray});CF_tx(B,-4.6,.4,'+ data',{sz:14,c:COL.gray});
   CF_card(B,1.9,.2,6.4,3.6,COL.gray,.12);CF_b(B,-.8,1.5,'CPU',{sz:20});CF_tx(B,1.7,1.5,'registers (fastest storage)',{sz:15,c:COL.teal});
   ['PC','IR','MAR','MDR','ACC'].forEach((r,k)=>CF_pill(B,-.6+k*1.15,.9,.95,r,COL.teal,15));
   CF_card(B,.2,-.6,2.4,1.3,COL.red,.3);CF_b(B,.2,-.45,'ALU',{sz:19,c:COL.red});CF_tx(B,.2,-.95,'computes, compares',{sz:14,c:COL.gray});
   CF_card(B,3.6,-.6,2.4,1.3,COL.gold,.3);CF_b(B,3.6,-.45,'control unit',{sz:17,c:COL.gold});CF_tx(B,3.6,-.95,'decodes, times',{sz:14,c:COL.gray});
   CF_arr(B,2.4,-.6,1.5,-.6,COL.gold,2,[6,4]);CF_arr(B,3.6,.1,3.6,.55,COL.gold,2,[6,4]);CF_arr(B,.2,.1,.2,.55,COL.red,2);
   CF_arr(B,-1.3,.7,-3.5,.7,COL.red,2.4);CF_arr(B,-3.5,.1,-1.3,.1,COL.blue,2.4);CF_arr(B,-1.3,-.1,-3.5,-.1,COL.blue,2.4);CF_arr(B,-1.3,-.7,-3.5,-.7,COL.gold,2,[6,4]);
   CF_tx(B,-2.4,1.1,'address (where)',{sz:14,c:COL.red,b:1});CF_tx(B,-2.4,.4,'data (what)',{sz:14,c:COL.blue,b:1});CF_tx(B,-2.4,-1.1,'control (when)',{sz:14,c:COL.gold,b:1});
   CF_tx(B,1.9,-2.4,'ALU: arithmetic and logic',{sz:15,c:COL.red});CF_tx(B,1.9,-3.0,'CU: fetch, decode, timing signals',{sz:15,c:COL.gold});CF_tx(B,1.9,-3.6,'registers hold the instruction in hand',{sz:15,c:COL.teal});
   B.dyn((t,b)=>{const k=Math.floor(t/.9)%4,u=(t/.9)%1,P=[[-1.3,.7],[-3.5,.1],[-1.3,-.1],[-1.3,-.7]],Q=[[-3.5,.7],[-1.3,.1],[-3.5,-.1],[-3.5,-.7]];b.D(v3.lerp([P[k][0],P[k][1],0],[Q[k][0],Q[k][1],0],u),.13,{f:COL.ink});CF_ring(b,-2.4,[1.1,.4,.4,-1.1][k],[2.3,1.7,1.7,2.1][k],.4,COL.ink,2.5)});
  }},
 {tp:2,t:'Memory hierarchy: a pyramid with typical access times',
  d:'The pyramid ranks memory by how close it sits to the CPU. Registers (inside the CPU, under 1 ns) → cache, SRAM, a few ns → main memory, DRAM, about 100 ns → SSD or hard disk, microseconds to milliseconds → tape or archive, seconds. Going up, each level is faster, smaller and costlier per byte; going down, bigger and cheaper. Draw it with five levels named and one typical time each; times are orders of magnitude.',
  draw(B,i){
   const L=[['registers','under 1 ns','hundreds of bytes',COL.red],['cache (SRAM)','1–10 ns','KB to MB',COL.gold],['main memory (DRAM)','≈ 100 ns','GBs',COL.teal],['SSD / hard disk','µs to ms','TBs',COL.blue],['tape, cloud archive','seconds','TB to PB',COL.gray]];
   L.forEach((l,k)=>{const yt=1.9-k*.76,yb=yt-.76,wt=3+k,wb=wt+1;B.P([[-wt/2,yt,0],[wt/2,yt,0],[wb/2,yb,0],[-wb/2,yb,0]],{f:l[3],a:.3,c:l[3],w:1.2});const y=(yt+yb)/2;CF_b(B,-1.2,y,l[0],{sz:15});CF_tx(B,1.4,y,l[1],{sz:14,b:1});CF_tx(B,5.2,y,l[2],{sz:14,c:COL.gray})});
   CF_arr(B,-4.2,-2.2,-4.2,1.9,COL.red,2.4);CF_tx(B,-5.5,1.6,'faster, costlier ↑',{sz:14,c:COL.red,b:1});CF_tx(B,-5.5,-1.9,'bigger, cheaper ↓',{sz:14,c:COL.blue,b:1});
   CF_tx(B,1.4,2.3,'access time',{sz:14,c:COL.gray});CF_tx(B,5.2,2.3,'typical size',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5,yt=1.9-k*.76,yb=yt-.76,wt=3+k,wb=wt+1;b.P([[-wt/2,yt,0],[wt/2,yt,0],[wb/2,yb,0],[-wb/2,yb,0]],{f:COL.ink,a:.08,c:COL.ink,w:3})});
  }},
 {tp:2,t:'Locality of reference: why a small cache works',
  d:'Cache works because programs do not jump about at random. Temporal locality: a value used now will probably be used again soon (loop counters). Spatial locality: a value\'s neighbours will probably be used next (arrays, instructions). So on a miss the cache fetches a whole block of RAM, not one byte, and later accesses to it are hits. Trace 5, 6, 7, 6, 2: one miss, three hits, one miss. Name both in the exam.',
  draw(B,i){
   for(let c=0;c<12;c++){CF_card(B,-4.95+c*.9,1.3,.8,.7,COL.blue,.25);CF_tx(B,-4.95+c*.9,1.3,''+c,{sz:14,b:1})}
   ['block 0','block 1','block 2'].forEach((s,k)=>{CF_line(B,-5.4+k*3.6,1.85,-1.8+k*3.6,1.85,{c:COL.gray,w:1.5});CF_tx(B,-3.6+k*3.6,2.2,s,{sz:14,c:COL.gray})});
   CF_tx(B,6.1,1.3,'RAM',{sz:15,b:1,c:COL.blue});
   CF_b(B,-5.2,-1.2,'CACHE',{sz:17,c:COL.gold});CF_tx(B,-5.2,-.6,'row 0',{sz:14,c:COL.gray});CF_tx(B,-5.2,-1.8,'row 1',{sz:14,c:COL.gray});
   [0,1].forEach(r=>{for(let c=0;c<4;c++)CF_card(B,-3.9+c*1.3,-.6-r*1.2,1.2,1,COL.gold,.18)});
   CF_tx(B,3.9,-.4,'MISS',{sz:24,b:1,c:COL.red});CF_tx(B,3.9,-1.1,'HIT',{sz:24,b:1,c:COL.green});
   CF_tx(B,0,-3.2,'temporal: used now → used again soon',{sz:15,c:COL.red,b:1});CF_tx(B,0,-3.8,'spatial: neighbours are used next',{sz:15,c:COL.teal,b:1});
   [5,6,7,6,2].forEach((a,k)=>CF_pill(B,-2.4+k*1.2,-2.3,1,''+a,COL.gray,16));
   CF_tx(B,3.9,-2.3,'access sequence',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const seq=[5,6,7,6,2],k=Math.floor(t/1.5)%5,a=seq[k],blk=a>>2,after=[[1,-1],[1,-1],[1,-1],[1,-1],[1,0]][k],hit=k>0&&k<4;
    after.forEach((bk,r)=>{if(bk<0)return;for(let c=0;c<4;c++){CF_card(b,-3.9+c*1.3,-.6-r*1.2,1.2,1,COL.gold,.45);CF_tx(b,-3.9+c*1.3,-.6-r*1.2,''+(bk*4+c),{sz:14,b:1})}});
    const r=after.indexOf(blk);b.D([-4.95+a*.9,1.3,0],.12,{f:COL.red});b.D([-3.9+(a%4)*1.3,-.6-r*1.2,0],.12,{f:COL.red});
    if(!hit)CF_arr(b,-4.95+blk*3.6+1.35,1.3,-3.3,-.6-r*1.2+.55,COL.red,2.4,[6,4]);
    CF_card(b,3.9,hit?-1.1:-.4,2.2,.7,hit?COL.green:COL.red,.3);CF_ring(b,-2.4+k*1.2,-2.3,1.1,.7,COL.ink,3);
    if(hit)CF_ring(b,0,k===3?-3.2:-3.8,k===3?5.6:5.2,.5,k===3?COL.red:COL.teal,2.5)});
  }},
 {tp:3,t:'CPU registers: PC, IR, MAR, MDR, ACC',
  d:'Registers are the CPU\'s own tiny memory, one word each; the exam wants five named. PC (program counter): address of the next instruction. MAR (memory address register): the address sent to memory. MDR (memory data register): the word to or from memory. IR (instruction register): the instruction being decoded. ACC (accumulator): where the ALU leaves a result. Fetch path: PC → MAR → MDR → IR, then PC + 1 and decode.',
  draw(B,i){
   const R=[['PC','address of next instruction'],['MAR','address sent to memory'],['MDR','data to / from memory'],['IR','instruction being decoded'],['ACC','ALU result, the workbench']];
   R.forEach((r,k)=>{const y=1.5-k*.7;CF_card(B,-2.6,y,6,.58,COL.teal,.2);CF_b(B,-4.9,y,r[0],{sz:16,c:COL.teal});CF_tx(B,-1.9,y,r[1],{sz:14})});
   [['PC',1.5,'next address'],['MAR',.7,'to memory'],['MDR',-.1,'word back'],['IR',-.9,'decode me']].forEach((p,k)=>{CF_card(B,3.6,p[1],2.6,.62,COL.red,.25);CF_b(B,3,p[1],p[0],{sz:16,c:COL.red});CF_tx(B,4.3,p[1],p[2],{sz:13,c:COL.gray});if(k)CF_arr(B,3.6,p[1]+.9,3.6,p[1]+.36,COL.ink)});
   B.L([[4.9,-.9,0],[5.4,-.9,0],[5.4,1.5,0],[4.95,1.5,0]],{c:COL.gold,w:2});CF_tx(B,5.95,.3,'PC + 1',{sz:14,c:COL.gold,b:1});
   CF_tx(B,3.6,-1.9,'then: CU decodes IR, ALU executes,',{sz:14});CF_tx(B,3.6,-2.4,'result waits in ACC',{sz:14});
   CF_b(B,-2.4,-3.3,'fetch: PC → MAR → memory → MDR → IR',{sz:17,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5,y=[1.5,.7,-.1,-.9][Math.min(k,3)];if(k<4){b.D([3.6,y,0],.12,{f:COL.ink});CF_ring(b,-2.6,y,6.1,.66,COL.gold,3)}else{const u=(t/1.2)%1;b.D(u<.5?[5.4,-.9+u*4.8,0]:[5.4-2*(u-.5)*.5*2,1.5,0],.12,{f:COL.ink});CF_ring(b,-2.6,1.5,6.1,.66,COL.gold,3)}});
  }},
 {tp:3,t:'Hit ratio: how much does the cache speed memory up?',
  d:'Hit ratio h is the fraction of memory accesses that the cache answers. Average access time = h × t(cache) + (1 − h) × t(RAM). With h = 0.95, t(cache) = 2 ns and t(RAM) = 100 ns: 0.95 × 2 + 0.05 × 100 = 1.9 + 5 = 6.9 ns, so the CPU sees a 100 ns memory as a 7 ns one. Without cache every access costs 100 ns. Exam tip: quote the formula and units; a hit needs no RAM access while a miss makes the CPU wait.',
  draw(B,i){
   CF_b(B,0,1.9,'t(avg) = h · t(cache) + (1 − h) · t(RAM)',{sz:22,c:COL.red});
   const rows=[['no cache',100,COL.gray,'100 ns'],['h = 0.90',11.8,COL.gold,'11.8 ns'],['h = 0.95',6.9,COL.teal,'6.9 ns']];
   rows.forEach((r,k)=>{const y=.6-k*1.1,len=r[1]*.07;CF_tx(B,-3.3,y,r[0],{sz:16,b:1,c:r[2]});CF_card(B,-1.9+len/2,y,len,.6,r[2],.5);CF_tx(B,-1.6+len,y,r[3],{sz:16,b:1,a:'left'})});
   CF_b(B,0,-3.0,'0.95 × 2 + 0.05 × 100 = 1.9 + 5 = 6.9 ns',{sz:18,c:COL.red});CF_tx(B,0,-3.6,'a hit costs 2 ns; a miss goes to RAM and costs 100 ns',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%6)/6;b.D([-1.9+u*7,.6,0],.14,{f:COL.ink});b.D([-1.9+Math.min(1,u*100/11.8)*.826,-.5,0],.14,{f:COL.gold});b.D([-1.9+Math.min(1,u*100/6.9)*.483,-1.6,0],.14,{f:COL.teal})});
  }},
 {tp:4,t:'Motherboard: a map of its components',
  d:'The motherboard is the main printed circuit board; it hosts and connects all parts. Find the CPU socket; the RAM slots (DIMMs); the chipset that routes traffic between CPU, memory and peripherals; the BIOS/UEFI chip and the CMOS battery that keeps clock and settings; PCIe expansion slots for add-in cards; SATA ports; and the I/O panel (USB, HDMI, audio). Three buses run under it; the VRM feeds the CPU clean power.',
  draw(B,i){
   B.X([0,-.6,0],[11.4,5.8,.2],{f:COL.green,a:.12});
   CF_card(B,-3,1,2.2,2,COL.gray,.35);CF_b(B,-3,1,'CPU socket',{sz:16});
   [-.9,-.45,0,.45].forEach(x=>CF_card(B,x,1,.28,2,COL.teal,.45));
   CF_b(B,-.2,2.3,'RAM slots',{sz:14,c:COL.teal});CF_b(B,-4.8,2.3,'I/O panel',{sz:14,c:COL.pink});
   CF_card(B,-5.35,.6,.5,3.2,COL.pink,.4);
   CF_card(B,2.2,1.2,1.8,1.3,COL.gold,.4);CF_b(B,2.2,1.2,'chipset',{sz:15,c:COL.gold});
   CF_card(B,4.5,1.5,1.6,.8,COL.red,.35);CF_b(B,4.5,1.5,'BIOS/UEFI',{sz:14,c:COL.red});
   B.Y([4.5,.4,0],.32,.25,{f:COL.gray});CF_tx(B,4.5,-.15,'CMOS battery',{sz:13});
   [-1.5,-2,-2.5].forEach(y=>CF_card(B,-2.6,y,4,.22,COL.blue,.5));CF_b(B,-2.6,-3.0,'PCIe slots',{sz:14,c:COL.blue});
   [-1.5,-2,-2.5].forEach(y=>CF_card(B,2.2,y,1.3,.3,COL.green,.5));CF_tx(B,3.9,-2,'SATA ports',{sz:13,c:COL.green});
   [-4.8,-4.3,-3.8,-3.3].forEach(x=>CF_card(B,x,-.5,.35,.35,COL.ink,.4));CF_tx(B,-4.05,-1.0,'VRM',{sz:13});
   CF_line(B,-1.9,1,1.3,1.2,{c:COL.gold,w:2,d:[6,4]});CF_line(B,2.2,.55,2.2,-1.35,{c:COL.gold,w:2,d:[6,4]});
   CF_tx(B,0,-4.0,'buses under the board: address (where), data (what), control (when)',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5,p=[[4.5,1.5],[-3,1],[0,1],[2.2,1.2],[-2.6,-2]][k];b.D([p[0],p[1],0],.14,{f:COL.red})});
  }},
 {tp:4,t:'Boot sequence: power → POST → boot device → OS loader',
  d:'Switching on runs a fixed chain. 1 Power on: the CPU resets. 2 The BIOS/UEFI firmware starts from its chip. 3 POST, the power-on self-test, checks memory, keyboard and disks. 4 The firmware reads the CMOS settings for the boot device: SSD, USB or network. 5 It loads the OS loader, which brings the kernel into RAM; from then on the OS is in charge. The CMOS battery keeps the clock and boot order alive when off.',
  draw(B,i){
   const S=[['1  power on','stable voltage, CPU resets',-4,1.3,COL.gray],['2  BIOS / UEFI','firmware starts from its chip',0,1.3,COL.gold],['3  POST','checks RAM, keyboard, disks',4,1.3,COL.red],['4  boot device','SSD, USB or network (CMOS)',4,-1.3,COL.teal],['5  OS loader','kernel goes into RAM',0,-1.3,COL.blue],['6  OS in charge','firmware steps aside',-4,-1.3,COL.green]];
   S.forEach(s=>{CF_card(B,s[2],s[3],3.2,1,s[4],.3);CF_b(B,s[2],s[3]+.18,s[0],{sz:16,c:s[4]});CF_tx(B,s[2],s[3]-.22,s[1],{sz:13})});
   CF_arr(B,-2.4,1.3,-1.6,1.3);CF_arr(B,1.6,1.3,2.4,1.3);CF_arr(B,4,.8,4,-.8);CF_arr(B,2.4,-1.3,1.6,-1.3);CF_arr(B,-1.6,-1.3,-2.4,-1.3);
   CF_tx(B,0,-3.0,'CMOS battery: keeps the clock and the boot order when the power is off',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%6,s=S[k];CF_ring(b,s[2],s[3],3.3,1.1,COL.ink,3);b.D([s[2],s[3],0],.1,{f:COL.red})});
  }},
 {tp:5,t:'Von Neumann bottleneck: one road for instructions and data',
  d:'The stored-program machine keeps instructions and data in one memory and moves both over the same bus. The CPU is far faster than that road, so it often waits: this is the Von Neumann bottleneck. Instructions (red) and data (blue) take turns; they never cross together. Remedies: a cache keeps copies near the CPU, separate instruction and data caches split the road (Harvard-style), wider buses and prefetching.',
  draw(B,i){
   CF_card(B,-4.6,.2,2.2,2.4,COL.gray,.2);CF_b(B,-4.6,.8,'CPU',{sz:20});CF_tx(B,-4.6,.1,'very fast',{sz:14,c:COL.red});CF_tx(B,-4.6,-.4,'often waits',{sz:14,c:COL.red});
   CF_card(B,4.6,.2,2.2,2.4,COL.blue,.25);CF_b(B,4.6,.8,'MEMORY',{sz:18,c:COL.blue});CF_tx(B,4.6,.1,'program + data',{sz:14});CF_tx(B,4.6,-.4,'in one place',{sz:14});
   CF_card(B,0,.2,6.8,.9,COL.gold,.18);
   CF_line(B,3.3,.42,-3.3,.42,{c:COL.red,w:2});CF_arr(B,-3,.42,-3.4,.42,COL.red,2);CF_tx(B,-2.2,.42,'instructions',{sz:13,c:COL.red,b:1});
   CF_line(B,-3.3,-.02,3.3,-.02,{c:COL.blue,w:2});CF_arr(B,3,-.02,3.4,-.02,COL.blue,2);CF_arr(B,-3,-.02,-3.4,-.02,COL.blue,2);CF_tx(B,2.2,-.02,'data',{sz:13,c:COL.blue,b:1});
   CF_b(B,0,1.05,'one shared bus',{sz:17,c:COL.gold});
   CF_b(B,0,-1.6,'only one thing can move at a time',{sz:16,c:COL.red});CF_tx(B,0,-2.3,'remedies',{sz:14,c:COL.gray});
   const R=[['cache near the CPU',-4,COL.teal],['Harvard: split I / D caches',0,COL.gold],['wider bus, prefetch',4,COL.blue]];
   R.forEach(r=>CF_pill(B,r[1],-3.0,r[0].length*.125+.6,r[0],r[2],14));
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4,u=(t/1.5)%1;if(k===0)b.D([3.3-6.6*u,.42,0],.14,{f:COL.red});else if(k===1)b.D([3.3-6.6*u,-.02,0],.14,{f:COL.blue});else if(k===2)b.D([-3.3+6.6*u,-.02,0],.14,{f:COL.blue});else{const r=.3+.15*sin(t*8);b.C([-4.6,.2,0],r,{n:'z',c:COL.red,w:3})}});
  }},
 {tp:6,t:'Language levels: machine, assembly, high-level',
  d:'The same instruction, c = a + b, looks different at three levels. High-level languages (C, Python, Java) read like English; portable after translation. Assembly replaces opcodes with mnemonics, one per machine instruction (LDA a, ADD b, STA c). Machine language is the bare binary the CPU executes: fastest, unreadable, different for every processor (bits shown are illustrative). Down = harder to read, less portable.',
  draw(B,i){
   const Lv=[['High-level language','c = a + b;','portable, readable',1.5,COL.teal],['Assembly language','LDA a   ADD b   STA c','one mnemonic = one instruction',0,COL.gold],['Machine language','1010 0001   0000 0011 …','what the CPU executes',-1.5,COL.red]];
   Lv.forEach(l=>{CF_card(B,0,l[3],11,1.05,l[4],.22);CF_b(B,-3.9,l[3],l[0],{sz:16,c:l[4]});CF_tx(B,.9,l[3],l[1],{sz:16,b:1});CF_tx(B,4.3,l[3],l[2],{sz:13,c:COL.gray})});
   CF_tx(B,-3.9,.75,'compiler or interpreter',{sz:14,c:COL.teal});CF_tx(B,-3.9,-.75,'assembler (one-to-one)',{sz:14,c:COL.gold});
   CF_arr(B,-1.2,.95,-1.2,.55,COL.ink);CF_arr(B,-1.2,-.55,-1.2,-.95,COL.ink);
   CF_arr(B,5.75,-2,5.75,2,{c:COL.gray,w:1.5});CF_tx(B,5.75,2.4,'for people',{sz:14,c:COL.gray});CF_tx(B,5.75,-2.4,'for the CPU',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=t%5.4,ph=Math.floor(u/1.8),f=u%1.8,g=ph<2?(f>1.3?(f-1.3)/.5:0):0,y=1.5-Math.min(2,ph+g)*1.5;b.D([-1.2,y,0],.14,{f:COL.red})});
  }},
 {tp:7,t:'Compiler vs interpreter: five rows, plus Java in between',
  d:'Five rows decide it. Translation: a compiler does the whole program before anything runs; an interpreter does one statement at a time. Errors: the compiler lists them all; the interpreter stops at the first one. Speed: compiled code runs faster. Output: a compiler saves an executable; an interpreter saves none. Java is the hybrid: compiled once to bytecode, then interpreted or JIT-compiled by the JVM.',
  draw(B,i){
   CF_b(B,-1.6,1.7,'COMPILER (C, C++)',{sz:17,c:COL.teal});CF_b(B,3.4,1.7,'INTERPRETER (Python)',{sz:17,c:COL.gold});
   const R=[['translates','whole program, before run','one statement at a time'],['errors','all listed after compiling','stops at the first error'],['speed','runs faster','slower, re-translated each run'],['output','saves an .exe file','no executable saved'],['examples','C, C++, Rust','Python, JavaScript']];
   R.forEach((r,k)=>{const y=.9-k*.72;CF_tx(B,-5.3,y,r[0],{sz:14,c:COL.gray});CF_tx(B,-1.6,y,r[1],{sz:15});CF_tx(B,3.4,y,r[2],{sz:15});if(k)CF_line(B,-5.9,y+.36,5.9,y+.36,{c:COL.gray,w:1,d:[3,4]})});
   CF_tx(B,-5.3,-2.9,'Java:',{sz:15,b:1});CF_pill(B,-2.6,-2.9,1.6,'source',COL.teal,15);CF_pill(B,.2,-2.9,1.8,'bytecode',COL.gold,15);CF_pill(B,3.2,-2.9,2.4,'JVM runs it',COL.blue,15);
   CF_arr(B,-1.8,-2.9,-.7,-2.9,COL.ink);CF_arr(B,1.1,-2.9,2,-2.9,COL.ink);CF_tx(B,-.5,-4.0,'compiled once, then interpreted or JIT-compiled',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5,y=.9-k*.72;b.L([[-6,y-.32,0],[6,y-.32,0]],{c:COL.gold,w:3})});
  }}
];

PACK['cfet:1']=[
 {tp:0,t:'Number systems: one number, four bases',
  d:'A positional number system writes a value as the sum of each digit times its base raised to the position; positions start at 0 at the point. Decimal uses base 10 and digits 0–9, binary base 2 (digits 0, 1), octal base 8 (0–7), hexadecimal base 16 (0–9 then A–F for 10–15). The same number, 245, is written 11110101 in binary, 365 in octal and F5 in hex. Learn this anchor chain.',
  draw(B,i){
   const cx=[-3.3,-1.1,1.1,3.3],hd=[['DECIMAL',COL.teal],['BINARY',COL.red],['OCTAL',COL.gold],['HEXADECIMAL',COL.blue]];
   hd.forEach((h,k)=>CF_b(B,cx[k],1.7,h[0],{sz:16,c:h[1]}));
   const rows=[['base',['10','2','8','16'],0],['digits',['0 – 9','0, 1','0 – 7','0 – 9, A – F'],0],['example',['245','11110101','365','F5'],1],['places',['1000 100 10 1','8 4 2 1','64 8 1','256 16 1'],0]];
   rows.forEach((r,j)=>{const y=.95-j*.85;CF_tx(B,-5.3,y,r[0],{sz:14,c:COL.gray});r[1].forEach((v,k)=>CF_tx(B,cx[k],y,v,{sz:j===2?20:15,b:j===2||r[2],c:j===2?COL.red:COL.ink}))});
   CF_b(B,0,-2.5,'value = Σ digit × base^position',{sz:18});
   CF_b(B,0,-3.2,'(245)₁₀ = 11110101₂ = 365₈ = F5₁₆',{sz:20,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4;CF_ring(b,cx[k],.3,2.15,4.1,COL.gold,3)});
  }},
 {tp:1,t:'Binary → decimal: add up the place values',
  d:'To read a binary number, multiply each bit by its place value and add. The places from the right are 1, 2, 4, 8, 16, 32, 64, 128, doubling each step (2⁰, 2¹, 2² …). For 11110101: 128 + 64 + 32 + 16 + 4 + 1 = 245; the zero bits contribute nothing. In the exam write the place values under the bits, mark the ones that count, and add them. This is the reverse of the halving method used for decimal to binary.',
  draw(B,i){
   const bits='11110101',pv=[128,64,32,16,8,4,2,1],pw=['2⁷','2⁶','2⁵','2⁴','2³','2²','2¹','2⁰'],x0=-4.2,st=1.2;
   bits.split('').forEach((b,j)=>{const x=x0+j*st,on=b==='1';CF_card(B,x,1.1,1,.9,on?COL.red:COL.gray,on?.4:.15);CF_tx(B,x,1.1,b,{sz:22,b:1,c:on?COL.ink:COL.gray});CF_tx(B,x,1.9,pw[j],{sz:14,c:COL.gray});CF_b(B,x,.3,''+pv[j],{sz:15,c:on?COL.ink:COL.gray});CF_tx(B,x,-.5,on?''+pv[j]:'0',{sz:15,c:on?COL.red:COL.gray,b:on})});
   CF_b(B,0,-1.5,'128 + 64 + 32 + 16 + 4 + 1 = 245',{sz:20,c:COL.red});
   CF_tx(B,0,-2.3,'zeros contribute nothing; each 1 adds its place value',{sz:14,c:COL.gray});
   CF_b(B,0,-3.1,'decimal → binary divides by 2; binary → decimal adds place values',{sz:15,c:COL.teal});
   B.dyn((t,b)=>{const k=Math.floor(t/.7)%8;CF_ring(b,x0+k*st,1.1,1.1,1,COL.gold,3)});
  }},
 {tp:1,t:'Fractions: 0.625₁₀ = 0.101₂ in both directions',
  d:'Fractional parts use negative powers of the base, so 0.101₂ = 1×½ + 0×¼ + 1×⅛ = 0.625. To convert the other way, multiply the fraction by 2 again and again and read the integer parts top to bottom: 0.625 × 2 = 1.25 (take 1), 0.25 × 2 = 0.5 (take 0), 0.5 × 2 = 1.0 (take 1). Stop when the fraction reaches zero; some values such as 0.1 never do. Exam tip: integers are read bottom-up, fractions top-down.',
  draw(B,i){
   CF_b(B,-3.2,2.1,'multiply by 2, read integer parts',{sz:16,c:COL.teal});
   [['0.625 × 2 = 1.25','1'],['0.25 × 2 = 0.5','0'],['0.5 × 2 = 1.0','1']].forEach((r,k)=>{const y=1.3-k*.8;CF_tx(B,-3.6,y,r[0],{sz:16});CF_pill(B,-1.5,y,.6,r[1],COL.red,18)});
   CF_arr(B,-5.4,1.3,-5.4,-.5,{c:COL.teal,w:2});CF_tx(B,-5.7,.4,'read down',{sz:13,c:COL.teal,a:'right'});
   CF_b(B,-2.6,-1.4,'0.101₂',{sz:24,c:COL.red});CF_tx(B,-2.6,-2.1,'stop when the fraction is 0',{sz:14,c:COL.gray});
   CF_b(B,3.4,2.1,'check by place value',{sz:16,c:COL.gold});
   CF_cells(B,1.9,1.3,['0','.','1','0','1'],.8,.7,COL.gold,.25);
   CF_tx(B,3.5,.6,'½',{sz:14,c:COL.gray});CF_tx(B,4.3,.6,'¼',{sz:14,c:COL.gray});CF_tx(B,5.1,.6,'⅛',{sz:14,c:COL.gray});
   CF_tx(B,3.7,-.2,'1×½ + 0×¼ + 1×⅛',{sz:15});CF_b(B,3.7,-1.0,'= 0.625₁₀',{sz:24,c:COL.red});CF_tx(B,3.7,-1.9,'places are 2⁻¹, 2⁻², 2⁻³',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5;if(k<3)CF_ring(b,-2.4,1.3-k*.8,5.2,.7,COL.gold,3);else if(k===3)CF_ring(b,-2.6,-1.4,2,.8,COL.gold,3);else CF_ring(b,3.7,-.4,4.4,2.6,COL.gold,3)});
  }},
 {tp:2,t:'Binary ↔ octal: group the bits in threes',
  d:'Because 2³ = 8, one octal digit is exactly three bits. Binary to octal: start at the point, group the bits in threes, pad the left group with zeros, then replace each group by its digit: 11 110 101 becomes 011 110 101 = 3 6 5, so 11110101₂ = 365₈. Octal to binary is the reverse: write each digit as three bits. To go between octal and hexadecimal, pass through binary. Common error: grouping from the left.',
  draw(B,i){
   const x0=-5,st=1.1,bits=['0','1','1','1','1','0','1','0','1'];
   bits.forEach((b,j)=>{const x=x0+j*st,pad=j===0;CF_card(B,x,1.3,.95,.8,pad?COL.gray:COL.blue,pad?.12:.3,pad?[4,3]:undefined);CF_tx(B,x,1.3,b,{sz:20,b:1,c:pad?COL.gray:COL.ink})});
   CF_tx(B,-5,2.0,'padded 0',{sz:13,c:COL.gray});
   for(let g=0;g<3;g++){CF_line(B,x0+g*3*st-.5,.85,x0+(g*3+2)*st+.5,.85,{c:COL.red,w:2});CF_b(B,x0+(g*3+1)*st,.3,['3','6','5'][g],{sz:26,c:COL.red})}
   CF_b(B,0,-.6,'11110101₂ = 365₈',{sz:22,c:COL.red});
   CF_tx(B,0,-1.4,'octal → binary is the reverse: each digit becomes three bits',{sz:15,c:COL.gray});
   ['0 000','1 001','2 010','3 011','4 100','5 101','6 110','7 111'].forEach((s,k)=>CF_pill(B,-5.25+k*1.5,-2.5,1.25,s,COL.gold,14));
   CF_b(B,0,-3.5,'octal ↔ hex: pass through binary',{sz:16,c:COL.teal});
   B.dyn((t,b)=>{const g=Math.floor(t/1.4)%3;CF_ring(b,x0+g*3*st+st,.8,3.5,1.6,COL.ink,3)});
  }},
 {tp:2,t:'Binary ↔ hexadecimal: group the bits in fours',
  d:'Because 2⁴ = 16, one hexadecimal digit is exactly four bits; hex uses 0–9 and then A–F for 10–15. Binary to hex: group the bits in fours from the point, pad the left group with zeros, and replace each group by its digit: 1111 0101 becomes F 5, so 11110101₂ = F5₁₆. Hex to binary is the reverse: write each digit as four bits. Memorise the sixteen 4-bit patterns; F is the largest digit (15 = 1111).',
  draw(B,i){
   const x0=-3.85,st=1.1;
   '11110101'.split('').forEach((b,j)=>{const x=x0+j*st;CF_card(B,x,1.3,.95,.8,COL.blue,.3);CF_tx(B,x,1.3,b,{sz:20,b:1})});
   for(let g=0;g<2;g++){CF_line(B,x0+g*4*st-.5,.85,x0+(g*4+3)*st+.5,.85,{c:COL.red,w:2});CF_b(B,x0+(g*4+1.5)*st,.3,['F','5'][g],{sz:26,c:COL.red})}
   CF_b(B,0,-.6,'11110101₂ = F5₁₆',{sz:22,c:COL.red});
   ['0 0000','1 0001','2 0010','3 0011','4 0100','5 0101','6 0110','7 0111'].forEach((s,k)=>CF_pill(B,-5.25+k*1.5,-1.5,1.35,s,COL.gold,14));
   ['8 1000','9 1001','A 1010','B 1011','C 1100','D 1101','E 1110','F 1111'].forEach((s,k)=>CF_pill(B,-5.25+k*1.5,-2.3,1.35,s,COL.red,14));
   CF_b(B,0,-3.2,'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15',{sz:16,c:COL.blue});
   B.dyn((t,b)=>{const g=Math.floor(t/1.4)%2;CF_ring(b,x0+(g*4+1.5)*st,.8,4.7,1.6,COL.ink,3)});
  }},
 {tp:3,t:'Binary addition: four rules and the carries',
  d:'Learn four rules: 0+0 = 0, 0+1 = 1, 1+0 = 1, and 1+1 = 10 (write 0, carry 1). With a carry coming in, 1+1+1 = 11 (write 1, carry 1). The worked sum adds 1011 (11) and 0111 (7): from the right, 1+1 gives 0 carry 1; 1+1+1 gives 1 carry 1; 0+1+1 gives 0 carry 1; 1+0+1 gives 0 carry 1; the last carry becomes the leading 1. The result 10010 is 18. Always write the carries above the top row.',
  draw(B,i){
   [['0 + 0 = 0',''],['0 + 1 = 1',''],['1 + 0 = 1',''],['1 + 1 = 10','write 0, carry 1'],['1 + 1 + 1 = 11','write 1, carry 1']].forEach((r,k)=>{const y=1.7-k*.62;CF_b(B,-4.9,y,r[0],{sz:15,c:k>2?COL.red:COL.ink});if(r[1])CF_tx(B,-2.3,y,r[1],{sz:13,c:COL.gray})});
   CF_b(B,-3.6,2.3,'rules',{sz:15,c:COL.teal});CF_b(B,2.9,2.3,'1011 + 0111  (11 + 7)',{sz:15,c:COL.teal});
   const col=j=>1.0+j*.95,C=[['1','1','1','1',' '],[' ','1','0','1','1'],[' ','0','1','1','1'],['1','0','0','1','0']],ys=[1.6,.9,.2,-.7];
   CF_tx(B,0,1.6,'carries',{sz:13,c:COL.gray});CF_tx(B,.1,.2,'+',{sz:18,b:1});
   C.forEach((r,k)=>r.forEach((v,j)=>{if(v===' ')return;const x=col(j);if(k===3)CF_card(B,x,ys[k],.8,.7,COL.red,.25);CF_tx(B,x,ys[k],v,{sz:20,b:1,c:k===3?COL.red:k===0?COL.gray:COL.ink})}));
   CF_line(B,.5,-.2,5.4,-.2,{c:COL.ink,w:2});
   CF_b(B,2.9,-1.6,'1011₂ + 0111₂ = 10010₂   (11 + 7 = 18)',{sz:17,c:COL.red});
   CF_tx(B,2.9,-2.4,'write the carries above the top row',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5;CF_ring(b,col(4-k),.45,.9,2.7,COL.gold,3)});
  }},
 {tp:3,t:'Binary subtraction: add the 2’s complement, drop the carry',
  d:'Computers subtract by adding the 2\'s complement of the subtrahend. For 7 − 5: write 7 as 0111 and 5 as 0101, flip the bits of 5 to 1010, add 1 to get 1011 (that is −5), then add: 0111 + 1011 = 1 0010. Discard the final carry and the answer is 0010 = +2. A final carry of 1 means the result is positive; no carry means negative; re-complement to read its size. Show the flip, the +1 and the dropped carry.',
  draw(B,i){
   const x0=-1.0,st=.9;
   [['A = 7',['0','1','1','1'],COL.teal,1.6],['B = 5',['0','1','0','1'],COL.teal,.8],['flip bits of B',['1','0','1','0'],COL.gold,0],['add 1  ⇒ −5',['1','0','1','1'],COL.gold,-.8]].forEach(r=>{CF_tx(B,-3.6,r[3],r[0],{sz:14,c:r[2]});CF_cells(B,x0,r[3],r[1],st,.75,r[2],.3)});
   CF_tx(B,-3.6,-1.9,'A + (−B):',{sz:14,c:COL.red});CF_card(B,-1.9,-1.9,.75,.75,COL.gray,.12,[4,3]);CF_tx(B,-1.9,-1.9,'1',{sz:20,b:1,c:COL.gray});CF_cells(B,x0,-1.9,['0','0','1','0'],st,.75,COL.red,.35);
   CF_tx(B,3.6,1.6,'final carry = 1',{sz:14});CF_tx(B,3.6,.9,'⇒ result is positive',{sz:14,c:COL.green});CF_tx(B,3.6,.2,'⇒ drop the carry',{sz:14,c:COL.gray});CF_b(B,3.6,-.6,'0010 = +2 ✓',{sz:18,c:COL.green});CF_tx(B,3.6,-1.4,'no carry ⇒ negative:',{sz:13,c:COL.gray});CF_tx(B,3.6,-1.9,'re-complement to read it',{sz:13,c:COL.gray});
   CF_b(B,0,-3.0,'A − B = A + (2’s complement of B), dropping the final carry',{sz:16,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5,y=[1.6,.8,0,-.8,-1.9][k];if(k<4)CF_ring(b,.35,y,4.3,.8,COL.gold,3);else CF_ring(b,-.1,y,5,.8,COL.gold,3)});
  }},
 {tp:4,t:'1’s complement: flip every bit; two zeros',
  d:'The 1\'s complement flips every bit: 0 becomes 1 and 1 becomes 0. To write a negative number, complement the positive value: +18 = 00010010, so −18 = 11101101. Addition is ordinary binary, but a carry out of the last bit is added back (end-around carry): 7 − 5 as 0111 + 1010 = 1 0001, then 0001 + 1 = 0010 = 2. Quote the drawbacks: two zeros (+0 and −0) and the extra step.',
  draw(B,i){
   const x0=-4.4,st=.8,A='00010010',Cc='11101101';
   CF_b(B,-5.7,1.4,'+18',{sz:16,c:COL.teal});CF_b(B,-5.7,.2,'−18',{sz:16,c:COL.red});
   CF_cells(B,x0,1.4,A.split(''),st,.68,COL.teal,.3);CF_cells(B,x0,.2,Cc.split(''),st,.68,COL.red,.3);
   for(let j=0;j<8;j++)CF_arr(B,x0+j*st,1.0,x0+j*st,.6,{c:COL.gold,w:1.6});
   CF_b(B,3.0,.8,'flip every bit',{sz:15,c:COL.gold});
   CF_b(B,-3.5,-1.2,'drawback: two zeros',{sz:15,c:COL.red});CF_tx(B,-3.5,-1.8,'+0 = 0000 0000',{sz:14});CF_tx(B,-3.5,-2.4,'−0 = 1111 1111',{sz:14});CF_b(B,-3.5,-3.1,'⇒ 2’s complement is preferred',{sz:15,c:COL.teal});
   CF_b(B,2.6,-.9,'7 − 5 with end-around carry',{sz:15,c:COL.teal});
   CF_cells(B,1.3,-1.5,['0','1','1','1'],st,.68,COL.teal,.3);CF_tx(B,.5,-1.5,'+',{sz:16,b:1});
   CF_cells(B,1.3,-2.2,['1','0','1','0'],st,.68,COL.gold,.3);
   CF_line(B,.6,-2.55,3.8,-2.55,{c:COL.ink,w:1.6});
   CF_card(B,.5,-3.0,.68,.68,COL.gray,.12,[4,3]);CF_tx(B,.5,-3.0,'1',{sz:16,b:1,c:COL.gray});CF_cells(B,1.3,-3.0,['0','0','0','1'],st,.68,COL.ink,.2);
   CF_tx(B,5.1,-3.0,'+ 1 → 0010 = 2',{sz:14,c:COL.green,b:1});
   B.dyn((t,b)=>{const u=(t%4)/4,y=u<.5?1.4-1.2*(u*2):.2;for(let j=0;j<8;j++)b.D([x0+j*st,y,0],.08,{f:COL.gold})});
  }},
 {tp:5,t:'2’s complement: flip the bits, then add 1',
  d:'The 2\'s complement of a number is its 1\'s complement plus 1. For a negative value, start from the positive number: +18 = 00010010, flip to 11101101, add 1 to get 11101110, so −18 = 11101110. The leftmost bit is the sign: 0 positive, 1 negative. In 8 bits the range is −128 to +127, asymmetric because 10000000 is −128 and there is only one zero. To read a negative result, complement it again to find its size.',
  draw(B,i){
   const x0=-2.4,st=.85;
   [['+18','00010010',COL.teal,1.5],['flip bits','11101101',COL.gold,.5],['add 1  ⇒ −18','11101110',COL.red,-.5]].forEach(r=>{CF_tx(B,-4.7,r[3],r[0],{sz:14,c:r[2],b:1});CF_cells(B,x0,r[3],r[1].split(''),st,.72,r[2],.3)});
   CF_ring(B,x0+6.5*st,-.5,2*st+.15,.85,COL.gold,2.5);CF_tx(B,5.1,-.5,'← + 1 changes these',{sz:13,c:COL.gold});
   CF_tx(B,-2.4,-1.25,'↑ sign bit: 1 = negative, 0 = positive',{sz:13,c:COL.red});
   CF_tx(B,0,-2.1,'read a negative result: flip and add 1 again → 00010010 = 18, so the value is −18',{sz:15});
   CF_b(B,0,-2.8,'8-bit range: −128 … +127  (10000000 = −128, 01111111 = +127)',{sz:15,c:COL.teal});
   CF_b(B,0,-3.5,'overflow: +60 + +70 = 10000010, a “negative” result ⇒ out of range',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3;CF_ring(b,.57,[1.5,.5,-.5][k],7.5,.85,COL.ink,3)});
  }},
 {tp:6,t:'ASCII code chart: the ranges and the 32 gap',
  d:'ASCII (American Standard Code for Information Interchange) gives each character a 7-bit code from 0 to 127. Anchor points: space = 32, digits 0–9 = 48–57, A–Z = 65–90, a–z = 97–122. Upper and lower case differ by exactly 32: A = 1000001 and a = 1100001, so one bit changes the case. Codes below 32 are control characters (Enter, Tab). Extended ASCII uses the eighth bit for 256 codes, but the extra ones vary.',
  draw(B,i){
   [['0 – 31','control codes (Enter, Tab)'],['32','space'],['48 – 57','digits 0 – 9'],['65 – 90','capital letters A – Z'],['97 – 122','small letters a – z'],['127','Delete']].forEach((r,k)=>{const y=1.5-k*.62;CF_b(B,-4.8,y,r[0],{sz:15,c:k===3||k===4?COL.red:COL.ink});CF_tx(B,-1.9,y,r[1],{sz:14})});
   CF_b(B,-3.4,2.1,'ASCII: 7 bits, 128 codes',{sz:15,c:COL.teal});
   CF_cells(B,2.6,1.0,'1000001'.split(''),.5,.42,COL.teal,.3,{sz:14});CF_b(B,1.6,1.0,'A = 65',{sz:14,c:COL.teal});
   CF_cells(B,2.6,.2,'1100001'.split(''),.5,.42,COL.gold,.3,{sz:14});CF_b(B,1.6,.2,'a = 97',{sz:14,c:COL.gold});
   CF_arr(B,5.1,-.55,5.1,-.15,{c:COL.red,w:2});CF_tx(B,3.9,-.9,'bit 5 (value 32) is set',{sz:13,c:COL.red});
   CF_b(B,2.9,-1.6,'a = A + 32',{sz:18,c:COL.red});CF_tx(B,2.9,-2.3,'same letter, one bit different',{sz:13,c:COL.gray});
   CF_tx(B,0,-3.1,'extended ASCII uses the 8th bit ⇒ 256 codes (the extra 128 vary by code page)',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4;if(k===0)CF_ring(b,-3.4,.26,6.3,.62,COL.gold,3);else if(k===1)CF_ring(b,-3.4,-.36,6.3,.62,COL.gold,3);else if(k===2)CF_ring(b,-3.4,-.98,6.3,.62,COL.gold,3);else CF_ring(b,5.1,.6,.6,1.5,COL.gold,3)});
  }},
 {tp:6,t:'Unicode and UTF-8: 1 to 4 bytes per character',
  d:'Unicode gives every character a code point, written U+ followed by hex: क is U+0915. UTF-8 is the usual way to store code points in bytes: ASCII takes one byte (leading 0), accents two (110), scripts like Devanagari three (1110), emoji four (11110). Leading bits announce the length; every later byte starts with 10, so readers never lose their place. UTF-8 keeps ASCII bytes unchanged, hence its dominance on the web.',
  draw(B,i){
   const R=[['1 byte','0xxxxxxx','A  U+0041 → 01000001',COL.teal],['2 bytes','110xxxxx 10xxxxxx','é  U+00E9 → C3 A9',COL.gold],['3 bytes','1110xxxx 10xxxxxx 10xxxxxx','क  U+0915 → E0 A4 95',COL.red],['4 bytes','11110xxx 10xxxxxx 10xxxxxx 10xxxxxx','emoji U+1F600 → F0 9F 98 80',COL.blue]];
   R.forEach((r,k)=>{const y=1.5-k;CF_b(B,-5.2,y,r[0],{sz:15,c:r[3]});CF_tx(B,-1.3,y,r[1],{sz:15,b:1,c:r[3]});CF_tx(B,4.1,y,r[2],{sz:14})});
   CF_b(B,-1.3,2.3,'byte template (x = code-point bits)',{sz:14,c:COL.gray});CF_b(B,4.1,2.3,'example',{sz:14,c:COL.gray});
   CF_tx(B,0,-2.6,'the leading bits announce the length; every later byte starts with 10',{sz:14,c:COL.gray});
   CF_b(B,0,-3.3,'ASCII characters keep their single-byte code: UTF-8 is ASCII-compatible',{sz:15,c:COL.teal});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4;CF_ring(b,-.3,1.5-k,11.6,.75,COL.gold,3)});
  }},
 {tp:7,t:'Little-endian memory: the low byte gets the lowest address',
  d:'Memory is a row of bytes, each with an address; a 32-bit word like 0x12345678 occupies four of them. Which byte gets the lowest address is the byte order. Little-endian (x86, ARM) stores the least significant byte first: address 1000 holds 78, 1001 holds 56, 1002 holds 34, 1003 holds 12. Big-endian does the reverse. The CPU reads it back correctly; the trap is reading a memory dump left to right as the number.',
  draw(B,i){
   CF_b(B,0,2.2,'0x12345678',{sz:26,c:COL.red});
   const X=[-3.3,-1.1,1.1,3.3],by=['12','34','56','78'],A=['1000','1001','1002','1003'],LE=['78','56','34','12'];
   by.forEach((b,j)=>{CF_card(B,X[j],1.4,1.5,.9,COL.teal,.3);CF_tx(B,X[j],1.4,b,{sz:20,b:1})});
   CF_tx(B,-4.3,1.4,'MSB',{sz:13,c:COL.gray,a:'right'});CF_tx(B,4.3,1.4,'LSB',{sz:13,c:COL.gray,a:'left'});
   A.forEach((a,j)=>{CF_tx(B,X[j],-.7,a,{sz:14,c:COL.gray});CF_card(B,X[j],-1.4,1.5,.9,COL.blue,.3);CF_tx(B,X[j],-1.4,LE[j],{sz:20,b:1,c:COL.blue})});
   CF_tx(B,-4.3,-.7,'address →',{sz:13,c:COL.gray,a:'right'});CF_tx(B,-4.3,-1.4,'byte',{sz:13,c:COL.gray,a:'right'});
   by.forEach((b,j)=>CF_arr(B,X[j],.9,X[3-j],-.5,{c:COL.red,w:2}));
   CF_b(B,0,-2.5,'little-endian: least significant byte at the lowest address',{sz:16,c:COL.red});
   CF_tx(B,0,-3.2,'big-endian would place 12 34 56 78 from address 1000 (network order)',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,u=(t/1.2)%1;b.D(v3.lerp([X[k],.9,0],[X[3-k],-.5,0],u),.13,{f:COL.red})});
  }},
 {tp:7,t:'Data in memory: same bits, many meanings; the units ladder',
  d:'Memory holds only patterns of bits; its type tells the CPU how to read it. The byte 00100101 is 37 as an integer, the character % in ASCII, or part of an image. Text is one byte per ASCII character: "Hi!" is 72, 105, 33. A float splits its bits into sign, exponent and mantissa. For units: 8 bits = 1 byte, then steps of 1024 (KB, MB, GB, TB). Trap: network speeds quote bits per second, storage quotes bytes.',
  draw(B,i){
   CF_cells(B,-2.8,1.6,'00100101'.split(''),.8,.68,COL.gray,.2);
   CF_b(B,0,2.3,'one byte: 0010 0101',{sz:15,c:COL.gray});
   [['integer','37',COL.teal,-3.9],['ASCII character','%  (37)',COL.gold,0],['float','sign · exponent · mantissa',COL.red,3.9]].forEach(r=>{CF_arr(B,r[3]*.7,1.2,r[3],.65,{c:COL.gray,w:1.8});CF_card(B,r[3],.1,3.5,1.1,r[2],.22);CF_tx(B,r[3],.4,r[0],{sz:13,c:COL.gray});CF_b(B,r[3],0,r[1],{sz:17,c:r[2]})});
   ['H','i','!'].forEach((c,k)=>{CF_card(B,-3+k*1.2,-1.2,.9,.8,COL.gold,.3);CF_tx(B,-3+k*1.2,-1.2,c,{sz:20,b:1})});
   CF_arr(B,-.1,-1.2,.9,-1.2,{c:COL.ink,w:2});
   ['72','105','33'].forEach((n,k)=>{CF_card(B,1.5+k*1.2,-1.2,1.1,.8,COL.blue,.3);CF_tx(B,1.5+k*1.2,-1.2,n,{sz:18,b:1,c:COL.blue})});
   CF_tx(B,.5,-2.0,'text: one byte per character',{sz:13,c:COL.gray});
   ['8 bits = 1 byte','1 KB = 1024 B','1 MB = 1024 KB','1 GB = 1024 MB','1 TB = 1024 GB'].forEach((s,k)=>CF_pill(B,-4.8+k*2.4,-2.7,2.2,s,COL.teal,13));
   CF_b(B,0,-3.6,'trap: network speeds in bits per second, storage in bytes',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,x=[-3.9,0,3.9][k];CF_ring(b,x,.1,3.7,1.3,COL.gold,3);for(let j=0;j<3;j++)b.D([-3+j*1.2+(t%.9)/.9*4.5,-1.2,0],.08,{f:COL.red})});
  }}
];

PACK['cfet:2']=[
 {tp:0,t:'What is software? Two branches: system and application',
  d:'Software is the instructions that tell the hardware what to do; hardware alone is useless. It splits by whom it serves. System software serves the machine, managing the hardware so other programs can run: operating system, translators, drivers, utilities. Application software serves the user’s task: word processing, browsing, payroll, games. Firmware (BIOS/UEFI) is software kept inside a hardware chip.',
  draw(B,i){
   CF_b(B,0,2.1,'SOFTWARE = instructions + data + documents',{sz:17});
   CF_line(B,0,1.85,0,1.6);CF_line(B,-3.2,1.6,3.2,1.6);CF_line(B,-3.2,1.6,-3.2,1.4);CF_line(B,3.2,1.6,3.2,1.4);
   CF_card(B,-3.2,.9,5.2,1.0,COL.teal,.25);CF_b(B,-3.2,1.1,'System software',{sz:17,c:COL.teal});CF_tx(B,-3.2,.68,'serves the machine',{sz:13,c:COL.gray});
   CF_card(B,3.2,.9,5.2,1.0,COL.gold,.25);CF_b(B,3.2,1.1,'Application software',{sz:17,c:COL.gold});CF_tx(B,3.2,.68,'serves the user’s task',{sz:13,c:COL.gray});
   [['operating system','manages the whole machine'],['language translators','compiler, interpreter'],['device drivers','one per device'],['utility programs','antivirus, backup']].forEach((r,k)=>{const y=.05-k*.62;CF_b(B,-4.6,y,r[0],{sz:15});CF_tx(B,-1.3,y,r[1],{sz:13,c:COL.gray})});
   [['general-purpose','Word, Excel, browser'],['application-specific','payroll, railway reservation'],['user-written','your own Python script'],['games and media','VLC, a phone game']].forEach((r,k)=>{const y=.05-k*.62;CF_b(B,1.6,y,r[0],{sz:15});CF_tx(B,4.9,y,r[1],{sz:13,c:COL.gray})});
   CF_tx(B,0,-3.1,'firmware (BIOS / UEFI): software kept inside a hardware chip; it boots the machine',{sz:14,c:COL.gray});
   CF_b(B,0,-3.75,'hardware is the body; software is the instructions that make it work',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%2;CF_ring(b,k?3.2:-3.2,.9,5.4,1.2,COL.ink,3)});
  }},
 {tp:1,t:'System software: five kinds, one job each',
  d:'System software runs the machine; five kinds, each with one job. Operating system: manages CPU, memory and devices, and gives the interface. Translators (compiler, assembler) turn programs into machine code. Device drivers teach the OS to talk to one model of printer or card. Firmware (BIOS/UEFI), in a chip, boots the machine. Utilities (antivirus, disk cleanup, backup) maintain it. A utility is not an application.',
  draw(B,i){
   const K=[['Operating system',['manages CPU,','memory, devices','gives the interface'],'Windows, Linux',COL.teal],['Translators',['turn a program','into machine code',''],'compiler, assembler',COL.gold],['Device drivers',['teach the OS one','device model',''],'printer, GPU',COL.blue],['Firmware',['software stored','in a chip; boots','the machine'],'BIOS / UEFI',COL.red],['Utilities',['maintenance and','protection tools',''],'antivirus, backup',COL.green]];
   K.forEach((c,k)=>{const x=-5+k*2.5;CF_card(B,x,.5,2.3,2.8,c[4],.2);CF_b(B,x,1.6,c[0],{sz:15,c:c[4]});c[1].forEach((l,j)=>{if(l)CF_tx(B,x,1.0-j*.45,l,{sz:13})});CF_tx(B,x,-.55,c[2],{sz:13,c:COL.red})});
   CF_b(B,0,-1.8,'all five serve the machine so that other programs can run',{sz:16,c:COL.teal});
   CF_tx(B,0,-2.5,'trap: a utility keeps the system healthy; an application does the user’s work',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5;CF_ring(b,-5+k*2.5,.5,2.45,2.95,COL.ink,3)});
  }},
 {tp:2,t:'Application software: general, tailor-made, user-written',
  d:'Application software does the user’s work, in three kinds. General-purpose packages solve many tasks: Word, Excel, a browser. Application-specific software solves one organisation’s problem: payroll, railway reservation, hospital billing. User-written programs are small programs written for oneself, say a script to sort marks. Give one example of each; antivirus is a utility (system software), not an application.',
  draw(B,i){
   const C=[['General-purpose','many tasks, off the shelf',['word processor','spreadsheet','browser','media player'],COL.teal],['Application-specific','one organisation, made to order',['payroll','railway reservation','hospital billing','library management'],COL.gold],['User-written','small programs for yourself',['a script to sort marks','a small game you code','a macro for a chore','a personal calculator'],COL.red]];
   C.forEach((c,k)=>{const x=-4.1+k*4.1;CF_card(B,x,.6,3.7,3.6,c[3],.18);CF_b(B,x,2.0,c[0],{sz:15,c:c[3]});CF_tx(B,x,1.5,c[1],{sz:13,c:COL.gray});c[2].forEach((l,j)=>CF_tx(B,x,.85-j*.55,l,{sz:14}))});
   CF_b(B,0,-1.8,'an application serves the user’s task; system software serves the machine',{sz:15,c:COL.gold});
   CF_tx(B,0,-2.5,'trap: antivirus and disk cleanup are utilities, i.e. system software, not applications',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3;CF_ring(b,-4.1+k*4.1,.6,3.85,3.8,COL.ink,3)});
  }},
 {tp:3,t:'The operating system: extended machine and resource manager',
  d:'Two views define an operating system. To the user it is an extended machine: it hides the hardware behind system calls and an interface, so a program says “open file” instead of commanding the disk. To the hardware it is a resource manager: it allocates CPU, memory, disks and printers to competing programs and keeps them apart. The kernel is the always-in-memory core; shell and drivers sit around it. Write both.',
  draw(B,i){
   CF_b(B,-3.2,2.2,'view 1: an extended machine',{sz:15,c:COL.teal});CF_b(B,3.2,2.2,'view 2: a resource manager',{sz:15,c:COL.gold});
   CF_card(B,-3.2,1.4,4.6,.7,COL.blue,.2);CF_tx(B,-3.2,1.4,'your program: open("marks.txt")',{sz:14,b:1});
   CF_card(B,-3.2,.4,4.6,.7,COL.teal,.3);CF_tx(B,-3.2,.4,'operating system: checks rights, finds the file',{sz:14});
   CF_card(B,-3.2,-.6,4.6,.7,COL.gray,.25);CF_tx(B,-3.2,-.6,'hardware: disk sectors, interrupts',{sz:14});
   CF_arr(B,-5.95,1.4,-5.95,-.6,{c:COL.blue,w:2});CF_arr(B,-.45,-.6,-.45,1.4,{c:COL.green,w:2});
   CF_tx(B,-5.95,1.9,'request',{sz:13,c:COL.blue});CF_tx(B,-.45,1.9,'result',{sz:13,c:COL.green});
   ['P1','P2','P3'].forEach((p,k)=>CF_pill(B,1.6+k*1.6,1.4,.9,p,COL.blue,15));
   CF_card(B,3.2,.4,5.2,.7,COL.teal,.3);CF_tx(B,3.2,.4,'operating system (the kernel)',{sz:14,b:1});
   [['CPU',1.2],['memory',2.5],['disk',3.9],['printer',5.2]].forEach(r=>{CF_pill(B,r[1],-.6,1.2,r[0],COL.gold,13);CF_line(B,3.2,.05,r[1],-.3,{c:COL.gray,w:1.4})});
   ['P1','P2','P3'].forEach((p,k)=>CF_line(B,1.6+k*1.6,1.1,3.2,.75,{c:COL.gray,w:1.4}));
   CF_tx(B,0,-1.7,'kernel = the part of the OS that is always in memory; the shell and drivers sit around it',{sz:14,c:COL.gray});
   CF_b(B,0,-2.5,'same OS, two jobs: hide the hardware, and share it fairly',{sz:16,c:COL.red});
   B.dyn((t,b)=>{const u=(t%3)/3,y=u<.5?1.4-2*u*2:-.6+2*(u-.5)*2;b.D([u<.5?-5.95:-.45,y,0],.12,{f:COL.red});const k=Math.floor(t/1.2)%3,r=[1.2,2.5,3.9,5.2][k],v=(t/1.2)%1;b.D(v3.lerp([1.6+k*1.6,1.1,0],[3.2,.75,0],Math.min(1,v*2)),.1,{f:COL.gold});b.D(v3.lerp([3.2,.05,0],[r,-.3,0],Math.max(0,v*2-1)),.1,{f:COL.gold})});
  }},
 {tp:3,t:'Objectives of an operating system: four words',
  d:'An operating system has four objectives. Convenience: make the computer easy to use; hide the hardware behind an interface. Efficiency: use the hardware well by sharing CPU, memory and devices among programs. Control: stay in charge of who uses what: protection between processes, access rights, accounting. Evolution: let new drivers, hardware and services be added without breaking what exists. One line each.',
  draw(B,i){
   CF_tx(B,0,2.3,'an operating system aims at four things',{sz:15,c:COL.gray});
   const O=[['Convenience','easy to use?','hides the hardware behind an interface',-3.1,1.0,COL.teal],['Efficiency','hardware well used?','CPU, memory and devices kept busy',3.1,1.0,COL.gold],['Control','who may do what?','protection, access rights, accounting',-3.1,-1.1,COL.blue],['Evolution','can it grow?','new drivers and hardware without breaking things',3.1,-1.1,COL.red]];
   O.forEach(o=>{CF_card(B,o[3],o[4],5.8,1.8,o[5],.2);CF_b(B,o[3],o[4]+.5,o[0],{sz:20,c:o[5]});CF_tx(B,o[3],o[4]+.05,o[1],{sz:13,c:COL.gray});CF_tx(B,o[3],o[4]-.45,o[2],{sz:14})});
   CF_tx(B,0,-2.5,'exam tip: one line per objective, with its key word',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4,o=O[k];CF_ring(b,o[3],o[4],6,2,o[5],3)});
  }},
 {tp:4,t:'Batch and time-sharing: turnaround versus response time',
  d:'Batch operating systems collect similar jobs and run them one after another with no user present: payroll, statement printing. Measures: throughput and turnaround time (submit to finish). Time-sharing divides the CPU into time slices and cycles among users so fast that each feels alone: a lab server. The measure is response time. User 3 waits in batch but gets a slice at once in time-sharing.',
  draw(B,i){
   CF_b(B,-3.6,2.2,'batch: jobs run back to back',{sz:16,c:COL.teal});
   let x=-5;[['job 1',2.8,COL.blue],['job 2',3.4,COL.gold],['job 3',3.8,COL.red]].forEach(j=>{CF_card(B,x+j[1]/2,1.4,j[1]-.08,.8,j[2],.4);CF_b(B,x+j[1]/2,1.4,j[0],{sz:15});x+=j[1]});
   CF_arr(B,-5,.75,1.1,.75,{c:COL.gray,w:1.6,d:[6,4]});CF_tx(B,-1.9,.35,'user 3 waits until jobs 1 and 2 finish',{sz:13,c:COL.gray});
   CF_b(B,3.6,-.3,'time-sharing: a slice each, in turn',{sz:16,c:COL.gold});
   for(let k=0;k<9;k++){const c=[COL.blue,COL.gold,COL.red][k%3];CF_card(B,-5+k*1.1+.5,-1.1,1.02,.8,c,.4);CF_tx(B,-5+k*1.1+.5,-1.1,''+(k%3+1),{sz:14,b:1})}
   CF_tx(B,-3.4,-1.75,'every user gets a quick response',{sz:13,c:COL.gray});
   CF_b(B,-3.2,-2.6,'batch: throughput, turnaround time',{sz:15,c:COL.teal});CF_b(B,3.2,-2.6,'time-sharing: response time',{sz:15,c:COL.gold});
   CF_tx(B,0,-3.7,'examples: payroll and statement printing · lab server, online booking',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%5)/5;b.D([-5+u*10,1.4,0],.13,{f:COL.ink});const k=Math.floor(t/.55)%9;CF_ring(b,-5+k*1.1+.5,-1.1,1.1,.9,COL.ink,3)});
  }},
 {tp:4,t:'Distributed and real-time operating systems',
  d:'A distributed operating system manages networked computers as one machine: files and printers are shared; if one node fails the others carry on. A real-time OS must meet deadlines. Hard real-time: a missed deadline is a failure (airbag, pacemaker). Soft real-time: a miss only lowers quality (video, games). Also: multiprogramming (several jobs in memory), multitasking (fast switching), embedded OS (one job).',
  draw(B,i){
   CF_b(B,-3.2,2.3,'distributed: many computers, one system',{sz:15,c:COL.teal});
   const N=[[-4.8,1.3],[-1.6,1.3],[-3.2,.4],[-4.8,-.5],[-1.6,-.5]];
   N.forEach((p,k)=>N.forEach((q,j)=>{if(j>k)CF_line(B,p[0],p[1],q[0],q[1],{c:COL.gray,w:1})}));
   N.forEach((p,k)=>{CF_pill(B,p[0],p[1],1.0,k===3?'×':'PC',k===3?COL.red:COL.teal,14)});
   CF_tx(B,-3.2,-1.3,'one node fails; the others carry on',{sz:13,c:COL.gray});
   CF_b(B,3.2,2.3,'real-time: answer before the deadline',{sz:15,c:COL.gold});
   CF_line(B,1.0,1.3,5.6,1.3,{c:COL.ink,w:2});CF_line(B,4.6,1.8,4.6,.2,{c:COL.red,w:2,d:[6,4]});CF_tx(B,4.6,2.0,'deadline',{sz:13,c:COL.red,b:1});CF_tx(B,1.0,1.6,'event',{sz:13,c:COL.gray});
   CF_arr(B,1.0,.9,4.2,.9,{c:COL.green,w:2.4});CF_tx(B,2.6,.55,'hard: a miss is a failure',{sz:13,c:COL.green,b:1});
   CF_arr(B,1.0,.1,5.5,.1,{c:COL.gold,w:2.4,d:[6,4]});CF_tx(B,3.3,-.25,'soft: a miss only lowers quality',{sz:13,c:COL.gold,b:1});
   CF_tx(B,-3.2,-1.9,'cloud data centre; shared files and printers',{sz:13,c:COL.gray});
   CF_tx(B,3.3,-.9,'airbag, pacemaker · video, games',{sz:13,c:COL.gray});
   CF_tx(B,0,-2.7,'multiprogramming: several jobs in memory so the CPU never idles',{sz:14,c:COL.gray});
   CF_tx(B,0,-3.3,'multitasking: fast switching for interactive users · embedded OS: one job, tiny',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%3)/3;b.D([1+u*3.2,.9,0],.11,{f:COL.green});b.D([1+u*4.5,.1,0],.11,{f:COL.gold});b.C([-4.8,-.5,0],.2+.1*sin(t*6),{n:'z',c:COL.red,w:2})});
  }},
 {tp:5,t:'Process management: queues and the scheduler',
  d:'A program on disk is passive; a process is a program in execution, described by a process control block (PID, state, registers). Queues: the job queue holds everything, the ready queue holds those needing only the CPU, and each device has a device queue. The scheduler picks the next process from the ready queue (FCFS, shortest job first, round robin); the dispatcher hands over the CPU (a context switch).',
  draw(B,i){
   ['P1','P2','P3','P4'].forEach((p,k)=>CF_pill(B,-5,1.5-k*.6,1.0,p,COL.blue,14));
   ['P3','P1'].forEach((p,k)=>CF_pill(B,-2,1.5-k*.6,1.0,p,COL.gold,14));
   ['P2','P4'].forEach((p,k)=>CF_pill(B,4.6,1.5-k*.6,1.0,p,COL.teal,14));
   CF_b(B,-5,-.9,'job queue',{sz:14,c:COL.blue});CF_b(B,-2,.3,'ready queue',{sz:14,c:COL.gold});CF_b(B,4.6,.3,'device queue',{sz:14,c:COL.teal});
   CF_card(B,1.3,.4,2,1.6,COL.red,.22);CF_b(B,1.3,.65,'CPU',{sz:20,c:COL.red});CF_tx(B,1.3,.15,'running',{sz:13,c:COL.gray});
   CF_arr(B,-4.4,1.2,-2.6,1.2,{c:COL.ink,w:2});CF_tx(B,-3.5,1.5,'admit',{sz:13,c:COL.gray});
   CF_arr(B,-1.4,.8,.2,.8,{c:COL.ink,w:2});CF_tx(B,-.6,1.1,'dispatch',{sz:13,c:COL.gray});
   CF_arr(B,2.4,.8,4.0,1.2,{c:COL.ink,w:2});CF_tx(B,3.2,1.5,'I/O request',{sz:13,c:COL.gray});
   B.L([[4.6,1.85,0],[4.6,2.3,0],[-2,2.3,0],[-2,1.95,0]],{c:COL.gray,w:2,d:[6,4]});CF_tx(B,1.3,2.65,'I/O done: back to the ready queue',{sz:13,c:COL.gray});
   CF_arr(B,1.3,-.45,1.3,-1.0,{c:COL.ink,w:2});CF_tx(B,2.5,-.8,'terminate',{sz:13,c:COL.gray});
   CF_b(B,0,-1.9,'scheduler picks from the ready queue: FCFS · SJF (shortest job first) · round robin',{sz:14,c:COL.red});
   CF_tx(B,0,-2.6,'the dispatcher hands over the CPU; the swap is a context switch',{sz:14,c:COL.gray});
   CF_tx(B,0,-3.3,'PCB = process control block: PID, state, program counter, registers, open files',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const P=[[-5,1.5],[-2,1.5],[1.3,.65],[4.6,1.5],[-2,.9],[1.3,.65],[1.3,-1.0]],k=Math.floor(t/1.1)%6,u=(t/1.1)%1;b.D(v3.lerp([P[k][0],P[k][1],0],[P[k+1][0],P[k+1][1],0],u),.13,{f:COL.red})});
  }},
 {tp:5,t:'Paging: fixed-size pages, a page table, no gaps',
  d:'Paging cuts both the program and RAM into equal pieces: pages and frames of the same size. Any page fits any frame, so memory need not be contiguous: no external fragmentation. The page table maps page numbers to frame numbers: here 0 → 2, 1 → 0, 2 → 3, 3 → 5. The CPU’s (page, offset) address becomes (frame, offset). Segmentation instead cuts the program by logic into variable-size pieces.',
  draw(B,i){
   CF_b(B,-4.8,2.1,'program: pages',{sz:15,c:COL.blue});CF_b(B,-1.4,2.1,'page table',{sz:15,c:COL.gold});CF_b(B,3.5,2.1,'RAM: frames',{sz:15,c:COL.teal});
   const M=[[0,2,COL.blue],[1,0,COL.gold],[2,3,COL.red],[3,5,COL.green]];
   M.forEach(m=>{const y=1.5-m[0]*.7;CF_card(B,-4.8,y,1.4,.6,m[2],.35);CF_tx(B,-4.8,y,'page '+m[0],{sz:14,b:1});CF_card(B,-1.4,y,1.4,.6,COL.gold,.2);CF_tx(B,-1.4,y,m[0]+' → '+m[1],{sz:15,b:1});CF_line(B,-.6,y,2.55,1.5-m[1]*.6,{c:m[2],w:1.6})});
   for(let f=0;f<8;f++){const y=1.5-f*.6,m=M.find(q=>q[1]===f);CF_card(B,3.5,y,1.8,.52,m?m[2]:COL.gray,m?.35:.12);CF_tx(B,3.5,y,'frame '+f+(m?'  = page '+m[0]:'  free'),{sz:13,c:m?COL.ink:COL.gray})}
   CF_tx(B,1.3,-2.0,'segmentation instead cuts',{sz:13,c:COL.gray});CF_tx(B,1.3,-2.5,'by logic: code, data, stack',{sz:13,c:COL.gray});
   CF_tx(B,-2.5,-3.7,'(page, offset) → table → (frame, offset)',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,m=M[k],y=1.5-m[0]*.7,fy=1.5-m[1]*.6;CF_ring(b,-4.8,y,1.5,.7,COL.ink,2.5);CF_ring(b,-1.4,y,1.5,.7,COL.ink,2.5);b.D(v3.lerp([-.6,y,0],[2.55,fy,0],(t/1.2)%1),.12,{f:m[2]})});
  }},
 {tp:5,t:'Virtual memory: a page fault brings a page in from disk',
  d:'Virtual memory lets a program be larger than RAM. Only the pages in use need to be in RAM; the rest wait on disk. When the CPU asks for a page not in RAM, the hardware raises a page fault: the OS finds a free frame (or evicts a rarely used page), copies the page in from disk, updates the page table and restarts the instruction. Locality keeps faults rare, so memory feels larger than RAM. Too many faults is thrashing.',
  draw(B,i){
   CF_b(B,-3.0,2.1,'RAM: physical frames',{sz:15,c:COL.teal});CF_b(B,3.4,2.1,'disk: the rest of the program',{sz:15,c:COL.blue});CF_b(B,0,2.1,'CPU asks for p2 → page fault',{sz:15,c:COL.red});
   CF_card(B,-3.0,.2,3.6,3.4,COL.teal,.1);CF_card(B,3.4,.2,4,3.4,COL.blue,.1);
   ['p0','p1','free','p3','free','p5'].forEach((f,k)=>{const x=-3.9+(k%2)*1.8,y=1.2-Math.floor(k/2);CF_card(B,x,y,1.5,.8,f==='free'?COL.gray:COL.teal,f==='free'?.15:.4);CF_tx(B,x,y,f,{sz:15,b:1,c:f==='free'?COL.gray:COL.ink})});
   ['p0','p1','p2','p3','p4','p5'].forEach((p,k)=>{const x=2.4+(k%2)*2.0,y=1.2-Math.floor(k/2);CF_card(B,x,y,1.6,.8,COL.blue,.4);CF_tx(B,x,y,p,{sz:15,b:1})});
   CF_arr(B,2.4,-.3,-2.1,.75,{c:COL.red,w:2.6,d:[6,4]});CF_tx(B,0,-.4,'copy p2 into a free frame',{sz:13,c:COL.red,b:1});
   CF_b(B,0,-2.2,'1 fault → 2 find a frame → 3 copy from disk → 4 update table → 5 restart',{sz:15,c:COL.red});
   CF_tx(B,0,-2.9,'locality makes faults rare, so memory feels larger than RAM; too many faults = thrashing',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%4)/4;if(u<.25)b.C([0,2.1,0],.3+.1*sin(t*10),{n:'z',c:COL.red,w:2});else if(u<.7){const v=(u-.25)/.45;b.D(v3.lerp([2.4,-.25,0],[-2.1,.75,0],v),.14,{f:COL.red})}else{b.D([-2.1,1.2,0],.14,{f:COL.red});CF_ring(b,-2.1,1.2,1.6,.9,COL.red,3)}});
  }},
 {tp:6,t:'CLI versus GUI: the same job through two interfaces',
  d:'The interface is the part of the OS you touch. A command-line interface (CLI) takes typed commands, like copy a.txt b.txt. It is precise, fast, light on memory and scriptable, but you must memorise the syntax. A graphical user interface (GUI) uses windows, icons, menus and a pointer (WIMP): you drag the file. It is easy to learn and discover, but needs more hardware. CLI for automation, GUI for discovery.',
  draw(B,i){
   CF_card(B,-3.2,.6,5.6,3.8,COL.gray,.12);CF_card(B,3.2,.6,5.6,3.8,COL.gold,.12);
   CF_b(B,-3.2,2.1,'CLI: command line',{sz:16,c:COL.teal});CF_b(B,3.2,2.1,'GUI: windows, icons, menus',{sz:16,c:COL.gold});
   ['> copy a.txt b.txt','> dir','> del old.log'].forEach((l,k)=>CF_tx(B,-5.6,1.2-k*.65,l,{sz:15,a:'left'}));
   CF_card(B,3.2,1.3,5.0,.5,COL.gray,.25);CF_tx(B,1.0,1.3,'File   Edit   View   Help',{sz:13,a:'left'});
   [['a.txt',2.2],['b.txt',4.2]].forEach(f=>{CF_card(B,f[1],.3,1.3,1.0,COL.blue,.3);CF_tx(B,f[1],.3,f[0],{sz:14,b:1})});
   CF_tx(B,3.2,-.6,'drag with the pointer; nothing to memorise',{sz:13,c:COL.gray});
   CF_b(B,-3.2,-1.8,'precise, scriptable, light on memory',{sz:14,c:COL.teal});CF_tx(B,-3.2,-2.3,'but you must learn the syntax',{sz:13,c:COL.gray});
   CF_b(B,3.2,-1.8,'easy to learn, discoverable',{sz:14,c:COL.gold});CF_tx(B,3.2,-2.3,'but needs more hardware and memory',{sz:13,c:COL.gray});
   CF_b(B,0,-3.6,'CLI for automation and precision; GUI for beginners and discovery',{sz:15,c:COL.red});
   B.dyn((t,b)=>{if(Math.floor(t*2)%2)b.D([-2.55,1.2,0],.08,{f:COL.red});const u=(t%3)/3,x=2.2+u*2,y=.9+.2*sin(u*6);b.D([x,y,0],.12,{f:COL.ink});b.L([[x,y,0],[x+.3,y-.3,0],[x+.1,y-.3,0],[x,y,0]],{c:COL.ink,w:1.5})});
  }},
 {tp:7,t:'File systems: NTFS, ext4 and APFS, with paths',
  d:'A file system organises files on a disk as a tree of directories; a path names each file; permissions say who may read or write it. Windows uses NTFS (journaling, compression, encryption), Linux ext4 (journaling, POSIX permissions) and macOS APFS (SSDs, snapshots, clones). Windows paths use backslashes, C:\Users\Amy\report.pdf; Linux and macOS use forward slashes from the root, /home/amy/report.pdf.',
  draw(B,i){
   const F=[['Windows','NTFS',['journaling','compression, encryption','permissions (ACLs)'],COL.blue],['Linux','ext4',['journaling','POSIX permissions','case-sensitive names'],COL.teal],['macOS','APFS',['built for SSDs','snapshots','clones (copy-on-write)'],COL.green]];
   F.forEach((c,k)=>{const x=-4.1+k*4.1;CF_card(B,x,1.0,3.7,2.8,c[3],.15);CF_tx(B,x,2.0,c[0],{sz:14,c:COL.gray});CF_b(B,x,1.5,c[1],{sz:22,c:c[3]});c[2].forEach((l,j)=>CF_tx(B,x,.8-j*.5,l,{sz:13}))});
   CF_tx(B,-3.6,-1.1,'Windows path:',{sz:13,c:COL.gray,a:'right'});CF_b(B,-3.3,-1.1,'C:\\Users\\Amy\\report.pdf',{sz:16,c:COL.blue,a:'left'});
   CF_tx(B,-3.6,-1.9,'Linux / macOS path:',{sz:13,c:COL.gray,a:'right'});CF_b(B,-3.3,-1.9,'/home/amy/report.pdf',{sz:16,c:COL.teal,a:'left'});
   CF_b(B,0,-2.8,'a file system = a directory tree + paths + permissions',{sz:15,c:COL.red});
   CF_tx(B,0,-3.4,'every OS: folders inside folders, starting from a root',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3;CF_ring(b,-4.1+k*4.1,1.0,3.85,3.0,COL.ink,3)});
  }}
];

PACK['cfet:3']=[
 {tp:0,t:'Why network? Sharing, communication, cost, reliability',
  d:'A computer network is two or more devices linked so that they can share resources and data. On the left five standalone computers each need their own printer and their own copy of every file. On the right the same five sit on a LAN: one shared printer, one file server, one backup for all, and email between users. The gains are sharing, communication, lower cost, reliability and easy growth.',
  draw(B,i){
   CF_b(B,-3.3,2.3,'standalone: five of everything',{sz:15,c:COL.gray});CF_b(B,3.3,2.3,'networked: shared once',{sz:15,c:COL.teal});
   for(let k=0;k<5;k++){const x=-5.4+k*.95;CF_pill(B,x,1.5,.8,'PC',COL.blue,13);CF_pill(B,x,.5,.8,'P',COL.gray,13);CF_line(B,x,1.2,x,.8,{c:COL.gray,w:1.2})}
   CF_tx(B,-3.3,-.3,'5 printers, 5 copies of each file',{sz:13,c:COL.gray});
   for(let k=0;k<5;k++){const x=1.2+k*1.05;CF_pill(B,x,1.5,.8,'PC',COL.blue,13);CF_line(B,x,1.2,3.3,.9,{c:COL.teal,w:1.4})}
   CF_card(B,3.3,.6,1.3,.6,COL.teal,.35);CF_tx(B,3.3,.6,'switch',{sz:13,b:1,c:COL.teal});
   CF_line(B,2.9,.5,1.9,-.3,{c:COL.teal,w:1.4});CF_line(B,3.7,.5,4.7,-.3,{c:COL.teal,w:1.4});
   CF_pill(B,1.9,-.6,1.3,'printer',COL.green,13);CF_pill(B,4.7,-.6,1.5,'file server',COL.gold,13);
   CF_tx(B,3.3,-1.3,'one printer, one server, one backup',{sz:13,c:COL.teal});
   [['share files and printers',-4,COL.teal],['communicate: email, chat',0,COL.gold],['cost, reliability, growth',4,COL.green]].forEach(r=>CF_pill(B,r[1],-2.2,r[0].length*.13+.6,r[0],r[2],14));
   CF_b(B,0,-3.7,'a network = two or more devices linked to share resources and data',{sz:15,c:COL.red});
   B.dyn((t,b)=>{for(let k=0;k<5;k++){const u=(t*.6+k*.2)%1;b.D(v3.lerp([1.2+k*1.05,1.2,0],[3.3,.9,0],u),.08,{f:COL.red})}const v=(t*.6)%1;b.D(v3.lerp([3.3,.5,0],[4.7,-.3,0],v),.1,{f:COL.red});b.D(v3.lerp([3.3,.5,0],[1.9,-.3,0],(v+.5)%1),.1,{f:COL.red})});
  }},
 {tp:1,t:'Guided media: twisted pair, coaxial and fibre optic',
  d:'Guided (wired) media carry the signal along a cable. Twisted pair: two twisted copper wires; the cheapest, for phones and Ethernet LANs, about 100 m, 1 Gbps. Coaxial: shielded copper core; TV cable, older LANs. Fibre optic: light pulses in glass; Gbps over many kilometres, immune to interference, costlier and harder to join. Compare on bandwidth, distance, cost and noise immunity; fibre wins three of four.',
  draw(B,i){
   const rows=[['twisted pair',1.5,COL.teal,['cheap; phones, Ethernet LANs','about 100 m, up to 1 Gbps','two copper wires twisted']],['coaxial',.1,COL.gold,['TV cable, older LANs','better shielded than twisted pair','copper core inside a braid']],['fibre optic',-1.3,COL.blue,['Gbps over many kilometres','immune to electromagnetic noise','light in glass; costly to join']]];
   rows.forEach(r=>{CF_b(B,-3.6,r[1]+.5,r[0],{sz:15,c:r[2]});r[3].forEach((l,j)=>CF_tx(B,2.7,r[1]+.4-j*.4,l,{sz:13}))});
   B.F(u=>[u,1.5+sin(u*8)*.12,.1],-5.6,-1.6,{c:COL.teal,w:2.4,seg:60});B.F(u=>[u,1.5-sin(u*8)*.12,.1],-5.6,-1.6,{c:COL.blue,w:2.4,seg:60});
   B.L([[-5.6,.1,0],[-1.6,.1,0]],{c:COL.gray,w:7});B.L([[-5.6,.1,.05],[-1.6,.1,.05]],{c:COL.gold,w:2.4});B.C([-1.4,.1,0],.22,{n:'x',c:COL.gray,w:2.4});B.C([-1.4,.1,0],.08,{n:'x',c:COL.gold,w:2});
   B.L([[-5.6,-1.3,0],[-1.6,-1.3,0]],{c:COL.blue,w:7});B.L([[-5.6,-1.3,.05],[-1.6,-1.3,.05]],{c:COL.red,w:1.6});
   CF_b(B,0,-2.5,'compare on: bandwidth · distance · cost · noise immunity',{sz:15,c:COL.ink});
   CF_b(B,0,-3.2,'fibre wins three of the four; it loses only on cost',{sz:15,c:COL.red});
   B.dyn((t,b)=>{for(let k=0;k<3;k++){const u=(t*.5+k*.33)%1;b.D([-5.6+u*4,-1.3,.05],.1,{f:COL.red})}const v=(t*.7)%1;b.D([-5.6+v*4,.1,.05],.1,{f:COL.gold})});
  }},
 {tp:1,t:'Unguided media: radio, microwave, infrared',
  d:'Unguided media carry signals through the air as radio waves: no cable, but the signal spreads. Radio waves are omni-directional and pass through walls: Wi-Fi, Bluetooth, mobile phones. Microwaves are directional and need line of sight: tower-to-tower links and satellites. Infrared is very short range and line of sight, blocked by walls: TV remotes. Satellites cover most but add latency.',
  draw(B,i){
   B.Y([-5.2,0,0],.08,1.7,{f:COL.teal});[.5,.9,1.3].forEach(r=>B.C([-5.2,1.4,0],r,{n:'z',c:COL.teal,w:1.6}));
   CF_b(B,-5.2,-.5,'radio',{sz:15,c:COL.teal});CF_tx(B,-5.2,-1.0,'Wi-Fi, Bluetooth, mobile',{sz:13,c:COL.gray});CF_tx(B,-5.2,-1.5,'omni-directional',{sz:13,c:COL.gray});
   B.Y([-1.4,-.3,0],.08,1.6,{f:COL.gold});B.Y([2.6,-.3,0],.08,1.6,{f:COL.gold});B.L([[-1.4,1.4,0],[2.6,1.4,0]],{c:COL.gold,w:3});
   CF_b(B,.6,-.7,'microwave',{sz:15,c:COL.gold});CF_tx(B,.6,-1.2,'line of sight, tower to tower',{sz:13,c:COL.gray});CF_tx(B,.6,-1.7,'also satellite links',{sz:13,c:COL.gray});
   CF_card(B,4.8,-.4,.9,.5,COL.ink,.5);CF_card(B,4.8,1.0,1.8,1.1,COL.blue,.25);CF_tx(B,4.8,1.0,'TV',{sz:15,b:1,c:COL.blue});B.L([[4.8,-.1,0],[4.8,.4,0]],{c:COL.red,w:2,d:[6,4]});
   CF_b(B,4.8,-1.0,'infrared',{sz:15,c:COL.red});CF_tx(B,4.8,-1.5,'remote controls, a few metres',{sz:13,c:COL.gray});
   CF_tx(B,0,-3.0,'all three are electromagnetic waves: nothing to wire, but the signal spreads and weakens',{sz:14,c:COL.gray});
   CF_b(B,0,-3.6,'satellite: widest coverage, but the long trip adds latency',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const r=.3+(t*.6%1)*1.2;b.C([-5.2,1.4,0],r,{n:'z',c:COL.teal,w:2});b.D([-1.4+(t*.7%1)*4,1.4,0],.11,{f:COL.gold});if(Math.floor(t*3)%2)b.D([4.8,.15,0],.09,{f:COL.red})});
  }},
 {tp:2,t:'Serial and parallel; simplex, half-duplex, full-duplex',
  d:'Serial sends the bits of a word one after another down one wire; parallel sends them all at once on one wire per bit. Parallel is quicker for a short distance but over distance bits arrive skewed, so long links (USB, SATA, networks) are serial. Three modes: simplex, one way only (keyboard to computer); half-duplex, both ways but not at once (walkie-talkie); full-duplex, both ways at once (telephone, Ethernet).',
  draw(B,i){
   CF_b(B,-3.9,2.3,'serial: one wire, bit by bit',{sz:15,c:COL.teal});CF_b(B,1.6,2.3,'parallel: one wire per bit',{sz:15,c:COL.gold});
   ['1','0','1','1'].forEach((s,k)=>CF_card(B,-4.6+k*.7,1.5,.6,.6,COL.teal,.3));CF_line(B,-5.1,1.1,-2.3,1.1,{c:COL.teal,w:2.4});CF_arr(B,-2.3,1.1,-1.8,1.1,{c:COL.teal,w:2.4});
   CF_tx(B,-3.5,.6,'4 clocks for 4 bits',{sz:13,c:COL.gray});
   ['1','0','1','1'].forEach((s,k)=>{const y=1.5-k*.4;CF_card(B,-.6,y,.6,.6,COL.gold,.3);CF_line(B,-.3,y,2.4,y,{c:COL.gold,w:2});CF_arr(B,2.4,y,2.9,y,{c:COL.gold,w:2})});
   CF_tx(B,1.2,-.2,'4 wires: 4 bits in 1 clock',{sz:13,c:COL.gray});
   const M=[['simplex','keyboard → computer',0],['half-duplex','walkie-talkie',1],['full-duplex','telephone, Ethernet',2]];
   M.forEach((m,k)=>{const xa=-5.4+k*4,x2=xa+2.8;CF_pill(B,xa,-1.1,.5,'A',COL.blue,14);CF_pill(B,x2,-1.1,.5,'B',COL.green,14);
    if(k===0)CF_arr(B,xa+.3,-1.1,x2-.3,-1.1,{c:COL.ink,w:2.2});
    if(k===1){CF_arr(B,xa+.3,-1.0,x2-.3,-1.0,{c:COL.ink,w:2.2});CF_arr(B,x2-.3,-1.25,xa+.3,-1.25,{c:COL.gray,w:2,d:[6,4]})}
    if(k===2){CF_arr(B,xa+.3,-1.0,x2-.3,-1.0,{c:COL.ink,w:2.2});CF_arr(B,x2-.3,-1.25,xa+.3,-1.25,{c:COL.ink,w:2.2})}
    CF_b(B,xa+1.4,-1.9,m[0],{sz:15,c:[COL.teal,COL.gold,COL.red][k]});CF_tx(B,xa+1.4,-2.4,m[1],{sz:13,c:COL.gray})});
   CF_b(B,0,-3.7,'simplex: one way · half-duplex: take turns · full-duplex: both at once',{sz:14,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/2)%3,u=(t%2)/2,xa=-5.4+k*4,x2=xa+2.8;if(k===0)b.D(v3.lerp([xa+.3,-1.1,0],[x2-.3,-1.1,0],u),.1,{f:COL.red});if(k===1)b.D(u<.5?v3.lerp([xa+.3,-1,0],[x2-.3,-1,0],u*2):v3.lerp([x2-.3,-1.25,0],[xa+.3,-1.25,0],u*2-1),.1,{f:COL.red});if(k===2){b.D(v3.lerp([xa+.3,-1,0],[x2-.3,-1,0],u),.1,{f:COL.red});b.D(v3.lerp([x2-.3,-1.25,0],[xa+.3,-1.25,0],u),.1,{f:COL.red})}});
  }},
 {tp:3,t:'LAN, MAN and WAN: scale, ownership and technology',
  d:'Networks are classified by the ground they cover. LAN: a room, building or campus, privately owned, Ethernet or Wi-Fi, the highest speeds. MAN: a city, often over fibre rings or cable networks run by a carrier. WAN: a country or the world, leased lines and the internet itself, lower speed per user, highest cost. The larger the network, the slower the link and the more owners involved. The Internet is the largest WAN.',
  draw(B,i){
   B.C([-3.0,0,0],3.0,{n:'z',c:COL.red,w:2.4});B.C([-3.0,0,0],2.0,{n:'z',c:COL.gold,w:2.4});B.C([-3.0,0,0],1.0,{n:'z',c:COL.teal,w:2.4});
   CF_b(B,-3.0,-.6,'LAN',{sz:16,c:COL.teal});CF_b(B,-3.0,-1.5,'MAN',{sz:16,c:COL.gold});CF_b(B,-3.0,-2.5,'WAN',{sz:16,c:COL.red});
   CF_tx(B,2.9,1.9,'covers, and typical technology',{sz:13,c:COL.gray});
   [['LAN',1.3,'building, campus','office Ethernet + Wi-Fi',COL.teal],['MAN',.2,'a city','cable network, fibre ring',COL.gold],['WAN',-.9,'country, world','leased lines, the Internet',COL.red]].forEach((r,k)=>{CF_b(B,.6,r[1],r[0],{sz:15,c:r[4]});CF_tx(B,2.9,r[1],r[2],{sz:13});CF_tx(B,2.9,r[1]-.5,r[3],{sz:13,c:COL.gray})});
   CF_b(B,0,-3.3,'bigger network → slower link, more owners involved, higher cost',{sz:14,c:COL.red});
   B.dyn((t,b)=>{const r=1+(t*.5%1)*2;b.C([-3.0,0,0],r,{n:'z',c:COL.ink,w:1.5})});
  }},
 {tp:4,t:'Mesh link count: n(n − 1)/2, counted for six nodes',
  d:'A full mesh connects every node to every other. Each of the n nodes links to the other n − 1, and counting both ends doubles it, so links = n(n − 1)/2. For six nodes: 6 × 5 / 2 = 15; for ten nodes, 45. A star needs n links, a ring n links, a bus one backbone with n taps. The mesh is the most reliable (many links can fail without splitting the network) and the most expensive. Show formula and substitution.',
  draw(B,i){
   const N=[[-2.6+1.8,.2,0],[-2.6-1.8,.2,0],[-2.6,2.0,0],[-2.6,-1.6,0],[-2.6,.2,1.4],[-2.6,.2,-1.4]],L=[];
   N.forEach((p,k)=>N.forEach((q,j)=>{if(j>k)L.push([k,j])}));
   CF_tx(B,2.8,2.2,'n nodes, each joined to the other n − 1',{sz:13,c:COL.gray});
   CF_b(B,2.8,1.5,'links = n(n − 1)/2',{sz:20,c:COL.red});CF_b(B,2.8,.8,'6 × 5 ÷ 2 = 15',{sz:18,c:COL.ink});CF_tx(B,2.8,.2,'10 nodes → 45 links',{sz:13,c:COL.gray});
   CF_tx(B,2.8,-1.0,'star: n links · ring: n links',{sz:13,c:COL.gray});CF_tx(B,2.8,-1.5,'bus: 1 backbone + n taps',{sz:13,c:COL.gray});CF_tx(B,2.8,-2.0,'mesh: n(n − 1)/2',{sz:13,c:COL.red,b:1});
   CF_tx(B,2.8,-2.7,'most reliable: many links can fail',{sz:13,c:COL.teal});CF_tx(B,2.8,-3.2,'most expensive: all that cable',{sz:13,c:COL.gold});
   B.dyn((t,b)=>{const k=Math.floor(t/.4)%16;L.forEach((l,j)=>{const p=N[l[0]],q=N[l[1]];if(j<k)b.L([p,q],{c:COL.gold,w:2});else if(j===k)b.L([p,q],{c:COL.red,w:3})});N.forEach((p,j)=>nd(b,p,'ABCDEF'[j],COL.teal,.22))});
  }},
 {tp:4,t:'Topology comparison: wiring, strength, weak point',
  d:'Each topology has a weak point. Bus: one backbone; cheapest, but a break in it brings down the whole segment. Ring: data goes one way round a loop, token controls turns; one break stops it. Star: every node wired to a central switch; easy to manage, a cable fault hits one node, but the switch is a single point of failure. Mesh: redundant links; most reliable and costliest. One advantage and one drawback each.',
  draw(B,i){
   CF_tx(B,-5.4,2.1,'topology',{sz:13,c:COL.gray});CF_tx(B,-3.0,2.1,'how it is wired',{sz:13,c:COL.gray});CF_tx(B,.6,2.1,'advantage',{sz:13,c:COL.gray});CF_tx(B,4.2,2.1,'drawback',{sz:13,c:COL.gray});
   const R=[['bus',1.2,'one shared backbone','cheapest cable','backbone break kills all',COL.blue],['ring',.4,'loop, token passes','orderly, no collisions','one break stops the ring',COL.gold],['star',-.4,'all wires to a switch','easy to manage','switch = single point of failure',COL.teal],['mesh',-1.2,'every node to every node','most reliable','most expensive',COL.red]];
   R.forEach(r=>{const y=r[1];CF_b(B,-5.4,y,r[0],{sz:14,c:r[5]});CF_tx(B,-3.0,y,r[2],{sz:13});CF_tx(B,.6,y,r[3],{sz:13,c:COL.green});CF_tx(B,4.2,y,r[4],{sz:13,c:COL.red});CF_line(B,-6.2,y-.4,6.2,y-.4,{c:COL.gray,w:1,d:[3,4]})});
   CF_b(B,0,-2.3,'one advantage and one drawback each: that is the exam answer',{sz:14,c:COL.ink});
   CF_tx(B,0,-3.0,'all four share one rule: the single point of failure decides the risk',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,y=[1.2,.4,-.4,-1.2][k];b.L([[-6.2,y-.4,0],[6.2,y-.4,0]],{c:COL.gold,w:3})});
  }},
 {tp:5,t:'Protocols: a layered stack and encapsulation',
  d:'A protocol is the set of rules two devices agree on: syntax (message format), semantics (meaning and actions) and timing (who sends when, how fast). Protocols sit in layers, each using the layer below: HTTP or DNS on top, TCP or UDP, then IP, then Ethernet or Wi-Fi. Sending, every layer adds its own header (encapsulation): data becomes a segment, then a packet, then a frame; the receiver strips them in reverse.',
  draw(B,i){
   CF_b(B,-3.6,2.3,'sender',{sz:15,c:COL.blue});CF_b(B,3.6,2.3,'receiver',{sz:15,c:COL.green});CF_b(B,0,2.3,'payload grows',{sz:13,c:COL.gray});
   const Ly=[['HTTP, DNS, FTP',COL.red,1.5],['TCP / UDP',COL.gold,.7],['IP',COL.teal,-.1],['Ethernet / Wi-Fi',COL.blue,-.9]];
   Ly.forEach(l=>{CF_card(B,-3.6,l[2],3.6,.66,l[1],.3);CF_tx(B,-3.6,l[2],l[0],{sz:14,b:1,c:l[1]});CF_card(B,3.6,l[2],3.6,.66,l[1],.3);CF_tx(B,3.6,l[2],l[0],{sz:14,b:1,c:l[1]})});
   ['data','segment','packet','frame'].forEach((s,k)=>CF_pill(B,0,1.5-k*.8,1.5,s,COL.gray,13));
   CF_line(B,-3.6,-1.5,3.6,-1.5,{c:COL.ink,w:2.4});CF_line(B,-3.6,-1.25,-3.6,-1.5,{c:COL.ink,w:2.4});CF_line(B,3.6,-1.5,3.6,-1.25,{c:COL.ink,w:2.4});
   CF_tx(B,0,-1.95,'each layer adds a header going down and removes it going up (encapsulation)',{sz:13,c:COL.gray});
   CF_b(B,0,-2.6,'a protocol = agreed syntax · semantics · timing',{sz:15,c:COL.red});
   CF_tx(B,0,-3.3,'TCP/IP is the Internet family of protocols',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%6)/6;let p;if(u<.35)p=[-3.6,1.5-u/.35*3,0];else if(u<.55)p=[-3.6+(u-.35)/.2*7.2,-1.5,0];else if(u<.9)p=[3.6,-1.5+(u-.55)/.35*3,0];else p=[3.6,1.5,0];b.D(p,.14,{f:COL.red});const k=Math.min(3,Math.floor(u*4));CF_ring(b,0,1.5-k*.8,1.6,.7,COL.ink,2.5)});
  }},
 {tp:6,t:'Network devices: five boxes, five jobs',
  d:'Five devices, by the layer they work at. Hub: layer 1, a dumb repeater that repeats every bit to every port, so all ports share one collision domain. Switch: layer 2, learns which MAC address sits on which port and forwards a frame only there. Router: layer 3, reads IP addresses and picks the path between networks. Modem: converts digital bits to and from the line’s signal. Gateway: translates between unlike systems.',
  draw(B,i){
   CF_tx(B,-4.6,2.1,'device',{sz:13,c:COL.gray});CF_tx(B,-2.3,2.1,'layer',{sz:13,c:COL.gray});CF_tx(B,-.1,2.1,'reads',{sz:13,c:COL.gray});CF_tx(B,3.9,2.1,'job',{sz:13,c:COL.gray});
   const R=[['hub',1.3,'1 physical','the bits','repeats to every port; one collision domain',COL.gray],['switch',.5,'2 data link','MAC address','forwards only to the destination port',COL.teal],['router',-.3,'3 network','IP address','joins networks; picks the best path',COL.red],['modem',-1.1,'1 + signal','the carrier','digital ↔ analog for the ISP line',COL.gold],['gateway',-1.9,'any','protocols','translates between unlike systems',COL.blue]];
   R.forEach(r=>{CF_b(B,-4.6,r[1],r[0],{sz:15,c:r[5]});CF_tx(B,-2.3,r[1],r[2],{sz:13,c:COL.gray});CF_tx(B,-.1,r[1],r[3],{sz:13});CF_tx(B,3.9,r[1],r[4],{sz:13})});
   CF_b(B,0,-3.1,'hub shouts, switch whispers, router navigates, gateway translates',{sz:15,c:COL.red});
   CF_tx(B,0,-3.7,'layer numbers are OSI layers: 1 physical, 2 data link, 3 network',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5,y=[1.3,.5,-.3,-1.1,-1.9][k];b.L([[-6,y-.35,0],[6,y-.35,0]],{c:COL.gold,w:3})});
  }},
 {tp:6,t:'Home network: laptop → switch → router → modem → ISP',
  d:'Follow a packet leaving your laptop. A switch (often inside the router) forwards it by MAC address to the router. The router (the LAN’s default gateway) reads the destination IP address, swaps your private address for its public one (NAT) and hands the packet to the modem. The modem turns the bits into the signal the ISP line carries. At the ISP a gateway passes packets between the carrier network and the internet.',
  draw(B,i){
   const T=[['laptop',-4.5,'private IP address',COL.blue],['switch',-1.5,'forwards by MAC',COL.teal],['router',1.5,'reads IP, NAT',COL.red],['modem',4.5,'digital ↔ analog',COL.gold]],Bo=[['ISP line',4.5,'carries the signal',COL.gray],['gateway',1.5,'translates protocols',COL.blue],['Internet',-1.5,'public addresses',COL.green]];
   T.forEach(r=>{CF_card(B,r[1],1.2,2.2,1.0,r[3],.3);CF_b(B,r[1],1.35,r[0],{sz:15,c:r[3]});CF_tx(B,r[1],.4,r[2],{sz:13,c:COL.gray})});
   Bo.forEach(r=>{CF_card(B,r[1],-1.3,2.2,1.0,r[3],.3);CF_b(B,r[1],-1.15,r[0],{sz:15,c:r[3]});CF_tx(B,r[1],-2.0,r[2],{sz:13,c:COL.gray})});
   [-3.4,-.4,2.6].forEach(x=>CF_arr(B,x,1.2,x+.6,1.2,{c:COL.ink,w:2.4}));CF_arr(B,4.5,.65,4.5,-.75,{c:COL.ink,w:2.4});[3.4,.4].forEach(x=>CF_arr(B,x,-1.3,x-.6,-1.3,{c:COL.ink,w:2.4}));
   CF_b(B,0,-3.3,'the router is the default gateway of the LAN; a gateway joins unlike networks',{sz:14,c:COL.red});
   CF_tx(B,0,-3.9,'NAT lets many private addresses share one public address',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const P=[[-4.5,1.2],[-1.5,1.2],[1.5,1.2],[4.5,1.2],[4.5,-1.3],[1.5,-1.3],[-1.5,-1.3]],k=Math.floor(t/1)%6,u=t%1;b.D(v3.lerp([P[k][0],P[k][1],0],[P[k+1][0],P[k+1][1],0],u),.14,{f:COL.red})});
  }},
 {tp:7,t:'Wireless networking: Bluetooth, Wi-Fi and cellular',
  d:'Wireless networking replaces the cable with radio waves, so the medium is shared by everyone in range and must be secured (WPA2 or WPA3 for Wi-Fi). Bluetooth: a personal area network (PAN) of about 10 m, low power, for earphones and watches. Wi-Fi (IEEE 802.11): a local area network of about 50–100 m via an access point. Cellular (4G, 5G): wide-area mobility through base stations, kilometres.',
  draw(B,i){
   CF_b(B,-4.2,2.3,'Bluetooth',{sz:16,c:COL.teal});CF_b(B,0,2.3,'Wi-Fi',{sz:16,c:COL.gold});CF_b(B,4.2,2.3,'cellular 4G / 5G',{sz:16,c:COL.red});
   CF_card(B,-4.2,.9,.8,1.4,COL.teal,.35);arc(B,[-4.2,.9,0],1.1,-.9,.9,{c:COL.teal,w:1.6});arc(B,[-4.2,.9,0],1.6,-.9,.9,{c:COL.teal,w:1.2});
   B.Y([0,0,0],.25,.5,{f:COL.gold});arc(B,[0,.5,0],1.5,-.9,.9,{c:COL.gold,w:1.6});arc(B,[0,.5,0],2.1,-.9,.9,{c:COL.gold,w:1.2});
   B.Y([4.2,-1.0,0],.1,2.2,{f:COL.red});arc(B,[4.2,1.0,0],1.4,-.9,.9,{c:COL.red,w:1.6});arc(B,[4.2,1.0,0],2.0,-.9,.9,{c:COL.red,w:1.2});
   CF_b(B,-4.2,-1.7,'PAN, about 10 m',{sz:14,c:COL.teal});CF_tx(B,-4.2,-2.2,'earphones, watch, file transfer',{sz:13,c:COL.gray});
   CF_b(B,0,-1.7,'WLAN, about 50–100 m',{sz:14,c:COL.gold});CF_tx(B,0,-2.2,'802.11, 2.4 GHz and 5 GHz',{sz:13,c:COL.gray});
   CF_b(B,4.2,-1.7,'wide area, kilometres',{sz:14,c:COL.red});CF_tx(B,4.2,-2.2,'base stations, 4G and 5G',{sz:13,c:COL.gray});
   CF_b(B,0,-3.5,'the air is a shared medium: encrypt with WPA2 / WPA3',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const r=(t*.5%1);b.C([-4.2,.9,0],.4+r*1.3,{n:'z',c:COL.teal,w:1.5});b.C([0,.5,0],.5+r*1.7,{n:'z',c:COL.gold,w:1.5});b.C([4.2,1.0,0],.5+r*1.6,{n:'z',c:COL.red,w:1.5})});
  }},
 {tp:8,t:'IP addresses: IPv4 has 32 bits, IPv6 has 128',
  d:'An IP address identifies a host on a network. IPv4 has 32 bits written as four numbers 0–255, e.g. 192.168.1.10; left part = network, right part = host. Private ranges (10.x, 172.16–31.x, 192.168.x) are reused everywhere, and a router uses NAT to share one public address. IPv4 has only about 4.3 billion addresses, so IPv6 has 128 bits in eight groups of four hex digits, about 3.4 × 10³⁸ addresses.',
  draw(B,i){
   CF_b(B,0,2.3,'IPv4: 32 bits = four octets, each 0–255',{sz:15,c:COL.blue});
   ['192','168','1','10'].forEach((o,k)=>{CF_card(B,-3.6+k*2.4,1.6,2.0,.8,COL.blue,.3);CF_tx(B,-3.6+k*2.4,1.7,o,{sz:20,b:1,c:COL.blue});CF_tx(B,-3.6+k*2.4,1.0,['11000000','10101000','00000001','00001010'][k],{sz:13,c:COL.gray})});
   CF_line(B,-4.6,.65,1.4,.65,{c:COL.teal,w:2});CF_tx(B,-1.6,.35,'network part (192.168.1)',{sz:13,c:COL.teal,b:1});CF_tx(B,3.6,.35,'host part (.10)',{sz:13,c:COL.red,b:1});
   CF_b(B,0,-.35,'IPv6: 128 bits = eight groups of four hex digits',{sz:15,c:COL.teal});
   ['2001','0db8','85a3','0000','0000','8a2e','0370','7334'].forEach((g,k)=>{CF_card(B,-5.25+k*1.5,-1.45,1.35,.7,COL.teal,.3);CF_tx(B,-5.25+k*1.5,-1.45,g,{sz:14,b:1,c:COL.teal})});
   CF_tx(B,0,-2.5,'“::” replaces a run of zero groups: 2001:db8:85a3::8a2e:370:7334',{sz:13,c:COL.gray});
   CF_b(B,0,-3.0,'about 4.3 billion addresses  →  about 3.4 × 10³⁸ addresses',{sz:15,c:COL.red});
   CF_tx(B,0,-3.6,'private ranges and NAT made IPv4 last longer; IPv6 removes the shortage',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/.6)%4;CF_ring(b,-3.6+k*2.4,1.5,2.1,1.4,COL.gold,3);const j=Math.floor(t/.3)%8;CF_ring(b,-5.25+j*1.5,-1.45,1.45,.8,COL.gold,3)});
  }},
 {tp:9,t:'TCP versus UDP: three-way handshake or just send',
  d:'TCP is connection-oriented and reliable: it starts with a three-way handshake (SYN, SYN-ACK, ACK); every segment is numbered and acknowledged, lost ones are resent, so data arrives in order. HTTP, email and file transfer use it. UDP is connectionless: it sends datagrams with no handshake, acknowledgement or ordering, fast and light; DNS, video calls, streaming and games use it. TCP for correctness, UDP for speed.',
  draw(B,i){
   const A=-4.4,Bx=-.6,C=2.6,D=5.6;
   CF_b(B,-2.5,2.45,'TCP: connect, then send reliably',{sz:15,c:COL.blue});CF_b(B,4.1,2.45,'UDP: just send',{sz:15,c:COL.gold});
   [A,Bx,C,D].forEach(x=>{CF_line(B,x,1.9,x,-1.6,{c:COL.gray,w:1.5,d:[5,4]})});
   CF_pill(B,A,1.7,.9,'client',COL.blue,13);CF_pill(B,Bx,1.7,.9,'server',COL.green,13);CF_pill(B,C,1.7,.9,'client',COL.blue,13);CF_pill(B,D,1.7,.9,'server',COL.green,13);
   CF_arr(B,A+.5,1.2,Bx-.5,1.2,{c:COL.blue,w:2.4});CF_tx(B,-2.5,1.45,'SYN',{sz:13,c:COL.blue,b:1});
   CF_arr(B,Bx-.5,.6,A+.5,.6,{c:COL.green,w:2.4});CF_tx(B,-2.5,.85,'SYN-ACK',{sz:13,c:COL.green,b:1});
   CF_arr(B,A+.5,0,Bx-.5,0,{c:COL.blue,w:2.4});CF_tx(B,-2.5,.25,'ACK',{sz:13,c:COL.blue,b:1});
   CF_arr(B,A+.5,-.7,Bx-.5,-.7,{c:COL.blue,w:2.4});CF_tx(B,-2.5,-.45,'data, numbered',{sz:13,c:COL.blue,b:1});
   CF_arr(B,Bx-.5,-1.4,A+.5,-1.4,{c:COL.green,w:2.4});CF_tx(B,-2.5,-1.15,'ACK each segment',{sz:13,c:COL.green,b:1});
   CF_arr(B,C+.5,.6,D-.5,.6,{c:COL.gold,w:2.4});CF_tx(B,4.1,.85,'datagram',{sz:13,c:COL.gold,b:1});
   CF_arr(B,C+.5,-.2,D-.5,-.2,{c:COL.gold,w:2.4});CF_tx(B,4.1,.05,'datagram',{sz:13,c:COL.gold,b:1});
   CF_tx(B,4.1,-1.0,'no handshake, no ACK,',{sz:13,c:COL.gray});CF_tx(B,4.1,-1.45,'no ordering',{sz:13,c:COL.gray});
   CF_b(B,0,-2.3,'TCP: HTTP, email, files  ·  reliable, ordered',{sz:14,c:COL.blue});CF_b(B,0,-3.0,'UDP: DNS, calls, streaming, games  ·  fast, no guarantee',{sz:14,c:COL.gold});
   CF_b(B,0,-3.6,'every byte must arrive → TCP; a late byte is useless → UDP',{sz:14,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/.9)%5,y=[1.2,.6,0,-.7,-1.4][k],l2r=k!==1&&k!==4,u=(t/.9)%1;b.D(l2r?v3.lerp([A+.5,y,0],[Bx-.5,y,0],u):v3.lerp([Bx-.5,y,0],[A+.5,y,0],u),.12,{f:COL.red});const v=(t*.9)%1;b.D(v3.lerp([C+.5,.6,0],[D-.5,.6,0],v),.12,{f:COL.red})});
  }},
 {tp:9,t:'HTTP, FTP, DNS and the parts of a URL',
  d:'Four application-level names, each with one job. HTTP fetches web pages; HTTPS is HTTP wrapped in TLS encryption. FTP transfers files. DNS turns names into IP addresses first. A URL (uniform resource locator) is the address of one resource with parts in order: scheme (https), host (www.example.com), optional port (:443), path (/courses/page.html) and query (?q=iot). Split a URL into these five parts in the exam.',
  draw(B,i){
   CF_tx(B,0,2.1,'https://www.example.com:443/courses/page.html?q=iot',{sz:17,b:1});
   [['scheme',-3.7],['host',-1.3],['port',.5],['path',2.5],['query',4.6]].forEach(l=>{CF_line(B,l[1],1.85,l[1],1.45,{c:COL.gray,w:1.2});CF_tx(B,l[1],1.2,l[0],{sz:13,c:COL.gray})});
   const P=[['HTTP / HTTPS','web pages','HTTPS = HTTP + TLS',-4.5,COL.red],['FTP','file transfer','upload and download',-1.5,COL.gold],['DNS','name → IP address','asked before connecting',1.5,COL.teal],['URL','address of a resource','scheme + host + path',4.5,COL.blue]];
   P.forEach(p=>{CF_card(B,p[3],-.9,2.7,1.7,p[4],.2);CF_b(B,p[3],-.45,p[0],{sz:15,c:p[4]});CF_tx(B,p[3],-.95,p[1],{sz:13,b:1});CF_tx(B,p[3],-1.4,p[2],{sz:13,c:COL.gray})});
   CF_tx(B,0,-2.7,'order of events: DNS (name → IP), then TCP, then HTTP GET, then the page',{sz:14,c:COL.gray});
   CF_b(B,0,-3.4,'ports: HTTP 80 · HTTPS 443 · FTP 21 · DNS 53',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5,x=[-3.7,-1.3,.5,2.5,4.6][k];CF_ring(b,x,1.2,.9,.5,COL.gold,3)});
  }},
 {tp:10,t:'Client–server: request and response; peer-to-peer',
  d:'In the client–server model one program, the server, runs all the time and offers a service; clients ask when they need it. The client sends a request, the server does the work and returns the response. Many clients share one server, and the server is a single point of failure. Contrast peer-to-peer (P2P): every node is both client and server, as in file sharing; no central machine, but harder to secure.',
  draw(B,i){
   CF_b(B,-3.2,2.3,'client–server',{sz:16,c:COL.teal});CF_b(B,3.3,2.3,'peer-to-peer',{sz:16,c:COL.gold});
   CF_card(B,-3.2,1.3,2.4,1.0,COL.teal,.35);CF_b(B,-3.2,1.3,'SERVER',{sz:16,c:COL.teal});
   [-5.0,-3.2,-1.4].forEach((x,k)=>{CF_card(B,x,-.8,1.4,.8,COL.blue,.35);CF_tx(B,x,-.8,'client',{sz:13,b:1,c:COL.blue});CF_arr(B,x-.2,-.4,-3.3+(x+3.2)*.3-.2,.8,{c:COL.blue,w:2});CF_arr(B,-3.3+(x+3.2)*.3+.2,.8,x+.2,-.4,{c:COL.green,w:2})});
   CF_tx(B,-5.6,.1,'blue: request',{sz:13,c:COL.blue,a:'right'});CF_tx(B,-5.6,-.3,'green: response',{sz:13,c:COL.green,a:'right'});
   const Q=[[1.6,1.6],[5.0,1.6],[1.6,-.2],[5.0,-.2]];Q.forEach((p,k)=>Q.forEach((q,j)=>{if(j>k)CF_line(B,p[0],p[1],q[0],q[1],{c:COL.gray,w:1.4})}));Q.forEach(p=>CF_pill(B,p[0],p[1],.8,'PC',COL.gold,13));
   CF_tx(B,3.3,-1.0,'every node is both client and server',{sz:13,c:COL.gray});
   CF_tx(B,0,-1.9,'client–server: central server; easy to manage and secure; the server is a single point of failure',{sz:13,c:COL.ink});
   CF_tx(B,0,-2.5,'peer-to-peer: no central machine; cheap; hard to secure and back up',{sz:13,c:COL.ink});
   CF_b(B,0,-3.2,'examples: web, email, database · file sharing, blockchain',{sz:14,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,x=[-5.0,-3.2,-1.4][k],u=(t/1.5)%1;b.D(v3.lerp([x-.2,-.4,0],[-3.3+(x+3.2)*.3-.2,.8,0],u<.5?u*2:1),.1,{f:COL.blue});b.D(v3.lerp([-3.3+(x+3.2)*.3+.2,.8,0],[x+.2,-.4,0],u<.5?0:u*2-1),.1,{f:COL.green});const a=Q[Math.floor(t*.7)%4],c=Q[(Math.floor(t*.7)+1)%4];b.D(v3.lerp([a[0],a[1],0],[c[0],c[1],0],(t*.7)%1),.1,{f:COL.red})});
  }}
];

PACK['cfet:4']=[
 {tp:0,t:'The IoT loop: sense → send → store → analyse → act',
  d:'IoT (Internet of Things) gives everyday objects sensors, processors and connectivity so they exchange data on their own. Thermostat: the perception layer senses the room temperature; the network layer sends the reading over Wi-Fi; the cloud layer stores it and decides the room is cold; the application layer shows it on your phone; a command goes back down to the heater’s actuator. Data flows up, commands flow down.',
  draw(B,i){
   const P=ringPts(5,2.2,[0,-.4,0]),N=[['sense','perception layer',COL.blue],['send','network layer',COL.teal],['store','data / cloud layer',COL.gold],['analyse','data / cloud layer',COL.red],['act','actuator, back down',COL.green]];
   P.forEach((p,k)=>B.A(v3.lerp(p,P[(k+1)%5],.18),v3.lerp(p,P[(k+1)%5],.82),{c:COL.ink,w:2.2}));
   P.forEach((p,k)=>{B.D(p,.32,{f:N[k][2]});CF_b(B,p[0],p[1]+.75,N[k][0],{sz:16,c:N[k][2]});CF_tx(B,p[0],p[1]+.35,N[k][1],{sz:13,c:COL.gray})});
   CF_b(B,0,-.1,'IoT loop',{sz:18,c:COL.ink});CF_tx(B,0,-.65,'smart thermostat',{sz:13,c:COL.gray});
   CF_tx(B,0,-3.0,'data ↑ · commands ↓',{sz:13,c:COL.gray});CF_b(B,0,-3.6,'sense → send → store → analyse → act, then act again',{sz:14,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%5,u=(t/1.5)%1,p=P[k],q=P[(k+1)%5];b.D(v3.lerp(p,q,u),.16,{f:COL.ink});CF_ring(b,p[0],p[1],1,.9,N[k][2],3)});
  }},
 {tp:0,t:'IoT applications: home, city, health, industry',
  d:'IoT is an architecture, not one device; every application maps onto its layers. Smart home: lights, locks and thermostats run from a phone app. Smart city: adaptive traffic signals, smart parking, air-quality grids. Healthcare: wearables and remote patient monitoring. Industry 4.0: machine sensors predict maintenance. Exam tip: name the four layers, trace data up and commands down, and give one application.',
  draw(B,i){
   const A=[['Smart home',['lights, locks,','thermostats,','a phone app'],COL.teal],['Smart city',['adaptive traffic','signals, parking,','air-quality grid'],COL.gold],['Healthcare',['wearables,','remote patient','monitoring'],COL.red],['Industry 4.0',['machine-health','sensing,','predictive upkeep'],COL.blue]];
   A.forEach((a,k)=>{const x=-4.5+k*3;CF_card(B,x,.9,2.7,2.6,a[2],.18);CF_b(B,x,1.9,a[0],{sz:15,c:a[2]});a[1].forEach((l,j)=>CF_tx(B,x,1.3-j*.45,l,{sz:13}))});
   [['sensors',-4.5,COL.blue],['network',-1.5,COL.teal],['cloud',1.5,COL.gold],['app',4.5,COL.red]].forEach(r=>CF_pill(B,r[1],-1.1,1.6,r[0],r[2],13));
   CF_tx(B,0,-1.9,'every application has parts at all four layers',{sz:13,c:COL.gray});
   CF_b(B,0,-2.7,'sense → send → store → analyse → act',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4;CF_ring(b,-4.5+k*3,.9,2.85,2.8,COL.ink,3);CF_ring(b,-4.5+k*3,-1.1,1.75,.75,COL.ink,3)});
  }},
 {tp:1,t:'Security terms: asset, vulnerability, threat, risk',
  d:'Cyber security has a fixed vocabulary. An asset is anything of value (data, a service). A vulnerability is a weakness in it (unpatched software, weak passwords). A threat could exploit that weakness (a hacker, malware). An attack is a threat in action. Risk = likelihood × impact. A countermeasure (safeguard) lowers risk: patching, encryption, backups, training. Zero risk is impossible; the goal is acceptable risk.',
  draw(B,i){
   const C=[['asset','data, a service'],['vulnerability','a weakness'],['threat','could exploit it'],['attack','the threat carried out'],['loss','damage, outage']];
   C.forEach((c,k)=>{const x=-5+k*2.5;CF_pill(B,x,1.5,2.1,c[0],[COL.teal,COL.gold,COL.red,COL.red,COL.gray][k],14);CF_tx(B,x,.85,c[1],{sz:13,c:COL.gray});if(k)CF_arr(B,x-1.35,1.5,x-1.1,1.5,{c:COL.ink,w:2})});
   CF_b(B,-3.0,-.6,'risk = likelihood × impact',{sz:18,c:COL.red});CF_tx(B,-3.0,-1.2,'how likely × how bad',{sz:13,c:COL.gray});
   CF_arr(B,-.3,-.6,1.6,-.6,{c:COL.green,w:3});CF_tx(B,.65,-.25,'lowers',{sz:13,c:COL.green,b:1});
   CF_b(B,3.9,-.6,'countermeasures',{sz:16,c:COL.green});CF_tx(B,3.9,-1.2,'patching, encryption,',{sz:13});CF_tx(B,3.9,-1.65,'backups, 2FA, training',{sz:13});
   CF_b(B,0,-2.7,'zero risk is impossible: the goal is risk reduced to an acceptable level',{sz:14,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5;CF_ring(b,-5+k*2.5,1.5,2.2,.75,COL.ink,3)});
  }},
 {tp:1,t:'CIA triad: which goal each attack breaks, and its defence',
  d:'Three goals of security; every attack breaks at least one. Confidentiality: only authorised people may read the data; eavesdropping and theft break it; encryption and access control defend it. Integrity: no undetected alteration; tampering and man-in-the-middle break it; hashes and signatures defend it. Availability: ready when needed; DDoS and ransomware break it; backups and redundancy defend it.',
  draw(B,i){
   const X=[-3.3,0,3.3],H=[['Confidentiality',COL.red],['Integrity',COL.teal],['Availability',COL.blue]];
   H.forEach((h,k)=>CF_b(B,X[k],1.9,h[0],{sz:16,c:h[1]}));
   CF_tx(B,-5.9,1.1,'rule',{sz:13,c:COL.gray,a:'right'});['only authorised eyes','no undetected change','ready when needed'].forEach((s,k)=>CF_tx(B,X[k],1.1,s,{sz:13}));
   CF_tx(B,-5.9,.1,'breaks it',{sz:13,c:COL.gray,a:'right'});[['eavesdropping,','data theft'],['tampering,','man-in-the-middle'],['DDoS,','ransomware']].forEach((r,k)=>{CF_tx(B,X[k],.35,r[0],{sz:13,c:COL.red,b:1});CF_tx(B,X[k],-.1,r[1],{sz:13,c:COL.red,b:1})});
   CF_tx(B,-5.9,-1.3,'defends it',{sz:13,c:COL.gray,a:'right'});[['encryption,','access control'],['hashes,','digital signatures'],['backups,','redundancy']].forEach((r,k)=>{CF_tx(B,X[k],-1.05,r[0],{sz:13,c:COL.green,b:1});CF_tx(B,X[k],-1.5,r[1],{sz:13,c:COL.green,b:1})});
   CF_b(B,0,-2.4,'one line each: threat → goal broken → countermeasure',{sz:14,c:COL.red});
   CF_tx(B,0,-3.1,'ransomware: availability (backup) · sniffing: confidentiality (TLS) · tampering: integrity (hash)',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3;CF_ring(b,X[k],.2,3.1,3.9,H[k][1],3)});
  }},
 {tp:2,t:'Cyber threats and their countermeasures',
  d:'Malware (virus, worm, trojan) comes through infected downloads: antivirus and updates. Phishing fakes mails or sites to harvest passwords and OTPs: verify the sender, use two-factor authentication. Man-in-the-middle reads traffic in transit: HTTPS/TLS, VPN. SQL injection hides commands in input fields: validation, parameterised queries. DDoS floods a service: rate limiting, CDN, scrubbing.',
  draw(B,i){
   CF_tx(B,-4.6,2.3,'threat',{sz:13,c:COL.gray});CF_tx(B,-.9,2.3,'how it works',{sz:13,c:COL.gray});CF_tx(B,3.9,2.3,'countermeasure',{sz:13,c:COL.gray});
   const R=[['malware','virus, worm, trojan, ransomware','antivirus, updates, care',1.5],['phishing','fake mail or site steals credentials','verify sender, 2FA',.7],['man-in-the-middle','reads traffic in transit','HTTPS / TLS, VPN',-.1],['SQL injection','typed into input fields','validate input, parameterised queries',-.9],['DDoS','flood from thousands of machines','rate limiting, CDN, scrubbing',-1.7]];
   R.forEach(r=>{CF_b(B,-4.6,r[3],r[0],{sz:14,c:COL.red});CF_tx(B,-.9,r[3],r[1],{sz:13,c:COL.gray});CF_tx(B,3.9,r[3],r[2],{sz:13,c:COL.green,b:1})});
   CF_b(B,0,-2.7,'authentication: something you know (password), have (phone), are (fingerprint); 2FA uses two',{sz:14,c:COL.ink});
   CF_tx(B,0,-3.4,'the weakest link is the human: train users',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5,y=[1.5,.7,-.1,-.9,-1.7][k];b.L([[-6,y-.35,0],[6,y-.35,0]],{c:COL.gold,w:3})});
  }},
 {tp:3,t:'An AI agent: perceive, decide, act, learn',
  d:'AI studies agents: things that sense their environment and act on it. An agent has sensors (camera, microphone), a decision part that maps what it senses to what it does (its policy), and actuators (wheels, screen). Loop: perceive, decide, act, learn. A rational agent picks the action that best serves its goal. Applications: self-driving cars, diagnosis, recommendation, chatbots, games.',
  draw(B,i){
   CF_card(B,-2.6,.2,4.0,3.0,COL.teal,.12);CF_card(B,3.6,.2,3.6,3.0,COL.gold,.12);
   CF_b(B,-2.6,1.5,'AGENT',{sz:15,c:COL.teal});CF_b(B,3.6,1.5,'ENVIRONMENT',{sz:15,c:COL.gold});CF_tx(B,3.6,1.0,'road, patient, user,',{sz:13,c:COL.gray});CF_tx(B,3.6,.6,'game board',{sz:13,c:COL.gray});
   [['sensors',1.0,COL.blue],['decide (policy)',.2,COL.red],['actuators',-.6,COL.green]].forEach(p=>CF_pill(B,-2.6,p[1],2.4,p[0],p[2],13));
   CF_arr(B,-2.6,.7,-2.6,.55,{c:COL.ink,w:2});CF_arr(B,-2.6,-.1,-2.6,-.25,{c:COL.ink,w:2});
   B.L([[-3.8,-.6,0],[-4.4,-.6,0],[-4.4,.2,0],[-3.85,.2,0]],{c:COL.gold,w:2,d:[6,4]});CF_tx(B,-4.4,.55,'learn',{sz:13,c:COL.gold,b:1});
   CF_arr(B,1.8,1.0,-.6,1.0,{c:COL.blue,w:2.6});CF_b(B,.6,1.35,'percepts',{sz:14,c:COL.blue});
   CF_arr(B,-.6,-.6,1.8,-.6,{c:COL.red,w:2.6});CF_b(B,.6,-.95,'actions',{sz:14,c:COL.red});
   CF_b(B,0,-1.8,'perceive → decide → act → learn: experience updates the policy',{sz:14,c:COL.red});
   CF_tx(B,0,-2.5,'rational agent: the action that best serves its goal, given what it knows',{sz:13,c:COL.gray});
   CF_tx(B,0,-3.2,'applications: self-driving cars, diagnosis, recommendations, chatbots, games',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%4)/4;if(u<.25)b.D(v3.lerp([1.8,1,0],[-.6,1,0],u*4),.13,{f:COL.blue});else if(u<.5)b.D([-2.6,.7-(u-.25)*4*.8,0],.13,{f:COL.red});else if(u<.75)b.D(v3.lerp([-.6,-.6,0],[1.8,-.6,0],(u-.5)*4),.13,{f:COL.red});else b.D(v3.lerp([1.8,-.6,0],[1.8,1,0],(u-.75)*4),.13,{f:COL.gold})});
  }},
 {tp:3,t:'Agent types: from reflex to learning',
  d:'Agents are ranked by how much they remember and plan. Simple reflex agents react to the current percept only (a thermostat). Model-based agents keep an internal state of the world. Goal-based agents choose actions that lead to a goal (route planning). Utility-based agents score outcomes, trading speed against safety. Learning agents improve from experience, guided by a critic. Five types, one example each.',
  draw(B,i){
   const T=[['reflex','reacts to now','thermostat'],['model-based','remembers state','robot with a map'],['goal-based','works to a goal','route planner'],['utility-based','maximises happiness','self-driving car'],['learning','learns from critique','adaptive spam filter']];
   T.forEach((s,k)=>{const x=-4.8+k*2.4,y=-1.2+k*.75;CF_card(B,x,y,2.2,.75,[COL.blue,COL.teal,COL.gold,COL.red,COL.green][k],.35);CF_b(B,x,y,s[0],{sz:14});CF_tx(B,x,y-.6,s[1],{sz:13,c:COL.gray});CF_tx(B,x,y-1.05,s[2],{sz:13,c:COL.gray});if(k)CF_arr(B,x-1.3,y-.75+.38,x-1.1,y+.15,{c:COL.ink,w:1.8})});
   CF_tx(B,0,2.4,'more memory and planning →',{sz:14,c:COL.gray});
   CF_b(B,0,-3.6,'rule: how much does it remember, and does it plan ahead?',{sz:14,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5;CF_ring(b,-4.8+k*2.4,-1.2+k*.75,2.35,.9,COL.ink,3);b.D([-4.8+k*2.4,-1.2+k*.75,0],.1,{f:COL.red})});
  }},
 {tp:4,t:'Machine learning: three paradigms, three data stories',
  d:'Machine learning is the part of AI that improves from data. Supervised learning gets labelled examples (input with the right output) and predicts for new inputs: spam or not, prices. Unsupervised learning gets unlabelled data and finds structure: customer segments, anomaly detection. Reinforcement learning has no dataset: an agent acts, gets a reward, and improves its policy by trial and error: games, robot control.',
  draw(B,i){
   const X=[-4,0,4],Tt=[['Supervised','labelled pairs: input → output',COL.teal],['Unsupervised','no labels: find structure',COL.gold],['Reinforcement','no dataset: rewards only',COL.red]];
   Tt.forEach((t,k)=>{CF_card(B,X[k],.4,3.6,3.4,t[2],.15);CF_b(B,X[k],1.8,t[0],{sz:15,c:t[2]});CF_tx(B,X[k],1.35,t[1],{sz:13,c:COL.gray})});
   [['mail 1','spam'],['mail 2','ham'],['mail 3','spam']].forEach((r,k)=>{const y=.75-k*.55;CF_pill(B,-5,y,1.1,r[0],COL.teal,12);CF_arr(B,-4.4,y,-3.6,y,{c:COL.ink,w:1.6});CF_pill(B,-3,y,1.1,r[1],r[1]==='spam'?COL.red:COL.green,12)});
   [[-4.6,.7],[-4.3,.3],[-4.9,.1],[-4.4,.9],[-3.5,-.1],[-3.2,-.4],[-3.7,-.5]].forEach((p,k)=>B.D([p[0],p[1],0],.13,{f:k<4?COL.gold:COL.teal}));
   CF_pill(B,-1,0,1.2,'agent',COL.red,12);CF_pill(B,1.1,0,1.4,'environment',COL.blue,12);CF_arr(B,-.4,.25,.4,.25,{c:COL.red,w:1.8});CF_arr(B,.4,-.25,-.4,-.25,{c:COL.green,w:1.8});CF_tx(B,0,.55,'action',{sz:13,c:COL.red});CF_tx(B,0,-.55,'reward',{sz:13,c:COL.green});
   CF_tx(B,-4,-.9,'spam filter, price prediction',{sz:13,c:COL.gray});CF_tx(B,0,-.9,'customer segments, anomalies',{sz:13,c:COL.gray});CF_tx(B,4,-.9,'games, robot control',{sz:13,c:COL.gray});
   CF_b(B,0,-2.1,'supervised = labelled · unsupervised = unlabelled · reinforcement = rewards',{sz:14,c:COL.red});
   CF_tx(B,0,-2.8,'data quality decides model quality; biased data gives biased decisions',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3;CF_ring(b,X[k],.4,3.75,3.6,COL.ink,3);for(let j=0;j<3;j++)b.D([-4.4+(t%1)*.8,.75-j*.55,0],.07,{f:COL.red});const u=(t%1.5)/1.5;b.D(u<.5?v3.lerp([-.4,.25,0],[.4,.25,0],u*2):v3.lerp([.4,-.25,0],[-.4,-.25,0],u*2-1),.09,{f:COL.ink})});
  }},
 {tp:4,t:'AI, machine learning, deep learning: nested sets',
  d:'The three terms nest. AI is the umbrella: machines behaving intelligently, even by fixed rules. Machine learning is the part of AI that learns patterns from data. Deep learning is the part of ML that uses neural networks with many layers; it powers image and speech recognition. The workflow: collect data, clean it, split into training and test sets, train a model, evaluate on the test set, deploy and monitor.',
  draw(B,i){
   B.C([-3.0,.2,0],2.6,{n:'z',c:COL.red,w:2.4});B.C([-3.0,.2,0],1.8,{n:'z',c:COL.teal,w:2.4});B.C([-3.0,.2,0],1.0,{n:'z',c:COL.gold,w:2.4});
   CF_b(B,-3.0,-.45,'DL',{sz:15,c:COL.gold});CF_b(B,-3.0,-1.15,'ML',{sz:15,c:COL.teal});CF_b(B,-3.0,-2.0,'AI',{sz:15,c:COL.red});
   CF_tx(B,-3.0,2.1,'rule-based systems are AI without learning',{sz:13,c:COL.gray});
   ['1 collect data','2 clean it','3 split: train / test','4 train a model','5 evaluate on the test set','6 deploy and monitor'].forEach((s,k)=>{CF_pill(B,2.6,1.9-k*.72,3.9,s,[COL.blue,COL.gold,COL.gold,COL.teal,COL.teal,COL.green][k],13);if(k)CF_arr(B,2.6,1.9-(k-1)*.72-.32,2.6,1.9-k*.72+.32,{c:COL.ink,w:1.8})});
   CF_b(B,2.6,-2.6,'skewed data → skewed decisions',{sz:14,c:COL.red});CF_tx(B,2.6,-3.2,'deep learning: many layers, big data, GPUs',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%6;CF_ring(b,2.6,1.9-k*.72,4.1,.7,COL.ink,3);const r=1+(t*.4%1)*1.6;b.C([-3.0,.2,0],r,{n:'z',c:COL.ink,w:1.5})});
  }},
 {tp:5,t:'Block anatomy and hashing: the avalanche effect',
  d:'A block’s body lists the transactions; its header holds the previous block’s hash, a Merkle root (hash of the transactions), a timestamp and a nonce. A hash function turns any input into a fixed-length fingerprint: it is one-way, and a one-bit change alters the whole fingerprint (the avalanche effect). Editing an old block changes every later hash: tamper-evident. Hashes shown are illustrative.',
  draw(B,i){
   CF_card(B,-3.0,.3,5.4,3.2,COL.teal,.1);CF_b(B,-4.8,1.6,'BLOCK',{sz:15,c:COL.teal});
   CF_card(B,-2.6,.95,4.6,1.1,COL.gold,.25);CF_tx(B,-2.6,1.55,'header',{sz:13,c:COL.gold,b:1});
   [['prev block hash',-4.5],['Merkle root',-2.6],['time · nonce',-.7]].forEach(f=>{CF_card(B,f[1],.9,1.7,.6,COL.gold,.35);CF_tx(B,f[1],.9,f[0],{sz:13,b:1})});
   CF_card(B,-2.6,-.6,4.6,1.4,COL.blue,.25);CF_b(B,-2.6,-.3,'body: transactions',{sz:13,c:COL.blue});CF_tx(B,-2.6,-.8,'tx 1 → tx 2 → tx 3 → …',{sz:13});CF_tx(B,-2.6,-1.15,'Merkle root = one hash of all of them',{sz:13,c:COL.gray});
   CF_b(B,3.6,1.9,'hash = one-way fingerprint',{sz:14,c:COL.ink});
   CF_tx(B,3.6,1.3,'A: “pay Ravi 10”',{sz:13});CF_arr(B,3.6,1.05,3.6,.75,{c:COL.teal,w:2});CF_b(B,3.6,.5,'hash A: 3f9a c21e …',{sz:14,c:COL.teal});
   CF_tx(B,3.6,-.3,'B: “pay Ravi 30”  (one digit changed)',{sz:13,c:COL.red});CF_arr(B,3.6,-.55,3.6,-.85,{c:COL.red,w:2});CF_b(B,3.6,-1.1,'hash B: c07d 55b1 …',{sz:14,c:COL.red});
   CF_tx(B,3.6,-1.8,'unrelated fingerprints',{sz:13,c:COL.gray});
   CF_b(B,0,-2.7,'same input → same hash; tiny change → completely different hash',{sz:14,c:COL.red});
   CF_tx(B,0,-3.4,'editing an old block changes its hash, so every later “prev hash” no longer matches',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,x=[-4.5,-2.6,-.7][k];CF_ring(b,x,.9,1.8,.7,COL.ink,3);const u=(t%3)/3;b.D(u<.5?[3.6,1.05-u*2*.3,0]:[3.6,-.55-(u-.5)*2*.3,0],.1,{f:COL.ink})});
  }},
 {tp:5,t:'Decentralisation and consensus: the longest chain wins',
  d:'A blockchain is a distributed ledger: every node keeps a full copy. Nodes compete to add the next block by solving a puzzle (proof of work) or staking coins (proof of stake); the others verify and append it. The rule is to follow the longest chain, so when two blocks appear at once, the longer branch wins and the other is abandoned. The ledger is append-only: history is corrected by adding, never by editing.',
  draw(B,i){
   const X=[-4.5,-1.5,1.5,4.5];X.forEach((x,k)=>{CF_pill(B,x,1.8,1.3,'node',[COL.teal,COL.teal,COL.red,COL.teal][k],13);['B1','B2','B3'].forEach((s,j)=>{CF_card(B,x-.8+j*.8,1.1,.7,.5,k===2&&j?[COL.red,COL.red][j-1]:COL.teal,.3);CF_tx(B,x-.8+j*.8,1.1,s+(k===2&&j?'′':''),{sz:13,b:1})});if(k)CF_line(B,X[k-1]+.7,1.8,x-.7,1.8,{c:COL.gray,w:1.6})});
   CF_tx(B,0,.55,'every node holds a full copy; one tampered copy cannot win',{sz:13,c:COL.gray});
   const F=[[[-4.6,-1.3],'B1',COL.teal],[[-3.2,-1.3],'B2',COL.teal],[[-1.4,-.6],'B3a',COL.teal],[[.4,-.6],'B4a',COL.teal],[[2.2,-.6],'B5a',COL.teal],[[-1.4,-2.0],'B3b',COL.red]];
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4;F.forEach((f,j)=>{if(j>=2&&j<=4&&j-1>k)return;if(j===5&&k<1)return;const bad=f[2]===COL.red;CF_card(b,f[0][0],f[0][1],1.2,.7,bad?COL.red:f[2],bad?.3:.45);CF_tx(b,f[0][0],f[0][1],f[1],{sz:13,b:1})});
    b.A([-4.0,-1.3,0],[-3.8,-1.3,0],{c:COL.ink,w:2});if(k>=1){b.A([-2.6,-1.3,0],[-2.0,-.8,0],{c:COL.teal,w:2});b.A([-2.6,-1.3,0],[-2.0,-1.8,0],{c:COL.red,w:2,d:[6,4]})}
    if(k>=2)b.A([-.8,-.6,0],[-.2,-.6,0],{c:COL.teal,w:2});if(k>=3){b.A([1.0,-.6,0],[1.6,-.6,0],{c:COL.teal,w:2});CF_ring(b,2.2,-.6,1.3,.8,COL.ink,3)}
    if(k>=1){CF_tx(b,4.6,-.6,'longest chain: keep',{sz:13,c:COL.teal,b:1});CF_tx(b,-1.4,-2.6,'shorter branch: abandoned',{sz:13,c:COL.red})}});
   CF_b(B,0,-3.4,'consensus rule: follow the longest chain',{sz:14,c:COL.red});CF_tx(B,0,-3.95,'proof of work (solve a puzzle) · proof of stake (lock coins) · append-only',{sz:13,c:COL.gray});
  }},
 {tp:6,t:'From data to a decision: the DIKW ladder',
  d:'Data science turns raw data into decisions. Data: recorded facts without meaning (23, 21, 22, 18 °C readings). Information: data with context, summarised (the room temperature during the day). Knowledge: information combined with rules and experience (below 20 °C, work slows). Decision or wisdom: knowing what to do (turn the heating on). The point: decisions backed by evidence, not instinct.',
  draw(B,i){
   const L=[['DECISION','turn the heating on',COL.red],['KNOWLEDGE','below 20 °C, less work',COL.teal],['INFORMATION','room is 18 °C at 9 am',COL.blue],['DATA','23, 21, 22, 18 …',COL.gray]];
   L.forEach((l,k)=>{const yt=1.9-k*.95,yb=yt-.95,wt=3.2+k*1.3,wb=wt+1.3;B.P([[-wt/2,yt,0],[wt/2,yt,0],[wb/2,yb,0],[-wb/2,yb,0]],{f:l[2],a:.3,c:l[2],w:1.2});const y=(yt+yb)/2;CF_b(B,-1.6,y,l[0],{sz:14,c:l[2]});CF_tx(B,1.9,y,l[1],{sz:13})});
   CF_b(B,5.3,1.6,'value ↑',{sz:14,c:COL.red});CF_tx(B,5.3,-1.6,'volume ↓',{sz:13,c:COL.gray});CF_tx(B,-5.4,2.2,'more context, less bulk',{sz:13,c:COL.gray});
   CF_b(B,0,-3.0,'decisions backed by evidence, not instinct',{sz:15,c:COL.red});CF_tx(B,0,-3.6,'a decision is only as good as the data behind it',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%5)/5,y=-1.8+u*4.2,x=-3.9+u*2.6;b.D([x,y,0],.14,{f:COL.ink})});
  }},
 {tp:6,t:'Data science lifecycle: six stages, 80% cleaning',
  d:'Six stages, in a loop. 1 Collect data from sensors, logs and databases. 2 Clean it: fix missing values, duplicates and errors; about 80% of the effort goes here. 3 Explore: charts and statistics. 4 Model: fit and test a predictive model. 5 Deploy the model. 6 Decide: people act on the result. Analysis escalates: descriptive (what happened) → predictive (what will happen) → prescriptive (what to do).',
  draw(B,i){
   ['1 collect','2 clean','3 explore','4 model','5 deploy','6 decide'].forEach((s,k)=>{CF_pill(B,-5+k*2,1.5,1.7,s,k===1?COL.red:[COL.blue,COL.red,COL.gold,COL.teal,COL.teal,COL.green][k],13);if(k)CF_arr(B,-5+k*2-1.15,1.5,-5+k*2-.9,1.5,{c:COL.ink,w:2})});
   B.L([[5.9,1.85,0],[5.9,2.4,0],[-5.9,2.4,0],[-5.9,1.85,0]],{c:COL.gray,w:1.6,d:[6,4]});CF_tx(B,0,2.7,'new data starts the loop again',{sz:13,c:COL.gray});
   CF_arr(B,-3,.95,-3,.65,{c:COL.red,w:2});CF_b(B,-3,.35,'≈ 80% of the effort goes here',{sz:14,c:COL.red});
   CF_tx(B,0,-.5,'analysis escalates:',{sz:13,c:COL.gray});
   [['descriptive','what happened?',COL.blue,-4],['predictive','what will happen?',COL.gold,0],['prescriptive','what should we do?',COL.red,4]].forEach(c=>{CF_card(B,c[3],-1.4,3.4,1.5,c[2],.25);CF_b(B,c[3],-1.1,c[0],{sz:15,c:c[2]});CF_tx(B,c[3],-1.65,c[1],{sz:13})});
   CF_arr(B,-2.2,-1.4,-1.8,-1.4,{c:COL.ink,w:2});CF_arr(B,1.8,-1.4,2.2,-1.4,{c:COL.ink,w:2});
   CF_b(B,0,-2.8,'clean data in, trustworthy decisions out',{sz:15,c:COL.red});CF_tx(B,0,-3.5,'the loop repeats whenever new data arrives',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%6;CF_ring(b,-5+k*2,1.5,1.85,.75,COL.ink,3);if(k>=4)CF_ring(b,[-4,0,4][k-4],-1.4,3.55,1.65,COL.ink,3)});
  }}
];


}

{
/* ---- pack: cfet_z2d.js ---- */

/* ---- 2D animated diagrams (Computer Fundamentals & Emerging Technologies) rebuilt as 3D slides ---- */
{
const ZT=(b,x,y,s,o)=>b.T([x,y,0],s,Object.assign({sz:15},o||{}));
const ZB=(b,x,y,s,o)=>b.T([x,y,0],s,Object.assign({sz:16,b:1},o||{}));
const ZC=(b,x,y,w,h,c,a,o)=>b.P([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0]],Object.assign({f:c,a:a==null?.2:a,c:c,w:1.4},o||{}));
const ZX=(b,x,y,w,h,d,c,a)=>b.X([x,y,0],[w,h,d],{f:c,a:a==null?.25:a});
const ZA=(b,x0,y0,x1,y1,c,w,o)=>b.A([x0,y0,0],[x1,y1,0],Object.assign({c:c||COL.ink,w:w||2.2},o||{}));
const ZL=(b,pts,c,w,o)=>b.L(pts.map(p=>[p[0],p[1],p[2]||0]),Object.assign({c:c||COL.ink,w:w||2},o||{}));
const ZD=(b,x,y,c,r,z)=>b.D([x,y,z||0],r||.16,{f:c||COL.red});
// titled panel: title row (bold, in the card colour) + n lines, rows .44 apart; yt = top edge. returns bottom edge
const ZP=(b,x,yt,w,c,title,lines,o)=>{o=o||{};const n=lines.length,h=o.h||(.34+.44*n+.3),y=yt-h/2;ZC(b,x,y,w,h,c,o.a,o);ZB(b,x,yt-.34,title,{c:o.tc||c,sz:o.tsz||16});lines.forEach((s,k)=>ZT(b,x,yt-.34-.44*(k+1),s,{sz:o.sz||14,c:o.lc||COL.ink}));return yt-h};
const ZQ=(b,x,y,w,s,c,o)=>{ZC(b,x,y,w,.6,c,.3,o);ZB(b,x,y,s,{sz:15,c:c||COL.ink})};
// slab with its name on the front face
const ZS=(b,x,y,w,h,d,l,c,o)=>{ZX(b,x,y,w,h,d,c);if(l)b.T([x,y,d/2+.06],l,Object.assign({sz:16,b:1},o||{}))};
const ZRing=(b,x,y,w,h,c)=>b.P([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0],[x-w/2,y-h/2,0]],{c,w:3});
// text on a box front face (z = depth/2)
const ZF=(b,x,y,z,s,o)=>b.T([x,y,z],s,o||{});

(PACK['cfet:0']=PACK['cfet:0']||[]).push(
 {conv:true,tp:0,t:'Classification by size and power: super to micro',
  d:'By size and power a computer is a supercomputer (largest and fastest: weather, research), a mainframe (thousands of users: banks, census), a mini or mid-range (multi-user: departments, labs) or a micro/PC (single user, SoC: home, office, embedded). Exam: classify first by power, then by working principle (analog, digital, hybrid), then by purpose (general or special), quoting one example for each class.',
  draw(B,i){
   ZB(B,2.6,2.2,'BY SIZE AND POWER',{sz:18,c:COL.gold});
   const R=[['SUPER','weather, research','largest, fastest',1.0,2.2,COL.pink],['MAINFRAME','banks, census','thousands of users',.85,1.6,COL.blue],['MINI / MID-RANGE','departments, labs','multi-user',.7,1.0,COL.teal],['MICRO / PC','home, office, embedded','single user, SoC',.55,.5,COL.gold]];
   R.forEach((r,k)=>{const y=1.35-k*1.1;ZS(B,-3.9,y,5.0,r[3],r[4],r[0],r[5],{sz:17,c:COL.ink});ZT(B,.7,y,r[1],{sz:14});ZT(B,3.9,y,r[2],{sz:14,c:COL.gray})});
   ZT(B,-3.9,-2.95,'most powerful at the top',{sz:13,c:COL.gray});
   ZP(B,-3.0,-3.3,5.6,COL.teal,'also by principle',['analog, digital, hybrid']);
   ZP(B,3.0,-3.3,5.6,COL.gold,'and by purpose',['general, special purpose']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%4,y=1.35-k*1.1,d=[2.2,1.6,1,.5][k];ZD(b,-1.9,y,COL.red,.2,d/2+.15);b.T([-3.9,y,d/2+.06],R[k][0],{sz:17,b:1,c:COL.red})});
  }},
 {conv:true,tp:0,t:'Five functional units and the IPOS cycle',
  d:'A computer is five cooperating units. Input feeds data and instructions; the CPU processes them (the ALU computes, the control unit directs traffic); memory holds the program and data while they are used; output presents results; storage keeps files permanently. The IPOS cycle (input → process → output → storage) ties them together. One-mark trap: memory is primary and fast, storage is secondary and permanent — never merge the two.',
  draw(B,i){
   const U=[['INPUT','keyboard, scanner','data + instructions',COL.blue],['CPU','ALU + Control Unit','processes data',COL.red],['MEMORY','RAM / ROM / cache','stores program + data',COL.teal],['OUTPUT','monitor, printer','results to user',COL.green],['STORAGE','disk, SSD','permanent files',COL.gold]];
   U.forEach((u,k)=>{const x=-5.2+k*2.6;ZX(B,x,.5,1.9,1.7,.7,u[3],.3);ZB(B,x,.95,u[0],{sz:17,c:u[3]});ZT(B,x,.45,u[1],{sz:13});ZT(B,x,0,u[2],{sz:13,c:COL.gray});if(k<4)ZA(B,x+.95,.5,x+1.65,.5,COL.ink,2)});
   ZT(B,-5.6,-1.7,'data flows:',{sz:14,c:COL.gray});
   ['input','process','store','output'].forEach((s,k)=>{const x=-3.5+k*2.4;ZQ(B,x,-1.7,1.9,s,COL.teal);if(k<3)ZA(B,x+.95,-1.7,x+1.45,-1.7,COL.teal,2)});
   ZB(B,3.7,-1.1,'the IPOS cycle',{sz:16,c:COL.red});
   ZP(B,-3.0,-2.6,5.8,COL.gold,'CPU = brain',['ALU computes','CU directs the traffic']);
   ZP(B,3.0,-2.6,5.8,COL.red,'STORAGE ≠ MEMORY',['memory: primary, fast','storage: secondary,','permanent (disk, SSD)']);
   B.dyn((t,b)=>{const u=(t%5)/5,x=lerp(-5.2,5.2,u),k=Math.min(4,Math.floor(u*5));ZD(b,x,1.75,COL.gold,.2);ZRing(b,-5.2+k*2.6,.5,2.1,1.9,COL.red)})}},
 {conv:true,tp:0,t:'Characteristics, generations and exam anchors',
  d:'A computer is fast, accurate, diligent (never tires), versatile, with vast storage — but it has no IQ and no feelings: it only follows the program. Five generations: I vacuum tubes, II transistors, III integrated circuits, IV microprocessors, V AI and ULSI; quote one example machine each. Exam anchors: a hybrid computer is analog + digital (ICU monitors), an embedded micro is a washing machine, and you classify first by power, then by technology, then by purpose.',
  draw(B,i){
   ZB(B,0,2.15,'CHARACTERISTICS',{sz:18,c:COL.gold});
   const CH=['speed','accuracy','diligence','versatility','storage'],CC=[COL.blue,COL.teal,COL.pink,COL.gold,COL.green];
   CH.forEach((s,k)=>ZS(B,-5.2+k*2.6,1.5,2.0,.8,.6,s,CC[k],{sz:16}));
   ZT(B,0,.85,'never tires',{sz:14,c:COL.gray});ZT(B,0,.4,'no IQ • no feelings',{sz:14,c:COL.gray});ZT(B,0,-.05,'just follows the program',{sz:14,c:COL.gray});
   ZB(B,-5.95,-1.6,'GENERATIONS',{sz:15,c:COL.gray});
   const G=['I vacuum tube','II transistor','III IC','IV microprocessor','V AI/ULSI'];
   G.forEach((s,k)=>{const x=-3.9+k*2.4;ZQ(B,x,-1.6,2.0,s,COL.teal,{});
    if(k<4)ZA(B,x+1.0,-1.6,x+1.4,-1.6,COL.ink,2)});
   ZT(B,-.6,-2.35,'quote one machine each',{sz:13,c:COL.gray});
   ZP(B,-3.3,-2.75,5.8,COL.pink,'HYBRID + EMBEDDED',['hybrid: analog + digital','(ICU monitors)','embedded micro =','washing machine']);
   ZP(B,3.3,-2.75,5.8,COL.gold,'HOW TO CLASSIFY',['FIRST by power,','then by technology,','then by purpose']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.0)%5,x=-3.9+k*2.4;ZRing(b,x,-1.6,2.2,.8,COL.red);ZRing(b,-5.2+k*2.6,1.5,2.2,1.0,COL.red);ZD(b,lerp(-3.9,5.7,(t%5)/5),-1.05,COL.red,.14)});
  }},
 {conv:true,tp:5,t:'Von Neumann architecture: one memory holds program and data',
  d:'The stored-program idea: instructions and data sit together in one main memory, so a new program is simply loaded and run. The CPU contains the ALU (computes), the control unit (fetches, decodes, directs) and the registers PC, IR, MAR, MDR, ACC; input and output hang off it. Three buses join CPU and memory: address (where), data (what), control (when). Because instructions and data share one memory and one bus, they cannot move at once — the Von Neumann bottleneck.',
  draw(B,i){
   ZX(B,-2.7,.35,5.8,3.3,1.2,COL.red,.16);ZB(B,-2.7,1.74,'CPU',{sz:22,c:COL.red});ZT(B,-2.7,1.2,'Central Processing Unit',{sz:13,c:COL.gray});
   ZX(B,-4.0,.4,2.2,1.4,.5,COL.blue,.3);ZB(B,-4.0,.72,'ALU',{sz:17,c:COL.blue});ZT(B,-4.0,.25,'arithmetic + logic',{sz:13});
   ZX(B,-1.3,.4,2.4,1.4,.5,COL.gold,.3);ZB(B,-1.3,.72,'CONTROL UNIT',{sz:15});ZT(B,-1.3,.25,'fetches, decodes,',{sz:13});ZT(B,-1.3,-.15,'directs',{sz:13});
   ZX(B,-2.7,-.8,5.2,.9,.5,COL.teal,.3);ZB(B,-4.1,-.8,'REGISTERS',{sz:15,c:COL.teal});ZB(B,-1.3,-.8,'PC • IR • MAR • MDR • ACC',{sz:14});
   ZX(B,4.2,.35,3.0,3.3,1.0,COL.pink,.25);ZB(B,4.2,1.72,'MAIN MEMORY',{sz:16,c:COL.pink});
   ['stores BOTH program','and data','(stored program concept','— heart of Von Neumann)'].forEach((s,k)=>ZT(B,4.2,1.25-k*.45,s,{sz:13,c:k>1?COL.gray:COL.ink}));
   [[.9,'address bus',COL.blue],[.35,'data bus',COL.teal],[-.2,'control bus',COL.gray]].forEach((b)=>{ZA(B,.2,b[0],2.7,b[0],b[2],2.2);ZA(B,2.7,b[0],.2,b[0],b[2],2.2);ZT(B,1.45,b[0]+.28,b[1],{sz:13,c:b[2]})});
   ZX(B,-4.3,-2.8,3.2,1.6,.6,COL.blue,.3);ZB(B,-4.3,-2.35,'INPUT',{sz:16,c:COL.blue});ZT(B,-4.3,-2.8,'keyboard, mouse,',{sz:13});ZT(B,-4.3,-3.25,'sensors',{sz:13});
   ZX(B,-1.0,-2.8,3.0,1.6,.6,COL.green,.3);ZB(B,-1.0,-2.35,'OUTPUT',{sz:16,c:COL.green});ZT(B,-1.0,-2.8,'monitor, printer,',{sz:13});ZT(B,-1.0,-3.25,'actuators',{sz:13});
   ZA(B,-4.3,-2.0,-4.3,-1.35,COL.blue,2.4);ZA(B,-1.0,-1.3,-1.0,-2.0,COL.green,2.4);
   ZP(B,3.9,-1.8,3.6,COL.red,'VON NEUMANN BOTTLENECK',['program and data share','one memory and one bus','they cannot move at once'],{tsz:14});
   B.dyn((t,b)=>{const u=(t%4)/4,ax=u<.5?lerp(.2,2.7,u*2):2.7,dx=u<.5?2.7:lerp(2.7,.2,(u-.5)*2);ZD(b,ax,.9,COL.blue,.18,.3);ZD(b,dx,.35,COL.gold,.18,.3)});
  }},
 {conv:true,tp:5,t:'Fetch → decode → execute → write-back, then repeat',
  d:'One instruction per loop. FETCH: the PC is copied into the MAR, the instruction comes back into the MDR and then the IR, and the PC is incremented. DECODE: the control unit reads the opcode and selects the datapath. EXECUTE: the ALU or memory does the work. STORE or write-back: the result lands in a register or memory, the flags are set, and the next PC is fetched. The PC increments at once so it always points to the next instruction, never the current one.',
  draw(B,i){
   const S=[['FETCH',['PC → MAR;','instruction copied','to MDR → IR; PC + 1'],COL.blue],['DECODE',['CU reads the opcode','in IR and selects','the datapath'],COL.teal],['EXECUTE',['ALU or memory does','the work; result to','register or memory'],COL.green],['STORE / WRITE-BACK',['result lands;','flags set; loop repeats','for the next PC'],COL.red]];
   S.forEach((s,k)=>{const x=-4.8+k*3.2;ZX(B,x,.6,2.7,2.5,.8,s[2],.22);B.C([x-.85,1.5,.46],.32,{n:'z',f:COL.ink,a:.8});B.T([x-.85,1.5,0],''+(k+1),{sz:15,b:1,c:COL.paper});ZB(B,x+.25,1.5,s[0],{sz:15});s[1].forEach((l,j)=>ZT(B,x,.95-j*.45,l,{sz:13}));if(k<3)ZA(B,x+1.35,.6,x+1.85,.6,COL.ink,2)});
   ZL(B,[[4.8,-.65],[4.8,-1.35],[-4.8,-1.35],[-4.8,-1.0]],COL.gray,2,{d:[6,4]});ZA(B,-4.8,-1.0,-4.8,-.7,COL.gray,2);
   ZT(B,0,-1.0,'one instruction per loop',{sz:14,c:COL.gray});
   ZP(B,-3.2,-1.85,6.0,COL.teal,'REGISTERS TO NAME',['PC — next instruction','IR — current instruction','MAR, MDR — memory access','ACC — ALU scratchpad']);
   ZP(B,3.4,-1.85,5.6,COL.red,'WHY PC + 1 DURING FETCH?',['the PC must always point','to the next instruction,','not the current one']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,x=-4.8+k*3.2;ZRing(b,x,.6,2.9,2.7,COL.red);ZB(b,x+.25,1.5,S[k][0],{sz:15,c:COL.red});ZD(b,lerp(4.8,-4.8,(t%4.8)/4.8),-1.35,COL.red,.14)});
  }},
 {conv:true,tp:2,t:'Memory hierarchy: five slabs, faster as you climb',
  d:'Memory is a pyramid by speed and cost. Climb it and everything gets faster, smaller and costlier per byte: registers inside the CPU work in under a nanosecond and hold bytes; L1/L2/L3 cache (SRAM) answers in a few nanoseconds; main memory (DRAM) takes about 100 ns; SSD or HDD works in milliseconds; tape and cloud archives are slowest but hold terabytes to petabytes. Down means slower, cheaper, bigger; up means faster and costlier.',
  draw(B,i){
   const L=[['REGISTERS','in CPU, sub-ns • bytes',4.0,.4,COL.red],['CACHE (L1/L2/L3)','SRAM, few ns • KB - MB',5.0,.7,COL.teal],['MAIN MEMORY RAM','DRAM, ~100 ns • GB',6.0,1.0,COL.pink],['SECONDARY SSD/HDD','ms range • GB - TB',7.0,1.3,COL.blue],['TERTIARY / ARCHIVE','tape, cloud • TB - PB',8.0,1.6,COL.gray]];
   L.forEach((l,k)=>{const y=1.7-k*1.02;ZX(B,-2.2,y,l[2],.9,l[3],l[4],.22);ZF(B,-2.2,y+.24,l[3]/2+.06,l[0],{sz:15,b:1});ZF(B,-2.2,y-.2,l[3]/2+.06,l[1],{sz:13})});
   ZA(B,2.6,1.6,2.6,-3.65,COL.red,2.6);ZT(B,3.4,1.2,'SLOWER',{b:1,sz:15,c:COL.red});ZT(B,3.4,.7,'+ cheaper',{sz:14,c:COL.red});ZT(B,3.4,.2,'+ bigger',{sz:14,c:COL.red});
   ZA(B,4.4,-3.65,4.4,1.6,COL.green,2.6);ZT(B,5.4,1.2,'FASTER',{b:1,sz:15,c:COL.green});ZT(B,5.4,.7,'+ costlier',{sz:14,c:COL.green});
   ZP(B,-3.0,-3.4,6.0,COL.gold,'CLOSER TO THE CPU =',['faster, smaller,','costlier per byte']);
   ZP(B,3.0,-3.4,6.0,COL.teal,'CACHE HIDES RAM LATENCY',['by locality of reference']);
   B.dyn((t,b)=>{const u=(t%4)/4,k=Math.floor(t/.8)%5;ZD(b,4.4,lerp(-3.65,1.6,u),COL.gold,.18,.3);ZD(b,2.6,lerp(1.6,-3.65,u),COL.red,.18,.3);ZRing(b,-2.2,1.7-k*1.02,L[k][2]+.2,1.1,COL.red)});
  }},
 {conv:true,tp:3,t:'Cache memory: hits, misses and locality of reference',
  d:'Cache keeps copies of the RAM blocks the CPU is likely to need next, so most requests are served in nanoseconds. It works because of locality of reference: temporal (what was used recently is reused soon) and spatial (neighbours are used next), which is why whole blocks are copied. A hit is served from L1; a miss stalls the CPU while the block is fetched from RAM and kept. The CPU is about 100 times faster than RAM, so without cache it would idle on every access.',
  draw(B,i){
   ZX(B,-4.6,.9,2.6,1.6,.8,COL.red,.3);ZB(B,-4.6,.9,'CPU',{sz:22,c:COL.red});
   ZX(B,-.6,.9,3.0,1.6,1.0,COL.teal,.3);ZB(B,-.6,1.15,'CACHE',{sz:17,c:COL.teal});ZT(B,-.6,.65,'L1 / L2 / L3 (SRAM)',{sz:13});
   ZX(B,4.0,.9,3.2,1.6,1.2,COL.pink,.3);ZB(B,4.0,1.15,'RAM',{sz:17,c:COL.pink});ZT(B,4.0,.65,'main memory (DRAM)',{sz:13});
   ZA(B,-3.3,1.3,-2.1,1.3,COL.blue,2.4);ZA(B,-2.1,.5,-3.3,.5,COL.green,2.4);ZT(B,-2.7,1.78,'request',{sz:13,c:COL.blue});ZT(B,-2.7,-.12,'hit: served from L1',{sz:13,c:COL.green});
   ZA(B,.9,1.3,2.4,1.3,COL.red,2.4);ZA(B,2.4,.5,.9,.5,COL.gold,2.4);ZT(B,1.65,1.78,'miss: CPU stalls',{sz:13,c:COL.red});ZT(B,1.65,-.12,'block loaded, then kept',{sz:13,c:COL.gold});
   ZP(B,-3.9,-.9,4.6,COL.teal,'PERFORMANCE MULTIPLIER',['keeps COPIES of likely-','needed RAM blocks','close to the CPU']);
   ZP(B,-3.9,-3.2,4.6,COL.gold,'LOCALITY OF REFERENCE',['temporal: reuse soon','spatial: use neighbours']);
   ZP(B,2.2,-.9,6.4,COL.blue,'WHY CACHE DECIDES SPEED',['the CPU is ~100× faster','than RAM, so it idles','each core: private L1/L2','per core, one shared L3']);
   ZP(B,.3,-3.5,3.4,COL.green,'HIT → served from L1',['found in cache,','served in ns'],{tsz:15});
   ZP(B,4.0,-3.5,3.4,COL.red,'MISS → fetch from RAM',['CPU stalls, block loaded','from RAM (then kept)'],{tsz:15});
   B.dyn((t,b)=>{const T=t%6,miss=(Math.floor(t/6)%2)===1,u1=Math.min(1,T),u2=T<1?0:T<2.5?(T-1)/1.5:1,u3=T<2.5?0:T<4?(T-2.5)/1.5:1,u4=T<4?0:T<5.5?(T-4)/1.5:1;
    ZD(b,lerp(-3.3,-2.1,u1),1.3,COL.blue,.18,.3);
    if(!miss){ZD(b,lerp(-2.1,-3.3,u2),.5,COL.green,.18,.3);ZRing(b,.3,-3.5,3.6,1.52,COL.green)}
    else{ZD(b,lerp(.9,2.4,u2),1.3,COL.red,.18,.3);b.X([lerp(2.4,.9,u3),.5,.4],[.5,.4,.4],{f:COL.gold,a:.5});ZD(b,lerp(-2.1,-3.3,u4),.5,COL.green,.18,.3);ZRing(b,4.0,-3.5,3.6,1.52,COL.red)}});
  }},
 {conv:true,tp:3,t:'Hit ratio worked example: h = 0.95 gives 6.9 ns',
  d:'Average memory access time = h·t_cache + (1−h)·t_RAM, where h is the hit ratio: memorise it. Example: h = 0.95, cache 2 ns, RAM 100 ns, so 0.95·2 + 0.05·100 = 1.9 + 5 = 6.9 ns — the cache turns a 100 ns memory into a roughly 7 ns one, which is why even a 90% hit rate transforms effective speed. Exam trap: RAM is volatile (power off = data lost), while SSD and HDD are non-volatile permanent storage.',
  draw(B,i){
   const I=[['h = 0.95','hit ratio',-4.6,COL.gold],['t_cache = 2 ns','cache access time',-1.8,COL.teal],['t_RAM = 100 ns','RAM access time',1.0,COL.pink]];
   I.forEach((a)=>{ZX(B,a[2],1.5,2.6,1.1,.6,a[3],.3);ZB(B,a[2],1.5,a[0],{sz:17});ZT(B,a[2],.6,a[1],{sz:13,c:COL.gray})});
   ZA(B,-1.5,.3,-1.5,-.3,COL.ink,2.4);
   ZX(B,-1.5,-.95,7.4,1.2,.6,COL.gold,.25);ZB(B,-1.5,-.95,'avg = h·t_cache + (1−h)·t_RAM',{sz:18});
   ZA(B,-1.5,-1.6,-1.5,-2.1,COL.ink,2.4);
   ZC(B,-1.5,-2.85,7.4,1.4,COL.teal,.2);ZB(B,-1.5,-2.55,'0.95·2 + 0.05·100',{sz:17});ZB(B,-1.5,-3.1,'= 1.9 + 5 = 6.9 ns',{sz:17,c:COL.teal});
   ZT(B,-1.5,-3.95,'quote the formula first',{sz:13,c:COL.gray});
   ZA(B,2.3,-2.85,3.1,-2.85,COL.ink,2.4);
   ZX(B,4.5,-2.85,2.4,1.4,.8,COL.red,.3);ZB(B,4.5,-2.6,'6.9 ns',{sz:22,c:COL.red});ZT(B,4.5,-3.2,'≈ 7 ns',{sz:14});
   ZT(B,4.5,-4.1,'a 100 ns memory feels',{sz:13,c:COL.green});ZT(B,4.5,-4.5,'like a ~7 ns one',{sz:13,c:COL.green});
   ZP(B,4.5,1.9,3.4,COL.blue,'MEMORY vs STORAGE',['RAM is volatile:','power off = data lost','SSD/HDD: non-volatile,','permanent storage']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,u=(t%1.5)/1.5,x=[-4.6,-1.8,1.0][k];ZD(b,lerp(x,-1.5,u),lerp(.95,-.3,u),COL.gold,.16);ZX(b,4.5,-2.85,2.4,1.4,.8,COL.red,.15+.15*(1+sin(t*4))/2)});
  }},
 {conv:true,tp:4,t:'Motherboard: a board with raised components',
  d:'The motherboard is the main printed circuit board: everything plugs into it. The CPU socket takes the processor (heat sink and fan), the DIMM slots take the RAM, the chipset is the traffic police (northbridge: CPU ↔ RAM, southbridge: I/O), BIOS/UEFI holds the boot firmware, PCIe slots take a GPU, NIC or SSD, and the I/O panel exposes USB, HDMI, SATA, audio and LAN. Traces carry the buses; the CMOS battery keeps clock and settings alive with power off.',
  draw(B,i){
   ZX(B,-1.0,-.7,10.4,5.0,.2,COL.teal,.12);
   const C=[['CPU SOCKET',['processor chip','+ heat sink / fan'],-4.4,.85,2.6,1.7,1.2,COL.red],['RAM SLOTS',['DIMM: main memory','(volatile)'],-1.3,.85,2.4,1.7,.9,COL.pink],['CHIPSET',['northbridge: CPU↔RAM','southbridge: I/O traffic'],1.9,.85,3.0,1.7,.8,COL.green],['BIOS / UEFI',['firmware boots the PC'],-4.4,-1.6,2.6,1.2,.6,COL.blue],['EXPANSION SLOTS',['PCIe: GPU, NIC, SSD'],-1.3,-1.6,2.4,1.2,.6,COL.blue],['I/O PORTS + CONNECTORS',['USB, HDMI, SATA,','audio, LAN'],1.9,-1.45,3.0,1.5,.6,COL.blue]];
   [[0,1,COL.blue],[0,2,COL.teal],[2,3,COL.gray],[0,3,COL.gray],[1,4,COL.gray],[2,4,COL.gray],[2,5,COL.gray]].forEach((e)=>ZL(B,[[C[e[0]][2],C[e[0]][3]],[C[e[1]][2],C[e[1]][3]]],e[2],1.6));
   C.forEach((c,k)=>{ZX(B,c[2],c[3],c[4],c[5],c[6],c[7],.3);ZF(B,c[2],c[3]+c[5]/2-.35,c[6]/2+.06,c[0],{sz:14,b:1,c:c[7]});c[1].forEach((s,j)=>ZF(B,c[2],c[3]+c[5]/2-.78-j*.4,c[6]/2+.06,s,{sz:13}))});
   ZB(B,-1.0,-2.62,'address • data • control',{sz:14,c:COL.teal});ZT(B,-1.0,-3.0,'buses: copper traces',{sz:13,c:COL.gray});
   ZT(B,5.4,.9,'every component',{sz:13,c:COL.gray});ZT(B,5.4,.5,'plugs into this',{sz:13,c:COL.gray});ZT(B,5.4,.1,'printed circuit board',{sz:13,c:COL.gray});
   ZT(B,-1.0,-3.6,'CMOS battery keeps the',{sz:13,c:COL.gray});ZT(B,-1.0,-4.0,'clock + settings alive',{sz:13,c:COL.gray});ZT(B,-1.0,-4.4,'when power is off',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const P=[[0,1],[1,0],[0,2],[2,3],[3,2],[2,4],[4,2],[2,5],[5,2],[2,0]],T=(t%8)/8*P.length,f=Math.min(P.length-1,Math.floor(T)),u=T-f,a=C[P[f][0]],c=C[P[f][1]],x=lerp(a[2],c[2],u),y=lerp(a[3],c[3],u);
    ZD(b,x,y,COL.red,.2,.5);ZRing(b,c[2],c[3],c[4]+.2,c[5]+.2,COL.red)});
  }},
 {conv:true,tp:4,t:'What the motherboard does; the exam checklist and boot',
  d:'The board hosts and interconnects all the components, distributes regulated power (VRM) and the clock, and its chipset is the traffic police of the board. Form factors ATX, micro-ATX and mini-ITX standardise the layout. Exam checklist: socket, RAM slots, chipset, BIOS/UEFI and CMOS battery, expansion slots, I/O ports, the three buses, power connectors and VRM. Boot trace: power → BIOS/UEFI runs POST → finds the boot device → hands control to the OS loader.',
  draw(B,i){
   ZP(B,-3.6,1.9,5.0,COL.green,'WHAT THE BOARD DOES',['hosts + interconnects','ALL components','distributes power (VRM)','and clock']);
   ZP(B,-3.6,-.8,5.0,COL.teal,'CHIPSET',['= traffic police','of the board']);
   ZP(B,3.3,1.9,5.4,COL.gold,'EXAM CHECKLIST',['socket • RAM slots','• chipset','BIOS/UEFI • CMOS battery','expansion slots • I/O','buses: address, data,','control','power connectors • VRM']);
   ZB(B,3.3,-2.2,'FORM FACTORS',{sz:16,c:COL.gray});
   ['ATX','micro-ATX','mini-ITX'].forEach((s,k)=>ZQ(B,1.4+k*1.9,-2.9,1.6,s,COL.blue));
   ZB(B,-5.95,-3.9,'TRACE ONE BOOT',{sz:15,c:COL.red});
   ['power','BIOS/UEFI POST','finds boot device','OS loader takes over'].forEach((s,k)=>{const x=-3.1+k*2.5;ZQ(B,x,-3.9,2.3,s,COL.teal);if(k<3)ZA(B,x+1.15,-3.9,x+1.35,-3.9,COL.ink,2)});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,x=-3.1+k*2.5;ZRing(b,x,-3.9,2.5,.8,COL.red);ZD(b,x,-3.2,COL.red,.16)});
  }},
 {conv:true,tp:6,t:'Language ladder: machine → assembly → high-level',
  d:'The ladder runs from hardware to human. Machine code is the CPU’s native binary: fastest to run, unreadable to maintain, tied to one machine. Assembly replaces bit patterns with mnemonics (ADD, MOV, JMP), one statement per machine instruction, through the assembler, still machine-specific. High-level languages (C, Python, Java) are human-readable and portable, yet need a compiler or an interpreter to reach the hardware. Exam line: machine → assembly → high-level.',
  draw(B,i){
   const SL=[['HIGH-LEVEL LANGUAGE',['C, Python, Java —','human-readable, portable','needs COMPILER or','INTERPRETER'],-3.6,1.0,COL.green],['ASSEMBLY LANGUAGE',['mnemonics ADD, MOV, JMP','one-to-one with machine','code; needs an ASSEMBLER','still machine-specific'],-3.6,-2.1,COL.gold],['MACHINE LANGUAGE',['binary 0/1 the CPU','executes directly','fastest, unreadable,','machine-dependent'],3.6,-.55,COL.red]];
   SL.forEach((s)=>{ZX(B,s[2],s[3],5.2,2.5,.9,s[4],.2);ZB(B,s[2],s[3]+.91,s[0],{sz:15,c:s[4]});s[1].forEach((l,k)=>ZT(B,s[2],s[3]+.47-k*.44,l,{sz:13}))});
   ZA(B,-1.0,.7,1.0,0,COL.blue,3);ZB(B,0,1.45,'COMPILER or',{sz:14,c:COL.blue});ZB(B,0,1.05,'INTERPRETER',{sz:14,c:COL.blue});
   ZA(B,-1.0,-1.7,1.0,-1.2,COL.gold,3);ZB(B,0,-.55,'ASSEMBLER',{sz:14,c:COL.gold});
   ZT(B,0,1.95,'translation layers →',{sz:13,c:COL.gray});ZT(B,3.6,-2.05,'closer to hardware →',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/2)%2,u=(t%2)/2;ZD(b,lerp(-1.0,1.0,k===0?u:0),lerp(.7,0,k===0?u:0),COL.blue,.18,.4);ZD(b,lerp(-1.0,1.0,k===1?u:0),lerp(-1.7,-1.2,k===1?u:0),COL.gold,.18,.4);if(u>.9)ZRing(b,3.6,-.55,5.4,2.7,COL.red)});
  }},
 {conv:true,tp:7,t:'Compiler versus interpreter: whole program or line by line',
  d:'A compiler translates the whole program to machine code once, first (scan → parse → optimise → codegen), lists all errors together, and the resulting exe runs fast with no translator needed — C, C++, Rust. An interpreter translates and runs line by line at run time, stops at the first error and makes no exe: slower each run but instant to test — Python, JavaScript. Java compiles to bytecode that the JVM interprets or JIT-compiles.',
  draw(B,i){
   const src=(x)=>{for(let k=0;k<4;k++)ZC(B,x,1.5-k*.38,1.6,.28,COL.blue,.3);ZT(B,x,-.05,'source code',{sz:13,c:COL.gray})};
   src(-5.3);src(1.2);
   ZA(B,-4.3,1.0,-2.6,1.0,COL.blue,3);ZB(B,-3.2,1.45,'COMPILER',{sz:16,c:COL.blue});ZT(B,-3.2,.6,'scan → parse →',{sz:13});ZT(B,-3.2,.2,'optimise → codegen',{sz:13});
   ZX(B,-1.4,.95,1.8,1.6,.8,COL.green,.3);ZB(B,-1.4,1.15,'machine',{sz:15,c:COL.green});ZB(B,-1.4,.75,'code file',{sz:15,c:COL.green});ZT(B,-1.4,-.1,'exe runs fast,',{sz:13,c:COL.gray});ZT(B,-1.4,-.5,'no translator needed',{sz:13,c:COL.gray});
   ZA(B,2.1,1.0,3.8,1.0,COL.red,3);ZB(B,2.85,1.45,'INTERPRETER',{sz:16,c:COL.red});ZT(B,2.85,.6,'translates and',{sz:13});ZT(B,2.85,.2,'runs LINE BY LINE',{sz:13});
   ZX(B,4.9,.95,1.8,1.6,.8,COL.gold,.3);ZB(B,4.9,1.15,'output,',{sz:15});ZB(B,4.9,.75,'line by line',{sz:15});ZT(B,4.9,-.1,'slower each run,',{sz:13,c:COL.gray});ZT(B,4.9,-.5,'but instant to test',{sz:13,c:COL.gray});
   ZP(B,-3.3,-1.2,5.6,COL.blue,'COMPILER',['translates the WHOLE','program ONCE, first','errors listed together;','exe runs fast, no','translator needed','C, C++, Rust']);
   ZP(B,3.3,-1.2,5.6,COL.red,'INTERPRETER',['LINE BY LINE at run time','stops at the first error','no exe file; slower each','run, but instant to test','Python, JavaScript,','MATLAB shell']);
   ZB(B,0,-4.85,'Assembler ≠ compiler',{sz:15,c:COL.red});ZT(B,0,-5.25,'assembler: 1:1 mnemonics',{sz:13,c:COL.gray});ZT(B,0,-5.62,'compiler: whole language',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%4)/4,T=t%4;ZD(b,lerp(-4.3,-2.6,Math.min(1,u*2)),1.0,COL.blue,.18,.4);if(u>.5)ZX(b,-1.4,.95,1.8,1.6,.8,COL.green,.15+.15*(1+sin(t*6))/2);
    const k=Math.min(3,Math.floor(T/.5));ZD(b,T<2?1.2:lerp(2.1,3.8,Math.min(1,T-2)),T<2?1.5-k*.38:1.0,T<2?.5:.2,COL.red,.18)});
  }}
 );
 const ZBit=(b,x,y,ch,c,o)=>{ZC(b,x,y,.64,.64,c||COL.gold,.3,o);ZB(b,x,y,ch,{sz:16})};
 const ZBits=(b,x0,y,str,step,c,o)=>{for(let k=0;k<str.length;k++)ZBit(b,x0+k*step,y,str[k],c,o)};
 (PACK['cfet:1']=PACK['cfet:1']||[]).push(
 {conv:true,tp:0,t:'Four number systems: one value, four bases',
  d:'A positional number system writes a value as the sum of each digit times the base raised to its position, counting from zero at the left of the radix point. The four bases on the syllabus are decimal (10, digits 0-9), binary (2, digits 0 and 1), octal (8, digits 0-7) and hexadecimal (16, digits 0-9 and A-F). Every conversion is the same idea in a different costume; the anchor chain (245)₁₀ = 11110101₂ = 365₈ = F5₁₆ shows one number in all four.',
  draw(B,i){
   const N=[['Decimal','base 10 • digits 0-9','(2457.36)₁₀',COL.blue],['Binary','base 2 • digits 0,1','(1011.01)₂',COL.green],['Octal','base 8 • digits 0-7','(732.4)₈',COL.teal],['Hexadecimal','base 16 • digits 0-9 A-F','(2F9.C)₁₆',COL.pink]];
   N.forEach((n,k)=>{const x=-4.8+k*3.2,y=-.6+k*.6;ZX(B,x,y,3.0,2.0,.7,n[3],.22);ZB(B,x,y+.62,n[0],{sz:15,c:n[3]});ZT(B,x,y+.18,n[1],{sz:13});ZB(B,x,y-.32,n[2],{sz:17})});
   ZX(B,0,-2.6,10.6,1.6,.6,COL.gold,.2);ZB(B,0,-2.3,'value = Σ digit·base^position',{sz:18});ZT(B,0,-2.78,'positions count from 0,',{sz:13});ZT(B,0,-3.22,'left of the radix point',{sz:13});
   ['(245)₁₀','11110101₂','F5₁₆','365₈'].forEach((s,k)=>{const x=-4.9+k*2.3;ZQ(B,x,-4.4,2.0,s,COL.red);if(k<3)ZA(B,x+1.0,-4.4,x+1.3,-4.4,COL.ink,2)});
   ZB(B,4.5,-4.2,'one number,',{sz:15,c:COL.red});ZB(B,4.5,-4.6,'4 costumes',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,x=-4.8+k*3.2,y=-.6+k*.6;ZRing(b,x,y,3.2,2.2,COL.red);ZRing(b,-4.9+k*2.3,-4.4,2.2,.8,COL.red);ZD(b,x+1.2,y+1.0,COL.red,.16)});
  }},
 {conv:true,tp:1,t:'To and from decimal: expand the digits, or divide by 2',
  d:'To decimal, expand and add: each digit times its base raised to the position, so 1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 11₁₀. From decimal, divide the integer part by the base again and again and read the remainders upwards: 13 ÷ 2 = 6 r1, 6 ÷ 2 = 3 r0, 3 ÷ 2 = 1 r1, 1 ÷ 2 = 0 r1, so 13₁₀ = 1101₂. For the fraction part multiply by the base instead and read the integer parts downwards. In the exam show the division column: the working is the answer.',
  draw(B,i){
   ZB(B,-3.0,2.0,'BINARY → DECIMAL',{sz:16,c:COL.blue});ZT(B,-3.0,1.6,'multiply each digit by',{sz:13,c:COL.gray});ZT(B,-3.0,1.25,'base^position, then add',{sz:13,c:COL.gray});
   const c4=[-4.8,-3.6,-2.4,-1.2];ZBits(B,-4.8,.9,'1011',.8,COL.gold);['8','4','2','1'].forEach((w,k)=>ZB(B,c4[k],.35,w,{sz:16,c:COL.gold}));['1·8','0·4','1·2','1·1'].forEach((p,k)=>ZT(B,c4[k],-.15,p,{sz:13}));
   ZB(B,-3.0,-.8,'= 1·8 + 0·4 + 1·2 + 1·1 = 11₁₀',{sz:15,c:COL.green});
   ZB(B,3.0,2.0,'DECIMAL → BINARY',{sz:16,c:COL.red});ZT(B,3.0,1.6,'divide by the base;',{sz:13,c:COL.gray});ZT(B,3.0,1.25,'read remainders UPWARDS',{sz:13,c:COL.gray});
   [['13 / 2 = 6','r 1'],['6 / 2 = 3','r 0'],['3 / 2 = 1','r 1'],['1 / 2 = 0','r 1']].forEach((r,k)=>{const y=.7-k*.5;ZC(B,3.0,y,4.8,.44,COL.pink,.2);B.T([1.0,y,0],r[0],{a:'left',sz:14});ZB(B,4.9,y,r[1],{sz:14,c:COL.red})});
   ZB(B,3.0,-1.4,'13₁₀ = 1101₂',{sz:17,c:COL.green});
   ZP(B,-3.0,-1.9,6.0,COL.blue,'INTEGER PART: DIVIDE',['divide by the base again','and again; read the','remainders upwards']);
   ZP(B,3.0,-1.9,6.0,COL.red,'FRACTION PART: MULTIPLY',['multiply the fraction by','the base; read the','integer parts downwards']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%4;ZRing(b,c4[k],.9,.8,.8,COL.red);ZRing(b,c4[k],-.15,1.0,.4,COL.red);ZRing(b,3.0,.7-(3-k)*.5,5.0,.6,COL.red);ZD(b,3.0,lerp(-.8,.7,(t%4.4)/4.4),COL.red,.14,.3)});
  }},
 {conv:true,tp:2,t:'Base ↔ base shortcuts: group the bits in 3s or 4s',
  d:'Between binary and octal or hex there is no arithmetic: an octal digit is exactly 3 bits and a hex digit exactly 4 bits, because 2³ = 8 and 2⁴ = 16. So group the bits from the right — 11 011 010 becomes 3 3 2 (332₈), and 1101 1010 becomes D A (DA₁₆) — and to go between octal and hex, pass through binary as the bridge. Exam: write the groups; the 3-bit and 4-bit grouping is the whole working.',
  draw(B,i){
   ZB(B,0,2.05,'BINARY: 11011010₂',{sz:16});ZBits(B,-2.45,1.35,'11011010',.7,COL.gold);
   ZL(B,[[-2.8,.85],[-.7,.85]],COL.teal,2.4);ZL(B,[[-.7,.85],[1.4,.85]],COL.teal,2.4);ZL(B,[[1.4,.85],[3.15,.85]],COL.teal,2.4);ZT(B,-4.3,.85,'group in 3 bits:',{sz:13,c:COL.teal});
   ['3','3','2'].forEach((d,k)=>ZBit(B,[-2.1,-.35,1.75][k],.25,d,COL.teal));ZB(B,3.9,.25,'= 332₈',{sz:16,c:COL.teal});
   ZL(B,[[-2.8,-.45],[-.05,-.45]],COL.pink,2.4);ZL(B,[[-.05,-.45],[2.8,-.45]],COL.pink,2.4);ZT(B,-4.3,-.45,'group in 4 bits:',{sz:13,c:COL.pink});
   ['D','A'].forEach((d,k)=>ZBit(B,[-1.4,1.4][k],-1.05,d,COL.pink));ZB(B,3.9,-1.05,'= DA₁₆',{sz:16,c:COL.pink});
   ZP(B,-3.0,-1.9,6.0,COL.gold,'OCTAL ↔ HEX',['go through binary','as the bridge']);
   ZP(B,3.0,-1.9,6.0,COL.blue,'3 BITS = OCTAL, 4 = HEX',['one octal digit = 3 bits','one hex digit = 4 bits']);
   ZB(B,0,-4.3,'(245)₁₀=11110101₂=365₈=F5₁₆',{sz:17,c:COL.red});ZT(B,0,-4.75,'the anchor chain',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/2)%2,u=(t%2)/2,xs=k===0?[-2.1,-.35,1.75]:[-1.4,1.4],y=k===0?.25:-1.05,g=Math.min(xs.length-1,Math.floor(u*xs.length));ZRing(b,xs[g],y,.84,.84,COL.red);ZD(b,xs[g],1.9,COL.red,.15)});
  }},
 {conv:true,tp:3,t:'Binary addition: four rules and 1011 + 0110 = 10001',
  d:'Binary addition has four rules: 0+0 = 0, 0+1 = 1, 1+0 = 1 and 1+1 = 10 (write 0, carry 1), plus 1+1+1 = 11 (sum 1, carry 1). Worked: 1011 + 0110. Column by column from the right the carries ripple leftwards and the answer is 10001 — check it in decimal: 11 + 6 = 17. Add signed numbers in exactly the same way; only the interpretation of the leading bit changes.',
  draw(B,i){
   ZB(B,0,2.15,'ADDITION RULES',{sz:17,c:COL.gold});
   ['0+0=0','0+1=1','1+0=1','1+1=10','1+1+1=11'].forEach((s,k)=>{const x=-4.8+k*2.4;ZC(B,x,1.45,2.0,.8,COL.blue,.2);ZB(B,x,1.6,s,{sz:16});if(k===3)ZT(B,x,1.22,'carry 1',{sz:13,c:COL.red});if(k===4)ZT(B,x,1.22,'sum 1, carry 1',{sz:13,c:COL.red})});
   ZBits(B,-1.2,-.2,'1011',.8,COL.gold);ZB(B,-2.0,-1.0,'+',{sz:18});ZBits(B,-1.2,-1.0,'0110',.8,COL.blue);ZL(B,[[-2.5,-1.5],[1.8,-1.5]],COL.ink,2);
   ZBits(B,-2.0,-2.0,'10001',.8,COL.green);
   [-.4,-1.2,-2.0].forEach(x=>ZB(B,x,.4,'1',{sz:13,c:COL.red}));ZT(B,2.2,.4,'carries',{sz:13,c:COL.red});
   ZB(B,4.6,-.5,'1011₂ + 0110₂ = 10001₂',{sz:15,c:COL.green});ZT(B,4.6,-1.0,'check: 11 + 6 = 17',{sz:13,c:COL.gray});
   ZP(B,0,-3.0,12.0,COL.teal,'THE RULES IN WORDS',['1+1=10: write 0, carry 1','1+1+1=11: sum 1, carry 1']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3,u=(t%1.3)/1.3,x=[-.4,-1.2,-2.0][k];ZD(b,x,lerp(.4,-.2,u),COL.red,.15);ZRing(b,x,-2.0,.8,.8,COL.red)});
  }},
 {conv:true,tp:4,t:'1’s and 2’s complement: flip the bits, then add 1',
  d:'Signed numbers need a sign bit: the leading bit, 0 for positive and 1 for negative. In 1’s complement you flip every bit (1011 → 0100); subtraction means adding the complement and then the end-around carry, and there are two zeros (±0), awkward for hardware. In 2’s complement you flip and add 1 (1011 → 0101): one zero, and A − B is just A plus the 2’s complement of B with the final carry discarded. E.g. +7 = 0111, −7 is 1000 in 1’s and 1001 in 2’s.',
  draw(B,i){
   ZBits(B,-4.4,1.5,'1011',.8,COL.gold);ZT(B,-5.6,1.5,'start',{sz:13,c:COL.gray});
   ZA(B,-1.6,1.5,-.8,1.5,COL.red,2.6);ZT(B,-1.2,1.95,'flip every bit',{sz:13,c:COL.red});
   ZBits(B,-.4,1.5,'0100',.8,COL.blue);ZB(B,3.4,1.5,'= 1’s complement',{sz:14,c:COL.blue});
   ZA(B,.8,1.1,.8,.5,COL.red,2.6);ZT(B,1.7,.8,'ADD 1',{sz:13,c:COL.red});
   ZBits(B,-.4,0,'0101',.8,COL.green);ZB(B,3.4,0,'= 2’s complement',{sz:14,c:COL.green});
   ZP(B,-3.0,-.6,5.6,COL.blue,'1’S COMPLEMENT',['flip every bit:','1011 → 0100','subtract: add the','complement, then the','end-around carry','two zeros (±0), awkward']);
   ZP(B,3.0,-.6,5.6,COL.green,'2’S COMPLEMENT',['flip, then ADD 1:','1011 → 0100 + 1 = 0101','one zero;','subtraction = addition','of the 2’s complement','— discard the carry']);
   ZQ(B,-3.6,-4.4,3.2,'+7  = 0111',COL.gold);ZQ(B,0,-4.4,3.2,'−7 in 1’s = 1000',COL.blue);ZQ(B,3.6,-4.4,3.2,'−7 in 2’s = 1001',COL.green);
   B.dyn((t,b)=>{const u=(t%4)/4,x=lerp(-4.4,2.0,Math.min(1,u*2));ZD(b,x,2.05,COL.red,.16);if(u<.5){const k=Math.min(3,Math.max(0,Math.floor((x+.4)/.8)));ZRing(b,-.4+k*.8,1.5,.8,.8,COL.red)}else{ZD(b,.8,lerp(1.1,.5,(u-.5)*2),COL.red,.15);ZRing(b,-.4,0,3.5,.8,COL.red)}});
  }},
 {conv:true,tp:5,t:'7 − 5 = +2 and 5 − 7 = −2 by 2’s complement',
  d:'To subtract in 2’s complement, add the 2’s complement of the subtrahend and discard the final carry. 7 − 5: 0111 + 1011 (2’s of 0101) = (1)0010; drop the carry and 0010 = +2. 5 − 7: 0101 + 1001 (2’s of 0111) = 1110; the sign bit is 1, so the result is negative — take its 2’s complement again to read the magnitude, 0010 = 2, hence −2. The 8-bit range is −128 to +127, and when two same-signed numbers give a result with the wrong sign, that is overflow.',
  draw(B,i){
   ZB(B,-5.6,2.1,'7 − 5:',{sz:17});ZT(B,3.0,1.95,'2’s of 0101 = 1011',{sz:13,c:COL.gray});
   ZBits(B,-3.6,1.6,'0111',.8,COL.gold);ZB(B,-4.4,.9,'+',{sz:18});ZBits(B,-3.6,.9,'1011',.8,COL.blue);ZL(B,[[-4.9,.45],[-.7,.45]],COL.ink,2);
   ZBit(B,-4.4,-.1,'1',COL.red);ZBits(B,-3.6,-.1,'0010',.8,COL.green);
   ZT(B,3.0,-.1,'discard the carry',{sz:13,c:COL.red});ZB(B,3.0,-.55,'→ 0010 = +2',{sz:15,c:COL.green});
   ZB(B,-5.6,-1.0,'5 − 7:',{sz:17});ZT(B,3.0,-1.15,'2’s of 0111 = 1001',{sz:13,c:COL.gray});
   ZBits(B,-3.6,-1.5,'0101',.8,COL.gold);ZB(B,-4.4,-2.2,'+',{sz:18});ZBits(B,-3.6,-2.2,'1001',.8,COL.blue);ZL(B,[[-4.9,-2.65],[-.7,-2.65]],COL.ink,2);
   ZBits(B,-3.6,-3.1,'1110',.8,COL.pink);
   ZT(B,3.0,-1.6,'negative (sign bit 1)',{sz:13,c:COL.red});ZT(B,3.0,-2.05,'take 2’s again →',{sz:13,c:COL.gray});ZB(B,3.0,-2.5,'0010 = −2',{sz:15,c:COL.green});
   ZP(B,-3.0,-3.6,5.6,COL.gold,'SIGN BIT',['0 positive, 1 negative','8-bit range: −128 to +127']);
   ZP(B,3.0,-3.6,5.6,COL.red,'OVERFLOW',['wrong sign out: overflow','answer outgrows the word']);
   B.dyn((t,b)=>{const u=(t%3)/3,k=Math.floor(t/3)%2;
    if(k===0){ZD(b,lerp(-4.4,-3.4,u),lerp(-.1,.9,u),COL.red,.16);ZRing(b,-2.8,-.1,3.9,.8,COL.green)}else{ZD(b,lerp(-1.2,1.5,u),lerp(-3.1,-2.3,u),COL.red,.16);ZRing(b,-2.4,-3.1,3.1,.8,COL.red)}});
  }},
 {conv:true,tp:6,t:'ASCII: “Hi!” is 72, 105, 33 — one byte per character',
  d:'ASCII gives every English character a number: 7 bits, so 128 codes, stored one per byte. Learn the anchors — A = 65, Z = 90, a = 97 (just add 32 for lowercase), digits 0 to 9 are 48 to 57, space is 32 and Enter is 13 — and that extended ASCII borrows the eighth bit for 256 codes. Worked example: “Hi!” is stored as 72, 105, 33, which in binary are the three bytes 01001000 01101001 00100001. One byte per character: that is the whole of ASCII.',
  draw(B,i){
   ZB(B,-3.4,2.05,'ASCII: 7-BIT → 128 CODES',{sz:15,c:COL.blue});ZT(B,-3.4,1.65,'stored in 1 byte',{sz:13,c:COL.gray});
   [['A = 65, B = 66 … Z = 90',''],['a = 97 … z = 122','add 32 for lowercase'],['0 … 9 = 48 … 57',''],['space = 32 • Enter = 13','']].forEach((r,k)=>{const y=1.15-k*.5;ZC(B,-3.4,y,6.0,.44,COL.blue,.15);B.T([-6.1,y,0],r[0],{a:'left',sz:14});if(r[1])B.T([-.7,y,0],r[1],{a:'right',sz:13,c:COL.gray})});
   ZP(B,-3.4,-.75,6.0,COL.gold,'EXTENDED ASCII',['8th bit → 256 codes']);
   ZB(B,3.2,2.05,'“Hi!” = 72, 105, 33',{sz:16,c:COL.green});
   [['H','72','01001000'],['i','105','01101001'],['!','33','00100001']].forEach((c,k)=>{const x=1.2+k*2.0;ZX(B,x,1.35,1.3,.9,.6,COL.green,.3);ZB(B,x,1.35,c[0],{sz:22});ZB(B,x,.65,c[1],{sz:15,c:COL.red});ZC(B,x,.1,1.7,.5,COL.teal,.25);ZB(B,x,.1,c[2],{sz:14})});
   ZT(B,3.2,-.5,'one byte per character',{sz:13,c:COL.gray});
   ZP(B,0,-2.1,12.0,COL.green,'ASCII IN ONE LINE',['a 7-bit English code','stored inside one byte']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3,u=(t%1.3)/1.3,x=1.2+k*2.0;ZRing(b,x,1.35,1.5,1.1,COL.red);ZD(b,x,lerp(1.35,.1,u),COL.red,.15,.4);ZRing(b,x,.1,1.9,.7,COL.red)});
  }},
 {conv:true,tp:6,t:'Unicode: one code for every script; UTF-8 keeps ASCII small',
  d:'Unicode gives every character of every script its own code point, from U+0000 to U+10FFFF — over a million slots — and its first 128 code points are exactly ASCII, so old files stay valid. UTF-8 is the encoding of the web: one byte for ASCII, two to four for other scripts such as Devanagari क = U+0915, so variable length keeps ASCII compact. UTF-16 and UTF-32 use fixed wider units (2 or 4 bytes), which is simpler but wasteful for English text.',
  draw(B,i){
   ZB(B,2.4,2.15,'UNICODE: CODE PER SCRIPT',{sz:16,c:COL.pink});
   ZC(B,0,1.25,11.0,.6,COL.pink,.3);ZC(B,-5.1,1.25,.8,.6,COL.green,.6);ZD(B,-4.3,1.25,COL.red,.14);
   ZB(B,1.2,1.25,'U+0000..U+10FFFF (1.1M+ slots)',{sz:14});
   ZB(B,-3.2,1.95,'first 128 = ASCII',{sz:13,c:COL.green});ZT(B,-3.2,1.62,'backward compatible',{sz:13,c:COL.gray});
   ZL(B,[[-4.3,1.0],[-4.3,.7]],COL.red,1.5);ZB(B,-2.5,.5,'Devanagari क = U+0915',{sz:13,c:COL.red});
   ZP(B,-2.6,.1,6.2,COL.pink,'UTF-8',['1 byte for ASCII,','2-4 bytes for others;','variable length keeps','ASCII compact']);
   ZP(B,3.6,.1,4.6,COL.blue,'UTF-16, UTF-32',['fixed, wider units','2 or 4 bytes each','simple, not compact']);
   ZP(B,0,-2.6,12.0,COL.green,'ONE CODE PER SCRIPT',['a number per character','of every language']);
   B.dyn((t,b)=>{const u=(t%5)/5,x=lerp(-5.5,5.5,u),k=Math.floor(t/2.5)%2;ZD(b,x,1.25,COL.red,.16,.3);if(x<-4.7)ZRing(b,-5.1,1.25,1.0,.8,COL.green);ZRing(b,k===0?-2.6:3.6,-1.0,k===0?6.4:4.8,2.6,COL.red)});
  }},
 {conv:true,tp:7,t:'Data in memory: same bits, different type, different meaning',
  d:'Memory is a flat array of bytes; the declaration (int, char, float) tells the CPU how to read the bits. int 42 is 00101010, char H is 01001000 (the same byte as text), and a float splits its bits into sign, exponent and mantissa fields. A byte is 8 bits, a word is the CPU’s natural chunk (32 or 64 bits), and little-endian machines store the low byte first. Files are interpretations: text as UTF-8 bytes, images as RGB triples, sound as samples. Units climb by 1024.',
  draw(B,i){
   ZB(B,0,2.3,'SAME BITS, TYPE DECIDES',{sz:17,c:COL.red});
   [['int 42','00101010',COL.blue,-4.2],['char H','01001000',COL.green,0]].forEach((a)=>{ZX(B,a[3],.8,3.8,2.0,.7,a[2],.22);ZB(B,a[3],1.35,a[0],{sz:15,c:a[2]});ZC(B,a[3],.65,3.0,.6,COL.gold,.3);ZB(B,a[3],.65,a[1],{sz:15})});
   ZX(B,4.2,.8,3.8,2.0,.7,COL.pink,.22);ZB(B,4.2,1.35,'float e.g. 3.14',{sz:15,c:COL.pink});
   ZC(B,3.3,.65,.5,.6,COL.red,.4);ZC(B,4.3,.65,1.1,.6,COL.gold,.4);ZC(B,5.4,.65,1.0,.6,COL.teal,.4);
   ZT(B,3.3,.15,'sign',{sz:13});ZT(B,4.3,.15,'exponent',{sz:13});ZT(B,5.4,.15,'mantissa',{sz:13});
   ZP(B,-4.2,-.6,3.8,COL.gold,'BYTE',['8 bits']);
   ZP(B,0,-.6,3.8,COL.blue,'WORD',['CPU’s natural chunk','(32/64 bit)']);
   ZP(B,4.2,-.6,3.8,COL.teal,'LITTLE-ENDIAN',['low byte stored first']);
   ZP(B,3.0,-2.5,6.0,COL.green,'FILE TYPES',['text: ASCII/UTF-8 bytes','image: pixel RGB triples','sound: amplitude samples']);
   ZC(B,-3.0,-3.26,6.0,1.52,COL.pink,.2);ZB(B,-3.0,-2.84,'UNITS',{sz:16,c:COL.pink});
   ZT(B,-4.5,-3.28,'8 bits = 1 B',{sz:14});ZT(B,-1.5,-3.28,'1024 B = 1 KB',{sz:14});ZT(B,-4.5,-3.72,'1024 KB = 1 MB',{sz:14});ZT(B,-1.5,-3.72,'1024 MB = 1 GB',{sz:14});
   ZP(B,-3.0,-4.3,6.0,COL.red,'BIT-VS-BYTE TRAP',['speed: bits per second,','bytes: a factor of 8']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3,x=[-4.2,0,4.2][k];ZRing(b,x,.8,4.0,2.2,COL.red);ZD(b,x,2.0,COL.red,.16)});
  }}
 );
 (PACK['cfet:2']=PACK['cfet:2']||[]).push(
 {conv:true,tp:0,t:'Software map: system software below, applications on top',
  d:'Software splits by who benefits. System software serves the machine: OS, translators, drivers, firmware, utilities; it sits closest to the hardware. Application software serves the user: packaged general-purpose software (word processor, browser, spreadsheet), tailored or custom systems (payroll, reservation, billing) and user-written programs. Traps: firmware is burned into hardware (BIOS/UEFI); a utility maintains the system, it is not an application.',
  draw(B,i){
   ZX(B,0,1.1,11.6,2.5,.8,COL.green,.14);ZX(B,0,-1.8,11.6,2.0,.8,COL.blue,.14);ZX(B,0,-3.0,11.6,.4,.4,COL.gray,.2);
   B.T([-5.5,2.0,0],'APPLICATION SOFTWARE',{a:'left',sz:15,b:1,c:COL.green});ZT(B,2.0,2.0,'performs the user’s task',{sz:13,c:COL.gray});
   B.T([-5.5,-1.1,0],'SYSTEM SOFTWARE',{a:'left',sz:15,b:1,c:COL.blue});ZT(B,1.4,-1.1,'manages the machine',{sz:13,c:COL.gray});ZT(B,4.6,-1.1,'users rarely touch it',{sz:13,c:COL.gray});
   B.T([1.4,-3.0,0],'HARDWARE',{a:'left',sz:14,b:1,c:COL.gray});
   const A=[['GENERAL PURPOSE',['word processor,','browser, spreadsheet'],-3.9],['APPLICATION-SPECIFIC',['payroll, reservation,','billing'],0],['USER-WRITTEN',['your own C programs'],3.9]];
   A.forEach((a)=>{ZX(B,a[2],.55,3.6,1.5,.5,COL.green,.3);ZB(B,a[2],1.0,a[0],{sz:13,c:COL.green});a[1].forEach((l,k)=>ZT(B,a[2],.55-k*.45,l,{sz:13}))});
   const S=[['OPERATING SYSTEM',['Windows, Linux,','macOS, Android'],-3.9],['TRANSLATORS',['compiler, interpreter,','assembler'],0],['DRIVERS • FIRMWARE',['• utilities','(defrag, backup)'],3.9]];
   S.forEach((a)=>{ZX(B,a[2],-2.1,3.6,1.3,.5,COL.blue,.3);ZB(B,a[2],-1.75,a[0],{sz:13,c:COL.blue});a[1].forEach((l,k)=>ZT(B,a[2],-2.2-k*.4,l,{sz:13}))});
   ZP(B,-3.3,-3.4,5.4,COL.gold,'FIRMWARE',['burned into hardware','(BIOS/UEFI): boot glue','between hardware and OS']);
   ZP(B,2.8,-3.4,4.4,COL.pink,'UTILITY ≠ APPLICATION',['maintain the system:','antivirus, disk cleanup','applications serve users']);
   B.dyn((t,b)=>{for(let k=0;k<3;k++){const x=-4.2+k*2.6+.7*sin(t*(1+.4*k)+k*2);b.X([x,-.5,.5],[.5,.4,.4],{f:COL.red,a:.45})}const u=(t%2.5)/2.5,y=u<.5?lerp(-.2,-1.3,u*2):lerp(-1.3,-.2,(u-.5)*2);ZD(b,5.0,y,COL.gold,.16,.4)});
  }},
 {conv:true,tp:3,t:'Objectives of an OS: four words to remember',
  d:'An operating system has four objectives. Convenience: it hides the raw hardware behind a clean interface (system calls, a GUI). Efficiency: it shares the CPU, memory and devices among competing programs. Control: it enforces access, protects processes from each other and manages files. Evolution: new drivers and services load without replacing the machine. In the picture the moving cubes are processes taking turns on the stack of user programs, OS and hardware.',
  draw(B,i){
   const O=[['CONVENIENCE',['hide raw hardware','behind a clean interface','(system calls, GUI)'],COL.blue],['EFFICIENCY',['share CPU, memory','and devices among','competing programs'],COL.teal],['CONTROL',['enforce access,','protect processes from','each other, manage files'],COL.pink],['EVOLUTION',['load new drivers and','services without','replacing the machine'],COL.gold]];
   O.forEach((o,k)=>{const x=-4.65+k*3.1;ZX(B,x,-.2,2.9,4.0,.9,o[2],.2);B.C([x-1.0,1.45,.51],.3,{n:'z',f:COL.ink,a:.8});B.T([x-1.0,1.45,0],''+(k+1),{sz:15,b:1,c:COL.paper});ZB(B,x+.2,1.45,o[0],{sz:14,c:o[2]});o[1].forEach((l,j)=>ZT(B,x,.95-j*.45,l,{sz:13}))});
   ZX(B,0,-2.9,11.6,.4,1.4,COL.green,.2);ZX(B,0,-3.6,11.6,.4,1.4,COL.blue,.2);ZX(B,0,-4.3,11.6,.4,1.4,COL.gray,.2);
   [['USER PROGRAMS',COL.green,-2.9],['OPERATING SYSTEM',COL.blue,-3.6],['HARDWARE',COL.gray,-4.3]].forEach((s)=>B.T([4.9,s[2],0],s[0],{a:'right',sz:13,b:1,c:s[1]}));
   B.dyn((t,b)=>{for(let k=0;k<3;k++){const x=-4.5+2.4*k+.6*sin(t*(1.1+.3*k)+k);b.X([x,-2.45,.6],[.5,.4,.4],{f:COL.red,a:.45})}const u=(t%2.5)/2.5,y=u<.5?lerp(-2.7,-4.3,u*2):lerp(-4.3,-2.7,(u-.5)*2);ZD(b,1.8,y,COL.gold,.16,.5)});
  }},
 {conv:true,tp:4,t:'Four kinds of operating system: pick by the workload',
  d:'Choose the OS type by its workload. Batch systems run queued jobs in groups with no interaction (payroll): best throughput, slow turnaround. Time-sharing slices the CPU among users so each feels exclusive (a lab); response time is the metric. A distributed OS knits networked computers into one system, sharing resources, tolerating failures. A real-time OS answers inside a hard deadline (airbag): deterministic timing, not raw speed.',
  draw(B,i){
   const T=[['BATCH',['jobs queued, run in','groups; no interaction','while running'],['payroll, bank','statement printing,','old mainframes'],['throughput ↑,','turnaround ↑'],COL.blue],['TIME-SHARING',['CPU time sliced','among users; each','feels exclusive'],['university lab,','early Unix servers'],['response time ↓,','fair sharing'],COL.teal],['DISTRIBUTED',['many networked','computers act as','one system'],['cloud clusters,','SETI-style grids'],['resource sharing,','fault tolerance'],COL.pink],['REAL-TIME',['answers inside a','hard deadline;','late = failure'],['airbag controller,','pacemaker,','plant control'],['deterministic timing,','not raw speed'],COL.red]];
   T.forEach((c,k)=>{const x=-4.65+k*3.1;ZX(B,x,.5,2.9,3.2,.8,c[4],.2);B.C([x-1.1,1.65,.46],.3,{n:'z',f:COL.ink,a:.8});B.T([x-1.1,1.65,0],''+(k+1),{sz:15,b:1,c:COL.paper});ZB(B,x+.15,1.65,c[0],{sz:14,c:c[4]});c[1].forEach((l,j)=>ZT(B,x,1.15-j*.45,l,{sz:13}));
    ZC(B,x,-1.9,2.9,1.2,c[4],.12);c[2].forEach((l,j)=>ZT(B,x,-1.5-j*.42-(3-c[2].length)*.2,l,{sz:13,c:COL.gray}));ZC(B,x,-3.1,2.9,.9,c[4],.25);c[3].forEach((l,j)=>ZT(B,x,-2.9-j*.4,l,{sz:13}))});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,x=-4.65+k*3.1;ZRing(b,x,.5,3.1,3.4,COL.red);ZRing(b,x,-3.1,3.1,1.1,COL.red);ZD(b,x+1.2,2.3,COL.red,.16)});
  }},
 {conv:true,tp:4,t:'Hard vs soft real-time; and the other OS types',
  d:'Real-time systems answer inside a deadline; the consequence of missing it defines the class. Hard real-time: a missed deadline is system failure (airbag, pacemaker) — deterministic timing, not raw speed. Soft real-time: a miss only degrades quality, as a dropped video frame. Also on the syllabus: multiprogramming (many jobs resident), multitasking (rapid switching) and embedded OS (one device, tiny footprint). Name the type and defend it in one line.',
  draw(B,i){
   ZA(B,-5.5,.3,5.8,.3,COL.gray,2);ZT(B,5.2,.62,'time →',{sz:13,c:COL.gray});
   ZL(B,[[-5.0,.3],[-5.0,2.0]],COL.gray,2);ZT(B,-5.0,2.25,'event',{sz:13,c:COL.gray});
   ZL(B,[[2.5,.3],[2.5,2.0]],COL.red,2,{d:[5,4]});ZB(B,2.5,2.25,'deadline',{sz:14,c:COL.red});
   ZA(B,-5.0,1.9,1.6,1.9,COL.green,2.6);ZD(B,1.6,1.9,COL.green,.16);ZB(B,-1.9,2.22,'HARD: airbag, pacemaker',{sz:14,c:COL.green});
   ZA(B,-5.0,1.1,4.8,1.1,COL.gold,2.6);ZD(B,4.8,1.1,COL.gold,.16);ZB(B,-1.9,.72,'SOFT: video stream',{sz:14,c:COL.gold});
   ZT(B,4.6,1.9,'miss = failure',{sz:13,c:COL.red});ZT(B,4.6,1.5,'miss = quality loss',{sz:13,c:COL.gray});
   ZP(B,-3.0,-1.0,6.0,COL.red,'EXAM PATTERN',['given an application,','name the OS type and','defend it in one line:','payroll = batch,','airbag = hard real-time']);
   ZP(B,3.0,-1.0,6.0,COL.blue,'ALSO ON THE SYLLABUS',['multiprogramming:','many jobs resident','multitasking: rapid','switching for users','embedded OS: one','device, tiny footprint']);
   B.dyn((t,b)=>{const k=Math.floor(t/2.5)%2,u=(t%2.5)/2.5,x=k===0?lerp(-5.0,1.6,Math.min(1,u*1.4)):lerp(-5.0,4.8,u);ZD(b,x,k===0?1.9:1.1,COL.red,.2,.3)});
  }},
 {conv:true,tp:5,t:'Process states: new → ready → running → waiting → terminated',
  d:'A process moves through five states: NEW (admitted), READY (waiting for the CPU), RUNNING (on the CPU now), WAITING (blocked for I/O or an event) and TERMINATED (finished). Two return arrows matter: when its quantum expires a running process is preempted back to READY, and when the I/O completes it moves from WAITING back to READY. Schedulers pick who runs next — long-term admits, short-term picks the next job, medium-term swaps out — with FCFS, SJF, Round Robin.',
  draw(B,i){
   const St=[['NEW','admitted',-5.0,1.0,COL.gray],['READY','waiting for CPU',-1.8,1.0,COL.blue],['RUNNING','on the CPU now',1.4,1.0,COL.red],['TERMINATED','finished',4.8,1.0,COL.gray],['WAITING','I/O or event',1.4,-1.6,COL.gold]];
   St.forEach((s)=>{ZX(B,s[2],s[3],2.2,1.3,.7,s[4],.25);ZB(B,s[2],s[3]+.25,s[0],{sz:15,c:s[4]});ZT(B,s[2],s[3]-.25,s[1],{sz:13})});
   ZA(B,-3.9,1.3,-2.9,1.3,COL.ink,2.2);ZA(B,-.7,1.3,.3,1.3,COL.ink,2.2);ZA(B,2.5,1.3,3.7,1.3,COL.ink,2.2);
   ZA(B,2.1,.35,2.1,-.95,COL.gold,2.2);ZT(B,2.8,-.3,'requests I/O',{sz:13,c:COL.gold});
   ZA(B,.3,-.95,-.7,.4,COL.gold,2.2);ZT(B,-1.5,-.55,'I/O done',{sz:13,c:COL.gold});
   ZA(B,.3,.7,-.7,.7,COL.red,2.2);ZB(B,-.2,2.0,'quantum over: preempted',{sz:13,c:COL.red});
   ZP(B,-3.0,-2.9,6.0,COL.teal,'SCHEDULERS',['long-term: admits jobs','short-term: next CPU job','medium-term: swaps out;','FCFS, SJF, Round Robin']);
   ZP(B,3.0,-2.9,6.0,COL.gold,'THE DIAGRAM TO DRAW',['NEW → READY → RUNNING','→ WAITING → TERMINATED']);
   B.dyn((t,b)=>{const P=[[-5.0,1.0],[-1.8,1.0],[1.4,1.0],[1.4,-1.6],[-1.8,1.0],[1.4,1.0],[4.8,1.0]],T=(t%8.4)/1.2,f=Math.min(5,Math.floor(T)),u=T-f,a=P[f],c=P[f+1],x=lerp(a[0],c[0],u),y=lerp(a[1],c[1],u);b.X([x,y,.6],[.5,.4,.3],{f:COL.red,a:.5});ZD(b,x,y+.5,COL.red,.12);ZRing(b,c[0],c[1],2.4,1.5,COL.red)});
  }},
 {conv:true,tp:5,t:'Memory management: paging, segmentation, virtual memory',
  d:'Memory management keeps track of every byte and allocates and frees it. Paging cuts memory into fixed-size frames and the process into equal pages, so any page fits any frame and there is no external fragmentation. Segmentation follows the program’s logical blocks, which vary in size. Virtual memory extends RAM onto disk: a referenced page that is not in RAM causes a page fault and the OS swaps it in. The moving tile is the page fault; the arrows are the page table.',
  draw(B,i){
   ZB(B,-3.4,2.45,'PAGING: PAGES → FRAMES',{sz:15,c:COL.teal});
   ['p0','p1','p2'].forEach((s,k)=>{ZC(B,-5.2,1.6-k*.5,1.2,.44,COL.gold,.35);ZB(B,-5.2,1.6-k*.5,s,{sz:13})});
   ZT(B,-5.2,-.3,'process pages',{sz:13,c:COL.gray});
   const F=[['free',0],['p0',1],['free',0],['p1',1],['p2',1],['free',0]];
   F.forEach((f,k)=>{const y=1.8-k*.5;ZC(B,-1.6,y,1.6,.44,f[1]?COL.teal:COL.gray,f[1]?.35:.12);ZB(B,-1.6,y,f[0],{sz:13,c:f[1]?COL.teal:COL.gray})});
   ZT(B,-1.6,-1.2,'RAM frames',{sz:13,c:COL.gray});
   [[1.6,1.3],[1.1,.3],[.6,-.2]].forEach((a)=>ZL(B,[[-4.6,a[0]],[-2.4,a[1]]],COL.blue,1.6));
   ZT(B,-3.4,-.3,'page table',{sz:13,c:COL.blue});
   ZP(B,3.6,2.3,5.2,COL.teal,'MEMORY MANAGEMENT',['tracks every byte;','allocates and frees']);
   ZP(B,3.6,.5,5.2,COL.blue,'PAGING',['memory split into fixed','frames, the process into','equal pages: no external','fragmentation']);
   ZP(B,3.6,-2.2,5.2,COL.pink,'SEGMENTATION',['logical blocks of','varying size']);
   ZB(B,-3.2,-1.75,'VIRTUAL MEMORY',{sz:15,c:COL.red});ZT(B,-3.2,-2.1,'disk extends RAM',{sz:13,c:COL.gray});
   ZX(B,-5.0,-3.1,2.4,1.4,.6,COL.pink,.2);ZB(B,-5.0,-2.65,'RAM',{sz:14,c:COL.pink});
   [-5.7,-5.0,-4.3].forEach((x,k)=>ZC(B,x,-3.35,.55,.55,k===1?COL.red:COL.teal,k===1?.15:.35,k===1?{d:[4,3]}:undefined));
   ZX(B,-1.4,-3.1,2.4,1.4,.6,COL.gold,.2);ZB(B,-1.4,-2.65,'DISK',{sz:14,c:COL.gold});
   [-2.1,-1.4,-.7].forEach((x)=>ZC(B,x,-3.35,.55,.55,COL.gold,.35));
   ZA(B,-.2,-3.1,-3.6,-3.1,COL.red,2.4);ZT(B,-3.2,-2.4,'page fault → swap in',{sz:13,c:COL.red});
   ZP(B,-3.2,-4.1,6.0,COL.red,'PAGE FAULT',['needed page not in RAM','→ the OS swaps it in']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,u=(t%1.5)/1.5,x=lerp(-4.6,-2.4,u),y=lerp([1.6,1.1,.6][k],[1.3,.3,-.2][k],u);ZD(b,x,y,COL.blue,.14);
    const v=(t%3)/3;ZC(b,lerp(-.7,-5.0,v),-3.35,.55,.55,COL.red,.45);ZD(b,lerp(-.7,-5.0,v),-2.95,COL.red,.12)});
  }},
 {conv:true,tp:6,t:'CLI versus GUI: scriptable precision, discoverable clicks',
  d:'The user interface is the part of the OS you meet. A CLI takes typed commands: precise, scriptable and fast, but you must know the syntax. A GUI offers windows, icons, menus and a pointer: learnable and discoverable, but slower for repeated jobs. The closing line for the exam: CLI wins for automation, GUI wins for discovery. The Linux shell and PowerShell are CLIs; the Windows desktop and the macOS Finder are GUIs — most systems offer both.',
  draw(B,i){
   ZX(B,-3.2,.6,5.0,3.2,.6,COL.blue,.18);ZB(B,-3.2,1.95,'CLI — a terminal',{sz:15,c:COL.blue});
   ['$ ls -l','$ cp a.txt b.txt','$ ./backup.sh'].forEach((s,k)=>ZT(B,-3.2,1.4-k*.5,s,{sz:14}));
   ZC(B,-3.2,-.65,4.4,.4,COL.ink,.1);
   ZX(B,3.0,.6,5.6,3.2,.6,COL.green,.18);ZB(B,3.0,1.95,'GUI — a desktop',{sz:15,c:COL.green});
   ZC(B,3.0,1.5,5.0,.35,COL.paper,.5);ZT(B,3.0,1.5,'File  Edit  View  Help',{sz:13});
   ZC(B,1.6,.5,2.0,1.3,COL.blue,.3);ZC(B,4.2,.5,2.0,1.3,COL.pink,.3);
   [[1.3,-.5],[3.0,-.5],[4.7,-.5]].forEach((p)=>ZC(B,p[0],p[1],.5,.5,COL.gold,.4));
   ZP(B,-3.0,-1.4,6.0,COL.blue,'COMMAND LINE INTERFACE',['commands typed; precise,','scriptable, fast']);
   ZP(B,3.0,-1.4,6.0,COL.green,'GRAPHICAL USER INTERFACE',['windows, icons, menus,','pointer — learnable']);
   ZQ(B,-3.0,-3.5,6.0,'CLI wins: automation',COL.blue);ZQ(B,3.0,-3.5,6.0,'GUI wins: discovery',COL.green);
   B.dyn((t,b)=>{b.X([-2.0,.4,.4],[.12,.3,.1],{f:COL.ink,a:.35+.6*(.5+.5*sin(t*5))});const u=(t%5)/5,px=lerp(1.3,4.7,.5+.5*sin(u*2*PI)),py=.9+.5*cos(u*2*PI);ZD(b,px,py,COL.red,.1,.5);b.A([px,py,.5],[px+.3,py-.35,.5],{c:COL.red,w:2.4})});
  }},
 {conv:true,tp:7,t:'File systems: a hierarchical tree; NTFS, ext4, APFS',
  d:'A file system is how the OS names, stores and finds files. It organises storage as a hierarchical tree: a root, folders inside folders, files at the leaves, each reachable by a path name such as /Users/home/a.txt, with permissions saying who may read or write each entry. Learn the three examples: Windows uses NTFS, Linux ext4, macOS APFS. In the picture the moving token is the OS resolving a path — one directory lookup per step.',
  draw(B,i){
   const bx_=(x,y,w,l,c,tc)=>{ZX(B,x,y,w,.6,.5,c,.3);ZB(B,x,y,l,{sz:13,c:tc||c})};
   const link=(x0,y0,x1,y1)=>ZL(B,[[x0,y0],[x1,y1]],COL.gray,1.6);
   bx_(0,1.9,1.2,'/',COL.ink,COL.ink);
   link(0,1.6,-3.0,1.2);link(0,1.6,0,1.2);link(0,1.6,2.2,1.2);
   bx_(-3.0,.9,1.6,'Users',COL.teal);bx_(0,.9,1.6,'Programs',COL.teal);bx_(2.2,.9,1.4,'etc',COL.teal);
   link(-3.0,.6,-4.2,.2);link(-3.0,.6,-1.8,.2);link(0,.6,0,.2);link(2.2,.6,2.2,.2);
   bx_(-4.2,-.1,1.6,'home',COL.teal);bx_(-1.8,-.1,1.6,'shared',COL.teal);bx_(0,-.1,1.6,'app.exe',COL.gold,COL.ink);bx_(2.2,-.1,1.6,'config',COL.gold,COL.ink);
   link(-4.2,-.4,-4.6,-.8);link(-4.2,-.4,-3.4,-.8);link(-1.8,-.4,-1.8,-.8);
   bx_(-4.6,-1.1,1.2,'a.txt',COL.gold,COL.ink);bx_(-3.4,-1.1,1.2,'b.txt',COL.gold,COL.ink);bx_(-1.8,-1.1,1.4,'readme.md',COL.gold,COL.ink);
   ZD(B,-5.6,-1.75,COL.teal,.12);ZT(B,-4.95,-1.75,'folder',{sz:13,c:COL.gray});ZD(B,-3.7,-1.75,COL.gold,.12);ZT(B,-3.05,-1.75,'file',{sz:13,c:COL.gray});
   ZP(B,4.7,2.0,3.2,COL.teal,'FILE SYSTEM =',['how the OS names,','stores, finds files']);
   ZP(B,4.7,-.3,3.2,COL.pink,'ONE PER OS',['Windows: NTFS','Linux: ext4','macOS: APFS']);
   ZP(B,-2.6,-2.1,6.8,COL.gold,'PATH NAME',['/Users/home/a.txt','hierarchical tree,','path names, permissions']);
   B.dyn((t,b)=>{const P=[[0,1.9],[-3.0,.9],[-4.2,-.1],[-4.6,-1.1]],T=(t%6)/6*4,f=Math.min(2,Math.floor(T)),u=T-f,a=P[f],c=P[f+1],x=lerp(a[0],c[0],u),y=lerp(a[1],c[1],u);ZD(b,x,y,COL.red,.17,.5);if(T>3)ZRing(b,-4.6,-1.1,1.4,.8,COL.red);else ZRing(b,c[0],c[1],1.8,.8,COL.red)});
  }}
 );
 (PACK['cfet:3']=PACK['cfet:3']||[]).push(
 {conv:true,tp:0,t:'Why network? 2+ devices linked to share resources and data',
  d:'A computer network is two or more devices linked so that they can share resources and data. Benefits: file sharing, printer sharing, central backup, email and messaging, cost cuts and scalable growth. The basic pattern is client ↔ server: the client sends a request and the server sends back the response. It is a transmission from sender through signal and medium to receiver, with two budgets: bandwidth (bits per second) and latency (the delay).',
  draw(B,i){
   ZB(B,0,2.2,'A NETWORK = 2+ DEVICES',{sz:16,c:COL.teal});ZT(B,0,1.85,'to share resources, data',{sz:13,c:COL.gray});
   ZX(B,-3.4,.8,2.6,1.6,1.2,COL.blue,.3);ZB(B,-3.4,.8,'CLIENT',{sz:17,c:COL.blue});
   ZX(B,3.4,.8,2.6,1.6,1.2,COL.red,.25);ZB(B,3.4,.8,'SERVER',{sz:17,c:COL.red});
   ZA(B,-2.1,1.1,2.1,1.1,COL.blue,2.6);ZT(B,0,1.42,'request →',{sz:13,c:COL.blue});
   ZA(B,2.1,.5,-2.1,.5,COL.green,2.6);ZT(B,0,.18,'← response',{sz:13,c:COL.green});
   [['SHARING',['file sharing','printer sharing'],-4.0,COL.green],['BACKUP & MESSAGES',['central backup','email & messaging'],0,COL.gold],['COST & GROWTH',['cost cuts','scalable growth'],4.0,COL.blue]].forEach((c)=>ZP(B,c[2],-.4,3.6,c[3],c[0],c[1]));
   ZB(B,0,-2.2,'TWO BUDGETS PER LINK',{sz:14,c:COL.gray});
   ZQ(B,-2.0,-3.05,3.6,'bandwidth (bps)',COL.teal);ZQ(B,2.0,-3.05,3.6,'latency (delay)',COL.teal);
   B.dyn((t,b)=>{const u=(t%4)/4;b.X([lerp(-2.1,2.1,Math.min(1,u*2)),1.1,.6],[.45,.35,.35],{f:COL.blue,a:.6});b.X([lerp(2.1,-2.1,Math.max(0,(u-.5)*2)),.5,.6],[.45,.35,.35],{f:COL.green,a:.6})});
  }},
 {conv:true,tp:1,t:'Guided media: twisted pair, coaxial and fibre optic',
  d:'Guided media carry the signal along a wire. Twisted pair is the cheap LAN workhorse (about 100 m, moderate speed). Coaxial adds shielding for TV and older LANs. Fibre optic sends light pulses through glass at Gbps+ over long distances, immune to electromagnetic interference — the backbone of the internet. Compare on four columns: bandwidth, distance, cost and interference resistance; fibre beats copper on all except unit cost, a two-mark sentence.',
  draw(B,i){
   const M=[['TWISTED PAIR',['cheap LAN runs, ~100 m'],1.6,[.4,.4],COL.blue],['COAXIAL',['TV, older LANs,','better shielding'],.6,[.55,.55],COL.teal],['FIBRE OPTIC',['light pulses, Gbps+,','long haul; immune to EMI','backbone of the internet'],-.6,[.45,.45],COL.pink]];
   M.forEach((m)=>{ZX(B,-3.0,m[2],6.0,m[3][0],m[3][1],m[4],.4);ZB(B,3.4,m[2]+.45,m[0],{sz:15,c:m[4]});m[1].forEach((l,k)=>ZT(B,3.4,m[2]-k*.4,l,{sz:13}))});
   [['BANDWIDTH',-3.2],['DISTANCE',-.8],['COST',1.6],['INTERFERENCE',4.2]].forEach((h)=>B.T([h[1],-2.0,0],h[0],{sz:13,b:1,c:COL.gray}));
   const T=[['twisted pair',['moderate','~100 m','cheapest','picks up noise']],['coaxial',['higher','longer','moderate','shielded']],['fibre',['Gbps+','long haul','dearest','immune']]];
   T.forEach((r,k)=>{const y=-2.5-k*.5;ZC(B,0,y,12.0,.44,COL.gold,.1);B.T([-6.0,y,0],r[0],{a:'left',sz:13,b:1});r[1].forEach((c,j)=>ZT(B,[-3.2,-.8,1.6,4.2][j],y,c,{sz:13}))});
   ZB(B,-2.6,-4.4,'fibre > coax > twisted pair',{sz:14,c:COL.red});ZT(B,3.4,-4.4,'wins all but unit cost',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const sp=[.45,.75,1.6];M.forEach((m,k)=>{const u=(t*sp[k]/4)%1;ZD(b,lerp(-6,0,u),m[2],m[4]===COL.pink?COL.red:COL.gold,.16,.4)})});
  }},
 {conv:true,tp:1,t:'Unguided media: radio, microwave, satellite, infrared',
  d:'Unguided media carry the signal through the air, with no physical path — which is why security needs encryption. Radio carries Wi-Fi (2.4 and 5 GHz) and Bluetooth. Microwave links need line of sight between dishes. Satellite gives wide coverage at the cost of latency. Infrared works over short range, also line of sight. Exam: for each medium, say whether it needs line of sight and how far it reaches; fibre and copper are guided, these four are not.',
  draw(B,i){
   B.Y([-4.6,.2,0],.18,1.3,{f:COL.teal});[.5,.9,1.3].forEach(r=>arc(B,[-4.6,1.5,0],r,-PI*.38,PI*.38,{c:COL.teal,w:2}));
   ZB(B,-2.2,1.75,'RADIO',{sz:15,c:COL.teal});ZT(B,-2.0,1.3,'Wi-Fi (2.4/5 GHz),',{sz:13});ZT(B,-2.0,.9,'Bluetooth',{sz:13});
   ZX(B,1.6,1.3,.5,.5,.3,COL.teal,.4);ZX(B,5.4,1.3,.5,.5,.3,COL.teal,.4);ZL(B,[[1.9,1.3],[5.1,1.3]],COL.teal,2,{d:[5,4]});
   ZB(B,3.5,1.95,'MICROWAVE',{sz:15,c:COL.teal});ZT(B,3.5,.75,'line-of-sight links',{sz:13});
   ZX(B,-3.2,-.6,.8,.5,.4,COL.gold,.4);ZL(B,[[-3.4,-.85],[-4.6,-1.9]],COL.gray,1.6,{d:[4,3]});ZL(B,[[-3.0,-.85],[-1.8,-1.9]],COL.gray,1.6,{d:[4,3]});ZD(B,-4.6,-2.0,COL.teal,.16);ZD(B,-1.8,-2.0,COL.teal,.16);
   ZB(B,-3.2,-.1,'SATELLITE',{sz:15,c:COL.gold});ZT(B,-3.2,-2.45,'wide coverage, latency',{sz:13});
   ZX(B,1.8,-1.4,.9,.5,.3,COL.pink,.4);ZB(B,1.8,-1.4,'remote',{sz:13,c:COL.pink});ZX(B,5.0,-1.4,1.0,.5,.3,COL.pink,.4);ZB(B,5.0,-1.4,'TV',{sz:13,c:COL.pink});ZA(B,2.3,-1.4,4.4,-1.4,COL.red,2,{d:[4,3]});
   ZB(B,3.4,-.85,'INFRARED',{sz:15,c:COL.red});ZT(B,3.4,-2.0,'short range,',{sz:13});ZT(B,3.4,-2.4,'line of sight',{sz:13});
   ZP(B,0,-3.1,12.0,COL.teal,'THROUGH THE AIR',['no physical path,','so encryption is a must']);
   B.dyn((t,b)=>{const u=(t%2)/2;[.5,.9,1.3].forEach((r,k)=>arc(b,[-4.6,1.5,0],Math.max(.12,(u*.9+k*.3)%1.3),-PI*.38,PI*.38,{c:COL.red,w:2.6}));ZD(b,lerp(1.9,5.1,u),1.3,COL.red,.14,.4);ZD(b,lerp(-3.4,-4.6,u),lerp(-.85,-1.9,u),COL.red,.12);ZD(b,lerp(2.3,4.4,(t*.7)%1),-1.4,COL.red,.12)});
  }},
 {conv:true,tp:2,t:'Transmission: serial vs parallel; simplex, duplex modes',
  d:'Data transmission is sender → signal → medium → receiver, with bandwidth (bps) and latency as its two budgets. Serial sends bit by bit down one wire, so it suits long distances; parallel sends many bits at once over many wires, but only over short runs. Direction of flow: simplex (one way only), half-duplex (both ways, one at a time) and full-duplex (both ways at once). Compare media in four columns: bandwidth, distance, cost, interference.',
  draw(B,i){
   ZB(B,0,2.15,'DATA TRANSMISSION',{sz:16,c:COL.teal});
   ['sender','signal','medium','receiver'].forEach((s,k)=>{const x=-4.5+k*3.0;ZQ(B,x,1.6,2.4,s,COL.teal);if(k<3)ZA(B,x+1.2,1.6,x+1.8,1.6,COL.ink,2)});
   ZL(B,[[-5.6,.8],[-.6,.8]],COL.blue,2.4);B.T([-.2,.9,0],'SERIAL',{a:'left',sz:14,b:1,c:COL.blue});ZT(B,-.2,.55,'bit by bit,',{sz:13});ZT(B,-.2,.2,'long distance',{sz:13});
   [.1,-.25,-.6,-.95].forEach(y=>ZL(B,[[-5.6,y],[-.6,y]],COL.teal,2));B.T([-.2,-.1,0],'PARALLEL',{a:'left',sz:14,b:1,c:COL.teal});ZT(B,-.2,-.45,'many wires,',{sz:13});ZT(B,-.2,-.8,'short runs',{sz:13});
   const G=[['SIMPLEX',['one direction only'],-4.0,COL.blue,0],['HALF-DUPLEX',['both ways, one at a time'],0,COL.teal,1],['FULL-DUPLEX',['both ways at once'],4.0,COL.green,2]];
   G.forEach((g)=>{ZD(B,g[2]-1.3,-1.5,COL.ink,.13);ZD(B,g[2]+1.3,-1.5,COL.ink,.13);ZA(B,g[2]-1.15,-1.5,g[2]+1.15,-1.5,COL.ink,2);if(g[4]>0)ZA(B,g[2]+1.15,-1.72,g[2]-1.15,-1.72,g[4]===1?COL.gray:COL.green,2,g[4]===1?{d:[4,3]}:undefined);ZP(B,g[2],-2.1,3.8,g[3],g[0],g[1])});
   ZP(B,0,-3.5,11.6,COL.gold,'COMPARE MEDIA: 4 COLUMNS',['bandwidth, distance,','cost, interference']);
   B.dyn((t,b)=>{for(let k=0;k<3;k++)ZD(b,-5.6+((t*.45+k*.33)%1)*5.0,.8,COL.red,.12);for(let k=0;k<4;k++)ZD(b,-5.6+((t*.3)%1)*5.0,.1-k*.35,COL.red,.12);const u=(t%2)/2;ZD(b,lerp(-5.15,-2.85,u),-1.5,COL.red,.14);ZD(b,lerp(1.15,-1.15,u),-1.72,COL.red,.14);ZD(b,lerp(5.15,2.85,u),-1.72,COL.red,.14);ZD(b,lerp(2.85,5.15,u),-1.5,COL.red,.14)});
  }},
 {conv:true,tp:3,t:'LAN, MAN, WAN: scale first, then shape',
  d:'Scale first, shape second. A LAN serves one room or building owned by one organisation — Ethernet plus Wi-Fi, e.g. an office lab. A MAN spans a city, linking campuses or offices over fibre rings — e.g. a metro cable network. A WAN spans a country or the world over leased lines and the internet backbone — the internet itself. Each frame is one scale: inside every WAN sit MANs, and inside them LANs. The shape (topology) comes next.',
  draw(B,i){
   ZX(B,-2.4,-.2,7.2,4.4,.25,COL.pink,.12);ZX(B,-2.4,-.2,4.8,3.0,.4,COL.teal,.14);ZX(B,-2.4,-.2,2.4,1.6,.55,COL.green,.25);
   ZB(B,-5.2,1.55,'WAN',{sz:14,c:COL.pink});ZB(B,-4.2,.95,'MAN',{sz:14,c:COL.teal});ZB(B,-2.4,-.2,'LAN',{sz:15,c:COL.green});
   const C=[['LAN',['room/building, one org,','Ethernet + Wi-Fi','e.g. office lab'],COL.green,2.0],['MAN',['city scale: campuses,','offices, fibre rings,','e.g. metro cable network'],COL.teal,-.1],['WAN',['country / world:','leased lines, backbone;','e.g. the internet itself'],COL.pink,-2.2]];
   C.forEach((c)=>ZP(B,3.9,c[3],4.6,c[2],c[0],c[1]));
   ZT(B,-2.4,-2.75,'scale grows →',{sz:13,c:COL.gray});
   ['LAN','MAN','WAN'].forEach((s,k)=>{const x=-4.6+k*2.2;ZQ(B,x,-3.3,1.8,s,COL.teal);if(k<2)ZA(B,x+.9,-3.3,x+1.3,-3.3,COL.ink,2)});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3;ZRing(b,-2.4,-.2,[2.6,5.0,7.4][k],[1.8,3.2,4.6][k],COL.red);ZRing(b,-4.6+k*2.2,-3.3,2.0,.8,COL.red)});
  }},
 {conv:true,tp:4,t:'Four topologies in 3D: bus, ring, star, mesh',
  d:'Shape second; each topology has one weakness. Bus strings every node on one backbone with terminators at the ends — cheap, but one cable fault kills the segment. Ring: every node has exactly two neighbours and a token passes data one way — orderly, but a break breaks the ring. Star wires every node to a central switch — easy to manage, but the switch is a single point of failure. Mesh links each node to many others: most reliable, most cabling, n(n−1)/2 links.',
  draw(B,i){
   ZB(B,-3.2,1.95,'BUS',{sz:15,c:COL.blue});ZL(B,[[-5.2,.95,.5],[-1.2,.95,.5]],COL.blue,3.5);
   [-4.4,-3.2,-2.0].forEach(x=>ZD(B,x,.95,COL.teal,.2,.5));ZX(B,-5.3,.95,.2,.3,.3,COL.gray,.5);ZX(B,-1.1,.95,.2,.3,.3,COL.gray,.5);
   ZT(B,-3.2,.5,'single backbone,',{sz:13});ZT(B,-3.2,.15,'terminators at ends',{sz:13});ZT(B,-3.2,-.2,'one fault kills all',{sz:13,c:COL.red});
   ZB(B,3.2,2.1,'RING',{sz:15,c:COL.green});B.C([3.2,1.0,0],.75,{n:'z',c:COL.green,w:2.6});ringPts(4,.75,[3.2,1.0,0]).forEach(p=>ZD(B,p[0],p[1],COL.teal,.2,.3));
   ZT(B,3.2,-.1,'each node has exactly',{sz:13});ZT(B,3.2,-.45,'2 neighbours; token',{sz:13});ZT(B,3.2,-.8,'passes one way round',{sz:13});ZT(B,3.2,-1.15,'a break breaks the loop',{sz:13,c:COL.red});
   ZB(B,-3.2,-1.5,'STAR',{sz:15,c:COL.gold});ZX(B,-3.2,-2.65,.6,.6,.5,COL.red,.4);
   [[-4.4,-2.15],[-2.0,-2.15],[-4.4,-3.15],[-2.0,-3.15]].forEach(p=>{ZL(B,[[-3.2,-2.65],[p[0],p[1]]],COL.gold,1.8);ZD(B,p[0],p[1],COL.teal,.2,.3)});
   ZT(B,-3.2,-3.65,'all nodes wired to a',{sz:13});ZT(B,-3.2,-4.0,'central switch',{sz:13});ZT(B,-3.2,-4.35,'switch dies = net dies',{sz:13,c:COL.red});ZT(B,-3.2,-4.7,'easy to manage',{sz:13});
   ZB(B,3.2,-1.5,'MESH',{sz:15,c:COL.pink});const mp=[[2.0,-2.15],[4.4,-2.15],[2.0,-3.15],[4.4,-3.15]];
   for(let a=0;a<4;a++)for(let c=a+1;c<4;c++)ZL(B,[mp[a],mp[c]],COL.pink,1.6);mp.forEach(p=>ZD(B,p[0],p[1],COL.teal,.2,.3));
   ZT(B,3.2,-3.65,'every node linked to',{sz:13});ZT(B,3.2,-4.0,'many others',{sz:13});ZT(B,3.2,-4.35,'reliable, most cabling',{sz:13,c:COL.red});ZT(B,3.2,-4.7,'n(n−1)/2 links (full)',{sz:13});
   B.dyn((t,b)=>{const a=t*1.2;ZD(b,3.2+.75*cos(a),1.0+.75*sin(a),COL.red,.14,.4);ZD(b,-3.2+2*sin(t*1.5),.95,COL.red,.14,.6);const k=Math.floor(t/.8)%4,u=(t%.8)/.8,p=[[-4.4,-2.15],[-2.0,-2.15],[-4.4,-3.15],[-2.0,-3.15]][k];ZD(b,lerp(-3.2,p[0],u),lerp(-2.65,p[1],u),COL.red,.14);const L=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]][Math.floor(t/.6)%6],v=(t%.6)/.6;ZD(b,lerp(mp[L[0]][0],mp[L[1]][0],v),lerp(mp[L[0]][1],mp[L[1]][1],v),COL.red,.14)});
  }},
 {conv:true,tp:5,t:'Topology one-liners, and what a protocol is',
  d:'Topology one-liners to memorise: bus is cheap but fragile, ring is orderly because a token controls turns (a break breaks the loop), star is central and easy — today’s default, though the switch is a single point of failure — and mesh is redundant but expensive, with n(n−1)/2 links for a full mesh. A communication protocol is the agreed rule set for the exchange: who transmits when, the packet format and error handling. TCP/IP is the internet’s protocol family.',
  draw(B,i){
   const L=[['BUS',['cheap but fragile:','one fault kills all'],-3.2,2.2,COL.blue],['RING',['orderly token passing,','a break breaks the loop'],3.0,2.2,COL.green],['STAR',['central switch; easy —','today’s default'],-3.2,-.1,COL.gold],['MESH',['redundant but expensive,','n(n−1)/2 links'],3.0,-.1,COL.pink]];
   L.forEach((l)=>ZP(B,l[2],l[3],5.6,l[4],l[0],l[1]));
   ZB(B,0,-2.55,'PROTOCOL = AGREED RULES',{sz:14,c:COL.teal});
   ZX(B,-4.6,-3.5,1.6,1.0,.8,COL.blue,.3);ZB(B,-4.6,-3.5,'SENDER',{sz:13,c:COL.blue});
   ZX(B,0,-3.5,3.2,1.5,.6,COL.teal,.25);ZB(B,0,-3.1,'PROTOCOL',{sz:14,c:COL.teal});ZT(B,0,-3.55,'who talks when',{sz:13});ZT(B,0,-3.95,'packet format',{sz:13});
   ZX(B,4.6,-3.5,1.6,1.0,.8,COL.red,.25);ZB(B,4.6,-3.5,'RECEIVER',{sz:13,c:COL.red});
   ZB(B,0,-4.55,'TCP/IP = the internet’s',{sz:13,c:COL.red});ZB(B,0,-4.95,'protocol family',{sz:13,c:COL.red});
   B.dyn((t,b)=>{const u=(t%4)/4,x=u<.5?lerp(-3.8,3.8,u*2):lerp(3.8,-3.8,(u-.5)*2);b.X([x,-3.5,.6],[.45,.35,.35],{f:COL.gold,a:.6});ZRing(b,0,-3.5,3.4,1.7,COL.red)});
  }},
 {conv:true,tp:6,t:'Five network devices: what each box does to your packet',
  d:'Follow one packet outward to see each box’s job. The modem modulates digital bits onto the telephone or cable carrier and back — your home’s door to the ISP. A hub is a dumb repeater that shouts every bit to every port: one collision domain, obsolete. A switch learns which MAC address lives on which port and forwards only there. The router reads IP addresses and routes between networks — your default gateway. A gateway translates between different protocols.',
  draw(B,i){
   const D=[['MODEM',['modulates digital ↔','analog over a carrier'],['your home’s door','to the ISP'],COL.blue],['HUB',['dumb repeater: repeats','to EVERY port'],['one collision domain,','obsolete'],COL.red],['SWITCH',['learns MAC addresses,','sends to the right port'],['each port = own','collision domain'],COL.green],['ROUTER',['routes packets between','networks by IP'],['joins LAN ↔ internet;','default gateway'],COL.teal],['GATEWAY',['translates between','different protocols'],['mail bridge,','IoT ↔ cloud translator'],COL.pink]];
   D.forEach((d,k)=>{const x=-4.8+k*2.4;ZX(B,x,.5,2.3,2.7,.8,d[3],.2);B.C([x-.8,1.55,.46],.28,{n:'z',f:COL.ink,a:.8});B.T([x-.8,1.55,0],''+(k+1),{sz:14,b:1,c:COL.paper});ZB(B,x+.15,1.55,d[0],{sz:13,c:d[3]});d[1].forEach((l,j)=>ZT(B,x,1.1-j*.42,l,{sz:13}));d[2].forEach((l,j)=>ZT(B,x,.1-j*.4,l,{sz:13,c:COL.gray}))});
   B.T([-6.0,-1.9,0],'packet hop:',{a:'left',sz:14,b:1,c:COL.red});
   ['modem','switch','router','gateway'].forEach((s,k)=>{const x=-3.6+k*2.4;ZQ(B,x,-1.9,2.0,s,COL.teal);if(k<3)ZA(B,x+1.0,-1.9,x+1.4,-1.9,COL.ink,2)});
   ZT(B,-1.2,-2.45,'inside the LAN',{sz:13,c:COL.gray});ZT(B,1.2,-2.45,'across networks',{sz:13,c:COL.gray});ZT(B,3.6,-2.45,'across worlds',{sz:13,c:COL.gray});
   ZP(B,-3.0,-2.7,5.6,COL.blue,'REPEATERS & BRIDGES',['repeaters extend range;','bridges join two LAN','segments']);
   ZP(B,3.0,-2.7,5.6,COL.gold,'MEMORY HOOK',['hub shouts,','switch whispers to one,','router reads addresses,','gateway translates']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5,x=-4.8+k*2.4;ZRing(b,x,.5,2.5,2.9,COL.red);ZD(b,x+1.0,2.05,COL.red,.16);if(k>0)ZRing(b,-3.6+(k-1)*2.4,-1.9,2.2,.8,COL.red)});
  }},
 {conv:true,tp:6,t:'Hub vs switch vs router: layers 1, 2 and 3',
  d:'A hub is a layer-1 repeater: it floods every bit to every port, so all ports share one collision domain and collisions pile up. A switch is layer 2: it learns which MAC address lives on which port and forwards each frame only there, so every port is its own collision domain — swapping a hub for a switch instantly cuts collisions. A router is layer 3: it reads IP addresses, picks the best path, joins networks. Repeaters extend range; bridges join two LAN segments.',
  draw(B,i){
   const scene=(cx,name,col,sub)=>{ZB(B,cx,2.25,name,{sz:15,c:col});ZX(B,cx,1.0,.9,.5,.5,col,.4);[[-1.9,.9],[1.9,.9],[-1.9,-.9],[1.9,-.9]].forEach(p=>{ZL(B,[[cx,1.0],[cx+p[0],1.0+p[1]]],COL.gray,1.6);ZX(B,cx+p[0],1.0+p[1],.7,.45,.3,COL.teal,.3)});ZT(B,cx,-.45,sub,{sz:13,c:col})};
   scene(-3.2,'HUB',COL.red,'broadcasts to EVERY port');scene(3.2,'SWITCH',COL.green,'forwards to one port');
   ZP(B,-4.0,-1.2,3.8,COL.red,'HUB: LAYER 1',['floods every bit,','collisions pile up','one collision domain']);
   ZP(B,0,-1.2,3.8,COL.green,'SWITCH: LAYER 2',['MAC address table,','one conversation','per port: own domain']);
   ZP(B,4.0,-1.2,3.8,COL.blue,'ROUTER: LAYER 3',['reads IP addresses,','chooses the best path','and joins networks']);
   ZP(B,-3.0,-3.5,5.6,COL.red,'WHY COLLISIONS PILE UP',['hub: frames to all ports','→ senders collide']);
   ZP(B,3.0,-3.5,5.6,COL.green,'WHY A SWITCH ENDS THEM',['frames go to one port,','so talks do not clash']);
   B.dyn((t,b)=>{const u=(t%1.5)/1.5,k=Math.floor(t/1.5)%4;[[-1.9,.9],[1.9,.9],[-1.9,-.9],[1.9,-.9]].forEach((p,j)=>{ZD(b,-3.2+p[0]*u,1.0+p[1]*u,COL.red,.14);if(j===k)ZD(b,3.2+p[0]*u,1.0+p[1]*u,COL.green,.16)})});
  }},
 {conv:true,tp:7,t:'Wireless: Wi-Fi, Bluetooth, 4G/5G — and WPA2/WPA3',
  d:'Wireless networking replaces the wire with radio. Wi-Fi (the 802.11 family: a, b, g, n, ac, ax) uses an access point instead of a cable. Bluetooth covers a personal area of about 10 metres at low power. Cellular 4G and 5G provide wide-area mobile broadband. Because the air is a shared medium that anyone can hear, WPA2 or WPA3 encryption is mandatory on every Wi-Fi network. The rings in the picture are the three ranges: Bluetooth inside Wi-Fi inside cellular.',
  draw(B,i){
   B.Y([-2.4,-1.8,0],.22,2.6,{f:COL.teal});ZB(B,-2.4,1.25,'ACCESS POINT',{sz:14,c:COL.teal});
   [.6,1.3,2.1].forEach((r,k)=>B.C([-2.4,-1.8,0],r,{n:'y',c:[COL.pink,COL.green,COL.blue][k],w:2}));
   ZL(B,[[-5.1,-1.0],[-4.5,-1.8]],COL.blue,1.4);ZL(B,[[-5.1,-1.5],[-3.7,-1.8]],COL.green,1.4);ZL(B,[[-5.1,-2.0],[-3.0,-1.8]],COL.pink,1.4);
   ZB(B,-5.6,-1.0,'4G/5G',{sz:13,c:COL.blue});ZB(B,-5.6,-1.5,'Wi-Fi',{sz:13,c:COL.green});ZB(B,-5.6,-2.0,'Bluetooth',{sz:13,c:COL.pink});ZT(B,-5.6,-2.4,'10 m',{sz:13,c:COL.pink});
   ZT(B,-2.4,-4.3,'air is a shared medium:',{sz:13,c:COL.gray});ZT(B,-2.4,-4.7,'encryption is mandatory',{sz:13,c:COL.gray});
   ZP(B,3.4,2.1,5.4,COL.green,'WI-FI: 802.11',['a/b/g/n/ac/ax standards','access point, not a wire']);
   ZP(B,3.4,.45,5.4,COL.pink,'BLUETOOTH',['personal area, 10 m,','low power']);
   ZP(B,3.4,-1.2,5.4,COL.blue,'CELLULAR 4G/5G',['wide-area mobile','broadband']);
   ZP(B,3.4,-2.85,5.4,COL.red,'SECURITY',['WPA2/WPA3 encryption','is mandatory']);
   B.dyn((t,b)=>{for(let k=0;k<3;k++){const r=.15+((t*.7+k*.7)%2.1);b.C([-2.4,-1.8,0],r,{n:'y',c:COL.red,w:2.4})}ZD(b,-2.4+.6*cos(t*1.5),-1.8,.6*sin(t*1.5),COL.red,.13);ZD(b,-2.4+1.3*cos(t*.9+1),-1.8,1.3*sin(t*.9+1),COL.red,.13)});
  }},
 {conv:true,tp:8,t:'IP address: IPv4 is 32 bits in four octets, IPv6 is 128',
  d:'An IP address identifies a host on a network. IPv4 writes 32 bits as four numbers from 0 to 255 — here 192.168.1.10 — one byte per number, as the bit rows show. IPv6 has 128 bits written as colon-separated hex groups, because IPv4 ran out of addresses. Public addresses are globally unique and routable on the internet; private ranges such as 192.168.x.x are reused inside LANs behind NAT. Exam: state the size of each version and the public-versus-private distinction.',
  draw(B,i){
   ZB(B,-1.6,2.1,'IPv4: 32 bits = 4 octets',{sz:16,c:COL.blue});
   const O=[['192','11000000'],['168','10101000'],['1','00000001'],['10','00001010']];
   O.forEach((o,k)=>{const x=-3.6+k*2.0;ZX(B,x,1.2,1.6,1.0,.6,COL.blue,.3);ZB(B,x,1.2,o[0],{sz:20});ZC(B,x,.35,1.6,.5,COL.gold,.25);ZB(B,x,.35,o[1],{sz:13});if(k<3)ZB(B,x+1.0,1.2,'.',{sz:22})});
   ZT(B,-.6,-.2,'32 bits, one byte each',{sz:13,c:COL.gray});
   ZP(B,4.8,2.0,2.8,COL.pink,'IPv6',['128 bits,','hex colon groups']);ZT(B,4.8,-.1,'e.g. 2001:db8::1',{sz:13,c:COL.gray});
   ZP(B,-3.0,-.8,6.0,COL.gold,'PUBLIC ADDRESS',['globally unique,','routable worldwide']);
   ZP(B,3.0,-.8,6.0,COL.teal,'PRIVATE ADDRESS',['LAN only (192.168.x.x)','reused behind NAT']);
   ZB(B,-1.5,-3.5,'192.168.1.10 = private',{sz:15,c:COL.red});ZT(B,-1.5,-3.95,'because IPv4 ran out',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,x=-3.6+k*2.0;ZRing(b,x,1.2,1.8,1.2,COL.red);ZRing(b,x,.35,1.8,.7,COL.red);ZD(b,x,1.95,COL.red,.15)});
  }},
 {conv:true,tp:9,t:'Six protocols: TCP, UDP, HTTP/HTTPS, FTP, DNS, URL',
  d:'TCP is reliable, ordered and connection-based — web, email, file transfer. UDP is fast, connectionless, with no guarantees — video calls, games, DNS queries. HTTP moves web pages and HTTPS adds TLS encryption. FTP moves files between client and server. DNS translates names into IP addresses — the phonebook. A URL is the address of a resource: protocol + domain + path. Mnemonic: TCP trusts, UDP rushes, HTTP speaks web, FTP moves files, DNS names, URL addresses.',
  draw(B,i){
   const P=[['TCP',['reliable, ordered,','connection-based:','web, email, files'],-4.0,2.0,COL.blue],['UDP',['fast, no guarantees,','connectionless: video','calls, games, DNS'],0,2.0,COL.teal],['HTTP/HTTPS',['web page request and','response; HTTPS adds','TLS encryption'],4.0,2.0,COL.green],['FTP',['file upload/download','between client and','server'],-4.0,-.3,COL.gold],['DNS',['translates names into','IP addresses — the','phonebook (google.com)'],0,-.3,COL.pink],['URL',['address of a resource:','protocol + domain','+ path'],4.0,-.3,COL.blue]];
   P.forEach((p)=>ZP(B,p[2],p[3],3.8,p[4],p[0],p[1]));
   ZP(B,0,-2.7,12.0,COL.red,'FETCHING ONE WEB PAGE',['DNS + TCP + HTTP fetch','this page together']);
   ZT(B,0,-4.7,'TCP trusts · UDP rushes',{sz:13,c:COL.gray});ZT(B,0,-5.1,'HTTP = web · FTP = files',{sz:13,c:COL.gray});ZT(B,0,-5.5,'DNS names, URL addresses',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%6;ZRing(b,P[k][2],P[k][3]-.98,4.0,2.16,COL.red);ZD(b,P[k][2]+1.6,P[k][3]-.15,COL.red,.15)});
  }},
 {conv:true,tp:10,t:'You type a URL: DNS → TCP handshake → HTTP GET → response',
  d:'You type www.example.com; the browser needs the server’s IP, so a DNS lookup returns 93.184.216.34. TCP performs its three-way handshake and the browser sends an HTTP GET; the server responds and HTML, CSS and images stream back and render. Underneath is the client-server model: the server waits, clients ask — many clients, one service. DNS mostly rides on UDP for speed, with TCP as fallback; HTTPS is HTTP wrapped in TLS, the padlock in the browser.',
  draw(B,i){
   const S=[['YOU TYPE',['www.example.com','browser needs','the server’s IP'],COL.blue],['DNS LOOKUP',['resolver returns','93.184.216.34'],COL.teal],['TCP HANDSHAKE',['+ HTTP GET:','connection opens,','page requested'],COL.gold],['SERVER RESPONDS',['HTML, CSS, images','stream back and render'],COL.green]];
   S.forEach((s,k)=>{const x=-4.65+k*3.1;ZX(B,x,.6,2.9,2.6,.8,s[2],.2);B.C([x-1.1,1.55,.46],.3,{n:'z',f:COL.ink,a:.8});B.T([x-1.1,1.55,0],''+(k+1),{sz:15,b:1,c:COL.paper});ZB(B,x+.25,1.55,s[0],{sz:14,c:s[2]});s[1].forEach((l,j)=>ZT(B,x,1.05-j*.45,l,{sz:13}));if(k<3)ZA(B,x+1.45,.6,x+1.65,.6,COL.ink,2)});
   ZB(B,0,-1.4,'CLIENT-SERVER MODEL',{sz:15,c:COL.pink});
   [-1.9,-2.5,-3.1].forEach(y=>{ZX(B,-4.6,y,.9,.5,.4,COL.blue,.35);ZB(B,-4.6,y,'C',{sz:14,c:COL.blue})});
   ZX(B,3.8,-2.5,2.2,1.6,.8,COL.red,.25);ZB(B,3.8,-2.2,'SERVER',{sz:15,c:COL.red});ZT(B,3.8,-2.75,'waits',{sz:13});
   ZA(B,-4.1,-2.3,2.6,-2.3,COL.blue,2.6);ZT(B,-.7,-1.95,'request →',{sz:13,c:COL.blue});
   ZA(B,2.6,-2.8,-4.1,-2.8,COL.green,2.6);ZT(B,-.7,-3.15,'← response',{sz:13,c:COL.green});
   ZT(B,3.8,-3.6,'many clients, 1 service',{sz:13,c:COL.gray});
   ZP(B,-3.0,-4.0,5.6,COL.teal,'DNS RIDES ON UDP',['one query per datagram,','TCP for big replies']);
   ZP(B,3.0,-4.0,5.6,COL.red,'HTTPS = HTTP + TLS',['the browser padlock']);
   B.dyn((t,b)=>{const u=(t%4)/4;ZD(b,u<.5?lerp(-4.1,2.6,u*2):2.6,-2.3,COL.blue,.18,.4);ZD(b,u<.5?2.6:lerp(2.6,-4.1,(u-.5)*2),-2.8,COL.green,.18,.4);const k=Math.floor(t/1.2)%4,x=-4.65+k*3.1;ZRing(b,x,.6,3.1,2.8,COL.red);ZD(b,x+1.2,2.1,COL.red,.15)});
  }}
 );
 (PACK['cfet:4']=PACK['cfet:4']||[]).push(
 {conv:true,tp:0,t:'IoT architecture: four-layer pyramid, data up, commands down',
  d:'IoT equips everyday objects with sensors, software and connectivity so that they collect and exchange data without human help. The four-layer architecture is a pyramid: perception (sensors and actuators: temperature, motion, cameras, valves), network (Wi-Fi, 4G/5G, LoRa, Bluetooth), data/cloud (stores, analyses, machine learning) and application (dashboards, apps, alerts). Sensed data flows up; decisions flow back down as actuator commands.',
  draw(B,i){
   const Ly=[['APPLICATION LAYER','dashboards, mobile apps,','alerts — what users see',2.8,.8,.45,COL.pink],['DATA / CLOUD LAYER','stores, analyses,','machine learning on it',4.0,1.2,-.5,COL.gold],['NETWORK LAYER','Wi-Fi, 4G/5G, LoRa,','Bluetooth: carries it up',5.2,1.6,-1.45,COL.teal],['PERCEPTION LAYER','sensors + actuators:','temperature, motion,',6.4,2.0,-2.4,COL.blue]];
   Ly.forEach((l)=>{ZX(B,-2.6,l[5],l[3],.85,l[4],l[6],.25);ZF(B,-2.6,l[5],l[4]/2+.06,l[0],{sz:13,b:1,c:l[6]})});
   Ly.forEach((l)=>{ZT(B,2.6,l[5]+.2,l[1],{sz:13});ZT(B,2.6,l[5]-.2,l[2],{sz:13})});ZT(B,2.6,-3.0,'cameras, valves',{sz:13});
   ZA(B,4.9,-3.0,4.9,1.2,COL.green,2.6);ZB(B,4.9,1.55,'data ↑',{sz:13,c:COL.green});
   ZA(B,5.6,1.2,5.6,-3.0,COL.gold,2.6);ZB(B,5.6,-3.4,'commands ↓',{sz:13,c:COL.gold});
   ZT(B,0,-3.8,'sensed data flows UP;',{sz:13,c:COL.gray});ZT(B,0,-4.2,'decisions flow back DOWN',{sz:13,c:COL.gray});ZT(B,0,-4.6,'as actuator commands',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%4)/4,y=lerp(-3.0,1.2,u),k=Math.max(0,Math.min(3,Math.floor((y+2.9)/.95)));ZD(b,4.9,y,COL.green,.17,.3);ZD(b,5.6,lerp(1.2,-3.0,u),COL.gold,.17,.3);ZRing(b,-2.6,[.45,-.5,-1.45,-2.4][k],[3.0,4.2,5.4,6.6][k],1.05,COL.red)});
  }},
 {conv:true,tp:0,t:'IoT applications and the five-arrow chain to quote',
  d:'Define IoT by the loop it closes: sense, send, store, analyse, act — each arrow is one layer of the architecture. Applications: smart homes (lights, locks and a thermostat from an app), smart cities (traffic signals, smart parking, air quality), healthcare (wearables, remote patient monitoring) and Industry 4.0 (machine health, predictive maintenance). Exam line: IoT is not one device but an architecture — quote the chain and one application per layer.',
  draw(B,i){
   ZB(B,0,2.15,'THE CHAIN TO QUOTE',{sz:16,c:COL.teal});
   ['sense','send','store','analyse','act'].forEach((s,k)=>{const x=-4.8+k*2.4;ZQ(B,x,1.5,2.0,s,COL.teal);if(k<4)ZA(B,x+1.0,1.5,x+1.4,1.5,COL.ink,2)});
   ['perception','network','cloud','cloud','application'].forEach((s,k)=>ZT(B,-4.8+k*2.4,.95,s,{sz:13,c:COL.gray}));
   ZP(B,0,.4,12.0,COL.gold,'WHAT IoT IS',['objects with sensors,','software, connectivity']);
   const A=[['SMART HOME',['lights, locks,','thermostat from an app']],['SMART CITY',['traffic signals, smart','parking, air quality']],['HEALTHCARE',['wearables, remote','patient monitoring']],['INDUSTRY 4.0',['machine health,','predictive maintenance']]];
   A.forEach((a,k)=>ZP(B,-4.65+k*3.1,-1.8,2.9,COL.blue,a[0],a[1]));
   ZT(B,0,-3.85,'quote the chain + one',{sz:13,c:COL.gray});ZT(B,0,-4.25,'application each',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.0)%5,x=-4.8+k*2.4;ZRing(b,x,1.5,2.2,.8,COL.red);ZD(b,x,2.05,COL.red,.15)});
  }},
 {conv:true,tp:1,t:'CIA triad: three pillars and their countermeasures',
  d:'Security goals form the CIA triad. Confidentiality: only authorised eyes see the data — encryption and access control. Integrity: data is not altered without detection — hashes and digital signatures. Availability: systems respond when needed — backups, redundancy, DDoS shields. Keep it secret, keep it correct, keep it available; every threat attacks one of the three, so name the component it breaks and the countermeasure that restores it.',
  draw(B,i){
   const P=[['CONFIDENTIALITY',-3.6,COL.blue,'ONLY AUTHORISED EYES',['encryption,','access control']],['INTEGRITY',0,COL.green,'NOT ALTERED UNDETECTED',['hashes,','digital signatures']],['AVAILABILITY',3.6,COL.red,'RESPONDS WHEN NEEDED',['backups, redundancy,','DDoS shields']]];
   ZX(B,0,-1.25,11.0,.5,1.0,COL.gray,.2);ZX(B,0,1.0,11.0,.5,2.0,COL.gold,.25);
   P.forEach((p)=>{B.Y([p[1],-1.0,0],.55,1.75,{f:p[2]});ZB(B,p[1],1.55,p[0],{sz:14,c:p[2]});});
   ZT(B,0,1.0,'YOUR DATA AND SERVICES',{sz:13,b:1,c:COL.gold});
   ZT(B,0,-1.9,'countermeasures ↓',{sz:13,c:COL.gray});P.forEach((p)=>ZP(B,p[1],-2.15,3.6,p[2],p[3],p[4]));
   ZP(B,-3.0,-3.9,5.6,COL.teal,'CIA IN ONE BREATH',['keep it secret (C),','keep it correct (I),','keep it available (A)']);
   ZP(B,3.0,-3.9,5.6,COL.red,'EVERY THREAT HITS ONE',['which of C, I, A breaks']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,u=(t%1.5)/1.5,x=P[k][1];ZD(b,lerp(6.3,x,Math.min(1,u*1.5)),-.1,COL.red,.18,.8);ZRing(b,x,-1.25,1.5,.7,COL.red);if(u>.6)ZRing(b,x,-2.91,3.8,1.72,COL.green);b.X([lerp(-4.5,4.5,.5+.5*sin(t*.8)),1.4,.6],[.5,.35,.35],{f:COL.gold,a:.6})});
  }},
 {conv:true,tp:2,t:'Five threats and their countermeasures',
  d:'Run the threat list with the mechanism. Malware (virus, worm, trojan, ransomware) rides infected downloads: antivirus, updates, no unknown downloads. Phishing fakes mails and sites to steal credentials: verify the sender, 2FA, never share OTPs. Man-in-the-middle reads traffic in transit: HTTPS/TLS, VPN. SQL injection smuggles commands through inputs: parameterised queries, input validation. DDoS floods a service until it collapses: rate limiting, CDNs, scrubbing.',
  draw(B,i){
   [['THREAT',-4.9],['HOW IT WORKS',-.7],['COUNTERMEASURE',4.0]].forEach((h)=>ZB(B,h[1],1.95,h[0],{sz:13,c:COL.gray}));
   const R=[['MALWARE',['virus, worm, trojan,','ransomware'],['antivirus, updates,','no unknown downloads']],['PHISHING',['fake mails/sites','harvesting credentials'],['verify sender, 2FA,','never share OTPs']],['MAN-IN-MIDDLE',['attacker reads','traffic in transit'],['HTTPS/TLS encryption,','VPN']],['SQL INJECTION',['malicious input rewrites','database queries'],['parameterised queries,','input validation']],['DDOS',['flooding a service','until it collapses'],['rate limiting, CDNs,','traffic scrubbing']]];
   R.forEach((r,k)=>{const y=1.3-k*1.0;ZC(B,0,y,12.0,.9,k%2?COL.red:COL.blue,.08);ZC(B,-4.9,y,2.6,.9,COL.red,.2);ZC(B,4.0,y,4.6,.9,COL.green,.2);ZB(B,-4.9,y,r[0],{sz:13,c:COL.red});r[1].forEach((s,j)=>ZT(B,-.7,y+.2-j*.4,s,{sz:13}));r[2].forEach((s,j)=>ZT(B,4.0,y+.2-j*.4,s,{sz:13,c:COL.green}))});
   ZP(B,-3.0,-3.6,5.6,COL.blue,'2FA = TWO OF THREE',['know: a password,', 'have: a phone; are:', 'a biometric']);
   ZP(B,3.0,-3.6,5.6,COL.pink,'THE WEAKEST LINK',['is always the human']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%5,u=(t%1.4)/1.4,y=1.3-k*1.0;ZD(b,lerp(-4.9,4.0,Math.min(1,u*1.3)),y,COL.red,.16,.3);ZRing(b,-4.9,y,2.8,1.0,COL.red);if(u>.6)ZRing(b,4.0,y,4.8,1.0,COL.green)});
  }},
 {conv:true,tp:3,t:'AI agent: sense → think → act → learn, and loop again',
  d:'An AI agent perceives its environment, decides and acts: the sense-think-act loop. SENSE: cameras, microphones, text input. THINK: the model decides the action. ACT: reply, move, click. LEARN: the reward or error updates the model, so experience feeds back in and the loop closes. Chatbots, translators and vision systems are all agents. The last line to remember: data quality decides model quality — a model trained on skewed data makes skewed decisions.',
  draw(B,i){
   const S=[['SENSE',['cameras, mic,','text input'],-2.6,1.1,COL.blue],['THINK',['model decides','the action'],2.6,1.1,COL.teal],['ACT',['reply, move, click'],2.6,-1.3,COL.green],['LEARN',['reward/error updates','the model'],-2.6,-1.3,COL.gold]];
   S.forEach((s)=>{ZX(B,s[2],s[3],3.4,1.6,.8,s[4],.25);ZB(B,s[2],s[3]+.5,s[0],{sz:16,c:s[4]});s[1].forEach((l,k)=>ZT(B,s[2],s[3]+.05-k*.45,l,{sz:13}))});
   ZA(B,-.9,1.1,.9,1.1,COL.ink,2.4);ZA(B,2.6,.2,2.6,-.4,COL.ink,2.4);ZA(B,.9,-1.3,-.9,-1.3,COL.ink,2.4);ZA(B,-2.6,-.4,-2.6,.2,COL.ink,2.4);
   ZB(B,0,.35,'the agent loop closes',{sz:14,c:COL.red});ZT(B,0,-.05,'experience feeds back',{sz:13,c:COL.gray});ZT(B,0,-.45,'into the model',{sz:13,c:COL.gray});
   ZP(B,-3.0,-2.7,6.0,COL.teal,'AI AGENT',['perceives, decides, acts','chatbots, translators,','vision systems']);
   ZP(B,3.0,-2.7,6.0,COL.red,'DATA QUALITY',['decides model quality:','bad data, bad model']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,u=(t%1.2)/1.2,a=S[k],c=S[(k+1)%4],x=lerp(a[2],c[2],u),y=lerp(a[3],c[3],u);b.X([x,y,.6],[.45,.35,.35],{f:COL.red,a:.6});ZRing(b,c[2],c[3],3.6,1.8,COL.red)});
  }},
 {conv:true,tp:4,t:'Three ways to learn: supervised, unsupervised, reinforcement',
  d:'Machine learning has three paradigms. Supervised learns from labelled examples, input → known answer — spam filters, image labels. Unsupervised finds structure without labels — customer clustering, anomaly detection. Reinforcement has no dataset: an agent learns by trial from a reward — game AI, robot control. Exam line: supervised needs labels, unsupervised needs none, reinforcement needs only a reward. DL ⊂ ML ⊂ AI: deep learning is the neural subset of ML.',
  draw(B,i){
   const M=[['SUPERVISED',['learns from LABELLED','examples: input → answer'],['spam filter, price','prediction, image labels'],-4.2,COL.blue],['UNSUPERVISED',['finds structure in','UNLABELLED data'],['customer clustering,','anomaly detection'],0,COL.teal],['REINFORCEMENT',['learns by trial, error','and a REWARD signal'],['game AI, robot control,','recommendation'],4.2,COL.red]];
   M.forEach((m)=>{ZX(B,m[3],.6,3.8,2.9,.8,m[4],.2);ZB(B,m[3],1.8,m[0],{sz:14,c:m[4]});m[1].forEach((l,k)=>ZT(B,m[3],1.3-k*.45,l,{sz:13}));m[2].forEach((l,k)=>ZT(B,m[3],.25-k*.45,l,{sz:13,c:COL.gray}))});
   ZX(B,-3.0,-3.1,5.6,3.0,.6,COL.pink,.15);ZX(B,-3.2,-3.3,4.2,2.1,.8,COL.blue,.2);ZX(B,-3.4,-3.5,2.6,1.2,1.0,COL.green,.3);
   ZB(B,-5.0,-1.95,'AI',{sz:14,c:COL.pink});ZB(B,-4.6,-2.6,'ML',{sz:14,c:COL.blue});ZB(B,-3.4,-3.5,'DL',{sz:15,c:COL.green});
   ZP(B,3.0,-1.6,5.6,COL.gold,'AI → ML → DEEP LEARNING',['AI: machines behaving','intelligently','ML: the subset that','LEARNS from data','DL: subset of ML using','deep neural nets']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3;ZRing(b,M[k][3],.6,4.0,3.1,COL.red);ZD(b,M[k][3]+1.6,2.3,COL.red,.15);const u=(t%3)/3,y=lerp(-1.7,-3.5,u);ZD(b,-3.0,y,COL.gold,.15,.7);ZRing(b,-3.0,y<-2.9?-3.5:(y<-2.25?-3.3:-3.1),y<-2.9?2.8:(y<-2.25?4.4:5.8),y<-2.9?1.4:(y<-2.25?2.3:3.2),COL.red)});
  }},
 {conv:true,tp:5,t:'Blockchain: linked blocks, each holding the previous hash',
  d:'A blockchain is a row of blocks in which every block stores the hash of the previous one, so changing any old block breaks every later link. The essentials: a distributed ledger (every node keeps a full copy), a hash is a fixed-length fingerprint (change 1 bit and you get a new hash), decentralised (no single owner; consensus validates), append-only (add blocks, never edit history), used for cryptocurrency, land records and supply chains.',
  draw(B,i){
   ['BLOCK 1','BLOCK 2','BLOCK 3','BLOCK N'].forEach((s,k)=>{const x=-4.5+k*3.0;ZX(B,x,1.0,2.4,2.2,1.0,k%2?COL.green:COL.blue,.25);ZB(B,x,1.6,s,{sz:15,c:k%2?COL.green:COL.blue});ZT(B,x,1.1,k===0?'txs + hash':'txs + prev hash',{sz:13});if(k<3){ZA(B,x+1.2,1.4,x+1.8,1.4,COL.gold,2.6);ZB(B,x+1.5,1.8,'hash',{sz:13,c:COL.red})}});
   ZT(B,0,-.5,'each block holds the',{sz:13,c:COL.gray});ZT(B,0,-.9,'previous hash — change',{sz:13,c:COL.gray});ZT(B,0,-1.3,'an old block and every',{sz:13,c:COL.gray});ZT(B,0,-1.7,'later link breaks',{sz:13,c:COL.red});
   ZP(B,-3.0,-1.9,6.0,COL.blue,'BLOCKCHAIN ESSENTIALS',['distributed ledger: full','copy on every node','hash: 1 bit → a new hash','no owner; consensus','append-only, no edits','uses: cryptocurrency,','land records,','supply chains']);
   ZP(B,3.0,-1.9,5.6,COL.red,'IN ONE LINE',['a shared, append-only','ledger; trust comes from','cryptography, consensus,','not a central authority']);
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,u=(t%1.5)/1.5,x0=-4.5+k*3.0;ZD(b,lerp(x0+1.2,x0+1.8,u),1.4,COL.red,.16,.6);ZRing(b,x0+3.0,1.0,2.6,2.4,COL.red);b.X([lerp(-4.5,4.5,u),2.5,.6],[.4,.3,.3],{f:COL.gold,a:.6})});
  }},
 {conv:true,tp:6,t:'Data science lifecycle: a six-stage pipeline to a decision',
  d:'Data science turns raw data into decisions through a six-stage lifecycle: collect, clean, explore, model, deploy, decide. About 80% of the effort sits in cleaning messy data. Analysis climbs from descriptive (what happened) to predictive (what will happen) to prescriptive (what to do), and the value chain runs data → insight → decision → business value. Raw data is cheap and decisions are expensive; the lifecycle exists to turn one into the other responsibly.',
  draw(B,i){
   ZB(B,0,2.1,'DATA SCIENCE LIFECYCLE',{sz:16,c:COL.pink});
   ZX(B,0,.8,11.4,.35,.5,COL.gray,.25);
   ['collect','clean','explore','model','deploy','decide'].forEach((s,k)=>{const x=-5.0+k*2.0;ZX(B,x,.8,1.6,1.4,.5,k===1?COL.red:COL.teal,.3);ZB(B,x,.8,(k+1)+'. '+s,{sz:13,c:k===1?COL.red:COL.teal})});
   ZB(B,-3.0,-.35,'80% of the effort',{sz:14,c:COL.red});ZT(B,-3.0,-.75,'in cleaning messy data',{sz:13,c:COL.gray});
   [['DESCRIPTIVE',['what happened'],-4.2,COL.blue],['PREDICTIVE',['what will happen'],0,COL.teal],['PRESCRIPTIVE',['what to do'],4.2,COL.green]].forEach((c,k)=>{ZP(B,c[2],-1.4,3.6,c[3],c[0],c[1]);if(k<2)ZA(B,c[2]+1.8,-1.94,c[2]+2.4,-1.94,COL.ink,2)});
   ['data','insight','decision','business value'].forEach((s,k)=>{const x=-4.5+k*3.0;ZQ(B,x,-3.4,2.6,s,COL.pink);if(k<3)ZA(B,x+1.3,-3.4,x+1.7,-3.4,COL.ink,2)});
   ZT(B,-3.5,-4.25,'raw data is cheap,',{sz:13,c:COL.gray});ZT(B,-3.5,-4.65,'decisions are expensive',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%6)/6,x=lerp(-5.0,5.0,u),k=Math.min(5,Math.floor(u*6));ZD(b,x,.8,COL.gold,.18,.6);ZRing(b,-5.0+k*2.0,.8,1.9,1.6,COL.red);ZRing(b,-4.5+Math.min(3,Math.floor(u*4))*3.0,-3.4,2.8,.8,COL.red)});
  }}
 );
}


}

{
/* ---- pack: eic.js ---- */
/* Step pack: EIC (100110) Essence of Indian Constitution, units 0-4. The camera of each unit comes from the base scene. */


// ---- pack-local helpers (all prefixed EC_; nothing else is declared at top level) ----
const EC_tx=(B,x,y,s,o)=>B.T([x,y,0],s,Object.assign({sz:17},o||{}));
const EC_card=(B,x,y,w,h,c,t,sz)=>{B.X([x,y,0],[w,h,.12],{f:c,a:.13});if(t)B.T([x,y+h/2-.42,0],t,{b:1,sz:sz||19,c})};
const EC_pill=(B,x,y,w,s,c,sz)=>{B.X([x,y,0],[w,.66,.2],{f:c,a:.3});B.T([x,y,0],s,{b:1,sz:sz||17})};
const EC_node=(B,x,y,w,h,k,s,c,sz)=>{const o={f:c,a:.28};
 if(k==='dec')B.P([[x,y+h/2,0],[x+w/2,y,0],[x,y-h/2,0],[x-w/2,y,0]],o);
 else if(k==='io')B.P([[x-w/2+.3,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2-.3,y+h/2,0],[x-w/2,y+h/2,0]],o);
 else if(k==='term')B.P(Array.from({length:24},(_,i)=>[x+cos(i/24*2*PI)*w/2,y+sin(i/24*2*PI)*h/2,0]),o);
 else B.X([x,y,0],[w,h,.2],o);
 B.T([x,y,.2],s,{b:1,sz:sz||16})};
const EC_ul=(b,x,y,w,c)=>b.L([[x-w/2,y,0],[x+w/2,y,0]],{c:c||COL.gold,w:4});
// hub-and-spoke layout used by the six amendment steps
const EC_hub=(B,n,yr,cards,note)=>{B.X([-4.4,-.4,0],[2.6,2.6,1.4],{f:COL.red,a:.3,c:COL.red});EC_tx(B,-4.4,-.05,n,{b:1,sz:30,c:COL.red});EC_tx(B,-4.4,-.88,yr,{b:1,sz:20});
 cards.forEach(([t,ls,c],k)=>{const x=k%2?4.2:-.4,y=k<2?1.2:-1.5;B.L([[-3.1,-.4,0],[x-1.9,y,0]],{c:COL.gray,w:1.2,d:[4,4]});EC_card(B,x,y,3.8,2.5,c,t,17);ls.forEach((l,j)=>EC_tx(B,x,y+.35-j*.45,l,{sz:14}))});
 if(note)EC_tx(B,1.9,-3.95,note,{b:1,sz:16,c:COL.red});
 B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,x=k%2?4.2:-.4,y=k<2?1.2:-1.5;EC_ul(b,x,y-1.3,3.4)})};

/* ================= EIC · Unit 1: Constitution and Preamble ================= */
PACK['eic:0']=[
 {tp:0,t:'What a Constitution is: the supreme law with three jobs',
  d:'A constitution is the fundamental law of a country. It does three jobs: it organises the government (who makes laws, who runs the state, who judges), it limits that government (nobody stands above it), and it guarantees rights to citizens while setting goals and duties for the state. Because it is supreme, every other law must fit inside it: a law that breaks a Fundamental Right is void (Art. 13).',
  draw(B,i){
   bx(B,[0,1.55,0],[3.8,.75,.7],'CONSTITUTION',COL.gold,{sz:22});
   const cs=[[-4,'ORGANISES',['sets up legislature,','executive and judiciary'],COL.teal],[0,'LIMITS',['no one stands above it','power is never unlimited'],COL.red],[4,'GUARANTEES',['rights of citizens','goals and duties of the state'],COL.blue]];
   cs.forEach(([x,t,ls,c])=>{B.L([[0,1.15,0],[x,.58,0]],{c:COL.ink,w:1.6});EC_card(B,x,-.75,3.6,2.6,c,t,20);ls.forEach((l,k)=>EC_tx(B,x,-.7-k*.6,l,{sz:15}))});
   [-4.8,-2.4,0,2.4,4.8].forEach(x=>B.X([x,-2.95,0],[1.3,.6,.5],{f:COL.gray,a:.3}));
   EC_tx(B,0,-2.35,'ordinary laws',{sz:15,c:COL.gray});
   EC_tx(B,0,-3.5,'every other law must fit inside it',{sz:17});
   EC_tx(B,0,-4.0,'a law that breaks a Fundamental Right is void (Art. 13)',{sz:17,c:COL.red,b:1});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3;EC_ul(b,[-4,0,4][k],-2.1,3.2)})}},
 {tp:1,t:'Historical perspective: the Acts from 1773 to 1935',
  d:'Our Constitution grew out of 150 years of British-made law. The Regulating Act 1773 first brought the East India Company under Parliament; the Government of India Act 1858 transferred India to the Crown. The 1909 Act (Morley–Minto) brought separate electorates, the 1919 Act (Montagu–Chelmsford) dyarchy in the provinces, and the 1935 Act provincial autonomy. That 1935 Act is the main source of our Constitution.',
  draw(B,i){
   const st=[[-5,1.0,'1773',['Company under','Parliament'],'Regulating','Act',COL.gray],[-2.5,1.6,'1858',['Crown rule;','a Viceroy governs'],'Government of','India Act',COL.teal],[0,2.2,'1909',['separate','electorates'],'Indian Councils','(Morley–Minto)',COL.gold],[2.5,2.8,'1919',['dyarchy in the','provinces'],'Government of','India Act',COL.blue],[5,3.4,'1935',['provincial autonomy;','our main source'],'Government of','India Act',COL.red]];
   B.A([-6.2,-2.4,0],[6.2,-2.4,0],{c:COL.ink,w:2});
   st.forEach(([x,h,y,ds,n1,n2,c])=>{B.X([x,-2.4+h/2,0],[1.2,h,1.2],{f:c,a:.35});EC_tx(B,x,-2.4+h+.45,y,{b:1,sz:20,c:COL.red});ds.forEach((dsc,k)=>EC_tx(B,x,-2.4+h+1.4-k*.45,dsc,{sz:14,c:COL.gray}));EC_tx(B,x,-2.95,n1,{sz:15});EC_tx(B,x,-3.4,n2,{sz:15,c:COL.gray})});
   B.dyn((t,b)=>{const s=st[Math.floor(t/1.2)%5];b.D([s[0]-.95,-2.4+s[1]+.45,0],.12,{f:COL.gold})})}},
 {tp:1,t:'The Constituent Assembly: Cabinet Mission to 26 January 1950',
  d:'The Cabinet Mission Plan (1946) created the Constituent Assembly, which first met on 9 December 1946. On 13 December Nehru moved the Objectives Resolution, the seed of the Preamble. The Drafting Committee, appointed on 29 August 1947 and chaired by Dr. B. R. Ambedkar, prepared the draft. The Assembly adopted the Constitution on 26 November 1949; it came into force on 26 January 1950, the day of Purna Swaraj in 1930.',
  draw(B,i){
   const n=[[-4,1.25,['Cabinet Mission, 1946','a plan for an','elected Assembly'],COL.blue],[0,1.25,['9 December 1946','the Assembly','first meets'],COL.teal],[4,1.25,['13 December 1946','Nehru moves the','Objectives Resolution'],COL.gold],[4,-1.1,['29 August 1947','Drafting Committee:','Dr. B. R. Ambedkar'],COL.pink],[0,-1.1,['26 November 1949','the Constitution','is adopted'],COL.red],[-4,-1.1,['26 January 1950','it comes into force','(Republic Day)'],COL.green]];
   n.forEach(([x,y,ls,c])=>{EC_card(B,x,y,3.3,1.5,c,'');ls.forEach((l,k)=>EC_tx(B,x,y+.4-k*.45,l,{sz:k?15:17,b:!k,c:k?COL.ink:COL.red}))});
   B.A([-2.3,1.25,0],[-1.7,1.25,0]);B.A([1.7,1.25,0],[2.3,1.25,0]);B.A([4,.45,0],[4,-.3,0]);B.A([2.3,-1.1,0],[1.7,-1.1,0]);B.A([-1.7,-1.1,0],[-2.3,-1.1,0]);
   EC_tx(B,0,-2.95,'the work took 2 years, 11 months and 18 days',{sz:17});EC_tx(B,0,-3.5,'284 members signed the final text',{sz:17,c:COL.gray});
   B.dyn((t,b)=>{const p=n[Math.floor(t/1.1)%6];b.D([p[0]-1.45,p[1]+.55,0],.12,{f:COL.red})})}},
 {tp:2,t:'Salient features: a Constitution borrowed from many lands',
  d:'The Indian Constitution is the longest written constitution in the world and a bundle of borrowings: parliamentary government from Britain, Fundamental Rights and judicial review from the USA, Directive Principles from Ireland, a strong centre from Canada, the concurrent list from Australia, emergency provisions from Germany and Fundamental Duties from the USSR. Its skeleton came from the Government of India Act 1935.',
  draw(B,i){
   const src=[['GoI Act 1935','federal scheme, courts',COL.red],['Britain','parliamentary system',COL.teal],['USA','Fundamental Rights',COL.blue],['Ireland','Directive Principles',COL.green],['Canada','strong centre',COL.gold],['Australia','concurrent list',COL.pink],['Germany','emergency provisions',COL.gray],['USSR','Fundamental Duties',COL.ink]];
   B.C([0,-.2,0],1.45,{n:'z',f:COL.paper,a:1});B.C([0,-.2,0],1.45,{n:'z',c:COL.red,w:2.4});
   EC_tx(B,0,.08,'INDIAN',{b:1,sz:24,c:COL.red});EC_tx(B,0,-.5,'CONSTITUTION',{b:1,sz:24,c:COL.red});
   src.forEach(([n,f,c],k)=>{const a=k/8*2*PI+PI/2,x=cos(a)*4.3,y=-.2+sin(a)*2.35;B.L([[cos(a)*1.5,-.2+sin(a)*1.5,0],[cos(a)*3.05,-.2+sin(a)*1.65,0]],{c:COL.gray,w:1.4});B.X([x,y,0],[2.5,.95,.4],{f:c,a:.3});EC_tx(B,x,y+.2,n,{b:1,sz:15});EC_tx(B,x,y-.22,f,{sz:13,c:COL.gray})});
   EC_tx(B,0,-3.3,'the longest written constitution in the world',{b:1,sz:18});
   EC_tx(B,0,-3.8,'originally 395 articles · 22 parts · 8 schedules',{sz:16,c:COL.gray});
   B.dyn((t,b)=>{const a=(Math.floor(t)%8)/8*2*PI+PI/2;EC_ul(b,cos(a)*4.3,-.2+sin(a)*2.35-.52,2.2)})}},
 {tp:3,t:'Preamble I: the five words that describe India',
  d:'“We, the people of India” resolve to constitute India into a Sovereign, Socialist, Secular, Democratic Republic. Sovereign: there is no external power, India decides for itself. Socialist and Secular: both added by the 42nd Amendment (1976); social and economic equality; every religion is treated alike. Democratic: the rulers are elected by the people. Republic: the head of state is elected, never hereditary.',
  draw(B,i){
   EC_tx(B,0,2.15,'SOVEREIGN · SOCIALIST · SECULAR',{b:1,sz:22});EC_tx(B,0,1.62,'DEMOCRATIC · REPUBLIC',{b:1,sz:22});
   const w=[[-5.1,'SOVEREIGN',['independent of','all foreign power','free to decide'],COL.teal],[-2.55,'SOCIALIST',['added in 1976','social and','economic equality'],COL.red],[0,'SECULAR',['added in 1976','all religions','treated alike'],COL.red],[2.55,'DEMOCRATIC',['people elect','their rulers','by adult vote'],COL.blue],[5.1,'REPUBLIC',['head of state','is elected,','not hereditary'],COL.green]];
   w.forEach(([x,n,ls,c])=>{EC_card(B,x,-.6,2.2,3.0,c,n,17);ls.forEach((l,k)=>EC_tx(B,x,-.55-k*.55,l,{sz:14}))});
   EC_tx(B,0,-3.1,'“Socialist” and “Secular” were added',{b:1,sz:18,c:COL.red});EC_tx(B,0,-3.65,'by the 42nd Amendment, 1976',{b:1,sz:18,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%5;EC_ul(b,[-5.1,-2.55,0,2.55,5.1][k],-2.25,2.0)})}},
 {tp:3,t:'Preamble II: justice, liberty, equality, fraternity',
  d:'The Preamble secures to all citizens four things. Justice: social, economic and political. Liberty: of thought, expression, belief, faith and worship. Equality: of status and of opportunity. Fraternity: the dignity of the individual and the unity and integrity of the nation (“integrity” added by the 42nd Amendment). It is part of the Constitution (Kesavananda Bharati, 1973) but cannot itself be enforced in court.',
  draw(B,i){
   const p=[[-4.5,'JUSTICE',['social','economic','political'],COL.red],[-1.5,'LIBERTY',['of thought','expression, belief','faith, worship'],COL.gold],[1.5,'EQUALITY',['of status','of opportunity'],COL.teal],[4.5,'FRATERNITY',['dignity of the','individual','unity, integrity'],COL.blue]];
   p.forEach(([x,n,ls,c])=>{B.X([x,-.5,0],[2.6,3.2,.6],{f:c,a:.22});EC_tx(B,x,.85,n,{b:1,sz:20,c});ls.forEach((l,k)=>EC_tx(B,x,.25-k*.55,l,{sz:15,c:(x===4.5&&k===2)?COL.red:COL.ink}))});
   ['adopted 26 Nov 1949','not enforceable in court','can be amended (Art. 368)'].forEach((s,k)=>EC_pill(B,-4+k*4,-2.7,3.6,s,COL.gray,15));
   EC_tx(B,0,-3.95,'part of the Constitution since Kesavananda Bharati (1973)',{sz:16,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4;EC_ul(b,[-4.5,-1.5,1.5,4.5][k],-2.25,2.3)})}}
];

/* ================= EIC · Unit 2: Fundamental Rights and Duties ================= */
PACK['eic:1']=[
 {tp:0,t:'Six groups of Fundamental Rights: what each one holds',
  d:'Part III (Articles 12–35) has six groups. Equality (14–18): equality before law, no discrimination, equal opportunity, an end to untouchability and titles. Freedom (19–22): six freedoms, no arbitrary punishment, life and liberty, education for ages 6–14, safeguards on arrest. Then exploitation (23–24), religion (25–28), culture and education of minorities (29–30) and remedies (32). Learn each group with its articles.',
  draw(B,i){
   const g=[[-4.1,1.05,'Equality','Arts. 14–18',['equal before law (14)','no discrimination (15)','equal opportunity (16)','no untouchability (17)','no titles (18)'],COL.red],[0,1.05,'Freedom','Arts. 19–22',['six freedoms (19)','no arbitrary punishment (20)','life and liberty (21)','education, ages 6–14 (21A)','arrest safeguards (22)'],COL.gold],[4.1,1.05,'Against exploitation','Arts. 23–24',['no forced labour (23)','no child labour (24)'],COL.teal],[-4.1,-2.3,'Religion','Arts. 25–28',['profess and practise (25)','manage religious affairs (26)'],COL.blue],[0,-2.3,'Culture and education','Arts. 29–30',['keep your own culture (29)','set up minority schools (30)'],COL.green],[4.1,-2.3,'Remedies','Art. 32',['writs from the','Supreme Court'],COL.pink]];
   g.forEach(([x,y,n,ar,ls,c])=>{EC_card(B,x,y,3.8,2.9,c,n,18);EC_tx(B,x,y+.55,ar,{sz:15,c:COL.gray});ls.forEach((l,k)=>EC_tx(B,x,y+.05-k*.44,l,{sz:14}))});
   B.dyn((t,b)=>{const c=g[Math.floor(t/1.1)%6];EC_ul(b,c[0],c[1]-1.5,3.4)})}},
 {tp:0,t:'Article 19: six freedoms and their reasonable limits',
  d:'Article 19 guarantees six freedoms: (a) speech and expression, (b) peaceful assembly, (c) forming associations, (d) moving freely, (e) residing anywhere in India and (g) any profession or trade. The State may restrict each only by law, for reasons such as sovereignty, security, public order, decency or morality, and only by “reasonable restrictions”. Note the missing (f): property was dropped by the 44th Amendment, 1978.',
  draw(B,i){
   const f=['(a) speech, expression','(b) assemble peacefully','(c) form associations','(d) move freely','(e) reside anywhere','(g) any profession'];
   f.forEach((l,k)=>EC_pill(B,k%2?-1.1:-4.5,1.45-Math.floor(k/2)*.9,3.2,l,COL.teal,14));
   EC_pill(B,-2.8,-1.5,6.4,'(f) property: removed by the 44th Amendment, 1978',COL.gray,14);
   EC_card(B,3.9,.1,4.4,3.9,COL.red,'REASONABLE RESTRICTIONS',17);
   ['the State may limit a freedom','only by law, and only for:','sovereignty, security,','public order, decency,','morality, defamation…'].forEach((l,k)=>EC_tx(B,3.9,.4-k*.5,l,{sz:14,c:k<2?COL.red:COL.ink,b:k<2}));
   EC_tx(B,-2.8,-2.5,'19(2) to 19(6): the limits must be reasonable',{sz:16,c:COL.red,b:1});
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%6;EC_ul(b,k%2?-1.1:-4.5,1.45-Math.floor(k/2)*.9-.42,2.8)})}},
 {tp:0,t:'Article 32: the right that guards all the other rights',
  d:'Article 32 lets you go straight to the Supreme Court when a Fundamental Right is violated; Dr. Ambedkar called it “the heart and soul of the Constitution”. The Court issues writs: habeas corpus (produce the detained person), mandamus (order an official to act), prohibition and certiorari (stop or quash a lower court), quo warranto (by what authority do you hold office?). High Courts have the same power under Article 226.',
  draw(B,i){
   bx(B,[0,1.75,0],[4.8,.8,.6],'Supreme Court · Art. 32',COL.gold,{sz:20});
   const w=[[-5,'habeas corpus',['produce the','detained person']],[-2.5,'mandamus',['order an official','to do his duty']],[0,'prohibition',['stop a lower court','from overstepping']],[2.5,'certiorari',['quash a lower','court’s order']],[5,'quo warranto',['by what','authority?']]];
   w.forEach(([x,n,ls])=>{B.L([[0,1.35,0],[x,.65,0]],{c:COL.gray,w:1.4});EC_card(B,x,-.45,2.3,2.2,COL.red,n,16);ls.forEach((l,k)=>EC_tx(B,x,-.95-k*.42,l,{sz:14,c:COL.gray}))});
   EC_tx(B,0,-2.5,'Art. 32 is itself a Fundamental Right',{sz:17});EC_tx(B,0,-3.05,'High Courts have the same power under Art. 226',{sz:17});EC_tx(B,0,-3.6,'Dr. Ambedkar: “the heart and soul of the Constitution”',{b:1,sz:17,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%5;b.D(v3.lerp([0,1.35,0],[w[k][0],.65,0],.55),.14,{f:COL.red})})}},
 {tp:1,t:'Fundamental Duties: the eleven clauses of Article 51A',
  d:'Article 51A (Part IV-A), added by the 42nd Amendment (1976), lists ten duties of citizens; the 86th Amendment (2002) added the eleventh, clause (k). The duties apply only to citizens and cannot be enforced in court, but courts use them to interpret laws. In the exam, list all eleven with one example each, and name the two amendments that created them.',
  draw(B,i){
   const d=[['a',['respect the Constitution,','flag and anthem']],['b',['follow the ideals of','the freedom struggle']],['c',['protect sovereignty,','unity and integrity']],['d',['defend the country','when called upon']],['e',['promote harmony;','respect women']],['f',['preserve our rich','composite culture']],['g',['protect forests, rivers','and wildlife']],['h',['develop scientific','temper and reform']],['i',['protect public property;','reject violence']],['j',['strive for excellence','in every sphere']],['k',['educate your child','aged 6 to 14']]];
   const X=[-4.5,-1.5,1.5,4.5],Y=[1.45,-.1,-1.65];
   d.forEach(([n,ls],k)=>{const x=X[k%4],y=Y[Math.floor(k/4)];EC_card(B,x,y,2.8,1.5,k===10?COL.red:COL.gold,'('+n+')',17);ls.forEach((l,j)=>EC_tx(B,x,y-.22-j*.45,l,{sz:14}))});
   EC_card(B,4.5,-1.65,2.8,1.5,COL.teal,'Part IV-A',17);EC_tx(B,4.5,-1.95,'not enforceable',{sz:14,c:COL.gray});
   EC_tx(B,0,-3.45,'first ten: 42nd Amendment (1976)',{sz:17});EC_tx(B,0,-4.05,'eleventh: 86th Amendment (2002)',{sz:17,b:1,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t)%11;EC_ul(b,X[k%4],Y[Math.floor(k/4)]-.8,2.4)})}}
];

/* ================= EIC · Unit 3: Directive Principles ================= */
PACK['eic:2']=[
 {tp:0,t:'Why Directive Principles matter: Art. 37 in three clauses',
  d:'Article 37 has three clauses. The Directive Principles are “fundamental in the governance of the country”; “it shall be the duty of the State to apply these principles in making laws”; yet they are “not enforceable by any court”. Citizens cannot demand them, but governments are judged by them. They aim at social and economic democracy, came from Ireland and inspired laws like the Minimum Wages Act (1948) and MGNREGA (2005).',
  draw(B,i){
   B.L([[-4.6,-2.1,0],[-4.6,1.9,0]],{c:COL.ink,w:3});
   const br=[['fundamental in the','governance of the country',1.25,COL.teal],['the State shall apply','them in making laws',.2,COL.gold],['not enforceable','by any court',-.85,COL.red]];
   br.forEach(([l1,l2,y,c])=>{B.P([[-4.6,y+.45,0],[.7,y+.45,0],[1.2,y,0],[.7,y-.45,0],[-4.6,y-.45,0]],{f:c,a:.3});EC_tx(B,-1.9,y+.22,l1,{sz:15,b:1});EC_tx(B,-1.9,y-.2,l2,{sz:15})});
   EC_tx(B,-1.9,2.2,'ARTICLE 37 SAYS',{b:1,sz:20,c:COL.gray});
   EC_tx(B,4.0,2.2,'laws made to fulfil them',{b:1,sz:18,c:COL.teal});
   ['Minimum Wages Act, 1948','Maternity Benefit Act, 1961','Legal Services Authorities Act','MGNREGA, 2005'].forEach((s,k)=>EC_pill(B,4.0,1.45-k*.7,4.4,s,COL.teal,14));
   EC_tx(B,0,-2.45,'borrowed from the Irish Constitution',{sz:16,c:COL.gray});EC_tx(B,0,-3.0,'goal: social and economic democracy',{sz:16});EC_tx(B,0,-3.55,'a citizen cannot demand them in court',{sz:16,b:1,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%3;b.D([-4.6,br[k][2],0],.14,{f:COL.red})})}},
 {tp:1,t:'Part IV article by article: from 36 to 51',
  d:'Part IV runs from Article 36 to 51. Article 36 defines “State” and 37 how to apply the rest. Articles 38–39 seek a welfare society with fair distribution and equal pay; 40 village panchayats; 41–43 work, education, public assistance and a living wage; 44 a uniform civil code; 45 care for children under six; 46–49 weaker sections, health, farming, the environment (48A) and monuments; 50 a separate judiciary; 51 world peace.',
  draw(B,i){
   const a=[['36','definition of State'],['37','how to apply them'],['38','social welfare order'],['39','livelihood, fair pay'],['40','village panchayats'],['41','work, education, aid'],['42','maternity relief'],['43','living wage for all'],['43A','a say in management'],['44','uniform civil code'],['45','care for under-sixes'],['46','uplift SC, ST, weaker'],['47','nutrition, health'],['48','better farming'],['48A','protect environment'],['49','protect monuments'],['50','judiciary separate'],['51','world peace']];
   const X=[-4.8,-2.4,0,2.4,4.8],Y=[1.3,.3,-.7,-1.7],fam={38:0,39:0,41:0,42:0,'43A':0,40:1,43:1,46:1,47:1,48:1,44:2,45:2,'48A':2,49:2,50:2,51:2},fc=[COL.red,COL.gold,COL.teal];
   [[-4.4,'general: 36, 37',COL.gray],[-1.6,'socialistic',COL.red],[.9,'Gandhian',COL.gold],[3.9,'liberal-intellectual',COL.teal]].forEach(([x,s,c])=>EC_tx(B,x,2.3,s,{sz:14,b:1,c}));
   a.forEach(([n,l],k)=>{const x=X[k%5],y=Y[Math.floor(k/5)],c=fam[n]===undefined?COL.gray:fc[fam[n]];EC_card(B,x,y,2.2,1,c,'');EC_tx(B,x,y+.27,'Art. '+n,{b:1,sz:15,c});EC_tx(B,x,y-.3,l,{sz:13,c:COL.gray})});
   EC_tx(B,0,-2.65,'added by the 42nd Amendment (1976):',{sz:16,c:COL.gray});EC_tx(B,0,-3.15,'39A free legal aid · 43A workers’ say · 48A environment',{sz:15,b:1,c:COL.red});EC_tx(B,0,-3.7,'45 was reworded by the 86th Amendment (2002)',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t*1.1)%18;EC_ul(b,X[k%5],Y[Math.floor(k/5)]-.55,1.9)})}}
];

/* ================= EIC · Unit 4: Governance ================= */
PACK['eic:3']=[
 {tp:0,t:'Governor, Chief Minister, Council of Ministers: the chain',
  d:'Under Part VI the executive power of a state vests in the Governor, appointed by the President (155) for five years (156). The real executive is the Council of Ministers headed by the Chief Minister, aiding and advising the Governor (163). The Governor appoints the Chief Minister (164) and the other ministers on the Chief Minister’s advice; the Council is collectively responsible to the Legislative Assembly (164(2)).',
  draw(B,i){
   const ch=[['President','elected head of the Union',COL.blue],['Governor · Arts. 153–154','executive power vests here',COL.gold],['Chief Minister · Art. 164','heads the Council of Ministers',COL.red],['Council of Ministers · 163','aids and advises the Governor',COL.teal],['Legislative Assembly','the Council answers to it',COL.gray]];
   const yl=[1.6,.45,-.7,-1.85,-3.0];
   ch.forEach(([n,nt,c],k)=>{bx(B,[-3.4,yl[k],0],[4.4,.62,.5],n,c,{sz:15});EC_tx(B,3.6,yl[k],nt,{sz:15,c})});
   ['appoints · Art. 155','appoints · Art. 164','on the CM’s advice','collectively responsible'].forEach((s,k)=>{B.A([-3.4,yl[k]-.33,0],[-3.4,yl[k+1]+.4,0]);EC_tx(B,-.9,yl[k]-.575,s,{sz:14,c:COL.gray,a:'left'})});
   B.dyn((t,b)=>{const u=(t%6)/6*5,k=Math.min(4,Math.floor(u));b.D([-3.4,lerp(yl[k],yl[Math.min(4,k+1)],u-k),.4],.13,{f:COL.red})})}},
 {tp:1,t:'Legislative Assembly and Legislative Council compared',
  d:'Assembly: 60 to 500 members (Art. 170), directly elected for five years; the Speaker presides. Council: at least 40 and at most one-third of the Assembly (Art. 171), a permanent house of six-year terms, one-third retiring every two years; the Chairman presides. A money bill starts only in the Assembly; the Council can only recommend for fourteen days, and on other bills can delay about four months.',
  draw(B,i){
   EC_card(B,-3.4,1.65,6.2,1.3,COL.teal,'Legislative Assembly',20);EC_tx(B,-3.4,1.3,'Vidhan Sabha',{sz:14,c:COL.teal});
   EC_card(B,3.4,1.65,6.2,1.3,COL.gold,'Legislative Council',20);EC_tx(B,3.4,1.3,'Vidhan Parishad',{sz:14,c:COL.gold});
   const rows=[['members','60 to 500 (Art. 170)','40 to ⅓ of Assembly (171)'],['chosen','directly by the people','mostly indirectly'],['term','5 years; dissolvable','permanent; 6-year members'],['presided by','the Speaker','the Chairman'],['money bill','starts and decides here','recommends within 14 days'],['ordinary bill','can pass it again','can delay up to 4 months']];
   rows.forEach(([l,a,c],k)=>{const y=.75-k*.5;EC_tx(B,0,y,l,{sz:14,c:COL.gray});EC_tx(B,-3.4,y,a,{sz:15,c:COL.teal});EC_tx(B,3.4,y,c,{sz:15,c:COL.gold})});
   EC_tx(B,0,-2.95,'Art. 169: Parliament may create or abolish',{sz:16,c:COL.gray});EC_tx(B,0,-3.5,'a Council at a state’s request',{sz:16,c:COL.gray});
   B.dyn((t,b)=>{const y=.75-(Math.floor(t/1.1)%6)*.5;b.D([-6.3,y,0],.13,{f:COL.red});b.D([6.3,y,0],.13,{f:COL.red})})}}
];

/* ================= EIC · Unit 5: Amendments ================= */
PACK['eic:4']=[
 {tp:0,t:'Amending the Constitution: the Art. 368 procedure',
  d:'An amendment bill may be introduced in either house of Parliament by any member, without the President’s prior recommendation. Each house must pass it by a special majority: a majority of the total membership and two-thirds of the members present and voting; there is no joint sitting. Federal provisions also need ratification by half the state legislatures. The President must then give assent (24th Amendment, 1971).',
  draw(B,i){
   const s=[[-4.2,1.2,['1  Bill introduced','in either house, by any','member of Parliament'],COL.blue],[0,1.2,['2  Passed in each house','by a special majority','(no joint sitting)'],COL.teal],[4.2,1.2,['3  Half the states ratify','needed only for','federal provisions'],COL.gold],[4.2,-1.0,['4  The President','must give assent','(24th Amendment, 1971)'],COL.red],[0,-1.0,['5  It becomes part of','the Constitution, like','any other article'],COL.green]];
   s.forEach(([x,y,ls,c])=>{EC_card(B,x,y,3.6,1.5,c,'');ls.forEach((l,k)=>EC_tx(B,x,y+.42-k*.45,l,{sz:k?14:16,b:!k,c:k?COL.ink:c}))});
   ['REMEMBER','no joint sitting is allowed','a private member may','introduce the bill'].forEach((l,k)=>{EC_card(B,-4.2,-1.0,3.6,1.5,COL.gray,'');EC_tx(B,-4.2,-.58-k*.45,l,{sz:k?14:15,b:!k,c:k?COL.ink:COL.gray})});
   B.A([-2.35,1.2,0],[-1.85,1.2,0]);B.A([1.85,1.2,0],[2.35,1.2,0]);B.A([4.2,.4,0],[4.2,-.2,0]);B.A([2.35,-1.0,0],[1.85,-1.0,0]);
   EC_tx(B,0,-3.0,'special majority = a majority of the total membership',{sz:17,b:1,c:COL.red});EC_tx(B,0,-3.55,'plus two-thirds of the members present and voting',{sz:17,b:1,c:COL.red});
   B.dyn((t,b)=>{const p=s[Math.floor(t/1.2)%5];b.D([p[0]-1.6,p[1]+.6,0],.13,{f:COL.gold})})}},
 {tp:0,t:'The basic structure: what no amendment can destroy',
  d:'In Kesavananda Bharati v. State of Kerala (1973) the Supreme Court held, 7 to 6, that Parliament can amend any part of the Constitution but cannot alter its “basic structure”: supremacy of the Constitution, republican and democratic government, secularism, federalism, separation of powers, judicial review, unity and integrity of India. Minerva Mills (1980) struck down the 42nd Amendment’s bid for immunity from review.',
  draw(B,i){
   const bs=[['supremacy of the','Constitution'],['republican and','democratic form'],['secular','character'],['federalism','with a strong centre'],['separation of','powers'],['judicial','review'],['unity and','integrity of India'],['balance of rights','and directives']];
   bs.forEach(([a,b],k)=>{const x=-4.65+(k%4)*3.1,y=k<4?.9:-.4;B.X([x,y,0],[2.8,1.1,.6],{f:[COL.teal,COL.gold,COL.blue,COL.green][k%4],a:.3});EC_tx(B,x,y+.2,a,{sz:14,b:1});EC_tx(B,x,y-.22,b,{sz:14})});
   EC_tx(B,0,2.15,'Kesavananda Bharati v. State of Kerala, 1973',{b:1,sz:19});EC_tx(B,0,1.65,'13 judges · 7 : 6',{sz:15,c:COL.gray});
   B.A([-1.55,-2.6,0],[-1.55,-1.1,0],{c:COL.red,w:3.4});EC_tx(B,.5,-2.2,'an amendment',{sz:15,c:COL.red,a:'left'});EC_tx(B,0,-3.1,'an amendment that damages any of these is void',{b:1,sz:17,c:COL.red});
   B.dyn((t,b)=>{const u=(t%4)/4;b.D([-1.55,-2.6+1.5*(1-abs(2*u-1)),0],.15,{f:COL.red})})}},
 {tp:1,t:'42nd Amendment (1976): the “mini-Constitution”',
  d:'The 42nd Amendment (1976), passed during the Emergency, changed more of the Constitution than any other, so it is called the mini-Constitution. It added “Socialist”, “Secular” and “Integrity” to the Preamble, inserted Fundamental Duties (Part IV-A), and added Directive Principles 39A, 43A and 48A. It also bound the President to ministerial advice and stretched the Lok Sabha’s term to six years, both later reversed.',
  draw(B,i){EC_hub(B,'42nd','1976',[['Preamble',['adds “Socialist”, “Secular”','and “Integrity”'],COL.gold],['Fundamental Duties',['new Part IV-A, Art. 51A','on the Swaran Singh','Committee’s advice'],COL.teal],['Directive Principles',['adds Art. 39A (legal aid),','43A (workers) and','48A (environment)'],COL.blue],['Later undone',['President bound, 6-year term:','undone by the 44th; its wide','Art. 31C cut by Minerva Mills'],COL.red]],'called the “mini-Constitution” for its sweep')}},
 {tp:2,t:'44th Amendment (1978): undoing the Emergency’s excesses',
  d:'The 44th Amendment (1978) undid the worst of the 42nd. It removed the right to property from Part III (now a legal right, Art. 300A), restored the five-year term, and let the President return ministerial advice once. It tightened emergencies: “armed rebellion” replaces “internal disturbance”, the Cabinet must advise in writing, Parliament must approve within one month, and Articles 20 and 21 can never be suspended.',
  draw(B,i){EC_hub(B,'44th','1978',[['Right to property',['leaves Part III; it is','now a legal right,','Art. 300A'],COL.gold],['Emergency',['“armed rebellion” replaces','“internal disturbance”;','written Cabinet advice;','approval within a month'],COL.red],['Rights in an emergency',['Arts. 20 and 21 can','never be suspended','(Art. 359)'],COL.teal],['Restored',['5-year term; the President','may return advice once;','Arts. 22 and 358 tightened'],COL.blue]],'passed to undo the excesses of the Emergency (1975–77)')}},
 {tp:3,t:'74th Amendment (1992): municipalities enter the Constitution',
  d:'The 74th Amendment (1992) gave urban local bodies constitutional status: it added Part IX-A (Arts. 243P to 243ZG) and the Twelfth Schedule, in force from 1 June 1993. It provides Nagar Panchayats, Municipal Councils and Municipal Corporations, elected every five years, with at least one-third of seats reserved for women. The Twelfth Schedule lists eighteen functions. Trap: the 73rd, not the 74th, is for villages.',
  draw(B,i){EC_hub(B,'74th','1992',[['Part IX-A',['Arts. 243P to 243ZG','and the 12th Schedule;','in force 1 June 1993'],COL.gold],['Three kinds',['Nagar Panchayat,','Municipal Council,','Municipal Corporation'],COL.teal],['How they run',['elections every 5 years;','at least ⅓ women;','a State Finance Commission'],COL.blue],['Twelfth Schedule',['18 functions, e.g. water','supply, roads, public','health, town planning'],COL.green]],'gave urban local bodies constitutional status')}},
 {tp:4,t:'76th Amendment (1994): a state law enters the Ninth Schedule',
  d:'The 76th Amendment (1994) placed the Tamil Nadu Backward Classes, Scheduled Castes and Scheduled Tribes (Reservation) Act, 1993 in the Ninth Schedule, shielding its 69% reservation of seats and jobs from challenge under Fundamental Rights. The Ninth Schedule (1st Amendment, 1951) works through Art. 31B. It is not an absolute shield: in I. R. Coelho (2007) the Court allowed review of laws placed there after 24 April 1973.',
  draw(B,i){EC_hub(B,'76th','1994',[['What it did',['placed the Tamil Nadu','Reservation Act, 1993','in the Ninth Schedule'],COL.gold],['Why',['to protect 69% reservation','in education and','state jobs in Tamil Nadu'],COL.teal],['Ninth Schedule',['added by the 1st Amendment','(1951); Art. 31B shields','its laws from court review'],COL.blue],['The limit',['I. R. Coelho (2007): laws','added after 24 April 1973','face basic-structure review'],COL.red]],'Art. 31B: a Schedule law cannot be voided for breaking Part III')}},
 {tp:5,t:'86th Amendment (2002): education, a right, a goal and a duty',
  d:'The 86th Amendment (2002) changed the Constitution in three places at once. It added Article 21A: free and compulsory education for every child aged 6 to 14 as a Fundamental Right. It rewrote Article 45, now a Directive on care and education for children below six. And it added the eleventh Fundamental Duty, 51A(k): parents must educate their children aged 6 to 14. The Right to Education Act, 2009 gives it effect.',
  draw(B,i){EC_hub(B,'86th','2002',[['Art. 21A',['free and compulsory','education for every child','aged 6 to 14: a','Fundamental Right'],COL.gold],['Art. 45',['now a Directive:','early childhood care and','education below six'],COL.teal],['Art. 51A(k)',['a new duty for parents','and guardians: educate','children aged 6 to 14'],COL.blue],['After',['Right to Education Act,','2009, gives it effect'],COL.green]],'one amendment, three changes: a right, a goal, a duty')}},
 {tp:6,t:'91st Amendment (2003): minister cap, stricter anti-defection',
  d:'The 91st Amendment (2003) capped the size of ministries: Articles 75(1A) and 164(1A) limit the Council of Ministers to 15% of the house’s strength (at least 12 in a state). It also tightened the anti-defection law in the Tenth Schedule (52nd Amendment, 1985) by deleting the “split” defence: only a merger of two-thirds of a party now protects defectors. Art. 361B bars a disqualified member from paid office.',
  draw(B,i){EC_hub(B,'91st','2003',[['Arts. 75(1A), 164(1A)',['ministers at most 15%','of the house’s strength','(at least 12 in a state)'],COL.gold],['Tenth Schedule',['the “one-third split”','defence for defectors','is deleted; a merger','of two-thirds still counts'],COL.red],['Art. 361B',['a disqualified defector','cannot hold a paid post','till re-election'],COL.blue],['Why',['jumbo ministries and','defections for reward','were weakening democracy'],COL.teal]],'the anti-defection law itself came with the 52nd Amendment (1985)')}}
];


}

{
/* ---- pack: pps.js ---- */

/* ---- pps helpers (file-local; PP_ prefix) ---- */
const PP_tx=(b,x,y,s,o)=>b.T([x,y,0],s,Object.assign({sz:16},o||{}));
const PP_tz=(b,x,y,z,s,o)=>b.T([x,y,z],s,Object.assign({sz:16},o||{}));
const PP_b=(b,x,y,s,o)=>b.T([x,y,0],s,Object.assign({sz:18,b:1},o||{}));
const PP_card=(b,x,y,w,h,c,a)=>b.P([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0]],{f:c||COL.gold,a:a==null?.22:a,c:c||COL.ink,w:1.4});
const PP_line=(b,x0,y0,x1,y1,c,w,d)=>b.L([[x0,y0,0],[x1,y1,0]],{c:c||COL.ink,w:w||2.2,d});
const PP_arr=(b,x0,y0,x1,y1,c,w,d)=>b.A([x0,y0,0],[x1,y1,0],{c:c||COL.ink,w:w||2.2,d});
const PP_ring=(b,x,y,w,h,c,sw)=>b.L([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0],[x-w/2,y-h/2,0]],{c:c||COL.ink,w:sw||3});
// 3-D memory cell: box centred at (x,y), value written on its front face
const PP_cell=(b,x,y,w,h,d,val,c,o)=>{o=o||{};b.X([x,y,0],[w,h,d],{f:c,a:o.a==null?.3:o.a});if(val!=null)b.T([x,y+(o.dy||0),d/2+.05],''+val,{sz:o.sz||17,b:1,c:o.tc||COL.ink})};
const PP_oval=(b,x,y,rx,ry,s,c,o)=>{o=o||{};b.P(Array.from({length:25},(_,q)=>{const a=q/24*2*PI;return[x+cos(a)*rx,y+sin(a)*ry,0]}),{f:c,a:o.a==null?.3:o.a,c,w:o.w||1.6});if(s)b.T([x,y,0],s,{sz:o.sz||16,b:1,c:o.tc})};
const PP_para=(b,x,y,rx,ry,s,c)=>{b.P([[x-rx,y-ry,0],[x+rx*.75,y-ry,0],[x+rx,y+ry,0],[x-rx*.75,y+ry,0]],{f:c,a:.3,c,w:1.6});if(s)b.T([x,y,0],s,{sz:16,b:1})};

PACK['pps:0']=[
 {tp:0,t:'Algorithm to flowchart: area of a circle (LE-1)',
  d:'An algorithm is a numbered list of plain steps; a flowchart draws the same steps as symbols: an oval for start/stop, a parallelogram for input/output and a rectangle for a process, joined by arrows. Follow it for the area of a circle: read r, compute the area, print it. Trap: in int arithmetic 22/7 is 3, so 22/7*r*r gives 147 when r = 7; cast first, (float)22/7*r*r, to get 154.',
  draw(B,i){
   const Y=[1.5,.75,0,-.75,-1.5],steps=['1. Start','2. Read r','3. area = 22/7·r·r','4. Print area','5. Stop'];
   PP_card(B,-4.7,0,3.1,3.9,COL.blue,.12);PP_b(B,-4.7,2.3,'Algorithm',{sz:18,c:COL.blue});
   steps.forEach((s,k)=>PP_tx(B,-4.7,Y[k],s,{b:1}));
   PP_arr(B,-3.0,0,-2.4,0,COL.gray,2);
   PP_b(B,-.9,2.3,'Flowchart',{sz:18,c:COL.teal});
   const fx=-.9;
   PP_oval(B,fx,Y[0],1.1,.27,'START',COL.green);PP_para(B,fx,Y[1],1.15,.24,'Read r',COL.blue);
   PP_cell(B,fx,Y[2],2.4,.5,.6,'area = 22/7·r·r',COL.gold,{sz:15});
   PP_para(B,fx,Y[3],1.15,.24,'Print area',COL.blue);PP_oval(B,fx,Y[4],1.1,.27,'STOP',COL.green);
   for(let k=0;k<4;k++)PP_arr(B,fx,Y[k]-.28,fx,Y[k+1]+.28,COL.ink,2);
   // trace with r = 7
   PP_b(B,3.7,2.3,'Trace with r = 7',{sz:18,c:COL.red});
   PP_card(B,3.7,1.2,3.9,1.1,COL.red,.15);PP_tx(B,3.7,1.45,'area = 22/7 * r * r',{b:1});PP_tx(B,3.7,.95,'22/7 = 3 → 3*7*7 = 147 ✗',{b:1,c:COL.red});
   PP_card(B,3.7,-.4,3.9,1.1,COL.teal,.15);PP_tx(B,3.7,-.15,'area = (float)22/7 * r * r',{b:1});PP_tx(B,3.7,-.65,'= 3.1429 * 49 = 154 ✓',{b:1,c:COL.teal});
   PP_tx(B,3.7,-1.4,'int ÷ int drops the fraction',{sz:15,c:COL.gray});
   // symbol legend
   PP_oval(B,-5.7,-2.55,.45,.2,'',COL.green);PP_tx(B,-5.0,-2.55,'start / stop',{a:'left',sz:15});
   PP_para(B,-1.75,-2.55,.55,.2,'',COL.blue);PP_tx(B,-.9,-2.55,'input / output',{a:'left',sz:15});
   B.X([2.4,-2.55,0],[.9,.4,.4],{f:COL.gold,a:.3});PP_tx(B,3.1,-2.55,'process',{a:'left',sz:15});
   PP_b(B,0,-3.55,'Rule: cast before dividing: area = (float)22/7 * r * r',{sz:17,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1)%5;b.D([fx,Y[k],.5],.16,{f:COL.red});PP_ring(b,-4.7,Y[k],3.0,.5,COL.red,2.5)});
  }},
 {tp:1,t:'if-else ladder: grading system, first true test wins',
  d:'An if-else ladder tests its conditions from the top and runs the block of the first one that is true; every block below it is skipped, so the order of the tests matters. In this grading example (the bands differ from university to university) 62 fails the first three tests, passes m >= 60 and gets C. Trap: write if (m >= 60) at the top and a mark of 95 also gets C.',
  draw(B,i){
   const Y=[1.5,.9,.3,-.3,-.9,-1.5],cond=['if (m >= 90)','else if (m >= 80)','else if (m >= 70)','else if (m >= 60)','else if (m >= 50)','else'],gr=['O','A','B','C','D','F'];
   PP_b(B,-3.3,2.1,'Ladder: tested from the top down',{sz:17,c:COL.teal});
   cond.forEach((s,k)=>{PP_card(B,-3.3,Y[k],3.2,.5,COL.teal,.14);PP_tx(B,-3.3,Y[k],s,{b:1});PP_cell(B,-.9,Y[k],.8,.5,.5,gr[k],COL.gold,{sz:17});PP_arr(B,-1.6,Y[k],-1.4,Y[k],COL.ink,2)});
   PP_line(B,-5.3,1.9,-5.3,-1.5,COL.gray,1.6,[5,4]);Y.forEach(y=>PP_arr(B,-5.3,y,-4.95,y,COL.gray,1.8));
   // bands as a staircase on the marks scale
   const rg=['0–49','50–59','60–69','70–79','80–89','90–100'];
   rg.forEach((s,k)=>{const x=.7+k,h=.5+k*.3;B.X([x,-1.2+h/2,0],[.9,h,.9],{f:k===3?COL.red:COL.teal,a:.25});PP_b(B,x,-1.2+h+.4,gr[k],{sz:18});PP_tx(B,x,-1.6,s,{sz:13,c:COL.gray})});
   PP_b(B,3.2,2.1,'Bands on the marks scale',{sz:17,c:COL.gold});
   PP_tx(B,0,-2.75,'Tests run top-down: the first true test wins, the rest are skipped.',{sz:16});
   PP_tx(B,0,-3.4,'Trap: put if (m >= 60) on top and a mark of 95 also gets C.',{sz:16,b:1,c:COL.red});
   B.dyn((t,b)=>{const k=Math.min(3,Math.floor(t/1.2)%6),y=Y[k];b.D([-5.3,y,0],.16,{f:COL.red});PP_tx(b,-6.0,y,'m = 62',{b:1,sz:15,c:COL.red});
    if(k===3){PP_ring(b,-3.3,y,3.4,.7,COL.red,3);PP_ring(b,-.9,y,1.0,.7,COL.red,3);PP_arr(b,-5.3,y,-4.95,y,COL.red,3);PP_arr(b,-1.6,y,-1.4,y,COL.red,3);b.X([3.7,-1.2+.7,0],[.9,1.4,.9],{f:COL.red,a:.5})}});
  }},
 {tp:1,t:'switch-case: a menu with break, and fall-through without it',
  d:'switch compares one int or char value with each case label, runs that case up to its break, then jumps past the rest; default runs when nothing matches. Here switch(day) with day = 3 prints Wed and stops at the break. Delete the breaks and control falls through into the next cases, printing Wed Thu Fri. switch cannot test a float or a C string, and a case label must be a constant.',
  draw(B,i){
   const X=[-3.8,-2.2,-.6,1.0,2.6],days=['Mon','Tue','Wed','Thu','Fri'];
   PP_cell(B,-4.6,1.85,2.8,.6,.6,'switch (day)',COL.blue,{sz:17});
   PP_line(B,-4.6,1.55,-4.6,1.35,COL.ink,2);PP_line(B,-4.6,1.35,2.6,1.35,COL.ink,2);
   X.forEach(x=>PP_arr(B,x,1.35,x,1.13,COL.ink,2));
   PP_tx(B,-5.5,.6,'with break',{b:1,sz:15,c:COL.green,a:'right'});PP_tx(B,-5.5,-1.1,'no break',{b:1,sz:15,c:COL.red,a:'right'});
   days.forEach((d,k)=>{PP_cell(B,X[k],.6,1.4,1.0,.6,d,COL.teal,{sz:17,dy:.2});PP_tx(B,X[k],.3,'case '+(k+1),{sz:13,c:COL.gray});
    PP_cell(B,X[k],-1.1,1.4,1.0,.6,d,COL.gray,{sz:17,dy:.2});PP_tx(B,X[k],-1.4,'case '+(k+1),{sz:13,c:COL.gray});
    if(k<4){PP_line(B,X[k]+.85,.1,X[k]+.85,1.1,COL.gold,4);PP_line(B,X[k]+.85,-1.6,X[k]+.85,-.6,COL.gray,1.5,[4,4])}});
   PP_tx(B,.25,-.2,'break',{sz:13,b:1,c:COL.gold});
   PP_card(B,4.7,.6,2.6,1.0,COL.green,.18);PP_tx(B,4.7,.8,'day = 3 prints',{sz:14,c:COL.gray});PP_b(B,4.7,.4,'Wed',{sz:20,c:COL.green});
   PP_card(B,4.7,-1.1,2.6,1.0,COL.red,.18);PP_tx(B,4.7,-.9,'day = 3 prints',{sz:14,c:COL.gray});PP_b(B,4.7,-1.3,'Wed Thu Fri',{sz:18,c:COL.red});
   PP_tx(B,0,-2.5,'switch works on int and char only: a float or a string will not compile.',{sz:15});
   PP_tx(B,0,-3.1,"case labels must be constants: case 1: and case 'a': work, case n: does not.",{sz:15});
   PP_tx(B,0,-3.7,'default: runs when no case matches (a break after it is optional).',{sz:15});
   B.dyn((t,b)=>{const u=t%5,x1=-.6+Math.min(1,u/1.2)*.75;b.D([x1,.6,.5],.14,{f:COL.red});
    if(u>1.2)PP_ring(b,.25,.6,.3,1.2,COL.gold,3);
    const u2=Math.max(0,u-2),x2=-.6+Math.min(1,u2/2.4)*3.8;b.D([x2,-1.1,.5],.14,{f:COL.red})});
  }},
 {tp:2,t:'Prime test: divide by every i up to √n (LE-3)',
  d:'A number n is prime when nothing from 2 up to its square root divides it, so test i = 2, 3, … while i*i <= n and stop at the first remainder 0. For n = 29 the remainders 29 % 2, % 3, % 4, % 5 are 1, 2, 1, 4: none is zero, so 29 is prime. For n = 15 the remainder 15 % 3 is 0, so the loop breaks: 15 is not prime and the later tests never run. Remember that 1 is not prime and 2 is.',
  draw(B,i){
   const DX=[-2.6,-.9,.8,2.5];
   PP_b(B,-.3,2.1,'Loop i = 2, 3, … while i·i ≤ n   (i·i ≤ n ⇔ i ≤ √n)',{sz:17});
   PP_cell(B,-5.2,.8,1.6,1.0,.8,'29',COL.blue,{sz:20});PP_tx(B,-5.2,1.6,'n',{sz:15,c:COL.gray});
   ['29 % 2','29 % 3','29 % 4','29 % 5'].forEach((s,k)=>{PP_cell(B,DX[k],.8,1.3,1.0,.6,['1','2','1','4'][k],COL.teal,{sz:18});PP_tx(B,DX[k],1.6,s,{sz:14})});
   PP_b(B,4.8,1.0,'prime ✓',{sz:20,c:COL.green});PP_tx(B,4.8,.45,'no remainder is 0',{sz:14,c:COL.gray});
   PP_cell(B,-5.2,-1.4,1.6,1.0,.8,'15',COL.blue,{sz:20});PP_tx(B,-5.2,-.6,'n',{sz:15,c:COL.gray});
   PP_cell(B,-2.6,-1.4,1.3,1.0,.6,'1',COL.teal,{sz:18});PP_tx(B,-2.6,-.6,'15 % 2',{sz:14});
   PP_cell(B,-.9,-1.4,1.3,1.0,.6,'0',COL.red,{sz:18});PP_tx(B,-.9,-.6,'15 % 3',{sz:14,c:COL.red,b:1});
   [.8,2.5].forEach(x=>{PP_card(B,x,-1.4,1.3,1.0,COL.gray,.08);PP_tx(B,x,-1.4,'—',{sz:18,c:COL.gray});PP_tx(B,x,-.6,'not run',{sz:14,c:COL.gray})});
   PP_b(B,4.8,-1.2,'not prime ✗',{sz:20,c:COL.red});PP_tx(B,4.8,-1.75,'3 divides 15 → break',{sz:14,c:COL.gray});
   PP_tx(B,0,-3.0,'for (i = 2; i*i <= n; i++)  if (n % i == 0) { isPrime = 0; break; }',{sz:16,b:1});
   PP_tx(B,0,-3.6,'1 is not prime; 2 is.  Stop at the first divisor that divides n.',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const u=t%6;if(u<4){const k=Math.floor(u),x=DX[k]+ (u-k<.5?0:0);b.D([DX[k],.8,.5],.15,{f:COL.red});PP_ring(b,DX[k],.8,1.4,1.1,COL.ink,2.5)}
    else{const k=Math.min(1,Math.floor((u-4)/1));b.D([DX[k],-1.4,.5],.15,{f:COL.red});PP_ring(b,DX[k],-1.4,1.4,1.1,COL.ink,2.5);if(k===1)PP_ring(b,DX[1],-1.4,1.4,1.1,COL.red,3)}});
  }},
 {tp:2,t:'Primes up to N: a loop inside a loop (LE-3)',
  d:'To list the primes up to N, put the prime test inside an outer loop: for every n from 2 to N, try the divisors i with i*i <= n. If one of them divides n, cross n out; whatever survives is prime. For N = 20 that leaves 2, 3, 5, 7, 11, 13, 17 and 19: eight primes out of nineteen numbers. Exam point: this is two nested loops, and every crossed-out number is crossed out by a smaller prime.',
  draw(B,i){
   const isP=n=>{for(let q=2;q*q<=n;q++)if(n%q===0)return false;return n>1},fac=n=>{for(let q=2;q<=n;q++)if(n%q===0)return q};
   PP_b(B,0,2.1,'N = 20: test every n from 2 to N',{sz:17});
   for(let n=2;n<=20;n++){const x=-5.4+(n-2)*.6,p=isP(n);PP_card(B,x,.5,.52,.62,p?COL.green:COL.gray,p?.3:.15);PP_tx(B,x,.5,''+n,{sz:14,b:1});
    if(!p){PP_line(B,x-.18,.32,x+.18,.68,COL.red,1.6);PP_line(B,x-.18,.68,x+.18,.32,COL.red,1.6);PP_tx(B,x,-.02,'÷'+fac(n),{sz:13,c:COL.red})}}
   PP_card(B,-3.0,-1.6,5.6,2.6,COL.teal,.1);PP_tx(B,-3.0,-.6,'for (n = 2; n <= N; n++)',{b:1,c:COL.teal,sz:16});
   PP_card(B,-3.0,-1.95,4.6,1.8,COL.gold,.12);PP_tx(B,-3.0,-1.3,'for (i = 2; i*i <= n; i++)',{b:1,c:COL.gold,sz:15});
   PP_tx(B,-3.0,-1.95,'if (n % i == 0) → n is not prime',{sz:15});PP_tx(B,-3.0,-2.5,'survives every i → print n',{sz:15,c:COL.green,b:1});
   PP_b(B,3.9,-.8,'primes up to 20',{sz:17,c:COL.green});PP_tx(B,3.9,-1.4,'2  3  5  7  11  13  17  19',{sz:17,b:1,c:COL.teal});
   PP_tx(B,3.9,-2.0,'8 primes out of 19 numbers',{sz:15,c:COL.gray});PP_tx(B,3.9,-2.6,'each crossed number is hit by a smaller prime',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/.35)%20;for(let n=2;n<2+k;n++){if(isP(n))PP_ring(b,-5.4+(n-2)*.6,.5,.62,.72,COL.gold,2.5)}b.D([-5.4+k*.6,1.15,0],.13,{f:COL.red})});
  }},
 {tp:2,t:'Fibonacci trace: next = a + b, then shift (LE-3)',
  d:'Fibonacci needs three variables and a fixed order: next = a + b, then shift with a = b and b = next. The table traces six turns starting from a = 1, b = 1: next runs 2, 3, 5, 8, 13, 21 and the printed series is 1, 1, 2, 3, 5, 8, 13. Trap: compute next before touching a, and write a = b before b = next, otherwise the old a is lost or b is doubled.',
  draw(B,i){
   const T={a:[1,1,2,3,5,8],b:[1,2,3,5,8,13],n:[2,3,5,8,13,21]},CX=k=>1.6+k*.8;
   PP_b(B,-3.2,2.1,'Three variables, one fixed order',{sz:17,c:COL.teal});
   PP_cell(B,-5.0,.6,1.3,.8,.8,'1',COL.teal,{sz:20});PP_tx(B,-5.0,1.35,'a',{sz:16,b:1});
   PP_cell(B,-3.3,.6,1.3,.8,.8,'1',COL.gold,{sz:20});PP_tx(B,-3.3,1.35,'b',{sz:16,b:1});
   PP_cell(B,-1.0,.6,1.6,.8,.8,'2',COL.red,{sz:20});PP_tx(B,-1.0,1.35,'next',{sz:16,b:1,c:COL.red});
   PP_tx(B,-4.15,.6,'+',{sz:20,b:1});PP_tx(B,-2.15,.6,'=',{sz:20,b:1});
   PP_arr(B,-3.3,0,-5.0,0,COL.gold,2.2);PP_tx(B,-4.15,-.35,'a = b',{sz:14,c:COL.gold,b:1});
   PP_arr(B,-1.0,-.75,-3.3,-.75,COL.red,2.2);PP_tx(B,-2.15,-1.1,'b = next',{sz:14,c:COL.red,b:1});
   // trace table
   PP_tx(B,.5,1.9,'step',{sz:14,c:COL.gray,a:'right'});for(let k=0;k<6;k++)PP_tx(B,CX(k),1.9,''+(k+1),{sz:14,c:COL.gray});
   [['a',T.a,1.3,COL.teal],['b',T.b,.7,COL.gold],['next',T.n,.1,COL.red]].forEach(([l,r,y,c])=>{PP_tx(B,.5,y,l,{sz:15,b:1,a:'right',c});r.forEach((v,k)=>{PP_card(B,CX(k),y,.7,.5,c,.15);PP_tx(B,CX(k),y,''+v,{sz:15,b:1})})});
   PP_tx(B,.5,-.6,'prints',{sz:14,c:COL.gray,a:'right'});[1,1,2,3,5,8,13].forEach((v,k)=>{PP_card(B,1.2+k*.75,-.6,.62,.5,COL.green,.2);PP_tx(B,1.2+k*.75,-.6,''+v,{sz:15,b:1})});
   PP_card(B,-.5,-2.6,8.6,1.5,COL.gray,.08);PP_tx(B,-.5,-2.15,'a = 1;  b = 1;',{sz:15,b:1});
   PP_tx(B,-.5,-2.7,'for (i = 3; i <= n; i++) { next = a + b;  a = b;  b = next; }',{sz:15,b:1});
   PP_tx(B,-.5,-3.25,'Trap: compute next first; swapping the last two statements doubles b.',{sz:15,b:1,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.1)%7,s=Math.min(5,k);
    [1.3,.7,.1].forEach(y=>PP_ring(b,CX(s),y,.8,.6,COL.ink,2.5));b.D([1.2+Math.min(6,k)*.75,-.6,0],.13,{f:COL.red});
    const ph=Math.floor(t/.55)%2;PP_ring(b,ph?-5.0:-1.0,.6,ph?1.5:1.8,1.0,COL.red,ph?2.5:2)});
  }}
];

PACK['pps:1']=[
 {tp:0,t:'Linear search and average in one walk (LE-4)',
  d:'Linear search compares the key with a[0], a[1], … and stops at the first match: here 4 is found at index 3 after four comparisons, and the cells after it are never examined. The average needs the sum of every element divided by n. Trap: 40 / 6 is 6 in int arithmetic; write (float)sum / n to get 6.67.',
  draw(B,i){
   const v=[7,3,9,4,12,5],X=k=>-4.0+k*1.62;
   PP_cell(B,-5.9,1.0,1.4,1.0,.9,'4',COL.red,{sz:20});PP_tx(B,-5.9,1.75,'key',{sz:15,b:1,c:COL.red});
   v.forEach((x,k)=>{PP_cell(B,X(k),1.0,1.35,1.0,.9,x,COL.gold,{sz:20});PP_tx(B,X(k),.3,'['+k+']',{sz:14,c:COL.gray})});
   PP_tx(B,-5.9,-.55,'compare',{sz:14,c:COL.gray});PP_tx(B,-5.9,-1.45,'sum',{sz:14,c:COL.gray});
   ['7 ≠ 4','3 ≠ 4','9 ≠ 4','4 = 4 ✓','—','—'].forEach((s,k)=>{const hit=k===3;PP_card(B,X(k),-.55,1.4,.5,hit?COL.green:COL.gray,hit?.4:.12);PP_tx(B,X(k),-.55,s,{sz:14,b:1,c:hit?COL.green:(k>3?COL.gray:COL.ink)})});
   [7,10,19,23,35,40].forEach((s,k)=>{PP_card(B,X(k),-1.45,1.4,.5,COL.teal,.18);PP_tx(B,X(k),-1.45,''+s,{sz:15,b:1})});
   PP_b(B,0,-2.45,'found at index 3 after 4 comparisons',{sz:17,c:COL.green});
   PP_b(B,0,-3.05,'average = (float)sum / n = 40 / 6 = 6.67',{sz:17,c:COL.teal});
   PP_tx(B,0,-3.65,'sum / n alone gives 6: int ÷ int truncates.',{sz:15,c:COL.red,b:1});
   B.dyn((t,b)=>{const k=Math.floor(t/.9)%8;if(k<6){b.D([X(k),1.75,0],.14,{f:COL.red});PP_ring(b,X(k),-1.45,1.5,.6,COL.teal,2.5);if(k<4)PP_ring(b,X(k),-.55,1.5,.6,COL.ink,2.5)}
    if(k>=3){PP_ring(b,X(3),1.0,1.45,1.1,COL.green,3)}});
  }},
 {tp:1,t:'Transpose: rows become columns across the diagonal (LE-5)',
  d:'The transpose swaps rows with columns: B[j][i] = A[i][j], so the entry in row i, column j moves to row j, column i. The main diagonal, top-left to bottom-right, does not move; the other entries mirror across it: 2 and 4, 3 and 7, 6 and 8 trade places. A matrix that equals its own transpose is symmetric. Exam point: write the double loop with the two indices exchanged.',
  draw(B,i){
   const A=[[1,2,3],[4,5,6],[7,8,9]],c=.86,ax=-5.6,bx=2.1,yy=r=>1.75-r*c;
   for(let r=0;r<3;r++)for(let q=0;q<3;q++){const d=r===q;PP_card(B,ax+q*c,yy(r),.76,.76,d?COL.gold:COL.teal,d?.45:.2);PP_tx(B,ax+q*c,yy(r),''+A[r][q],{sz:17,b:1});
    PP_card(B,bx+q*c,yy(r),.76,.76,d?COL.gold:COL.red,d?.45:.2);PP_tx(B,bx+q*c,yy(r),''+A[q][r],{sz:17,b:1})}
   PP_b(B,ax+c,2.6,'A',{sz:18});PP_b(B,bx+c,2.6,'Aᵀ  (transpose)',{sz:18,c:COL.red});
   [[0,1,COL.teal],[0,2,COL.pink],[1,2,COL.blue]].forEach(([r,q,cl])=>PP_arr(B,ax+q*c+.42,yy(r)-.05,bx+r*c-.42,yy(q)+.05,cl,2,[6,4]));
   PP_b(B,-1.55,2.6,'B[j][i] = A[i][j]',{sz:17,c:COL.red});
   PP_tx(B,0,-.7,'gold diagonal stays: 1, 5, 9',{sz:14,c:COL.gold,b:1});PP_tx(B,0,-1.25,'the other six swap in pairs',{sz:14,c:COL.gray});
   PP_card(B,-3.4,-3.2,5.4,2.0,COL.gray,.08);
   PP_tx(B,-5.6,-2.7,'for (i = 0; i < 3; i++)',{sz:16,b:1,a:'left'});PP_tx(B,-5.1,-3.25,'for (j = 0; j < 3; j++)',{sz:16,b:1,a:'left'});PP_tx(B,-4.6,-3.8,'B[j][i] = A[i][j];',{sz:16,b:1,a:'left',c:COL.red});
   PP_b(B,3.6,-1.3,'symmetric matrix: A = Aᵀ',{sz:16,c:COL.green});
   [[1,2],[2,1]].forEach((r,q)=>r.forEach((v,k)=>{PP_card(B,3.0+k*.7,-2.8+q*.7,.6,.6,q===k?COL.gold:COL.green,q===k?.4:.25);PP_tx(B,3.0+k*.7,-2.8+q*.7,''+v,{sz:15,b:1})}));
   PP_tx(B,5.3,-2.45,'same on both',{sz:14,c:COL.gray});PP_tx(B,5.3,-3.0,'sides of the diagonal',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%3,P=[[0,1],[0,2],[1,2]][k];PP_ring(b,ax+P[1]*c,yy(P[0]),.9,.9,COL.ink,3);PP_ring(b,bx+P[0]*c,yy(P[1]),.9,.9,COL.ink,3);
    b.D(v3.lerp([ax+P[1]*c+.42,yy(P[0])-.05,0],[bx+P[0]*c-.42,yy(P[1])+.05,0],(t/1.4)%1),.13,{f:COL.red})});
  }},
 {tp:1,t:'Matrix multiplication with numbers: C = A × B (LE-5)',
  d:'Each entry of the product is one row of A multiplied element by element with one column of B and then added: C[i][j] = Σ A[i][k] × B[k][j]. For the first cell, row 0 of A = (1, 2) meets column 0 of B = (5, 7): 1×5 + 2×7 = 19. Doing this for all four cells gives C with rows (19, 22) and (43, 50). Remember the three nested loops i, j, k, and that the inner orders must match.',
  draw(B,i){
   const c=.95,cell=(x,y,v,cl,sz)=>{PP_card(B,x,y,.85,.85,cl,.25);PP_tx(B,x,y,''+v,{sz:sz||18,b:1})};
   [[1,2],[3,4]].forEach((r,q)=>r.forEach((v,k)=>cell(-5.3+k*c,1.75-q*c,v,COL.teal)));
   [[5,6],[7,8]].forEach((r,q)=>r.forEach((v,k)=>cell(-2.6+k*c,1.75-q*c,v,COL.gold)));
   [[19,22],[43,50]].forEach((r,q)=>r.forEach((v,k)=>cell(.3+k*c,1.75-q*c,v,COL.red)));
   PP_b(B,-4.8,2.4,'A (2×2)',{sz:16,c:COL.teal});PP_b(B,-2.1,2.4,'B (2×2)',{sz:16,c:COL.gold});PP_b(B,.8,2.4,'C = A × B',{sz:16,c:COL.red});
   PP_tx(B,-3.7,1.3,'×',{sz:22,b:1});PP_tx(B,-1.0,1.3,'=',{sz:22,b:1});
   PP_b(B,4.7,2.4,'each cell = row · column',{sz:15,c:COL.gray});
   ['C[0][0] = 1·5 + 2·7 = 19','C[0][1] = 1·6 + 2·8 = 22','C[1][0] = 3·5 + 4·7 = 43','C[1][1] = 3·6 + 4·8 = 50'].forEach((s,k)=>PP_tx(B,4.7,1.95-k*.55,s,{sz:14,b:1}));
   PP_card(B,-1.0,-2.4,9.0,2.5,COL.teal,.08);PP_card(B,-1.0,-2.7,7.4,1.9,COL.gold,.1);PP_card(B,-1.0,-3.0,5.8,1.3,COL.red,.1);
   PP_tx(B,-5.0,-1.55,'for (i = 0; i < 2; i++)     ← rows of A',{sz:15,b:1,a:'left',c:COL.teal});
   PP_tx(B,-4.2,-2.1,'for (j = 0; j < 2; j++)  ← columns of B',{sz:15,b:1,a:'left',c:COL.gold});
   PP_tx(B,-3.4,-2.7,'for (k = 0; k < 2; k++)',{sz:15,b:1,a:'left',c:COL.red});PP_tx(B,-3.4,-3.25,'C[i][j] += A[i][k] * B[k][j];',{sz:15,b:1,a:'left'});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4,ii=Math.floor(k/2),j=k%2;PP_ring(b,-5.3+c/2,1.75-ii*c,2.1,.95,COL.teal,3);PP_ring(b,-2.6+j*c,1.75-c/2,.95,2.1,COL.gold,3);
    PP_ring(b,.3+j*c,1.75-ii*c,.95,.95,COL.red,3);PP_ring(b,4.7,1.95-k*.55,3.4,.5,COL.ink,2.5)});
  }},
 {tp:2,t:'Pointer arithmetic: p + 1 moves by sizeof(type) (LE-6)',
  d:'A pointer stores an address, and adding 1 moves it to the next element, not to the next byte: for int a[], a + 1 is 4 bytes on; for char s[] it is 1 byte. That is why a[i] is the same as *(a + i): the compiler multiplies i by the element size. Read the addresses: &a[1] is 1004 and &a[2] is 1008, while &s[1] is 2001. Trap: *(p + 2) is a[2], not two bytes past p.',
  draw(B,i){
   const X=k=>-3.1+k*1.75;
   PP_b(B,-5.7,1.1,'int a[4]',{sz:16,c:COL.teal});PP_tx(B,-5.7,.45,'4 bytes each',{sz:13,c:COL.gray});
   [10,20,30,40].forEach((v,k)=>{PP_cell(B,X(k),1.0,1.4,.9,.7,v,COL.teal,{sz:18});PP_tx(B,X(k),.3,'&a['+k+'] = '+(1000+4*k),{sz:13,c:COL.gray});PP_tx(B,X(k),2.1,'a + '+k,{sz:13,c:COL.red,b:1})});
   PP_b(B,-5.7,-1.9,'char s[4]',{sz:16,c:COL.gold});PP_tx(B,-5.7,-2.55,'1 byte each',{sz:13,c:COL.gray});
   ['C','a','t','\\0'].forEach((v,k)=>{PP_cell(B,X(k),-1.9,1.4,.9,.7,v,COL.gold,{sz:18,tc:k===3?COL.red:COL.ink});PP_tx(B,X(k),-2.6,'&s['+k+'] = '+(2000+k),{sz:13,c:COL.gray});PP_tx(B,X(k),-1.15,'s + '+k,{sz:13,c:COL.red,b:1})});
   PP_b(B,0,-3.5,'a[i]  ≡  *(a + i)  ≡  *(p + i):  index i means address + i × sizeof(type)',{sz:16});
   PP_tx(B,0,-4.05,'Trap: *(p + 2) is a[2], 8 bytes past p for an int, not 2 bytes.',{sz:15,b:1,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1)%4;b.D([X(k),2.45,0],.13,{f:COL.red});b.D([X(k)+.62,-1.15,0],.1,{f:COL.red});
    PP_ring(b,X(k),1.0,1.5,1.0,COL.red,3);PP_ring(b,X(k),-1.9,1.5,1.0,COL.red,3)});
  }},
 {tp:2,t:'Reverse a string in place: swap both ends (LE-6)',
  d:'To reverse a C string in place, set i to the first character and j to the last one (strlen(s) − 1, because the terminating \\0 stays where it is), swap s[i] and s[j], then move i forward and j backward. CODE becomes EODC after the first swap and EDOC after the second; then i and j have crossed and the loop stops. Exam point: the condition is i < j, and the \\0 is never swapped.',
  draw(B,i){
   const X=k=>-3.7+k*1.45,rows=[['start',['C','O','D','E'],-1,-1],['after swap 1',['E','O','D','C'],0,3],['after swap 2 → EDOC',['E','D','O','C'],1,2]],RY=[1.9,.5,-.9];
   rows.forEach((r,q)=>{const y=RY[q];PP_b(B,-6.0,y,r[0],{sz:14,c:q===2?COL.green:COL.gray});r[1].forEach((ch,k)=>PP_cell(B,X(k),y,1.25,.85,.6,ch,k===r[2]||k===r[3]?COL.red:COL.gold,{sz:19}));PP_cell(B,X(4),y,1.25,.85,.6,'\\0',COL.gray,{sz:17,tc:COL.red});
    if(q>0)[r[2],r[3]].forEach(k=>PP_tx(B,X(k),y+.75,k===r[2]?'i':'j',{sz:14,b:1,c:COL.red}))});
   PP_tx(B,X(0),2.65,'i',{sz:14,b:1,c:COL.red});PP_tx(B,X(3),2.65,'j',{sz:14,b:1,c:COL.red});
   PP_card(B,4.7,.5,3.3,3.0,COL.gray,.08);
   PP_tx(B,3.3,1.6,'len = strlen(s);  // 4',{sz:14,a:'left',b:1});PP_tx(B,3.3,1.05,'i = 0;  j = len - 1;',{sz:14,a:'left',b:1});PP_tx(B,3.3,.5,'while (i < j) {',{sz:14,a:'left',b:1});
   PP_tx(B,3.6,-.05,'swap(s[i], s[j]);',{sz:14,a:'left',b:1,c:COL.red});PP_tx(B,3.6,-.6,'i++;  j--;',{sz:14,a:'left',b:1});PP_tx(B,3.3,-1.05,'}',{sz:14,a:'left',b:1});
   PP_b(B,0,-2.35,'for (i = 0, j = len-1; i < j; i++, j--)  swap(s[i], s[j]);',{sz:16});
   PP_tx(B,0,-2.95,'strlen counts the letters only: "CODE" has length 4; the \\0 is extra.',{sz:15});
   PP_tx(B,0,-3.5,'Odd length: i and j meet in the middle. Even length: they cross.',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const q=Math.floor(t/1.6)%3,r=rows[q],y=RY[q];if(q===0){[0,3].forEach(k=>PP_ring(b,X(k),y,1.35,.95,COL.red,3))}else [r[2],r[3]].forEach(k=>PP_ring(b,X(k),y,1.35,.95,COL.red,3));
    PP_ring(b,X(4),y,1.35,.95,COL.gray,2.5)});
  }},
 {tp:2,t:'Count vowels and consonants: sort each letter (LE-6)',
  d:'Walk the string one character at a time up to the \\0 and sort each one: if the lower-case letter is a, e, i, o or u it is a vowel; any other letter is a consonant. In PROGRAM the vowels are the O and the A (2) and the consonants are P, R, G, R, M (5). Trap: digits, spaces and punctuation are neither, so test isalpha(c) before counting a consonant, and use tolower so that A and a are treated alike.',
  draw(B,i){
   const s='PROGRAM',X=k=>-3.0+k*1.15,isV=c=>'aeiou'.includes(c.toLowerCase());let nv=0,nc=0;
   s.split('').forEach((ch,k)=>{const v=isV(ch);PP_cell(B,X(k),1.9,1.0,.9,.6,ch,v?COL.teal:COL.gold,{sz:18});const tx=v?-2.8+(nv++)*.9:2.0+(nc++)*.7;PP_arr(B,X(k),1.4,tx,-.4,v?COL.teal:COL.gold,1.6,[5,4])});
   PP_cell(B,X(7),1.9,1.0,.9,.6,'\\0',COL.gray,{sz:17,tc:COL.red});PP_tx(B,X(7),2.7,'stop here',{sz:13,c:COL.red,b:1});
   PP_cell(B,-2.4,-1.1,3.2,1.3,1.0,'O    A',COL.teal,{sz:18});PP_b(B,-2.4,-2.45,'vowels: 2',{sz:17,c:COL.teal});
   PP_cell(B,2.6,-1.1,3.8,1.3,1.0,'P  R  G  R  M',COL.gold,{sz:17});PP_b(B,2.6,-2.45,'consonants: 5',{sz:17,c:COL.gold});
   PP_tx(B,0,-3.6,"c = tolower(s[i]);   if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u') v++;",{sz:15,b:1});
   PP_tx(B,0,-4.15,'else if (isalpha(c)) k++;   // letters only: not digits or spaces',{sz:15,b:1,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/.8)%8;if(k>6)return;const v=isV(s[k]);b.D(v3.lerp([X(k),1.4,0],[X(k),-.45,0],(t/.8)%1),.13,{f:v?COL.teal:COL.gold});PP_ring(b,X(k),1.9,1.1,1.0,COL.ink,2.5)});
  }},
 {tp:2,t:'strcpy, strlen, strcmp: what the string library does',
  d:'strcpy(dst, src) copies src into dst one character at a time and copies the terminating \\0 as well, so dst must be large enough: a char d[10] holds 9 letters plus the \\0. strlen stops at the \\0 and does not count it, so strlen("CAT") is 3. strcmp(a, b) returns 0 when the strings are equal, so the test for equality is if (strcmp(a, b) == 0). Trap: if (strcmp(a, b)) is true when they differ.',
  draw(B,i){
   const X=k=>-4.0+k*1.45,src=['C','A','T','\\0'];
   PP_b(B,-5.6,1.5,'src',{sz:16,c:COL.teal});PP_b(B,-5.6,-.2,'dst',{sz:16,c:COL.gold});
   src.forEach((ch,k)=>{PP_cell(B,X(k),1.5,1.25,.85,.6,ch,COL.teal,{sz:18,tc:k===3?COL.red:COL.ink});PP_cell(B,X(k),-.2,1.25,.85,.6,ch,COL.gold,{sz:18,tc:k===3?COL.red:COL.ink,a:.18});PP_arr(B,X(k),1.02,X(k),.25,COL.gray,1.8,[5,4])});
   PP_tx(B,X(3),2.25,'copied too',{sz:13,c:COL.red,b:1});
   PP_card(B,-3.8,-1.4,6.0,.7,COL.pink,.12);PP_tx(B,-3.8,-1.4,'strlen(src) = 3   (the \\0 is not counted)',{sz:15,b:1,c:COL.pink});
   PP_card(B,3.9,.8,4.4,2.7,COL.gray,.08);PP_b(B,3.9,1.75,'strcmp(a, b)',{sz:17});
   PP_tx(B,3.9,1.15,'returns 0  ⇔  a and b are equal',{sz:15,b:1});PP_tx(B,3.9,.55,'< 0: a comes before b  (abc, abd)',{sz:14,c:COL.gray});PP_tx(B,3.9,.05,'> 0: a comes after b',{sz:14,c:COL.gray});
   PP_tx(B,3.9,-.6,'equal?  if (strcmp(a,b) == 0)',{sz:15,b:1,c:COL.green});
   PP_b(B,0,-2.4,'Trap: if (strcmp(a, b)) is true when they DIFFER.',{sz:17,c:COL.red});
   PP_tx(B,0,-3.05,'dst must have room: char d[10] holds 9 letters + the \\0.',{sz:15});
   PP_tx(B,0,-3.65,'strcat(dst, src) appends src to the end of dst and also needs the room.',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/.8)%4,u=(t/.8)%1;b.D(v3.lerp([X(k),1.5,.4],[X(k),-.2,.4],u),.14,{f:COL.red});PP_ring(b,X(k),1.5,1.35,.95,COL.ink,2.5)});
  }}
];

PACK['pps:2']=[
 {tp:0,t:'GCD by Euclid: recursion trace of gcd(48, 18) (LE-7)',
  d:'Euclid\'s rule is gcd(a, b) = gcd(b, a mod b), and the recursion stops when b is 0: the answer is then a. Follow the frames: gcd(48, 18) computes 48 % 18 = 12 and calls gcd(18, 12), which calls gcd(12, 6), which calls gcd(6, 0). There b is 0, so 6 is returned and handed back unchanged through every frame. The iterative version does the same steps in a while loop and needs no stack.',
  draw(B,i){
   const F=[[48,18,12],[18,12,6],[12,6,0],[6,0,null]],Y=[1.6,.7,-.2,-1.1];
   PP_b(B,-3.3,2.35,'Recursion: one frame per call',{sz:16,c:COL.teal});
   F.forEach((f,k)=>{const y=Y[k],base=f[1]===0;PP_cell(B,-3.3,y,4.8,.6,1.2,base?'gcd(6, 0):  b == 0 → return 6':'gcd('+f[0]+', '+f[1]+'):  '+f[0]+' % '+f[1]+' = '+f[2],base?COL.red:COL.teal,{sz:15,a:base?.45:.25});
    if(k<3)PP_arr(B,-3.3,y-.32,-3.3,Y[k+1]+.32,COL.ink,2)});
   PP_tx(B,-5.9,.7,'calls ↓',{sz:13,c:COL.gray});PP_tx(B,-5.9,-.2,'returns ↑',{sz:13,c:COL.red});
   PP_b(B,2.9,2.35,'Iteration: one frame, a while loop',{sz:16,c:COL.gold});
   PP_card(B,2.9,1.05,4.4,2.2,COL.gray,.08);
   PP_tx(B,1.0,1.8,'while (b != 0) {',{sz:14,a:'left',b:1});PP_tx(B,1.3,1.3,'r = a % b;',{sz:14,a:'left',b:1});PP_tx(B,1.3,.8,'a = b;',{sz:14,a:'left',b:1});PP_tx(B,1.3,.3,'b = r;',{sz:14,a:'left',b:1});PP_tx(B,1.0,-.2,'}',{sz:14,a:'left',b:1});
   const P=[[48,18],[18,12],[12,6],[6,0]],PX=k=>.4+k*1.5;
   P.forEach((p,k)=>{PP_cell(B,PX(k),-1.0,1.3,.6,.5,p[0]+', '+p[1],k===3?COL.red:COL.gold,{sz:14});if(k<3)PP_arr(B,PX(k)+.68,-1.0,PX(k+1)-.68,-1.0,COL.gold,2)});
   PP_tx(B,6.1,-1.0,'→ 6',{sz:16,b:1,c:COL.red});
   PP_b(B,0,-2.6,'Recursive form: if (b == 0) return a;  else return gcd(b, a % b);',{sz:16});
   PP_tx(B,0,-3.15,'The base case (b == 0) is compulsory: without it the calls never stop and the stack overflows.',{sz:15});
   PP_tx(B,0,-3.7,'gcd(48, 18) = 6: the largest number that divides both 48 and 18 exactly.',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%6;if(k<4){b.D([-5.4,Y[k],.7],.14,{f:COL.teal});PP_ring(b,-3.3,Y[k],5.0,.8,COL.ink,2.5)}
    else{const q=3-(k-4);PP_ring(b,-3.3,Y[q],5.0,.8,COL.red,3);b.D([-1.0,Y[q],.7],.14,{f:COL.red})}});
  }},
 {tp:0,t:'Factorial two ways: loop trace versus recursion stack (LE-7)',
  d:'Iteration repeats one line inside a single frame: f = 1, then for i = 2 to n multiply f by i; for n = 5 the trace of f reads 2, 6, 24, 120. Recursion splits the problem: factorial(5) = 5 × factorial(4), down to the base case factorial(0) = 1, and the multiplications happen on the way back: 1, 1, 2, 6, 24, 120. Both give 120, but the loop uses one frame while the recursion uses one frame per call.',
  draw(B,i){
   PP_b(B,-3.3,2.35,'Iteration: one frame, a loop',{sz:16,c:COL.teal});
   PP_cell(B,-3.0,1.5,5.2,.7,1.0,'f = 1;   for (i = 2; i <= 5; i++)  f = f * i;',COL.teal,{sz:14});
   const X=k=>-4.6+k*1.1;PP_tx(B,-5.9,.3,'i',{sz:15,b:1,c:COL.gray});PP_tx(B,-5.9,-.35,'f',{sz:15,b:1,c:COL.gray});
   [2,3,4,5].forEach((v,k)=>{PP_card(B,X(k),.3,.95,.5,COL.blue,.2);PP_tx(B,X(k),.3,''+v,{sz:15,b:1})});
   [2,6,24,120].forEach((v,k)=>{PP_card(B,X(k),-.35,.95,.5,COL.teal,.25);PP_tx(B,X(k),-.35,''+v,{sz:15,b:1})});
   PP_tx(B,-.6,-.35,'= 5! = 120',{sz:15,b:1,c:COL.green,a:'left'});
   PP_b(B,3.0,2.35,'Recursion: a frame per call',{sz:16,c:COL.gold});
   const fr=['factorial(5)','factorial(4)','factorial(3)','factorial(2)','factorial(1)','factorial(0) = 1'];
   fr.forEach((s,k)=>{const y=1.85-k*.45;PP_card(B,2.6,y,3.0,.38,k===5?COL.red:COL.gold,k===5?.45:.2);PP_tx(B,2.6,y,s,{sz:14,b:1,c:k===5?COL.red:COL.ink})});
   PP_tx(B,5.3,2.1,'returns',{sz:13,c:COL.gray});[120,24,6,2,1,1].forEach((v,k)=>{PP_card(B,5.3,1.85-k*.45,1.4,.38,COL.green,.2);PP_tx(B,5.3,1.85-k*.45,''+v,{sz:14,b:1,c:COL.green})});
   PP_b(B,-2.0,-1.0,'Same answer, different cost',{sz:15,c:COL.gray});
   [['memory','one frame, O(1)','one frame per call, O(n)'],['stops when','i > n','base case n == 0'],['risk','off-by-one error','no base case → stack overflow']].forEach((r,k)=>{const y=-1.95-k*.6;PP_tx(B,-3.0,y,r[1],{sz:14,b:1,c:COL.teal});PP_tx(B,0,y,r[0],{sz:14,b:1,c:COL.gray});PP_tx(B,3.4,y,r[2],{sz:14,b:1,c:COL.gold})});
   PP_tx(B,-2.0,-4.15,'Both need a stopping rule: a loop test or a base case.',{sz:14});
   B.dyn((t,b)=>{const k=Math.floor(t/.9)%8;if(k<4){PP_ring(b,X(k),-.35,1.0,.6,COL.ink,2.5);b.D([X(k),.8,0],.12,{f:COL.red})}else{const q=k-4;PP_ring(b,2.6,1.85-q*.45,3.1,.48,COL.red,3);PP_ring(b,5.3,1.85-q*.45,1.5,.48,COL.green,3)}});
  }},
 {tp:1,t:'Swap through pointers: three assignments in order (LE-8)',
  d:'To swap two ints in C, send their addresses to the function and work through the pointers. The three lines must stay in this order: temp = *x saves the old a (5); *x = *y copies b into a, so a becomes 9; *y = temp writes the saved 5 into b. After the call a is 9 and b is 5. Trap: without temp the first assignment overwrites the old a, and both variables end up equal.',
  draw(B,i){
   const R=[['before the call',['5','9','?'],[]],['temp = *x;',['5','9','5'],[2]],['*x = *y;',['9','9','5'],[0]],['*y = temp;',['9','5','5'],[1]]],Y=[1.7,.7,-.3,-1.3],X=[-3.6,-2.2,-.8];
   R.forEach((r,q)=>{const y=Y[q];PP_b(B,-5.9,y,r[0],{sz:14,c:q===0?COL.gray:(q===3?COL.green:COL.red)});r[1].forEach((s,k)=>PP_cell(B,X[k],y,1.25,.7,.5,s,r[2].includes(k)?COL.red:(k===2?COL.gray:COL.gold),{sz:15,a:r[2].includes(k)?.5:.2}))});
   ['a','b','temp'].forEach((s,k)=>PP_tx(B,X[k],2.35,s,{sz:15,b:1,c:COL.gray}));
   PP_card(B,3.7,.3,4.8,4.2,COL.gray,.08);
   PP_tx(B,1.6,2.0,'void swap(int *x, int *y) {',{sz:14,a:'left',b:1});PP_tx(B,1.9,1.45,'int temp = *x;',{sz:14,a:'left',b:1});PP_tx(B,1.9,.9,'*x = *y;',{sz:14,a:'left',b:1});PP_tx(B,1.9,.35,'*y = temp;',{sz:14,a:'left',b:1});PP_tx(B,1.6,-.2,'}',{sz:14,a:'left',b:1});
   PP_tx(B,1.6,-.85,'swap(&a, &b);',{sz:15,a:'left',b:1,c:COL.green});PP_tx(B,1.6,-1.4,'// &a = address of a; *x = value there',{sz:13,a:'left',c:COL.gray});
   PP_b(B,0,-2.5,'&a is the address of a;  *x is the value stored at that address.',{sz:16});
   PP_tx(B,0,-3.1,'Trap: skip temp and the old a is lost: a and b both end as 9.',{sz:15,b:1,c:COL.red});
   B.dyn((t,b)=>{const q=Math.floor(t/1.4)%4;if(q===0){b.D([1.25,-.85,.3],.13,{f:COL.green});b.D([-5.9,1.7,0],.12,{f:COL.gray});return}const y=Y[q],k=R[q][2][0];PP_ring(b,X[k],y,1.35,.8,COL.ink,3);b.D([X[k],y+.75,.3],.12,{f:COL.red})});
  }},
 {tp:1,t:'Passing an array: the function edits the original (LE-8)',
  d:'When you pass an array, the function receives the address of its first element, not a copy, so arr[i] = 2 * arr[i] inside the function changes main\'s array: here double(a, 5) turns 1 2 3 4 5 into 2 4 6 8 10. Pass the length as a second parameter, because the function cannot see the size. Trap: inside the function sizeof(arr) is the size of a pointer (8 bytes), not of the array.',
  draw(B,i){
   const X=k=>-3.2+k*1.5;
   PP_card(B,-.3,1.5,10.4,2.0,COL.teal,.07);PP_b(B,-5.1,2.15,'main',{sz:14,c:COL.teal,a:'left'});
   [1,2,3,4,5].forEach((v,k)=>{PP_cell(B,X(k),1.3,1.2,.8,.6,v,COL.teal,{sz:17});PP_tx(B,X(k),.72,''+(1000+4*k),{sz:13,c:COL.gray})});
   PP_tx(B,-5.1,.72,'addresses',{sz:13,c:COL.gray,a:'left'});
   PP_card(B,1.2,-1.0,8.0,1.4,COL.gold,.1);PP_b(B,-2.4,-.6,'void double(int arr[], int n)',{sz:14,c:COL.gold,a:'left'});
   PP_cell(B,-1.5,-1.25,2.2,.6,.5,'arr = 1000',COL.red,{sz:14});PP_tx(B,.1,-1.25,'n = 5',{sz:14,b:1});PP_tx(B,.9,-1.25,'arr[i] = arr[i] * 2;',{sz:14,a:'left'});
   PP_arr(B,-2.4,-.95,X(0),.85,COL.red,2.6);PP_tx(B,-3.4,.1,'the address of a[0]',{sz:13,c:COL.red,b:1});
   PP_b(B,-5.1,-2.4,'after the call',{sz:14,c:COL.green,a:'left'});
   [2,4,6,8,10].forEach((v,k)=>PP_cell(B,X(k),-2.4,1.2,.8,.6,v,COL.green,{sz:17,a:.3}));
   PP_b(B,0,-3.75,'sizeof(arr) inside the function is 8 (a pointer), not 20 (five ints).',{sz:15,c:COL.red});
   PP_tx(B,0,-4.25,'A single int is copied unless you send its address: double(&a[0]) or double(&x).',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/.8)%7;if(k<5){b.D(v3.lerp([-1.5,-1.25,.3],[X(k),-2.4,.3],(t/.8)%1),.13,{f:COL.red});PP_ring(b,X(k),1.3,1.3,.9,COL.ink,2.5)}else PP_ring(b,X(k-5),-2.4,1.3,.9,COL.green,3)});
  }},
 {tp:1,t:'C++ references: call by reference, no pointers (LE-8)',
  d:'In C++ a reference parameter is another name for the caller\'s variable: with void set(int &x), x means a, so x = 9 writes into a directly and the call is simply set(a), with no addresses and no * operator. Compare: call by value copies (changes are lost), a pointer parameter stores the address (use & and *), a reference is an alias. Trap: a reference must be initialised and can never name another variable.',
  draw(B,i){
   const P=[[-4.2,'call by value','void set(int x)','x = 9 → a is still 5','set(a)   // a copy','x = 5  (copy)','copies the value',COL.gray],
            [0,'pointer parameter','void set(int *x)','*x = 9 → a becomes 9','set(&a)   // the address','x = &a','stores the address',COL.gold],
            [4.2,'C++ reference','void set(int &x)','x = 9 → a becomes 9','set(a)   // a nickname','','an alias for the box',COL.red]];
   P.forEach((p,k)=>{const x=p[0];PP_card(B,x,.4,3.9,4.2,p[6],.07);PP_b(B,x,2.2,p[1],{sz:15,c:p[6]});PP_tx(B,x,1.75,p[2],{sz:14,b:1});
    PP_cell(B,x,-.6,1.8,.8,.6,'5',COL.teal,{sz:17});PP_tx(B,x-.9,0,'a',{sz:14,b:1,c:COL.gray,a:'right'});
    if(k<2){PP_cell(B,x,.9,1.8,.8,.6,p[5],k===1?COL.gold:COL.gray,{sz:15});if(k===1)PP_arr(B,x,.45,x,-.15,COL.red,2.4)}
    else{PP_tx(B,x+.9,0,'x',{sz:14,b:1,c:COL.red,a:'left'});PP_ring(B,x,-.6,2.0,1.0,COL.red,2.5)}
    PP_tx(B,x,-1.35,p[3],{sz:13,b:1,c:k===0?COL.gray:COL.green});PP_tx(B,x,-1.9,p[4],{sz:13,b:1})});
   PP_b(B,0,-3.2,'A reference is a nickname: int &x = a;  from then on x and a are the same box.',{sz:15});
   PP_tx(B,0,-3.75,'It must be initialised when declared and cannot be re-seated to another variable.',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3;PP_ring(b,P[k][0],.4,4.0,4.3,COL.ink,3)});
  }}
];

PACK['pps:3']=[
 {tp:0,t:'Employee payroll: one struct, many records (LE-9)',
  d:'A structure is a form designed once and filled in many times: struct Employee groups an id, a name and the basic pay, and every employee is one variable of that type, e1, e2 or an array e[50]. The payroll fields follow from the basic pay, for example HRA = 20% of basic, DA = 10% of basic, gross = basic + HRA + DA, so 20000 gives 26000. Reach a member with the dot, e1.gross, or through a pointer with p->gross.',
  draw(B,i){
   PP_card(B,-5.0,.6,2.8,3.6,COL.blue,.1);PP_b(B,-5.0,2.1,'the form (type)',{sz:14,c:COL.blue});
   ['struct Employee {','  int id;','  char name[20];','  float basic;','};'].forEach((s,k)=>PP_tx(B,-6.2,1.55-k*.48,s,{sz:13,a:'left',b:1}));
   PP_arr(B,-3.55,.8,-3.05,.8,COL.blue,2.4);
   const CX=[-2.2,-.4,1.4,3.0,4.4,5.8],hd=['id','name','basic','hra 20%','da 10%','gross'],r1=['101','Asha','20000','4000','2000','26000'],r2=['102','Rahul','30000','6000','3000','39000'];
   hd.forEach((s,k)=>PP_tx(B,CX[k],1.75,s,{sz:14,b:1,c:COL.gray}));
   [['e1',.95,r1],['e2',.15,r2]].forEach(([l,y,r])=>{PP_tx(B,-3.4,y,l,{sz:15,b:1,c:COL.blue});r.forEach((v,k)=>PP_cell(B,CX[k],y,1.4,.55,.5,v,k>=3?COL.green:(k===2?COL.gold:COL.teal),{sz:14,a:k>=3?.4:.22}))});
   PP_b(B,0,-1.05,'hra = 0.20 * basic;   da = 0.10 * basic;   gross = basic + hra + da;',{sz:15,c:COL.green});
   PP_tx(B,0,-1.65,'e1.gross = 26000  (dot operator);   with a pointer: p->gross',{sz:14});
   PP_tx(B,-3.6,-2.75,'struct Employee e[50];  →  e[0], e[1], e[2] … e[49]',{sz:14,b:1,a:'left'});
   ['e[0]','e[1]','e[2]','…','e[49]'].forEach((s,k)=>{PP_card(B,-2.6+k*1.3,-3.35,1.1,.5,COL.blue,.2);PP_tx(B,-2.6+k*1.3,-3.35,s,{sz:13,b:1})});
   PP_tx(B,4.6,-3.35,'sizeof(struct Employee) ≥ 4 + 20 + 4',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%3;if(k===0)PP_ring(b,-5.0,.6,3.0,3.8,COL.ink,3);else{PP_ring(b,1.75,k===1?.95:.15,9.3,.75,COL.ink,3);b.D(v3.lerp([-3.6,.8,0],[-2.2,k===1?.95:.15,0],(t/1.4)%1),.13,{f:COL.red})}});
  }},
 {tp:0,t:'Union: one shared space, the last write wins (LE-9)',
  d:'A union gives all its members the same bytes, so only the member written last holds a meaningful value. After u.i = 65, reading u.f prints garbage; after u.f = 2.5 the bytes are overwritten and u.i reads as 1075838976, the bit pattern of 2.5 read as an int. sizeof(u) is the size of the largest member, here 4 bytes, where a struct with the same members usually needs 12. Unions save memory when one field is used at a time.',
  draw(B,i){
   const BX=[-4.4,-3.2,-2.0,-.8];
   PP_b(B,-2.6,2.55,'union U { int i; float f; char c; } u;',{sz:14,c:COL.gold});
   PP_tx(B,-2.6,2.15,'float f: all 4 bytes',{sz:13,c:COL.teal,b:1});PP_line(B,-5.0,1.95,-.2,1.95,COL.teal,2);PP_line(B,-5.0,2.05,-5.0,1.95,COL.teal,2);PP_line(B,-.2,2.05,-.2,1.95,COL.teal,2);
   PP_tx(B,-2.6,1.65,'int i: all 4 bytes',{sz:13,c:COL.blue,b:1});PP_line(B,-5.0,1.45,-.2,1.45,COL.blue,2);PP_line(B,-5.0,1.55,-5.0,1.45,COL.blue,2);PP_line(B,-.2,1.55,-.2,1.45,COL.blue,2);
   PP_tx(B,-2.6,1.15,'char c: byte 0 only',{sz:13,c:COL.red,b:1});PP_arr(B,-4.4,.95,-4.4,.72,COL.red,2);
   ['41','00','00','00'].forEach((v,k)=>PP_cell(B,BX[k],.2,1.1,.9,.6,v,COL.teal,{sz:16}));PP_tx(B,-5.4,.2,'after u.i = 65',{sz:13,a:'right',b:1});
   ['00','00','20','40'].forEach((v,k)=>PP_cell(B,BX[k],-1.0,1.1,.9,.6,v,COL.gold,{sz:16}));PP_tx(B,-5.4,-1.0,'after u.f = 2.5',{sz:13,a:'right',b:1});
   PP_tx(B,-2.6,-1.95,'the same 4 bytes, read as bytes (hex)',{sz:13,c:COL.gray});
   PP_arr(B,.1,.2,.1,-1.0,COL.red,2.4);PP_tx(B,1.2,-.4,'u.f = 2.5 overwrites',{sz:13,c:COL.red,b:1});
   PP_card(B,4.1,.6,3.8,3.0,COL.gray,.08);PP_b(B,4.1,1.8,'read the other member',{sz:14});
   PP_tx(B,4.1,1.2,'after u.i = 65:  u.f is garbage',{sz:13,b:1,c:COL.red});PP_tx(B,4.1,.65,'after u.f = 2.5:  u.i = 1075838976',{sz:13,b:1,c:COL.red});
   PP_tx(B,4.1,0,'sizeof(u) = 4  (largest member)',{sz:14,b:1,c:COL.gold});PP_tx(B,4.1,-.55,'same members in a struct: usually 12',{sz:13,c:COL.gray});
   PP_b(B,0,-2.5,'Only the member written last is valid.',{sz:16});
   PP_tx(B,0,-3.1,'Typical use: a tag field says which member is valid, e.g. kind == CIRCLE → read u.r.',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%2;PP_ring(b,-2.6,k?-1.0:.2,5.4,1.1,COL.ink,3);PP_ring(b,4.1,k?.65:1.2,3.9,.5,COL.red,2.5)});
  }},
 {tp:1,t:'Student record: struct → fprintf → file → fscanf (LE-10)',
  d:'A file lets records outlive the program. Open it with fopen and check for NULL, write each record as one line with fprintf, and call fclose so the buffered data really reaches the disk. Reading back uses fscanf with the same format and the address of each field. Trap: the format must match the fields: %d for an int, %s for a char array (no & needed), %f for a float.',
  draw(B,i){
   PP_b(B,-4.9,-.45,'struct Student s',{sz:15,c:COL.teal});
   PP_cell(B,-4.9,1.6,3.0,.6,.6,'roll = 101',COL.teal,{sz:14});PP_cell(B,-4.9,.9,3.0,.6,.6,'name = "Asha"',COL.teal,{sz:14});PP_cell(B,-4.9,.2,3.0,.6,.6,'marks = 88.5',COL.teal,{sz:14});
   B.X([-.3,.9,0],[2.4,2.4,1.2],{f:COL.gold,a:.25});PP_tz(B,-.3,1.65,.65,'FILE *fp',{sz:15,c:COL.gold,b:1});PP_tz(B,-.3,1.15,.65,'buffer',{sz:13,c:COL.gray});PP_tz(B,-.3,.35,.65,'"101 Asha 88.5"',{sz:13,b:1});
   PP_arr(B,-3.3,1.6,-1.6,1.6,COL.red,2.6);PP_tx(B,-2.4,2.3,'fprintf(fp, "%d %s %.1f\\n", s.roll, s.name, s.marks)',{sz:13,c:COL.red,b:1});
   B.X([3.9,.6,0],[3.0,2.2,.8],{f:COL.gray,a:.18});PP_tz(B,3.9,1.3,.45,'st.txt on disk',{sz:13,c:COL.gray});PP_tz(B,3.9,.75,.45,'101 Asha 88.5',{sz:13,b:1,c:COL.red});PP_tz(B,3.9,.25,.45,'102 Rahul 72.0',{sz:13,b:1});
   PP_arr(B,1.0,1.0,2.3,1.0,COL.red,2.6);PP_tx(B,1.65,1.45,'fclose() flushes',{sz:13,c:COL.red,b:1});
   PP_arr(B,2.3,.1,1.0,.1,COL.teal,2,[5,4]);PP_arr(B,-1.6,.1,-3.3,.1,COL.teal,2,[5,4]);PP_tx(B,1.65,-.3,'fscanf reads it back',{sz:13,c:COL.teal,b:1});PP_tx(B,-2.0,-.6,'&s.roll, s.name, &s.marks',{sz:13,c:COL.teal,b:1});
   PP_card(B,0,-2.75,11.2,2.3,COL.gray,.08);
   PP_tx(B,-5.2,-1.95,'FILE *fp = fopen("st.txt", "w");',{sz:14,a:'left',b:1});PP_tx(B,-5.2,-2.5,'if (fp == NULL) { printf("cannot open"); return 1; }',{sz:14,a:'left',b:1,c:COL.red});
   PP_tx(B,-5.2,-3.05,'fprintf(fp, "%d %s %.1f\\n", s.roll, s.name, s.marks);',{sz:14,a:'left',b:1});PP_tx(B,-5.2,-3.6,'fscanf(fp, "%d %s %f", &s.roll, s.name, &s.marks);   fclose(fp);',{sz:14,a:'left',b:1});
   B.dyn((t,b)=>{const u=(t%6)/6,P=[[-4.9,1.6],[-.3,.9],[3.9,.6]],q=u<.4?v3.lerp([P[0][0],P[0][1],.4],[P[1][0],P[1][1],.7],u/.4):v3.lerp([P[1][0],P[1][1],.7],[P[2][0],P[2][1],.5],Math.min(1,(u-.5)/.35));
    b.D(q,.14,{f:COL.red});if(u>.85)PP_ring(b,3.9,.6,3.1,2.3,COL.red,3)});
  }},
 {tp:1,t:'Keyword search in a file: fgets plus strstr (LE-10)',
  d:'To find a keyword, read the file one line at a time and test every line. fgets(line, 100, fp) fetches one line including its newline and returns NULL at the end of the file, which ends the while loop. strstr(line, key) returns the position of the first match, or NULL when the line does not contain the keyword. Searching for "Ash" finds lines 1 and 3, because a partial match counts: Asha and Ashok both contain it.',
  draw(B,i){
   const L=['101 Asha 88.5','102 Rahul 72.0','103 Ashok 91.0','104 Divya 79.5'],hit=[1,0,1,0],Y=k=>1.6-k*.85;
   B.X([-4.6,.2,0],[2.2,3.4,1.0],{f:COL.gray,a:.18});PP_b(B,-4.6,2.2,'marks.txt',{sz:14,c:COL.gray});L.forEach((s,k)=>PP_tz(B,-4.6,1.55-k*.6,.5,s,{sz:13,c:COL.gray}));
   PP_arr(B,-3.4,.2,-.5,.75,COL.teal,2,[5,4]);PP_tx(B,-2.2,.2,'fgets',{sz:13,c:COL.teal,b:1});
   L.forEach((s,k)=>{PP_cell(B,1.4,Y(k),3.4,.6,.5,s,hit[k]?COL.red:COL.teal,{sz:14,a:hit[k]?.45:.2});PP_tx(B,-.65,Y(k),'line '+(k+1),{sz:13,c:COL.gray})});
   PP_cell(B,-1.6,-2.4,2.0,.7,.6,'"Ash"',COL.red,{sz:15});PP_tx(B,-1.6,-1.8,'key',{sz:14,b:1,c:COL.red});
   [0,2].forEach(k=>PP_arr(B,-1.6,-2.0,-.2,Y(k)-.35,COL.red,2,[5,4]));
   PP_card(B,4.9,.6,2.2,2.6,COL.green,.15);PP_b(B,4.9,1.6,'output',{sz:14,c:COL.green});PP_tx(B,4.9,.9,'101 Asha 88.5',{sz:13,b:1});PP_tx(B,4.9,.35,'103 Ashok 91.0',{sz:13,b:1});
   PP_arr(B,3.15,Y(0),3.75,.9,COL.green,2);PP_arr(B,3.15,Y(2),3.75,.35,COL.green,2);
   PP_b(B,0,-3.3,'while (fgets(line, 100, fp) != NULL)',{sz:15});PP_b(B,0,-3.85,'if (strstr(line, key) != NULL)  printf("%s", line);',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5;if(k>3){PP_ring(b,4.9,.6,2.3,2.7,COL.green,3);return}const u=(t/1.2)%1;b.D(v3.lerp([-4.6,1.55-k*.6,.6],[1.4,Y(k),.4],Math.min(1,u*2)),.13,{f:COL.teal});PP_ring(b,1.4,Y(k),3.5,.7,COL.ink,2.5);
    if(hit[k]&&u>.5)b.D(v3.lerp([1.4,Y(k),.4],[4.9,k?.35:.9,0],(u-.5)*2),.13,{f:COL.green})});
  }},
 {tp:1,t:'File modes: "w" erases, "a" appends, "r" only reads (LE-10)',
  d:'The second argument of fopen decides what happens to the file. "r" opens an existing file for reading and returns NULL if the file does not exist. "w" creates a new file or empties an existing one, so the old lines are lost. "a" appends: writing goes to the end and the old lines stay. Always test the result: FILE *fp = fopen(name, mode); if (fp == NULL) report the error. For binary files add a b, as in "rb" or "wb".',
  draw(B,i){
   const M=[[-4.2,'"r"','read only','fp == NULL if the file is missing',COL.teal],[0,'"w"','write: erase','old lines lost, new empty file',COL.red],[4.2,'"a"','append','new lines go to the end',COL.green]];
   M.forEach((m,k)=>{const x=m[0];PP_card(B,x,.3,3.8,4.6,m[4],.07);PP_b(B,x,2.2,'fopen("marks.txt", '+m[1]+')',{sz:14,c:m[4]});PP_tx(B,x,1.75,m[2],{sz:14,b:1});
    B.X([x,-.3,0],[3.0,2.2,.8],{f:COL.gray,a:.15});PP_tz(B,x,.55,.45,'marks.txt',{sz:13,c:COL.gray});
    if(k===0){PP_arr(B,x,.95,x,1.5,COL.teal,2.4);PP_tx(B,x+.5,1.2,'read',{sz:13,c:COL.teal,a:'left'});['101 Asha 88.5','102 Rahul 72.0'].forEach((s,q)=>PP_tz(B,x,.15-q*.45,.45,s,{sz:13,b:1}))}
    if(k===1){PP_arr(B,x,1.5,x,.95,COL.red,2.4);PP_tx(B,x+.5,1.2,'write',{sz:13,c:COL.red,a:'left'});PP_tz(B,x,-.05,.45,'(old lines gone)',{sz:13,c:COL.red,b:1});PP_tz(B,x,-.5,.45,'103 Divya 79.5',{sz:13,c:COL.red,b:1})}
    if(k===2){PP_arr(B,x,1.5,x,.95,COL.green,2.4);PP_tx(B,x+.5,1.2,'write',{sz:13,c:COL.green,a:'left'});['101 Asha 88.5','102 Rahul 72.0','103 Divya 79.5'].forEach((s,q)=>PP_tz(B,x,.3-q*.45,.45,s,{sz:13,b:1,c:q===2?COL.green:COL.ink}))}
    PP_tx(B,x,-1.75,m[3],{sz:13,c:m[4],b:1})});
   PP_b(B,0,-3.2,'FILE *fp = fopen(name, mode);   if (fp == NULL) { /* report, exit */ }',{sz:15});
   PP_tx(B,0,-3.75,'"w+" and "a+" also allow reading; add b for binary files ("rb", "wb").',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,x=M[k][0];PP_ring(b,x,.3,3.9,4.7,COL.ink,3);const u=(t/1.5)%1,Y=k===0?v3.lerp([x,.95,0],[x,1.5,0],u):v3.lerp([x,1.5,0],[x,.95,0],u);b.D(Y,.12,{f:M[k][4]})});
  }}
];

PACK['pps:4']=[
 {tp:0,t:'Bank Account: private balance, public functions (LE-11)',
  d:'Encapsulation keeps the data private, changed only through public functions. The object acct holds a balance that main cannot touch: deposit(1000) makes it 1000, withdraw(400) makes it 600, and withdraw(5000) is refused because the balance is too small. Writing acct.balance = 0 in main is a compile error. In the exam, draw the class with a private part and a public part, then one object with its own balance.',
  draw(B,i){
   PP_card(B,-4.7,1.0,3.6,3.6,COL.blue,.1);PP_b(B,-4.7,2.5,'class Account',{sz:14,c:COL.blue});
   ['{','  double balance;   // private','public:','  void deposit(double);','  void withdraw(double);','  double show();','};'].forEach((s,k)=>PP_tx(B,-6.3,2.0-k*.45,s,{sz:13,a:'left',b:1}));
   PP_arr(B,-2.8,.4,-1.6,.4,COL.blue,2.4);
   B.X([1.2,1.4,0],[5.4,1.8,1.0],{f:COL.teal,a:.15});PP_b(B,1.2,2.65,'Account acct;   // one object',{sz:14,c:COL.teal});
   PP_cell(B,-.3,1.4,1.9,1.0,.6,'balance',COL.red,{sz:15});PP_tx(B,-.3,2.1,'private',{sz:13,b:1,c:COL.red});
   [['deposit()',1.95],['withdraw()',.85],['show()',1.4]].forEach(([s,y],k)=>{const x=k===2?3.1:1.9;PP_card(B,x,y,1.5,.48,COL.green,.3);PP_tx(B,x,y,s,{sz:13,b:1,c:COL.green})});
   PP_arr(B,1.15,1.9,.75,1.65,COL.green,2);PP_arr(B,1.15,.9,.75,1.15,COL.green,2);PP_arr(B,2.3,1.4,.75,1.4,COL.green,2);
   PP_tx(B,3.1,.05,'public functions',{sz:13,c:COL.green,b:1});
   const F=[['deposit(1000)','1000',COL.green],['withdraw(400)','600',COL.green],['withdraw(5000)','600 (refused)',COL.red],['show()','prints 600',COL.blue]],FX=[-3.75,-1.25,1.25,3.75];
   F.forEach((f,k)=>{const x=FX[k];PP_card(B,x,-1.5,2.2,1.5,COL.gray,.08);PP_tx(B,x,-1.1,f[0],{sz:13,b:1});PP_cell(B,x,-1.8,1.9,.7,.5,f[1],f[2],{sz:14,a:.3})});
   PP_tx(B,0,-3.15,'main: acct.balance = 0;   → compile error: balance is private',{sz:15,b:1,c:COL.red});
   PP_tx(B,0,-3.65,'Only the public functions are doors to the data: that is encapsulation.',{sz:15});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4;PP_ring(b,FX[k],-1.5,2.3,1.6,COL.ink,3);if(k<2)PP_ring(b,-.3,1.4,2.1,1.2,COL.green,3)});
  }},
 {tp:1,t:'Copy constructor: deep copy versus shallow copy (LE-12)',
  d:'When an object owns memory, such as a String with a char pointer, the default member-wise copy is shallow: both objects point at the same buffer, and the second destructor deletes memory that is already gone. A copy constructor you write makes a deep copy: it allocates a new buffer and copies the characters into it. Its parameter is passed by const reference, because a by-value parameter would call itself forever.',
  draw(B,i){
   const H=(x,title,tc,deep)=>{PP_b(B,x,2.45,title,{sz:14,c:tc});const o1=x-1.1,o2=x+1.1;PP_cell(B,o1,1.5,1.5,.9,.6,'s1  s',tc,{sz:14});PP_cell(B,o2,1.5,1.5,.9,.6,'s2  s',tc,{sz:14});
    if(deep){PP_cell(B,o1,-.5,1.6,.9,.6,'"Hi"',COL.gold,{sz:14});PP_cell(B,o2,-.5,1.6,.9,.6,'"Hi"',COL.gold,{sz:14});PP_arr(B,o1,1.0,o1,-.05,COL.ink,2);PP_arr(B,o2,1.0,o2,-.05,COL.ink,2)}
    else{PP_cell(B,x,-.5,1.6,.9,.6,'"Hi"',COL.gold,{sz:14});PP_arr(B,o1,1.0,x-.3,-.05,COL.ink,2);PP_arr(B,o2,1.0,x+.3,-.05,COL.ink,2)}};
   H(-3.2,'shallow copy (no copy constructor)',COL.red,false);H(3.2,'deep copy (your copy constructor)',COL.green,true);
   PP_tx(B,-3.2,-1.4,'~s2 deletes the buffer, then ~s1 deletes it again',{sz:13,c:COL.red,b:1});PP_tx(B,-3.2,-1.95,'→ crash or undefined behaviour',{sz:13,c:COL.red,b:1});
   PP_tx(B,3.2,-1.4,'each object owns its own buffer',{sz:13,c:COL.green,b:1});PP_tx(B,3.2,-1.95,'→ both destructors are safe',{sz:13,c:COL.green,b:1});
   PP_card(B,0,-3.5,11.4,1.5,COL.gray,.08);
   PP_tx(B,0,-3.0,'String(const String &o) {  len = o.len;  s = new char[len + 1];  strcpy(s, o.s);  }',{sz:14,b:1});
   PP_tx(B,0,-3.5,'// by reference (const &): by value would call the copy constructor itself, forever',{sz:13,c:COL.red,b:1});
   PP_tx(B,0,-3.95,'// rule of three: copy constructor, destructor and operator= come together',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%2;PP_ring(b,k?3.2:-3.2,.5,5.6,3.6,COL.ink,3)});
  }},
 {tp:1,t:'Object lifetime: destructors run in reverse order (LE-12)',
  d:'Inside a block, constructors run in the order in which the objects are declared and destructors run in reverse order, like a stack: { Account a; Account b; } gives A(), B(), then ~B(), ~A() at the closing brace. For a single object the constructor chain is base class first, then member objects, then the constructor body, and the destructor undoes it in reverse. In the exam, list the objects and then reverse the list.',
  draw(B,i){
   const S=[['A() runs',1],['B() runs',2],['~B() runs',1],['~A() runs',0]],X=[-4.6,-2.4,-.2,2.0];
   PP_b(B,-1.3,1.5,'{  Account a;   Account b;   …  }',{sz:15});
   S.forEach((s,k)=>{const x=X[k];PP_tx(B,x,.6,s[0],{sz:14,b:1,c:k<2?COL.teal:COL.red});for(let q=0;q<s[1];q++)PP_cell(B,x,-.5-q*.8,1.6,.7,.6,q===0?'a':'b',q===0?COL.teal:COL.gold,{sz:15});
    if(s[1]===0){PP_card(B,x,-.5,1.6,.7,COL.gray,.05);PP_tx(B,x,-.5,'(empty)',{sz:13,c:COL.gray})}
    if(k<3)PP_arr(B,x+.85,-.5,X[k+1]-.85,-.5,COL.gray,2)});
   PP_tx(B,-1.3,-2.0,'declaration order →  ← reverse order',{sz:14,c:COL.gray});
   PP_card(B,4.6,.7,3.4,3.0,COL.gray,.08);PP_b(B,4.6,1.9,'for one object',{sz:14});
   PP_tx(B,4.6,1.3,'constructor:',{sz:13,b:1,c:COL.teal});PP_tx(B,4.6,.8,'base class → members → body',{sz:13});PP_tx(B,4.6,.2,'destructor:',{sz:13,b:1,c:COL.red});PP_tx(B,4.6,-.3,'body → members → base class',{sz:13});PP_tx(B,4.6,-.75,'globals die after main',{sz:13,c:COL.gray});
   PP_b(B,0,-2.8,'Last created, first destroyed: the objects leave like a stack.',{sz:15});
   PP_tx(B,0,-3.35,'Account a, b; in one line → a is built first, b is destroyed first.',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4;PP_ring(b,X[k],.6,1.9,.6,COL.ink,2.5);if(S[k][1])PP_ring(b,X[k],-.5-(S[k][1]-1)*.8,1.8,.85,COL.ink,3)});
  }},
 {tp:2,t:'Static member: one copy that belongs to the class (LE-13)',
  d:'A static member is declared static inside the class and belongs to the class, not to any object: all objects share the single copy, existing even when no object does. Define it once outside the class, int Account::count = 0;, and reach it as Account::count, with no object. Typical use: count objects, ++count in the constructor and --count in the destructor. A static function such as getCount() has no this pointer.',
  draw(B,i){
   PP_card(B,-3.3,1.5,5.4,2.6,COL.teal,.08);PP_b(B,-3.3,2.55,'class Account',{sz:14,c:COL.teal});
   ['{','  static int count;      // declared','public:','  Account()  { ++count; }','  ~Account() { --count; }','  static int getCount() { return count; }','};'].forEach((s,k)=>PP_tx(B,-5.8,2.1-k*.4,s,{sz:13,a:'left',b:1}));
   PP_cell(B,3.8,2.3,4.6,.7,.6,'int Account::count = 0;',COL.gold,{sz:14});PP_tx(B,3.8,1.7,'defined once, outside the class',{sz:13,c:COL.gray});
   PP_cell(B,3.8,.9,4.6,.7,.6,'Account::count',COL.gold,{sz:15});PP_tx(B,3.8,.3,'no object needed: it belongs to the class',{sz:13,c:COL.gray});
   PP_b(B,-3.2,-.4,'count as objects come and go',{sz:14,c:COL.gray});
   const F=[['Account a;','count = 1'],['Account b;','count = 2'],['b destroyed','count = 1'],['a destroyed','count = 0']],FX=[-4.5,-1.5,1.5,4.5];
   F.forEach((f,k)=>{PP_card(B,FX[k],-1.55,2.6,1.4,COL.gray,.08);PP_tx(B,FX[k],-1.2,f[0],{sz:13,b:1});PP_cell(B,FX[k],-1.85,1.9,.7,.5,f[1],COL.gold,{sz:14,a:.3})});
   PP_tx(B,0,-3.35,'static int getCount() has no this pointer: it can use only static members.',{sz:15,b:1,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%4;PP_ring(b,FX[k],-1.55,2.7,1.5,COL.ink,3)});
  }},
 {tp:2,t:'Friend function: a key to the private members (LE-13)',
  d:'A friend function is not a member of the class but may read and write its private members. The class grants it by declaring friend void show(Account a); inside the class; the function is defined outside and called as show(acct), without a dot: it has no this pointer. Use it for operator<< or when a function needs two objects equally. Trap: friendship is given, never taken; it is not inherited and not mutual.',
  draw(B,i){
   B.X([-2.6,.8,0],[5.0,4.2,1.0],{f:COL.teal,a:.12});PP_b(B,-2.6,2.6,'class Account',{sz:15,c:COL.teal});
   PP_card(B,-2.6,1.5,4.4,1.4,COL.red,.15);PP_tx(B,-4.4,2.0,'private:',{sz:13,a:'left',b:1,c:COL.red});PP_cell(B,-2.6,1.3,2.4,.8,.6,'double balance',COL.red,{sz:14,a:.4});
   PP_card(B,-2.6,-.2,4.4,1.0,COL.green,.12);PP_tx(B,-4.4,.2,'public:',{sz:13,a:'left',b:1,c:COL.green});PP_tx(B,-2.6,-.25,'void deposit(double);',{sz:13,b:1});
   PP_tx(B,-4.4,-.85,'friend void show(Account a);',{sz:13,a:'left',b:1,c:COL.gold});
   PP_cell(B,3.9,1.0,4.4,1.2,.8,'void show(Account a)',COL.gold,{sz:14});PP_tx(B,3.9,.3,'cout << a.balance;   // private, allowed',{sz:13,b:1,c:COL.gold});
   PP_arr(B,1.7,1.0,-1.4,1.3,COL.gold,2.6,[6,4]);PP_tx(B,.2,.55,'key to the private door',{sz:13,b:1,c:COL.gold});
   PP_tx(B,3.9,-.4,'show(acct);     // no dot: not a member',{sz:13,b:1});PP_tx(B,3.9,-.95,'acct.show();    // compile error',{sz:13,b:1,c:COL.red});
   PP_b(B,0,-2.0,'Friendship is granted by the class, never taken; it is not inherited and not mutual.',{sz:15});
   PP_tx(B,0,-2.6,'Typical use: operator<<(ostream &, const Account &) so that cout can print the object.',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%3)/3;b.D(v3.lerp([1.7,1.0,0],[-1.4,1.3,0],u),.13,{f:COL.gold});if(u>.8)PP_ring(b,-2.6,1.3,2.6,1.0,COL.gold,3)});
  }}
];

PACK['pps:5']=[
 {tp:0,t:'Single and multilevel inheritance: what a child gets (LE-14)',
  d:'Inheritance lets a new class reuse an existing one: class Dog : public Animal makes Dog a derived class with every member of Animal except its constructors and destructor. Single inheritance has one base; multilevel chains it, Animal → Dog → Puppy. With public inheritance, public members stay public and protected members stay protected, but the base\'s private members are not reachable from the derived class.',
  draw(B,i){
   const cls=(y,h,name,c,rows)=>{B.X([-3.6,y,0],[3.8,h,1.0],{f:c,a:.2});PP_tz(B,-3.6,y+h/2-.3,.55,name,{sz:14,b:1,c});rows.forEach((r,k)=>PP_tz(B,-3.6,y+h/2-.75-k*.38,.55,r,{sz:13}))};
   cls(1.8,1.7,'Animal  (base)',COL.gold,['public: eat(), sleep()','protected: int age','private: int weight']);
   cls(-.05,1.3,'Dog  (derived)',COL.teal,['public: bark()','+ everything of Animal']);
   cls(-1.85,1.3,'Puppy  (derived of Dog)',COL.blue,['public: play()','+ Dog + Animal']);
   PP_arr(B,-3.6,.62,-3.6,.93,COL.ink,2.2);PP_arr(B,-3.6,-1.18,-3.6,-.72,COL.ink,2.2);
   PP_b(B,2.9,2.45,'public inheritance: what changes in Dog',{sz:14});
   [['public eat()','public eat()',COL.green],['protected int age','protected int age',COL.green],['private int weight','not reachable in Dog',COL.red]].forEach((r,k)=>{const y=1.8-k*.85;PP_card(B,1.4,y,2.4,.6,COL.gray,.1);PP_tx(B,1.4,y,r[0],{sz:13,b:1});PP_arr(B,2.7,y,3.3,y,r[2],2);PP_card(B,4.9,y,3.0,.6,r[2],.15);PP_tx(B,4.9,y,r[1],{sz:13,b:1,c:r[2]})});
   PP_b(B,2.9,-.9,'class Dog : public Animal { … };',{sz:14,c:COL.teal});PP_b(B,2.9,-1.45,'class Puppy : public Dog { … };',{sz:14,c:COL.blue});
   PP_tx(B,2.9,-2.2,'Trap: class B : A means private inheritance by default; write public.',{sz:13,c:COL.red,b:1});
   PP_tx(B,2.9,-2.75,'Constructors are not inherited: Dog() calls Animal() first.',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%3,Y=[-1.85,-.05,1.8][k];PP_ring(b,-3.6,Y,4.0,k===0?1.4:1.4+(k===2?.3:0),COL.ink,3);b.D(v3.lerp([-3.6,-1.85,0],[-3.6,1.8,0],(t/1.4)%1),.13,{f:COL.red})});
  }},
 {tp:0,t:'Multiple inheritance and the diamond problem (LE-14)',
  d:'Multiple inheritance gives one class two bases: class D : public B, public C receives the members of both. The trouble comes when B and C themselves inherit from the same A: D then holds two copies of A, and d.x is ambiguous, so the compiler refuses. Two fixes: name the path, d.B::x, or make A a virtual base, class B : virtual public A, which keeps one shared copy of A inside D. The virtual base is constructed first.',
  draw(B,i){
   const N=(x,y,w,h,name,c)=>{B.X([x,y,0],[w,h,.8],{f:c,a:.25});PP_tz(B,x,y,.45,name,{sz:14,b:1})};
   N(-3.4,2.0,2.0,.7,'A',COL.gold);N(-4.9,.6,2.0,.7,'B',COL.teal);N(-1.9,.6,2.0,.7,'C',COL.teal);N(-3.4,-.9,2.6,.9,'D',COL.red);
   PP_arr(B,-4.5,.95,-3.9,1.65,COL.ink,2);PP_arr(B,-2.3,.95,-2.9,1.65,COL.ink,2);PP_arr(B,-4.3,-.45,-4.7,.25,COL.ink,2);PP_arr(B,-2.5,-.45,-2.1,.25,COL.ink,2);
   PP_card(B,-4.0,-.9,1.0,.55,COL.gold,.5);PP_card(B,-2.8,-.9,1.0,.55,COL.gold,.5);PP_tx(B,-3.4,-1.75,'two copies of A  →  d.x is ambiguous',{sz:13,c:COL.red,b:1});
   PP_b(B,2.6,2.45,'two fixes',{sz:14});
   PP_card(B,2.6,1.6,5.6,1.1,COL.gray,.08);PP_tx(B,2.6,1.8,'d.B::x   or   d.C::x',{sz:14,b:1});PP_tx(B,2.6,1.3,'name the path explicitly',{sz:13,c:COL.gray});
   PP_card(B,2.6,.1,5.6,1.6,COL.green,.12);PP_tx(B,2.6,.55,'class B : virtual public A',{sz:14,b:1,c:COL.green});PP_tx(B,2.6,.05,'class C : virtual public A',{sz:14,b:1,c:COL.green});PP_tx(B,2.6,-.45,'→ one shared copy of A inside D',{sz:13,c:COL.green,b:1});
   PP_tx(B,2.6,-1.05,'D\'s constructor runs A() first, then B(), C(), D()',{sz:13,c:COL.gray});
   PP_b(B,0,-2.55,'Multiple: class D : public B, public C  →  members of both',{sz:15});
   PP_tx(B,0,-3.1,'Diamond: B and C share the ancestor A; without virtual, D holds A twice.',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%2;if(k===0){PP_ring(b,-3.4,-.9,2.7,1.0,COL.red,3);PP_ring(b,-4.0,-.9,1.1,.65,COL.gold,2.5);PP_ring(b,-2.8,-.9,1.1,.65,COL.gold,2.5)}else PP_ring(b,2.6,.1,5.7,1.7,COL.green,3)});
  }},
 {tp:0,t:'Hierarchical and hybrid inheritance: family trees (LE-14)',
  d:'Hierarchical inheritance is one base with several derived classes: Vehicle → Car, Bike and Truck reuse its members and add their own. Hybrid inheritance combines two or more forms, usually hierarchical plus multiple, which is exactly the diamond: a shared ancestor reached along two paths. Draw each form as a small tree, arrows from child to parent, and mark the virtual base wherever a diamond appears.',
  draw(B,i){
   const N=(x,y,name,c,w)=>{B.X([x,y,0],[w||1.6,.65,.8],{f:c,a:.25});PP_tz(B,x,y,.45,name,{sz:14,b:1})};
   PP_b(B,-3.3,2.45,'hierarchical: one parent, many children',{sz:14,c:COL.teal});
   N(-3.3,1.7,'Vehicle',COL.gold);['Car','Bike','Truck'].forEach((s,k)=>N(-5.1+k*1.8,.3,s,COL.teal));
   [-5.1,-3.3,-1.5].forEach(x=>PP_arr(B,x,.65,-3.3+(x+3.3)*.3,1.35,COL.ink,2));
   PP_b(B,3.3,2.45,'hybrid: hierarchical + multiple',{sz:14,c:COL.red});
   N(3.3,1.7,'Person',COL.gold);N(2.0,.9,'Student',COL.teal,1.7);N(4.6,.9,'Employee',COL.teal,1.7);N(3.3,-.2,'Trainee',COL.red,1.9);
   PP_arr(B,2.4,1.25,3.1,1.35,COL.ink,2);PP_arr(B,4.2,1.25,3.5,1.35,COL.ink,2);PP_arr(B,2.8,-.2,2.3,.55,COL.ink,2);PP_arr(B,3.8,-.2,4.3,.55,COL.ink,2);
   PP_tx(B,3.3,-.95,'Person is reached twice → make it a virtual base',{sz:13,c:COL.red,b:1});
   PP_tx(B,0,-1.75,'The five forms',{sz:14,c:COL.gray,b:1});
   ['single','multiple','multilevel','hierarchical','hybrid'].forEach((s,k)=>{const hl=k>=3;PP_card(B,-4.4+k*2.2,-2.45,2.0,.6,hl?COL.red:COL.gray,hl?.3:.12);PP_tx(B,-4.4+k*2.2,-2.45,s,{sz:13,b:1,c:hl?COL.red:COL.gray})});
   PP_tx(B,0,-3.9,'Arrows point from the derived class to its base; hybrid = any two of the other four forms.',{sz:14});
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%2;PP_ring(b,k?3.3:-3.3,1.0,k?4.8:5.4,3.6,COL.ink,3)});
  }},
 {tp:1,t:'Function overloading: one name, different parameters (LE-15)',
  d:'Overloading lets several functions share a name when their parameter lists differ in number, type or order; the compiler picks one by looking at the arguments, chosen at compile time. Here area(4) calls the square version, area(3, 5) the rectangle version and area(2.5) the circle version. Trap: the return type alone does not distinguish overloads: int area(int) and double area(int) together are an error.',
  draw(B,i){
   const calls=[{call:'area(4)',args:'one int',fn:'int area(int s)  { return s * s; }',res:'16',col:COL.teal},{call:'area(3, 5)',args:'two ints',fn:'int area(int l, int w)  { return l * w; }',res:'15',col:COL.gold},{call:'area(2.5)',args:'a double',fn:'double area(double r)  { return 3.14 * r * r; }',res:'19.6',col:COL.blue}];
   PP_b(B,-4.6,2.4,'calls',{sz:14,c:COL.gray});PP_b(B,1.6,2.4,'the compiler matches the arguments',{sz:14,c:COL.gray});PP_b(B,5.5,2.4,'result',{sz:14,c:COL.gray});
   calls.forEach((c,k)=>{const y=1.6-k*1.3;PP_cell(B,-4.6,y,2.4,.9,.6,c.call,COL.gray,{sz:15,a:.15});PP_arr(B,-3.3,y,-1.3,y,c.col,2.4);PP_tx(B,-2.3,y+.4,c.args,{sz:13,c:c.col,b:1});
    PP_cell(B,1.6,y,5.4,.9,.6,c.fn,c.col,{sz:13,a:.3});PP_tx(B,5.5,y,'→ '+c.res,{sz:15,b:1,c:c.col})});
   PP_card(B,0,-2.8,11.4,1.4,COL.red,.08);PP_tx(B,0,-2.5,'int area(int s) { … }    double area(int s) { … }    → error: only the return type differs',{sz:14,b:1,c:COL.red});
   PP_tx(B,0,-3.1,'Overload on the parameters: int area(int), double area(double) and int area(int, int) can coexist.',{sz:13});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3,y=1.6-k*1.3;PP_ring(b,-4.6,y,2.5,1.0,COL.ink,3);PP_ring(b,1.6,y,5.5,1.0,COL.ink,3);b.D(v3.lerp([-3.3,y,0],[-1.3,y,0],(t/1.3)%1),.13,{f:calls[k].col})});
  }},
 {tp:1,t:'Operator overloading: c1 + c2 for Complex numbers (LE-15)',
  d:'Operator overloading teaches an existing operator to work with a class: write a function operator+ that takes the operands and returns the result. For Complex numbers the sum is component-wise, (3 + 2i) + (1 + 4i) = 4 + 6i, so operator+ returns Complex(re + c.re, im + c.im) and c1 + c2 works. Rules: one operand must be a class object, precedence and arity stay, and ::, ., .*, sizeof and ?: cannot be overloaded.',
  draw(B,i){
   PP_card(B,-3.4,.4,5.6,4.2,COL.gray,.06);
   PP_arr(B,-5.8,-1.3,-1.0,-1.3,COL.gray,1.6);PP_arr(B,-5.7,-1.5,-5.7,2.2,COL.gray,1.6);
   PP_arr(B,-5.7,-1.3,-4.2,-.3,COL.teal,3);PP_arr(B,-5.7,-1.3,-5.2,.7,COL.gold,3);PP_arr(B,-5.7,-1.3,-3.7,1.7,COL.red,3.6);
   PP_line(B,-4.2,-.3,-3.7,1.7,COL.gray,1.4,[4,4]);PP_line(B,-5.2,.7,-3.7,1.7,COL.gray,1.4,[4,4]);
   PP_tx(B,-4.4,-.65,'c1 = 3 + 2i',{sz:13,b:1,c:COL.teal});PP_tx(B,-4.9,1.0,'c2 = 1 + 4i',{sz:13,b:1,c:COL.gold});PP_tx(B,-3.5,2.15,'c1 + c2 = 4 + 6i',{sz:13,b:1,c:COL.red});
   PP_b(B,3.3,2.3,'add real parts and imaginary parts separately',{sz:13});
   [['re:',['3','1','4'],['teal','gold','red']],['im:',['2','4','6'],['teal','gold','red']]].forEach((r,q)=>{const y=1.5-q*.9;PP_tx(B,.9,y,r[0],{sz:14,b:1,a:'right'});[1.7,3.4,5.1].forEach((x,k)=>PP_cell(B,x,y,1.0,.7,.5,r[1][k],COL[r[2][k]],{sz:15,a:.3}));PP_tx(B,2.55,y,'+',{sz:16,b:1});PP_tx(B,4.25,y,'=',{sz:16,b:1})});
   PP_card(B,3.3,-1.1,5.4,1.5,COL.gray,.08);PP_tx(B,.9,-.7,'Complex operator+(Complex c) {',{sz:13,a:'left',b:1});PP_tx(B,1.2,-1.15,'return Complex(re + c.re, im + c.im);',{sz:13,a:'left',b:1});PP_tx(B,.9,-1.6,'}',{sz:13,a:'left',b:1});
   PP_tx(B,3.3,-2.1,'c3 = c1 + c2;   // same as c1.operator+(c2)',{sz:13,b:1});
   PP_b(B,0,-3.35,'At least one operand must be a class object; precedence and arity never change.',{sz:14});
   PP_tx(B,0,-3.85,'Cannot be overloaded:  ::   .   .*   sizeof   ?:',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{const u=(t%4)/4;b.D(v3.lerp([-5.7,-1.3,0],[-4.2,-.3,0],Math.min(1,u*2)),.13,{f:COL.teal});if(u>.5)b.D(v3.lerp([-4.2,-.3,0],[-3.7,1.7,0],(u-.5)*2),.13,{f:COL.red})});
  }},
 {tp:1,t:'Abstract class Shape: pure virtual, so no objects (LE-15)',
  d:'A class with at least one pure virtual function, virtual double area() = 0;, is abstract: it says what every shape must do without saying how, so Shape s; is a compile error. A derived class becomes concrete only by overriding area(); one that forgets to is abstract too. A pointer to Shape may still refer to derived objects: Shape* p = new Circle(2); and p->area() calls the circle\'s version, giving 12.57 for r = 2.',
  draw(B,i){
   PP_cell(B,0,2.1,6.6,1.0,1.0,'Shape  {  virtual double area() = 0;  }',COL.gold,{sz:14});PP_tx(B,0,2.9,'abstract: states the rule, gives no body',{sz:13,c:COL.gold,b:1});
   const D=[['Circle(2)',-4.4,'3.14 × 2 × 2 = 12.57',COL.teal],['Rectangle(3, 4)',0,'3 × 4 = 12',COL.blue],['Triangle(3, 4)',4.4,'3 × 4 / 2 = 6',COL.pink]];
   D.forEach(([n,x,f,c])=>{PP_arr(B,0,1.55,x,.55,COL.ink,2);PP_cell(B,x,.1,3.6,.8,.6,'class '+n+' : public Shape',c,{sz:13});PP_tx(B,x,-1.0,'double area() { … }   →  '+f,{sz:13,b:1,c})});
   PP_card(B,-3.0,-2.1,5.6,1.2,COL.red,.08);PP_tx(B,-3.0,-1.8,'Shape s;   → compile error: Shape is abstract',{sz:13,b:1,c:COL.red});PP_tx(B,-3.0,-2.4,'class Ellipse : public Shape { };  → still abstract',{sz:13,c:COL.red});
   PP_card(B,3.2,-2.1,6.2,1.2,COL.green,.08);PP_tx(B,3.2,-1.8,'Shape* p = new Circle(2);   p->area() → 12.57',{sz:13,b:1,c:COL.green});PP_tx(B,3.2,-2.4,'a pointer or reference to Shape is allowed; an object is not',{sz:13,c:COL.gray});
   PP_tx(B,0,-3.3,'Override every pure virtual function, or the derived class stays abstract.',{sz:14,b:1});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%3,x=D[k][1];PP_ring(b,x,.1,3.7,.9,COL.ink,3);PP_ring(b,D[k][1],-1.0,3.9,.5,COL.ink,2.5)});
  }},
 {tp:1,t:'Virtual functions: the vtable chooses at run time (LE-15)',
  d:'A virtual function is chosen at run time. Every object of a class with virtual functions carries a hidden pointer, the vptr, to its class\'s vtable of function addresses; p->area() follows the object\'s vptr and calls the address found there, so a Circle runs Circle::area and a Rectangle runs Rectangle::area. Declare the destructor virtual too, so delete p through a base pointer runs the derived destructor.',
  draw(B,i){
   PP_cell(B,-4.6,1.7,2.6,1.0,.6,'Circle c',COL.teal,{sz:14});PP_cell(B,-4.6,.5,1.4,.6,.4,'vptr',COL.red,{sz:13,a:.4});
   PP_cell(B,-1.4,1.7,2.8,1.0,.6,'Rectangle r',COL.blue,{sz:14});PP_cell(B,-1.4,.5,1.4,.6,.4,'vptr',COL.red,{sz:13,a:.4});
   PP_b(B,3.4,2.5,'vtables: one per class',{sz:14,c:COL.gray});
   PP_card(B,3.4,1.7,4.8,1.0,COL.teal,.12);PP_tx(B,3.4,1.95,'Circle::area · Circle::draw · ~Circle',{sz:13,b:1,c:COL.teal});PP_tx(B,3.4,1.45,'vtable of Circle',{sz:13,c:COL.gray});
   PP_card(B,3.4,.5,4.8,1.0,COL.blue,.12);PP_tx(B,3.4,.75,'Rectangle::area · Rectangle::draw · ~Rectangle',{sz:13,b:1,c:COL.blue});PP_tx(B,3.4,.25,'vtable of Rectangle',{sz:13,c:COL.gray});
   PP_arr(B,-3.9,.5,1.0,1.7,COL.red,2.2);PP_arr(B,-.7,.5,1.0,.5,COL.red,2.2);
   PP_card(B,-3.2,-1.1,5.6,1.1,COL.gray,.08);PP_tx(B,-3.2,-.85,'Shape* p = &c;   p->area();',{sz:14,b:1});PP_tx(B,-3.2,-1.4,'follows c.vptr → vtable of Circle → Circle::area',{sz:13,c:COL.teal,b:1});
   PP_arr(B,-3.6,-.55,-4.2,.2,COL.red,2,[5,4]);
   PP_card(B,3.4,-1.1,4.8,1.1,COL.red,.08);PP_tx(B,3.4,-.85,'virtual ~Shape();',{sz:14,b:1,c:COL.red});PP_tx(B,3.4,-1.4,'delete p must run the derived destructor',{sz:13});
   PP_tx(B,0,-2.4,'Without virtual, p->area() would always call Shape::area (static binding).',{sz:14});
   PP_tx(B,0,-2.95,'Once virtual, always virtual: an override stays virtual even without the word.',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%2,u=(t/1.5)%1,x=k?-.7:-3.9,y=k?.5:1.7;b.D(v3.lerp([x,.5,0],[1.0,y,0],Math.min(1,u*1.5)),.13,{f:COL.red});PP_ring(b,k?3.4:-3.2,k?.5:-1.1,k?4.9:5.7,1.2,COL.ink,3)});
  }},
 {tp:2,t:'try, throw, catch: division by zero handled (LE-16)',
  d:'Code that may fail goes inside a try block. When something goes wrong, throw passes an exception object to the nearest matching catch handler; the rest of the try block is skipped. Here divide(10, 0) throws a runtime_error, which travels back to main and is caught, printing what it carries; without try/catch it would end the program. Trap: 10.0 / 0 gives inf, not an exception, so test b == 0 yourself.',
  draw(B,i){
   PP_card(B,-3.2,.5,5.6,4.4,COL.gray,.08);
   PP_tx(B,-5.7,2.3,'double divide(double a, double b) {',{sz:13,a:'left',b:1});PP_tx(B,-5.3,1.8,'if (b == 0) throw runtime_error("Division by zero");',{sz:13,a:'left',b:1,c:COL.red});PP_tx(B,-5.3,1.3,'return a / b;',{sz:13,a:'left',b:1});PP_tx(B,-5.7,.8,'}',{sz:13,a:'left',b:1});
   PP_tx(B,-5.7,.2,'int main() {',{sz:13,a:'left',b:1});PP_tx(B,-5.3,-.3,'try { cout << divide(10, 0); }',{sz:13,a:'left',b:1,c:COL.teal});PP_tx(B,-5.3,-.8,'catch (runtime_error &e) { cout << e.what(); }',{sz:13,a:'left',b:1,c:COL.gold});PP_tx(B,-5.7,-1.3,'}',{sz:13,a:'left',b:1});
   PP_b(B,3.6,2.4,'the call stack',{sz:14});
   PP_cell(B,3.6,1.7,5.0,.8,1.0,'divide(10, 0):  b == 0 → throw',COL.red,{sz:13,a:.35});PP_cell(B,3.6,.4,5.0,.8,1.0,'main:  try { … }  catch (runtime_error &e)',COL.teal,{sz:13,a:.25});
   PP_tx(B,3.6,-.45,'the exception unwinds the stack up to the handler',{sz:13,c:COL.red,b:1});
   PP_cell(B,3.6,-1.3,5.0,.8,.8,'prints: Division by zero',COL.green,{sz:14,a:.35});
   PP_b(B,0,-2.5,'try { … throw x; } catch (type e) { … }',{sz:16});
   PP_tx(B,0,-3.1,'The type of the thrown object must match a catch parameter, or it keeps travelling up to the caller.',{sz:14});
   PP_tx(B,0,-3.65,'Trap: 10 / 0 is undefined (usually a crash); 10.0 / 0 usually gives inf, not an exception.',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{const u=(t%4)/4;const y=u<.5?1.7-(u/.5)*1.3:u<.7?.4:-1.3-(Math.min(1,(u-.7)/.2))*0;b.D([3.6,y,.6],.14,{f:COL.red});if(u>.5&&u<.75)PP_ring(b,3.6,.4,5.1,.9,COL.teal,3);if(u>.75)PP_ring(b,3.6,-1.3,5.1,.9,COL.green,3)});
  }},
 {tp:2,t:'Several catch blocks: first matching type wins (LE-16)',
  d:'A try block may be followed by several catch handlers, each for a different type. The thrown object is matched against them in order and the first one whose type fits runs; the others are skipped, so the order matters: put catch (Derived&) before catch (Base&), or the base handler swallows everything. catch (...) matches any type and must come last. If nothing matches here, the exception goes on to the caller.',
  draw(B,i){
   PP_b(B,-4.2,2.4,'throw',{sz:14,c:COL.red});PP_b(B,2.6,2.4,'catch handlers, in order',{sz:14,c:COL.gold});
   ['throw 1;',"throw 'a';",'throw runtime_error("…");','throw 2.5;'].forEach((s,k)=>PP_cell(B,-4.2,1.6-k*.9,3.2,.7,.6,s,COL.red,{sz:13,a:.3}));
   ['catch (int e)','catch (char c)','catch (runtime_error &e)','catch (...)   // anything, last'].forEach((s,k)=>PP_cell(B,2.6,1.6-k*.9,4.4,.7,.6,s,k===3?COL.blue:COL.gold,{sz:13}));
   [0,1,2,3].forEach(k=>PP_arr(B,-2.5,1.6-k*.9,.3,1.6-k*.9,COL.gray,1.8,[5,4]));
   PP_b(B,0,-2.35,'First matching handler wins; the rest are skipped.',{sz:15});
   PP_card(B,0,-3.4,11.4,1.3,COL.red,.08);PP_tx(B,0,-3.1,'catch (Base &b) { … }    catch (Derived &d) { … }    → Derived never reaches its handler',{sz:14,b:1,c:COL.red});
   PP_tx(B,0,-3.65,'No match here? The function exits, its local objects are destroyed, and the exception travels to the caller.',{sz:13});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,y=1.6-k*.9;PP_arr(b,-2.5,y,.3,y,[COL.teal,COL.teal,COL.gold,COL.blue][k],3.2);PP_ring(b,-4.2,y,3.3,.8,COL.ink,3);PP_ring(b,2.6,y,4.5,.8,COL.ink,3)});
  }},
 {tp:3,t:'Function template maxOf: one mould, many types (LE-17)',
  d:'A function template writes the logic once with a type parameter T: template <typename T> T maxOf(T a, T b) { return a > b ? a : b; }. When you call maxOf(3, 7) the compiler deduces T = int and generates that version; maxOf(2.5, 1.25) generates the double version and maxOf(\'a\', \'z\') the char version, all at compile time. Trap: maxOf(3, 7.5) cannot deduce one T for both arguments; write maxOf<double>(3, 7.5).',
  draw(B,i){
   B.X([0,2.0,0],[9.6,1.6,1.2],{f:COL.gold,a:.2});PP_tz(B,0,2.3,.65,'template <typename T>',{sz:15,b:1,c:COL.gold});PP_tz(B,0,1.75,.65,'T maxOf(T a, T b) { return a > b ? a : b; }',{sz:14,b:1});
   const I=[['int','maxOf(3, 7)  →  7',COL.teal,-3.9],['double','maxOf(2.5, 1.25)  →  2.5',COL.blue,0],['char',"maxOf('a', 'z')  →  'z'",COL.red,3.9]];
   I.forEach(([T,call,c,x])=>{PP_arr(B,x*.2,1.15,x,.7,c,2.2);PP_card(B,x,-.2,3.7,1.7,c,.12);PP_tx(B,x,.35,'T = '+T,{sz:14,b:1,c});PP_tx(B,x,-.1,call,{sz:14,b:1});PP_tx(B,x,-.7,'a real function, generated',{sz:13,c:COL.gray})});
   PP_card(B,0,-2.3,7.6,1.4,COL.red,.08);PP_tx(B,0,-2.0,'maxOf(3, 7.5)  → error: T cannot be int and double at once',{sz:14,b:1,c:COL.red});PP_tx(B,0,-2.6,'fix: maxOf<double>(3, 7.5)  →  7.5   (state T explicitly)',{sz:13});
   PP_tx(B,0,-3.5,'Instantiation = generating a real function for a chosen T, at compile time.',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%3,x=I[k][3];PP_ring(b,x,-.2,3.8,1.8,COL.ink,3);b.D(v3.lerp([x*.2,1.15,0],[x,.7,0],(t/1.4)%1),.13,{f:I[k][2]})});
  }},
 {tp:3,t:'Class template Pair<T1, T2>: two type parameters (LE-17)',
  d:'A class template also takes type parameters: template <class T1, class T2> class Pair { T1 first; T2 second; … };. Pair<int, string> p(1, "one"); makes a class in which first is an int and second a string, and Pair<double, char> q(2.5, \'x\'); makes another. A member function defined outside repeats the template header and the Pair<T1, T2> name. Trap: Pair p; is an error, the types cannot be guessed.',
  draw(B,i){
   B.X([-3.2,1.7,0],[6.0,1.8,1.2],{f:COL.gold,a:.2});PP_tz(B,-3.2,2.1,.65,'template <class T1, class T2>',{sz:14,b:1,c:COL.gold});PP_tz(B,-3.2,1.6,.65,'class Pair {  T1 first;  T2 second;  …  };',{sz:13,b:1});PP_tz(B,-3.2,1.2,.65,'one mould, two type slots',{sz:13,c:COL.gray});
   PP_card(B,3.6,2.0,5.0,1.8,COL.teal,.12);PP_tx(B,3.6,2.6,'Pair<int, string>  p(1, "one");',{sz:13,b:1,c:COL.teal});PP_cell(B,2.5,1.8,2.0,.8,.5,'first = 1',COL.teal,{sz:13,a:.4});PP_cell(B,4.9,1.8,2.2,.8,.5,'second = "one"',COL.teal,{sz:13,a:.4});
   PP_card(B,3.6,0,5.0,1.8,COL.blue,.12);PP_tx(B,3.6,.6,'Pair<double, char>  q(2.5, \'x\');',{sz:13,b:1,c:COL.blue});PP_cell(B,2.5,-.2,2.0,.8,.5,'first = 2.5',COL.blue,{sz:13,a:.4});PP_cell(B,4.9,-.2,2.2,.8,.5,'second = \'x\'',COL.blue,{sz:13,a:.4});
   PP_arr(B,-.2,1.9,.9,2.0,COL.gold,2.4);PP_arr(B,-.2,1.5,.9,0,COL.gold,2,[5,4]);
   PP_card(B,0,-2.2,11.4,1.4,COL.gray,.08);PP_tx(B,0,-1.9,'template <class T1, class T2>   T1 Pair<T1, T2>::getFirst() { return first; }',{sz:14,b:1});PP_tx(B,0,-2.5,'outside the class: repeat the template header and write Pair<T1, T2>::',{sz:13,c:COL.gray});
   PP_tx(B,0,-3.4,'Trap: Pair p; is an error: the compiler cannot guess T1 and T2. Write Pair<int, int> p;.',{sz:14,b:1,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.6)%2;PP_ring(b,3.6,k?0:2.0,5.1,1.9,COL.ink,3);b.D(v3.lerp([-.2,k?1.5:1.9,0],[.9,k?0:2.0,0],(t/1.6)%1),.13,{f:COL.gold})});
  }}
];


}

{
/* ---- pack: uhv.js ---- */

/* ---- uhv helpers (file-local; UH_ prefix) ---- */
const UH_tx=(B,x,y,s,o)=>B.T([x,y,0],s,Object.assign({sz:16},o||{}));
const UH_b=(B,x,y,s,o)=>B.T([x,y,0],s,Object.assign({sz:17,b:1},o||{}));
const UH_card=(B,x,y,w,h,c,a,d)=>B.P([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0]],{f:c,a:a==null?.22:a,c:c,w:1.2,d});
const UH_slab=(B,x,y,w,h,c,a,d)=>B.X([x,y,0],[w,h,d==null?.6:d],{f:c,a:a==null?.3:a});
const UH_arr=(B,x0,y0,x1,y1,c,w,d)=>B.A([x0,y0,0],[x1,y1,0],{c:c||COL.ink,w:w||2.2,d});
const UH_line=(B,x0,y0,x1,y1,c,w,d)=>B.L([[x0,y0,0],[x1,y1,0]],{c:c||COL.ink,w:w||2.2,d});
const UH_ring=(B,x,y,w,h,c,sw)=>B.L([[x-w/2,y-h/2,0],[x+w/2,y-h/2,0],[x+w/2,y+h/2,0],[x-w/2,y+h/2,0],[x-w/2,y-h/2,0]],{c:c||COL.gold,w:sw||3});
const UH_pill=(B,x,y,w,s,c,sz,tc)=>{UH_card(B,x,y,w,.6,c,.3);B.T([x,y,0],s,{b:1,sz:sz||15,c:tc||COL.ink})};

PACK['uhv:0']=[
 {tp:0,t:'Self-exploration: dialogue of what I am and what I want',
  d:'Self-exploration is a dialogue inside me between what I am today (my desires, thoughts and the way I actually live) and what I really want to be (my natural acceptance, which is the same in every human being). The gap between the two shows what I still need to work on. The content of the dialogue is the basic aspiration, continuous happiness and prosperity, and its outcome is right understanding.',
  draw(B,i){
   UH_b(B,0,2.1,'Self-exploration = a dialogue',{sz:23});
   UH_slab(B,-3.4,.4,4.4,3.0,COL.blue,.3);
   UH_b(B,-3.4,1.2,'WHAT I AM',{sz:19,c:COL.blue});
   UH_tx(B,-3.4,.6,'my state right now');UH_tx(B,-3.4,.05,'my desires, my thoughts');UH_tx(B,-3.4,-.5,'how I actually live');
   UH_slab(B,3.4,.4,4.4,3.0,COL.teal,.3);
   UH_b(B,3.4,1.45,'WHAT I REALLY',{sz:19,c:COL.teal});UH_b(B,3.4,1.0,'WANT TO BE',{sz:19,c:COL.teal});
   UH_tx(B,3.4,.4,'my natural acceptance');UH_tx(B,3.4,-.15,'what feels right inside');UH_tx(B,3.4,-.7,'the same in everyone');
   UH_arr(B,-1.1,1.1,1.1,1.1,COL.red,2.6);UH_arr(B,1.1,-.2,-1.1,-.2,COL.red,2.6);
   UH_b(B,0,.45,'dialogue',{sz:16,c:COL.red});
   UH_tx(B,0,-1.85,'the gap between the two = what I still need to work on',{sz:16,c:COL.gray});
   UH_b(B,0,-2.5,'content: continuous happiness and prosperity',{sz:16});
   UH_b(B,0,-3.05,'process: natural acceptance + experiential validation',{sz:16});
   UH_b(B,0,-3.7,'outcome: right understanding',{sz:17,c:COL.red});
   B.dyn((t,b)=>{const u=(t%4)/4,k=u<.5?u*2:2-u*2;b.D([lerp(-1.1,1.1,k),u<.5?1.1:-.2,0],.16,{f:COL.red})});
  }},
 {tp:0,t:'Natural acceptance: the inner check that is the same for all',
  d:'Natural acceptance is what feels right from inside, before anyone has taught it. It has four marks: it is universal (the same in everyone), invariant (the same at every age), it is within me (not borrowed from outside) and directly verifiable (I can check it myself). Ask anyone: do you want to be trusted or doubted, respected or insulted? The answer is the same, which is why human values are not a matter of opinion.',
  draw(B,i){
   const cx=-2.9,cy=-.5,r=1.5;
   B.C([cx,cy,0],r,{n:'z',c:COL.gold,w:2.2});
   UH_b(B,cx,cy+.25,'natural',{sz:17});UH_b(B,cx,cy-.25,'acceptance',{sz:17});
   UH_b(B,cx,cy+r+.35,'universal',{sz:17,c:COL.ink});UH_tx(B,cx,cy+r+.8,'same in everyone',{sz:15,c:COL.gray});
   UH_b(B,cx,cy-r-.4,'invariant',{sz:17});UH_tx(B,cx,cy-r-.85,'same at every age',{sz:15,c:COL.gray});
   UH_b(B,cx-r-.25,cy,'within me',{sz:17,a:'right'});UH_tx(B,cx-r-.25,cy-.45,'not from outside',{sz:15,c:COL.gray,a:'right'});
   UH_b(B,cx+r+.25,cy,'verifiable',{sz:17,a:'left'});UH_tx(B,cx+r+.25,cy-.45,'check it myself',{sz:15,c:COL.gray,a:'left'});
   B.D([cx,cy,0],.14,{f:COL.ink});
   UH_slab(B,4,-.5,4.4,3.9,COL.gold,.14);
   UH_b(B,4,1.1,'ask anyone:',{sz:17});
   const R=[['to be trusted','to be doubted',.35],['to be respected','to be insulted',-.45],['to be helped','to be exploited',-1.25]];
   R.forEach(q=>{UH_pill(B,3, q[2],2.1,q[0],COL.green,15);UH_pill(B,5.2,q[2],2.1,q[1],COL.gray,15)});
   UH_b(B,4,-2.05,'everyone picks the left one',{sz:16,c:COL.red});
   UH_tx(B,0,-3.5,'so human values are not opinions or customs: they are naturally acceptable',{sz:16,c:COL.ink});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%4,a=[PI/2,0,-PI/2,PI][k];
    b.L([[cx,cy,0],[cx+cos(a)*r*.9,cy+sin(a)*r*.9,0]],{c:COL.red,w:3});b.D([cx+cos(a)*(r+.1),cy+sin(a)*(r+.1),0],.14,{f:COL.red});
    b.D([3, R[k%3][2],0],.13,{f:COL.red})});
  }},
 {tp:1,t:'Happiness: continuity needs harmony, not pleasure',
  d:'Everyone wants happiness that lasts, not moments of pleasure. The dashed curve is pleasure: it rises when something nice happens and fades, so chasing it keeps swinging between happiness and unhappiness. The steady line is happiness: a state of harmony, which does not depend on what is happening outside. In the exam, define happiness as a state of harmony and unhappiness as a state of contradiction, and add that continuity needs right understanding.',
  draw(B,i){
   const x0=-4.6,x1=4.6,yb=-1.3;
   UH_line(B,x0-.2,yb,x1+.4,yb,COL.ink,2);UH_line(B,x0-.2,yb-.2,x0-.2,1.9,COL.ink,2);
   UH_tx(B,x1+.5,yb-.35,'time →',{sz:15,c:COL.gray});UH_tx(B,x0-.3,2.1,'state',{sz:15,c:COL.gray});
   const g=x=>-.6+1.8*(exp(-pow((x+1.6)/.3,2))+exp(-pow((x-.8)/.3,2))+exp(-pow((x-3.1)/.3,2)));
   B.F(u=>[u,g(u),0],x0,x1,{c:COL.gray,w:2,d:[6,4]});
   UH_line(B,x0,1.1,x1,1.1,COL.teal,3.4);
   UH_b(B,-1.5,1.6,'happiness = harmony',{sz:17,c:COL.teal});
   UH_tx(B,2.9,2,'pleasure: comes and goes',{sz:15,c:COL.gray});
   UH_b(B,0,-2,'unhappiness = a state of contradiction',{sz:16,c:COL.red});
   UH_tx(B,0,-3,'the basic aspiration is CONTINUOUS happiness and prosperity',{sz:16});
   UH_b(B,0,-3.6,'continuity needs right understanding, not more pleasure',{sz:16,c:COL.red});
   B.dyn((t,b)=>{const u=(t%6)/6,x=lerp(x0,x1,u);b.L([[x,yb,0],[x,1.9,0]],{c:COL.red,w:1.2,d:[3,3]});b.D([x,g(x),0],.16,{f:COL.gray});b.D([x,1.1,0],.16,{f:COL.teal})});
  }},
 {tp:1,t:'Prosperity: identify, produce more than required, then feel it',
  d:'Prosperity is not a bank balance; it is the feeling of having, or being able to produce, more physical facility than the body needs. The ladder has three rungs: first identify the required quantity of food, clothing and shelter, then produce or arrange more than that, and the feeling of having more than required is prosperity. Wealth is only a means, so wealth and prosperity are not the same.',
  draw(B,i){
   const C=[['1  IDENTIFY','the need of the body','food, clothes, shelter',COL.blue],['2  PRODUCE','more than the','required amount',COL.teal],['3  FEEL IT','having more than','required = prosperity',COL.gold]];
   C.forEach((c,k)=>{const x=-4.2+k*4.2;UH_slab(B,x,.9,3.2,1.9,c[3],.3);UH_b(B,x,1.45,c[0],{sz:18,c:c[3]});UH_tx(B,x,.85,c[1],{sz:15});UH_tx(B,x,.3,c[2],{sz:15})});
   UH_arr(B,-2.5,.9,-1.7,.9,COL.red,2.6);UH_arr(B,1.7,.9,2.5,.9,COL.red,2.6);
   UH_slab(B,-3.1,-2.3,4.6,1.3,COL.gray,.25);UH_b(B,-3.1,-2.05,'WEALTH',{sz:18,c:COL.gray});UH_tx(B,-3.1,-2.55,'a number, only a means',{sz:15});
   UH_slab(B,3.1,-2.3,4.6,1.3,COL.gold,.3);UH_b(B,3.1,-2.05,'PROSPERITY',{sz:18,c:COL.gold});UH_tx(B,3.1,-2.55,'a feeling of having enough',{sz:15});
   UH_b(B,0,-2.3,'≠',{sz:30,c:COL.red});
   UH_tx(B,0,-3.6,'a rich person can still feel deprived;');
   UH_tx(B,0,-4.15,'a family with modest facility can feel prosperous');
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%3,x=-4.2+k*4.2;UH_ring(b,x,.9,3.4,2.1,COL.ink,3);b.D([x,2.05,0],.13,{f:COL.red})});
  }},
 {tp:2,t:'Right understanding, relationship, physical facility: priority',
  d:'Continuous happiness and prosperity need three things, and they have a fixed order. Right understanding comes first: it gives harmony in the self and tells me what to do. Relationship comes second: trust and respect give harmony with people. Physical facility comes third: it meets the needs of the body. Each one depends on the one below it, so starting from facility and ignoring understanding is the root of today\'s problems.',
  draw(B,i){
   const T=[['right understanding','harmony in the self',COL.teal,7.0],['relationship','harmony with people',COL.blue,5.8],['physical facility','needs of the body are met',COL.gold,4.6]];
   T.forEach((r,k)=>{const y=-2.3+k*1.3,cx=-4.9+r[3]/2;UH_slab(B,cx,y,r[3],1.2,r[2],.35,1.0);UH_b(B,cx+.4,y,r[0],{sz:17});UH_b(B,-4.35,y,''+(k+1),{sz:22,c:COL.red});UH_b(B,-4.9+r[3]+.45,y,r[1],{sz:16,a:'left',c:COL.gray})});
   UH_arr(B,-5.4,-2.9,-5.4,.3,COL.red,2.6);UH_b(B,-5.4,-3.4,'priority',{sz:15,c:COL.red});
   UH_b(B,0,1.75,'continuous happiness and prosperity',{sz:19,c:COL.red});
   UH_tx(B,1.5,-3.3,'each one rests on the one below it');
   UH_b(B,1.5,-3.85,'facility without understanding is the root of our problems',{sz:16,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,y=-2.3+k*1.3,cx=-4.9+T[k][3]/2;UH_ring(b,cx,y,T[k][3]+.2,1.4,COL.ink,3);b.D([-5.4,y,0],.14,{f:COL.red})});
  }}
];

PACK['uhv:1']=[
 {tp:0,t:'Right understanding, relationship, facility: how much of each?',
  d:'Right understanding, relationship and physical facility are the three requirements of a human being, but they are not needed in the same quantity. The body needs a definite, limited amount of physical facility; once that is there, more of it adds no happiness. Right understanding and relationship are needed continuously, for as long as we live. In the exam, state this difference first, then give the priority order.',
  draw(B,i){
   const K=[['right understanding','needed for all of life',COL.teal],['relationship','needed for all of life',COL.blue],['physical facility','needed in a limited amount',COL.gold]];
   K.forEach((k,j)=>{const x=-3.7+j*3.7;UH_slab(B,x,-.5,2.6,3.2,k[2],.18,1.0);UH_b(B,x,1.55,k[0],{sz:17,c:k[2]});UH_tx(B,x,-2.6,k[1],{sz:15,c:COL.gray})});
   UH_b(B,-3.7,-.5,'all of it',{sz:15,c:COL.teal});UH_b(B,0,-.5,'all of it',{sz:15,c:COL.blue});
   UH_line(B,2.3,-.66,5.1,-.66,COL.red,2,[5,4]);UH_b(B,3.7,-1.5,'required amount',{sz:15,c:COL.gold});UH_tx(B,3.7,.3,'extra adds nothing',{sz:15,c:COL.red});
   UH_tx(B,0,-3.55,'the body\'s need can be counted and met;');
   UH_b(B,0,-4.1,'the self\'s need lasts as long as life',{sz:16,c:COL.red});
   B.dyn((t,b)=>{const u=(t%4)/4,l=Math.min(1,u*1.25);b.D([-3.7,-2+l*3,0],.16,{f:COL.teal});b.D([0,-2+l*3,0],.16,{f:COL.blue});b.D([3.7,-2+Math.min(l,.45)*3,0],.16,{f:COL.red})});
  }},
 {tp:0,t:'Happiness and prosperity: what each one is made of',
  d:'Happiness and prosperity are not the same thing and they are made of different parts. Happiness needs right understanding together with relationship: harmony in myself and with the people around me. Prosperity needs right understanding together with enough physical facility: the feeling of having more than the body requires. Right understanding is common to both, which is why it comes first in the priority order.',
  draw(B,i){
   UH_slab(B,0,-2.5,4.6,1.0,COL.teal,.35);UH_b(B,0,-2.5,'right understanding',{sz:17,c:COL.teal});
   UH_arr(B,-1.7,-2,-3.3,-.6,COL.red,2.6);UH_arr(B,1.7,-2,3.3,-.6,COL.red,2.6);
   UH_slab(B,-3.6,-.1,3.4,1.0,COL.blue,.35);UH_b(B,-3.6,-.1,'relationship',{sz:17,c:COL.blue});
   UH_slab(B,3.6,-.1,3.4,1.0,COL.gold,.35);UH_b(B,3.6,-.1,'physical facility',{sz:17,c:COL.gold});
   UH_arr(B,-3.6,.45,-3.6,.95,COL.ink,2.4);UH_arr(B,3.6,.45,3.6,.95,COL.ink,2.4);
   UH_slab(B,-3.6,1.7,3.4,1.6,COL.green,.3);UH_b(B,-3.6,2.2,'happiness',{sz:19,c:COL.green});UH_tx(B,-3.6,1.7,'harmony in myself',{sz:15});UH_tx(B,-3.6,1.3,'and with people',{sz:15});
   UH_slab(B,3.6,1.7,3.4,1.6,COL.gold,.3);UH_b(B,3.6,2.2,'prosperity',{sz:19,c:COL.gold});UH_tx(B,3.6,1.7,'feeling of having',{sz:15});UH_tx(B,3.6,1.3,'more than required',{sz:15});
   UH_b(B,0,-3.9,'right understanding is common to both',{sz:17,c:COL.red});
   UH_tx(B,0,-4.4,'without it, facility is used without harmony: exploitation');
   B.dyn((t,b)=>{const k=Math.floor(t/2.2)%2,u=(t%2.2)/2.2,s=k?-3.6:3.6;UH_ring(b,s,1.7,3.6,1.8,COL.ink,3);
    b.D(u<.5?v3.lerp([0,-2,0],[s,-.6,0],u*2):v3.lerp([s,-.6,0],[s,1.0,0],u*2-1),.16,{f:COL.red})});
  }},
 {tp:1,t:'Judging a situation: self, relationship, physical facility',
  d:'To judge whether a person or a family is happy and prosperous, look at three things, not one. Is the self in harmony, or restless and full of contradiction? Is there trust and respect in the relationships, or friction? Is there enough physical facility for the body? The common situation today has more facility than ever but less happiness, so the fault lies in the first two, not in the third.',
  draw(B,i){
   const K=[['1  THE SELF','am I in harmony, or restless?','harmony','restless',COL.teal],['2  RELATIONSHIP','is there trust and respect?','trust, respect','friction',COL.blue],['3  THE FACILITY','is there enough for the body?','enough','deprived',COL.gold]];
   K.forEach((k,j)=>{const x=-4.1+j*4.1;UH_slab(B,x,-.1,3.6,3.0,k[4],.15);UH_b(B,x,1.1,k[0],{sz:17,c:k[4]});UH_tx(B,x,.65,k[1],{sz:15,c:COL.gray});UH_pill(B,x,-.25,2.9,k[2],COL.green,15);UH_pill(B,x,-1.05,2.9,k[3],COL.red,15)});
   UH_b(B,0,-2.75,'today\'s common situation: more facility than ever, less happiness',{sz:16,c:COL.red});
   UH_tx(B,0,-3.3,'so the fault is in the self and in the relationship, not in the facility');
   UH_tx(B,0,-3.85,'judge all three; never the facility alone',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%3,x=-4.1+k*4.1;UH_ring(b,x,-.1,3.8,3.2,COL.ink,3);b.D([x,k===2?-.25:-1.05,0],.13,{f:COL.red})});
  }},
 {tp:1,t:'Right understanding × physical facility: four situations',
  d:'Draw this grid to answer any situation question. Along the top: without or with right understanding. Down the side: little or enough physical facility. Enough facility without right understanding gives a rich person who is still unhappy, because facility cannot feed the self. Right understanding with little facility gives a content person who is not yet prosperous. Only both together give continuous happiness and prosperity.',
  draw(B,i){
   UH_b(B,-2.4,2.1,'WITHOUT right understanding',{sz:16,c:COL.gray});UH_b(B,2.4,2.1,'WITH right understanding',{sz:16,c:COL.teal});
   UH_tx(B,-5,.7,'little facility',{sz:15,a:'right'});UH_tx(B,-5,-1.4,'enough facility',{sz:15,a:'right'});
   const G=[[-2.4,.7,'unhappy, not prosperous','neither need is met',COL.red],[-2.4,-1.4,'rich but unhappy','facility cannot feed the self',COL.red],[2.4,.7,'content, not prosperous','the body still needs facility',COL.gold],[2.4,-1.4,'happy and prosperous','harmony in self and in body',COL.green]];
   G.forEach(g=>{UH_slab(B,g[0],g[1],4.4,2.0,g[4],.25);UH_b(B,g[0],g[1]+.35,g[2],{sz:17,c:g[4]});UH_tx(B,g[0],g[1]-.35,g[3],{sz:15})});
   UH_b(B,0,-3.4,'judge a situation on both axes, never on facility alone',{sz:16,c:COL.red});
   UH_tx(B,0,-3.95,'more facility fixes only the bottom row; only right understanding moves a person to the right column');
   B.dyn((t,b)=>{const k=Math.floor(t/1.5)%4;UH_ring(b,G[k][0],G[k][1],4.6,2.2,COL.ink,3);b.D([G[k][0],G[k][1],0],.13,{f:COL.red})});
  }},
 {tp:2,t:'Self (I) and Body: the six-row comparison',
  d:'The human being is the co-existence of the sentient Self (I) and the material Body. The Self is conscious: it needs happiness, trust and respect, acts through desire, thought and expectation, responds by feeling and is continuous. The Body is physico-chemical: it needs food, clothing and shelter in a limited amount, acts physically, responds by interaction, and grows, ages and perishes. End the answer with: the I is the user, the Body is its instrument.',
  draw(B,i){
   const R=[['nature','sentient, conscious','material, physico-chemical'],['needs','happiness, trust, respect','food, clothing, shelter'],['activities','desire, thought, expectation','eating, walking, working'],['response','by selection, by feeling','by interaction with things'],['continuity','continuous, does not age','grows, ages, perishes'],['how much','needed continuously','needed in limited amount']];
   UH_b(B,-2.3,1.9,'SELF (I)',{sz:20,c:COL.teal});UH_b(B,3.0,1.9,'BODY',{sz:20,c:COL.gold});
   R.forEach((r,k)=>{const y=1.1-k*.75;UH_tx(B,-4.7,y,r[0],{sz:15,c:COL.gray,a:'right'});UH_slab(B,-2.3,y,3.8,.68,COL.teal,.25);UH_slab(B,3.0,y,3.8,.68,COL.gold,.25);UH_tx(B,-2.3,y,r[1],{sz:15});UH_tx(B,3.0,y,r[2],{sz:15})});
   UH_b(B,0,-3.75,'I is the user; the body is the instrument',{sz:17,c:COL.red});
   UH_tx(B,0,-4.25,'facility can feed the body; only understanding and relationship feed the self',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%6,y=1.1-k*.75;UH_ring(b,-2.3,y,4.0,.9,COL.ink,3);UH_ring(b,3.0,y,4.0,.9,COL.ink,3)});
  }},
 {tp:2,t:'Activities of I: desire → thought → expectation',
  d:'The Self is always busy: it forms desires (imaging), thinks about them (analysing) and selects what to expect (selecting). Trouble starts when a desire is planted from outside, by comparison or advertising: the three steps clash, the mind is restless and the body is overdriven. A desire that passes the natural-acceptance check brings harmony, called sanyama (self-regulation), and the body stays healthy, svasthya. Write the chain: harmony in I → sanyama → svasthya.',
  draw(B,i){
   const c=[-3.0,-.3],r=1.5,N=[['desire','(imaging)',-3.0,1.2,COL.teal],['thought','(analysing)',-1.6,-1.1,COL.blue],['expectation','(selecting)',-4.4,-1.1,COL.gold]];
   B.C([c[0],c[1],0],r,{n:'z',c:COL.gray,w:1.6,d:[4,4]});
   N.forEach(n=>{UH_slab(B,n[2],n[3],2.1,.8,n[4],.4);UH_b(B,n[2],n[3],n[0],{sz:16,c:n[4]});UH_tx(B,n[2],n[3]-.65,n[1],{sz:14,c:COL.gray})});
   UH_b(B,-3.0,-.3,'I',{sz:26});UH_tx(B,-3.0,-2.5,'the stream never stops',{sz:14,c:COL.gray});
   UH_arr(B,-2.0,.7,-1.5,-.5,COL.ink,2.2);UH_arr(B,-2.7,-1.1,-3.3,-1.1,COL.ink,2.2);UH_arr(B,-4.5,-.5,-4.0,.7,COL.ink,2.2);
   UH_slab(B,3.4,.9,5.2,1.8,COL.red,.15);UH_b(B,3.4,1.45,'desire set from OUTSIDE',{sz:16,c:COL.red});UH_tx(B,3.4,1.0,'comparison, advertising, fear',{sz:15,c:COL.gray});UH_b(B,3.4,.35,'→ conflict in I → body overdriven',{sz:15,c:COL.red});
   UH_slab(B,3.4,-1.7,5.2,1.8,COL.green,.15);UH_b(B,3.4,-1.15,'desire checked INSIDE',{sz:16,c:COL.green});UH_tx(B,3.4,-1.6,'on natural acceptance',{sz:15,c:COL.gray});UH_b(B,3.4,-2.25,'→ harmony = sanyama → svasthya',{sz:15,c:COL.green});
   UH_arr(B,-.5,-.3,.6,.7,COL.red,2,[5,4]);UH_arr(B,-.5,-1.3,.6,-1.6,COL.green,2,[5,4]);
   UH_b(B,0,-3.9,'harmony in I → sanyama → svasthya',{sz:17});
   UH_tx(B,0,-4.4,'a restless I overworks the body; a harmonious I keeps it healthy',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const a=PI/2-t*1.1;b.D([c[0]+cos(a)*r,c[1]+sin(a)*r,0],.15,{f:COL.red})});
  }}
];

PACK['uhv:2']=[
 {tp:0,t:'Trust (vishwas): intention versus competence',
  d:'Trust is the foundation value of every relationship: the assurance that the other person intends my happiness and prosperity. The key is to separate intention from competence. Intention is always there: every human being naturally wants the good of the other. Competence, the ability to actually do it, can fail. If I judge intention by competence, one mistake breaks my trust; if I see only a competence gap, trust stays and I help the other improve.',
  draw(B,i){
   UH_b(B,0,2.1,'trust = the other intends my good',{sz:22});
   UH_slab(B,-3.0,.3,5.0,2.6,COL.green,.25);
   UH_b(B,-3.0,1.2,'INTENTION',{sz:19,c:COL.green});UH_tx(B,-3.0,.6,'wants my happiness and prosperity');UH_tx(B,-3.0,.1,'always there, in every human being');UH_tx(B,-3.0,-.4,'this is what trust is about',{c:COL.gray});
   UH_slab(B,3.0,.3,5.0,2.6,COL.gold,.25);
   UH_b(B,3.0,1.2,'COMPETENCE',{sz:19,c:COL.gold});UH_tx(B,3.0,.6,'the ability to actually do it');UH_tx(B,3.0,.1,'can fail today, can improve');UH_tx(B,3.0,-.4,'we help each other improve it',{c:COL.gray});
   UH_b(B,0,-1.5,'a friend promises to help, and then does not',{sz:16});
   UH_slab(B,-3.0,-2.45,5.0,.9,COL.red,.25);UH_b(B,-3.0,-2.45,'doubt the intention → trust breaks',{sz:15,c:COL.red});
   UH_slab(B,3.0,-2.45,5.0,.9,COL.green,.25);UH_b(B,3.0,-2.45,'competence gap → help, trust stays',{sz:15,c:COL.green});
   UH_b(B,0,-3.65,'judge intention for trust; develop competence together',{sz:16,c:COL.red});
   B.dyn((t,b)=>{const k=Math.floor(t/2)%2,x=k?3:-3;UH_ring(b,x,.3,5.2,2.8,COL.ink,3)});
  }},
 {tp:0,t:'Respect (samman): right evaluation and four mistakes',
  d:'Respect is the right evaluation of the other person: seeing the other as I am, a human being who wants happiness, and not judging by the body, belongings or beliefs. Four mistakes count as disrespect: over-evaluation (flattery), under-evaluation (contempt), evaluating on the basis of the body (looks, strength) and otherwise evaluation (on the basis of wealth, status or beliefs). In the exam, define respect as right evaluation and list all four mistakes.',
  draw(B,i){
   UH_b(B,0,2.35,'respect = right evaluation',{sz:22});
   const M=[[0,1.5,'OVER-evaluation','flattery, blind praise',[0,.98],[0,.5]],[0,-2.1,'UNDER-evaluation','contempt, insult',[0,-1.58],[0,-1.1]],[-4.0,-.3,'by the BODY','looks, strength, gender',[-2.22,-.3],[-1.75,-.3]],[4.0,-.3,'OTHERWISE evaluation','by wealth, status, beliefs',[2.22,-.3],[1.75,-.3]]];
   M.forEach(m=>{UH_slab(B,m[0],m[1],3.4,1.0,COL.red,.15);UH_b(B,m[0],m[1]+.2,m[2],{sz:15,c:COL.red});UH_tx(B,m[0],m[1]-.25,m[3],{sz:14,c:COL.gray})});
   UH_slab(B,0,-.3,3.2,1.3,COL.green,.3);UH_b(B,0,-.05,'RIGHT evaluation',{sz:17,c:COL.green});UH_tx(B,0,-.55,'as I am: a human being',{sz:15});
   UH_b(B,0,-3.2,'respect = the other is a human being like me',{sz:16,c:COL.red});
   UH_tx(B,0,-3.8,'evaluate on the basis of the I, not on the body, belongings or beliefs',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const m=M[Math.floor(t/1.2)%4];UH_ring(b,m[0],m[1],3.6,1.2,COL.ink,3);b.A([m[4][0],m[4][1],0],[m[5][0],m[5][1],0],{c:COL.red,w:2.2,d:[5,4]})});
  }},
 {tp:0,t:'Nine values in relationship: the 3×3 block',
  d:'Every relationship stands on nine values, and the exam asks for all nine by name. The first row carries the foundation: trust (vishwas), respect (samman) and affection (sneha). The second row is care (poshan), guidance (marg-darshan) and reverence (shraddha). The third row is glory (gaurav), gratitude (kritagyata) and love (prem), the complete feeling. Trust is the foundation value; the other eight grow out of it.',
  draw(B,i){
   UH_b(B,0,2.55,'nine values in human relationship',{sz:21});
   const V=[['trust (vishwas)','the other wants my good'],['respect (samman)','right evaluation'],['affection (sneha)','feeling of closeness'],['care (poshan)','looking after the other'],['guidance (marg-darshan)','showing the right way'],['reverence (shraddha)','for one who understands'],['glory (gaurav)','we feel proud of the other'],['gratitude (kritagyata)','thankful for what I got'],['love (prem)','all values together']];
   V.forEach((v,k)=>{const x=-3.3+(k%3)*3.3,y=1.5-Math.floor(k/3)*1.3;UH_slab(B,x,y,3.1,1.15,k<3?COL.teal:k<6?COL.blue:COL.gold,.3);UH_b(B,x,y+.22,v[0],{sz:14});UH_tx(B,x,y-.22,v[1],{sz:13,c:COL.ink})});
   UH_b(B,0,-2.75,'trust is the foundation value; the other eight grow out of it',{sz:16,c:COL.red});
   UH_tx(B,0,-3.3,'learn the nine names in order, with their meanings',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%3,y=1.5-k*1.3;UH_ring(b,0,y,10,1.35,COL.ink,3);for(let c=0;c<3;c++)b.D([-3.3+c*3.3,y+.72,0],.11,{f:COL.red})});
  }},
 {tp:1,t:'Justice: recognition, fulfilment and evaluation',
  d:'Values are what make a relationship harmonious, and justice is their social form. Justice means three things done rightly: recognition of the relationship (I see that we are related), fulfilment of it (I act for the happiness of both) and its evaluation (I check that we are both fulfilled). The result is mutual happiness, happiness for me and for the other. Without values the same relationship slides from doubt to disrespect, opposition and unhappiness.',
  draw(B,i){
   UH_slab(B,0,1.7,4.4,.9,COL.gold,.3);UH_b(B,0,1.7,'a relationship',{sz:17,c:COL.gold});
   UH_b(B,-3.2,1.05,'WITHOUT values',{sz:16,c:COL.red});UH_b(B,3.2,1.05,'WITH values = justice',{sz:16,c:COL.green});
   const L=['doubt','disrespect','opposition, struggle'],R=['recognition','fulfilment','evaluation'];
   L.forEach((s,k)=>{const y=.25-k*.95;UH_slab(B,-3.2,y,4.4,.7,COL.red,.15);UH_b(B,-3.2,y,s,{sz:15,c:COL.red})});
   R.forEach((s,k)=>{const y=.25-k*.95;UH_slab(B,3.2,y,4.4,.7,COL.green,.15);UH_b(B,3.2,y,s,{sz:15,c:COL.green})});
   UH_arr(B,-1.2,1.3,-2.2,.7,COL.red,2.2);UH_arr(B,1.2,1.3,2.2,.7,COL.green,2.2);
   for(let k=0;k<2;k++){UH_arr(B,-3.2,-.1-k*.95,-3.2,-.45-k*.95,COL.red,2.2);UH_arr(B,3.2,-.1-k*.95,3.2,-.45-k*.95,COL.green,2.2)}
   UH_arr(B,-3.2,-2.05,-3.2,-2.4,COL.red,2.4);UH_arr(B,3.2,-2.05,3.2,-2.4,COL.green,2.4);
   UH_slab(B,-3.2,-2.9,4.4,.9,COL.red,.3);UH_b(B,-3.2,-2.9,'unhappiness for both',{sz:16,c:COL.red});
   UH_slab(B,3.2,-2.9,4.4,.9,COL.green,.3);UH_b(B,3.2,-2.9,'mutual happiness',{sz:16,c:COL.green});
   UH_tx(B,0,-4.0,'justice = recognition + fulfilment + right evaluation of relationship',{sz:16});
   UH_tx(B,0,-4.5,'values are what make a relationship harmonious: both people become happy',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/3)%2,u=(t%3)/3;b.D([k?3.2:-3.2,lerp(.7,-2.4,u),0],.15,{f:k?COL.green:COL.red})});
  }},
 {tp:2,t:'Harmony in society: the comprehensive human goal',
  d:'Harmony in society is stated as one goal with four lines, and you must quote all four. Right understanding in every individual. Prosperity in every family. Fearlessness, which means trust, in society. Co-existence with nature. The four go in this order because each level depends on the previous one, and together they describe the undivided society and the universal human order.',
  draw(B,i){
   UH_b(B,0,2.55,'the comprehensive human goal',{sz:22});
   const G=[['individual','right understanding','in every individual',COL.teal],['family','prosperity','in every family',COL.blue],['society','fearlessness (trust)','in society',COL.gold],['nature','co-existence','with nature',COL.green]];
   G.forEach((g,k)=>{const x=-4.65+k*3.1;UH_slab(B,x,.4,2.9,2.6,g[3],.3,2.0);B.T([x,1.85,.6],g[0],{b:1,sz:18,c:g[3]});B.T([x,.65,1.05],g[1],{sz:15});B.T([x,.15,1.05],g[2],{sz:15,c:COL.gray});if(k<3)UH_arr(B,x+1.5,.4,x+1.6,.4,COL.red,2.6)});
   UH_tx(B,0,-2.0,'this is the undivided society (akhand samaj)');
   UH_b(B,0,-2.6,'and the universal human order (sarvabhaum vyavastha)',{sz:16,c:COL.red});
   UH_tx(B,0,-3.3,'society reaches it through the five dimensions of human endeavour',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,x=-4.65+k*3.1;UH_ring(b,x,.4,3.1,2.8,COL.ink,3)});
  }},
 {tp:2,t:'Five dimensions of human endeavour deliver the goal',
  d:'Society reaches the comprehensive human goal through five dimensions of human endeavour. Education–sanskar develops right understanding and skill in every individual. Health–sanyama keeps self-regulation of body and feeling. Production–work creates physical facility, and exchange–storage keeps and distributes it, giving prosperity. Justice–preservation gives fearlessness. Done in harmony with nature, all five also give co-existence.',
  draw(B,i){
   UH_b(B,-3.6,2.2,'FIVE DIMENSIONS',{sz:16,c:COL.gold});UH_b(B,3.4,2.2,'COMPREHENSIVE HUMAN GOAL',{sz:16,c:COL.teal});
   const D=[['education–sanskar',1.5,COL.blue,1.3,0],['health–sanyama',.8,COL.teal,1.0,1],['production–work',.1,COL.gold,.1,0],['exchange–storage',-.6,COL.gray,-.2,1],['justice–preservation',-1.3,COL.red,-1.25,0]];
   D.forEach(d=>{UH_slab(B,-3.6,d[1],4.4,.6,d[2],.35);UH_b(B,-3.6,d[1],d[0],{sz:15});UH_arr(B,-1.4,d[1],1.0,d[3],d[2],d[4]?2:2.6,d[4]?[5,4]:undefined)});
   const G=[[1.15,1.3,'right understanding','in every individual'],[-.05,1.3,'prosperity','in every family'],[-1.25,.9,'fearlessness (trust)','in society'],[-2.35,1.0,'co-existence with nature','all five, in harmony with nature']];
   G.forEach((g,k)=>{UH_slab(B,3.4,g[0],4.8,g[1],COL.green,.2);UH_b(B,3.4,g[0]+(g[3]?.2:0),g[2],{sz:16,c:COL.green});if(g[3])UH_tx(B,3.4,g[0]-.25,g[3],{sz:14,c:COL.gray})});
   UH_b(B,0,-3.65,'each dimension exists to deliver one line of the goal',{sz:16,c:COL.red});
   UH_tx(B,0,-4.15,'done in harmony with nature, they also give co-existence',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%5,d=D[k],u=(t%1.2)/1.2;b.L([[-1.4,d[1],0],[1.0,d[3],0]],{c:d[2],w:4});b.D([lerp(-1.4,1.0,u),lerp(d[1],d[3],u),0],.15,{f:COL.red});UH_ring(b,-3.6,d[1],4.6,.8,COL.ink,3)});
  }},
 {tp:2,t:'From individual to universal human order: the expansion',
  d:'Harmony is not built at one level; the feeling of being related expands step by step. It starts with the individual, who gains right understanding, then the undivided family, where there is prosperity and trust, then the village society and the undivided society, akhand samaj. The last step is the universal human order, sarvabhaum vyavastha, the world family. Quote the chain in this order; it is a regular long-answer question.',
  draw(B,i){
   UH_b(B,0,2.4,'from one family to the world family',{sz:22});
   const E=[['individual','right understanding'],['undivided','family','prosperity and trust'],['village','society','fearlessness'],['undivided','society','akhand samaj'],['universal','human order','sarvabhaum vyavastha']];
   const EC=[COL.teal,COL.blue,COL.gold,COL.pink,COL.red];
   E.forEach((e,k)=>{const x=-4.6+k*2.3,top=-1.8+k*.6;UH_slab(B,x,top-.4,2.1,.8+k*.6,EC[k],.3,.9);const n=e.length;B.T([x,top+(n>2?.5:.3),0],e[0],{b:1,sz:14,c:COL.ink});if(n>2)B.T([x,top+.15,0],e[1],{b:1,sz:14,c:COL.ink});UH_tx(B,x,top+(n>2?1.0:.8),e[n-1],{sz:13,c:COL.gray});if(k<4)UH_arr(B,x+1.1,top+.2,x+1.2,top+.8,COL.red,2.2)});
   UH_b(B,0,-3.2,'akhand samaj: the undivided society, no "them", only "us"',{sz:16});
   UH_tx(B,0,-3.75,'sarvabhaum vyavastha: the universal human order, the world family',{sz:15,c:COL.red,b:1});
   B.dyn((t,b)=>{const k=Math.floor(t/1.3)%5,x=-4.6+k*2.3,top=-1.8+k*.6;UH_ring(b,x,top-.1,2.3,1.3+k*.6,COL.ink,3)});
  }}
];

PACK['uhv:3']=[
 {tp:0,t:'Four orders of nature: what each one adds',
  d:'Nature has four orders, and you should build the ladder by what each order adds. The physical or material order (soil, water, air, metals) only composes and decomposes. The bio or prana order (plants and trees) adds respiration and growth. The animal or jiva order adds the will to live and the movement to find food. The human or chetna order adds desire, thought and expectation. Draw the four rows with one example and one activity each.',
  draw(B,i){
   UH_b(B,0,2.4,'four orders: a ladder of activity',{sz:22});
   const O=[['physical (material) order','soil, water, air, metals','composition, decomposition',COL.gray],['bio (prana) order','plants, trees','+ respiration, growth',COL.green],['animal (jiva) order','animals, birds','+ will to live, moving for food',COL.gold],['human (chetna) order','human beings','+ desire, thought, expectation',COL.red]];
   O.forEach((o,k)=>{const y=-2.6+k*1.25;UH_slab(B,0,y,11.2,1.0,o[3],.3,1.0);UH_b(B,-3.6,y,o[0],{sz:15});UH_tx(B,-.1,y,o[1],{sz:14,c:COL.gray});UH_b(B,3.6,y,o[2],{sz:14,c:k?o[3]:COL.ink})});
   UH_b(B,0,-4.05,'each order adds activity on top of the one below it',{sz:16,c:COL.red});
   UH_tx(B,0,-4.55,'in all four: mutual fulfilment, recyclability and self-regulation',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%4,y=-2.6+k*1.25;UH_ring(b,0,y,11.4,1.2,COL.ink,3);b.D([-5.4,y,0],.14,{f:COL.red})});
  }},
 {tp:0,t:'Recyclability and self-regulation: how nature keeps balance',
  d:'Three properties hold across all four orders: mutual fulfilment, recyclability and self-regulation. Recyclability means every product of one order returns as nourishment for another: a fallen leaf decomposes into soil and feeds the tree again. Self-regulation means populations and cycles stay in balance without any outside controller. The one exception is the human order, where self-regulation is a choice and needs right understanding.',
  draw(B,i){
   const c=[-3.3,-.4],r=1.45;
   B.C([c[0],c[1],0],r,{n:'z',c:COL.gray,w:1.6,d:[4,4]});
   const P=[[0,1.55,'leaf falls'],[1.55,0,'decomposes'],[0,-1.55,'becomes soil'],[-1.55,0,'feeds the tree']];
   P.forEach((p,k)=>{const x=c[0]+p[0],y=c[1]+p[1];UH_slab(B,x,y,2.0,.6,COL.green,.35);UH_b(B,x,y,p[2],{sz:14,c:COL.green});const q=P[(k+1)%4];UH_arr(B,lerp(x,c[0]+q[0],.3),lerp(y,c[1]+q[1],.3),lerp(x,c[0]+q[0],.72),lerp(y,c[1]+q[1],.72),COL.green,2.2)});
   UH_b(B,-3.3,2.2,'RECYCLABILITY',{sz:16,c:COL.green});UH_tx(B,-3.3,1.85,'waste of one = food of another',{sz:14,c:COL.gray});
   UH_b(B,3.2,2.2,'SELF-REGULATION',{sz:16,c:COL.blue});UH_tx(B,3.2,1.85,'no outside controller',{sz:14,c:COL.gray});
   UH_line(B,3.2,-.3,3.2,-1.2,COL.ink,3);UH_line(B,2.7,-1.2,3.7,-1.2,COL.ink,3);UH_line(B,1.4,-.3,5.0,-.3,COL.ink,3);
   UH_line(B,1.4,-.3,1.4,-.8,COL.gray,1.5);UH_line(B,5.0,-.3,5.0,-.8,COL.gray,1.5);
   UH_slab(B,1.4,-1.05,1.6,.5,COL.blue,.35);UH_b(B,1.4,-1.05,'births',{sz:14,c:COL.blue});UH_slab(B,5.0,-1.05,1.6,.5,COL.blue,.35);UH_b(B,5.0,-1.05,'deaths',{sz:14,c:COL.blue});
   UH_tx(B,3.2,-1.55,'population stays stable',{sz:14,c:COL.gray});
   UH_slab(B,3.2,-2.75,5.6,1.1,COL.red,.2);UH_b(B,3.2,-2.5,'except the human order: by choice',{sz:15,c:COL.red});UH_tx(B,3.2,-3.0,'it needs right understanding',{sz:14,c:COL.gray});
   UH_b(B,0,-4.05,'mutual fulfilment · recyclability · self-regulation in all four orders',{sz:16});
   UH_b(B,0,-4.55,'ecological imbalance is a human-order failure, not a natural one',{sz:15,c:COL.red});
   B.dyn((t,b)=>{const a=PI/2-t*1.2;b.D([c[0]+cos(a)*r,c[1]+sin(a)*r,0],.14,{f:COL.red});
    const g=.12*sin(t*1.6);b.L([[3.2,-.3,0],[3.2+.35*sin(g*6),-.3+.5*cos(g*6),0]],{c:COL.red,w:2.4});b.D([3.2,-.3,0],.1,{f:COL.ink})});
  }},
 {tp:1,t:'Mutual fulfilment: every order fulfils every other',
  d:'The four orders are interconnected: each one fulfils the others, and this is what mutual fulfilment means. Soil and water feed plants, plants give food and oxygen to animals and humans, animals pollinate and manure, and everything returns to the material order when it decays. The one uncertain row is the human order: humans can enrich the other orders or exploit them, depending on right understanding. Draw the four-by-four grid and mark this row.',
  draw(B,i){
   UH_b(B,-1.4,2.6,'mutual fulfilment: the 4×4 grid',{sz:21});
   const N=['material','bio','animal','human'],C=[COL.gray,COL.green,COL.gold,COL.red];
   N.forEach((n,k)=>{UH_tx(B,-3.4+k*1.45,1.55,n,{sz:14,b:1,c:C[k]});UH_tx(B,-4.4,.9-k*.95,n,{sz:13,b:1,c:C[k],a:'right'})});
   for(let r=0;r<4;r++)for(let q=0;q<4;q++){const x=-3.4+q*1.45,y=.9-r*.95;UH_card(B,x,y,1.35,.9,C[r],.15);if(r===q)UH_tx(B,x,y,'—',{sz:15,c:COL.gray});else UH_b(B,x,y,r<3?'✓':'?',{sz:18,c:r<3?COL.green:COL.red})}
   UH_b(B,3.2,.9,'✓ every order fulfils',{sz:15,c:COL.green,a:'left'});UH_tx(B,3.2,.35,'every other order',{sz:14,c:COL.gray,a:'left'});
   UH_b(B,3.2,-.5,'? the human order',{sz:15,c:COL.red,a:'left'});UH_tx(B,3.2,-1.05,'can enrich or exploit',{sz:14,c:COL.gray,a:'left'});
   UH_tx(B,3.2,-1.9,'— an order within itself',{sz:14,c:COL.gray,a:'left'});
   UH_b(B,0,-3.0,'disruption of any order traces back to the human order',{sz:16,c:COL.red});
   UH_tx(B,0,-3.55,'rows: the order that gives · columns: the order that receives',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/.6)%16,r=Math.floor(k/4),q=k%4;UH_ring(b,-3.4+q*1.45,.9-r*.95,1.45,1.0,COL.ink,3)});
  }},
 {tp:2,t:'Existence: units in all-pervasive space',
  d:'Existence is co-existence: units submerged in all-pervading space. Units are limited realities with activity, from atoms to plants, animals and human beings; each is self-animised and complete in itself. Space is all-pervading: it has no boundary and no activity of its own, it is transparent and it energises every unit. Every unit co-exists with every other unit and with space, so relation is the default condition, not an achievement.',
  draw(B,i){
   UH_b(B,0,2.3,'existence = units + space',{sz:22});
   UH_slab(B,-3.3,-.3,4.8,3.6,COL.teal,.3);
   UH_b(B,-3.3,1.2,'UNITS',{sz:19,c:COL.teal});['limited in size','active: they interact','self-animised, complete','atoms, plants, you'].forEach((s,k)=>UH_tx(B,-3.3,.6-k*.55,s,{sz:15}));
   UH_slab(B,3.3,-.3,4.8,3.6,COL.gold,.3);
   UH_b(B,3.3,1.2,'SPACE',{sz:19,c:COL.gold});['all-pervading: no boundary','still: no activity','transparent, reflecting','energises every unit'].forEach((s,k)=>UH_tx(B,3.3,.6-k*.55,s,{sz:15}));
   UH_arr(B,-.8,-.1,.8,-.1,COL.red,2.6);UH_arr(B,.8,-.5,-.8,-.5,COL.red,2.6);UH_b(B,0,.4,'co-existence',{sz:16,c:COL.red});
   UH_b(B,0,-2.9,'every unit is complete in itself and in harmony with every other',{sz:16});
   UH_tx(B,0,-3.45,'relation is the default: no unit is isolated',{sz:15,c:COL.red,b:1});
   B.dyn((t,b)=>{const u=(t%3)/3,k=u<.5?u*2:2-u*2;b.D([lerp(-.8,.8,k),u<.5?-.1:-.5,0],.15,{f:COL.red})});
  }},
 {tp:3,t:'Holistic perception: harmony at all levels, seen as one',
  d:'Holistic perception means seeing harmony at every level of existence as one continuity, not as separate compartments. In the self it is right understanding; in the body it is health, svasthya, through sanyama; in the family it is trust and respect, leading to mutual fulfilment; in society it is fearlessness and justice; in nature it is co-existence with the four orders; and in existence it is units in space. List all six levels with the harmony of each.',
  draw(B,i){
   const H=[['in the self','right understanding',COL.teal],['in the body','sanyama → svasthya',COL.green],['in the family','trust, respect → mutual fulfilment',COL.blue],['in the society','fearlessness, justice',COL.gold],['in nature','co-existence with the four orders',COL.pink],['in existence','units in all-pervasive space',COL.red]];
   H.forEach((h,k)=>{const y=-2.75+k*1.0;UH_slab(B,.4,y,9.6,.85,h[2],.3,1.0);UH_b(B,-2.2,y,h[0],{sz:15,c:h[2]});UH_tx(B,2.6,y,h[1],{sz:14})});
   UH_arr(B,-5.0,-3.0,-5.0,2.0,COL.red,2.6);UH_b(B,-5.0,2.4,'see it whole',{sz:14,c:COL.red});
   UH_b(B,0,-3.85,'holistic perception = harmony at all levels, seen as one',{sz:16,c:COL.red});
   UH_tx(B,0,-4.4,'not six compartments: self, body, family, society, nature, existence',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const k=Math.floor(t/1.2)%6,y=-2.75+k*1.0;UH_ring(b,.4,y,9.8,1.0,COL.ink,3);b.D([-5.0,y,0],.14,{f:COL.red})});
  }}
];

PACK['uhv:4']=[
 {tp:0,t:'Natural acceptance of human values: why values are universal',
  d:'Human values are not rules that someone invented; they are naturally acceptable. Natural acceptance is inside every human being, it gives the same answer in everyone and at every time, and anyone can check it directly. So what it accepts, such as trust, respect and fulfilment rather than doubt, insult and exploitation, holds for all people. This is why the course calls values universal, invariant and verifiable, not a matter of opinion.',
  draw(B,i){
   UH_b(B,0,2.4,'the test for a human value',{sz:22});
   const K=[['1  INSIDE EVERYONE',['it is in each of us','no teacher needed'],COL.teal],['2  THE SAME FOR ALL',['the same answer everywhere','at every time'],COL.blue],['3  VALUES ARE UNIVERSAL',['not opinion or custom','definitive, not relative'],COL.red]];
   K.forEach((k,j)=>{const x=-4.0+j*4.0;UH_slab(B,x,.6,3.6,2.0,k[2],.3);UH_b(B,x,1.2,k[0],{sz:16,c:k[2]});UH_tx(B,x,.65,k[1][0],{sz:15});UH_tx(B,x,.2,k[1][1],{sz:15,c:COL.gray});if(j<2)UH_arr(B,x+1.85,.6,x+2.15,.6,COL.ink,2.4)});
   UH_tx(B,0,-1.0,'naturally accepted by everyone',{sz:15,c:COL.gray});
   [['trust, not doubt'],['respect, not insult'],['fulfilment, not exploitation']].forEach((p,j)=>{UH_pill(B,-4.0+j*4.0,-1.6,3.6,p[0],COL.green,15)});
   UH_b(B,0,-3.1,'natural acceptance is the source of human values',{sz:16,c:COL.red});
   UH_tx(B,0,-3.65,'values cannot be imposed from outside; they are verified within',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const j=Math.floor(t/1.4)%3,x=-4.0+j*4.0;UH_ring(b,x,.6,3.8,2.2,COL.ink,3);b.D([x,1.9,0],.13,{f:COL.red})});
  }},
 {tp:1,t:'Ethical human conduct: values, character, behaviour',
  d:'Ethical human conduct has three parts: values, character and behaviour. Values means holding right understanding first. Character is richness in feeling and facility together with the art of living: commitment, confidence, sincerity, honesty, reliability. Behaviour is mutual fulfilment with people and with nature. All three stand on right understanding, and that is what makes conduct definitive: it stops changing with the situation, pressure or convenience.',
  draw(B,i){
   const P=[['VALUES',['right understanding','first'],COL.teal],['CHARACTER',['commitment, sincerity,','honesty, reliability'],COL.blue],['BEHAVIOUR',['mutual fulfilment with','people and nature'],COL.green]];
   P.forEach((p,j)=>{const x=-3.2+j*3.2;UH_slab(B,x,-.3,2.6,2.6,p[2],.35,1.2);UH_b(B,x,.55,p[0],{sz:16,c:p[2]});UH_tx(B,x,-.1,p[1][0],{sz:13});UH_tx(B,x,-.5,p[1][1],{sz:13,c:COL.gray})});
   UH_slab(B,0,1.6,10.4,.9,COL.red,.3,1.2);UH_b(B,0,1.6,'DEFINITIVE ETHICAL CONDUCT',{sz:17,c:COL.red});
   UH_slab(B,0,-2.0,10,.8,COL.teal,.35,1.2);UH_b(B,0,-2.0,'right understanding',{sz:17,c:COL.teal});
   UH_slab(B,0,-3.1,10,.8,COL.gray,.15);UH_b(B,0,-3.1,'without it: conduct varies with the situation',{sz:15,c:COL.gray});
   UH_b(B,0,-4.05,'definitiveness = ethical conduct stops being situational',{sz:16,c:COL.red});
   B.dyn((t,b)=>{const j=Math.floor(t/1.2)%3,x=-3.2+j*3.2;UH_ring(b,x,-.3,2.8,2.8,COL.ink,3);b.D([x,1.6,0],.13,{f:COL.red})});
  }},
 {tp:2,t:'Humanistic education, constitution and universal order',
  d:'Right understanding is the base of three institutions. Humanistic education develops right understanding and skill together in every child, through self-exploration and not conditioning. The humanistic constitution protects the development and expression of universal human values, unlike a conventional one that mainly protects property and power. The humanistic universal order, akhand samaj and sarvabhaum vyavastha, extends the results to all.',
  draw(B,i){
   const K=[['input','EDUCATION',['right understanding + skill','through self-exploration'],COL.teal],['guarantee','CONSTITUTION',['protects universal','human values'],COL.blue],['outcome','UNIVERSAL ORDER',['akhand samaj +','sarvabhaum vyavastha'],COL.red]];
   K.forEach((k,j)=>{const x=-3.9+j*3.9;UH_slab(B,x,.3,3.4,2.4,k[3],.3,1.6);B.T([x,1.75,0],k[0],{sz:14,b:1,c:k[3]});B.T([x,1.3,.6],k[1],{sz:15,b:1});B.T([x,.45,1.05],k[2][0],{sz:14,c:COL.ink});B.T([x,0,1.05],k[2][1],{sz:14,c:COL.gray});if(j<2)UH_arr(B,x+1.75,.3,x+2.15,.3,COL.ink,2.4)});
   UH_b(B,0,-1.9,'education produces understanding; the constitution protects it',{sz:16});
   UH_b(B,0,-2.45,'the universal order extends its results to everyone',{sz:16});
   UH_tx(B,0,-3.1,'a conventional constitution mainly protects property and power',{sz:15,c:COL.gray});
   UH_b(B,0,-3.7,'outcome: resolution, prosperity, fearlessness, co-existence, humane administration',{sz:14,c:COL.red});
   B.dyn((t,b)=>{const j=Math.floor(t/1.4)%3,x=-3.9+j*3.9;UH_ring(b,x,.3,3.6,2.6,COL.ink,3);b.D([x,2.1,0],.13,{f:COL.red})});
  }},
 {tp:3,t:'Competence in professional ethics: four abilities',
  d:'Competence in professional ethics is not a rulebook; it is the demonstrated ability to keep intention and competence united in one\'s profession. It needs clarity about what the work is actually for, the real good of people and nature; harmony in dealing with colleagues and users; technology that is human-friendly and eco-friendly rather than extracting; and a way to check the outcome against the comprehensive human goal. Sum it up as technology that serves everyone.',
  draw(B,i){
   const S=[[-3.9,1.4,'THE PURPOSE',['what is the work for?','the real good of people'],COL.teal],[3.9,1.4,'WITH PEOPLE',['harmony with colleagues','and users'],COL.blue],[-3.9,-2.0,'WITH NATURE',['eco-friendly,','no exploitation'],COL.green],[3.9,-2.0,'THE PRODUCT',['human-friendly','technology'],COL.gold]];
   S.forEach(s=>{UH_slab(B,s[0],s[1],4.2,1.4,s[4],.3);UH_b(B,s[0],s[1]+.35,s[2],{sz:15,c:s[4]});UH_tx(B,s[0],s[1]-.05,s[3][0],{sz:13});UH_tx(B,s[0],s[1]-.4,s[3][1],{sz:13,c:COL.gray})});
   UH_slab(B,0,-.3,3.6,1.2,COL.red,.35);UH_b(B,0,-.05,'professional ethics',{sz:16,c:COL.red});UH_tx(B,0,-.5,'= competence',{sz:14,c:COL.gray});
   UH_b(B,0,-3.65,'not a rulebook: intention and competence united in work',{sz:16,c:COL.red});
   UH_tx(B,0,-4.2,'technology that is human-friendly, eco-friendly and serves everyone',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const j=Math.floor(t/1.4)%4,s=S[j],u=(t%1.4)/1.4;b.L([[0,-.3,0],[s[0]*.72,s[1]*.68,0]],{c:s[4],w:3});b.D([lerp(0,s[0]*.72,u),lerp(-.3,s[1]*.68,u),0],.14,{f:COL.red});UH_ring(b,s[0],s[1],4.4,1.6,COL.ink,3)});
  }},
 {tp:4,t:'Transition at two levels: individual and society together',
  d:'The strategy to move from the present state to the universal human order works at two levels at once. At the individual level: practise self-exploration daily, verify desires against natural acceptance and let sanyama govern the body. At the society level: take part in education–sanskar, production–work and justice–preservation with right understanding. Both tracks move together; one without the other stalls.',
  draw(B,i){
   UH_slab(B,-5.3,-.4,2.4,2.4,COL.gray,.25);UH_b(B,-5.3,.1,'PRESENT STATE',{sz:13,c:COL.ink});UH_tx(B,-5.3,-.45,'competition,',{sz:13});UH_tx(B,-5.3,-.85,'exploitation',{sz:13,c:COL.gray});
   UH_slab(B,5.3,-.4,2.4,2.4,COL.red,.3);UH_b(B,5.3,.35,'UNIVERSAL',{sz:13,c:COL.red});UH_b(B,5.3,-.05,'HUMAN ORDER',{sz:13,c:COL.red});UH_tx(B,5.3,-.55,'resolution, prosperity,',{sz:13});UH_tx(B,5.3,-.95,'fearlessness, co-existence',{sz:13,c:COL.gray});
   UH_line(B,-4.0,.7,4.0,.7,COL.teal,2.4);UH_line(B,-4.0,-1.5,4.0,-1.5,COL.gold,2.4);
   UH_b(B,-3.4,1.5,'INDIVIDUAL LEVEL',{sz:15,c:COL.teal,a:'left'});UH_b(B,-3.4,-2.6,'SOCIETY LEVEL',{sz:15,c:COL.gold,a:'left'});
   const I=['self-exploration','verified desires','sanyama'],S=['education–sanskar','production–work','justice–preservation'];
   I.forEach((s,j)=>{const x=-2.2+j*2.4;UH_slab(B,x,.7,2.2,.8,COL.teal,.35);UH_b(B,x,.7,s,{sz:13,c:COL.teal})});
   S.forEach((s,j)=>{const x=-2.2+j*2.4;UH_slab(B,x,-1.5,2.2,.8,COL.gold,.35);UH_b(B,x,-1.5,s,{sz:13,c:COL.gold})});
   UH_arr(B,0,.2,0,-1.1,COL.red,2.2);UH_arr(B,0,-1.1,0,.2,COL.red,2.2);UH_b(B,.5,-.45,'both levels move together',{sz:15,c:COL.red,a:'left'});
   UH_b(B,0,-3.3,'the transition is two-level: individual change and social change',{sz:16,c:COL.red});
   UH_tx(B,0,-3.85,'one without the other stalls',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{const u=(t%4)/4,x=lerp(-3.9,3.9,u);b.D([x,.7,0],.14,{f:COL.teal});b.D([x,-1.5,0],.14,{f:COL.gold})});
  }}
];


/* ---- animations for original slides: ai-pps.js ---- */
}

{
/* ---- pack: ai.js ---- */
/* AI (100105 Introduction to AI) — extra 3D steps for Units 1–5. Cameras are the unit's own: ai:0 yaw -.5 pitch .5, ai:1/2 -.4/.25, ai:3 -.4/.3, ai:4 -.5/.3 */

// slope (scene y per scene x) that keeps a row screen-horizontal for a camera; helpers are flat (z = 0)
// exact row compensation: for camera |yaw|, pitch, returns f(x,y) such that (x, f(x,y)) lies on the screen-horizontal row through (0, y)
const AI_hf=(yaw,pitch)=>{const cp=cos(pitch),sp=sin(pitch),sy=sin(yaw);return (x,y)=>{const c=y*cp;return (c+x*sy*(sp-c*cp/18))/(cp+c*sp/18)}};
const AI_tx=(B,x,y,s,o)=>B.T([x,y,0],s,Object.assign({sz:17},o||{}));
const AI_rect=(B,x,y,w,h,m,o)=>{const p=(dx,dy)=>[x+dx,m(x+dx,y+dy),0];B.P([p(-w/2,-h/2),p(w/2,-h/2),p(w/2,h/2),p(-w/2,h/2)],o)};
const AI_pill=(B,x,y,w,s,c,sz,m)=>{AI_rect(B,x,y,w,.74,m,{f:c,a:.26,nostroke:1});AI_tx(B,x,m(x,y),s,{b:1,sz:sz||18,c})};
const AI_circ=(B,cx,cy,r,m,o)=>{const p=[];for(let k=0;k<=40;k++){const a=k/40*2*PI;p.push([cx+r*cos(a),m(cx+r*cos(a),cy+r*.92*sin(a)),0])}return o&&o.f?B.P(p,o):B.L(p,o)};
const AI_tpos=(i,x0,x1,ytop,dy)=>{const d=Math.floor(Math.log2(i)),k=i-(1<<d);return[x0+(k+.5)/(1<<d)*(x1-x0),ytop-d*dy]};
// shifted view of a builder: every point drawn through it moves dy scene units down (used to centre a slide)
const AI_sh=(B,dy)=>new Proxy(B,{get(t,k){const v=t[k];if(typeof v!=='function')return v;const sh=p=>Array.isArray(p)&&typeof p[1]==='number'?[p[0],p[1]+dy,p[2]]:p;
 return(...a)=>{if('TDCXY'.includes(k))a[0]=sh(a[0]);else if(k==='L'||k==='P')a[0]=a[0].map(sh);else if(k==='A'){a[0]=sh(a[0]);a[1]=sh(a[1])}else if(k==='F'){const f=a[0];a[0]=u=>sh(f(u))}return v.apply(t,a)}}});

PACK['ai:0']=[
 {tp:0,t:'What is AI? Four answers in one grid',
  d:'“Humanly versus rationally” and “thinking versus acting” give four definitions of AI. Thinking humanly models the mind (cognitive science); acting humanly is the Turing test; thinking rationally follows the laws of logic; acting rationally does what best achieves one’s goals. This course uses the rational-agent view: the most general and easiest to measure. In the exam, name the four with one example each.',
  draw(B,i){const D=-.9;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   const C=[[-3.1,1.5,'Thinking humanly','cognitive modelling','model the mind as a program',COL.teal],[3.1,1.5,'Thinking rationally','laws of thought','logic: Socrates is mortal',COL.gold],[-3.1,-1.9,'Acting humanly','Turing test (1950)','behave like a person',COL.blue],[3.1,-1.9,'Acting rationally','rational agent','best action for one’s goals',COL.red]];
   C.forEach(c=>{AI_rect(B,c[0],c[1],6,3.1,m,{f:c[5],a:.13,nostroke:1});AI_tx(B,c[0],hy(c[0],c[1]+.9),c[2],{b:1,sz:22,c:c[5]});AI_tx(B,c[0],hy(c[0],c[1]+.2),c[3],{sz:18,c:COL.ink});AI_tx(B,c[0],hy(c[0],c[1]-.7),c[4],{sz:16,c:COL.gray})});
   AI_tx(B,0,-4.2,'one definition to write: AI = building rational agents',{b:1,sz:20,c:COL.red});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.6)%5,c=C[k<4?k:3];AI_rect(b,c[0],c[1],6.3,3.4,m,{c:k<4?COL.gold:COL.red,w:k<4?2.6:3.6})})}},
 {tp:0,t:'Turing test (1950): acting humanly',
  d:'Alan Turing proposed a behavioural test: an interrogator types questions to a hidden human and a hidden computer. If the answers cannot be told apart, the computer passes; no inner understanding is claimed. Passing needs natural language processing, knowledge representation, automated reasoning and machine learning; the total Turing test adds vision and robotics. Exam point: it measures behaviour, not understanding.',
  draw(B,i){const D=-1.1;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   AI_rect(B,-4.1,-.6,4.2,1.9,m,{f:COL.blue,a:.22,nostroke:1});AI_tx(B,-4.1,hy(-4.1,-.2),'INTERROGATOR',{b:1,sz:17,c:COL.blue});AI_tx(B,-4.1,hy(-4.1,-.95),'types questions',{sz:15,c:COL.gray});
   AI_rect(B,1.3,1.5,3,1.6,m,{f:COL.teal,a:.24,nostroke:1});AI_tx(B,1.3,hy(1.3,1.5),'HUMAN',{b:1,sz:24,c:COL.teal});
   AI_rect(B,1.3,-2.2,3,1.6,m,{f:COL.red,a:.2,nostroke:1});AI_tx(B,1.3,hy(1.3,-2.2),'COMPUTER',{b:1,sz:24,c:COL.red});
   B.L([[-1.8,-3.6,0],[-1.8,2.9,0]],{c:COL.gray,w:1.6,d:[6,5]});AI_tx(B,-1.8,hy(-1.8,3.2),'curtain',{sz:15,c:COL.gray});
   B.L([[-2,-.3,0],[-.2,1.5,0]],{c:COL.gray,w:1.4,d:[5,4]});B.L([[-2,-.9,0],[-.2,-2.2,0]],{c:COL.gray,w:1.4,d:[5,4]});
   AI_tx(B,-4.1,hy(-4.1,-2.1),'sees only text;',{sz:15,c:COL.gray});AI_tx(B,-4.1,hy(-4.1,-2.7),'must guess which',{sz:15,c:COL.gray});AI_tx(B,-4.1,hy(-4.1,-3.3),'one is the machine',{sz:15,c:COL.gray});
   AI_tx(B,4.5,hy(4.5,2.9),'to pass, the computer needs',{b:1,sz:17,c:COL.red});
   ['natural language processing','knowledge representation','automated reasoning','machine learning'].forEach((s,k)=>AI_tx(B,4.5,hy(4.5,2.2-k*.68),s,{sz:16,c:COL.ink}));
   AI_tx(B,4.5,hy(4.5,-1.9),'total Turing test adds:',{b:1,sz:16,c:COL.ink});AI_tx(B,4.5,hy(4.5,-2.55),'vision and robotics',{sz:16,c:COL.ink});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%6)/6,p=u<.5?[lerp(1.3,-2,u*2),lerp(-2.2,-.3,u*2),0]:[lerp(1.3,-2,(u-.5)*2),lerp(1.5,-.3,(u-.5)*2),0];p[1]=m(p[0],p[1]);b.D(p,.2,{f:u<.5?COL.red:COL.teal});b.D([-4.1,hy(-4.1,.8),0],.16,{f:COL.gold})})}},
 {tp:0,t:'A short history: two winters between three bursts',
  d:'AI began with the McCulloch–Pitts neuron (1943), the Turing test (1950) and the Dartmouth workshop of 1956, at which John McCarthy coined the name AI. The first AI winter came in 1974; expert systems revived the field in the 1980s and a second winter followed in the late 1980s. Deep Blue (1997), deep learning (2012+) and large language models mark the modern burst. Exam tip: list the years and mark both winters.',
  draw(B,i){const D=-.5;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   const E=[['1943','neuron model'],['1950','Turing test'],['1956','Dartmouth'],['1974','first winter'],['1980s','expert systems'],['late 1980s','second winter'],['1997','Deep Blue'],['2012','deep learning'],['2020s','LLM era']];
   const X=k=>-5.7+1.425*k;B.L([[-6,hy(-6,0),0],[6,hy(6,0),0]],{c:COL.ink,w:2.6});
   [[X(3),X(4)],[X(5),X(6)]].forEach(w=>AI_rect(B,(w[0]+w[1])/2,0,w[1]-w[0]-.35,.9,m,{f:COL.blue,a:.4,nostroke:1}));
   E.forEach((e,k)=>{const x=X(k),up=k%2===0,y1=up?.75:-.75,y2=up?1.5:-1.5;B.L([[x,hy(x,-.5),0],[x,hy(x,.5),0]],{c:COL.ink,w:2.2});AI_tx(B,x,hy(x,y1),e[0],{b:1,sz:19,c:COL.gold});AI_tx(B,x,hy(x,y2),e[1],{sz:17,c:COL.ink})});
   AI_tx(B,0,-2.9,'winters (blue bars): promises outran results, funding stopped',{sz:17,c:COL.blue});AI_tx(B,0,-3.7,'bursts: new ideas + faster machines + more data',{sz:17,c:COL.green});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%8)/8,x=-5.7+11.4*u;b.D([x,hy(x,0),0],.24,{f:COL.red});E.forEach((e,k)=>{if(X(k)<=x)b.D([X(k),hy(X(k),0),0],.2,{f:COL.red})})})}},
 {tp:1,t:'Foundations: what philosophy, maths and cognitive science gave AI',
  d:'AI borrows from older fields. Philosophy gave logic and the question “can a machine think?”; mathematics gave proof, probability and the theory of computation; cognitive science (psychology, neuroscience, linguistics) gave models of thinking, the neuron and grammar. Economics added utility and decision theory; computer engineering gave faster machines. A 5-mark question asks for each field and its contribution.',
  draw(B,i){const D=-1.4;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   const P=[[-4,'PHILOSOPHY',['“can a machine think?”','logic from Aristotle','minds as rules'],COL.teal],[0,'MATHEMATICS',['proof and logic','probability (Bayes)','computation (Turing)'],COL.gold],[4,'COGNITIVE SCIENCE',['psychology: how we think','neurons and the brain','language and grammar'],COL.pink]];
   P.forEach(p=>{AI_pill(B,p[0],2.3,3.6,p[1],p[3],17,m);AI_rect(B,p[0],.3,3.8,2.6,m,{f:p[3],a:.1,nostroke:1});p[2].forEach((s,k)=>AI_tx(B,p[0],hy(p[0],1.2-k*.75),s,{sz:17}))});
   AI_rect(B,0,-1.7,11.6,.9,m,{f:COL.red,a:.2,nostroke:1});AI_tx(B,0,-1.7,'AI = these ideas and tools put together',{b:1,sz:20,c:COL.red});
   AI_tx(B,-2.5,hy(-2.5,-2.9),'also economics: utility, decisions, game theory',{sz:15,c:COL.gray});AI_tx(B,3.6,hy(3.6,-2.9),'and computer engineering: faster hardware',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%4;if(k<3){const p=P[k],u=(t%1.3)/1.3;b.D([p[0],hy(p[0],1.8-u*3),0],.22,{f:COL.red})}else b.L([[-5.6,hy(-5.6,-1.7),0],[5.6,hy(5.6,-1.7),0]],{c:COL.red,w:6})})}},
 {tp:2,t:'Agent function: percept sequence in, action out',
  d:'An agent is defined by its agent function f: percept sequence so far → action. In the vacuum world a clean square means move and dirt means suck. The agent program implements f on a machine: agent = architecture + program. Rational means choosing the action with the best expected performance measure given the percepts, the built-in knowledge and the available actions — not omniscience, not guaranteed success.',
  draw(B,i){const D=-1.4;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   AI_tx(B,-3.4,hy(-3.4,2.6),'f : percept sequence → action',{b:1,sz:20,c:COL.gold});
   AI_rect(B,-3.4,0,5,4.2,m,{f:COL.gold,a:.1,nostroke:1});
   const R=[['[A, Clean]','Right'],['[A, Dirty]','Suck'],['[B, Clean]','Left'],['[B, Dirty]','Suck']];
   R.forEach((r,k)=>{const y=1.5-k*1.0;AI_tx(B,-4.4,hy(-4.4,y),r[0],{sz:19});B.T([-2.9,hy(-2.9,y),0],'→',{sz:20,c:COL.gray});AI_tx(B,-1.6,hy(-1.6,y),r[1],{b:1,sz:20,c:COL.red})});
   AI_pill(B,3.6,2.6,5.6,'agent = architecture + program',COL.teal,18,m);
   AI_tx(B,3.6,hy(3.6,1.5),'RATIONAL = best expected score on the',{b:1,sz:17,c:COL.red});AI_tx(B,3.6,hy(3.6,.85),'performance measure, given:',{b:1,sz:17,c:COL.red});
   ['· what it has perceived so far','· its built-in knowledge','· the actions it can take'].forEach((s,k)=>AI_tx(B,3.6,hy(3.6,.05-k*.7),s,{sz:17}));
   AI_tx(B,3.6,hy(3.6,-2.5),'not omniscient, not always right',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%4,y=1.5-k*1.0;AI_rect(b,-3.4,y,5.2,.95,m,{c:COL.gold,w:2.8})})}},
 {tp:2,t:'PEAS worked out: self-driving taxi and medical diagnosis',
  d:'PEAS is the first thing to write in any agent question, and every row needs concrete items. Performance measure: what counts as doing well. Environment: what the agent works in. Actuators: what it can do. Sensors: what it can perceive. Here the same four rows describe two very different agents — a self-driving taxi and a medical diagnosis program. Remember: P and E describe the task; A and S describe the machine.',
  draw(B,i){const D=-1.5;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   const tx=(x,y,s,o)=>AI_tx(B,x,hy(x,y),s,o);
   AI_rect(B,-1.5,.1,4.8,6.6,m,{f:COL.red,a:.07,nostroke:1});AI_rect(B,3.6,.1,4.6,6.6,m,{f:COL.teal,a:.07,nostroke:1});
   tx(-1.5,2.9,'self-driving taxi',{b:1,sz:19,c:COL.red});tx(3.6,2.9,'medical diagnosis',{b:1,sz:19,c:COL.teal});
   const R=[['P','performance',['safe, fast, legal,','comfortable, profitable'],['correct diagnosis,','no harmful treatment']],['E','environment',['roads, traffic,','pedestrians, weather'],['patient, symptoms,','tests, hospital']],['A','actuators',['steering, brake,','accelerator, horn'],['questions, tests,','diagnosis, advice']],['S','sensors',['cameras, sonar, GPS,','speedometer'],['keyboard entry of','symptoms and results']]];
   R.forEach((r,k)=>{const y=1.8-k*1.45;tx(-5.5,y+.45,r[0],{b:1,sz:26,c:COL.gold});tx(-5.5,y-.4,r[1],{sz:13,c:COL.gray});tx(-1.5,y+.35,r[2][0],{sz:16});tx(-1.5,y-.35,r[2][1],{sz:16});tx(3.6,y+.35,r[3][0],{sz:16});tx(3.6,y-.35,r[3][1],{sz:16})});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.4)%4,y=1.8-k*1.45;AI_rect(b,0,y,12.4,1.3,m,{c:COL.gold,w:2.6})})}},
 {tp:3,t:'Classifying environments: chess, crossword and taxi',
  d:'Every task environment sits on six scales, and the exam wants one word per scale with a reason. Chess is fully observable, deterministic, sequential, static, discrete and two-agent; a crossword is the same but single-agent. Taxi driving is the hard case: sensors miss things, other drivers are unpredictable, the world changes while the agent thinks, speeds are continuous and many agents act at once.',
  draw(B,i){const D=-1.6;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   const H=[['fully','partly'],['deterministic','stochastic'],['episodic','sequential'],['static','dynamic'],['discrete','continuous'],['single','multi']],X=j=>-3.6+1.9*j;
   H.forEach((h,j)=>{AI_tx(B,X(j),hy(X(j),2.7),h[0],{sz:13,c:COL.teal,b:1});AI_tx(B,X(j),hy(X(j),2.15),h[1],{sz:13,c:COL.red,b:1})});
   const R=[['chess',[0,0,1,0,0,1]],['crossword',[0,0,1,0,0,0]],['taxi',[1,1,1,1,1,1]]];
   const W=[['fully','partly'],['deterministic','stochastic'],['episodic','sequential'],['static','dynamic'],['discrete','continuous'],['single','two / multi']];
   R.forEach((r,k)=>{const y=1.1-k*1.4;AI_rect(B,.6,y,11.2,1.15,m,{f:k===2?COL.red:COL.teal,a:.06,nostroke:1});AI_tx(B,-5.6,hy(-5.6,y),r[0],{b:1,sz:16,c:COL.gold});r[1].forEach((p,j)=>AI_tx(B,X(j),hy(X(j),y),W[j][p],{sz:14,b:1,c:p?COL.red:COL.teal}))});
   AI_tx(B,0,-3.5,'teal = easy end of the scale · red = hard end',{sz:15,c:COL.gray});AI_tx(B,0,-4.2,'taxi: hard on almost every scale',{sz:17,c:COL.red,b:1});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.5)%3,y=1.1-k*1.4;AI_rect(b,.6,y,11.5,1.3,m,{c:COL.gold,w:2.8})})}},
 {tp:4,t:'Learning agent: critic, learning element, problem generator',
  d:'A learning agent wraps a performance element (any agent from the ladder) and adds three parts. The critic checks what happened against an external standard and tells the learning element how well the agent did; the learning element then improves the performance element. The problem generator suggests exploratory actions to try something new. Exam trap: critic and problem generator are separate parts.',
  draw(B,i){const D=-1.4;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   const bx2=(x,y,w,h,l1,l2,c)=>{AI_rect(B,x,y,w,h,m,{f:c,a:.24,nostroke:1});AI_tx(B,x,hy(x,y+(l2?.28:0)),l1,{b:1,sz:16,c});if(l2)AI_tx(B,x,hy(x,y-.28),l2,{b:1,sz:16,c})};
   bx2(-4.3,-2.4,2.8,1.6,'ENVIRONMENT',null,COL.gold);bx2(.6,-2.4,3.4,1.6,'PERFORMANCE','ELEMENT',COL.blue);bx2(-4.3,.5,2.8,1.3,'CRITIC',null,COL.teal);bx2(.6,.5,3.4,1.3,'LEARNING','ELEMENT',COL.teal);bx2(4.5,-2.4,2.8,1.6,'PROBLEM','GENERATOR',COL.red);
   B.A([-2.9,hy(-2.9,-2.1),0],[-1.1,hy(-1.1,-2.1),0],{c:COL.blue,w:2.4});B.A([-1.1,hy(-1.1,-2.7),0],[-2.9,hy(-2.9,-2.7),0],{c:COL.red,w:2.4});
   AI_tx(B,-2,hy(-2,-1.75),'percepts',{sz:14,c:COL.blue});AI_tx(B,-2,hy(-2,-3.05),'actions',{sz:14,c:COL.red});
   B.A([-4.3,hy(-4.3,-1.6),0],[-4.3,hy(-4.3,-.15),0],{c:COL.ink,w:2.2});B.A([-2.9,hy(-2.9,.5),0],[-1.1,hy(-1.1,.5),0],{c:COL.ink,w:2.2});B.A([.6,hy(.6,-.15),0],[.6,hy(.6,-1.6),0],{c:COL.teal,w:2.6});B.A([3.1,hy(3.1,-2.4),0],[2.3,hy(2.3,-2.4),0],{c:COL.red,w:2.2});
   AI_tx(B,-5.2,hy(-5.2,-.9),'percepts',{sz:14,c:COL.gray});AI_tx(B,-2,hy(-2,.85),'feedback',{sz:14,c:COL.gray});AI_tx(B,1.4,hy(1.4,-.9),'improves it',{sz:14,c:COL.teal,a:'left'});AI_tx(B,2.7,hy(2.7,-3.3),'exploratory actions',{sz:14,c:COL.red});
   AI_tx(B,-4.3,hy(-4.3,1.6),'feedback: an outside standard of success',{sz:14,c:COL.gray});B.A([-5.9,hy(-5.9,1.3),0],[-5.2,hy(-5.2,1.2),0],{c:COL.gray,w:1.4});
   B.dyn((t,b)=>{b=AI_sh(b,D);const P=[[-4.3,-2.4],[-2.9,-2.1],[-1.1,-2.1],[-1.1,-2.7],[-2.9,-2.7],[-4.3,-2.4],[-4.3,-1.6],[-4.3,-.15],[-2.9,.5],[-1.1,.5],[.6,.5],[.6,-.15],[.6,-1.6],[2.3,-2.4],[3.1,-2.4]],n=P.length-1,u=(t%7)/7*n,k=Math.min(n-1,Math.floor(u)),q=u-k,p=[lerp(P[k][0],P[k+1][0],q),lerp(P[k][1],P[k+1][1],q),0];p[1]=m(p[0],p[1]);b.D(p,.2,{f:COL.red})})}},
 {tp:4,t:'Which agent architecture fits which environment',
  d:'Pick the simplest architecture that handles the environment. A simple reflex agent needs a fully observable world, because it acts only on the current percept. A model-based agent keeps internal state for what it cannot see. A goal-based agent asks whether an action leads to the goal, so it can plan. A utility-based agent scores goals with a utility function. A learning agent improves any of them from experience.',
  draw(B,i){const D=-1.6;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   AI_tx(B,-5.1,hy(-5.1,2.7),'agent type',{b:1,sz:15,c:COL.gray});AI_tx(B,-1.6,hy(-1.6,2.7),'needs',{b:1,sz:15,c:COL.gray});AI_tx(B,1.6,hy(1.6,2.7),'asks itself',{b:1,sz:15,c:COL.gray});AI_tx(B,4.9,hy(4.9,2.7),'example',{b:1,sz:15,c:COL.gray});
   const R=[['simple reflex','a fully observable world','what do I see now?','thermostat, reflex vacuum',COL.gray],['model-based','state + a world model','how did things change?','vacuum that remembers dirt',COL.gold],['goal-based','a goal + planning','will this reach the goal?','route planner, GPS',COL.teal],['utility-based','a utility function','which goal is better?','taxi: fast, safe, cheap',COL.blue]];
   R.forEach((r,k)=>{const y=1.6-k*1.3;AI_rect(B,0,y,12.2,1.15,m,{f:r[4],a:.1,nostroke:1});AI_tx(B,-5.1,hy(-5.1,y),r[0],{b:1,sz:17,c:r[4]});AI_tx(B,-1.6,hy(-1.6,y),r[1],{sz:14});AI_tx(B,1.6,hy(1.6,y),r[2],{sz:14,c:COL.red});AI_tx(B,4.9,hy(4.9,y),r[3],{sz:14,c:COL.gray})});
   AI_tx(B,0,-3.7,'learning agent: wraps any of the four and improves it',{sz:17,c:COL.red,b:1});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%4,y=1.6-k*1.3;AI_rect(b,0,y,12.5,1.3,m,{c:COL.gold,w:2.8})})}},
 {tp:5,t:'AI across the engineering disciplines',
  d:'The same toolkit — search, logic, probability, learning — appears in every branch of engineering. Civil: crack detection and traffic control. Mechanical: fault prediction and robot arms. Electrical: load forecasting and smart grids. Chemical: process control. Computer: vision and language systems. Biomedical: medical imaging and prosthetics. In the exam, name four disciplines with one application each.',
  draw(B,i){const D=-1.7;B=AI_sh(B,D);const hy=AI_hf(.5,.5),m=hy;
   const P=[['Civil',['crack finding','traffic lights'],COL.teal],['Mechanical',['fault forecast','robot arms'],COL.gold],['Electrical',['load forecast','smart grids'],COL.blue],['Chemical',['process control','fault diagnosis'],COL.pink],['Computer',['vision and NLP','cybersecurity'],COL.green],['Biomedical',['medical imaging','prosthetics'],COL.red]];
   P.forEach((p,k)=>{const x=-5.4+2.16*k;AI_rect(B,x,.6,2,2.8,m,{f:p[2],a:.16,nostroke:1});AI_tx(B,x,hy(x,1.5),p[0],{b:1,sz:16,c:p[2]});AI_tx(B,x,hy(x,.45),p[1][0],{sz:13});AI_tx(B,x,hy(x,-.25),p[1][1],{sz:13})});
   AI_rect(B,0,-1.7,11.6,.9,m,{f:COL.ink,a:.1,nostroke:1});AI_tx(B,0,-1.7,'one toolkit: search · logic · probability · learning',{b:1,sz:18,c:COL.ink});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.1)%6,x=-5.4+2.16*k;AI_rect(b,x,.6,2.15,3,m,{c:COL.red,w:2.8});b.D([x,hy(x,2.4),0],.16,{f:COL.red})})}}
];

// ---------------- Unit 2: Problem solving by search ----------------
const AI_nd=(B,x,y,l,f,o)=>{B.D([x,y,0],(o&&o.r)||.42,{f:f||COL.paper});if(l)B.T([x,y,0],l,Object.assign({b:1,sz:17,c:COL.ink},o||{}))};
const AI_m2=()=>AI_hf(.4,.25);
PACK['ai:1']=[
 {tp:0,t:'Formulate a problem: five parts before any search',
  d:'Before running any algorithm, write the five parts of the problem: initial state (where it starts), actions (the moves available), transition model (what each action does), goal test (when to stop) and path cost (the sum of the step costs). A solution is an action sequence from the initial state to a goal; the optimal solution has the lowest path cost. Here the cheapest route costs 7, not the first one found.',
  draw(B,i){const D=-0.2;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const N={S:[-5.3,-.5,0],A:[-3.4,1.6,0],B:[-3.4,-2.6,0],C:[-1.4,-.5,0],G:[.4,-.5,0]};
   const E=[['S','A','2',.3,.2],['S','B','1',.3,-.1],['A','C','3',.3,0],['B','C','2',.3,0],['C','G','4',0,.35]];
   E.forEach(e=>{const p=N[e[0]],q=N[e[1]];B.L([p,q],{c:COL.ink,w:2.4});AI_tx(B,(p[0]+q[0])/2+e[3],(p[1]+q[1])/2+e[4],e[2],{b:1,sz:17,c:COL.gold})});
   Object.keys(N).forEach(k=>AI_nd(B,N[k][0],N[k][1],k,k==='G'?COL.green:COL.gold,{sz:18}));
   const R=[['1','initial state','at S, the start city'],['2','actions','go to A, go to B, …'],['3','transition model','RESULT(S, go to A) = A'],['4','goal test','is the state G?'],['5','path cost','sum of the step costs']];
   R.forEach((r,k)=>{const y=2.5-k*1.15;B.D([1.2,hy(1.2,y),0],.3,{f:COL.gold});AI_tx(B,1.2,hy(1.2,y),r[0],{b:1,sz:15});AI_tx(B,1.8,hy(1.8,y+.2),r[1],{b:1,sz:17,a:'left'});AI_tx(B,1.8,hy(1.8,y-.3),r[2],{sz:15,c:COL.gray,a:'left'})});
   AI_tx(B,3.3,hy(3.3,-3.4),'solution = action sequence S → B → C → G',{b:1,sz:17,c:COL.red});AI_tx(B,3.3,hy(3.3,-4.0),'cost 1 + 2 + 4 = 7, the lowest ⇒ optimal',{sz:15,c:COL.ink});
   B.dyn((t,b)=>{b=AI_sh(b,D);const P=[N.S,N.B,N.C,N.G],u=(t%5)/5*3,k=Math.min(2,Math.floor(u)),q=u-k,p=[lerp(P[k][0],P[k+1][0],q),lerp(P[k][1],P[k+1][1],q),0];b.D(p,.2,{f:COL.red});for(let j=0;j<=k;j++)b.L([P[j],P[j+1]],{c:COL.red,w:4.5})})}},
 {tp:1,t:'Breadth-first search: the queue after each expansion',
  d:'BFS keeps the frontier in a FIFO queue: the next node to expand is the one that has waited longest. Each expansion removes the front and adds the children at the back. Here S is expanded first, then A; while A is being expanded the goal D is generated and the search stops. BFS is complete and finds the shallowest goal — optimal for equal step costs — but it stores the whole frontier: space O(bᵈ).',
  draw(B,i){const D=-0.4;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const N={S:[-3.4,2.4,0],A:[-5,-.2,0],B:[-1.8,-.2,0],C:[-6,-2.8,0],D:[-4.6,-2.8,0],E:[-2.6,-2.8,0],F:[-1.2,-2.8,0]};
   [['S','A'],['S','B'],['A','C'],['A','D'],['B','E'],['B','F']].forEach(e=>B.L([N[e[0]],N[e[1]]],{c:COL.gray,w:2}));
   Object.keys(N).forEach(k=>AI_nd(B,N[k][0],N[k][1],k,COL.paper,{r:.4,sz:16}));
   B.C([N.D[0],N.D[1],0],.64,{n:'z',c:COL.green,w:2.2});AI_tx(B,N.D[0]+.9,N.D[1]-.7,'goal',{sz:15,c:COL.green,b:1});
   AI_tx(B,3.3,hy(3.3,3.1),'queue (frontier) after …',{b:1,sz:17,c:COL.gold});
   const Q=[['start',['S']],['expand S',['A','B']],['expand A',['B','C','D']]],Y=k=>1.9-k*1.3;
   Q.forEach((r,k)=>{const y=Y(k);AI_tx(B,1.3,hy(1.3,y),r[0],{sz:16,c:COL.ink,a:'left'});r[1].forEach((l,j)=>{AI_rect(B,3.7+j*.9,y,.78,.78,m,{f:l==='D'?COL.green:COL.paper,a:.95});AI_tx(B,3.7+j*.9,hy(3.7+j*.9,y),l,{b:1,sz:16})})});
   AI_tx(B,3.7,hy(3.7,-1.6),'D is generated while A expands → stop',{b:1,sz:15,c:COL.red});
   AI_tx(B,0,-4.3,'complete ✓ · optimal for equal step costs ✓ · time O(bᵈ) · space O(bᵈ) ✗',{b:1,sz:16,c:COL.ink});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%4,y=Y(Math.min(k,2));AI_rect(b,3.7,y,4.4,1,m,{c:COL.gold,w:2.4});const st={S:k>=1?COL.red:COL.gold,A:k>=2?COL.red:COL.gold,B:k>=1?COL.gold:COL.paper,C:k>=2?COL.gold:COL.paper,D:k>=2?COL.green:COL.paper};Object.keys(N).forEach(n=>{if(st[n]&&st[n]!==COL.paper)b.D([N[n][0],N[n][1],0],.4,{f:st[n]})});if(k===3){b.L([N.S,N.A],{c:COL.green,w:5});b.L([N.A,N.D],{c:COL.green,w:5})}})}},
 {tp:2,t:'Uniform-cost search: always expand the lowest g',
  d:'Uniform-cost search (UCS) treats the frontier as a priority queue ordered by g(n), the path cost so far, so it always expands the cheapest path first. In this graph BFS would stop at S–A–G (depth 2, cost 11) because it is shallower; UCS expands S, A, B and C and then reaches G with cost 5 along S–B–C–G. UCS is optimal for any step costs, but it may explore many cheap nodes before the goal comes up.',
  draw(B,i){const D=-0.3;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const N={S:[-5,-.4,0],A:[-2.8,1.6,0],B:[-2.8,-2.4,0],C:[-.6,-2.4,0],G:[.6,1.6,0]};
   const E=[['S','A','1',.3,.1],['S','B','2',-.1,-.4],['A','G','10',0,.35],['B','C','2',0,-.4],['C','G','1',.45,0]];
   E.forEach(e=>{const p=N[e[0]],q=N[e[1]];B.L([p,q],{c:COL.ink,w:2.4});AI_tx(B,(p[0]+q[0])/2+e[3],(p[1]+q[1])/2+e[4],e[2],{b:1,sz:16,c:COL.gold})});
   Object.keys(N).forEach(k=>AI_nd(B,N[k][0],N[k][1],k,COL.paper,{sz:18}));
   AI_tx(B,3.6,hy(3.6,3.3),'priority queue, sorted by g',{b:1,sz:17,c:COL.gold});
   const T=[['start',['S 0']],['expand S',['A 1','B 2']],['expand A',['B 2','G 11']],['expand B',['C 4','G 11']],['expand C',['G 5']],['expand G',['cost 5 ✓']]],Y=k=>2.2-k*.95;
   T.forEach((r,k)=>{const y=Y(k);AI_tx(B,1.3,hy(1.3,y),r[0],{sz:15,c:COL.ink,a:'left'});r[1].forEach((l,j)=>{const w=l.length>4?1.5:1;AI_rect(B,3.1+j*1.25+(w-1)/2,y,w,.7,m,{f:l==='cost 5 ✓'?COL.green:COL.paper,a:.95});AI_tx(B,3.1+j*1.25+(w-1)/2,hy(3.1+j*1.25+(w-1)/2,y),l,{b:1,sz:15})})});
   AI_tx(B,3.6,hy(3.6,-3.3),'BFS stops at S–A–G: depth 2, but cost 11',{sz:15,c:COL.red});AI_tx(B,3.6,hy(3.6,-3.9),'UCS continues until g(G) = 5 is the lowest',{sz:15,c:COL.teal,b:1});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.1)%6,y=Y(k);AI_rect(b,3.6,y,4.9,.85,m,{c:COL.gold,w:2.4});const ex={S:1,A:2,B:3,C:4,G:5},fr={S:0,A:1,B:1,G:2,C:3};Object.keys(N).forEach(n=>{const c=k>=ex[n]?(n==='G'?COL.green:COL.red):(k>=fr[n]?COL.gold:COL.paper);if(c!==COL.paper)b.D([N[n][0],N[n][1],0],.42,{f:c})});if(k===5){b.L([N.S,N.B],{c:COL.green,w:5});b.L([N.B,N.C],{c:COL.green,w:5});b.L([N.C,N.G],{c:COL.green,w:5})}})}},
 {tp:2,t:'Depth-limited and iterative deepening: DFS with a rising limit',
  d:'Depth-limited search is DFS with a cut-off ℓ: it cannot dive forever, but it is incomplete when ℓ is smaller than the goal depth. Iterative deepening (IDS) repeats it with ℓ = 0, 1, 2, … until the goal appears. It is the preferred blind method: complete, optimal for unit costs, with the O(bd) memory of DFS and only a small re-expansion cost, because most nodes of a tree sit at the deepest level.',
  draw(B,i){const D=-0.3;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const P={};for(let n=1;n<=15;n++){const p=AI_tpos(n,-6.2,-.3,2.8,1.55);P[n]=[p[0],p[1],0]}
   for(let n=2;n<=15;n++)B.L([P[n>>1],P[n]],{c:COL.gray,w:1.8});
   for(let n=1;n<=15;n++)B.D(P[n],.3,{f:COL.paper});
   B.C(P[13],.5,{n:'z',c:COL.green,w:2.4});AI_tx(B,P[13][0]+.1,P[13][1]-.75,'goal',{sz:14,c:COL.green,b:1});
   const L=[['ℓ = 0','1 node visited'],['ℓ = 1','3 nodes'],['ℓ = 2','7 nodes'],['ℓ = 3','15 nodes → goal found']],Y=k=>2.4-k*1.1;
   L.forEach((l,k)=>{const y=Y(k);AI_rect(B,3.5,y,5,.95,m,{f:COL.gold,a:.12,nostroke:1});AI_tx(B,2.1,hy(2.1,y),l[0],{b:1,sz:18,c:COL.gold});AI_tx(B,3.0,hy(3.0,y),l[1],{sz:15,a:'left'})});
   AI_tx(B,3.5,hy(3.5,-2.6),'DLS: incomplete if ℓ < d, not optimal',{sz:15,c:COL.red});AI_tx(B,3.5,hy(3.5,-3.2),'IDS: complete, optimal for unit costs',{sz:15,c:COL.teal});AI_tx(B,3.5,hy(3.5,-3.8),'space O(bd) like DFS, time O(bᵈ) like BFS',{sz:15,c:COL.teal});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.5)%4;AI_rect(b,3.5,Y(k),5.2,1.1,m,{c:COL.red,w:2.6});for(let n=1;n<=15;n++){const d=Math.floor(Math.log2(n));if(d<=k)b.D(P[n],.32,{f:n===13&&k===3?COL.green:COL.red});else if(d===k+1)b.C(P[n],.42,{n:'z',c:COL.gray,w:1.6,d:[3,3]})}})}},
 {tp:2,t:'Uninformed search compared: complete, optimal, time, space',
  d:'Learn this table: every tracing question ends with it. Breadth-first is complete and optimal for equal step costs but needs O(bᵈ) memory. Depth-first needs only O(bm) memory but is neither complete nor optimal. Uniform-cost is optimal for any costs. Depth-limited fails when the limit is below the goal. Iterative deepening is the best of both: BFS quality with DFS memory.',
  draw(B,i){const D=-0.3;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const X=[-4.6,-1.7,.9,3.4,5.5];['strategy','complete?','optimal?','time','space'].forEach((h,j)=>AI_tx(B,X[j],hy(X[j],2.6),h,{b:1,sz:15,c:COL.gray}));
   const R=[['BFS','yes','yes (unit cost)','O(bᵈ)','O(bᵈ)',COL.teal],['DFS','no','no','O(bᵐ)','O(bm)',COL.gray],['UCS','yes','yes','O(b^(1+⌊C*/ε⌋))','same',COL.gold],['DLS','no (ℓ < d)','no','O(b^ℓ)','O(bℓ)',COL.pink],['IDS','yes','yes (unit cost)','O(bᵈ)','O(bd)',COL.blue]],Y=k=>1.6-k*1.05;
   R.forEach((r,k)=>{const y=Y(k);AI_rect(B,.4,y,11.4,.95,m,{f:r[5],a:.1,nostroke:1});AI_tx(B,X[0],hy(X[0],y),r[0],{b:1,sz:18,c:r[5]});r.slice(1,5).forEach((c,j)=>AI_tx(B,X[j+1],hy(X[j+1],y),c,{sz:15,b:j===4&&k===4,c:j===4&&k===4?COL.red:COL.ink}))});
   AI_tx(B,0,-4,'b branching factor · d depth of the goal · m maximum depth',{sz:15,c:COL.gray});AI_tx(B,0,-4.6,'ℓ depth limit · C* cost of the optimal solution · ε smallest step cost',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%5,y=Y(k);AI_rect(b,.4,y,11.7,1.1,m,{c:COL.gold,w:2.8})})}},
 {tp:3,t:'Greedy best-first search: expand the lowest h',
  d:'Greedy best-first search scores every frontier node by h(n) alone (estimated distance to the goal) and expands the smallest. It ignores the cost already paid, so it can be led astray: here it prefers A (h = 1 beats h = 3), then reaches G along a path that costs 10 + 1 = 11. The cheaper route S–B–G costs 1 + 3 = 4. Greedy is fast and uses little memory, but neither optimal nor complete.',
  draw(B,i){const D=-1.1;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const N={S:[-4.6,-.4,0],A:[-1.6,1.6,0],B:[-1.6,-2.4,0],G:[1.6,-.4,0]};
   const E=[['S','A','10',.2,-.3],['S','B','1',-.2,-.4],['A','G','1',0,.35],['B','G','3',0,-.4]];
   E.forEach(e=>{const p=N[e[0]],q=N[e[1]];B.L([p,q],{c:COL.ink,w:2.4});AI_tx(B,(p[0]+q[0])/2+e[3],(p[1]+q[1])/2+e[4],e[2],{b:1,sz:16,c:COL.gold})});
   Object.keys(N).forEach(k=>{AI_nd(B,N[k][0],N[k][1],k,COL.paper,{sz:18});AI_tx(B,N[k][0],N[k][1]-.85,'h = '+{S:4,A:1,B:3,G:0}[k],{sz:15,c:COL.gray})});
   AI_pill(B,4.3,2.4,4.6,'greedy:  f(n) = h(n)',COL.red,18,m);
   AI_tx(B,4.3,hy(4.3,1.3),'expands the node that looks',{sz:16});AI_tx(B,4.3,hy(4.3,.75),'closest to the goal',{sz:16});
   AI_tx(B,4.3,hy(4.3,-.3),'here: S → A (h = 1) → G',{b:1,sz:16,c:COL.red});AI_tx(B,4.3,hy(4.3,-.9),'path cost 10 + 1 = 11: not optimal',{sz:15,c:COL.red});
   AI_tx(B,4.3,hy(4.3,-1.9),'best path S → B → G costs 4',{b:1,sz:16,c:COL.teal});AI_tx(B,4.3,hy(4.3,-2.5),'A* avoids this by adding g(n)',{sz:15,c:COL.teal});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%6)/6;if(u<.6){const v=u/.6,P=u<.3?[N.S,N.A,v/.3]:[N.A,N.G,(u-.3)/.3],p=[lerp(P[0][0],P[1][0],P[2]),lerp(P[0][1],P[1][1],P[2]),0];b.L([N.S,N.A],{c:COL.red,w:4});if(u>=.3)b.L([N.A,N.G],{c:COL.red,w:4});b.D(p,.22,{f:COL.red})}else{b.L([N.S,N.B],{c:COL.teal,w:5});b.L([N.B,N.G],{c:COL.teal,w:5});b.D(N.G,.3,{f:COL.teal})}})}},
 {tp:4,t:'A* step by step: the frontier ordered by f = g + h',
  d:'A* expands the frontier node with the smallest f(n) = g(n) + h(n): cost so far plus estimated cost to go. Watch B: it first enters the frontier via S with g = 4, f = 6; when A is expanded, the route through A gives g = 3, f = 5, so the cheaper path wins. The same happens to C. The goal is expanded with g = 5 — optimal, since h is admissible. In the exam, write f at every node after each expansion.',
  draw(B,i){const D=-0.4;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const N={S:[-5.3,-.4,0],A:[-3.3,1.7,0],B:[-3.3,-2.5,0],C:[-1.3,-.4,0],G:[.5,-.4,0]};
   const E=[['S','A','1',-.3,.1],['S','B','4',-.3,-.1],['A','B','2',.45,0],['A','C','5',0,.35],['B','C','1',0,-.35],['C','G','1',0,.35]];
   E.forEach(e=>{const p=N[e[0]],q=N[e[1]];B.L([p,q],{c:COL.ink,w:2.4});AI_tx(B,(p[0]+q[0])/2+e[3],(p[1]+q[1])/2+e[4],e[2],{b:1,sz:16,c:COL.gold})});
   Object.keys(N).forEach(k=>{AI_nd(B,N[k][0],N[k][1],k,COL.paper,{sz:18});AI_tx(B,N[k][0],N[k][1]-(k==='A'?1:0.85),'h = '+{S:5,A:4,B:2,C:1,G:0}[k],{sz:15,c:COL.gray,dy:k==='A'?-12:0})});
   AI_tx(B,4.2,hy(4.2,3.2),'frontier as  g / f',{b:1,sz:16,c:COL.gold});
   const T=[['start',['S 0/5']],['expand S',['A 1/5','B 4/6']],['expand A',['B 3/5','C 6/7']],['expand B',['C 4/5']],['expand C',['G 5/5']],['expand G',['cost 5 ✓']]],Y=k=>2.3-k*.95;
   T.forEach((r,k)=>{const y=Y(k);AI_tx(B,1.5,hy(1.5,y),r[0],{sz:14,c:COL.ink,a:'left'});r[1].forEach((l,j)=>{const w=l.length>5?1.5:1,x=3.25+j*1.45+(w-1)/2;AI_rect(B,x,y,w,.7,m,{f:l==='cost 5 ✓'?COL.green:COL.paper,a:.95});AI_tx(B,x,hy(x,y),l,{b:1,sz:14})})});
   AI_tx(B,4.2,hy(4.2,-3.3),'B is reached cheaper via A (g = 3 < 4)',{sz:14,c:COL.red});AI_tx(B,4.2,hy(4.2,-3.85),'f never drops below 5: h is consistent',{sz:14,c:COL.teal});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%6,y=Y(k);AI_rect(b,4,y,4.9,.85,m,{c:COL.gold,w:2.4});const ex={S:1,A:2,B:3,C:4,G:5},fr={S:0,A:1,B:1,C:2,G:4};Object.keys(N).forEach(n=>{const c=k>=ex[n]?(n==='G'?COL.green:COL.red):(k>=fr[n]?COL.gold:COL.paper);if(c!==COL.paper)b.D([N[n][0],N[n][1],0],.42,{f:c})});if(k===5){b.L([N.S,N.A],{c:COL.green,w:5});b.L([N.A,N.B],{c:COL.green,w:5});b.L([N.B,N.C],{c:COL.green,w:5});b.L([N.C,N.G],{c:COL.green,w:5})}})}},
 {tp:5,t:'Admissible and consistent heuristics',
  d:'A heuristic h(n) estimates the remaining cost from n to the goal. It is admissible if it never overestimates: 0 ≤ h(n) ≤ h*(n), the true cost. With an admissible h, A* tree search is optimal. It is consistent if h(n) ≤ c(n, n′) + h(n′) for every edge, which makes A* graph search optimal without re-expansions. Consistency implies admissibility; of two admissible heuristics, the larger expands fewer nodes.',
  draw(B,i){const D=0;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const n=[-4.8,-1.6,0],r=[-2.9,1.4,0],g=[-.9,-1.6,0];
   B.L([n,r],{c:COL.ink,w:2.6});B.L([r,g],{c:COL.gold,w:2.6,d:[7,5]});B.L([n,g],{c:COL.gold,w:2.6,d:[7,5]});
   AI_nd(B,n[0],n[1],'n',COL.teal,{sz:17,c:COL.ink});AI_nd(B,r[0],r[1],"n'",COL.teal,{sz:17,c:COL.ink});AI_nd(B,g[0],g[1],'G',COL.green,{sz:17,c:COL.ink});
   AI_tx(B,-4.2,.4,'c(n, n′)',{sz:16,c:COL.ink,b:1});AI_tx(B,-1.7,.3,'h(n′)',{sz:16,c:COL.gold,b:1});AI_tx(B,-2.9,-2.5,'h(n)',{sz:16,c:COL.gold,b:1});
   AI_tx(B,-2.9,hy(-2.9,-3.3),'consistent:  h(n) ≤ c(n, n′) + h(n′)',{b:1,sz:16,c:COL.red});
   AI_rect(B,2.2,-1.6,1,2.8,m,{f:COL.teal,a:.4,nostroke:1});AI_rect(B,3.7,-2.4,1,1.4,m,{f:COL.gold,a:.5,nostroke:1});B.L([[1.4,hy(1.4,-2.4),0],[4.5,hy(4.5,-2.4),0]],{c:COL.ink,w:2});
   AI_tx(B,2.2,hy(2.2,-.1),'h*(n) = 6',{b:1,sz:16,c:COL.teal});AI_tx(B,3.7,hy(3.7,-.6),'h(n) = 4',{b:1,sz:16,c:COL.gold});AI_tx(B,2.95,hy(2.95,-3.1),'true cost vs estimate',{sz:14,c:COL.gray});
   AI_tx(B,6,hy(6,2.2),'admissible: never above the truth',{b:1,sz:15,c:COL.red,a:'right'});AI_tx(B,6,hy(6,1.6),'0 ≤ h(n) ≤ h*(n)',{sz:16,c:COL.red,a:'right'});
   AI_tx(B,-3,hy(-3,-3.9),'admissible h ⇒ A* tree search optimal',{sz:15});AI_tx(B,3,hy(3,-3.9),'consistent h ⇒ graph search optimal',{sz:15});AI_tx(B,-3,hy(-3,-4.5),'consistent ⇒ admissible (h(G) = 0)',{sz:15,c:COL.gray});AI_tx(B,3,hy(3,-4.5),'larger admissible h ⇒ fewer expansions',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%5)/5,p=u<.5?[lerp(n[0],r[0],u*2),lerp(n[1],r[1],u*2),0]:[lerp(r[0],g[0],(u-.5)*2),lerp(r[1],g[1],(u-.5)*2),0];b.D(p,.2,{f:COL.teal});const v=(t%2)/2;b.L([n,g],{c:COL.gold,w:3+2*sin(v*PI)})})}},
 {tp:6,t:'Hill climbing: three ways to get stuck',
  d:'Hill climbing keeps only the current state, looks at every neighbour and moves to the best one; it stops when no neighbour is better. It uses almost no memory but is greedy. Three traps: a local maximum (a small peak beside a higher one), a plateau (all neighbours score the same) and a ridge (progress needs a zig-zag of sideways moves). Repairs: random restarts and limited sideways moves.',
  draw(B,i){const D=-0.4;B=AI_sh(B,D);
   const f1=x=>1.5*exp(-pow(x+1.1,2)/.22)+2.8*exp(-pow(x-1.1,2)/.55)+.1,f2=x=>1.9/(1+exp(7*(abs(x)-1.05)))+.1,f3=x=>.5+(x+1.8)/3.6*2.3+.22*sin(7*x);
   const land=(x0,f,c,l)=>{ribbon(B,x=>.75*f(x-x0),x0-1.8,x0+1.8,.7,{f:c});AI_tx(B,x0,hy2(x0,-2.3),l,{b:1,sz:16,c:COL.red})};
   const hy2=AI_m2();land(-3.9,f1,COL.teal,'local maximum');land(0,f2,COL.gold,'plateau');land(3.9,f3,COL.pink,'ridge');
   AI_pill(B,0,3.1,11.6,'move to the best neighbour; stop when none is better',COL.teal,18,AI_m2());
   AI_tx(B,0,-3.3,'memory O(1): only the current state is kept',{sz:15,c:COL.gray});AI_tx(B,0,-3.9,'repairs: random restarts · a few sideways moves',{b:1,sz:16,c:COL.green});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%4)/4,x=-1.7+Math.min(1,u*1.6)*1.25;b.D([-3.9+x,.75*f1(x)+.25,0],.2,{f:COL.red});const x2=-1.4+u*2.8;b.D([x2,.75*f2(x2)+.25,0],.2,{f:COL.red});const x3=-1.6+u*3.2;b.D([3.9+x3,.75*f3(x3)+.25,0],.2,{f:COL.red})})}},
 {tp:7,t:'Simulated annealing: accept worse moves with probability e^(ΔE/T)',
  d:'Simulated annealing adds a controlled chance of going downhill. For a move with ΔE = value(next) − value(current): if ΔE > 0 accept it; otherwise accept it with probability e^(ΔE/T). At a high temperature T almost everything is accepted, so the search explores; as T falls on a cooling schedule the probability of a downhill move shrinks and the search turns into hill climbing. That is how it escapes local maxima.',
  draw(B,i){const D=-1.1;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   B.A([-5.9,-2.2,0],[.3,-2.2,0],{c:COL.ink,w:2});B.A([-5.9,-2.2,0],[-5.9,1.8,0],{c:COL.ink,w:2});AI_tx(B,.7,-2.2,'ΔE',{sz:15});AI_tx(B,-5.9,2.15,'P(accept)',{sz:15});AI_tx(B,-5.9,-2.6,'−3',{sz:13,c:COL.gray});AI_tx(B,.2,-2.6,'0',{sz:13,c:COL.gray});
   [[2,COL.gold,-1.6],[1,COL.teal,-.9],[.5,COL.blue,-.45]].forEach(c=>{B.F(d=>[-5.9+(d+3)/3*6.1,-2.2+exp(d/c[0])*4,0],-3,0,{c:c[1],w:2.8});AI_tx(B,-5.9+(c[2]+3)/3*6.1+.55,-2.2+exp(c[2]/c[0])*4,'T = '+c[0],{sz:15,c:c[1],b:1})});
   B.A([1.4,-2.2,0],[6,-2.2,0],{c:COL.ink,w:2});B.A([1.4,-2.2,0],[1.4,1.8,0],{c:COL.ink,w:2});B.F(u=>[1.4+u/5*4.6,-2.2+exp(-u*.9)*3.6,0],0,5,{c:COL.blue,w:2.8});AI_tx(B,6,-2.6,'time',{sz:15});AI_tx(B,1.4,2.15,'T',{sz:15});AI_tx(B,4.2,hy(4.2,1.4),'cooling schedule',{sz:15,c:COL.blue});
   AI_tx(B,-2.8,hy(-2.8,-3.3),'downhill move: P = e^(ΔE/T)',{b:1,sz:16,c:COL.red});
   AI_pill(B,3.7,-2.9,4.8,'ΔE > 0 → accept',COL.green,16,m);AI_pill(B,3.7,-3.7,4.8,'ΔE ≤ 0 → accept with prob. e^(ΔE/T)',COL.red,14,m);
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%6)/6,x=1.4+u*4.6,y=-2.2+exp(-u*5*.9)*3.6;b.D([x,y,0],.2,{f:COL.red});const T=2*pow(.3,u),d=-2.6+sin(t*3)*.3;b.D([-5.9+(d+3)/3*6.1,-2.2+exp(d/T)*4,0],.18,{f:COL.gold})})}},
 {tp:8,t:'Minimax: back the values up the game tree',
  d:'Minimax assumes two players, MAX and MIN, with perfect information and opposite goals. First give the terminal positions their values (the leaves). Then back them up: each MIN node takes the smallest of its children, as the opponent would; each MAX node takes the largest. The root value is the outcome with best play by both sides, and the best move is the branch that achieves it — here the right branch, value 5.',
  draw(B,i){const D=-0.6;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const R=[0,2.5,0],MN=[[-3.7,.6,0],[0,.6,0],[3.7,.6,0]],LV=[];MN.forEach((p,j)=>{for(let k=0;k<3;k++)LV.push([p[0]-1.3+k*1.3,-1.8,0])});
   const V=[3,12,8,2,4,6,14,5,5];
   MN.forEach(p=>B.L([R,p],{c:COL.ink,w:2.2}));LV.forEach((p,k)=>B.L([MN[k/3|0],p],{c:COL.ink,w:1.8}));
   AI_rect(B,0,2.5,1.9,.9,m,{f:COL.gold,a:.35,nostroke:1});AI_tx(B,0,hy(0,2.5),'MAX',{b:1,sz:17,c:COL.ink});
   MN.forEach(p=>{AI_rect(B,p[0],p[1],1.9,.9,m,{f:COL.teal,a:.3,nostroke:1});AI_tx(B,p[0],hy(p[0],p[1]),'MIN',{b:1,sz:17})});
   LV.forEach((p,k)=>{AI_nd(B,p[0],p[1],''+V[k],COL.paper,{r:.45,sz:16})});
   [3,2,5].forEach((v,j)=>AI_tx(B,MN[j][0]+1.15,MN[j][1],'→ '+v,{b:1,sz:18,c:COL.gold}));
   AI_tx(B,1.3,hy(1.3,2.5),'= 5',{b:1,sz:20,c:COL.red});AI_tx(B,2.2,hy(2.2,2.6),'we are MAX; the opponent plays MIN',{sz:14,c:COL.gray,a:'left'});
   AI_tx(B,0,-3.1,'leaves → MIN takes the smallest → MAX takes the largest',{b:1,sz:16,c:COL.ink});AI_tx(B,0,-3.8,'best move: the right branch (value 5)',{sz:15,c:COL.red});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.4)%3;if(k===0)LV.forEach(p=>b.C(p,.6,{n:'z',c:COL.gold,w:2.2}));if(k===1)MN.forEach(p=>b.C([p[0]+1.15,p[1],0],.5,{n:'z',c:COL.gold,w:2.2}));if(k===2){b.L([R,MN[2]],{c:COL.red,w:5});b.C([1.3,hy(1.3,2.5),0],.6,{n:'z',c:COL.red,w:2.4})}})}},
 {tp:9,t:'Alpha-beta pruning: cut branches that cannot matter',
  d:'Alpha-beta pruning runs minimax but carries two numbers: α is the value MAX can already guarantee, β the value MIN can guarantee. As soon as α ≥ β at a node, its other children cannot change the decision and are cut. The left branch gives α = 5. The middle MIN node sees a 4: it can only return 4 or less, so the rest is pruned. The right MIN node sees 6, then 3 ≤ α, and its last child is pruned. The root still gets 5.',
  draw(B,i){const D=-0.6;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const R=[0,2.5,0],MN=[[-3.7,.6,0],[0,.6,0],[3.7,.6,0]],LV=[];MN.forEach(p=>{for(let k=0;k<3;k++)LV.push([p[0]-1.3+k*1.3,-1.8,0])});
   const V=[5,7,9,4,8,6,6,3,9],PR=[4,5,8];
   MN.forEach((p,j)=>B.L([R,p],{c:COL.ink,w:j===0?4:2.2}));LV.forEach((p,k)=>{const pr=PR.includes(k);B.L([MN[k/3|0],p],{c:pr?COL.gray:COL.ink,w:1.8,d:pr?[4,4]:undefined})});
   AI_rect(B,0,2.5,1.9,.9,m,{f:COL.gold,a:.35,nostroke:1});AI_tx(B,0,hy(0,2.5),'MAX',{b:1,sz:17});AI_tx(B,1.35,hy(1.35,2.5),'α = 5',{b:1,sz:18,c:COL.red});
   MN.forEach((p,j)=>{AI_rect(B,p[0],p[1],1.9,.9,m,{f:COL.teal,a:.3,nostroke:1});AI_tx(B,p[0],hy(p[0],p[1]),'MIN',{b:1,sz:17});AI_tx(B,p[0]+1.25,hy(p[0]+1.25,p[1]),['β = 5','β = 4 ≤ α','β = 3 ≤ α'][j],{b:1,sz:14,c:j?COL.red:COL.gold})});
   LV.forEach((p,k)=>{const pr=PR.includes(k);AI_nd(B,p[0],p[1],pr?'✕':''+V[k],pr?COL.gray:COL.paper,{r:.45,sz:16,c:pr?COL.paper:COL.ink});if(pr)AI_tx(B,p[0],p[1]-.9,'pruned',{sz:13,c:COL.red})});
   AI_tx(B,0,-3.6,'α ≥ β ⇒ stop expanding this node',{b:1,sz:16,c:COL.ink});AI_tx(B,0,-4.2,'same root value 5, fewer nodes examined',{sz:15,c:COL.red});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%5;if(k===0){for(let j=0;j<3;j++)b.C(LV[j],.6,{n:'z',c:COL.gold,w:2.2})}if(k===1)b.C([1.35,hy(1.35,2.5),0],.6,{n:'z',c:COL.red,w:2.2});if(k===2){b.C(LV[3],.6,{n:'z',c:COL.gold,w:2.2});b.L([MN[1],LV[4]],{c:COL.red,w:4});b.L([MN[1],LV[5]],{c:COL.red,w:4})}if(k===3){b.C(LV[6],.6,{n:'z',c:COL.gold,w:2.2});b.C(LV[7],.6,{n:'z',c:COL.gold,w:2.2});b.L([MN[2],LV[8]],{c:COL.red,w:4})}if(k===4){b.L([R,MN[0]],{c:COL.red,w:5});b.L([MN[0],LV[0]],{c:COL.red,w:5})}})}},
 {tp:10,t:'Constraint satisfaction: map colouring with backtracking',
  d:'A CSP has variables with domains of values and constraints on allowed combinations. In map colouring the regions are variables, colours are the domain and neighbours must differ. Backtracking assigns variables one at a time; when a region has no legal colour, it undoes the latest assignment and tries the next value. Watch Q fail after NSW takes red, then NSW switch to green — and the map is completed.',
  draw(B,i){const D=-.4;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const R={WA:[1,2.6,2,3.2],NT:[2.75,3.6,1.5,1.2],Q:[4.75,3.6,2.5,1.2],SA:[3.25,2,2.5,2],NSW:[5.25,2,1.5,2],V:[5,.5,2,1],T:[7,.5,1.2,1]},P={};
   Object.keys(R).forEach(k=>{const r=R[k],x=-5.8+r[0]*.8,y=r[1]*1.05-1.3;P[k]=[x,y,r[2]*.8,r[3]*1.05];AI_rect(B,x,y,r[2]*.8-.08,r[3]*1.05-.08,m,{f:COL.paper,a:.7});AI_tx(B,x,m(x,y),k,{b:1,sz:15,c:COL.gray})});
   AI_tx(B,-2.8,hy(-2.8,-2.5),'Australia map colouring with 3 colours',{b:1,sz:15,c:COL.gold});
   const T=['WA = red','NT = green (≠ WA)','SA = blue (≠ WA, NT)','NSW = red (≠ SA)','Q: red ✗ green ✗ blue ✗ → back','NSW = green (next value)','Q = red (≠ NT, SA, NSW)','V = red (≠ SA, NSW)','T = red → solution ✓'],Y=k=>3.2-k*.72;
   T.forEach((s,k)=>AI_tx(B,3.9,hy(3.9,Y(k)),s,{sz:14,b:k===8||k===4,c:k===8?COL.green:(k===4?COL.red:COL.ink)}));
   AI_tx(B,0,hy(0,-3.6),'variables = regions · domain = {red, green, blue} · constraint: neighbours differ',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%9,y=Y(k);AI_rect(b,3.9,y,4.5,.68,m,{c:COL.gold,w:2.2});const cl={r:COL.red,g:COL.green,b:COL.blue},st={WA:'r',NT:k>=1?'g':'',SA:k>=2?'b':'',NSW:k<3?'':(k<5?'r':'g'),Q:k===4?'x':(k>=6?'r':''),V:k>=7?'r':'',T:k>=8?'r':''};
   Object.keys(P).forEach(n=>{const v=st[n],p=P[n];if(!v)return;AI_rect(b,p[0],p[1],p[2],p[3],m,{f:v==='x'?COL.paper:cl[v],a:v==='x'?.95:.62,nostroke:1});if(v==='x')b.T([p[0]+.5,m(p[0]+.5,p[1]),0],'✗',{b:1,sz:26,c:COL.red})})})}}
];

// ---------------- Unit 3: Knowledge representation and reasoning ----------------
PACK['ai:2']=[
 {tp:0,t:'Knowledge representation: four things a good formalism must do',
  d:'A knowledge representation is a language for facts plus a method for reasoning with them. It is judged on four properties. Representational adequacy: can it express everything the domain needs? Inferential adequacy: can it derive new knowledge, not just store it? Inferential efficiency: can the reasoning be kept fast? Acquisitional efficiency: can new knowledge be added easily? Learn all four.',
  draw(B,i){const D=-.7;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const C=[[-3.1,1.2,'Representational adequacy','can it express everything','the domain needs?',COL.teal],[3.1,1.2,'Inferential adequacy','can it derive new knowledge,','not just store facts?',COL.gold],[-3.1,-1.7,'Inferential efficiency','can the reasoning be guided','so that it stays fast?',COL.blue],[3.1,-1.7,'Acquisitional efficiency','can new knowledge be added','easily, by people or learning?',COL.pink]];
   C.forEach(c=>{AI_rect(B,c[0],c[1],6,2.4,m,{f:c[4],a:.12,nostroke:1});AI_tx(B,c[0],hy(c[0],c[1]+.65),c[2],{b:1,sz:17,c:c[4]});AI_tx(B,c[0],hy(c[0],c[1]-.05),c[3],{sz:15});AI_tx(B,c[0],hy(c[0],c[1]-.65),c[3+1],{sz:15})});
   AI_pill(B,0,3.5,11.6,'facts + a way to reason with them',COL.teal,18,m);
   ['world','facts','representation','inference','new facts'].forEach((s,k)=>{const x=-4.8+k*2.4;AI_tx(B,x,hy(x,-3.9),s,{sz:15,c:k===4?COL.green:COL.ink,b:1});if(k<4)B.A([x+.9,hy(x+.9,-3.9),0],[x+1.5,hy(x+1.5,-3.9),0],{c:COL.gray,w:1.8})});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.4)%4,c=C[k];AI_rect(b,c[0],c[1],6.3,2.7,m,{c:COL.gold,w:2.8})})}},
 {tp:0,t:'Propositional logic: how a sentence is built (syntax)',
  d:'Propositional logic is about propositions (true or false) built from atomic sentences (P, Q, R, True, False) with the connectives ¬, ∧, ∨, ⇒ and ⇔. The parse tree shows how (¬P ∨ Q) ⇒ R is assembled: ¬ applies to P, ∨ joins ¬P and Q, and ⇒ joins the bracketed sentence to R. Precedence, tightest first: ¬, ∧, ∨, ⇒, ⇔. A literal is an atom or a negated atom — the unit resolution uses.',
  draw(B,i){const D=-.8;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const N={'⇒':[-2.6,2.4],'∨':[-4.2,.8],'¬':[-5.3,-.8],'P':[-5.3,-2.4],'Q':[-3.1,-.8],'R':[-.4,.8]};
   const E=[['⇒','∨'],['⇒','R'],['∨','¬'],['∨','Q'],['¬','P']];
   E.forEach(e=>B.L([[N[e[0]][0],N[e[0]][1],0],[N[e[1]][0],N[e[1]][1],0]],{c:COL.ink,w:2}));
   Object.keys(N).forEach(k=>{const big='⇒∨¬'.includes(k);AI_rect(B,N[k][0],N[k][1],1.1,1.1,m,{f:big?COL.gold:COL.paper,a:big?.5:.9,nostroke:1});AI_tx(B,N[k][0],m(N[k][0],N[k][1]),k,{b:1,sz:big?24:20,c:big?COL.ink:COL.teal})});
   AI_tx(B,-5.3,hy(-5.3,-3.3),'atoms: P, Q, R',{sz:14,c:COL.teal,b:1});AI_tx(B,-2.6,hy(-2.6,3.3),'connectives',{sz:14,c:COL.gold,b:1});
   AI_rect(B,3.1,.2,6,6.2,m,{f:COL.paper,a:.6,nostroke:1});
   const G=[['Sentence := Atomic','| Complex',COL.ink],['Atomic := True, False, P, Q, R','',COL.ink],['Complex := ¬ Sentence','| Sentence ∧ Sentence',COL.ink],['','| Sentence ∨ Sentence',COL.ink],['','| Sentence ⇒ Sentence',COL.ink],['','| Sentence ⇔ Sentence',COL.ink],['literal := P  or  ¬P','',COL.red],['precedence: ¬ ∧ ∨ ⇒ ⇔','(tightest first)',COL.gray]];
   G.forEach((g,k)=>{const y=2.7-k*.78;AI_tx(B,3.0,hy(3.0,y),g[0],{sz:14,a:'left',c:g[2],b:k===6});if(g[1])AI_tx(B,3.0,hy(3.0,y-.38),g[1],{sz:14,a:'left',c:g[2],dx:14})});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%4,seq=[['P'],['P','¬'],['P','¬','Q','∨'],['P','¬','Q','∨','R','⇒']][k];seq.forEach(s=>{const p=N[s];b.C([p[0],m(p[0],p[1]),0],.68,{n:'z',c:COL.red,w:2})})})}},
 {tp:0,t:'Propositional semantics: truth tables and entailment',
  d:'Semantics says when a sentence is true. Every connective is fixed by a truth table; the one to remember is implication: P ⇒ Q is false only when P is true and Q is false. Entailment, written KB ⊨ α, means α is true in every model in which KB is true — the models of KB form a subset of the models of α. Truth tables can check entailment for a handful of atoms; resolution, the next step, scales it up.',
  draw(B,i){const D=-.8;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const X=j=>-5.5+j*1.1,H=['P','Q','¬P','P ∧ Q','P ∨ Q','P ⇒ Q','P ⇔ Q'];
   AI_rect(B,X(5),.4,1.05,3.6,m,{f:COL.gold,a:.3,nostroke:1});
   H.forEach((h,j)=>AI_tx(B,X(j),hy(X(j),2.3),h,{b:1,sz:15,c:j===5?COL.red:COL.ink}));
   const R=[['T','T','F','T','T','T','T'],['T','F','F','F','T','F','F'],['F','T','T','F','T','T','F'],['F','F','T','F','F','T','T']];
   R.forEach((r,k)=>{const y=1.5-k*.75;if(k===1)AI_rect(B,-2.2,y,6.9,.7,m,{f:COL.red,a:.12,nostroke:1});r.forEach((v,j)=>AI_tx(B,X(j),hy(X(j),y),v,{sz:15,b:j===5,c:j===5?(k===1?COL.red:COL.gold):COL.ink}))});
   AI_tx(B,-2.2,hy(-2.2,-1.3),'P ⇒ Q is false only in the red row',{b:1,sz:15,c:COL.red});
   AI_rect(B,4.2,.5,3.6,4.2,m,{f:COL.paper,a:.5});AI_tx(B,4.2,hy(4.2,2.3),'all models (worlds)',{sz:14,c:COL.gray});
   AI_rect(B,4.2,.4,2.9,3,m,{f:COL.gold,a:.18,nostroke:1});AI_tx(B,4.2,hy(4.2,1.65),'models of α',{sz:14,c:COL.gold,b:1});
   AI_rect(B,4.2,.1,2.1,2.2,m,{f:COL.teal,a:.3,nostroke:1});AI_tx(B,4.2,hy(4.2,.9),'models of KB',{sz:14,c:COL.teal,b:1});
   AI_tx(B,4.2,hy(4.2,-1.9),'KB ⊨ α: every model of KB',{b:1,sz:15,c:COL.ink});AI_tx(B,4.2,hy(4.2,-2.4),'is also a model of α',{b:1,sz:15,c:COL.ink});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.1)%4,y=1.5-k*.75;AI_rect(b,-2.2,y,7,.75,m,{c:COL.gold,w:2.4});for(let j=0;j<4;j++)b.D([3.5+j*.45,hy(3.5+j*.45,.15+(j%2)*.5),0],.1,{f:COL.teal})})}},
 {tp:1,t:'Before resolution: convert the knowledge base to CNF',
  d:'Resolution only works on clauses, so first convert every sentence to conjunctive normal form (CNF): a conjunction (∧) of clauses, each a disjunction (∨) of literals. Three steps do it: remove ⇒ and ⇔ using A ⇒ B ≡ ¬A ∨ B; push ¬ inward with De Morgan and double negation; distribute ∨ over ∧. A common slip is forgetting that the final result must be an AND of ORs, not the other way round.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const K=[['1','remove ⇒ and ⇔','A ⇒ B ≡ ¬A ∨ B','A ⇔ B ≡ (¬A ∨ B) ∧ (A ∨ ¬B)'],['2','push ¬ inward (De Morgan)','¬(A ∧ B) ≡ ¬A ∨ ¬B','¬(A ∨ B) ≡ ¬A ∧ ¬B,  ¬¬A ≡ A'],['3','distribute ∨ over ∧','A ∨ (B ∧ C) ≡ (A ∨ B) ∧ (A ∨ C)','CNF = an AND of ORs of literals']];
   K.forEach((r,k)=>{const y=2.6-k*1.75;AI_rect(B,-3.1,y,5.6,1.5,m,{f:COL.teal,a:.08,nostroke:1});B.D([-5.3,hy(-5.3,y+.3),0],.3,{f:COL.teal});AI_tx(B,-5.3,hy(-5.3,y+.3),r[0],{b:1,sz:15});AI_tx(B,-4.8,hy(-4.8,y+.3),r[1],{b:1,sz:15,a:'left',c:COL.teal});AI_tx(B,-5.5,hy(-5.5,y-.25),r[2],{sz:14,a:'left'});AI_tx(B,-5.5,hy(-5.5,y-.65),r[3],{sz:14,a:'left',c:COL.gray})});
   AI_tx(B,3.5,hy(3.5,3.1),'example:  (A ∧ B) ⇒ C',{b:1,sz:16,c:COL.ink});
   const X=[['step 1','¬(A ∧ B) ∨ C','A ⇒ B ≡ ¬A ∨ B'],['step 2','(¬A ∨ ¬B) ∨ C','De Morgan, then drop brackets'],['CNF','¬A ∨ ¬B ∨ C','one clause of three literals']];
   X.forEach((r,k)=>{const y=2.1-k*1.15;AI_tx(B,1.6,hy(1.6,y),r[0],{sz:14,c:COL.teal,b:1,a:'left'});AI_tx(B,3.6,hy(3.6,y),r[1],{b:1,sz:17,c:k===2?COL.red:COL.ink});AI_tx(B,1.6,hy(1.6,y-.4),r[2],{sz:13,c:COL.gray,a:'left'})});
   AI_tx(B,1.6,hy(1.6,-2),'example 2:  A ∨ (B ∧ C)',{b:1,sz:15,c:COL.ink,a:'left'});AI_tx(B,1.6,hy(1.6,-2.5),'step 3:  (A ∨ B) ∧ (A ∨ C)',{b:1,sz:15,c:COL.red,a:'left'});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%6,y=k<3?2.6-k*1.75:2.1-(k-3)*1.15;if(k<3)AI_rect(b,-3.1,y,5.9,1.7,m,{c:COL.gold,w:2.6});else AI_rect(b,3.5,y,5.4,.95,m,{c:COL.gold,w:2.6})})}},
 {tp:2,t:'First-order logic syntax: objects, predicates, functions',
  d:'First-order logic (FOL) is about objects and relations. Constants name objects (John); variables range over objects (x); functions map objects to objects (Mother(John)); predicates are true or false of objects (King(John), Brother(x, y)). An atomic sentence is a predicate applied to terms, and a term is a constant, a variable or a function of terms. Sentences add connectives and the quantifiers ∀ and ∃.',
  draw(B,i){const D=-.8;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const box=(x,y,w,s,c,sz)=>{AI_rect(B,x,y,w,.85,m,{f:c,a:.3,nostroke:1});AI_tx(B,x,m(x,y),s,{b:1,sz:sz||16,c:COL.ink})};
   AI_tx(B,-2.5,hy(-2.5,3.3),'an atomic sentence:  predicate ( term , term )',{b:1,sz:16,c:COL.gold});
   box(-4.9,2.4,2.6,'Brother',COL.teal);AI_tx(B,-3.3,hy(-3.3,2.4),'(',{sz:22});box(-2.3,2.4,1.6,'Richard',COL.gold);AI_tx(B,-1.2,hy(-1.2,2.4),',',{sz:22});box(-.1,2.4,1.4,'John',COL.gold);AI_tx(B,.9,hy(.9,2.4),')',{sz:22});
   AI_tx(B,-4.9,hy(-4.9,1.75),'predicate',{sz:13,c:COL.teal,b:1});AI_tx(B,-2.3,hy(-2.3,1.75),'constant',{sz:13,c:COL.gold,b:1});AI_tx(B,-.1,hy(-.1,1.75),'constant',{sz:13,c:COL.gold,b:1});
   AI_tx(B,-2.5,hy(-2.5,.9),'a term can also be a function of terms:',{sz:14,c:COL.gray});
   box(-4.4,-.1,1.4,'Mother',COL.pink);AI_tx(B,-3.5,hy(-3.5,-.1),'(',{sz:22});box(-2.5,-.1,1.4,'John',COL.gold);AI_tx(B,-1.6,hy(-1.6,-.1),')',{sz:22});AI_tx(B,-.9,hy(-.9,-.1),'= Alice',{b:1,sz:16,c:COL.ink});AI_tx(B,-4.4,hy(-4.4,-.75),'function',{sz:13,c:COL.pink,b:1});
   box(-4.9,-1.9,3.2,'King ( John )',COL.teal);box(-.9,-1.9,3,'x  is a variable',COL.blue,15);
   AI_tx(B,-2.5,hy(-2.5,-3.2),'sentences:  King(John) ∧ Brother(Richard, John)',{sz:15,c:COL.ink});AI_tx(B,-2.5,hy(-2.5,-3.8),'quantifiers:  ∀x …   ∃y …',{sz:15,c:COL.ink});
   const V=[['objects','constants: John, Richard','variables: x, y'],['functions','Mother(John) = Alice','map objects to objects'],['predicates','King(John), Brother(x, y)','true or false'],['sentences','atomic, or joined by','∧ ∨ ¬ ⇒ ⇔, ∀ ∃']];
   V.forEach((r,k)=>{const y=2.8-k*1.5;AI_tx(B,4,hy(4,y),r[0],{b:1,sz:16,c:COL.red});AI_tx(B,4,hy(4,y-.45),r[1],{sz:14});AI_tx(B,4,hy(4,y-.85),r[2],{sz:14,c:COL.gray})});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%3,y=2.8-k*1.5;AI_rect(b,3.9,y,4.9,1.4,m,{c:COL.gold,w:2.4})})}},
 {tp:2,t:'Quantifiers: ∀ goes with ⇒, ∃ goes with ∧',
  d:'The universal quantifier ∀x reads “for every x”; the existential ∃x reads “there is some x”. Two patterns cover almost every sentence: ∀x King(x) ⇒ Person(x) says every king is a person, and ∃x King(x) ∧ Person(x) says some king is a person. Watch the connectives: ∀x King(x) ∧ Person(x) claims everyone is a king, and ∃x King(x) ⇒ Person(x) is satisfied by anyone who is not a king — both are classic exam traps.',
  draw(B,i){const D=-.7;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const king=[1,5],dot=(x,y,f,c)=>{B.D([x,hy(x,y),0],.28,{f});if(c)B.T([x,hy(x,y)+.55,0],'♔',{sz:16,c})};
   AI_tx(B,-5.6,hy(-5.6,2.9),'∀x  King(x) ⇒ Person(x)',{b:1,sz:17,c:COL.teal,a:'left'});AI_tx(B,-5.6,hy(-5.6,2.35),'“every king is a person” — true',{sz:14,c:COL.gray,a:'left'});
   for(let j=0;j<8;j++)dot(-5.2+j*.9,1.5,COL.teal,king.includes(j));
   B.L([[-5.6,hy(-5.6,.9),0],[1.3,hy(1.3,.9),0]],{c:COL.teal,w:2});B.A([1.3,hy(1.3,.9),0],[1.6,hy(1.6,.9),0],{c:COL.teal,w:2});AI_tx(B,-2,hy(-2,.45),'the arrow sweeps over every object',{sz:13,c:COL.teal});
   AI_tx(B,-5.6,hy(-5.6,-.6),'∃x  King(x) ∧ Person(x)',{b:1,sz:17,c:COL.gold,a:'left'});AI_tx(B,-5.6,hy(-5.6,-1.15),'“some king is a person” — true',{sz:14,c:COL.gray,a:'left'});
   for(let j=0;j<8;j++)dot(-5.2+j*.9,-2,COL.gold,king.includes(j));
   B.C([-5.2+1*.9,hy(-5.2+.9,-2),0],.5,{n:'z',c:COL.gold,w:2.4});AI_tx(B,-2,hy(-2,-3),'one witness is enough',{sz:13,c:COL.gold});
   AI_tx(B,4.3,hy(4.3,2.3),'traps',{b:1,sz:17,c:COL.red});AI_tx(B,4.3,hy(4.3,1.5),'✗  ∀x King(x) ∧ Person(x)',{b:1,sz:14,c:COL.red});AI_tx(B,4.3,hy(4.3,1.05),'claims everyone is a king',{sz:13,c:COL.gray});
   AI_tx(B,4.3,hy(4.3,.1),'✗  ∃x King(x) ⇒ Person(x)',{b:1,sz:14,c:COL.red});AI_tx(B,4.3,hy(4.3,-.35),'true if anyone is not a king',{sz:13,c:COL.gray});
   AI_tx(B,4.3,hy(4.3,-1.5),'rule of thumb',{b:1,sz:15,c:COL.ink});AI_tx(B,4.3,hy(4.3,-2.1),'∀ usually pairs with ⇒',{sz:15,c:COL.teal});AI_tx(B,4.3,hy(4.3,-2.7),'∃ usually pairs with ∧',{sz:15,c:COL.gold});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%6)/6,j=Math.floor(u*8)%8,x=-5.2+j*.9;b.C([x,hy(x,1.5),0],.5,{n:'z',c:COL.red,w:2.4});const j2=king[Math.floor(t/3)%2];b.C([-5.2+j2*.9,hy(-5.2+j2*.9,-2),0],.5,{n:'z',c:COL.red,w:2.4})})}},
 {tp:3,t:'Forward chaining with variables: who is a criminal?',
  d:'Forward chaining is data-driven: start from the facts and fire every rule whose premises are satisfied, adding its conclusion as a new fact, until nothing new appears. With variables, a rule fires when its premises match facts through a substitution (unification). Here the facts fire R3 and R4; the derived facts then let R2 and finally R1 fire, deriving Criminal(West).',
  draw(B,i){const D=-.3;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const F=[['Missile(M1)',2.6],['Enemy(Nono, America)',1.6],['Missile(M1) ∧ Owns(West, M1)',.6],['American(West)',-1.3]];
   const W=[['Weapon(M1)',2.6],['Hostile(Nono)',1.6],['Sells(West, M1, Nono)',.6]],R=['R3','R4','R2'];
   F.forEach(f=>AI_tx(B,-2.6,hy(-2.6,f[1]),f[0],{sz:14,a:'right',c:COL.ink}));W.forEach((w,k)=>{AI_tx(B,-.4,hy(-.4,w[1]),w[0],{sz:14,a:'left',c:COL.teal,b:1});B.A([-2.3,hy(-2.3,w[1]),0],[-.7,hy(-.7,w[1]),0],{c:COL.gold,w:2});AI_tx(B,-1.5,hy(-1.5,w[1]+.3),R[k],{sz:13,c:COL.gold,b:1})});
   AI_pill(B,4.3,-1.3,3.4,'Criminal(West)',COL.red,16,m);AI_tx(B,4.3,hy(4.3,-.35),'R1',{sz:13,c:COL.gold,b:1});
   W.forEach(w=>B.L([[2.3,hy(2.3,w[1]),0],[2.7,hy(2.7,-1.1),0]],{c:COL.gray,w:1.2,d:[4,4]}));B.A([-2.3,hy(-2.3,-1.3),0],[2.5,hy(2.5,-1.3),0],{c:COL.gray,w:1.2,d:[4,4]});
   
   const S=['R1: American(x) ∧ Weapon(y) ∧ Sells(x, y, z) ∧ Hostile(z) ⇒ Criminal(x)','R2: Missile(x) ∧ Owns(West, x) ⇒ Sells(West, x, Nono)','R3: Missile(x) ⇒ Weapon(x)','R4: Enemy(x, America) ⇒ Hostile(x)'];
   S.forEach((s,k)=>AI_tx(B,0,hy(0,-2.3-k*.55),s,{sz:13,c:COL.gray}));
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%6;F.forEach(f=>b.L([[-5.9,hy(-5.9,f[1]-.22),0],[-2.5,hy(-2.5,f[1]-.22),0]],{c:COL.red,w:2.4}));if(k>=1)b.L([[-2.3,hy(-2.3,2.6),0],[-.7,hy(-.7,2.6),0]],{c:COL.red,w:4});if(k>=2)b.L([[-2.3,hy(-2.3,1.6),0],[-.7,hy(-.7,1.6),0]],{c:COL.red,w:4});if(k>=3)b.L([[-2.3,hy(-2.3,.6),0],[-.7,hy(-.7,.6),0]],{c:COL.red,w:4});if(k>=4){W.forEach(w=>b.L([[2.3,hy(2.3,w[1]),0],[2.7,hy(2.7,-1.1),0]],{c:COL.red,w:2.6}));b.L([[-2.3,hy(-2.3,-1.3),0],[2.5,hy(2.5,-1.3),0]],{c:COL.red,w:2.6})}if(k>=5)b.C([4.3,hy(4.3,-1.3),0],.9,{n:'z',c:COL.red,w:3})})}},
 {tp:4,t:'Backward chaining: prove the goal by breaking it into subgoals',
  d:'Backward chaining is goal-driven: to prove a goal, find a rule that concludes it, prove its premises as new subgoals, and stop when every subgoal is a known fact. If a subgoal cannot be proved, back up and try the next rule for its parent — this is how Prolog answers a query. Rule R1 fails because E is neither a fact nor the conclusion of a rule; R2 succeeds because C, F and H are reachable from facts.',
  draw(B,i){const D=-.7;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const N={G:[0,2.6],A:[-4.2,.9],B:[-2.4,.9],C:[2.4,.9],F:[4.2,.9],D:[-3.3,-.8],E:[-1.5,-.8],H:[4.2,-.8]};
   [['G','A'],['G','B'],['G','C'],['G','F'],['B','D'],['B','E'],['F','H']].forEach(e=>B.L([[N[e[0]][0],N[e[0]][1],0],[N[e[1]][0],N[e[1]][1],0]],{c:COL.gray,w:1.8}));
   [['R1',-3.3,1.9],['R2',3.3,1.9],['R3',-2.4,0],['R4',4.9,0]].forEach(r=>AI_tx(B,r[1],hy(r[1],r[2]),r[0],{sz:13,c:COL.gold,b:1}));
   Object.keys(N).forEach(k=>{const f='ACDH'.includes(k),c=f?COL.teal:(k==='E'?COL.red:(k==='G'?COL.gold:COL.paper));AI_nd(B,N[k][0],N[k][1],k,c,{sz:17,c:f?COL.paper:COL.ink});AI_tx(B,N[k][0],N[k][1]-.7,f?'fact ✓':(k==='E'?'✗ no rule':''),{sz:12,c:f?COL.teal:COL.red})});
   AI_tx(B,0,hy(0,3.4),'goal',{sz:14,c:COL.gold,b:1});
   const T=[['1','goal G: try R1 → need A, B'],['2','A is a fact ✓ → still need B'],['3','B: try R3 → need D and E'],['4','D ✓, but E ✗ → backtrack'],['5','goal G: try R2 → need C, F'],['6','C is a fact ✓'],['7','F: try R4 → H is a fact ✓'],['8','all subgoals proved ⇒ G ✓']];
   T.forEach((s,k)=>{const x=k<4?-3.2:3.2,y=-(k%4)*.55-2.3;AI_tx(B,x,hy(x,y),(k+1)+'  '+s[1],{sz:14,b:k===7,c:k===7?COL.green:(k===3?COL.red:COL.ink)})});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%8,seq=[['G'],['G','A'],['G','A','B'],['G','A','B','D'],['G','A','B','D','E'],['G','C'],['G','C','F'],['G','C','F','H']][k];seq.forEach(s=>b.C([N[s][0],N[s][1],0],.6,{n:'z',c:s==='E'?COL.red:COL.gold,w:2.6}))})}},
 {tp:5,t:'Resolution in first-order logic: unify, then resolve',
  d:'Resolution in FOL adds one step: literals must be made identical before they cancel. Convert the knowledge base and the negated goal to CNF, rename variables apart, then find two complementary literals and unify them — a substitution θ makes their arguments equal. Drop the pair, apply θ to the rest and join the remaining literals into the resolvent. Repeat until the empty clause □ appears: the goal is proved.',
  draw(B,i){const D=-1.4;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const pill=(x,y,w,s,c,sz)=>{AI_rect(B,x,y,w,.8,m,{f:c,a:.3,nostroke:1});AI_tx(B,x,m(x,y),s,{b:1,sz:sz||16,c:COL.ink})};
   AI_tx(B,-2.6,hy(-2.6,3.3),'clause 1:  Knows(John, x) ⇒ Hates(John, x)',{sz:14,c:COL.gray});
   pill(-4.2,2.4,3,'¬Knows(John, x)',COL.teal);AI_tx(B,-2.4,hy(-2.4,2.4),'∨',{sz:22});pill(-.7,2.4,2.8,'Hates(John, x)',COL.teal);
   AI_tx(B,-2.5,hy(-2.5,1.1),'clause 2 (a fact)',{sz:13,c:COL.gray,a:'left'});pill(-4.2,1.1,3,'Knows(John, Jane)',COL.gold);
   B.A([-4.2,hy(-4.2,1.6),0],[-4.2,hy(-4.2,2.15),0],{c:COL.red,w:2.4});AI_tx(B,-2.3,hy(-2.3,1.9),'unify:  x := Jane   (θ = {x / Jane})',{b:1,sz:15,c:COL.red,a:'left'});
   B.A([-2.6,hy(-2.6,.3),0],[-2.6,hy(-2.6,-.3),0],{c:COL.ink,w:2.2});AI_tx(B,-2.2,hy(-2.2,0),'the two Knows literals cancel',{sz:13,c:COL.gray,a:'left'});
   AI_tx(B,-4.2,hy(-4.2,-1.3),'resolvent:',{sz:14,c:COL.gray,a:'left'});pill(-1.1,-1.3,3,'Hates(John, Jane)',COL.green);
   const S=['1  KB ∧ ¬Goal → CNF','2  rename variables apart','3  find complementary literals','    and unify them (find θ)','4  drop the pair, apply θ','    to the rest; repeat until','    the empty clause □ appears'];
   S.forEach((s,k)=>AI_tx(B,3.0,hy(3.0,3.3-k*.56),s,{sz:14,a:'left',c:k===6?COL.red:COL.ink,b:k===6}));
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%4;if(k===0){b.C([-4.2,hy(-4.2,2.4),0],1,{n:'z',c:COL.red,w:2.4});b.C([-4.2,hy(-4.2,.9),0],1,{n:'z',c:COL.red,w:2.4})}if(k===1)b.L([[-4.2,hy(-4.2,1.9),0],[-4.2,hy(-4.2,1.35),0]],{c:COL.red,w:4});if(k===2)b.C([-.7,hy(-.7,2.4),0],1,{n:'z',c:COL.gold,w:2.4});if(k===3)b.C([-1.1,hy(-1.1,-1.3),0],1.4,{n:'z',c:COL.green,w:3})})}},
 {tp:6,t:'Frames: slots, values and defaults with inheritance',
  d:'A frame stores one concept as slots (attributes) with values or defaults. A class frame describes a category (Bird: is-a Animal, has-part wings, can fly by default); an instance frame describes an individual (Tweety: instance-of Canary, colour yellow). A missing slot value is inherited along instance-of and is-a links — Tweety “can fly” because Canary is-a Bird. Frames add structure a semantic network lacks.',
  draw(B,i){const D=-.8;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const F=[['Tweety',[['instance-of','Canary'],['colour','yellow'],['age','2']],COL.pink],['Canary',[['is-a','Bird'],['colour','yellow (default)'],['song','trill']],COL.gold],['Bird',[['is-a','Animal'],['has-part','wings, feathers'],['can','fly (default)']],COL.teal]];
   F.forEach((f,k)=>{const x=-4.2+k*4.2;AI_rect(B,x,.3,3.7,4.2,m,{f:f[2],a:.1,nostroke:1});AI_rect(B,x,2.1,3.7,.8,m,{f:f[2],a:.4,nostroke:1});AI_tx(B,x,m(x,2.1),f[0],{b:1,sz:19,c:COL.ink});f[1].forEach((s,j)=>{const y=1.3-j*.95;AI_tx(B,x-1.7,hy(x-1.7,y),s[0],{sz:14,a:'left',c:COL.gray});AI_tx(B,x+.3,hy(x+.3,y),s[1],{sz:14,a:'left',b:1})});if(k<2){B.A([x+1.9,hy(x+1.9,2.1),0],[x+2.3,hy(x+2.3,2.1),0],{c:COL.ink,w:2.2});AI_tx(B,x+2.1,hy(x+2.1,2.55),k?'is-a':'instance-of',{sz:12,c:COL.ink})}});
   AI_tx(B,0,hy(0,3.4),'query:  can Tweety fly?',{b:1,sz:17,c:COL.red});AI_tx(B,0,hy(0,-2.5),'no “can” slot in Tweety or Canary → inherit from Bird → yes',{sz:15,c:COL.green,b:1});AI_tx(B,0,hy(0,-3.2),'a frame = slots + values + defaults, linked by is-a / instance-of',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%5,x=-4.2+(k<3?k:2-k%3*1)*4.2;AI_rect(b,(k===4?2.1:x),.3,3.9,4.4,m,{c:COL.gold,w:2.8});if(k===3||k===4)b.L([[-2.3,hy(-2.3,-1.4),0],[2.1,hy(2.1,-1.4),0]],{c:COL.green,w:3})})}},
 {tp:7,t:'Production systems: the match–select–act cycle',
  d:'A rule-based (production) system has three parts: a production memory of IF–THEN rules, a working memory of facts, and an inference engine. Match: find every rule whose conditions are satisfied by the facts. Select: pick one from this conflict set (most specific, or most recent). Act: add or remove facts in working memory. Repeat until no rule matches. Expert systems are built on this cycle.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m2(),m=hy;
   const card=(x,y,w,h,t,c)=>{AI_rect(B,x,y,w,h,m,{f:c,a:.14,nostroke:1});AI_rect(B,x,y+h/2-.4,w,.8,m,{f:c,a:.4,nostroke:1});AI_tx(B,x,m(x,y+h/2-.4),t,{b:1,sz:14,c:COL.ink})};
   card(-4.5,.6,3.6,3.6,'RULES',COL.gold);AI_tx(B,-4.5,hy(-4.5,1.4),'IF dirt THEN suck',{sz:13});AI_tx(B,-4.5,hy(-4.5,.9),'IF clean THEN move',{sz:13});AI_tx(B,-4.5,hy(-4.5,.4),'IF bump THEN turn',{sz:13});AI_tx(B,-4.5,hy(-4.5,-.4),'production memory',{sz:12,c:COL.gray});
   card(4.5,.6,3.6,3.6,'FACTS',COL.teal);AI_tx(B,4.5,hy(4.5,1.4),'at tile (3, 4)',{sz:13});AI_tx(B,4.5,hy(4.5,.9),'dirt',{sz:13});AI_tx(B,4.5,hy(4.5,.4),'battery low',{sz:13});AI_tx(B,4.5,hy(4.5,-.4),'working memory',{sz:12,c:COL.gray});
   B.C([0,hy(0,.9),0],1.05,{n:'z',f:COL.red,a:.18});B.C([0,hy(0,.9),0],1.05,{n:'z',c:COL.red,w:2.2});AI_tx(B,0,hy(0,1.1),'INFERENCE',{b:1,sz:13,c:COL.red});AI_tx(B,0,hy(0,.65),'ENGINE',{b:1,sz:13,c:COL.red});
   const L=[['1 MATCH',0,2.6],['2 SELECT',2.4,.9],['3 ACT',0,-.8],['repeat',-2.4,.9]];L.forEach(l=>{AI_rect(B,l[1],l[2],1.9,.6,m,{f:COL.paper,a:.9});AI_tx(B,l[1],hy(l[1],l[2]),l[0],{b:1,sz:13})});
   B.A([-2.7,hy(-2.7,2.6),0],[-1.1,hy(-1.1,2.6),0],{c:COL.gold,w:2});AI_tx(B,-1.9,hy(-1.9,3),'rules match',{sz:12,c:COL.gold});
   B.A([1.1,hy(1.1,2.6),0],[2.7,hy(2.7,2.6),0],{c:COL.teal,w:2,d:[5,4]});AI_tx(B,1.9,hy(1.9,3),'act: facts change',{sz:12,c:COL.teal});
   B.A([2.7,hy(2.7,-.8),0],[1.1,hy(1.1,-.8),0],{c:COL.teal,w:2});AI_tx(B,1.9,hy(1.9,-1.2),'facts test the rules',{sz:12,c:COL.teal});
   AI_tx(B,0,hy(0,-2),'conflict set: R1 and R2 both match → select R1 → act: add “suck”',{sz:14,c:COL.ink,b:1});AI_tx(B,0,hy(0,-2.6),'the cycle repeats until no rule matches',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%6)/6*4,k=Math.floor(u),q=u-k,P=[[0,2.3],[2.1,.9],[0,-.5],[-2.1,.9],[0,2.3]],p=[lerp(P[k][0],P[k+1][0],q),lerp(P[k][1],P[k+1][1],q),0];p[1]=m(p[0],p[1]);b.D(p,.18,{f:COL.red})})}},
];

// ---------------- Unit 4: Reasoning under uncertainty ----------------
const AI_m3=()=>AI_hf(.4,.3);
PACK['ai:3']=[
 {tp:0,t:'Where uncertainty comes from, and why probability',
  d:'Logic assumes facts are true or false; real knowledge is rarely so clean. Sensors are noisy, the world has too many variables to describe, rules have exceptions (penguins cannot fly) and some events are random. Probability lets an agent act on graded belief: a number between 0 (impossible) and 1 (certain). In the exam, list the sources of uncertainty, then define probability as a degree of belief.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const C=[[-4.3,1.5,'Noisy sensors','readings are missing or wrong',COL.teal],[-.3,1.5,'Ignorance','too many variables to list',COL.gold],[-4.3,-1.1,'Unreliable rules','exceptions: penguins cannot fly',COL.pink],[-.3,-1.1,'Randomness','dice, weather, opponents',COL.blue]];
   C.forEach(c=>{AI_rect(B,c[0],c[1],3.8,2.2,m,{f:c[3],a:.13,nostroke:1});AI_tx(B,c[0],hy(c[0],c[1]+.45),c[1+1],{b:1,sz:18,c:c[3]});AI_tx(B,c[0],hy(c[0],c[1]-.4),c[2],{sz:14})});
   AI_tx(B,4.6,hy(4.6,3.1),'probability = degree of belief',{b:1,sz:16,c:COL.red});
   B.A([4.6,hy(4.6,-2.6),0],[4.6,hy(4.6,2.3),0],{c:COL.ink,w:2.2});
   [[1,'1','certain','P(sun rises) = 1'],[.5,'0.5','coin flip','P(heads) = 0.5'],[0,'0','impossible','P(2 > 3) = 0']].forEach(t=>{const y=-2.6+t[0]*4.9;B.L([[4.3,hy(4.3,y),0],[4.9,hy(4.9,y),0]],{c:COL.ink,w:2});AI_tx(B,3.9,hy(3.9,y),t[1],{b:1,sz:16,c:COL.gold});AI_tx(B,5.5,hy(5.5,y+.25),t[2],{sz:13,c:COL.ink});AI_tx(B,5.5,hy(5.5,y-.25),t[3],{sz:12,c:COL.gray})});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.4)%5,u=.5+.5*sin(t*1.3),y=-2.6+u*4.9;b.D([4.6,hy(4.6,y),0],.18,{f:COL.red});if(k<4){const c=C[k];AI_rect(b,c[0],c[1],4,2.4,m,{c:COL.gold,w:2.6})}})}},
 {tp:0,t:'Probability review: the rules you will keep using',
  d:'A probability is a number in [0, 1] for each proposition; true has probability 1 and false 0. The complement rule gives P(¬A) = 1 − P(A). For two events, P(A ∨ B) = P(A) + P(B) − P(A ∧ B), because the overlap would be counted twice. The product rule P(A ∧ B) = P(A) · P(B | A) introduces conditional probability, and A and B are independent when P(A ∧ B) = P(A) · P(B). The law of total probability adds up a partition.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   AI_rect(B,-3.5,.1,4.8,4.2,m,{f:COL.paper,a:.5});AI_tx(B,-3.5,hy(-3.5,2.35),'sample space: total probability 1',{sz:13,c:COL.gray});
   B.C([-4.4,hy(-4.4,.2),0],1.35,{n:'z',f:COL.teal,a:.35});B.C([-2.6,hy(-2.6,.2),0],1.35,{n:'z',f:COL.gold,a:.35});
   AI_tx(B,-5,hy(-5,1.2),'A',{b:1,sz:18,c:COL.teal});AI_tx(B,-2,hy(-2,1.2),'B',{b:1,sz:18,c:COL.gold});AI_tx(B,-3.5,hy(-3.5,-.9),'A ∧ B',{b:1,sz:14,c:COL.ink});AI_tx(B,-3.5,hy(-3.5,-1.6),'¬A (outside A)',{sz:13,c:COL.gray});
   const R=[['0 ≤ P(A) ≤ 1;  P(true) = 1,  P(false) = 0',COL.ink],['P(¬A) = 1 − P(A)',COL.ink],['P(A ∨ B) = P(A) + P(B) − P(A ∧ B)',COL.ink],['P(A ∧ B) = P(A) · P(B | A)',COL.ink],['independent ⇔ P(A ∧ B) = P(A) · P(B)',COL.teal],['P(B) = Σᵢ P(B | Aᵢ) · P(Aᵢ)',COL.teal]];
   R.forEach((r,k)=>AI_tx(B,3.4,hy(3.4,2.5-k*.95),r[0],{sz:15,c:r[1],b:k>=4}));
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%4,w=1.5+.8*sin(t*4);if(k===0)b.C([-4.4,hy(-4.4,.2),0],1.35,{n:'z',c:COL.red,w});if(k===1){b.C([-4.4,hy(-4.4,.2),0],1.35,{n:'z',c:COL.red,w});b.C([-2.6,hy(-2.6,.2),0],1.35,{n:'z',c:COL.red,w})}if(k===2)b.C([-3.5,hy(-3.5,.2),0],.55,{n:'z',c:COL.red,w});if(k===3)b.C([-3.5,hy(-3.5,.2),0],.55,{n:'z',c:COL.red,w})})}},
 {tp:0,t:'Conditional probability and independence from a table',
  d:'Conditional probability restricts attention to one row: P(pass | attended) is the fraction of students who attended that passed, 54 out of 60. Compare with P(pass | skipped) = 12/40. Independence means the condition makes no difference: P(A | B) = P(A), or equivalently P(A ∧ B) = P(A) · P(B). Here 0.54 ≠ 0.6 × 0.66 = 0.40, so attending and passing are not independent.',
  draw(B,i){const D=-.8;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const X=[-4.6,-2.4,-.8,.8],Y=k=>1.9-k*1.0;
   [['','pass','fail','total'],['attended',54,6,60],['skipped',12,28,40],['total',66,34,100]].forEach((r,k)=>r.forEach((c,j)=>{const x=X[j],y=Y(k);if(k>0&&j>0)AI_rect(B,x,y,1.5,.85,m,{f:k===3||j===3?COL.gray:(k===1&&j===1?COL.gold:COL.teal),a:.12,nostroke:1});AI_tx(B,x,hy(x,y),''+c,{sz:15,b:k===0||j===0||(k===1&&j===1),c:k===0||j===0?COL.gray:COL.ink})}));
   const R=[['P(pass | attended) = 54 / 60 = 0.9',COL.teal],['P(pass | skipped) = 12 / 40 = 0.3',COL.teal],['P(pass) = 66 / 100 = 0.66',COL.ink],['P(attended ∧ pass) = 0.54',COL.red],['P(attended) · P(pass) = 0.40',COL.red],['0.54 ≠ 0.40 ⇒ not independent',COL.red]];
   R.forEach((r,k)=>AI_tx(B,4,hy(4,2.1-k*.75),r[0],{sz:14,c:r[1],b:k===5}));
   AI_tx(B,0,hy(0,-3.3),'independent ⇔ P(A | B) = P(A) ⇔ P(A ∧ B) = P(A) · P(B)',{sz:15,c:COL.ink,b:1});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%3;if(k===0)AI_rect(b,-2,1.9,4.6,.95,m,{c:COL.gold,w:2.4});if(k===1)AI_rect(b,-2.4,.5,1.6,3.9,m,{c:COL.gold,w:2.4});if(k===2)AI_rect(b,-2.4,1.9,1.6,.95,m,{c:COL.red,w:2.8})})}},
 {tp:1,t:'Bayes’ theorem as a probability tree: the spam filter',
  d:'Bayes’ theorem turns a cause-to-effect probability into an effect-to-cause one: P(H | E) = P(E | H) · P(H) / P(E). A tree makes the denominator visible. Split first by the hypothesis (40% of mail is spam), then by the evidence (“free” appears in 60% of spam, 10% of ham). Multiply along each branch; the evidence probability is the sum of the branches ending in the evidence. Here P(spam | “free”) = 0.24 / 0.30 = 0.8.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const S=[-5.4,.3,0],H={spam:[-2.2,1.8,0],ham:[-2.2,-1.2,0]},L={sf:[2.6,3.0,0],sn:[2.6,1.2,0],hf:[2.6,-.5,0],hn:[2.6,-2.3,0]};
   B.L([S,H.spam],{c:COL.ink,w:2.2});B.L([S,H.ham],{c:COL.ink,w:2.2});B.L([H.spam,L.sf],{c:COL.ink,w:2});B.L([H.spam,L.sn],{c:COL.ink,w:2});B.L([H.ham,L.hf],{c:COL.ink,w:2});B.L([H.ham,L.hn],{c:COL.ink,w:2});
   AI_nd(B,S[0],S[1],'',COL.ink,{r:.2});AI_tx(B,S[0]-.3,S[1]+.6,'all mail',{sz:13,c:COL.gray,a:'right'});
   AI_nd(B,H.spam[0],H.spam[1],'spam',COL.red,{r:.55,sz:14,c:COL.ink});AI_nd(B,H.ham[0],H.ham[1],'ham',COL.teal,{r:.55,sz:14,c:COL.ink});
   AI_tx(B,-3.9,hy(-3.9,1.4),'P = 0.4',{sz:14,c:COL.red,b:1});AI_tx(B,-3.9,hy(-3.9,-.6),'P = 0.6',{sz:14,c:COL.teal,b:1});
   AI_tx(B,.2,hy(.2,2.8),"'free'  0.6",{sz:13,c:COL.red});AI_tx(B,.2,hy(.2,1.5),"no  0.4",{sz:13,c:COL.red});AI_tx(B,.2,hy(.2,-.4),"'free'  0.1",{sz:13,c:COL.teal});AI_tx(B,.2,hy(.2,-2.1),"no  0.9",{sz:13,c:COL.teal});
   const V={sf:['0.24',COL.red],sn:['0.16',COL.paper],hf:['0.06',COL.teal],hn:['0.54',COL.paper]};Object.keys(L).forEach(k=>{AI_nd(B,L[k][0],L[k][1],V[k][0],V[k][1],{r:.5,sz:15,c:k[1]==='f'?COL.paper:COL.ink});AI_tx(B,L[k][0],L[k][1]-.85,k==='sf'?'spam ∧ free':k==='sn'?'spam ∧ no':k==='hf'?'ham ∧ free':'ham ∧ no',{sz:12,c:COL.gray})});
   AI_tx(B,5,hy(5,2.4),'P(spam | free)',{b:1,sz:17,c:COL.red});AI_tx(B,5,hy(5,1.7),'= 0.4 × 0.6 / (0.24 + 0.06)',{sz:14});AI_tx(B,5,hy(5,1.1),'= 0.24 / 0.30 = 0.8',{b:1,sz:17,c:COL.green});AI_tx(B,5,hy(5,.2),'prior 0.4 → posterior 0.8',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.4)%4;if(k===0){b.L([S,H.spam],{c:COL.red,w:4.5});b.L([H.spam,L.sf],{c:COL.red,w:4.5})}if(k===1){b.L([S,H.ham],{c:COL.teal,w:4.5});b.L([H.ham,L.hf],{c:COL.teal,w:4.5})}if(k>=2){b.C([L.sf[0],L.sf[1],0],.7,{n:'z',c:COL.red,w:2.6});b.C([L.hf[0],L.hf[1],0],.7,{n:'z',c:COL.teal,w:2.6})}if(k===3)b.L([[3.3,hy(3.3,1.1),0],[6.4,hy(6.4,1.1),0]],{c:COL.green,w:3})})}},
 {tp:1,t:'The rare-event trap: a positive test is not what you think',
  d:'A disease affects 1% of people; a test detects 95% of cases but also flags 5% of healthy people. Out of 1000 people, 10 are ill and 9.5 test positive, while 990 are healthy and 49.5 of them also test positive. Bayes gives P(ill | positive) = 0.0095 / 0.059 ≈ 0.16. The tiny prior means false positives from the healthy majority outnumber true positives five to one. Always compute the denominator by total probability.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   B.L([[-5.6,hy(-5.6,-2.4),0],[.2,hy(.2,-2.4),0]],{c:COL.ink,w:2});AI_tx(B,-2.7,hy(-2.7,3.4),'out of 1000 people, who tests positive?',{b:1,sz:15,c:COL.ink});
   AI_rect(B,-4.4,-1.45,1.5,1.9,m,{f:COL.teal,a:.5,nostroke:1});AI_rect(B,-2.4,-.25,1.5,4.3,m,{f:COL.red,a:.3,nostroke:1});
   AI_tx(B,-4.4,hy(-4.4,-.2),'9.5',{b:1,sz:17,c:COL.teal});AI_tx(B,-4.4,hy(-4.4,-2.9),'ill, test +',{sz:13});AI_tx(B,-2.4,hy(-2.4,2.35),'49.5',{b:1,sz:17,c:COL.red});AI_tx(B,-2.4,hy(-2.4,-2.9),'healthy, test +',{sz:13,c:COL.red});AI_tx(B,-3.4,hy(-3.4,-3.6),'the healthy majority supplies 5× more positives',{sz:13,c:COL.gray});
   const R=[['prior:  P(ill) = 0.01',COL.ink],['test:  P(+ | ill) = 0.95,  P(+ | healthy) = 0.05',COL.ink],['P(+) = 0.95 × 0.01 + 0.05 × 0.99 = 0.059',COL.ink],['P(ill | +) = 0.0095 / 0.059 ≈ 0.16',COL.red]];
   R.forEach((r,k)=>AI_tx(B,3.7,hy(3.7,2.2-k*1.1),r[0],{sz:14,c:r[1],b:k===3}));
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.4)%6,y=2.2-Math.min(k,3)*1.1;if(k<4)AI_rect(b,3.7,y,5.8,.8,m,{c:COL.gold,w:2.4});if(k>=4){b.C([-4.4,hy(-4.4,-.2),0],.7,{n:'z',c:COL.teal,w:2.6});b.C([-2.4,hy(-2.4,2.35),0],.7,{n:'z',c:COL.red,w:2.6})}})}},
 {tp:2,t:'Bayesian network with CPTs: the sprinkler example',
  d:'A Bayesian network is a directed acyclic graph where each node has a conditional probability table (CPT) given its parents. Cloudy affects the sprinkler and rain; either wets the grass. The joint probability is the product of the CPT entries: P(C, S, R, W) = P(C) · P(S | C) · P(R | C) · P(W | S, R). That needs 9 numbers instead of the 15 a full table would need, and the saving grows with more variables.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const N={C:[0,1.9],S:[-2,.3],R:[2,.3],W:[0,-1.5]};[['C','S'],['C','R'],['S','W'],['R','W']].forEach(e=>B.A([N[e[0]][0],N[e[0]][1],0],[N[e[1]][0],N[e[1]][1],0],{c:COL.ink,w:2.2}));
   const NM={C:'Cloudy',S:'Sprinkler',R:'Rain',W:'Wet grass'};Object.keys(N).forEach(k=>{B.C([N[k][0],hy(N[k][0],N[k][1]),0],.5,{n:'z',f:COL.teal,a:.5});B.C([N[k][0],hy(N[k][0],N[k][1]),0],.5,{n:'z',c:COL.teal,w:2});AI_tx(B,N[k][0],hy(N[k][0],N[k][1]),k,{b:1,sz:20,c:COL.ink});AI_tx(B,N[k][0]+(k==='S'?-1.2:k==='R'?1.2:0),hy(N[k][0],N[k][1]+(k==='C'||k==='S'||k==='R'?.85:-.85)),NM[k],{sz:13,c:COL.ink})});
   const T=[['C',-4.9,2.3,['P(C)','t: 0.5','f: 0.5']],['S',-4.9,-.9,['P(S | C)','C = t: 0.1','C = f: 0.5']],['R',4.9,2.3,['P(R | C)','C = t: 0.8','C = f: 0.2']],['W',4.9,-.8,['P(W | S, R)','t, t: 0.99   t, f: 0.9','f, t: 0.9    f, f: 0']]],TP={};
   T.forEach(t=>{const y0=t[2];AI_rect(B,t[1],y0,3.4,1.9,m,{f:COL.gold,a:.14,nostroke:1});AI_tx(B,t[1],hy(t[1],y0+.6),t[3][0],{b:1,sz:15,c:COL.gold});AI_tx(B,t[1],hy(t[1],y0+.1),t[3][1],{sz:13});AI_tx(B,t[1],hy(t[1],y0-.4),t[3][2],{sz:13});TP[t[0]]=[t[1],y0]});
   AI_tx(B,0,hy(0,3.4),'P(C, S, R, W) = P(C) · P(S | C) · P(R | C) · P(W | S, R)',{b:1,sz:16,c:COL.red});AI_tx(B,0,hy(0,-3.3),'each node is independent of its non-descendants once its parents are known',{sz:14,c:COL.gray});AI_tx(B,0,hy(0,-3.9),'9 numbers instead of 15 for the full joint table',{sz:14,c:COL.ink,b:1});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.4)%4,e=T[k],p=TP[e[0]];AI_rect(b,p[0],p[1],3.6,2.1,m,{c:COL.red,w:2.6});const n=N[e[0]];b.C([n[0],hy(n[0],n[1]),0],.75,{n:'z',c:COL.red,w:2.6})})}},
 {tp:2,t:'Manual inference by enumeration: P(Rain | Sprinkler = on)',
  d:'To answer a query by hand, enumerate every assignment of the hidden variables consistent with the evidence, multiply the CPT entries and add them up. Here the evidence is Sprinkler = on and the hidden variable is Cloudy: four rows. Their sum, 0.30, is P(evidence). The rows with Rain = on add to 0.09, so P(Rain = on | Sprinkler = on) = 0.09 / 0.30 = 0.3 — the sprinkler “explains” the wet grass.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const N={C:[-4.6,2.2],S:[-5.6,-.4],R:[-3.6,-.4],W:[-4.6,-2.4]};[['C','S'],['C','R'],['S','W'],['R','W']].forEach(e=>B.A([N[e[0]][0],N[e[0]][1],0],[N[e[1]][0],N[e[1]][1],0],{c:COL.ink,w:2}));
   Object.keys(N).forEach(k=>{B.C([N[k][0],hy(N[k][0],N[k][1]),0],.42,{n:'z',f:k==='S'?COL.red:COL.teal,a:.55});AI_tx(B,N[k][0],hy(N[k][0],N[k][1]),k,{b:1,sz:17,c:COL.ink})});
   AI_tx(B,-5.6,hy(-5.6,-1.2),'evidence: S = on',{sz:13,c:COL.red,b:1});AI_tx(B,-3,hy(-3,-1.9),'query: P(R = on)',{sz:13,c:COL.ink});
   AI_tx(B,2.2,hy(2.2,3.1),'C   R    P(C) · P(S = on | C) · P(R | C)',{b:1,sz:14,c:COL.gold});
   const R=[['t','on','0.5 × 0.1 × 0.8 = 0.04'],['t','off','0.5 × 0.1 × 0.2 = 0.01'],['f','on','0.5 × 0.5 × 0.2 = 0.05'],['f','off','0.5 × 0.5 × 0.8 = 0.20']],Y=k=>2.2-k*.85;
   R.forEach((r,k)=>{const y=Y(k);if(r[1]==='on')AI_rect(B,3,y,5.6,.8,m,{f:COL.teal,a:.14,nostroke:1});AI_tx(B,1.2,hy(1.2,y),r[0],{sz:15});AI_tx(B,2.2,hy(2.2,y),r[1],{sz:15,b:1,c:r[1]==='on'?COL.teal:COL.gray});AI_tx(B,4.5,hy(4.5,y),r[2],{sz:15})});
   AI_tx(B,3,hy(3,-1.6),'sum of all rows = 0.30 = P(S = on)',{sz:14,c:COL.ink});AI_tx(B,3,hy(3,-2.3),'rows with R = on: 0.04 + 0.05 = 0.09',{sz:14,c:COL.teal,b:1});AI_tx(B,3,hy(3,-3.2),'P(R = on | S = on) = 0.09 / 0.30 = 0.3',{b:1,sz:16,c:COL.red});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%6;if(k<4)AI_rect(b,3,Y(k),5.9,.9,m,{c:COL.gold,w:2.4});if(k>=4)AI_rect(b,3,1.775,5.9,1.75,m,{c:COL.teal,w:3})})}},
 {tp:2,t:'Predictive, diagnostic and explaining-away queries',
  d:'The same network answers three kinds of question. Predictive: with no evidence, P(Rain = on) = 0.5. Diagnostic: wet grass raises it to 0.71, since rain is a likely cause. Explaining away: if the sprinkler was on too, P(Rain = on | wet grass, sprinkler) drops to 0.32 — the sprinkler already explains the wet grass. Observing one cause lowers the probability of the other: intercausal inference.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const N={C:[-4.6,2.3],S:[-5.5,-.3],R:[-3.7,-.3],W:[-4.6,-2.3]};[['C','S'],['C','R'],['S','W'],['R','W']].forEach(e=>B.A([N[e[0]][0],N[e[0]][1],0],[N[e[1]][0],N[e[1]][1],0],{c:COL.ink,w:2}));
   Object.keys(N).forEach(k=>{B.C([N[k][0],hy(N[k][0],N[k][1]),0],.42,{n:'z',f:COL.teal,a:.55});AI_tx(B,N[k][0],hy(N[k][0],N[k][1]),k,{b:1,sz:17,c:COL.ink})});
   AI_tx(B,-4.6,hy(-4.6,3.1),'sprinkler network',{sz:13,c:COL.gray});AI_tx(B,-2.6,hy(-2.6,-2.3),'query: P(R = on)',{sz:13,c:COL.ink});
   B.L([[.6,hy(.6,-2.6),0],[6,hy(6,-2.6),0]],{c:COL.ink,w:2});
   const B3=[['no evidence',.5,'0.50',COL.teal,''],['grass wet',.71,'0.71',COL.gold,'W = on'],['grass wet, sprinkler on',.32,'0.32',COL.red,'W = on, S = on']],X=[1.7,3.5,5.3];
   B3.forEach((r,k)=>{const x=X[k],h=r[1]*4.2;AI_rect(B,x,-2.6+h/2,.9,h,m,{f:r[3],a:.45,nostroke:1});AI_tx(B,x,hy(x,-2.6+h+.4),r[2],{b:1,sz:18,c:r[3]});AI_tx(B,x,hy(x,-3.1),r[0],{sz:12,c:COL.ink})});
   AI_tx(B,3.5,hy(3.5,2.5),'predictive → diagnostic → explaining away',{b:1,sz:15,c:COL.ink});AI_tx(B,3.5,hy(3.5,1.9),'one cause observed makes the other less likely',{sz:13,c:COL.red});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.6)%3,r=B3[k],x=X[k];AI_rect(b,x,-.2,1.3,5,m,{c:COL.gold,w:2.4});if(k>=1){const w=N.W;b.C([w[0],hy(w[0],w[1]),0],.65,{n:'z',c:COL.red,w:2.6})}if(k===2){const s=N.S;b.C([s[0],hy(s[0],s[1]),0],.65,{n:'z',c:COL.red,w:2.6})}const q=N.R;b.C([q[0],hy(q[0],q[1]),0],.6,{n:'z',c:COL.ink,w:2})})}},
 {tp:3,t:'Crisp sets versus fuzzy sets: the membership function',
  d:'A crisp set draws a sharp boundary: 174.9 cm is not tall, 175 cm is tall — membership μ is 0 or 1. A fuzzy set allows partial membership: μ_tall(height) rises smoothly from 0 at 165 cm to 1 at 185 cm, so 175 cm is tall to degree 0.5. The membership function μ(x) ∈ [0, 1] defines the set; common shapes are triangular and trapezoidal. In the exam, sketch both curves for one example such as “tall” or “hot”.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const X=cm=>-5.6+(cm-150)*.224,Y=v=>-2.2+v*4;
   B.A([-5.8,Y(-.0),0],[6,Y(0),0],{c:COL.ink,w:2});B.A([-5.8,Y(0),0],[-5.8,Y(1.15),0],{c:COL.ink,w:2});AI_tx(B,6.2,Y(0),'cm',{sz:14});AI_tx(B,-5.8,Y(1.3),'μ',{sz:15});
   [[150,'150'],[165,'165'],[175,'175'],[185,'185'],[200,'200']].forEach(t=>{B.L([[X(t[0]),Y(0),0],[X(t[0]),Y(0)+.15,0]],{c:COL.ink,w:1.5});AI_tx(B,X(t[0]),Y(0)-.35,t[1],{sz:13,c:COL.gray})});
   B.L([[X(150),Y(0),0],[X(175),Y(0),0]],{c:COL.gray,w:3});B.L([[X(175),Y(0),0],[X(175),Y(1),0]],{c:COL.gray,w:3});B.L([[X(175),Y(1),0],[X(200),Y(1),0]],{c:COL.gray,w:3});
   B.L([[X(150),Y(0),0],[X(165),Y(0),0],[X(185),Y(1),0],[X(200),Y(1),0]],{c:COL.teal,w:3.4});
   AI_tx(B,X(161),Y(.55),'crisp: μ ∈ {0, 1}',{sz:15,c:COL.gray,b:1});AI_tx(B,X(195),Y(.45),'fuzzy: μ ∈ [0, 1]',{sz:15,c:COL.teal,b:1});
   AI_tx(B,0,hy(0,2.7),'height in cm → degree of membership in “tall”',{b:1,sz:16,c:COL.ink});AI_tx(B,0,hy(0,2.1),'fuzzy “tall”: 0 at 165 cm, rising to 1 at 185 cm',{sz:13,c:COL.gray});AI_tx(B,0,hy(0,-3.3),'175 cm: crisp membership 1 (gray), fuzzy membership 0.5 (teal)',{sz:15,c:COL.red,b:1});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=.5-.5*cos(t*.9),cm=160+u*38,x=X(cm),fz=Math.max(0,Math.min(1,(cm-165)/20)),cr=cm>=175?1:0;b.L([[x,Y(0),0],[x,Y(1),0]],{c:COL.ink,w:1.2,d:[4,4]});b.D([x,Y(fz),0],.18,{f:COL.teal});b.D([x,Y(cr),0],.18,{f:COL.gray})})}},
 {tp:3,t:'Fuzzy inference: fuzzify, fire rules, defuzzify',
  d:'A fuzzy controller works in four stages. Fuzzify: convert each input into memberships of fuzzy sets (28° is warm to 0.6, hot to 0.3). Fire rules: a rule’s strength is the minimum of its antecedent memberships. Aggregate: clip each output set at its rule strength and take the maximum. Defuzzify: take the centre of gravity of the aggregated shape as one crisp output. Washing machines use this scheme.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const X=x=>-5.8+x*.084,Y=v=>-2.4+v*3.4,tri=(a,b,c,c2)=>{const f=x=>Math.max(0,Math.min(1,(x-a)/(b-a),(c-x)/(c-b)));B.F(x=>[X(x),Y(f(x)),0],a,c,{c:c2,w:2.6});ribbon(B,x=>Y(f(x)),X(a),X(c),.4,{f:c2})};
   B.A([X(-2),Y(0),0],[X(47),Y(0),0],{c:COL.ink,w:2});B.A([X(-2),Y(0),0],[X(-2),Y(1.1),0],{c:COL.ink,w:2});AI_tx(B,X(22),Y(1.3),'1  fuzzify:  temperature °C',{b:1,sz:13,c:COL.ink});
   tri(0,12,24,COL.blue);tri(10,22,34,COL.gold);tri(22,38,45,COL.red);const x28=X(28);B.L([[x28,Y(0),0],[x28,Y(.62),0]],{c:COL.ink,w:1.6,d:[4,3]});B.D([x28,Y(.3),0],.13,{f:COL.red});B.D([x28,Y(.6),0],.13,{f:COL.gold});AI_tx(B,x28,Y(-.3),'28° → warm 0.6, hot 0.3',{sz:12,c:COL.ink});
   AI_tx(B,-.8,hy(-.8,2),'2  fire rules',{b:1,sz:14,c:COL.ink});AI_tx(B,-.8,hy(-.8,1.3),'IF warm',{sz:13,c:COL.gold,b:1});AI_tx(B,-.8,hy(-.8,.85),'THEN fan medium',{sz:13});AI_tx(B,-.8,hy(-.8,.4),'strength = min = 0.6',{sz:12,c:COL.gray});AI_tx(B,-.8,hy(-.8,-.4),'IF hot',{sz:13,c:COL.red,b:1});AI_tx(B,-.8,hy(-.8,-.85),'THEN fan high',{sz:13});AI_tx(B,-.8,hy(-.8,-1.3),'strength = min = 0.3',{sz:12,c:COL.gray});
   const X2=x=>.5+x*.048,Y2=v=>-2.4+v*3.4;B.A([X2(0),Y2(0),0],[X2(118),Y2(0),0],{c:COL.ink,w:2});B.A([X2(0),Y2(0),0],[X2(0),Y2(1.1),0],{c:COL.ink,w:2});AI_tx(B,X2(58),Y2(1.3),'3  aggregate output: fan %',{b:1,sz:13,c:COL.ink});
   const med=x=>Math.max(0,Math.min(.6,(x-25)/25,(75-x)/25)),hi=x=>Math.max(0,Math.min(.3,(x-65)/25,(115-x)/25)),agg=x=>Math.max(med(x),hi(x));let s=0,w=0;for(let x=0;x<=115;x+=.5){s+=x*agg(x);w+=agg(x)}const cog=s/w;
   B.F(x=>[X2(x),Y2(med(x)),0],25,75,{c:COL.gold,w:2.6});B.F(x=>[X2(x),Y2(hi(x)),0],65,115,{c:COL.red,w:2.6});B.F(x=>[X2(x),Y2(agg(x)),0],0,115,{c:COL.ink,w:1.2,d:[3,3]});
   B.L([[X2(cog),Y2(0),0],[X2(cog),Y2(.8),0]],{c:COL.green,w:3});B.D([X2(cog),Y2(0),0],.14,{f:COL.green});AI_tx(B,X2(cog)-.25,Y2(.95),'4  centre of gravity ≈ '+Math.round(cog)+' %',{sz:12,c:COL.green,b:1,a:'right'});
   AI_tx(B,0,hy(0,-3.5),'defuzzify: one crisp number from the shaded shape',{b:1,sz:15,c:COL.green});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.3)%3,x=[-3.9,-.8,3.3][k],w=[3.9,2.3,5.9][k];AI_rect(b,x,.2,w,6.2,m,{c:COL.gold,w:2.4})})}},
 {tp:4,t:'Certainty factors: confidence between −1 and 1',
  d:'Rule-based systems such as MYCIN attach a certainty factor (CF) between −1 (certainly false) and +1 (certainly true) to every fact and rule; a conclusion gets the rule CF times the smallest premise CF. When two rules support the same hypothesis and both CFs are positive, combine them: CF = CF₁ + CF₂ × (1 − CF₁); here 0.6 and 0.4 give 0.76. Opposite signs simply add. CFs are an ad-hoc alternative to probability.',
  draw(B,i){const D=-.7;B=AI_sh(B,D);const hy=AI_m3(),m=hy;
   const X=v=>v*5.2;B.A([X(-1.1),hy(X(-1.1),-1.6),0],[X(1.15),hy(X(1.15),-1.6),0],{c:COL.ink,w:2.4});
   [[-1,'−1','certainly false',COL.blue],[0,'0','unknown',COL.gray],[1,'+1','certainly true',COL.red]].forEach(t=>{B.L([[X(t[0]),hy(X(t[0]),-1.8),0],[X(t[0]),hy(X(t[0]),-1.4),0]],{c:COL.ink,w:2});AI_tx(B,X(t[0]),hy(X(t[0]),-2.3),t[1],{b:1,sz:17,c:t[3]});AI_tx(B,X(t[0]),hy(X(t[0]),-2.9),t[2],{sz:13,c:COL.gray})});
   AI_pill(B,0,1.6,3.4,'hypothesis H',COL.gold,17,m);AI_pill(B,-3.9,1.6,3.6,'rule A:  CF 0.6',COL.teal,15,m);AI_pill(B,3.9,1.6,3.6,'rule B:  CF 0.4',COL.teal,15,m);
   B.A([-2.1,hy(-2.1,1.6),0],[-1.7,hy(-1.7,1.6),0],{c:COL.ink,w:2.2});B.A([2.1,hy(2.1,1.6),0],[1.7,hy(1.7,1.6),0],{c:COL.ink,w:2.2});
   AI_tx(B,0,hy(0,3.4),'combine:  CF = CF₁ + CF₂ × (1 − CF₁)',{b:1,sz:17,c:COL.red});AI_tx(B,0,hy(0,2.75),'= 0.6 + 0.4 × 0.4 = 0.76',{sz:16,c:COL.ink});
   AI_tx(B,0,hy(0,-.4),'CF(H) = 0.76',{b:1,sz:18,c:COL.green});
   AI_tx(B,-4.6,hy(-4.6,-3.7),'rule CF × min(premise CFs)',{sz:13,c:COL.gray});AI_tx(B,4.6,hy(4.6,-3.7),'opposite signs: CF₁ + CF₂',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%6)/6,v=u<.33?0:(u<.66?.6:.76),x=u<.66?lerp(0,.6,Math.min(1,u*3)):.6+.16*Math.min(1,(u-.66)*3);b.D([X(x),hy(X(x),-1.6),0],.2,{f:COL.red})})}}
];

// ---------------- Unit 5: Machine learning and AI applications ----------------
const AI_m4=()=>AI_hf(.5,.3);
PACK['ai:4']=[
 {tp:0,t:'Reinforcement learning: agent, actions, rewards',
  d:'In reinforcement learning there are no labels: an agent acts in an environment, receives a state and a reward after each action, and tries to maximise the total reward. The reward may arrive long after the crucial action (the credit-assignment problem), and the agent must balance exploring with exploiting. Here a step costs 1, the goal pays 10, a pit costs 10: best policy = shortest safe path.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const card=(x,y,w,h,t,c,sz)=>{AI_rect(B,x,y,w,h,m,{f:c,a:.25,nostroke:1});AI_tx(B,x,m(x,y),t,{b:1,sz:sz||16,c:COL.ink})};
   card(-3.9,1.9,3.4,1.2,'AGENT',COL.teal,18);card(-3.9,-1.9,3.4,1.2,'ENVIRONMENT',COL.gold,16);
   B.A([-2.7,hy(-2.7,1.3),0],[-2.7,hy(-2.7,-1.3),0],{c:COL.red,w:2.4});B.A([-5.1,hy(-5.1,-1.3),0],[-5.1,hy(-5.1,1.3),0],{c:COL.blue,w:2.4});
   AI_tx(B,-1.7,hy(-1.7,.1),'action aₜ',{b:1,sz:15,c:COL.red,a:'left'});AI_tx(B,-6,hy(-6,.1),'state sₜ₊₁',{b:1,sz:14,c:COL.blue,a:'left'});AI_tx(B,-6,hy(-6,-.5),'reward rₜ₊₁',{b:1,sz:14,c:COL.blue,a:'left'});
   AI_tx(B,-3.9,hy(-3.9,3.1),'learn a policy: which action in each state',{sz:14,c:COL.gray});AI_tx(B,-3.9,hy(-3.9,-3.1),'goal: maximise the total reward',{b:1,sz:15,c:COL.ink});
   const G=[1.1,-2.6],cs=1.15,path=[[0,0],[0,1],[0,2],[0,3],[1,3],[2,3],[3,3]],pit=[[1,1],[2,0],[1,2]],cx=c=>G[0]+c[0]*cs+.575,cy=c=>G[1]+c[1]*cs+.575;
   for(let r=0;r<4;r++)for(let c=0;c<4;c++){const p=pit.some(q=>q[0]===c&&q[1]===r);AI_rect(B,cx([c,r]),cy([c,r]),cs-.06,cs-.06,m,{f:p?COL.red:COL.teal,a:p?.3:.08,nostroke:1});if(p)AI_tx(B,cx([c,r]),m(cx([c,r]),cy([c,r])),'−10',{sz:13,c:COL.red,b:1})}
   AI_rect(B,cx([3,3]),cy([3,3]),cs-.06,cs-.06,m,{f:COL.green,a:.4,nostroke:1});AI_tx(B,cx([3,3]),m(cx([3,3]),cy([3,3])),'+10',{sz:13,c:COL.green,b:1});AI_tx(B,cx([0,0]),m(cx([0,0]),cy([0,0])),'start',{sz:11,c:COL.gray});
   AI_tx(B,3.6,hy(3.6,3.1),'a grid world: −1 per step',{b:1,sz:15,c:COL.ink});AI_tx(B,3.6,hy(3.6,-3.1),'trial and error, with rewards as the only teacher',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%7)/7*6,k=Math.min(5,Math.floor(u)),q=u-k,p=[lerp(cx(path[k]),cx(path[k+1]),q),lerp(cy(path[k]),cy(path[k+1]),q),0];p[1]=m(p[0],p[1]);b.D(p,.2,{f:COL.red});for(let j=0;j<=k;j++)b.L([[cx(path[j]),m(cx(path[j]),cy(path[j])),0],[cx(path[j+1]),m(cx(path[j+1]),cy(path[j+1])),0]],{c:COL.red,w:3});const ph=Math.floor(t/.7)%2;if(ph)b.A([-2.7,hy(-2.7,1.3),0],[-2.7,hy(-2.7,-1.3),0],{c:COL.red,w:4.5});else b.A([-5.1,hy(-5.1,-1.3),0],[-5.1,hy(-5.1,1.3),0],{c:COL.blue,w:4.5})})}},
 {tp:1,t:'Linear regression: the line that minimises squared error',
  d:'Linear regression fits ŷ = w₀ + w₁x to labelled points by minimising the sum of squared residuals Σ(yᵢ − ŷᵢ)² — the squares drawn on the picture. For the three points (1, 2), (2, 3), (3, 5) the slope is w₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² = 3/2 = 1.5 and the intercept is w₀ = ȳ − w₁x̄ ≈ 0.33. To predict, substitute: x = 4 gives ŷ ≈ 6.33. Squaring punishes large errors heavily.',
  draw(B,i){const D=-1.1;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const O=[-5.7,-2.4],X=x=>O[0]+x*1.45,Y=y=>O[1]+y*.8,pts=[[1,2],[2,3],[3,5]],f=(x,w)=>w[1]*x+w[0];
   B.A([O[0],O[1],0],[X(4.6),Y(0),0],{c:COL.ink,w:2});B.A([O[0],O[1],0],[O[0],Y(6.6),0],{c:COL.ink,w:2});AI_tx(B,X(4.8),Y(0),'x',{sz:15});AI_tx(B,O[0],Y(6.9),'y',{sz:15});
   pts.forEach(p=>B.D([X(p[0]),Y(p[1]),0],.16,{f:COL.teal}));pts.forEach(p=>AI_tx(B,X(p[0])+.3,Y(p[1])+.3,'('+p[0]+', '+p[1]+')',{sz:12,c:COL.teal}));
   B.L([[X(0),Y(.33),0],[X(4.1),Y(6.5),0]],{c:COL.red,w:3.4});AI_tx(B,X(3.9),Y(6.9),'best-fit line',{b:1,sz:15,c:COL.red});
   const R=[['ŷ = w₀ + w₁ x',{b:1,c:COL.ink}],['minimise Σ (yᵢ − ŷᵢ)²',{c:COL.ink}],['w₁ = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)² = 3/2 = 1.5',{c:COL.red}],['w₀ = ȳ − w₁ x̄ ≈ 0.33',{c:COL.red}],['predict x = 4:  ŷ = 1.5 × 4 + 0.33 ≈ 6.33',{c:COL.green,b:1}]];
   R.forEach((r,k)=>AI_tx(B,3.3,hy(3.3,2.7-k*.8),r[0],{sz:14,c:r[1],b:r[2]}));
   AI_tx(B,3.3,hy(3.3,-1.6),'squared residuals:',{sz:13,c:COL.gray});AI_tx(B,3.3,hy(3.3,-2.2),'big errors cost much more than small ones',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%6)/6,w=[.33,.33+1.17*(.5-.5*cos(u*2*PI))],a=[X(0),Y(f(0,w)),0],c=[X(4.6),Y(f(4.6,w)),0];b.L([a,c],{c:COL.gold,w:2,d:[6,4]});pts.forEach(p=>{const y=f(p[0],w);b.L([[X(p[0]),Y(p[1]),0],[X(p[0]),Y(y),0]],{c:COL.gold,w:1.4});b.P([[X(p[0]),Y(p[1]),0],[X(p[0])+abs(Y(y)-Y(p[1])),Y(p[1]),0],[X(p[0])+abs(Y(y)-Y(p[1])),Y(y),0],[X(p[0]),Y(y),0]],{f:COL.gold,a:.3,nostroke:1})})})}},
 {tp:1,t:'k-nearest neighbours: a vote among the closest points',
  d:'k-NN is the simplest classifier and a lazy learner: it stores the training points and calculates only when asked to predict. To classify a new point, find its k nearest training points and take a majority vote. The answer depends on k: with 3 neighbours it is a circle (2 ●, 1 ▲); with 5 it is a triangle (2 ●, 3 ▲). Use an odd k and scale the features first.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const P=[[-.5,.6,0],[.7,.4,1],[.3,-.7,0],[-.9,-1,1],[1.3,-.6,1],[2.2,1.5,0],[-2.4,1.2,0],[-1.8,2.2,1],[1.9,-2.3,0],[-2.6,-1.8,1],[2.6,.4,0]],c0=[-3.1,.3],s=1.0;
   [['k = 3',.95,c0[0]],['k = 5',1.5,c0[0]+6.2]].forEach(pan=>{const ox=pan[2];AI_rect(B,ox,.3,5.6,5.6,m,{f:COL.paper,a:.5,nostroke:1});AI_circ(B,ox,.3,pan[1]*s,m,{c:COL.gold,w:2.2});
    P.forEach(p=>{const x=ox+p[0]*s,y=.3+p[1]*s,inside=Math.hypot(p[0],p[1])<=pan[1];if(p[2])B.P([[x,y+.22,0],[x-.2,y-.16,0],[x+.2,y-.16,0]],{f:inside?COL.red:COL.gray,a:.9,nostroke:1});else B.D([x,y,0],.17,{f:inside?COL.teal:COL.gray})});
    B.P([[ox,hy(ox,.3)+.25,0],[ox+.22,hy(ox,.3),0],[ox,hy(ox,.3)-.25,0],[ox-.22,hy(ox,.3),0]],{f:COL.gold,a:1,nostroke:1});
    AI_tx(B,ox,hy(ox,3.5),pan[0],{b:1,sz:18,c:COL.gold});AI_tx(B,ox,hy(ox,-2.1),pan[0]==='k = 3'?'2 ● vs 1 ▲ → label ●':'2 ● vs 3 ▲ → label ▲',{sz:15,b:1,c:pan[0]==='k = 3'?COL.teal:COL.red})});
   AI_tx(B,0,hy(0,-3.1),'query point ◆: classified by a majority vote of its k nearest neighbours',{b:1,sz:15,c:COL.ink});AI_tx(B,0,hy(0,-3.8),'no training phase · the answer depends on k · scale the features · use an odd k',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const r=.3+1.3*(.5-.5*cos(t*1.1));[c0[0],c0[0]+6.2].forEach(ox=>AI_circ(b,ox,.3,r,m,{c:COL.red,w:2}))})}},
 {tp:1,t:'Decision tree: ask the most informative question first',
  d:'A decision tree asks a sequence of questions about the features, one per internal node, and gives a class label at each leaf. It is built top-down: at each node choose the attribute with the highest information gain — the one that makes the subsets purest, measured with entropy H = −Σ pᵢ log₂ pᵢ. The tree reads as rules a person can check (“sunny and normal humidity → play”), which makes it interpretable.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const N={O:[0,2.4],H:[-3.7,.8],V:[0,.8],W:[3.7,.8],n1:[-4.9,-1.1],y1:[-2.5,-1.1],y2:[2.5,-1.1],n2:[4.9,-1.1]};
   const E=[['O','H','sunny'],['O','V','overcast'],['O','W','rain'],['H','n1','high'],['H','y1','normal'],['W','y2','weak'],['W','n2','strong']];
   E.forEach(e=>{const p=N[e[0]],q=N[e[1]];B.L([[p[0],hy(p[0],p[1]),0],[q[0],hy(q[0],q[1]),0]],{c:COL.ink,w:2});AI_tx(B,(p[0]+q[0])/2+(e[1].length>1?0:.7*(q[0]-p[0]>0?1:-1)),hy((p[0]+q[0])/2,(p[1]+q[1])/2+.3),e[2],{sz:13,c:COL.gray})});
   [['O','Outlook'],['H','Humidity'],['W','Wind']].forEach(n=>{const p=N[n[0]];AI_rect(B,p[0],p[1],2.4,.8,m,{f:COL.gold,a:.4,nostroke:1});AI_tx(B,p[0],hy(p[0],p[1]),n[1],{b:1,sz:15})});
   [['V','Yes',COL.green],['y1','Yes',COL.green],['y2','Yes',COL.green],['n1','No',COL.red],['n2','No',COL.red]].forEach(n=>{const p=N[n[0]];AI_rect(B,p[0],p[1],1.2,.7,m,{f:n[2],a:.35,nostroke:1});AI_tx(B,p[0],hy(p[0],p[1]),n[1],{b:1,sz:15,c:n[2]})});
   AI_tx(B,0,hy(0,3.3),'play tennis?  a sample:  outlook = sunny, humidity = normal',{b:1,sz:15,c:COL.ink});
   AI_tx(B,0,hy(0,-2.4),'each node asks about one attribute; each leaf gives a class',{sz:14,c:COL.gray});AI_tx(B,0,hy(0,-3.1),'build it by splitting on the attribute with the highest information gain',{b:1,sz:15,c:COL.red});AI_tx(B,0,hy(0,-3.8),'entropy H = −Σ pᵢ log₂ pᵢ · gain = H(parent) − Σ (|Sᵥ| / |S|) · H(Sᵥ)',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%4,seq=[['O'],['O','H'],['O','H','y1'],['O','H','y1']][k];seq.forEach(s=>{const p=N[s];b.C([p[0],hy(p[0],p[1]),0],.9,{n:'z',c:COL.red,w:2.6})});if(k>=1)b.L([[N.O[0],hy(N.O[0],N.O[1]),0],[N.H[0],hy(N.H[0],N.H[1]),0]],{c:COL.red,w:4.5});if(k>=2)b.L([[N.H[0],hy(N.H[0],N.H[1]),0],[N.y1[0],hy(N.y1[0],N.y1[1]),0]],{c:COL.red,w:4.5})})}},
 {tp:2,t:'k-means: within-cluster scatter, bad starts and the elbow',
  d:'k-means minimises the inertia — the sum of squared distances from each point to its centre — by alternating two steps: assign every point to the nearest centre, then move each centre to the mean of its points. The result depends on the starting centres, so run it several times. The inertia always falls as k grows, so choose k at the “elbow” of the inertia-versus-k curve, here k = 3.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const rr=n=>{const x=sin(n*12.9898)*43758.5453;return x-Math.floor(x)},pts=[];[[-4.7,1.5],[-2.1,2.1],[-3.3,-.7]].forEach((c,k)=>{for(let j=0;j<8;j++)pts.push([c[0]+(rr(j*3+k*31+1)-.5)*2.0,c[1]+(rr(j*7+k*17+2)-.5)*1.7,k])});
   AI_rect(B,-3.4,.3,5.2,4.2,m,{f:COL.paper,a:.5,nostroke:1});AI_tx(B,-3.4,hy(-3.4,3.25),'three clusters, unlabelled',{b:1,sz:14,c:COL.ink});
   pts.forEach(p=>B.D([p[0],p[1],0],.14,{f:COL.ink}));
   const E=[[1,100],[2,55],[3,20],[4,16],[5,14],[6,12]],ox=.3,oy=-1.7,X=k=>ox+(k-1)*1.05,Y=v=>oy+(100-v)/100*4;
   B.A([ox,oy,0],[X(6.6),oy,0],{c:COL.ink,w:2});B.A([ox,oy,0],[ox,oy+4.3,0],{c:COL.ink,w:2});AI_tx(B,X(6.8),oy,'k',{sz:15});AI_tx(B,ox,oy+4.6,'inertia',{sz:14});
   B.F(u=>[X(1+u*5),Y(100-88*(1-exp(-u*2.6))*0+0)+0,0],0,0,{w:0});E.forEach((e,k)=>{if(k)B.L([[X(E[k-1][0]),Y(E[k-1][1]),0],[X(e[0]),Y(e[1]),0]],{c:COL.teal,w:2.2});B.D([X(e[0]),Y(e[1]),0],.14,{f:k===2?COL.red:COL.teal})});
   B.C([X(3),Y(20),0],.4,{n:'z',c:COL.red,w:2.2});AI_tx(B,X(3),Y(20)-.7,'elbow: k = 3',{b:1,sz:14,c:COL.red});AI_tx(B,X(3.3),Y(70),'choose k here',{sz:13,c:COL.red});
   ['start','iter 1','iter 2','iter 3','iter 4'].forEach((s,k)=>AI_tx(B,-5.4+k*1.0,hy(-5.4+k*1.0,-2.2),s,{sz:12,c:COL.gray,b:1}));AI_tx(B,0,hy(0,-3.1),'inertia = Σ (distance to the centre)² — it always falls as k grows',{sz:14,c:COL.ink});AI_tx(B,0,hy(0,-3.8),'different starting centres can give different results: run k-means several times',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const it=Math.floor(t/1.4)%5;let cs=[[-5.2,2.6],[-1.2,2.6],[-3.6,-1.6]];for(let n=0;n<it;n++){const g=[[],[],[]];pts.forEach(p=>{let bi=0,bd=1e9;cs.forEach((c,j)=>{const d=(p[0]-c[0])**2+(p[1]-c[1])**2;if(d<bd){bd=d;bi=j}});g[bi].push(p)});cs=cs.map((c,j)=>g[j].length?[g[j].reduce((s,p)=>s+p[0],0)/g[j].length,g[j].reduce((s,p)=>s+p[1],0)/g[j].length]:c)}
    AI_rect(b,-5.4+it*1.0,-2.2,1,.6,m,{c:COL.red,w:2.2});pts.forEach(p=>{let bi=0,bd=1e9;cs.forEach((c,j)=>{const d=(p[0]-c[0])**2+(p[1]-c[1])**2;if(d<bd){bd=d;bi=j}});if(it>0){b.L([[p[0],p[1],0],[cs[bi][0],cs[bi][1],0]],{c:COL.gray,w:1});b.D([p[0],p[1],0],.16,{f:[COL.red,COL.teal,COL.gold][bi]})}});cs.forEach((c,j)=>{b.X([c[0],c[1],0],[.4,.4,.4],{f:[COL.red,COL.teal,COL.gold][j],a:.9})});})}},
 {tp:3,t:'Perceptron learning: the boundary moves until every point is right',
  d:'A perceptron computes y = step(w₁x₁ + w₂x₂ + b): a weighted sum passed through a step. It learns from mistakes with w ← w + η(t − y)x and b ← b + η(t − y): whenever the output differs from the target, the boundary line w·x + b = 0 turns toward the misclassified point. From zero weights on the AND problem it settles, after 10 corrections, at w = (2, 1), b = −2. The rule converges for separable data and fails for XOR.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const nd=(x,y,l,c,sz)=>{B.D([x,y,0],.3,{f:c});if(l)B.T([x,y,0],l,{b:1,sz:sz||15,c:COL.ink})};
   nd(-5.4,1.5,'x₁',COL.blue);nd(-5.4,-.4,'x₂',COL.blue);nd(-2.9,.55,'Σ',COL.gold,17);nd(-1.2,.55,'step',COL.red,12);nd(.5,.55,'y',COL.green);
   B.L([[-5.1,1.5,0],[-3.2,.7,0]],{c:COL.ink,w:2});B.L([[-5.1,-.4,0],[-3.2,.4,0]],{c:COL.ink,w:2});B.A([-2.6,.55,0],[-1.6,.55,0],{c:COL.ink,w:2});B.A([-.9,.55,0],[.2,.55,0],{c:COL.ink,w:2});
   AI_tx(B,-4.6,hy(-4.6,1.3),'w₁',{sz:14,c:COL.gold,b:1});AI_tx(B,-4.6,hy(-4.6,-.1),'w₂',{sz:14,c:COL.gold,b:1});AI_tx(B,-3.4,hy(-3.4,-.2),'bias b',{sz:12,c:COL.gray});
   AI_tx(B,-3.4,hy(-3.4,-1.1),'y = step(w·x + b)',{b:1,sz:14,c:COL.ink});AI_tx(B,-3.4,hy(-3.4,-1.7),'w ← w + η (t − y) x',{b:1,sz:15,c:COL.red});AI_tx(B,-3.4,hy(-3.4,-2.4),'learn the AND function',{sz:13,c:COL.gray});AI_tx(B,-3.4,hy(-3.4,-3.1),'AND: 1 only when both inputs are 1',{sz:13,c:COL.gray});
   const R=[2.3,-2.3,6,2],PX=x=>R[0]+(x+.5)/2*(R[2]-R[0]),PY=y=>R[1]+(y+.5)/2*(R[3]-R[1]);
   AI_rect(B,(R[0]+R[2])/2,(R[1]+R[3])/2,R[2]-R[0],R[3]-R[1],m,{f:COL.paper,a:.5,nostroke:1});B.L([[PX(0),PY(0),0],[PX(1.5),PY(0),0]],{c:COL.ink,w:1.4});B.L([[PX(0),PY(0),0],[PX(0),PY(1.5),0]],{c:COL.ink,w:1.4});AI_tx(B,PX(1.6),PY(0),'x₁',{sz:13});AI_tx(B,PX(0),PY(1.65),'x₂',{sz:13});
   [[0,0],[0,1],[1,0]].forEach(p=>nd(PX(p[0]),PY(p[1]),'0',COL.teal,13));nd(PX(1),PY(1),'1',COL.red,13);
   AI_tx(B,4.2,hy(4.2,2.9),'boundary  w₁x₁ + w₂x₂ + b = 0',{b:1,sz:13,c:COL.ink});AI_tx(B,4.2,hy(4.2,-3.7),'AND is linearly separable, so the rule converges',{sz:13,c:COL.gray});
   const st=z=>z>0?1:0;let w=[0,0],bb=0;const Tr=[[0,0,0],[0,1,0],[1,0,0],[1,1,1]],S=[[0,0,0]];for(let ep=0;ep<8;ep++){let err=0;for(const e of Tr){const y=st(w[0]*e[0]+w[1]*e[1]+bb);if(y!==e[2]){err++;w=[w[0]+(e[2]-y)*e[0],w[1]+(e[2]-y)*e[1]];bb+=e[2]-y;S.push([w[0],w[1],bb])}}if(!err)break}
   AI_tx(B,4.2,hy(4.2,-3.1),'after '+(S.length-1)+' corrections:  w = ('+w[0]+', '+w[1]+'),  b = '+bb,{b:1,sz:13,c:COL.red});
   const clip=s=>{const f=(x,y)=>s[0]*x+s[1]*y+s[2],E=[[0,0,1.5,0],[1.5,0,1.5,1.5],[1.5,1.5,0,1.5],[0,1.5,0,0]],o=[];E.forEach(e=>{const d0=f(e[0],e[1]),d1=f(e[2],e[3]);if(d0===0)o.push([e[0],e[1]]);if(d0*d1<0){const q=d0/(d0-d1);o.push([lerp(e[0],e[2],q),lerp(e[1],e[3],q)])}});return o.length>=2?o.slice(0,2):null};
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/.5)%S.length,s=S[k],c=clip(s);if(c)b.L([[PX(c[0][0]),PY(c[0][1]),0],[PX(c[1][0]),PY(c[1][1]),0]],{c:COL.red,w:3});const e=Tr[k%4];b.C([PX(e[0]),PY(e[1]),0],.45,{n:'z',c:COL.gold,w:2.4})})}},
 {tp:3,t:'Why one perceptron cannot do XOR, and how layers fix it',
  d:'A single perceptron draws one straight boundary, so it separates only linearly separable classes. XOR is not: the outputs 1 sit diagonally, and no line puts (0, 1) and (1, 0) on one side and (0, 0) and (1, 1) on the other. A hidden layer fixes it: two hidden units compute OR and NAND (two lines) and the output unit takes their AND. XOR = (x₁ ∨ x₂) ∧ ¬(x₁ ∧ x₂) — the classic argument for multilayer networks.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const R=[-5.9,-2.6,-1.5,2.3],PX=x=>R[0]+(x+.5)/2*(R[2]-R[0]),PY=y=>R[1]+(y+.5)/2*(R[3]-R[1]),nd=(x,y,l,c)=>{B.D([x,y,0],.24,{f:c});if(l)B.T([x,y,0],l,{b:1,sz:13,c:COL.ink})};
   AI_rect(B,(R[0]+R[2])/2,(R[1]+R[3])/2,R[2]-R[0],R[3]-R[1],m,{f:COL.paper,a:.5,nostroke:1});B.L([[PX(0),PY(0),0],[PX(1.6),PY(0),0]],{c:COL.ink,w:1.4});B.L([[PX(0),PY(0),0],[PX(0),PY(1.6),0]],{c:COL.ink,w:1.4});AI_tx(B,PX(1.75),PY(0),'x₁',{sz:12});AI_tx(B,PX(0),PY(1.75),'x₂',{sz:12});
   [[0,0],[1,1]].forEach(p=>nd(PX(p[0]),PY(p[1]),'0',COL.teal));[[0,1],[1,0]].forEach(p=>nd(PX(p[0]),PY(p[1]),'1',COL.red));
   AI_tx(B,-3.7,hy(-3.7,2.9),'XOR: not linearly separable',{b:1,sz:14,c:COL.ink});AI_tx(B,-3.7,hy(-3.7,-3.1),'no single line separates the 1s from the 0s',{sz:12,c:COL.gray});
   const I=[-.8,[1.4,-.2]],H=[1.5,[1.9,.5]],O=[3.8,.5];
   for(let j=0;j<2;j++)for(let k=0;k<2;k++)B.L([[I[0],I[1][j],0],[H[0],H[1][k],0]],{c:COL.gray,w:1.4});for(let k=0;k<2;k++)B.L([[H[0],H[1][k],0],[O[0],O[1],0]],{c:COL.gray,w:1.8});
   I[1].forEach((y,j)=>{B.D([I[0],y,0],.3,{f:COL.blue});AI_tx(B,I[0],y+.5,['x₁','x₂'][j],{b:1,sz:13,c:COL.ink})});
   H[1].forEach((y,k)=>{B.D([H[0],y,0],.34,{f:COL.gold});AI_tx(B,H[0]+.1,y+.6,k?'NAND':'OR',{b:1,sz:12,c:COL.ink})});B.D([O[0],O[1],0],.3,{f:COL.green});AI_tx(B,O[0],O[1]+.6,'y',{b:1,sz:13,c:COL.ink});
   AI_tx(B,1.5,hy(1.5,3.4),'hidden layer: two lines',{b:1,sz:13,c:COL.gray});AI_tx(B,3.8,hy(3.8,3.4),'output: AND',{b:1,sz:13,c:COL.gray});
   AI_tx(B,.4,hy(.4,-.7),'x₁ x₂',{sz:11,c:COL.gray});AI_tx(B,2,hy(2,-.7),'OR  NAND',{sz:11,c:COL.gray});AI_tx(B,3.8,hy(3.8,-.7),'y',{sz:11,c:COL.gray});
   const T=[['0  0','0  1','0'],['0  1','1  1','1'],['1  0','1  1','1'],['1  1','1  0','0']];T.forEach((r,k)=>{const y=-1.3-k*.55;AI_tx(B,.4,hy(.4,y),r[0],{sz:13,c:COL.gray});AI_tx(B,2,hy(2,y),r[1],{sz:13,c:COL.gray});AI_tx(B,3.8,hy(3.8,y),'→ '+r[2],{sz:13,b:1,c:r[2]==='1'?COL.red:COL.teal})});
   AI_tx(B,2,hy(2,-3.9),'XOR = (x₁ ∨ x₂) ∧ ¬(x₁ ∧ x₂)',{b:1,sz:15,c:COL.ink});
   B.dyn((t,b)=>{b=AI_sh(b,D);const a=t*.8,c=[cos(a),sin(a)],mx=(R[0]+R[2])/2,my=(R[1]+R[3])/2,d=Math.min((R[2]-R[0])/2/Math.max(.05,abs(c[0])),(R[3]-R[1])/2/Math.max(.05,abs(c[1])));b.L([[mx-c[0]*d,my-c[1]*d,0],[mx+c[0]*d,my+c[1]*d,0]],{c:COL.red,w:2.4});const k=Math.floor(t/1.2)%3;H[1].forEach((y,j)=>{if(j===k)b.C([H[0],y,0],.5,{n:'z',c:COL.red,w:2.2})});if(k===2)b.C([O[0],O[1],0],.5,{n:'z',c:COL.red,w:2.2})})}},
 {tp:4,t:'Natural language processing: from text to meaning to task',
  d:'An NLP pipeline turns text into a form a machine can act on. Tokenisation splits the sentence into words; stemming and tagging give each word a root and a category; parsing builds the phrase structure; semantic analysis recovers who did what to whom; then the application runs: translation, summarisation, sentiment analysis, chatbots. Early systems were rule-based; modern ones learn these steps from large corpora.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   AI_tx(B,0,hy(0,3.6),'“The robot lifted the box”',{b:1,sz:17,c:COL.ink});
   const S=[['1  tokenise',['The · robot ·','lifted · the · box']],['2  stem, tag',['robot → Noun','lifted → lift (V)']],['3  parse',['[The robot]','[lifted [the box]]']],['4  meaning',['agent: robot','action: lift · object: box']],['5  task',['translate','summarise, chat,','sentiment, Q&A']]];
   S.forEach((s,k)=>{const x=-4.8+k*2.4;AI_rect(B,x,.3,2.2,3.6,m,{f:k===4?COL.green:COL.teal,a:.12,nostroke:1});AI_tx(B,x,hy(x,1.7),s[0],{b:1,sz:14,c:k===4?COL.green:COL.teal});AI_tx(B,x,hy(x,.9),s[1][0],{sz:12});AI_tx(B,x,hy(x,.3),s[1][1],{sz:12});if(s[1][2])AI_tx(B,x,hy(x,-.3),s[1][2],{sz:12});if(k<4)B.A([x+1.1,hy(x+1.1,.3),0],[x+1.3,hy(x+1.3,.3),0],{c:COL.gray,w:1.8})});
   AI_tx(B,0,hy(0,-2.4),'rules first, then learning from large corpora with neural networks',{sz:14,c:COL.ink});AI_tx(B,0,hy(0,-3.1),'applications: machine translation · summarisation · sentiment analysis · chatbots · question answering',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%5,x=-4.8+k*2.4;AI_rect(b,x,.3,2.4,3.8,m,{c:COL.red,w:2.4});const u=(t%6)/6;b.D([lerp(-5.9,5.9,u),hy(lerp(-5.9,5.9,u),2.6),0],.16,{f:COL.red})})}},
 {tp:5,t:'Computer vision: from pixels to a decision',
  d:'Computer vision turns images into decisions through a pipeline. Acquisition captures pixels; pre-processing removes noise and fixes lighting; segmentation splits the image into regions; feature extraction finds edges, corners or textures; recognition labels the object or defect, usually with a neural network; the application decides: reject the part, unlock the phone, steer the car. Here a crack leads to “reject”.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const S=['1  image','2  pre-process','3  segment','4  features','5  recognise','6  decide'];
   S.forEach((s,k)=>{const x=-5+k*2;AI_rect(B,x,.2,1.9,3.8,m,{f:k===5?COL.red:COL.teal,a:.1,nostroke:1});AI_tx(B,x,hy(x,1.7),s,{b:1,sz:13,c:k===5?COL.red:COL.teal});if(k<5)B.A([x+.95,hy(x+.95,.2),0],[x+1.05,hy(x+1.05,.2),0],{c:COL.gray,w:1.6})});
   const cell=(k,i,j,v,c)=>AI_rect(B,-5+k*2-.64+i*.32,.64-j*.32,.3,.3,m,{f:c||COL.ink,a:v,nostroke:1});
   const V=[[.2,.3,.5,.8],[.3,.4,.7,.9],[.5,.8,.9,.6],[.9,.7,.5,.3]];for(let j=0;j<4;j++)for(let i=0;i<4;i++){cell(0,i,j,V[j][i]);cell(1,i,j,.5+.12*((i+j)%3));cell(2,i,j,i+j>=4?COL.teal:COL.red,.5)}
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){if(i+j===3||i+j===4)cell(3,i,j,COL.gold,.9);else cell(3,i,j,.15)}[[1,1],[3,2],[2,3]].forEach(p=>B.D([-5+3*2-.64+p[0]*.32+.15,.64-p[1]*.32+.15,0],.09,{f:COL.red}));
   AI_rect(B,1,-1.2,1.7,.7,m,{f:COL.gold,a:.4,nostroke:1});AI_tx(B,1,hy(1,-1.2),'crack',{b:1,sz:14,c:COL.gold});AI_rect(B,3,-1.2,1.7,.7,m,{f:COL.red,a:.45,nostroke:1});AI_tx(B,3,hy(3,-1.2),'reject',{b:1,sz:14,c:COL.red});
   AI_tx(B,0,hy(0,-1.9),'pixels → cleaner pixels → regions → edges and corners → label → action',{sz:14,c:COL.ink});AI_tx(B,0,hy(0,-2.6),'applications: face unlock · defect inspection · medical scans · self-driving cars',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.1)%6,x=-5+k*2;AI_rect(b,x,.2,2.1,4,m,{c:COL.red,w:2.4})})}},
 {tp:6,t:'Expert system: knowledge base, inference engine, explanation',
  d:'An expert system captures a specialist’s knowledge in rules and applies it to a case. The knowledge base holds the rules; working memory holds the facts of the case; the inference engine (forward or backward chaining) matches rules to facts; the interface asks the user for facts; the explanation facility answers “why?” and “how?”. A knowledge engineer acquires the rules. Classics: MYCIN, DENDRAL, XCON.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const bx=(x,y,w,t,c,sz)=>{AI_rect(B,x,y,w,.9,m,{f:c,a:.3,nostroke:1});AI_tx(B,x,m(x,y),t,{b:1,sz:sz||14,c:COL.ink})};
   bx(-5,0.3,1.5,'USER',COL.gray,13);bx(-2.9,0.3,2.4,'INTERFACE',COL.blue);bx(.4,0.3,2.8,'INFERENCE ENGINE',COL.red,14);bx(3.9,1.8,3.2,'KNOWLEDGE BASE',COL.gold);bx(3.9,-1.2,3.2,'WORKING MEMORY',COL.teal);bx(.4,-1.9,2.8,'EXPLANATION: why? how?',COL.pink,12);bx(3.9,3.4,3.2,'KNOWLEDGE ENGINEER',COL.gray,13);
   AI_tx(B,3.9,hy(3.9,1.25),'rules from the expert',{sz:12,c:COL.gray});AI_tx(B,3.9,hy(3.9,-1.75),'facts of the current case',{sz:12,c:COL.gray});
   B.A([-4.25,hy(-4.25,0.3),0],[-4.1,hy(-4.1,0.3),0],{c:COL.ink,w:2});B.A([-1.7,hy(-1.7,.5),0],[-1.0,hy(-1.0,.5),0],{c:COL.ink,w:2});B.A([-1.0,hy(-1.0,.1),0],[-1.7,hy(-1.7,.1),0],{c:COL.ink,w:2});
   B.A([1.8,hy(1.8,.6),0],[2.3,hy(2.3,1.8),0],{c:COL.ink,w:2});B.A([2.3,hy(2.3,2.0),0],[1.8,hy(1.8,.8),0],{c:COL.ink,w:2});B.A([1.8,hy(1.8,0),0],[2.3,hy(2.3,-1.2),0],{c:COL.ink,w:2});B.A([2.3,hy(2.3,-1.4),0],[1.8,hy(1.8,-.2),0],{c:COL.ink,w:2});B.A([1.6,hy(1.6,-.2),0],[1.6,hy(1.6,-1.4),0],{c:COL.ink,w:2,d:[5,4]});B.A([3.9,hy(3.9,3.0),0],[3.9,hy(3.9,2.25),0],{c:COL.gray,w:2});
   AI_tx(B,0,hy(0,-3.1),'MYCIN (infections) · DENDRAL (molecules) · XCON (computer configuration)',{sz:14,c:COL.ink,b:1});AI_tx(B,0,hy(0,-3.8),'chains rules with the facts of the case (Unit 3) and explains its advice',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const P=[[-5,.3],[-2.9,.3],[.4,.3],[3.9,-1.2],[.4,.3],[3.9,1.8],[.4,.3],[.4,-1.9],[-2.9,.3],[-5,.3]],n=9,u=(t%8)/8*n,k=Math.min(n-1,Math.floor(u)),q=u-k,p=[lerp(P[k][0],P[k+1][0],q),lerp(P[k][1],P[k+1][1],q),0];p[1]=m(p[0],p[1]);b.D(p,.2,{f:COL.red})})}},
 {tp:7,t:'Robotics: the sense–plan–act loop',
  d:'A robot is an agent in the physical world. Sense: cameras, LIDAR and wheel encoders measure the surroundings. Perceive: localise the robot and build or update a map. Plan: choose actions that reach the goal — route finding with A* — while avoiding obstacles. Act: drive wheels, arms or grippers. Then sense again. As the world changes while it moves, robots interleave short plans with frequent re-sensing.',
  draw(B,i){const D=-.5;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const bx=(x,y,t,l,c)=>{AI_rect(B,x,y,2.7,1.3,m,{f:c,a:.3,nostroke:1});AI_tx(B,x,m(x,y+.25),t,{b:1,sz:15,c:COL.ink});AI_tx(B,x,m(x,y-.3),l,{sz:11,c:COL.ink})};
   bx(0,2.6,'1  SENSE','cameras, LIDAR, encoders',COL.blue);bx(4.3,-.2,'2  PERCEIVE','localise, map the world',COL.teal);bx(0,-3.1,'3  PLAN','A* path, avoid obstacles',COL.gold);bx(-4.3,-.2,'4  ACT','wheels, arms, grippers',COL.red);
   const G=[-1.15,-1.35],cs=.47,obs=[[1,1],[2,2],[1,3]],cx=c=>G[0]+c[0]*cs+.235,cy=c=>G[1]+c[1]*cs+.235;
   for(let r=0;r<5;r++)for(let c=0;c<5;c++){const o=obs.some(q=>q[0]===c&&q[1]===r);AI_rect(B,cx([c,r]),cy([c,r]),cs-.05,cs-.05,m,{f:o?COL.gray:COL.paper,a:o?.6:.7,nostroke:1})}
   const path=[[0,4],[0,3],[0,2],[0,1],[0,0],[1,0],[2,0],[3,0],[4,0]];AI_tx(B,cx([4,0]),m(cx([4,0]),cy([4,0])),'G',{b:1,sz:13,c:COL.green});AI_tx(B,cx([0,4]),m(cx([0,4]),cy([0,4])),'S',{b:1,sz:13,c:COL.red});
   B.A([1.5,hy(1.5,2.5),0],[3.3,hy(3.3,.9),0],{c:COL.gray,w:2});B.A([4.4,hy(4.4,-1),0],[2.5,hy(2.5,-2.5),0],{c:COL.gray,w:2});B.A([-1.5,hy(-1.5,-2.5),0],[-3.3,hy(-3.3,-1),0],{c:COL.gray,w:2});B.A([-4.4,hy(-4.4,.6),0],[-2.5,hy(-2.5,2.5),0],{c:COL.gray,w:2});
   AI_tx(B,3.9,hy(3.9,2.9),'the map drives the plan',{sz:12,c:COL.gray,a:'right'});
   B.dyn((t,b)=>{b=AI_sh(b,D);const u=(t%8)/8*8,k=Math.min(7,Math.floor(u)),q=u-k,p=[lerp(cx(path[k]),cx(path[k+1]),q),lerp(cy(path[k]),cy(path[k+1]),q),0];p[1]=m(p[0],p[1]);b.D(p,.17,{f:COL.red});for(let j=0;j<=k;j++)b.L([[cx(path[j]),m(cx(path[j]),cy(path[j])),0],[cx(path[j+1]),m(cx(path[j+1]),cy(path[j+1])),0]],{c:COL.red,w:2.4});const ph=Math.floor(t/1)%4;[[0,2.6],[4.3,-.2],[0,-3.1],[-4.3,-.2]].forEach((c,j)=>{if(j===ph)AI_rect(b,c[0],c[1],2.9,1.5,m,{c:COL.red,w:2.6})})})}},
 {tp:8,t:'Ethics and bias: how unfairness enters an AI system',
  d:'A model learns from data, so bias in the data becomes bias in the model. Historical bias (past hiring favoured men), under-representation of minorities and measurement bias flow from the world through the data into the model, whose decisions feed back into the world. Responsible AI demands fairness, transparency, privacy, accountability, human oversight and safety. Exams ask for the types of bias and two remedies.',
  draw(B,i){const D=-.6;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const CH=[['world',COL.gray,''],['data',COL.blue,'under-representation,','historical bias'],['model',COL.teal,'learns the bias','in the data'],['decisions',COL.gold,'unequal outcomes','for some groups'],['feedback',COL.red,'decisions shape','the next data']];
   CH.forEach((c,k)=>{const x=-4.9+k*2.45;AI_rect(B,x,1.6,2.1,1,m,{f:c[1],a:.35,nostroke:1});AI_tx(B,x,hy(x,1.6),c[0],{b:1,sz:15,c:COL.ink});if(c[2]){AI_tx(B,x,hy(x,.7),c[2],{sz:11,c:COL.red});AI_tx(B,x,hy(x,.2),c[3],{sz:11,c:COL.red})}if(k<4)B.A([x+1.05,hy(x+1.05,1.6),0],[x+1.4,hy(x+1.4,1.6),0],{c:COL.gray,w:2})});
   B.F(a=>[-4.9+9.8*(.5-.5*cos(a)),3.2+.5*sin(a),0],0,PI,{c:COL.red,w:1.6,d:[6,5]});
   AI_tx(B,0,hy(0,3.2),'bias travels from the world through the data into the model — and back',{b:1,sz:15,c:COL.red});
   AI_tx(B,0,hy(0,-1.2),'responsible AI: check for all of these',{b:1,sz:15,c:COL.ink});
   ['fairness','transparency','privacy','accountability','human oversight'].forEach((s,k)=>{const x=-4.9+k*2.45;AI_rect(B,x,-2.3,2.25,.9,m,{f:COL.green,a:.2,nostroke:1});AI_tx(B,x,hy(x,-2.3),s,{sz:14,b:1,c:COL.ink})});
   AI_tx(B,0,hy(0,-3.5),'remedies: balanced data · fairness metrics · document the model · keep a human in the loop',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const k=Math.floor(t/1.2)%10;if(k<5){const x=-4.9+k*2.45;AI_rect(b,x,1.6,2.3,1.2,m,{c:COL.red,w:2.6})}else{const x=-4.9+(k-5)*2.45;AI_rect(b,x,-2.3,2.4,1.1,m,{c:COL.green,w:2.6})}})}},
 {tp:8,t:'AI and the Sustainable Development Goals',
  d:'AI can help meet the UN Sustainable Development Goals, but not automatically: diagnosis for good health (SDG 3), tutoring for quality education (4), leak detection for clean water (6), load forecasts for clean energy (7), predictive maintenance for industry (9), traffic tools for sustainable cities (11), emissions models for climate action (13). The goals most cited in exams are 3, 4, 9, 11 and 13.',
  draw(B,i){const D=-.5;B=AI_sh(B,D);const hy=AI_m4(),m=hy;
   const key=[3,4,6,7,9,11,13],C=[-2.6,-.3];
   for(let n=1;n<=17;n++){const a=(n-1)/17*2*PI-PI/2,x=C[0]+cos(a)*3.2,y=C[1]+sin(a)*3.2*.78,k=key.includes(n);AI_rect(B,x,y,.95,.95,m,{f:k?COL.green:COL.gray,a:k?.45:.2,nostroke:1});AI_tx(B,x,m(x,y),''+n,{b:1,sz:15,c:k?COL.ink:COL.gray})}
   B.C([C[0],m(C[0],C[1]),0],1.1,{n:'z',f:COL.red,a:.25});B.C([C[0],m(C[0],C[1]),0],1.1,{n:'z',c:COL.red,w:2});AI_tx(B,C[0],m(C[0],C[1]+.25),'AI for',{b:1,sz:15,c:COL.ink});AI_tx(B,C[0],m(C[0],C[1]-.3),'the SDGs',{b:1,sz:15,c:COL.ink});
   AI_tx(B,4.4,hy(4.4,3.2),'where AI contributes most',{b:1,sz:15,c:COL.green});
   ['3  good health','4  quality education','6  clean water','7  clean energy','9  industry, innovation','11  sustainable cities','13  climate action'].forEach((s,k)=>AI_tx(B,3.4,hy(3.4,2.4-k*.72),s,{sz:14,a:'left',c:COL.ink}));
   AI_tx(B,0,hy(0,-3.6),'AI is a tool: it helps reach the goals only if it is deployed responsibly',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=AI_sh(b,D);const n=1+Math.floor(t/1.1)%17,a=(n-1)/17*2*PI-PI/2,x=C[0]+cos(a)*3.2,y=C[1]+sin(a)*3.2*.78;AI_rect(b,x,y,1.15,1.15,m,{c:COL.red,w:2.6})})}}
];


}

{
/* ---- pack: ai_x.js ---- */
/* ---- extra step for ai:2 (semantic networks); files load in name order and "_" sorts after ".", so this runs after ai.js ---- */

(PACK['ai:2']=PACK['ai:2']||[]).push(
 {tp:6,t:'Semantic network: nodes and labelled links that inherit',
  d:'A semantic network stores knowledge as nodes (concepts) joined by labelled links (relations). The common links are is-a (a class above), instance-of (an individual below), has-part and can. Here Tweety is an instance of Bird, Bird is-a Animal, and Bird has-part Wings and can Fly. Following the links upwards passes properties down, so Tweety inherits wings and flight.',
  draw(B,i){
   const node=(x,y,t,c)=>{B.X([x,y,0],[2.3,.9,.3],{f:c,a:.26});B.T([x,y,0],t,{b:1,sz:16,c:COL.ink})};
   node(-4.5,1.5,'ANIMAL',COL.gold);node(-.9,1.5,'BIRD',COL.gold);node(3.2,1.5,'TWEETY',COL.teal);
   node(-3.6,-.5,'WINGS',COL.blue);node(1.4,-.5,'FLY',COL.blue);node(3.2,-2.1,'YELLOW',COL.gray);
   const E=[[[-3.35,1.5,0],[-2.05,1.5,0]],[[.25,1.5,0],[2.05,1.5,0]],[[-1.35,1.05,0],[-2.85,-.05,0]],[[-.45,1.05,0],[.95,-.05,0]],[[3.2,1.05,0],[3.2,-1.65,0]]];
   const LC=[COL.gray,COL.gray,COL.blue,COL.blue,COL.gray];
   E.forEach((e,k)=>B.A(e[0],e[1],{c:LC[k],w:2.2}));
   B.T([-2.7,1.95,0],'is-a',{sz:14,c:COL.gray,b:1});B.T([1.15,1.95,0],'instance-of',{sz:14,c:COL.gray,b:1});
   B.T([-3.1,.55,0],'has-part',{sz:14,c:COL.blue,b:1});B.T([1.05,.6,0],'can',{sz:14,c:COL.blue,b:1});
   B.T([4.15,-.3,0],'colour',{sz:14,c:COL.gray,b:1});
   B.T([-1.5,-2.9,0],'nodes = concepts · links = relations',{sz:14,c:COL.gray});
   B.T([-1.5,-3.5,0],'follow is-a upwards: Tweety inherits wings and flight',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{const k=Math.floor(t/1.4)%5,e=E[k],u=(t/1.4)%1;
    b.D([e[0][0]+(e[1][0]-e[0][0])*u,e[0][1]+(e[1][1]-e[0][1])*u,0],.13,{f:COL.red});
    b.D(e[0],.2,{f:COL.gold})})}}
);


}

{
/* ---- pack: iai-a.js ---- */
/* IAI (T90105) scenes — Units 1 and 2. Camera per unit is set in PACKCAM. */
PACKCAM['iai:0']={yaw:-.4,pitch:.3};PACKCAM['iai:1']={yaw:-.4,pitch:.3};


// Shift every drawn point down by DY scene units (the caption pushes the scene up the screen).
const IA_DY=-.9;
const IA_y=(B,dy)=>new Proxy(B,{get(t,k){const v=t[k];if(typeof v!=='function')return v;const sh=p=>Array.isArray(p)&&typeof p[1]==='number'?[p[0],p[1]+dy,p[2]]:p;
 return(...a)=>{if(k==='T'||k==='D'||k==='X'||k==='C'||k==='Y')a[0]=sh(a[0]);else if(k==='L'||k==='P')a[0]=a[0].map(sh);else if(k==='A'){a[0]=sh(a[0]);a[1]=sh(a[1])}else if(k==='F'){const f=a[0];a[0]=u=>sh(f(u))}else if(k==='W'){const f=a[0];a[0]=(x,z)=>f(x,z)+dy}return v.apply(t,a)}}});
const IA_card=(B,x,y,w,h,c,t)=>{B.X([x,y,0],[w,h,.12],{f:c,a:.16});if(t)B.T([x,y+h/2-.42,0],t,{b:1,sz:20,c})};
const IA_tx=(B,x,y,s,o)=>B.T([x,y,0],s,Object.assign({sz:17},o||{}));
const IA_pill=(B,x,y,w,s,c,sz)=>{B.X([x,y,0],[w,.72,.2],{f:c,a:.3});B.T([x,y,0],s,{b:1,sz:sz||18})};

PACK['iai:0']=[
 {tp:0,t:'Narrow AI versus AGI: can it do the job it was not built for?',
  d:'Narrow (weak) AI does one job well and cannot switch to another: a spam filter, a face unlock, a crack classifier. General AI (AGI) would handle any intellectual task a person can and learn across domains; it is still a goal, not a product. The test: can it do the task it was NOT built for? In the exam give one definition each, four differences and one example.',
  draw(B,i){B=IA_y(B,IA_DY);
   IA_card(B,-2.9,1.4,5.2,3.1,COL.teal,'NARROW AI (weak)');IA_card(B,2.9,1.4,5.2,3.1,COL.red,'AGI (strong)');
   const rows=[['one task, excels in its box','any task, switches domains'],['trained for that task only','learns from experience'],['no understanding, follows patterns','aims for context and meaning'],['skills do not transfer','knowledge transfers across fields'],['needs engineers to retrain','could improve itself']];
   rows.forEach((r,k)=>{const y=1.95-k*.48;B.L([[-5.2,y-.25,0],[5.2,y-.25,0]],{c:COL.gray,w:.8,d:[3,4]});IA_tx(B,-2.9,y,r[0],{c:COL.teal});IA_tx(B,2.9,y,r[1],{c:COL.red})});
   B.T([0,-.6,0],'the test question:',{sz:18,c:COL.gray});B.T([0,-1.2,0],'“can it do the task it was NOT built for?”',{b:1,sz:23,c:COL.ink});
   IA_pill(B,-3.4,-2.9,4.4,'answer NO ⇒ narrow AI',COL.teal);IA_pill(B,2.6,-2.9,3.6,'answer YES ⇒ AGI',COL.red);
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const k=Math.floor(t/1.4)%5,y=1.95-k*.48;b.L([[-5.3,y-.25,0],[5.3,y-.25,0]],{c:COL.gold,w:3});b.D([-5.6,y,0],.12,{f:COL.gold});b.D([5.6,y,0],.12,{f:COL.gold})})}},
 {tp:0,t:'A short history: two winters and three bursts',
  d:'AI advances in bursts when data, compute and algorithms arrive together, and stalls when one is missing. Two winters followed promises that outran results: after the 1969 perceptron critique and the 1973 Lighthill report, and after the expert-system market collapsed in the late 1980s. The modern burst began with big data and GPUs (AlexNet 2012), AlphaGo (2016) and transformer chat assistants (2022 onward).',
  draw(B,i){B=IA_y(B,IA_DY);
   B.A([-5.6,-.6,0],[5.6,-.6,0],{c:COL.ink,w:2.4});
   const ev=[[-5.25,'1956','Dartmouth'],[-3.15,'1969–73','first AI winter'],[-1.05,'1980s','expert systems'],[1.05,'1997','Deep Blue'],[3.15,'2012','AlexNet + GPUs'],[5.25,'2022','chat assistants']];
   ev.forEach(e=>{const x=+e[0];B.L([[x,-.8,0],[x,-.4,0]],{c:COL.ink,w:2});B.T([x,-1.15,0],e[1],{b:1,sz:17});B.T([x,-1.6,0],e[2],{sz:14,c:COL.gray})});
   B.X([-3.15,.4,0],[1.9,1.3,.1],{f:COL.blue,a:.18});B.T([-3.15,1.25,0],'FIRST WINTER',{b:1,sz:15,c:COL.blue});
   B.X([-.3,.4,0],[1.9,1.3,.1],{f:COL.blue,a:.18});B.T([-.3,1.25,0],'SECOND WINTER',{b:1,sz:15,c:COL.blue});B.T([-.3,.85,0],'(late 1980s)',{sz:13,c:COL.blue});
   B.T([-6,2.3,0],'promise outruns results',{sz:15,c:COL.blue,a:'left'});B.T([-6,1.9,0],'⇒ funding collapses',{sz:15,c:COL.blue,a:'left'});B.T([6,2.3,0],'data + compute + algorithms',{sz:15,c:COL.green,a:'right'});B.T([6,1.9,0],'arrive together ⇒ a burst',{sz:15,c:COL.green,a:'right'});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const u=(t%8)/8,x=-5.6+11.2*u;b.D([x,-.6,0],.16,{f:COL.red})})}},
 {tp:1,t:'The paradigm shift: rules move to the output side',
  d:'Traditional programming is Data + Rules → Output: a person writes the rules, as in testing whether a number is prime. Machine learning flips the middle term: Data + Output → Rules. We supply examples with answers and the machine estimates the rules, called the model. Write both equations large, give one example each, and add that the learned rule is a statistical estimate, not a logical proof.',
  draw(B,i){B=IA_y(B,IA_DY);
   const row=(y,lab,a,b2,c2,cc)=>{IA_pill(B,-4.3,y,2.2,a,COL.teal);B.T([-3,y,0],'+',{b:1,sz:26});IA_pill(B,-1.7,y,2,b2,COL.teal);B.A([-.5,y,0],[.3,y,0],{c:COL.ink,w:2.4});IA_pill(B,1.5,y,2.2,'COMPUTER',COL.gold);B.A([2.8,y,0],[3.6,y,0],{c:COL.ink,w:2.4});IA_pill(B,4.7,y,1.9,c2,cc);B.T([-5.4,y+.75,0],lab,{sz:15,c:COL.gray,a:'left'})};
   row(1.7,'traditional programming','DATA','RULES','OUTPUT',COL.green);row(-.3,'machine learning','DATA','OUTPUT','RULES = MODEL',COL.red);
   B.T([0,-1.5,0],'prime test: objective clear, steps clear',{sz:17,c:COL.teal});B.T([0,-2.05,0],'loan default: objective clear, steps NOT clear ⇒ learn them',{sz:17,c:COL.red});
   B.T([0,-2.75,0],'the learned rule is a probability, not a proof',{b:1,sz:19,c:COL.ink});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const k=Math.floor(t/2)%2,y=k?-.3:1.7;b.L([[-5.5,y+.5,0],[5.5,y+.5,0]],{c:COL.gold,w:2});b.L([[-5.5,y-.5,0],[5.5,y-.5,0]],{c:COL.gold,w:2})})}},
 {tp:2,t:'The AI triad: data, compute and algorithms',
  d:'Modern AI needed three things at once. Data: platforms and e-commerce produced a deluge of text, images and clicks. Compute power: GPUs and TPUs multiply huge grids of numbers in data centres day and night. Algorithms: convolutional, recurrent and transformer networks turned compute into accuracy (AlexNet 2012, AlphaGo 2016). When a project underperforms, ask which leg is weak.',
  draw(B,i){B=IA_y(B,IA_DY);
   const C=[0,.3,0],V=[[-4.4,1.6,0],[4.4,1.6,0],[0,-1.9,0]];V.forEach((p,k)=>B.A(p,C,{c:[COL.teal,COL.gold,COL.blue][k],w:3}));
   B.X(C,[2.9,1.1,.5],{f:COL.red,a:.35});B.T(C,'MODERN AI',{b:1,sz:21,c:COL.red});
   [['BIG DATA',-4.4,1.6,COL.teal,'clicks, photos, transactions'],['COMPUTE POWER',4.4,1.6,COL.gold,'GPUs, TPUs, data centres'],['ALGORITHMS',0,-1.9,COL.blue,'CNN, RNN, transformers']].forEach(a=>{B.D([a[1],a[2],0],.3,{f:a[3]});B.T([a[1],a[2]+.6,0],a[0],{b:1,sz:20,c:a[3]});B.T([a[1],a[2]-.6,0],a[4],{sz:16,c:COL.gray})});
   B.T([-4.4,-.3,0],'AlexNet 2012',{sz:16,c:COL.gray});B.T([4.4,-.3,0],'AlphaGo 2016',{sz:16,c:COL.gray});
   B.T([0,2.9,0],'a weak project is weak on one leg',{sz:17,c:COL.ink});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const k=Math.floor(t/1.6)%3,p=V[k],q=v3.lerp(p,C,.45);b.D(q,.14,{f:COL.red});b.D(v3.lerp(p,C,.75),.11,{f:COL.red})})}},
 {tp:3,t:'Digitizing the world: pixels, tokens and samples',
  d:'A computer stores only numbers, so every AI system starts by turning the world into numbers. An image becomes a grid of pixels: 0 (black) to 255 (white), three numbers per pixel for red, green and blue, so a 224 × 224 colour photo is 224 × 224 × 3 = 150,528 numbers. A sentence is split into tokens mapped to identifiers. Audio is sampled thousands of times per second: a minute of speech is nearly a million numbers.',
  draw(B,i){B=IA_y(B,IA_DY);
   B.X([-3.8,-.3,0],[3.2,4.6,.1],{f:COL.teal,a:.12});B.T([-3.8,1.75,0],'PIXEL GRID (image)',{b:1,sz:18,c:COL.teal});
   for(let r=0;r<4;r++)for(let c=0;c<4;c++){const v=(r*7+c*13)%256;B.X([-4.8+c*.68,1.1-r*.68,0],[.6,.6,.1],{f:COL.gray,a:1-v/300});B.T([-4.8+c*.68,1.1-r*.68,0],''+v,{sz:12,c:v>120?COL.ink:'#fff'})}
   B.T([-3.8,-1.6,0],'224 × 224 × 3 = 150,528',{sz:15,c:COL.gray});B.T([-3.8,-2.1,0],'numbers before learning',{sz:15,c:COL.gray});
   B.X([0,-.3,0],[3.2,4.6,.1],{f:COL.gold,a:.12});B.T([0,1.75,0],'TOKENS (text)',{b:1,sz:18,c:COL.gold});
   ['The','bridge','is','safe'].forEach((w,k)=>{const y=1-k*.75;IA_pill(B,-.7,y,1.3,w,COL.paper,16);B.A([.05,y,0],[.5,y,0],{c:COL.gray,w:1.4});IA_pill(B,1.05,y,1.2,w.length===3?'4013':'998'+k,COL.gold,15)});
   B.T([0,-2.1,0],'model sees IDs, not words',{sz:15,c:COL.gray});
   B.X([3.8,-.3,0],[3.2,4.6,.1],{f:COL.blue,a:.12});B.T([3.8,1.75,0],'SAMPLES (audio)',{b:1,sz:18,c:COL.blue});
   sineW(B,2.5,5.1,.6,.5,2.4,0,{c:COL.blue,w:2.2});B.T([3.8,-.5,0],'16,000 samples / second',{sz:15,c:COL.gray});B.T([3.8,-1,0],'1 minute ≈ 1 million numbers',{sz:15,c:COL.gray});B.T([3.8,-2.1,0],'structure in ⇒ structure out',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const x=2.5+2.6*((t*.4)%1),y=.6+.5*sin(2.4*x);b.D([x,y,0],.1,{f:COL.red});b.L([[x,y,0],[x,.6-1.1,0]],{c:COL.red,w:1,d:[3,3]})})}},
 {tp:4,t:'The AI lifecycle: six stages and a loop back',
  d:'An AI project is a pipeline. 1 Problem framing: a measurable task (classify bearing faults, recall ≥ 95%). 2 Data: clean, label, split into training, validation and test sets. 3 Modelling. 4 Evaluation: tune on validation, measure once on the test set. 5 Deployment: an app or alarm, with a rule for uncertain cases. 6 Monitoring feeds back into new data. Most failures happen before or after the model.',
  draw(B,i){B=IA_y(B,IA_DY);
   const st=['1 PROBLEM FRAMING','2 DATA','3 MODELLING','4 EVALUATION','5 DEPLOYMENT','6 MONITORING'];
   st.forEach((s,k)=>{const x=-4.6+k*1.85;IA_pill(B,x,1.1,1.7,'',k===5?COL.red:COL.teal);B.T([x,1.1,0],s,{b:1,sz:12.5,c:COL.ink});if(k<5)B.A([x+.9,1.1,0],[x+1,1.1,0],{c:COL.gray,w:1.2})});
   B.L([[4.6,.6,0],[4.6,-.2,0],[-4.6,-.2,0],[-4.6,.6,0]],{c:COL.red,w:2.2});B.T([0,-.55,0],'retrain and improve (data drift, concept drift)',{sz:17,c:COL.red,b:1});
   B.T([0,-1.4,0],'problem framing: “classify vibration as healthy or bearing-fault, recall ≥ 95%”',{sz:15,c:COL.ink});B.T([0,-1.9,0],'data: training / validation / test sets — the test set is touched once',{sz:15,c:COL.ink});B.T([0,-2.4,0],'deployment decides what happens when the model is uncertain',{sz:15,c:COL.ink});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const k=Math.floor(t/1.3)%7;if(k<6){const x=-4.6+k*1.85;b.X([x,1.1,.3],[1.8,.8,.2],{f:COL.gold,a:.6})}else{const u=(t/1.3)%1,x=4.6-9.2*Math.min(1,u);b.D([x,-.2,0],.14,{f:COL.red})}})}},
 {tp:4,t:'Data drift and concept drift: why monitoring never stops',
  d:'Real data changes under a deployed model. Data drift: the inputs change while the relationship holds, as spam email evolves. Concept drift: the relationship itself changes, as the drivers of loan default change after a crisis. Either way a model that was accurate at launch becomes confidently wrong, so monitoring feeds back into a new round of data collection and retraining.',
  draw(B,i){B=IA_y(B,IA_DY);
   plot(B,[-5.2,-2.2,0],4.2,3.6,'','','DATA DRIFT: inputs move, rule holds');
   plot(B,[.8,-2.2,0],4.2,3.6,'','','CONCEPT DRIFT: the rule itself moves');
   B.F(x=>[-5.2+x,1.6-.18*x,0],0,4,{c:COL.teal,w:2.6});B.F(x=>[.8+x,1.4-.1*x,0],0,4,{c:COL.teal,w:2.6});
   B.T([-3.1,-2.9,0],'same line, new emails arriving',{sz:15,c:COL.gray});B.T([2.9,-2.9,0],'after a crisis the line tilts',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const u=(t%6)/6,s=Math.sin(u*6.28);for(let k=0;k<5;k++){const x=-4.6+k*.9+s*.5;b.D([x,1.6-.18*(x+5.2)+.3*Math.sin(k*2+t),0],.1,{f:COL.red})}
    b.F(x=>[.8+x,1.4-.1*x+.6*s*Math.sin(x/4*3.14),0],0,4,{c:COL.red,w:2.4,d:[5,4]})})}}
];

PACK['iai:1']=[
 {tp:0,t:'Three ways to learn: answer key, sorting, consequence',
  d:'Supervised learning has an answer key: labelled examples go in and a predictor comes out, like solved problems at the back of the book. Unsupervised learning gets no labels and finds groups by similarity, like sorting a box of screws and bolts. Reinforcement learning learns by consequence: act, receive a reward or penalty, adjust, like learning to ride a bicycle. Give the three definitions and one analogy each.',
  draw(B,i){B=IA_y(B,IA_DY);
   IA_card(B,-3.7,-.2,3.4,4.4,COL.teal,'SUPERVISED');
   [[-4.6,1.4],[-3.9,1.1],[-4.4,.7]].forEach(p=>B.D([p[0],p[1],0],.13,{f:COL.blue}));[[-2.9,1.3],[-3.1,.9]].forEach(p=>B.D([p[0],p[1],0],.13,{f:COL.red}));
   B.A([-4.3,.4,0],[-4.3,-.2,0],{c:COL.gray,w:1.6});B.A([-3,-.1,0],[-3,-.2,0],{c:COL.gray,w:1.6});
   IA_pill(B,-4.3,-.65,1.3,'crack',COL.blue,15);IA_pill(B,-3,-.65,1.3,'no crack',COL.red,15);B.T([-3.7,-1.5,0],'labelled examples ⇒ predictor',{sz:15,c:COL.gray});B.T([-3.7,-2.05,0],'like solved problems',{sz:15,c:COL.gray});
   IA_card(B,0,-.2,3.4,4.4,COL.gold,'UNSUPERVISED');
   [[-.9,1.4],[-.5,1.1],[-1,.8],[-.7,1.3]].forEach(p=>B.D([p[0],p[1],0],.12,{f:COL.gray}));[[.6,.6],[1,.4],[.8,.9]].forEach(p=>B.D([p[0],p[1],0],.12,{f:COL.gray}));
   B.C([-.75,1.15,0],.75,{n:'z',c:COL.gold,w:1.4,d:[4,3]});B.C([.8,.65,0],.65,{n:'z',c:COL.gold,w:1.4,d:[4,3]});
   B.T([0,-1.5,0],'no labels ⇒ groups by similarity',{sz:15,c:COL.gray});B.T([0,-2.05,0],'like sorting screws and bolts',{sz:15,c:COL.gray});
   IA_card(B,3.7,-.2,3.4,4.4,COL.blue,'REINFORCEMENT');
   IA_pill(B,2.8,.6,1.4,'AGENT',COL.blue,15);IA_pill(B,4.6,.6,1.6,'ENVIRONMENT',COL.teal,13);
   B.A([3.6,.95,0],[3.8,.95,0],{c:COL.red,w:2});B.T([3.7,1.2,0],'action',{sz:14,c:COL.red});B.A([3.8,.25,0],[3.6,.25,0],{c:COL.green,w:2});B.T([3.7,0,0],'reward / penalty',{sz:14,c:COL.green});
   B.T([3.7,-1.5,0],'no dataset, only a reward signal',{sz:15,c:COL.gray});B.T([3.7,-2.05,0],'like learning to ride a bicycle',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const k=Math.floor(t/1.5)%3;b.X([[-3.7,0,3.7][k],-.2,.4],[3.4,4.4,.1],{f:[COL.teal,COL.gold,COL.blue][k],a:.18});if(k===2){const u=(t/1.5)%1;b.D([3.6+.2*Math.sin(u*6.28),.95,0],.08,{f:COL.red})}})}},
 {tp:1,t:'Classification predicts a bucket; regression predicts a number',
  d:'Both are supervised, but the output differs. Classification predicts a named category: spam or not spam, crack or no crack, which of ten soil types. Regression predicts a measurement: tomorrow’s load in megawatts, a crack width in millimetres. The test: buckets or a number? A classifier returns a class plus a confidence; a regressor returns a number plus an error.',
  draw(B,i){B=IA_y(B,IA_DY);
   plot(B,[-5.3,-2.2,0],4.4,3.9,'','','');plot(B,[.9,-2.2,0],4.4,3.9,'','','');B.T([-3.1,2,0],'CLASSIFICATION',{b:1,sz:20,c:COL.ink});B.T([3.1,2,0],'REGRESSION',{b:1,sz:20,c:COL.ink});
   [[-4.6,1.2],[-4,1.5],[-4.7,.7],[-3.6,1.1]].forEach(p=>B.D([p[0],p[1],0],.13,{f:COL.blue}));[[-2.4,.1],[-1.8,-.3],[-2.9,-.6],[-2,.4]].forEach(p=>B.D([p[0],p[1],0],.13,{f:COL.red}));
   B.L([[-2.2,1.7,0],[-4.9,-1.4,0]],{c:COL.ink,w:2,d:[6,4]});B.T([-5.2,-1.6,0],'class A',{sz:15,c:COL.blue,b:1});B.T([-1.5,-1.6,0],'class B',{sz:15,c:COL.red,b:1});
   B.F(x=>[1.1+x,-1.5+.55*x,0],0,4,{c:COL.teal,w:2.4});[[1.6,-.9],[2.2,.3],[2.8,-.2],[3.4,.8],[4.1,.5],[4.7,1.2]].forEach(p=>B.D([p[0],p[1],0],.12,{f:COL.ink}));
   B.L([[2.2,.3,0],[2.2,-.3,0]],{c:COL.red,w:2});B.T([2.6,-.1,0],'error',{sz:14,c:COL.red});
   B.T([-3.1,-2.9,0],'“this crack needs repair” + confidence',{sz:14,c:COL.gray});B.T([3.1,-2.9,0],'“this crack is 2.4 mm wide” ± error',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const u=(t%5)/5,x=1.4+u*3.2;b.D([x,-1.5+.55*(x-1.1)+.4*Math.sin(t*3),0],.13,{f:COL.red});b.D([-3.1+2*Math.sin(t),.1+1.4*Math.cos(t*.8),0],.13,{f:COL.gold})})}},
 {tp:2,t:'Clustering: the same points, before and after',
  d:'Clustering groups points so that points inside a group are more similar to each other than to points outside it, with no labels: soil samples into types, machine vibrations into healthy, misaligned and worn. Exclusive clustering gives each point one cluster; non-exclusive allows several (a turtle is aquatic and land-dwelling). k-means needs k chosen in advance. Judge a clustering by whether it is coherent, stable and useful.',
  draw(B,i){B=IA_y(B,IA_DY);
   const pts=[[-4.9,1.4],[-4.3,1.7],[-4.6,1],[-4,1.2],[-3.3,-.3],[-2.8,-.6],[-3.5,-.9],[-2.6,-.1],[-4.6,-1.3],[-4.1,-1.6],[-3.7,-1.2],[-4.2,-.8]];
   B.X([-3.9,-.2,0],[3.2,4.4,.1],{f:COL.gray,a:.1});B.T([-3.9,1.95,0],'BEFORE: unlabelled points',{b:1,sz:17,c:COL.gray});
   B.X([2.4,-.2,0],[5.6,4.4,.1],{f:COL.teal,a:.08});B.T([2.4,1.95,0],'AFTER: three discovered clusters',{b:1,sz:17,c:COL.teal});
   const col=[COL.blue,COL.red,COL.green];pts.forEach((p,k)=>{B.D([p[0],p[1],0],.13,{f:COL.gray});B.D([p[0]+6.3,p[1],0],.13,{f:k<4?col[0]:k<8?col[1]:col[2]})});
   const cen=[[2,1.3],[3.1,-.45],[2.1,-1.3]];cen.forEach((c,k)=>B.C([c[0],c[1],0],.95,{n:'z',c:col[k],w:1.5,d:[5,4]}));
   B.T([2.4,-2.5,0],'exclusive: one cluster each · non-exclusive: a turtle is both',{sz:15,c:COL.ink});B.T([2.4,-3,0],'k-means: you choose k in advance',{sz:15,c:COL.red,b:1});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const k=Math.floor(t/1.5)%3;b.C([cen[k][0],cen[k][1],0],1.02,{n:'z',c:col[k],w:2.6});b.T([4.7,cen[k][1],0],['healthy','misaligned','worn'][k],{b:1,sz:16,c:col[k]})})}},
 {tp:3,t:'A decision tree: questions at the top, answers at the bottom',
  d:'A decision tree is a flowchart of yes/no questions drawn upside down. The top question is the root node, internal questions are decision nodes and outcomes are leaf nodes. In learning it is built from records by choosing the question that best separates outcomes; in prediction a new record travels down to a leaf. Its advantage is transparency: the path can be read and audited. No entropy calculations are required.',
  draw(B,i){B=IA_y(B,IA_DY);
   const dia=(x,y,s)=>{B.P([[x,y+.5,0],[x+1.5,y,0],[x,y-.5,0],[x-1.5,y,0]],{f:COL.gold,a:.3,c:COL.gold,w:1.6});B.T([x,y,0],s,{b:1,sz:15})};
   const leaf=(x,y,s,c)=>{B.X([x,y,0],[2.2,.6,.2],{f:c,a:.3});B.T([x,y,0],s,{b:1,sz:15,c})};
   dia(0,2.2,'crack wider than 2 mm?');dia(-3.2,.6,'rust visible?');dia(3.2,.6,'on a load path?');
   leaf(-4.6,-1.1,'MAJOR REPAIR',COL.red);leaf(-1.8,-1.1,'monitor closely',COL.gold);leaf(1.8,-1.1,'MAJOR REPAIR',COL.red);leaf(4.6,-1.1,'routine inspection',COL.green);
   B.L([[0,1.7,0],[-3.2,1.1,0]],{c:COL.ink,w:2});B.L([[0,1.7,0],[3.2,1.1,0]],{c:COL.ink,w:2});B.L([[-3.2,.1,0],[-4.6,-.8,0]],{c:COL.ink,w:2});B.L([[-3.2,.1,0],[-1.8,-.8,0]],{c:COL.ink,w:2});B.L([[3.2,.1,0],[1.8,-.8,0]],{c:COL.ink,w:2});B.L([[3.2,.1,0],[4.6,-.8,0]],{c:COL.ink,w:2});
   B.T([-1.9,1.6,0],'yes',{sz:15,c:COL.gray});B.T([1.9,1.6,0],'no',{sz:15,c:COL.gray});B.T([-4.3,0,0],'yes',{sz:14,c:COL.gray});B.T([-2.3,0,0],'no',{sz:14,c:COL.gray});B.T([2.3,0,0],'yes',{sz:14,c:COL.gray});B.T([4.3,0,0],'no',{sz:14,c:COL.gray});
   B.T([0,2.95,0],'ROOT NODE',{sz:13,c:COL.red,b:1});B.T([-3.2,1.3,0],'decision node',{sz:13,c:COL.gray});B.T([3.2,1.3,0],'decision node',{sz:13,c:COL.gray});B.T([0,-2,0],'LEAF NODES: outcomes you can read and audit',{sz:16,c:COL.red,b:1});
   B.T([0,-2.7,0],'white-box: the path is the explanation · black-box network: a score and no reason',{sz:15,c:COL.ink});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const u=(t%6)/6,p=u<.3?v3.lerp([0,2.6,0],[0,2.2,0],u/.3):u<.6?v3.lerp([0,2.2,0],[3.2,.6,0],(u-.3)/.3):v3.lerp([3.2,.6,0],[4.6,-1.1,0],Math.min(1,(u-.6)/.3));b.D(p,.16,{f:COL.red})})}},
 {tp:4,t:'Memorising versus learning: the overfitting gap',
  d:'A model can score perfectly on its training data and still be useless because it memorised the examples instead of learning the pattern. The symptom is a widening gap: training error keeps falling while error on new data turns upward. Causes: too much capacity, too little data, leaky features. Remedies: simplify the model, add varied data, remove leaks, keep a hold-out set.',
  draw(B,i){B=IA_y(B,IA_DY);
   plot(B,[-5.2,-2.3,0],9.6,4.3,'model complexity →','error','TRAINING ERROR vs NEW-DATA ERROR');
   const yt=x=>.2+1.1*exp(-x/1.1)-.16*x,yv=x=>yt(x)+.45+.045*pow(Math.max(0,x-2.4),2);
   B.F(x=>[-5.2+x,yt(x),0],0,9.2,{c:COL.teal,w:2.8});B.F(x=>[-5.2+x,yv(x),0],0,9.2,{c:COL.red,w:2.8});B.T([5.6,2.2,0],'— new data',{sz:14,c:COL.red,b:1,a:'right'});B.T([5.6,1.8,0],'— training',{sz:14,c:COL.teal,b:1,a:'right'});
   B.X([-3.4,-1.1,0],[3.4,1.6,.1],{f:COL.blue,a:.12});B.T([-3.4,-.6,0],'UNDERFITTING',{b:1,sz:16,c:COL.blue});B.T([-3.4,-1.1,0],'too simple',{sz:14,c:COL.gray});
   B.X([3.2,.6,0],[3.6,4.4,.1],{f:COL.red,a:.1});B.T([3.2,2.3,0],'OVERFITTING',{b:1,sz:16,c:COL.red});B.T([3.2,1.8,0],'memorised the noise',{sz:14,c:COL.gray});
   B.L([[-1.2,-2,0],[-1.2,1.3,0]],{c:COL.gold,w:2,d:[5,4]});B.T([-1.2,-2.6,0],'sweet spot',{b:1,sz:16,c:COL.gold});
   B.T([2.4,-.2,0],'the gap',{sz:15,c:COL.red,b:1});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const u=(t%6)/6,x=u*9.2;b.D([-5.2+x,yt(x),0],.11,{f:COL.teal});b.D([-5.2+x,yv(x),0],.11,{f:COL.red})})}},
 {tp:5,t:'Error costs: false alarm versus missed danger',
  d:'A binary classifier is wrong in two unequal ways. A false positive (false alarm) predicts danger when all is safe: a lane closes, a crew is sent, trust erodes. A false negative (missed danger) predicts safety when a failure is growing: a crack grows until a member fails. Set the threshold so misses are rare, even with more false alarms. A model that says “safe” always can be 99% accurate and miss every failure.',
  draw(B,i){B=IA_y(B,IA_DY);
   const x0=-1.2,y0=1.9,w=2.7,h=1.25;B.T([x0+w*.5,y0+.7,0],'REALITY: DANGER',{b:1,sz:15,c:COL.red});B.T([x0+w*1.5,y0+.7,0],'REALITY: SAFE',{b:1,sz:15,c:COL.green});B.T([x0-1.3,y0-h*.5,0],'AI says DANGER',{b:1,sz:14,c:COL.ink,a:'right'});B.T([x0-1.3,y0-h*1.5,0],'AI says SAFE',{b:1,sz:14,c:COL.ink,a:'right'});
   const cell=(cx,cy,txt,sub,c)=>{B.X([cx,cy,0],[w-.15,h-.15,.1],{f:c,a:.25});B.T([cx,cy+.22,0],txt,{b:1,sz:17,c});B.T([cx,cy-.3,0],sub,{sz:13,c:COL.gray})};
   cell(x0+w*.5,y0-h*.5,'TRUE POSITIVE','alarm on a real fault',COL.green);cell(x0+w*1.5,y0-h*.5,'FALSE ALARM','lane closed for nothing',COL.gold);
   cell(x0+w*.5,y0-h*1.5,'MISSED DANGER','crack grows ⇒ failure',COL.red);cell(x0+w*1.5,y0-h*1.5,'TRUE NEGATIVE','correct all-clear',COL.green);
   B.T([4.1,.9,0],'false positive:',{sz:16,c:COL.gold,b:1,a:'left'});B.T([4.1,.45,0],'money and lost trust',{sz:15,c:COL.ink,a:'left'});
   B.T([4.1,-.3,0],'false negative:',{sz:16,c:COL.red,b:1,a:'left'});B.T([4.1,-.75,0],'injury or death',{sz:15,c:COL.ink,a:'left'});
   B.T([0,-2.4,0],'threshold is a management decision, not a technical one',{b:1,sz:19,c:COL.ink});B.T([0,-2.95,0],'“safe” for everyone = 99% accurate and misses every failure',{sz:15,c:COL.gray});
   B.dyn((t,b)=>{b=IA_y(b,IA_DY);const k=Math.floor(t/1.6)%2;b.X([x0+w*(k?1.5:.5),y0-h*1.5,.3],[w,h,.1],{f:COL.red,a:.25})})}}
];


}

{
/* ---- pack: iai-b.js ---- */
/* IAI (T90105) scenes — Units 3, 4 and 5. */
PACKCAM['iai:2']={yaw:-.4,pitch:.3};PACKCAM['iai:3']={yaw:-.4,pitch:.3};PACKCAM['iai:4']={yaw:-.4,pitch:.3};


// Shift every drawn point down by DY scene units (the caption pushes the scene up the screen).
const IB_DY=-.9;
const IB_y=(B,dy)=>new Proxy(B,{get(t,k){const v=t[k];if(typeof v!=='function')return v;const sh=p=>Array.isArray(p)&&typeof p[1]==='number'?[p[0],p[1]+dy,p[2]]:p;
 return(...a)=>{if(k==='T'||k==='D'||k==='X'||k==='C'||k==='Y')a[0]=sh(a[0]);else if(k==='L'||k==='P')a[0]=a[0].map(sh);else if(k==='A'){a[0]=sh(a[0]);a[1]=sh(a[1])}else if(k==='F'){const f=a[0];a[0]=u=>sh(f(u))}else if(k==='W'){const f=a[0];a[0]=(x,z)=>f(x,z)+dy}return v.apply(t,a)}}});
const IB_card=(B,x,y,w,h,c,t)=>{B.X([x,y,0],[w,h,.12],{f:c,a:.16});if(t)B.T([x,y+h/2-.42,0],t,{b:1,sz:19,c})};
const IB_tx=(B,x,y,s,o)=>B.T([x,y,0],s,Object.assign({sz:16},o||{}));
const IB_pill=(B,x,y,w,s,c,sz)=>{B.X([x,y,0],[w,.72,.2],{f:c,a:.3});B.T([x,y,0],s,{b:1,sz:sz||17})};

PACK['iai:2']=[
 {tp:0,t:'Predictive versus generative: a boundary or a blueprint',
  d:'A discriminative (predictive) model learns p(y|x): given this photo, how likely is a crack? It learns only the boundary between answers. A generative model learns p(x,y): what the data itself looks like, so it can produce new examples — it learns what makes a dog a dog and can draw new dogs. Generative AI produces new text, images, audio or code. Chronology: n-grams, autoencoders (1980), neural LM (2003), GANs (2014), diffusion (2022).',
  draw(B,i){B=IB_y(B,IB_DY);
   IB_card(B,-3.6,-.1,3.6,3.6,COL.teal,'DISCRIMINATIVE  p(y | x)');
   [[-4.8,-.1],[-4.3,.2],[-4.6,-.5]].forEach(p=>{B.D([p[0],p[1],0],.13,{f:COL.blue});B.T([p[0]+.4,p[1]+.25,0],'dog',{sz:12,c:COL.blue})});[[-2.6,-1.2],[-2.3,-.9]].forEach(p=>{B.D([p[0],p[1],0],.13,{f:COL.red});B.T([p[0]+.35,p[1]-.25,0],'cat',{sz:12,c:COL.red})});
   B.L([[-3.7,.6,0],[-3.1,-2.2,0]],{c:COL.ink,w:2,d:[6,4]});B.T([-3.6,-2.1,0],'“more dog than cat” → label',{sz:14,c:COL.gray});
   IB_card(B,2.2,-.1,4.6,3.6,COL.red,'GENERATIVE  p(x, y)');
   IB_pill(B,1.2,.2,1.6,'what is a dog?',COL.red,13);B.A([2.1,.2,0],[2.7,.2,0],{c:COL.ink,w:2});
   [[3.5,.8,'new dogs'],[3.9,.1,'new text'],[3.5,-.6,'new images'],[4.3,-1.3,'new code']].forEach((a,k)=>IB_pill(B,a[0],a[1],1.5,a[2],COL.gold,12));
   B.T([2.2,-2,0],'“learn what data looks like, then sample”',{sz:14,c:COL.gray});
   B.T([0,-2.9,0],'n-grams 1960s · autoencoders 1980 · neural LM 2003 · GANs 2014 · diffusion 2022 · LLMs',{sz:14,c:COL.ink});B.T([0,-3.35,0],'generative output arrives with no guarantee of truth',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.2)%4,a=[[3.5,1.2],[3.9,.5],[3.5,-.2],[4.3,-.9]][k];b.X([a[0],a[1],.3],[1.6,.8,.1],{f:COL.gold,a:.5})})}},
 {tp:1,t:'Next-word prediction: a probability engine, one token at a time',
  d:'A large language model is a next-token probability engine: it scores every token in its vocabulary, picks one, appends it and repeats. For “The bridge is” it may give 42% to “safe”, 21% to “was”, 9% to “collapsed”. Fluency and apparent reasoning emerge from doing this at enormous scale. A unigram uses no context, a bigram one word, a trigram two; modern models use thousands of tokens through attention.',
  draw(B,i){B=IB_y(B,IB_DY);
   IB_pill(B,-3.6,2,3.6,'“The bridge is”',COL.teal,18);B.A([-1.6,2,0],[-.6,2,0],{c:COL.ink,w:2.4});IB_pill(B,.9,2,2.6,'LLM',COL.gold,22);B.A([2.4,2,0],[3.3,2,0],{c:COL.ink,w:2.4});IB_pill(B,4.5,2,2.2,'“safe”',COL.red,20);
   const bars=[['safe',.42,COL.red],['was',.21,COL.teal],['closed',.11,COL.teal],['collapsed',.09,COL.gold],['… 49,996 more',.17,COL.gray]];
   bars.forEach((b2,k)=>{const y=1-k*.7,w=6*b2[1];B.X([-2.4+w/2,y,0],[w,.42,.1],{f:b2[2],a:.55});B.T([-2.7,y,0],b2[0],{sz:15,a:'right',c:COL.ink});B.T([-2.4+w+.45,y,0],Math.round(b2[1]*100)+'%',{sz:15,c:b2[2],b:1})});
   B.T([3.8,.6,0],'same question, different runs',{sz:15,c:COL.ink});B.T([3.8,.15,0],'⇒ different answers (sampling)',{sz:15,c:COL.gray});
   B.T([0,-2.6,0],'unigram: no context · bigram: 1 word · trigram: 2',{sz:14,c:COL.gray});B.T([0,-3.05,0],'modern LLM: thousands of tokens, through attention',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.1)%5,y=1-k*.7;b.L([[-2.4,y+.3,0],[-2.4+6*bars[k][1],y+.3,0]],{c:COL.ink,w:2});if(k===0){const u=(t/1.1)%1;b.D([-2.4+2.5*Math.min(1,u*1.2),2,0],.14,{f:COL.red})}})}},
 {tp:1,t:'The context window: outside it, text does not exist',
  d:'The context window is the maximum number of tokens the model can consider at once, and the most important limit on its usefulness. Inside the window a question can meet its evidence; outside it, text does not exist for the model and cannot be recalled, only re-supplied. That is why long chats forget the beginning. Everything in the prompt consumes the budget, and the start and end are used better than the middle.',
  draw(B,i){B=IB_y(B,IB_DY);
   B.X([0,.6,0],[11,1.2,.1],{f:COL.gray,a:.14});B.T([-5.3,1.3,0],'a 300-page report (tokens):',{sz:15,c:COL.gray,a:'left'});
   for(let k=0;k<22;k++)B.T([-5.2+k*.5,.6,0],'▮',{sz:16,c:COL.gray});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const u=(t%7)/7,x=-3.6+7.2*Math.min(1,u*1.2);b.X([x,.6,.3],[3.6,1.5,.1],{f:COL.teal,a:.25});b.D([x,1.5,0],.1,{f:COL.teal})});
   B.T([0,-.4,0],'inside the window: question and evidence can meet',{sz:14,c:COL.teal});B.T([0,-1,0],'outside the window: invisible — cannot be recalled, only re-supplied',{b:1,sz:16,c:COL.red});
   B.T([-2.9,-2.2,0],'everything in the prompt eats the budget:',{sz:14,c:COL.ink});B.T([-2.9,-2.65,0],'instructions, examples, chat history',{sz:14,c:COL.ink});
   B.T([2.9,-2.2,0],'start and end are used best;',{sz:14,c:COL.ink});B.T([2.9,-2.65,0],'the middle gets lost',{sz:14,c:COL.ink});B.T([2.9,-3.1,0],'retrieval pastes excerpts back in',{sz:13,c:COL.gray})}},
 {tp:2,t:'Hallucinations: fluent, confident, wrong',
  d:'A hallucination is fluent, confident and wrong output: a citation that does not exist, a rating never measured. The model produces likely continuations, not verified ones, and has no built-in fact-checker; thin or outdated data makes invention more likely. Plausible text reads smoothly; true text can be traced to a source or reproduced by a calculation. Define it, give two causes and two checks. Fluency is not evidence.',
  draw(B,i){B=IB_y(B,IB_DY);
   IB_card(B,-3.3,-.2,4.4,4.2,COL.red,'PLAUSIBLE BUT UNVERIFIED');
   IB_tx(B,-3.3,.85,'“IS 800 gives a load rating of');IB_tx(B,-3.3,.5,'42 kN for this girder.”');IB_tx(B,-3.3,0,'no citation, or one you cannot find',{c:COL.gray});IB_tx(B,-3.3,-.45,'round, convenient, unexplained numbers',{c:COL.gray});IB_tx(B,-3.3,-.9,'total confidence, no hedging',{c:COL.gray});IB_tx(B,-3.3,-1.35,'changes when you ask again',{c:COL.gray});IB_tx(B,-3.3,-1.8,'cause: trained for LIKELY text',{c:COL.red,b:1});IB_tx(B,-3.3,-2.2,'cause: thin, ambiguous or old data',{c:COL.red,b:1});
   IB_card(B,3.3,-.2,4.4,4.2,COL.green,'WORTH TRUSTING');
   IB_tx(B,3.3,.85,'“Rating 42 kN: computed from IS 800');IB_tx(B,3.3,.5,'Cl. 8.2.1.2 with the section data.”');IB_tx(B,3.3,0,'traceable to a standard, paper or code',{c:COL.gray});IB_tx(B,3.3,-.45,'recomputed from stated assumptions',{c:COL.gray});IB_tx(B,3.3,-.9,'states its assumptions and limits',{c:COL.gray});IB_tx(B,3.3,-1.35,'stable when rephrased and cross-checked',{c:COL.gray});IB_tx(B,3.3,-1.8,'check 1: trace the source',{c:COL.green,b:1});IB_tx(B,3.3,-2.2,'check 2: recompute the number',{c:COL.green,b:1});
   B.T([0,-3.3,0],'FLUENCY IS NOT EVIDENCE',{b:1,sz:22,c:COL.ink});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.5)%2;b.X([k?3.3:-3.3,-.2,.4],[4.4,4.2,.1],{f:k?COL.green:COL.red,a:.18})})}},
 {tp:3,t:'A technical prompt: Role, Task, Context, Constraints, Format',
  d:'A technical prompt has five parts. Role: who is answering? Task: what must be produced? Context: what situation applies? Constraints: the checkable limits — word count, sources, table columns, “say insufficient data rather than guess”. Format: the shape of the answer. A vague prompt gets a vague answer; a constrained prompt gets a checkable one. With a role and a task but no constraints it is a chat; with constraints it is a specification.',
  draw(B,i){B=IB_y(B,IB_DY);
   const el=[['ROLE',COL.teal,'who is answering?','structural engineer'],['TASK',COL.gold,'what must be produced?','rank 3 urgent defects'],['CONTEXT',COL.blue,'what situation applies?','40-year-old steel bridge'],['CONSTRAINTS',COL.red,'what are the limits?','≤150 words, report data only'],['FORMAT',COL.green,'what shape is the answer?','table: Defect, Severity, Action']];
   el.forEach((e,k)=>{const x=-4.6+k*2.3;IB_pill(B,x,1.9,2,e[0],e[2],15);if(k<4)B.T([x+1.15,1.9,0],'+',{b:1,sz:22});B.T([x,1.25,0],e[3],{sz:12,c:COL.gray})});
   B.A([0,.85,0],[0,.3,0],{c:COL.ink,w:2.6});IB_pill(B,0,-.2,5.2,'ACCURATE TECHNICAL OUTPUT',COL.ink,17);
   B.T([-2.9,-1.3,0],'constraints are checkable limits:',{sz:14,c:COL.red,b:1});B.T([-2.9,-1.75,0],'word count · sources · table columns',{sz:13,c:COL.ink});B.T([-2.9,-2.2,0],'“say insufficient data, do not guess”',{sz:13,c:COL.ink});
   B.T([2.9,-1.3,0],'practitioner’s list (AI for Everyone):',{sz:14,c:COL.ink});B.T([2.9,-1.75,0],'frame the task · control length and tone',{sz:13,c:COL.gray});B.T([2.9,-2.2,0],'give examples · think step by step',{sz:13,c:COL.gray});
   B.T([0,-3.25,0],'no constraints = a conversation · with constraints = a specification',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.4)%5,x=-4.6+k*2.3;b.X([x,1.9,.3],[2.1,.85,.1],{f:COL.gold,a:.45})})}},
 {tp:4,t:'Zero-shot, one-shot, few-shot: how many demonstrations?',
  d:'Zero-shot gives the instruction alone. One-shot adds a single worked example; few-shot adds two to ten, showing the input–output pattern to copy, which teaches the format and style without any training. Zero-shot is fastest and suits common tasks; few-shot earns its cost in specialised domains. Few-shot does not change the weights: the examples live in the prompt and vanish with the chat — prompting is not fine-tuning.',
  draw(B,i){B=IB_y(B,IB_DY);
   const strip=(y,name,n,c)=>{B.T([-5.4,y+.55,0],name,{b:1,sz:16,c,a:'left'});IB_pill(B,-4.4,y,1.8,'instruction',COL.teal,12);B.A([-3.4,y,0],[-3,y,0],{c:COL.gray,w:1.2});for(let k=0;k<n;k++){if(k)B.A([-2.3+k*1.5-.85,y,0],[-2.3+k*1.5-.65,y,0],{c:COL.gray,w:1.2});IB_pill(B,-2.3+k*1.5,y,1.2,'example '+(k+1),COL.gold,11)}const last=n?-2.3+(n-1)*1.5:-3.5;B.A([last+.65,y,0],[last+.95,y,0],{c:COL.gray,w:1.2});IB_pill(B,last+1.95,y,1.8,'input → output',c,12)};
   strip(1.8,'ZERO-SHOT',0,COL.teal);strip(.3,'ONE-SHOT',1,COL.gold);strip(-1.2,'FEW-SHOT (2–10)',3,COL.red);
   B.T([0,-2.2,0],'examples live in the PROMPT, not in the weights — they use context and vanish with the chat',{sz:15,c:COL.ink});B.T([0,-2.7,0],'prompting ≠ fine-tuning',{b:1,sz:18,c:COL.red});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.6)%3,y=[1.8,.3,-1.2][k];b.L([[-5.5,y-.45,0],[5.5,y-.45,0]],{c:COL.gold,w:1.5});b.L([[-5.5,y+.45,0],[5.5,y+.45,0]],{c:COL.gold,w:1.5})})}},
 {tp:5,t:'Safe academic use: assist, verify, write, disclose',
  d:'Generative tools are legitimate assistants for ideation, outlining, summarising and code scaffolding. They are not the writers of submitted work and not a source of citations: asked for references, a model invents plausible citations, journals and years. The safe workflow: use the model to understand and structure, verify every claim and citation, write the final text yourself, and disclose AI use where required.',
  draw(B,i){B=IB_y(B,IB_DY);
   const st=[['1 USE','to understand and outline, not to assert',COL.teal],['2 VERIFY','every claim and citation against a real source',COL.gold],['3 WRITE','the final text yourself, in your own words',COL.blue],['4 DISCLOSE','AI use where your institution requires it',COL.green]];
   st.forEach((s,k)=>{const y=1.9-k*1.05;IB_pill(B,-4.4,y,1.6,s[0],s[2],15);B.A([-3.5,y,0],[-3,y,0],{c:COL.ink,w:2});IB_tx(B,-.2,y,s[1],{sz:16,c:COL.ink})});
   IB_card(B,4.1,-.1,2.6,4.2,COL.red,'NEVER');B.T([4.1,1.1,0],'invented references',{sz:14,c:COL.red,b:1});B.T([4.1,.6,0],'plausible citations,',{sz:13,c:COL.gray});B.T([4.1,.25,0],'journals, years',{sz:13,c:COL.gray});B.T([4.1,-.4,0],'AI as the creator',{sz:14,c:COL.red,b:1});B.T([4.1,-.9,0],'of submitted work',{sz:13,c:COL.gray});B.T([4.1,-1.5,0],'generated image',{sz:13,c:COL.red,b:1});B.T([4.1,-1.85,0],'shown as a real photo',{sz:13,c:COL.gray});
   B.T([-2.6,-2.7,0],'label generated images as generated',{sz:14,c:COL.ink});B.T([-2.6,-3.15,0],'judgement about what to produce is still yours',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.5)%4,y=1.9-k*1.05;b.D([-5.4,y,0],.13,{f:COL.red})})}}
];

PACK['iai:3']=[
 {tp:0,t:'#AIForAll and the IndiaAI Mission: seven pillars',
  d:'#AIForAll, set out by NITI Aayog, means AI for economic growth and AI that reaches everyone, starting with healthcare, agriculture, education, smart cities and mobility. The IndiaAI Mission (March 2024, about 10,372 crore, MeitY) has seven pillars: compute capacity, innovation centre, datasets platform, application development, future skills, startup financing, and safe and trusted AI.',
  draw(B,i){B=IB_y(B,IB_DY);
   B.X([0,2.4,0],[11.4,.9,.4],{f:COL.red,a:.3});B.T([0,2.4,0],'INDIAAI MISSION · March 2024 · ₹10,372 crore · MeitY',{b:1,sz:15,c:COL.red});
   const pil=['COMPUTE capacity','INNOVATION centre','DATASETS platform','APPLICATIONS','FUTURE SKILLS','STARTUP finance','SAFE & TRUSTED AI'];
   pil.forEach((p,k)=>{const x=-4.8+k*1.6;B.X([x,-.2,0],[1.3,4,.5],{f:[COL.teal,COL.gold,COL.blue,COL.green,COL.pink,COL.teal,COL.red][k],a:.25});B.T([x,-.2,0],p.split(' ')[0],{b:1,sz:13});B.T([x,-.75,0],p.split(' ')[1]||'',{sz:12,c:COL.gray})});
   B.T([0,-2.7,0],'#AIForAll (NITI Aayog): growth + inclusion · augment people, do not just replace them',{sz:15,c:COL.ink});B.T([0,-3.1,0],'sovereign datasets ⇒ models tested on Indian languages, crops, roads, diseases',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.1)%7,x=-4.8+k*1.6;b.X([x,-.2,.4],[1.4,4.1,.1],{f:COL.gold,a:.4})})}},
 {tp:1,t:'Project Bhashini: speech in, speech out, in any Indian language',
  d:'Most digital services were built English-first, so India’s digital divide is partly a language divide. Project Bhashini (2022, National Language Translation Mission) closes it with speech-to-speech translation across the Eighth Schedule languages: speech recognition turns speech into text, machine translation maps it to the target language, and text-to-speech turns it back into audible speech. AI4Bharat (IIT Madras) supplies many open models.',
  draw(B,i){B=IB_y(B,IB_DY);
   const bx2=[[-4.6,'SPEECH','“कीट कैसे रोकें?”',COL.teal],[-1.6,'ASR','speech → text',COL.gold],[1.4,'MACHINE TRANSLATION','Hindi → Tamil',COL.blue],[4.4,'TEXT TO SPEECH','text → speech',COL.green]];
   bx2.forEach((b2,k)=>{IB_pill(B,b2[0],1.1,2.5,b2[1],b2[3],13);B.T([b2[0],.45,0],b2[2],{sz:13,c:COL.gray});if(k<3)B.A([b2[0]+1.3,1.1,0],[b2[0]+1.7,1.1,0],{c:COL.ink,w:2.4})});
   IB_tx(B,-4.6,-.5,'farmer asks in Hindi');IB_tx(B,4.4,-.5,'answer heard in Tamil');
   B.T([0,-1.9,0],'launched 2022 · National Language Translation Mission · Eighth Schedule languages',{sz:15,c:COL.ink});B.T([0,-2.35,0],'open models and datasets from AI4Bharat (IIT Madras)',{sz:15,c:COL.ink});B.T([0,-2.95,0],'infrastructure, not an app: other services call it',{b:1,sz:17,c:COL.red});
   
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.3)%4;b.X([bx2[k][0],1.1,.3],[2.6,.85,.1],{f:COL.gold,a:.45});if(k<3){const u=(t/1.3)%1;b.D([bx2[k][0]+1.3+.4*u,1.1,0],.1,{f:COL.red})}})}},
 {tp:2,t:'AI on digital public infrastructure: UPI, AgriStack, ABDM',
  d:'India’s digital stack gives AI large, consent-based flows of real activity. UPI (NPCI): AI scores each payment for fraud — new device, odd location, sudden velocity — a classification problem with extreme class imbalance. AgriStack: the farmer registry and geo-tagged plots support local advice on pests and irrigation. ABDM: consent-based health records support triage and diagnostics. Each carries a risk: false blocks, wrong advice, privacy.',
  draw(B,i){B=IB_y(B,IB_DY);
   const cols=[[-3.8,'UPI','payment rails (NPCI)','fraud = anomaly detection','fraud caught in ms','false blocks',COL.teal],[0,'AgriStack','farmer registry, plots','prediction + recommendation','local crop advice','wrong for smallholders',COL.gold],[3.8,'ABDM','ABHA IDs, consent records','triage + diagnostics','faster care, continuity','privacy, bias',COL.blue]];
   cols.forEach((c)=>{IB_card(B,c[0],.2,3.4,4.4,c[6],c[1]);B.T([c[0],1.35,0],'BASE: '+c[2],{sz:12,c:COL.gray});IB_pill(B,c[0],.75,3,c[3],COL.ink,11);B.T([c[0],.05,0],'AI TASK',{sz:11,c:COL.gray});B.T([c[0],-.75,0],'✓ '+c[4],{sz:13,c:COL.green});B.T([c[0],-1.45,0],'✗ '+c[5],{sz:13,c:COL.red})});
   B.T([0,-2.6,0],'consent-based, standardised, real activity data is what makes the models useful',{sz:15,c:COL.ink});B.T([0,-3.05,0],'fraud is a tiny fraction of transactions ⇒ heavy class imbalance',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.5)%3;b.X([cols[k][0],.2,.4],[3.5,4.5,.1],{f:COL.gold,a:.2})})}},
 {tp:3,t:'The five-field case template, filled for UPI fraud',
  d:'Every application is analysed with five fields: problem, data, AI task type, benefit, risk. Writing only about the model answers one fifth of the question. UPI fraud: Problem — detect unauthorised payments in real time without blocking genuine users. Data — transaction logs, device and location metadata, past fraud. AI task — supervised classification with heavy class imbalance. Benefit — less fraud loss. Risk — false alarms, bias, exposed data.',
  draw(B,i){B=IB_y(B,IB_DY);
   const rows=[['1 PROBLEM','detect unauthorised UPI payments in real time',COL.teal],['2 DATA','transaction logs, device & location, past fraud',COL.gold],['3 AI TASK TYPE','supervised classification, class imbalance',COL.blue],['4 BENEFIT','less fraud loss; a ranked queue for investigators',COL.green],['5 RISK','false alarms freeze genuine payments; bias; leaks',COL.red]];
   rows.forEach((r,k)=>{const y=2.3-k*.95;IB_pill(B,-4.2,y,2.2,r[0],r[2],13);B.T([-1.7,y,0],r[1],{sz:13,c:COL.ink,a:'left'})});
   B.T([0,-2.75,0],'one specific line per field — name the actual records, the actual failure, a measurable benefit',{sz:14,c:COL.gray});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.4)%5,y=2.3-k*.95;b.L([[-5.5,y+.4,0],[5.5,y+.4,0]],{c:COL.gold,w:1.5});b.L([[-5.5,y-.4,0],[5.5,y-.4,0]],{c:COL.gold,w:1.5})})}},
 {tp:4,t:'One template, every engineering sector',
  d:'Apply the same five fields to each sector. Manufacturing: sensor logs and inspection images feed fault classification; risk: a missed fault. Civil: crack photos and rainfall records; risk: a missed danger. Electrical: smart-meter data feeds load forecasting; risk: forecast error. Chemical: molecular properties feed generative design (risk: unphysical candidates). Agriculture: satellite imagery and soil tests (risk: advice wrong for small farms).',
  draw(B,i){B=IB_y(B,IB_DY);
   const sec=[['MANUFACTURING','vibration, temperature, images','classification + anomaly detection','less downtime','missed fault stops the line'],['CIVIL','crack photos, sensors, rainfall','classification + regression','earlier repair, better warnings','missed danger, false closure'],['ELECTRICAL','smart meters, weather, calendar','regression, forecasting','better scheduling, lower cost','forecast error, regional bias'],['CHEMICAL','molecular properties, simulations','prediction + generative design','faster candidate screening','unphysical candidates'],['AGRICULTURE','satellite imagery, soil tests','classification + recommendation','higher yield, less water','advice wrong for smallholders']];
   sec.forEach((s,k)=>{const y=2.2-k*.85;B.T([-5.4,y,0],s[0],{b:1,sz:13,c:[COL.teal,COL.gold,COL.blue,COL.green,COL.red][k],a:'left'});B.T([-2.4,y,0],s[1],{sz:12,c:COL.ink});B.T([.6,y,0],s[2],{sz:12,c:COL.gray});B.T([3.3,y,0],'✓ '+s[3],{sz:12,c:COL.green});B.T([5.4,y,0],'✗ '+s[4],{sz:12,c:COL.red,a:'right'})});
   B.T([-5.4,2.7,0],'SECTOR',{sz:11,c:COL.gray,a:'left'});B.T([-2.4,2.7,0],'DATA',{sz:11,c:COL.gray});B.T([.6,2.7,0],'AI TASK',{sz:11,c:COL.gray});B.T([3.3,2.7,0],'BENEFIT',{sz:11,c:COL.gray});B.T([5.4,2.7,0],'RISK',{sz:11,c:COL.gray,a:'right'});
   B.T([-6.2,-2.7,0],'prediction ≠ prescription: a person still decides',{b:1,sz:15,c:COL.ink,a:'left'});B.T([-6.2,-3.15,0],'healthcare and finance fill the same five fields',{sz:13,c:COL.gray,a:'left'});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.6)%5,y=2.2-k*.85;b.L([[-5.5,y+.35,0],[5.5,y+.35,0]],{c:COL.gold,w:1.2});b.L([[-5.5,y-.35,0],[5.5,y-.35,0]],{c:COL.gold,w:1.2})})}}
];

PACK['iai:4']=[
 {tp:0,t:'Bias enters through three doors',
  d:'Bias is systematic, unfair discrimination in outputs, entering through three doors. Data bias: unrepresentative or historically unfair training sets. Algorithmic bias: feature, objective and threshold choices. Societal bias: the norms behind the data. Real cases: Beauty.AI 2016, word embeddings linking “woman” with “homemaker”, an Amazon recruiting tool that penalised women’s résumés (2018). Mitigation: representative data, per-group evaluation, proxy checks.',
  draw(B,i){B=IB_y(B,IB_DY);
   const doors=[['DATA BIAS',2.2,COL.teal,'unrepresentative or unfair history','accuracy gaps between groups'],['ALGORITHMIC BIAS',.3,COL.gold,'features, objective, threshold','exclusion by proxy (pin code)'],['SOCIETAL BIAS',-1.6,COL.blue,'norms behind the data','bias that looks like common sense']];
   doors.forEach(d=>{IB_pill(B,-3.4,d[1],3.4,d[0],d[2],13);B.T([-3.4,d[1]-.74,0],d[3],{sz:12,c:COL.gray});B.T([-3.4,d[1]-1.1,0],d[4],{sz:12,c:COL.red});B.A([-1.5,d[1],0],[-.6,d[1]*.4+.3,0],{c:COL.gray,w:2})});
   B.X([.7,.3,0],[2.2,1.2,.5],{f:COL.ink,a:.25});B.T([.7,.3,0],'MODEL',{b:1,sz:18});B.A([1.9,.3,0],[3,.3,0],{c:COL.ink,w:2.6});B.X([4.2,.3,0],[2,1.2,.5],{f:COL.red,a:.3});B.T([4.2,.3,0],'SKEWED',{b:1,sz:17,c:COL.red});B.T([4.2,-.05,0],'OUTPUT',{b:1,sz:17,c:COL.red});
   B.T([0,-2.6,0],'mitigate in layers: representative data · per-group evaluation · proxy checks · audits · human review',{sz:14,c:COL.ink});B.T([0,-3.05,0],'removing the sensitive column does not remove bias if proxies remain',{sz:14,c:COL.red,b:1});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.5)%3,y=doors[k][1];b.D([-3.4,y,0],.18,{f:COL.gold});b.D(v3.lerp([-1.5,y,0],[-.6,y*.4+.3,0],(t/1.5)%1),.1,{f:COL.red})})}},
 {tp:1,t:'Deepfakes: a cloned voice and 21,000 dollars',
  d:'A deepfake is synthetic video or audio that imitates a real person: a face swapped, a voice cloned from a short sample. In March 2023 a Canadian couple transferred 21,000 dollars after a call that cloned their son’s voice. Check the source, the provenance (metadata, watermark, platform label), the content (blinking, lip-sync, lighting, room noise) and always call back on a number you already have. Report: helpline 1930.',
  draw(B,i){B=IB_y(B,IB_DY);
   IB_pill(B,-4,1.8,2.6,'FRAUDSTER',COL.red,15);IB_pill(B,0,1.8,2.4,'“Mum, I need bail money”',COL.teal,11);IB_pill(B,4,1.8,2.4,'PARENTS',COL.blue,15);B.A([-2.5,1.8,0],[-1.3,1.8,0],{c:COL.red,w:2.4});B.A([1.3,1.8,0],[2.6,1.8,0],{c:COL.red,w:2.4});
   B.T([0,1.1,0],'cloned voice from a short sample · Canada, March 2023 · $21,000 lost',{sz:13,c:COL.gray});
   const chk=[['SOURCE','real, established, consistent account?'],['PROVENANCE','metadata, watermark, platform label'],['CONTENT','blinking, lip-sync, lighting, room noise'],['CALL BACK','use a number you already have'],['SEARCH','reverse image, keywords, the original']];
   chk.forEach((c,k)=>{const y=.3-k*.55;IB_pill(B,-4.3,y,1.7,c[0],COL.gold,11);B.T([-1.9,y,0],c[1],{sz:14,c:COL.ink,a:'left'})});
   B.T([3.6,-.9,0],'REPORT',{b:1,sz:15,c:COL.red});B.T([3.6,-1.4,0],'helpline 1930',{b:1,sz:19,c:COL.red});B.T([3.6,-1.85,0],'cybercrime.gov.in',{sz:14,c:COL.ink});B.T([3.6,-2.3,0],'keep file, URL, message thread',{sz:12,c:COL.gray});
   B.T([-1.6,-3.3,0],'mechanism + checklist + reporting channel',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.2)%5,y=.3-k*.55;b.X([-4.3,y,.3],[1.9,.75,.1],{f:COL.red,a:.35})})}},
 {tp:2,t:'DPDP Act 2023 and Rules 2025: Principal and Fiduciary',
  d:'The DPDP Act 2023 is the statute; the Rules were notified on 14 November 2025 and commence in phases (Board first, consent managers after 12 months, substantive duties after 18). The Data Principal — the citizen, patient, customer — holds the rights: to be told, to access, correct and erase, to withdraw consent, to grievance redressal. The Data Fiduciary — the organisation — owes notice, security and breach reporting.',
  draw(B,i){B=IB_y(B,IB_DY);
   B.X([-3.4,1.9,0],[6,1.1,.4],{f:COL.teal,a:.3});B.T([-3.4,1.9,0],'DATA PRINCIPAL (you: citizen, patient, customer)',{b:1,sz:15,c:COL.teal});
   B.X([-3.4,-1.9,0],[6,1.1,.4],{f:COL.gold,a:.3});B.T([-3.4,-1.9,0],'DATA FIDUCIARY (company, hospital, app, department)',{b:1,sz:15,c:COL.gold});
   B.A([-5.6,1.3,0],[-5.6,-1.3,0],{c:COL.red,w:2.6});B.T([-5.8,0,0],'consent + data',{sz:13,c:COL.red,b:1});B.A([-1.3,-1.3,0],[-1.3,1.3,0],{c:COL.blue,w:2.6});B.T([-.2,0,0],'notice · access · security ·',{sz:13,c:COL.blue,b:1});B.T([-.2,-.4,0],'erasure · breach report',{sz:13,c:COL.blue,b:1});
   B.T([3.6,1.1,0],'RIGHTS',{b:1,sz:14,c:COL.teal,a:'left'});B.T([3.6,.65,0],'be told · access · correct',{sz:12,c:COL.ink,a:'left'});B.T([3.6,.3,0],'erase · withdraw consent',{sz:12,c:COL.ink,a:'left'});B.T([3.6,-.05,0],'grievance · complain to the Board',{sz:12,c:COL.ink,a:'left'});
   B.T([3.6,-.9,0],'OBLIGATIONS',{b:1,sz:14,c:COL.gold,a:'left'});B.T([3.6,-1.35,0],'plain notice before collection',{sz:12,c:COL.ink,a:'left'});B.T([3.6,-1.7,0],'safeguards, breach intimation',{sz:12,c:COL.ink,a:'left'});B.T([3.6,-2.05,0],'honour erasure and withdrawal',{sz:12,c:COL.ink,a:'left'});
   B.T([-2.9,-3.2,0],'Rules notified 14 Nov 2025 → in force in phases',{sz:13,c:COL.gray});B.T([-2.9,-3.6,0],'Board first · consent managers +12 months · duties +18 months',{sz:13,c:COL.gray});B.T([3.6,1.85,0],'consent: free, specific, informed,',{sz:11,c:COL.red,a:'left'});B.T([3.6,1.6,0],'unconditional, unambiguous',{sz:11,c:COL.red,a:'left'});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const u=(t%4)/4;if(u<.5)b.D([-5.6,1.3-2.6*(u*2),0],.12,{f:COL.red});else b.D([-1.3,-1.3+2.6*((u-.5)*2),0],.12,{f:COL.blue})})}},
 {tp:3,t:'The responsible-AI checklist, and who is accountable',
  d:'A responsible-AI checklist is asked before deployment and after every change. Fairness: whose data is missing, which groups are measured separately? Transparency: can the decision be explained, who signs off, is there an audit log? Privacy: is data minimised, consented, erased in time? Human oversight: is there a named person who can overrule the model? A robot that misses a danger cannot be accountable: assign accountability in writing before deployment.',
  draw(B,i){B=IB_y(B,IB_DY);
   B.X([0,.3,0],[2.6,1.1,.5],{f:COL.ink,a:.25});B.T([0,.3,0],'BEFORE DEPLOYMENT',{b:1,sz:14,c:COL.ink});
   const cl=[['FAIRNESS',-3.9,2.1,COL.teal,'whose data is missing? per-group scores'],['TRANSPARENCY',3.9,2.1,COL.gold,'explainable? who signs off? audit log'],['PRIVACY & SECURITY',-3.9,-.9,COL.blue,'minimised, consented, erased in time'],['HUMAN OVERSIGHT',3.9,-.9,COL.red,'a named person can overrule it']];
   cl.forEach(c=>{IB_pill(B,c[1],c[2],3.2,c[0],c[3],12);B.T([c[1],c[2]-.55,0],c[4],{sz:12,c:COL.gray});B.A([c[1]+(c[1]<0?1.7:-1.7),c[2]*(c[2]>0?.8:.9),0],[c[1]<0?-1.4:1.4,c[2]*.25,0],{c:COL.gray,w:1.6})});
   B.T([0,-2.7,0],'inspection robot misses a danger: vendor? engineer? manager who signed?',{sz:14,c:COL.ink});B.T([0,-3.15,0],'assign accountability in writing BEFORE deployment · named human in the loop',{b:1,sz:15,c:COL.red});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.5)%4,c=cl[k];b.X([c[1],c[2],.4],[3.3,.85,.1],{f:COL.gold,a:.45})})}},
 {tp:4,t:'The environmental footprint: energy, water, e-waste',
  d:'AI has a physical footprint. Training runs accelerators for days or weeks and serving runs them continuously, so there is an energy and carbon cost; data centres consume water for cooling; accelerators are refreshed every few years and become hard-to-recycle e-waste. Green AI reduces each part: efficient algorithms and hardware, model compression, quantisation and sparsity. AI can also serve sustainability through smart grids and precision agriculture.',
  draw(B,i){B=IB_y(B,IB_DY);
   const cols=[['ENERGY',-3.8,3.4,COL.gold,'training + inference, 24×7','efficient models and hardware'],['WATER',0,2.2,COL.blue,'cooling the data centre','smarter cooling, siting'],['E-WASTE',3.8,1.4,COL.red,'accelerators refreshed every few years','longer life, better recycling']];
   cols.forEach(c=>{B.X([c[1],-2.2+c[2]/2,0],[2.2,c[2],.4],{f:c[3],a:.35});B.T([c[1],-2.2+c[2]+.5,0],c[0],{b:1,sz:19,c:c[3]});B.T([c[1],-2.6,0],c[4],{sz:12,c:COL.gray});B.T([c[1],-2.2+c[2]+1,0],c[5],{sz:12,c:COL.green,b:1})});
   B.T([2.8,1.9,0],'GREEN AI: compression · quantisation',{b:1,sz:15,c:COL.green});B.T([2.8,1.5,0],'sparsity · efficient hardware',{b:1,sz:15,c:COL.green});B.T([2.8,.9,0],'shares illustrative, not measured',{sz:13,c:COL.gray});
   B.T([0,-3,0],'the other side: smart grids and precision agriculture serve the SDGs',{sz:13,c:COL.ink});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const u=(t%3)/3,k=Math.floor(u*3);b.L([[cols[k][1]-1.1,-2.2+cols[k][2]*u*3,0],[cols[k][1]+1.1,-2.2+cols[k][2]*u*3,0]],{c:COL.ink,w:2})})}},
 {tp:5,t:'Future horizons: four trends, four accountability questions',
  d:'Agentic AI plans and runs multi-step tasks with limited supervision, so logging, permission limits and approval gates matter more than raw capability. Physical AI brings learning into robots that move, raising safety questions software never faced. Edge AI runs inference on the device for latency, offline use and privacy, at the cost of compute. Digital twins are live virtual replicas fed by sensors. For each, ask what it decides alone and who is accountable.',
  draw(B,i){B=IB_y(B,IB_DY);
   const tr=[['AGENTIC AI','plans multi-step tasks','what does it do alone?',COL.teal],['PHYSICAL AI','robots that move and act','what if the world changes?',COL.gold],['EDGE AI','runs on the device','at what compute cost?',COL.blue],['DIGITAL TWIN','live virtual copy','error on held-out assets?',COL.red]];
   tr.forEach((c,k)=>{const x=-4.5+k*3;IB_card(B,x,.4,2.6,3.4,c[3],c[0]);B.T([x,.9,0],c[1],{sz:13,c:COL.ink});B.T([x,-.1,0],'ASK:',{sz:11,c:COL.gray});B.T([x,-.8,0],c[2],{sz:13,c:COL.red,b:1})});
   B.T([0,-2.2,0],'real and deployed somewhere ≠ deployed everywhere',{sz:15,c:COL.ink});B.T([0,-2.7,0],'tasks are automated before whole jobs: changed work, not vanished work',{sz:15,c:COL.ink});B.T([0,-3.1,0],'human–machine collaboration is the practical middle ground',{sz:13,c:COL.gray});
   B.dyn((t,b)=>{b=IB_y(b,IB_DY);const k=Math.floor(t/1.6)%4,x=-4.5+k*3;b.X([x,.4,.4],[2.7,3.5,.1],{f:COL.gold,a:.2})})}}
];


}

}
