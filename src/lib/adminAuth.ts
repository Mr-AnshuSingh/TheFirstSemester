import crypto from 'crypto';
import { NextRequest } from 'next/server';
import { AdminMember } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getAuthenticatedUser, AuthenticatedUser } from '@/lib/auth';
import { AdminSubjectId } from '@/lib/validations/admin';

export interface TeacherSlotSeed {
  adminCode: string;
  subjectId: AdminSubjectId;
  displayName: string;
}

export const PRIME_ADMIN_CODE = 'PRIME-ANSHU';

export const DEFAULT_TEACHER_SLOTS: TeacherSlotSeed[] = [
  { adminCode: 'TCH-TRIPATHI-MATH', subjectId: 'math', displayName: 'Dr. G.N. Tripathi' },
  { adminCode: 'TCH-NIHARIKA-PHY', subjectId: 'phy', displayName: 'Dr. Niharika Kulshrestha' },
  { adminCode: 'TCH-VIKASH-BEEE', subjectId: 'beee', displayName: 'Mr. Vikash Kumar' },
  { adminCode: 'TCH-NAUMAN-AI', subjectId: 'ai', displayName: 'Mr. Nauman Jawaid' },
  { adminCode: 'TCH-AISWARYA-CFET', subjectId: 'cfet', displayName: 'Miss. Aiswarya Singh' },
  { adminCode: 'TCH-GHANASHYAM-EIC', subjectId: 'eic', displayName: 'Dr. Ghanashyam Kumar Prajapati' },
  { adminCode: 'TCH-RAVI-UHV', subjectId: 'uhv', displayName: 'Mr. Ravi Ranajan' },
  { adminCode: 'TCH-KRIPA-PPS', subjectId: 'pps', displayName: 'Miss. Kripa Singh' },
];

export function generateInviteCode(prefix = 'INV'): string {
  const token = crypto.randomBytes(5).toString('hex').toUpperCase();
  return `${prefix}-${token.slice(0, 5)}-${token.slice(5)}`;
}

function getConfiguredPrimeEmails(): string[] {
  const raw = process.env.PRIME_ADMIN_EMAIL || '';
  return raw
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function isConfiguredPrimeEmail(email?: string | null): boolean {
  if (!email) return false;
  const list = getConfiguredPrimeEmails();
  return list.includes(email.trim().toLowerCase());
}

/**
 * Ensures the 1 Prime Admin record and all 8 Teacher Admin slots exist in Postgres.
 */
export async function ensureDefaultAdminRoster(): Promise<AdminMember[]> {
  const existing = await prisma.adminMember.findMany({
    orderBy: { adminCode: 'asc' },
  });
  const byCode = new Map(existing.map((m) => [m.adminCode, m]));

  if (!byCode.has(PRIME_ADMIN_CODE)) {
    const primeEmails = getConfiguredPrimeEmails();
    const created = await prisma.adminMember.create({
      data: {
        adminCode: PRIME_ADMIN_CODE,
        role: 'PRIME',
        subjectId: null,
        displayName: 'Prime Admin (Owner)',
        email: primeEmails[0] ?? null,
        autoPublish: true,
        active: true,
      },
    });
    byCode.set(created.adminCode, created);
  }

  for (const slot of DEFAULT_TEACHER_SLOTS) {
    if (!byCode.has(slot.adminCode)) {
      const created = await prisma.adminMember.create({
        data: {
          adminCode: slot.adminCode,
          role: 'TEACHER',
          subjectId: slot.subjectId,
          displayName: slot.displayName,
          inviteToken: generateInviteCode(slot.subjectId.toUpperCase()),
          autoPublish: false,
          active: true,
        },
      });
      byCode.set(created.adminCode, created);
    }
  }

  return prisma.adminMember.findMany({
    orderBy: [{ role: 'asc' }, { adminCode: 'asc' }],
  });
}

export interface AdminAuthContext {
  authUser: AuthenticatedUser | null;
  member: AdminMember | null;
}

/**
 * Resolves the authenticated Supabase user and their server-side AdminMember role.
 * Never trusts client-supplied role headers.
 */
export async function getAdminContext(req: NextRequest): Promise<AdminAuthContext> {
  const authUser = await getAuthenticatedUser(req);
  if (!authUser) {
    return { authUser: null, member: null };
  }

  try {
    const normalizedEmail = authUser.email?.trim().toLowerCase() || null;

    // 1. Check direct userId or email binding in AdminMember
    let member = await prisma.adminMember.findFirst({
      where: {
        OR: [
          { userId: authUser.userId },
          ...(normalizedEmail ? [{ email: normalizedEmail }] : []),
        ],
      },
    });

    // 2. If user's email matches PRIME_ADMIN_EMAIL env var, ensure & bind PRIME-ADMIN
    if (!member && isConfiguredPrimeEmail(normalizedEmail)) {
      await ensureDefaultAdminRoster();
      member = await prisma.adminMember.update({
        where: { adminCode: PRIME_ADMIN_CODE },
        data: {
          userId: authUser.userId,
          email: normalizedEmail,
          active: true,
        },
      });
    } else if (member && !member.userId) {
      // First sign-in binding for an email-assigned teacher/prime row
      member = await prisma.adminMember.update({
        where: { id: member.id },
        data: {
          userId: authUser.userId,
          ...(normalizedEmail && !member.email ? { email: normalizedEmail } : {}),
        },
      });
    }

    if (member && !member.active) {
      return { authUser, member: null };
    }

    return { authUser, member };
  } catch (err) {
    console.error('Failed to resolve admin context:', err);
    return { authUser, member: null };
  }
}

export function canEditSubject(member: AdminMember | null, subjectId: string): boolean {
  if (!member || !member.active) return false;
  if (member.role === 'PRIME') return true;
  if (member.role === 'TEACHER') return member.subjectId === subjectId;
  return false;
}
