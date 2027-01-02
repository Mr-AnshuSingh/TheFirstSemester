'use client';

import React, { useState, useRef, useEffect } from 'react';
import { BrandLogo } from '@/components/theme/BrandLogo';
import Link from 'next/link';
import {
  Search,
  Wrench,
  BookOpen,
  HelpCircle,
  FileText,
  Database,
  Calendar,
  Layers,
  User,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  GraduationCap,
  CheckCircle2,
  Clock,
  ArrowRight,
  Compass,
  Home,
  FlaskConical,
  ShieldCheck,
} from 'lucide-react';
import { Subject } from '@/types/syllabus';
import { getCurrentUser, onAuthStateChange } from '@/lib/supabaseClient';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';

export type SemesterKey = 'sem1' | 'sem2' | 'sem3_8';

const SEMESTER_BRAND_TITLES: Record<SemesterKey, string> = {
  sem1: 'Semester I',
  sem2: 'Semester II',
  sem3_8: 'Semesters III–VIII',
};

interface HeaderProps {
  subjects: Subject[];
  activeSubjectIndex: number;
  activeUnitIndex?: number;
  activeSemester?: SemesterKey;
  subjectDoneCount: (idx: number) => number;
  totalClearedAll: number;
  totalTopicsAll: number;
  onSelectSubject: (idx: number) => void;
  onSelectSubjectUnit?: (subIdx: number, unitIdx: number) => void;
  unitDoneCount?: (subIdx: number, unitIdx: number) => number;
  onOpenNotesModal: () => void;
  onOpenPlanModal: () => void;
  onOpenCommandPalette: () => void;
  onOpenFlashcards: () => void;
  onOpenMockTest: () => void;
  onOpenFormulaSheet: () => void;
  onOpenBackupModal: () => void;
  onOpenClassesModal: () => void;
  onOpenAuthModal?: () => void;
  onOpenLandingPortal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  subjects,
  activeSubjectIndex,
  activeUnitIndex = 0,
  activeSemester = 'sem1',
  subjectDoneCount,
  totalClearedAll,
  totalTopicsAll,
  onSelectSubject,
  onSelectSubjectUnit,
  unitDoneCount,
  onOpenNotesModal,
  onOpenPlanModal,
  onOpenClassesModal,
  onOpenCommandPalette,
  onOpenFlashcards,
  onOpenMockTest,
  onOpenFormulaSheet,
  onOpenBackupModal,
  onOpenAuthModal,
  onOpenLandingPortal,
}) => {
  const [toolsOpen, setToolsOpen] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<SupabaseUser | null>(null);
  const [semBarCollapsed, setSemBarCollapsed] = useState<boolean>(false);
  const [semMenuOpen, setSemMenuOpen] = useState<boolean>(false);
  const [selectedSemNote, setSelectedSemNote] = useState<string | null>(null);
  const toolsMenuRef = useRef<HTMLDivElement | null>(null);
  const semMenuRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem('sem1-start-bar-collapsed') === '1') {
        setSemBarCollapsed(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const nav = scrollerRef.current;
    if (!nav) return;
    const activeChip = nav.querySelector('button.chip.on') as HTMLElement | null;
    if (activeChip && typeof activeChip.scrollIntoView === 'function') {
      activeChip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeSubjectIndex]);

  const toggleSemBar = () => {
    setSemBarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('sem1-start-bar-collapsed', next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const activeSubject = subjects[activeSubjectIndex] || subjects[0];
  const activeUnit = activeSubject?.units?.[activeUnitIndex] || activeSubject?.units?.[0];

  const pct = totalTopicsAll ? (totalClearedAll / totalTopicsAll) * 100 : 0;

  // Track authenticated user state
  useEffect(() => {
    getCurrentUser().then(setCurrentUser).catch(() => setCurrentUser(null));
    const unsubscribe = onAuthStateChange(setCurrentUser);
    return () => unsubscribe();
  }, []);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
      if (semMenuRef.current && !semMenuRef.current.contains(e.target as Node)) {
        setSemMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setToolsOpen(false);
        setSemMenuOpen(false);
      }
    };
    if (toolsOpen || semMenuOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [toolsOpen, semMenuOpen]);

  const scrollNudge = (direction: 'left' | 'right') => {
    if (scrollerRef.current) {
      const offset = direction === 'left' ? -220 : 220;
      scrollerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <header id="hd" className="relative col-span-full flex flex-col border-b-2 border-ink bg-paper select-none z-40">
      {/* ROW 0: Start-Here Semester Selection & Interactive Track Switcher (Collapsible) */}
      {!semBarCollapsed && (
        <div
          ref={semMenuRef}
          aria-label="Semester selection and study tracks"
          className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 border-b border-ink/20 bg-paper2/95 text-xs"
        >
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0 flex-1">
            {/* Primary Interactive 1st Semester Dropdown Trigger */}
            <button
              type="button"
              aria-expanded={semMenuOpen}
              aria-haspopup="true"
              onClick={() => {
                setSemMenuOpen((prev) => !prev);
                setSelectedSemNote(null);
              }}
              className="px-2.5 py-1 rounded-md border-[1.5px] border-ink bg-ink text-paper font-bold text-xs shrink-0 inline-flex items-center gap-1.5 hover:bg-ink/90 transition-colors"
              title="Switch semester or exam track"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[var(--chip-active-num)] shrink-0" aria-hidden="true" />
              <span>1st Semester</span>
              <span className="hidden sm:inline-block font-mono text-[10px] font-bold px-1.5 py-0.2 rounded bg-[var(--chip-active-num)] text-ink leading-tight">Active</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${semMenuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <span className="text-dim/60 hidden sm:inline shrink-0" aria-hidden="true">
              →
            </span>

            {/* Track Pills */}
            <span className="px-2 py-1 rounded-md border border-accentTeal bg-accentTeal/10 text-accentTeal font-bold text-xs shrink-0">
              3D Notebook
            </span>
            <Link
              href="/midsem"
              className="px-2 py-1 rounded-md border border-ink/30 bg-paper hover:bg-paper3 text-ink font-medium text-xs shrink-0 transition-colors"
            >
              Mid-Sem Hub
            </Link>
            <button
              type="button"
              onClick={() => {
                setSemMenuOpen(true);
                setSelectedSemNote('End-Sem (BEU Memo 2852): 19–30 Jan 2027 — coming in the next dedicated upgrade.');
              }}
              className="px-2 py-1 rounded-md border border-accentRed/40 bg-accentRed/5 hover:bg-accentRed/15 text-accentRed font-medium text-xs shrink-0 inline-flex items-center gap-1 transition-colors"
              title="BEU End-Sem window: 19 Jan – 30 Jan 2027"
            >
              <span>End-Sem</span>
              <span className="font-mono text-[10px]">Jan 19–30</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenLandingPortal && (
              <button
                type="button"
                data-testid="header-open-landing"
                onClick={() => {
                  setSemMenuOpen(false);
                  onOpenLandingPortal();
                }}
                className="px-2 py-1 rounded-md border border-ink/30 bg-paper hover:bg-paper3 text-ink font-medium text-xs shrink-0 inline-flex items-center gap-1 transition-colors"
                title="Open Welcome Semester & Subject Selector"
              >
                <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Start Page</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenClassesModal}
              className="hidden md:inline-flex px-2 py-1 rounded-md border border-ink/30 bg-paper hover:bg-paper3 text-ink font-medium text-xs shrink-0"
            >
              Room 14 Routine
            </button>
            <button
              type="button"
              onClick={() => {
                setSemMenuOpen(false);
                toggleSemBar();
              }}
              className="px-2 py-1 rounded-md border border-ink/30 bg-paper hover:bg-ink hover:text-paper text-dim font-medium text-xs shrink-0 inline-flex items-center gap-1 transition-colors"
              aria-label="Hide semester guide bar"
              title="Collapse semester bar"
            >
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Hide</span>
            </button>
          </div>

          {/* Interactive Semester & Track Cards Dropdown */}
          {semMenuOpen && (
            <div
              role="region"
              aria-label="Semester selector and track roadmap"
              className="absolute left-2 right-2 sm:left-3.5 sm:right-auto top-full mt-1.5 sm:w-[680px] max-w-[calc(100vw-1rem)] bg-paper border-2 border-ink rounded-xl shadow-sketchy p-3.5 z-50 space-y-3.5 text-ink"
            >
              <div className="flex items-center justify-between gap-2 border-b border-dashed border-ink/25 pb-2">
                <div>
                  <h3 className="font-hand text-2xl font-bold leading-none text-ink">
                    Select Semester &amp; Study Track
                  </h3>
                  <p className="text-xs text-dim mt-0.5 font-normal">
                    LNJPIT Chapra · B.Tech CSE &amp; Mathematics &amp; Computing
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {onOpenLandingPortal && (
                    <button
                      type="button"
                      onClick={() => {
                        setSemMenuOpen(false);
                        onOpenLandingPortal();
                      }}
                      className="px-2.5 py-1 rounded-md border border-ink/40 bg-paper2 hover:bg-paper3 text-xs font-bold text-ink inline-flex items-center gap-1"
                    >
                      <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Start Page
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSemMenuOpen(false)}
                    className="px-2.5 py-1 rounded-md border border-ink/30 bg-paper2 hover:bg-paper3 text-xs font-bold text-ink"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* 1. Semester Cards */}
              <div>
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-dim mb-1.5">
                  1. Academic Semester
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSemNote(null);
                      setSemMenuOpen(false);
                    }}
                    className="text-left p-2.5 rounded-lg border-2 border-ink bg-paper2 shadow-xs flex flex-col gap-1 whitespace-normal"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-hand text-xl font-bold text-ink">1st Semester</span>
                      <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-ink text-paper">
                        <CheckCircle2 className="w-3 h-3 text-[var(--chip-active-num)]" aria-hidden="true" />
                        Active
                      </span>
                    </div>
                    <span className="text-xs text-dim font-normal">
                      8 Subjects · 20 Credits · 43 Units
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSemNote(
                        '2nd Semester opens next term (Math-II, Engineering Chemistry, PPS-II & Group-B subjects).'
                      )
                    }
                    className="text-left p-2.5 rounded-lg border border-ink/35 bg-paper hover:bg-paper2 flex flex-col gap-1 whitespace-normal transition-colors"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-hand text-xl font-bold text-ink">2nd Semester</span>
                      <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border border-ink/30 bg-paper2 text-dim">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        Soon
                      </span>
                    </div>
                    <span className="text-xs text-dim font-normal">
                      Core Sem-II Engineering Track
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSemNote(
                        'Semesters III–VIII (DSA, OS, DBMS, ML, Discrete Math & Electives) unlock on the degree roadmap.'
                      )
                    }
                    className="text-left p-2.5 rounded-lg border border-ink/30 bg-paper hover:bg-paper2 flex flex-col gap-1 whitespace-normal transition-colors"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-hand text-xl font-bold text-ink">Sem III–VIII</span>
                      <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border border-ink/25 bg-paper2 text-dim">
                        <Compass className="w-3 h-3" aria-hidden="true" />
                        Roadmap
                      </span>
                    </div>
                    <span className="text-xs text-dim font-normal">
                      Full 4-Year B.Tech Progression
                    </span>
                  </button>
                </div>
              </div>

              {/* 2. Study Track Choices */}
              <div>
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-dim mb-1.5">
                  2. Sem-I Tracks &amp; Exam Hubs
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSemMenuOpen(false)}
                    className="text-left p-2.5 rounded-lg border-2 border-accentTeal bg-accentTeal/10 flex flex-col gap-1 whitespace-normal"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <strong className="text-sm font-bold text-accentTeal">3D Study Notebook</strong>
                      <span className="font-mono text-[10px] font-bold text-accentTeal">Current</span>
                    </div>
                    <span className="text-xs text-ink/80 font-normal">
                      3D Scenes, 2D Sketches, Quiz &amp; AI Tutor
                    </span>
                  </button>

                  <Link
                    href="/midsem"
                    onClick={() => setSemMenuOpen(false)}
                    className="text-left p-2.5 rounded-lg border border-ink/40 bg-paper hover:bg-paper2 flex flex-col gap-1 whitespace-normal transition-colors"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <strong className="text-sm font-bold text-ink">Mid-Sem Hub</strong>
                      <ArrowRight className="w-3.5 h-3.5 text-accentRed" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-dim font-normal">
                      Units 1–3 Handbooks, CBT MCQs &amp; Tools
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSemNote(
                        'BEU End-Sem (19–30 Jan 2027 · Memo 2852): Dedicated Units 1–5 + 70-Mark Hub planned after `/` layout polish.'
                      )
                    }
                    className="text-left p-2.5 rounded-lg border border-accentRed/40 bg-accentRed/5 hover:bg-accentRed/10 flex flex-col gap-1 whitespace-normal transition-colors"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <strong className="text-sm font-bold text-accentRed">End-Sem Hub</strong>
                      <span className="font-mono text-[10px] font-bold text-accentRed">
                        19–30 Jan
                      </span>
                    </div>
                    <span className="text-xs text-dim font-normal">
                      Units 1–5 + 70M Pattern (Coming Next)
                    </span>
                  </button>
                </div>
              </div>

              {selectedSemNote && (
                <div className="p-2.5 rounded-lg border border-accentTeal/40 bg-paper2 text-xs text-ink font-medium whitespace-normal">
                  {selectedSemNote}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ROW 1: Brand, Search, Progress, Quick Actions & Tools */}
      <div className="relative flex items-center justify-between gap-2 px-3 sm:px-3.5 py-1.5 border-b border-dashed border-ink/20 flex-wrap min-h-[44px]">
        {/* Brand with Application Logo */}
        <div className="flex items-center gap-2.5">
          <BrandLogo
            size={32}
            priority
            className="w-7 h-7 md:w-8 md:h-8 shrink-0 drop-shadow-xs"
          />
          <div id="brand" className="font-hand text-[22px] md:text-[24px] leading-none font-bold whitespace-nowrap">
            <div className="inline-flex items-center gap-2">
              <span>{SEMESTER_BRAND_TITLES[activeSemester]}</span>
              {semBarCollapsed && (
                <button
                  type="button"
                  onClick={toggleSemBar}
                  className="px-2 py-0.5 rounded-md border border-ink/45 bg-paper2 hover:bg-ink text-ink hover:text-paper font-mono text-xs font-bold inline-flex items-center gap-1 transition-colors shrink-0"
                  title="Show semester selector bar"
                  aria-label="Show semester selector bar"
                >
                  <span>Sem I</span>
                  <ChevronDown className="w-3 h-3" aria-hidden="true" />
                </button>
              )}
            </div>
            <small className="block font-sans text-xs font-medium text-dim mt-0.5">
              Mathematics &amp; Computing · LNJPIT Chapra
            </small>
          </div>
        </div>

        {/* Center / Right Control Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-wrap">
          {/* Spotlight Search */}
          <button
            type="button"
            className="btn !px-2 sm:!px-3 flex items-center gap-1.5 text-xs md:text-sm font-medium shrink-0"
            onClick={onOpenCommandPalette}
            title="Spotlight Search (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-dim" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline font-mono text-[11px] px-1 rounded border border-ink/40 bg-paper text-dim">
              Ctrl+K
            </kbd>
          </button>

          {/* Overall Progress Counter */}
          <div id="prog" className="min-w-[100px] text-right text-xs text-dim hidden lg:block">
            <div className="flex items-baseline justify-end gap-1.5">
              <b className="font-hand text-xl text-ink leading-none font-bold">
                {totalClearedAll}/{totalTopicsAll}
              </b>
              <span className="text-[11px]">cleared</span>
            </div>
            <div className="bar mt-0.5">
              <i style={{ width: `${pct}%` }} />
            </div>
          </div>

          {/* Dedicated Schedule Page Link */}
          <Link
            href="/schedule"
            data-testid="header-schedule-link"
            className="btn gold !px-2 sm:!px-3 text-xs md:text-sm flex items-center gap-1.5 shrink-0"
            title="Room 14 Class Schedule & 2026 University Holiday Calendar"
          >
            <span className="w-2 h-2 rounded-full bg-accentRed animate-ping inline-block" />
            <Calendar className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Schedule</span>
          </Link>

          {/* Mid-Sem Hub Link */}
          <Link
            href="/midsem"
            className="btn !px-2 sm:!px-3 flex items-center gap-1 text-xs md:text-sm font-bold border-2 border-accentRed bg-accentRed/10 hover:bg-accentRed/20 text-accentRed shadow-xs transition-colors shrink-0"
            title="Mid-Sem Hub (Units 1–3, CBT MCQs & Formulas)"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Mid-Sem<span className="hidden sm:inline"> Hub</span>
            </span>
          </Link>

          {/* Student Account / Google Sign In */}
          {onOpenAuthModal && (
            <button
              type="button"
              className="btn !px-2 sm:!px-3 flex items-center gap-1.5 text-xs md:text-sm font-medium border border-ink/30 hover:border-ink hover:bg-gold/15 shrink-0"
              onClick={onOpenAuthModal}
              title={currentUser ? `Signed in as ${currentUser.email}` : 'Sign in with Google'}
            >
              {currentUser?.user_metadata?.avatar_url ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={currentUser.user_metadata.avatar_url}
                  alt="Profile"
                  className="w-4 h-4 rounded-full object-cover shrink-0"
                />
              ) : (
                <User className="w-3.5 h-3.5 text-accentTeal shrink-0" />
              )}
              <span className="hidden md:inline max-w-[90px] truncate">
                {currentUser?.user_metadata?.full_name?.split(' ')[0] || (currentUser ? 'Account' : 'Sign in')}
              </span>
            </button>
          )}

          {/* Tools Dropdown Menu */}
          <div ref={toolsMenuRef} className="sm:relative">
            <button
              type="button"
              className={`btn !px-2.5 sm:!px-3 flex items-center gap-1 text-xs md:text-sm font-medium shrink-0 ${
                toolsOpen ? 'bg-ink text-paper' : ''
              }`}
              onClick={() => setToolsOpen((prev) => !prev)}
              aria-expanded={toolsOpen}
              aria-haspopup="true"
              title="Study Tools & Hub"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Tools</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
            </button>

            {toolsOpen && (
              <div
                role="menu"
                className="absolute left-2 right-2 sm:left-auto sm:right-0 top-full mt-1.5 sm:w-80 max-w-[calc(100vw-1rem)] max-h-[70dvh] overflow-y-auto bg-paper border-2 border-ink rounded-lg shadow-sketchy p-2 sm:p-1.5 z-50 grid grid-cols-2 sm:flex sm:flex-col gap-1 font-sans text-xs text-ink animate-fadeIn"
              >
                <Link
                  href="/midsem"
                  role="menuitem"
                  onClick={() => setToolsOpen(false)}
                  className="col-span-2 flex items-center sm:items-start gap-2 w-full p-2 rounded hover:bg-accentRed/10 text-left whitespace-normal transition-colors font-medium border-b border-dashed border-ink/20"
                >
                  <Sparkles className="w-4 h-4 text-accentRed shrink-0 sm:mt-0.5" />
                  <div className="min-w-0 flex-1 whitespace-normal break-words">
                    <strong className="block text-accentRed font-bold">M&amp;C Mid-Sem Hub</strong>
                    <span className="hidden sm:block text-xs text-dim leading-snug">
                      Units 1–3 Notes, Diagrams &amp; CBT
                    </span>
                  </div>
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setToolsOpen(false);
                    onOpenFlashcards();
                  }}
                  className="flex items-center sm:items-start gap-2 w-full p-2 rounded border border-ink/15 sm:border-0 bg-paper2/50 sm:bg-transparent hover:bg-gold/15 text-left whitespace-normal transition-colors font-medium"
                >
                  <Layers className="w-4 h-4 text-accentRed shrink-0 sm:mt-0.5" />
                  <div className="min-w-0 flex-1 whitespace-normal break-words">
                    <strong className="block text-ink leading-tight">Spaced Repetition Cards</strong>
                    <span className="hidden sm:block text-xs text-dim leading-snug">
                      SM-2 formula &amp; concept flashcards
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setToolsOpen(false);
                    onOpenFormulaSheet();
                  }}
                  className="flex items-center sm:items-start gap-2 w-full p-2 rounded border border-ink/15 sm:border-0 bg-paper2/50 sm:bg-transparent hover:bg-gold/15 text-left whitespace-normal transition-colors font-medium"
                >
                  <BookOpen className="w-4 h-4 text-accentTeal shrink-0 sm:mt-0.5" />
                  <div className="min-w-0 flex-1 whitespace-normal break-words">
                    <strong className="block text-ink leading-tight">Formula Sheet</strong>
                    <span className="hidden sm:block text-xs text-dim leading-snug">
                      Quick equations reference across 43 units
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setToolsOpen(false);
                    onOpenMockTest();
                  }}
                  className="flex items-center sm:items-start gap-2 w-full p-2 rounded border border-ink/15 sm:border-0 bg-paper2/50 sm:bg-transparent hover:bg-gold/15 text-left whitespace-normal transition-colors font-medium"
                >
                  <HelpCircle className="w-4 h-4 text-accentGold shrink-0 sm:mt-0.5" />
                  <div className="min-w-0 flex-1 whitespace-normal break-words">
                    <strong className="block text-ink leading-tight">Mock Test (20Q)</strong>
                    <span className="hidden sm:block text-xs text-dim leading-snug">
                      Timed full-semester diagnostic test
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setToolsOpen(false);
                    onOpenNotesModal();
                  }}
                  className="flex items-center sm:items-start gap-2 w-full p-2 rounded border border-ink/15 sm:border-0 bg-paper2/50 sm:bg-transparent hover:bg-gold/15 text-left whitespace-normal transition-colors font-medium"
                >
                  <FileText className="w-4 h-4 text-ink shrink-0 sm:mt-0.5" />
                  <div className="min-w-0 flex-1 whitespace-normal break-words">
                    <strong className="block text-ink leading-tight">All Notes &amp; PDF Export</strong>
                    <span className="hidden sm:block text-xs text-dim leading-snug">
                      Complete unit notes &amp; printable PDF export
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setToolsOpen(false);
                    onOpenPlanModal();
                  }}
                  className="flex items-center sm:items-start gap-2 w-full p-2 rounded border border-ink/15 sm:border-0 bg-paper2/50 sm:bg-transparent hover:bg-gold/15 text-left whitespace-normal transition-colors font-medium"
                >
                  <Calendar className="w-4 h-4 text-accentRed shrink-0 sm:mt-0.5" />
                  <div className="min-w-0 flex-1 whitespace-normal break-words">
                    <strong className="block text-ink leading-tight">Exam Plan</strong>
                    <span className="hidden sm:block text-xs text-dim leading-snug">
                      Six-week exam countdown plan
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setToolsOpen(false);
                    onOpenBackupModal();
                  }}
                  className="flex items-center sm:items-start gap-2 w-full p-2 rounded border border-ink/15 sm:border-0 bg-paper2/50 sm:bg-transparent hover:bg-gold/15 text-left whitespace-normal transition-colors font-medium sm:border-t sm:border-dashed sm:border-ink/20 sm:pt-2"
                >
                  <Database className="w-4 h-4 text-accentTeal shrink-0 sm:mt-0.5" />
                  <div className="min-w-0 flex-1 whitespace-normal break-words">
                    <strong className="block text-ink leading-tight">Backup &amp; Data Hub</strong>
                    <span className="hidden sm:block text-xs text-dim leading-snug">
                      Export, restore or reset study data
                    </span>
                  </div>
                </button>

                <div className="col-span-2 border-t border-dashed border-ink/20 pt-1.5 mt-0.5 grid grid-cols-2 gap-1">
                  <Link
                    href="/study"
                    role="menuitem"
                    onClick={() => setToolsOpen(false)}
                    className="px-2 py-2 rounded hover:bg-gold/15 text-xs font-bold text-ink flex items-center gap-1.5 min-w-0 whitespace-normal"
                  >
                    <Compass className="w-3.5 h-3.5 text-accentTeal shrink-0" />
                    <span className="min-w-0 break-words">All Subjects</span>
                  </Link>
                  <Link
                    href="/endsem"
                    role="menuitem"
                    onClick={() => setToolsOpen(false)}
                    className="px-2 py-2 rounded hover:bg-gold/15 text-xs font-bold text-ink flex items-center gap-1.5 min-w-0 whitespace-normal"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-accentRed shrink-0" />
                    <span className="min-w-0 break-words">End-Sem Hub</span>
                  </Link>
                  <Link
                    href="/practice"
                    role="menuitem"
                    onClick={() => setToolsOpen(false)}
                    className="px-2 py-2 rounded hover:bg-gold/15 text-xs font-bold text-ink flex items-center gap-1.5 min-w-0 whitespace-normal"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-accentGold shrink-0" />
                    <span className="min-w-0 break-words">Practice Hub</span>
                  </Link>
                  <Link
                    href="/dashboard"
                    role="menuitem"
                    onClick={() => setToolsOpen(false)}
                    className="px-2 py-2 rounded hover:bg-gold/15 text-xs font-bold text-ink flex items-center gap-1.5 min-w-0 whitespace-normal"
                  >
                    <Layers className="w-3.5 h-3.5 text-accentBlue shrink-0" />
                    <span className="min-w-0 break-words">Dashboard</span>
                  </Link>
                  <Link
                    href="/admin"
                    role="menuitem"
                    onClick={() => setToolsOpen(false)}
                    className="col-span-2 px-2 py-2 rounded hover:bg-accentTeal/10 text-xs font-bold text-accentTeal flex items-center gap-1.5 min-w-0 whitespace-normal border-t border-dashed border-ink/15 mt-0.5 pt-2"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-accentTeal shrink-0" />
                    <span className="min-w-0 break-words">Faculty &amp; Prime Admin CMS</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Direct Winter Freeze & Snowfall Control */}
          <WinterDirectButton />
        </div>
      </div>

      {/* ROW 2: Dedicated Full-Width Theory Subject Scroller */}
      <div className="relative flex items-center gap-1.5 w-full bg-paper2/50 px-3 py-0.5 min-h-[36px] overflow-hidden">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-dim shrink-0">
          Theory:
        </span>
        {/* Left Scroll Nudge Arrow */}
        <button
          type="button"
          onClick={() => scrollNudge('left')}
          className="p-1 rounded hover:bg-ink/10 text-dim hover:text-ink shrink-0 transition-colors hidden sm:flex items-center justify-center"
          title="Scroll subjects left"
          aria-label="Scroll subjects left"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Horizontal Subjects Strip */}
        <nav
          ref={scrollerRef}
          id="subs"
          aria-label="Subjects"
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-1 py-0.5 px-1 scroll-smooth"
        >
          {subjects.map((s, idx) => {
            const hasLabUnit = (s.id === 'beee' || s.id === 'phy') && s.units.length > 5;
            const displayTotal = hasLabUnit
              ? s.units.slice(0, 5).reduce((acc, u) => acc + u.topics.length, 0)
              : s.topN;
            const displayDone =
              hasLabUnit && unitDoneCount
                ? s.units.slice(0, 5).reduce((acc, _, uIdx) => acc + unitDoneCount(idx, uIdx), 0)
                : subjectDoneCount(idx);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSubject(idx)}
                className={`chip shrink-0 ${idx === activeSubjectIndex ? 'on' : ''}`}
              >
                <i>{s.num}</i>
                <span>{s.co}</span>
                <em>
                  {displayDone}/{displayTotal}
                </em>
              </button>
            );
          })}
        </nav>

        {/* Right Scroll Nudge Arrow */}
        <button
          type="button"
          onClick={() => scrollNudge('right')}
          className="p-1 rounded hover:bg-ink/10 text-dim hover:text-ink shrink-0 transition-colors hidden sm:flex items-center justify-center"
          title="Scroll subjects right"
          aria-label="Scroll subjects right"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Dedicated Separate Practical Tabs Strip (BEEE Practical & Physics Practical) */}
      <nav
        id="practical-tabs"
        aria-label="Practical Labs"
        className="flex items-center gap-2 border-t border-ink/15 bg-paper2/35 px-3 py-1 overflow-x-auto scrollbar-none"
      >
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-dim shrink-0">
          Practicals:
        </span>
        {(() => {
          const beeeIdx = subjects.findIndex((s) => s.id === 'beee');
          const phyIdx = subjects.findIndex((s) => s.id === 'phy');
          const ppsIdx = subjects.findIndex((s) => s.id === 'pps');
          const practicalTabs = [
            beeeIdx !== -1
              ? {
                  id: 'beee-practical',
                  label: 'BEEE Practical',
                  subIdx: beeeIdx,
                  unitIdx: 5,
                  total: subjects[beeeIdx].units[5]?.topics.length || 16,
                  isPps: false,
                }
              : null,
            phyIdx !== -1
              ? {
                  id: 'phy-practical',
                  label: 'Physics Practical',
                  subIdx: phyIdx,
                  unitIdx: 5,
                  total: subjects[phyIdx].units[5]?.topics.length || 12,
                  isPps: false,
                }
              : null,
            ppsIdx !== -1
              ? {
                  id: 'pps-practical',
                  label: 'PPS Practical Lab',
                  subIdx: ppsIdx,
                  unitIdx: 0,
                  total: subjects[ppsIdx].topN || 17,
                  isPps: true,
                }
              : null,
          ].filter((t): t is NonNullable<typeof t> => t !== null);

          return practicalTabs.map((tab) => {
            const isActive = tab.isPps
              ? activeSubjectIndex === tab.subIdx
              : activeSubjectIndex === tab.subIdx && activeUnitIndex === tab.unitIdx;
            const done = tab.isPps
              ? subjectDoneCount(tab.subIdx)
              : unitDoneCount
                ? unitDoneCount(tab.subIdx, tab.unitIdx)
                : 0;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`header-tab-${tab.id}`}
                aria-pressed={isActive}
                onClick={() => {
                  if (onSelectSubjectUnit) {
                    onSelectSubjectUnit(tab.subIdx, tab.unitIdx);
                  } else {
                    onSelectSubject(tab.subIdx);
                  }
                }}
                className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-xs font-bold transition-colors ${
                  isActive
                    ? 'border-accentTeal bg-accentTeal text-paper shadow-xs'
                    : 'border-ink/35 bg-paper hover:bg-paper3 text-ink'
                }`}
              >
                <FlaskConical
                  className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-paper' : 'text-accentTeal'}`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    isActive ? 'text-paper/90' : 'text-dim'
                  }`}
                >
                  {done}/{tab.total}
                </span>
              </button>
            );
          });
        })()}
      </nav>
      {/* ROW 3 (Mobile/Tablet): Active Subject · Unit Context Strip */}
      {activeSubject && activeUnit && (
        <div className="lg:hidden flex items-center justify-between gap-2 px-3 py-1.5 border-t border-ink/20 bg-paper text-xs">
          <div className="min-w-0 flex-1 truncate font-medium text-ink">
            <span className="font-bold text-accentRed">{activeSubject.co}</span>
            <span className="mx-1.5 text-dim">·</span>
            <span>
              {(activeSubject.id === 'beee' || activeSubject.id === 'phy') && activeUnitIndex === 5
                ? `Practical Lab: ${activeUnit.t}`
                : activeSubject.id === 'pps'
                ? `Lab Set ${activeUnitIndex + 1}/${activeSubject.units.length}: ${activeUnit.t}`
                : activeSubject.id === 'beee' || activeSubject.id === 'phy'
                ? `Unit ${activeUnitIndex + 1}/5: ${activeUnit.t}`
                : `Unit ${activeUnitIndex + 1}/${activeSubject.units.length}: ${activeUnit.t}`}
            </span>
          </div>
          <a
            href="#study"
            className="shrink-0 px-2 py-0.5 rounded border border-ink/40 bg-paper2 font-bold text-ink text-xs"
          >
            Notes ↓
          </a>
        </div>
      )}
    </header>
  );
};
