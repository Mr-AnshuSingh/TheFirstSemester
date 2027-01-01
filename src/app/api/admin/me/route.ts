import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminContext } from '@/lib/adminAuth';
import { getAuthenticatedUser } from '@/lib/auth';
import { checkRateLimitDistributed, getClientIp } from '@/lib/rateLimit';
import { activateInviteSchema } from '@/lib/validations/admin';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json(
      { ok: true, authenticated: false, member: null },
      { status: 200 }
    );
  }

  return NextResponse.json({
    ok: true,
    authenticated: true,
    user: {
      userId: authUser.userId,
      email: authUser.email ?? null,
    },
    member: member
      ? {
          id: member.id,
          adminCode: member.adminCode,
          role: member.role,
          subjectId: member.subjectId,
          displayName: member.displayName,
          email: member.email,
          autoPublish: member.autoPublish,
          active: member.active,
        }
      : null,
  });
}

/**
 * Allows a signed-in user to activate a Teacher Admin slot using a one-time invite code.
 */
export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = await checkRateLimitDistributed(ip, {
    windowMs: 60000,
    maxRequests: 10,
    keyPrefix: 'admin-invite',
  });

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: `Too many attempts. Wait ${limit.resetSeconds}s.` },
      { status: 429 }
    );
  }

  const authUser = await getAuthenticatedUser(req);
  if (!authUser) {
    return NextResponse.json(
      { ok: false, error: 'Sign in with Google or email first before activating an admin ID.' },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = activateInviteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid invite code format.' }, { status: 400 });
  }

  const normalizedCode = parsed.data.inviteCode.trim().toUpperCase();
  const normalizedEmail = authUser.email?.trim().toLowerCase() || null;

  try {
    const target = await prisma.adminMember.findUnique({
      where: { inviteToken: normalizedCode },
    });

    if (!target || !target.active) {
      return NextResponse.json(
        { ok: false, error: 'Invite code is invalid or expired. Ask the Prime Admin for a fresh code.' },
        { status: 404 }
      );
    }

    const updated = await prisma.adminMember.update({
      where: { id: target.id },
      data: {
        userId: authUser.userId,
        email: normalizedEmail ?? target.email,
        inviteToken: null, // One-time use consumed
      },
    });

    return NextResponse.json({
      ok: true,
      member: {
        id: updated.id,
        adminCode: updated.adminCode,
        role: updated.role,
        subjectId: updated.subjectId,
        displayName: updated.displayName,
        email: updated.email,
        autoPublish: updated.autoPublish,
        active: updated.active,
      },
    });
  } catch (err) {
    console.error('Admin invite activation error:', err);
    return NextResponse.json(
      { ok: false, error: 'Could not activate admin ID. Please try again.' },
      { status: 500 }
    );
  }
}
