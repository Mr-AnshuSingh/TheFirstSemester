import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { AUTH_NEXT_COOKIE, sanitizeRedirectPath } from '@/lib/authRedirect';

const PRODUCTION_ORIGIN = 'https://the-first-semester.vercel.app';
const VERCEL_PREVIEW_RE = /^(?:the-first-semester(?:-[a-z0-9-]+)?|[a-z0-9-]+-mr-anshusinghs-projects)\.vercel\.app$/i;

function isTrustedHostname(hostname: string, extraHosts: Set<string>): boolean {
  const lower = hostname.toLowerCase();
  if (extraHosts.has(lower)) return true;
  if (VERCEL_PREVIEW_RE.test(lower)) return true;
  return false;
}

/**
 * Resolves the active request origin first if it belongs to a trusted host
 * (so PKCE cookies set on localhost:3000 or a Vercel preview domain stay valid),
 * while rejecting spoofed/untrusted hosts.
 */
function resolveSafeOrigin(request: NextRequest): string {
  const reqUrl = new URL(request.url);
  const trustedHostnames = new Set<string>(['the-first-semester.vercel.app', 'localhost', '127.0.0.1']);

  if (process.env.VERCEL_URL) {
    trustedHostnames.add(process.env.VERCEL_URL.toLowerCase());
  }
  if (process.env.VERCEL_BRANCH_URL) {
    trustedHostnames.add(process.env.VERCEL_BRANCH_URL.toLowerCase());
  }

  const configuredOrigin = process.env.NEXT_PUBLIC_APP_URL?.trim();
  let parsedConfiguredOrigin: URL | null = null;
  if (configuredOrigin) {
    try {
      parsedConfiguredOrigin = new URL(configuredOrigin);
      trustedHostnames.add(parsedConfiguredOrigin.hostname.toLowerCase());
    } catch {
      parsedConfiguredOrigin = null;
    }
  }

  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0].trim();
  if (forwardedHost) {
    const cleanHostname = forwardedHost.replace(/:\d+$/, '').toLowerCase();
    if (isTrustedHostname(cleanHostname, trustedHostnames)) {
      const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0].trim().toLowerCase();
      const isLocal = cleanHostname === 'localhost' || cleanHostname === '127.0.0.1';
      const proto = isLocal && (forwardedProto === 'http' || reqUrl.protocol === 'http:') ? 'http' : 'https';
      return `${proto}://${forwardedHost}`;
    }
  }

  if (isTrustedHostname(reqUrl.hostname, trustedHostnames)) {
    return reqUrl.origin;
  }

  if (parsedConfiguredOrigin) {
    return parsedConfiguredOrigin.origin;
  }

  return PRODUCTION_ORIGIN;
}

function buildErrorRedirect(origin: string, nextPath: string, errorCode: string): URL {
  const target = new URL(nextPath, origin);
  target.searchParams.set('auth_error', errorCode);
  return target;
}

function redirectAndClearNextCookie(target: URL, isHttpsOrigin: boolean): NextResponse {
  const res = NextResponse.redirect(target);
  res.cookies.set(AUTH_NEXT_COOKIE, '', {
    path: '/',
    maxAge: 0,
    sameSite: 'lax',
    secure: isHttpsOrigin,
  });
  return res;
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  let rawNext = requestUrl.searchParams.get('next');
  if (!rawNext) {
    const cookieVal = request.cookies.get(AUTH_NEXT_COOKIE)?.value;
    if (cookieVal) {
      try {
        rawNext = decodeURIComponent(cookieVal);
      } catch {
        rawNext = '/';
      }
    }
  }
  const safeNext = sanitizeRedirectPath(rawNext);
  const oauthError =
    requestUrl.searchParams.get('error') || requestUrl.searchParams.get('error_description');
  const origin = resolveSafeOrigin(request);
  const isHttpsOrigin = origin.startsWith('https://');

  if (oauthError) {
    console.error('Supabase auth callback received OAuth error');
    return redirectAndClearNextCookie(
      buildErrorRedirect(origin, safeNext, 'oauth_denied'),
      isHttpsOrigin
    );
  }

  if (code) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseAnonKey =
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      '';

    if (!supabaseUrl || !supabaseAnonKey) {
      return redirectAndClearNextCookie(
        buildErrorRedirect(origin, safeNext, 'auth_not_configured'),
        isHttpsOrigin
      );
    }

    const redirectUrl = new URL(safeNext, origin);
    const response = redirectAndClearNextCookie(redirectUrl, isHttpsOrigin);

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
              secure: isHttpsOrigin ? (options?.secure ?? true) : false,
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
    return redirectAndClearNextCookie(
      buildErrorRedirect(origin, safeNext, 'oauth_exchange_failed'),
      isHttpsOrigin
    );
  }

  return redirectAndClearNextCookie(new URL(safeNext, origin), isHttpsOrigin);
}
