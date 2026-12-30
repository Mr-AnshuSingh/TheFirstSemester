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

export const SCX_CFET_EIC_UHV: Record<string, SceneDefinition> = {};
SCX_CFET_EIC_UHV['cfet:0']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Computers by size and power',d:'Supercomputer (weather, research, petaFLOPS), mainframe (banks, thousands of users), minicomputer (mid-size firms, now history), microcomputer (desktops, laptops, phones - the personal class). Classification questions want size, cost, users and purpose per class, not just names.',only:true},
{t:'Five functional units, one flow',d:'Input unit takes data in; memory stores programs and data; ALU does arithmetic and logic; control unit sequences everything; output unit presents results. Data flows input -> memory -> ALU -> memory -> output while the CU conducts - draw this block diagram for the 5-marker.',only:true},
{t:'Fetch, decode, execute, repeat',d:'The CPU cycle: fetch the instruction at the address in the PC from memory into the IR; decode what it means in the control unit; execute it in the ALU; PC advances to the next instruction. Billions of cycles per second - GHz is just this loop faster.',only:true},
{t:'Registers: the CPU workbench',d:'PC holds the next instruction address; IR holds the current instruction; MAR the memory address being read; MDR the data in transit; ACC accumulates ALU results. More and wider registers mean fewer slow memory trips - the speed argument in one sentence.',only:true},
{t:'Motherboard: the city map',d:'The PCB carries the CPU socket, chipset (northbridge-southbridge legacy, now SoC-style), RAM slots, expansion slots (PCIe), storage connectors (SATA, M.2), BIOS/UEFI chip, power connectors and ports. Every component talks over its buses.',only:true},
{t:'Three language generations',d:'Machine language: raw 0s and 1s, directly executed, hardware-specific. Assembly: mnemonics like ADD, one-to-one with machine code, needs an assembler. High-level: Python, C - portable, human-readable, translated by compiler or interpreter.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'FOUR SIZE CLASSES',{sz:22,c:COL.red});
 [['super','weather, research',COL.red,-4.5],['mainframe','banks, 1000s of users',COL.gold,-1.5],['mini','legacy mid-size',COL.teal,1.5],['micro','desktop, laptop, phone',COL.blue,4.5]].forEach(k=>{
  bx(B,[k[2],1.9,0],[2.6,1.3,1],k[0].toUpperCase(),k[2],{sz:15});B.T([k[2],.9,0],k[1],{sz:12,c:COL.gray})});
 [['size',1.9],['cost',1.3],['users',.7],['purpose',.1]].forEach((r2,i)=>B.T([-5.9,1.9-i*.6,0],r2[0]+' row:',{sz:13,b:1}));
  B.T([0,-1.5,0],'compare on four axes: size, cost, simultaneous users, purpose',{sz:15,b:1});
 B.T([0,-2.7,0],'today: clusters of micros act as supercomputers',{sz:14,c:COL.teal});
 B.T([0,-3.6,0],'name one real machine per class in the answer',{sz:13,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'FUNCTIONAL UNITS',{sz:23,c:COL.red});
 bx(B,[-5,2.1,0],[2.2,1.1,1],'input unit',COL.teal,{sz:15});
 bx(B,[-5,-.5,0],[2.2,1.1,1],'output unit',COL.blue,{sz:15});
 bx(B,[-1.5,1.1,0],[2.4,2.9,1.3],'memory',COL.gold,{sz:18});
 bx(B,[1.6,1.7,0],[2,1.3,1],'ALU',COL.red,{sz:17});
 bx(B,[1.6,-.1,0],[2.2,1.3,1],'control unit',COL.green,{sz:12});
 B.A([-3.8,2.1,0],[-2.7,1.8,0],{c:COL.ink,w:2});
 B.A([-.2,1.5,0],[.5,1.7,0],{c:COL.ink,w:2.2});B.A([.5,.7,0],[-.3,.3,0],{c:COL.ink,w:2.2});
 B.A([2.7,1.1,0],[2.7,.5,0],{c:COL.ink,w:2});
 B.A([-1.6,-.5,0],[-3.8,-.5,0],{c:COL.ink,w:2});
  B.T([4.3,1.7,0],'CU conducts,',{sz:13,b:1,c:COL.green});
  B.T([4.3,1.1,0],'ALU computes,',  {sz:13,b:1,c:COL.red});
  B.T([4.3,.5,0],'memory holds both',{sz:13,b:1,c:COL.gold});
  B.T([4.3,-.1,0],'program AND data',{sz:12,c:COL.gray});
  B.T([0,-2.3,0],'data: input -> memory -> ALU -> memory -> output',{sz:15,b:1});
 B.T([0,-3.4,0],'this block diagram is itself an exam question',{sz:13,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'FETCH - DECODE - EXECUTE',{sz:21,c:COL.red});
 bx(B,[-4.8,1.8,0],[2.4,1.3,1],'fetch',COL.teal,{sz:20});
 bx(B,[-1.5,1.8,0],[2.4,1.3,1],'decode',COL.gold,{sz:20});
 bx(B,[1.8,1.8,0],[2.6,1.3,1],'execute',COL.red,{sz:18});
 B.A([-3.5,1.8,0],[-2.9,1.8,0],{c:COL.ink,w:2.4});B.A([-.2,1.8,0],[.3,1.8,0],{c:COL.ink,w:2.4});
 B.A([3.2,1.8,0],[5.4,1.8,0],{c:COL.ink,w:2.4}); B.T([5.7,2.1,0],'next',{sz:14,b:1});
  B.T([-4.8,.7,0],'PC -> address; memory -> IR',{sz:12,c:COL.gray});
  B.T([-1.5,.7,0],'CU generates control signals',{sz:12,c:COL.gray});
  B.T([1.8,.7,0],'ALU or data move runs',{sz:12,c:COL.gray});
  B.T([0,-1,0],'PC advances every cycle - the loop never stops',{sz:15,b:1});
  B.T([0,-2.2,0],'3 GHz CPU: about 3 billion of these loops per second',{sz:14,c:COL.teal});
 B.T([0,-3.4,0],'interrupts pause the loop for urgent events',{sz:13,c:COL.gray});
 B.dyn((t,b)=>{const i=Math.floor(t)%3,x=[-4.8,-1.5,1.8][i];b.D([x,1.8,0],.12,{f:COL.gold})});
 B.s(3);lab(B,[0,3.4,0],'REGISTERS ON THE WORKBENCH',{sz:20,c:COL.red});
 [['PC','next instruction address',COL.teal,-4.7,2],['IR','current instruction bits',COL.gold,-1.6,2],['MAR','memory address to touch',COL.blue,1.5,2],['MDR','data in transit',COL.green,4.4,2]].forEach(r2=>{
  bx(B,[r2[3],r2[4],0],[2.4,1.1,1],r2[0],r2[2],{sz:18});B.T([r2[3],1.2,0],r2[1],{sz:11,c:COL.gray})});
  B.T([0,.3,0],'ACC: the ALU accumulator - results park here',{sz:14,b:1,c:COL.red});
  B.T([0,-1,0],'registers are tiny, fastest memory inside the CPU',{sz:14,b:1});
  B.T([0,-2.2,0],'trace one ADD: PC->MAR, instruction->MDR->IR, ALU->ACC',{sz:13,c:COL.teal});
  B.T([0,-3.4,0],'more registers = fewer slow memory trips',{sz:13,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'MOTHERBOARD TOUR',{sz:23,c:COL.red});
 bx(B,[-4.7,1.9,0],[2.2,1.2,1],'CPU socket',COL.red,{sz:14});
 bx(B,[-4.7,.4,0],[2.2,1,1],'chipset',COL.gold,{sz:14});
 bx(B,[-1.9,1.9,0],[2.2,1,1],'RAM slots',COL.teal,{sz:14});
 bx(B,[-1.9,.4,0],[2.2,1,1],'BIOS/UEFI',COL.blue,{sz:13});
 bx(B,[.7,1.9,0],[2.4,1,1],'PCIe slots',COL.green,{sz:14});
 bx(B,[.7,.4,0],[2.2,1,1],'SATA / M.2',COL.pink,{sz:13});
 bx(B,[3.7,1.4,0],[2.4,1.2,1],'ports + power',COL.gray,{sz:12});
  B.T([0,-1.3,0],'buses (data, address, control) connect them all',{sz:15,b:1});
  B.T([0,-2.5,0],'form factor: ATX, micro-ATX decide case and expansion',{sz:13,c:COL.gray});
  B.T([0,-3.5,0],'BIOS/UEFI wakes the machine: POST then boot device',{sz:13,c:COL.teal});
 B.s(5);lab(B,[0,3.4,0],'LANGUAGE GENERATIONS',{sz:22,c:COL.red});
 [['machine','10110001 - raw bits',COL.red,-4.4],['assembly','ADD A, B - mnemonics',COL.gold,-1.4],['high-level','x = a + b - portable',COL.teal,1.6]].forEach(l2=>{
  bx(B,[l2[2],1.9,0],[2.6,1.3,1],l2[0],l2[2],{sz:14});B.T([l2[2],.9,0],l2[1],{sz:12,c:COL.gray})});
  B.T([4.6,2.3,0],'translator each needs:',{sz:12,b:1});
  B.T([4.6,1.5,0],'none / assembler /',{sz:12});
  B.T([4.6,.9,0],'compiler or interpreter',{sz:12,b:1});
  B.T([0,-1,0],'machine code is the only language the CPU executes directly',{sz:14,b:1});
  B.T([0,-2.2,0],'assembly: one line per instruction, hardware-specific, fast control',{sz:13,c:COL.gray});
  B.T([0,-3.4,0],'trade-off triangle: speed, control, portability',{sz:13,c:COL.teal});
}};
SCX_CFET_EIC_UHV['cfet:1']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Binary back to decimal (and bits of it)',d:'Place values 8 4 2 1: 1011 = 11. Fractions work the same to the right: 0.101 = 1/2 + 1/8 = 0.625. Binary to decimal is the reverse of the halving method - multiply each bit by its place value and add. Show the powers above the bits.',only:true},
{t:'Group bits: 3 for octal, 4 for hex',d:'From the binary point, group outward: 3 bits per octal digit, 4 per hex digit. 110101 -> 110 101 -> 65 octal; 10101100 -> 1010 1100 -> AC hex. Padding with zeros on the ends is legal - the groups just complete.',only:true},
{t:'Binary addition: carry past 1',d:'Rules: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (write 0 carry 1), 1+1+1=11 (write 1 carry 1). Worked: 1011 + 0110 = 10001, which is 11 + 6 = 17. Column by column, carries ripple upward.',only:true},
{t:'Subtract by adding the complement',d:'1s complement: flip every bit. 2s complement: flip, then add 1. To compute 13 - 6: 0110 -> 2s complement 1010; 1101 + 1010 = 1 0111; discard the carry -> 0111 = 7. Hardware subtracts with only adders.',only:true},
{t:'Bytes, words and endianness',d:'Memory is an array of addressed bytes; a 32-bit word spans four of them. Little-endian stores the low byte first (x86), big-endian the high byte first (network order). ASCII uses 1 byte, Unicode UTF-8 uses 1 to 4 - why file sizes differ.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'PLACE VALUES BOTH WAYS',{sz:22,c:COL.red});
 [['8',COL.teal,-3.6],['4',COL.gold,-2.4],['2',COL.blue,-1.2],['1',COL.green,0]].forEach(p=>{
  B.T([p[2],2.5,0],p[0],{sz:18,b:1,c:p[1]});B.X([p[2],1.8,0],[.9,.8,.6],{f:COL.paper,a:.4,c:COL.ink,w:1.4})});
  B.T([-3.6,1.8,0],'1',{sz:17,b:1});B.T([-2.4,1.8,0],'0',{sz:17});B.T([-1.2,1.8,0],'1',{sz:17});B.T([0,1.8,0],'1',{sz:17});
 B.A([.6,1.8,0],[1.6,1.8,0],{c:COL.ink,w:2.4});B.T([2.4,1.8,0],'11 decimal',{sz:17,b:1,c:COL.red});
  B.T([2.6,2.5,0],'8+2+1',{sz:14,c:COL.gray});
 [['.5',-2.4],['.25',-1.2],['.125',0]].forEach(p2=>B.T([p2[1],.5,0],p2[0],{sz:13,c:COL.gray}));
  B.T([-2.4,0,0],'1',{sz:16,b:1});B.T([-1.2,0,0],'0',{sz:16});B.T([0,0,0],'1',{sz:16});
 B.A([.4,0,0],[1.4,0,0],{c:COL.ink,w:2.2});B.T([2.4,0,0],'0.625',{sz:16,b:1,c:COL.gold});
  B.T([0,-1.7,0],'binary point: powers 1/2, 1/4, 1/8 continue rightward',{sz:15,b:1});
  B.T([0,-2.9,0],'decimal -> binary: halve and read remainders upward',{sz:14,c:COL.teal});
  B.T([0,-3.6,0],'45 = 101101 - verify by place values',{sz:13,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'GROUPING TRICK',{sz:23,c:COL.red});
 B.T([0,2.9,0],'110101  ->  110 | 101  ->  6 5  octal',{sz:16,b:1,c:COL.teal});
 B.T([0,2.1,0],'10101100  ->  1010 | 1100  ->  A C  hex',{sz:16,b:1,c:COL.gold});
  B.T([-4.9,.9,0],'pad zeros at the ends:',{sz:13,b:1});
  B.T([-4.9,.2,0],'1101 -> 001 101 -> 15 octal',{sz:13});
  B.T([-4.9,-.5,0],'1101 -> 1101 -> D hex',{sz:13});
  B.T([2.4,.4,0],'why 3 and 4?',{sz:14,b:1,c:COL.red});
  B.T([2.4,-.3,0],'2^3 = 8 digits, 2^4 = 16 digits',{sz:13,c:COL.gray});
  B.T([0,-2,0],'binary <-> octal/hex needs NO arithmetic - only grouping',{sz:15,b:1,c:COL.teal});
  B.T([0,-3.2,0],'hex A-F = 10-15: F = 1111',{sz:13,c:COL.gray});
  B.T([0,-3.7,0],'show the grouping strokes in every conversion answer',{sz:13,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'ADDITION WITH CARRIES',{sz:22,c:COL.red});
 [['1',-4.4],['0',-3.4],['1',-2.4],['1',-1.4]].forEach(d2=>B.T([d2[1],2.1,0],d2[0],{sz:18,b:1,c:COL.teal}));
 [['0',-4.4],['1',-3.4],['1',-2.4],['0',-1.4]].forEach(d2=>B.T([d2[1],1.3,0],d2[0],{sz:18,b:1,c:COL.gold}));
 B.T([-5.3,1.7,0],'+' ,{sz:18,b:1});
 B.L([[-5,.9,0],[-.7,.9,0]],{c:COL.ink,w:2});
  B.T([-4.4,.3,0],'1 0 0 0 1',{sz:18,b:1,c:COL.green});
  B.T([-2.9,2.7,0],'carries: 1+1 = 10, ripple up',{sz:13,c:COL.gray});
  B.T([1.9,2.4,0],'check in decimal:',{sz:13,b:1});
  B.T([1.9,1.7,0],'11 + 6 = 17',{sz:15,b:1,c:COL.red});
  B.T([1.9,1,0],'10001 = 16+1 = 17  correct',{sz:13,c:COL.green,b:1});
  B.T([1.9,.3,0],'rules: 1+1=10, 1+1+1=11',{sz:13});
  B.T([0,-1.6,0],'same column discipline as decimal addition',{sz:14,b:1});
  B.T([0,-2.8,0],'overflow: 1111 + 0001 needs a 5th bit',{sz:13,c:COL.teal});
  B.T([0,-3.7,0],'state the carry rule before the columns',{sz:13,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'SUBTRACT: 13 - 6 = 7',{sz:23,c:COL.red});
  B.T([-4.3,2.5,0],'0110 (6)',{sz:16,b:1,c:COL.teal});
 B.T([-4.3,1.7,0],'flip -> 1001',{sz:15});
 B.T([-4.3,.9,0],'add 1 -> 1010',{sz:15,b:1,c:COL.red});
 B.T([-4.3,.1,0],'2s complement',{sz:13,c:COL.gray});
 B.A([-2.6,1.6,0],[-1.4,1.6,0],{c:COL.ink,w:2.4});
  B.T([1.1,2.5,0],'  1101  (13)',{sz:16,b:1});
 B.T([1.1,1.7,0],'+ 1010  (-6)',{sz:16,b:1,c:COL.red});
 B.L([[.2,1.3,0],[2.6,1.3,0]],{c:COL.ink,w:2});
 B.T([1.1,.6,0],'1 0111',{sz:17,b:1,c:COL.green});
  B.T([3.4,.6,0],'carry 1: discard',{sz:13,b:1,c:COL.red});
  B.T([1.1,-.3,0],'-> 0111 = 7',{sz:15,b:1,c:COL.green});
  B.T([0,-1.6,0],'1s complement: just flip - has two zeros, hence 2s wins',{sz:14,b:1});
  B.T([0,-2.8,0],'no carry out -> answer negative: re-complement it',{sz:13,c:COL.teal});
  B.T([0,-3.6,0],'8-bit range: -128 to +127',{sz:13,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'MEMORY AS BYTE ADDRESSES',{sz:20,c:COL.red});
 for(let i=0;i<6;i++){B.X([-5.5+i*1.7,1.7,0],[1.5,1.2,.9],{f:COL.paper,a:.4,c:COL.ink,w:1.4});B.T([-5.5+i*1.7,1.7,0],['41','42','43','44','45','46'][i],{sz:15});B.T([-5.5+i*1.7,.9,0],'0x'+(100+i),{sz:11,c:COL.gray})}
  B.T([-4.7,2.7,0],'one byte per cell, each with an address',{sz:13,c:COL.gray});
  B.T([-5.5,-.4,0],'word = 4 or 8 bytes together',{sz:14,b:1});
  B.T([-5.5,-1.2,0],'little-endian: low byte at low address',{sz:13,c:COL.teal});
  B.T([-5.5,-2,0],'big-endian: network byte order',{sz:13,c:COL.gold});
  B.T([2.4,-1.2,0],'ASCII: 1 byte per char',{sz:13,b:1});
  B.T([2.4,-2,0],'UTF-8: 1-4 bytes, all of Unicode',{sz:13,b:1});
  B.T([0,-3.2,0],'A = 65, a = 97 - quote these two anchors',{sz:13,c:COL.teal});
}};
SCX_CFET_EIC_UHV['cfet:2']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Software on two shelves',d:'System software runs the machine: OS, compilers, drivers, utilities. Application software serves the user: word processors, browsers, games. Middleware glues them (database drivers, web servers). Classify before describing - that structure is the answer.',only:true},
{t:'What the OS is actually for',d:'Objectives: convenience (easy interface), efficiency (share CPU, memory, devices fairly), and control (supervise programs, handle errors). Services in one list: process management, memory management, file management, device management, security.',only:true},
{t:'CLI versus GUI',d:'CLI: type commands (bash, cmd) - fast, scriptable, low memory, but must be learned. GUI: windows, icons, menus, pointer - discoverable and friendly, but heavier and slower for bulk work. Power users mix both: scripts drive GUIs.',only:true},
{t:'File systems compared',d:'Windows: NTFS (permissions, journaling, large files); FAT/exFAT for removable drives. Linux: ext4 (journaling, mature). macOS: APFS (snapshots, SSD-optimised). All give hierarchy of directories, metadata and access control - the differences are features.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'TWO SHELVES OF SOFTWARE',{sz:22,c:COL.red});
 bx(B,[-4.4,1.9,0],[3.6,1.5,1.2],'system software',COL.teal,{sz:15});
 ['OS','compilers','drivers','utilities'].forEach((t2,i)=>B.T([-4.4,.9-i*.45,0],t2,{sz:13}));
 bx(B,[1.9,1.9,0],[3.6,1.5,1.2],'application software',COL.gold,{sz:13});
 ['word, browser','games','payroll app'].forEach((t2,i)=>B.T([1.9,.9-i*.45,0],t2,{sz:13}));
  B.T([4.9,1.9,0],'middleware',{sz:13,b:1,c:COL.green});
  B.T([4.9,1.2,0],'DB drivers, web',{sz:11,c:COL.gray});
  B.T([4.9,.5,0],'servers glue them',{sz:11,c:COL.gray});
  B.T([0,-1.5,0],'system software serves the MACHINE; applications serve the USER',{sz:14,b:1});
  B.T([0,-2.7,0],'an OS itself is system software - the boss of the shelf',{sz:13,c:COL.teal});
  B.T([0,-3.6,0],'classify given examples in one line each',{sz:13,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'OS OBJECTIVES',{sz:23,c:COL.red});
 [['convenience','easy, safe interface',COL.teal,-4.3],['efficiency','fair sharing of resources',COL.gold,-1.4],['control','supervise and protect',COL.red,1.6]].forEach(o2=>{
  bx(B,[o2[2],1.9,0],[2.5,1.3,1],o2[0],o2[2],{sz:14});B.T([o2[2],.9,0],o2[1],{sz:12,c:COL.gray})});
  B.T([4.5,2.3,0],'five services:',{sz:13,b:1});
 ['process mgmt','memory mgmt','file mgmt','device mgmt','security'].forEach((t2,i)=>B.T([4.5,1.6-i*.42,0],t2,{sz:12}));
  B.T([0,-.7,0],'process: create, schedule, sync, terminate',{sz:13,b:1});
  B.T([0,-1.7,0],'memory: allocation, protection, virtual memory pages',{sz:13,b:1});
  B.T([0,-2.8,0],'base scene showed the four OS kinds - quote one example each',{sz:12,c:COL.teal});
  B.T([0,-3.6,0],'real-time OS answers within deadlines: airbag, pacemaker',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'CLI VS GUI',{sz:23,c:COL.red});
 bx(B,[-4.5,1.9,0],[3,1.5,1.2],'CLI',COL.teal,{sz:24});
 ['typed commands','fast, scriptable','low resource','needs learning'].forEach((t2,i)=>B.T([-4.5,.9-i*.45,0],t2,{sz:12}));
 bx(B,[1.4,1.9,0],[3,1.5,1.2],'GUI',COL.gold,{sz:24});
 ['windows, icons, pointer','discoverable','heavier, slower at scale','menus do the memory'].forEach((t2,i)=>B.T([1.4,.9-i*.45,0],t2,{sz:12}));
  B.T([4.4,1.9,0],'bash: rm *.tmp',{sz:12,c:COL.teal,b:1});
  B.T([4.4,1.2,0],'GUI: select 200 files',{sz:12,c:COL.gold,b:1});
  B.T([4.4,.5,0],'one line beats 200 clicks',{sz:12,c:COL.gray});
  B.T([0,-1.7,0],'CLI for automation and servers; GUI for everyday discovery',{sz:14,b:1});
  B.T([0,-2.9,0],'modern OS: both coexist - terminal window inside a desktop',{sz:13,c:COL.teal});
  B.T([0,-3.7,0],'give one task where each wins',{sz:12,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'FILE SYSTEMS AT A GLANCE',{sz:20,c:COL.red});
 [['NTFS','Windows: journaling, permissions',COL.blue,-4.4],['ext4','Linux: mature, journaling',COL.teal,-1.4],['APFS','macOS: snapshots, SSD-first',COL.gold,1.6]].forEach(f2=>{
  bx(B,[f2[2],1.9,0],[2.5,1.3,1],f2[0],f2[2],{sz:16});B.T([f2[2],.9,0],f2[1],{sz:11,c:COL.gray})});
  B.T([4.5,1.9,0],'FAT/exFAT:',{sz:12,b:1});
  B.T([4.5,1.2,0],'USB sticks and cards',{sz:11,c:COL.gray});
  B.T([0,-.7,0],'all provide: directory tree, metadata, access rights',{sz:14,b:1});
  B.T([0,-1.8,0],'journaling = crash diary: unfinished writes are rolled back',{sz:13,c:COL.teal,b:1});
  B.T([0,-3,0],'path syntax: C:\\users  vs  /home/user',{sz:13,c:COL.gray});
  B.T([0,-3.7,0],'pick one feature per file system for the comparison marks',{sz:12,c:COL.teal});
}};
SCX_CFET_EIC_UHV['cfet:3']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Transmission media: guided or not',d:'Guided: twisted pair (cheap, LAN), coaxial (TV, better shielding), optical fibre (light, huge bandwidth, no EMI). Unguided: radio, microwave, infrared. Media choice trades cost, distance, bandwidth and interference.',only:true},
{t:'Transmission modes and serial/parallel',d:'Direction: simplex (one way, keyboard->screen), half duplex (both, one at a time, walkie-talkie), full duplex (both at once, phone). Bits at once: serial = one wire, long distance; parallel = many wires, short runs, skew limits speed.',only:true},
{t:'Protocols: rules before bytes',d:'A protocol defines format, order, error handling and timing. The TCP/IP stack: link -> IP -> TCP/UDP -> application. TCP is reliable with acknowledgements; UDP is fast without guarantees. Layering lets each level change independently.',only:true},
{t:'Modem and gateway complete the set',d:'Modem MODulates-DEmodulates between digital devices and analog lines. Gateway connects two different protocol worlds (translates). Base scene covered hub (dumb repeater), switch (learns MACs), router (routes IPs) - complete the set with these two.',only:true},
{t:'Wireless: the standards ladder',d:'Wi-Fi 802.11 family (b/g/n/ac/ax, increasing speed), Bluetooth for short personal links, cellular 4G/5G for wide coverage, infrared line-of-sight. Trade-offs: interference, security (WPA2/3), range versus power draw.',only:true},
{t:'Client-server versus peer-to-peer',d:'Client asks, server serves: central resources, easy to administer, single point of failure. Peer-to-peer: every node both - cheap, resilient, harder to control (file sharing, blockchain). Scale and trust decide the architecture.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'MEDIA MENU',{sz:23,c:COL.red});
 [['twisted pair','cheap LAN runs',COL.teal,-4.5],['coaxial','shielded, TV/cable',COL.gold,-1.5],['fibre','light, no EMI, huge BW',COL.blue,1.5],['radio/microwave','unguided air links',COL.red,4.5]].forEach(m2=>{
  bx(B,[m2[2],1.9,0],[2.5,1.3,1],m2[0],m2[2],{sz:12});B.T([m2[2],.9,0],m2[1],{sz:11,c:COL.gray})});
 zig(B,-5.6,-1.5,-1.2,0,5,.22,{c:COL.teal,w:2}); B.T([-3.3,-.7,0],'twisted: two wires cancel noise',{sz:12,c:COL.gray});
 B.L([[-.9,-1.5,0],[.9,-1.5,0]],{c:COL.blue,w:2.6}); B.T([0,-.7,0],'fibre: total internal reflection',  {sz:12,c:COL.blue,b:1});
 sineW(B,2.6,-1.9,.4,3,0,{c:COL.red,w:2}); B.T([4.1,-.7,0],'air: shared, licensed bands',{sz:12,c:COL.red});
  B.T([0,-2.2,0],'pick media by: cost, distance, bandwidth, EMI',{sz:14,b:1});
  B.T([0,-3.4,0],'fibre wins every axis except price',{sz:13,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'SIMPLEX - DUPLEX',{sz:23,c:COL.red});
 [['simplex','one way only',COL.gray,-4.4],['half duplex','both ways, take turns',COL.gold,-1.4],['full duplex','both ways at once',COL.teal,1.6]].forEach(m2=>{
  bx(B,[m2[2],1.9,0],[2.5,1.3,1],m2[0],m2[2],{sz:13});B.T([m2[2],.9,0],m2[1],{sz:11,c:COL.gray})});
 B.A([-5.9,-1.1,0],[-4.3,-1.1,0],{c:COL.gray,w:2.2}); B.T([-5.1,-.6,0],'keyboard -> screen',{sz:11,c:COL.gray});
 B.L([[-2.6,-1.1,0],[-1,-1.1,0]],{c:COL.gold,w:2.2}); B.T([-1.8,-.6,0],'walkie-talkie',{sz:11,c:COL.gold});
 B.A([.4,-1.1,0],[2,-1.1,0],{c:COL.teal,w:2.2});B.A([2,-1.5,0],[.4,-1.5,0],{c:COL.teal,w:2.2});
  B.T([1.2,-.6,0],'phone call',{sz:11,c:COL.teal});
  B.T([4.4,-1.3,0],'serial: 1 bit/line,',  {sz:12,b:1});
  B.T([4.4,-2,0],'far and cheap; parallel: short and fast, skew-prone',{sz:11,c:COL.gray});
  B.T([0,-3.2,0],'USB is serial and beats old parallel ports - why?',{sz:13,c:COL.teal,b:1});
  B.T([0,-3.7,0],'faster clock, less skew',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'THE TCP/IP STACK',{sz:22,c:COL.red});
 [['application','HTTP, FTP, DNS',COL.teal,-4.5,2.2],['transport','TCP reliable / UDP fast',COL.gold,-4.5,1],['internet','IP addressing, routing',COL.blue,-4.5,-.2],['link','Ethernet, Wi-Fi frames',COL.green,-4.5,-1.4]].forEach(l2=>{
  bx(B,[l2[2],l2[3],0],[4,1.1,1],l2[0],l2[2],{sz:14});B.T([l2[2],l2[3]-.9,0],l2[1],{sz:12,c:COL.gray})});
  B.T([3.9,2.2,0],'TCP: sequence + ACK +',{sz:12,b:1,c:COL.gold});
  B.T([3.9,1.5,0],'retransmit = reliable',{sz:12,c:COL.gold});
  B.T([3.9,.8,0],'UDP: no handshake - streaming, games',{sz:12,c:COL.blue,b:1});
  B.T([3.9,-.1,0],'IP: best effort, may reorder',{sz:12,c:COL.blue});
  B.T([0,-2.9,0],'each layer serves the one above, trusts the one below',{sz:14,b:1});
  B.T([0,-3.7,0],'protocol = format + order + errors + timing',{sz:13,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'MODEM AND GATEWAY',{sz:22,c:COL.red});
 bx(B,[-4.7,1.9,0],[2.6,1.4,1.1],'modem',COL.teal,{sz:18});
  B.T([-4.7,.8,0],'digital <-> analog lines',{sz:12,c:COL.gray});
  B.T([-4.7,.1,0],'MODulate - DEModulate',{sz:12,b:1,c:COL.teal});
 bx(B,[1.4,1.9,0],[2.6,1.4,1.1],'gateway',COL.gold,{sz:18});
  B.T([1.4,.8,0],'connects different protocol worlds',{sz:12,c:COL.gray});
  B.T([1.4,.1,0],'translates, not just forwards',{sz:12,b:1,c:COL.gold});
  B.T([4.4,2.2,0],'recap the trio:',{sz:12,b:1});
  B.T([4.4,1.5,0],'hub: floods everything',{sz:12});
  B.T([4.4,.8,0],'switch: learns MACs',{sz:12});
  B.T([4.4,.1,0],'router: routes by IP',{sz:12});
  B.T([0,-1.7,0],'home box = modem + router + switch + Wi-Fi AP in one',{sz:14,b:1});
  B.T([0,-3,0],'firewall often rides the router: filters by rule',{sz:13,c:COL.teal});
  B.T([0,-3.7,0],'device vs job: name the job in the answer',{sz:12,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'WIRELESS STANDARDS',{sz:21,c:COL.red});
 [['Wi-Fi 802.11','home/office LAN, WPA2/3',COL.teal,-4.5],['Bluetooth','10 m personal, low power',COL.gold,-1.5],['4G / 5G','km-scale cellular',COL.blue,1.5],['infrared','line of sight, remote',COL.red,4.5]].forEach(w2=>{
  bx(B,[w2[2],1.9,0],[2.4,1.3,1],w2[0],w2[2],{sz:12});B.T([w2[2],.9,0],w2[1],{sz:11,c:COL.gray})});
 sineW(B,-5.5,-1.4,.35,4,0,{c:COL.teal,w:2}); B.T([0,-.6,0],'generations climb speed: b < g < n < ac < ax',{sz:13,b:1,c:COL.teal});
  B.T([0,-1.8,0],'risks: eavesdropping, rogue APs -> encrypt (WPA3), 802.1X',{sz:13,c:COL.red,b:1});
  B.T([0,-3,0],'5G adds low latency - remote surgery, IoT fleets',{sz:13,c:COL.gray});
  B.T([0,-3.7,0],'match standard to use-case, not just to speed',{sz:12,c:COL.teal});
 B.s(5);lab(B,[0,3.4,0],'CLIENT-SERVER VS P2P',{sz:21,c:COL.red});
 bx(B,[-4.7,1.9,0],[2.8,1.4,1.1],'server',COL.red,{sz:18});
 [['c1',-5.3],['c2',-4.7],['c3',-4.1]].forEach(c2=>{bx(B,[c2[1],.1,0],[1,.8,.8],c2[0],COL.teal,{sz:14});B.A([c2[1],.6,0],[-4.1,1.3,0],{c:COL.ink,w:1.6,d:[4,3]})});
  B.T([-4.7,-.9,0],'one boss, many askers',{sz:12,c:COL.gray});
 bx(B,[2.9,1.9,0],[2.6,1.3,1],'peer',COL.gold,{sz:16});
 bx(B,[5.3,1.9,0],[2.4,1.3,1],'peer',COL.gold,{sz:16});
 bx(B,[4.1,.1,0],[2.4,1.3,1],'peer',COL.gold,{sz:16});
 B.A([3.9,1.6,0],[3.2,.7,0],{c:COL.ink,w:1.6});B.A([4.4,1.6,0],[5,1.3,0],{c:COL.ink,w:1.6});B.A([4.4,.7,0],[5.2,1.4,0],{c:COL.ink,w:1.6});
  B.T([4.1,-1.1,0],'everyone serves everyone',{sz:12,c:COL.gray});
  B.T([0,-2.4,0],'central: easy admin, single point of failure',{sz:13,b:1});
  B.T([0,-3.3,0],'P2P: resilient, no boss - file sharing, blockchain',{sz:13,c:COL.teal});
  B.T([0,-3.7,0],'URL flow: DNS -> TCP -> HTTP -> render (base scene)',{sz:12,c:COL.gray});
}};
SCX_CFET_EIC_UHV['cfet:4']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Threats and the counter wall',d:'Malware (virus, ransomware), phishing (fake mail stealing credentials), DoS (flooding a service), MITM (listening in transit). Countermeasures: firewall filters, antivirus scans, encryption protects content, 2FA saves stolen passwords, updates close holes.',only:true},
{t:'AI agents: sense, decide, act',d:'An agent perceives via sensors, decides by rules or learned models, acts via actuators. Types climb: simple reflex, model-based, goal-based, utility-based, learning. Applications: chatbots, recommendation, vision inspection, self-driving stacks.',only:true},
{t:'ML paradigms and where they fit',d:'Supervised: labelled data -> spam filters, price prediction. Unsupervised: no labels -> customer clustering, anomaly alerts. Reinforcement: rewards -> game AI, robotics control. Match paradigm to data availability first, algorithm second.',only:true},
{t:'Blockchain beyond cryptocurrency',d:'Blocks chained by hashes; consensus (proof of work or stake) decides the next block without a boss. Applications: land records, supply-chain traceability, tamper-proof certificates. Trade-off: immutability bought with energy or stake economics.',only:true},
{t:'Data in decision making',d:'Collect -> clean -> analyse -> visualise -> decide. A dashboard showing defect rates by shift turns opinion into evidence: the 2 am shift shows 3x defects -> fix its machine setup. Data quality caps decision quality - garbage in, garbage out.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'THREATS VS DEFENCES',{sz:22,c:COL.red});
 [['malware','virus, ransomware',COL.red,-4.5],['phishing','fake mails, fake sites',COL.gold,-1.5],['DoS','flood the service',COL.blue,1.5],['MITM','listen in transit',COL.pink,4.5]].forEach(t2=>{
  bx(B,[t2[2],2.1,0],[2.5,1.2,1],t2[0],t2[2],{sz:13});B.T([t2[2],1.2,0],t2[1],{sz:11,c:COL.gray})});
 B.L([[-6,-.2,0],[6,-.2,0]],{c:COL.teal,w:2.4}); B.T([0,-.6,0],'counter wall below',  {sz:12,c:COL.teal,b:1});
 [['firewall','filter traffic',COL.teal,-4.5],['antivirus','scan and quarantine',COL.gold,-1.5],['encryption','protect content',COL.blue,1.5],['2FA','save stolen passwords',COL.green,4.5]].forEach(c2=>{
  bx(B,[c2[2],-1.7,0],[2.5,1.2,1],c2[0],c2[2],{sz:12});B.T([c2[2],-2.6,0],c2[1],{sz:11,c:COL.gray})});
  B.T([0,-3.4,0],'CIA triad (base scene) + these four = the defence answer',{sz:13,b:1});
  B.T([0,-3.7,0],'updates close the holes attackers use',{sz:12,c:COL.gray});
 B.dyn((t,b)=>{const u=(t*.5)%1;b.D([-6+u*12,-.2,0],.1,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'AGENT LADDER',{sz:23,c:COL.red});
 [['simple reflex','react to now only',COL.gray,-4.5],['model-based','keep an internal state',COL.teal,-1.5],['goal-based','plan toward a goal',COL.gold,1.5],['utility-based','prefer better outcomes',COL.red,4.5]].forEach(a2=>{
  bx(B,[a2[2],1.9,0],[2.5,1.3,1],a2[0],a2[2],{sz:11});B.T([a2[2],.9,0],a2[1],{sz:11,c:COL.gray})});
 B.A([-3.2,2.7,0],[-1.9,2.7,0],{c:COL.ink,w:1.8,d:[4,3]});B.A([-0.2,2.7,0],[1.1,2.7,0],{c:COL.ink,w:1.8,d:[4,3]});B.A([2.8,2.7,0],[4.1,2.7,0],{c:COL.ink,w:1.8,d:[4,3]});
  B.T([0,-.2,0],'each step adds memory or foresight',{sz:14,b:1});
  B.T([0,-1.3,0],'agents: sensors -> decide -> actuators, in a loop',{sz:13,b:1,c:COL.teal});
  B.T([0,-2.5,0],'apps: chatbots, recommendations, vision QC, driving',{sz:13,c:COL.gray});
  B.T([0,-3.5,0],'PEAS: performance, environment, actuators, sensors',{sz:12,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'ML PARADIGM MATCH',{sz:21,c:COL.red});
 [['supervised','labels exist: spam, prices',COL.teal,-4.5],['unsupervised','no labels: clusters, anomalies',COL.gold,-1.5],['reinforcement','rewards: games, robots',COL.blue,1.5]].forEach(m2=>{
  bx(B,[m2[2],1.9,0],[2.7,1.4,1],m2[0],m2[2],{sz:13});B.T([m2[2],.9,0],m2[1],{sz:11,c:COL.gray})});
  B.T([4.6,2.3,0],'decision rule:',{sz:12,b:1});
  B.T([4.6,1.5,0],'data first,{0}'.replace('{0}',''),{sz:0});
 B.T([4.6,1.5,0],'data first,',{sz:12});
  B.T([4.6,.9,0],'algorithm second',{sz:12,b:1});
  B.T([0,-1.5,0],'classification outputs a class; regression outputs a number',{sz:13,b:1});
  B.T([0,-2.7,0],'anomaly detection = unsupervised: rare events, few labels',{sz:12,c:COL.teal});
  B.T([0,-3.6,0],'one app per paradigm in the answer - three marks',{sz:12,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'CONSENSUS WITHOUT A BOSS',{sz:20,c:COL.red});
 for(let i=0;i<4;i++){B.X([-5.4+i*2.5,1.7,0],[2.1,1.3,1],{f:COL.paper,a:.4,c:COL.ink,w:1.6});B.T([-5.4+i*2.5,1.7,0],'blk '+i,{sz:13});if(i<3)B.A([-4.3+i*2.5,1.7,0],[-4.15+i*2.5,1.7,0],{c:COL.red,w:2})}
  B.T([-4.2,2.7,0],'hash of previous block inside each new block',{sz:12,c:COL.red,b:1});
  B.T([-5.5,-.3,0],'proof of work: spend energy to propose',{sz:12,c:COL.teal});
  B.T([-5.5,-1,0],'proof of stake: lock coins to propose',{sz:12,c:COL.gold});
  B.T([2.4,-.3,0],'applications:',{sz:12,b:1});
  B.T([2.4,-1,0],'land records, supply chain',{sz:12});
  B.T([2.4,-1.7,0],'tamper-proof certificates',{sz:12});
  B.T([0,-2.9,0],'change one block - every later fingerprint breaks',{sz:13,b:1,c:COL.red});
  B.T([0,-3.7,0],'decentralisation replaces the trusted third party',{sz:12,c:COL.teal});
 B.s(4);lab(B,[0,3.4,0],'DATA TO DECISION',{sz:22,c:COL.red});
 [['collect',COL.teal,-5],['clean',COL.gold,-3],['analyse',COL.blue,-1],['visualise',COL.green,1],['decide',COL.red,3]].forEach(s2=>{
  bx(B,[s2[1],1.9,0],[1.8,1.2,1],s2[0],s2[1],{sz:13});if(s2[1]<3)B.A([s2[1]+1,1.9,0],[s2[1]+1.9,1.9,0],{c:COL.ink,w:2})});
  B.T([0,.7,0],'example: defect dashboard by shift',{sz:13,b:1,c:COL.gold});
  B.T([0,-.2,0],'2 am shift shows 3x defects -> adjust its machine setup',{sz:13,c:COL.teal});
  B.T([0,-1.3,0],'opinion becomes evidence, and the fix is measurable',{sz:13,b:1});
  B.T([0,-2.5,0],'garbage in, garbage out: cleaning is most of the work',{sz:13,b:1,c:COL.red});
  B.T([0,-3.5,0],'lifecycle recap lives in the base scene - here, the decision',{sz:12,c:COL.gray});
}};
SCX_CFET_EIC_UHV['eic:0']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'What a constitution actually is',d:'The supreme law that creates the three organs - legislature, executive, judiciary - defines their powers, limits them, and lists citizen rights. Any law that contradicts it is void (Art 13). It is the rulebook the rulebook-makers must obey.',only:true},
{t:'Road to 26 January 1950',d:'Acts of 1909, 1919 and 1935 built gradual machinery; the Constituent Assembly formed in 1946 began work on 9 December 1946; the Drafting Committee under Dr B R Ambedkar sat from 29 August 1947; adopted 26 November 1949, in force 26 January 1950 - chosen for Purna Swaraj day 1930.',only:true},
{t:'Preamble keywords, one by one',d:'We, the People = popular sovereignty. Sovereign: no outside power. Socialist and Secular: added by the 42nd Amendment 1976. Democratic: government by consent. Republic: head of state is elected, not hereditary. Justice, Liberty, Equality, Fraternity - social, economic, political spheres.',only:true},
{t:'Salient features, the full set',d:'Longest written constitution; blend of rigidity and flexibility; parliamentary form; federal with unitary bias (single citizenship, emergency powers); independent judiciary with judicial review; universal adult franchise; secular state. Structure beats prose - list, then one line each.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'THE SUPREME RULEBOOK',{sz:22,c:COL.red});
 bx(B,[-4.4,1.9,0],[2.6,1.4,1.1],'legislature',COL.teal,{sz:15});
 bx(B,[-4.4,-.1,0],[2.6,1.4,1.1],'executive',COL.gold,{sz:15});
 bx(B,[-4.4,-2.1,0],[2.6,1.4,1.1],'judiciary',COL.blue,{sz:15});
  B.A([-3,1.9,0],[-.4,1.9,0],{c:COL.ink,w:2});B.A([-3,-.1,0],[-.4,-.1,0],{c:COL.ink,w:2});B.A([-3,-2.1,0],[-.4,-2.1,0],{c:COL.ink,w:2});
 bx(B,[1.6,-.1,0],[2.8,4.2,1.4],'CONSTITUTION',COL.red,{sz:13});
  B.T([4.5,2.3,0],'defines powers,',{sz:12,b:1});
  B.T([4.5,1.7,0],'limits them,',  {sz:12,b:1});
  B.T([4.5,1.1,0],'protects rights',{sz:12,b:1});
  B.T([0,-3.3,0],'Art 13: any law inconsistent with it is void',{sz:14,b:1,c:COL.teal});
  B.T([0,-3.7,0],'supreme law - even Parliament obeys it',{sz:12,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'TIMELINE TO 1950',{sz:23,c:COL.red});
 const TL=[['1909','separate electorates',COL.gray,-5.2],['1919','dyarchy begins',COL.gray,-3.4],['1935','provincial autonomy base',COL.gold,-1.6],['1946','Constituent Assembly',COL.teal,.4],['1947','Drafting Cmte: Ambedkar',COL.blue,2.2],['1949','adopted 26 Nov',COL.green,4],['1950','in force 26 Jan',COL.red,5.4]];
 TL.forEach((t2,i)=>{const y=2.2-i*.75;const x=t2[3];B.D([x,y,0],.15,{f:t2[2]});B.T([x+.3,y+.05,0],t2[0]+'  '+t2[1],{sz:13,a:'left'});
  if(i<6)B.L([[TL[i][3],2.2-i*.75,0],[TL[i+1][3],2.2-(i+1)*.75,0]],{c:COL.gray,w:1.4,d:[4,3]})});
  B.T([-3,-3.4,0],'26 Jan chosen: Purna Swaraj pledge day 1930',{sz:14,b:1,c:COL.red});
  B.T([-3,-3.8,0],'2 years 11 months 18 days of drafting',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'PREAMBLE: WORD BY WORD',{sz:21,c:COL.red});
 [['SOVEREIGN','no outside master',COL.red,-4.8,2.4],['SOCIALIST','reduce inequality (42nd)',COL.teal,-1.6,2.4],['SECULAR','no state religion (42nd)',COL.blue,1.6,2.4],['DEMOCRATIC','consent of the governed',COL.gold,4.8,2.4],['REPUBLIC','elected head of state',COL.green,0,.8]].forEach(p=>{
  bx(B,[p[3],p[4],0],[2.9,1,1],p[0],p[2],{sz:13});B.T([p[3],p[4]-.9,0],p[1],{sz:12,c:COL.gray})});
  B.T([0,-1.1,0],'JUSTICE: social, economic, political  |  LIBERTY of thought, expression, belief, faith, worship',{sz:13,b:1});
  B.T([0,-2,0],'EQUALITY of status and opportunity  |  FRATERNITY assuring dignity and unity',{sz:13,b:1});
  B.T([0,-3.1,0],'42nd Amendment 1976 added Socialist, Secular, Integrity',{sz:13,c:COL.teal,b:1});
  B.T([0,-3.7,0],'Preamble is part of the Constitution but not enforceable in court',{sz:12,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'SALIENT FEATURES CHECKLIST',{sz:20,c:COL.red});
 [['longest written','395 articles originally',COL.teal,-4.6,2.3],['rigid + flexible','Art 368 two routes',COL.gold,-1.5,2.3],['parliamentary','collective responsibility',COL.blue,1.6,2.3],['federal, unitary tilt','one citizenship',COL.green,4.7,2.3],['independent judiciary','judicial review Art 13,32',COL.red,-4.6,.5],['adult franchise','vote at 18, universal',COL.pink,-1.5,.5],['secular state','equal respect all faiths',COL.gold,1.6,.5],['single constitution','both centre and states',COL.teal,4.7,.5]].forEach(f2=>{
  bx(B,[f2[2],f2[3],0],[2.8,1.1,1],f2[0],f2[2],{sz:10});B.T([f2[2],f2[3]-.9,0],f2[1],{sz:11,c:COL.gray})});
  B.T([0,-1.6,0],'living document: amended 100+ times, interpreted for new eras',{sz:14,b:1});
  B.T([0,-2.9,0],'quote 4-6 features, one explanatory line each',{sz:12,c:COL.teal});
  B.T([0,-3.7,0],'borrowed features: mention FRs (USA), DPSPs (Ireland)',{sz:12,c:COL.gray});
}};
SCX_CFET_EIC_UHV['eic:1']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'The six rights, article ladder',d:'Equality 14-18 (equal law, no discrimination, equal opportunity, untouchability and titles abolished); Freedom 19-22 (six freedoms, life and liberty 21, safeguards on arrest 22); against Exploitation 23-24; Religion 25-28; Cultural-Educational 29-30; Remedies 32.',only:true},
{t:'Art 32: the five writs',d:'Habeas corpus: produce the detained person. Mandamus: command an authority to do its duty. Prohibition: stop a lower court overstepping. Certiorari: quash an illegal order. Quo warranto: by what authority does one hold office? Dr Ambedkar called 32 the heart of the Constitution.',only:true},
{t:'Duties: Article 51A, 11 entries',d:'Added by the 42nd Amendment 1976 on Swaran Singh Committee advice; 86th added 51A(k) - parents provide education 6-14. Highlights: respect the Constitution and flag, protect environment, develop scientific temper, strive for excellence - rights and duties travel as a pair.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'PART III: THE SIX RIGHTS',{sz:21,c:COL.red});
 [['Equality','14-18',COL.teal,-4.8,2.3],['Freedom','19-22',COL.gold,-1.6,2.3],['Exploitation','23-24',COL.red,1.6,2.3],['Religion','25-28',COL.blue,4.8,2.3],['Culture, education','29-30',COL.green,-3.2,.5],['Constitutional remedies','32',COL.pink,.1,.5]].forEach(r2=>{
  bx(B,[r2[2],r2[3],0],[2.9,1.2,1],r2[0],r2[2],{sz:11});B.T([r2[2],r2[3]-1,0],r2[1],{sz:14,b:1,c:COL.gray})});
  B.T([-4.8,-.9,0],'Art 19 six freedoms:',{sz:12,b:1});
  B.T([-4.8,-1.6,0],'speech, assembly, association,',  {sz:12});
  B.T([-4.8,-2.3,0],'movement, residence, profession',{sz:12});
  B.T([1.6,-1.2,0],'Art 21: life and liberty -',{sz:12,b:1,c:COL.teal});
  B.T([1.6,-1.9,0],'now the richest right (privacy, environment)',{sz:12,c:COL.gray});
  B.T([0,-3.3,0],'available against the State (Art 12 definition)',{sz:13,c:COL.teal});
  B.T([0,-3.7,0],'Art 31B Ninth Schedule shields some laws from review',{sz:12,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'ART 32: THE FIVE WRITS',{sz:21,c:COL.red});
 [['habeas corpus','produce the body',COL.teal,-4.7,2.2],['mandamus','do your duty',COL.gold,-1.5,2.2],['prohibition','stop the excess',COL.blue,1.7,2.2],['quo warranto','by what authority?',COL.red,4.7,2.2],['certiorari','quash the order',COL.green,0,.5]].forEach(w2=>{
  bx(B,[w2[2],w2[3],0],[2.8,1.1,1],w2[0],w2[2],{sz:11});B.T([w2[2],w2[3]-.9,0],w2[1],{sz:12,c:COL.gray})});
  B.T([0,-1.3,0],'Supreme Court (32) and High Courts (226) issue them',{sz:14,b:1});
  B.T([0,-2.4,0],'32 = heart and soul: without remedy, rights are paper',{sz:13,b:1,c:COL.red});
  B.T([0,-3.5,0],'match one situation to each writ - the exam format',{sz:12,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'51A: DUTIES PAIR WITH RIGHTS',{sz:19,c:COL.red});
 [['respect Constitution, flag, anthem',COL.teal,2.2],['protect environment (51A g)',COL.green,1],['scientific temper and reform',COL.blue,-.2],['strive toward excellence',COL.gold,-1.4]].forEach(d2=>{
  B.X([-4.9,d2[2],0],[3.9,.95,.8],{f:d2[1],a:.22,c:d2[1]});B.T([-4.9,d2[2],0],d2[0],{sz:12})});
  B.T([1.9,2.2,0],'added by 42nd, 1976',{sz:13,b:1,c:COL.red});
  B.T([1.9,1.4,0],'11 duties total',{sz:13});
  B.T([1.9,.6,0],'51A(k): parents provide',{sz:12,c:COL.teal,b:1});
  B.T([1.9,-.1,0],'education 6-14 (86th)',{sz:12,c:COL.teal});
  B.T([1.9,-.9,0],'non-justiciable: no court action',{sz:12,c:COL.gray});
  B.T([0,-2.7,0],'every right implies a matching duty - argue the pairing',{sz:13,b:1});
  B.T([0,-3.6,0],'Verma Committee 1999: identify duty-enforcement laws',{sz:12,c:COL.gray});
}};
SCX_CFET_EIC_UHV['eic:2']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Part IV, article highlights',d:'38 welfare state; 39 livelihood, equal pay, resources; 40 village panchayats; 41 right to work and public assistance; 42 humane work conditions, maternity relief; 44 uniform civil code; 45 early childhood care; 48A environment; 51 international peace.',only:true},
{t:'DPSPs in action',d:'Land reforms via 39(b)(c); MGNREGA echoes 41; panchayats became real through 40 + 73rd Amendment; environment policy leans on 48A; the uniform civil code debate lives in 44. DPSPs are non-justiciable yet guide every welfare law - the balance step.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'KEY ARTICLES 38-51',{sz:22,c:COL.red});
 [['38','welfare state',COL.teal,-4.8,2.3],['39','livelihood, equal pay',COL.gold,-1.5,2.3],['40','village panchayats',COL.blue,1.6,2.3],['41','work, assistance',COL.green,4.7,2.3],['44','uniform civil code',COL.red,-3.2,.5],['45','early childhood',COL.pink,-.1,.5],['48A','environment',COL.green,3,.5],['51','world peace',COL.teal,4.7,.5]].forEach(a2=>{
  bx(B,[a2[2],a2[3],0],[2.6,1.1,1],'Art '+a2[0],a2[2],{sz:12});B.T([a2[2],a2[3]-.9,0],a2[1],{sz:11,c:COL.gray})});
  B.T([0,-1.3,0],'three families (base scene): socialist, Gandhian, liberal-intellectual',{sz:13,b:1});
  B.T([0,-2.5,0],'non-justiciable: courts cannot enforce, but Parliaments must heed',{sz:13,c:COL.teal});
  B.T([0,-3.4,0],'44 and 45 are the two headline exam articles',{sz:12,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'FROM PRINCIPLE TO LAW',{sz:22,c:COL.red});
 [['39(b)(c)','-> land reform acts',COL.gold,-4.4,2.1],['40 + 73rd','-> panchayati raj',COL.teal,-1.4,2.1],['41','-> MGNREGA',COL.blue,1.6,2.1],['48A + 51A(g)','-> environment laws',COL.green,4.6,2.1]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[3,1.2,1],p2[0],p2[2],{sz:12});B.T([p2[2],p2[3]-1,0],p2[1],{sz:12,c:COL.gray})});
  B.T([0,-.4,0],'the balance: rights limit the State, DPSPs direct it',{sz:14,b:1,c:COL.red});
  B.T([0,-1.6,0],'Champakam Dorairajan to Kesavananda: the relationship matured',{sz:13,c:COL.gray});
  B.T([0,-2.9,0],'argue with one statute per principle - concrete beats abstract',{sz:12,c:COL.teal});
  B.T([0,-3.6,0],'44 debate: one civil code, protected diversity - two lines',{sz:12,c:COL.gray});
}};
SCX_CFET_EIC_UHV['eic:3']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'The Governor: centre\u2019s bridge',d:'Appointed by the President, holds office at pleasure, acts on aid and advice of the council (Art 163) with discretionary reserve in some matters. Powers: executive (appoints CM), legislative (summons, addresses, reserves bills), judicial (seeks reports), pardoning under Art 161.',only:true},
{t:'CM and council of ministers',d:'Art 164: the CM is appointed by the Governor; other ministers on the CM\u2019s advice; the council is collectively responsible to the Assembly. 91st Amendment caps ministers at 15 percent of house strength. The CM is the real executive; the Governor the constitutional head.',only:true},
{t:'Legislative Council: the optional house',d:'Art 169: Parliament creates or abolishes a Council if the Assembly passes a special-majority resolution. Strength: up to one third of the Assembly, never below 40. Members: 1/3 by local bodies, 1/3 by graduates and teachers combined constituencies, rest nominated and elected.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'GOVERNOR POWERS',{sz:22,c:COL.red});
 [['executive','appoints CM, ministers',COL.teal,-4.5,2.2],['legislative','summon, address, reserve',COL.gold,-1.5,2.2],['judicial','consulted on judge posts',COL.blue,1.5,2.2],['Art 161 pardon','mercy for state offences',COL.red,4.5,2.2]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[2.6,1.2,1],p2[0],p2[2],{sz:12});B.T([p2[2],p2[3]-1,0],p2[1],{sz:11,c:COL.gray})});
  B.T([0,-.6,0],'Art 163: council of ministers to aid and advise, EXCEPT discretionary functions',{sz:13,b:1});
  B.T([0,-1.9,0],'reserving a bill for the President is the classic check',{sz:13,c:COL.teal,b:1});
  B.T([0,-3.1,0],'contrast with President: state pardon covers state-law offences',{sz:12,c:COL.gray});
  B.T([0,-3.7,0],'no fixed term: pleasure of the President, customary 5 years',{sz:12,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'ART 164: THE REAL EXECUTIVE',{sz:19,c:COL.red});
 bx(B,[-4.7,1.9,0],[2.6,1.3,1],'Governor',COL.blue,{sz:15});
 B.A([-3.3,1.9,0],[-2.5,1.9,0],{c:COL.ink,w:2.2}); B.T([-2.9,2.5,0],'appoints',{sz:12,c:COL.gray});
 bx(B,[-1.1,1.9,0],[2.4,1.3,1],'CM',COL.red,{sz:20});
 B.A([.1,1.9,0],[.9,1.9,0],{c:COL.ink,w:2.2});B.T([.5,2.5,0],'advises on',{sz:11,c:COL.gray});
 bx(B,[2.5,1.9,0],[3.4,1.3,1],'council of ministers',COL.gold,{sz:12});
  B.T([2.5,.8,0],'collectively responsible to Assembly',{sz:11,c:COL.gray});
  B.T([5.1,1.9,0],'91st cap:',{sz:12,b:1,c:COL.green});
  B.T([5.1,1.2,0],'ministers <= 15 percent',{sz:12,c:COL.green});
  B.T([5.1,.5,0],'of house strength',{sz:12});
  B.T([0,-1,0],'constitutional head vs real head - the two-line contrast',{sz:14,b:1});
  B.T([0,-2.3,0],'no-confidence removes the council, not the Governor',{sz:13,c:COL.teal});
  B.T([0,-3.5,0],'CM term: pleasure of Governor while majority holds',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'ART 169: OPTIONAL HOUSE',{sz:20,c:COL.red});
 bx(B,[-4.7,1.9,0],[3.4,1.3,1.1],'Assembly resolution',COL.teal,{sz:12});
  B.T([-4.7,.9,0],'special majority',{sz:12,c:COL.gray});
 B.A([-2.9,1.9,0],[-1.9,1.9,0],{c:COL.ink,w:2.4});
 bx(B,[-.5,1.9,0],[2.6,1.3,1.1],'Parliament',COL.gold,{sz:14});
 B.A([.9,1.9,0],[1.9,1.9,0],{c:COL.ink,w:2.4});
 bx(B,[3.3,1.9,0],[2.6,1.3,1.1],'create / abolish',COL.red,{sz:12});
  B.T([1.2,-.4,0],'strength: <= 1/3 of Assembly, >= 40',{sz:13,b:1,c:COL.green});
  B.T([-4.9,-1.5,0],'1/3 elected by local bodies,',{sz:12});
  B.T([-4.9,-2.2,0],'1/3 by graduates and teachers,{0}',{sz:0});
 B.T([-4.9,-2.2,0],'1/3 by graduates and teachers,',  {sz:12});
  B.T([-4.9,-2.9,0],'rest by MLAs and Governor nomination',{sz:12});
  B.T([3.9,-1.8,0],'only 6 states have one:',{sz:12,b:1});
  B.T([3.9,-2.5,0],'UP, Bihar, Maharashtra, KA, AP, TG',{sz:12,c:COL.teal});
  B.T([0,-3.6,0],'permanent house, not dissolved - revising chamber',{sz:12,c:COL.gray});
}};
SCX_CFET_EIC_UHV['eic:4']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'42nd: the mini-constitution',d:'1976, on Swaran Singh Committee advice: Preamble gains Socialist, Secular, Integrity; Fundamental Duties 51A added; DPSPs primacy over FRs claimed; terms Lok Sabha/RAs extended to 6 years. Later amendments undid several parts - still the most sweeping single amendment.',only:true},
{t:'44th: undoing the excess',d:'1978 response to Emergency: right to property leaves Part III (now Art 300A legal right); Emergency requires written Cabinet advice; internal disturbance becomes armed rebellion; Art 352 written safeguards; press freedom reinforced. The correction amendment.',only:true},
{t:'74th: cities get their charter',d:'1992: Part IXA, Articles 243P-ZG create municipalities - Nagar Panchayat, Municipal Council, Municipal Corporation by size; wards committees, reservation for SC/ST/women, State Election Commission and Finance Commission. Effective 1 June 1993; mirror of the 73rd for urban India.',only:true},
{t:'76th and 91st: two adjustments',d:'76th (1994): Tamil Nadu Reservation Act (69 percent) placed in the Ninth Schedule, protecting it from judicial review. 91st (2003): council of ministers capped at 15 percent of the house; defectors disqualified from ministerial posts - both tighten practice, not structure.',only:true},
{t:'86th: education becomes a right',d:'2002: new Article 21A - free and compulsory education for ages 6-14 as a fundamental right; Art 45 re-cast to early childhood care below 6; new duty 51A(k) on parents. Enabling law: RTE Act 2009. Rights, directive and duty moved together.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'42nd, 1976',{sz:22,c:COL.red});
 [['Preamble','socialist, secular, integrity',COL.teal,-4.5,2.2],['51A','duties added',COL.gold,-1.5,2.2],['DPSP primacy','over FRs (later undone)',COL.blue,1.5,2.2],['terms','6 years (later 44th reset)',COL.red,4.5,2.2]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[2.6,1.2,1],p2[0],p2[2],{sz:12});B.T([p2[2],p2[3]-1,0],p2[1],{sz:11,c:COL.gray})});
  B.T([0,-.7,0],'largest single amendment - "mini-constitution"',{sz:14,b:1,c:COL.red});
  B.T([0,-2,0],'passed during Emergency - its corrections came next',{sz:13,c:COL.gray});
  B.T([0,-3.2,0],'exam: list its four headlines',{sz:12,c:COL.teal});
 B.s(1);lab(B,[0,3.4,0],'44th, 1978',{sz:22,c:COL.red});
 [['property','FR -> Art 300A legal right',COL.teal,-4.5,2.2],['emergency','armed rebellion test',COL.gold,-1.5,2.2],['cabinet advice','written recommendation',COL.blue,1.5,2.2],['safeguards','352 conditions tightened',COL.green,4.5,2.2]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[2.6,1.2,1],p2[0],p2[2],{sz:11});B.T([p2[2],p2[3]-1,0],p2[1],{sz:11,c:COL.gray})});
  B.T([0,-.7,0],'the Emergency-correction amendment',{sz:14,b:1,c:COL.green});
  B.T([0,-2,0],'property now a legal right, not fundamental - compensation disputes end',{sz:12,c:COL.gray});
  B.T([0,-3.2,0],'pair with 42nd: excess, then correction',{sz:12,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'74th, 1992',{sz:22,c:COL.red});
 [['nagar panchayat','transitional areas',COL.teal,-4.5,2.2],['council','smaller urban',COL.gold,-1.5,2.2],['corporation','larger urban',COL.blue,1.5,2.2],['243P-ZG','the full code',COL.green,4.5,2.2]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[2.6,1.2,1],p2[0],p2[2],{sz:11});B.T([p2[2],p2[3]-1,0],p2[1],{sz:11,c:COL.gray})});
  B.T([0,-.7,0],'Part IXA: municipalities constitutional, like panchayats (73rd)',{sz:13,b:1});
  B.T([0,-2,0],'election commission + finance commission for local bodies',{sz:12,c:COL.teal});
  B.T([0,-3.2,0],'effective 1 June 1993',{sz:12,c:COL.gray});
 B.s(3);lab(B,[0,3.4,0],'76th AND 91st',{sz:22,c:COL.red});
 bx(B,[-4.6,1.9,0],[3.6,1.5,1.2],'76th: 1994',COL.teal,{sz:14});
  B.T([-4.6,.9,0],'TN 69 percent reservation',  {sz:12});
  B.T([-4.6,.3,0],'placed in Ninth Schedule',{sz:12,b:1,c:COL.teal});
 bx(B,[1.4,1.9,0],[3.6,1.5,1.2],'91st: 2003',COL.gold,{sz:14});
  B.T([1.4,.9,0],'ministers <= 15 percent',{sz:12,b:1,c:COL.gold});
  B.T([1.4,.3,0],'defectors barred from office',{sz:12});
  B.T([4.9,1.9,0],'Ninth Schedule:',{sz:11,b:1});
  B.T([4.9,1.3,0],'Art 31B shield from',{sz:11});
  B.T([4.9,.7,0],'fundamental-right review',{sz:11});
  B.T([0,-1.5,0],'practice-tighteners: quota shield and ministry discipline',{sz:13,b:1});
  B.T([0,-2.9,0],'know the year pair with each headline',{sz:12,c:COL.teal});
  B.T([0,-3.6,0],'anti-defection core lives in the 10th Schedule (52nd)',{sz:12,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'86th, 2002',{sz:22,c:COL.red});
 [['21A','new fundamental right: education 6-14',COL.red,-4.5,2.2],['45 recast','early childhood below 6',COL.teal,-1.5,2.2],['51A(k)','parental duty added',COL.gold,1.5,2.2],['RTE 2009','the enabling statute',COL.green,4.5,2.2]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[2.6,1.2,1],p2[0],p2[2],{sz:11});B.T([p2[2],p2[3]-1,0],p2[1],{sz:11,c:COL.gray})});
  B.T([0,-.7,0],'one amendment moved right, directive and duty together',{sz:13,b:1,c:COL.red});
  B.T([0,-2,0],'free AND compulsory - the state owes the classroom',{sz:12,c:COL.teal});
  B.T([0,-3.2,0],'quote ages 6-14 and year 2002 exactly',{sz:12,c:COL.gray});
}};
SCX_CFET_EIC_UHV['uhv:0']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Right understanding is the base',d:'Of the three needs - right understanding, relationship, physical facility - the first is the base: without it, relationships are negotiated and facility becomes the goal. With it, both others fall into place. Order matters in every answer: understanding first, then relationship, then facility.',only:true},
{t:'Prosperity is a feeling, not a figure',d:'Prosperity = the feeling of having, or being able to produce, more than the required physical facility. Wealth is only the money part. Assess prosperity by identifying need, having facility, and the skill to produce it - not by comparing with neighbours. Wealth alone leaves the feeling empty.',only:true},
{t:'Happiness versus pleasure',d:'Happiness: the state of being in harmony - it lasts, costs nothing, depends on right understanding. Pleasure: a short stimulus spike - it fades, repeats with diminishing returns, and can leave dependence. Both exist; confusion between them is the consumer trap. Continuous happiness is the agenda.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'PRIORITY PYRAMID',{sz:23,c:COL.red});
 B.X([0,.9,0],[5,1.1,1.4],{f:COL.teal,a:.3,c:COL.teal});B.T([0,.9,0],'right understanding: THE BASE',{sz:15,b:1});
 B.X([0,2.1,0],[3.6,1,1.2],{f:COL.gold,a:.3,c:COL.gold});B.T([0,2.1,0],'relationship',{sz:15,b:1});
 B.T([0,3.1,0],'facility',{sz:14,b:1});
 B.T([0,-1.4,0],'without the base: relationships get negotiated, facility becomes the goal',{sz:14,c:COL.gray});
 B.T([0,-2.6,0],'with the base: both other needs naturally fall into place',{sz:14,c:COL.teal,b:1});
 B.T([0,-3.6,0],'state the order before any example',{sz:13,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'PROSPERITY = MORE THAN REQUIRED',{sz:19,c:COL.red});
 bx(B,[-4.6,1.9,0],[2.8,1.3,1],'identify need',COL.teal,{sz:14});
 B.A([-3.1,1.9,0],[-2.4,1.9,0],{c:COL.ink,w:2.2});
 bx(B,[-1,1.9,0],[2.6,1.3,1],'have the facility',COL.gold,{sz:13});
 B.A([.4,1.9,0],[1.1,1.9,0],{c:COL.ink,w:2.2});
 bx(B,[2.6,1.9,0],[3,1.3,1],'skill to produce',COL.blue,{sz:13});
 B.T([0,.7,0],'all three present -> the feeling of prosperity',{sz:14,b:1,c:COL.green});
 B.T([-4.9,-.8,0],'wealth alone:',{sz:13,b:1,c:COL.red});
 B.T([-4.9,-1.5,0],'need undefined, so no amount is enough',{sz:12});
 B.T([-4.9,-2.2,0],'comparison with others never ends',{sz:12});
 B.T([2.4,-.8,0],'assessment questions:',{sz:12,b:1});
 B.T([2.4,-1.5,0],'what do I need? do I have it?',{sz:12});
 B.T([2.4,-2.2,0],'can I produce it?',{sz:12});
 B.T([0,-3.3,0],'prosperity is measurable against need, not against neighbours',{sz:13,c:COL.teal});
 B.s(2);lab(B,[0,3.4,0],'HAPPINESS VS PLEASURE',{sz:22,c:COL.red});
 [['happiness','harmony within; lasts; no side effects',COL.teal,-4.5,1.9],['pleasure','stimulus spike; fades; repeat with less return',COL.gold,-4.5,.3]].forEach(h2=>{
  bx(B,[h2[2],h2[3],0],[3.6,1.3,1.1],h2[0],h2[2],{sz:15});B.T([h2[2],h2[3]-1,0],h2[1],{sz:12,c:COL.gray})});
 B.T([-3.4,-1.5,0],'steady happiness',{sz:12,c:COL.teal,b:1});
 B.T([3.4,-1.5,0],'spiky pleasure',{sz:12,c:COL.gold,b:1});
 B.T([0,-2.9,0],'both exist - the mistake is building life only on spikes',{sz:13,b:1});
 B.T([0,-3.6,0],'continuous happiness needs right understanding, not more gadgets',{sz:12,c:COL.teal});
}};
SCX_CFET_EIC_UHV['uhv:1']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'The triad in one situation',d:'A student failing an exam: facility = laptop and notes (needed but insufficient); relationship = family and friends who steady the mind (needed); right understanding = seeing failure as feedback and trying again (decisive). Facility alone cannot buy the feeling - order the three correctly in the answer.',only:true},
{t:'Needs of Self versus Body',d:'Body needs: food, clothing, shelter - quantitative, limited, temporary, consumable. Self needs: trust, respect, happiness - qualitative, unlimited in feeling but definite in need, continuous. Feed the wrong one and the other still complains: a fed body can still feel lonely.',only:true},
{t:'Human being = co-existence',d:'The Self (sentient, conscious, wants happiness) and the Body (material, acts on Self\u2019s instruction) coexist; information flows both ways. Identity, choice and feeling belong to Self; comfort and activity belong to Body. Mis-identifying with the Body alone is the root mistake - the base scene showed the error; this is the correct picture.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'ONE SITUATION, THREE LENSES',{sz:20,c:COL.red});
 bx(B,[-4.7,1.9,0],[3,1.3,1],'facility: laptop, notes',COL.blue,{sz:12});
 B.T([-4.7,.9,0],'necessary, not sufficient',{sz:11,c:COL.gray});
 bx(B,[-1.2,1.9,0],[3,1.3,1],'relationship: family steadies',COL.gold,{sz:11});
 B.T([-1.2,.9,0],'support, not substitution',{sz:11,c:COL.gray});
 bx(B,[2.4,1.9,0],[3.4,1.3,1],'understanding: feedback lens',COL.teal,{sz:11});
 B.T([2.4,.9,0],'decisive for the outcome',{sz:11,c:COL.teal,b:1});
 B.T([0,-.9,0],'exam answer: name all three, then rank them for the case',{sz:13,b:1});
 B.T([0,-2.1,0],'facility cannot buy trust; money cannot buy harmony',{sz:13,c:COL.teal});
 B.T([0,-3.3,0],'use ONE concrete situation end to end',{sz:12,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'SELF NEEDS VS BODY NEEDS',{sz:20,c:COL.red});
 [['food, clothing, shelter','quantitative, temporary, consumable',COL.blue,-4.5,2.1],['trust, respect, happiness','qualitative, continuous, definite',COL.teal,-4.5,.3]].forEach(n2=>{
  bx(B,[n2[2],n2[3],0],[3.9,1.3,1.1],n2[0],n2[2],{sz:11});B.T([n2[2],n2[3]-1,0],n2[1],{sz:11,c:COL.gray})});
 B.T([-.9,-1.7,0],'the fed body can still feel lonely',{sz:14,b:1,c:COL.red});
 B.T([2.9,2.1,0],'facility has limits',{sz:12,b:1,c:COL.blue});
 B.T([2.9,1.4,0],'one phone is enough',{sz:12});
 B.T([2.9,.6,0],'trust has no ceiling',{sz:12,b:1,c:COL.teal});
 B.T([2.9,-.1,0],'but a definite need',{sz:12});
 B.T([0,-2.9,0],'feed the right need first; the other noise stops',{sz:13,c:COL.teal});
 B.T([0,-3.6,0],'time dimension: Body consumes, Self continuity',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'SELF AND BODY: TWO-WAY FLOW',{sz:20,c:COL.red});
 B.T([-3.9,1.6,0],'SELF',{sz:16,b:1,c:COL.teal});
 B.X([-.3,1.6,0],[2.6,1.8,1.4],{f:COL.blue,a:.28,c:COL.blue});B.T([-.3,1.6,0],'BODY',{sz:15,b:1,c:COL.blue});
 B.T([-2.3,2.7,0],'instruction: walk, eat',{sz:11,c:COL.gray});
 B.T([-2.3,.3,0],'report: comfort, sensation',{sz:11,c:COL.gray});
 B.T([2.5,2.6,0],'identity, choice, feeling -> Self',{sz:12,b:1,c:COL.teal});
 B.T([2.5,1.9,0],'comfort, activity, nourishment -> Body',{sz:12,b:1,c:COL.blue});
 B.T([2.5,1.2,0],'one human being, two aspects',{sz:12,c:COL.gray});
 B.T([0,-1.7,0],'co-existence, not ownership: the Body is not a machine to exploit',{sz:13,b:1});
 B.T([0,-2.9,0],'mis-identification with Body alone = the root mistake (base scene)',{sz:12,c:COL.gray});
 B.T([0,-3.6,0],'health follows when the Self governs, not when cravings do',{sz:12,c:COL.teal});
}};
SCX_CFET_EIC_UHV['uhv:2']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Trust: the foundational value',d:'Trust has two parts: intention (does the other want my good?) and competence (can they deliver?). We usually doubt competence, then invent bad intention. Assuming right intention unless proven otherwise transforms every relationship - and doubting intention poisons families and teams.',only:true},
{t:'Respect: right evaluation',d:'Respect = right evaluation of the other as they are: neither over-evaluation (later shock), under-evaluation (resentment), nor evaluation by body, wealth or beliefs. Under-evaluation breeds inferiority; over-evaluation breeds collapse when reality lands. Evaluation on the basis of the Self is the cure.',only:true},
{t:'Four goals of a harmonious society',d:'Goal 1: right understanding in every individual. Goal 2: prosperity in every family. Goal 3: fearlessness (trust) in society - no exploitation. Goal 4: co-existence with nature. The family is the school for all four - a society is a bigger family, not a marketplace of strangers.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'TRUST = INTENTION + COMPETENCE',{sz:19,c:COL.red});
 bx(B,[-4.6,1.9,0],[3,1.4,1.1],'intention: wants my good?',COL.teal,{sz:12});
 bx(B,[-1.1,1.9,0],[3.4,1.4,1.1],'competence: can deliver?',COL.gold,{sz:12});
 B.T([0,.8,0],'usual failure: assume bad intention when competence failed',{sz:13,b:1,c:COL.red});
 B.T([0,-2,0],'assume right intention first - ask about competence separately',{sz:13,b:1,c:COL.teal});
 B.T([0,-3.2,0],'doubted intention poisons teams, families, institutions',{sz:12,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'RESPECT: RIGHT EVALUATION',{sz:20,c:COL.red});
 [['over-evaluate','later shock, collapse',COL.gold,-4.5,2.1],['under-evaluate','resentment, inferiority',COL.red,-4.5,.3],['evaluate by Self','stable, equal, right',COL.teal,-4.5,-1.5]].forEach(r2=>{
  bx(B,[r2[2],r2[3],0],[3.7,1.2,1],r2[0],r2[2],{sz:11});B.T([r2[2],r2[3]-.9,0],r2[1],{sz:11,c:COL.gray})});
 B.T([1.9,2.1,0],'wrong bases to avoid:',{sz:12,b:1,c:COL.gray});
 B.T([1.9,1.4,0],'body, wealth, beliefs, position',{sz:12});
 B.T([1.9,.6,0],'right base: the other is a conscious Self like me',{sz:12,b:1,c:COL.teal});
 B.T([0,-3.1,0],'respect is the differentiating value among the nine',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'FOUR GOALS, ONE SOCIETY',{sz:21,c:COL.red});
 [['understanding','in every individual',COL.teal,-4.5,2.2],['prosperity','in every family',COL.gold,-1.5,2.2],['fearlessness','trust, no exploitation',COL.blue,1.5,2.2],['co-existence','with nature',COL.green,4.5,2.2]].forEach(g2=>{
  bx(B,[g2[2],g2[3],0],[2.7,1.3,1],g2[0],g2[2],{sz:12});B.T([g2[2],g2[3]-1,0],g2[1],{sz:11,c:COL.gray})});
 B.T([0,-.5,0],'family is the school for all four - society is a bigger family',{sz:13,b:1});
 B.T([0,-1.9,0],'fearlessness = the trust value scaled to the whole society',{sz:12,c:COL.teal});
 B.T([0,-3.1,0],'from family to world family - the base scene shows the ladder',{sz:12,c:COL.gray});
  B.T([0,-3.7,0],'quote goals with their units: individual, family, society, nature',{sz:12,c:COL.teal});
}};
SCX_CFET_EIC_UHV['uhv:3']={cam:{yaw:-.45,pitch:.35},steps:[
{t:'Recyclable and self-regulating',d:'Nature runs closed loops: seed -> tree -> fruit -> seed; water cycle; food chain where every order feeds another. Each unit is recyclable and self-regulating - population booms correct themselves, plants and animals balance. Mutual fulfilment is not a slogan; it is the operating mechanism.',only:true},
{t:'Units in space: limited and unlimited',d:'Every unit (plant, animal, machine, person) is limited in extent and temporary in time. Space is all-pervading, unlimited and permanent - units exist IN space, related through it. Reality = units + space together: co-existence is the very structure of existence.',only:true},
{t:'Holistic perception: all levels together',d:'See the chain as one picture: individual -> family -> society -> nature -> existence. Harmony at one level depends on the others: a restless individual disturbs the family; a greedy society disturbs nature. Holistic = neither part alone nor part sacrificed - every level fulfilled.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'NATURE RUNS IN LOOPS',{sz:22,c:COL.red});
 const LP=[['seed',-4.6,1.5],['tree',-1.5,2.4],['fruit',1.7,1.9],['seed back',4.3,1]];
 LP.forEach((n2,i)=>{bx(B,[n2[1],n2[2],0],[1.9,1,1],n2[0],COL.green,{sz:12});
  const nx=LP[(i+1)%4];B.A([n2[1]+(nx[1]>n2[1]?1:-1)*.95,n2[2]+(nx[2]-n2[2])*.35,0],[nx[1]-(nx[1]>n2[1]?1:-1)*.95,nx[2]-(nx[2]-n2[2])*.35,0],{c:COL.ink,w:2})});
 B.T([0,-.2,0],'the loop closes - nothing is waste in nature',{sz:14,b:1,c:COL.green});
 B.T([0,-1.6,0],'water cycle, food chain, seasons - more closed loops',{sz:12,c:COL.gray});
 B.T([0,-2.9,0],'self-regulation: balances correct themselves without boss',{sz:12,c:COL.teal});
 B.T([0,-3.6,0],'four orders (base scene) fulfil each other - recap one example',{sz:12,c:COL.teal});
 B.dyn((t,b)=>{const u=(t*.4)%4;const i=Math.floor(u)%4;const p=LP[i];b.D([p[1],p[2],0],.12,{f:COL.gold})});
 B.s(1);lab(B,[0,3.4,0],'UNITS IN SPACE',{sz:23,c:COL.red});
 [['plant',-4.9,1.9],['animal',-2.4,2.5],['human',0,1.9],['machine',2.4,2.5]].forEach(u2=>bx(B,[u2[1],u2[2],0],[1.9,.9,.9],u2[0],COL.teal,{sz:12}));
 B.X([0,.3,0],[11.4,4.4,1.6],{f:COL.blue,a:.14,c:COL.blue});
 B.T([4.6,3.3,0],'SPACE: all-pervading, unlimited, permanent',{sz:13,b:1,c:COL.blue});
 B.T([-4.9,-.9,0],'every unit: limited in extent, temporary in time',{sz:13,b:1});
 B.T([-4.9,-1.8,0],'units are related THROUGH space',{sz:12,c:COL.gray});
 B.T([2.4,-.9,0],'reality = units + space',{sz:13,b:1,c:COL.red});
 B.T([2.4,-1.8,0],'co-existence is the structure, not an ideal',{sz:12,c:COL.teal});
 B.T([0,-3.4,0],'recognising this = holistic vision of existence',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'FIVE LEVELS, ONE PICTURE',{sz:21,c:COL.red});
 [['individual',COL.teal,-5,2.3],['family',COL.gold,-2.5,2.3],['society',COL.blue,0,2.3],['nature',COL.green,2.5,2.3],['existence',COL.red,5,2.3]].forEach(l2=>{
  bx(B,[l2[2],l2[3],0],[2.1,1.2,1],l2[0],l2[1],{sz:12});if(l2[2]<5)B.A([l2[2]+1.15,2.3,0],[l2[2]+1.35,2.3,0],{c:COL.ink,w:1.8})});
 B.T([0,.6,0],'harmony at each level depends on the next',{sz:14,b:1});
 B.T([0,-.9,0],'restless individual -> disturbed family -> anxious society -> exploited nature',{sz:12,c:COL.red,b:1});
 B.T([0,-2.2,0],'holistic: no part sacrificed, every level fulfilled',{sz:13,c:COL.teal,b:1});
 B.T([0,-3.4,0],'this one diagram answers "holistic perception" fully',{sz:12,c:COL.gray});
}};
SCX_CFET_EIC_UHV['uhv:4']={cam:{yaw:-.5,pitch:.35},steps:[
{t:'Natural acceptance: innate and unconditional',d:'Natural acceptance is what you already are: the unchanging desire to live in harmony - it needs no belief, does not change with peer pressure, and verifies by looking within, not by polling others. Test: every time you act against it, you feel conflict. That conflict is its existence proof.',only:true},
{t:'Definitiveness of ethical conduct',d:'Ethical human conduct is definite: values (trust, respect) in relationship, character (thoughts matching values) in the individual, and ethics (intent, competence, practice aligning) in profession. Controversy exists only where understanding is missing - with right understanding, the answer stops shifting.',only:true},
{t:'Basis for humanistic systems',d:'Right understanding gives the content for humanistic education (self-exploration, not indoctrination), the model for a humanistic constitution (protection of all, not majority whim), and the design for a universal human order - education, constitution, and order all grow from the same root.',only:true},
{t:'Competence in professional ethics',d:'A competent professional: clear intent to contribute, skill to evaluate consequences, and practice that enriches self, colleagues, organisation and society. Signs of competence: no exploitation, no fear-based compliance, decisions that survive daylight. Corruption is the visible symptom of missing understanding.',only:true},
{t:'Transition at two levels',d:'Individual: self-exploration daily - verify, then live it. Society: value education in schools, ethically aligned administration, and pilot communities demonstrating the Universal Human Order. The base scene shows the strategy ladder; this step ranks the two levers - personal proof first, institutional spread next.',only:true}],
build(B){
 B.s(0);lab(B,[0,3.4,0],'NATURAL ACCEPTANCE TESTS',{sz:20,c:COL.red});
 [['innate','already there, not taught',COL.teal,-4.5,2.2],['unconditional','no belief or ritual needed',COL.gold,-1.5,2.2],['unchanging','peer pressure slides off',COL.blue,1.5,2.2],['self-verifying','look within, not poll others',COL.green,4.5,2.2]].forEach(n2=>{
  bx(B,[n2[2],n2[3],0],[2.6,1.2,1],n2[0],n2[2],{sz:12});B.T([n2[2],n2[3]-1,0],n2[1],{sz:11,c:COL.gray})});
 B.T([0,-.5,0],'conflict on acting against it = its existence proof',{sz:13,b:1,c:COL.red});
 B.T([0,-1.9,0],'example: nobody needs a lecture to prefer being respected',{sz:12,c:COL.teal});
 B.T([0,-3.2,0],'verify by proposal, then by living - self-exploration',{sz:12,c:COL.gray});
 B.s(1);lab(B,[0,3.4,0],'DEFINITE, NOT NEGOTIABLE',{sz:21,c:COL.red});
 [['values','in relationships',COL.teal,-4.5,2],['character','thoughts match values',COL.gold,-1.5,2],['ethics','intent + competence + practice',COL.blue,1.7,2]].forEach(e2=>{
  bx(B,[e2[2],e2[3],0],[2.9,1.3,1],e2[0],e2[2],{sz:13});B.T([e2[2],e2[3]-1,0],e2[1],{sz:11,c:COL.gray})});
 B.T([0,-.3,0],'controversy exists only where understanding is missing',{sz:14,b:1,c:COL.red});
 B.T([0,-1.7,0],'with right understanding, answers stop drifting with fashion',{sz:12,c:COL.teal});
 B.T([0,-3,0],'definitiveness = the assurance examiners ask about',{sz:12,c:COL.gray});
 B.s(2);lab(B,[0,3.4,0],'ONE ROOT, THREE SYSTEMS',{sz:20,c:COL.red});
 B.T([0,3,0],'right understanding (root)',{sz:15,b:1,c:COL.teal});
 [['humanistic education','self-exploration, not indoctrination',COL.gold,-4.5,1.6],['humanistic constitution','protect all, not majority whim',COL.blue,-4.5,0],['universal human order','one design for living together',COL.green,-4.5,-1.6]].forEach(s2=>{
  bx(B,[s2[2],s2[3],0],[4,1.3,1],s2[0],s2[2],{sz:12});B.T([s2[2],s2[3]-1,0],s2[1],{sz:11,c:COL.gray});
  B.A([0,2.7,0],[s2[2]*.7,s2[3]+.75,0],{c:COL.ink,w:1.8,d:[4,3]})});
 B.T([0,-3.1,0],'same root feeds education, constitution and order',{sz:13,b:1});
  B.T([0,-3.7,0],'name the root first, then the three branches',{sz:12,c:COL.teal});
 B.s(3);lab(B,[0,3.4,0],'PROFESSIONAL COMPETENCE',{sz:20,c:COL.red});
 [['clear intent','to contribute, not exploit',COL.teal,-4.5,2.1],['evaluated consequences','before shipping decisions',COL.gold,-1.5,2.1],['enriching practice','self, team, org, society',COL.blue,1.7,2.1]].forEach(p2=>{
  bx(B,[p2[2],p2[3],0],[3,1.3,1],p2[0],p2[2],{sz:11});B.T([p2[2],p2[3]-1,0],p2[1],{sz:11,c:COL.gray})});
 B.T([0,-.3,0],'signs: no exploitation, no fear compliance, daylight-proof calls',{sz:13,b:1,c:COL.teal});
 B.T([0,-1.8,0],'corruption = visible symptom of missing understanding',{sz:13,c:COL.red,b:1});
 B.T([0,-3.1,0],'ethics = intent x competence x practice - all three or zero',{sz:12,c:COL.gray});
 B.s(4);lab(B,[0,3.4,0],'TWO LEVERS OF TRANSITION',{sz:20,c:COL.red});
 bx(B,[-4.5,1.9,0],[3.2,1.4,1.1],'individual: verify and live',COL.teal,{sz:11});
 B.T([-4.5,.9,0],'daily self-exploration',{sz:11,c:COL.gray});
 B.A([-2.8,1.9,0],[-1.9,1.9,0],{c:COL.ink,w:2.2});
 bx(B,[-.3,1.9,0],[3.4,1.4,1.1],'society: spread institutions',COL.gold,{sz:11});
 B.T([-.3,.9,0],'schools, administration, pilots',{sz:11,c:COL.gray});
 B.T([3.1,1.9,0],'order:',{sz:12,b:1});
 B.T([3.1,1.2,0],'personal proof first',{sz:12});
 B.T([3.1,.5,0],'institutional spread next',{sz:12});
 B.T([0,-1.5,0],'Universal Human Order: living with harmony at all levels',{sz:13,b:1,c:COL.teal});
 B.T([0,-2.8,0],'strategy ladder sits in the base scene - rank the levers here',{sz:12,c:COL.gray});
 B.T([0,-3.6,0],'end the answer with the level you will start at',{sz:12,c:COL.teal});
}};
