import { TimetableData, WeekCountdownItem, UniversityHoliday, BranchTimetable, TimetableCell } from '@/types/syllabus';

export const HUE: Record<string, string> = {
  beee: '#c7a14f',
  phy: '#5f9a95',
  math: '#b98a76',
  ai: '#7f9a68',
  cfet: '#b9ae6e',
  uhv: '#a89aa0',
  pps: '#9d9d94',
  eic: '#a98f7a',
  lib: '#8a867b',
  x: '#8a867b',
};

/**
 * Standard slot index to cell resolver supporting colSpan/duration
 */
export function getCellForSlot(
  row: TimetableCell[],
  slotIdx: number
): { cell: TimetableCell; cellIndex: number } | null {
  if (!row || slotIdx < 0) return null;
  let currentSlot = 0;
  for (let c = 0; c < row.length; c++) {
    const cell = row[c];
    const span = cell.h || 1;
    if (slotIdx >= currentSlot && slotIdx < currentSlot + span) {
      return { cell, cellIndex: c };
    }
    currentSlot += span;
  }
  return null;
}

/**
 * Primary Timetable: Mathematics & Computing (Room No: 14)
 * LNJPIT Chapra, Revised w.e.f. 29.10.2026, Session July–December 2026
 */
export const TT: TimetableData = {
  slots: ['10:00–11:00', '11:00–12:00', '12:00–1:00', '2:00–3:00', '3:00–4:00', '4:00–5:00'],
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  full: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  grid: [
    // Monday
    [
      { k: 'ai', l: 'IAI', fac: 'Mr. Nauman Jawaid' },
      { k: 'cfet', l: 'CFET', fac: 'Miss. Aiswarya Singh' },
      { k: 'x', l: 'Foreign Language' },
      { k: 'ai', l: 'IAI', fac: 'Mr. Nauman Jawaid' },
      { k: 'pps', l: 'PPS Lab', h: 2, fac: 'Miss. Kripa Singh' },
    ],
    // Tuesday
    [
      { k: 'phy', l: 'Physics', fac: 'Dr. Niharika Kulshrestha' },
      { k: 'ai', l: 'IAI', fac: 'Mr. Nauman Jawaid' },
      { k: 'math', l: 'Math-I', fac: 'Dr. G.N. Tripathi' },
      { k: 'phy', l: 'Physics', fac: 'Dr. Niharika Kulshrestha' },
      { k: 'math', l: 'Math-I', fac: 'Dr. G.N. Tripathi' },
      { k: 'ai', l: 'IAI', fac: 'Mr. Nauman Jawaid' },
    ],
    // Wednesday
    [
      { k: 'beee', l: 'BEEE', fac: 'Mr. Vikash Kumar' },
      { k: 'uhv', l: 'UHV', fac: 'Mr. Ravi Ranajan' },
      { k: 'math', l: 'Math-I', fac: 'Dr. G.N. Tripathi' },
      { k: 'beee', l: 'BEEE', fac: 'Mr. Vikash Kumar' },
      { k: 'beee', l: 'BEEE Lab', h: 2, fac: 'Mr. Vikash Kumar' },
    ],
    // Thursday
    [
      { k: 'ai', l: 'IAI', fac: 'Mr. Nauman Jawaid' },
      { k: 'cfet', l: 'CFET', fac: 'Miss. Aiswarya Singh' },
      { k: 'phy', l: 'Physics', fac: 'Dr. Niharika Kulshrestha' },
      { k: 'ai', l: 'IAI', fac: 'Mr. Nauman Jawaid' },
      { k: 'cfet', l: 'CFET', fac: 'Miss. Aiswarya Singh' },
      { k: 'phy', l: 'Physics', fac: 'Dr. Niharika Kulshrestha' },
    ],
    // Friday
    [
      { k: 'math', l: 'Math-I', fac: 'Dr. G.N. Tripathi' },
      { k: 'beee', l: 'BEEE', fac: 'Mr. Vikash Kumar' },
      { k: 'phy', l: 'Physics', fac: 'Dr. Niharika Kulshrestha' },
      { k: 'beee', l: 'BEEE', fac: 'Mr. Vikash Kumar' },
      { k: 'math', l: 'Math-I', fac: 'Dr. G.N. Tripathi' },
      { k: 'phy', l: 'Physics', fac: 'Dr. Niharika Kulshrestha' },
    ],
    // Saturday
    [
      { k: 'beee', l: 'BEEE', fac: 'Mr. Vikash Kumar' },
      { k: 'cfet', l: 'CFET', fac: 'Miss. Aiswarya Singh' },
      { k: 'uhv', l: 'UHV', fac: 'Mr. Ravi Ranajan' },
      { k: 'uhv', l: 'UHV', fac: 'Mr. Ravi Ranajan' },
      { k: 'cfet', l: 'CFET', fac: 'Miss. Aiswarya Singh' },
      { k: 'beee', l: 'BEEE', fac: 'Mr. Vikash Kumar' },
    ],
  ],
};

/**
 * Dedicated Mathematics & Computing Schedule
 * Lok Nayak Jai Prakash Institute of Technology (LNJPIT), Chapra
 * Session: July–December, 2026 (Revised Time Table w.e.f. 29.10.2026) · Room No: 14
 */
export const MNC_TIMETABLE: BranchTimetable = {
  branchId: 'mnc',
  branchName: 'Mathematics & Computing',
  room: 'Room No: 14',
  effectiveDate: '29.10.2026',
  session: 'July–December, 2026',
  slots: TT.slots,
  days: TT.days,
  full: TT.full,
  grid: TT.grid,
  faculty: [
    { sNo: 1, subject: 'Engineering Physics', shortForm: 'Physics', ltp: '3-0-2', hours: '3-0-2', faculty: 'Dr. Niharika Kulshrestha' },
    { sNo: 2, subject: 'Engineering Mathematics-I', shortForm: 'Math-I', ltp: '3-0-0', hours: '3-0-0', faculty: 'Dr. G.N. Tripathi' },
    { sNo: 3, subject: 'Programming for Problem Solving Lab', shortForm: 'PPS', ltp: '0-0-2', hours: '0-0-2', faculty: 'Miss. Kripa Singh' },
    { sNo: 4, subject: 'Introduction to AI', shortForm: 'IAI', ltp: '3-0-0', hours: '3-0-0', faculty: 'Mr. Nauman Jawaid' },
    { sNo: 5, subject: 'Basics of Electrical & Electronics Engineering', shortForm: 'BEEE', ltp: '3-0-2', hours: '3-0-2', faculty: 'Mr. Vikash Kumar' },
    { sNo: 6, subject: 'Computer Fundamentals & Emerging Technologies', shortForm: 'CFET', ltp: '3-0-0', hours: '3-0-0', faculty: 'Miss. Aiswarya Singh' },
    { sNo: 7, subject: 'Universal Human Values', shortForm: 'UHV', ltp: '2-0-0', hours: '2-0-0', faculty: 'Mr. Ravi Ranajan' },
    { sNo: 8, subject: 'Essence of Indian Constitution', shortForm: 'EIC', ltp: '3-0-0', hours: '0-0-0', faculty: 'Dr. Ghanashyam Kumar Prajapati' },
  ],
};

export const BRANCH_TIMETABLES: Record<string, BranchTimetable> = {
  mnc: MNC_TIMETABLE,
};

export const DEFAULT_BRANCH_ID = 'mnc';
export const RULES: string[] = [
 'Read the whole paper for 5 minutes before writing a word. Mark the questions you can finish fastest.',
 'Start with your strongest section to bank marks and calm your hands.',
 'Numericals: write formula, then substitution, then the answer in a box with its unit.',
 'Draw the diagram before the explanation. Labels carry marks, so label every part.',
 'Give each question time in proportion to its marks. When time is up, move on.',
 'Leave two lines blank after every answer so you can add a missing point later.',
 'Show every step of a derivation; a wrong final line with correct steps still scores.',
 'For “differentiate between” questions, use a two-column table with at least four rows.',
 'Write units, signs and conclusions (“Hence rank = 3”). They are the easiest marks to forget.',
 'Last 10 minutes: reread numericals for sign and unit errors and add missing labels.'
];
export const WEEKS: WeekCountdownItem[] = [
 {w:'W−6',t:'Foundations',d:['Math-I Unit 1: rank, consistency, eigenvalues, 45 minutes every day','BEEE Unit 1: practise one mesh and one nodal problem daily','Wed Library slot: 20 Math-I problems from the class you attended on Tuesday','Sunday: start one formula sheet per subject and keep adding to it']},
 {w:'W−5',t:'Core numericals',d:['Math-I Unit 2 and 3: Rolle/Lagrange verification, Euler’s theorem, maxima–minima','BEEE Units 2 and 3: RLC phasor sums, transformer EMF and regulation','Physics Unit 1: Newton’s rings and grating derivations drawn from memory','Friday: write up the Physics lab record while the experiment is fresh']},
 {w:'W−4',t:'Derivation week',d:['Physics Units 2–4: Einstein coefficients, NA of fibre, particle in a box','Math-I Unit 4: change of order, polar/spherical coordinates, Beta–Gamma sums','BEEE Unit 4: rectifier waveforms, BJT characteristics, Zener regulator','Saturday remedial: bring every Math-I question you could not solve']},
 {w:'W−3',t:'Theory sweep',d:['CFET all five units: do 10 conversions and 5 complements every day','AI Units 1–3: trace one BFS, one A*, one alpha-beta, one resolution proof','UHV Units 1–3 and EIC Units 1–2: read once, make a one-page summary each','Thursday evening: first timed 90-minute Math-I paper']},
 {w:'W−2',t:'Close every gap',d:['AI Units 4–5: Bayes numericals, perceptron, k-means by hand','UHV Units 4–5, EIC Units 3–5: six amendments in one line each','Math-I Unit 5: verify Green, Stokes and Gauss on one example each','PPS Lab: write all 17 programs on paper once, then rehearse viva answers']},
 {w:'W−1',t:'Mock exam week',d:['One full timed paper per day, rotating subjects','Redraw every diagram from the Exam Diagrams section without looking','Finish the Free Marks list for each subject before anything else','Sleep before midnight; no new topics after Thursday']},
 {w:'Exam',t:'Execute',d:['Night before: read only the memory hooks and your formula sheets','Do not open a new topic; recheck what you already know','Morning: eat, arrive early, follow the ten exam-day rules','Between papers: five minutes of the next subject’s hooks, then rest']}
];

/**
 * Bihar Universities & Colleges — 2027 Holiday Calendar
 * Issuing Authority: Governor's Secretariat, Bihar (राज्यपाल सचिवालय, बिहार)
 * Notification Date: 27 November 2026 (27-11-26)
 * Signatory: Rachna Patil, Secretary to the Governor (रचना पाटिल, राज्यपाल के सचिव)
 * Total holiday days: 59 (including Sundays) / 53 (excluding Sundays)
 * Summer Vacation (for teachers only): 30 days (27 May to 25 June 2027)
 */
export const UNIVERSITY_HOLIDAYS_2027: UniversityHoliday[] = [
  {
    id: 1,
    name: 'नव वर्ष',
    englishName: "New Year's Day",
    startDate: '2027-01-01',
    endDate: '2027-01-01',
    daysDisplay: '01 January',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 2,
    name: 'मकर संक्रांति / गुरु गोविन्द सिंह जन्म दिवस',
    englishName: 'Makar Sankranti / Guru Gobind Singh Jayanti',
    startDate: '2027-01-15',
    endDate: '2027-01-15',
    daysDisplay: '15 January',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 3,
    name: 'कर्पूरी ठाकुर जयंती / शब-ए-बरात*',
    englishName: 'Karpoori Thakur Jayanti / Shab-e-Barat*',
    startDate: '2027-01-24',
    endDate: '2027-01-24',
    daysDisplay: '24 January',
    dayOfWeek: 'रविवार (Sunday)',
    totalDays: 1,
    note: 'Lunar-dependent date (*); may change with moon sighting',
  },
  {
    id: 4,
    name: 'गणतंत्र दिवस',
    englishName: 'Republic Day',
    startDate: '2027-01-26',
    endDate: '2027-01-26',
    daysDisplay: '26 January',
    dayOfWeek: 'मंगलवार (Tuesday)',
    totalDays: 1,
  },
  {
    id: 5,
    name: 'वसंत पंचमी',
    englishName: 'Vasant Panchami',
    startDate: '2027-02-11',
    endDate: '2027-02-11',
    daysDisplay: '11 February',
    dayOfWeek: 'गुरूवार (Thursday)',
    totalDays: 1,
  },
  {
    id: 6,
    name: 'संत रविदास जयंती',
    englishName: 'Sant Ravidas Jayanti',
    startDate: '2027-02-20',
    endDate: '2027-02-20',
    daysDisplay: '20 February',
    dayOfWeek: 'शनिवार (Saturday)',
    totalDays: 1,
  },
  {
    id: 7,
    name: 'महाशिवरात्रि',
    englishName: 'Mahashivratri',
    startDate: '2027-03-06',
    endDate: '2027-03-06',
    daysDisplay: '06 March',
    dayOfWeek: 'शनिवार (Saturday)',
    totalDays: 1,
  },
  {
    id: 8,
    name: 'ईद-उल-फितर / ईद*',
    englishName: 'Eid-ul-Fitr / Eid*',
    startDate: '2027-03-10',
    endDate: '2027-03-11',
    daysDisplay: '10 March*, 11 March*',
    dayOfWeek: 'बुधवार* व गुरूवार* (Wed* & Thu*)',
    totalDays: 2,
    note: 'Lunar-dependent date (*); may change with moon sighting',
  },
  {
    id: 9,
    name: 'बिहार दिवस / होलिकादहन / होली',
    englishName: 'Bihar Diwas / Holika Dahan / Holi',
    startDate: '2027-03-22',
    endDate: '2027-03-24',
    daysDisplay: '22 March to 24 March',
    dayOfWeek: 'सोमवार से बुधवार (Monday to Wednesday)',
    totalDays: 3,
  },
  {
    id: 10,
    name: 'गुड फ्राइडे',
    englishName: 'Good Friday',
    startDate: '2027-03-26',
    endDate: '2027-03-26',
    daysDisplay: '26 March',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 11,
    name: 'सम्राट अशोक अष्टमी / भीमराव अम्बेडकर जयंती',
    englishName: 'Samrat Ashok Ashtami / Dr. B. R. Ambedkar Jayanti',
    startDate: '2027-04-14',
    endDate: '2027-04-14',
    daysDisplay: '14 April',
    dayOfWeek: 'बुधवार (Wednesday)',
    totalDays: 1,
  },
  {
    id: 12,
    name: 'राम नवमी',
    englishName: 'Ram Navami',
    startDate: '2027-04-15',
    endDate: '2027-04-15',
    daysDisplay: '15 April',
    dayOfWeek: 'गुरूवार (Thursday)',
    totalDays: 1,
  },
  {
    id: 13,
    name: 'महावीर जयंती',
    englishName: 'Mahavir Jayanti',
    startDate: '2027-04-19',
    endDate: '2027-04-19',
    daysDisplay: '19 April',
    dayOfWeek: 'सोमवार (Monday)',
    totalDays: 1,
  },
  {
    id: 14,
    name: 'वीर कुंवर सिंह जयंती',
    englishName: 'Veer Kunwar Singh Jayanti',
    startDate: '2027-04-23',
    endDate: '2027-04-23',
    daysDisplay: '23 April',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 15,
    name: 'मई दिवस / श्रम दिवस',
    englishName: 'May Day / Labour Day',
    startDate: '2027-05-01',
    endDate: '2027-05-01',
    daysDisplay: '01 May',
    dayOfWeek: 'शनिवार (Saturday)',
    totalDays: 1,
  },
  {
    id: 16,
    name: 'जानकी नवमी',
    englishName: 'Janaki Navami',
    startDate: '2027-05-14',
    endDate: '2027-05-14',
    daysDisplay: '14 May',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 17,
    name: 'ईद-उल-जोहा / बकरीद*',
    englishName: 'Eid-ul-Zuha / Bakrid*',
    startDate: '2027-05-17',
    endDate: '2027-05-18',
    daysDisplay: '17 May*, 18 May*',
    dayOfWeek: 'सोमवार* व मंगलवार* (Mon* & Tue*)',
    totalDays: 2,
    note: 'Lunar-dependent date (*); may change with moon sighting',
  },
  {
    id: 18,
    name: 'बुद्ध पूर्णिमा',
    englishName: 'Buddha Purnima',
    startDate: '2027-05-20',
    endDate: '2027-05-20',
    daysDisplay: '20 May',
    dayOfWeek: 'गुरूवार (Thursday)',
    totalDays: 1,
  },
  {
    id: 19,
    name: 'मुहर्रम / यौम-ए-आशूरा*',
    englishName: 'Muharram / Yaum-e-Ashura*',
    startDate: '2027-06-16',
    endDate: '2027-06-17',
    daysDisplay: '16 June*, 17 June*',
    dayOfWeek: 'बुधवार* व गुरूवार* (Wed* & Thu*)',
    totalDays: 2,
    note: 'Lunar-dependent date (*); may change with moon sighting',
  },
  {
    id: 20,
    name: 'कबीर जयंती',
    englishName: 'Kabir Jayanti',
    startDate: '2027-06-18',
    endDate: '2027-06-18',
    daysDisplay: '18 June',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 21,
    name: 'चेहल्लुम*',
    englishName: 'Chehallum*',
    startDate: '2027-07-25',
    endDate: '2027-07-25',
    daysDisplay: '25 July*',
    dayOfWeek: 'रविवार* (Sunday*)',
    totalDays: 1,
    note: 'Lunar-dependent date (*); may change with moon sighting',
  },
  {
    id: 22,
    name: 'स्वतंत्रता दिवस / हजरत मोहम्मद साहब का जन्म दिवस*',
    englishName: "Independence Day / Prophet Muhammad's Birthday*",
    startDate: '2027-08-15',
    endDate: '2027-08-15',
    daysDisplay: '15 August',
    dayOfWeek: 'रविवार (Sunday)',
    totalDays: 1,
    note: "Prophet Muhammad's Birthday (*) is lunar-dependent",
  },
  {
    id: 23,
    name: 'अंतिम श्रावणी सोमवार',
    englishName: 'Last Shravani Monday',
    startDate: '2027-08-16',
    endDate: '2027-08-16',
    daysDisplay: '16 August',
    dayOfWeek: 'सोमवार (Monday)',
    totalDays: 1,
  },
  {
    id: 24,
    name: 'रक्षाबंधन',
    englishName: 'Raksha Bandhan',
    startDate: '2027-08-17',
    endDate: '2027-08-17',
    daysDisplay: '17 August',
    dayOfWeek: 'मंगलवार (Tuesday)',
    totalDays: 1,
  },
  {
    id: 25,
    name: 'श्री कृष्ण जन्माष्टमी',
    englishName: 'Shri Krishna Janmashtami',
    startDate: '2027-08-25',
    endDate: '2027-08-25',
    daysDisplay: '25 August',
    dayOfWeek: 'बुधवार (Wednesday)',
    totalDays: 1,
  },
  {
    id: 26,
    name: 'अनंत चतुर्दशी',
    englishName: 'Anant Chaturdashi',
    startDate: '2027-09-14',
    endDate: '2027-09-14',
    daysDisplay: '14 September',
    dayOfWeek: 'मंगलवार (Tuesday)',
    totalDays: 1,
  },
  {
    id: 27,
    name: 'विश्वकर्मा पूजा',
    englishName: 'Vishwakarma Puja',
    startDate: '2027-09-17',
    endDate: '2027-09-17',
    daysDisplay: '17 September',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 28,
    name: 'दुर्गा पूजा कलश स्थापन',
    englishName: 'Durga Puja Kalash Sthapana',
    startDate: '2027-10-01',
    endDate: '2027-10-01',
    daysDisplay: '01 October',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 29,
    name: 'महात्मा गाँधी जयंती',
    englishName: 'Mahatma Gandhi Jayanti',
    startDate: '2027-10-02',
    endDate: '2027-10-02',
    daysDisplay: '02 October',
    dayOfWeek: 'शनिवार (Saturday)',
    totalDays: 1,
  },
  {
    id: 30,
    name: 'दुर्गा पूजा / जय प्रकाश नारायण जयंती',
    englishName: 'Durga Puja / Jayaprakash Narayan Jayanti',
    startDate: '2027-10-06',
    endDate: '2027-10-11',
    daysDisplay: '06 October to 11 October',
    dayOfWeek: 'बुधवार से सोमवार (Wednesday to Monday)',
    totalDays: 6,
  },
  {
    id: 31,
    name: 'श्री कृष्ण सिंह जयंती',
    englishName: 'Shri Krishna Singh Jayanti',
    startDate: '2027-10-21',
    endDate: '2027-10-21',
    daysDisplay: '21 October',
    dayOfWeek: 'गुरूवार (Thursday)',
    totalDays: 1,
  },
  {
    id: 32,
    name: 'दीपावली / चित्रगुप्त पूजा / भाईदूज / छठ पूजा',
    englishName: 'Diwali / Chitragupta Puja / Bhai Dooj / Chhath Puja',
    startDate: '2027-10-28',
    endDate: '2027-11-05',
    daysDisplay: '28 October to 05 November',
    dayOfWeek: 'गुरूवार से शुक्रवार (Thursday to Friday)',
    totalDays: 9,
  },
  {
    id: 33,
    name: 'गुरु नानक जयंती / कार्तिक पूर्णिमा',
    englishName: 'Guru Nanak Jayanti / Kartik Purnima',
    startDate: '2027-11-14',
    endDate: '2027-11-14',
    daysDisplay: '14 November',
    dayOfWeek: 'रविवार (Sunday)',
    totalDays: 1,
  },
  {
    id: 34,
    name: 'डॉ. राजेन्द्र प्रसाद जयंती',
    englishName: 'Dr. Rajendra Prasad Jayanti',
    startDate: '2027-12-03',
    endDate: '2027-12-03',
    daysDisplay: '03 December',
    dayOfWeek: 'शुक्रवार (Friday)',
    totalDays: 1,
  },
  {
    id: 35,
    name: 'क्रिसमस दिवस',
    englishName: 'Christmas Day',
    startDate: '2027-12-25',
    endDate: '2027-12-25',
    daysDisplay: '25 December',
    dayOfWeek: 'शनिवार (Saturday)',
    totalDays: 1,
  },
  {
    id: 36,
    name: 'शीतकालीन अवकाश',
    englishName: 'Winter Vacation',
    startDate: '2027-12-26',
    endDate: '2027-12-31',
    daysDisplay: '26 December to 31 December',
    dayOfWeek: 'रविवार से शुक्रवार (Sunday to Friday)',
    totalDays: 6,
  },
];
