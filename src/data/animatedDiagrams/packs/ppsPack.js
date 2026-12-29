/* eslint-disable no-unused-vars */
import { rrect, text, drawArrow, pulse, dashLine, sineWave, movingDot, circ } from '../palette';

export function buildAnims(getPalette) {
  let C = getPalette();
function band(ctx,W,y,label,color){
  rrect(ctx,W/2-265,y,530,30,8,color==='green'?C.gfill:C.panel,color,1.5);
  text(ctx,label,W/2,y+15,11,color,'center','bold');
}
function diamond(ctx,x,y,w,h,label,color){
  ctx.fillStyle=C.ofill;ctx.strokeStyle=color||C.orange;ctx.lineWidth=1.8;
  ctx.beginPath();ctx.moveTo(x,y-h/2);ctx.lineTo(x+w/2,y);ctx.lineTo(x,y+h/2);ctx.lineTo(x-w/2,y);ctx.closePath();
  ctx.fill();ctx.stroke();
  text(ctx,label,x,y,10,color||C.red,'center','bold');
}
function boxP(ctx,x,y,w,h,label,fill,stroke){
  ctx.fillStyle=fill||C.paper;ctx.strokeStyle=stroke||C.stroke;ctx.lineWidth=1.8;
  ctx.beginPath();ctx.rect(x-w/2,y-h/2,w,h);ctx.fill();ctx.stroke();
  text(ctx,label,x,y,10,C.dark,'center','bold');
}
function parP(ctx,x,y,w,h,label){
  ctx.fillStyle=C.pfill;ctx.strokeStyle=C.purple;ctx.lineWidth=1.8;
  ctx.beginPath();ctx.moveTo(x-w/2+h/2,y-h/2);ctx.lineTo(x+w/2-h/2,y-h/2);ctx.arc(x+w/2-h/2,y,h/2,-Math.PI/2,Math.PI/2);
  ctx.lineTo(x-w/2+h/2,y+h/2);ctx.arc(x-w/2+h/2,y,h/2,Math.PI/2,Math.PI*1.5);ctx.closePath();
  ctx.fill();ctx.stroke();
  text(ctx,label,x,y,10,C.purple,'center','bold');
}

const RAW_ANIMS = {

/* 1.1 Algorithm-flowchart-program pipeline */
u1_flow(ctx,t,W,H){
  text(ctx,'FROM PROBLEM TO PROGRAM \u2014 algorithm, flowchart symbols, code',W/2,24,13,C.head,'center','bold');
  const pipe=[['PROBLEM','compute area of shapes','C.ofill',C.red],['ALGORITHM','numbered steps in plain words',C.gfill,C.green],['FLOWCHART','symbols on the canvas',C.panel,C.stroke],['CODE','C program, compiled, run',C.pfill,C.purple]];
  pipe.forEach((p,i)=>{ const x=70+i*235;
    rrect(ctx,x,50,205,60,8,p[2],p[3],1.5);
    text(ctx,p[0],x+102,70,12,p[3],'center','bold');
    text(ctx,p[1].split(' ').slice(0,3).join(' '),x+102,90,9.5,C.dark,'center');
    text(ctx,p[1].split(' ').slice(3).join(' '),x+102,102,9.5,C.dark,'center');
    if(i<3) drawArrow(ctx,x+207,80,x+233,80,C.gray,2,7);
  });
  const k=(t/4)%1; movingDot(ctx,70,110,900,110,t,C.orange,5,4);
  const syms=[['Oval','START / STOP',parP],['Parallelogram','INPUT / OUTPUT',parP],['Rectangle','process / assignment',boxP],['Diamond','decision (yes/no)',diamond],['Arrows','flow of control',(c,x,y)=>drawArrow(c,x-30,y,x+30,y,C.dark,2,7)]];
  syms.forEach((s,i)=>{ const x=90+i*190;
    text(ctx,s[0],x,175,10.5,C.head,'center','bold');
    s[2](ctx,x,215,110,50,s[1]);
  });
  rrect(ctx,40,260,920,80,8,C.gfill,C.green,1.5);
  text(ctx,'WORKED MINI-EXAMPLE: area of a circle',500,278,11.5,C.green,'center','bold');
  text(ctx,'algorithm: 1. read radius r \u2192 2. area = 3.14159 \u00d7 r \u00d7 r \u2192 3. print area',500,300,10.5,C.dark,'center');
  text(ctx,'flowchart: START(oval) \u2192 READ r (parallelogram) \u2192 area=PI*r*r (rectangle) \u2192 PRINT area \u2192 STOP',500,320,10,C.dark,'center');
  text(ctx,'code: float r; scanf(\"%f\", &r); float area = 3.14159f * r * r; printf(\"%f\", area);',500,338,10,C.red,'center');
  band(ctx,W,355,'Lab LE-1 asks for the flowchart WITH the program \u2014 the three artefacts (algorithm, chart, code) must agree symbol by symbol',C.green);
},

/* 1.2 Data types, casting, I/O */
u1_types(ctx,t,W,H){
  text(ctx,'DATA TYPES, TYPE CASTING AND STANDARD I/O',W/2,24,13,C.head,'center','bold');
  const types=[['int','4 B (typical)','whole numbers','2147483647 max'],['float','4 B','decimals, ~7 digits','3.4E38'],['double','8 B','precision decimals, ~15 digits','1.7E308'],['char','1 B','one character','\'A\' = 65'],['long/short/unsigned','sizes vary','range tuning','qualifiers']];
  types.forEach((tp,i)=>{ const y=48+i*38;
    rrect(ctx,40,y,560,32,6,i%2?C.panel:C.gfill,i%2?C.stroke:C.green,1.3);
    text(ctx,tp[0],130,y+16,10.5,i%2?C.head:C.green,'center','bold');
    text(ctx,tp[1],250,y+16,10,C.dark,'center');
    text(ctx,tp[2],400,y+16,9.5,C.dark,'center');
    text(ctx,tp[3],540,y+16,9,C.gray,'center');
  });
  rrect(ctx,620,48,340,110,8,C.ofill,C.orange,1.5);
  text(ctx,'TYPE CASTING',790,66,11.5,C.red,'center','bold');
  text(ctx,'implicit: compiler promotes automatically',790,90,10,C.dark,'center');
  text(ctx,'explicit: (float) a / b forces real division',790,108,10.5,C.dark,'center');
  text(ctx,'int/int = integer division (5/2 = 3!)',790,128,10.5,C.red,'center','bold');
  text(ctx,'5.0/2 = 2.5; (float)5/2 = 2.5; 5/2 = 2',790,146,10.5,C.dark,'center');
  rrect(ctx,620,170,340,110,8,C.pfill,C.purple,1.5);
  text(ctx,'STANDARD I/O',790,188,11.5,C.purple,'center','bold');
  text(ctx,'scanf(\"%d\", &n) \u2014 note the &',790,210,10.5,C.dark,'center','bold');
  text(ctx,'printf(\"%d %f %c %s\", ...)',790,228,10.5,C.dark,'center');
  text(ctx,'format specifiers must match types',790,246,10,C.dark,'center');
  text(ctx,'&n passes the ADDRESS to fill',790,264,9.5,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,60,290,930,290,t,C.orange,5,3);
  band(ctx,W,300,'LE-1 trap: area formulas need (float) casting or the integer division silently truncates the answer',C.green);
  band(ctx,W,330,'Specifier table: %d int, %f float/double, %c char, %s string, %ld long, %lf double in scanf',C.stroke);
},

/* 1.3 Decision structures */
u1_decide(ctx,t,W,H){
  text(ctx,'DECISION MAKING \u2014 if / if-else ladder and switch-case',W/2,24,13,C.head,'center','bold');
  boxP(ctx,120,80,120,34,'read marks',C.paper,C.stroke);
  drawArrow(ctx,180,97,180,125,C.dark,1.8,6);
  diamond(ctx,180,160,150,60,'marks >= 90?',C.orange);
  drawArrow(ctx,180,190,180,215,C.dark,1.8,6);
  text(ctx,'yes',230,175,10,C.green,'center','bold');
  text(ctx,'no',135,200,10,C.red,'center','bold');
  boxP(ctx,120,235,110,30,'grade A','#e8f5e9',C.green);
  drawArrow(ctx,180,215,180,220,C.dark,1.8,6);
  diamond(ctx,180,285,150,54,'marks >= 75?',C.orange);
  boxP(ctx,330,235,120,30,'grade B (else)','#fff3e0',C.orange);
  text(ctx,'ladder: one branch wins, the rest are skipped',255,330,10.5,C.dark,'center','bold');
  rrect(ctx,470,50,490,150,8,C.panel,C.stroke,1.5);
  text(ctx,'SWITCH-CASE (multiway branching)',715,68,11.5,C.head,'center','bold');
  text(ctx,'switch (choice) { case 1: ...; break; case 2: ...; break; default: ...; }',715,90,10.5,C.dark,'center');
  text(ctx,'\u2022 case labels must be integer CONSTANTS (1, 2, \u2018A\u2019)',715,112,10,C.dark,'center');
  text(ctx,'\u2022 break exits the switch \u2014 without it, FALL-THROUGH runs the next case',715,132,10,C.red,'center');
  text(ctx,'\u2022 default runs when no case matches (put it last)',715,150,10,C.dark,'center');
  text(ctx,'\u2022 ranges need if-else; switch needs a discrete selector',715,170,10,C.gray,'center');
  rrect(ctx,470,210,490,90,8,C.gfill,C.green,1.5);
  text(ctx,'WHICH ONE WHEN (LE-2 asks for both)',715,228,11.5,C.green,'center','bold');
  text(ctx,'if-else ladder: RANGES (marks \u2265 90, \u2265 75, ...) and compound conditions',715,250,10,C.dark,'center');
  text(ctx,'switch: DISCRETE menu choices (1-add, 2-delete, 3-exit)',715,270,10,C.dark,'center');
  text(ctx,'nested if works everywhere but costs readability \u2014 ladder first, switch for menus',715,288,10,C.gray,'center');
  band(ctx,W,315,'Grading-system answer: ladder for grade bands + switch for the operation menu \u2014 exactly how LE-2 is worded',C.green);
  band(ctx,W,345,'Trap: = assigns, == compares \u2014 if (a = 5) is always true; the compiler warning is your friend',C.stroke);
},

/* 1.4 Loops */
u1_loops(ctx,t,W,H){
  text(ctx,'ITERATION \u2014 for, while, do-while and the pattern programs',W/2,24,13,C.head,'center','bold');
  const lp=[['for','known count','for(i=0;i<n;i++) {...}','definite iteration',C.panel,C.stroke],
            ['while','condition first','while(i<n) {...}','may run ZERO times',C.gfill,C.green],
            ['do-while','body first','do {...} while(i<n);','runs AT LEAST once (menus)',C.ofill,C.orange]];
  lp.forEach((l,i)=>{ const y=48+i*56;
    rrect(ctx,40,y,560,50,8,l[4],l[5],1.4);
    text(ctx,l[0],110,y+16,12,l[5],'center','bold');
    text(ctx,l[1],230,y+16,10,C.dark,'center');
    text(ctx,l[2],420,y+16,10,C.dark,'center');
    text(ctx,l[3],230,y+34,9.5,C.gray,'center');
  });
  rrect(ctx,620,48,340,170,8,C.pfill,C.purple,1.5);
  text(ctx,'LOOP ANATOMY (for)',790,66,11.5,C.purple,'center','bold');
  text(ctx,'for(init; condition; update)',790,90,11,C.dark,'center','bold');
  text(ctx,'1. init runs ONCE before anything',790,112,10,C.dark,'center');
  text(ctx,'2. condition checked BEFORE each pass',790,130,10,C.dark,'center');
  text(ctx,'3. body executes',790,148,10,C.dark,'center');
  text(ctx,'4. update runs, back to step 2',790,166,10,C.dark,'center');
  text(ctx,'forget update \u2192 infinite loop',790,188,10,C.red,'center','bold');
  rrect(ctx,40,220,920,80,8,C.gfill,C.green,1.5);
  text(ctx,'PATTERN PROGRAMS (LE-3\u2019s sequential patterns)',500,238,11.5,C.green,'center','bold');
  text(ctx,'outer loop = rows, inner loop = columns; print \u201c*\u201d count = row number (triangle), or 2*row-1 (pyramid)',500,260,10.5,C.dark,'center');
  text(ctx,'numerical iteration: factorial/sum via running variable; break exits the loop, continue skips one pass',500,280,10,C.dark,'center');
  const k=(t/3)%1; movingDot(ctx,60,315,930,315,t,C.orange,5,3);
  band(ctx,W,325,'Choosing line: count known \u2192 for; condition-controlled \u2192 while; must-run-once menu \u2192 do-while',C.green);
  band(ctx,W,355,'Nested-loop cost: rows \u00d7 columns passes \u2014 quote the total iterations when asked for efficiency',C.stroke);
},

/* 2.1 Arrays and matrices */
u2_arrays(ctx,t,W,H){
  text(ctx,'ARRAYS \u2014 1-D collections, 2-D matrices, and the classic operations',W/2,24,13,C.head,'center','bold');
  for(let i=0;i<6;i++){
    boxP(ctx,80+i*44,110,40,34,String([12,45,7,89,23,56][i]),i===3?C.ofill:C.paper,i===3?C.orange:C.stroke);
    text(ctx,'['+i+']',80+i*44,140,9,C.gray,'center');
  }
  text(ctx,'1-D array: contiguous block, index 0..n-1',240,80,11,C.head,'center','bold');
  drawArrow(ctx,236,127,268,127,C.orange,2,6);
  text(ctx,'a[3] = 89 (O(1) random access)',300,127,10,C.red,'center','bold');
  rrect(ctx,40,170,560,120,8,C.gfill,C.green,1.5);
  text(ctx,'CLASSIC 1-D OPERATIONS (LE-4)',320,188,11.5,C.green,'center','bold');
  text(ctx,'traverse (sum, max/min) \u2022 insert at position (shift right) \u2022 delete (shift left)',320,210,10,C.dark,'center');
  text(ctx,'search: linear O(n) every case; binary O(log n) but array must be SORTED',320,230,10.5,C.red,'center');
  text(ctx,'sort: bubble (adjacent swaps), selection (pick min), insertion (place in sorted prefix)',320,250,10,C.dark,'center');
  text(ctx,'bounds: a[n] does not exist \u2014 C will not warn you, the answer corrupts silently',320,272,10,C.red,'center');
  rrect(ctx,620,170,340,120,8,C.pfill,C.purple,1.5);
  text(ctx,'2-D MATRICES (LE-5)',790,188,11.5,C.purple,'center','bold');
  text(ctx,'int m[3][4]; row-major storage',790,210,10.5,C.dark,'center');
  text(ctx,'add/subtract: element-wise double loop',790,230,10,C.dark,'center');
  text(ctx,'multiply: i,j,k triple loop, k sums',790,250,10,C.dark,'center');
  text(ctx,'transpose: swap m[i][j] with m[j][i]',790,270,10,C.dark,'center');
  const k=(t/3)%1; movingDot(ctx,80,110,300,110,t,C.orange,5,4);
  band(ctx,W,305,'Declare with SIZE, not variables: int a[100] then use a[n] \u2014 VLAs are not portable exam material',C.green);
  band(ctx,W,335,'Matrix multiply loop order: for i (rows of A) { for j (cols of B) { for k: C[i][j] += A[i][k]*B[k][j]; } }',C.stroke);
},

/* 2.2 Pointers, strings, parameter passing */
u2_pointers(ctx,t,W,H){
  text(ctx,'POINTERS, STRINGS AND PARAMETER PASSING (call by value vs reference)',W/2,24,13,C.head,'center','bold');
  boxP(ctx,140,100,120,34,'int a = 25','#e8f5e9',C.green);
  boxP(ctx,340,100,120,34,'int *p = &a',C.paper,C.stroke);
  drawArrow(ctx,404,117,202,117,C.orange,2.5,7);
  text(ctx,'p STORES the address of a',240,145,10.5,C.dark,'center','bold');
  text(ctx,'&a = address-of    *p = value-at (dereference)',500,100,11,C.dark,'center','bold');
  text(ctx,'pointer arithmetic: p+1 moves ONE ELEMENT ahead (scaled by sizeof)',500,120,10,C.dark,'center');
  rrect(ctx,40,170,450,110,8,C.panel,C.stroke,1.5);
  text(ctx,'STRINGS = char arrays + \u2018\\0\u2019 terminator',265,188,11.5,C.head,'center','bold');
  text(ctx,'char s[20] = \"hello\"; \u2192 h e l l o \\0',265,210,10.5,C.dark,'center');
  text(ctx,'strlen, strcpy, strcat, strcmp from <string.h>',265,230,10,C.dark,'center');
  text(ctx,'scanf(\"%s\") stops at whitespace \u2192 fgets for lines',265,250,10,C.red,'center');
  text(ctx,'LE-6: reverse a string with two indices swapping inward',265,268,10,C.gray,'center');
  rrect(ctx,510,170,450,110,8,C.ofill,C.orange,1.5);
  text(ctx,'CALL BY VALUE vs CALL BY REFERENCE (LE-8)',735,188,11.5,C.red,'center','bold');
  text(ctx,'by value: a COPY travels \u2192 changes are local (swap fails!)',735,210,10,C.dark,'center');
  text(ctx,'by reference: addresses travel \u2192 swap(&x,&y) with int * works',735,230,10.5,C.dark,'center');
  text(ctx,'void swap(int *a,int *b){ int t=*a; *a=*b; *b=t; }',735,250,10.5,C.dark,'center','bold');
  text(ctx,'arrays ALWAYS decay to pointers when passed',735,268,10,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,200,117,404,117,t,C.orange,5,3);
  band(ctx,W,300,'Pointer one-liner: a pointer stores an address; * reads the target, & takes an address \u2014 LE-6/LE-8 live on these two operators',C.green);
  band(ctx,W,330,'Why swap-by-value fails: the function swaps its OWN copies; the originals never hear about it',C.stroke);
},

/* 2.3 Recursion vs iteration */
u2_recursion(ctx,t,W,H){
  text(ctx,'RECURSION vs ITERATION (LE-7) \u2014 factorial and GCD both ways',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,440,120,8,C.gfill,C.green,1.5);
  text(ctx,'RECURSIVE factorial',270,66,11.5,C.green,'center','bold');
  text(ctx,'long f(int n){ if(n<=1) return 1;',270,88,10.5,C.dark,'center');
  text(ctx,'        return n*f(n-1); }',270,104,10.5,C.dark,'center','bold');
  text(ctx,'BASE CASE stops the descent (n\u22641)',270,124,10,C.red,'center','bold');
  text(ctx,'each call waits on the next \u2192 a call STACK grows',270,142,10,C.dark,'center');
  rrect(ctx,510,48,440,120,8,C.panel,C.stroke,1.5);
  text(ctx,'ITERATIVE factorial',730,66,11.5,C.head,'center','bold');
  text(ctx,'long f=1; for(int i=2;i<=n;i++) f*=i;',730,88,10.5,C.dark,'center');
  text(ctx,'no stack, one loop variable',730,108,10,C.dark,'center');
  text(ctx,'GCD iterative (Euclid): while(b){ r=a%b; a=b; b=r; }',730,128,10.5,C.red,'center');
  text(ctx,'GCD recursive: gcd(a,b) = b==0 ? a : gcd(b, a%b)',730,146,10,C.dark,'center');
  rrect(ctx,50,180,900,80,8,C.ofill,C.orange,1.5);
  text(ctx,'THE COMPARISON TABLE (LSO 7.2 asks for time and space)',500,198,11.5,C.red,'center','bold');
  text(ctx,'both run O(n) time for factorial \u2022 recursion costs O(n) STACK SPACE, iteration O(1)',500,220,10.5,C.dark,'center');
  text(ctx,'deep recursion \u2192 stack overflow; iteration is the default, recursion wins where the problem IS recursive (trees, divide-and-conquer)',500,240,10,C.dark,'center');
  const k=(t/3)%1;
  const y0=275;
  text(ctx,'f(4) \u2192 4*f(3) \u2192 3*f(2) \u2192 2*f(1) \u2192 1  then unwinds: 2\u21926\u219224',330,y0+10,11,C.dark,'center');
  const xs=[150,260,370,480,590];
  movingDot(ctx,xs[0],y0+30,xs[4],y0+30,t,C.orange,5,4);
  text(ctx,'descent \u2192 base case \u2192 unwind',500,y0+34,10,C.gray,'center');
  band(ctx,W,360,'Answer skeleton: define base case, show the recursive call, state time AND stack space, then give the iterative twin',C.green);
},

/* 3.1 Structures, unions, files */
u3_structs(ctx,t,W,H){
  text(ctx,'STRUCTURES, UNIONS AND FILE HANDLING (LE-9, LE-10)',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,290,120,8,C.gfill,C.green,1.5);
  text(ctx,'struct Employee {',195,66,10.5,C.dark,'center');
  text(ctx,'  int id; char name[20];',195,82,10.5,C.dark,'center');
  text(ctx,'  float salary; };',195,98,10.5,C.dark,'center');
  text(ctx,'groups DIFFERENT members, all alive',195,120,10,C.dark,'center');
  text(ctx,'sizeof = sum (+ padding) of members',195,140,10,C.red,'center');
  rrect(ctx,360,48,290,120,8,C.pfill,C.purple,1.5);
  text(ctx,'union Value { int i; float f; };',505,66,10.5,C.dark,'center');
  text(ctx,'members SHARE one memory block',505,86,10,C.dark,'center');
  text(ctx,'size = LARGEST member only',505,106,10.5,C.red,'center','bold');
  text(ctx,'one value at a time \u2014 mutually exclusive',505,124,10,C.dark,'center');
  text(ctx,'LE-9 asks for the sizeof comparison',505,144,10,C.gray,'center');
  rrect(ctx,670,48,290,120,8,C.ofill,C.orange,1.5);
  text(ctx,'FILE HANDLING (LE-10)',815,66,11.5,C.red,'center','bold');
  text(ctx,'FILE *fp = fopen(\"emp.txt\",\"w\");',815,86,10,C.dark,'center');
  text(ctx,'fprintf / fscanf like printf/scanf',815,104,10,C.dark,'center');
  text(ctx,'modes: r, w, a (+b for binary)',815,122,10,C.dark,'center');
  text(ctx,'search a record by keyword \u2192 read,',815,140,10,C.dark,'center');
  text(ctx,'compare, display; always fclose(fp)',815,158,10,C.gray,'center');
  rrect(ctx,50,185,910,80,8,C.panel,C.stroke,1.5);
  text(ctx,'MEMORY OCCUPATION (the LSO 9.3 experiment)',500,203,11.5,C.head,'center','bold');
  text(ctx,'struct with int(4) + char[20](20) + float(4): \u224828 B per employee; the same union: \u224820 B \u2014 quote sizeof() outputs from the run',500,225,10.5,C.dark,'center');
  text(ctx,'use union when members are ALTERNATIVES (one kind of value at a time); use struct when all fields coexist',500,245,10,C.red,'center');
  const k=(t/3)%1; movingDot(ctx,60,280,930,280,t,C.orange,5,3);
  band(ctx,W,290,'Employee Payroll System = struct for the record + union for the variant field + file save/read + keyword search',C.green);
  band(ctx,W,320,'File trap: \"w\" truncates an existing file instantly \u2014 \"a\" appends; forgetting fclose may lose buffered data',C.stroke);
},

/* 3.2 C++ OOP: classes to exceptions */
u3_oop(ctx,t,W,H){
  text(ctx,'C++ OBJECT-ORIENTATION (LE-11 to LE-16) \u2014 classes, inheritance, polymorphism, exceptions',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,440,120,8,C.gfill,C.green,1.5);
  text(ctx,'CLASS = data + functions, access-controlled',270,66,11.5,C.green,'center','bold');
  text(ctx,'private: hidden data \u2022 public: the interface',270,88,10,C.dark,'center');
  text(ctx,'ENCAPSULATION = bind data to methods, hide internals',270,106,10,C.dark,'center');
  text(ctx,'constructor: same name as class, runs on creation',270,124,10,C.red,'center');
  text(ctx,'static member: one copy per CLASS; friend: outsider with access',270,142,10,C.dark,'center');
  text(ctx,'destructor ~Class() releases memory (new/delete pairs)',270,160,10,C.gray,'center');
  rrect(ctx,510,48,450,120,8,C.pfill,C.purple,1.5);
  text(ctx,'INHERITANCE (LE-14) \u2014 four flavours',735,66,11.5,C.purple,'center','bold');
  text(ctx,'single: B \u2190 A   \u2022   multilevel: C \u2190 B \u2190 A',735,88,10.5,C.dark,'center');
  text(ctx,'multiple: C \u2190 A, B (ambiguity \u2192 scope resolution)',735,106,10,C.dark,'center');
  text(ctx,'hierarchical: B, C \u2190 A   \u2022   hybrid/virtual: mixes of these',735,124,10,C.dark,'center');
  text(ctx,'virtual base resolves the diamond\u2019s duplicated grandparent',735,142,10,C.red,'center');
  text(ctx,'derived class reuses and EXTENDS the base',735,160,10,C.gray,'center');
  rrect(ctx,50,180,450,110,8,C.ofill,C.orange,1.5);
  text(ctx,'POLYMORPHISM (LE-15)',275,198,11.5,C.red,'center','bold');
  text(ctx,'compile-time: function overloading (area(int),',275,220,10,C.dark,'center');
  text(ctx,'area(float)) + operator overloading (complex +)',275,238,10,C.dark,'center');
  text(ctx,'run-time: virtual functions \u2192 base pointer calls',275,256,10,C.dark,'center');
  text(ctx,'the derived version; abstract class with = 0 forces',275,274,10,C.red,'center');
  text(ctx,'interfaces (Shape::draw())',275,284,10,C.gray,'center');
  rrect(ctx,520,180,440,110,8,C.panel,C.stroke,1.5);
  text(ctx,'EXCEPTION HANDLING (LE-16)',740,198,11.5,C.head,'center','bold');
  text(ctx,'try { risky code } catch (type e) { handle }',740,220,10.5,C.dark,'center');
  text(ctx,'throw lifts the problem; catch handles by type;',740,240,10,C.dark,'center');
  text(ctx,'... catches everything; stack unwinds cleanly',740,258,10,C.dark,'center');
  text(ctx,'robust programs separate normal flow from errors',740,276,10,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,60,305,930,305,t,C.orange,5,3);
  band(ctx,W,315,'OOP in one breath: encapsulation hides, inheritance reuses, polymorphism picks at runtime, constructors manage birth and death',C.green);
  band(ctx,W,345,'virtual keyword appears twice on purpose: virtual base (diamond fix) and virtual function (runtime polymorphism) \u2014 do not mix them',C.stroke);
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
