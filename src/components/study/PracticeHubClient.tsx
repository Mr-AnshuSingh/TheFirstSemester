'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle2, ClipboardList, Layers } from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { UnitQuiz } from '@/components/study/UnitQuiz';
import { MockTestModal } from '@/components/study/MockTestModal';
import { BrandLogo } from '@/components/theme/BrandLogo';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';
import { getStudyUrl } from '@/lib/routes';
import { DEFAULT_STUDY_STATE, PersistedStudyState, loadStudyState, saveStudyState } from '@/lib/offlineStorage';

export const PracticeHubClient: React.FC = () => {
  const [mode, setMode] = useState<'unit' | 'mock'>('unit');
  const [subjectIdx, setSubjectIdx] = useState<number>(0);
  const [unitIdx, setUnitIdx] = useState<number>(0);
  const [sessionStats, setSessionStats] = useState<Record<string, boolean>>({});
  const [studyState, setStudyState] = useState<PersistedStudyState>(DEFAULT_STUDY_STATE);

  useEffect(() => {
    let alive = true;
    loadStudyState()
      .then((loaded) => {
        if (alive) setStudyState(loaded);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const subject = SUBJECTS[subjectIdx] || SUBJECTS[0];
  const safeUnitIdx = Math.min(subject.units.length - 1, Math.max(0, unitIdx));

  const handleRecordResult = (questionId: string, isCorrect: boolean) => {
    setSessionStats((prev) => ({ ...prev, [questionId]: isCorrect }));
    if (!isCorrect) {
      setStudyState((prev) => {
        const k = `${subject.id}:${safeUnitIdx}`;
        const next: PersistedStudyState = {
          ...prev,
          weakSpots: {
            ...(prev.weakSpots || {}),
            [k]: (prev.weakSpots?.[k] || 0) + 1,
          },
        };
        saveStudyState(next);
        return next;
      });
    }
  };

  const handleRecordWeakSpots = (weakUnits: { subjectId: string; unitIndex: number }[]) => {
    if (!weakUnits.length) return;
    setStudyState((prev) => {
      const nextWeak = { ...(prev.weakSpots || {}) };
      weakUnits.forEach((w) => {
        const k = `${w.subjectId}:${w.unitIndex}`;
        nextWeak[k] = (nextWeak[k] || 0) + 1;
      });
      const next: PersistedStudyState = {
        ...prev,
        weakSpots: nextWeak,
      };
      saveStudyState(next);
      return next;
    });
  };

  const totalAttempts = Object.keys(sessionStats).length;
  const totalCorrect = Object.values(sessionStats).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-paper text-ink pb-14">
      <header className="border-b-2 border-ink bg-paper2/90 px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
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
                  Practice &amp; Mock Tests
                </h1>
                <p className="text-xs sm:text-sm text-dim font-sans">
                  86 Unit MCQs + 20-Question Comprehensive Mock Test
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {totalAttempts > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-ink/30 bg-paper text-xs sm:text-sm font-bold">
                <CheckCircle2 className="w-4 h-4 text-accentTeal" aria-hidden="true" />
                Accuracy: {totalCorrect}/{totalAttempts}
              </span>
            )}
            <Link
              href="/flashcards"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4 text-accentGold" aria-hidden="true" />
              <span>Flashcards</span>
            </Link>
            <WinterDirectButton compact />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        <div role="tablist" aria-label="Practice mode" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'unit'}
            onClick={() => setMode('unit')}
            className={`min-h-[44px] px-4 py-2 rounded-lg border-2 font-sans text-sm font-bold inline-flex items-center gap-2 transition-colors ${
              mode === 'unit'
                ? 'border-ink bg-ink text-paper shadow-sketch'
                : 'border-ink/40 bg-paper2 text-ink hover:bg-paper3'
            }`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Unit-Wise Quiz Bank</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'mock'}
            onClick={() => setMode('mock')}
            className={`min-h-[44px] px-4 py-2 rounded-lg border-2 font-sans text-sm font-bold inline-flex items-center gap-2 transition-colors ${
              mode === 'mock'
                ? 'border-ink bg-ink text-paper shadow-sketch'
                : 'border-ink/40 bg-paper2 text-ink hover:bg-paper3'
            }`}
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" />
            <span>Full 20-Question Timed Mock</span>
          </button>
        </div>

        {mode === 'unit' ? (
          <section className="space-y-4">
            <div className="rounded-xl border-2 border-ink bg-paper2 p-4 space-y-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Select subject">
                {SUBJECTS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={idx === subjectIdx}
                    onClick={() => {
                      setSubjectIdx(idx);
                      setUnitIdx(0);
                    }}
                    className={`min-h-[44px] px-3 py-1.5 rounded-lg border text-sm font-semibold whitespace-normal text-left max-w-full transition-colors ${
                      idx === subjectIdx
                        ? 'border-ink bg-ink text-paper'
                        : 'border-ink/35 bg-paper text-ink hover:bg-paper3'
                    }`}
                  >
                    {s.co} ({s.code})
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-ink/15">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select unit">
                  {subject.units.map((u, uIdx) => (
                    <button
                      key={`${subject.id}-u-${uIdx}`}
                      type="button"
                      aria-pressed={uIdx === safeUnitIdx}
                      onClick={() => setUnitIdx(uIdx)}
                      className={`min-h-[44px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-bold whitespace-normal text-left max-w-full break-words transition-colors ${
                        uIdx === safeUnitIdx
                          ? 'border-ink bg-accentGold/25 text-ink'
                          : 'border-ink/25 bg-paper text-dim hover:text-ink'
                      }`}
                    >
                      Unit {uIdx + 1}: {u.t}
                    </button>
                  ))}
                </div>
                <Link
                  href={getStudyUrl(subject.id, safeUnitIdx)}
                  className="text-sm font-bold text-accentTeal hover:underline shrink-0"
                >
                  Open Unit Notes in 3D →
                </Link>
              </div>
            </div>

            <div className="rounded-xl border-2 border-ink bg-paper2 p-4 sm:p-6 shadow-sketchy">
              <UnitQuiz
                subject={subject}
                unitIndex={safeUnitIdx}
                onLaunchMockTest={() => setMode('mock')}
                onRecordResult={handleRecordResult}
              />
            </div>
          </section>
        ) : (
          <MockTestModal
            inline
            open
            onClose={() => setMode('unit')}
            onRecordWeakSpots={handleRecordWeakSpots}
          />
        )}
      </main>
    </div>
  );
};
