'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Database,
  Layers,
  User,
} from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { BrandLogo } from '@/components/theme/BrandLogo';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';
import { getStudyUrl } from '@/lib/routes';
import { consumeOAuthUrlFeedback } from '@/lib/authRedirect';
import {
  DEFAULT_STUDY_STATE,
  PersistedStudyState,
  loadStudyState,
  saveStudyState,
} from '@/lib/offlineStorage';
import { getCurrentUser, onAuthStateChange } from '@/lib/supabaseClient';
import { User as SupabaseUser } from '@supabase/supabase-js';

const BackupModal = dynamic(
  () => import('@/components/study/BackupModal').then((m) => m.BackupModal)
);
const AuthModal = dynamic(
  () => import('@/components/auth/AuthModal').then((m) => m.AuthModal)
);

export const DashboardClient: React.FC = () => {
  const [st, setSt] = useState<PersistedStudyState>(DEFAULT_STUDY_STATE);
  const [currentUser, setCurrentUser] = useState<SupabaseUser | null>(null);
  const [backupOpen, setBackupOpen] = useState<boolean>(false);
  const [authOpen, setAuthOpen] = useState<boolean>(false);
  const [authInitialError, setAuthInitialError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const oauthErr = consumeOAuthUrlFeedback();
    if (oauthErr) {
      setAuthInitialError(oauthErr);
      setAuthOpen(true);
    }
    loadStudyState()
      .then((loaded) => {
        if (alive) setSt(loaded);
      })
      .catch(() => {});
    getCurrentUser()
      .then((u) => {
        if (alive) setCurrentUser(u);
      })
      .catch(() => {});
    const unsubscribe = onAuthStateChange((u) => {
      if (alive) setCurrentUser(u);
    });
    return () => {
      alive = false;
      unsubscribe();
    };
  }, []);

  const totalTopicsAll = SUBJECTS.reduce((acc, s) => acc + (s.topN || 0), 0);
  const totalClearedAll = Object.keys(st.done || {}).length;
  const pct = totalTopicsAll ? Math.round((totalClearedAll / totalTopicsAll) * 100) : 0;
  const notesCount = Object.keys(st.customNotes || {}).length;
  const flashcardsCount = Object.keys(st.flashcards || {}).length;
  const masteredCount = Object.values(st.confidence || {}).filter((v) => v === 2).length;
  const reviewCount = Object.values(st.confidence || {}).filter((v) => v === 1).length;

  const updateLabGroup = (lab: 'G1' | 'G2') => {
    setSt((prev) => {
      const next = { ...prev, lab };
      saveStudyState(next);
      return next;
    });
  };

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
                  Study Dashboard
                </h1>
                <p className="text-xs sm:text-sm text-dim font-sans">
                  Local-first IndexedDB progress &amp; cloud backup
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              className="min-h-[44px] px-3 py-1.5 rounded-lg border-2 border-ink bg-paper text-sm font-bold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <Database className="w-4 h-4 text-accentTeal" aria-hidden="true" />
              <span>Backup / Export</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className="min-h-[44px] px-3 py-1.5 rounded-lg border-2 border-ink bg-ink text-paper text-sm font-bold hover:opacity-90 inline-flex items-center gap-1.5"
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span>{currentUser ? 'Account Connected' : 'Sign In / Sync'}</span>
            </button>
            <WinterDirectButton compact />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Top Metrics */}
        <section aria-label="Progress summary" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-xl border-2 border-ink bg-paper2 p-4 shadow-sketchy">
            <div className="text-xs font-mono font-bold uppercase text-dim">Syllabus Cleared</div>
            <div className="font-hand text-3xl font-bold text-ink mt-1">
              {totalClearedAll} / {totalTopicsAll}
            </div>
            <div className="text-xs text-accentTeal font-bold mt-1">{pct}% complete</div>
          </div>
          <div className="rounded-xl border-2 border-ink bg-paper2 p-4 shadow-sketchy">
            <div className="text-xs font-mono font-bold uppercase text-dim">Confidence</div>
            <div className="font-hand text-3xl font-bold text-ink mt-1">{masteredCount} mastered</div>
            <div className="text-xs text-dim font-medium mt-1">{reviewCount} marked for review</div>
          </div>
          <div className="rounded-xl border-2 border-ink bg-paper2 p-4 shadow-sketchy">
            <div className="text-xs font-mono font-bold uppercase text-dim">Flashcards &amp; Notes</div>
            <div className="font-hand text-3xl font-bold text-ink mt-1">{flashcardsCount} cards</div>
            <div className="text-xs text-dim font-medium mt-1">{notesCount} saved custom notes</div>
          </div>
          <div className="rounded-xl border-2 border-ink bg-paper2 p-4 shadow-sketchy">
            <div className="text-xs font-mono font-bold uppercase text-dim">Lab Group</div>
            <div className="flex gap-2 mt-2">
              {(['G1', 'G2'] as const).map((grp) => (
                <button
                  key={grp}
                  type="button"
                  aria-pressed={st.lab === grp}
                  onClick={() => updateLabGroup(grp)}
                  className={`min-h-[44px] flex-1 rounded-lg border-2 font-mono text-sm font-bold ${
                    st.lab === grp
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink/30 bg-paper text-ink hover:bg-paper3'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Per-Subject Breakdown */}
        <section aria-labelledby="dash-subjects-heading" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="dash-subjects-heading" className="font-hand text-3xl font-bold text-ink">
              Subject Progress
            </h2>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/practice"
                className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/40 bg-paper2 text-sm font-bold inline-flex items-center gap-1.5 hover:bg-paper3"
              >
                <BookOpen className="w-4 h-4 text-accentBlue" aria-hidden="true" />
                <span>Practice Quizzes</span>
              </Link>
              <Link
                href="/flashcards"
                className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/40 bg-paper2 text-sm font-bold inline-flex items-center gap-1.5 hover:bg-paper3"
              >
                <Layers className="w-4 h-4 text-accentGold" aria-hidden="true" />
                <span>Flashcards</span>
              </Link>
              <Link
                href="/schedule"
                className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/40 bg-paper2 text-sm font-bold inline-flex items-center gap-1.5 hover:bg-paper3"
              >
                <Calendar className="w-4 h-4 text-accentRed" aria-hidden="true" />
                <span>Schedule</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SUBJECTS.map((sub) => {
              const total = sub.topN || sub.units.reduce((a, u) => a + u.topics.length, 0);
              let doneCount = 0;
              sub.units.forEach((u, ui) => {
                u.topics.forEach((_, ti) => {
                  if (st.done?.[`${sub.id}:${ui}:${ti}`]) doneCount += 1;
                });
              });
              const subPct = total ? Math.round((doneCount / total) * 100) : 0;

              return (
                <div
                  key={sub.id}
                  className="rounded-xl border-2 border-ink bg-paper2 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-mono font-bold text-accentRed uppercase">
                        {sub.code} · {sub.cr} Credits
                      </span>
                      <h3 className="font-hand text-2xl font-bold text-ink leading-tight">
                        {sub.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-mono font-bold text-ink shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-accentTeal" aria-hidden="true" />
                      {doneCount}/{total}
                    </span>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-paper border border-ink/30 overflow-hidden">
                    <div
                      className="h-full bg-accentTeal transition-all duration-300"
                      style={{ width: `${subPct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-dim">
                    <span>{subPct}% completed</span>
                    <Link
                      href={getStudyUrl(sub.id)}
                      className="text-sm font-bold text-ink hover:underline inline-flex items-center gap-1"
                    >
                      <span>Open Subject</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <BackupModal
        open={backupOpen}
        onClose={() => setBackupOpen(false)}
        currentState={st}
        onImportState={(nextState) => {
          setSt(nextState);
          saveStudyState(nextState);
        }}
        onResetState={() => {
          setSt(DEFAULT_STUDY_STATE);
          saveStudyState(DEFAULT_STUDY_STATE);
        }}
      />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        initialError={authInitialError}
        onClearInitialError={() => setAuthInitialError(null)}
        onSyncSuccess={() => {
          loadStudyState()
            .then((loaded) => setSt(loaded))
            .catch(() => {});
        }}
      />
    </div>
  );
};
