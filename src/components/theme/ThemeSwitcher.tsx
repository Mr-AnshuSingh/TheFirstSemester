'use client';

import React, { useRef } from 'react';
import { Snowflake } from 'lucide-react';
import { ThemePreference, useTheme } from './ThemeProvider';

interface ThemeOption {
  value: ThemePreference;
  label: string;
  description: string;
  swatchBg: string;
  swatchInk: string;
  splitBg?: string;
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    value: 'paper',
    label: 'Paper',
    description: 'Warm ink notebook',
    swatchBg: '#f6f0e1',
    swatchInk: '#2b2a28',
  },
  {
    value: 'winter',
    label: 'Winter',
    description: 'Crisp frost & pine',
    swatchBg: '#eef3f7',
    swatchInk: '#2f6f9f',
  },
  {
    value: 'system-season',
    label: 'Auto',
    description: 'Winter Dec–Feb, Paper Mar–Nov',
    swatchBg: '#f6f0e1',
    swatchInk: '#2f6b5a',
    splitBg: '#eef3f7',
  },
];

export interface ThemeSwitcherProps {
  compact?: boolean;
  onSelect?: () => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ compact = false, onSelect }) => {
  const {
    themePref,
    resolvedTheme,
    setThemePref,
    snowEnabled,
    setSnowEnabled,
    prefersReducedMotion,
  } = useTheme();
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleRadioKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % THEME_OPTIONS.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = THEME_OPTIONS.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = THEME_OPTIONS[nextIdx];
      setThemePref(target.value);
      radioRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      className={
        compact
          ? 'flex flex-wrap items-center gap-2'
          : 'flex flex-col gap-2 pt-2 border-t border-dashed border-ink/20'
      }
    >
      <div className={compact ? 'flex items-center gap-2 flex-wrap' : 'space-y-1.5'}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-dim">
            Theme
          </span>
          {!compact && (
            <span className="font-mono text-[11px] text-dim capitalize">
              Active: {resolvedTheme}
            </span>
          )}
        </div>

        <div
          role="radiogroup"
          aria-label="Theme"
          className="inline-flex items-center gap-1 rounded-lg border border-ink/35 bg-paper2 p-0.5"
        >
          {THEME_OPTIONS.map((opt, idx) => {
            const checked = themePref === opt.value;
            return (
              <button
                key={opt.value}
                ref={(el) => {
                  radioRefs.current[idx] = el;
                }}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                title={opt.description}
                onClick={() => {
                  setThemePref(opt.value);
                  onSelect?.();
                }}
                onKeyDown={(e) => handleRadioKeyDown(e, idx)}
                className={`inline-flex items-center gap-1.5 rounded-md font-semibold text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentRed focus-visible:outline-offset-1 ${
                  compact ? 'px-2.5 py-1.5 min-h-[36px]' : 'px-2 py-1 flex-1 justify-center'
                } ${
                  checked
                    ? 'bg-ink text-paper shadow-xs'
                    : 'bg-transparent text-ink hover:bg-paper3'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="relative inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border shrink-0 overflow-hidden"
                  style={{
                    backgroundColor: opt.swatchBg,
                    borderColor: checked ? 'rgb(var(--paper-rgb))' : 'rgb(var(--ink-rgb))',
                  }}
                >
                  {opt.splitBg && (
                    <span
                      className="absolute right-0 top-0 bottom-0 w-1/2"
                      style={{ backgroundColor: opt.splitBg }}
                    />
                  )}
                  <span
                    className="relative w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: opt.swatchInk }}
                  />
                </span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Snowfall Toggle (off by default, disabled under prefers-reduced-motion) */}
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
            <Snowflake className="w-3.5 h-3.5 text-accentBlue shrink-0" aria-hidden="true" />
            <span>Snowfall</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={snowEnabled && !prefersReducedMotion}
            aria-label="Snowfall"
            disabled={prefersReducedMotion}
            onClick={() => setSnowEnabled(!snowEnabled)}
            title={
              prefersReducedMotion
                ? 'Disabled because Reduced Motion is enabled'
                : 'Toggle decorative hand-cut snowfall'
            }
            className={`px-2.5 py-1 rounded-md border text-xs font-mono font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentRed focus-visible:outline-offset-1 ${
              prefersReducedMotion
                ? 'border-ink/25 bg-paper2 text-dim opacity-60 cursor-not-allowed'
                : snowEnabled
                ? 'border-accentBlue bg-accentBlue text-paper'
                : 'border-ink/35 bg-paper text-dim hover:text-ink hover:bg-paper2'
            }`}
          >
            {prefersReducedMotion ? 'Off (Reduced motion)' : snowEnabled ? 'On' : 'Off'}
          </button>
        </div>
        {prefersReducedMotion && (
          <p className="text-[11px] text-dim leading-snug">
            Snowfall disabled because Reduced Motion is enabled in your OS settings.
          </p>
        )}
      </div>
    </div>
  );
};
