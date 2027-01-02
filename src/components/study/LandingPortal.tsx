'use client';

import React, { useState } from 'react';
import { BrandLogo } from '@/components/theme/BrandLogo';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Subject } from '@/types/syllabus';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';

export const ONBOARDED_STORAGE_KEY = 'thefirstsemester.onboarded.v1';

const MIDSEM_CODES = new Set(['100111', '100102', '100104', '100105', '100108', '100109']);

interface LandingPortalProps {
  subjects: Subject[];
  subjectDoneCount: (idx: number) => number;
  unitDoneCount: (subIdx: number, unitIdx: number) => number;
  totalClearedAll: number;
  totalTopicsAll: number;
  onSelectSubjectNotebook: (subjectIndex: number) => void;
  onSelectSubjectUnit: (subjectIndex: number, unitIndex: number) => void;
  onEnterNotebook: () => void;
}

export const LandingPortal: React.FC<LandingPortalProps> = ({
  subjects,
  subjectDoneCount,
  unitDoneCount,
  totalClearedAll,
  totalTopicsAll,
  onSelectSubjectNotebook,
  onSelectSubjectUnit,
  onEnterNotebook,
}) => {
  const [selectedSem, setSelectedSem] = useState<'sem1' | 'sem2' | 'roadmap'>('sem1');
  const [selectedTrack, setSelectedTrack] = useState<'notebook' | 'midsem' | 'practicals' | 'endsem'>('notebook');

  const semNotice =
    selectedSem === 'sem2'
      ? '2nd Semester opens next term (Math-II, Engineering Chemistry, PPS-II & Group-B courses). Use 1st Semester tracks below right now.'
      : selectedSem === 'roadmap'
        ? 'Semesters III–VIII (DSA, OS, DBMS, ML, Discrete Math & Electives) unlock on the degree roadmap. Use 1st Semester below right now.'
        : selectedTrack === 'endsem'
          ? 'BEU End-Sem (Units 1–5): Open the dedicated End-Sem Hub above or select any subject below for full Units 1–5 preparation.'
          : null;

  return (
    <main
      id="landing-portal"
      aria-label="Welcome — Choose Semester, Track and Subject"
      className="min-h-screen bg-paper text-ink overflow-x-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-7">
        {/* Hero Card */}
        <section
          aria-label="Introduction"
          className="rounded-xl border-2 border-ink bg-paper2 p-5 sm:p-7 shadow-sketchy flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-3.5">
              <BrandLogo size={42} priority className="w-10 h-10 shrink-0" />
              <h1 className="font-hand text-4xl sm:text-5xl font-bold leading-none text-ink">
                The First Semester
              </h1>
            </div>
            <p className="font-sans text-base leading-[1.6] text-dim">
              Hand-drawn 3D concepts, 2D sketches, exam-ready notes, quizzes, and your AI unit tutor.
              Choose your semester, track, and subject below to start studying.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-2.5 shrink-0">
            <div className="flex items-center justify-end gap-2">
              {totalClearedAll > 0 && (
                <div className="px-3 py-1.5 rounded-lg border border-ink/30 bg-paper text-sm font-sans font-semibold text-ink text-center">
                  Saved progress: <strong className="font-hand text-xl text-accentTeal">{totalClearedAll}</strong> / {totalTopicsAll} topics
                </div>
              )}
              <WinterDirectButton compact />
            </div>
            <button
              type="button"
              data-testid="landing-enter-notebook"
              onClick={onEnterNotebook}
              className="min-h-[44px] px-5 py-2.5 rounded-xl border-2 border-ink bg-ink text-paper font-sans text-sm sm:text-base font-bold shadow-sketchy hover:opacity-95 inline-flex items-center justify-center gap-2 transition-opacity"
            >
              <span>{totalClearedAll > 0 ? 'Continue in 3D Notebook' : 'Enter 3D Notebook'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Step 1: Academic Semester */}
        <section aria-labelledby="landing-step-sem" className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="landing-step-sem" className="font-hand text-2xl sm:text-[28px] font-bold text-ink">
              1. Select Academic Semester
            </h2>
            <span className="text-sm font-sans text-dim">BEU 4-Year Track</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              type="button"
              aria-pressed={selectedSem === 'sem1'}
              onClick={() => setSelectedSem('sem1')}
              className={`min-h-[44px] min-w-0 whitespace-normal text-left p-4 rounded-xl border-2 transition-colors flex flex-col gap-1.5 ${
                selectedSem === 'sem1'
                  ? 'border-ink bg-paper2 shadow-sketchy'
                  : 'border-ink/35 bg-paper hover:bg-paper2'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="inline-flex items-center gap-2 font-hand text-[26px] font-bold text-ink leading-none">
                  <GraduationCap className="w-5 h-5 text-accentTeal shrink-0" aria-hidden="true" />
                  1st Semester
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold px-2 py-0.5 rounded bg-ink text-paper shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accentGold" aria-hidden="true" />
                  Active
                </span>
              </div>
              <p className="font-sans text-sm text-dim leading-relaxed">
                8 Subjects · 20 Credits · 43 Units · Complete syllabus &amp; 3D scenes
              </p>
            </button>

            <button
              type="button"
              aria-pressed={selectedSem === 'sem2'}
              onClick={() => setSelectedSem('sem2')}
              className={`min-h-[44px] min-w-0 whitespace-normal text-left p-4 rounded-xl border-2 transition-colors flex flex-col gap-1.5 ${
                selectedSem === 'sem2'
                  ? 'border-ink bg-paper2 shadow-sketchy'
                  : 'border-ink/35 bg-paper hover:bg-paper2'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="font-hand text-[26px] font-bold text-ink leading-none">
                  2nd Semester
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold px-2 py-0.5 rounded border border-ink/30 bg-paper2 text-dim shrink-0">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  Soon
                </span>
              </div>
              <p className="font-sans text-sm text-dim leading-relaxed">
                Core Sem-II Engineering Track (Math-II, Chemistry &amp; PPS-II)
              </p>
            </button>

            <button
              type="button"
              aria-pressed={selectedSem === 'roadmap'}
              onClick={() => setSelectedSem('roadmap')}
              className={`min-h-[44px] min-w-0 whitespace-normal text-left p-4 rounded-xl border-2 transition-colors flex flex-col gap-1.5 ${
                selectedSem === 'roadmap'
                  ? 'border-ink bg-paper2 shadow-sketchy'
                  : 'border-ink/35 bg-paper hover:bg-paper2'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="font-hand text-[26px] font-bold text-ink leading-none">
                  Sem III–VIII
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold px-2 py-0.5 rounded border border-ink/30 bg-paper2 text-dim shrink-0">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  Roadmap
                </span>
              </div>
              <p className="font-sans text-sm text-dim leading-relaxed">
                Full 4-Year B.Tech Progression (DSA, OS, DBMS, ML &amp; Core)
              </p>
            </button>
          </div>
        </section>

        {/* Step 2: Study Track / Exam Hub */}
        <section aria-labelledby="landing-step-track" className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="landing-step-track" className="font-hand text-2xl sm:text-[28px] font-bold text-ink">
              2. Choose Study Track or Exam Hub
            </h2>
            <span className="text-sm font-sans text-dim">Filters subject destinations below</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              type="button"
              aria-pressed={selectedTrack === 'notebook'}
              onClick={() => setSelectedTrack('notebook')}
              className={`min-h-[44px] min-w-0 whitespace-normal text-left p-4 rounded-xl border-2 transition-colors flex flex-col gap-1.5 ${
                selectedTrack === 'notebook'
                  ? 'border-accentTeal bg-accentTeal/10 shadow-sketchy'
                  : 'border-ink/35 bg-paper hover:bg-paper2'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="inline-flex items-center gap-2 font-sans text-base font-bold text-accentTeal">
                  <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                  3D Study Notebook
                </span>
                <span className="font-mono text-xs font-bold text-accentTeal">
                  {selectedTrack === 'notebook' ? 'Selected' : 'All 8 Subjects'}
                </span>
              </div>
              <p className="font-sans text-sm text-ink/85 leading-relaxed">
                Interactive 3D diagrams, 2D sketches, worked examples, quizzes &amp; AI Tutor
              </p>
            </button>

            <div
              className={`min-w-0 rounded-xl border-2 transition-colors flex flex-col justify-between p-4 gap-2 ${
                selectedTrack === 'midsem'
                  ? 'border-accentRed bg-accentRed/5 shadow-sketchy'
                  : 'border-ink/35 bg-paper hover:bg-paper2'
              }`}
            >
              <button
                type="button"
                aria-pressed={selectedTrack === 'midsem'}
                onClick={() => setSelectedTrack('midsem')}
                className="text-left flex flex-col gap-1.5 min-h-[44px] whitespace-normal w-full"
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="inline-flex items-center gap-2 font-sans text-base font-bold text-ink">
                    <Sparkles className="w-4 h-4 text-accentRed shrink-0" aria-hidden="true" />
                    Mid-Sem Hub
                  </span>
                  <span className="font-mono text-xs font-bold text-accentRed">
                    {selectedTrack === 'midsem' ? 'Selected' : 'Units 1–3'}
                  </span>
                </div>
                <p className="font-sans text-sm text-dim leading-relaxed">
                  High-yield handbooks, CBT MCQ bank, timed mock tests &amp; calculators
                </p>
              </button>
              <Link
                href="/midsem"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-accentRed hover:underline min-h-[36px] self-start"
              >
                <span>Open Mid-Sem Portal directly</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <button
              type="button"
              aria-pressed={selectedTrack === 'practicals'}
              onClick={() => setSelectedTrack('practicals')}
              className={`min-h-[44px] min-w-0 whitespace-normal text-left p-4 rounded-xl border-2 transition-colors flex flex-col gap-1.5 ${
                selectedTrack === 'practicals'
                  ? 'border-accentTeal bg-accentTeal/10 shadow-sketchy'
                  : 'border-ink/35 bg-paper hover:bg-paper2'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="inline-flex items-center gap-2 font-sans text-base font-bold text-ink">
                  <FlaskConical className="w-4 h-4 text-accentTeal shrink-0" aria-hidden="true" />
                  Practical Labs
                </span>
                <span className="font-mono text-xs font-bold text-accentTeal">
                  {selectedTrack === 'practicals' ? 'Selected' : '3 Labs'}
                </span>
              </div>
              <p className="font-sans text-sm text-dim leading-relaxed">
                Dedicated BEEE Practical (LE 1–16), Physics Practical (LE 1–12) &amp; PPS Lab
              </p>
            </button>

            <div
              className={`min-w-0 rounded-xl border-2 transition-colors flex flex-col justify-between p-4 gap-2 ${
                selectedTrack === 'endsem'
                  ? 'border-accentRed bg-accentRed/10 shadow-sketchy'
                  : 'border-ink/35 bg-paper hover:bg-paper2'
              }`}
            >
              <button
                type="button"
                aria-pressed={selectedTrack === 'endsem'}
                onClick={() => setSelectedTrack('endsem')}
                className="text-left flex flex-col gap-1.5 min-h-[44px] whitespace-normal w-full"
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="inline-flex items-center gap-2 font-sans text-base font-bold text-accentRed">
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    End-Sem Hub
                  </span>
                  <span className="font-mono text-xs font-bold text-accentRed">Units 1–5</span>
                </div>
                <p className="font-sans text-sm text-dim leading-relaxed">
                  Full 8-subject syllabus breakdown, frequent questions &amp; worked examples
                </p>
              </button>
              <Link
                href="/endsem"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-accentRed hover:underline min-h-[36px] self-start"
              >
                <span>Open End-Sem Hub</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {semNotice && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-accentTeal/50 bg-paper2 px-4 py-3 text-sm font-sans font-medium text-ink"
            >
              {semNotice}
            </div>
          )}
        </section>

        {/* Dedicated Lab Practicals Section (BEEE Practical, Physics Practical, PPS Lab) */}
        <section aria-labelledby="landing-step-practicals" className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="landing-step-practicals" className="font-hand text-2xl sm:text-[28px] font-bold text-ink">
              Lab Practical Tabs (Direct Practical Access)
            </h2>
            <span className="text-sm font-sans text-dim">
              Jump straight to viva questions, circuit diagrams &amp; experiment records
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {(() => {
              const beeeIdx = subjects.findIndex((s) => s.id === 'beee');
              const phyIdx = subjects.findIndex((s) => s.id === 'phy');
              const ppsIdx = subjects.findIndex((s) => s.id === 'pps');
              const practicalCards = [
                beeeIdx !== -1
                  ? {
                      id: 'beee-practical',
                      code: subjects[beeeIdx].code,
                      title: 'BEEE Practical',
                      subtitle: subjects[beeeIdx].units[5]?.t || 'BEEE Lab (LE 1–16)',
                      desc: '16 electrical & electronics lab experiments with viva key points and circuit setups.',
                      subIdx: beeeIdx,
                      unitIdx: 5,
                      total: subjects[beeeIdx].units[5]?.topics.length || 16,
                    }
                  : null,
                phyIdx !== -1
                  ? {
                      id: 'phy-practical',
                      code: subjects[phyIdx].code,
                      title: 'Physics Practical',
                      subtitle: subjects[phyIdx].units[5]?.t || 'Engineering Physics Lab (LE 1–12)',
                      desc: '12 optics, laser, Hall effect, Planck constant & semiconductor lab experiments.',
                      subIdx: phyIdx,
                      unitIdx: 5,
                      total: subjects[phyIdx].units[5]?.topics.length || 12,
                    }
                  : null,
                ppsIdx !== -1
                  ? {
                      id: 'pps-practical',
                      code: subjects[ppsIdx].code,
                      title: 'PPS Practical Lab',
                      subtitle: subjects[ppsIdx].name,
                      desc: '17 hands-on C programming lab experiments with code runner and output traces.',
                      subIdx: ppsIdx,
                      unitIdx: 0,
                      total: subjects[ppsIdx].topN || 17,
                    }
                  : null,
              ].filter((c): c is NonNullable<typeof c> => c !== null);

              return practicalCards.map((card) => {
                const done =
                  card.id === 'pps-practical'
                    ? subjectDoneCount(card.subIdx)
                    : unitDoneCount(card.subIdx, card.unitIdx);
                return (
                  <button
                    key={card.id}
                    type="button"
                    data-testid={`landing-${card.id}`}
                    onClick={() => onSelectSubjectUnit(card.subIdx, card.unitIdx)}
                    className={`min-h-[132px] min-w-0 whitespace-normal text-left rounded-xl border-2 p-4 shadow-sketchy flex flex-col justify-between gap-2.5 transition-colors ${
                      selectedTrack === 'practicals'
                        ? 'border-accentTeal bg-accentTeal/10 hover:bg-paper2'
                        : 'border-ink bg-[var(--surface-card)] hover:bg-paper2'
                    }`}
                  >
                    <div className="space-y-1 w-full min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-paper2 border border-ink/30 text-ink">
                          {card.code} · Lab
                        </span>
                        <span className="text-xs font-mono font-semibold text-accentTeal">
                          {card.total} Experiments
                        </span>
                      </div>
                      <h3 className="font-hand text-2xl font-bold leading-tight text-ink flex items-center gap-1.5">
                        <FlaskConical className="w-4 h-4 text-accentTeal shrink-0" aria-hidden="true" />
                        <span>{card.title}</span>
                      </h3>
                      <p className="font-sans text-sm font-semibold text-ink/90 leading-snug">
                        {card.subtitle}
                      </p>
                      <p className="font-sans text-sm text-dim leading-snug">{card.desc}</p>
                    </div>
                    <div className="pt-2 border-t border-dashed border-ink/20 flex items-center justify-between w-full text-xs font-bold text-accentTeal">
                      <span>Open Practical ({done}/{card.total})</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </div>
                  </button>
                );
              });
            })()}
          </div>
        </section>

        {/* Step 3: Subject Picker */}
        <section aria-labelledby="landing-step-subject" className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="landing-step-subject" className="font-hand text-2xl sm:text-[28px] font-bold text-ink">
              3. Pick Your Subject ({subjects.length} Sem-I Subjects)
            </h2>
            <span className="text-sm font-sans text-dim">
              {selectedTrack === 'midsem'
                ? 'Select any Mid-Sem subject to jump straight to its Units 1–3 handbook'
                : 'Select any subject to open its 3D workspace immediately'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {subjects.map((subj, idx) => {
              const hasLabUnit = (subj.id === 'beee' || subj.id === 'phy') && subj.units.length > 5;
              const theoryUnitCount = hasLabUnit ? 5 : subj.units.length;
              const totalTopics = hasLabUnit
                ? subj.units.slice(0, 5).reduce((a, u) => a + u.topics.length, 0)
                : subj.topN ?? subj.units.reduce((a, u) => a + u.topics.length, 0);
              const done = hasLabUnit
                ? subj.units.slice(0, 5).reduce((a, _, uIdx) => a + unitDoneCount(idx, uIdx), 0)
                : subjectDoneCount(idx);
              const isMidsemSubject = MIDSEM_CODES.has(subj.code);
              const isLabOrProject = subj.cr <= 1.5;

              if (selectedTrack === 'midsem' && isMidsemSubject) {
                return (
                  <Link
                    key={subj.id}
                    href={`/midsem?subject=${encodeURIComponent(subj.code)}&unit=1&mode=notes`}
                    data-testid={`landing-subject-${subj.id}`}
                    className="min-h-[144px] min-w-0 whitespace-normal rounded-xl border-2 border-ink bg-[var(--surface-card)] hover:bg-paper2 p-4 shadow-sketchy flex flex-col justify-between gap-3 transition-colors"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-paper2 border border-ink/30 text-ink">
                          {subj.code}
                        </span>
                        <span className="text-xs font-mono font-semibold text-accentRed">
                          Units 1–3 · Mid-Sem
                        </span>
                      </div>
                      <h3 className="font-hand text-2xl font-bold leading-tight text-ink">
                        {subj.co}
                      </h3>
                      <p className="font-sans text-sm font-semibold text-ink/90 leading-snug">
                        {subj.name}
                      </p>
                      <p className="font-sans text-sm text-dim leading-snug">
                        {subj.tag}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-dashed border-ink/20 flex items-center justify-between text-xs font-bold text-accentRed">
                      <span>Open Mid-Sem Handbook</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </div>
                  </Link>
                );
              }

              return (
                <button
                  key={subj.id}
                  type="button"
                  data-testid={`landing-subject-${subj.id}`}
                  onClick={() => onSelectSubjectNotebook(idx)}
                  className="min-h-[144px] min-w-0 whitespace-normal text-left rounded-xl border-2 border-ink bg-[var(--surface-card)] hover:bg-paper2 p-4 shadow-sketchy flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1.5 w-full min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-paper2 border border-ink/30 text-ink">
                        {subj.code}
                      </span>
                      <span className="text-xs font-mono text-dim">
                        {subj.cr} Cr · {theoryUnitCount} Units{hasLabUnit ? ' (Theory)' : ''}
                      </span>
                    </div>
                    <h3 className="font-hand text-2xl font-bold leading-tight text-ink">
                      {subj.co}
                    </h3>
                    <p className="font-sans text-sm font-semibold text-ink/90 leading-snug">
                      {subj.name}
                    </p>
                    <p className="font-sans text-sm text-dim leading-snug">
                      {subj.tag}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-dashed border-ink/20 flex items-center justify-between w-full text-xs font-bold text-accentTeal">
                    <span className="inline-flex items-center gap-1.5">
                      {isLabOrProject ? (
                        <Cpu className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      {selectedTrack === 'midsem'
                        ? 'Open 3D Notebook (Full Sem)'
                        : `${done}/${totalTopics} cleared`}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <footer className="pt-4 pb-2 border-t border-dashed border-ink/25 text-center text-xs sm:text-sm font-sans text-dim">
          Engineered with ❤️ for B.Tech Mathematics &amp; Computing (2026–2030) · LNJPIT Chapra ·{' '}
          Maintained by{' '}
          <a
            href="https://github.com/Mr-AnshuSingh"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline decoration-ink/40 hover:text-accentRed"
          >
            Mr-AnshuSingh
          </a>
        </footer>
      </div>
    </main>
  );
};
