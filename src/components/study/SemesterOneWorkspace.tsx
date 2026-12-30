'use client';

import React, { useEffect, useLayoutEffect, useState, useCallback, useRef, useMemo } from 'react';
import Link from 'next/link';
import {
  Maximize2,
  Minimize2,
  Box,
  ArrowUp,
  ChevronRight,
  ChevronsUpDown,
  Printer,
  Check,
  Archive,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { SC, SC_CLASSICAL_AI } from '@/data/scenes';
import { WORKED } from '@/data/worked';
import { WORKED_EXTRA, CLASSICAL_AI_WORKED_EXTRA } from '@/data/workedExtra';
import { TT, WEEKS, RULES, HUE } from '@/data/schedule';
import dynamic from 'next/dynamic';
import { KatexText } from '@/components/study/KatexRenderer';
import { Header } from '@/components/study/Header';
import { UnitSidebar } from '@/components/study/UnitSidebar';
import { LandingPortal, ONBOARDED_STORAGE_KEY } from '@/components/study/LandingPortal';
import { assignStepsToTopics, matchTopicToStepIndex } from '@/lib/topicStepMatch';

const NotebookCanvas3D = dynamic(
  () => import('@/components/canvas/NotebookCanvas3D').then((m) => m.NotebookCanvas3D),
  {
    ssr: false,
    loading: () => (
      <section id="stage" className="relative min-w-0 min-h-0 overflow-hidden h-full">
        <div id="cv" className="flex items-center justify-center bg-paper text-dim font-hand text-lg">
          Loading 3D workspace...
        </div>
        <div id="ovt" className="absolute left-4 top-3.5 pointer-events-none max-w-[52%]">
          <div className="text-xs font-mono font-bold tracking-[0.12em] uppercase text-accentRed">
            LNJPIT · Mathematics &amp; Computing
          </div>
          <h1 className="font-hand text-[30px] leading-[1.0] font-bold mt-0.5 text-ink">
            Semester I in 3D
          </h1>
        </div>
        <div id="cap" className="border-t-2 border-b-2 border-ink lg:absolute lg:bottom-4 lg:left-4 lg:right-4 p-3 bg-paper2">
          <h2 className="font-hand text-2xl font-bold text-ink">Step 1: Setup &amp; Principle</h2>
          <p className="text-base font-sans text-ink/90 leading-relaxed">
            Interactive 3D notebook and visual intuition for B.Tech Semester I at LNJPIT Chapra.
          </p>
        </div>
      </section>
    ),
  }
);

const PpsCodeRunner = dynamic(
  () => import('@/components/study/PpsCodeRunner').then((m) => m.PpsCodeRunner)
);
const AiTutorPanel = dynamic(
  () => import('@/components/study/AiTutorPanel').then((m) => m.AiTutorPanel),
  { loading: () => <div className="p-4 text-center font-hand text-dim">Starting AI Tutor...</div> }
);
const UnitQuiz = dynamic(
  () => import('@/components/study/UnitQuiz').then((m) => m.UnitQuiz),
  { loading: () => <div className="p-4 text-center font-hand text-dim">Loading quiz...</div> }
);
const ExamPlanModal = dynamic(
  () => import('@/components/study/ExamPlanModal').then((m) => m.ExamPlanModal)
);
const ClassesScheduledModal = dynamic(
  () => import('@/components/study/ClassesScheduledModal').then((m) => m.ClassesScheduledModal)
);
const AllNotesModal = dynamic(
  () => import('@/components/study/AllNotesModal').then((m) => m.AllNotesModal)
);
const MockTestModal = dynamic(
  () => import('@/components/study/MockTestModal').then((m) => m.MockTestModal)
);
const FlashcardsModal = dynamic(
  () => import('@/components/study/FlashcardsModal').then((m) => m.FlashcardsModal)
);
const CommandPaletteModal = dynamic(
  () => import('@/components/study/CommandPaletteModal').then((m) => m.CommandPaletteModal)
);
const FormulaSheetModal = dynamic(
  () => import('@/components/study/FormulaSheetModal').then((m) => m.FormulaSheetModal)
);
const BackupModal = dynamic(
  () => import('@/components/study/BackupModal').then((m) => m.BackupModal)
);
const AuthModal = dynamic(
  () => import('@/components/auth/AuthModal').then((m) => m.AuthModal)
);
import { ConfidenceLevel, FlashcardProgress } from '@/types/syllabus';
import { getTopicContent, getUnitStory } from '@/data/topicContent';
import { getTopicDepth } from '@/data/depth';
import { getExtraTopicDiagrams } from '@/data/topicDiagrams';
import {
  TopicDepthExplain,
  TopicDepthNotes,
  TopicDepthExam,
  prepareThemedSvg,
} from '@/components/study/TopicDepthPanel';
import { AnimatedTopicDiagram } from '@/components/study/AnimatedTopicDiagram';
import { resolveTopicAnimations, AnimatedDiagramItem } from '@/data/animatedDiagrams';
import {
  CLASSICAL_AI_SUBJECT,
  CLASSICAL_AI_WORKED,
  getClassicalAiTopicContent,
  getClassicalAiUnitStory,
  getClassicalAiTopicDepth,
} from '@/data/aiClassicalArchive';
import {
  StudyAddonsState,
  loadStudyAddons,
  saveStudyAddons,
} from '@/lib/studyAddonsStorage';
import { getExpandedQuestionsForUnit } from '@/data/expandedQuizBank';
import {
  DEFAULT_STUDY_STATE,
  PersistedStudyState,
  UnitViewState,
  loadStudyState,
  saveStudyState,
} from '@/lib/offlineStorage';
import { UnitDiagramItem } from '@/components/study/SvgDiagramViewer';
import { Scene3DSnapshotCanvas } from '@/components/canvas/Scene3DSnapshotCanvas';
import { ScrollRevealCard, ScrollRevealText } from '@/components/ui/ScrollReveal';
import { consumeOAuthUrlFeedback } from '@/lib/authRedirect';

const TABS = ['Explain', 'Notes', 'Topics', 'Quiz', 'Exam', 'AI Tutor'] as const;
const TAB_IDX_TO_NAME = ['explain', 'notes', 'topics', 'quiz', 'exam', 'tutor'] as const;
const SHOW_PERSONAL_NOTES: boolean = true;

const SUBJECT_DG_UNIT_MAP: Record<string, number[]> = {
  beee: [0, 1, 1, 2, 3, 3, 3, 4, 4],
  phy: [0, 0, 1, 1, 3, 4, 4],
  math: [0, 0, 1, 2, 3, 4],
  ai: [0, 2, 3, 3, 4],
  cfet: [0, 0, 1, 1, 3, 3, 4],
  uhv: [0, 1, 3],
  pps: [0, 2, 3, 4],
  eic: [1, 4, 3],
};

const TAB_NAME_TO_IDX: Record<string, number> = {
  explain: 0,
  notes: 1,
  topics: 2,
  quiz: 3,
  exam: 4,
  tutor: 5,
};

const stripFigurePrefix = (text: string): string =>
  text.replace(/^Figure\s+\d+(?:\.\d+)?\s*:\s*/i, '').trim();

const extractDiagramTitle = (svg: string, fallback: string): string => {
  const match = svg.match(/<text[^>]*class=["'][^"']*ta[^"']*["'][^>]*>([^<]+)<\/text>/i);
  if (match && match[1]) return match[1].trim();
  const firstText = svg.match(/<text[^>]*>([^<]+)<\/text>/i);
  if (firstText && firstText[1]) return firstText[1].trim();
  return fallback;
};

export interface SemesterOneWorkspaceProps {
  initialSubjectIdx?: number;
  initialUnitIdx?: number;
  initialTopicIdx?: number;
  initialTab?: number;
  forceSkipLanding?: boolean;
  canonicalBreadcrumbs?: Array<{ label: string; href?: string }>;
}

export default function SemesterOneWorkspace({
  initialSubjectIdx,
  initialUnitIdx,
  initialTopicIdx,
  initialTab,
  forceSkipLanding = false,
  canonicalBreadcrumbs,
}: SemesterOneWorkspaceProps = {}) {
  const safeInitSi =
    typeof initialSubjectIdx === 'number'
      ? Math.min(SUBJECTS.length - 1, Math.max(0, initialSubjectIdx))
      : 0;
  const safeInitUi =
    typeof initialUnitIdx === 'number'
      ? Math.min(SUBJECTS[safeInitSi].units.length - 1, Math.max(0, initialUnitIdx))
      : 0;

  const [st, setSt] = useState<PersistedStudyState>(() =>
    typeof initialTab === 'number' ? { ...DEFAULT_STUDY_STATE, tab: initialTab } : DEFAULT_STUDY_STATE
  );
  const [si, setSi] = useState<number>(safeInitSi);
  const [ui, setUi] = useState<number>(safeInitUi);
  const [step, setStep] = useState<number>(0);
  const [notesModalOpen, setNotesModalOpen] = useState<boolean>(false);
  const [planModalOpen, setPlanModalOpen] = useState<boolean>(false);
  const [classesModalOpen, setClassesModalOpen] = useState<boolean>(false);
  const [mockTestModalOpen, setMockTestModalOpen] = useState<boolean>(false);
  const [flashcardsModalOpen, setFlashcardsModalOpen] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [formulaSheetModalOpen, setFormulaSheetModalOpen] = useState<boolean>(false);
  const [backupModalOpen, setBackupModalOpen] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authInitialError, setAuthInitialError] = useState<string | null>(null);
  const [diagramModal, setDiagramModal] = useState<{
    svg?: string;
    anims?: AnimatedDiagramItem[];
    title: string;
    caption: string;
  } | null>(null);
  const [aiArchiveMode, setAiArchiveMode] = useState<boolean>(false);
  const [addons, setAddons] = useState<StudyAddonsState>({ reviewedNotes: {}, recallStatus: {} });
  const [notesFilter, setNotesFilter] = useState<'all' | 'core' | 'needs_review'>('all');
  const [topicsFilter, setTopicsFilter] = useState<'all' | 'core' | 'review_again'>('all');
  const [examGuessFilter, setExamGuessFilter] = useState<
    'all' | 'must_do' | 'high_yield' | 'classic_proof'
  >('all');
  const [expandedTopicRecalls, setExpandedTopicRecalls] = useState<Record<string, boolean>>({});
  const [expandAllNotes, setExpandAllNotes] = useState<boolean>(true);
  const [highlightTopicIdx, setHighlightTopicIdx] = useState<number | null>(null);
  const [openRecallAnswers, setOpenRecallAnswers] = useState<Record<string, boolean>>({});
  const [explainFullText, setExplainFullText] = useState<boolean>(false);
  const [isScrolledPastTop, setIsScrolledPastTop] = useState<boolean>(false);
  const [activeExplainTopicIdx, setActiveExplainTopicIdx] = useState<number | null>(
    typeof initialTopicIdx === 'number' ? initialTopicIdx : null
  );
  const [entryChecked, setEntryChecked] = useState<boolean>(forceSkipLanding);
  const [showLanding, setShowLanding] = useState<boolean>(false);
  const isLoadedRef = useRef<boolean>(false);
  const initPropsRef = useRef({
    safeInitSi,
    safeInitUi,
    initialTopicIdx,
    initialTab,
    forceSkipLanding,
  });
  const stageParkingRef = useRef<HTMLDivElement | null>(null);
  const stageHostRef = useRef<HTMLDivElement | null>(null);
  const activeTopicSlotRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Fast synchronous pre-check so deep links, OAuth feedback, and returning users never wait on IndexedDB
    let hasDeepParams = false;
    let hasFastOnboard = false;
    let oauthFeedbackError: string | null = null;
    if (typeof window !== 'undefined') {
      oauthFeedbackError = consumeOAuthUrlFeedback();
      const p = new URLSearchParams(window.location.search);
      hasDeepParams = Boolean(p.get('subject') || p.get('unit') || p.get('view') || p.get('step'));
      try {
        hasFastOnboard =
          localStorage.getItem(ONBOARDED_STORAGE_KEY) === '1' ||
          Boolean(localStorage.getItem('semester-taken-apart-v1'));
      } catch {
        hasFastOnboard = false;
      }
      if (oauthFeedbackError) {
        setAuthInitialError(oauthFeedbackError);
        setAuthModalOpen(true);
        setShowLanding(false);
        setEntryChecked(true);
      } else if (hasDeepParams || hasFastOnboard) {
        setShowLanding(false);
        setEntryChecked(true);
      }
    }

    setAddons(loadStudyAddons());

    loadStudyState().then((loaded) => {
      const initProps = initPropsRef.current;
      let deepTabOverride: number | null = null;
      let deepArchive = false;
      if (typeof window !== 'undefined' && window.location.search) {
        const p = new URLSearchParams(window.location.search);
        const tabParam = (p.get('tab') || '').toLowerCase();
        if (tabParam in TAB_NAME_TO_IDX) {
          deepTabOverride = TAB_NAME_TO_IDX[tabParam];
        } else if (tabParam && !isNaN(Number(tabParam))) {
          const nTab = parseInt(tabParam, 10);
          if (nTab >= 0 && nTab <= 5) deepTabOverride = nTab;
        }
        if (p.get('archive') === '1') {
          deepArchive = true;
        }
      }
      if (deepArchive) {
        setAiArchiveMode(true);
      }
      setSt((prev) => ({
        ...loaded,
        tab:
          typeof initProps.initialTab === 'number'
            ? initProps.initialTab
            : deepTabOverride !== null
            ? deepTabOverride
            : loaded.tab,
      }));
      let validSi = initProps.forceSkipLanding
        ? initProps.safeInitSi
        : Math.min(SUBJECTS.length - 1, Math.max(0, loaded.at?.[0] || 0));
      let validUi = initProps.forceSkipLanding
        ? initProps.safeInitUi
        : Math.min(
            SUBJECTS[validSi].units.length - 1,
            Math.max(0, loaded.at?.[1] || 0)
          );

      // Deep link parsing from URL search query (when not pinned to a canonical route)
      let deepMode: '3d' | '2d' | null = null;
      let deepStep: number | null = null;
      if (!initProps.forceSkipLanding && typeof window !== 'undefined' && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        const pSub = params.get('subject');
        const pUnit = params.get('unit');
        const pView = params.get('view');
        const pStep = params.get('step');

        if (pSub) {
          const foundSi = SUBJECTS.findIndex((s) => s.id === pSub || s.code === pSub);
          if (foundSi !== -1) validSi = foundSi;
        }
        if (pUnit) {
          const num = parseInt(pUnit, 10);
          if (!isNaN(num)) {
            if (num >= 1 && num <= SUBJECTS[validSi].units.length) validUi = num - 1;
            else if (num === 0) validUi = 0;
          }
        }
        if (pView === '2d' || pView === '3d') {
          deepMode = pView;
        }
        if (pStep) {
          const sNum = parseInt(pStep, 10);
          if (!isNaN(sNum)) {
            if (sNum >= 1) deepStep = sNum - 1;
            else if (sNum === 0) deepStep = 0;
          }
        }
      }

      if (initProps.forceSkipLanding && typeof initProps.initialTopicIdx === 'number') {
        const routeUnit = SUBJECTS[validSi]?.units?.[validUi];
        const routeScene = SC[`${SUBJECTS[validSi].id}:${validUi}`];
        if (routeUnit && routeScene) {
          const assignments = assignStepsToTopics(routeUnit.topics, routeScene.steps);
          const matchedStep = assignments[initProps.initialTopicIdx];
          if (matchedStep !== null && matchedStep !== undefined) {
            deepStep = matchedStep;
          }
        }
        setActiveExplainTopicIdx(initProps.initialTopicIdx);
      }

      const hasIdbProgress =
        Object.keys(loaded.done || {}).length > 0 ||
        Object.keys(loaded.customNotes || {}).length > 0 ||
        Object.keys(loaded.unitViews || {}).length > 0;

      if (!initProps.forceSkipLanding && !oauthFeedbackError && !hasDeepParams && !hasFastOnboard && !hasIdbProgress) {
        setShowLanding(true);
      } else {
        setShowLanding(false);
      }
      setEntryChecked(true);

      setSi(validSi);
      setUi(validUi);

      if (deepMode || deepStep !== null) {
        const sKey = `${SUBJECTS[validSi].id}:${validUi}`;
        setSt((prev) => {
          const existing = prev.unitViews?.[sKey];
          return {
            ...prev,
            unitViews: {
              ...(prev.unitViews || {}),
              [sKey]: {
                mode: deepMode || existing?.mode || '3d',
                step: deepStep !== null ? deepStep : (existing?.step ?? 0),
                camera: existing?.camera || { yaw: -0.55, pitch: 0.3, zoom: 1 },
                sliderValues: existing?.sliderValues || {},
                diagramIndex: existing?.diagramIndex || 0,
              },
            },
          };
        });
        if (deepStep !== null) {
          const deepUnit = SUBJECTS[validSi].units[validUi];
          const deepScene = SC[`${SUBJECTS[validSi].id}:${validUi}`];
          if (deepUnit && deepScene) {
            const assignments = assignStepsToTopics(deepUnit.topics, deepScene.steps);
            const matchedIdx = assignments.findIndex((s) => s === deepStep);
            if (matchedIdx !== -1) setActiveExplainTopicIdx(matchedIdx);
          }
        }
      }

      // Auto-enable battery saver on low-power mobile devices
      if (
        typeof window !== 'undefined' &&
        navigator.hardwareConcurrency &&
        navigator.hardwareConcurrency <= 4 &&
        window.innerWidth < 600
      ) {
        setSt((prev) => (prev.batterySaver ? prev : { ...prev, batterySaver: true }));
      }

      isLoadedRef.current = true;
    });
  }, []);

  // Keyboard shortcut for Command Palette (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Pure React state updater; writes are debounced in the effect below
  const persist = useCallback((updater: (prev: PersistedStudyState) => PersistedStudyState) => {
    setSt(updater);
  }, []);

  // Phase 4: Debounced persistence effect (~500ms debounce)
  useEffect(() => {
    if (!isLoadedRef.current || showLanding) return;
    const timer = setTimeout(() => {
      saveStudyState(st);
    }, 500);
    return () => clearTimeout(timer);
  }, [st, showLanding]);

  // Immediate flush before tab close / unmount
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (isLoadedRef.current) {
        saveStudyState(st);
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [st]);

  const handleImportState = (newState: PersistedStudyState) => {
    setSt(newState);
    saveStudyState(newState);
    const validSi = Math.min(SUBJECTS.length - 1, Math.max(0, newState.at?.[0] || 0));
    const validUi = Math.min(
      SUBJECTS[validSi].units.length - 1,
      Math.max(0, newState.at?.[1] || 0)
    );
    setSi(validSi);
    setUi(validUi);
  };

  const handleResetState = () => {
    setSt(DEFAULT_STUDY_STATE);
    saveStudyState(DEFAULT_STUDY_STATE);
    setSi(0);
    setUi(0);
  };

  const rawSubject = SUBJECTS[si];
  const isClassicalAi = rawSubject.id === 'ai' && aiArchiveMode;
  const activeSubject = isClassicalAi ? CLASSICAL_AI_SUBJECT : rawSubject;
  const safeUi = Math.min(activeSubject.units.length - 1, Math.max(0, ui));
  const activeUnit = activeSubject.units[safeUi];
  const sceneKey = `${rawSubject.id}:${safeUi}`;
  const topicStoragePrefix = isClassicalAi ? 'ai-archive' : activeSubject.id;
  const activeScene = useMemo(() => {
    const picked = isClassicalAi ? SC_CLASSICAL_AI[sceneKey] : SC[sceneKey];
    return (
      picked || {
        steps: [{ t: activeUnit.t, d: activeUnit.s }],
        build: () => {},
      }
    );
  }, [isClassicalAi, sceneKey, activeUnit.t, activeUnit.s]);
  const workedExample = isClassicalAi ? CLASSICAL_AI_WORKED[sceneKey] : WORKED[sceneKey];
  const workedExtra = isClassicalAi ? CLASSICAL_AI_WORKED_EXTRA[sceneKey] : WORKED_EXTRA[sceneKey];
  const unitStory = isClassicalAi ? getClassicalAiUnitStory(safeUi) : getUnitStory(activeSubject.id, safeUi);
  const quizQuestions = useMemo(
    () =>
      getExpandedQuestionsForUnit(activeSubject.id, safeUi, {
        isClassicalAiArchive: isClassicalAi,
      }),
    [activeSubject.id, safeUi, isClassicalAi]
  );

  const resolveTopicData = useCallback(
    (uIdx: number, tIdx: number) =>
      isClassicalAi
        ? getClassicalAiTopicContent(uIdx, tIdx)
        : getTopicContent(activeSubject.id, uIdx, tIdx),
    [isClassicalAi, activeSubject.id]
  );

  const resolveTopicDepthData = useCallback(
    (uIdx: number, tIdx: number) =>
      isClassicalAi
        ? getClassicalAiTopicDepth(uIdx, tIdx)
        : getTopicDepth(activeSubject.id, uIdx, tIdx),
    [isClassicalAi, activeSubject.id]
  );

  const updateAddons = useCallback((updater: (prev: StudyAddonsState) => StudyAddonsState) => {
    setAddons((prev) => {
      const next = updater(prev);
      saveStudyAddons(next);
      return next;
    });
  }, []);

  const isStandaloneLabUnit =
    ((activeSubject.id === 'beee' || activeSubject.id === 'phy') && safeUi === 5) ||
    activeSubject.id === 'pps';

  const cleanUnitBadge =
    (activeSubject.id === 'beee' || activeSubject.id === 'phy') && safeUi === 5
      ? 'Practical Lab'
      : activeSubject.id === 'pps'
      ? `Lab Set ${safeUi + 1}`
      : `Unit ${safeUi + 1}`;

  const isTopicDone = (subId: string, uIdx: number, tIdx: number) =>
    !!st.done[`${subId}:${uIdx}:${tIdx}`];

  const getTopicConfidence = (subId: string, uIdx: number, tIdx: number): ConfidenceLevel =>
    st.confidence?.[`${subId}:${uIdx}:${tIdx}`] ?? 0;

  const cycleTopicConfidence = (subId: string, uIdx: number, tIdx: number) => {
    const key = `${subId}:${uIdx}:${tIdx}`;
    const cur = getTopicConfidence(subId, uIdx, tIdx);
    const next: ConfidenceLevel = cur === 0 ? 1 : cur === 1 ? 2 : 0;
    persist((prev) => {
      const nextConf = { ...(prev.confidence || {}) };
      if (next === 0) delete nextConf[key];
      else nextConf[key] = next;

      // If marked Mastered (2), auto-mark done
      const nextDone = { ...prev.done };
      if (next === 2) nextDone[key] = 1;

      return { ...prev, confidence: nextConf, done: nextDone };
    });
  };

  const unitDoneCount = (subIdx: number, uIdx: number) => {
    const s = SUBJECTS[subIdx];
    return s.units[uIdx].topics.reduce(
      (acc, _, tIdx) => acc + (isTopicDone(s.id, uIdx, tIdx) ? 1 : 0),
      0
    );
  };

  const subjectDoneCount = (subIdx: number) => {
    const s = SUBJECTS[subIdx];
    return s.units.reduce((acc, _, uIdx) => acc + unitDoneCount(subIdx, uIdx), 0);
  };

  const totalTopicsAll = SUBJECTS.reduce((acc, s) => acc + (s.topN || 0), 0);
  const totalClearedAll = SUBJECTS.reduce((acc, _, idx) => acc + subjectDoneCount(idx), 0);

  const selectSubjectUnit = (nextSi: number, nextUi: number) => {
    if (nextSi !== si) {
      setAiArchiveMode(false);
    }
    setNotesFilter('all');
    setHighlightTopicIdx(null);
    setSi(nextSi);
    setUi(nextUi);
    setStep(0);
    setActiveExplainTopicIdx(null);
    persist((prev) => ({ ...prev, at: [nextSi, nextUi] }));
  };

  // Unit-level view state (mode, step, camera, sliderValues, diagramIndex)
  const currentUnitView = useMemo<UnitViewState>(() => {
    const saved = st.unitViews?.[sceneKey];
    if (saved) return saved;
    const initParams: Record<string, number> = {};
    if (activeScene.params) {
      for (const p of activeScene.params) {
        initParams[p.id] = p.defaultVal;
      }
    }
    return {
      mode: st.lastMode || '3d',
      step: 0,
      camera: {
        yaw: activeScene.cam?.yaw ?? -0.55,
        pitch: activeScene.cam?.pitch ?? 0.3,
        zoom: activeScene.cam?.zoom ?? 1,
      },
      sliderValues: initParams,
      diagramIndex: 0,
    };
  }, [st.unitViews, st.lastMode, sceneKey, activeScene]);

  const updateUnitView = useCallback(
    (patch: Partial<UnitViewState>) => {
      persist((prev) => {
        const existing = prev.unitViews?.[sceneKey] || currentUnitView;
        const updated = { ...existing, ...patch };
        return {
          ...prev,
          lastMode: patch.mode ? patch.mode : prev.lastMode,
          unitViews: {
            ...(prev.unitViews || {}),
            [sceneKey]: updated,
          },
        };
      });
    },
    [sceneKey, currentUnitView, persist]
  );

  // Sync deep link query params to URL without reloading
  useEffect(() => {
    if (!isLoadedRef.current || showLanding || typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    const activeTabIdx = Math.min(st.tab, TAB_IDX_TO_NAME.length - 1);
    url.searchParams.set('subject', rawSubject.id);
    url.searchParams.set('unit', String(safeUi + 1));
    url.searchParams.set('tab', TAB_IDX_TO_NAME[activeTabIdx]);
    url.searchParams.set('view', currentUnitView.mode);
    url.searchParams.set('step', String(currentUnitView.step + 1));
    if (isClassicalAi) {
      url.searchParams.set('archive', '1');
    } else {
      url.searchParams.delete('archive');
    }
    window.history.replaceState(null, '', url.toString());
  }, [rawSubject.id, isClassicalAi, safeUi, st.tab, currentUnitView.mode, currentUnitView.step, showLanding]);

  // Current unit diagrams from activeSubject.dg and topicContent in syllabus order
  const currentUnitDiagrams = useMemo<UnitDiagramItem[]>(() => {
    const list: UnitDiagramItem[] = [];

    // 1. Add mapped core hand-drawn exam diagrams for this specific unit first
    if (activeSubject.dg && activeSubject.dg.length > 0) {
      const unitMap = isClassicalAi
        ? [0, 1, 1, 1, 2, 3, 4]
        : SUBJECT_DG_UNIT_MAP[activeSubject.id] || [];
      activeSubject.dg.forEach((dg, i) => {
        const mappedUnit = unitMap[i] ?? -1;
        if (mappedUnit === safeUi) {
          list.push({
            title: `★ ${extractDiagramTitle(dg.svg, `${activeSubject.co} Core Diagram #${i + 1}`)}`,
            svg: dg.svg,
            caption: dg.c || `Diagram for ${cleanUnitBadge}`,
          });
        }
      });
    }

    // 2. Add topic-level diagrams from syllabus
    activeUnit.topics.forEach((tStr, tIdx) => {
      const tc = resolveTopicData(safeUi, tIdx);
      if (tc?.diagram?.svg) {
        list.push({
          title: tStr.replace(/^★\s*/, ''),
          svg: tc.diagram.svg,
          caption: stripFigurePrefix(tc.diagram.caption || tStr),
          redrawLabelMap: tc.diagram.redrawLabelMap,
        });
      }
    });

    // 3. Fallback: if no unit-specific diagrams exist, provide all subject exam diagrams
    if (list.length === 0 && activeSubject.dg && activeSubject.dg.length > 0) {
      activeSubject.dg.forEach((dg, i) => {
        list.push({
          title: extractDiagramTitle(dg.svg, `${activeSubject.co} Diagram #${i + 1}`),
          svg: dg.svg,
          caption: dg.c || '',
        });
      });
    }
    return list;
  }, [activeSubject, isClassicalAi, safeUi, activeUnit, cleanUnitBadge, resolveTopicData]);

  const toggleTopic = (topicKey: string, checked: boolean) => {
    persist((prev) => {
      const nextDone = { ...prev.done };
      if (checked) nextDone[topicKey] = 1;
      else delete nextDone[topicKey];
      return { ...prev, done: nextDone };
    });
  };

  const handleUpdateFlashcardProgress = (cardId: string, prog: FlashcardProgress) => {
    persist((prev) => ({
      ...prev,
      flashcards: {
        ...(prev.flashcards || {}),
        [cardId]: prog,
      },
    }));
  };

  // Close lightbox diagram preview on Escape
  useEffect(() => {
    if (!diagramModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDiagramModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [diagramModal]);

  const markOnboarded = () => {
    try {
      localStorage.setItem(ONBOARDED_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  const handleEnterNotebook = () => {
    markOnboarded();
    setShowLanding(false);
  };

  const handleSelectSubjectFromLanding = (subjectIdx: number, unitIdx: number = 0) => {
    markOnboarded();
    selectSubjectUnit(subjectIdx, unitIdx);
    setShowLanding(false);
  };

  const handleOpenLandingPortal = () => {
    setShowLanding(true);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.search = '';
      window.history.replaceState(null, '', url.toString());
    }
  };

  const topicStepAssignments = useMemo(() => {
    const primary = assignStepsToTopics(activeUnit.topics, activeScene.steps);
    return primary.map((assigned, idx) =>
      assigned !== null
        ? assigned
        : matchTopicToStepIndex(activeUnit.topics[idx], idx, activeUnit.topics.length, activeScene.steps)
    );
  }, [activeUnit.topics, activeScene.steps]);

  const firstMatchedTopicIdx = useMemo(() => {
    const idx = topicStepAssignments.findIndex((s) => s !== null);
    return idx !== -1 ? idx : 0;
  }, [topicStepAssignments]);

  const effectiveActiveTopicIdx =
    activeExplainTopicIdx !== null &&
    activeExplainTopicIdx < activeUnit.topics.length &&
    topicStepAssignments[activeExplainTopicIdx] !== null
      ? activeExplainTopicIdx
      : firstMatchedTopicIdx;

  const dockedStepIdx = topicStepAssignments[effectiveActiveTopicIdx] ?? 0;

  // Track window scroll to update sticky "Top" button and 60fps reading-progress bar
  useEffect(() => {
    let rafId: number | null = null;
    const syncScrollUi = () => {
      rafId = null;
      const y = window.scrollY;
      setIsScrolledPastTop(y > 140);
      if (scrollProgressRef.current) {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, y / maxScroll));
        scrollProgressRef.current.style.transform = `scaleX(${pct})`;
      }
    };
    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncScrollUi);
      }
    };
    syncScrollUi();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Dock single persistent <NotebookCanvas3D /> inside active matched topic card without unmounting
  useLayoutEffect(() => {
    if (!entryChecked || showLanding) return;
    const host = stageHostRef.current;
    const parking = stageParkingRef.current;
    const slot = activeTopicSlotRef.current;
    if (!host || !parking) return;
    const shouldDock = Math.min(st.tab, TABS.length - 1) === 0 && !explainFullText && Boolean(slot);
    if (shouldDock && slot) {
      if (host.parentNode !== slot) {
        slot.appendChild(host);
      }
    } else if (host.parentNode !== parking) {
      parking.appendChild(host);
    }
    return () => {
      if (host.parentNode !== parking && parking.isConnected) {
        parking.appendChild(host);
      }
    };
  }, [entryChecked, showLanding, st.tab, explainFullText, effectiveActiveTopicIdx, si, ui]);

  if (!entryChecked) {
    return <main aria-label="Loading Study Portal" className="min-h-screen bg-paper text-ink" />;
  }

  if (showLanding) {
    return (
      <LandingPortal
        subjects={SUBJECTS}
        subjectDoneCount={subjectDoneCount}
        unitDoneCount={unitDoneCount}
        totalClearedAll={totalClearedAll}
        totalTopicsAll={totalTopicsAll}
        onSelectSubjectNotebook={(idx) => handleSelectSubjectFromLanding(idx, 0)}
        onSelectSubjectUnit={(idx, uIdx) => handleSelectSubjectFromLanding(idx, uIdx)}
        onEnterNotebook={handleEnterNotebook}
      />
    );
  }

  return (
    <main
      id="app"
      aria-label="Semester One Study Notebook"
      className="flex flex-col min-h-screen"
    >
      <a
        href="#study"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-md focus:border-2 focus:border-gold font-bold shadow-lg"
      >
        Skip to study content
      </a>
      {canonicalBreadcrumbs && canonicalBreadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="border-b border-ink/20 bg-paper2/85 px-3 sm:px-5 py-1.5 text-xs sm:text-sm font-sans flex flex-wrap items-center gap-1.5 text-dim"
        >
          {canonicalBreadcrumbs.map((crumb, idx) => (
            <React.Fragment key={`${crumb.label}-${idx}`}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 shrink-0 text-dim/70" aria-hidden="true" />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-ink underline-offset-2 hover:underline font-medium transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-ink" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}
      <Header
        subjects={SUBJECTS}
        activeSubjectIndex={si}
        activeUnitIndex={ui}
        subjectDoneCount={subjectDoneCount}
        totalClearedAll={totalClearedAll}
        totalTopicsAll={totalTopicsAll}
        onSelectSubject={(idx) => selectSubjectUnit(idx, 0)}
        onSelectSubjectUnit={(idx, uIdx) => selectSubjectUnit(idx, uIdx)}
        unitDoneCount={unitDoneCount}
        onOpenNotesModal={() => setNotesModalOpen(true)}
        onOpenPlanModal={() => setPlanModalOpen(true)}
        onOpenClassesModal={() => setClassesModalOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenFlashcards={() => setFlashcardsModalOpen(true)}
        onOpenMockTest={() => setMockTestModalOpen(true)}
        onOpenFormulaSheet={() => setFormulaSheetModalOpen(true)}
        onOpenBackupModal={() => setBackupModalOpen(true)}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onOpenLandingPortal={handleOpenLandingPortal}
      />

      <UnitSidebar
        subject={activeSubject}
        activeUnitIndex={safeUi}
        unitDoneCount={(uIdx) =>
          isClassicalAi
            ? activeSubject.units[uIdx].topics.reduce(
                (acc, _, tIdx) => acc + (isTopicDone('ai-archive', uIdx, tIdx) ? 1 : 0),
                0
              )
            : unitDoneCount(si, uIdx)
        }
        onSelectUnit={(uIdx) => selectSubjectUnit(si, uIdx)}
        onSelectTopic={(tIdx) => {
          persist((prev) => ({ ...prev, tab: 0 }));
          const matchedStep = topicStepAssignments[tIdx];
          if (matchedStep !== null && matchedStep !== undefined) {
            setExplainFullText(false);
            setActiveExplainTopicIdx(tIdx);
            updateUnitView({ step: matchedStep, mode: '3d' });
          }
          setTimeout(() => {
            document.getElementById(`topic-card-${tIdx}`)?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }, 50);
        }}
      />

      <aside id="study" aria-label="Study this unit" className="w-full flex-1 flex flex-col bg-paper2">
        <div
          data-testid="study-tabs-bar"
          className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-ink bg-paper2"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-0 h-[2.5px] bg-ink/10 overflow-hidden"
          >
            <div
              ref={scrollProgressRef}
              data-testid="study-scroll-progress"
              className="h-full w-full origin-left bg-accentTeal transition-transform duration-75 ease-out"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <div id="tabs" role="tablist" className="flex overflow-x-auto flex-1 min-w-0">
            {TABS.map((tLabel, idx) => {
              const activeTab = Math.min(st.tab, TABS.length - 1);
              return (
                <button
                  key={tLabel}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === idx}
                  onClick={() => persist((prev) => ({ ...prev, tab: idx }))}
                  className={activeTab === idx ? 'on' : ''}
                >
                  {tLabel}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1.5 pr-2 shrink-0">
            {Math.min(st.tab, TABS.length - 1) === 0 && (
              <button
                type="button"
                data-testid="explain-expand-toggle"
                onClick={() => setExplainFullText((v) => !v)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-ink/40 bg-paper hover:bg-paper3 text-xs font-bold text-ink shrink-0 transition-colors"
                title={explainFullText ? 'Show 3D models inside topics' : 'Hide 3D diagrams for text-only focus'}
              >
                {explainFullText ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Show 3D View</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Expand Explain</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Full-Width Study Body: Single persistent 3D/2D Stage docks directly inside its matching Explain topic card */}
        <div className="relative flex-1 flex flex-col">
          <div
            ref={stageParkingRef}
            className="fixed -left-[9999px] top-0 w-[600px] h-[600px] invisible pointer-events-none"
            aria-hidden="true"
          >
            <div ref={stageHostRef} data-testid="explain-stage-pane" className="w-full h-full">
              <NotebookCanvas3D
                scene={activeScene}
                subjectShortName={activeSubject.co}
                unitIndex={safeUi}
                totalUnits={activeSubject.units.length}
                unitTitle={activeUnit.t}
                mode={currentUnitView.mode}
                onModeChange={(m) => updateUnitView({ mode: m })}
                step={dockedStepIdx}
                onStepChange={(s) => updateUnitView({ step: s })}
                camera={currentUnitView.camera}
                onCameraChange={(c) => updateUnitView({ camera: c })}
                sliderValues={currentUnitView.sliderValues}
                onSliderValuesChange={(vals) => updateUnitView({ sliderValues: vals })}
                diagramIndex={currentUnitView.diagramIndex}
                onDiagramIndexChange={(idx) => updateUnitView({ diagramIndex: idx })}
                unitDiagrams={currentUnitDiagrams}
                diagrams={activeSubject.dg}
                batterySaver={st.batterySaver ?? false}
                onToggleBatterySaver={() =>
                  persist((prev) => ({ ...prev, batterySaver: !prev.batterySaver }))
                }
              />
            </div>
          </div>

          <div id="tab-content" className="flex-1 min-w-0 p-4 sm:p-5 space-y-4">
          {rawSubject.id === 'ai' && (
            <div
              data-testid="ai-curriculum-switcher"
              className="no-print flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg border-[1.5px] border-ink bg-paper shadow-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Archive className="w-4 h-4 text-accentTeal shrink-0" aria-hidden="true" />
                <div className="text-xs sm:text-sm font-sans leading-snug">
                  <strong className="text-ink">
                    {isClassicalAi
                      ? 'Classical AI Archive (Preserved Reference Syllabus)'
                      : 'BEU Official Syllabus · Introduction to AI [100105]'}
                  </strong>
                  <span className="hidden md:inline text-dim ml-2">
                    {isClassicalAi
                      ? 'Includes PEAS, A*, Alpha-Beta, Resolution, Bayes Nets & Perceptron.'
                      : 'Units 1.0–5.0, IndiaAI, Bhashini, UPI/DPDP 2023 & Modules 5A/5B.'}
                  </span>
                </div>
              </div>
              <div className="inline-flex rounded-md border border-ink/40 bg-paper2 p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setAiArchiveMode(false);
                    setUi((u) => Math.min(SUBJECTS[si].units.length - 1, u));
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                    !isClassicalAi
                      ? 'bg-ink text-paper'
                      : 'text-ink/80 hover:bg-paper3'
                  }`}
                >
                  BEU Syllabus [100105]
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAiArchiveMode(true);
                    setUi((u) => Math.min(CLASSICAL_AI_SUBJECT.units.length - 1, u));
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                    isClassicalAi
                      ? 'bg-accentTeal text-paper'
                      : 'text-ink/80 hover:bg-paper3'
                  }`}
                >
                  Classical AI Archive
                </button>
              </div>
            </div>
          )}
          {/* TAB 0: EXPLAIN ("Understand it") — Each Topic Shows Only Its Own Matching 2D & 3D Diagram */}
          {Math.min(st.tab, TABS.length - 1) === 0 && (
            <div className="space-y-5">
              {(() => {
                const capStepObj = activeScene.steps[dockedStepIdx] || activeScene.steps[0];
                const capDiagramIdx = Math.min(
                  currentUnitView.diagramIndex,
                  Math.max(0, currentUnitDiagrams.length - 1)
                );
                const capDiagramObj = currentUnitDiagrams[capDiagramIdx];

                const renderDockedCapBar = () => (
                  <div id="cap" data-testid="explain-step-bar" className="mt-2.5">
                    {currentUnitView.mode === '2d' && currentUnitDiagrams.length > 1 && (
                      <div className="sn">
                        <button
                          type="button"
                          className="sb"
                          disabled={capDiagramIdx === 0}
                          onClick={() =>
                            updateUnitView({ diagramIndex: Math.max(0, capDiagramIdx - 1) })
                          }
                          aria-label="Previous diagram"
                          title="Previous diagram"
                        >
                          ←
                        </button>
                        <div className="dots">
                          {currentUnitDiagrams.map((d, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => updateUnitView({ diagramIndex: idx })}
                              className={
                                idx === capDiagramIdx ? 'on' : idx < capDiagramIdx ? 'done' : ''
                              }
                              title={d.title}
                            >
                              {idx + 1}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          className="sb"
                          disabled={capDiagramIdx >= currentUnitDiagrams.length - 1}
                          onClick={() =>
                            updateUnitView({
                              diagramIndex: Math.min(
                                currentUnitDiagrams.length - 1,
                                capDiagramIdx + 1
                              ),
                            })
                          }
                          aria-label="Next diagram"
                          title="Next diagram"
                        >
                          →
                        </button>
                      </div>
                    )}

                    <h2>
                      {currentUnitView.mode === '3d'
                        ? capStepObj?.t
                        : capDiagramObj?.title || '2D Exam Diagram'}
                    </h2>
                    <p id="cap-text">
                      {currentUnitView.mode === '3d'
                        ? capStepObj?.d
                        : capDiagramObj?.caption || ''}
                    </p>
                  </div>
                );

                return (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-1.5 border-b-2 border-ink flex-wrap gap-2">
                      <div>
                        <h3 className="font-hand text-2xl font-bold text-ink leading-tight">
                          <ScrollRevealText
                            text={
                              isStandaloneLabUnit
                                ? 'Practical Experiments & 3D Lab Models'
                                : 'Topic-by-Topic Intuition & 3D Diagrams'
                            }
                            resetKey={`${topicStoragePrefix}:${safeUi}:0`}
                          />
                        </h3>
                        <p className="text-xs font-sans text-dim">
                          Interactive 3D models inside every matching topic (drag to rotate, scroll to zoom; live animated 2D canvases live in Notes)
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        <span className="px-2 py-0.5 rounded border border-accentTeal/40 bg-accentTeal/10 text-[11px] font-mono font-bold text-accentTeal">
                          3D: {topicStepAssignments.filter((x) => x !== null).length}/{activeUnit.topics.length}
                        </span>
                        <span className="px-2 py-0.5 rounded border border-ink/25 bg-paper2 text-[11px] font-mono font-semibold text-ink/80">
                          {workedExtra ? '2 Worked' : '1 Worked'}
                        </span>
                        <span className="text-xs text-dim font-mono">{activeUnit.topics.length} topics</span>
                      </div>
                    </div>

                    {activeUnit.topics.map((top, tIdx) => {
                      const star = top.startsWith('★');
                      const cleanTitle = star ? top.slice(1).trim() : top;
                      const topicData = resolveTopicData(safeUi, tIdx);
                      const topicDepth = resolveTopicDepthData(safeUi, tIdx);
                      const matchedStepIdx = topicStepAssignments[tIdx];
                      const matchedStepObj =
                        matchedStepIdx !== null && matchedStepIdx !== undefined
                          ? activeScene.steps[matchedStepIdx]
                          : null;
                      const isDockedHere =
                        !explainFullText &&
                        effectiveActiveTopicIdx === tIdx &&
                        matchedStepIdx !== null &&
                        matchedStepIdx !== undefined;
                      const isLabTopic = isStandaloneLabUnit;

                      return (
                        <ScrollRevealCard
                          key={tIdx}
                          id={`topic-card-${tIdx}`}
                          resetKey={`${topicStoragePrefix}:${safeUi}:0`}
                          data-testid={`explain-topic-${tIdx}`}
                          className={`topic-card scroll-mt-14 p-3.5 bg-paper border-[1.5px] rounded-lg shadow-sketchy space-y-3 ${
                            isDockedHere ? 'border-accentRed' : 'border-ink'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pb-1.5 border-b border-dashed border-ink/20">
                            <div className="min-w-0 flex-1">
                              <h4 className="font-hand text-xl font-bold text-ink leading-snug">
                                {star && <span className="text-accentRed mr-1">★</span>}
                                <ScrollRevealText
                                  text={cleanTitle}
                                  resetKey={`${topicStoragePrefix}:${safeUi}:0`}
                                />
                              </h4>
                              {matchedStepObj ? (
                                <span className="text-xs font-sans text-dim block mt-0.5">
                                  3D Model · {matchedStepObj.t}
                                </span>
                              ) : (
                                <span className="text-xs font-sans text-dim block mt-0.5">
                                  Concept Breakdown · Live 2D diagram in Notes
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="text-xs font-mono px-2 py-0.5 rounded border border-ink/30 bg-gold/10 text-dim">
                                {isLabTopic ? `LE-${tIdx + 1}` : `Topic ${tIdx + 1}`}
                              </span>
                              {matchedStepIdx !== null && matchedStepIdx !== undefined && (
                                <button
                                  type="button"
                                  data-testid={`topic-sync-3d-${tIdx}`}
                                  onClick={() => {
                                    setExplainFullText(false);
                                    setActiveExplainTopicIdx(tIdx);
                                    updateUnitView({ step: matchedStepIdx, mode: '3d' });
                                  }}
                                  className={`text-xs font-bold px-2.5 py-1 rounded border inline-flex items-center gap-1 transition-colors ${
                                    isDockedHere
                                      ? 'border-accentRed bg-accentRed text-paper'
                                      : 'border-ink bg-paper2 hover:bg-paper3 text-ink'
                                  }`}
                                  title="Interact with this topic's matching 3D diagram"
                                >
                                  <Box className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>{isDockedHere ? '3D Diagram Active' : 'Interact 3D'}</span>
                                </button>
                              )}
                            </div>
                          </div>

                          {topicData ? (
                            <div className="text-base text-ink/90 leading-relaxed font-sans space-y-2">
                              {topicData.explain.map((sent, sIdx) => (
                                <p key={sIdx}><KatexText htmlOrText={sent} /></p>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-dim not-italic">Concept overview is being refined.</p>
                          )}

                          <TopicDepthExplain depth={topicDepth} />

                          {/* 3D Hand-Drawn Diagram Inside Every Matched Topic Card (No 2D SVG Diagrams in Explain) */}
                          {matchedStepObj && matchedStepIdx !== null && matchedStepIdx !== undefined && !explainFullText && (
                            <div className="mt-2 pt-2.5 border-t border-dashed border-ink/20">
                              {isDockedHere ? (
                                <div>
                                  <div
                                    ref={activeTopicSlotRef}
                                    data-testid="topic-3d-slot"
                                    className="w-full h-[340px] sm:h-[400px] lg:h-[420px] rounded-lg border-[1.5px] border-ink overflow-hidden bg-paper"
                                  />
                                  {renderDockedCapBar()}
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  <div
                                    role="button"
                                    tabIndex={0}
                                    data-testid={`topic-3d-preview-${tIdx}`}
                                    onClick={() => {
                                      setActiveExplainTopicIdx(tIdx);
                                      updateUnitView({ step: matchedStepIdx, mode: '3d' });
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setActiveExplainTopicIdx(tIdx);
                                        updateUnitView({ step: matchedStepIdx, mode: '3d' });
                                      }
                                    }}
                                    className="relative w-full h-[260px] sm:h-[320px] rounded-lg border-[1.5px] border-ink overflow-hidden bg-paper cursor-pointer group"
                                    title="Click to rotate, zoom & control this 3D diagram"
                                  >
                                    <Scene3DSnapshotCanvas
                                      scene={activeScene}
                                      step={matchedStepIdx}
                                      params={currentUnitView.sliderValues}
                                      label={cleanTitle}
                                    />
                                    <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full border border-ink/60 bg-paper/95 group-hover:bg-ink group-hover:text-paper text-ink text-xs font-hand font-bold inline-flex items-center gap-1 transition-colors shadow-xs">
                                      <Box className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                      <span>Click to Interact 3D</span>
                                    </span>
                                  </div>
                                  <div className="p-2.5 bg-paper2/70 rounded border border-ink/20">
                                    <h5 className="font-hand text-lg font-bold text-ink leading-snug">
                                      {matchedStepObj.t}
                                    </h5>
                                    <p className="text-sm font-sans text-ink/85 leading-relaxed mt-0.5">
                                      {matchedStepObj.d}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </ScrollRevealCard>
                      );
                    })}
                  </div>
                );
              })()}

              {/* In simple English / Big Picture */}
              {unitStory ? (
                <div className="box space-y-3 bg-paper p-4 rounded-lg border-[1.5px] border-ink shadow-sketchy">
                  <h3 className="font-hand text-xl font-bold text-accentRed pb-1 border-b border-dashed border-ink/20">
                    In Simple English &amp; Big Picture
                  </h3>
                  <div className="space-y-2 text-base text-ink/90 font-normal leading-relaxed font-sans">
                    <div>
                      <strong className="text-accentRed uppercase tracking-wider text-xs block font-mono font-bold">1. What It Is:</strong>
                      <p><KatexText htmlOrText={unitStory.whatItIs} /></p>
                    </div>
                    <div>
                      <strong className="text-accentRed uppercase tracking-wider text-xs block font-mono font-bold">2. Why It Matters:</strong>
                      <p><KatexText htmlOrText={unitStory.whyItMatters} /></p>
                    </div>
                    <div>
                      <strong className="text-accentRed uppercase tracking-wider text-xs block font-mono font-bold">3. How It Works:</strong>
                      <p><KatexText htmlOrText={unitStory.howItWorks} /></p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="box">
                  <h3 className="font-hand text-xl font-bold text-accentRed">In Simple English</h3>
                  <p className="text-base leading-relaxed text-ink/90 font-normal font-sans">
                    <KatexText htmlOrText={activeUnit.s} />
                  </p>
                </div>
              )}

              {/* Step by step, with the 3D diagram */}
              <div className="box space-y-3">
                <div className="flex items-center justify-between pb-1 border-b-2 border-ink">
                  <h3 className="font-hand text-xl font-bold text-ink">Step by Step, with the 3D Diagram</h3>
                  <span className="text-xs font-mono text-dim">{activeScene.steps.length} steps</span>
                </div>
                <div className="space-y-2">
                  {activeScene.steps.map((p, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => updateUnitView({ step: i, mode: '3d' })}
                      className={`w-full text-left p-3 rounded-lg border-[1.5px] transition-all flex items-start gap-3 cursor-pointer whitespace-normal break-words min-w-0 ${
                        i === currentUnitView.step && currentUnitView.mode === '3d'
                          ? 'bg-gold/15 border-accentRed shadow-sketchy font-semibold'
                          : 'bg-paper border-ink/30 hover:border-ink hover:bg-gold/10'
                      }`}
                      title={`Jump 3D model to Step ${i + 1}`}
                    >
                      <i className={`not-italic w-6 h-6 rounded-full border border-ink flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                        i === currentUnitView.step && currentUnitView.mode === '3d' ? 'bg-accentRed text-paper' : 'bg-paper text-ink'
                      }`}>
                        {i + 1}
                      </i>
                      <div className="flex-1 min-w-0">
                        <b className="font-hand text-base sm:text-lg text-ink block leading-snug whitespace-normal break-words">{p.t}</b>
                        <span className="text-xs sm:text-sm text-dim font-sans leading-relaxed block mt-0.5 whitespace-normal break-words">{p.d}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Key moves to learn cold */}
              {activeUnit.k && activeUnit.k.length > 0 && (
                <div className="box space-y-2 bg-paper p-4 rounded-lg border-[1.5px] border-ink shadow-sketchy">
                  <h3 className="font-hand text-xl font-bold text-accentRed pb-1 border-b border-dashed border-ink/20">
                    Key Moves to Learn Cold
                  </h3>
                  <ul className="keys space-y-2 list-none p-0 m-0">
                    {activeUnit.k.map((kStr, kIdx) => (
                      <li key={kIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-ink font-sans leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-accentRed mt-2 shrink-0" />
                        <div className="min-w-0 flex-1 overflow-x-auto"><KatexText htmlOrText={kStr} /></div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(workedExample || workedExtra) && (
                <div className="box space-y-3">
                  <h3 className="font-hand text-xl font-bold text-ink">Unit Worked Numerical Problem</h3>
                  {workedExample && (
                    <div className="text-sm md:text-base font-mono bg-paper p-3.5 rounded-lg border-[1.5px] border-ink whitespace-pre-wrap leading-relaxed shadow-sketch">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-accentTeal block mb-1.5">
                        Walkthrough 1 — Foundation
                      </span>
                      <KatexText htmlOrText={workedExample} />
                    </div>
                  )}
                  {workedExtra && (
                    <div className="text-sm md:text-base font-mono bg-paper2 p-3.5 rounded-lg border-[1.5px] border-ink/70 whitespace-pre-wrap leading-relaxed shadow-sketch">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-accentRed block mb-1.5">
                        Walkthrough 2 — Applied &amp; Verification
                      </span>
                      <KatexText htmlOrText={workedExtra} />
                    </div>
                  )}
                </div>
              )}

              {activeSubject.id === 'pps' && <PpsCodeRunner unitIndex={safeUi} />}
            </div>
          )}

          {/* TAB 1: NOTES (Authoritative Study Notebook — zero exam-scheme clutter) */}
          {Math.min(st.tab, TABS.length - 1) === 1 && (() => {
            const totalTopicsInUnit = activeUnit.topics.length;
            const reviewedCount = activeUnit.topics.reduce(
              (acc, _, idx) => acc + (addons.reviewedNotes[`${topicStoragePrefix}:${safeUi}:${idx}`] ? 1 : 0),
              0
            );
            const coreCount = activeUnit.topics.filter((t) => t.startsWith('★')).length;
            const needsReviewCount = totalTopicsInUnit - reviewedCount;
            const filteredEntries = activeUnit.topics
              .map((top, tIdx) => ({ top, tIdx }))
              .filter(({ top, tIdx }) => {
                if (notesFilter === 'core') return top.startsWith('★');
                if (notesFilter === 'needs_review') {
                  return !addons.reviewedNotes[`${topicStoragePrefix}:${safeUi}:${tIdx}`];
                }
                return true;
              });

            return (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b-2 border-ink">
                  <div>
                    <h3 className="font-hand text-2xl font-bold text-ink">
                      <ScrollRevealText
                        text={`Study Notebook · ${activeSubject.co} · ${cleanUnitBadge}`}
                        resetKey={`${topicStoragePrefix}:${safeUi}:1`}
                      />
                    </h3>
                    <p className="text-sm text-dim">
                      Definitions, formulas, derivations, live animated 2D diagrams, core results &amp; worked examples
                    </p>
                  </div>
                  <div className="no-print flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md border border-ink/35 bg-paper text-xs font-mono font-bold text-accentTeal">
                      Reviewed: {reviewedCount}/{totalTopicsInUnit}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandAllNotes((v) => !v)}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 border border-ink/40 rounded font-sans font-semibold bg-paper hover:bg-paper3"
                      title="Expand or collapse all derivations, worked examples, and confusion pairs"
                    >
                      <ChevronsUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{expandAllNotes ? 'Collapse All' : 'Expand All'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1 text-xs px-3 py-1.5 border-[1.5px] border-ink rounded font-hand font-bold bg-paper hover:bg-gold/20"
                    >
                      <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Print Unit Notes</span>
                    </button>
                  </div>
                </div>

                {/* Compact 1-Row Filter Bar (avoids duplicating #units TOPICS strip) */}
                <div className="no-print flex flex-wrap items-center justify-between gap-2 py-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        ['all', `All (${totalTopicsInUnit})`],
                        ['core', `★ Core (${coreCount})`],
                        ['needs_review', `Needs Review (${needsReviewCount})`],
                      ] as const
                    ).map(([fKey, fLabel]) => (
                      <button
                        key={fKey}
                        type="button"
                        onClick={() => setNotesFilter(fKey)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                          notesFilter === fKey
                            ? 'border-ink bg-ink text-paper'
                            : 'border-ink/25 bg-paper text-ink/80 hover:bg-paper3'
                        }`}
                      >
                        {fLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Topic & Formula Jump Index (clears filter, expands card, smooth-scrolls & highlights) */}
                {activeUnit.topics.length > 0 && (
                  <nav
                    aria-label="Quick Topic Jump Index"
                    className="no-print p-3 rounded-lg border border-ink/25 bg-paper2/60 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink/80">
                        Jump to Topic ({activeUnit.topics.length})
                      </span>
                      <span className="text-[11px] font-sans text-dim">
                        Click a pill to open &amp; scroll directly
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeUnit.topics.map((topName, jumpIdx) => {
                        const isStarJump = topName.startsWith('★');
                        const shortLabel = (isStarJump ? topName.slice(1).trim() : topName).replace(
                          /:\s.*$/,
                          ''
                        );
                        const isJumpReviewed = Boolean(
                          addons.reviewedNotes[`${topicStoragePrefix}:${safeUi}:${jumpIdx}`]
                        );
                        return (
                          <button
                            key={jumpIdx}
                            type="button"
                            onClick={() => {
                              setNotesFilter('all');
                              setExpandAllNotes(true);
                              setHighlightTopicIdx(jumpIdx);
                              window.setTimeout(() => {
                                document
                                  .getElementById(`notes-topic-${jumpIdx}`)
                                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }, 80);
                              window.setTimeout(() => {
                                setHighlightTopicIdx((cur) => (cur === jumpIdx ? null : cur));
                              }, 2400);
                            }}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border transition-colors ${
                              highlightTopicIdx === jumpIdx
                                ? 'border-accentTeal bg-accentTeal text-paper'
                                : isJumpReviewed
                                ? 'border-accentTeal/45 bg-accentTeal/10 text-ink hover:border-ink'
                                : 'border-ink/25 bg-paper text-ink/85 hover:border-ink hover:bg-gold/15'
                            }`}
                          >
                            <span className="font-mono font-bold text-accentRed">
                              {isStandaloneLabUnit ? `LE${jumpIdx + 1}` : jumpIdx + 1}
                            </span>
                            {isStarJump && <span className="text-accentRed">★</span>}
                            <span className="truncate max-w-[180px]">{shortLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </nav>
                )}

                {/* Before You Start + Formula/Rule Cheat Card (Authoritative Notebook Orientation) */}
                {notesFilter === 'all' && (unitStory || (activeUnit.k && activeUnit.k.length > 0)) && (
                  <div className="space-y-3">
                    {unitStory && (
                      <div className="p-3.5 rounded-lg border border-ink/30 bg-paper2/70 space-y-1.5">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-accentTeal block">
                          Before You Start · Unit Intuition &amp; Practical Link
                        </span>
                        <p className="text-sm font-sans text-ink/90 leading-relaxed">
                          <KatexText htmlOrText={unitStory.whatItIs} />{' '}
                          <KatexText htmlOrText={unitStory.whyItMatters} />
                        </p>
                      </div>
                    )}
                    {activeUnit.k && activeUnit.k.length > 0 && (
                      <div className="p-3.5 rounded-lg border border-ink/30 bg-gold/10 space-y-2">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-accentRed block">
                          Unit Formula &amp; Core Rule Cheat Card ({activeUnit.k.length} anchors)
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {activeUnit.k.map((ruleStr, rIdx) => (
                            <div
                              key={rIdx}
                              className="p-2 rounded border border-ink/20 bg-paper text-xs sm:text-sm font-sans text-ink/90 leading-snug overflow-x-auto"
                            >
                              <KatexText htmlOrText={ruleStr} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {filteredEntries.length === 0 ? (
                  <div className="p-5 text-center rounded-lg border border-dashed border-ink/30 bg-paper text-sm text-dim">
                    Every topic in this filter is already reviewed! Switch back to All to inspect full notes.
                  </div>
                ) : (
                  filteredEntries.map(({ top, tIdx }) => {
                    const star = top.startsWith('★');
                    const cleanTitle = star ? top.slice(1).trim() : top;
                    const topicData = resolveTopicData(safeUi, tIdx);
                    const topicDepth = resolveTopicDepthData(safeUi, tIdx);
                    const extraDiagrams = isClassicalAi
                      ? []
                      : getExtraTopicDiagrams(activeSubject.id, safeUi, tIdx);
                    const topicAnims = resolveTopicAnimations(
                      activeSubject.id,
                      safeUi,
                      cleanTitle,
                      { isClassicalAiArchive: isClassicalAi }
                    );
                    const reviewKey = `${topicStoragePrefix}:${safeUi}:${tIdx}`;
                    const isNoteReviewed = Boolean(addons.reviewedNotes[reviewKey]);
                    const toggleNoteReviewed = () =>
                      updateAddons((prev) => {
                        const nextRev = { ...prev.reviewedNotes };
                        if (nextRev[reviewKey]) delete nextRev[reviewKey];
                        else nextRev[reviewKey] = true;
                        return { ...prev, reviewedNotes: nextRev };
                      });

                    return (
                      <ScrollRevealCard
                        key={tIdx}
                        id={`notes-topic-${tIdx}`}
                        resetKey={`${topicStoragePrefix}:${safeUi}:1`}
                        className={`topic-card scroll-mt-14 p-4 bg-paper border-[1.5px] rounded-lg shadow-sketchy space-y-3 font-sans transition-colors ${
                          highlightTopicIdx === tIdx
                            ? 'border-accentTeal ring-2 ring-accentTeal/25'
                            : 'border-ink'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-ink/30 pb-1.5">
                          <h4 className="font-hand text-xl font-bold text-ink">
                            {star && <span className="text-accentRed mr-1">★</span>}
                            <ScrollRevealText
                              text={cleanTitle}
                              resetKey={`${topicStoragePrefix}:${safeUi}:1`}
                            />
                          </h4>
                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            {topicDepth && (
                              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold border border-gold/50 bg-gold/15 text-ink/85">
                                Depth ✓
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={toggleNoteReviewed}
                              className={`no-print inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold border transition-colors ${
                                isNoteReviewed
                                  ? 'border-accentTeal bg-accentTeal/15 text-accentTeal'
                                  : 'border-ink/30 bg-paper2 text-ink/75 hover:border-ink'
                              }`}
                            >
                              <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                              <span>{isNoteReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
                            </button>
                            <span className="text-xs font-mono text-dim">
                              {isStandaloneLabUnit ? `LE-${tIdx + 1}` : `Topic ${tIdx + 1}`}
                            </span>
                          </div>
                        </div>

                        {topicData ? (
                          <div className="space-y-3.5 text-base">
                            {/* 1. Definition */}
                            <div>
                              <span className="font-bold text-accentRed uppercase tracking-wider text-xs block font-mono">
                                1. DEFINITION
                              </span>
                              <p className="font-normal text-ink/90 leading-relaxed">
                                <KatexText htmlOrText={topicData.definition} />
                              </p>
                            </div>

                            {/* 2. Formula or rule (boxed) */}
                            {topicData.formula && (
                              <div>
                                <span className="font-bold text-dim uppercase tracking-wider text-xs block font-mono">
                                  2. FORMULA / RULE
                                </span>
                                <div className="p-2.5 bg-gold/10 border-[1.5px] border-ink rounded font-mono text-base my-1.5 overflow-x-auto max-w-full">
                                  <KatexText htmlOrText={topicData.formula} />
                                </div>
                              </div>
                            )}

                            {/* 3. Derivation or procedure steps */}
                            {topicData.steps && topicData.steps.length > 0 && (
                              <div>
                                <span className="font-bold text-dim uppercase tracking-wider text-xs block font-mono">
                                  3. STEP-BY-STEP DERIVATION / METHOD
                                </span>
                                <ul className="space-y-1.5 list-none pl-1 text-ink/90 text-base">
                                  {topicData.steps.map((stItem, sIdx) => (
                                    <li key={sIdx} className="leading-relaxed">
                                      <KatexText htmlOrText={stItem} />
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* 4. Live Animated 2D Concept Diagram (Notes Section) */}
                            {(topicAnims.length > 0 || topicData.diagram) && (
                              <div data-testid={`notes-2d-diagram-${tIdx}`} className="space-y-2">
                                <span className="font-bold text-dim uppercase tracking-wider text-xs block font-mono">
                                  4. LIVE ANIMATED CONCEPT DIAGRAM
                                </span>
                                {topicAnims.length > 0 ? (
                                  <AnimatedTopicDiagram items={topicAnims} title={cleanTitle} />
                                ) : (
                                  topicData.diagram && (
                                    <div
                                      role="button"
                                      tabIndex={0}
                                      onClick={() =>
                                        setDiagramModal({
                                          svg: prepareThemedSvg(
                                            topicData.diagram!.svg,
                                            stripFigurePrefix(topicData.diagram!.caption) || cleanTitle
                                          ),
                                          title: cleanTitle,
                                          caption: stripFigurePrefix(topicData.diagram!.caption),
                                        })
                                      }
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                          e.preventDefault();
                                          setDiagramModal({
                                            svg: prepareThemedSvg(
                                              topicData.diagram!.svg,
                                              stripFigurePrefix(topicData.diagram!.caption) || cleanTitle
                                            ),
                                            title: cleanTitle,
                                            caption: stripFigurePrefix(topicData.diagram!.caption),
                                          });
                                        }
                                      }}
                                      dangerouslySetInnerHTML={{
                                        __html: prepareThemedSvg(
                                          topicData.diagram.svg,
                                          stripFigurePrefix(topicData.diagram.caption) || cleanTitle
                                        ),
                                      }}
                                      className="dg-themed w-full bg-paper rounded border border-ink/20 px-3 py-2 my-1 overflow-x-auto cursor-zoom-in [&_svg]:w-full [&_svg]:h-auto [&_svg_.a]:stroke-[var(--red)]"
                                    />
                                  )
                                )}
                                {topicData.diagram && (
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-dim font-hand">
                                    <span>{stripFigurePrefix(topicData.diagram.caption)}</span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setDiagramModal({
                                          svg: prepareThemedSvg(
                                            topicData.diagram!.svg,
                                            stripFigurePrefix(topicData.diagram!.caption) || cleanTitle
                                          ),
                                          anims: topicAnims.length > 0 ? topicAnims : undefined,
                                          title: cleanTitle,
                                          caption: stripFigurePrefix(topicData.diagram!.caption),
                                        })
                                      }
                                      className="no-print font-mono text-[11px] px-2 py-0.5 rounded border border-ink/30 bg-paper2 text-ink hover:bg-gold/15"
                                    >
                                      Static Vector Sketch
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}

                            <TopicDepthNotes
                              depth={topicDepth}
                              extraDiagrams={extraDiagrams}
                              cleanTitle={cleanTitle}
                              onZoomDiagram={(m) => setDiagramModal(m)}
                              isReviewed={isNoteReviewed}
                              onToggleReviewed={toggleNoteReviewed}
                              forceExpand={expandAllNotes}
                            />
                          </div>
                        ) : (
                          <p className="text-sm text-dim not-italic">
                            Structured summary notes for this topic are queued for the next content pass.
                          </p>
                        )}
                      </ScrollRevealCard>
                    );
                  })
                )}

                {/* Full Unit Worked Walkthroughs inside Study Notebook & Print Pack */}
                {(workedExample || workedExtra) && (
                  <div className="space-y-2.5 p-4 rounded-lg border-[1.5px] border-ink bg-paper shadow-sketchy">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-accentRed block">
                      Unit Worked Solutions — Complete Calculations &amp; Traces
                    </span>
                    {workedExample && (
                      <div className="text-sm font-sans bg-paper2/70 p-3 rounded border border-ink/25 whitespace-pre-wrap leading-relaxed">
                        <strong className="font-mono text-xs uppercase text-accentTeal block mb-1">
                          Solved Numerical / Case 1
                        </strong>
                        <KatexText htmlOrText={workedExample} />
                      </div>
                    )}
                    {workedExtra && (
                      <div className="text-sm font-sans bg-gold/10 p-3 rounded border border-ink/25 whitespace-pre-wrap leading-relaxed">
                        <strong className="font-mono text-xs uppercase text-accentRed block mb-1">
                          Solved Numerical / Trace 2
                        </strong>
                        <KatexText htmlOrText={workedExtra} />
                      </div>
                    )}
                  </div>
                )}

                {/* Collapsible Personal Margin Notes (Saved Offline) */}
                {SHOW_PERSONAL_NOTES && (
                  <details className="no-print group rounded-lg border border-ink/30 bg-paper p-3 mt-4">
                    <summary className="cursor-pointer font-hand text-lg font-bold text-ink flex items-center justify-between gap-2 select-none list-none">
                      <span className="inline-flex items-center gap-1.5">
                        <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90" />
                        <span>Personal Margin Notes ({activeSubject.co} · {cleanUnitBadge})</span>
                      </span>
                      <span className="text-xs font-mono text-dim">Saved offline</span>
                    </summary>
                    <textarea
                      rows={4}
                      value={st.customNotes[`${topicStoragePrefix}:${safeUi}`] || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        persist((prev) => ({
                          ...prev,
                          customNotes: { ...prev.customNotes, [`${topicStoragePrefix}:${safeUi}`]: val },
                        }));
                      }}
                      placeholder={`Jot down quick formulas, professor cues, or reminders for ${activeUnit.t}...`}
                      className="w-full mt-2.5 p-2.5 text-sm font-sans bg-paper2 border border-ink/30 rounded-lg focus:outline-none focus:border-ink"
                    />
                  </details>
                )}
              </div>
            );
          })()}

          {/* TAB 2: TOPICS (Checklist + Live 2D + 3D Jump + 1-Mark Recall) */}
          {Math.min(st.tab, TABS.length - 1) === 2 && (() => {
            let totalRecallCards = 0;
            let masteredRecallCards = 0;
            activeUnit.topics.forEach((_, idx) => {
              const items = resolveTopicDepthData(safeUi, idx)?.checkYourself || [];
              items.forEach((__, rIdx) => {
                totalRecallCards++;
                if (addons.recallStatus[`${topicStoragePrefix}:${safeUi}:${idx}:${rIdx}`] === 'got_it') {
                  masteredRecallCards++;
                }
              });
            });

            const filteredTopics = activeUnit.topics
              .map((t, idx) => ({ t, idx }))
              .filter(({ t, idx }) => {
                if (topicsFilter === 'core') return t.startsWith('★');
                if (topicsFilter === 'review_again') {
                  const items = resolveTopicDepthData(safeUi, idx)?.checkYourself || [];
                  return items.some(
                    (_, rIdx) =>
                      addons.recallStatus[`${topicStoragePrefix}:${safeUi}:${idx}:${rIdx}`] ===
                      'review_again'
                  );
                }
                return true;
              });

            return (
              <div className="space-y-3">
                <div className="ct flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">
                    {activeUnit.t}:{' '}
                    {isClassicalAi
                      ? activeUnit.topics.reduce(
                          (acc, _, tIdx) => acc + (isTopicDone('ai-archive', safeUi, tIdx) ? 1 : 0),
                          0
                        )
                      : unitDoneCount(si, safeUi)}
                    /{activeUnit.topics.length} cleared
                  </span>
                  <span className="text-xs text-dim normal-case">
                    Dot: ○ Unstudied · ◐ Familiar · ● Mastered
                  </span>
                </div>

                {/* Recall Progress & Filter Bar */}
                <div className="no-print flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg border border-ink/25 bg-paper">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        ['all', `All (${activeUnit.topics.length})`],
                        ['core', '★ Core'],
                        ['review_again', 'Review Again'],
                      ] as const
                    ).map(([fKey, fLabel]) => (
                      <button
                        key={fKey}
                        type="button"
                        onClick={() => setTopicsFilter(fKey)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${
                          topicsFilter === fKey
                            ? 'border-ink bg-ink text-paper'
                            : 'border-ink/25 bg-paper2 text-ink/80 hover:bg-paper3'
                        }`}
                      >
                        {fLabel}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    {totalRecallCards > 0 && (
                      <>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border border-accentTeal/40 bg-accentTeal/10 text-accentTeal">
                          {masteredRecallCards}/{totalRecallCards} Recall Mastered
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const prefix = `${topicStoragePrefix}:${safeUi}:`;
                            updateAddons((prev) => {
                              const nextStatus = { ...prev.recallStatus };
                              Object.keys(nextStatus).forEach((k) => {
                                if (k.startsWith(prefix)) delete nextStatus[k];
                              });
                              return { ...prev, recallStatus: nextStatus };
                            });
                            setOpenRecallAnswers({});
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold border border-ink/25 bg-paper2 text-dim hover:text-ink"
                          title="Reset recall check progress for this unit"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reset</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {filteredTopics.length === 0 ? (
                  <div className="p-5 text-center rounded-lg border border-dashed border-ink/30 bg-paper text-sm text-dim">
                    No topics flagged &ldquo;Review Again&rdquo; right now. Switch back to All to practice recall cards!
                  </div>
                ) : (
                  filteredTopics.map(({ t, idx }) => {
                    const star = t.startsWith('★');
                    const label = star ? t.slice(1).trim() : t;
                    const key = `${topicStoragePrefix}:${safeUi}:${idx}`;
                    const checked = isTopicDone(topicStoragePrefix, safeUi, idx);
                    const conf = getTopicConfidence(topicStoragePrefix, safeUi, idx);
                    const topicData = resolveTopicData(safeUi, idx);
                    const topicDepth = resolveTopicDepthData(safeUi, idx);
                    const topicAnims = resolveTopicAnimations(activeSubject.id, safeUi, label, {
                      isClassicalAiArchive: isClassicalAi,
                    });
                    const matchedStepIdx = topicStepAssignments[idx];
                    const recallList = topicDepth?.checkYourself || [];
                    const showAllRecallsHere = Boolean(expandedTopicRecalls[key]);
                    const visibleRecalls = showAllRecallsHere ? recallList : recallList.slice(0, 1);

                    return (
                      <div
                        key={key}
                        className="rounded-lg border border-transparent hover:border-ink/15 hover:bg-gold/10 transition-colors px-2 py-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label className="tk flex-1 min-w-[200px] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) => toggleTopic(key, e.target.checked)}
                            />
                            <span className="bx">
                              <svg viewBox="0 0 24 24">
                                <path d="M5 12l5 5 9-10" />
                              </svg>
                            </span>
                            <span className="tx text-base">
                              {star && <span className="st">★</span>}
                              {label}
                            </span>
                          </label>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {matchedStepIdx !== null && matchedStepIdx !== undefined && (
                              <button
                                type="button"
                                onClick={() => {
                                  setExplainFullText(false);
                                  setActiveExplainTopicIdx(idx);
                                  updateUnitView({ step: matchedStepIdx, mode: '3d' });
                                  persist((prev) => ({ ...prev, tab: 0 }));
                                }}
                                className="px-2 py-0.5 text-xs font-mono border border-ink/30 rounded bg-paper hover:bg-gold/20 text-dim hover:text-ink"
                                title="Jump to 3D interactive step in Explain tab"
                              >
                                3D View
                              </button>
                            )}

                            {(topicAnims.length > 0 || topicData?.diagram) && (
                              <button
                                type="button"
                                onClick={() =>
                                  setDiagramModal({
                                    anims: topicAnims.length > 0 ? topicAnims : undefined,
                                    svg: topicData?.diagram
                                      ? prepareThemedSvg(topicData.diagram.svg, label)
                                      : undefined,
                                    title: label,
                                    caption: topicData?.diagram
                                      ? stripFigurePrefix(topicData.diagram.caption)
                                      : `${label} · Live animated visual`,
                                  })
                                }
                                className="px-2 py-0.5 text-xs font-mono border border-ink/30 rounded bg-paper hover:bg-gold/20 text-dim hover:text-ink"
                                title="Open interactive 2D animated diagram"
                              >
                                {topicAnims.length > 0 ? `Live 2D (${topicAnims.length})` : '2D Diagram'}
                              </button>
                            )}

                            {/* 3-State Confidence Dot */}
                            <button
                              type="button"
                              onClick={() => cycleTopicConfidence(topicStoragePrefix, safeUi, idx)}
                              className="w-6 h-6 rounded-full flex items-center justify-center border-[1.5px] border-ink bg-paper hover:bg-gold/20 shrink-0 transition-colors"
                              title={
                                conf === 2
                                  ? 'Mastered (click to reset)'
                                  : conf === 1
                                  ? 'Familiar (click for Mastered)'
                                  : 'Unstudied (click for Familiar)'
                              }
                              aria-label="Toggle confidence rating"
                            >
                              {conf === 2 ? (
                                <span className="w-3.5 h-3.5 rounded-full bg-accentTeal block" />
                              ) : conf === 1 ? (
                                <span className="w-2.5 h-2.5 rounded-full bg-gold block" />
                              ) : (
                                <span className="w-1.5 h-1.5 rounded-full bg-ink/25 block" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Practical 1-Mark Self-Check Flip Cards */}
                        {visibleRecalls.length > 0 && (
                          <div className="ml-8 mt-1.5 space-y-1.5">
                            {visibleRecalls.map((recallItem, rIdx) => {
                              const recallKey = `${topicStoragePrefix}:${safeUi}:${idx}:${rIdx}`;
                              const recallState = addons.recallStatus[recallKey];
                              const isRecallOpen = Boolean(openRecallAnswers[recallKey]);
                              return (
                                <div
                                  key={recallKey}
                                  className="p-2 rounded border border-ink/15 bg-paper/90 text-xs sm:text-sm space-y-1.5"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-ink/90 font-medium">
                                      <strong className="font-mono text-[11px] uppercase text-accentTeal mr-1.5">
                                        {recallList.length > 1 ? `1-Mark Recall #${rIdx + 1}:` : '1-Mark Recall:'}
                                      </strong>
                                      <KatexText htmlOrText={recallItem.q} />
                                    </span>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      {recallState && (
                                        <span
                                          className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold uppercase ${
                                            recallState === 'got_it'
                                              ? 'bg-accentTeal/15 text-accentTeal'
                                              : 'bg-accentRed/15 text-accentRed'
                                          }`}
                                        >
                                          {recallState === 'got_it' ? 'Got it' : 'Review Again'}
                                        </span>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setOpenRecallAnswers((prev) => ({
                                            ...prev,
                                            [recallKey]: !prev[recallKey],
                                          }))
                                        }
                                        className="px-2 py-0.5 rounded border border-ink/30 bg-paper2 text-xs font-semibold hover:bg-paper3"
                                      >
                                        {isRecallOpen ? 'Hide Answer' : 'Reveal Answer'}
                                      </button>
                                    </div>
                                  </div>
                                  {isRecallOpen && (
                                    <div className="pt-1 border-t border-dashed border-ink/15 flex flex-wrap items-center justify-between gap-2">
                                      <div className="text-ink/85 flex-1 min-w-[180px]">
                                        <KatexText htmlOrText={recallItem.a} />
                                      </div>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateAddons((prev) => ({
                                              ...prev,
                                              recallStatus: { ...prev.recallStatus, [recallKey]: 'got_it' },
                                            }))
                                          }
                                          className={`px-2 py-0.5 rounded text-xs font-bold border ${
                                            recallState === 'got_it'
                                              ? 'border-accentTeal bg-accentTeal text-paper'
                                              : 'border-accentTeal/50 text-accentTeal hover:bg-accentTeal/10'
                                          }`}
                                        >
                                          Got it
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateAddons((prev) => ({
                                              ...prev,
                                              recallStatus: {
                                                ...prev.recallStatus,
                                                [recallKey]: 'review_again',
                                              },
                                            }))
                                          }
                                          className={`px-2 py-0.5 rounded text-xs font-bold border ${
                                            recallState === 'review_again'
                                              ? 'border-accentRed bg-accentRed text-paper'
                                              : 'border-accentRed/50 text-accentRed hover:bg-accentRed/10'
                                          }`}
                                        >
                                          Review Again
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                            {recallList.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedTopicRecalls((prev) => ({ ...prev, [key]: !prev[key] }))
                                }
                                className="text-[11px] font-mono font-bold text-accentTeal hover:underline"
                              >
                                {showAllRecallsHere
                                  ? 'Show fewer recall checks'
                                  : `+ Show ${recallList.length - 1} more recall check${recallList.length - 1 > 1 ? 's' : ''}`}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            );
          })()}

          {/* TAB 3: QUIZ */}
          {Math.min(st.tab, TABS.length - 1) === 3 && (
            <UnitQuiz
              subject={activeSubject}
              unitIndex={safeUi}
              questionsOverride={quizQuestions}
              onLaunchMockTest={() => setMockTestModalOpen(true)}
              onRecordResult={(qId, isCorrect) => {
                if (!isCorrect) {
                  persist((prev) => ({
                    ...prev,
                    weakSpots: {
                      ...(prev.weakSpots || {}),
                      [qId]: ((prev.weakSpots || {})[qId] || 0) + 1,
                    },
                  }));
                }
              }}
            />
          )}

          {/* TAB 4: EXAM (Marking Skeletons, Slips & Full-Marks Method) */}
          {Math.min(st.tab, TABS.length - 1) === 4 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-ink">
                <div>
                  <h3 className="font-hand text-2xl font-bold text-ink">
                    Exam Blueprint · {activeSubject.co} · {cleanUnitBadge}
                  </h3>
                  <p className="text-xs sm:text-sm text-dim">
                    Full-marks answer skeletons, common examiner traps &amp; subject strategy
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center gap-1 text-xs px-3 py-1.5 border-[1.5px] border-ink rounded font-hand font-bold bg-paper hover:bg-gold/20"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print Exam Sheet</span>
                </button>
              </div>

              {/* Topic-Level 4-5M / 14M Answer Skeletons & Common Slips */}
              <div className="box space-y-3">
                <h3>Unit Answer Skeletons &amp; Common Exam Slips</h3>
                <div className="space-y-3">
                  {activeUnit.topics.map((top, tIdx) => {
                    const cleanTitle = top.replace(/^★\s*/, '').trim();
                    const topicData = resolveTopicData(safeUi, tIdx);
                    const topicDepth = resolveTopicDepthData(safeUi, tIdx);
                    if (!topicData && !topicDepth) return null;

                    return (
                      <div key={tIdx} className="space-y-2">
                        {topicDepth && topicDepth.examAnswerSkeleton.length > 0 ? (
                          <TopicDepthExam depth={topicDepth} topicTitle={cleanTitle} />
                        ) : (
                          topicData &&
                          topicData.examAnswer.length > 0 && (
                            <div className="p-3.5 rounded-xl border border-ink/25 bg-paper space-y-2 text-sm">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="font-hand text-xl font-bold text-ink">{cleanTitle}</h4>
                                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accentTeal">
                                  Write This for Full Marks
                                </span>
                              </div>
                              <ul className="list-disc list-inside space-y-1 text-ink/90">
                                {topicData.examAnswer.map((ans, aIdx) => (
                                  <li key={aIdx} className="leading-relaxed">
                                    <KatexText htmlOrText={ans} />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )
                        )}
                        {topicData?.slip && (
                          <div className="p-2.5 bg-accentRed/10 border-l-2 border-accentRed rounded-r text-sm text-accentRed">
                            <span className="font-bold font-mono uppercase text-[11px] mr-1.5">
                              COMMON EXAM SLIP ({cleanTitle}):
                            </span>
                            <KatexText htmlOrText={topicData.slip} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="box space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3>Almost-guaranteed questions · {activeSubject.co}</h3>
                  <div className="no-print flex flex-wrap items-center gap-1">
                    {(
                      [
                        ['all', 'All'],
                        ['must_do', 'Must-Do ★'],
                        ['high_yield', 'High Yield'],
                        ['classic_proof', 'Classic Proof'],
                      ] as const
                    ).map(([gKey, gLabel]) => (
                      <button
                        key={gKey}
                        type="button"
                        onClick={() => setExamGuessFilter(gKey)}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold border transition-colors ${
                          examGuessFilter === gKey
                            ? 'border-ink bg-ink text-paper'
                            : 'border-ink/25 bg-paper text-ink/75 hover:bg-paper3'
                        }`}
                      >
                        {gLabel}
                      </button>
                    ))}
                  </div>
                </div>
                <ul className="xq space-y-1.5">
                  {activeSubject.ex.q
                    .map((qText, i) => {
                      const lowerQ = qText.toLowerCase();
                      const tag: 'must_do' | 'classic_proof' | 'high_yield' =
                        lowerQ.includes('[long]')
                          ? 'must_do'
                          : /\b(prove|proof|theorem|derive|show that|verify)\b/.test(lowerQ)
                          ? 'classic_proof'
                          : 'high_yield';
                      return { qText, i, tag };
                    })
                    .filter((item) => examGuessFilter === 'all' || item.tag === examGuessFilter)
                    .map(({ qText, i, tag }) => (
                      <li key={i} data-m={i + 1} className="flex flex-wrap items-center justify-between gap-2">
                        <span className="flex-1 min-w-[200px]">{qText}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase shrink-0 border ${
                            tag === 'must_do'
                              ? 'border-accentRed/40 bg-accentRed/10 text-accentRed'
                              : tag === 'classic_proof'
                              ? 'border-accentTeal/40 bg-accentTeal/10 text-accentTeal'
                              : 'border-gold/50 bg-gold/15 text-ink'
                          }`}
                        >
                          {tag === 'must_do'
                            ? 'Must-Do ★'
                            : tag === 'classic_proof'
                            ? 'Classic Proof'
                            : 'High Yield'}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
              <div className="box space-y-2.5">
                <h3>4–5M &amp; 14M Full-Marks Structure · {activeSubject.co}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                  <div className="p-3 rounded-lg border border-ink/25 bg-paper space-y-1">
                    <span className="font-mono font-bold text-[11px] uppercase text-accentTeal block">
                      4–5 Mark Short Answer Skeleton
                    </span>
                    <p className="text-ink/85 leading-relaxed">
                      1-line definition -&gt; Neat labelled diagram/equation -&gt; Clean numeric substitution with units -&gt; Boxed conclusion.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border border-ink/25 bg-paper space-y-1">
                    <span className="font-mono font-bold text-[11px] uppercase text-accentRed block">
                      14 Mark Long Answer Skeleton
                    </span>
                    <p className="text-ink/85 leading-relaxed">
                      Given/Assumptions -&gt; Diagram/Circuit -&gt; Stepwise derivation or truth table -&gt; Solved numerical check -&gt; Limit/Trap note.
                    </p>
                  </div>
                </div>
                <ul className="xq">
                  {activeSubject.ex.a.map((a, i) => (
                    <li key={i} data-m={i + 1}>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="box space-y-2.5">
                <h3>Exam Trap Cards · What Costs Marks</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {activeSubject.ex.x.map((trapText, i) => (
                    <div
                      key={i}
                      className="rounded-lg bg-gold/10 border border-accentRed/35 border-l-4 border-l-accentRed p-3 flex items-start gap-2.5 text-sm text-ink/90"
                    >
                      <AlertTriangle className="w-4 h-4 text-accentRed shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accentRed block">
                          Exam Trap #{i + 1}
                        </span>
                        <p className="leading-snug mt-0.5">{trapText}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="hook">
                <small>EXAM-MORNING CHANT</small>
                {activeSubject.hook}
              </div>
            </div>
          )}

          {/* TAB 5: AI TUTOR */}
          {Math.min(st.tab, TABS.length - 1) === 5 && (
            <AiTutorPanel
              subject={activeSubject}
              unitIndex={safeUi}
              stepIndex={currentUnitView.step}
              activeStep={activeScene.steps[currentUnitView.step] || activeScene.steps[0]}
              onSelectUnit={(idx) => selectSubjectUnit(si, idx)}
              onOpenNotes={() => persist((prev) => ({ ...prev, tab: 1 }))}
              onOpenQuiz={() => persist((prev) => ({ ...prev, tab: 3 }))}
              onSaveNote={(noteText) => {
                const key = `${topicStoragePrefix}:${safeUi}`;
                persist((prev) => {
                  const existing = prev.customNotes[key] || '';
                  const updated = existing
                    ? `${existing}\n\n---\n**AI Tutor Solution:**\n${noteText}`
                    : `**AI Tutor Solution:**\n${noteText}`;
                  return {
                    ...prev,
                    customNotes: {
                      ...prev.customNotes,
                      [key]: updated,
                    },
                  };
                });
              }}
            />
          )}
          </div>
        </div>
      </aside>

      <ExamPlanModal
        open={planModalOpen}
        subjects={SUBJECTS}
        labGroup={st.lab || 'G1'}
        examDate={st.exam || ''}
        onChangeLabGroup={(g) => persist((prev) => ({ ...prev, lab: g }))}
        onChangeExamDate={(d) => persist((prev) => ({ ...prev, exam: d }))}
        onClose={() => setPlanModalOpen(false)}
      />

      <AllNotesModal
        open={notesModalOpen}
        subjects={SUBJECTS}
        onClose={() => setNotesModalOpen(false)}
      />

      <MockTestModal
        open={mockTestModalOpen}
        onClose={() => setMockTestModalOpen(false)}
        onRecordWeakSpots={(weakList) => {
          persist((prev) => {
            const nextWeak = { ...(prev.weakSpots || {}) };
            weakList.forEach((w) => {
              const k = `${w.subjectId}:${w.unitIndex}`;
              nextWeak[k] = (nextWeak[k] || 0) + 1;
            });
            return { ...prev, weakSpots: nextWeak };
          });
        }}
      />

      <FlashcardsModal
        open={flashcardsModalOpen}
        subjects={SUBJECTS}
        progressMap={st.flashcards || {}}
        onUpdateProgress={handleUpdateFlashcardProgress}
        onClose={() => setFlashcardsModalOpen(false)}
      />

      <CommandPaletteModal
        open={commandPaletteOpen}
        subjects={SUBJECTS}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectSubjectUnit={(sIdx, uIdx) => selectSubjectUnit(sIdx, uIdx)}
        onOpenMockTest={() => setMockTestModalOpen(true)}
        onOpenFlashcards={() => setFlashcardsModalOpen(true)}
        onOpenPlan={() => setPlanModalOpen(true)}
        onOpenClasses={() => setClassesModalOpen(true)}
        onOpenNotes={() => setNotesModalOpen(true)}
        onOpenFormulaSheet={() => setFormulaSheetModalOpen(true)}
        onOpenBackup={() => setBackupModalOpen(true)}
        onOpenTutor={() => persist((prev) => ({ ...prev, tab: 5 }))}
      />

      <FormulaSheetModal
        open={formulaSheetModalOpen}
        subjects={SUBJECTS}
        onClose={() => setFormulaSheetModalOpen(false)}
      />

      <BackupModal
        open={backupModalOpen}
        onClose={() => setBackupModalOpen(false)}
        currentState={st}
        onImportState={handleImportState}
        onResetState={handleResetState}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialError={authInitialError}
        onClearInitialError={() => setAuthInitialError(null)}
        onSyncSuccess={() => {
          loadStudyState().then(setSt);
        }}
      />

      <ClassesScheduledModal
        open={classesModalOpen}
        labGroup={st.lab || 'G1'}
        onChangeLabGroup={(g) => persist((prev) => ({ ...prev, lab: g }))}
        onClose={() => setClassesModalOpen(false)}
      />

      {/* Lightbox Diagram Preview Modal */}
      {diagramModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="diagram-modal-title"
          onClick={() => setDiagramModal(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${
              diagramModal.anims && diagramModal.anims.length > 0 ? 'max-w-3xl' : 'max-w-lg'
            } bg-paper border-2 border-ink rounded-xl p-5 shadow-2xl space-y-3 font-sans text-ink max-h-[90vh] overflow-y-auto`}
          >
            <div className="flex items-center justify-between border-b border-dashed border-ink/30 pb-2">
              <h2 id="diagram-modal-title" className="font-hand text-2xl font-bold text-accentRed">
                {diagramModal.title}
              </h2>
              <button
                type="button"
                onClick={() => setDiagramModal(null)}
                className="text-2xl font-bold text-dim hover:text-ink leading-none px-2"
                aria-label="Close diagram preview"
              >
                ✕
              </button>
            </div>
            {diagramModal.anims && diagramModal.anims.length > 0 && (
              <AnimatedTopicDiagram items={diagramModal.anims} title={diagramModal.title} />
            )}
            {diagramModal.svg && (
              <div
                dangerouslySetInnerHTML={{ __html: diagramModal.svg }}
                className="dg-themed w-full bg-paper rounded border border-ink/20 p-3 overflow-x-auto [&_svg]:w-full [&_svg]:h-auto [&_svg_.a]:stroke-[var(--red)] [&_svg_.t]:text-xs [&_svg_.ta]:text-xs"
              />
            )}
            <p className="text-sm font-hand text-dim not-italic text-center">
              {diagramModal.caption}
            </p>
          </div>
        </div>
      )}

      {/* Floating Bottom-Right Scroll-to-Top Button */}
      {isScrolledPastTop && (
        <button
          type="button"
          data-testid="study-scroll-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-full border-[1.5px] border-ink/35 bg-paper/45 text-ink/80 text-sm font-semibold hover:bg-paper/85 hover:border-ink/80 hover:text-ink hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accentTeal focus-visible:ring-offset-2 focus-visible:ring-offset-paper transition-all duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          title="Scroll back to subjects & units"
          aria-label="Scroll back to top header and units"
        >
          <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Top</span>
        </button>
      )}
    </main>
  );
}
