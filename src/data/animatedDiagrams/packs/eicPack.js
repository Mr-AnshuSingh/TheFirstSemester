/* eslint-disable no-unused-vars */
import { rrect, text, drawArrow, pulse, dashLine, sineWave, movingDot, circ } from '../palette';

export function buildAnims(getPalette) {
  let C = getPalette();
function band(ctx,W,y,label,color){
  rrect(ctx,W/2-265,y,530,30,8,color==='green'?C.gfill:C.panel,color,1.5);
  text(ctx,label,W/2,y+15,11,color,'center','bold');
}

const RAW_ANIMS = {

/* 1.1 Historical perspective timeline */
u1_history(ctx,t,W,H){
  text(ctx,'HISTORICAL PERSPECTIVE \u2014 the road from company rule to the Republic',W/2,24,13,C.head,'center','bold');
  const y=150;
  ctx.strokeStyle=C.stroke;ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(40,y);ctx.lineTo(950,y);ctx.stroke();
  drawArrow(ctx,950,y,965,y,C.stroke,3,8);
  const pts=[[90,'1858','Crown rule'],[210,'1909','separate electorates'],[330,'1919','dyarchy begins'],[455,'1935','federal scheme'],[580,'1946','Assembly forms'],[700,'1947','Independence'],[815,'1949','Adopted'],[915,'1950','In force']];
  pts.forEach((p,i)=>{ const [x,yr,lab]=p;
    const up = i%2===0;
    ctx.strokeStyle=i%2?'#90caf9':C.stroke;ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,up?y-38:y+38);ctx.stroke();
    circ(ctx,x,y,6+2*pulse(t,1.5,i*0.7),i===6?C.orange:(i===5?C.green:C.paper),C.stroke,2);
    text(ctx,yr,x,up?y+22:y+22,11,C.head,'center','bold');
    text(ctx,lab,x,up?y-54:y+56,9.5,C.dark,'center','bold');
  });
  movingDot(ctx,40,y,950,y,t,C.orange,6,9);
  rrect(ctx,40,190,450,110,8,C.gfill,C.green,1.5);
  text(ctx,'THE CONSTITUENT ASSEMBLY',265,208,11.5,C.green,'center','bold');
  text(ctx,'formed Dec 1946; first meeting Dec 9, 1946',265,230,10,C.dark,'center');
  text(ctx,'299 members \u2022 Dr. Rajendra Prasad: President',265,250,10,C.dark,'center');
  text(ctx,'Dr. B. R. Ambedkar: Drafting Committee chairman',265,270,10.5,C.red,'center','bold');
  text(ctx,'2 years, 11 months, 18 days of drafting',265,290,10,C.gray,'center');
  rrect(ctx,510,190,450,110,8,C.ofill,C.orange,1.5);
  text(ctx,'THE THREE DATES TO QUOTE',735,208,11.5,C.red,'center','bold');
  text(ctx,'Nov 26, 1949 \u2014 Constitution ADOPTED',735,230,10.5,C.dark,'center');
  text(ctx,'Jan 26, 1950 \u2014 Constitution came into FORCE',735,250,10.5,C.dark,'center');
  text(ctx,'(Republic Day commemorates enforcement)',735,270,10,C.gray,'center');
  text(ctx,'Jan 26, 1930 Purna Swaraj pledge \u2192 why Jan 26 chosen',735,290,10,C.gray,'center');
  band(ctx,W,318,'Sources borrowed: UK (parliamentary), US (FR, judicial review), Ireland (DPSP), Canada (federation with strong centre), USSR (FD)',C.green);
  band(ctx,W,348,'Assembly\u2019s committees: Union Powers, Provincial Constitution, Fundamental Rights \u2014 the Drafting Committee (7 members) gave the text',C.stroke);
},

/* 1.2 Salient features */
u1_features(ctx,t,W,H){
  text(ctx,'SALIENT FEATURES OF THE CONSTITUTION OF INDIA',W/2,24,13,C.head,'center','bold');
  const feats=[['Longest written constitution','395 articles, 22 parts, 8 schedules originally; detailed to suit a vast, diverse country'],
               ['Blend of rigidity and flexibility','Art 368: special majority for most parts; simple majority for some; no separate constitutive body'],
               ['Federal with unitary bias','Union and states, but a strong centre, single citizenship, emergency powers \u2014 \u201cquasi-federal\u201d'],
               ['Parliamentary system','Executive responsible to the legislature; President nominal, PM and Council of Ministers real executive'],
               ['Fundamental Rights + DPSP','Part III justiciable rights; Part IV non-justiciable guidelines \u2014 the \u201cconscience\u201d of the Constitution'],
               ['Secular, universal adult franchise','no state religion; every adult votes regardless of caste, creed, gender'],
               ['Independent judiciary + judicial review','single integrated system; courts can strike down laws that violate the Constitution'],
               ['Emergency provisions','Art 352/356/360 convert the federation into a unitary system during crises']];
  feats.forEach((f,i)=>{ const col=i%2, row=Math.floor(i/2); const x=40+col*480, y=48+row*62;
    rrect(ctx,x,y,455,56,8,[C.panel,C.gfill,C.pfill,C.ofill][row],[C.stroke,C.green,C.purple,C.orange][row],1.4);
    text(ctx,f[0],x+227,y+16,11,[C.stroke,C.green,C.purple,C.orange][row],'center','bold');
    text(ctx,f[1].split(',').slice(0,2).join(','),x+227,y+34,9,C.dark,'center');
    text(ctx,f[1].split(',').slice(2).join(','),x+227,y+48,9,C.dark,'center');
  });
  band(ctx,W,310,'Exam line: it is the longest written, living constitution \u2014 rigid enough for stability, flexible enough for growth',C.green);
  band(ctx,W,340,'Grand criticism quote (keep neutral): the same detail that makes it long also makes it grow through amendments \u2014 over 100 so far',C.stroke);
},

/* 1.3 Preamble decode */
u1_preamble(ctx,t,W,H){
  text(ctx,'THE PREAMBLE \u2014 every keyword decoded',W/2,24,13,C.head,'center','bold');
  rrect(ctx,60,48,880,54,8,'#fff8e1',C.amber,2);
  text(ctx,'\u201cWE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC\u201d',500,68,11.5,C.dark,'center','bold');
  text(ctx,'and to secure to all citizens: JUSTICE, LIBERTY, EQUALITY, FRATERNITY',500,90,11,C.dark,'center','bold');
  const keys=[['SOVEREIGN','no external power dictates; independent in internal and external affairs',C.stroke],
              ['SOCIALIST','mixed economy, reduction of inequality (added by the 42nd Amendment, 1976)',C.green],
              ['SECULAR','no state religion; equal respect to all faiths (added by 42nd, 1976)',C.purple],
              ['DEMOCRATIC','authority flows from the people \u2014 universal adult franchise',C.orange],
              ['REPUBLIC','head of state is ELECTED, not hereditary',C.red]];
  keys.forEach((k2,i)=>{ const x=40+i*186;
    rrect(ctx,x,118,172,86,8,C.panel,k2[2],1.5);
    text(ctx,k2[0],x+86,138,11,k2[2],'center','bold');
    text(ctx,k2[1].split(' ').slice(0,4).join(' '),x+86,158,8.5,C.dark,'center');
    text(ctx,k2[1].split(' ').slice(4,8).join(' '),x+86,172,8.5,C.dark,'center');
    text(ctx,k2[1].split(' ').slice(8).join(' '),x+86,186,8.5,C.dark,'center');
  });
  const four=[['JUSTICE','social, economic, political \u2014 taken from the USSR constitution','fair treatment across society'],
              ['LIBERTY','of thought, expression, belief, faith, worship','freedom with responsibility'],
              ['EQUALITY','of status and of opportunity','no birth privilege'],
              ['FRATERNITY','assuring the dignity of the individual and the unity and integrity of the nation','brotherhood \u2014 integrity added by 42nd (1976)']];
  four.forEach((f,i)=>{ const x=40+i*236;
    rrect(ctx,x,220,220,110,8,i%2?C.gfill:C.ofill,i%2?C.green:C.orange,1.5);
    text(ctx,f[0],x+110,238,12,i%2?C.green:C.red,'center','bold');
    text(ctx,f[1].split(' ').slice(0,4).join(' '),x+110,258,8.5,C.dark,'center');
    text(ctx,f[1].split(' ').slice(4).join(' '),x+110,271,8.5,C.dark,'center');
    text(ctx,f[2],x+110,292,9,C.gray,'center');
  });
  const k=(t/4)%1; movingDot(ctx,80,340,920,340,t,C.amber,5,4);
  text(ctx,'Berubari case (1960): preamble part of the Constitution but not operative; Kesavananda (1973): it IS part and lies within the basic structure',500,346,10,C.purple,'center','bold');
  band(ctx,W,368,'One-liner: the preamble is the Constitution\u2019s identity card \u2014 amended once, by the 42nd (1976), which added Socialist, Secular and Integrity',C.green);
},

/* 2.1 Fundamental rights map */
u2_rights(ctx,t,W,H){
  text(ctx,'FUNDAMENTAL RIGHTS (Part III, Articles 12-35) \u2014 the six rights',W/2,24,13,C.head,'center','bold');
  const rights=[['RIGHT TO EQUALITY','Arts 14-18','equality before law; no discrimination; equal opportunity; abolition of untouchability and titles',C.stroke],
                ['RIGHT TO FREEDOM','Arts 19-22','six freedoms of Art 19 (speech, assembly, association, movement, residence, profession); 20-22 protection in conviction and arrest',C.green],
                ['RIGHT AGAINST EXPLOITATION','Arts 23-24','ban on human trafficking, forced labour, child labour in hazardous work',C.purple],
                ['RIGHT TO FREEDOM OF RELIGION','Arts 25-28','profess, practise and propagate; manage religious affairs; no religious instruction in state schools',C.orange],
                ['CULTURAL & EDUCATIONAL RIGHTS','Arts 29-30','minorities conserve language and culture; run their own institutions',C.red],
                ['CONSTITUTIONAL REMEDIES','Art 32','move the Supreme Court to ENFORCE the rights \u2014 writs: habeas corpus, mandamus, prohibition, certiorari, quo warranto',C.amber]];
  rights.forEach((r,i)=>{ const y=48+i*50;
    rrect(ctx,40,y,700,44,8,[C.panel,C.gfill,C.pfill,C.ofill,'#fdecea','#fff8e1'][i],r[3],1.4);
    text(ctx,r[0],200,y+16,11,r[3],'center','bold');
    text(ctx,r[1],340,y+16,10.5,C.dark,'center','bold');
    text(ctx,r[2].split(';')[0],560,y+16,9,C.dark,'center');
    text(ctx,r[2].split(';')[1]||'',560,y+32,9,C.dark,'center');
  });
  rrect(ctx,760,48,200,300,8,C.gfill,C.green,1.5);
  text(ctx,'REMEMBER',860,66,11.5,C.green,'center','bold');
  text(ctx,'Art 13: laws inconsistent',860,90,9.5,C.dark,'center');
  text(ctx,'with FRs are void',860,104,9.5,C.dark,'center');
  text(ctx,'Art 21: life and personal',860,124,9.5,C.dark,'center');
  text(ctx,'liberty \u2014 now the richest',860,138,9.5,C.dark,'center');
  text(ctx,'source of derived rights',860,152,9.5,C.gray,'center');
  text(ctx,'Art 32: \u201cthe heart and soul',860,172,9.5,C.red,'center','bold');
  text(ctx,'of the Constitution\u201d',860,186,9.5,C.red,'center');
  text(ctx,'\u2014 Dr. Ambedkar',860,200,9.5,C.gray,'center');
  text(ctx,'suspendable only during',860,220,9.5,C.dark,'center');
  text(ctx,'emergency (Art 358/359)',860,234,9.5,C.gray,'center');
  text(ctx,'44th Amendment moved',860,254,9.5,C.dark,'center');
  text(ctx,'property right to Art 300A',860,268,9.5,C.dark,'center');
  text(ctx,'(a legal right now)',860,282,9.5,C.gray,'center');
  const k=(t/3)%1; movingDot(ctx,60,300,930,300,t,C.orange,5,3);
  text(ctx,'FRs are justiciable: enforceable by the courts \u2014 the citizen\u2019s direct armour against the state',500,322,11,C.head,'center','bold');
  band(ctx,W,352,'TSO 2a answer skeleton: name the six rights, article ranges, one line each \u2014 then Art 32 and the five writs',C.green);
},

/* 2.2 Fundamental duties */
u2_duties(ctx,t,W,H){
  text(ctx,'FUNDAMENTAL DUTIES (Part IV-A, Article 51A) \u2014 added by the 42nd Amendment, 1976',W/2,24,13,C.head,'center','bold');
  const dts=[['(a)','abide by the Constitution and respect its ideals and institutions, the National Flag and Anthem'],
             ['(b)','cherish and follow the noble ideals of the freedom struggle'],
             ['(c)','uphold and protect the sovereignty, unity and integrity of India'],
             ['(d)','defend the country and render national service when called'],
             ['(e)','promote harmony and the spirit of common brotherhood; renounce practices derogatory to the dignity of women'],
             ['(f)','value and preserve the rich heritage of our composite culture'],
             ['(g)','protect and improve the natural environment including forests, lakes, rivers and wildlife; have compassion for living creatures'],
             ['(h)','develop scientific temper, humanism and the spirit of inquiry and reform'],
             ['(i)','safeguard public property and abjure violence'],
             ['(j)','strive towards excellence in all spheres, individual and collective'],
             ['(k)','(added by the 86th, 2002) parents provide opportunities for education to children aged 6-14']];
  dts.forEach((d,i)=>{ const col=i%2, row=Math.floor(i/2); const x=40+col*480, y=48+row*40;
    rrect(ctx,x,y,455,34,6,i%2?C.gfill:C.panel,i%2?C.green:C.stroke,1.2);
    text(ctx,d[0],x+22,y+17,10.5,i%2?C.green:C.head,'center','bold');
    text(ctx,d[1].split(' ').slice(0,6).join(' '),x+240,y+11,8.2,C.dark,'center');
    text(ctx,d[1].split(' ').slice(6).join(' '),x+240,y+24,8.2,C.dark,'center');
  });
  const k=(t/4)%1; movingDot(ctx,60,300,930,300,t,C.orange,5,4);
  rrect(ctx,40,292,920,58,8,C.ofill,C.orange,1.5);
  text(ctx,'WHY DUTIES MATTER (and how they pair with rights)',500,308,11,C.red,'center','bold');
  text(ctx,'the Swaran Singh Committee (1976) recommended them; non-justiciable \u2014 courts cannot enforce them directly, but they guide law and interpretation',500,328,10,C.dark,'center');
  text(ctx,'engineering frame: every FR is balanced by a duty \u2014 freedom of speech pairs with duty (i) against violence, environment rights with duty (g)',500,344,10,C.dark,'center');
  band(ctx,W,368,'One-liner: 10 duties by the 42nd Amendment (1976), an 11th by the 86th (2002) \u2014 Article 51A, non-justiciable but fundamental',C.green);
},

/* 3.1 DPSP and the FR-DPSP relationship */
u3_dpsp(ctx,t,W,H){
  text(ctx,'DIRECTIVE PRINCIPLES OF STATE POLICY (Part IV, Arts 36-51) and the FR-DPSP relation',W/2,24,13,C.head,'center','bold');
  const cls=[['SOCIALIST','Arts 38, 39, 42, 43, 44? no\u201342: humane work; 39: equal pay; 43: living wage; 41: right to work, education, aid','welfare of the working citizen',C.gfill,C.green],
             ['GANDHIAN','Art 40: village panchayats; 43: cottage industries; 46: weaker sections; 47: prohibition; 48: cow protection','Gandhi\u2019s village republic programme',C.pfill,C.purple],
             ['LIBERAL-INTELLECTUAL','Art 44: uniform civil code; 45: early childhood care; 48A: environment; 50: separation of judiciary; 51: international peace','modern-state reform agenda',C.ofill,C.orange]];
  cls.forEach((c2,i)=>{ const y=48+i*66;
    rrect(ctx,40,y,920,58,8,c2[3],c2[4],1.4);
    text(ctx,c2[0],150,y+16,11.5,c2[4],'center','bold');
    text(ctx,c2[1].split(';')[0],500,y+12,9,C.dark,'center');
    text(ctx,c2[1].split(';')[1]||'',500,y+28,9,C.dark,'center');
    text(ctx,c2[2],850,y+16,9,C.gray,'center');
    text(ctx,'Art 36-51, non-justiciable',150,y+40,9.5,C.gray,'center');
  });
  rrect(ctx,40,250,450,120,8,C.panel,C.stroke,1.5);
  text(ctx,'FR versus DPSP \u2014 the judicial arc',265,268,11.5,C.head,'center','bold');
  text(ctx,'Champakam Dorairajan (1951): FR prevail on conflict',265,290,10,C.dark,'center');
  text(ctx,'Kesavananda Bharati (1973): harmony; basic structure doctrine',265,308,10,C.dark,'center');
  text(ctx,'Minerva Mills (1980): balance IS the basic structure',265,326,10.5,C.red,'center');
  text(ctx,'Art 37: DPSPs are not enforceable, yet FUNDAMENTAL in governance',265,350,10,C.dark,'center');
  rrect(ctx,510,250,450,120,8,C.gfill,C.green,1.5);
  text(ctx,'WHERE DPSPs BECAME LAW',735,268,11.5,C.green,'center','bold');
  text(ctx,'MGNREGA (right to work direction, Art 41)',735,290,10,C.dark,'center');
  text(ctx,'Panchayati Raj (Art 40 \u2192 73rd Amendment)',735,308,10,C.dark,'center');
  text(ctx,'environment laws (Art 48A, 51A(g))',735,326,10,C.dark,'center');
  text(ctx,'86th Amendment: education became a RIGHT (Art 21A)',735,344,10.5,C.red,'center');
  const k=(t/4)%1; movingDot(ctx,60,378,930,378,t,C.purple,5,4);
  band(ctx,W,384,'TSO 3a answer: DPSPs prevail as GOALS, FRs prevail as today\u2019s law \u2014 harmony is the constitutional position after Minerva Mills',C.green);
},

/* 4.1 Governance under Part VI */
u4_governance(ctx,t,W,H){
  text(ctx,'GOVERNANCE UNDER PART VI (Arts 152-237) \u2014 the state executive and legislature',W/2,24,13,C.head,'center','bold');
  rrect(ctx,50,48,430,130,8,C.panel,C.stroke,1.5);
  text(ctx,'STATE EXECUTIVE',265,66,11.5,C.head,'center','bold');
  text(ctx,'Governor: appointed by the President, holds office',265,88,10,C.dark,'center');
  text(ctx,'during the President\u2019s pleasure (Art 155-156)',265,104,10,C.dark,'center');
  text(ctx,'CM + Council of Ministers advise the Governor (Art 163)',265,122,10,C.dark,'center');
  text(ctx,'CM is the REAL executive head (Art 164)',265,140,10,C.red,'center','bold');
  text(ctx,'Art 356: President\u2019s rule when governance fails',265,158,10,C.gray,'center');
  rrect(ctx,500,48,460,130,8,C.gfill,C.green,1.5);
  text(ctx,'STATE LEGISLATURE (Art 168)',730,66,11.5,C.green,'center','bold');
  text(ctx,'Legislative ASSEMBLY (Vidhan Sabha) + optionally a',730,88,10,C.dark,'center');
  text(ctx,'Legislative COUNCIL (Vidhan Parishad)',730,104,10,C.dark,'center');
  text(ctx,'Art 169: Parliament creates/abolishes a Council if the',730,122,10,C.dark,'center');
  text(ctx,'Assembly resolves by special majority',730,138,10,C.dark,'center');
  text(ctx,'currently only six states retain a Council',730,156,10,C.gray,'center');
  const cmp=[['','ASSEMBLY (Vidhan Sabha)','COUNCIL (Vidhan Parishad)'],
             ['nature','popular house, directly elected','permanent house, never dissolved'],
             ['strength','60-500 members','max 1/3 of Assembly, min 40'],
             ['term','5 years (may be dissolved earlier)','6 years; 1/3 retire every 2 years'],
             ['election','universal adult franchise','1/3 MLAs, 1/3 local bodies, 1/6 graduates+teachers, rest Governor\u2019s nominees'],
             ['power','money bills ORIGINATE here; final say','can delay ordinary bills up to 3+4 months; no veto on money bills']];
  cmp.forEach((r,i)=>{ const y=192+i*32;
    text(ctx,r[0],110,y+12,10,C.gray,'center','bold');
    rrect(ctx,140,y-4,390,30,6,i===0?C.ofill:C.panel,i===0?C.orange:C.stroke,1.3);
    rrect(ctx,540,y-4,420,30,6,i===0?C.gfill:C.gfill,i===0?C.green:C.green,1.3);
    text(ctx,r[1],335,y+12,9,C.dark,'center');
    text(ctx,r[2],750,y+12,8.6,C.dark,'center');
  });
  const k=(t/4)%1; movingDot(ctx,60,352,930,352,t,C.orange,5,4);
  band(ctx,W,390,'Assembly = the people\u2019s house with money-bill supremacy; Council = a revising, permanent chamber \u2014 quote both numbers (60-500, 1/3-min40)',C.green);
},

/* 5.1 Amendment procedure (Art 368) */
u5_amendproc(ctx,t,W,H){
  text(ctx,'AMENDMENT OF THE CONSTITUTION \u2014 Article 368\u2019s three routes',W/2,24,13,C.head,'center','bold');
  const routes=[['SIMPLE MAJORITY','majority of members present and voting','admission of new states, creation of states, citizenship rules, Art 2-4 matters \u2014 OUTSIDE Art 368',C.panel,C.stroke],
                ['SPECIAL MAJORITY','majority of TOTAL membership of each House PLUS 2/3 of those present and voting','most FR changes, DPSP changes, the bulk of Art 368 amendments',C.gfill,C.green],
                ['SPECIAL + RATIFICATION','special majority of Parliament PLUS resolution by at least HALF the state legislatures','federal provisions: election of the President, extent of executive power, Judiciary, Art 368 itself, lists and representation',C.ofill,C.orange]];
  routes.forEach((r,i)=>{ const y=48+i*80;
    rrect(ctx,40,y,920,72,8,r[3],r[4],1.5);
    circ(ctx,72,y+36,16,r[4],C.paper,2); text(ctx,String(i+1),72,y+36,12,C.paper,'center','bold');
    text(ctx,r[0],240,y+18,12,r[4],'center','bold');
    text(ctx,r[1].split(',').slice(0,2).join(','),480,y+18,9.5,C.dark,'center');
    text(ctx,r[1].split(',').slice(2).join(','),480,y+32,9.5,C.dark,'center');
    text(ctx,r[2].split(',').slice(0,2).join(','),640,y+50,9,C.gray,'center');
    text(ctx,r[2].split(',').slice(2).join(','),640,y+62,9,C.gray,'center');
  });
  const k=(t/4)%1; movingDot(ctx,60,300,930,300,t,C.orange,5,4);
  rrect(ctx,40,286,920,58,8,C.pfill,C.purple,1.5);
  text(ctx,'WHY THIS DESIGN',500,302,11.5,C.purple,'center','bold');
  text(ctx,'rigidity where the federal balance is at stake, flexibility where routine governance needs to grow \u2014 the famous blend of the two',500,324,10.5,C.dark,'center');
  text(ctx,'procedure: bill introduced in EITHER House \u2192 passed by the required majority in BOTH \u2192 (ratification if federal) \u2192 President MUST assent (24th Amdt)',500,342,10,C.red,'center');
  band(ctx,W,360,'Quote the counting rule precisely: \u201cmajority of the total membership\u201d counts ALL seats, not those present \u2014 the standard 2-mark trap',C.green);
},

/* 5.2 Major amendments timeline */
u5_amendments(ctx,t,W,H){
  text(ctx,'MAJOR AMENDMENTS \u2014 the six named by the syllabus',W/2,24,13,C.head,'center','bold');
  const amd=[['42nd','1976','\u201cMini-Constitution\u201d: added SOCIALIST, SECULAR, INTEGRITY to the Preamble; added Fundamental Duties (51A); extended DPSP list; curtailed judicial review'],
             ['44th','1978','rolled back the 42nd: property CEASED to be a Fundamental Right (now Art 300A legal right); restored safeguards on emergency (Art 352 \u201carmed rebellion\u201d wording)'],
             ['74th','1992','municipalities: Part IX-A, three-tier urban local bodies with elections, wards committees, State Election Commission'],
             ['76th','1994','placed the Tamil Nadu reservation act in the NINTH SCHEDULE (Art 31B) to protect it from judicial review'],
             ['86th','2002','education becomes a Fundamental Right: Art 21A (free and compulsory education, ages 6-14); duty 51A(k) on parents'],
             ['91st','2003','Council of Ministers capped at 15% of the legislature; defection rules tightened for MP/MLA disqualification']];
  amd.forEach((a,i)=>{ const y=48+i*50;
    rrect(ctx,40,y,920,44,8,[C.ofill,C.panel,C.gfill,C.pfill,C.ofill,C.panel][i],[C.orange,C.stroke,C.green,C.purple,C.orange,C.stroke][i],1.4);
    text(ctx,a[0]+'th',120,y+15,11,[C.orange,C.stroke,C.green,C.purple,C.orange,C.stroke][i],'center','bold');
    text(ctx,a[1],120,y+31,9.5,C.gray,'center');
    text(ctx,a[2].split(';')[0].split(',').slice(0,2).join(','),560,y+14,9,C.dark,'center');
    text(ctx,a[2].split(',').slice(2,5).join(','),560,y+28,9,C.dark,'center');
    text(ctx,a[2].split(',').slice(5).join(','),560,y+40,8.5,C.gray,'center');
  });
  const k=(t/4)%1; movingDot(ctx,60,300,930,300,t,C.amber,5,3);
  band(ctx,W,310,'42nd + 44th travel together (change and correction); 74th, 76th, 86th, 91st each answer one \u201cwhy\u201d \u2014 local bodies, reservation protection, education, ministry size',C.green);
  band(ctx,W,340,'Significance sentence: amendments show the Constitution is a living document \u2014 flexible by design, bounded by the basic structure doctrine',C.stroke);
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
