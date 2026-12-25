export const AUTH_NEXT_COOKIE = 'auth_next';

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
    parsed.searchParams.delete('auth_error');
    const qs = parsed.searchParams.toString();
    return `${parsed.pathname}${qs ? `?${qs}` : ''}${parsed.hash}`;
  } catch {
    return '/';
  }
}

export function getReadableAuthError(code: string | null | undefined, description?: string | null): string {
  const norm = (code || '').trim().toLowerCase();
  const desc = (description || '').trim().toLowerCase();

  if (desc.includes('provider is not enabled') || norm === 'validation_failed') {
    return 'Google sign-in is currently disabled in Supabase. Enable the Google provider under Authentication -> Providers with your Google OAuth Client ID and Secret.';
  }
  if (norm === 'oauth_denied' || norm === 'access_denied') {
    return 'Google sign-in was cancelled or denied by the OAuth provider. Check Supabase Google Provider credentials and authorized redirect URI.';
  }
  if (norm === 'oauth_exchange_failed') {
    return 'Could not complete Google session verification. Verify Supabase Redirect URLs include this domain /auth/callback and retry.';
  }
  if (norm === 'auth_not_configured') {
    return 'Supabase environment variables are missing on the server.';
  }
  return 'Google sign-in could not be completed. Please verify Supabase Google OAuth configuration and try again.';
}

/**
 * Reads and clears any OAuth callback error flags from query string or URL hash on the client.
 */
export function consumeOAuthUrlFeedback(): string | null {
  if (typeof window === 'undefined') return null;

  const url = new URL(window.location.href);
  const queryError = url.searchParams.get('auth_error') || url.searchParams.get('error');
  const queryDesc = url.searchParams.get('error_description');

  let hashError: string | null = null;
  let hashDesc: string | null = null;
  if (url.hash && url.hash.includes('error=')) {
    const hashParams = new URLSearchParams(url.hash.replace(/^#/, ''));
    hashError = hashParams.get('error');
    hashDesc = hashParams.get('error_description');
  }

  const effectiveError = queryError || hashError;
  if (!effectiveError) return null;

  url.searchParams.delete('auth_error');
  url.searchParams.delete('error');
  url.searchParams.delete('error_description');
  if (hashError) {
    url.hash = '';
  }

  try {
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  } catch {
    // ignore history error
  }

  return getReadableAuthError(effectiveError, queryDesc || hashDesc);
}
