import { NextRequest } from 'next/server';
import { createServerSupabaseClient } from './supabaseServer';

export interface AuthenticatedUser {
  userId: string;
  email?: string;
  provider?: string;
}

const TEST_USER_ID_RE = /^[a-zA-Z0-9._-]{1,128}$/;

/**
 * Checks whether server-side authentication (Supabase Auth) is configured in the environment.
 * If credentials are not provided, the API runs in local-first mode and returns 501.
 */
export function isAuthConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY;

  return Boolean(url && key && url.trim().length > 0 && key.trim().length > 0);
}

/**
 * Determines whether header-based test authentication is permitted.
 * Strictly forbidden in Vercel production deployments and standard non-CI production builds.
 */
export function isTestAuthAllowed(): boolean {
  if (process.env.VERCEL_ENV === 'production') {
    return false;
  }
  if (process.env.NODE_ENV === 'production' && process.env.CI !== 'true') {
    return false;
  }
  return process.env.NODE_ENV === 'test' || process.env.ALLOW_TEST_AUTH === 'true';
}

/**
 * Extracts the bearer token or auth cookie from the incoming HTTP request.
 */
export function extractAuthToken(req: NextRequest): string | null {
  const authHeader = req.headers.get('authorization');
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    const token = authHeader.substring(7).trim();
    if (token) return token;
  }

  // Check explicit legacy session cookies if present
  const cookieToken =
    req.cookies.get('sb-access-token')?.value ||
    req.cookies.get('supabase-auth-token')?.value;

  if (cookieToken) return cookieToken;

  return null;
}

/**
 * Verifies the incoming request and returns the authenticated user object.
 * Supports Bearer tokens, @supabase/ssr chunked session cookies, and strictly-gated test auth.
 */
export async function getAuthenticatedUser(
  req: NextRequest
): Promise<AuthenticatedUser | null> {
  if (isTestAuthAllowed()) {
    const testUserId = req.headers.get('x-test-user-id')?.trim();
    if (testUserId && TEST_USER_ID_RE.test(testUserId)) {
      return { userId: testUserId, email: 'test@student.lnjpit.ac.in', provider: 'test' };
    }
  }

  if (!isAuthConfigured()) {
    return null;
  }

  const token = extractAuthToken(req);
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY;

  if (token && supabaseUrl && supabaseKey) {
    try {
      const cleanUrl = supabaseUrl.replace(/\/+$/, '');
      const res = await fetch(`${cleanUrl}/auth/v1/user`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          apikey: supabaseKey,
        },
        cache: 'no-store',
      });

      if (res.ok) {
        const userData = (await res.json()) as {
          id?: string;
          email?: string;
          app_metadata?: { provider?: string };
        };
        if (userData?.id) {
          return {
            userId: userData.id,
            email: userData.email,
            provider: userData.app_metadata?.provider || 'supabase',
          };
        }
      }
    } catch (err) {
      console.error('Error verifying Supabase bearer token:', err);
    }
  }

  // Fallback: verify standard @supabase/ssr cookie session (sb-<ref>-auth-token*)
  try {
    const sb = await createServerSupabaseClient();
    if (!sb) return null;
    const { data, error } = await sb.auth.getUser();
    if (error || !data?.user?.id) {
      return null;
    }
    return {
      userId: data.user.id,
      email: data.user.email ?? undefined,
      provider: (data.user.app_metadata?.provider as string | undefined) || 'supabase',
    };
  } catch (err) {
    console.error('Error verifying Supabase SSR cookie session:', err);
    return null;
  }
}
