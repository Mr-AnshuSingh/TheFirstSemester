'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Target,
} from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { WORKED } from '@/data/worked';
import { BrandLogo } from '@/components/theme/BrandLogo';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';
import { KatexText } from '@/components/study/KatexRenderer';
import { getStudyUrl } from '@/lib/routes';

export const EndsemHubClient: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const subject = SUBJECTS[selectedIdx] || SUBJECTS[0];

  return (
    <div className="min-h-screen bg-paper text-ink pb-14">
      <header className="border-b-2 border-ink bg-paper2/90 px-4 sm:px-6 py-3">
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
                  Full Units 1–5 · 70-Mark Written Strategy · Worked Examples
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
            <WinterDirectButton compact />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        <section className="rounded-xl border-2 border-ink bg-paper2 p-4 sm:p-5 shadow-sketchy flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-accentTeal">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>BEU End-Sem Coverage · 8 Subjects · 43 Units</span>
            </div>
            <h2 className="font-hand text-2xl sm:text-3xl font-bold text-ink">
              Complete Syllabus, Sure-Shot Questions &amp; Solved Examples
            </h2>
            <p className="text-sm sm:text-base text-dim font-sans leading-relaxed">
              Every unit below is backed directly by the full 3D/2D study syllabus, common answer-sheet pitfalls, and worked derivations.
            </p>
          </div>
          <Link
            href={getStudyUrl(subject.id)}
            className="min-h-[44px] px-4 py-2 rounded-xl border-2 border-ink bg-ink text-paper font-sans text-sm font-bold inline-flex items-center gap-2 shadow-sketch hover:opacity-90"
          >
            <span>Open {subject.co} in 3D Notebook</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>

        {/* Subject switcher */}
        <div role="group" aria-label="Choose subject" className="flex flex-wrap gap-2">
          {SUBJECTS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={idx === selectedIdx}
              onClick={() => setSelectedIdx(idx)}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg border-2 text-sm font-bold whitespace-normal text-left max-w-full transition-colors ${
                idx === selectedIdx
                  ? 'border-ink bg-ink text-paper shadow-sketch'
                  : 'border-ink/35 bg-paper2 text-ink hover:bg-paper3'
              }`}
            >
              {s.co} ({s.code})
            </button>
          ))}
        </div>

        {/* Selected Subject Strategy */}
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
              Exam hook: <span className="text-ink">{subject.hook}</span>
            </p>
          </section>
        </div>

        {/* All Units & Worked Examples */}
        <section aria-labelledby="endsem-units-heading" className="space-y-4">
          <h3 id="endsem-units-heading" className="font-hand text-3xl font-bold text-ink">
            {subject.name} — Unit-by-Unit End-Sem Breakdown
          </h3>

          <div className="space-y-4">
            {subject.units.map((unit, uIdx) => {
              const worked = WORKED[`${subject.id}:${uIdx}`];
              return (
                <article
                  key={`${subject.id}-endsem-u-${uIdx}`}
                  className="rounded-xl border-2 border-ink bg-paper2 p-4 sm:p-5 shadow-sketchy space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 pb-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-accentRed uppercase">
                        Unit {uIdx + 1} · {unit.h}
                      </span>
                      <h4 className="font-hand text-2xl font-bold text-ink">{unit.t}</h4>
                    </div>
                    <Link
                      href={getStudyUrl(subject.id, uIdx)}
                      className="min-h-[44px] px-3.5 py-2 rounded-lg border-2 border-ink bg-paper hover:bg-ink hover:text-paper text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Study Unit {uIdx + 1}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="text-sm sm:text-base text-ink/90 leading-relaxed">{unit.s}</p>

                  {unit.k.length > 0 && (
                    <div className="p-3 rounded-lg border border-ink/25 bg-paper space-y-1">
                      <div className="text-xs font-mono font-bold uppercase text-dim">
                        Key Formulas &amp; Results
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

                  {worked && (
                    <div className="p-3 rounded-lg border border-accentTeal/40 bg-paper/80 space-y-1.5">
                      <div className="text-xs font-mono font-bold uppercase text-accentTeal">
                        Worked Exam Problem
                      </div>
                      <div className="text-sm text-ink leading-relaxed">
                        <KatexText htmlOrText={worked} />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
