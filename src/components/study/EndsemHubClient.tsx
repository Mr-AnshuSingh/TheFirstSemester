'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  GraduationCap,
  Printer,
  Sparkles,
  Target,
} from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { WORKED } from '@/data/worked';
import { getTopicContent } from '@/data/topicContent';
import { getTopicDepth } from '@/data/depth';
import { PPS_EXPERIMENTS } from '@/data/ppsExperiments';
import {
  CLASSICAL_AI_SUBJECT,
  CLASSICAL_AI_WORKED,
  getClassicalAiTopicContent,
  getClassicalAiTopicDepth,
} from '@/data/aiClassicalArchive';
import { BrandLogo } from '@/components/theme/BrandLogo';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';
import { KatexText } from '@/components/study/KatexRenderer';
import { getStudyUrl } from '@/lib/routes';
import { DEFAULT_STUDY_STATE, PersistedStudyState, loadStudyState } from '@/lib/offlineStorage';
import { StudyAddonsState, loadStudyAddons } from '@/lib/studyAddonsStorage';
import { TopicContent, TopicDepth } from '@/types/syllabus';

type ExamGuessFilter = 'all' | 'must_do' | 'high_yield' | 'classic_proof' | 'needs_review';

interface ClassifiedTopic {
  tIdx: number;
  rawTitle: string;
  cleanTitle: string;
  isMustDo: boolean;
  isClassicProof: boolean;
  isHighYield: boolean;
  isNeedsReview: boolean;
  isCleared: boolean;
  isReviewed: boolean;
  recallState?: 'got_it' | 'review_again';
  tc?: TopicContent | null;
  td?: TopicDepth;
}

const PROOF_REGEX =
  /\b(theorem|proof|derivation|derive|law|rule|method|criterion|criteria|formula|principle|equations|algorithm|chaining|pruning|resolution)\b/i;

function getUnitBadgeLabel(subjectId: string, uIdx: number): string {
  if ((subjectId === 'beee' || subjectId === 'phy') && uIdx === 5) {
    return 'Practical Lab';
  }
  if (subjectId === 'pps') {
    return `Set ${uIdx + 1}`;
  }
  return `Unit ${uIdx + 1}`;
}

export const EndsemHubClient: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [aiArchiveMode, setAiArchiveMode] = useState<boolean>(false);
  const [filterMode, setFilterMode] = useState<ExamGuessFilter>('all');
  const [studyState, setStudyState] = useState<PersistedStudyState>(DEFAULT_STUDY_STATE);
  const [addons, setAddons] = useState<StudyAddonsState>({
    reviewedNotes: {},
    recallStatus: {},
  });

  useEffect(() => {
    setAddons(loadStudyAddons());
    loadStudyState()
      .then((loaded) => setStudyState(loaded))
      .catch(() => undefined);
  }, []);

  const rawSubject = SUBJECTS[selectedIdx] || SUBJECTS[0];
  const isClassicalAi = rawSubject.id === 'ai' && aiArchiveMode;
  const subject = isClassicalAi ? CLASSICAL_AI_SUBJECT : rawSubject;
  const storagePrefix = isClassicalAi ? 'ai-archive' : subject.id;

  const buildUnitDeepLink = (uIdx: number, tab: 'explain' | 'notes' | 'quiz' | 'exam') =>
    `/?subject=${rawSubject.id}&unit=${uIdx + 1}&tab=${tab}${isClassicalAi ? '&archive=1' : ''}`;

  // Subject-level mastery across all official subjects for top switcher & summary
  const subjectMasteryMap = useMemo(() => {
    const out: Record<string, { cleared: number; total: number; reviewed: number; reviewAgain: number }> = {};
    SUBJECTS.forEach((s) => {
      let cleared = 0;
      let total = 0;
      let reviewed = 0;
      let reviewAgain = 0;
      s.units.forEach((u, uIdx) => {
        u.topics.forEach((_, tIdx) => {
          total += 1;
          const k = `${s.id}:${uIdx}:${tIdx}`;
          if (studyState.done?.[k]) cleared += 1;
          if (addons.reviewedNotes?.[k]) reviewed += 1;
          if (addons.recallStatus?.[`${k}:0`] === 'review_again') reviewAgain += 1;
        });
      });
      out[s.id] = { cleared, total, reviewed, reviewAgain };
    });
    return out;
  }, [studyState.done, addons.reviewedNotes, addons.recallStatus]);

  const activeMastery = useMemo(() => {
    let cleared = 0;
    let total = 0;
    let reviewed = 0;
    let reviewAgain = 0;
    subject.units.forEach((u, uIdx) => {
      u.topics.forEach((_, tIdx) => {
        total += 1;
        const k = `${storagePrefix}:${uIdx}:${tIdx}`;
        if (studyState.done?.[k]) cleared += 1;
        if (addons.reviewedNotes?.[k]) reviewed += 1;
        if (addons.recallStatus?.[`${k}:0`] === 'review_again') reviewAgain += 1;
      });
    });
    const pct = total > 0 ? Math.round((cleared / total) * 100) : 0;
    return { cleared, total, reviewed, reviewAgain, pct };
  }, [subject.units, storagePrefix, studyState.done, addons.reviewedNotes, addons.recallStatus]);

  // Split theory units (1-5) from standalone Practical Lab units (never "Unit 6")
  const hasSeparatePracticalUnit =
    (subject.id === 'beee' || subject.id === 'phy') && subject.units.length > 5;

  const theoryUnitIndices = useMemo(
    () =>
      subject.units
        .map((_, idx) => idx)
        .filter((idx) => !(hasSeparatePracticalUnit && idx === 5)),
    [subject.units, hasSeparatePracticalUnit]
  );

  const classifyUnitTopics = (uIdx: number): ClassifiedTopic[] => {
    const unit = subject.units[uIdx];
    if (!unit) return [];
    return unit.topics.map((rawTitle, tIdx) => {
      const isMustDo = rawTitle.startsWith('★');
      const cleanTitle = isMustDo ? rawTitle.slice(1).trim() : rawTitle;
      const tc = isClassicalAi
        ? getClassicalAiTopicContent(uIdx, tIdx)
        : getTopicContent(subject.id, uIdx, tIdx);
      const td = isClassicalAi
        ? getClassicalAiTopicDepth(uIdx, tIdx)
        : getTopicDepth(subject.id, uIdx, tIdx);
      const key = `${storagePrefix}:${uIdx}:${tIdx}`;
      const isCleared = Boolean(studyState.done?.[key]);
      const isReviewed = Boolean(addons.reviewedNotes?.[key]);
      const recallState = addons.recallStatus?.[`${key}:0`];
      const isClassicProof = Boolean(td?.derivation?.length || PROOF_REGEX.test(cleanTitle));
      const isHighYield = Boolean(
        isMustDo || td?.workedExample || (td?.keyResults && td.keyResults.length >= 2)
      );
      const isNeedsReview = !isReviewed || recallState === 'review_again';

      return {
        tIdx,
        rawTitle,
        cleanTitle,
        isMustDo,
        isClassicProof,
        isHighYield,
        isNeedsReview,
        isCleared,
        isReviewed,
        recallState,
        tc,
        td,
      };
    });
  };

  const matchesFilter = (item: ClassifiedTopic): boolean => {
    if (filterMode === 'must_do') return item.isMustDo;
    if (filterMode === 'high_yield') return item.isHighYield;
    if (filterMode === 'classic_proof') return item.isClassicProof;
    if (filterMode === 'needs_review') return item.isNeedsReview;
    return true;
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-16">
      <header className="no-print border-b-2 border-ink bg-paper2/90 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-lg border-2 border-ink bg-paper text-ink text-sm font-bold shadow-sketch hover:bg-paper3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>3D Home</span>
            </Link>
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo size={36} priority className="w-9 h-9 shrink-0" />
              <div>
                <h1 className="font-hand text-2xl sm:text-3xl font-bold leading-none text-ink">
                  End-Semester Exam Hub
                </h1>
                <p className="text-xs sm:text-sm text-dim font-sans">
                  Units 1–5 Blueprints · Guess Tags · Confusion Pairs · Practical &amp; Viva Survival
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/midsem"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-accentRed" aria-hidden="true" />
              <span>Mid-Sem Portal</span>
            </Link>
            <Link
              href="/practice"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-accentBlue" aria-hidden="true" />
              <span>Practice &amp; Mock</span>
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] px-3 py-1.5 rounded-lg border-2 border-ink bg-paper text-sm font-bold hover:bg-gold/15 inline-flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-ink" aria-hidden="true" />
              <span>Print Exam Pack</span>
            </button>
            <WinterDirectButton compact />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Top Mastery & Subject Action Banner */}
        <section className="rounded-xl border-2 border-ink bg-paper2 p-4 sm:p-5 shadow-sketchy space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-accentTeal">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>
                  BEU End-Sem Coverage · {subject.co} ({subject.code})
                </span>
              </div>
              <h2 className="font-hand text-2xl sm:text-3xl font-bold text-ink">
                {subject.name}
              </h2>
              <p className="text-sm sm:text-base text-dim font-sans leading-relaxed">
                4–5M &amp; 14M answer blueprints, Must-Do guess tags, confusion pairs, solved numericals, and live progress synced from your browser notebook.
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              <Link
                href={isClassicalAi ? '/?subject=ai&unit=1&tab=explain&archive=1' : getStudyUrl(subject.id)}
                className="min-h-[44px] px-4 py-2 rounded-xl border-2 border-ink bg-ink text-paper font-sans text-sm font-bold inline-flex items-center gap-2 shadow-sketch hover:opacity-90"
              >
                <span>Open {subject.co} in 3D Notebook</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Live Mastery Progress Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-dashed border-ink/25">
            <div className="p-2.5 rounded-lg border border-ink/25 bg-paper">
              <span className="text-[11px] font-mono uppercase text-dim block">Topics Cleared</span>
              <span className="font-hand text-xl font-bold text-ink">
                {activeMastery.cleared}/{activeMastery.total}{' '}
                <span className="text-sm font-mono text-accentTeal">({activeMastery.pct}%)</span>
              </span>
            </div>
            <div className="p-2.5 rounded-lg border border-ink/25 bg-paper">
              <span className="text-[11px] font-mono uppercase text-dim block">Notes Reviewed</span>
              <span className="font-hand text-xl font-bold text-accentTeal">
                {activeMastery.reviewed}/{activeMastery.total}
              </span>
            </div>
            <div className="p-2.5 rounded-lg border border-ink/25 bg-paper">
              <span className="text-[11px] font-mono uppercase text-dim block">Needs Recall Review</span>
              <span className="font-hand text-xl font-bold text-accentRed">
                {activeMastery.reviewAgain}
              </span>
            </div>
            <div className="p-2.5 rounded-lg border border-ink/25 bg-paper">
              <span className="text-[11px] font-mono uppercase text-dim block">Instructor</span>
              <span className="font-sans text-sm font-bold text-ink block mt-0.5 truncate">
                {subject.fac}
              </span>
            </div>
          </div>
        </section>

        {/* Subject Switcher */}
        <div role="group" aria-label="Choose subject" className="no-print flex flex-wrap gap-2">
          {SUBJECTS.map((s, idx) => {
            const m = subjectMasteryMap[s.id];
            const pct = m && m.total > 0 ? Math.round((m.cleared / m.total) * 100) : 0;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={idx === selectedIdx}
                onClick={() => {
                  setSelectedIdx(idx);
                  if (s.id !== 'ai') setAiArchiveMode(false);
                }}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg border-2 text-sm font-bold whitespace-normal text-left max-w-full transition-colors flex items-center gap-2 ${
                  idx === selectedIdx
                    ? 'border-ink bg-ink text-paper shadow-sketch'
                    : 'border-ink/35 bg-paper2 text-ink hover:bg-paper3'
                }`}
              >
                <span>
                  {s.co} ({s.code})
                </span>
                <span
                  className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                    idx === selectedIdx ? 'bg-paper/20 text-paper' : 'bg-paper text-accentTeal border border-ink/20'
                  }`}
                >
                  {pct}%
                </span>
              </button>
            );
          })}
        </div>

        {/* 04 AI Syllabus vs Classical AI Archive Switcher */}
        {rawSubject.id === 'ai' && (
          <div className="no-print flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border-2 border-ink bg-paper2">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <Archive className="w-4 h-4 text-accentTeal shrink-0" aria-hidden="true" />
              <span>
                <strong>
                  {isClassicalAi
                    ? 'Classical AI Archive (Preserved Reference)'
                    : 'BEU Introduction to AI [100105] (Active Syllabus)'}
                </strong>
              </span>
            </div>
            <div className="inline-flex rounded-md border border-ink/40 bg-paper p-0.5">
              <button
                type="button"
                onClick={() => setAiArchiveMode(false)}
                className={`px-3 py-1 rounded text-xs font-bold ${
                  !isClassicalAi ? 'bg-ink text-paper' : 'text-ink/80 hover:bg-paper3'
                }`}
              >
                BEU Syllabus [100105]
              </button>
              <button
                type="button"
                onClick={() => setAiArchiveMode(true)}
                className={`px-3 py-1 rounded text-xs font-bold ${
                  isClassicalAi ? 'bg-accentTeal text-paper' : 'text-ink/80 hover:bg-paper3'
                }`}
              >
                Classical AI Archive
              </button>
            </div>
          </div>
        )}

        {/* Selected Subject 3-Column Strategy */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <section className="rounded-xl border-2 border-ink bg-paper2 p-4 space-y-3">
            <h3 className="font-hand text-2xl font-bold text-ink inline-flex items-center gap-2">
              <Target className="w-5 h-5 text-accentRed" aria-hidden="true" />
              <span>Frequent Exam Questions</span>
            </h3>
            <ul className="space-y-2 text-sm font-sans text-ink/90 list-disc pl-5">
              {subject.ex.q.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border-2 border-ink bg-paper2 p-4 space-y-3">
            <h3 className="font-hand text-2xl font-bold text-ink inline-flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-accentTeal" aria-hidden="true" />
              <span>Fast Marks &amp; Must-Learn Set</span>
            </h3>
            <div className="space-y-2">
              {subject.ex.a.map((tip, idx) => (
                <div key={idx} className="p-2.5 rounded-lg border border-ink/20 bg-paper text-sm">
                  {tip}
                </div>
              ))}
              {subject.fm.length > 0 && (
                <div className="pt-2 border-t border-dashed border-ink/25">
                  <div className="text-xs font-mono font-bold uppercase text-accentTeal mb-1.5">
                    High-ROI Derivations / Methods
                  </div>
                  <ul className="space-y-1 text-sm list-disc pl-5">
                    {subject.fm.map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          <section className="rounded-xl border-2 border-ink bg-paper2 p-4 space-y-3">
            <h3 className="font-hand text-2xl font-bold text-ink inline-flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-accentGold" aria-hidden="true" />
              <span>Common Mistakes to Avoid</span>
            </h3>
            <ul className="space-y-2 text-sm font-sans text-ink/90 list-disc pl-5">
              {subject.ex.x.map((slip, idx) => (
                <li key={idx}>{slip}</li>
              ))}
            </ul>
            <p className="text-sm font-bold text-dim border-t border-ink/20 pt-2">
              Exam chant: <span className="text-ink">{subject.hook}</span>
            </p>
          </section>
        </div>

        {/* Filter & Unit Quick-Jump Controls */}
        <section className="no-print rounded-xl border-2 border-ink bg-paper2 p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-dim">
              Exam Guess Filters
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', 'All Topics'],
                  ['must_do', 'Must-Do ★'],
                  ['high_yield', 'High Yield'],
                  ['classic_proof', 'Classic Proof'],
                  ['needs_review', 'Needs Review'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilterMode(mode)}
                  className={`px-3 py-1 rounded-md text-xs font-bold border transition-colors ${
                    filterMode === mode
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink/30 bg-paper text-ink hover:bg-paper3'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-dashed border-ink/20">
            <span className="text-[11px] font-mono uppercase text-dim mr-1">Jump:</span>
            {theoryUnitIndices.map((uIdx) => (
              <a
                key={uIdx}
                href={`#endsem-unit-${uIdx}`}
                className="px-2.5 py-1 rounded border border-ink/25 bg-paper text-xs font-bold hover:border-ink"
              >
                {getUnitBadgeLabel(subject.id, uIdx)}
              </a>
            ))}
            {(hasSeparatePracticalUnit || subject.id === 'pps') && (
              <a
                href="#endsem-practical-lab"
                className="px-2.5 py-1 rounded border border-accentTeal/50 bg-accentTeal/10 text-accentTeal text-xs font-bold hover:border-accentTeal"
              >
                Practical &amp; Viva Survival
              </a>
            )}
          </div>
        </section>

        {/* Core Theory Units Breakdown (Units 1-5, never Unit 6) */}
        <section aria-labelledby="endsem-units-heading" className="space-y-4">
          <h3 id="endsem-units-heading" className="font-hand text-3xl font-bold text-ink">
            {subject.name} — {subject.id === 'pps' ? 'Programming Sets 1–6' : 'Units 1–5 End-Sem Blueprints'}
          </h3>

          <div className="space-y-5">
            {theoryUnitIndices.map((uIdx) => {
              const unit = subject.units[uIdx];
              const worked = isClassicalAi
                ? CLASSICAL_AI_WORKED[uIdx]
                : WORKED[`${subject.id}:${uIdx}`];
              const classified = classifyUnitTopics(uIdx);
              const visibleTopics = classified.filter(matchesFilter);
              const unitBadge = getUnitBadgeLabel(subject.id, uIdx);
              const unitCleared = classified.filter((c) => c.isCleared).length;

              return (
                <article
                  key={`${subject.id}-endsem-u-${uIdx}`}
                  id={`endsem-unit-${uIdx}`}
                  className="scroll-mt-16 rounded-xl border-2 border-ink bg-paper2 p-4 sm:p-5 shadow-sketchy space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 pb-2.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono font-bold text-accentRed uppercase">
                          {unitBadge} · {unit.h}
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-paper border border-ink/20 text-accentTeal font-bold">
                          {unitCleared}/{unit.topics.length} Cleared
                        </span>
                      </div>
                      <h4 className="font-hand text-2xl font-bold text-ink mt-0.5">{unit.t}</h4>
                    </div>

                    <div className="no-print flex flex-wrap items-center gap-1.5">
                      <Link
                        href={buildUnitDeepLink(uIdx, 'notes')}
                        className="px-2.5 py-1.5 rounded-lg border border-ink/40 bg-paper hover:bg-paper3 text-xs font-bold"
                      >
                        Notes
                      </Link>
                      <Link
                        href={buildUnitDeepLink(uIdx, 'quiz')}
                        className="px-2.5 py-1.5 rounded-lg border border-ink/40 bg-paper hover:bg-paper3 text-xs font-bold"
                      >
                        Quiz
                      </Link>
                      <Link
                        href={buildUnitDeepLink(uIdx, 'exam')}
                        className="px-3 py-1.5 rounded-lg border-2 border-ink bg-paper hover:bg-ink hover:text-paper text-xs font-bold inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Open {unitBadge} Exam View</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-ink/90 leading-relaxed">{unit.s}</p>

                  {unit.k.length > 0 && (
                    <div className="p-3 rounded-lg border border-ink/25 bg-paper space-y-1">
                      <div className="text-xs font-mono font-bold uppercase text-dim">
                        Key Formulas &amp; Core Results
                      </div>
                      <ul className="space-y-1 text-sm">
                        {unit.k.map((formula, fIdx) => (
                          <li key={fIdx} className="leading-relaxed">
                            • <KatexText htmlOrText={formula} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Topic-Level 4-5M / 14M Blueprints, Guess Tags & Confusion Pairs */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono font-bold uppercase text-accentTeal">
                      Topic Blueprints, Guess Tags &amp; Confusion Pairs ({visibleTopics.length}/{classified.length})
                    </div>
                    {visibleTopics.length === 0 ? (
                      <p className="text-xs text-dim italic">
                        No topics in {unitBadge} match this filter — select &quot;All Topics&quot; above to view all items.
                      </p>
                    ) : (
                      visibleTopics.map((item) => {
                        const skeleton =
                          item.td?.examAnswerSkeleton && item.td.examAnswerSkeleton.length > 0
                            ? item.td.examAnswerSkeleton
                            : item.tc?.examAnswer || [];
                        const firstConfusion = item.td?.commonMistakes?.[0];

                        return (
                          <details
                            key={item.tIdx}
                            className="group rounded-lg border border-ink/30 bg-paper p-3 text-sm"
                          >
                            <summary className="cursor-pointer flex flex-wrap items-center justify-between gap-2 list-none select-none">
                              <span className="inline-flex items-center gap-1.5 font-bold text-ink">
                                <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90" />
                                <span>
                                  {item.tIdx + 1}. {item.cleanTitle}
                                </span>
                              </span>
                              <span className="flex flex-wrap items-center gap-1 shrink-0">
                                {item.isMustDo && (
                                  <span className="px-2 py-0.5 rounded bg-accentRed/15 text-accentRed font-mono text-[10px] font-bold uppercase">
                                    Must-Do
                                  </span>
                                )}
                                {item.isClassicProof && (
                                  <span className="px-2 py-0.5 rounded bg-accentBlue/15 text-accentBlue font-mono text-[10px] font-bold uppercase">
                                    Classic Proof
                                  </span>
                                )}
                                {item.isHighYield && !item.isMustDo && (
                                  <span className="px-2 py-0.5 rounded bg-gold/20 text-ink font-mono text-[10px] font-bold uppercase">
                                    High Yield
                                  </span>
                                )}
                                {item.recallState === 'review_again' ? (
                                  <span className="px-2 py-0.5 rounded bg-accentRed text-paper font-mono text-[10px] font-bold uppercase">
                                    Review Again
                                  </span>
                                ) : item.isReviewed ? (
                                  <span className="px-2 py-0.5 rounded bg-accentTeal/15 text-accentTeal font-mono text-[10px] font-bold uppercase">
                                    Reviewed
                                  </span>
                                ) : null}
                              </span>
                            </summary>

                            <div className="solution-panel mt-3 pt-2.5 border-t border-dashed border-ink/20 space-y-2.5">
                              {skeleton.length > 0 && (
                                <div className="space-y-1">
                                  <span className="text-[11px] font-mono font-bold uppercase text-accentTeal block">
                                    4–5M / 14M Answer Blueprint
                                  </span>
                                  <ol className="list-decimal list-inside space-y-1 text-ink/90">
                                    {skeleton.map((line, lIdx) => (
                                      <li key={lIdx} className="leading-relaxed">
                                        <KatexText htmlOrText={line} />
                                      </li>
                                    ))}
                                  </ol>
                                </div>
                              )}

                              {(firstConfusion || item.tc?.slip) && (
                                <div className="p-2.5 rounded border border-accentRed/40 bg-accentRed/5 space-y-1 text-xs sm:text-sm">
                                  <span className="font-mono font-bold uppercase text-[11px] text-accentRed block">
                                    Confusion Pair / Common Trap
                                  </span>
                                  {firstConfusion ? (
                                    <>
                                      <p className="text-accentRed">
                                        <strong>Avoid:</strong> <KatexText htmlOrText={firstConfusion.slip} />
                                      </p>
                                      <p className="text-ink/90">
                                        <strong>Write Instead:</strong>{' '}
                                        <KatexText htmlOrText={firstConfusion.correction} />
                                      </p>
                                    </>
                                  ) : (
                                    item.tc?.slip && (
                                      <p className="text-accentRed">
                                        <KatexText htmlOrText={item.tc.slip} />
                                      </p>
                                    )
                                  )}
                                </div>
                              )}

                              {item.td?.workedExample && (
                                <div className="p-2.5 rounded border border-ink/25 bg-paper2/60 space-y-1 text-xs sm:text-sm">
                                  <span className="font-mono font-bold uppercase text-[11px] text-ink block">
                                    Solved Problem: <KatexText htmlOrText={item.td.workedExample.title} />
                                  </span>
                                  <p>
                                    <strong>Final Answer:</strong>{' '}
                                    <KatexText htmlOrText={item.td.workedExample.answer} />
                                  </p>
                                </div>
                              )}
                            </div>
                          </details>
                        );
                      })
                    )}
                  </div>

                  {worked && (
                    <details className="group rounded-lg border border-accentTeal/50 bg-paper p-3">
                      <summary className="cursor-pointer font-mono text-xs font-bold uppercase text-accentTeal flex items-center gap-1.5 list-none select-none">
                        <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90" />
                        <span>Full Unit Worked Numerical Problem</span>
                      </summary>
                      <div className="solution-panel mt-2.5 text-sm text-ink leading-relaxed whitespace-pre-wrap">
                        <KatexText htmlOrText={worked} />
                      </div>
                    </details>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Standalone Practical & Viva Survival Section (Strictly Separate from Theory Units 1-5) */}
        {(hasSeparatePracticalUnit || subject.id === 'pps') && (
          <section
            id="endsem-practical-lab"
            aria-labelledby="practical-survival-heading"
            className="scroll-mt-16 rounded-xl border-2 border-accentTeal bg-paper2 p-4 sm:p-5 shadow-sketchy space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 pb-2.5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-accentTeal">
                  <FlaskConical className="w-4 h-4" aria-hidden="true" />
                  <span>Standalone Laboratory &amp; Viva Module</span>
                </div>
                <h3 id="practical-survival-heading" className="font-hand text-2xl sm:text-3xl font-bold text-ink">
                  {subject.co} Practical &amp; Viva Survival
                </h3>
              </div>
              <Link
                href={buildUnitDeepLink(hasSeparatePracticalUnit ? 5 : 0, 'explain')}
                className="no-print min-h-[44px] px-3.5 py-2 rounded-lg border-2 border-ink bg-paper hover:bg-ink hover:text-paper text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Open Practical Lab in 3D</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {hasSeparatePracticalUnit ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {classifyUnitTopics(5).map((item) => (
                  <div
                    key={item.tIdx}
                    className="p-3 rounded-lg border border-ink/25 bg-paper space-y-1.5 text-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-ink">{item.cleanTitle}</span>
                      <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-accentTeal/15 text-accentTeal shrink-0">
                        LE-{item.tIdx + 1}
                      </span>
                    </div>
                    {item.tc?.definition && (
                      <p className="text-xs text-ink/85 leading-relaxed">
                        <KatexText htmlOrText={item.tc.definition} />
                      </p>
                    )}
                    {item.td?.checkYourself?.[0] && (
                      <p className="text-xs text-accentTeal font-medium">
                        <strong>Viva Q:</strong> <KatexText htmlOrText={item.td.checkYourself[0].q} />
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PPS_EXPERIMENTS.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-3 rounded-lg border border-ink/25 bg-paper space-y-1.5 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-ink">{exp.title}</span>
                      <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-accentTeal/15 text-accentTeal shrink-0">
                        {exp.codeNum} · {exp.language}
                      </span>
                    </div>
                    <p className="text-xs text-ink/85 leading-relaxed">{exp.problem}</p>
                    <p className="text-xs text-accentTeal font-medium">
                      <strong>Viva Tip:</strong> {exp.vivaTip}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};
