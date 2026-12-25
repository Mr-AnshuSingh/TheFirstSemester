'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { BrandLogo } from '@/components/theme/BrandLogo';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';
import { ScheduleBoard } from '@/components/study/ScheduleBoard';
import { loadStudyState, saveStudyState } from '@/lib/offlineStorage';

export default function SchedulePage() {
  const [labGroup, setLabGroup] = useState<'G1' | 'G2'>('G1');

  useEffect(() => {
    let alive = true;
    loadStudyState()
      .then((loaded) => {
        if (alive && (loaded.lab === 'G1' || loaded.lab === 'G2')) {
          setLabGroup(loaded.lab);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const handleChangeLabGroup = (nextGroup: 'G1' | 'G2') => {
    setLabGroup(nextGroup);
    loadStudyState()
      .then((current) => saveStudyState({ ...current, lab: nextGroup }))
      .catch(() => {});
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-12 selection:bg-accentGold/25">
      <a
        href="#schedule-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-md focus:border-2 focus:border-gold font-bold shadow-lg"
      >
        Skip to schedule content
      </a>

      {/* Header */}
      <header className="border-b-2 border-ink bg-paper2/90 px-3 sm:px-5 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-ink bg-paper text-ink text-sm font-bold shadow-sketch hover:bg-paper3 shrink-0 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to 3D Notebook</span>
            </Link>

            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo size={36} priority className="w-9 h-9 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="w-2 h-2 rounded-full bg-accentRed animate-ping shrink-0" aria-hidden="true" />
                  <h1 className="font-hand text-2xl sm:text-3xl font-bold text-ink leading-none">
                    Classes Scheduled &amp; 2026 Calendar
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-dim font-sans mt-0.5">
                  LNJPIT Chapra · Mathematics &amp; Computing (Room No: 14) · Session July–December 2026
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/midsem"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-accentRed bg-accentRed/10 hover:bg-accentRed/20 text-accentRed text-xs sm:text-sm font-bold transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Mid-Sem Hub</span>
            </Link>
            <WinterDirectButton compact />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="schedule-main" data-no-snow className="max-w-7xl mx-auto px-3 sm:px-5 py-5">
        <ScheduleBoard
          isActive
          labGroup={labGroup}
          onChangeLabGroup={handleChangeLabGroup}
        />
      </main>
    </div>
  );
}
