import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import {
  ensureDefaultAdminRoster,
  generateInviteCode,
  getAdminContext,
} from '@/lib/adminAuth';
import { primeMemberActionSchema } from '@/lib/validations/admin';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (!member || member.role !== 'PRIME') {
    return NextResponse.json({ ok: false, error: 'Prime Admin access required.' }, { status: 403 });
  }

  try {
    const members = await ensureDefaultAdminRoster();
    const pendingCounts = await prisma.contentRevision.groupBy({
      by: ['subjectId', 'status'],
      _count: { _all: true },
    });

    return NextResponse.json({
      ok: true,
      members: members.map((m) => ({
        id: m.id,
        adminCode: m.adminCode,
        role: m.role,
        subjectId: m.subjectId,
        displayName: m.displayName,
        email: m.email,
        hasBoundUser: Boolean(m.userId),
        inviteToken: m.inviteToken,
        autoPublish: m.autoPublish,
        active: m.active,
        updatedAt: m.updatedAt.toISOString(),
      })),
      stats: pendingCounts.map((c) => ({
        subjectId: c.subjectId,
        status: c.status,
        count: c._count._all,
      })),
    });
  } catch (err) {
    console.error('Prime members GET error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load admin roster.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (!member || member.role !== 'PRIME') {
    return NextResponse.json({ ok: false, error: 'Prime Admin access required.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = primeMemberActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid member management request.' },
      { status: 400 }
    );
  }

  try {
    if (parsed.data.action === 'seed_defaults') {
      const members = await ensureDefaultAdminRoster();
      return NextResponse.json({ ok: true, count: members.length });
    }

    if (parsed.data.action === 'regenerate_invite') {
      const existing = await prisma.adminMember.findUnique({
        where: { adminCode: parsed.data.adminCode },
      });
      if (!existing || existing.role === 'PRIME') {
        return NextResponse.json({ ok: false, error: 'Teacher admin slot not found.' }, { status: 404 });
      }
      const prefix = (existing.subjectId || 'TCH').toUpperCase();
      const updated = await prisma.adminMember.update({
        where: { id: existing.id },
        data: {
          inviteToken: generateInviteCode(prefix),
          userId: null, // Require re-activation with new invite
        },
      });
      return NextResponse.json({ ok: true, inviteToken: updated.inviteToken });
    }

    if (parsed.data.action === 'update_member') {
      const existing = await prisma.adminMember.findUnique({
        where: { adminCode: parsed.data.adminCode },
      });
      if (!existing || existing.role === 'PRIME') {
        return NextResponse.json({ ok: false, error: 'Teacher admin slot not found.' }, { status: 404 });
      }

      const updated = await prisma.adminMember.update({
        where: { id: existing.id },
        data: {
          ...(parsed.data.displayName !== undefined ? { displayName: parsed.data.displayName } : {}),
          ...(parsed.data.email !== undefined
            ? { email: parsed.data.email ? parsed.data.email.toLowerCase() : null }
            : {}),
          ...(parsed.data.autoPublish !== undefined ? { autoPublish: parsed.data.autoPublish } : {}),
          ...(parsed.data.active !== undefined ? { active: parsed.data.active } : {}),
          ...(parsed.data.unlinkUser ? { userId: null } : {}),
        },
      });

      return NextResponse.json({
        ok: true,
        member: {
          id: updated.id,
          adminCode: updated.adminCode,
          displayName: updated.displayName,
          email: updated.email,
          autoPublish: updated.autoPublish,
          active: updated.active,
        },
      });
    }

    return NextResponse.json({ ok: false, error: 'Unsupported action.' }, { status: 400 });
  } catch (err) {
    console.error('Prime members POST error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to update admin member.' }, { status: 500 });
  }
}
