'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { SnowfallCanvas } from './SnowfallCanvas';

export type ThemePreference = 'paper' | 'winter' | 'system-season';
export type ResolvedTheme = 'paper' | 'winter';

export const THEME_STORAGE_KEY = 'thefirstsemester.theme.v1';
export const SNOW_STORAGE_KEY = 'thefirstsemester.snow.v1';

export const THEME_META_COLORS: Record<ResolvedTheme, string> = {
  paper: '#f6f0e1',
  winter: '#eef3f7',
};

export function isValidThemePreference(v: unknown): v is ThemePreference {
  return v === 'paper' || v === 'winter' || v === 'system-season';
}

/**
 * Resolves 'system-season' strictly by calendar season:
 * Winter from Dec 1 through Feb 28/29; Paper otherwise.
 * Does not consult prefers-color-scheme.
 */
export function resolveThemePreference(
  pref: ThemePreference,
  date: Date = new Date()
): ResolvedTheme {
  if (pref === 'winter') return 'winter';
  if (pref === 'paper') return 'paper';
  const month = date.getMonth(); // 0=Jan, 1=Feb, 11=Dec
  return month === 11 || month === 0 || month === 1 ? 'winter' : 'paper';
}

/**
 * Tiny pre-hydration script string for layout.tsx <head> so data-theme and
 * <meta name="theme-color"> match saved preference before first paint.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var raw=localStorage.getItem(k);var p=(raw==='paper'||raw==='winter'||raw==='system-season')?raw:'paper';var m=new Date().getMonth();var r=p==='winter'?'winter':p==='paper'?'paper':(m===11||m===0||m===1?'winter':'paper');document.documentElement.setAttribute('data-theme',r);var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute('content',r==='winter'?'#eef3f7':'#f6f0e1');}}catch(e){document.documentElement.setAttribute('data-theme','paper');}})();`;

interface ThemeContextValue {
  themePref: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setThemePref: (next: ThemePreference) => void;
  snowEnabled: boolean;
  setSnowEnabled: (next: boolean) => void;
  prefersReducedMotion: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyDomTheme(resolved: ResolvedTheme) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', resolved);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_META_COLORS[resolved]);
  }
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themePref, setThemePrefState] = useState<ThemePreference>('paper');
  const [snowEnabled, setSnowEnabledState] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Hydrate validated localStorage state and reduced-motion preference
  useEffect(() => {
    let initialPref: ThemePreference = 'paper';
    let initialSnow = false;

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidThemePreference(savedTheme)) {
        initialPref = savedTheme;
      }
      if (localStorage.getItem(SNOW_STORAGE_KEY) === '1') {
        initialSnow = true;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }

    const mq =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    if (mq) {
      setPrefersReducedMotion(mq.matches);
    }

    setThemePrefState(initialPref);
    setSnowEnabledState(initialSnow);
    applyDomTheme(resolveThemePreference(initialPref));
    setHydrated(true);

    if (!mq) return;
    const onMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onMotionChange);
      return () => mq.removeEventListener('change', onMotionChange);
    }
    return undefined;
  }, []);

  const resolvedTheme = useMemo<ResolvedTheme>(
    () => resolveThemePreference(themePref),
    [themePref]
  );

  // Keep DOM synchronized whenever resolvedTheme changes after hydration
  useEffect(() => {
    if (!hydrated) return;
    applyDomTheme(resolvedTheme);
  }, [resolvedTheme, hydrated]);

  // Keep snowfall window test hooks initialized even when SnowfallCanvas returns null
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as unknown as { __snowLoopRunning?: boolean; __snowFrameCount?: number };
    if (!snowEnabled || prefersReducedMotion) {
      w.__snowLoopRunning = false;
      if (typeof w.__snowFrameCount !== 'number') {
        w.__snowFrameCount = 0;
      }
    }
  }, [snowEnabled, prefersReducedMotion]);

  const setThemePref = useCallback((next: ThemePreference) => {
    const safeNext: ThemePreference = isValidThemePreference(next) ? next : 'paper';
    setThemePrefState(safeNext);
    applyDomTheme(resolveThemePreference(safeNext));
    try {
      localStorage.setItem(THEME_STORAGE_KEY, safeNext);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setSnowEnabled = useCallback((next: boolean) => {
    const safeNext = Boolean(next);
    setSnowEnabledState(safeNext);
    try {
      localStorage.setItem(SNOW_STORAGE_KEY, safeNext ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      themePref,
      resolvedTheme,
      setThemePref,
      snowEnabled,
      setSnowEnabled,
      prefersReducedMotion,
    }),
    [themePref, resolvedTheme, setThemePref, snowEnabled, setSnowEnabled, prefersReducedMotion]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <SnowfallCanvas
        enabled={snowEnabled && !prefersReducedMotion}
        resolvedTheme={resolvedTheme}
        prefersReducedMotion={prefersReducedMotion}
      />
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      themePref: 'paper',
      resolvedTheme: 'paper',
      setThemePref: () => {},
      snowEnabled: false,
      setSnowEnabled: () => {},
      prefersReducedMotion: false,
    };
  }
  return ctx;
}
