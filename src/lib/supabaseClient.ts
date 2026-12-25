'use client';

import { createBrowserClient } from '@supabase/ssr';
import { SupabaseClient, User } from '@supabase/supabase-js';
import { AUTH_NEXT_COOKIE, sanitizeRedirectPath } from '@/lib/authRedirect';
import { loadStudyState, saveStudyState } from '@/lib/offlineStorage';

let supabaseInstance: SupabaseClient | null = null;

/**
 * Checks whether Supabase project URL and anon/publishable key are configured in environment variables.
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  return Boolean(url && key && url.trim().length > 0 && key.trim().length > 0);
}

/**
 * Returns the browser-side Supabase client singleton using @supabase/ssr.
 * Cookies are automatically synchronized with Server Components and middleware.
 */
export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) return null;

  if (!supabaseInstance) {
    supabaseInstance = createBrowserClient(url, key);
  }

  return supabaseInstance;
}

/**
 * Initiates Google OAuth Sign In through Supabase.
 * Saves the current route in a short-lived auth_next cookie so /auth/callback returns
 * the student cleanly without breaking exact Supabase Redirect URL matching.
 */
export async function signInWithGoogle(
  nextPath?: string
): Promise<{ error: Error | null; url?: string | null }> {
  const sb = getSupabase();
  if (!sb) {
    return {
      error: new Error(
        'Supabase credentials are not configured. Please ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.'
      ),
    };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (url && key && typeof fetch !== 'undefined') {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    try {
      const settingsRes = await fetch(`${url.replace(/\/+$/, '')}/auth/v1/settings`, {
        headers: { apikey: key },
        signal: controller.signal,
      });
      if (settingsRes.ok) {
        const settingsJson = (await settingsRes.json()) as {
          external?: Record<string, boolean>;
        };
        if (settingsJson.external && settingsJson.external.google === false) {
          return {
            error: new Error(
              'Google sign-in is currently disabled in Supabase (Authentication -> Providers -> Google). Enable Google OAuth there or use 1-Click Guest / Email above.'
            ),
            url: null,
          };
        }
      }
    } catch {
      // Proceed with standard OAuth attempt if settings pre-flight times out
    } finally {
      clearTimeout(timer);
    }
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    const rawTarget = nextPath ?? `${window.location.pathname}${window.location.search}`;
    const safePath = sanitizeRedirectPath(rawTarget);
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${AUTH_NEXT_COOKIE}=${encodeURIComponent(
      safePath
    )}; Path=/; Max-Age=600; SameSite=Lax${secureFlag}`;
  }

  const { data, error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${origin}/auth/callback`,
      queryParams: {
        access_type: 'offline',
        prompt: 'select_account',
      },
    },
  });

  if (error) {
    return { error: new Error(error.message), url: null };
  }

  return { error: null, url: data?.url ?? null };
}

/**
 * Retrieves the currently authenticated Supabase user.
 */
export async function getCurrentUser(): Promise<User | null> {
  const sb = getSupabase();
  if (!sb) return null;
  try {
    const { data, error } = await sb.auth.getUser();
    if (error || !data.user) return null;
    return data.user;
  } catch {
    return null;
  }
}

/**
 * Signs the user in anonymously (instant 1-click access directly through Supabase with no external provider).
 */
export async function signInAnonymously(): Promise<{ error: Error | null; user?: User | null }> {
  const sb = getSupabase();
  if (!sb) {
    return {
      error: new Error(
        'Supabase credentials are not configured. Please ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.'
      ),
    };
  }

  const { data, error } = await sb.auth.signInAnonymously();
  return {
    error: error ? new Error(error.message) : null,
    user: data?.user ?? null,
  };
}

/**
 * Signs the user out from Supabase Auth and clears session cookies.
 */
export async function signOutUser(): Promise<{ error: Error | null }> {
  const sb = getSupabase();
  if (!sb) return { error: null };
  const { error } = await sb.auth.signOut();
  return { error: error ? new Error(error.message) : null };
}

/**
 * Retrieves the active session access token for authenticated API requests.
 */
export async function getSessionToken(): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return null;
  try {
    const { data } = await sb.auth.getSession();
    return data.session?.access_token ?? null;
  } catch {
    return null;
  }
}

/**
 * Safely merges local IndexedDB progress & notes with /api/progress cloud state when signed in.
 * Preserves local-first data if the server DB is unavailable or offline.
 */
export async function syncProgressWithServer(): Promise<{ ok: boolean; message: string }> {
  const token = await getSessionToken();
  if (!token) {
    return { ok: false, message: 'Sign in first to sync progress across devices.' };
  }

  try {
    const localState = await loadStudyState();
    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

    const getRes = await fetch('/api/progress', { method: 'GET', headers });
    if (!getRes.ok) {
      if (getRes.status === 501 || getRes.status === 500) {
        return {
          ok: false,
          message: 'Cloud database unavailable — progress remains safely saved locally in IndexedDB.',
        };
      }
      return { ok: false, message: `Cloud sync skipped (HTTP ${getRes.status}).` };
    }

    const cloud = (await getRes.json()) as {
      ok?: boolean;
      progress?: Array<{ topicKey: string; completed: boolean; labGroup?: string; examDate?: string }>;
      customNotes?: Array<{ unitKey: string; content: string }>;
    };

    const mergedDone: Record<string, number> = { ...(localState.done || {}) };
    if (Array.isArray(cloud.progress)) {
      for (const item of cloud.progress) {
        if (item.completed && item.topicKey && !mergedDone[item.topicKey]) {
          mergedDone[item.topicKey] = 1;
        }
      }
    }

    const mergedNotes: Record<string, string> = { ...(localState.customNotes || {}) };
    if (Array.isArray(cloud.customNotes)) {
      for (const item of cloud.customNotes) {
        if (item.unitKey && item.content && !mergedNotes[item.unitKey]) {
          mergedNotes[item.unitKey] = item.content;
        }
      }
    }

    const mergedState = {
      ...localState,
      done: mergedDone,
      customNotes: mergedNotes,
    };
    await saveStudyState(mergedState);

    const postRes = await fetch('/api/progress', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        done: mergedDone,
        customNotes: mergedNotes,
        confidence: mergedState.confidence || {},
        lab: mergedState.lab || 'G1',
        exam: mergedState.exam || '',
      }),
    });

    if (!postRes.ok) {
      return { ok: false, message: 'Pulled cloud progress locally; upload paused.' };
    }

    return {
      ok: true,
      message: `Synced ${Object.keys(mergedDone).length} cleared topics and ${Object.keys(mergedNotes).length} notes with your account.`,
    };
  } catch {
    return {
      ok: false,
      message: 'Offline — progress remains safely stored in local IndexedDB.',
    };
  }
}

/**
 * Subscribes to Supabase authentication state changes (sign in, sign out, token refresh).
 * Returns an unsubscribe teardown function.
 */
export function onAuthStateChange(callback: (user: User | null) => void): () => void {
  const sb = getSupabase();
  if (!sb) return () => {};

  const {
    data: { subscription },
  } = sb.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null);
  });

  return () => {
    subscription.unsubscribe();
  };
}
