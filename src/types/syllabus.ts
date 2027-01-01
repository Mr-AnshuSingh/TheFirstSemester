export type SubjectId = 'beee' | 'phy' | 'math' | 'ai' | 'cfet' | 'uhv' | 'pps' | 'eic';

export interface Unit {
  /** Unit title */
  t: string;
  /** Contact hours or Lab Experiment range (e.g. '8h', 'LE 1–3') */
  h: string;
  /** Syllabus topics (prefixed with '★ ' if exam favourite) */
  topics: string[];
  /** Plain-English explanation of the unit */
  s: string;
  /** Key moves / formulas to learn cold */
  k: string[];
}

export interface SvgDiagram {
  /** Raw notebook-styled SVG markup */
  svg: string;
  /** Caption explaining the 2D exam sketch */
  c: string;
}

export interface ExamStrategy {
  /** Almost-guaranteed exam questions */
  q: string[];
  /** How to answer for full marks */
  a: string[];
  /** Common traps that cost marks */
  x: string[];
}

export interface Subject {
  id: SubjectId;
  code: string;
  name: string;
  co: string;
  sub: string;
  fac: string;
  cr: number;
  tag: string;
  why: string;
  eff: number;
  ret: number;
  tint: string;
  bg: string;
  call: string;
  num?: string;
  topN?: number;
  units: Unit[];
  dg: SvgDiagram[];
  ex: ExamStrategy;
  fm: string[];
  hook: string;
}

export interface SceneStep {
  /** Step headline */
  t: string;
  /** Detailed step description */
  d: string;
  /** Whether items in this step are rendered exclusively during this step */
  only?: boolean;
  /** Whether only this step's items are rendered (hiding accumulated earlier steps) */
  solo?: boolean;
  /** Optional explicit 0-based topic index within the unit */
  tp?: number;
}

export interface CameraConfig {
  yaw?: number;
  pitch?: number;
  zoom?: number;
  cy?: number;
}

export type Vec3 = [number, number, number];

export interface DrawOptions {
  c?: string;
  f?: string | null;
  w?: number;
  a?: number | string;
  d?: number[];
  sz?: number;
  b?: number | boolean;
  dx?: number;
  dy?: number;
  n?: 'x' | 'y' | 'z';
  seg?: number;
  nostroke?: boolean;
}

export interface SceneBuilderAPI {
  s(stepIndex: number): SceneBuilderAPI;
  L(pts: Vec3[], o?: DrawOptions): SceneBuilderAPI;
  A(p: Vec3, q: Vec3, o?: DrawOptions): SceneBuilderAPI;
  T(p: Vec3, str: string, o?: DrawOptions): SceneBuilderAPI;
  P(pts: Vec3[], o?: DrawOptions): SceneBuilderAPI;
  D(p: Vec3, r: number, o?: DrawOptions): SceneBuilderAPI;
  C(c: Vec3, r: number, o?: DrawOptions): SceneBuilderAPI;
  F(fn: (u: number) => Vec3, u0: number, u1: number, o?: DrawOptions): SceneBuilderAPI;
  X(c: Vec3, sz: Vec3, o?: DrawOptions): SceneBuilderAPI;
  Y(c: Vec3, r: number, h: number, o?: DrawOptions): SceneBuilderAPI;
  W(fn: (x: number, z: number) => number, xr: [number, number], zr: [number, number], n: number, o?: DrawOptions): SceneBuilderAPI;
  dyn(fn: (time: number, b: SceneBuilderAPI, params?: Record<string, number>) => void): SceneBuilderAPI;
}

export interface SceneParamConfig {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
  unit?: string;
}

export interface SceneDefinition {
  cam?: CameraConfig;
  steps: SceneStep[];
  params?: SceneParamConfig[];
  build: (B: SceneBuilderAPI) => void;
}

export type WorkedExampleMap = Record<string, string>;

export type TimetableSubjectKey = SubjectId | 'lib' | 'x' | 'chem' | 'cs' | 'egd' | 'be';

export interface TimetableCell {
  k: TimetableSubjectKey;
  l: string;
  g?: 'G1' | 'G2' | 'G1 & G2';
  h?: number;
  fac?: string;
  room?: string;
}

export interface FacultyAllocation {
  sNo: number;
  subject: string;
  shortForm: string;
  ltp: string;
  hours: string;
  faculty: string;
}

export interface BranchTimetable {
  branchId: string;
  branchName: string;
  room: string;
  effectiveDate: string;
  session: string;
  slots: string[];
  days: string[];
  full: string[];
  grid: TimetableCell[][];
  faculty: FacultyAllocation[];
}

export interface TimetableData {
  slots: string[];
  days: string[];
  full: string[];
  grid: TimetableCell[][];
}

export interface WeekCountdownItem {
  w: string;
  t: string;
  d: string[];
}

export interface UniversityHoliday {
  id: number;
  name: string;
  englishName: string;
  startDate: string;
  endDate: string;
  daysDisplay: string;
  dayOfWeek: string;
  totalDays: number;
  note?: string;
}


export interface PpsTraceFrame {
  line: number;
  explanation: string;
  variables: Record<string, string | number>;
  stdout?: string;
}

export interface PpsExperiment {
  id: string;
  codeNum: string;
  unitIndex: number;
  title: string;
  language: 'C' | 'C++';
  problem: string;
  code: string;
  sampleInput: string;
  expectedOutput: string;
  vivaTip: string;
  traceFrames: PpsTraceFrame[];
}

export interface TutorRequestPayload {
  subjectId: SubjectId;
  unitIndex: number;
  stepIndex: number;
  question: string;
  image?: string;
}

export interface TutorResponsePayload {
  answer: string;
  source: 'gemini' | 'offline_template';
  isLiveAi: boolean;
  contextUsed: {
    subjectName: string;
    subjectCode: string;
    unitNumber: number;
    unitTitle: string;
    activeStepTitle?: string;
  };
  appliedFormat?: {
    language: string;
    depth: string;
    style: string;
  };
  markingSchemeSteps?: string[];
  formulaHighlight?: string[];
  trapWarning?: string;
}

export interface QuizQuestion {
  id: string;
  subjectId: SubjectId;
  unitIndex: number;
  unitTitle: string;
  question: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  subjectId: SubjectId;
  unitIndex: number;
  unitTitle: string;
  front: string;
  back: string;
  category: 'formula' | 'definition' | 'theorem' | 'viva';
}

export interface FlashcardProgress {
  interval: number;
  repetition: number;
  easeFactor: number;
  dueDate: string;
  lastReviewed?: string;
}

export type ConfidenceLevel = 0 | 1 | 2;

export interface DiagramRef {
  svg: string;
  caption: string;
  redrawLabelMap?: Record<string, string>;
}

export interface TopicContent {
  explain: string[];
  definition: string;
  formula?: string;
  steps?: string[];
  examAnswer: string[];
  slip: string;
  diagram: DiagramRef;
}

export interface UnitStory {
  whatItIs: string;
  whyItMatters: string;
  howItWorks: string;
}

export interface KeyResultItem {
  formula: string;
  condition?: string;
  units?: string;
}

export interface ProblemPattern {
  pattern: string;
  method: string;
}

export interface CommonMistake {
  slip: string;
  correction: string;
}

export interface CheckQuestion {
  q: string;
  a: string;
}

export interface WorkedDepthExample {
  title: string;
  given: string[];
  steps: string[];
  answer: string;
}

export interface TopicDepth {
  intuition: string;
  definition: string;
  keyResults: KeyResultItem[];
  derivation?: string[];
  standardProblemTypes: ProblemPattern[];
  workedExample?: WorkedDepthExample;
  commonMistakes: CommonMistake[];
  examAnswerSkeleton: string[];
  checkYourself: CheckQuestion[];
  beyondSyllabus?: {
    label: string;
    summary: string;
  };
}

export type TopicDiagramMap = Record<string, DiagramRef[]>;
