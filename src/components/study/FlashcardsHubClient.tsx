'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, LayoutDashboard } from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { FlashcardsModal } from '@/components/study/FlashcardsModal';
import { BrandLogo } from '@/components/theme/BrandLogo';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';
import { FlashcardProgress } from '@/types/syllabus';
import { DEFAULT_STUDY_STATE, PersistedStudyState, loadStudyState, saveStudyState } from '@/lib/offlineStorage';

export const FlashcardsHubClient: React.FC = () => {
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

  const handleUpdateProgress = (cardId: string, progress: FlashcardProgress) => {
    setStudyState((prev) => {
      const next: PersistedStudyState = {
        ...prev,
        flashcards: {
          ...(prev.flashcards || {}),
          [cardId]: progress,
        },
      };
      saveStudyState(next);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-14">
      <header className="border-b-2 border-ink bg-paper2/90 px-4 sm:px-6 py-3">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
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
                  Flashcards Deck
                </h1>
                <p className="text-xs sm:text-sm text-dim font-sans">
                  SM-2 Spaced Repetition across 43 units
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/practice"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-accentBlue" aria-hidden="true" />
              <span>Practice MCQs</span>
            </Link>
            <Link
              href="/dashboard"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <LayoutDashboard className="w-4 h-4 text-accentTeal" aria-hidden="true" />
              <span>Dashboard</span>
            </Link>
            <WinterDirectButton compact />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <FlashcardsModal
          inline
          open
          subjects={SUBJECTS}
          progressMap={studyState.flashcards || {}}
          onUpdateProgress={handleUpdateProgress}
          onClose={() => {}}
        />
      </main>
    </div>
  );
};
