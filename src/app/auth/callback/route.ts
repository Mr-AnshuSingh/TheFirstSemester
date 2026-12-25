import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { sanitizeRedirectPath } from '@/lib/authRedirect';

const PRODUCTION_ORIGIN = 'https://the-first-semester.vercel.app';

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
  const oauthError =
    requestUrl.searchParams.get('error') || requestUrl.searchParams.get('error_description');
  const origin = resolveSafeOrigin(request);

  if (oauthError) {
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
