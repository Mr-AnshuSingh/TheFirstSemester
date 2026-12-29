/* eslint-disable no-unused-vars */
import { rrect, text, drawArrow, pulse, dashLine, sineWave, movingDot, circ } from '../palette';

export function buildAnims(getPalette) {
  let C = getPalette();
function band(ctx,W,y,label,color){
  rrect(ctx,W/2-250,y,500,30,8,color==='green'?C.gfill:C.panel,color,1.5);
  text(ctx,label,W/2,y+15,11.5,color,'center','bold');
}
function card(ctx,x,y,w,h,title,lines,color,fill){
  rrect(ctx,x,y,w,h,8,fill||C.panel,color,1.5);
  text(ctx,title,x+w/2,y+16,11.5,color,'center','bold');
  lines.forEach((s,i)=> text(ctx,s,x+w/2,y+34+i*16,10,C.dark,'center'));
}
function vstack(ctx,x,y,w,items,color,gap){
  gap=gap||8;
  let yy=y;
  items.forEach(s=>{
    const h = s.length>44? 44: (s.length>22? 40: 26);
    rrect(ctx,x,yy,w,h,6,C.panel,color,1.3);
    const words=s.split(' ');
    if(s.length>44){ text(ctx,words.slice(0,Math.ceil(words.length/2)).join(' '),x+w/2,yy+14,9.5,C.dark,'center');
      text(ctx,words.slice(Math.ceil(words.length/2)).join(' '),x+w/2,yy+28,9.5,C.dark,'center'); }
    else if(s.length>22) text(ctx,s,x+w/2,yy+20,9.5,C.dark,'center');
    else text(ctx,s,x+w/2,yy+h/2+1,10,C.dark,'center','bold');
    yy+=h+gap;
  });
  return yy;
}

const RAW_ANIMS = {

/* 1.1 Classification of computers + functional units */
u1_class(ctx,t,W,H){
  text(ctx,'CLASSIFICATION OF COMPUTERS and the FIVE FUNCTIONAL UNITS',W/2,24,13,C.head,'center','bold');
  const tree=[['SUPER','weather, research','largest, fastest'],['MAINFRAME','banks, census','thousands of users'],['MINI / MID-RANGE','departments, labs','multi-user'],['MICRO / PC','home, office, embedded','single user, SoC']];
  tree.forEach((r,i)=>{ const y=48+i*46; const w=[150,180,210,240][i];
    rrect(ctx,40,y,w,38,6,[C.pfill,C.panel,C.gfill,C.ofill][i],[C.purple,C.stroke,C.green,C.orange][i],1.5);
    text(ctx,r[0],40+w/2+20,y+14,11,[C.purple,C.stroke,C.green,C.orange][i],'center','bold');
    text(ctx,r[1],40+w/2+20,y+28,9,C.gray,'center');
    if(i<3) drawArrow(ctx,40+w/2+8,y+38,40+w/2+8,y+46,[C.purple,C.stroke,C.green][i],1.5,5);
  });
  text(ctx,'BY SIZE AND POWER (also: analog | digital | hybrid, general | special purpose)',330,64,11,C.gray,'center');
  const fu=[['INPUT','keyboard, scanner','data + instructions'],['CPU','ALU + Control Unit','processes data'],['MEMORY','RAM / ROM / cache','stores program + data'],['OUTPUT','monitor, printer','results to user'],['STORAGE','disk, SSD','permanent files']];
  fu.forEach((f,i)=>{ const x=340+i*128;
    rrect(ctx,x,90,118,86,8,i===1?C.ofill:C.panel,i===1?C.orange:C.stroke,1.5);
    text(ctx,f[0],x+59,108,11.5,i===1?C.orange:C.head,'center','bold');
    text(ctx,f[1],x+59,128,9,C.dark,'center');
    text(ctx,f[2],x+59,144,8.5,C.gray,'center');
    if(i<4) drawArrow(ctx,x+120,133,x+128,133,C.stroke,2,6);
  });
  const k=(t/4)%1; movingDot(ctx,352,133,866,133,t,C.orange,5,4);
  text(ctx,'data flows: input \u2192 process \u2192 store \u2192 output  (the IPOS cycle)',603,196,11.5,C.dark,'center','bold');
  rrect(ctx,40,225,430,120,8,C.gfill,C.green,1.5);
  text(ctx,'CHARACTERISTICS OF COMPUTERS',255,243,11.5,C.green,'center','bold');
  text(ctx,'speed \u2022 accuracy \u2022 diligence (never tires) \u2022 versatility',255,265,10.5,C.dark,'center');
  text(ctx,'storage \u2022 no IQ \u2022 no feelings \u2014 a machine follows the program',255,283,10.5,C.dark,'center');
  text(ctx,'generations: I vacuum tube \u2192 II transistor \u2192 III IC \u2192 IV microprocessor \u2192 V AI/ULSI',255,305,10,C.gray,'center');
  text(ctx,'(quote one example machine per generation when asked)',255,323,9.5,C.gray,'center');
  rrect(ctx,490,225,470,120,8,C.pfill,C.purple,1.5);
  text(ctx,'EXAM ANCHORS',725,243,11.5,C.purple,'center','bold');
  text(ctx,'\u2022 Functional units: input, CPU (ALU + CU), memory, output, storage',725,265,10,C.dark,'center');
  text(ctx,'\u2022 CPU = brain; ALU computes, CU directs the traffic',725,283,10,C.dark,'center');
  text(ctx,'\u2022 Hybrid = analog + digital (ICU monitors); embedded micro = washing machine',725,301,10,C.dark,'center');
  text(ctx,'\u2022 Classify FIRST by power, then by technology, then by purpose',725,319,10,C.dark,'center');
  band(ctx,W,368,'One-mark trap: the STORAGE unit is separate from MEMORY \u2014 memory is primary and fast, storage is secondary and permanent',C.green);
},

/* 1.2 Von Neumann architecture and fetch-decode-execute */
u1_vonneumann(ctx,t,W,H){
  text(ctx,'VON NEUMANN ARCHITECTURE and the FETCH-DECODE-EXECUTE CYCLE',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,50,240,64,8,C.panel,C.stroke,1.5);
  text(ctx,'INPUT',170,68,12,C.head,'center','bold');
  text(ctx,'keyboard, mouse, sensors',170,88,9.5,C.gray,'center');
  rrect(ctx,50,130,240,64,8,C.gfill,C.green,1.5);
  text(ctx,'OUTPUT',170,148,12,C.green,'center','bold');
  text(ctx,'monitor, printer, actuators',170,168,9.5,C.gray,'center');
  rrect(ctx,340,50,320,144,8,C.ofill,C.orange,2);
  text(ctx,'CPU (Central Processing Unit)',500,70,12,C.red,'center','bold');
  rrect(ctx,360,84,130,50,6,C.paper,C.orange,1.5);
  text(ctx,'ALU',425,102,11,C.dark,'center','bold');
  text(ctx,'arithmetic + logic',425,120,8.5,C.gray,'center');
  rrect(ctx,510,84,130,50,6,C.paper,C.orange,1.5);
  text(ctx,'CONTROL UNIT',575,102,10.5,C.dark,'center','bold');
  text(ctx,'fetches, decodes, directs',575,120,8.5,C.gray,'center');
  rrect(ctx,360,144,280,38,6,C.panel,C.stroke,1.3);
  text(ctx,'REGISTERS: PC \u2022 IR \u2022 MAR \u2022 MDR \u2022 ACC',500,163,10,C.stroke,'center','bold');
  rrect(ctx,710,50,240,144,8,C.pfill,C.purple,2);
  text(ctx,'MAIN MEMORY',830,70,12,C.purple,'center','bold');
  text(ctx,'stores BOTH program and data',830,92,9.5,C.dark,'center');
  text(ctx,'(stored program concept \u2014 the',830,110,9.5,C.dark,'center');
  text(ctx,'heart of Von Neumann)',830,126,9.5,C.dark,'center');
  drawArrow(ctx,830,210,830,214,C.purple,2,6);
  text(ctx,'address bus \u2194  data bus  \u2194 control bus',830,205,10,C.purple,'center','bold');
  const cycle=[['FETCH','PC \u2192 MAR; instruction copied to MDR \u2192 IR; PC + 1'],['DECODE','CU reads the opcode in IR and selects the datapath'],['EXECUTE','ALU or memory does the work; result to register or memory'],['STORE / WRITE-BACK','result lands; flags set; loop repeats for the next PC']];
  cycle.forEach((s,i)=>{ const x=50+i*235;
    rrect(ctx,x,225,215,72,8,i%2?C.gfill:C.panel,i%2?C.green:C.stroke,1.5);
    circ(ctx,x+20,251,13,i%2?C.green:C.stroke,C.paper,2);
    text(ctx,String(i+1),x+20,251,12,C.paper,'center','bold');
    text(ctx,s[0],x+120,245,11,i%2?C.green:C.head,'center','bold');
    const words=s[1].split(' ');
    text(ctx,words.slice(0,Math.ceil(words.length/2)).join(' '),x+120,266,9,C.dark,'center');
    text(ctx,words.slice(Math.ceil(words.length/2)).join(' '),x+120,280,9,C.dark,'center');
    if(i<3) drawArrow(ctx,x+217,261,x+233,261,C.gray,1.5,6);
  });
  const k=(t/4)%1; movingDot(ctx,60,310,900,310,t,C.orange,5,4);
  text(ctx,'one instruction per loop \u2192 the machine hour-glasses through FETCH \u2192 DECODE \u2192 EXECUTE \u2192 WRITE-BACK forever',500,325,10.5,C.gray,'center');
  band(ctx,W,352,'Von Neumann in one line: program and data share one memory and one bus \u2014 the bottleneck it creates is the Von Neumann bottleneck',C.green);
  band(ctx,W,382,'Registers to name: PC (next instruction address), IR (current instruction), MAR/MDR (memory access), ACC (ALU scratchpad)',C.stroke);
},

/* 1.3 Memory hierarchy, cache and performance */
u1_memory(ctx,t,W,H){
  text(ctx,'MEMORY HIERARCHY \u2014 speed up as you climb, capacity and cost fall as you descend',W/2,24,13,C.head,'center','bold');
  const lv=[['REGISTERS','inside CPU, sub-ns','bytes',C.orange,C.ofill,340,70],
            ['CACHE (L1/L2/L3)','SRAM, few ns','KB - MB',C.stroke,C.panel,280,110],
            ['MAIN MEMORY RAM','DRAM, ~100 ns','GB',C.green,C.gfill,220,150],
            ['SECONDARY SSD/HDD','ms range','GB - TB',C.purple,C.pfill,160,190],
            ['TERTIARY / ARCHIVE','tape, cloud','TB - PB',C.gray,'#f1f5f9',100,230]];
  lv.forEach(l=>{ const [name,sp,cap,col,fill,w,y]=l;
    rrect(ctx,60+ (300-w)/2, y, w, 34, 6, fill, col, 1.5);
    text(ctx,name,60+150,y+13,10.5,col,'center','bold');
    text(ctx,sp+'  \u2022  '+cap,60+150,y+26,8.5,C.dark,'center');
  });
  drawArrow(ctx,370,90,370,240,C.red,2,7);
  text(ctx,'SLOWER',392,120,10,C.red,'center','bold');
  text(ctx,'+ cheaper',392,138,10,C.red,'center');
  text(ctx,'+ bigger',392,156,10,C.red,'center');
  drawArrow(ctx,392,240,392,90,C.green,2,7);
  text(ctx,'FASTER',415,150,10,C.green,'center','bold');
  text(ctx,'+ costlier',415,168,10,C.green,'center');
  rrect(ctx,470,50,470,110,8,C.panel,C.stroke,1.5);
  text(ctx,'CACHE MEMORY \u2014 the performance multiplier',705,68,11.5,C.head,'center','bold');
  text(ctx,'keeps COPIES of likely-needed RAM blocks close to the CPU',705,90,10.5,C.dark,'center');
  text(ctx,'locality of reference: temporal (reuse soon) + spatial (use neighbours)',705,110,10.5,C.dark,'center');
  text(ctx,'hit: found in cache \u2192 serve in ns   miss: fetch from RAM \u2192 stall',705,130,10.5,C.red,'center','bold');
  const hk=(t/2.5)%1; const hit = hk<0.9;
  circ(ctx,705,138,5,hit?C.green:C.red,null);
  text(ctx,hit?'HIT \u2192 served from L1':'MISS \u2192 block loaded from RAM (then kept)',705,148,10,hit?C.green:C.red,'center','bold');
  rrect(ctx,470,170,470,100,8,C.gfill,C.green,1.5);
  text(ctx,'WHY REGISTERS AND CACHE DECIDE SPEED',705,188,11.5,C.green,'center','bold');
  text(ctx,'CPU is 100\u00d7 faster than RAM \u2014 without cache it idles waiting',705,210,10.5,C.dark,'center');
  text(ctx,'hit ratio h: avg time = h\u00b7t_cache + (1\u2212h)\u00b7t_RAM  (memorise)',705,230,10.5,C.dark,'center');
  text(ctx,'multi-core: each core has private L1/L2, shares L3',705,250,10.5,C.gray,'center');
  band(ctx,W,290,'Hierarchy in one line: the closer to the CPU, the faster and smaller \u2014 cache hides RAM latency using locality of reference',C.green);
  band(ctx,W,320,'Memory vs storage question: RAM is volatile (loses power = loses data); SSD/HDD are non-volatile permanent storage',C.stroke);
},

/* 1.4 Motherboard and its components */
u1_board(ctx,t,W,H){
  text(ctx,'THE MOTHERBOARD \u2014 every component plugs into this printed circuit board',W/2,24,13,C.head,'center','bold');
  rrect(ctx,60,50,560,270,14,'#eef2ff',C.stroke,2.5);
  rrect(ctx,90,70,140,90,6,C.ofill,C.orange,1.5);
  text(ctx,'CPU SOCKET',160,90,10.5,C.red,'center','bold');
  text(ctx,'processor chip',160,108,9,C.dark,'center');
  text(ctx,'+ heat sink / fan',160,124,9,C.gray,'center');
  rrect(ctx,260,70,120,90,6,C.pfill,C.purple,1.5);
  text(ctx,'RAM SLOTS',320,90,10.5,C.purple,'center','bold');
  text(ctx,'DIMM: main memory',320,108,9,C.dark,'center');
  text(ctx,'(volatile)',320,124,9,C.gray,'center');
  rrect(ctx,410,70,180,90,6,C.gfill,C.green,1.5);
  text(ctx,'CHIPSET',500,90,10.5,C.green,'center','bold');
  text(ctx,'northbridge: CPU\u2194RAM',500,108,9,C.dark,'center');
  text(ctx,'southbridge: I/O traffic',500,124,9,C.dark,'center');
  rrect(ctx,90,180,140,60,6,C.panel,C.stroke,1.5);
  text(ctx,'BIOS / UEFI',160,198,10.5,C.head,'center','bold');
  text(ctx,'firmware boots the PC',160,216,9,C.gray,'center');
  rrect(ctx,260,180,120,60,6,C.panel,C.stroke,1.5);
  text(ctx,'EXPANSION SLOTS',320,198,10,C.head,'center','bold');
  text(ctx,'PCIe: GPU, NIC, SSD',320,216,9,C.gray,'center');
  rrect(ctx,410,180,180,60,6,C.panel,C.stroke,1.5);
  text(ctx,'I/O PORTS + CONNECTORS',500,198,10.5,C.head,'center','bold');
  text(ctx,'USB, HDMI, SATA, audio, LAN',500,216,9,C.gray,'center');
  text(ctx,'BUSES: address \u2022 data \u2022 control \u2014 copper traces carrying everything between sockets',340,280,11,C.stroke,'center','bold');
  text(ctx,'CMOS battery keeps clock + firmware settings alive when power is off',340,300,10,C.gray,'center');
  const dots=[[160,115],[320,115],[500,115],[160,210],[320,210],[500,210]];
  const a=(t/2.5)*2*Math.PI;
  circ(ctx,160+140*Math.cos(a),140+80*Math.sin(a)*0.9,6,C.orange,C.red,2);
  rrect(ctx,650,50,300,120,8,C.gfill,C.green,1.5);
  text(ctx,'WHAT THE MOTHERBOARD DOES',800,68,11.5,C.green,'center','bold');
  text(ctx,'hosts + interconnects ALL components',800,90,10.5,C.dark,'center');
  text(ctx,'distributes power (VRM) and clock',800,110,10.5,C.dark,'center');
  text(ctx,'form factors: ATX, micro-ATX, mini-ITX',800,130,10.5,C.dark,'center');
  text(ctx,'chipset = traffic police of the board',800,150,10.5,C.gray,'center');
  rrect(ctx,650,180,300,140,8,C.pfill,C.purple,1.5);
  text(ctx,'EXAM CHECKLIST',800,198,11.5,C.purple,'center','bold');
  text(ctx,'socket \u2022 RAM slots \u2022 chipset',800,220,10.5,C.dark,'center');
  text(ctx,'BIOS/UEFI \u2022 CMOS battery',800,238,10.5,C.dark,'center');
  text(ctx,'expansion slots \u2022 I/O ports',800,256,10.5,C.dark,'center');
  text(ctx,'buses: address, data, control',800,274,10.5,C.dark,'center');
  text(ctx,'power connectors \u2022 VRM',800,292,10.5,C.dark,'center');
  band(ctx,W,340,'Trace one boot: power \u2192 BIOS/UEFI runs POST \u2192 finds boot device \u2192 hands control to the OS loader',C.green);
},

/* 1.5 Languages and compiler vs interpreter */
u1_languages(ctx,t,W,H){
  text(ctx,'LANGUAGE GENERATIONS and COMPILER versus INTERPRETER',W/2,24,13,C.head,'center','bold');
  const lad=[['MACHINE LANGUAGE','binary 0/1 the CPU executes directly','fastest, unreadable, machine-dependent',C.orange,C.ofill],
             ['ASSEMBLY LANGUAGE','mnemonics ADD, MOV, JMP; one-to-one with machine code','needs an ASSEMBLER; still machine-specific',C.purple,C.pfill],
             ['HIGH-LEVEL LANGUAGE','C, Python, Java \u2014 human-readable, portable','needs COMPILER or INTERPRETER',C.green,C.gfill]];
  lad.forEach((r,i)=>{ const y=48+i*62;
    rrect(ctx,40,y,560,54,8,r[4],r[3],1.5);
    text(ctx,r[0],200,y+16,11.5,r[3],'center','bold');
    text(ctx,r[1],200,y+34,9.5,C.dark,'center');
    text(ctx,r[2],200,y+47,9.5,C.gray,'center');
    drawArrow(ctx,602,y+27,640,y+27,C.gray,1.5,6);
  });
  text(ctx,'translation layers \u2192',620,64,10,C.gray,'center');
  text(ctx,'closer to hardware',620,82,10,C.gray,'center');
  rrect(ctx,660,48,290,164,8,C.panel,C.stroke,1.5);
  text(ctx,'COMPILER',805,66,12,C.head,'center','bold');
  text(ctx,'translates the WHOLE program',805,88,10,C.dark,'center');
  text(ctx,'to machine code ONCE, first',805,106,10,C.dark,'center');
  text(ctx,'errors listed together; then the',805,124,10,C.dark,'center');
  text(ctx,'exe runs fast, no translator needed',805,142,10,C.dark,'center');
  text(ctx,'C, C++, Rust',805,162,10.5,C.gray,'center');
  text(ctx,'scan \u2192 parse \u2192 optimise \u2192 codegen',805,180,9.5,C.stroke,'center');
  rrect(ctx,660,222,290,124,8,C.ofill,C.orange,1.5);
  text(ctx,'INTERPRETER',805,240,12,C.red,'center','bold');
  text(ctx,'translates and runs LINE BY LINE',805,262,10,C.dark,'center');
  text(ctx,'stops at the first error; no exe file;',805,280,10,C.dark,'center');
  text(ctx,'slower each run but instant to test',805,298,10,C.dark,'center');
  text(ctx,'Python, JavaScript, MATLAB shell',805,318,10.5,C.gray,'center');
  band(ctx,W,360,'Quote line: compiler = whole-program translation before running; interpreter = on-the-fly line-by-line execution',C.green);
  band(ctx,W,390,'Assembler \u2260 compiler: the assembler only maps mnemonics 1:1 to machine code; the compiler maps a whole high-level language',C.stroke);
},

/* 2.1 Number systems and conversions */
u2_numsys(ctx,t,W,H){
  text(ctx,'NUMBER SYSTEMS \u2014 one conversion ladder, four bases',W/2,24,13,C.head,'center','bold');
  const tb=[['Decimal','10','0-9','(2457.36)\u2081\u2080'],['Binary','2','0,1','(1011.01)\u2082'],['Octal','8','0-7','(732.4)\u2088'],['Hexadecimal','16','0-9 A-F','(2F9.C)\u2081\u2086']];
  tb.forEach((r,i)=>{ const x=40+i*232;
    rrect(ctx,x,48,215,74,8,[C.panel,C.gfill,C.pfill,C.ofill][i],[C.stroke,C.green,C.purple,C.orange][i],1.5);
    text(ctx,r[0],x+107,66,12,[C.stroke,C.green,C.purple,C.orange][i],'center','bold');
    text(ctx,'base '+r[1]+' \u2022 digits '+r[2],x+107,86,10,C.dark,'center');
    text(ctx,r[3],x+107,104,11,C.dark,'center','bold');
  });
  text(ctx,'value = \u03a3 digit \u00d7 base^position   (position counted left of the point, from 0)',500,138,11,C.gray,'center');
  rrect(ctx,40,158,460,120,8,C.gfill,C.green,1.5);
  text(ctx,'TO / FROM DECIMAL',270,176,11.5,C.green,'center','bold');
  text(ctx,'other base \u2192 decimal: multiply each digit by base^position, add',270,196,10,C.dark,'center');
  text(ctx,'1011\u2082 = 1\u00b78 + 0\u00b74 + 1\u00b72 + 1\u00b71 = 11\u2081\u2080',270,214,10.5,C.dark,'center','bold');
  text(ctx,'decimal \u2192 other base: DIVIDE-REMAINDER (integer part),',270,234,10,C.dark,'center');
  text(ctx,'multiply-fraction (fraction part); read remainders UPWARDS',270,250,10,C.dark,'center');
  text(ctx,'13\u2081\u2080 = 1101\u2082  (13/2=6 r1, 6/2=3 r0, 3/2=1 r1, 1/2=0 r1)',270,268,10.5,C.dark,'center','bold');
  rrect(ctx,520,158,440,120,8,C.pfill,C.purple,1.5);
  text(ctx,'BASE \u2194 BASE SHORTCUTS',740,176,11.5,C.purple,'center','bold');
  text(ctx,'binary \u2194 octal: group in 3 bits  (11 011 010 \u2194 3 3 2)',740,196,10,C.dark,'center');
  text(ctx,'binary \u2194 hex: group in 4 bits  (1101 1010 \u2194 D A)',740,214,10,C.dark,'center');
  text(ctx,'octal \u2194 hex: go through binary as the bridge',740,232,10,C.dark,'center');
  text(ctx,'octal digit = exactly 3 bits; hex digit = exactly 4 bits',740,250,10,C.red,'center','bold');
  const k=(t/3)%1; movingDot(ctx,60,296,940,296,t,C.orange,5,3);
  rrect(ctx,240,310,520,44,8,C.panel,C.stroke,1.5);
  text(ctx,'worked chain: (245)\u2081\u2080 = 11110101\u2082 = F5\u2081\u2086 = 365\u2088  \u2014 one number, four costumes',500,332,12,C.head,'center','bold');
  band(ctx,W,382,'Marks recipe: show the division-remainder column with base, quotient and remainder rows \u2014 the column IS the answer',C.green);
},

/* 2.2 Binary arithmetic and signed representations */
u2_binary(ctx,t,W,H){
  text(ctx,'BINARY ARITHMETIC and SIGNED NUMBERS \u2014 1\u2019s and 2\u2019s complement',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,48,300,120,8,C.panel,C.stroke,1.5);
  text(ctx,'ADDITION RULES',190,66,11.5,C.head,'center','bold');
  text(ctx,'0+0=0   0+1=1   1+0=1   1+1=10 (carry 1)',190,88,10.5,C.dark,'center');
  text(ctx,'1+1+1=11 (sum 1, carry 1)',190,106,10.5,C.dark,'center');
  text(ctx,'  1 0 1 1',190,128,12,C.dark,'center','bold');
  text(ctx,'+ 0 1 1 0  =  1 0 0 0 1',190,148,12,C.dark,'center','bold');
  rrect(ctx,360,48,300,120,8,C.ofill,C.orange,1.5);
  text(ctx,'1\u2019S COMPLEMENT',510,66,11.5,C.red,'center','bold');
  text(ctx,'flip every bit: 1011 \u2192 0100',510,88,10.5,C.dark,'center');
  text(ctx,'subtraction: add the complement,',510,106,10.5,C.dark,'center');
  text(ctx,'then add the end-around carry back',510,124,10.5,C.dark,'center');
  text(ctx,'two zeros (\u00b10), awkward hardware',510,142,10.5,C.gray,'center');
  rrect(ctx,680,48,270,120,8,C.gfill,C.green,1.5);
  text(ctx,'2\u2019S COMPLEMENT',815,66,11.5,C.green,'center','bold');
  text(ctx,'flip every bit, then ADD 1',815,88,10.5,C.dark,'center');
  text(ctx,'1011 \u2192 0100 + 1 = 0101',815,106,10.5,C.dark,'center','bold');
  text(ctx,'one zero; subtraction = addition',815,124,10.5,C.dark,'center');
  text(ctx,'of the 2\u2019s complement \u2014 discard carry',815,142,10.5,C.gray,'center');
  const steps=[['+7  = 0111','\u22127 in 1\u2019s = 1000','\u22127 in 2\u2019s = 1001'],
               ['7 \u2212 5:','  0111 + (2\u2019s of 0101 = 1011)',' = (1)0010 \u2192 discard carry \u2192 0010 = +2'],
               ['5 \u2212 7:','  0101 + (2\u2019s of 0111 = 1001)',' = 1110 \u2192 negative \u2192 take 2\u2019s again \u2192 0010 = \u22122']];
  steps.forEach((s,i)=>{ const y=186+i*40;
    rrect(ctx,40,y,920,34,8,i===0?C.panel:(i===1?C.gfill:C.ofill),i===0?C.stroke:(i===1?C.green:C.orange),1.3);
    text(ctx,s[0],150,y+17,11,C.dark,'center','bold');
    text(ctx,s[1],480,y+17,11,C.dark,'center');
    text(ctx,s[2],810,y+17,11,i===1?C.green:C.red,'center','bold');
  });
  const k=(t/3)%1; movingDot(ctx,60,320,940,320,t,C.orange,5,3);
  band(ctx,W,340,'Sign bit = the leading bit: 0 positive, 1 negative; 8-bit 2\u2019s complement range = \u2212128 to +127 (asymmetric!)',C.green);
  band(ctx,W,370,'Overflow: adding two positives yields a negative sign bit (or vice versa) \u2014 the answer no longer fits the word size',C.stroke);
},

/* 2.3 ASCII, Unicode and memory representation */
u2_ascii(ctx,t,W,H){
  text(ctx,'CHARACTER ENCODING \u2014 ASCII, Unicode, and how data sits in memory',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,48,450,130,8,C.panel,C.stroke,1.5);
  text(ctx,'ASCII (7-bit \u2192 128 codes; stored in 1 byte)',265,66,11.5,C.head,'center','bold');
  text(ctx,'A=65, B=66 \u2026 Z=90   (add 32 for lowercase: a=97)',265,88,10.5,C.dark,'center');
  text(ctx,'0..9 = 48..57  \u2022  space = 32  \u2022  Enter = 13',265,106,10.5,C.dark,'center');
  text(ctx,'extended ASCII uses the 8th bit \u2192 256 codes',265,124,10.5,C.dark,'center');
  text(ctx,'\u201cHi!\u201d = 72, 105, 33  \u2192  01001000 01101001 00100001',265,146,10.5,C.green,'center','bold');
  rrect(ctx,510,48,450,130,8,C.pfill,C.purple,1.5);
  text(ctx,'UNICODE \u2014 one code for every script',735,66,11.5,C.purple,'center','bold');
  text(ctx,'code points U+0000 .. U+10FFFF (1.1M+ slots)',735,88,10.5,C.dark,'center');
  text(ctx,'first 128 = ASCII (backward compatible)',735,106,10.5,C.dark,'center');
  text(ctx,'UTF-8: 1 byte ASCII, 2-4 bytes for others',735,124,10.5,C.dark,'center');
  text(ctx,'UTF-16, UTF-32: fixed wider units',735,142,10.5,C.dark,'center');
  text(ctx,'Devanagari \u0915 = U+0915 \u2014 variable length keeps ASCII compact',735,162,10,C.gray,'center');
  rrect(ctx,40,196,920,110,8,C.gfill,C.green,1.5);
  text(ctx,'DATA IN MEMORY \u2014 everything is bits, the TYPE tells the CPU how to read them',500,214,11.5,C.green,'center','bold');
  text(ctx,'int 42 = 00101010 \u2022 char H = 01001000 \u2022 float uses sign, exponent, mantissa fields',500,236,10.5,C.dark,'center');
  text(ctx,'byte = 8 bits; word = CPU\u2019s natural chunk (32/64 bit); little-endian stores low byte first',500,256,10.5,C.dark,'center');
  text(ctx,'text file: ASCII/UTF-8 bytes \u2022 image: pixel RGB triples \u2022 sound: sampled amplitudes',500,276,10.5,C.dark,'center');
  text(ctx,'units: 8 bits = 1 B, 1024 B = 1 KB, 1024 KB = 1 MB, 1024 MB = 1 GB',500,294,10.5,C.dark,'center');
  const k=(t/4)%1;
  text(ctx,'SAME BITS, DIFFERENT TYPE, DIFFERENT MEANING \u2014 that is why the declaration matters',500,325,11,C.purple,'center','bold');
  band(ctx,W,352,'One-liner: ASCII is a 7-bit English code inside a byte; Unicode assigns a number to every character of every language',C.green);
  band(ctx,W,382,'Bit-vs-Byte trap: internet speed is in bits per second, storage size is in bytes \u2014 factor of 8',C.stroke);
},

/* 3.1 Software types and OS objectives */
u3_software(ctx,t,W,H){
  text(ctx,'SOFTWARE MAP and the OBJECTIVES OF AN OPERATING SYSTEM',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,48,440,150,8,C.panel,C.stroke,1.5);
  text(ctx,'SYSTEM SOFTWARE',260,66,12,C.head,'center','bold');
  text(ctx,'operates and manages the machine itself',260,86,10,C.dark,'center');
  text(ctx,'\u2022 OS (Windows, Linux, macOS, Android)',260,106,10,C.dark,'center');
  text(ctx,'\u2022 language translators: compiler, interpreter, assembler',260,124,10,C.dark,'center');
  text(ctx,'\u2022 device drivers \u2022 firmware \u2022 utilities (defrag, backup)',260,142,10,C.dark,'center');
  text(ctx,'sits closest to the hardware; user rarely touches it directly',260,166,10,C.gray,'center');
  rrect(ctx,510,48,450,150,8,C.gfill,C.green,1.5);
  text(ctx,'APPLICATION SOFTWARE',735,66,12,C.green,'center','bold');
  text(ctx,'performs the user\u2019s actual task',735,86,10,C.dark,'center');
  text(ctx,'\u2022 general purpose: word processor, browser, spreadsheet',735,106,10,C.dark,'center');
  text(ctx,'\u2022 application-specific: payroll, reservation, billing',735,124,10,C.dark,'center');
  text(ctx,'\u2022 user-written: your own C programs',735,142,10,C.dark,'center');
  text(ctx,'packaged vs tailored vs custom \u2014 classify then give one example each',735,166,10,C.gray,'center');
  rrect(ctx,170,215,660,120,8,C.ofill,C.orange,1.5);
  text(ctx,'OBJECTIVES OF AN OPERATING SYSTEM',500,233,12,C.red,'center','bold');
  text(ctx,'1. convenience: hide raw hardware behind a clean interface (system calls, GUI)',500,254,10.5,C.dark,'center');
  text(ctx,'2. efficiency: share CPU, memory and devices among competing programs',500,272,10.5,C.dark,'center');
  text(ctx,'3. control: enforce access, protect processes from each other, manage files',500,290,10.5,C.dark,'center');
  text(ctx,'4. evolution: load new drivers and services without replacing the machine',500,308,10.5,C.dark,'center');
  band(ctx,W,352,'Firmware = software burned into hardware (BIOS/UEFI) \u2014 the boot glue between hardware and OS',C.orange);
  band(ctx,W,382,'Utility \u2260 application: utilities maintain the system (antivirus, disk cleanup); applications serve the user\u2019s task',C.stroke);
},

/* 3.2 Types of operating systems */
u3_ostypes(ctx,t,W,H){
  text(ctx,'TYPES OF OPERATING SYSTEMS \u2014 pick the type by its workload',W/2,24,13,C.head,'center','bold');
  const rows=[['BATCH','jobs queued and run in groups; no interaction while running','payroll, bank statement printing, old mainframes','throughput \u2191, turnaround \u2191',C.panel,C.stroke],
              ['TIME-SHARING','CPU time sliced among users; each feels exclusive','university lab, early Unix servers','response time \u2193, fair sharing',C.gfill,C.green],
              ['DISTRIBUTED','many networked computers act as one system','cloud clusters, SETI-style grids','resource sharing, fault tolerance',C.pfill,C.purple],
              ['REAL-TIME','answers inside a hard deadline; late = failure','airbag controller, pacemaker, plant control','deterministic timing, not raw speed',C.ofill,C.orange]];
  rows.forEach((r,i)=>{ const y=48+i*68;
    rrect(ctx,40,y,920,60,8,r[4],r[5],1.5);
    circ(ctx,70,y+30,14,r[5],C.paper,2); text(ctx,String(i+1),70,y+30,12,C.paper,'center','bold');
    text(ctx,r[0],200,y+20,12,r[5],'center','bold');
    text(ctx,r[1],430,y+20,10,C.dark,'center');
    text(ctx,r[2],790,y+20,10,C.gray,'center');
    text(ctx,r[3],200,y+42,10,C.dark,'center');
    text(ctx,'\u201c'+r[1].split(' ').slice(0,4).join(' ')+'\u201d',430,y+42,9,C.gray,'center');
  });
  const k=(t/4)%1; movingDot(ctx,60,330,940,330,t,C.orange,5,4);
  text(ctx,'also on the syllabus: multiprogramming (many jobs resident), multitasking, embedded OS (single device, tiny)',500,345,10.5,C.gray,'center');
  band(ctx,W,370,'Exam pattern: given an application, name the OS type and defend it in one line \u2014 payrol = batch, airbag = hard real-time',C.green);
  band(ctx,W,398,'Hard vs soft real-time: missing a hard deadline is system failure (airbag); a soft deadline only degrades quality (video stream)',C.stroke);
},

/* 3.3 Process, memory management, UI and file systems */
u3_osfunctions(ctx,t,W,H){
  text(ctx,'OS FUNCTIONS \u2014 process states, memory management, UI and file systems',W/2,24,13,C.head,'center','bold');
  const st=[['NEW','admitted'],['READY','waiting for CPU'],['RUNNING','on the CPU now'],['WAITING','I/O or event'],['TERMINATED','finished']];
  const px=[80,280,480,680,880];
  st.forEach((s,i)=>{ rrect(ctx,px[i]-60,60,120,44,8,i===2?C.ofill:C.panel,i===2?C.orange:C.stroke,1.5);
    text(ctx,s[0],px[i],78,11,i===2?C.orange:C.head,'center','bold');
    text(ctx,s[1],px[i],94,8.5,C.gray,'center'); });
  drawArrow(ctx,140,82,220,82,C.green,1.5,6); drawArrow(ctx,340,82,420,82,C.green,1.5,6);
  drawArrow(ctx,420,110,340,110,C.orange,1.5,6);
  drawArrow(ctx,540,82,620,82,C.red,1.5,6); drawArrow(ctx,620,110,540,110,C.orange,1.5,6);
  drawArrow(ctx,740,82,820,82,C.gray,1.5,6);
  text(ctx,'RUNNING \u2192 READY = preempted (quantum expired) \u2022 RUNNING \u2192 WAITING = requests I/O',500,135,10,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,140,82,820,82,t,C.purple,5,3);
  rrect(ctx,40,160,460,140,8,C.gfill,C.green,1.5);
  text(ctx,'MEMORY MANAGEMENT',270,178,11.5,C.green,'center','bold');
  text(ctx,'keeps track of every byte; allocates and frees',270,198,10,C.dark,'center');
  text(ctx,'paging: memory split into fixed frames, process',270,218,10,C.dark,'center');
  text(ctx,'into equal pages \u2014 no external fragmentation',270,236,10,C.dark,'center');
  text(ctx,'segmentation: logical blocks of varying size',270,254,10,C.dark,'center');
  text(ctx,'virtual memory: disk extends RAM; page fault',270,272,10,C.red,'center','bold');
  text(ctx,'= needed page not in RAM \u2192 OS swaps it in',270,288,10,C.gray,'center');
  rrect(ctx,520,160,440,140,8,C.pfill,C.purple,1.5);
  text(ctx,'USER INTERFACE + FILE SYSTEMS',740,178,11.5,C.purple,'center','bold');
  text(ctx,'CLI: commands typed, precise, scriptable, fast',740,198,10,C.dark,'center');
  text(ctx,'GUI: windows/icons/menus/pointer, learnable',740,216,10,C.dark,'center');
  text(ctx,'file system = how the OS names, stores, finds files',740,236,10,C.dark,'center');
  text(ctx,'Windows: NTFS \u2022 Linux: ext4 \u2022 macOS: APFS',740,254,10,C.dark,'center','bold');
  text(ctx,'hierarchical tree; path names; permissions',740,272,10,C.gray,'center');
  text(ctx,'CLI wins for automation, GUI wins for discovery',740,290,10,C.gray,'center');
  band(ctx,W,320,'Five-state lifecycle is the diagram to draw: NEW \u2192 READY \u2192 RUNNING \u2192 (WAITING \u2194) \u2192 TERMINATED',C.green);
  band(ctx,W,350,'Scheduler pairs: long-term (admits jobs), short-term (picks next CPU job), medium-term (swaps out); FCFS, SJF, Round Robin',C.stroke);
},

/* 4.1 Networks, benefits and transmission media */
u4_basics(ctx,t,W,H){
  text(ctx,'COMPUTER NETWORKS \u2014 why connect, and what carries the bits',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,48,300,140,8,C.gfill,C.green,1.5);
  text(ctx,'A NETWORK = 2+ devices linked',190,66,11,C.green,'center','bold');
  text(ctx,'to share resources and data',190,84,10.5,C.dark,'center');
  text(ctx,'benefits: file sharing \u2022 printer sharing',190,106,10,C.dark,'center');
  text(ctx,'central backup \u2022 email & messaging',190,124,10,C.dark,'center');
  text(ctx,'cost cuts \u2022 scalable growth',190,142,10,C.dark,'center');
  text(ctx,'client \u2194 server: request \u2192 response',190,166,10,C.gray,'center');
  rrect(ctx,360,48,290,140,8,C.panel,C.stroke,1.5);
  text(ctx,'GUIDED MEDIA (wires)',505,66,11.5,C.head,'center','bold');
  text(ctx,'twisted pair: cheap LAN runs, ~100 m',505,88,10,C.dark,'center');
  text(ctx,'coaxial: TV, older LANs, better shielding',505,106,10,C.dark,'center');
  text(ctx,'fibre optic: light pulses, Gbps+, long haul,',505,124,10,C.dark,'center');
  text(ctx,'immune to EMI \u2014 backbone of the internet',505,142,10,C.dark,'center');
  text(ctx,'bandwidth order: fibre > coax > twisted pair',505,166,10,C.red,'center','bold');
  rrect(ctx,670,48,290,140,8,C.ofill,C.orange,1.5);
  text(ctx,'UNGUIDED MEDIA (air)',815,66,11.5,C.red,'center','bold');
  text(ctx,'radio: Wi-Fi (2.4/5 GHz), Bluetooth',815,88,10,C.dark,'center');
  text(ctx,'microwave: line-of-sight links',815,106,10,C.dark,'center');
  text(ctx,'satellite: wide coverage, latency',815,124,10,C.dark,'center');
  text(ctx,'infrared: short range, line of sight',815,142,10,C.dark,'center');
  text(ctx,'no physical path; security needs encryption',815,166,10,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,80,215,920,215,t,C.orange,5,3);
  rrect(ctx,200,235,600,54,8,C.panel,C.stroke,1.5);
  text(ctx,'data transmission = sender \u2192 signal \u2192 medium \u2192 receiver,  with bandwidth (bps) and latency (delay) as the two budgets',500,255,11,C.head,'center','bold');
  text(ctx,'serial (bit by bit, long distance) vs parallel (many wires, short runs); simplex, half-duplex, full-duplex',500,273,10,C.gray,'center');
  band(ctx,W,320,'Compare-media answer: state bandwidth, distance, cost and interference resistance for each \u2014 four columns, one line each',C.green);
  band(ctx,W,350,'Fibre beats copper on ALL four except unit cost \u2014 that sentence alone is a two-mark answer',C.stroke);
},

/* 4.2 Network scale, topologies and protocols intro */
u4_topologies(ctx,t,W,H){
  text(ctx,'NETWORK TYPES AND TOPOLOGIES \u2014 scale first, shape second',W/2,24,13,C.head,'center','bold');
  const sc=[['LAN','room / building, owned by one org, Ethernet + Wi-Fi','office lab'],
            ['MAN','city scale, links campuses or offices, fibre rings','metro cable network'],
            ['WAN','country / world, leased lines + internet backbone','the internet itself']];
  sc.forEach((s,i)=>{ const x=40+i*310;
    rrect(ctx,x,46,290,70,8,[C.gfill,C.panel,C.pfill][i],[C.green,C.stroke,C.purple][i],1.5);
    text(ctx,s[0],x+145,64,12,[C.green,C.stroke,C.purple][i],'center','bold');
    text(ctx,s[1].split(',').slice(0,2).join(','),x+145,84,9.5,C.dark,'center');
    text(ctx,s[1].split(',').slice(2).join(','),x+145,98,9.5,C.dark,'center');
    text(ctx,'example: '+s[2],x+145,112,9,C.gray,'center');
  });
  drawArrow(ctx,330,81,360,81,C.gray,1.5,6); drawArrow(ctx,640,81,670,81,C.gray,1.5,6);
  text(ctx,'scale grows \u2192',495,66,9.5,C.gray,'center');
  const top=[['BUS','single backbone, terminators at ends','one cable fault kills all; cheap',C.stroke,C.panel],
             ['RING','each node has exactly 2 neighbours, token passes','a break breaks the loop; orderly',C.green,C.gfill],
             ['STAR','all nodes wired to a central switch','switch dies = net dies; easy to manage',C.orange,C.ofill],
             ['MESH','every node linked to many others','most reliable, most cabling (n(n\u22121)/2 links)',C.purple,C.pfill]];
  top.forEach((tp,i)=>{ const x=40+(i%2)*480, y=140+Math.floor(i/2)*110;
    rrect(ctx,x,y,455,100,8,tp[4],tp[3],1.5);
    text(ctx,tp[0],x+50,y+22,12,tp[3],'center','bold');
    text(ctx,tp[1].split(',')[0],x+250,y+22,10,C.dark,'center');
    text(ctx,tp[1].split(',')[1],x+250,y+38,10,C.dark,'center');
    text(ctx,tp[2],x+250,y+60,10,C.red,'center');
    const cx=x+50, cy=y+68;
    if(i===0){ ctx.strokeStyle=tp[3];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx-38,cy);ctx.lineTo(cx+38,cy);ctx.stroke();
      for(let j=-1;j<=1;j++) circ(ctx,cx+j*30,cy,7,C.paper,tp[3],2); }
    if(i===1){ ctx.strokeStyle=tp[3];ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,26,0,2*Math.PI);ctx.stroke();
      for(let j=0;j<4;j++){ const a=j*Math.PI/2+ (t%2)*0.0; circ(ctx,cx+26*Math.cos(a),cy+26*Math.sin(a),6,C.paper,tp[3],2);} }
    if(i===2){ ctx.strokeStyle=tp[3];ctx.lineWidth=1.5;
      for(let j=0;j<4;j++){ const a=-Math.PI/2 + j*Math.PI/4;
        ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+34*Math.cos(a),cy+34*Math.sin(a));ctx.stroke();
        circ(ctx,cx+34*Math.cos(a),cy+34*Math.sin(a),5,C.paper,tp[3],2);}
      circ(ctx,cx,cy,8,C.orange,C.red,2); }
    if(i===3){ ctx.strokeStyle=tp[3];ctx.lineWidth=1.5;
      const pts=[[0,-24],[24,0],[-24,0],[0,24]];
      pts.forEach((p1)=>pts.forEach((p2)=>{ if(p1!==p2){ctx.beginPath();ctx.moveTo(cx+p1[0],cy+p1[1]);ctx.lineTo(cx+p2[0],cy+p2[1]);ctx.stroke();}}));
      pts.forEach(p=>circ(ctx,cx+p[0],cy+p[1],5,C.paper,tp[3],2)); }
  });
  band(ctx,W,370,'Topology one-liners: bus cheap-fragile, ring token-orderly, star central-easy (today\u2019s default), mesh redundant-expensive',C.green);
  band(ctx,W,398,'Protocol = the agreed rule set (who talks when, packet format) \u2014 TCP/IP is the internet\u2019s protocol family',C.stroke);
},

/* 4.3 Network devices */
u4_devices(ctx,t,W,H){
  text(ctx,'NETWORK DEVICES \u2014 what each box actually does to your packet',W/2,24,13,C.head,'center','bold');
  const dev=[['MODEM','modulates digital \u2194 analog over a carrier line','your home\u2019s door to the ISP'],
             ['HUB','dumb repeater: broadcasts to EVERY port','one collision domain; obsolete'],
             ['SWITCH','learns MAC addresses, forwards to the right port','each port = own collision domain'],
             ['ROUTER','routes packets between networks by IP','joins LAN \u2194 internet; default gateway'],
             ['GATEWAY','translates between different protocols/architectures','mail bridge, IoT\u2194cloud translator']];
  dev.forEach((d,i)=>{ const x=40+i*188;
    rrect(ctx,x,48,172,110,8,[C.panel,C.ofill,C.gfill,C.pfill,C.panel][i],[C.stroke,C.orange,C.green,C.purple,C.stroke][i],1.5);
    circ(ctx,x+86,72,16,[C.stroke,C.orange,C.green,C.purple,C.stroke][i],C.paper,2);
    text(ctx,String(i+1),x+86,72,12,C.paper,'center','bold');
    text(ctx,d[0],x+86,104,11.5,[C.stroke,C.orange,C.green,C.purple,C.stroke][i],'center','bold');
    const w1=d[1].split(' ').slice(0,4).join(' '); const w2=d[1].split(' ').slice(4,8).join(' ');
    text(ctx,w1,x+86,124,9,C.dark,'center'); text(ctx,w2,x+86,138,9,C.dark,'center');
    text(ctx,d[2].split(' ').slice(0,3).join(' '),x+86,152,8.5,C.gray,'center');
  });
  const k=(t/6)%1; const stage=Math.floor(k*5); const xs=[126,314,502,690,878];
  circ(ctx,xs[stage],60,7,C.orange,C.red,2);
  text(ctx,'packet hop: modem \u2192 switch (inside LAN) \u2192 router (across networks) \u2192 gateway (across worlds)',500,190,11,C.head,'center','bold');
  rrect(ctx,40,210,460,110,8,C.gfill,C.green,1.5);
  text(ctx,'HUB vs SWITCH (the classic comparison)',270,228,11.5,C.green,'center','bold');
  text(ctx,'hub: layer 1, floods every bit, collisions pile up',270,250,10,C.dark,'center');
  text(ctx,'switch: layer 2, MAC table, one conversation per port',270,268,10,C.dark,'center');
  text(ctx,'router: layer 3, IP addresses, chooses best path',270,286,10,C.red,'center','bold');
  text(ctx,'repeaters extend range; bridges join two LAN segments',270,304,10,C.gray,'center');
  rrect(ctx,520,210,440,110,8,C.pfill,C.purple,1.5);
  text(ctx,'WIRELESS NETWORKING',740,228,11.5,C.purple,'center','bold');
  text(ctx,'Wi-Fi (802.11 a/b/g/n/ac/ax): access point replaces the wire',740,250,10,C.dark,'center');
  text(ctx,'Bluetooth: personal area, 10 m, low power',740,268,10,C.dark,'center');
  text(ctx,'cellular 4G/5G: wide-area mobile broadband',740,286,10,C.dark,'center');
  text(ctx,'security: WPA2/WPA3 encryption is mandatory',740,304,10,C.gray,'center');
  band(ctx,W,340,'Memory hook: hub shouts, switch whispers to one, router reads the address and changes networks, gateway translates languages',C.green);
},

/* 4.4 Internet, IP, protocols and client-server */
u4_internet(ctx,t,W,H){
  text(ctx,'THE INTERNET STACK \u2014 IP address, protocols, DNS, and the client-server dance',W/2,24,13,C.head,'center','bold');
  rrect(ctx,40,48,280,120,8,C.ofill,C.orange,1.5);
  text(ctx,'IP ADDRESS',180,66,12,C.red,'center','bold');
  text(ctx,'IPv4: 32 bits = four 0-255 numbers',180,88,10,C.dark,'center');
  text(ctx,'192.168.1.10',180,106,12,C.dark,'center','bold');
  text(ctx,'IPv6: 128 bits, hex colon groups',180,126,10,C.dark,'center');
  text(ctx,'public (world) vs private (LAN)',180,144,10,C.dark,'center');
  rrect(ctx,340,48,600,120,8,C.panel,C.stroke,1.5);
  const pr=[['TCP','reliable, ordered, connection-based \u2014 web, email, file transfer'],
            ['UDP','fast, no guarantees, connectionless \u2014 video calls, games, DNS queries'],
            ['HTTP/HTTPS','web page request and response; HTTPS adds TLS encryption'],
            ['FTP','file upload/download between client and server'],
            ['DNS','translates names (google.com) into IP addresses \u2014 the phonebook'],
            ['URL','address of a resource: protocol + domain + path']];
  pr.forEach((p,i)=>{ const col=i%2, row=Math.floor(i/2); const x=360+col*295, y=60+row*34;
    text(ctx,p[0],x+38,y,10.5,C.head,'center','bold');
    text(ctx,p[1],x+180,y,8.6,C.dark,'center');
  });
  text(ctx,'DNS + TCP + HTTP together fetch this page',637,162,10,C.gray,'center');
  const steps=[['YOU type www.example.com','browser needs the server\u2019s IP'],
               ['DNS lookup','resolver returns 93.184.216.34'],
               ['TCP handshake + HTTP GET','connection opens, page requested'],
               ['Server responds','HTML, CSS, images stream back and render']];
  steps.forEach((s,i)=>{ const y=190+i*44;
    rrect(ctx,60,y,560,38,8,i%2?C.gfill:C.panel,i%2?C.green:C.stroke,1.5);
    circ(ctx,88,y+19,13,i%2?C.green:C.stroke,C.paper,2); text(ctx,String(i+1),88,y+19,11,C.paper,'center','bold');
    text(ctx,s[0],260,y+15,10.5,C.dark,'center','bold');
    text(ctx,s[1],260,y+29,9.5,C.gray,'center');
    drawArrow(ctx,340,y+19,360,y+19,C.gray,1.2,5);
  });
  rrect(ctx,700,190,240,150,8,C.pfill,C.purple,1.5);
  text(ctx,'CLIENT-SERVER MODEL',820,208,11.5,C.purple,'center','bold');
  const a=(t/2)*2*Math.PI;
  circ(ctx,770,265,20,C.paper,C.stroke,2); text(ctx,'C',770,265,12,C.stroke,'center','bold');
  circ(ctx,870,265,20,C.paper,C.orange,2); text(ctx,'S',870,265,12,C.red,'center','bold');
  ctx.strokeStyle=C.purple;ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(790,258+6*Math.sin(a));ctx.lineTo(850,258+6*Math.sin(a));ctx.stroke();
  text(ctx,'request \u2192',820,250,9,C.stroke,'center','bold');
  text(ctx,'\u2190 response',820,282,9,C.orange,'center','bold');
  text(ctx,'server waits, client asks',820,308,9.5,C.dark,'center');
  text(ctx,'many clients, one service',820,324,9.5,C.dark,'center');
  band(ctx,W,362,'DNS is UDP-powered speed with TCP fallback; HTTPS = HTTP wrapped in TLS encryption (the padlock in the browser)',C.green);
  band(ctx,W,392,'Protocol mnemonic: TCP trusts, UDP rushes, HTTP speaks web, FTP moves files, DNS names, URL addresses',C.stroke);
},

/* 5.1 IoT concept, architecture and applications */
u5_iot(ctx,t,W,H){
  text(ctx,'INTERNET OF THINGS \u2014 sensing the world, then acting on it',W/2,24,13,C.head,'center','bold');
  const layers=[['APPLICATION LAYER','dashboards, mobile apps, alerts \u2014 what the user sees',C.pfill,C.purple],
                ['DATA / CLOUD LAYER','stores, analyses, machine learning on the collected data',C.ofill,C.orange],
                ['NETWORK LAYER','Wi-Fi, 4G/5G, LoRa, Bluetooth \u2014 carries the data up',C.gfill,C.green],
                ['PERCEPTION LAYER','sensors + actuators: temperature, motion, cameras, valves',C.panel,C.stroke]];
  layers.forEach((l,i)=>{ const y=48+i*56;
    rrect(ctx,40,y,520,48,8,l[2],l[3],1.5);
    text(ctx,l[0],170,y+17,11,l[3],'center','bold');
    text(ctx,l[1],320,y+17,9.5,C.dark,'center');
    text(ctx,'data \u2191',580,y+17,9.5,C.gray,'center');
    text(ctx,'commands \u2193',585,y+33,9.5,C.gray,'center');
  });
  drawArrow(ctx,600,230,620,66,C.green,2,7);
  drawArrow(ctx,640,66,660,230,C.orange,2,7);
  text(ctx,' sensed data flows UP; decisions flow back DOWN as actuator commands',760,150,10.5,C.dark,'center','bold');
  const apps=[['SMART HOME','lights, locks, thermostat from an app'],['SMART CITY','traffic signals, smart parking, air quality'],
              ['HEALTHCARE','wearables, remote patient monitoring'],['INDUSTRY 4.0','machine health, predictive maintenance']];
  apps.forEach((a,i)=>{ const x=40+i*232;
    rrect(ctx,x,290,215,60,8,i%2?C.gfill:C.panel,i%2?C.green:C.stroke,1.5);
    text(ctx,a[0],x+107,308,11,i%2?C.green:C.head,'center','bold');
    text(ctx,a[1].split(',')[0],x+107,326,9.5,C.dark,'center');
    text(ctx,a[1].split(',')[1],x+107,340,9.5,C.dark,'center');
  });
  band(ctx,W,368,'IoT = everyday objects fitted with sensors, software and network connectivity so they collect and exchange data without human help',C.green);
  band(ctx,W,398,'Chain to quote: sense \u2192 send \u2192 store \u2192 analyse \u2192 act \u2014 each arrow is one layer of the architecture',C.stroke);
},

/* 5.2 Cybersecurity CIA triad and threats */
u5_cyber(ctx,t,W,H){
  text(ctx,'CYBER SECURITY \u2014 the CIA triad, the threat list, and the countermeasures',W/2,24,13,C.head,'center','bold');
  const tri=[['CONFIDENTIALITY','only authorised eyes see the data','encryption, access control',C.stroke,C.panel,60],
             ['INTEGRITY','data is not altered without detection','hashes, digital signatures',C.green,C.gfill,380],
             ['AVAILABILITY','systems respond when needed','backups, redundancy, DDoS shields',C.orange,C.ofill,700]];
  tri.forEach((tr,i)=>{ const [name,def,cm,col,fill,x]=tr;
    rrect(ctx,x,48,240,110,8,fill,col,1.5);
    text(ctx,name,x+120,68,11.5,col,'center','bold');
    text(ctx,def.split(' ').slice(0,5).join(' '),x+120,90,9.5,C.dark,'center');
    text(ctx,def.split(' ').slice(5).join(' '),x+120,104,9.5,C.dark,'center');
    text(ctx,'countermeasures \u2192',x+120,126,9.5,C.gray,'center');
    text(ctx,cm,x+120,142,9.5,col,'center','bold');
  });
  const rows=[['MALWARE','virus, worm, trojan, ransomware','antivirus, updates, no unknown downloads'],
              ['PHISHING','fake mails/sites harvesting credentials','verify sender, 2FA, never share OTPs'],
              ['MAN-IN-MIDDLE','attacker reads traffic in transit','HTTPS/TLS encryption, VPN'],
              ['SQL INJECTION','malicious input rewrites database queries','parameterised queries, input validation'],
              ['DDOS','flooding a service until it collapses','rate limiting, CDNs, traffic scrubbing']];
  rows.forEach((r,i)=>{ const y=176+i*36;
    rrect(ctx,40,y,920,30,6,i%2?C.ofill:C.panel,i%2?C.orange:C.stroke,1.3);
    text(ctx,r[0],120,y+15,10.5,i%2?C.orange:C.head,'center','bold');
    text(ctx,r[1],430,y+15,10,C.dark,'center');
    text(ctx,r[2],800,y+15,10,C.green,'center');
  });
  text(ctx,'THREAT',120,168,9.5,C.gray,'center'); text(ctx,'HOW IT WORKS',430,168,9.5,C.gray,'center');
  text(ctx,'COUNTERMEASURE',800,168,9.5,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,60,352,940,352,t,C.red,5,3);
  band(ctx,W,352,'CIA in one breath: keep it secret (C), keep it correct (I), keep it available (A) \u2014 every threat attacks one of the three',C.green);
  band(ctx,W,382,'2FA = something you know (password) plus something you have (phone) or are (biometric) \u2014 weakest link is always the human',C.stroke);
},

/* 5.3 AI, agents and machine learning paradigms */
u5_aiml(ctx,t,W,H){
  text(ctx,'AI AGENTS and MACHINE LEARNING \u2014 the sense-think-act loop and three ways to learn',W/2,24,13,C.head,'center','bold');
  const loop=[['SENSE','cameras, mic, text input'],['THINK','model decides the action'],['ACT','reply, move, click'],['LEARN','reward/error updates the model']];
  loop.forEach((s,i)=>{ const x=50+i*235;
    rrect(ctx,x,48,215,56,8,i%2?C.gfill:C.panel,i%2?C.green:C.stroke,1.5);
    text(ctx,s[0],x+107,68,12,i%2?C.green:C.head,'center','bold');
    text(ctx,s[1],x+107,86,9.5,C.dark,'center');
    drawArrow(ctx,x+217,76,x+233,76,C.gray,1.5,6);
  });
  drawArrow(ctx,900,110,900,130,C.gray,1.5,6);
  text(ctx,'the agent loop closes \u2014 experience feeds back into the model',500,130,10.5,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,60,76,900,76,t,C.orange,5,3);
  const par=[['SUPERVISED','learns from LABELLED examples (input \u2192 known answer)','spam filter, price prediction, image labels',C.gfill,C.green],
             ['UNSUPERVISED','finds structure in UNLABELLED data','customer clustering, anomaly detection',C.panel,C.stroke],
             ['REINFORCEMENT','learns by trial, error and REWARD signal','game AI, robot control, recommendation',C.ofill,C.orange]];
  par.forEach((p,i)=>{ const y=160+i*62;
    rrect(ctx,40,y,620,54,8,p[3],p[4],1.5);
    text(ctx,p[0],170,y+18,11.5,p[4],'center','bold');
    text(ctx,p[1],380,y+18,10,C.dark,'center');
    text(ctx,p[2],380,y+38,9.5,C.gray,'center');
  });
  rrect(ctx,690,160,270,178,8,C.pfill,C.purple,1.5);
  text(ctx,'AI \u2192 ML \u2192 DEEP LEARNING',825,180,10.5,C.purple,'center','bold');
  text(ctx,'AI: machines behaving intelligently',825,204,9.5,C.dark,'center');
  text(ctx,'ML: subset that LEARNS from data',825,222,9.5,C.dark,'center');
  text(ctx,'DL: subset of ML using deep neural nets',825,240,9.5,C.dark,'center');
  text(ctx,'AI agent = perceives + decides + acts',825,264,9.5,C.purple,'center','bold');
  text(ctx,'chatbots, translators, vision systems',825,284,9.5,C.gray,'center');
  text(ctx,'data quality decides model quality',825,304,9.5,C.red,'center');
  band(ctx,W,360,'Exam line: supervised needs labels, unsupervised needs none, reinforcement needs only a reward \u2014 quote one application each',C.green);
},

/* 5.4 Blockchain and data science */
u5_blockdata(ctx,t,W,H){
  text(ctx,'BLOCKCHAIN and DATA SCIENCE \u2014 tamper-evident ledgers and the data lifecycle',W/2,24,13,C.head,'center','bold');
  const blocks=[['BLOCK 1','txs + hash'],['BLOCK 2','txs + prev hash'],['BLOCK 3','txs + prev hash'],['BLOCK N','txs + prev hash']];
  blocks.forEach((b,i)=>{ const x=50+i*232;
    rrect(ctx,x,48,200,70,8,i%2?C.gfill:C.panel,i%2?C.green:C.stroke,1.5);
    text(ctx,b[0],x+100,66,11.5,i%2?C.green:C.head,'center','bold');
    text(ctx,b[1],x+100,86,9.5,C.dark,'center');
    if(i<3) drawArrow(ctx,x+202,83,x+228,83,C.orange,2,7);
    if(i<3) text(ctx,'hash',x+215,72,8.5,C.red,'center','bold');
  });
  text(ctx,'each block stores the previous block\u2019s hash \u2192 changing any old block breaks every later link',500,140,11,C.dark,'center','bold');
  rrect(ctx,40,160,460,130,8,C.ofill,C.orange,1.5);
  text(ctx,'BLOCKCHAIN ESSENTIALS',270,178,11.5,C.red,'center','bold');
  text(ctx,'distributed ledger: every node keeps a full copy',270,200,10,C.dark,'center');
  text(ctx,'hash: fixed-length fingerprint; change 1 bit \u2192 new hash',270,218,10,C.dark,'center');
  text(ctx,'decentralisation: no single owner; consensus validates',270,236,10,C.dark,'center');
  text(ctx,'append-only: add blocks, never edit history',270,254,10,C.dark,'center');
  text(ctx,'uses: cryptocurrency, land records, supply chains',270,272,10,C.gray,'center');
  rrect(ctx,520,160,440,130,8,C.pfill,C.purple,1.5);
  text(ctx,'DATA SCIENCE LIFECYCLE',740,178,11.5,C.purple,'center','bold');
  text(ctx,'1. collect \u2192 2. clean \u2192 3. explore \u2192 4. model \u2192 5. deploy \u2192 6. decide',740,200,10,C.dark,'center');
  text(ctx,'80% of effort sits in cleaning messy data',740,220,10,C.red,'center','bold');
  text(ctx,'descriptive (what happened) \u2192 predictive',740,240,10,C.dark,'center');
  text(ctx,'(what will happen) \u2192 prescriptive (what to do)',740,256,10,C.dark,'center');
  text(ctx,'data \u2192 insight \u2192 decision \u2192 business value',740,276,10,C.green,'center','bold');
  const k=(t/4)%1; movingDot(ctx,60,308,940,308,t,C.orange,5,4);
  band(ctx,W,330,'Blockchain one-liner: a shared, append-only ledger where trust comes from cryptography and consensus instead of a central authority',C.green);
  band(ctx,W,360,'Data value chain: raw data is cheap, decisions are expensive \u2014 the lifecycle exists to turn one into the other responsibly',C.stroke);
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
