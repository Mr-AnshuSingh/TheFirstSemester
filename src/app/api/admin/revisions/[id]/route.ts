import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getAdminContext } from '@/lib/adminAuth';
import { getBaselineEntity } from '@/lib/contentOverrides';
import { AdminEntityType, reviewRevisionSchema } from '@/lib/validations/admin';

export const runtime = 'nodejs';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (!member || member.role !== 'PRIME') {
    return NextResponse.json({ ok: false, error: 'Prime Admin access required.' }, { status: 403 });
  }

  const { id } = await context.params;
  if (!id || id.length > 64) {
    return NextResponse.json({ ok: false, error: 'Invalid revision ID.' }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = reviewRevisionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid review action.' }, { status: 400 });
  }

  const { action, reviewNote } = parsed.data;

  try {
    const revision = await prisma.contentRevision.findUnique({ where: { id } });
    if (!revision) {
      return NextResponse.json({ ok: false, error: 'Revision not found.' }, { status: 404 });
    }

    const updated = await prisma.$transaction(async (tx) => {
      if (action === 'approve') {
        await tx.contentOverride.upsert({
          where: {
            entityType_entityKey: {
              entityType: revision.entityType,
              entityKey: revision.entityKey,
            },
          },
          update: {
            payload: revision.afterJson as Prisma.InputJsonValue,
            revisionId: revision.id,
            updatedById: member.id,
          },
          create: {
            subjectId: revision.subjectId,
            entityType: revision.entityType,
            entityKey: revision.entityKey,
            payload: revision.afterJson as Prisma.InputJsonValue,
            revisionId: revision.id,
            updatedById: member.id,
          },
        });

        return tx.contentRevision.update({
          where: { id: revision.id },
          data: {
            status: 'published',
            reviewedById: member.id,
            reviewNote: reviewNote || 'Approved by Prime Admin',
            reviewedAt: new Date(),
          },
        });
      }

      if (action === 'reject') {
        return tx.contentRevision.update({
          where: { id: revision.id },
          data: {
            status: 'rejected',
            reviewedById: member.id,
            reviewNote: reviewNote || 'Rejected by Prime Admin',
            reviewedAt: new Date(),
          },
        });
      }

      // action === 'rollback'
      const baseline = getBaselineEntity(
        revision.subjectId,
        revision.entityType as AdminEntityType,
        revision.entityKey
      );
      const beforeStr = JSON.stringify(revision.beforeJson);
      const baseStr = baseline ? JSON.stringify(baseline.data) : null;

      if (baseStr && beforeStr === baseStr) {
        await tx.contentOverride.deleteMany({
          where: {
            entityType: revision.entityType,
            entityKey: revision.entityKey,
          },
        });
      } else {
        await tx.contentOverride.upsert({
          where: {
            entityType_entityKey: {
              entityType: revision.entityType,
              entityKey: revision.entityKey,
            },
          },
          update: {
            payload: revision.beforeJson as Prisma.InputJsonValue,
            revisionId: null,
            updatedById: member.id,
          },
          create: {
            subjectId: revision.subjectId,
            entityType: revision.entityType,
            entityKey: revision.entityKey,
            payload: revision.beforeJson as Prisma.InputJsonValue,
            revisionId: null,
            updatedById: member.id,
          },
        });
      }

      return tx.contentRevision.update({
        where: { id: revision.id },
        data: {
          status: 'reverted',
          reviewedById: member.id,
          reviewNote: reviewNote || 'Rolled back by Prime Admin',
          reviewedAt: new Date(),
        },
      });
    });

    return NextResponse.json({
      ok: true,
      revision: {
        ...updated,
        createdAt: updated.createdAt.toISOString(),
        reviewedAt: updated.reviewedAt ? updated.reviewedAt.toISOString() : null,
      },
    });
  } catch (err) {
    console.error('Revision review PATCH error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to update revision.' }, { status: 500 });
  }
}
