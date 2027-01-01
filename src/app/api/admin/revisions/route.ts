import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { canEditSubject, getAdminContext } from '@/lib/adminAuth';
import { getBaselineEntity } from '@/lib/contentOverrides';
import {
  createRevisionSchema,
  subjectIdSchema,
  validateEntityPayload,
} from '@/lib/validations/admin';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (!member) {
    return NextResponse.json({ ok: false, error: 'Admin role required.' }, { status: 403 });
  }

  const url = new URL(req.url);
  const requestedSubject = url.searchParams.get('subjectId');
  const statusFilter = url.searchParams.get('status');

  let whereSubject: string | undefined;
  if (member.role === 'TEACHER') {
    whereSubject = member.subjectId || '__none__';
  } else if (requestedSubject) {
    const validSub = subjectIdSchema.safeParse(requestedSubject);
    if (validSub.success) {
      whereSubject = validSub.data;
    }
  }

  const validStatuses = ['pending', 'published', 'rejected', 'reverted'];
  const whereStatus =
    statusFilter && validStatuses.includes(statusFilter) ? statusFilter : undefined;

  try {
    const revisions = await prisma.contentRevision.findMany({
      where: {
        ...(whereSubject ? { subjectId: whereSubject } : {}),
        ...(whereStatus ? { status: whereStatus } : {}),
      },
      orderBy: { createdAt: 'desc' },
      take: 80,
    });

    return NextResponse.json({
      ok: true,
      revisions: revisions.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
        reviewedAt: r.reviewedAt ? r.reviewedAt.toISOString() : null,
      })),
    });
  } catch (err) {
    console.error('Revisions GET error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load revisions.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (!member) {
    return NextResponse.json({ ok: false, error: 'Admin role required.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = createRevisionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid revision payload.', details: parsed.error.issues[0]?.message },
      { status: 400 }
    );
  }

  const { subjectId, entityType, entityKey, aiPrompt, summary, afterJson } = parsed.data;

  if (!canEditSubject(member, subjectId)) {
    return NextResponse.json(
      { ok: false, error: 'You only have permission to edit content within your assigned subject.' },
      { status: 403 }
    );
  }

  const baseline = getBaselineEntity(subjectId, entityType, entityKey);
  if (!baseline) {
    return NextResponse.json(
      { ok: false, error: 'Target syllabus item does not exist for this subject.' },
      { status: 404 }
    );
  }

  const validatedAfter = validateEntityPayload(entityType, afterJson);
  if (!validatedAfter.success) {
    return NextResponse.json(
      {
        ok: false,
        error: `Edited content failed validation: ${validatedAfter.error.issues[0]?.message || 'invalid fields'}`,
      },
      { status: 400 }
    );
  }

  const shouldAutoPublish = member.role === 'PRIME' || member.autoPublish;

  try {
    const result = await prisma.$transaction(async (tx) => {
      const existingOverride = await tx.contentOverride.findUnique({
        where: {
          entityType_entityKey: { entityType, entityKey },
        },
      });

      const beforeJson = (existingOverride?.payload ?? baseline.data) as Prisma.InputJsonValue;
      const cleanAfter = validatedAfter.data as Prisma.InputJsonValue;

      const revision = await tx.contentRevision.create({
        data: {
          subjectId,
          entityType,
          entityKey,
          aiPrompt: aiPrompt || null,
          summary,
          beforeJson,
          afterJson: cleanAfter,
          status: shouldAutoPublish ? 'published' : 'pending',
          authorId: member.id,
          authorCode: member.adminCode,
          authorEmail: member.email ?? authUser.email ?? null,
          ...(shouldAutoPublish
            ? {
                reviewedById: member.id,
                reviewedAt: new Date(),
                reviewNote: member.role === 'PRIME' ? 'Published by Prime Admin' : 'Auto-published by trusted teacher setting',
              }
            : {}),
        },
      });

      if (shouldAutoPublish) {
        await tx.contentOverride.upsert({
          where: {
            entityType_entityKey: { entityType, entityKey },
          },
          update: {
            payload: cleanAfter,
            revisionId: revision.id,
            updatedById: member.id,
          },
          create: {
            subjectId,
            entityType,
            entityKey,
            payload: cleanAfter,
            revisionId: revision.id,
            updatedById: member.id,
          },
        });
      }

      return revision;
    });

    return NextResponse.json({
      ok: true,
      published: shouldAutoPublish,
      revision: {
        ...result,
        createdAt: result.createdAt.toISOString(),
        reviewedAt: result.reviewedAt ? result.reviewedAt.toISOString() : null,
      },
    });
  } catch (err) {
    console.error('Revisions POST error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to save revision.' }, { status: 500 });
  }
}
