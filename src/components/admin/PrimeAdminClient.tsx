'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  Copy,
  Database,
  Download,
  FileText,
  GraduationCap,
  History,
  Layers,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { getSessionToken, onAuthStateChange } from '@/lib/supabaseClient';
import { invalidateContentOverridesCache } from '@/lib/useContentOverrides';

interface PrimeMemberRow {
  id: string;
  adminCode: string;
  role: 'PRIME' | 'TEACHER';
  subjectId: string | null;
  displayName: string;
  email: string | null;
  hasBoundUser: boolean;
  inviteToken: string | null;
  autoPublish: boolean;
  active: boolean;
}

interface PrimeRevisionRow {
  id: string;
  subjectId: string;
  entityType: string;
  entityKey: string;
  aiPrompt: string | null;
  summary: string;
  beforeJson: Record<string, unknown>;
  afterJson: Record<string, unknown>;
  status: 'pending' | 'published' | 'rejected' | 'reverted';
  authorCode: string;
  authorEmail: string | null;
  reviewNote: string | null;
  createdAt: string;
}

interface StudentProgressRow {
  userId: string;
  email: string | null;
  name: string | null;
  provider: string;
  createdAt: string | null;
  lastSignInAt: string | null;
  completedTopics: number;
  notesCount: number;
  flashcardsCount: number;
  sessionsCount: number;
  studySeconds: number;
  labGroup: string;
  examDate: string | null;
  lastActivityAt: string | null;
  subjectCounts: Record<string, number>;
  modesUsed: Record<string, number>;
}

interface SubjectAnalyticsRow {
  subjectId: string;
  shortName: string;
  name: string;
  code: string;
  totalTopics: number;
  activeStudents: number;
  completedTopics: number;
  notesCount: number;
  studyMinutes: number;
}

interface LiveOverrideRow {
  id: string;
  subjectId: string;
  entityType: string;
  entityKey: string;
  revisionId: string | null;
  updatedAt: string;
}

interface AnalyticsPayload {
  totals: {
    registeredStudents: number;
    activeSyncedStudents: number;
    totalTopicsCleared: number;
    totalNotesSaved: number;
    totalFlashcardsReviewed: number;
    totalStudyMinutes: number;
    totalCatalogTopics: number;
    activeOverrides: number;
  };
  students: StudentProgressRow[];
  subjectAnalytics: SubjectAnalyticsRow[];
  overrides: LiveOverrideRow[];
  systemHealth: {
    authConfigured: boolean;
    serviceRoleActive: boolean;
    databaseConnected: boolean;
    geminiConfigured: boolean;
    upstashConfigured: boolean;
    primeEmailConfigured: boolean;
  };
}

type PrimeTab = 'students' | 'overview' | 'teachers' | 'revisions';

async function authHeaders(): Promise<HeadersInit> {
  const token = await getSessionToken();
  return token
    ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
    : { 'Content-Type': 'application/json' };
}

function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeCsvField(val: unknown): string {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function PrimeAdminClient() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<PrimeTab>('students');

  const [members, setMembers] = useState<PrimeMemberRow[]>([]);
  const [revisions, setRevisions] = useState<PrimeRevisionRow[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsPayload | null>(null);

  const [studentQuery, setStudentQuery] = useState('');
  const [studentFilter, setStudentFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [studentSort, setStudentSort] = useState<'progress' | 'recent' | 'time'>('progress');

  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editingEmailFor, setEditingEmailFor] = useState<string | null>(null);
  const [emailDraft, setEmailDraft] = useState('');

  const loadPrimeData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const headers = await authHeaders();
      const [mRes, rRes, aRes] = await Promise.all([
        fetch('/api/admin/prime/members', { headers }),
        fetch('/api/admin/revisions', { headers }),
        fetch('/api/admin/prime/analytics', { headers }),
      ]);
      const mData = await mRes.json();
      const rData = await rRes.json();
      const aData = await aRes.json();

      if (!mRes.ok || !mData?.ok) {
        setError(mData?.error || 'Prime Admin access required.');
        return;
      }
      setMembers(mData.members || []);
      if (rData?.ok) {
        setRevisions(rData.revisions || []);
      }
      if (aRes.ok && aData?.ok) {
        setAnalytics({
          totals: aData.totals,
          students: aData.students || [],
          subjectAnalytics: aData.subjectAnalytics || [],
          overrides: aData.overrides || [],
          systemHealth: aData.systemHealth,
        });
      }
    } catch {
      setError('Failed to connect to Prime Admin APIs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPrimeData();
    const unsub = onAuthStateChange(() => {
      loadPrimeData();
    });
    return () => unsub();
  }, [loadPrimeData]);

  async function runMemberAction(payload: Record<string, unknown>, idKey: string) {
    setBusyId(idKey);
    try {
      const headers = await authHeaders();
      await fetch('/api/admin/prime/members', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
      await loadPrimeData();
    } finally {
      setBusyId(null);
    }
  }

  async function reviewRevision(id: string, action: 'approve' | 'reject' | 'rollback') {
    setBusyId(id);
    try {
      const headers = await authHeaders();
      await fetch(`/api/admin/revisions/${id}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ action }),
      });
      invalidateContentOverridesCache();
      await loadPrimeData();
    } finally {
      setBusyId(null);
    }
  }

  async function resetOverride(overrideId: string) {
    setBusyId(overrideId);
    try {
      const headers = await authHeaders();
      await fetch(`/api/admin/prime/analytics?overrideId=${encodeURIComponent(overrideId)}`, {
        method: 'DELETE',
        headers,
      });
      invalidateContentOverridesCache();
      await loadPrimeData();
    } finally {
      setBusyId(null);
    }
  }

  const filteredStudents = useMemo(() => {
    const list = analytics?.students || [];
    const q = studentQuery.trim().toLowerCase();
    const filtered = list.filter((s) => {
      const hasActivity =
        s.completedTopics > 0 || s.notesCount > 0 || s.flashcardsCount > 0 || s.sessionsCount > 0;
      if (studentFilter === 'active' && !hasActivity) return false;
      if (studentFilter === 'inactive' && hasActivity) return false;
      if (q) {
        const hay = `${s.name || ''} ${s.email || ''} ${s.userId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (studentSort === 'recent') {
        return (b.lastActivityAt || '').localeCompare(a.lastActivityAt || '');
      }
      if (studentSort === 'time') {
        return b.studySeconds - a.studySeconds;
      }
      if (b.completedTopics !== a.completedTopics) {
        return b.completedTopics - a.completedTopics;
      }
      return (b.lastActivityAt || '').localeCompare(a.lastActivityAt || '');
    });
  }, [analytics?.students, studentQuery, studentFilter, studentSort]);

  const exportStudentsCsv = () => {
    if (!filteredStudents.length) return;
    const headers = [
      'Name',
      'Email',
      'User ID',
      'Provider',
      'Completed Topics',
      'Saved Notes',
      'Flashcards Reviewed',
      'Study Minutes',
      'Sessions',
      'Lab Group',
      'Exam Date',
      'Last Active',
      ...SUBJECTS.map((s) => s.co),
    ];
    const rows = filteredStudents.map((s) => [
      s.name || 'Student',
      s.email || '',
      s.userId,
      s.provider,
      s.completedTopics,
      s.notesCount,
      s.flashcardsCount,
      Math.round(s.studySeconds / 60),
      s.sessionsCount,
      s.labGroup,
      s.examDate || '',
      s.lastActivityAt || '',
      ...SUBJECTS.map((sub) => s.subjectCounts[sub.id] || 0),
    ]);
    const csv = [
      headers.map(escapeCsvField).join(','),
      ...rows.map((r) => r.map(escapeCsvField).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student-progress-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredRevisions = revisions.filter((r) => {
    if (filterSubject !== 'all' && r.subjectId !== filterSubject) return false;
    if (filterStatus !== 'all' && r.status !== filterStatus) return false;
    return true;
  });

  const teacherMembers = members.filter((m) => m.role === 'TEACHER');
  const pendingCount = revisions.filter((r) => r.status === 'pending').length;
  const totalCatalog = analytics?.totals.totalCatalogTopics || 291;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/15 bg-paper2 px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-ink/25 bg-paper px-3 py-1.5 text-sm font-medium text-ink hover:bg-paper3"
            >
              <ArrowLeft className="h-4 w-4" />
              Teacher Editor
            </Link>
            <div>
              <h1 className="flex items-center gap-2 font-hand text-2xl font-bold leading-none text-ink">
                <ShieldCheck className="h-5 w-5 text-accentTeal" />
                Prime Admin Control Center
              </h1>
              <p className="text-xs text-dim">
                Live student progress, subject analytics, 8 Teacher IDs, AI diffs &amp; system status
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => loadPrimeData()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-ink/25 bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:bg-paper3 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {loading && !analytics && members.length === 0 ? (
          <div className="rounded border border-ink/20 bg-paper2 p-8 text-center text-dim">
            Loading Prime Admin console...
          </div>
        ) : error ? (
          <div className="mx-auto max-w-lg rounded border border-accentRed/40 bg-paper2 p-6 text-center">
            <p className="text-sm font-semibold text-accentRed">{error}</p>
            <p className="mt-2 text-xs text-dim">
              Ensure your Google account email matches <code>PRIME_ADMIN_EMAIL</code> in Vercel /
              .env and you are signed in on <code>/admin</code>.
            </p>
            <Link
              href="/admin"
              className="mt-4 inline-flex min-h-[40px] items-center rounded border border-ink bg-ink px-4 py-2 text-sm font-semibold text-paper"
            >
              Go to /admin Sign-In
            </Link>
          </div>
        ) : (
          <>
            {/* Top KPI Summary Cards */}
            {analytics && (
              <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                <div className="rounded border border-ink/20 bg-paper2 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-dim">
                    <Users className="h-3.5 w-3.5 text-accentTeal" />
                    Registered
                  </div>
                  <div className="mt-1 text-2xl font-bold text-ink">
                    {analytics.totals.registeredStudents}
                  </div>
                  <div className="text-[11px] text-dim">
                    {analytics.totals.activeSyncedStudents} synced active
                  </div>
                </div>

                <div className="rounded border border-ink/20 bg-paper2 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-dim">
                    <GraduationCap className="h-3.5 w-3.5 text-accentRed" />
                    Topics Done
                  </div>
                  <div className="mt-1 text-2xl font-bold text-ink">
                    {analytics.totals.totalTopicsCleared}
                  </div>
                  <div className="text-[11px] text-dim">across all students</div>
                </div>

                <div className="rounded border border-ink/20 bg-paper2 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-dim">
                    <FileText className="h-3.5 w-3.5 text-ink" />
                    Notes Saved
                  </div>
                  <div className="mt-1 text-2xl font-bold text-ink">
                    {analytics.totals.totalNotesSaved}
                  </div>
                  <div className="text-[11px] text-dim">personal unit notes</div>
                </div>

                <div className="rounded border border-ink/20 bg-paper2 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-dim">
                    <Layers className="h-3.5 w-3.5 text-accentGold" />
                    Flashcards
                  </div>
                  <div className="mt-1 text-2xl font-bold text-ink">
                    {analytics.totals.totalFlashcardsReviewed}
                  </div>
                  <div className="text-[11px] text-dim">SM-2 spaced reviews</div>
                </div>

                <div className="rounded border border-ink/20 bg-paper2 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-dim">
                    <Clock className="h-3.5 w-3.5 text-accentTeal" />
                    Study Time
                  </div>
                  <div className="mt-1 text-2xl font-bold text-ink">
                    {analytics.totals.totalStudyMinutes}m
                  </div>
                  <div className="text-[11px] text-dim">tracked minutes</div>
                </div>

                <div className="rounded border border-ink/20 bg-paper2 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-dim">
                    <Database className="h-3.5 w-3.5 text-accentRed" />
                    CMS Status
                  </div>
                  <div className="mt-1 text-2xl font-bold text-ink">
                    {analytics.totals.activeOverrides}
                  </div>
                  <div className="text-[11px] text-dim">
                    live overrides · {pendingCount} pending
                  </div>
                </div>
              </section>
            )}

            {/* Section Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Prime Admin sections"
              className="flex flex-wrap gap-2 border-b border-ink/20 pb-3"
            >
              {(
                [
                  {
                    id: 'students' as const,
                    label: `Student Progress (${analytics?.students.length ?? 0})`,
                    icon: Activity,
                  },
                  {
                    id: 'overview' as const,
                    label: 'Subjects, Overrides & System',
                    icon: Server,
                  },
                  {
                    id: 'teachers' as const,
                    label: `8 Teacher IDs (${teacherMembers.length})`,
                    icon: Users,
                  },
                  {
                    id: 'revisions' as const,
                    label: `Changes & Diffs (${revisions.length})${pendingCount > 0 ? ` · ${pendingCount} Pending` : ''}`,
                    icon: History,
                  },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs sm:text-sm font-semibold transition ${
                      active
                        ? 'border-ink bg-ink text-paper shadow-sm'
                        : 'border-ink/25 bg-paper2 text-ink hover:bg-paper3'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: STUDENT PROGRESS */}
            {activeTab === 'students' && analytics && (
              <section className="rounded border border-ink/20 bg-paper2 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="flex items-center gap-2 font-hand text-2xl font-bold text-ink">
                      <Activity className="h-5 w-5 text-accentTeal" />
                      Every Student&apos;s Cloud-Synced Progress ({filteredStudents.length})
                    </h2>
                    <p className="text-xs text-dim">
                      Live registered Supabase Auth students joined with PostgreSQL study records
                      {!analytics.systemHealth.serviceRoleActive &&
                        ' (Set SUPABASE_SERVICE_ROLE_KEY to resolve student emails/names for all accounts)'}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={filteredStudents.length === 0}
                    onClick={exportStudentsCsv}
                    className="inline-flex items-center gap-1.5 rounded border border-ink/25 bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:bg-paper3 disabled:opacity-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                </div>

                {/* Filters */}
                <div className="grid gap-2 sm:grid-cols-4">
                  <div className="relative sm:col-span-2">
                    <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-dim" />
                    <input
                      type="text"
                      value={studentQuery}
                      onChange={(e) => setStudentQuery(e.target.value)}
                      placeholder="Search by student name, email, or ID..."
                      className="w-full rounded border border-ink/25 bg-paper pl-8 pr-3 py-1.5 text-xs sm:text-sm text-ink focus:border-accentTeal focus:outline-none"
                    />
                  </div>
                  <select
                    aria-label="Filter students by activity"
                    value={studentFilter}
                    onChange={(e) => setStudentFilter(e.target.value as 'all' | 'active' | 'inactive')}
                    className="rounded border border-ink/25 bg-paper px-2.5 py-1.5 text-xs sm:text-sm text-ink"
                  >
                    <option value="all">All Registered Students</option>
                    <option value="active">Active Synced Only</option>
                    <option value="inactive">0 Synced Activity</option>
                  </select>
                  <select
                    aria-label="Sort students"
                    value={studentSort}
                    onChange={(e) => setStudentSort(e.target.value as 'progress' | 'recent' | 'time')}
                    className="rounded border border-ink/25 bg-paper px-2.5 py-1.5 text-xs sm:text-sm text-ink"
                  >
                    <option value="progress">Sort: Most Topics Completed</option>
                    <option value="recent">Sort: Most Recently Active</option>
                    <option value="time">Sort: Most Study Time</option>
                  </select>
                </div>

                {filteredStudents.length === 0 ? (
                  <p className="rounded border border-dashed border-ink/20 bg-paper p-6 text-center text-sm text-dim">
                    No matching students found yet. Students appear here automatically once they
                    sign in with Google / Email or sync study progress.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {filteredStudents.map((st) => {
                      const pct = Math.min(100, Math.round((st.completedTopics / totalCatalog) * 100));
                      const studyMins = Math.round(st.studySeconds / 60);
                      return (
                        <div
                          key={st.userId}
                          className="rounded border border-ink/20 bg-paper p-3.5 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <strong className="text-sm text-ink">
                                  {st.name || st.email || 'Unnamed Student'}
                                </strong>
                                <span className="rounded border border-ink/20 bg-paper2 px-1.5 py-0.5 font-mono text-[10px] uppercase text-dim">
                                  {st.provider}
                                </span>
                                <span className="rounded border border-accentTeal/30 bg-accentTeal/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-accentTeal">
                                  Group {st.labGroup}
                                </span>
                                {st.examDate && (
                                  <span className="rounded border border-ink/20 bg-paper2 px-1.5 py-0.5 font-mono text-[10px] text-dim">
                                    Exam: {st.examDate}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs text-dim break-all">
                                {st.email ? `${st.email} · ` : ''}
                                <code className="text-[11px]">{st.userId}</code>
                              </p>
                            </div>

                            <div className="text-right text-xs text-dim shrink-0">
                              <div>
                                Last active: <strong className="text-ink">{formatDateTime(st.lastActivityAt)}</strong>
                              </div>
                              <div>Joined: {formatDateTime(st.createdAt)}</div>
                            </div>
                          </div>

                          {/* Overall Progress Bar + Counters */}
                          <div className="grid gap-3 sm:grid-cols-5 sm:items-center">
                            <div className="sm:col-span-2 space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="font-mono text-dim">Syllabus Completion</span>
                                <span className="font-mono font-bold text-ink">
                                  {st.completedTopics}/{totalCatalog} ({pct}%)
                                </span>
                              </div>
                              <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10">
                                <div
                                  className="h-full rounded-full bg-accentTeal transition-all"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 sm:col-span-3 sm:justify-end text-xs">
                              <span className="rounded border border-ink/20 bg-paper2 px-2 py-1 font-mono">
                                Notes: <strong>{st.notesCount}</strong>
                              </span>
                              <span className="rounded border border-ink/20 bg-paper2 px-2 py-1 font-mono">
                                Cards: <strong>{st.flashcardsCount}</strong>
                              </span>
                              <span className="rounded border border-ink/20 bg-paper2 px-2 py-1 font-mono">
                                Time: <strong>{studyMins}m</strong> ({st.sessionsCount} sess.)
                              </span>
                            </div>
                          </div>

                          {/* Subject Pills */}
                          <div className="flex flex-wrap gap-1.5 pt-1 border-t border-dashed border-ink/15">
                            {SUBJECTS.map((sub) => {
                              const count = st.subjectCounts[sub.id] || 0;
                              return (
                                <span
                                  key={sub.id}
                                  className={`rounded px-2 py-0.5 font-mono text-[11px] border ${
                                    count > 0
                                      ? 'border-accentTeal/40 bg-accentTeal/10 text-ink font-semibold'
                                      : 'border-ink/15 bg-paper2/60 text-dim'
                                  }`}
                                >
                                  {sub.co}: {count}/{sub.topN || sub.units.reduce((a, u) => a + u.topics.length, 0)}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* TAB 2: SUBJECTS, LIVE OVERRIDES & SYSTEM HEALTH */}
            {activeTab === 'overview' && analytics && (
              <div className="space-y-5">
                {/* System Health Panel */}
                <section className="rounded border border-ink/20 bg-paper2 p-4 space-y-3">
                  <h2 className="flex items-center gap-2 font-hand text-2xl font-bold text-ink">
                    <Server className="h-5 w-5 text-accentTeal" />
                    Platform Infrastructure &amp; Services
                  </h2>
                  <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6 text-xs">
                    {[
                      { label: 'PostgreSQL DB', ok: analytics.systemHealth.databaseConnected },
                      { label: 'Supabase Auth', ok: analytics.systemHealth.authConfigured },
                      { label: 'Student Directory API', ok: analytics.systemHealth.serviceRoleActive },
                      { label: 'Gemini AI Tutor', ok: analytics.systemHealth.geminiConfigured },
                      { label: 'Upstash Rate Limit', ok: analytics.systemHealth.upstashConfigured },
                      { label: 'PRIME_ADMIN_EMAIL', ok: analytics.systemHealth.primeEmailConfigured },
                    ].map((svc) => (
                      <div
                        key={svc.label}
                        className="flex items-center justify-between gap-2 rounded border border-ink/20 bg-paper p-2.5"
                      >
                        <span className="font-semibold text-ink">{svc.label}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                            svc.ok
                              ? 'bg-accentTeal/15 text-accentTeal'
                              : 'bg-accentRed/15 text-accentRed'
                          }`}
                        >
                          {svc.ok ? 'ON' : 'OFF'}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Subject-by-Subject Activity */}
                <section className="rounded border border-ink/20 bg-paper2 p-4 space-y-3">
                  <h2 className="flex items-center gap-2 font-hand text-2xl font-bold text-ink">
                    <BookOpen className="h-5 w-5 text-accentRed" />
                    All 8 Subjects — Student Engagement
                  </h2>
                  <div className="overflow-x-auto rounded border border-ink/20 bg-paper">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead className="border-b border-ink/20 bg-paper2 font-mono text-[11px] uppercase text-dim">
                        <tr>
                          <th className="px-3 py-2">Subject</th>
                          <th className="px-3 py-2">Catalog Topics</th>
                          <th className="px-3 py-2">Active Students</th>
                          <th className="px-3 py-2">Topics Done</th>
                          <th className="px-3 py-2">Notes Saved</th>
                          <th className="px-3 py-2">Study Minutes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.subjectAnalytics.map((sub) => (
                          <tr
                            key={sub.subjectId}
                            className="border-b border-ink/10 last:border-b-0 hover:bg-paper2/60"
                          >
                            <td className="px-3 py-2">
                              <strong className="text-ink">{sub.shortName}</strong>{' '}
                              <span className="text-xs text-dim">({sub.code})</span>
                            </td>
                            <td className="px-3 py-2 font-mono">{sub.totalTopics}</td>
                            <td className="px-3 py-2 font-mono font-bold text-accentTeal">
                              {sub.activeStudents}
                            </td>
                            <td className="px-3 py-2 font-mono">{sub.completedTopics}</td>
                            <td className="px-3 py-2 font-mono">{sub.notesCount}</td>
                            <td className="px-3 py-2 font-mono">{sub.studyMinutes}m</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Active Content Overrides */}
                <section className="rounded border border-ink/20 bg-paper2 p-4 space-y-3">
                  <h2 className="flex items-center gap-2 font-hand text-2xl font-bold text-ink">
                    <Database className="h-5 w-5 text-accentTeal" />
                    Live Published Content Overrides ({analytics.overrides.length})
                  </h2>
                  {analytics.overrides.length === 0 ? (
                    <p className="text-sm text-dim">
                      All syllabus notes, worked problems, and quiz items are currently running on
                      clean baseline files (zero live overrides).
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {analytics.overrides.map((ov) => (
                        <div
                          key={ov.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded border border-ink/20 bg-paper px-3 py-2 text-xs sm:text-sm"
                        >
                          <div>
                            <span className="rounded border border-ink/20 bg-paper2 px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-ink">
                              {ov.entityType}
                            </span>
                            <code className="ml-2 font-bold text-ink">{ov.entityKey}</code>
                            <span className="ml-2 text-xs text-dim">
                              Updated {formatDateTime(ov.updatedAt)}
                            </span>
                          </div>
                          <button
                            type="button"
                            disabled={busyId === ov.id}
                            onClick={() => resetOverride(ov.id)}
                            className="inline-flex items-center gap-1 rounded border border-accentRed bg-accentRed/10 px-2.5 py-1 text-xs font-semibold text-accentRed hover:bg-accentRed/20 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Reset to Baseline
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* TAB 3: 8 SUBJECT TEACHER ADMINS */}
            {activeTab === 'teachers' && (
              <section className="rounded border border-ink/20 bg-paper2 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 font-hand text-2xl font-bold text-ink">
                    <Users className="h-5 w-5 text-accentTeal" />8 Subject Teacher Admin IDs
                  </h2>
                  <span className="text-xs text-dim">
                    Share each one-time invite code or bind the faculty member&apos;s Google email
                  </span>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {teacherMembers.map((t) => {
                    const sub = SUBJECTS.find((s) => s.id === t.subjectId);
                    return (
                      <div
                        key={t.id}
                        className="rounded border border-ink/20 bg-paper p-3.5 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="rounded border border-ink/25 bg-paper2 px-2 py-0.5 font-mono text-xs font-bold text-ink">
                              {t.adminCode}
                            </span>
                            <span className="ml-2 font-semibold text-ink">
                              {sub ? `${sub.co} (${sub.code})` : t.subjectId}
                            </span>
                          </div>
                          <span
                            className={`rounded px-2 py-0.5 text-xs font-semibold ${
                              t.hasBoundUser
                                ? 'bg-accentTeal/15 text-accentTeal'
                                : 'bg-accentGold/20 text-ink'
                            }`}
                          >
                            {t.hasBoundUser ? 'Activated' : 'Unclaimed'}
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-dim">
                          <span>
                            Faculty: <strong className="text-ink">{t.displayName}</strong>
                            {t.email ? ` · ${t.email}` : ' · No email bound'}
                          </span>
                          {editingEmailFor === t.adminCode ? (
                            <form
                              onSubmit={async (e) => {
                                e.preventDefault();
                                await runMemberAction(
                                  {
                                    action: 'update_member',
                                    adminCode: t.adminCode,
                                    email: emailDraft.trim() || null,
                                  },
                                  t.adminCode
                                );
                                setEditingEmailFor(null);
                              }}
                              className="flex items-center gap-1"
                            >
                              <input
                                type="email"
                                value={emailDraft}
                                onChange={(e) => setEmailDraft(e.target.value)}
                                placeholder="teacher@gmail.com"
                                className="rounded border border-ink/25 bg-paper2 px-2 py-0.5 text-xs text-ink"
                              />
                              <button
                                type="submit"
                                disabled={busyId === t.adminCode}
                                className="rounded border border-accentTeal bg-accentTeal px-2 py-0.5 text-[11px] font-semibold text-paper"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingEmailFor(null)}
                                className="rounded border border-ink/25 px-1.5 py-0.5 text-[11px] text-dim"
                              >
                                Cancel
                              </button>
                            </form>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingEmailFor(t.adminCode);
                                setEmailDraft(t.email || '');
                              }}
                              className="font-semibold text-accentTeal hover:underline"
                            >
                              {t.email ? 'Edit Email' : 'Bind Email'}
                            </button>
                          )}
                        </div>

                        {t.inviteToken && (
                          <div className="mt-2 flex items-center justify-between gap-2 rounded border border-dashed border-ink/30 bg-paper2 px-2.5 py-1.5">
                            <code className="text-xs font-bold text-ink">{t.inviteToken}</code>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard?.writeText(t.inviteToken || '');
                                setCopiedCode(t.adminCode);
                                setTimeout(() => setCopiedCode(null), 1500);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-accentTeal hover:underline"
                            >
                              <Copy className="h-3.5 w-3.5" />
                              {copiedCode === t.adminCode ? 'Copied' : 'Copy Invite'}
                            </button>
                          </div>
                        )}

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={busyId === t.adminCode}
                            onClick={() =>
                              runMemberAction(
                                {
                                  action: 'update_member',
                                  adminCode: t.adminCode,
                                  autoPublish: !t.autoPublish,
                                },
                                t.adminCode
                              )
                            }
                            className={`rounded border px-2.5 py-1 text-xs font-semibold ${
                              t.autoPublish
                                ? 'border-accentTeal bg-accentTeal/15 text-accentTeal'
                                : 'border-ink/25 bg-paper2 text-dim'
                            }`}
                          >
                            Auto-Publish: {t.autoPublish ? 'ON' : 'OFF'}
                          </button>

                          <button
                            type="button"
                            disabled={busyId === t.adminCode}
                            onClick={() =>
                              runMemberAction(
                                {
                                  action: 'update_member',
                                  adminCode: t.adminCode,
                                  active: !t.active,
                                },
                                t.adminCode
                              )
                            }
                            className={`rounded border px-2.5 py-1 text-xs font-semibold ${
                              t.active
                                ? 'border-ink/25 bg-paper2 text-ink'
                                : 'border-accentRed bg-accentRed/10 text-accentRed'
                            }`}
                          >
                            {t.active ? 'Active' : 'Paused'}
                          </button>

                          <button
                            type="button"
                            disabled={busyId === t.adminCode}
                            onClick={() =>
                              runMemberAction(
                                {
                                  action: 'regenerate_invite',
                                  adminCode: t.adminCode,
                                },
                                t.adminCode
                              )
                            }
                            className="ml-auto inline-flex items-center gap-1 rounded border border-ink/25 bg-paper2 px-2.5 py-1 text-xs font-medium text-ink hover:bg-paper3"
                          >
                            <RefreshCw className="h-3 w-3" />
                            New Invite
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* TAB 4: ALL CHANGES & DIFF AUDIT LOG */}
            {activeTab === 'revisions' && (
              <section className="rounded border border-ink/20 bg-paper2 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="flex items-center gap-2 font-hand text-2xl font-bold text-ink">
                    <History className="h-5 w-5 text-accentRed" />
                    All Teacher Changes &amp; Diffs ({filteredRevisions.length})
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    <select
                      value={filterSubject}
                      onChange={(e) => setFilterSubject(e.target.value)}
                      className="rounded border border-ink/25 bg-paper px-2.5 py-1.5 text-xs text-ink"
                    >
                      <option value="all">All 8 Subjects</option>
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.co}
                        </option>
                      ))}
                    </select>

                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="rounded border border-ink/25 bg-paper px-2.5 py-1.5 text-xs text-ink"
                    >
                      <option value="all">All Statuses</option>
                      <option value="pending">Pending Review</option>
                      <option value="published">Published</option>
                      <option value="rejected">Rejected</option>
                      <option value="reverted">Reverted</option>
                    </select>
                  </div>
                </div>

                {filteredRevisions.length === 0 ? (
                  <p className="mt-4 text-sm text-dim">No matching revisions found.</p>
                ) : (
                  <div className="mt-4 space-y-4">
                    {filteredRevisions.map((rev) => (
                      <div key={rev.id} className="rounded border border-ink/20 bg-paper p-4">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded border border-ink/20 bg-paper2 px-2 py-0.5 text-xs font-bold uppercase text-ink">
                                {rev.status}
                              </span>
                              <span className="text-sm font-bold text-ink">{rev.summary}</span>
                            </div>
                            <p className="mt-1 text-xs text-dim">
                              By <strong className="text-ink">{rev.authorCode}</strong>
                              {rev.authorEmail ? ` (${rev.authorEmail})` : ''} · {rev.entityType}:{' '}
                              <code>{rev.entityKey}</code> ·{' '}
                              {new Date(rev.createdAt).toLocaleString()}
                            </p>
                            {rev.aiPrompt && (
                              <p className="mt-1 text-xs text-accentTeal">
                                AI Prompt: &ldquo;{rev.aiPrompt}&rdquo;
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {rev.status === 'pending' && (
                              <>
                                <button
                                  type="button"
                                  disabled={busyId === rev.id}
                                  onClick={() => reviewRevision(rev.id, 'approve')}
                                  className="inline-flex items-center gap-1 rounded border border-accentTeal bg-accentTeal px-3 py-1.5 text-xs font-semibold text-paper hover:opacity-90"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  Approve &amp; Publish
                                </button>
                                <button
                                  type="button"
                                  disabled={busyId === rev.id}
                                  onClick={() => reviewRevision(rev.id, 'reject')}
                                  className="inline-flex items-center gap-1 rounded border border-accentRed bg-paper2 px-3 py-1.5 text-xs font-semibold text-accentRed hover:bg-accentRed/10"
                                >
                                  <X className="h-3.5 w-3.5" />
                                  Reject
                                </button>
                              </>
                            )}
                            {rev.status === 'published' && (
                              <button
                                type="button"
                                disabled={busyId === rev.id}
                                onClick={() => reviewRevision(rev.id, 'rollback')}
                                className="inline-flex items-center gap-1 rounded border border-accentRed bg-accentRed/10 px-3 py-1.5 text-xs font-semibold text-accentRed hover:bg-accentRed/20"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                                1-Click Rollback
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="mt-3 grid gap-3 lg:grid-cols-2">
                          <div>
                            <p className="text-[11px] font-semibold uppercase text-dim">Before</p>
                            <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap rounded border border-ink/15 bg-paper2 p-2.5 text-xs text-dim">
                              {JSON.stringify(rev.beforeJson, null, 2)}
                            </pre>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase text-accentTeal">
                              After
                            </p>
                            <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap rounded border border-accentTeal/30 bg-paper2 p-2.5 text-xs text-ink">
                              {JSON.stringify(rev.afterJson, null, 2)}
                            </pre>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
