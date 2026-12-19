'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { SnowfallCanvas } from './SnowfallCanvas';
import { WinterTransitionOverlay } from './WinterTransitionOverlay';

export type ThemePreference = 'paper' | 'winter' | 'system-season';
export type ResolvedTheme = 'paper' | 'winter';
export type TransitionPhase = 'idle' | 'freezing' | 'shattering';

export const THEME_STORAGE_KEY = 'thefirstsemester.theme.v1';
export const SNOW_STORAGE_KEY = 'thefirstsemester.snow.v1';
export const SNOW_INTENSITY_KEY = 'thefirstsemester.snowIntensity.v1';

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
  snowIntensity: number;
  setSnowIntensity: (next: number) => void;
  prefersReducedMotion: boolean;
  transitionPhase: TransitionPhase;
  transitionTarget: ResolvedTheme | null;
  triggerWinterTransition: (targetMode?: 'winter' | 'paper' | 'toggle', toggleSnow?: boolean) => void;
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
  const [snowIntensity, setSnowIntensityState] = useState<number>(80);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const [transitionTarget, setTransitionTarget] = useState<ResolvedTheme | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTransitionTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTransitionTimers();
  }, [clearTransitionTimers]);

  // Hydrate validated localStorage state and reduced-motion preference
  useEffect(() => {
    let initialPref: ThemePreference = 'paper';
    let initialSnow = false;
    let initialIntensity = 80;

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidThemePreference(savedTheme)) {
        initialPref = savedTheme;
      }
      if (localStorage.getItem(SNOW_STORAGE_KEY) === '1') {
        initialSnow = true;
      }
      const rawInt = Number(localStorage.getItem(SNOW_INTENSITY_KEY));
      if (Number.isFinite(rawInt) && rawInt >= 10 && rawInt <= 100) {
        initialIntensity = Math.round(rawInt);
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
    setSnowIntensityState(initialIntensity);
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
    if (!snowEnabled || snowIntensity <= 0 || prefersReducedMotion) {
      w.__snowLoopRunning = false;
      if (typeof w.__snowFrameCount !== 'number') {
        w.__snowFrameCount = 0;
      }
    }
  }, [snowEnabled, snowIntensity, prefersReducedMotion]);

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

  const setSnowIntensity = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(next)));
    if (clamped === 0) {
      setSnowEnabledState(false);
      try {
        localStorage.setItem(SNOW_STORAGE_KEY, '0');
      } catch {}
      return;
    }
    setSnowIntensityState(clamped);
    setSnowEnabledState(true);
    try {
      localStorage.setItem(SNOW_INTENSITY_KEY, String(clamped));
      localStorage.setItem(SNOW_STORAGE_KEY, '1');
    } catch {}
  }, []);

  const triggerWinterTransition = useCallback(
    (targetMode: 'winter' | 'paper' | 'toggle' = 'toggle', toggleSnow: boolean = true) => {
      const nextTheme: ResolvedTheme =
        targetMode === 'toggle'
          ? resolvedTheme === 'winter'
            ? 'paper'
            : 'winter'
          : targetMode;

      const applySwitch = () => {
        setThemePref(nextTheme);
        if (toggleSnow) {
          if (nextTheme === 'winter') {
            setSnowEnabled(true);
          } else {
            setSnowEnabled(false);
          }
        }
      };

      if (prefersReducedMotion || typeof window === 'undefined') {
        clearTransitionTimers();
        setTransitionPhase('idle');
        setTransitionTarget(null);
        applySwitch();
        return;
      }

      clearTransitionTimers();
      setTransitionTarget(nextTheme);
      setTransitionPhase('freezing');

      const t1 = window.setTimeout(() => {
        applySwitch();
        setTransitionPhase('shattering');
      }, 480);

      const t2 = window.setTimeout(() => {
        setTransitionPhase('idle');
        setTransitionTarget(null);
      }, 1260);

      timersRef.current = [t1, t2];
    },
    [resolvedTheme, prefersReducedMotion, clearTransitionTimers, setThemePref, setSnowEnabled]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      themePref,
      resolvedTheme,
      setThemePref,
      snowEnabled,
      setSnowEnabled,
      snowIntensity,
      setSnowIntensity,
      prefersReducedMotion,
      transitionPhase,
      transitionTarget,
      triggerWinterTransition,
    }),
    [
      themePref,
      resolvedTheme,
      setThemePref,
      snowEnabled,
      setSnowEnabled,
      snowIntensity,
      setSnowIntensity,
      prefersReducedMotion,
      transitionPhase,
      transitionTarget,
      triggerWinterTransition,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <WinterTransitionOverlay phase={transitionPhase} targetTheme={transitionTarget} />
      <SnowfallCanvas
        enabled={snowEnabled && !prefersReducedMotion}
        intensity={snowIntensity}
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
      snowIntensity: 80,
      setSnowIntensity: () => {},
      prefersReducedMotion: false,
      transitionPhase: 'idle',
      transitionTarget: null,
      triggerWinterTransition: () => {},
    };
  }
  return ctx;
}
