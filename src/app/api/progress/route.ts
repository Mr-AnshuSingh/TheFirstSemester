import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthConfigured, getAuthenticatedUser } from '@/lib/auth';
import { checkRateLimitDistributed, getClientIp } from '@/lib/rateLimit';
import { MAX_BODY_SIZE_BYTES, progressSyncSchema } from '@/lib/validations/progress';

export async function GET(req: NextRequest) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Server sync disabled: Authentication is not configured. Running in offline/local-first mode.',
        code: 'AUTH_NOT_CONFIGURED',
      },
      { status: 501 }
    );
  }

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Unauthorized: Valid authentication token required.',
        code: 'UNAUTHORIZED',
      },
      { status: 401 }
    );
  }

  const clientIp = getClientIp(req);
  const rl = await checkRateLimitDistributed(`${user.userId}:${clientIp}`, {
    windowMs: 60000,
    maxRequests: 60,
    keyPrefix: 'progress-get',
  });
  if (!rl.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit exceeded. Please retry in ${rl.resetSeconds}s.`,
        code: 'RATE_LIMIT_EXCEEDED',
      },
      { status: 429, headers: { 'Retry-After': String(rl.resetSeconds) } }
    );
  }

  try {
    const [progress, customNotes, flashcards, sessions] = await Promise.all([
      prisma.userProgress.findMany({ where: { userId: user.userId } }),
      prisma.customNotes.findMany({ where: { userId: user.userId } }),
      prisma.flashcardReview.findMany({ where: { userId: user.userId } }),
      prisma.studySession.findMany({
        where: { userId: user.userId },
        orderBy: { startedAt: 'desc' },
        take: 50,
      }),
    ]);

    return NextResponse.json({
      ok: true,
      userId: user.userId,
      progress,
      customNotes,
      flashcards,
      sessions,
    });
  } catch (err) {
    console.error('Failed to query user progress from database:', err);
    return NextResponse.json(
      {
        ok: false,
        error: 'Database error occurred while fetching study progress.',
        code: 'INTERNAL_SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Server sync disabled: Authentication is not configured. Running in offline/local-first mode.',
        code: 'AUTH_NOT_CONFIGURED',
      },
      { status: 501 }
    );
  }

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Unauthorized: Valid authentication token required.',
        code: 'UNAUTHORIZED',
      },
      { status: 401 }
    );
  }

  const clientIp = getClientIp(req);
  const rl = await checkRateLimitDistributed(`${user.userId}:${clientIp}`, {
    windowMs: 60000,
    maxRequests: 30,
    keyPrefix: 'progress-post',
  });
  if (!rl.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit exceeded. Please retry in ${rl.resetSeconds}s.`,
        code: 'RATE_LIMIT_EXCEEDED',
      },
      { status: 429, headers: { 'Retry-After': String(rl.resetSeconds) } }
    );
  }

  const contentLength = req.headers.get('content-length');
  if (contentLength && parseInt(contentLength, 10) > MAX_BODY_SIZE_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        error: `Payload Too Large: Request body exceeds maximum allowed size (${MAX_BODY_SIZE_BYTES} bytes).`,
        code: 'PAYLOAD_TOO_LARGE',
      },
      { status: 413 }
    );
  }

  let rawText = '';
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Failed to read request body stream.',
        code: 'BAD_REQUEST',
      },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_SIZE_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        error: `Payload Too Large: Request body exceeds maximum allowed size (${MAX_BODY_SIZE_BYTES} bytes).`,
        code: 'PAYLOAD_TOO_LARGE',
      },
      { status: 413 }
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Malformed JSON payload: request body must be valid JSON.',
        code: 'BAD_REQUEST',
      },
      { status: 400 }
    );
  }

  const parsed = progressSyncSchema.safeParse(jsonBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Request body failed validation schema.',
        code: 'BAD_REQUEST',
      },
      { status: 400 }
    );
  }

  const { done, customNotes, lab, exam } = parsed.data;

  try {
    let upsertedTopics = 0;
    let deletedTopics = 0;
    let syncedNotes = 0;

    await prisma.$transaction(async (tx) => {
      const keysToDelete: string[] = [];
      const upsertOps: Promise<unknown>[] = [];

      for (const [topicKey, val] of Object.entries(done)) {
        const isCompleted = val === true || val === 1;
        if (!isCompleted) {
          keysToDelete.push(topicKey);
        } else {
          const parts = topicKey.split(':');
          const subjectId = parts[0];
          const unitIndex = Number(parts[1]);
          const topicIndex = Number(parts[2]);

          upsertOps.push(
            tx.userProgress.upsert({
              where: { userId_topicKey: { userId: user.userId, topicKey } },
              update: { completed: true, labGroup: lab, examDate: exam },
              create: {
                userId: user.userId,
                topicKey,
                subjectId,
                unitIndex,
                topicIndex,
                completed: true,
                labGroup: lab,
                examDate: exam,
              },
            })
          );
          upsertedTopics++;
        }
      }

      if (keysToDelete.length > 0) {
        const delRes = await tx.userProgress.deleteMany({
          where: { userId: user.userId, topicKey: { in: keysToDelete } },
        });
        deletedTopics = delRes.count;
      }

      const emptyNoteKeys: string[] = [];
      for (const [unitKey, content] of Object.entries(customNotes)) {
        if (!content || content.trim() === '') {
          emptyNoteKeys.push(unitKey);
        } else {
          const parts = unitKey.split(':');
          const subjectId = parts[0];
          const unitIndex = Number(parts[1]);
          upsertOps.push(
            tx.customNotes.upsert({
              where: { userId_unitKey: { userId: user.userId, unitKey } },
              update: { content },
              create: {
                userId: user.userId,
                unitKey,
                subjectId,
                unitIndex,
                content,
              },
            })
          );
          syncedNotes++;
        }
      }

      if (emptyNoteKeys.length > 0) {
        await tx.customNotes.deleteMany({
          where: { userId: user.userId, unitKey: { in: emptyNoteKeys } },
        });
      }

      if (upsertOps.length > 0) {
        await Promise.all(upsertOps);
      }
    });

    return NextResponse.json({
      ok: true,
      userId: user.userId,
      syncedTopics: upsertedTopics,
      deletedTopics,
      syncedNotes,
    });
  } catch (err) {
    console.error('Database transaction error during progress sync:', err);
    return NextResponse.json(
      {
        ok: false,
        error: 'Database transaction error occurred while syncing study state.',
        code: 'INTERNAL_SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}
