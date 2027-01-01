'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  KeyRound,
  LogOut,
  ShieldCheck,
  Sparkles,
  Wand2,
  AlertCircle,
  Eye,
} from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { getTopicContent, getUnitStory } from '@/data/topicContent';
import { WORKED } from '@/data/worked';
import { getExpandedQuestionsForUnit } from '@/data/expandedQuizBank';
import { invalidateContentOverridesCache } from '@/lib/useContentOverrides';
import { KatexText } from '@/components/study/KatexRenderer';
import {
  getSessionToken,
  onAuthStateChange,
  signInWithGoogle,
  signOutUser,
} from '@/lib/supabaseClient';
import { AdminEntityType, AdminSubjectId } from '@/lib/validations/admin';

interface AdminMemberInfo {
  id: string;
  adminCode: string;
  role: 'PRIME' | 'TEACHER';
  subjectId: AdminSubjectId | null;
  displayName: string;
  email: string | null;
  autoPublish: boolean;
  active: boolean;
}

interface RevisionItem {
  id: string;
  subjectId: string;
  entityType: AdminEntityType;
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

async function authHeaders(): Promise<HeadersInit> {
  const token = await getSessionToken();
  return token
    ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
    : { 'Content-Type': 'application/json' };
}

export default function AdminPortalClient() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [member, setMember] = useState<AdminMemberInfo | null>(null);

  const [inviteCode, setInviteCode] = useState('');
  const [inviteError, setInviteError] = useState<string | null>(null);
  const [activating, setActivating] = useState(false);

  const [selectedSubjectId, setSelectedSubjectId] = useState<AdminSubjectId>('math');
  const [selectedUnitIdx, setSelectedUnitIdx] = useState(0);
  const [entityType, setEntityType] = useState<AdminEntityType>('topic');
  const [selectedItemIdx, setSelectedItemIdx] = useState(0);

  const [overridesMap, setOverridesMap] = useState<Record<string, Record<string, unknown>>>({});
  const [aiInstruction, setAiInstruction] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [summary, setSummary] = useState('');
  const [draftJsonText, setDraftJsonText] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [saveBusy, setSaveBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [revisions, setRevisions] = useState<RevisionItem[]>([]);

  const loadSessionAndData = useCallback(async () => {
    setLoading(true);
    try {
      const headers = await authHeaders();
      const [meRes, ovRes] = await Promise.all([
        fetch('/api/admin/me', { headers }),
        fetch('/api/content-overrides'),
      ]);
      const meData = await meRes.json();
      const ovData = ovRes.ok ? await ovRes.json() : null;
      if (ovData?.ok && ovData.overrides) {
        setOverridesMap(ovData.overrides);
      }

      setAuthenticated(Boolean(meData?.authenticated));
      setUserEmail(meData?.user?.email ?? null);
      const m: AdminMemberInfo | null = meData?.member ?? null;
      setMember(m);

      if (m) {
        if (m.role === 'TEACHER' && m.subjectId) {
          setSelectedSubjectId(m.subjectId);
        }
        const revRes = await fetch('/api/admin/revisions', { headers });
        const revData = await revRes.json();
        if (revData?.ok && Array.isArray(revData.revisions)) {
          setRevisions(revData.revisions);
        }
      }
    } catch {
      setStatusMsg({ kind: 'err', text: 'Failed to load admin session.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSessionAndData();
    const unsub = onAuthStateChange(() => {
      loadSessionAndData();
    });
    return () => unsub();
  }, [loadSessionAndData]);

  const activeSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === selectedSubjectId) ?? SUBJECTS[0],
    [selectedSubjectId]
  );

  const activeUnit = activeSubject.units[selectedUnitIdx] ?? activeSubject.units[0];

  const unitQuizzes = useMemo(
    () => getExpandedQuestionsForUnit(activeSubject.id, selectedUnitIdx),
    [activeSubject.id, selectedUnitIdx]
  );

  const entityKey = useMemo(() => {
    if (entityType === 'topic') return `${activeSubject.id}:${selectedUnitIdx}:${selectedItemIdx}`;
    if (entityType === 'quiz') return `${activeSubject.id}:${selectedUnitIdx}:${selectedItemIdx}`;
    return `${activeSubject.id}:${selectedUnitIdx}`;
  }, [activeSubject.id, entityType, selectedUnitIdx, selectedItemIdx]);

  const currentContent = useMemo<Record<string, unknown>>(() => {
    const ov = overridesMap[`${entityType}:${entityKey}`];
    if (ov) return ov;

    if (entityType === 'topic') {
      const tc = getTopicContent(activeSubject.id, selectedUnitIdx, selectedItemIdx);
      if (tc) {
        return {
          definition: tc.definition,
          explain: tc.explain,
          formula: tc.formula ?? '',
          steps: tc.steps ?? [],
          examAnswer: tc.examAnswer,
          slip: tc.slip,
        };
      }
    } else if (entityType === 'unit_story') {
      const st = getUnitStory(activeSubject.id, selectedUnitIdx);
      if (st) {
        return {
          whatItIs: st.whatItIs,
          whyItMatters: st.whyItMatters,
          howItWorks: st.howItWorks,
        };
      }
    } else if (entityType === 'worked') {
      const w = WORKED[`${activeSubject.id}:${selectedUnitIdx}`] ?? '';
      return { text: w };
    } else if (entityType === 'quiz') {
      const q = unitQuizzes[selectedItemIdx];
      if (q) {
        return {
          question: q.question,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation,
        };
      }
    }
    return {};
  }, [activeSubject.id, entityKey, entityType, overridesMap, selectedItemIdx, selectedUnitIdx, unitQuizzes]);

  useEffect(() => {
    setDraftJsonText(JSON.stringify(currentContent, null, 2));
    setSummary('');
    setStatusMsg(null);
  }, [currentContent, entityKey, entityType]);

  async function handleActivateInvite(e: React.FormEvent) {
    e.preventDefault();
    setInviteError(null);
    setActivating(true);
    try {
      const headers = await authHeaders();
      const res = await fetch('/api/admin/me', {
        method: 'POST',
        headers,
        body: JSON.stringify({ inviteCode }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setInviteError(data?.error || 'Could not activate invite code.');
      } else {
        setInviteCode('');
        await loadSessionAndData();
      }
    } catch {
      setInviteError('Network error while activating invite code.');
    } finally {
      setActivating(false);
    }
  }

  async function handleAiEdit() {
    if (!aiInstruction.trim()) return;
    setAiBusy(true);
    setStatusMsg(null);
    try {
      const headers = await authHeaders();
      const res = await fetch('/api/admin/ai-edit', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          subjectId: activeSubject.id,
          entityType,
          entityKey,
          instruction: aiInstruction,
          currentContent,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setStatusMsg({ kind: 'err', text: data?.error || 'AI edit failed.' });
      } else {
        setDraftJsonText(JSON.stringify(data.proposed, null, 2));
        setSummary(data.summary || aiInstruction.slice(0, 180));
        setStatusMsg({
          kind: 'ok',
          text: 'AI draft generated below. Review the diff before submitting.',
        });
      }
    } catch {
      setStatusMsg({ kind: 'err', text: 'Failed to reach AI editor endpoint.' });
    } finally {
      setAiBusy(false);
    }
  }

  async function handleSubmitRevision() {
    setSaveBusy(true);
    setStatusMsg(null);
    let parsedDraft: Record<string, unknown>;
    try {
      parsedDraft = JSON.parse(draftJsonText);
    } catch {
      setStatusMsg({ kind: 'err', text: 'Edited JSON is not valid JSON. Check syntax.' });
      setSaveBusy(false);
      return;
    }

    try {
      const headers = await authHeaders();
      const res = await fetch('/api/admin/revisions', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          subjectId: activeSubject.id,
          entityType,
          entityKey,
          aiPrompt: aiInstruction.trim() || undefined,
          summary: summary.trim() || 'Manual faculty edit',
          afterJson: parsedDraft,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setStatusMsg({ kind: 'err', text: data?.error || 'Could not submit revision.' });
      } else {
        if (data.published) {
          invalidateContentOverridesCache();
        }
        setStatusMsg({
          kind: 'ok',
          text: data.published
            ? 'Published live to students and logged in Prime Admin history.'
            : 'Submitted for Prime Admin review. Once approved, students will see it live.',
        });
        await loadSessionAndData();
      }
    } catch {
      setStatusMsg({ kind: 'err', text: 'Failed to save revision.' });
    } finally {
      setSaveBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/15 bg-paper2 px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-ink/25 bg-paper px-3 py-1.5 text-sm font-medium text-ink hover:bg-paper3"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Study
            </Link>
            <div>
              <h1 className="font-hand text-2xl font-bold leading-none text-ink">
                Subject Teacher AI Editor
              </h1>
              <p className="text-xs text-dim">
                Subject-scoped editing with AI diff preview &amp; Prime Admin audit trail
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {member?.role === 'PRIME' && (
              <Link
                href="/admin/prime"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-accentTeal bg-accentTeal/10 px-3 py-1.5 text-sm font-semibold text-accentTeal hover:bg-accentTeal/20"
              >
                <ShieldCheck className="h-4 w-4" />
                Prime Admin Console
              </Link>
            )}
            {authenticated && (
              <button
                type="button"
                onClick={() => signOutUser().then(() => loadSessionAndData())}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-ink/25 bg-paper px-3 py-1.5 text-sm font-medium text-ink hover:bg-paper3"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {loading ? (
          <div className="rounded border border-ink/20 bg-paper2 p-8 text-center text-dim">
            Checking admin session...
          </div>
        ) : !authenticated ? (
          <div className="mx-auto max-w-lg rounded border border-ink/25 bg-paper2 p-6">
            <h2 className="font-hand text-2xl font-bold text-ink">Faculty &amp; Admin Sign-In</h2>
            <p className="mt-2 text-sm leading-relaxed text-dim">
              Sign in with your Google account first, then enter your one-time Subject Teacher Admin
              invite code (e.g. for Math-I, Physics, BEEE, AI, CFET, Constitution, UHV, or PPS Lab).
            </p>
            <button
              type="button"
              onClick={() => signInWithGoogle('/admin')}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded border border-ink bg-ink px-4 py-2 text-sm font-semibold text-paper hover:opacity-90"
            >
              Continue with Google
            </button>
          </div>
        ) : !member ? (
          <div className="mx-auto max-w-lg rounded border border-ink/25 bg-paper2 p-6">
            <div className="flex items-center gap-2 text-accentTeal">
              <KeyRound className="h-5 w-5" />
              <h2 className="font-hand text-2xl font-bold text-ink">Activate Teacher Admin ID</h2>
            </div>
            <p className="mt-2 text-sm text-dim">
              Signed in as <strong className="text-ink">{userEmail || 'your account'}</strong>.
              Enter the one-time invite code provided by the Prime Admin to bind your subject.
            </p>
            <form onSubmit={handleActivateInvite} className="mt-4 space-y-3">
              <input
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                placeholder="e.g. MATH-A1B2C-3D4E5"
                className="w-full rounded border border-ink/30 bg-paper px-3 py-2 text-sm text-ink focus:border-accentTeal focus:outline-none"
                required
              />
              {inviteError && (
                <p className="text-sm font-medium text-accentRed">{inviteError}</p>
              )}
              <button
                type="submit"
                disabled={activating}
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-ink bg-ink px-4 py-2 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-50"
              >
                {activating ? 'Activating...' : 'Activate Subject Access'}
              </button>
            </form>
            <p className="mt-4 border-t border-ink/15 pt-3 text-xs text-dim">
              Owner note: set <code>PRIME_ADMIN_EMAIL</code> in Vercel environment variables to
              your Google email to unlock the Prime Admin Console automatically.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Role Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-ink/20 bg-paper2 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded border border-accentTeal bg-accentTeal/10 px-2.5 py-0.5 text-xs font-bold text-accentTeal">
                  {member.adminCode}
                </span>
                <span className="text-sm font-semibold text-ink">{member.displayName}</span>
                <span className="text-xs text-dim">
                  {member.role === 'PRIME'
                    ? 'Prime Admin · All 8 Subjects'
                    : `Subject Scope: ${activeSubject.name} (${activeSubject.code})`}
                </span>
              </div>
              <span className="text-xs text-dim">
                Mode:{' '}
                <strong className="text-ink">
                  {member.role === 'PRIME' || member.autoPublish
                    ? 'Direct Publish (Logged)'
                    : 'Draft -> Prime Admin Approval'}
                </strong>
              </span>
            </div>

            {/* Target Selector */}
            <div className="grid gap-3 rounded border border-ink/20 bg-paper2 p-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block text-xs font-semibold uppercase tracking-wide text-dim">
                Subject
                <select
                  value={selectedSubjectId}
                  disabled={member.role === 'TEACHER'}
                  onChange={(e) => {
                    setSelectedSubjectId(e.target.value as AdminSubjectId);
                    setSelectedUnitIdx(0);
                    setSelectedItemIdx(0);
                  }}
                  className="mt-1 w-full rounded border border-ink/25 bg-paper px-2.5 py-2 text-sm font-normal text-ink disabled:opacity-70"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.co} ({s.code})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wide text-dim">
                Unit
                <select
                  value={selectedUnitIdx}
                  onChange={(e) => {
                    setSelectedUnitIdx(Number(e.target.value));
                    setSelectedItemIdx(0);
                  }}
                  className="mt-1 w-full rounded border border-ink/25 bg-paper px-2.5 py-2 text-sm font-normal text-ink"
                >
                  {activeSubject.units.map((u, idx) => (
                    <option key={u.t} value={idx}>
                      U{idx + 1}: {u.t}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wide text-dim">
                Content Type
                <select
                  value={entityType}
                  onChange={(e) => {
                    setEntityType(e.target.value as AdminEntityType);
                    setSelectedItemIdx(0);
                  }}
                  className="mt-1 w-full rounded border border-ink/25 bg-paper px-2.5 py-2 text-sm font-normal text-ink"
                >
                  <option value="topic">Topic Note &amp; Exam Answer</option>
                  <option value="unit_story">Unit Story Overview</option>
                  <option value="worked">Worked Exam Problem</option>
                  <option value="quiz">Unit Quiz Question</option>
                </select>
              </label>

              {(entityType === 'topic' || entityType === 'quiz') && (
                <label className="block text-xs font-semibold uppercase tracking-wide text-dim">
                  {entityType === 'topic' ? 'Topic' : 'Quiz Question'}
                  <select
                    value={selectedItemIdx}
                    onChange={(e) => setSelectedItemIdx(Number(e.target.value))}
                    className="mt-1 w-full rounded border border-ink/25 bg-paper px-2.5 py-2 text-sm font-normal text-ink"
                  >
                    {entityType === 'topic'
                      ? activeUnit.topics.map((tp, idx) => (
                          <option key={tp} value={idx}>
                            {idx + 1}. {tp.replace(/^★\s*/, '')}
                          </option>
                        ))
                      : unitQuizzes.map((q, idx) => (
                          <option key={q.id} value={idx}>
                            Q{idx + 1}: {q.question.slice(0, 48)}...
                          </option>
                        ))}
                  </select>
                </label>
              )}
            </div>

            {/* AI Prompt Bar */}
            <div className="rounded border border-ink/20 bg-paper2 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Sparkles className="h-4 w-4 text-accentRed" />
                Ask AI to Edit This Section ({entityKey})
              </div>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={aiInstruction}
                  onChange={(e) => setAiInstruction(e.target.value)}
                  placeholder="e.g. Simplify the definition for beginners and add a 2-mark exam tip"
                  className="flex-1 rounded border border-ink/25 bg-paper px-3 py-2 text-sm text-ink focus:border-accentTeal focus:outline-none"
                />
                <button
                  type="button"
                  disabled={aiBusy || !aiInstruction.trim()}
                  onClick={handleAiEdit}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded border border-accentRed bg-accentRed px-4 py-2 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-50"
                >
                  <Wand2 className="h-4 w-4" />
                  {aiBusy ? 'Generating...' : 'Generate AI Edit'}
                </button>
              </div>
            </div>

            {/* Before vs After Editor */}
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded border border-ink/20 bg-paper2 p-4">
                <h3 className="font-hand text-xl font-bold text-ink">Current Published Content</h3>
                <pre className="mt-2 max-h-96 overflow-auto whitespace-pre-wrap rounded border border-ink/15 bg-paper p-3 text-xs leading-relaxed text-dim">
                  {JSON.stringify(currentContent, null, 2)}
                </pre>
              </div>

              <div className="rounded border border-ink/20 bg-paper2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-hand text-xl font-bold text-ink">
                    {previewMode ? 'Rendered KaTeX Preview' : 'Proposed Edit (Editable JSON)'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setPreviewMode((p) => !p)}
                    className="inline-flex items-center gap-1 rounded border border-ink/25 bg-paper px-2.5 py-1 text-xs font-semibold text-ink hover:bg-paper3"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {previewMode ? 'Edit JSON' : 'Preview KaTeX'}
                  </button>
                </div>

                {previewMode ? (
                  <div className="mt-2 max-h-96 overflow-auto rounded border border-ink/25 bg-paper p-3 text-sm space-y-2">
                    {(() => {
                      try {
                        const obj = JSON.parse(draftJsonText) as Record<string, unknown>;
                        return Object.entries(obj).map(([k, v]) => (
                          <div key={k} className="border-b border-dashed border-ink/15 pb-2 last:border-b-0">
                            <span className="font-mono text-[11px] font-bold uppercase text-accentTeal block mb-0.5">
                              {k}
                            </span>
                            {Array.isArray(v) ? (
                              <ul className="list-disc pl-4 space-y-1 text-xs text-ink">
                                {v.map((item, idx) => (
                                  <li key={idx}>
                                    <KatexText htmlOrText={String(item)} />
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <div className="text-xs text-ink leading-relaxed">
                                <KatexText htmlOrText={String(v)} />
                              </div>
                            )}
                          </div>
                        ));
                      } catch {
                        return (
                          <p className="text-xs text-accentRed font-mono">
                            Fix JSON syntax before previewing.
                          </p>
                        );
                      }
                    })()}
                  </div>
                ) : (
                  <textarea
                    value={draftJsonText}
                    onChange={(e) => setDraftJsonText(e.target.value)}
                    rows={14}
                    className="mt-2 w-full rounded border border-ink/25 bg-paper p-3 font-mono text-xs leading-relaxed text-ink focus:border-accentTeal focus:outline-none"
                  />
                )}
                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Short summary of change (required)"
                    className="flex-1 rounded border border-ink/25 bg-paper px-3 py-2 text-sm text-ink"
                  />
                  <button
                    type="button"
                    disabled={saveBusy}
                    onClick={handleSubmitRevision}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded border border-ink bg-ink px-4 py-2 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {saveBusy
                      ? 'Saving...'
                      : member.role === 'PRIME' || member.autoPublish
                        ? 'Publish Live'
                        : 'Submit for Prime Review'}
                  </button>
                </div>
              </div>
            </div>

            {statusMsg && (
              <div
                className={`flex items-center gap-2 rounded border px-4 py-3 text-sm ${
                  statusMsg.kind === 'ok'
                    ? 'border-accentTeal bg-accentTeal/10 text-ink'
                    : 'border-accentRed bg-accentRed/10 text-accentRed'
                }`}
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{statusMsg.text}</span>
              </div>
            )}

            {/* Recent Revisions for this Subject */}
            <section className="rounded border border-ink/20 bg-paper2 p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-dim" />
                <h3 className="font-hand text-xl font-bold text-ink">
                  Recent Revisions ({revisions.length})
                </h3>
              </div>
              {revisions.length === 0 ? (
                <p className="mt-2 text-sm text-dim">No edits submitted yet for this subject.</p>
              ) : (
                <div className="mt-3 space-y-2">
                  {revisions.slice(0, 15).map((rev) => (
                    <div
                      key={rev.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded border border-ink/15 bg-paper px-3 py-2 text-sm"
                    >
                      <div>
                        <span className="font-semibold text-ink">{rev.summary}</span>
                        <span className="ml-2 text-xs text-dim">
                          {rev.entityType} · {rev.entityKey} · by {rev.authorCode}
                        </span>
                        {rev.reviewNote && (
                          <p className="text-xs text-dim">Review note: {rev.reviewNote}</p>
                        )}
                      </div>
                      <span className="rounded border border-ink/20 px-2 py-0.5 text-xs font-semibold uppercase text-ink">
                        {rev.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
