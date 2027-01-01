import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminContext } from '@/lib/adminAuth';
import { isAuthConfigured } from '@/lib/auth';
import { SUBJECTS } from '@/data/subjects';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface SupabaseAdminUser {
  id: string;
  email?: string;
  created_at?: string;
  last_sign_in_at?: string | null;
  app_metadata?: {
    provider?: string;
    providers?: string[];
  };
  user_metadata?: {
    full_name?: string;
    name?: string;
  };
}

async function fetchSupabaseAuthUsers(): Promise<{
  users: SupabaseAdminUser[];
  serviceRoleActive: boolean;
}> {
  const supabaseUrl = (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '');
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

  if (!supabaseUrl || !serviceKey) {
    return { users: [], serviceRoleActive: false };
  }

  try {
    const allUsers: SupabaseAdminUser[] = [];
    // Fetch up to 2 pages (400 users) safely without long loops
    for (let page = 1; page <= 2; page++) {
      const res = await fetch(
        `${supabaseUrl}/auth/v1/admin/users?page=${page}&per_page=200`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${serviceKey}`,
            apikey: serviceKey,
          },
          cache: 'no-store',
        }
      );

      if (!res.ok) {
        return { users: allUsers, serviceRoleActive: page > 1 };
      }

      const data = (await res.json()) as { users?: SupabaseAdminUser[] };
      const batch = Array.isArray(data?.users) ? data.users : [];
      allUsers.push(...batch);
      if (batch.length < 200) break;
    }

    return { users: allUsers, serviceRoleActive: true };
  } catch {
    return { users: [], serviceRoleActive: false };
  }
}

export async function GET(req: NextRequest) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (!member || member.role !== 'PRIME') {
    return NextResponse.json({ ok: false, error: 'Prime Admin access required.' }, { status: 403 });
  }

  try {
    const [
      authFetch,
      progressRows,
      notesGrouped,
      flashcardsGrouped,
      sessionRows,
      overrideRows,
    ] = await Promise.all([
      fetchSupabaseAuthUsers(),
      prisma.userProgress.findMany({
        select: {
          userId: true,
          subjectId: true,
          completed: true,
          labGroup: true,
          examDate: true,
          updatedAt: true,
        },
      }),
      prisma.customNotes.groupBy({
        by: ['userId', 'subjectId'],
        _count: { _all: true },
        _max: { updatedAt: true },
      }),
      prisma.flashcardReview.groupBy({
        by: ['userId', 'subjectId'],
        _count: { _all: true },
        _max: { updatedAt: true },
      }),
      prisma.studySession.findMany({
        select: {
          userId: true,
          subjectId: true,
          durationSeconds: true,
          mode: true,
          startedAt: true,
        },
        orderBy: { startedAt: 'desc' },
        take: 1000,
      }),
      prisma.contentOverride.findMany({
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          subjectId: true,
          entityType: true,
          entityKey: true,
          revisionId: true,
          updatedAt: true,
        },
      }),
    ]);

    const authUserMap = new Map<string, SupabaseAdminUser>();
    for (const u of authFetch.users) {
      authUserMap.set(u.id, u);
    }

    type StudentAgg = {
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
    };

    const studentMap = new Map<string, StudentAgg>();
    const ensureStudent = (userId: string): StudentAgg => {
      const existing = studentMap.get(userId);
      if (existing) return existing;
      const au = authUserMap.get(userId);
      const created: StudentAgg = {
        userId,
        email: au?.email ?? null,
        name: au?.user_metadata?.full_name || au?.user_metadata?.name || null,
        provider: au?.app_metadata?.provider || 'email',
        createdAt: au?.created_at ?? null,
        lastSignInAt: au?.last_sign_in_at ?? null,
        completedTopics: 0,
        notesCount: 0,
        flashcardsCount: 0,
        sessionsCount: 0,
        studySeconds: 0,
        labGroup: 'G1',
        examDate: null,
        lastActivityAt: au?.last_sign_in_at ?? null,
        subjectCounts: {},
        modesUsed: {},
      };
      studentMap.set(userId, created);
      return created;
    };

    const bumpActivity = (st: StudentAgg, iso: string | null | undefined) => {
      if (!iso) return;
      if (!st.lastActivityAt || iso > st.lastActivityAt) {
        st.lastActivityAt = iso;
      }
    };

    // Include every registered Supabase user even if they haven't synced yet
    for (const au of authFetch.users) {
      ensureStudent(au.id);
    }

    const subjectTotalsMap = new Map<
      string,
      {
        completedTopics: number;
        activeUsers: Set<string>;
        notesCount: number;
        studySeconds: number;
      }
    >();
    for (const s of SUBJECTS) {
      subjectTotalsMap.set(s.id, {
        completedTopics: 0,
        activeUsers: new Set<string>(),
        notesCount: 0,
        studySeconds: 0,
      });
    }

    for (const row of progressRows) {
      const st = ensureStudent(row.userId);
      if (row.labGroup) st.labGroup = row.labGroup;
      if (row.examDate) st.examDate = row.examDate;
      const iso = row.updatedAt.toISOString();
      bumpActivity(st, iso);

      if (row.completed) {
        st.completedTopics += 1;
        st.subjectCounts[row.subjectId] = (st.subjectCounts[row.subjectId] || 0) + 1;
        const subAgg = subjectTotalsMap.get(row.subjectId);
        if (subAgg) {
          subAgg.completedTopics += 1;
          subAgg.activeUsers.add(row.userId);
        }
      }
    }

    for (const row of notesGrouped) {
      const st = ensureStudent(row.userId);
      st.notesCount += row._count._all;
      if (row._max.updatedAt) {
        bumpActivity(st, row._max.updatedAt.toISOString());
      }
      const subAgg = subjectTotalsMap.get(row.subjectId);
      if (subAgg) {
        subAgg.notesCount += row._count._all;
        subAgg.activeUsers.add(row.userId);
      }
    }

    for (const row of flashcardsGrouped) {
      const st = ensureStudent(row.userId);
      st.flashcardsCount += row._count._all;
      if (row._max.updatedAt) {
        bumpActivity(st, row._max.updatedAt.toISOString());
      }
      const subAgg = subjectTotalsMap.get(row.subjectId);
      if (subAgg) {
        subAgg.activeUsers.add(row.userId);
      }
    }

    for (const row of sessionRows) {
      const st = ensureStudent(row.userId);
      st.sessionsCount += 1;
      st.studySeconds += Math.max(0, row.durationSeconds || 0);
      st.modesUsed[row.mode] = (st.modesUsed[row.mode] || 0) + 1;
      bumpActivity(st, row.startedAt.toISOString());
      const subAgg = subjectTotalsMap.get(row.subjectId);
      if (subAgg) {
        subAgg.studySeconds += Math.max(0, row.durationSeconds || 0);
        subAgg.activeUsers.add(row.userId);
      }
    }

    const totalTopicsCatalog = SUBJECTS.reduce(
      (sum, s) => sum + s.units.reduce((uSum, u) => uSum + u.topics.length, 0),
      0
    );

    const students = Array.from(studentMap.values()).sort((a, b) => {
      if (b.completedTopics !== a.completedTopics) {
        return b.completedTopics - a.completedTopics;
      }
      const aTime = a.lastActivityAt || '';
      const bTime = b.lastActivityAt || '';
      return bTime.localeCompare(aTime);
    });

    const subjectAnalytics = SUBJECTS.map((s) => {
      const agg = subjectTotalsMap.get(s.id);
      const totalSubjectTopics = s.units.reduce((sum, u) => sum + u.topics.length, 0);
      return {
        subjectId: s.id,
        shortName: s.co,
        name: s.name,
        code: s.code,
        totalTopics: totalSubjectTopics,
        activeStudents: agg ? agg.activeUsers.size : 0,
        completedTopics: agg ? agg.completedTopics : 0,
        notesCount: agg ? agg.notesCount : 0,
        studyMinutes: agg ? Math.round(agg.studySeconds / 60) : 0,
      };
    });

    const totals = {
      registeredStudents: students.length,
      activeSyncedStudents: students.filter(
        (s) =>
          s.completedTopics > 0 ||
          s.notesCount > 0 ||
          s.flashcardsCount > 0 ||
          s.sessionsCount > 0
      ).length,
      totalTopicsCleared: students.reduce((sum, s) => sum + s.completedTopics, 0),
      totalNotesSaved: students.reduce((sum, s) => sum + s.notesCount, 0),
      totalFlashcardsReviewed: students.reduce((sum, s) => sum + s.flashcardsCount, 0),
      totalStudyMinutes: Math.round(
        students.reduce((sum, s) => sum + s.studySeconds, 0) / 60
      ),
      totalCatalogTopics: totalTopicsCatalog,
      activeOverrides: overrideRows.length,
    };

    const systemHealth = {
      authConfigured: isAuthConfigured(),
      serviceRoleActive: authFetch.serviceRoleActive,
      databaseConnected: true,
      geminiConfigured: Boolean(
        (
          process.env.GEMINI_API_KEY ||
          process.env.GOOGLE_API_KEY ||
          process.env.GOOGLE_AI_API_KEY ||
          ''
        ).trim()
      ),
      upstashConfigured: Boolean(
        process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
      ),
      primeEmailConfigured: Boolean((process.env.PRIME_ADMIN_EMAIL || '').trim()),
    };

    return NextResponse.json({
      ok: true,
      totals,
      students,
      subjectAnalytics,
      overrides: overrideRows.map((o) => ({
        ...o,
        updatedAt: o.updatedAt.toISOString(),
      })),
      systemHealth,
    });
  } catch (err) {
    console.error('Prime analytics GET error:', err);
    return NextResponse.json(
      { ok: false, error: 'Failed to load student progress and system analytics.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (!member || member.role !== 'PRIME') {
    return NextResponse.json({ ok: false, error: 'Prime Admin access required.' }, { status: 403 });
  }

  const url = new URL(req.url);
  const overrideId = url.searchParams.get('overrideId')?.trim();
  if (!overrideId || overrideId.length > 64) {
    return NextResponse.json({ ok: false, error: 'Valid overrideId is required.' }, { status: 400 });
  }

  try {
    const existing = await prisma.contentOverride.findUnique({ where: { id: overrideId } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: 'Override not found.' }, { status: 404 });
    }

    await prisma.$transaction(async (tx) => {
      await tx.contentOverride.delete({ where: { id: overrideId } });
      if (existing.revisionId) {
        await tx.contentRevision.updateMany({
          where: { id: existing.revisionId, status: 'published' },
          data: {
            status: 'reverted',
            reviewedById: member.id,
            reviewNote: 'Reset to syllabus baseline by Prime Admin',
            reviewedAt: new Date(),
          },
        });
      }
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Override reset DELETE error:', err);
    return NextResponse.json(
      { ok: false, error: 'Failed to reset content override.' },
      { status: 500 }
    );
  }
}
