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
import { SnowCapsController } from './SnowCapsController';
import { XmasSnowOverlay } from './XmasSnowOverlay';
import { WinterTransitionOrigin, WinterTransitionOverlay } from './WinterTransitionOverlay';

export type ThemePreference = 'paper' | 'winter' | 'system-season';
export type ResolvedTheme = 'paper' | 'winter';
export type TransitionPhase = 'idle' | 'freezing' | 'cracking' | 'shattering';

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

export function resolveThemePreference(
  pref: ThemePreference,
  date: Date = new Date()
): ResolvedTheme {
  if (pref === 'winter') return 'winter';
  if (pref === 'paper') return 'paper';
  const month = date.getMonth();
  return month === 11 || month === 0 || month === 1 ? 'winter' : 'paper';
}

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
  triggerWinterTransition: (
    targetMode?: 'winter' | 'paper' | 'toggle',
    toggleSnow?: boolean,
    sparkCoords?: { x: number; y: number }
  ) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyDomTheme(resolved: ResolvedTheme, silentSwap = false) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (silentSwap) {
    root.classList.add('xmas-swap');
  }
  root.setAttribute('data-theme', resolved);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_META_COLORS[resolved]);
  }
  if (silentSwap) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove('xmas-swap');
      });
    });
  }
}

function getDefaultIntensity(): number {
  if (typeof window === 'undefined') return 70;
  const coarse =
    typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 8 : 8;
  const isConstrainedOrBoard =
    coarse || window.innerWidth < 700 || window.innerWidth >= 1920 || cores <= 4;
  return isConstrainedOrBoard ? 35 : 70;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themePref, setThemePrefState] = useState<ThemePreference>('paper');
  const [snowEnabled, setSnowEnabledState] = useState<boolean>(false);
  const [snowIntensity, setSnowIntensityState] = useState<number>(70);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const [transitionTarget, setTransitionTarget] = useState<ResolvedTheme | null>(null);
  const [transitionOrigin, setTransitionOrigin] = useState<WinterTransitionOrigin | null>(null);
  const [arriving, setArriving] = useState<boolean>(false);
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

  useEffect(() => {
    let initialPref: ThemePreference = 'paper';
    let initialSnow = false;
    let initialIntensity = getDefaultIntensity();

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidThemePreference(savedTheme)) {
        initialPref = savedTheme;
      }
      if (localStorage.getItem(SNOW_STORAGE_KEY) === '1') {
        initialSnow = true;
      }
      const rawIntStr = localStorage.getItem(SNOW_INTENSITY_KEY);
      if (rawIntStr !== null) {
        const rawInt = Number(rawIntStr);
        if (Number.isFinite(rawInt) && rawInt >= 0 && rawInt <= 100) {
          initialIntensity = Math.round(rawInt);
        }
      }
    } catch {
      // Ignore storage errors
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
      if (e.matches) {
        clearTransitionTimers();
        setTransitionPhase('idle');
        setTransitionTarget(null);
        setTransitionOrigin(null);
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onMotionChange);
      return () => mq.removeEventListener('change', onMotionChange);
    }
    return undefined;
  }, [clearTransitionTimers]);

  const resolvedTheme = useMemo<ResolvedTheme>(
    () => resolveThemePreference(themePref),
    [themePref]
  );

  useEffect(() => {
    if (!hydrated) return;
    applyDomTheme(resolvedTheme);
  }, [resolvedTheme, hydrated]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as unknown as {
      __snowLoopRunning?: boolean;
      __snowFrameCount?: number;
      __snowMode?: string;
    };
    if (!snowEnabled || snowIntensity <= 0 || prefersReducedMotion) {
      w.__snowLoopRunning = false;
      w.__snowMode = 'none';
      if (typeof w.__snowFrameCount !== 'number') {
        w.__snowFrameCount = 0;
      }
    }
  }, [snowEnabled, snowIntensity, prefersReducedMotion]);

  const setThemePref = useCallback((next: ThemePreference, silentSwap = false) => {
    const safeNext: ThemePreference = isValidThemePreference(next) ? next : 'paper';
    setThemePrefState(safeNext);
    applyDomTheme(resolveThemePreference(safeNext), silentSwap);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, safeNext);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setSnowEnabled = useCallback((next: boolean) => {
    const safeNext = Boolean(next);
    setSnowEnabledState(safeNext);
    try {
      localStorage.setItem(SNOW_STORAGE_KEY, safeNext ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setSnowIntensity = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(next)));
    setSnowIntensityState(clamped);
    try {
      localStorage.setItem(SNOW_INTENSITY_KEY, String(clamped));
    } catch {
      // Ignore storage errors
    }
    if (clamped === 0) {
      setSnowEnabledState(false);
      try {
        localStorage.setItem(SNOW_STORAGE_KEY, '0');
      } catch {}
      return;
    }
    setSnowEnabledState(true);
    try {
      localStorage.setItem(SNOW_STORAGE_KEY, '1');
    } catch {}
  }, []);

  const triggerWinterTransition = useCallback(
    (
      targetMode: 'winter' | 'paper' | 'toggle' = 'toggle',
      toggleSnow: boolean = true,
      sparkCoords?: { x: number; y: number }
    ) => {
      const nextTheme: ResolvedTheme =
        targetMode === 'toggle'
          ? resolvedTheme === 'winter'
            ? 'paper'
            : 'winter'
          : targetMode;

      const applySwitch = (silentSwap: boolean) => {
        setThemePref(nextTheme, silentSwap);
        if (toggleSnow) {
          if (nextTheme === 'winter') {
            setSnowEnabled(true);
            setSnowIntensityState((curr) => (curr <= 0 ? getDefaultIntensity() : curr));
          } else {
            setSnowEnabled(false);
          }
        }
      };

      if (prefersReducedMotion || typeof window === 'undefined') {
        clearTransitionTimers();
        setTransitionPhase('idle');
        setTransitionTarget(null);
        setTransitionOrigin(null);
        setArriving(false);
        applySwitch(false);
        return;
      }

      clearTransitionTimers();
      setArriving(false);
      setTransitionOrigin(
        sparkCoords && (sparkCoords.x > 0 || sparkCoords.y > 0)
          ? { ox: `${sparkCoords.x}px`, oy: `${sparkCoords.y}px` }
          : { ox: '50%', oy: '24px' }
      );
      setTransitionTarget(nextTheme);
      setTransitionPhase('freezing');

      if (nextTheme === 'winter') {
        // reanime.cz Freeze -> Crack -> Shatter choreography
        const tSwap = window.setTimeout(() => {
          applySwitch(true);
          setTransitionPhase('cracking');
        }, 1640);

        const tShatter = window.setTimeout(() => {
          setTransitionPhase('shattering');
          setArriving(true);
        }, 2550);

        const tEnd = window.setTimeout(() => {
          setTransitionPhase('idle');
          setTransitionTarget(null);
          setTransitionOrigin(null);
        }, 3350);

        const tCalm = window.setTimeout(() => {
          setArriving(false);
        }, 8200);

        timersRef.current = [tSwap, tShatter, tEnd, tCalm];
      } else {
        // reanime.cz Rounded Vertical Curtains Thaw back to Paper
        const tSwap = window.setTimeout(() => {
          applySwitch(true);
          setTransitionPhase('shattering');
        }, 500);

        const tEnd = window.setTimeout(() => {
          setTransitionPhase('idle');
          setTransitionTarget(null);
          setTransitionOrigin(null);
        }, 2100);

        timersRef.current = [tSwap, tEnd];
      }
    },
    [resolvedTheme, prefersReducedMotion, clearTransitionTimers, setThemePref, setSnowEnabled]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      themePref,
      resolvedTheme,
      setThemePref: (next) => setThemePref(next, false),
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
      <WinterTransitionOverlay
        phase={transitionPhase}
        targetTheme={transitionTarget}
        origin={transitionOrigin}
      />
      <XmasSnowOverlay
        enabled={snowEnabled && !prefersReducedMotion}
        intensity={snowIntensity}
        arriving={arriving}
        prefersReducedMotion={prefersReducedMotion}
      />
      <SnowCapsController resolvedTheme={resolvedTheme} transitionPhase={transitionPhase} />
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
      snowIntensity: 70,
      setSnowIntensity: () => {},
      prefersReducedMotion: false,
      transitionPhase: 'idle',
      transitionTarget: null,
      triggerWinterTransition: () => {},
    };
  }
  return ctx;
}
