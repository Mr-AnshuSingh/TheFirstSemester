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

export const SCX_PPS_AI: Record<string, SceneDefinition> = {};
SCX_PPS_AI['pps:0']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'LE-1: one I/O frame, many areas',d:'Same frame for every shape: read the needed sides, apply the formula, print the area. Circle needs radius only, rectangle needs length and breadth, triangle needs base and height. Declare with the right type - int for counts, float for measurements - and the flowchart stays identical.',only:true},
{t:'LE-2: if-else ladder grades marks',d:'Check from the top: marks >= 90 gives A, else >= 75 gives B, else >= 60 gives C, else >= 40 gives D, else F. The first true branch wins, so order matters. Write the ladder exactly in descending bands and every mark falls into exactly one grade.',only:true},
{t:'LE-2: switch-case on the same job',d:'switch works when the selector is an int or char: case 1 circle, case 2 rectangle, case 3 triangle, default error. Each case ends with break, or control falls through into the next case - the classic trap. Ranges need if-else; single values suit switch.',only:true},
{t:'LE-3: why trial division stops at sqrt',d:'To test if N is prime, try divisors only up to sqrt(N): if N = a x b with both above sqrt(N), their product would exceed N. So 97 needs checks only up to 9 - a loop bound change, not a new algorithm. Quote this bound in the viva.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'LE-1 AREA MACHINE',{sz:23,c:COL.red});
 bx(B,[-4.6,2.1,0],[2.4,1.2,1],'read input',COL.teal,{sz:17});
 B.A([-3.3,2.1,0],[-2.5,2.1,0],{c:COL.ink,w:2.2});
 bx(B,[-1.3,2.1,0],[2.2,1.2,1],'pick shape',COL.gold,{sz:17});
 B.A([-.2,2.1,0],[.6,2.1,0],{c:COL.ink,w:2.2});
 bx(B,[2.1,2.1,0],[2.6,1.2,1],'apply formula',COL.red,{sz:15});
 B.A([3.5,2.1,0],[4.3,2.1,0],{c:COL.ink,w:2.2});
 bx(B,[5.3,2.1,0],[2,1.2,1],'print',COL.green,{sz:17});
 [['circle: pi r^2',COL.teal,-4.6],['rect: l x b',COL.gold,-1.3],['triangle: 0.5 b h',COL.red,2.1]].forEach(s2=>{
  B.T([s2[2],.6,0],s2[0],{sz:16,b:1,c:s2[1]})});
 B.T([0,-.7,0],'int side lengths, float area - type decides the printout',{sz:17,b:1});
 B.T([0,-1.6,0],'C: scanf then printf; the flowchart is the same for all three shapes',{sz:16,c:COL.gray});
 B.T([0,-2.6,0],'viva favourite: why float for area of a 7 x 3 rectangle?',{sz:16,c:COL.teal});
 B.T([0,-3.4,0],'because 0.5 and pi force real division - int would truncate',{sz:16,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'LE-2 GRADING LADDER',{sz:23,c:COL.red});
 [['>= 90','A',COL.green],['>= 75','B',COL.teal],['>= 60','C',COL.gold],['>= 40','D',COL.blue],['< 40','F',COL.red]].forEach((g,i)=>{
  const y=2.3-i*1.05;B.X([-3.9,y,0],[2.6,.85,.8],{f:g[2],a:.28,c:g[2]});
  B.T([-4.3,y,0],g[0],{sz:17,b:1});B.T([-2.9,y,0],g[1],{sz:19,b:1,c:g[2]});
  B.T([-1.6,y,0],i?'else if':'if (marks ...)',{sz:14,c:COL.gray})});
 B.A([-1.9,2.3,0],[-1.1,-.4,0],{c:COL.gray,w:1.8,d:[4,3]});
 B.T([1.6,2.3,0],'first true branch wins',{sz:17,b:1});
 B.T([1.6,1.5,0],'order top-down, no gaps',{sz:16,c:COL.gray});
 B.T([1.6,.7,0],'marks 74 lands in C-land? no -',{sz:16});B.T([1.6,0,0],'74 < 75 -> C band starts 60',{sz:16,c:COL.teal});
 B.T([0,-2.2,0],'marks 60: A? no. B? no. >= 60 yes -> C',{sz:17,b:1,c:COL.gold});
 B.T([0,-3.2,0],'each mark must fall in exactly one band - test the edges',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const i=Math.floor(t)%5,y=2.3-i*1.05;b.D([-3.9,y,0],.13,{f:COL.gold})});
 B.s(2);lab(B,[0,3.4,0],'LE-2 SWITCH MECHANICS',{sz:23,c:COL.red});
 bx(B,[-4.7,2,0],[2.4,1.3,1],'switch(ch)',COL.gold,{sz:18});
 [[-2.9,'case 1',COL.teal],[-.9,'case 2',COL.blue],[1.1,'case 3',COL.green],[3.1,'default',COL.gray]].forEach((c2,i)=>{
  B.X([c2[0],1.9,0],[1.7,1,.8],{f:c2[2],a:.28,c:c2[2]});B.T([c2[0],1.9,0],c2[1],{sz:15,b:1});
  B.A([-3.4,1.9,0],[c2[0]-.9,1.9,0],{c:COL.ink,w:1.6,d:[4,3]});
  B.T([c2[0],1.1,0],'break',{sz:14,c:COL.red,b:1})});
 B.T([1.1,.4,0],'no break here = fall-through!',{sz:15,c:COL.red,b:1});
 B.T([0,-1.1,0],'selector must be int or char - not float, not string',{sz:17,b:1});
 B.T([0,-2,0],'ranges (marks bands) still need the if-else ladder',{sz:16,c:COL.gray});
 B.T([0,-3,0],'exam trap: two cases with the same value will not compile',{sz:16,c:COL.teal});
 B.dyn((t,b)=>{const i=Math.floor(t)%4,x=[-2.9,-.9,1.1,3.1][i];b.D([x,1.9,0],.12,{f:COL.gold})});
 B.s(3);lab(B,[0,3.4,0],'LE-3 PRIME BOUND: SQRT(N)',{sz:23,c:COL.red});
 B.T([0,2.8,0],'N = a x b, both > sqrt(N)  ->  N > N   impossible',{sz:18,b:1,c:COL.red});
 for(let i=1;i<=10;i++){const px=-5.5+i*1.05;B.D([px,1.5,0],.12,{f:i*i===49||i*i===64||i*i===36?COL.gold:COL.teal});B.T([px,1.95,0],''+i,{sz:13,c:COL.gray})}
 B.T([-5.5,1,0],'divisor 2 3 4 ... up to sqrt(97) = 9.8',{sz:15,c:COL.gray});
 B.T([-5.5,.3,0],'gold dots: perfect squares 4, 9, 16 - the checkpoints',{sz:14,c:COL.gold});
 B.T([0,-1,0],'for 97 the loop tries 2..9 only - eight checks, not 95',{sz:17,b:1,c:COL.teal});
 B.T([0,-1.9,0],'if no divisor divides in that range, N is prime',{sz:16});
 B.T([0,-2.9,0],'same trick halves the work of any factor-finding loop',{sz:16,c:COL.teal});
 B.T([0,-3.6,0],'say "trial division to square root" in the viva',{sz:16,c:COL.gray});
}};
SCX_PPS_AI['pps:1']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'LE-4 linear search keeps the best so far',d:'Start with best = a[0]. Walk the array: if a[i] > best, best = a[i]. After one pass best is the maximum; mirror the test for minimum. Sum every element on the way and divide by n for the average - one loop, three results.',only:true},
{t:'LE-5 transpose swaps rows and columns',d:'b[j][i] = a[i][j] for every i, j: element at row i, column j moves to row j, column i. The main diagonal stays put. For an m x n matrix the transpose is n x m - swap the loop bounds with the sizes or you write past the array.',only:true},
{t:'LE-6 reverse with two pointers',d:'One index at the start, one at the end: swap the pair, move both inward, stop when they meet. N/2 swaps reverse the whole string. In C the string ends with the zero byte - never swap past it or you lose the terminator.',only:true},
{t:'LE-6 counting vowels and consonants',d:'Read each character: if it is a, e, i, o, u (either case) add one vowel counter, else if it is a letter add one consonant counter. Spaces, digits and punctuation fall to neither - decide that order explicitly in the code.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'LE-4 ONE PASS, THREE ANSWERS',{sz:23,c:COL.red});
 const vals=['8','3','15','6','12'];
 vals.forEach((v,i)=>{const x=-4.6+i*1.9,h=v==='15'?1.5:1;B.X([x,.6+ (v==='15'?.25:0),0],[1.6,h,1],{f:v==='15'?COL.gold:COL.teal,a:.3,c:v==='15'?COL.gold:COL.teal});B.T([x,.6+(v==='15'?.25:0),0],v,{sz:19,b:1});B.T([x,-.4,0],'['+i+']',{sz:14,c:COL.gray})});
 B.T([-4.6,2.3,0],'best = a[0] = 8',{sz:17,b:1});
 B.A([-4.6,1.8,0],[-2.7,1.9,0],{c:COL.ink,w:2});B.A([-2.7,1.9,0],[-.8,2.1,0],{c:COL.gold,w:2.4});B.T([-1.6,2.6,0],'15 > 8 -> best = 15',{sz:16,b:1,c:COL.gold});
 B.T([2.6,2.3,0],'sum = 44, n = 5',{sz:17,b:1});
 B.T([2.6,1.5,0],'average = 8.8',{sz:18,b:1,c:COL.red});
 B.T([0,-1.5,0],'one loop: compare for max/min, add for the sum',{sz:17,b:1});
 B.T([0,-2.4,0],' Initialise best with a[0], not 0 - all-negative arrays break the 0 habit',{sz:16,c:COL.teal});
 B.T([0,-3.4,0],'complexity: one pass, O(n) - say it in the viva',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const i=Math.floor(t)%5,x=-4.6+i*1.9;b.D([x,1.3,0],.13,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'LE-5 TRANSPOSE b[j][i] = a[i][j]',{sz:22,c:COL.red});
 [[['1','2'],['3','4']],-4.9,COL.teal,'A 2x2'].forEach(()=>{});
 const AM=[['1','2','3'],['4','5','6']];
 AM.forEach((row,r)=>row.forEach((v,c)=>{B.X([-4.9+c*.95,1.7-r*.95,0],[.85,.75,.5],{f:r===1&&c===2?COL.gold:COL.teal,a:.3,c:COL.teal});B.T([-4.9+c*.95,1.7-r*.95,0],v,{sz:16})}));
 B.T([-3.95,3,0],'A  2 x 3',{sz:17,b:1,c:COL.teal});
 B.A([-2.6,1.7,0],[-1.3,1.7,0],{c:COL.red,w:2.6});B.T([-1.95,2.2,0],'b[j][i]=a[i][j]',{sz:14,c:COL.red,b:1});
 const BT=[['1','4'],['2','5'],['3','6']];
 BT.forEach((row,r)=>row.forEach((v,c)=>{B.X([.3+c*.95,1.95-r*.95,0],[.85,.75,.5],{f:c===0?COL.gold:COL.teal,a:.3,c:COL.teal});B.T([.3+c*.95,1.95-r*.95,0],v,{sz:16})}));
 B.T([.75,3,0],'A-transpose  3 x 2',{sz:17,b:1,c:COL.teal});
 B.T([.75,-.4,0],'gold column = old gold row',{sz:14,c:COL.gold,b:1});
 B.T([0,-1.6,0],'diagonal cells never move',{sz:17,b:1});
 B.T([0,-2.5,0],'sizes swap: row count of transpose = column count of A',{sz:16,c:COL.gray});
 B.T([0,-3.4,0],'loop i to m and j to n - swapping them walks off the array',{sz:16,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'LE-6 TWO-POINTER REVERSE',{sz:23,c:COL.red});
 const w=['s','t','r','a','w'];
 w.forEach((ch,i)=>{B.X([-4.2+i*1.7,.9,0],[1.4,1,1],{f:i<2?COL.gold:COL.teal,a:.3,c:COL.teal});B.T([-4.2+i*1.7,.9,0],ch,{sz:20,b:1})});
 B.T([-4.2,-.4,0],'L',{sz:16,b:1,c:COL.gold});B.T([2.6,-.4,0],'R',{sz:16,b:1,c:COL.gold});
 B.A([-4.2,-.9,0],[-2.5,-.9,0],{c:COL.gold,w:2.2});B.A([2.6,-.9,0],[.9,-.9,0],{c:COL.gold,w:2.2});
 B.T([-1.2,-1.3,0],'swap pair, step inward',{sz:16,b:1,c:COL.gold});
  B.X([0,-2.3,0],[9.6,1,1],{f:COL.paper,a:.4,c:COL.ink,w:1.6});
 B.T([0,-2.3,0],'after: w a r t s   -   5 letters, only 2 swaps',{sz:17,b:1});
 B.T([0,-3.4,0],'stop when L >= R; the zero byte at the end is never touched',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.8)%2;const i=Math.floor(u);const L=[-4.2,-2.5][i],R=[2.6,.9][i];b.D([L,-.9,0],.12,{f:COL.gold});b.D([R,-.9,0],.12,{f:COL.gold})});
 B.s(3);lab(B,[0,3.4,0],'LE-6 VOWEL OR CONSONANT?',{sz:23,c:COL.red});
 bx(B,[-4.6,2.2,0],[2.6,1.1,1],'read char c',COL.teal,{sz:17});
 B.A([-3.2,2.2,0],[-2.4,2.2,0],{c:COL.ink,w:2.2});
 bx(B,[-1.2,2.2,0],[2.4,1.1,1],'letter?',COL.gold,{sz:17});
 B.A([0,2.2,0],[.8,2.2,0],{c:COL.green,w:2.2});B.T([.4,2.6,0],'no -> neither',{sz:13,c:COL.green});
 bx(B,[2.4,2.2,0],[2.6,1.1,1],'aeiou (either case)?',COL.blue,{sz:13});
 B.A([3.7,1.6,0],[3.7,.7,0],{c:COL.red,w:2.2});B.T([4.6,.4,0],'yes -> vowel++',{sz:16,b:1,c:COL.red});
 B.A([1.2,1.6,0],[.4,.7,0],{c:COL.teal,w:2.2});B.T([-.6,.4,0],'no -> consonant++',{sz:16,b:1,c:COL.teal});
 B.T([0,-1.2,0],'digits, spaces and symbols decrement nothing',{sz:17,b:1});
 B.T([0,-2.1,0],'check both cases or use tolower first',{sz:16,c:COL.gray});
 B.T([0,-3.1,0],'C++: count in one pass over the char array until the zero byte',{sz:16,c:COL.teal});
 B.T([0,-3.7,0],'state the counter names in the answer - v and c is fine',{sz:15,c:COL.gray});
}};
SCX_PPS_AI['pps:2']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'LE-7 factorial unwinds on the way back',d:'factorial(4) calls factorial(3), then 2, then 1, then 0 which returns 1. The stack then unwinds: 1x1, 2x1, 3x2, 4x6 = 24. Winding down builds the calls; winding up multiplies the returns. Recursion depth n+1 frames.',only:true},
{t:'LE-7 Euclid GCD shrinks fast',d:'gcd(a, b) = gcd(b, a mod b) until b hits 0; then a is the answer. gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) = 6. Each step halves-ish the numbers, so it converges far faster than subtracting 1 repeatedly.',only:true},
{t:'LE-8 swap needs the temp third box',d:'With call by value the function gets copies, so swapping copies changes nothing outside. Pass addresses (call by reference): the function reads and writes the originals through pointers, and a temp variable holds one value during the exchange.',only:true},
{t:'LE-8 arrays are already references',d:'An array argument passes its base address, so the callee updates the caller array automatically - a[i] = a[i] x 2 inside the function is visible outside. Scalars need explicit pointers; arrays get reference behaviour for free.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'FACTORIAL(4): STACK AND UNWIND',{sz:22,c:COL.red});
 [['f(4)','waits x 4'],['f(3)','waits x 3'],['f(2)','waits x 2'],['f(1)','waits x 1'],['f(0)','returns 1']].forEach((fr,i)=>{
  const y=2.2-i*1.02;B.X([-4.4,y,0],[2.4,.8,.8],{f:COL.teal,a:.28-i*.04,c:COL.teal});B.T([-4.4,y,0],fr[0],{sz:17,b:1});B.T([-1.4,y,0],fr[1],{sz:15,c:COL.gray})});
 B.A([-4.4,-.7,0],[-4.4,-1.3,0],{c:COL.red,w:2.4});B.T([-2.6,-1.1,0],'unwind multiplies',{sz:16,b:1,c:COL.red});
 B.T([1.6,2.2,0],'1 x 1 = 1',{sz:17,c:COL.gray});
 B.T([1.6,1.4,0],'2 x 1 = 2',{sz:17,c:COL.gray});
 B.T([1.6,.6,0],'3 x 2 = 6',{sz:17,c:COL.gray});
 B.T([1.6,-.2,0],'4 x 6 = 24',{sz:18,b:1,c:COL.red});
 B.T([0,-2.2,0],'base case first: n == 0 returns 1 - without it, infinite calls',{sz:17,b:1});
 B.T([0,-3.2,0],'iteration uses a loop and one variable; recursion uses stack frames',{sz:16,c:COL.teal});
 B.dyn((t,b)=>{const i=Math.floor(t*.7)%5,y=2.2-i*1.02;b.D([-4.4,y,0],.12,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'EUCLID GCD: (a,b) -> (b, a mod b)',{sz:20,c:COL.red});
 [['gcd(48,18)',COL.teal],['gcd(18,12)',COL.gold],['gcd(12,6)',COL.blue],['gcd(6,0)',COL.green]].forEach((g,i)=>{
  B.X([-4.8+i*2.5,1.9,0],[2.3,.9,.9],{f:g[1],a:.28,c:g[1]});B.T([-4.8+i*2.5,1.9,0],g[0],{sz:15,b:1});
  if(i<3)B.A([-3.6+i*2.5,1.9,0],[-3.75+i*2.5+1.3,1.9,0],{c:COL.ink,w:2})});
 B.T([2.7,1,0],'b = 0 -> answer a = 6',{sz:17,b:1,c:COL.green});
 B.T([0,-.5,0],'48 mod 18 = 12, 18 mod 12 = 6, 12 mod 6 = 0',{sz:17,b:1});
 B.T([0,-1.5,0],'every step the pair shrinks - convergence guaranteed',{sz:16,c:COL.gray});
 B.T([0,-2.6,0],'both recursive and loop forms earn full marks; trace either',{sz:16,c:COL.teal});
 B.T([0,-3.5,0],'gcd(48,18) = 6 = gcd(48,18) - verify by listing divisors',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const i=Math.floor(t)%4,x=-4.8+i*2.5;b.D([x,1.9,0],.12,{f:COL.gold})});
 B.s(2);lab(B,[0,3.4,0],'LE-8 SWAP BY REFERENCE',{sz:23,c:COL.red});
 B.X([-4.7,1.7,0],[1.8,1.2,1],{f:COL.teal,a:.3,c:COL.teal});B.T([-4.7,1.7,0],'a = 3',{sz:19,b:1});
 B.X([-4.7,-.1,0],[1.8,1.2,1],{f:COL.gold,a:.3,c:COL.gold});B.T([-4.7,-.1,0],'b = 7',{sz:19,b:1});
 B.A([-3.5,1.7,0],[-1.9,1.7,0],{c:COL.teal,w:2.4,d:[4,3]});B.A([-3.5,-.1,0],[-1.9,-.1,0],{c:COL.gold,w:2.4,d:[4,3]});
 B.T([-3.4,2.5,0],'addresses &a, &b travel',{sz:15,c:COL.gray});
 bx(B,[-.7,1.7,0],[2.4,1.1,1],'temp = *p',COL.paper,{sz:16});
 bx(B,[-.7,-.1,0],[2.4,1.1,1],'*p = *q',COL.paper,{sz:16});
 bx(B,[-.7,-1.9,0],[2.4,1.1,1],'*q = temp',COL.paper,{sz:16});
 B.A([.8,1.7,0],[2.6,1.7,0],{c:COL.teal,w:2.4});B.A([.8,-.1,0],[2.6,-.1,0],{c:COL.gold,w:2.4});
 B.X([4.1,1.7,0],[1.8,1.2,1],{f:COL.gold,a:.3,c:COL.gold});B.T([4.1,1.7,0],'a = 7',{sz:19,b:1});
 B.X([4.1,-.1,0],[1.8,1.2,1],{f:COL.teal,a:.3,c:COL.teal});B.T([4.1,-.1,0],'b = 3',{sz:19,b:1});
 B.T([0,-3,0],'call by value swaps the copies - the caller sees no change',{sz:17,b:1,c:COL.red});
 B.T([0,-3.6,0],'pass &a, &b; dereference with * inside; declare the temp first',{sz:16,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'LE-8 ARRAYS PASS BY ADDRESS',{sz:22,c:COL.red});
 const arr=['2','4','6','8'];
 arr.forEach((v,i)=>{B.X([-4.5+i*1.7,.9,0],[1.5,1,1],{f:COL.teal,a:.3,c:COL.teal});B.T([-4.5+i*1.7,.9,0],v,{sz:19,b:1});B.T([-4.5+i*1.7,-.2,0],'['+i+']',{sz:13,c:COL.gray})});
 B.A([-4.5,2.1,0],[-4.5,1.5,0],{c:COL.red,w:2.4});B.T([-3.3,2.4,0],'base address travels',{sz:15,c:COL.red,b:1});
 B.T([2.2,2.1,0],'inside the function:',{sz:16,c:COL.gray});
 B.T([2.2,1.3,0],'a[i] = a[i] * 2',{sz:17,b:1,c:COL.teal});
 const arr2=['4','8','12','16'];
 arr2.forEach((v,i)=>{B.X([-4.5+i*1.7,-1.5,0],[1.5,1,1],{f:COL.gold,a:.3,c:COL.gold});B.T([-4.5+i*1.7,-1.5,0],v,{sz:19,b:1})});
 B.T([2.2,-1.5,0],'caller sees every change',{sz:16,b:1,c:COL.gold});
 B.T([0,-3,0],'scalar int needs &x; an array argument is its address already',{sz:17,b:1});
 B.T([0,-3.6,0],'that is why sizeof(a) inside the function is pointer-sized',{sz:15,c:COL.gray});
}};
SCX_PPS_AI['pps:3']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'LE-9 payroll as a struct',d:'struct Employee { int id; char name[30]; float basic, hra; } - one type bundling mixed data. A nested struct Deduct { pf, tax } drops inside cleanly. e.basic + e.hra - e.d.pf - e.d.tax computes net pay in one line.',only:true},
{t:'LE-9 union: one storage, many views',d:'A union overlays all members on the same bytes, so its size is the largest member, not the sum. Writing one member clobbers the other. Structs keep every field; unions save memory when only one field is live at a time.',only:true},
{t:'LE-10 fopen modes and the r-w-a cycle',d:'"r" reads an existing file and fails if it is missing; "w" creates or truncates; "a" appends at the end. fprintf writes formatted text, fscanf reads it back with the same format string. Always fclose - it flushes the buffer.',only:true},
{t:'LE-10 keyword search over records',d:'Read records one by one with fscanf into a struct, compare the field with strcmp against the keyword, and print on a match. A flag variable records whether anything matched - print "not found" if the flag never rose.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'LE-9 EMPLOYEE STRUCT',{sz:23,c:COL.red});
 B.X([-4.3,1.6,0],[3.6,2.6,1.2],{f:COL.teal,a:.22,c:COL.teal});
 B.T([-4.3,2.55,0],'struct Employee',{sz:17,b:1,c:COL.teal});
 ['int id','char name[30]','float basic','float hra'].forEach((f2,i)=>B.T([-4.3,1.9-i*.55,0],f2,{sz:15}));
 B.X([.6,1.6,0],[3,1.9,1.2],{f:COL.gold,a:.22,c:COL.gold});
 B.T([.6,2.3,0],'struct Deduct',{sz:16,b:1,c:COL.gold});
 ['float pf','float tax'].forEach((f2,i)=>B.T([.6,1.75-i*.5,0],f2,{sz:14}));
  B.T([.6,.35,0],'nested inside Employee',{sz:14,c:COL.gray});
 B.X([4.2,1.6,0],[3.4,1.1,1],{f:COL.green,a:.25,c:COL.green});
 B.T([4.2,1.6,0],'net = basic + hra - pf - tax',{sz:14,b:1,c:COL.green});
 B.T([0,-1.3,0],'struct = one box per field, every field alive together',{sz:17,b:1});
 B.T([0,-2.2,0],'access: e.id, e.name, e.d.pf - dot chains through nesting',{sz:16,c:COL.gray});
 B.T([0,-3.2,0],'array of structs = the whole payroll table in one variable',{sz:16,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'LE-9 STRUCT VS UNION MEMORY',{sz:22,c:COL.red});
 B.X([-4.4,1.7,0],[2.2,.9,.7],{f:COL.teal,a:.3,c:COL.teal});B.T([-4.4,1.7,0],'int 4B',{sz:15});
 B.X([-4.4,.7,0],[3.4,.9,.7],{f:COL.teal,a:.3,c:COL.teal});B.T([-4.4,.7,0],'char[30] 30B',{sz:15});
 B.X([-4.4,-.3,0],[2.2,.9,.7],{f:COL.teal,a:.3,c:COL.teal});B.T([-4.4,-.3,0],'float 4B',{sz:15});
 B.T([-4.4,-1.3,0],'struct: 38+ bytes, all live',{sz:15,b:1,c:COL.teal});
 B.X([1.4,1.7,0],[3.4,.9,.7],{f:COL.gold,a:.35,c:COL.gold});B.T([1.4,1.7,0],'int OR char OR float',{sz:14,b:1});
 B.T([1.4,.9,0],'same 34 bytes, one view at a time',{sz:15,c:COL.gray});
 B.T([1.4,-.3,0],'writing int clobbers the char view',{sz:15,c:COL.red,b:1});
 B.T([1.4,-1.3,0],'union size = largest member',{sz:15,b:1,c:COL.gold});
 B.T([0,-2.6,0],'payroll needs every field -> struct; a tagged variant -> union',{sz:16,b:1});
 B.T([0,-3.5,0],'quote both sizes in the answer - that is the memory comparison',{sz:16,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'LE-10 FILE MODES r / w / a',{sz:23,c:COL.red});
 [['"r"','read only, fails if missing',COL.teal,-4.3],['"w"','create or truncate to empty',COL.red,0],['"a"','append at the end',COL.green,4.3]].forEach(m2=>{
  bx(B,[m2[2],1.8,0],[1.5,1.1,1],m2[0],m2[1],{sz:17});B.T([m2[2],.9,0],m2[1],{sz:14,c:COL.gray})});
 B.T([0,-.3,0],'fprintf(fp, "%d %s %f", ...) writes - fscanf reads with the SAME format',{sz:15,b:1});
 B.T([0,-1.3,0],'always fclose(fp): it flushes buffered bytes to disk',{sz:17,b:1,c:COL.red});
 B.T([0,-2.3,0],'check the open: if (fp == NULL) print error and stop',{sz:16,c:COL.teal});
 B.T([0,-3.3,0],'record cycle: open -> loop fprintf per student -> fclose',{sz:16,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.5)%1;b.D([u*9-4.5,.35,0],.1,{f:COL.gold})});
 B.s(3);lab(B,[0,3.4,0],'LE-10 SEARCH BY KEYWORD',{sz:23,c:COL.red});
 bx(B,[-4.7,2,0],[2.6,1.1,1],'fscanf one record',COL.teal,{sz:14});
 B.A([-3.3,2,0],[-2.5,2,0],{c:COL.ink,w:2.2});
 bx(B,[-1.2,2,0],[2.6,1.1,1],'strcmp(name, key)',COL.gold,{sz:13});
 B.A([.1,2,0],[.9,2,0],{c:COL.ink,w:2.2});
 bx(B,[2.5,2,0],[1.9,1.1,1],'== 0?',COL.blue,{sz:15});
 B.A([3.5,2,0],[4.3,2,0],{c:COL.green,w:2.2});B.T([5.3,2,0],'print match',{sz:16,b:1,c:COL.green});
 B.T([2.5,.9,0],'yes',{sz:14,c:COL.green,b:1});B.A([2.5,1.4,0],[2.5,.7,0],{c:COL.green,w:1.8});
 B.T([1.2,-.7,0],'no -> read the next record, until EOF',{sz:16,b:1});
 B.X([0,-2,0],[5.4,1,1],{f:COL.paper,a:.4,c:COL.ink,w:1.6});
 B.T([0,-2,0],'flag = 0; set flag = 1 on a match; flag still 0 -> "not found"',{sz:16,b:1,c:COL.red});
 B.T([0,-3.2,0],'strcmp returns 0 only on an exact match - case sensitive',{sz:16,c:COL.teal});
}};
SCX_PPS_AI['pps:4']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'LE-11 private data, public functions',d:'class BankAccount keeps balance private; deposit(), withdraw() and show() are public. Outside code cannot write balance directly - it must call deposit, where the validation lives. That wall is encapsulation, and the objects are account1, account2.',only:true},
{t:'LE-11 deposit and withdraw guards',d:'deposit(x): reject x <= 0, else balance += x. withdraw(x): reject if x > balance, else balance -= x. Both print a message on refusal. The guards live inside the class, so every object gets them for free - that is the exam point.',only:true},
{t:'LE-12 copy constructor: deep vs shallow',d:'A String class with a char pointer needs a copy constructor that allocates new memory and copies the bytes (deep). The compiler default copies the pointer only (shallow): two objects free the same block twice - crash. Destructor deletes its own block.',only:true},
{t:'LE-13 static members belong to the class',d:'A static int count is one shared variable, not one per object: the constructor does count++, the destructor count--. Access it as BankAccount::count even before any object exists. A friend function can then read private data directly.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'LE-11 THE CLASS WALL',{sz:23,c:COL.red});
 B.X([-3.9,1.3,0],[4.4,2.9,1.3],{f:COL.teal,a:.2,c:COL.teal});
 B.T([-3.9,2.9,0],'class BankAccount',{sz:17,b:1,c:COL.teal});
 B.T([-3.9,2,0],'private:',{sz:15,c:COL.red,b:1});B.T([-3.9,1.45,0],'balance',{sz:15,c:COL.red});
 B.L([[-1.7,1.45,0],[-1.7,2,0]],{c:COL.red,w:2});
 B.T([-3.9,.8,0],'public:',{sz:15,c:COL.green,b:1});B.T([-3.9,.3,0],'deposit withdraw show',{sz:14,c:COL.green});
 B.T([2.4,2.6,0],'outside code:',{sz:16,c:COL.gray});
 B.A([1,1.6,0],[2.2,1.6,0],{c:COL.ink,w:2.4});B.T([1.6,2.05,0],'deposit(500)',{sz:14,b:1});
 B.A([2.4,1.2,0],[1.2,.9,0],{c:COL.gold,w:2.4});B.T([2.4,.6,0],'balance = 999  BLOCKED',{sz:14,b:1,c:COL.red});
 B.T([0,-1.5,0],'data hidden, behaviour exposed - encapsulation in one picture',{sz:17,b:1});
 B.T([0,-2.5,0],'objects account1, account2 each carry their own balance',{sz:16,c:COL.gray});
 B.T([0,-3.4,0],'viva: who may touch balance? only member functions',{sz:16,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'LE-11 GUARDED MONEY FLOW',{sz:22,c:COL.red});
 bx(B,[-4.9,1.9,0],[2.4,1.1,1],'deposit(x)',COL.green,{sz:16});
 B.T([-4.9,.9,0],'x <= 0? refuse',{sz:14,c:COL.red,b:1});
 B.A([-3.5,1.9,0],[-2.4,1.9,0],{c:COL.green,w:2.2});
 bx(B,[-1,1.9,0],[2.6,1.1,1],'balance += x',COL.teal,{sz:16});
 B.A([.4,1.9,0],[1.5,1.9,0],{c:COL.ink,w:2.2});
 bx(B,[3.1,1.9,0],[2.8,1.1,1],'withdraw(x)',COL.gold,{sz:16});
 B.T([3.1,.9,0],'x > balance? refuse',{sz:14,c:COL.red,b:1});
 B.A([4.5,1.2,0],[4.5,.2,0],{c:COL.gold,w:2.2});
 bx(B,[3.1,-.6,0],[2.8,1,1],'balance -= x',COL.teal,{sz:16});
 B.T([0,-2,0],'both guards print a message and leave balance untouched on refusal',{sz:16,b:1});
 B.T([0,-2.9,0],'trace: open 1000, deposit 500 -> 1500, withdraw 2000 refused, withdraw 300 -> 1200',{sz:15,c:COL.teal,b:1});
 B.T([0,-3.6,0],'guards inside the class protect every object automatically',{sz:15,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'LE-12 DEEP VS SHALLOW COPY',{sz:22,c:COL.red});
 B.X([-4.6,1.9,0],[2.8,1.3,1],{f:COL.teal,a:.3,c:COL.teal});B.T([-4.6,1.9,0],'s1: ptr -> A',{sz:15,b:1});
 B.X([-4.6,.3,0],[2.8,1.3,1],{f:COL.teal,a:.3,c:COL.teal});B.T([-4.6,.3,0],'s2: ptr -> B',{sz:15,b:1,c:COL.teal});
 B.T([-4.6,-.9,0],'deep: both own data',{sz:14,b:1,c:COL.teal});
 B.A([-1.4,1.9,0],[-.2,1.9,0],{c:COL.ink,w:2.4});B.T([-.8,2.4,0],'default',{sz:14,c:COL.gray});
 B.X([1.6,1.9,0],[2.8,1.3,1],{f:COL.red,a:.3,c:COL.red});B.T([1.6,1.9,0],'s1: ptr -> A',{sz:15,b:1});
 B.X([1.6,.3,0],[2.8,1.3,1],{f:COL.red,a:.3,c:COL.red});B.T([1.6,.3,0],'s2: ptr -> A',{sz:15,b:1});
 B.L([[2.6,1.9,0],[4.4,1.9,0]],{c:COL.red,w:2.2});B.L([[2.6,.3,0],[4.4,1.9,0]],{c:COL.red,w:2.2,d:[4,3]});
 B.T([3.6,-.4,0],'A freed twice = crash',{sz:14,b:1,c:COL.red});
 B.T([0,-1.9,0],'copy constructor: String(const String &o) { data = new char[...]; strcpy... }',{sz:14,b:1,c:COL.teal});
 B.T([0,-2.9,0],'rule of three: custom destructor + copy constructor + assignment',{sz:15,c:COL.gray});
 B.T([0,-3.6,0],'say "deep copy allocates fresh memory" - the marking phrase',{sz:15,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'LE-13 ONE STATIC, ALL OBJECTS',{sz:22,c:COL.red});
 [['obj1',-4.7],['obj2',-2.3],['obj3',.1]].forEach(o=>{
  B.X([o[1],1.7,0],[2,.9,.9],{f:COL.teal,a:.3,c:COL.teal});B.T([o[1],1.7,0],o[0],{sz:16,b:1});
  B.A([o[1],1.2,0],[2.9,.4,0],{c:COL.ink,w:1.6,d:[4,3]})});
 B.X([4.3,.4,0],[3,1.1,1],{f:COL.gold,a:.3,c:COL.gold});B.T([4.3,.4,0],'static count = 3',{sz:16,b:1,c:COL.gold});
 B.T([0,-1.1,0],'constructor count++ , destructor count-- , shared by everyone',{sz:16,b:1});
 B.T([0,-2.1,0],'access without any object: BankAccount::count',{sz:16,c:COL.teal,b:1});
 B.T([0,-3.1,0],'friend function: not a member, yet reads privates directly',{sz:16,c:COL.gray});
 B.T([0,-3.7,0],'declare with friend keyword inside the class',{sz:15,c:COL.gray});
 B.dyn((t,b)=>{const i=Math.floor(t)%3;b.D([[-4.7,-2.3,.1][i],1.7,0],.12,{f:COL.gold})});
}};
SCX_PPS_AI['pps:5']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'LE-15 overloading: the signature decides',d:'Three functions named area with different parameter lists: area(int) for squares, area(int, int) for rectangles, area(double) for circles. The compiler picks by argument types and count - that is compile-time polymorphism. Return type alone cannot distinguish.',only:true},
{t:'LE-15 operator+ on complex numbers',d:'Define operator+ inside Complex: return Complex(re + o.re, im + o.im). Then c3 = c1 + c2 just works: (2+3i) + (1+4i) = (3+7i). Same pattern serves ==, -, << - the operator name is fixed, the meaning is yours.',only:true},
{t:'LE-16 try, throw, catch in order',d:'Wrap risky code in try; throw an int, a string or an exception object when division by zero appears; catch(...) with a matching type handles it and execution continues after the block. Uncaught throws terminate the program.',only:true},
{t:'LE-17 templates: one body, many types',d:'template <class T> T maxi(T a, T b) { return a > b ? a : b; } - the compiler stamps maxi<int> and maxi<double> on demand. A class template Pair<T> holds two T members. Write once, instantiate for every type.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'LE-15 WHO CALLS WHICH AREA?',{sz:22,c:COL.red});
 [['area(4)','int -> 16',COL.teal,-4.3],['area(3,5)','two ints -> 15',COL.gold,-1.4],['area(2.5)','double -> 19.63',COL.blue,1.6]].forEach(o=>{
  bx(B,[o[2],1.9,0],[2.4,1.2,1],o[0],o[2],{sz:15});B.T([o[2],.9,0],o[1],{sz:15,c:COL.gray})});
 B.T([4.4,1.9,0],'compiler picks',{sz:15,b:1,c:COL.red});B.T([4.4,1.2,0],'by signature',{sz:15,b:1,c:COL.red});
 B.T([0,-.9,0],'compile-time polymorphism: resolved before the program runs',{sz:17,b:1});
 B.T([0,-1.9,0],'same name, different parameter lists - count AND types',{sz:16,c:COL.gray});
 B.T([0,-3,0],'only a different return type is NOT enough to overload',{sz:16,c:COL.teal});
 B.dyn((t,b)=>{const i=Math.floor(t)%3,x=[-4.3,-1.4,1.6][i];b.D([x,1.9,0],.12,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'LE-15 c3 = c1 + c2',{sz:23,c:COL.red});
 B.X([-4.6,1.7,0],[2.2,1.1,1],{f:COL.teal,a:.3,c:COL.teal});B.T([-4.6,1.7,0],'c1: 2+3i',{sz:17,b:1});
 B.X([-4.6,.2,0],[2.2,1.1,1],{f:COL.gold,a:.3,c:COL.gold});B.T([-4.6,.2,0],'c2: 1+4i',{sz:17,b:1});
 B.A([-2.9,1.7,0],[-1.5,1.7,0],{c:COL.ink,w:2.4});B.T([-2.2,2.2,0],'operator+',{sz:15,b:1,c:COL.red});
 B.X([-1.5,1.7,0],[2.6,1.1,1],{f:COL.paper,a:.5,c:COL.ink});B.T([-1.5,1.7,0],'re+re, im+im',{sz:14});
 B.A([.2,1.7,0],[1.6,1.7,0],{c:COL.ink,w:2.4});
 B.X([3,1.7,0],[2.4,1.1,1],{f:COL.green,a:.3,c:COL.green});B.T([3,1.7,0],'c3: 3+7i',{sz:17,b:1,c:COL.green});
 B.T([0,-.9,0],'Complex operator+(const Complex &o) { return Complex(re+o.re, im+o.im); }',{sz:14,b:1,c:COL.teal});
 B.T([0,-2,0],'readability: c1.add(c2) becomes c1 + c2 - same work, clearer code',{sz:16,c:COL.gray});
 B.T([0,-3.2,0],'overload only when the maths meaning is natural',{sz:15,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'LE-16 TRY -> THROW -> CATCH',{sz:23,c:COL.red});
 bx(B,[-4.9,1.8,0],[2.6,1.2,1],'try { divide }',COL.teal,{sz:15});
 B.A([-3.4,1.8,0],[-2.6,1.8,0],{c:COL.red,w:2.4});B.T([-3,2.3,0],'b == 0',{sz:14,c:COL.red,b:1});
 bx(B,[-1.4,1.8,0],[2,1.2,1],'throw',COL.red,{sz:17});
 B.A([-.3,1.8,0],[.5,1.8,0],{c:COL.ink,w:2.4});
 bx(B,[1.9,1.8,0],[2.6,1.2,1],'catch(int e)',COL.gold,{sz:15});
 B.A([3.3,1.8,0],[4.1,1.8,0],{c:COL.green,w:2.2});
 bx(B,[5,1.8,0],[2.4,1.2,1],'program goes on',COL.green,{sz:14});
 B.T([1.9,.7,0],'handles it',{sz:14,c:COL.gold,b:1});
 B.T([0,-.9,0],'trace: a = 10, b = 0 -> throw 0 -> catch prints "divide by zero" -> next line runs',{sz:15,b:1,c:COL.teal});
 B.T([0,-2,0],'the throw jumps straight to the matching catch - no return path',{sz:16,c:COL.gray});
 B.T([0,-3.1,0],'catch(...) catches everything; order specific handlers first',{sz:15,c:COL.teal});
 B.T([0,-3.7,0],'uncaught throw calls terminate - the program dies',{sz:15,c:COL.red,b:1});
 B.dyn((t,b)=>{const u=(t%1);b.D([-2.6+u*4.5,1.8,0],.12,{f:COL.gold})});
 B.s(3);lab(B,[0,3.4,0],'LE-17 TEMPLATES STAMP TYPES',{sz:22,c:COL.red});
 B.X([-4.6,1.8,0],[3,1.4,1.2],{f:COL.teal,a:.25,c:COL.teal});
 B.T([-4.6,2.2,0],'template <class T>',{sz:15,b:1,c:COL.teal});B.T([-4.6,1.4,0],'T maxi(T a, T b)',{sz:15});
 B.A([-2.9,1.8,0],[-1.7,1.8,0],{c:COL.ink,w:2.4});
 bx(B,[-.4,2.3,0],[2.6,1,1],'maxi<int>(3, 7) -> 7',COL.gold,{sz:13});
 bx(B,[-.4,.9,0],[2.6,1,1],'maxi<double>(2.5, 1.8) -> 2.5',COL.blue,{sz:13});
 B.T([3.9,2.3,0],'one source,',{sz:15,c:COL.gray});B.T([3.9,1.7,0],'two instantiations',{sz:15,b:1,c:COL.red});
 B.T([0,-1,0],'class template: Pair<T> { T first, second; } - Pair<int>, Pair<float>',{sz:15,b:1,c:COL.teal});
 B.T([0,-2.1,0],'the compiler writes the typed versions; you never duplicate code',{sz:16,c:COL.gray});
 B.T([0,-3.2,0],'T must support the operations used - > for maxi, + for sums',{sz:15,c:COL.teal});
}};
SCX_PPS_AI['ai:0']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'AI in seven dated milestones',d:'Turing test proposed 1950; the name born at Dartmouth 1956; first winter 1974-80 when promises outran machines; expert systems boom 1980s; second winter 1987-93; Deep Blue beats Kasparov 1997; AlphaGo 2016 shows deep learning mastery. Date lists are the exam\u2019s memory game.',only:true},
{t:'Four foundations under the field',d:'Philosophy asks what can be thought; mathematics gives logic and probability; computer science builds the machines and algorithms; cognitive science and linguistics model the mind and language. Quote one contribution per foundation - philosophy to probability in four lines.',only:true},
{t:'AI across engineering branches',d:'Civil: structural health monitoring from sensor data. Mechanical: predictive maintenance of rotating machines. Electrical: smart-grid load forecasting. Computer: vision and NLP products. Chemical: process optimisation. One domain example per branch turns the overview into full marks.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'SEVEN MILESTONES',{sz:22,c:COL.red});
 const TL=[['1950','Turing test',COL.gray,-5.4],['1956','Dartmouth: name born',COL.teal,-3.6],['1974-80','first winter',COL.blue,-1.8],['1980s','expert systems boom',COL.gold,0],['1987-93','second winter',COL.blue,1.8],['1997','Deep Blue wins',COL.green,3.6],['2016','AlphaGo',COL.red,5.4]];
 TL.forEach((t2,i)=>{const y=2.1-i*.72;B.D([t2[3],y,0],.15,{f:t2[2]});B.T([t2[3]+.3,y,0],t2[0]+'  '+t2[1],{sz:13,a:'left'});
  if(i<6)B.L([[TL[i][3],y,0],[TL[i+1][3],y-.72,0]],{c:COL.gray,w:1.4,d:[4,3]})});
 B.T([-4.2,-3.4,0],'winters = funding collapse after overpromise',{sz:13,b:1,c:COL.blue});
 B.T([-4.2,-3.8,0],'revival: data + compute + algorithms',{sz:12,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'FOUR FOUNDATIONS',{sz:23,c:COL.red});
 [['philosophy','what can be thought?',COL.red,-4.5,1.9],['mathematics','logic + probability',COL.teal,-1.5,1.9],['computer science','machines + algorithms',COL.gold,1.5,1.9],['cognitive science','models of the mind',COL.blue,4.5,1.9]].forEach(f2=>{
  bx(B,[f2[2],f2[3],0],[2.7,1.3,1],f2[0],f2[2],{sz:11});B.T([f2[2],f2[3]-1,0],f2[1],{sz:11,c:COL.gray})});
 B.T([0,-.9,0],'one contribution per foundation = the full-mark list',{sz:13,b:1});
 B.T([0,-2.3,0],'philosophy: Aristotle to Turing.  math: Bayes, logic, optimisation',{sz:12,c:COL.gray});
 B.T([0,-3.4,0],'linguistics: syntax for NLP; psychology: memory and goals',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'AI IN EVERY BRANCH',{sz:23,c:COL.red});
 [['civil','sensor-based structural health',COL.teal,-4.5,2.1],['mechanical','predictive maintenance',COL.gold,-1.5,2.1],['electrical','smart-grid load forecast',COL.blue,1.5,2.1],['computer','vision + NLP products',COL.red,4.5,2.1],['chemical','process optimisation',COL.green,0,.4]].forEach(a2=>{
  bx(B,[a2[2],a2[3],0],[2.9,1.2,1],a2[0],a2[2],{sz:13});B.T([a2[2],a2[3]-1,0],a2[1],{sz:11,c:COL.gray})});
 B.T([0,-1.6,0],'one concrete example per branch - the answer format',{sz:13,b:1});
 B.T([0,-3,0],'pattern is identical: sensors -> model -> decision',{sz:12,c:COL.teal});
}};
SCX_PPS_AI['ai:1']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Formulate before you search',d:'Four parts: states (configurations), successor function (actions per state), goal test, path cost. Romania example: state = city, successor = drive to next city, goal = Bucharest, cost = distance. A bad formulation makes every search slow - say this before any algorithm.',only:true},
{t:'UCS, depth-limited, iterative deepening',d:'Uniform-cost expands cheapest g so far - optimal when costs vary. Depth-limited caps DFS depth to avoid infinite dives. Iterative deepening repeats depth-limited with limits 0, 1, 2...: BFS-like O(b^d) time but DFS-like O(bd) memory - complete and optimal for unit costs.',only:true},
{t:'Greedy best-first: h only',d:'Expand the node that LOOKS closest: f(n) = h(n). Romania: straight-line distance to Bucharest picks a shortcut that can fail - greedy is fast, complete on finite graphs with closed list, but not optimal. Its flaw motivates A*.',only:true},
{t:'Admissible and consistent h',d:'Admissible: h never overestimates - h(n) <= true remaining cost; guarantees A* optimality. Consistent: h(n) <= c(n, n2) + h(n2) for every edge; guarantees the first pop is final. h = 0 is always consistent (becomes UCS). Violate admissibility and A* may return a suboptimal path.',only:true},
{t:'CSP: variables, domains, backtracking',d:'Map colouring: variables = states, domains = {R,G,B}, constraints = neighbours differ. Backtracking assigns one variable, checks consistency, undoes on conflict. MRV heuristic (most constrained variable first) prunes early - CSP search without path costs.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'FOUR PARTS OF A PROBLEM',{sz:21,c:COL.red});
 [['states','cities on the map',COL.teal,-4.5,2.1],['successor','drive to next city',COL.gold,-1.5,2.1],['goal test','arrived Bucharest?',COL.blue,1.5,2.1],['path cost','kilometres driven',COL.red,4.5,2.1]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[2.7,1.3,1],p2[0],p2[2],{sz:12});B.T([p2[2],p2[3]-1,0],p2[1],{sz:11,c:COL.gray})});
 B.T([0,-.3,0],'state-space = graph of states joined by actions',{sz:13,b:1});
 B.T([0,-1.7,0],'bad formulation = slow search no matter the algorithm',{sz:12,c:COL.teal});
 B.T([0,-3,0],'name all four parts, then instantiate with the map',{sz:12,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'THREE BLENDED STRATEGIES',{sz:21,c:COL.red});
 [['UCS','cheapest g first; optimal',COL.teal,-4.5,2.1],['depth-limited','DFS with a cap',COL.gold,-1.5,2.1],['iterative deepening','limits 0,1,2... to depth d',COL.blue,1.5,2.1]].forEach(s2=>{
  bx(B,[s2[2],s2[3],0],[3,1.4,1],s2[0],s2[2],{sz:11});B.T([s2[2],s2[3]-1,0],s2[1],{sz:11,c:COL.gray})});
 B.T([4.6,2.5,0],'IDS scorecard:',{sz:12,b:1});
 B.T([4.6,1.8,0],'time O(b^d) like BFS',{sz:12});
 B.T([4.6,1.1,0],'memory O(bd) like DFS',{sz:12,b:1,c:COL.green});
 B.T([4.6,.4,0],'complete + optimal (unit costs)',{sz:12});
 B.T([0,-1.7,0],'repeating work costs little: nodes grow exponentially per level',{sz:12,c:COL.gray});
 B.T([0,-3,0],'UCS vs BFS: BFS optimal only when all costs equal',{sz:12,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'GREEDY: f(n) = h(n)',{sz:22,c:COL.red});
 for(let i=0;i<6;i++)B.D([Math.cos(i)*0+i*2.2-5.5,Math.sin(i*1.7)*1.3+1.2,0],.16,{f:COL.teal});
 B.L([[-5.5,1.2,0],[-3.3,2.3,0],[-1.1,1.7,0],[1.1,2.5,0],[3.3,1,0],[5.5,1.6,0]],{c:COL.gray,w:1.4,d:[4,3]});
 B.T([-5.5,3,0],'start',{sz:13,b:1});B.T([4.9,3,0],'Bucharest',{sz:13,b:1,c:COL.red});
 B.T([-2.4,2.9,0],'looks closest wins',{sz:12,c:COL.gold,b:1});
 B.T([0,-.6,0],'greedy: fast, complete on finite graphs with closed list',{sz:13,b:1});
 B.T([0,-1.9,0],'NOT optimal: the shortcut can end in a dead detour',{sz:12,c:COL.red,b:1});
 B.T([0,-3.2,0],'fix = add g: that is exactly A* (base scene)',{sz:12,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'ADMISSIBLE <= TRUE COST',{sz:20,c:COL.red});
 B.L([[-4.9,.9,0],[0,.9,0]],{c:COL.gray,w:1.6});B.D([-4.9,.9,0],.16,{f:COL.teal});B.D([0,.9,0],.16,{f:COL.red});
 B.T([-4.9,1.4,0],'n',{sz:13,b:1});B.T([.4,1.4,0],'goal',{sz:13,b:1,c:COL.red});
 B.L([[-4.9,.9,0],[-2.45,.9,0]],{c:COL.ink,w:2.2});B.T([-2.9,.4,0],'true cost = 10',{sz:12});
 B.L([[-4.9,1.8,0],[-2.45,1.8,0]],{c:COL.gold,w:2.2});B.T([-2.9,2.2,0],'h = 8: admissible',{sz:12,b:1,c:COL.green});
 B.L([[-4.9,2.6,0],[-2.45,2.6,0]],{c:COL.pink,w:2.2});B.T([-2.9,3.1,0],'h = 13: overestimate = illegal',{sz:11,c:COL.pink});
 B.T([2.9,2.5,0],'consistency adds edges:',{sz:12,b:1});
 B.T([2.9,1.8,0],'h(n) <= c(n,n2) + h(n2)',{sz:12});
 B.T([2.9,1.1,0],'h = 0 is consistent (= UCS)',{sz:12});
 B.T([2.9,.4,0],'SLD distances are admissible',{sz:12});
 B.T([0,-.9,0],'admissible -> optimal A*; consistent -> no re-expansion',{sz:13,b:1});
 B.T([0,-2.3,0],'quote the inequality, then the guarantee - two marks',{sz:12,c:COL.teal});
 B.s(4);lab(B,[0,3.4,0],'MAP COLOURING CSP',{sz:22,c:COL.red});
 [['A','R',COL.red,-3.9,2.2],['B','G',COL.teal,-1.3,2.2],['C','G',COL.teal,1.3,2.2],['D','R',COL.red,3.9,2.2]].forEach(s2=>{
  bx(B,[s2[2],s2[3],0],[1.6,1.2,1],s2[0]+'='+s2[1],s2[2],{sz:14})});
 B.L([[-3.1,2.2,0],[-2.1,2.2,0]],{c:COL.ink,w:2});B.L([[-.5,2.2,0],[.5,2.2,0]],{c:COL.ink,w:2});B.L([[2.1,2.2,0],[3.1,2.2,0]],{c:COL.ink,w:2});
 B.T([0,.7,0],'constraint: touching regions differ',{sz:13,b:1});
 B.T([0,-.5,0],'backtrack: assign A, B, C conflict -> undo C, try next colour',{sz:12,c:COL.teal});
 B.T([0,-1.7,0],'MRV: colour the most-connected variable first',{sz:12,c:COL.blue,b:1});
 B.T([0,-3,0],'CSP = states are assignments, no path cost needed',{sz:12,c:COL.gray});
}};
SCX_PPS_AI['ai:2']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Propositional logic: bits of truth',d:'Atoms P, Q; connectives NOT, AND, OR, IMPLIES, IFF. Semantics = truth table: P->Q is false only when P true, Q false. Knowledge base = list of sentences; entailment: KB satisfies P in every model. Two-valued world - fuzzy relaxes it later.',only:true},
{t:'Resolution: one rule, mechanical',d:'Convert to CNF, negate the goal, resolve repeatedly: (A OR B), (NOT B OR C) resolve on B to (A OR C). Empty clause = contradiction = KB implies the goal. The single sound inference rule behind PROLOG and theorem provers.',only:true},
{t:'First-order logic adds objects',d:'Constants (Socrates), predicates (Human(x)), variables with quantifiers: FOR ALL x Human(x) -> Mortal(x); THERE EXISTS x Prime(x). Universal AND existential quantifiers give logic its real power; propositional logic is FOL with all objects stripped out.',only:true},
{t:'Resolution in FOL: unify first',d:'Clauses with variables resolve after unification - a substitution makes two literals match: Human(f(x)) vs Human(Socrates) unify with x = Socrates. Standardise apart variables, unify, resolve; the empty clause still proves the goal by contradiction.',only:true},
{t:'Frames and production systems',d:'Frames: object slots with defaults and inheritance - Bird frame gives Tweety the fly property unless overridden. Production systems: IF condition THEN rule, matched against working memory by a cycle of match, conflict-resolve, act - the architecture of classic expert systems.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'P -> Q TRUTH TABLE',{sz:22,c:COL.red});
 B.T([-3.4,2.9,0],'P',{sz:16,b:1});B.T([-2.4,2.9,0],'Q',{sz:16,b:1});B.T([-1.4,2.9,0],'P->Q',{sz:15,b:1,c:COL.red});
 const TT=[['T','T','T',COL.green],['T','F','F',COL.red],['F','T','T',COL.green],['F','F','T',COL.green]];
 TT.forEach((r2,i)=>{const y=2.1-i*.85;r2.slice(0,3).forEach((v,c2)=>B.T([-3.4+c2*1,y,0],v,{sz:15,b:c2===2,c:c2===2?r2[3]:COL.ink}))});
 B.T([1.9,2.5,0],'the one false row decides everything',{sz:13,b:1,c:COL.red});
 B.T([1.9,1.7,0],'KB entails P: P true in ALL models of KB',{sz:12});
 B.T([1.9,.9,0],'2 atoms -> 4 models: enumeration works, barely',{sz:12,c:COL.gray});
 B.T([0,-1.7,0],'resolution avoids enumeration: one rule, scales further',{sz:12,c:COL.teal});
 B.T([0,-3,0],'write the table; circle the false row',{sz:12,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'RESOLUTION MECHANICS',{sz:22,c:COL.red});
 [['(A OR B)',COL.teal,-4.4,2.4],['(NOT B OR C)',COL.gold,-4.4,1.4],['(A OR C)',COL.blue,-4.4,.4]].forEach(c2=>{
  bx(B,[c2[2],c2[3],0],[3,1,1],c2[0],c2[2],{sz:13})});
 B.A([-3,2.1,0],[-2.2,1.7,0],{c:COL.red,w:2.2});B.A([-3,1.1,0],[-2.2,1.5,0],{c:COL.red,w:2.2});
 B.T([-3.4,.2,0],'resolve on B',{sz:12,c:COL.red,b:1});
 B.T([1.5,2.4,0],'recipe:',{sz:13,b:1});
 B.T([1.5,1.7,0],'1. KB -> CNF',{sz:12});
 B.T([1.5,1,0],'2. add NOT goal',{sz:12});
 B.T([1.5,.3,0],'3. resolve pairs',{sz:12});
 B.T([1.5,-.4,0],'4. empty clause = proof',{sz:12,b:1,c:COL.red});
 B.T([0,-1.9,0],'sound and complete for propositional logic',{sz:13,b:1});
 B.T([0,-3.2,0],'one false step in CNF breaks the whole proof',{sz:12,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'QUANTIFIERS DO THE WORK',{sz:20,c:COL.red});
 B.T([0,2.8,0],'FOR ALL x: Human(x) -> Mortal(x)',{sz:16,b:1,c:COL.teal});
 B.T([0,1.9,0],'THERE EXISTS x: Prime(x) AND Odd(x)',{sz:16,b:1,c:COL.gold});
 B.T([-4.7,.6,0],'constants: Socrates, 7',{sz:12,b:1});
 B.T([-4.7,-.1,0],'predicates: Human(x), Prime(x)',{sz:12});
 B.T([-4.7,-.8,0],'variables bound by quantifiers',{sz:12});
 B.T([2.4,.6,0],'mortal(socrates) follows:',{sz:12,b:1});
 B.T([2.4,-.1,0],'Human(socrates) + the universal rule',{sz:12});
 B.T([2.4,-.8,0],'-> Mortal(socrates)',{sz:12,b:1,c:COL.red});
 B.T([0,-2.4,0],'propositional logic = FOL without objects or quantifiers',{sz:12,c:COL.teal});
 B.T([0,-3.4,0],'translate English sentence -> FOL for the exam',{sz:12,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'UNIFICATION',{sz:23,c:COL.red});
 bx(B,[-4.6,1.9,0],[3.6,1.1,1],'Human(f(x))',COL.teal,{sz:14});
 bx(B,[-4.6,.5,0],[3.6,1.1,1],'Human(Socrates)',COL.gold,{sz:13});
 B.T([-4.6,-.6,0],'unifier: x = Socrates, f(x) = Socrates',{sz:12,b:1,c:COL.red});
 B.A([-1.2,1.4,0],[.4,1.4,0],{c:COL.ink,w:2.4});
 bx(B,[1.8,1.4,0],[2.8,1.1,1],'resolved pair',COL.green,{sz:13});
 B.T([1.5,.1,0],'most general unifier (MGU)',{sz:12,c:COL.gray});
 B.T([0,-1.5,0],'standardise variables apart first, then unify, then resolve',{sz:13,b:1});
 B.T([0,-2.9,0],'MGU = smallest substitution that makes literals identical',{sz:12,c:COL.teal});
 B.T([0,-3.6,0],'concept level only - the exam asks the idea',{sz:12,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'FRAMES AND RULES',{sz:22,c:COL.red});
 [['Bird frame','wings, can fly (default)',COL.teal,-4.5,2.1],['Tweety','inherits: flies',COL.gold,-1.5,2.1],['Penguin override','cannot fly wins',COL.red,1.5,2.1]].forEach(f2=>{
  bx(B,[f2[2],f2[3],0],[3,1.3,1],f2[0],f2[2],{sz:12});B.T([f2[2],f2[3]-1,0],f2[1],{sz:11,c:COL.gray})});
 B.T([4.5,2.5,0],'production cycle:',{sz:12,b:1,c:COL.blue});
 B.T([4.5,1.8,0],'match rules to memory',{sz:12});
 B.T([4.5,1.1,0],'conflict-resolve priority',{sz:12});
 B.T([4.5,.4,0],'act: fire one rule',{sz:12});
 B.T([0,-1.9,0],'frames organise OBJECTS; rules encode PROCEDURE',{sz:13,b:1});
 B.T([0,-3.2,0],'working memory + rules + cycle = classic expert system core',{sz:12,c:COL.teal});
}};
SCX_PPS_AI['ai:3']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Why uncertainty is unavoidable',d:'Laziness: listing every rule is impossible. Ignorance: medical theory is incomplete. So probabilities: P always in [0,1], sums to 1 over outcomes; prior P(A) before evidence, likelihood P(E|A), posterior P(A|E) after. Uncertainty quantified, not eliminated.',only:true},
{t:'Manual inference on a small net',d:'Net: Disease -> Symptom with P(D)=0.4, P(S|D)=0.9, P(S|not D)=0.2. Compute P(S) = 0.9x0.4 + 0.2x0.6 = 0.48; then P(D|S) = 0.36/0.48 = 0.75. Seeing the symptom lifts disease belief from 40 to 75 percent - the full Bayes flip in three lines.',only:true},
{t:'Certainty factors: rule-based belief',d:'MYCIN attached CFs in [-1,1] to rules; combine evidence CF = CF1 + CF2 - CF1 x CF2 (0.6 and 0.5 give 0.8). Cheap, local, no full probability bookkeeping - still powering medical expert systems of the era; superseded by Bayesian nets for rigor.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'PRIOR, LIKELIHOOD, POSTERIOR',{sz:19,c:COL.red});
 [['prior P(A)','belief before evidence',COL.teal,-4.5,2.1],['likelihood P(E|A)','evidence if true',COL.gold,-1.5,2.1],['posterior P(A|E)','belief after evidence',COL.blue,1.7,2.1]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[3,1.3,1],p2[0],p2[2],{sz:12});B.T([p2[2],p2[3]-1,0],p2[1],{sz:11,c:COL.gray})});
 B.T([0,-.6,0],'P in [0,1]; total over outcomes = 1',{sz:13,b:1});
 B.T([0,-1.9,0],'laziness: too many rules to list; ignorance: theory incomplete',{sz:12,c:COL.gray});
 B.T([0,-3.2,0],'Bayes (base scene) connects all three',{sz:12,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'D -> S NET, BY HAND',{sz:22,c:COL.red});
 bx(B,[-4.4,1.9,0],[2.4,1.2,1],'Disease 0.4',COL.red,{sz:13});
 bx(B,[-4.4,-.3,0],[2.4,1.2,1],'no disease 0.6',COL.teal,{sz:12});
 B.A([-3,1.7,0],[-1.7,1.2,0],{c:COL.ink,w:2.2});B.A([-3,.1,0],[-1.7,.6,0],{c:COL.ink,w:2.2});
 bx(B,[-.4,1,0],[2.6,1.2,1],'Symptom S',COL.gold,{sz:14});
 B.T([1.9,2.4,0],'P(S|D) = 0.9',{sz:12,b:1});
 B.T([1.9,1.7,0],'P(S|not D) = 0.2',{sz:12});
 B.T([1.9,1,0],'P(S) = .9x.4 + .2x.6 = 0.48',{sz:12,b:1});
 B.T([1.9,.3,0],'P(D|S) = .36/.48 = 0.75',{sz:13,b:1,c:COL.green});
 B.T([0,-1.5,0],'belief moves 0.4 -> 0.75 after seeing S',{sz:14,b:1,c:COL.green});
 B.T([0,-2.9,0],'total probability + Bayes - three written lines',{sz:12,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.6)%1;b.D([-4.4+u*3.8,1.2,0],.11,{f:COL.gold})});
 B.s(2);lab(B,[0,3.4,0],'CF COMBINING',{sz:23,c:COL.red});
 [['rule 1: CF 0.6',COL.teal,-4.4,1.9],['rule 2: CF 0.5',COL.gold,-1.3,1.9],['combined 0.8',COL.green,1.9,1.9]].forEach(c2=>{
  bx(B,[c2[1],c2[2],0],[2.6,1.2,1],c2[0],c2[1],{sz:13})});
 B.A([-3,1.9,0],[-2.6,1.9,0],{c:COL.ink,w:2});B.A([0,1.9,0],[.5,1.9,0],{c:COL.ink,w:2});
 B.T([0,.8,0],'CF = CF1 + CF2 - CF1 x CF2 = .6 + .5 - .3 = 0.8',{sz:14,b:1,c:COL.green});
 B.T([0,-.9,0],'MYCIN: CFs in [-1,+1], negative CFs vote against',{sz:12});
 B.T([0,-2.3,0],'cheap and local - no joint distribution needed',{sz:12,c:COL.teal});
 B.T([0,-3.5,0],'say when CF is acceptable: sparse data, rule-heavy domains',{sz:12,c:COL.gray});
}};
SCX_PPS_AI['ai:4']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'NLP: text through a pipeline',d:'Tokenise -> stem or lemmatise -> parse -> semantics -> application. Sentence "The cat sat" becomes tokens, roots, a parse tree, a meaning frame. Tasks: translation, summarisation, question answering, sentiment. Ambiguity is the constant enemy.',only:true},
{t:'Computer vision: pixels to objects',d:'Capture -> preprocess (denoise) -> extract features (edges, corners) -> classify or detect -> act. Face unlock is detection plus matching; defect inspection is classification. Lighting and viewpoint are the classic failure sources.',only:true},
{t:'Expert system anatomy',d:'Knowledge base (hundreds of rules), inference engine (forward or backward chaining), working memory (current facts), explanation facility (why did you ask?), knowledge acquisition module. MYCIN prescribed antibiotics from ~600 rules - architecture beats magic.',only:true},
{t:'Robotics: sense, plan, act',d:'Sensors (lidar, camera, encoders) -> localisation and mapping -> motion planning -> actuators. The loop runs continuously; uncertainty in every stage. Applications: warehouse fleets, surgical arms, inspection drones. Kinematics + AI planning + control meet here.',only:true},
{t:'Ethics, bias and the SDGs',d:'Bias enters through unrepresentative training data and design choices - audit by subgroup. Responsibility stays with humans for high-stakes calls. SDG links: quality education (4), industry innovation (9), climate action (13). Responsible AI = awareness plus checks, not slogans.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'NLP PIPELINE',{sz:23,c:COL.red});
 [['tokenise',COL.teal,-5],['stem',COL.gold,-3],['parse',COL.blue,-1],['meaning',COL.green,1],['apply',COL.red,3]].forEach(s2=>{
  bx(B,[s2[1],1.9,0],[1.8,1.2,1],s2[0],s2[1],{sz:13});if(s2[1]<3)B.A([s2[1]+1,1.9,0],[s2[1]+1.9,1.9,0],{c:COL.ink,w:2})});
 B.T([0,.8,0],'"The cats sat" -> [the][cat][sit] -> tree -> frame',{sz:13,b:1});
 B.T([0,-.6,0],'tasks: translation, summarisation, QA, sentiment',{sz:12,c:COL.teal});
 B.T([0,-2,0],'ambiguity: "bank" river or finance? context resolves',{sz:12,c:COL.red,b:1});
 B.T([0,-3.3,0],'draw the pipeline first, then name two tasks',{sz:12,c:COL.gray});
 B.dyn((t,b)=>{const i=Math.floor(t)%5;const x=[-5,-3,-1,1,3][i];b.D([x,1.9,0],.11,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'VISION PIPELINE',{sz:23,c:COL.red});
 [['capture',COL.teal,-5],['preprocess',COL.gold,-3],['features',COL.blue,-1],['classify',COL.green,1],['act',COL.red,3]].forEach(s2=>{
  bx(B,[s2[1],1.9,0],[1.8,1.2,1],s2[0],s2[1],{sz:12});if(s2[1]<3)B.A([s2[1]+1,1.9,0],[s2[1]+1.9,1.9,0],{c:COL.ink,w:2})});
 for(let i=0;i<12;i++)B.D([-1+rnd(i*3)*2,.4+rnd(i*7)*.5,0],.05,{f:COL.gray});
 B.T([0,-.8,0],'edges and corners = features; face unlock = detect + match',{sz:12,b:1});
 B.T([0,-2.1,0],'classic failures: lighting, viewpoint, occlusion',{sz:12,c:COL.red,b:1});
 B.T([0,-3.3,0],'factory QC example earns the application mark',{sz:12,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'EXPERT SYSTEM ANATOMY',{sz:20,c:COL.red});
 bx(B,[-4.8,1.9,0],[3,1.4,1.1],'knowledge base',COL.teal,{sz:13});
 B.T([-4.8,.9,0],'~600 rules in MYCIN',{sz:11,c:COL.gray});
 bx(B,[-1.2,1.9,0],[3,1.4,1.1],'inference engine',COL.gold,{sz:12});
 B.T([-1.2,.9,0],'chains forward or backward',{sz:11,c:COL.gray});
 bx(B,[2.4,1.9,0],[3,1.4,1.1],'working memory',COL.blue,{sz:12});
 B.T([2.4,.9,0],'current facts live here',{sz:11,c:COL.gray});
 bx(B,[-4.8,-.7,0],[3,1.2,1],'explanation: WHY?',COL.green,{sz:12});
 bx(B,[-1.2,-.7,0],[3,1.2,1],'acquisition module',COL.pink,{sz:11});
 bx(B,[2.4,-.7,0],[3,1.2,1],'user interface',COL.gray,{sz:12});
 B.T([0,-2.3,0],'architecture beats magic: name all six boxes',{sz:13,b:1});
 B.T([0,-3.5,0],'MYCIN: antibiotics; DENDRAL: chemistry',{sz:12,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'SENSE - PLAN - ACT',{sz:22,c:COL.red});
 bx(B,[-4.6,1.9,0],[2.6,1.3,1],'sensors',COL.teal,{sz:15});
 B.A([-3.2,1.9,0],[-2.4,1.9,0],{c:COL.ink,w:2.2});
 bx(B,[-1.2,1.9,0],[2.6,1.3,1],'plan',COL.gold,{sz:16});
 B.A([.2,1.9,0],[1,1.9,0],{c:COL.ink,w:2.2});
 bx(B,[2.3,1.9,0],[2.6,1.3,1],'actuators',COL.red,{sz:14});
 B.A([3.7,1.9,0],[4.5,1.9,0],{c:COL.ink,w:2.2});
 bx(B,[5.3,1.9,0],[2.2,1.3,1],'world',COL.green,{sz:15});
 B.A([5.6,1.2,0],[5,-.2,0],{c:COL.gray,w:1.8,d:[4,3]});B.A([-4.3,-.2,0],[-3.6,1.2,0],{c:COL.gray,w:1.8,d:[4,3]});
 B.T([0,-.4,0],'localisation + mapping inside plan; loop runs forever',{sz:12,b:1});
 B.T([0,-1.7,0],'uncertainty at every stage - robots are the AI stress test',{sz:12,c:COL.teal});
 B.T([0,-3,0],'warehouse fleets, surgical arms, inspection drones',{sz:12,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'RESPONSIBLE AI',{sz:23,c:COL.red});
 [['bias','audit by subgroup',COL.red,-4.5,2.1],['accountability','humans own high-stakes calls',COL.gold,-1.5,2.1],['transparency','explainable outputs',COL.blue,1.5,2.1],['impact','SDG 4, 9, 13',COL.green,4.5,2.1]].forEach(e2=>{
  bx(B,[e2[2],e2[3],0],[2.9,1.3,1],e2[0],e2[2],{sz:13});B.T([e2[2],e2[3]-1,0],e2[1],{sz:11,c:COL.gray})});
 B.T([0,-.6,0],'bias source: unrepresentative data + design choices',{sz:12,b:1,c:COL.red});
 B.T([0,-2,0],'SDG 4 education, 9 innovation, 13 climate - quote them',{sz:12,c:COL.teal});
 B.T([0,-3.3,0],'close with checks, not slogans',{sz:12,c:COL.gray});
}};
SCX_PPS_AI['iai:0']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Narrow AI versus General AI',d:'Narrow AI is built for one task and never transfers: a crack classifier cannot advise on crops, and it does not know it is a model. General AI would learn any intellectual task like a person. Every system deployed today is narrow; AGI remains a research goal.',only:true},
{t:'The two AI winters',d:'Twice, funding collapsed after promises outran results: the 1970s (perceptron critique, Lighthill report) and the late 1980s (expert-system market collapse). Each winter ended when data, compute and algorithms finally arrived together.',only:true},
{t:'The paradigm shift: rules move',d:'Traditional software reads Data + Rules gives Output - the human writes the rules. Machine learning reverses the middle: Data + Output gives Rules - the machine estimates them from examples. Prime checking is traditional; loan default prediction is machine learning.',only:true},
{t:'ML is a subfield of AI',d:'AI is the whole family of techniques; machine learning is one branch, and deep learning is one branch of machine learning. A rule-based expert system is AI without any learning. Write the nested circles in any definition answer.',only:true},
{t:'The AI triad: three legs',d:'Modern AI needed all three at once: oceans of data from online platforms, GPU and TPU compute for the arithmetic, and algorithms that could use both (AlexNet 2012, AlphaGo 2016). When a project underperforms, ask which leg is weak.',only:true},
{t:'Images become pixel grids',d:'A computer never sees a bridge - only numbers. A greyscale image is a table of brightness values 0 to 255; a colour image stores three values per pixel. One modest 224 by 224 colour photo is 150,528 numbers before any learning begins.',only:true},
{t:'Text becomes tokens; audio becomes samples',d:'A sentence is split into tokens and each token maps to an id in a fixed vocabulary - the model never sees letters. Audio is measured thousands of times a second: at 16 kHz, one minute of speech is nearly a million numbers.',only:true},
{t:'The AI lifecycle loop',d:'Frame the problem with a measurable target, collect and clean data, train, evaluate on a held-out test set, deploy, then monitor. The loop never stops: drift pulls performance down. Most failures happen in framing, data preparation and monitoring - not inside the model.',only:true},
{t:'Three misconceptions to refuse',d:'One: AI understands what it says - it only predicts likely text. Two: AI is one technology - it is a family of techniques chosen per problem. Three: more data is always better - unrepresentative or biased data teaches the wrong lessons.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.3,0],'NARROW vs GENERAL',{sz:24,c:COL.red});
 bx(B,[-3.2,1.3,0],[3.6,1.9,1.4],'NARROW (Weak) AI',COL.teal,{sz:22});
 B.T([-3.2,.1,0],'one task · no transfer',{sz:18,c:COL.gray});
 [['spam filter'],['face unlock'],['crop advisory']].forEach((s,i)=>B.T([-3.2,-.7-i*.42,0],'- '+s[0],{sz:18}));
 bx(B,[3.2,1.3,0],[3.6,1.9,1.4],'GENERAL (Strong) AI',COL.gold,{sz:21});
 B.T([3.2,.1,0],'any intellectual task',{sz:18,c:COL.gray});
 B.T([3.2,-.6,0],'+ common sense',{sz:18});B.T([3.2,-1.1,0],'still a research goal',{sz:18,c:COL.red});
 [['scope: one task','scope: any domain'],['learns: retrained','learns: adapts'],['transfer: none','transfer: yes']].forEach((r,i)=>{B.T([-3.2,-1.6-i*.5,0],r[0],{sz:17,a:'center'});B.T([3.2,-1.6-i*.5,0],r[1],{sz:17,a:'center'})});
 B.T([-3.2,-3.3,0],'deployed systems',{sz:17,c:COL.teal,b:1});B.T([3.2,-3.3,0],'aspiration',{sz:17,c:COL.gold,b:1});
 B.s(1);lab(B,[0,3.3,0],'HISTORY AND TWO WINTERS',{sz:24,c:COL.red});
 B.A([-5.8,0,0],[5.9,0,0],{c:COL.ink,w:2.4});
 B.P([[-4.6,-1.2,0],[-2.9,-1.2,0],[-2.9,1.2,0],[-4.6,1.2,0]],{f:COL.blue,a:.13});
 B.P([[1.6,-1.2,0],[3.3,-1.2,0],[3.3,1.2,0],[1.6,1.2,0]],{f:COL.blue,a:.13});
 B.T([-3.75,1.5,0],'winter 1',{sz:19,c:COL.blue,b:1});B.T([2.45,1.5,0],'winter 2',{sz:19,c:COL.blue,b:1});
 [[-5.3,.5,'1950','Turing test'],[-3.3,-.5,'1956','Dartmouth'],[-1.2,.5,'1997','Deep Blue'],[1.1,-.5,'2012','AlexNet'],[3.9,.5,'2016','AlphaGo'],[5.2,-.5,'2022','generative']].forEach(([x,y,yr,l],i)=>{B.D([x,0,0],.14,{f:i<2?COL.gray:COL.teal});B.T([x,y+.35,0],yr,{sz:18,b:1});B.T([x,y-.45,0],l,{sz:16,c:COL.gray})});
 B.T([-3.75,-2,0],'perceptron critique · Lighthill',{sz:17,c:COL.gray});B.T([2.45,-2,0],'expert-system market collapse',{sz:17,c:COL.gray});
 B.T([0,-3,0],'progress resumes when data + compute + algorithms arrive together',{sz:19});
 B.s(2);lab(B,[0,3.3,0],'WHERE THE RULES MOVE',{sz:24,c:COL.red});
 B.T([-4.4,2.4,0],'TRADITIONAL PROGRAMMING',{sz:19,b:1,c:COL.teal});
 bx(B,[-5.6,1.3,0],[1.6,.9,.8],'',COL.gray);B.T([-5.6,1.3,0],'Data',{sz:20});
 bx(B,[-3.6,1.3,0],[1.6,.9,.8],'',COL.gold);B.T([-3.6,1.3,0],'Rules',{sz:20});
 B.A([-2.6,1.3,0],[-1.4,1.3,0],{c:COL.ink,w:2.4});B.T([-2,1.8,0],'program',{sz:17,c:COL.gray});
 bx(B,[-.2,1.3,0],[1.8,.9,.8],'',COL.teal);B.T([-.2,1.3,0],'Output',{sz:20});
 B.T([-4.4,-.5,0],'MACHINE LEARNING',{sz:19,b:1,c:COL.red});
 bx(B,[-5.6,-1.6,0],[1.6,.9,.8],'',COL.gray);B.T([-5.6,-1.6,0],'Data',{sz:20});
 bx(B,[-3.6,-1.6,0],[1.6,.9,.8],'',COL.teal);B.T([-3.6,-1.6,0],'Output',{sz:20});
 B.A([-2.6,-1.6,0],[-1.4,-1.6,0],{c:COL.ink,w:2.4});B.T([-2,-1.1,0],'learn',{sz:17,c:COL.gray});
 bx(B,[-.2,-1.6,0],[1.8,.9,.8],'',COL.gold);B.T([-.2,-1.6,0],'Rules',{sz:20});
 B.P([[1.6,2.2,0],[4.6,-.4,0],[4.6,-2.6,0],[1.6,-2.6,0]],{f:COL.gold,a:.12});
 B.T([3.1,-.3,0],'prime check: rules written',{sz:17});B.T([3.1,-1,0],'loan default: rules learned',{sz:17});
 B.T([3.1,-1.9,0],'learned rule is a',{sz:17,c:COL.gray});B.T([3.1,-2.5,0],'statistical estimate',{sz:17,c:COL.red,b:1});
 B.dyn((t,b)=>{const u=(t*.6)%1;b.D([-5.6+u*5.4,1.3,0],.1,{f:COL.ink});b.D([-.2+((u+.5)%1)*1,1.3,0],.1,{f:COL.teal})});
 B.s(3);lab(B,[0,3.2,0],'AI ⊃ ML ⊃ DEEP LEARNING',{sz:24,c:COL.red});
 B.C([0,-.3,0],3,{n:'z',c:COL.teal,w:3});B.T([0,2.95,0],'ARTIFICIAL INTELLIGENCE',{sz:20,b:1,c:COL.teal});
 B.C([0,-.8,0],2,{n:'z',c:COL.gold,w:3});B.T([0,1.5,0],'MACHINE LEARNING',{sz:19,b:1,c:COL.gold});
 B.C([0,-1.2,0],1,{n:'z',c:COL.red,w:3});B.T([0,-1.2,0],'DEEP',{sz:18,b:1,c:COL.red});B.T([0,-1.8,0],'LEARNING',{sz:18,b:1,c:COL.red});
 B.T([-2.6,.2,0],'expert systems',{sz:17,c:COL.gray});B.T([2.6,.2,0],'search + logic',{sz:17,c:COL.gray});
 B.T([2.2,-.8,0],'k-means',{sz:17,c:COL.gray});B.T([-2.2,-.8,0],'decision trees',{sz:17,c:COL.gray});
 B.T([0,-3.5,0],'a rule-based expert system is AI without any learning',{sz:19});
 B.s(4);lab(B,[0,3.3,0],'THE AI TRIAD',{sz:24,c:COL.red});
 bx(B,[-4.3,1.8,0],[2.6,1.2,1],'BIG DATA',COL.blue,{sz:21});B.T([-4.3,.8,0],'clicks · posts · sensors',{sz:16,c:COL.gray});
 bx(B,[4.3,1.8,0],[2.6,1.2,1],'COMPUTE',COL.gold,{sz:21});B.T([4.3,.8,0],'GPU · TPU · data centres',{sz:16,c:COL.gray});
 bx(B,[0,-2.2,0],[2.6,1.2,1],'ALGORITHMS',COL.green,{sz:21});B.T([0,-3.1,0],'CNN · RNN · transformers',{sz:16,c:COL.gray});
 bx(B,[0,1.6,0],[2.4,1.4,1.2],'MODERN AI',COL.red,{sz:22});
 B.A([-3,1.8,0],[-1.3,1.7,0],{c:COL.ink,w:2.6});B.A([3,1.8,0],[1.3,1.7,0],{c:COL.ink,w:2.6});B.A([0,-1.5,0],[0,.8,0],{c:COL.ink,w:2.6});
 B.T([-4.3,2.8,0],'2000s platforms',{sz:16,c:COL.gray});B.T([4.3,2.8,0],'the geography of compute',{sz:16,c:COL.gray});
 B.T([-5.3,-1.2,0],'AlexNet 2012',{sz:18,b:1,c:COL.teal});B.T([-5.3,-1.8,0],'AlphaGo 2016',{sz:18,b:1,c:COL.teal});
 B.dyn((t,b)=>{for(let i=0;i<3;i++){const u=(t*.7+i/3)%1;b.D([-3+u*1.7,1.8-(i?0:0),0],.09,{f:COL.red});b.D([3-u*1.7,1.8,0],.09,{f:COL.red});b.D([0,-1.5+u*2.3,0],.09,{f:COL.red})}});
 B.s(5);lab(B,[0,3.3,0],'AN IMAGE IS A GRID OF NUMBERS',{sz:23,c:COL.red});
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){const v=rnd(i*7+j*3);B.X([-4.4+j*.62,1.4-i*.62,0],[.58,.58,.2],{f:COL.teal,a:.15+v*.4});B.T([-4.4+j*.62,1.4-i*.62,.2],''+Math.round(v*255),{sz:13,c:v>.55?COL.paper:COL.ink})}
 B.A([-1.6,.8,0],[-.2,.8,0],{c:COL.red,w:2.6});B.T([-.9,1.4,0],'one pixel = one number',{sz:17,c:COL.red});
 B.X([2.6,.8,0],[3.4,2.6,1],{f:COL.gold,a:.12});
 B.T([2.6,1.9,0],'224 × 224 × 3',{sz:21,b:1});B.T([2.6,1.2,0],'= 150,528 numbers',{sz:21,b:1,c:COL.red});
 B.T([2.6,.4,0],'before any learning',{sz:17,c:COL.gray});B.T([2.6,-.3,0],'0 black · 255 white',{sz:17,c:COL.gray});
 B.T([0,-1.9,0],'structure in the world becomes structure in the numbers',{sz:19});
 B.s(6);lab(B,[0,3.3,0],'TOKENS AND SAMPLES',{sz:24,c:COL.red});
 B.T([-3.6,2.3,0],'text → tokens',{sz:20,b:1,c:COL.teal});
 [['The',1],['bridge',47],['is',89],['safe',204]].forEach((w,i)=>{bx(B,[-5.3+i*1.2,1.3,0],[1.1,.8,.7],'',COL.teal);B.T([-5.3+i*1.2,1.3,0],w[0],{sz:17});B.T([-5.3+i*1.2,.6,0],'id '+w[1],{sz:15,c:COL.gray})});
 B.T([-3.6,-.2,0],'the model never sees letters',{sz:17,c:COL.gray});
 B.T([3.4,2.3,0],'audio → samples',{sz:20,b:1,c:COL.blue});
 sineW(B,.6,6.2,.9,1,.9,0,{c:COL.blue,w:2.6});
 for(let i=0;i<16;i++){const x=.6+i*.37;B.D([x,Math.sin(x*.9)*1,0],.08,{f:COL.red})}
 B.T([3.4,-.2,0],'16,000 samples per second',{sz:17,c:COL.gray});B.T([3.4,-.8,0],'1 minute ≈ 1 million numbers',{sz:17,c:COL.gray});
 B.T([0,-2.4,0],'digitize first, learn second',{sz:20,b:1});
 B.dyn((t,b)=>{const k=Math.floor(t*2)%16,x=.6+k*.37;b.D([x,Math.sin(x*.9),0],.14,{f:COL.gold})});
 B.s(7);lab(B,[0,3.3,0],'THE LIFECYCLE LOOP',{sz:24,c:COL.red});
 const LP=[[-4.2,1.8],[0,2.6],[4.2,1.8],[4.2,-1.4],[0,-2.4],[-4.2,-1.4]];
 ['FRAME','DATA','TRAIN','EVALUATE','DEPLOY','MONITOR'].forEach((l,i)=>{bx(B,[LP[i][0],LP[i][1],0],[2.2,.9,.8],l,i===1||i===0||i===5?COL.red:COL.teal,{sz:19})});
 for(let i=0;i<6;i++){const a=LP[i],c=LP[(i+1)%6];B.A([a[0]+(c[0]-a[0])*.42,a[1]+(c[1]-a[1])*.42,0],[c[0]-(c[0]-a[0])*.18,c[1]-(c[1]-a[1])*.18,0],{c:COL.ink,w:2})}
 B.T([-4.9,3,0],'measureable target',{sz:16,c:COL.gray});B.T([4.7,-2.5,0],'drift pulls accuracy down',{sz:16,c:COL.gray});
 B.T([-4.9,-2.5,0],'most failures:',{sz:17,c:COL.red,b:1});B.T([-4.9,-3.1,0],'frame · data · monitor',{sz:17,c:COL.red,b:1});
 B.dyn((t,b)=>{const i=Math.floor(t)%6,a=LP[i],c=LP[(i+1)%6],u=(t%1);b.D([a[0]+(c[0]-a[0])*u,a[1]+(c[1]-a[1])*u,0],.14,{f:COL.gold})});
 B.s(8);lab(B,[0,3.3,0],'THREE MISCONCEPTIONS',{sz:24,c:COL.red});
 [['“AI understands what it says”','it predicts likely text; it never checks the world'],['“AI is one single technology”','it is a family: rules, trees, nets, generative models'],['“More data is always better”','unrepresentative or biased data teaches wrong lessons']].forEach((m,i)=>{const y=1.9-i*1.9;bx(B,[-2.6,y,0],[4.6,1.2,1],'',COL.paper);B.T([-2.6,y+.2,0],m[0],{sz:19});B.L([[-4.6,y+.2,0],[-.6,y+.2,0]],{c:COL.red,w:2.4});B.T([2.9,y,0],'→ '+m[1],{sz:16,c:COL.gray,a:'left'})});
 B.T([0,-2.9,0],'the misconception question is a favourite 5-marker',{sz:19,c:COL.gray});
}};
SCX_PPS_AI['iai:1']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Three ways to learn',d:'Supervised: study with an answer key - data comes labelled. Unsupervised: sort a pile with no labels - find structure yourself. Reinforcement: learn a game from rewards and penalties. Name the paradigm first in any ML question.',only:true},
{t:'Supervised: labels drive the model',d:'Each training row carries features plus the correct label (spam / not spam). The model adjusts until its guesses match the labels. The quality of the labels decides the quality of the model - garbage labels, garbage model.',only:true},
{t:'Unsupervised: k-means finds groups',d:'Pick k centres, assign every point to its nearest centre, move each centre to the middle of its group, repeat until stable. No labels at any point - the structure was always in the data.',only:true},
{t:'Reinforcement: the reward loop',d:'An agent acts, the environment answers with a reward and a new state, and the agent updates its policy. Like training a dog with treats: no answer key, only consequences. Games and robotics live here.',only:true},
{t:'Classification versus regression',d:'Classification predicts a category - spam or not spam, disease or healthy; the output is discrete. Regression predicts a number on a scale - price, marks, temperature; the output is continuous. Draw both before you choose an algorithm.',only:true},
{t:'Decision tree: ask the best question first',d:'At each node pick the attribute split that best separates the classes, branch, and repeat until leaves are nearly pure. Trace one example down the highlighted path in the exam - the examiner wants the walk, not just the tree.',only:true},
{t:'Overfitting: memorise is not learn',d:'A wiggly curve that hits every training point memorises noise and fails on new data; a smooth curve learns the pattern. Detect it: training accuracy high, test accuracy low. Fix: more data, simpler model, or a proper train/test split.',only:true},
{t:'The cost of AI errors',d:'False positive: alarm raised, nothing there - retest and move on. False negative: disease missed - the costly one. Errors are asymmetric; in screening you tune the threshold to miss as few true cases as possible.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.3,0],'THE THREE PARADIGMS',{sz:24,c:COL.red});
 bx(B,[-4.1,1.6,0],[2.8,1.6,1],'SUPERVISED',COL.teal,{sz:20});B.T([-4.1,.5,0],'learns from labelled data',{sz:16,c:COL.gray});B.T([-4.1,-.1,0],'spam filter · marks prediction',{sz:16});
 bx(B,[0,1.6,0],[2.8,1.6,1],'UNSUPERVISED',COL.gold,{sz:20});B.T([0,.5,0],'finds structure, no labels',{sz:16,c:COL.gray});B.T([0,-.1,0],'k-means · customer groups',{sz:16});
 bx(B,[4.1,1.6,0],[2.8,1.6,1],'REINFORCEMENT',COL.blue,{sz:20});B.T([4.1,.5,0],'learns from reward',{sz:16,c:COL.gray});B.T([4.1,-.1,0],'games · robotics',{sz:16});
 for(let i=0;i<3;i++){B.T([-4.1,-1.1-i*.5,0],['answer key','label column','error = guess − truth'][i],{sz:16,c:COL.teal});B.T([0,-1.1-i*.5,0],['no answer key','clusters emerge','distance to centre'][i],{sz:16,c:COL.gold});B.T([4.1,-1.1-i*.5,0],['try → reward','update policy','long-term score'][i],{sz:16,c:COL.blue})}
 B.T([0,-3.1,0],'matching the paradigm to the problem is itself an exam question',{sz:17,c:COL.gray});
 B.s(1);lab(B,[-3.6,3.2,0],'SUPERVISED PIPELINE',{sz:23,c:COL.red});
 for(let r=0;r<4;r++){for(let c2=0;c2<4;c2++){B.X([-5.9+c2*.78,1.8-r*.62,0],[.72,.56,.4],{f:c2===3?COL.gold:COL.teal,a:.25})}}
 B.T([-5.5,2.5,0],'features…',{sz:15,c:COL.gray});B.T([-2.7,2.5,0],'label',{sz:15,c:COL.gold,b:1});
 B.T([-2.9,1.8,0],'spam',{sz:15});B.T([-2.9,1.18,0],'not spam',{sz:15});B.T([-2.9,.56,0],'spam',{sz:15});
 B.A([-2.4,.9,0],[-1.2,.9,0],{c:COL.ink,w:2.6});
 bx(B,[-.2,.9,0],[1.6,1.5,1],'MODEL',COL.red,{sz:21});
 B.A([.7,.9,0],[1.9,.9,0],{c:COL.ink,w:2.6});
 bx(B,[2.9,.9,0],[1.7,1.1,1],'prediction',COL.teal,{sz:18});
 B.T([2.9,-.2,0],'spam: 0.93',{sz:17,b:1,c:COL.red});
 B.T([-3.5,-1.4,0],'training = adjusting the model until guesses match labels',{sz:18});
 B.T([-3.5,-2.1,0],'labels are the answer key - their quality caps the model',{sz:18,c:COL.gray});
 B.T([-3.5,-2.8,0],'test on data the model has never seen',{sz:18,c:COL.teal,b:1});
 B.s(2);lab(B,[0,3.3,0],'K-MEANS BY HAND',{sz:24,c:COL.red});
 const CS=[[-4,1.2,0],[0,1.8,0],[4,-.6,0]];
 const PIS=[];for(let k=0;k<3;k++)for(let i=0;i<10;i++)PIS.push([CS[k][0]+(rnd(i*13+k*7)-.5)*3,CS[k][1]+(rnd(i*5+k*11)-.5)*2.6,0]);
 B.dyn((t,b)=>{const step=Math.floor(t/1.3)%3;PIS.forEach(p=>{let bi=0,bd=1e9;CS.forEach((c,i)=>{const d=(p[0]-c[0])**2+(p[1]-c[1])**2;if(d<bd){bd=d;bi=i}});b.D(p,.13,{f:[COL.red,COL.teal,COL.blue][bi]})});CS.forEach((c,i)=>{b.X(c,[.55,.55,.55],{f:[COL.red,COL.teal,COL.blue][i],a:.85})});
  b.T([0,-2.9,0],['1. pick k centres','2. assign nearest','3. move centres → repeat'][step],{sz:20,b:1})});
 B.T([0,2.9,0],'no labels anywhere - the groups were always in the data',{sz:18,c:COL.gray});
 B.s(3);lab(B,[0,3.2,0],'THE REWARD LOOP',{sz:24,c:COL.red});
 bx(B,[-3.6,.6,0],[2.6,1.5,1],'AGENT',COL.teal,{sz:23});
 bx(B,[3.6,.6,0],[2.6,1.5,1],'ENVIRONMENT',COL.gold,{sz:19});
 B.A([-2.1,1,0],[2.1,1,0],{c:COL.ink,w:2.8});B.T([0,1.5,0],'action',{sz:19,b:1});
 B.A([2.1,-.2,0],[-2.1,-.2,0],{c:COL.red,w:2.8});B.T([0,-.8,0],'reward + new state',{sz:19,b:1,c:COL.red});
 B.T([0,-2,0],'no answer key - only consequences',{sz:19,c:COL.gray});
 B.T([0,-2.8,0],'policy: what to do in each state, updated to raise the long-term reward',{sz:18});
 B.dyn((t,b)=>{const u=(t*.8)%1;b.D([-2.1+u*4.2,1,0],.12,{f:COL.teal});if(u>.5)b.D([2.1-(u-.5)*2*4.2,-.2,0],.12,{f:COL.red})});
 B.s(4);lab(B,[-3.4,3.3,0],'CLASSIFICATION',{sz:22,c:COL.teal});
 for(let i=0;i<14;i++)B.D([-5.7+rnd(i*7)*3.4,.2+rnd(i*13)*2,0],.14,{f:rnd(i*3)>.5?COL.teal:COL.blue});
 B.L([[-5.8,1.2,0],[-2.2,-.6,0]],{c:COL.red,w:2.6,d:[5,4]});
 B.T([-4,-2,0],'output: a class',{sz:18,b:1});B.T([-4,-2.7,0],'spam · disease · A/B/C',{sz:17,c:COL.gray});
 lab(B,[3.2,3.3,0],'REGRESSION',{sz:22,c:COL.gold});
 for(let i=0;i<14;i++)B.D([.7+rnd(i*17)*4.6,.1+rnd(i*11)*2.2,0],.13,{f:COL.gold});
 B.F(x=>[x,-.4+x*.38,0],-1,7.5,{c:COL.red,w:3});
 B.T([3.2,-2,0],'output: a number',{sz:18,b:1});B.T([3.2,-2.7,0],'price · marks · temperature',{sz:17,c:COL.gray});
 B.T([0,-3.6,0],'discrete vs continuous decides the algorithm and the loss',{sz:18});
 B.s(5);lab(B,[0,3.3,0],'A DECISION TREE FOR “PLAY TENNIS?”',{sz:22,c:COL.red});
 const nd2=(p,l,c)=>{bx(B,p,[2,.75,.6],l,c,{sz:19})};
 nd2([-4,1.6],'Outlook?',COL.gold);nd2([.8,2.6],'Sunny',COL.teal);nd2([.8,.7],'Rain',COL.teal);
 nd2([3.4,3.1],'Humidity?',COL.gold);nd2([3.4,.3],'Windy?',COL.gold);
 bx(B,[5.6,3.4,0],[1.5,.7,.5],'NO',COL.red,{sz:19});bx(B,[5.6,2.2,0],[1.5,.7,.5],'YES',COL.green,{sz:19});
 bx(B,[5.6,-.3,0],[1.5,.7,.5],'NO',COL.red,{sz:19});bx(B,[5.6,-1.5,0],[1.5,.7,.5],'YES',COL.green,{sz:19});
 B.A([-3,1.6,0],[-.5,2.5,0],{c:COL.ink,w:2});B.A([-3,1.6,0],[-.5,.8,0],{c:COL.ink,w:2});
 B.A([1.8,2.6,0],[2.2,3.1,0],{c:COL.ink,w:2});B.A([1.8,2.6,0],[3,2.4,0],{c:COL.ink,w:2,d:[4,3]});
 B.A([1.8,.7,0],[2.2,.4,0],{c:COL.ink,w:2});B.A([4.5,3.1,0],[4.8,3.4,0],{c:COL.ink,w:2});B.A([4.5,3.1,0],[4.8,2.3,0],{c:COL.ink,w:2});
 B.A([4.5,.3,0],[4.8,-.3,0],{c:COL.ink,w:2});B.A([4.5,.3,0],[4.8,-1.5,0],{c:COL.ink,w:2});
 B.P([[-4,1.6],[-2.2,2.15],[1.8,2.6],[2.2,3.1],[4.5,3.1],[4.8,3.4],[6.4,3.4]],{f:COL.red,a:.1});
 B.T([-4,-.2,0],'sunny · humidity high → NO',{sz:17,c:COL.red,b:1});
 B.T([-4,-.9,0],'split = the attribute that best separates the classes',{sz:18});
 B.s(6);lab(B,[0,3.3,0],'OVERFITTING',{sz:24,c:COL.red});
 for(let i=0;i<12;i++)B.D([-5.6+i*1.02,Math.sin(i*.9)*1+.4+rnd(i)*.3,0],.13,{f:COL.ink});
 B.F(x=>[x,Math.sin(x*.9)*1+.4+Math.sin(x*3.1)*.55,0],-5.8,5.8,{c:COL.red,w:2.8});
 B.F(x=>[x,Math.sin(x*.9)*1+.4,0],-5.8,5.8,{c:COL.teal,w:2.8});
 B.T([-3.6,-1.7,0],'red: memorises noise',{sz:18,b:1,c:COL.red});B.T([3.4,-1.7,0],'teal: learns the pattern',{sz:18,b:1,c:COL.teal});
 bx(B,[-4.3,-3,0],[3.6,.85,.8],'train 100% · test poor',COL.red,{sz:17});
 bx(B,[3.4,-3,0],[3.6,.85,.8],'train ok · test ok',COL.teal,{sz:17});
 B.T([0,2.6,0],'detect: train score ≫ test score',{sz:19,b:1});
 B.T([0,1.9,0],'fix: more data · simpler model · train/test split',{sz:19,c:COL.teal});
 B.dyn((t,b)=>{const x=-5.6+((t*.9)%11.4);b.D([x,Math.sin(x*.9)*1+.4,0],.18,{f:COL.gold})});
 B.s(7);lab(B,[0,3.2,0],'WHEN ERRORS COST LIVES',{sz:24,c:COL.red});
 const cells=[['TP','hit',COL.green,-2.1,1.2],['FP','false alarm',COL.gold,.2,1.2],['FN','MISSED',COL.red,-2.1,-1.2],['TN','all clear',COL.teal,.2,-1.2]];
 cells.forEach(c=>{bx(B,[c[3],c[4],0],[2.1,1.9,.9],c[0],c[2],{sz:24});B.T([c[3],c[4]-.7,0],c[1],{sz:16,c:COL.gray})});
 B.T([-1,2.7,0],'predicted sick →',{sz:16,c:COL.gray});B.T([-1,-2.7,0],'predicted healthy →',{sz:16,c:COL.gray});
 B.T([3.6,1.4,0],'retest · small cost',{sz:17,c:COL.gold,b:1});
 B.T([3.6,-1.3,0],'disease spreads · worst case',{sz:17,c:COL.red,b:1});
 B.T([0,-3.4,0],'screening: tune the threshold to miss as few true cases as possible',{sz:18});
}};
SCX_PPS_AI['iai:2']={cam:{yaw:-.45,pitch:.3},steps:[
{t:'Predictive versus generative',d:'Predictive AI reads existing data and outputs a label or a score. Generative AI produces something new - text, images, code - token by token. Same statistics underneath; the direction of the output is the difference.',only:true},
{t:'Next-word prediction',d:'An LLM reads your prompt and repeatedly picks the most likely next token from its whole vocabulary, then appends it and reads again. Fluency is just this loop run millions of times during training.',only:true},
{t:'The context window',d:'The model can only attend to a fixed span of tokens - the context window. Everything inside is visible; everything older fades out. Long chats lose early details, so restate the critical constraints.',only:true},
{t:'Hallucination: plausible ≠ true',d:'The model completes patterns; it never checks a sentence against the world. A wrong figure in a fluent sentence is still wrong. Verify every factual claim against a source before you use it.',only:true},
{t:'RTCF: build a professional prompt',d:'Role: who the model should be. Task: the exact deliverable. Context: what it cannot guess. Constraints: length, style, banned things. Format: the shape of the answer. Five lines turn a vague wish into a spec.',only:true},
{t:'Zero-, one- and few-shot',d:'Zero-shot: instruction only. One-shot: show one worked example. Few-shot: show several so the pattern is unambiguous. Cost grows with examples; use few-shot when format or edge cases matter.',only:true},
{t:'Safe academic use',d:'Use AI to explain, draft and rehearse - then verify every claim, cite the assistance honestly, and never paste personal or confidential data. Multimodal tools add images and voice, but the verification duty stays yours.',only:true}],
build(B){
 B.s(0);lab(B,[-3.5,3.3,0],'PREDICTIVE',{sz:23,c:COL.teal});
 bx(B,[-5.4,1.6,0],[2,.9,.8],'data',COL.gray,{sz:19});B.A([-4.3,1.6,0],[-3.1,1.6,0],{c:COL.ink,w:2.4});
 bx(B,[-2.2,1.6,0],[1.7,1.3,1],'model',COL.teal,{sz:19});B.A([-1.3,1.6,0],[-.1,1.6,0],{c:COL.ink,w:2.4});
 bx(B,[1,1.6,0],[2,.9,.8],'label · score',COL.teal,{sz:17});
 B.T([-3.5,.5,0],'spam? default? crack depth?',{sz:17,c:COL.gray});
 lab(B,[3.3,3.3,0],'GENERATIVE',{sz:23,c:COL.red});
 bx(B,[1.2,-1,0],[2,.9,.8],'prompt',COL.gray,{sz:19});B.A([2.3,-1,0],[3.3,-1,0],{c:COL.ink,w:2.4});
 bx(B,[4.4,-1,0],[1.7,1.3,1],'model',COL.red,{sz:19});B.A([5.3,-1,0],[6.3,-1,0],{c:COL.ink,w:2.4});
 B.T([7,-1,0],'new text · image',{sz:17,b:1,c:COL.red});B.T([7,-1.7,0],'· code',{sz:17,b:1,c:COL.red});
 B.T([3.3,-2.4,0],'token by token',{sz:17,c:COL.gray});
 B.T([0,-3.6,0],'same statistics - different direction of output',{sz:19});
 B.s(1);lab(B,[-3.8,3.3,0],'NEXT-WORD PREDICTION',{sz:22,c:COL.red});
 [['The',.02],['bridge',.05],['is',.14]].forEach((w,i)=>{bx(B,[-6.4+i*1.5,2,0],[1.4,.8,.7],'',COL.teal);B.T([-6.4+i*1.5,2,0],w[0],{sz:18})});
 B.T([-3.4,3,0],'read the prompt, score every candidate',{sz:17,c:COL.gray});
 [['safe',.71],['old',.18],['wet',.07]].forEach((w,i)=>{const h=1.4*w[1]/.71;bx(B,[-4.6+i*2.2,-.9-h/2,0],[1.6,h,.8],'',w[1]>.5?COL.red:COL.gold);B.T([-4.6+i*2.2,-.2,0],w[0],{sz:19,b:1});B.T([-4.6+i*2.2,-2.5,0],''+Math.round(w[1]*100)+'%',{sz:17,c:COL.gray})});
 B.A([1.4,-1.2,0],[2.8,-1.2,0],{c:COL.ink,w:2.6});B.T([2.1,-.6,0],'pick',{sz:18,b:1});
 bx(B,[4.1,-1.2,0],[2.6,1,.9],'The bridge is safe',COL.teal,{sz:16});
 B.A([5.6,-.5,0],[6.3,.3,0],{c:COL.ink,w:2.2});B.T([6.5,.8,0],'append, read again',{sz:17,c:COL.gray});
 B.T([0,-3.6,0],'repeat the loop and you get a paragraph',{sz:18,c:COL.gray});
 B.s(2);lab(B,[-3.4,3.3,0],'THE CONTEXT WINDOW',{sz:22,c:COL.red});
 for(let i=0;i<12;i++){const gone=i<3||i>9;B.X([-5.5+i*1,0,0],[.9,.7,.7],{f:gone?COL.gray:COL.teal,a:gone?.35:.5});B.T([-5.5+i*1,0,0],'t'+(i+1),{sz:15,c:gone?COL.gray:COL.paper})}
 B.P([[-3.5,1.4,0],[3.5,1.4,0],[3.5,-1.4,0],[-3.5,-1.4,0]],{f:COL.gold,a:.1,c:COL.gold,w:2.6});
 B.T([0,2.2,0],'the model attends only inside this frame',{sz:19,b:1,c:COL.gold});
 B.T([-5.9,-1.9,0],'old details: gone',{sz:17,c:COL.gray});B.T([5.3,-1.9,0],'not yet read',{sz:17,c:COL.gray});
 B.T([0,-3,0],'restate critical constraints when the chat runs long',{sz:19,c:COL.red,b:1});
 B.dyn((t,b)=>{const k=(Math.sin(t*.9)+1)/2*4;B.L([[-3.5+k,1.45,0],[3.5+k,1.45,0]],{c:COL.gold,w:1,d:[2,2]})});
 B.s(3);lab(B,[0,3.3,0],'HALLUCINATION',{sz:24,c:COL.red});
 bx(B,[-5.6,1.4,0],[2,.9,.8],'prompt',COL.gray,{sz:18});B.A([-4.5,1.4,0],[-3.5,1.4,0],{c:COL.ink,w:2.4});
 bx(B,[-2.5,1.4,0],[1.8,1.3,1],'LLM',COL.red,{sz:20});B.A([-1.5,1.4,0],[-.5,1.4,0],{c:COL.ink,w:2.4});
 bx(B,[1.9,1.4,0],[3.4,1.1,1],'“The 1974 bridge used 2.4 GPa steel”',COL.teal,{sz:14});
 B.A([3.8,1.4,0],[4.9,1.4,0],{c:COL.ink,w:2.4});B.T([4.3,2,0],'check',{sz:17,c:COL.gray});
 bx(B,[6,1.4,0],[1.5,.9,.8],'source',COL.gold,{sz:17});
 B.T([6,-.3,0],'✕ not there',{sz:20,b:1,c:COL.red});
 B.L([[4.9,1.4,0],[6.1,.2,0]],{c:COL.red,w:2.4});
 B.T([0,-1.6,0],'fluent + confident + wrong',{sz:20,b:1,c:COL.red});
 B.T([0,-2.4,0],'the model completes patterns; it never checks facts',{sz:18});
 B.T([0,-3.2,0],'mitigate: verify against a source · ask for citations · narrow the task',{sz:18,c:COL.teal});
 B.s(4);lab(B,[-3.2,3.3,0],'RTCF PROMPT FRAMEWORK',{sz:22,c:COL.red});
 [['R','Role','“You are a site civil engineer.”',COL.teal],['T','Task','“Explain the slump test.”',COL.gold],['C','Context','“For a first-year lab report.”',COL.blue],['C','Constraints','“≤ 120 words, no jargon.”',COL.green],['F','Format','“Four bullet points.”',COL.red]].forEach((r,i)=>{const y=2.2-i*1.15;bx(B,[-4.4,y,0],[1.1,1,1],r[0],r[3],{sz:26});B.T([-3.4,y+.2,0],r[1],{sz:18,b:1});B.T([-3.4,y-.4,0],r[2],{sz:15,c:COL.gray});if(i<4)B.A([-4.4,y-.55,0],[-4.4,y-.75,0],{c:COL.gray,w:1.6})});
 B.X([2.6,0,0],[3.6,4.2,1.2],{f:COL.teal,a:.1,c:COL.teal,w:2});
 B.T([2.6,1.7,0],'one assembled prompt',{sz:18,b:1,c:COL.teal});
 B.T([2.6,.9,0],'five lines, no vagueness',{sz:16});B.T([2.6,.4,0],'a spec instead of a wish',{sz:16,c:COL.gray});
 B.A([-1,0,0],[.7,0,0],{c:COL.ink,w:2.6});B.T([-.2,.6,0],'build',{sz:17,c:COL.gray});
 B.T([-.2,-3.6,0],'vague prompt in, vague answer out',{sz:18,c:COL.gray});
 B.s(5);lab(B,[0,3.3,0],'ZERO · ONE · FEW-SHOT',{sz:24,c:COL.red});
 [['ZERO','instruction only','tight formats fail'],[1,'ONE','one example anchors format'],['FEW','2-5 examples','edge cases covered']].forEach((c,i)=>{const x=-4.3+i*4.3;bx(B,[x,1.8,0],[3.4,1.8,1],typeof c[0]==='number'?'ONE':c[0],i===2?COL.red:i===1?COL.gold:COL.teal,{sz:21});B.T([x,.6,0],c[1],{sz:17});B.T([x,-.1,0],c[2],{sz:16,c:COL.gray});const n=i===0?0:i===1?1:3;B.T([x,-1.1,0],'examples: '+n,{sz:17,b:1})});
 B.T([0,-2.3,0],'more examples = clearer pattern = more tokens spent',{sz:18,c:COL.gray});
 B.T([0,-3.1,0],'few-shot when the format matters; zero-shot for common tasks',{sz:18});
 B.s(6);lab(B,[-3.8,3.3,0],'SAFE ACADEMIC USE',{sz:22,c:COL.red});
 B.P([[0,2.6],[2.4,1.8],[2.4,-.4],[0,-1.6],[-2.4,-.4],[-2.4,1.8]],{f:COL.teal,a:.16,c:COL.teal,w:3});
 B.T([0,1.2,0],'VERIFY',{sz:22,b:1,c:COL.teal});B.T([0,.5,0],'every claim',{sz:18});B.T([0,-.1,0],'against a source',{sz:18});
 [['cite AI use honestly',-2.6],['never paste personal data',-3.3],['draft ≠ submit',-4]].forEach((r,i)=>B.T([-6.4,-.6+i*.75,0],'· '+r[0],{sz:17,a:'left'}));
 [['text',4.9,2],['image',4.9,.6],['audio',4.9,-.8]].forEach((m,i)=>{bx(B,[m[1],m[2],0],[1.6,.8,.7],m[0],COL.gold,{sz:17})});
 B.T([4.9,1.4,0],'multimodal tools',{sz:16,c:COL.gray});B.T([4.9,-1.9,0],'the duty stays yours',{sz:17,c:COL.red,b:1});
 B.T([-3.8,-2.6,0],'use AI to explain, draft and rehearse',{sz:18,c:COL.gray});
}};
SCX_PPS_AI['iai:3']={cam:{yaw:-.5,pitch:.4},steps:[
{t:'IndiaAI Mission: the pillars',d:'The Mission builds shared foundations the way a state builds roads: compute capacity, platform datasets, skills, startup financing and safety governance. The strategy line is #AIForAll - technology aimed at inclusion, not at replacing people.',only:true},
{t:'Bhashini: language first',d:'The oldest barrier to services is language. Bhashini translates text and speech between English and the scheduled Indian languages, so a scheme, an app or a helpline reaches the citizen in her own dialect.',only:true},
{t:'AI rides on digital public infrastructure',d:'Aadhaar digitised identity, UPI payments, ONDC markets, DigiLocker documents. Because those rails exist, AI becomes a thin layer on top: advisory, screening, credit scoring - deployed at population scale, fast.',only:true},
{t:'The case-study template',d:'Five lines answer any case question: the sector, the problem, the data available, what exactly the AI does, and the biggest risk. Practise it until each line takes one sentence.',only:true},
{t:'Agriculture: the photo advisory',d:'A farmer photographs a diseased leaf; an image classifier names the disease; an advisory card replies with dose and safety notes in the local language. Risk: unclear photos or missing labelled images give wrong advice.',only:true},
{t:'Health and education',d:'Health: AI screening triages X-rays and retinal scans where specialists are scarce - a prioritisation tool, not a diagnosis. Education: adaptive quizzes build a personal practice path. Risk in both: bias inherited from the data.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.3,0],'INDIAAI MISSION',{sz:24,c:COL.red});
 bx(B,[0,-2.2,0],[9,1,1],'#AIForAll  ·  foundations for everyone',COL.red,{sz:19});
 ['COMPUTE','DATASETS','SKILLS','FINANCING','STARTUPS','SAFETY'].forEach((l,i)=>{const x=-4.2+i*1.7;B.X([x,-.6,0],[1.2,2.6,1],{f:COL.gold,a:.25,c:COL.gold});B.T([x,.7,0],l,{sz:16,b:1})});
 B.T([0,-3.3,0],'compute for researchers · datasets platform · skills · money · safe deployment',{sz:16,c:COL.gray});
 B.T([-5.5,2.6,0],'like roads: shared,',{sz:17,c:COL.gray});B.T([-5.5,2,0],'then everyone builds on it',{sz:17,c:COL.gray});
 B.s(1);lab(B,[0,3.3,0],'BHASHINI',{sz:24,c:COL.red});
 B.C([0,-.2,0],1.3,{n:'z',c:COL.red,w:3,f:COL.red,a:.2});B.T([0,-.2,0],'BHASHINI',{sz:20,b:1,c:COL.red});B.T([0,-.9,0],'text + voice',{sz:16,c:COL.gray});
 ringPts(9,2.7).forEach((p,i)=>{B.X(p,[1.1,.5,.5],{f:COL.teal,a:.3,c:COL.teal});B.T([p[0],p[1],p[2]],['Hindi','Bengali','Tamil','Telugu','Marathi','Punjabi','Gujarati','Kannada','Malayalam'][i],{sz:14});B.A([p[0]*.62,p[1]*.62,0],[0,-.2,0],{c:COL.gray,w:1.4})});
 B.T([5.1,1.9,0],'22 scheduled',{sz:17,b:1,c:COL.teal});B.T([5.1,1.3,0],'languages',{sz:17,b:1,c:COL.teal});
 B.T([-5.5,-2.2,0],'scheme portals · helplines · advisories',{sz:17,c:COL.gray});B.T([-5.5,-2.9,0],'reach the citizen in her dialect',{sz:17,c:COL.gray});
 B.s(2);lab(B,[0,3.3,0],'AI ON THE DPI STACK',{sz:24,c:COL.red});
 bx(B,[0,1.9,0],[7.6,1.1,1],'AI applications layer',COL.red,{sz:20});B.T([0,1.9,-1.2],'crop advisory · screening · credit',{sz:16,c:COL.paper});
 bx(B,[0,.7,0],[7.6,1,1],'ONDC · markets',COL.gold,{sz:18});
 bx(B,[0,-.4,0],[7.6,1,1],'UPI · payments',COL.teal,{sz:18});
 bx(B,[0,-1.5,0],[7.6,1,1],'Aadhaar · identity   DigiLocker · documents',COL.blue,{sz:16});
 B.A([0,-2.4,0],[0,-2.9,0],{c:COL.ink,w:2});B.T([0,-3.3,0],'digital public infrastructure: AI is a thin layer on rails that already exist',{sz:17});
 B.s(3);lab(B,[0,3.3,0],'THE CASE TEMPLATE',{sz:24,c:COL.red});
 ['SECTOR','PROBLEM','DATA','AI ROLE','RISK'].forEach((l,i)=>{const x=-5.2+i*2.6;bx(B,[x,.8,0],[2.3,1.1,1],l,[COL.teal,COL.gold,COL.blue,COL.red,COL.pink][i],{sz:18});if(i<4)B.A([x+1.25,.8,0],[x+1.35,.8,0],{c:COL.ink,w:2.4})});
 [['which domain?','farming · health · education'],['what hurts? who feels it?'],['what is recorded? photos · logs'],['classify · predict · generate'],['what if it is wrong?']].forEach((q,i)=>B.T([-5.2+i*2.6,-.5,0],q[0],{sz:15,c:COL.gray}));
 B.T([0,-1.7,0],'one sentence per line - that is a full case answer',{sz:19,b:1,c:COL.teal});
 B.T([0,-2.5,0],'practise until each line takes you ten seconds',{sz:17,c:COL.gray});
 B.dyn((t,b)=>{for(let i=0;i<4;i++){const u=(t*.7+i/4)%1;b.D([-4.1+((i+u)*2.6)%10.4,.8,0],.1,{f:COL.gold})}});
 B.s(4);lab(B,[-3.4,3.3,0],'AGRICULTURE CASE',{sz:22,c:COL.red});
 bx(B,[-5.5,1.4,0],[1.9,1.3,1],'farmer',COL.teal,{sz:19});
 bx(B,[-2.9,1.4,0],[2,.9,.8],'leaf photo',COL.gold,{sz:17});B.A([-4.5,1.4,0],[-4,1.4,0],{c:COL.ink,w:2.2});
 for(let i=0;i<8;i++)B.D([-3.4+rnd(i*7)*1.2,1.1+rnd(i*3)*.7,0],.07,{f:COL.green});
 B.A([-1.8,1.4,0],[-.8,1.4,0],{c:COL.ink,w:2.2});
 bx(B,[.5,1.4,0],[2.2,1.3,1],'classifier',COL.red,{sz:18});B.A([1.7,1.4,0],[2.6,1.4,0],{c:COL.ink,w:2.2});
 bx(B,[4.4,1.4,0],[3,1.1,.9],'“Leaf blight - spray X, dose Y”',COL.teal,{sz:14});
 B.T([4.4,.5,0],'in the local language',{sz:15,c:COL.gray});
 B.T([-3.5,-.9,0],'data: labelled photos of healthy vs diseased leaves',{sz:17});
 B.T([-3.5,-1.6,0],'AI role: image classification + advisory text',{sz:17});
 B.T([-3.5,-2.3,0],'risk: bad photo or missing labels → wrong advice',{sz:17,b:1,c:COL.red});
 B.T([-3.5,-3,0],'mitigation: confidence threshold → send to human expert',{sz:17,c:COL.teal});
 B.s(5);lab(B,[-3.6,3.3,0],'HEALTH',{sz:22,c:COL.red});
 bx(B,[-5.8,1.2,0],[2.1,1.5,1],'X-ray / scan',COL.blue,{sz:16});B.A([-4.6,1.2,0],[-3.9,1.2,0],{c:COL.ink,w:2.2});
 bx(B,[-2.8,1.2,0],[1.9,1.3,1],'screening',COL.red,{sz:17});B.A([-1.7,1.2,0],[-1,1.2,0],{c:COL.ink,w:2.2});
 bx(B,[.3,1.2,0],[2.3,1,.8],'triage queue',COL.gold,{sz:16});
 B.T([.3,.4,0],'prioritise, not diagnose',{sz:15,c:COL.gray,b:1});
 lab(B,[3.8,3.3,0],'EDUCATION',{sz:22,c:COL.gold});
 bx(B,[2.6,-1.4,0],[1.7,1.2,1],'student',COL.teal,{sz:16});B.A([3.6,-1.4,0],[4.2,-1.4,0],{c:COL.ink,w:2.2});
 bx(B,[5.2,-1.4,0],[2,1.2,1],'adaptive quiz',COL.gold,{sz:15});B.A([6.3,-.9,0],[6.8,-.2,0],{c:COL.ink,w:2.2});
 B.T([5.6,.3,0],'personal practice path',{sz:15,c:COL.gray});
 B.T([0,-2.6,0],'risk in both: bias inherited from past data · uneven data across regions',{sz:17,c:COL.red});
 B.T([0,-3.4,0],'AI assists scarce experts and teachers - it does not replace the decision',{sz:18});
}};
SCX_PPS_AI['iai:4']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Where bias enters and leaves',d:'Bias walks in through three doors: the data (who is in it), the labels (what past decisions recorded) and the design (what the objective rewards). It walks out through the same doors: representative data, fairness checks by group, human review of high-stakes calls.',only:true},
{t:'A bias case: hiring',d:'Past hires were mostly men, so the model learns “looks like a past hire” and rejects qualified women at the CV stage. Nobody coded the bias - the data carried it. The fix is reweighting the data plus human review, then auditing rejection rates by group.',only:true},
{t:'Deepfakes and voice cloning',d:'A few photos and a minute of voice are enough to train a clone. Uses: scams, fake statements, misinformation. Defences: watermarking, provenance metadata, and verification habits - trust the channel, not the face.',only:true},
{t:'DPDP Act 2023: the consent flow',d:'Personal data needs a notice, then free, informed, specific consent for a stated purpose. The purpose is bounded: using the data for anything else needs fresh consent. Withdrawing must be as easy as giving.',only:true},
{t:'DPDP Rules 2025: rights and penalties',d:'The Rules operationalise the Act. Data principals (you) get access, correction, erasure and nomination. Data fiduciaries must protect and minimise data. Breaches attract penalties up to ₹250 crore - compliance is now an engineering requirement.',only:true},
{t:'The responsible-AI checklist',d:'Before any system ships: purpose defined, consent taken, bias tested by group, human review for high-stakes decisions, outputs verified against sources. Five ticks; memorise them as a unit.',only:true},
{t:'Footprint, and hype vs evidence',d:'Training large models takes serious energy - racks of GPUs running for weeks - so efficiency is an engineering goal, not a slogan. And for every claim, ask for measured evidence: benchmarks, error rates, deployment audits.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.3,0],'BIAS: THREE DOORS IN, THREE DOORS OUT',{sz:22,c:COL.red});
 [['DATA','who is in it',COL.teal,-4.4,2.2],['LABELS','what was recorded',COL.gold,0,2.2],['DESIGN','what is rewarded',COL.blue,4.4,2.2]].forEach(b3=>{bx(B,[b3[3],b3[4],0],[2.7,1.2,1],b3[0],b3[2],{sz:19});B.T([b3[3],b3[4]-.8,0],b3[1],{sz:15,c:COL.gray})});
 bx(B,[0,-.6,0],[3.2,1.2,1.2],'BIASED MODEL',COL.red,{sz:20});
 [[-4.4,1.6],[0,1.6],[4.4,1.6]].forEach(p=>B.A([p[0],p[1],0],[p[0]*.35,-.1,0],{c:COL.ink,w:2.4}));
 [['diverse data',-4.4],['fairness metrics',0],['human review',4.4]].forEach((m,i)=>{B.T([m[1],-1.9,0],'mitigate: '+m[0],{sz:16,c:COL.teal,b:1});B.A([m[1],-1.6,0],[m[1]*.35,-1.2,0],{c:COL.teal,w:2,d:[4,3]})});
 B.T([0,-2.9,0],'audit outcomes by group, not just average accuracy',{sz:18,c:COL.gray});
 B.s(1);lab(B,[-3.6,3.3,0],'HIRING: BIAS WITHOUT A CODER',{sz:22,c:COL.red});
 for(let i=0;i<10;i++)B.D([-5.8+rnd(i*3)*2.4,2.2+rnd(i*7)*.8,0],.12,{f:COL.blue});
 for(let i=0;i<2;i++)B.D([-5.8+rnd(i*13)*2.4,1.7+rnd(i*5)*.6,0],.12,{f:COL.pink});
 B.T([-4.5,3,0],'past hires',{sz:16,c:COL.gray});B.T([-4.5,1.4,0],'mostly one group',{sz:15,c:COL.gray});
 B.A([-3.2,1.9,0],[-2.2,1.9,0],{c:COL.ink,w:2.4});
 bx(B,[-1.2,1.9,0],[2,1.3,1],'model learns',COL.red,{sz:16});B.T([-1.2,1,0],'“looks like a past hire”',{sz:14,c:COL.gray});
 B.A([0,1.9,0],[1,1.9,0],{c:COL.ink,w:2.4});
 bx(B,[2.2,1.9,0],[2.6,1.1,.9],'rejects qualified women',COL.red,{sz:14});
 B.T([2.2,1,0],'at the CV stage',{sz:14,c:COL.gray});
 [['reweight the data',-4.6],['audit rejection rates',0],['human review',4.2]].forEach((f,i)=>B.T([f[1],-.7,0],'fix: '+f[0],{sz:17,c:COL.teal,b:1}));
 B.T([0,-1.9,0],'no one wrote this rule - the data carried it in',{sz:19,b:1});
 B.T([0,-2.7,0],'that is why fairness checks are an engineering step',{sz:17,c:COL.gray});
 B.s(2);lab(B,[0,3.3,0],'DEEPFAKES',{sz:24,c:COL.red});
 bx(B,[-5.6,1.6,0],[2.2,1,.8],'photos + voice',COL.gray,{sz:16});B.A([-4.4,1.6,0],[-3.5,1.6,0],{c:COL.ink,w:2.2});
 bx(B,[-2.5,1.6,0],[1.9,1.3,1],'clone model',COL.red,{sz:16});B.A([-1.5,1.6,0],[-.6,1.6,0],{c:COL.ink,w:2.2});
 bx(B,[1.7,1.6,0],[2.4,1.1,.9],'fake video / call',COL.gold,{sz:15});
 ['scams',['fake statements'],'misinformation'].forEach((h,i)=>B.T([4.8+i*.1,.2-i*.7,0],'· '+(Array.isArray(h)?h[0]:h),{sz:16,c:COL.gray,a:'left'}));
 B.T([4.9,-2.1,0],'harms',{sz:16,c:COL.red,b:1});
 [['watermark outputs',-4.6],['provenance metadata',-1.6],['verify the channel',1.8]].forEach((d,i)=>B.T([d[1],-1.6,0],'defence: '+d[0],{sz:16,c:COL.teal,b:1}));
 B.T([0,-2.6,0],'trust the channel, not the face',{sz:19,b:1});
 B.dyn((t,b)=>{const u=(t%1);b.D([-5.6+u*7.3,1.6,0],.1,{f:COL.gold})});
 B.s(3);lab(B,[0,3.3,0],'DPDP 2023: CONSENT FLOW',{sz:23,c:COL.red});
 [['NOTICE','what and why',COL.teal],['CONSENT','free · informed · specific',COL.gold],['PURPOSE','use only for the stated aim',COL.blue],['WITHDRAW','as easy as giving',COL.green]].forEach((s2,i)=>{const x=-5.2+i*3.5;bx(B,[x,.8,0],[2.9,1.3,1],s2[0],s2[2],{sz:19});B.T([x,-.1,0],s2[1],{sz:14,c:COL.gray});if(i<3)B.A([x+1.55,.8,0],[x+1.95,.8,0],{c:COL.ink,w:2.6})});
 B.T([0,-1.6,0],'anything beyond the stated purpose needs fresh consent',{sz:18,b:1,c:COL.red});
 B.T([0,-2.4,0],'children: verifiable parental consent · grievance officer mandatory',{sz:17,c:COL.gray});
 B.T([0,-3.2,0],'personal data = any data that identifies a person',{sz:17,c:COL.gray});
 B.s(4);lab(B,[-3.8,3.3,0],'YOUR RIGHTS',{sz:22,c:COL.red});
 ['access your data','get it corrected','get it erased','nominate someone'].forEach((r,i)=>{B.X([-4.9,2-i*1.15,0],[3.4,.9,.8],{f:COL.teal,a:.28,c:COL.teal});B.T([-4.9,2-i*1.15,0],r,{sz:16});B.C([-6.4,2-i*1.15,0],.12,{n:'z',f:COL.green})});
 B.T([-3.2,-2.9,0],'you are the data principal',{sz:16,c:COL.gray});
 lab(B,[3.7,3.3,0],'THEIR DUTIES',{sz:22,c:COL.gold});
 bx(B,[3.7,1.7,0],[4.4,1.1,.9],'protect + minimise data',COL.gold,{sz:16});
 bx(B,[3.7,.3,0],[4.4,1.1,.9],'report breaches fast',COL.gold,{sz:16});
 bx(B,[3.7,-1.1,0],[4.4,1.1,.9],'penalty up to ₹250 crore',COL.red,{sz:16});
 B.T([3.7,-2.2,0],'Act 2023 · Rules 2025',{sz:16,b:1});
 B.T([3.7,-2.9,0],'compliance is engineering now',{sz:15,c:COL.gray});
 B.s(5);lab(B,[-4,3.3,0],'THE CHECKLIST',{sz:22,c:COL.red});
 ['purpose defined and measurable?','consent taken for this purpose?','bias tested by group?','human review for high-stakes calls?','outputs verified against sources?'].forEach((r,i)=>{const y=2.1-i*1.1;B.X([-5.9,y,0],[.5,.5,.5],{f:COL.teal,a:.5,c:COL.teal,w:2});B.L([[-6.1,y,0],[-5.85,y-.25,0],[-5.5,y+.3,0]],{c:COL.green,w:3});B.T([-5.3,y,0],r,{sz:17,a:'left'})});
 B.T([2.8,1.5,0],'five ticks, one unit -',{sz:17});B.T([2.8,.9,0],'memorise them in order',{sz:17,c:COL.gray});
 B.T([2.8,-.4,0],'then apply them to one',{sz:17});B.T([2.8,-1,0],'system in the exam answer',{sz:17,c:COL.gray});
 B.T([-2.8,-2.6,0],'a checklist answer scores: structure beats length',{sz:18,b:1,c:COL.teal});
 B.s(6);lab(B,[-4.2,3.3,0],'THE FOOTPRINT',{sz:22,c:COL.red});
 for(let r=0;r<3;r++)for(let c2=0;c2<3;c2++)bx(B,[-5.9+c2*1.1,1.8-r*.9,0],[.9,.6,.7],'',[COL.blue,.2]);
 B.T([-4.4,.2,0],'GPU racks for weeks',{sz:16,c:COL.gray});
 B.A([-4.4,-.4,0],[-4.4,-1.3,0],{c:COL.ink,w:2.2});
 bx(B,[-4.4,-1.9,0],[2.4,.9,.8],'energy bill',COL.red,{sz:16});
 B.dyn((t,b)=>{b.D([-4.4,-.9,0],.1+Math.abs(Math.sin(t*3))*.06,{f:COL.gold})});
 lab(B,[3.3,3.3,0],'HYPE vs EVIDENCE',{sz:21,c:COL.gold});
 B.A([-1.5,-1.4,0],[8.1,-1.4,0],{c:COL.ink,w:2});B.T([-1.7,-1.8,0],'hype',{sz:17,c:COL.red,b:1});B.T([8.3,-1.8,0],'evidence',{sz:17,c:COL.teal,b:1});
 B.dyn((t,b)=>{const u=(Math.sin(t*.7)+1)/2*.8+.1,a=PI*(0.15+.7*u);b.A([3.3,-1.4,0],[3.3+Math.cos(a)*1.5,-1.4+Math.sin(a)*1.5,0],{c:COL.gold,w:3});b.C([3.3,-1.4,0],1.5,{n:'z',c:COL.gray,w:1.6})});
 B.T([3.3,.6,0],'ask: measured results? error rates? deployment audit?',{sz:17,b:1});
 B.T([3.3,-.4,0],'efficiency is an engineering goal',{sz:16,c:COL.gray});
}};
