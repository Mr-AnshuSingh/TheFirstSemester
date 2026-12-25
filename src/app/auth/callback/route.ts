import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

const PRODUCTION_ORIGIN = 'https://the-first-semester.vercel.app';

/**
 * Validates that a post-login redirect target is strictly a safe relative path
 * on this origin, rejecting protocol-relative (`//`), backslash (`/\`), external URLs,
 * and control characters.
 */
export function sanitizeRedirectPath(rawNext: string | null | undefined): string {
  if (!rawNext || typeof rawNext !== 'string') return '/';
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith('/')) return '/';
  if (trimmed.startsWith('//') || trimmed.startsWith('/\\')) return '/';
  if (/[\r\n\0]/.test(trimmed)) return '/';
  try {
    const parsed = new URL(trimmed, 'https://example.invalid');
    if (parsed.origin !== 'https://example.invalid') return '/';
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return '/';
  }
}

/**
 * Resolves a trusted redirect origin without trusting arbitrary x-forwarded-host headers.
 */
function resolveSafeOrigin(request: NextRequest): string {
  const configuredOrigin = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configuredOrigin) {
    try {
      return new URL(configuredOrigin).origin;
    } catch {
      // ignore invalid env value and fall through
    }
  }

  const reqUrl = new URL(request.url);
  if (process.env.NODE_ENV === 'development') {
    return reqUrl.origin;
  }

  const allowedHosts = new Set<string>(['the-first-semester.vercel.app', 'localhost', '127.0.0.1']);
  if (process.env.VERCEL_URL) {
    allowedHosts.add(process.env.VERCEL_URL.toLowerCase());
  }
  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0].trim().toLowerCase();
  if (forwardedHost && allowedHosts.has(forwardedHost.replace(/:\d+$/, ''))) {
    const proto = reqUrl.protocol === 'http:' ? 'http' : 'https';
    return `${proto}://${forwardedHost}`;
  }

  if (allowedHosts.has(reqUrl.hostname.toLowerCase())) {
    return reqUrl.origin;
  }
  return PRODUCTION_ORIGIN;
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const safeNext = sanitizeRedirectPath(requestUrl.searchParams.get('next'));
  const errorDescription = requestUrl.searchParams.get('error_description');
  const origin = resolveSafeOrigin(request);

  if (errorDescription) {
    console.error('Supabase auth callback received OAuth error');
    return NextResponse.redirect(new URL('/?auth_error=oauth_denied', origin));
  }

  if (code) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseAnonKey =
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      '';

    if (supabaseUrl && supabaseAnonKey) {
      const redirectUrl = new URL(safeNext, origin);
      const response = NextResponse.redirect(redirectUrl);

      const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, {
                ...options,
                httpOnly: options?.httpOnly ?? true,
                sameSite: options?.sameSite ?? 'lax',
                secure: process.env.NODE_ENV === 'production' ? true : options?.secure,
              });
            });
          },
        },
      });

      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        return response;
      }
      console.error('Supabase code exchange failed:', error.message);
      return NextResponse.redirect(new URL('/?auth_error=oauth_exchange_failed', origin));
    }
  }

  return NextResponse.redirect(new URL('/', origin));
}
