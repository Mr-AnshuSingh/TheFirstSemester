'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Snowflake } from 'lucide-react';
import { ThemePreference, useTheme } from './ThemeProvider';

export interface WinterDirectButtonProps {
  compact?: boolean;
}

const QUICK_THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'paper', label: 'Paper' },
  { value: 'winter', label: 'Winter' },
  { value: 'system-season', label: 'Auto' },
];

export const WinterDirectButton: React.FC<WinterDirectButtonProps> = ({ compact = false }) => {
  const {
    themePref,
    resolvedTheme,
    setThemePref,
    snowEnabled,
    snowIntensity,
    setSnowIntensity,
    prefersReducedMotion,
    triggerWinterTransition,
  } = useTheme();

  const [open, setOpen] = useState<boolean>(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const isWinter = resolvedTheme === 'winter';

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const handleDirectFreezeClick = () => {
    setOpen(false);
    triggerWinterTransition('toggle', true);
  };

  return (
    <div ref={wrapRef} className="relative inline-flex items-center shrink-0">
      <div
        className={`inline-flex items-center rounded-full border-[1.5px] border-ink overflow-visible transition-colors ${
          isWinter
            ? 'winter-snowcap bg-ink text-paper shadow-xs'
            : 'bg-paper text-ink hover:bg-paper2'
        }`}
      >
        {/* 1-Click Direct Frost / Winter Toggle Button */}
        <button
          type="button"
          data-testid="winter-direct-btn"
          aria-pressed={isWinter}
          onClick={handleDirectFreezeClick}
          title={
            isWinter
              ? 'Switch back to Paper look with frost shatter'
              : 'Freeze the page and let it snow (Winter look)'
          }
          className={`inline-flex items-center gap-1.5 font-semibold text-xs md:text-sm rounded-l-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentRed ${
            compact ? 'px-2.5 py-1.5 min-h-[38px]' : 'px-2.5 py-1'
          }`}
        >
          <Snowflake
            className={`w-3.5 h-3.5 shrink-0 ${
              isWinter ? 'text-[var(--chip-active-num)]' : 'text-accentBlue'
            }`}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">{isWinter ? 'Winter On' : 'Winter'}</span>
        </button>

        {/* Attached Popover Caret for Snowfall Intensity Slider & Look Menu */}
        <button
          type="button"
          data-testid="winter-popover-toggle"
          aria-expanded={open}
          aria-haspopup="true"
          aria-label="Winter look and snowfall settings"
          onClick={() => setOpen((v) => !v)}
          title="Winter look & Snowfall settings"
          className={`inline-flex items-center justify-center border-l rounded-r-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentRed ${
            isWinter
              ? 'border-paper/25 hover:bg-paper/15 text-paper'
              : 'border-ink/25 hover:bg-paper3 text-dim hover:text-ink'
          } ${compact ? 'px-2 py-1.5 min-h-[38px]' : 'px-1.5 py-1'}`}
        >
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Photo 2 & 3 Inspired Compact Popover */}
      {open && (
        <div
          role="region"
          aria-label="Winter look controls"
          className="fixed left-3 right-3 top-24 sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-72 rounded-xl border-2 border-ink bg-paper text-ink shadow-sketchy p-3.5 z-50 space-y-3 whitespace-normal"
        >
          <div className="flex items-center justify-between gap-2 border-b border-dashed border-ink/25 pb-2">
            <div className="flex items-center gap-1.5">
              <Snowflake className="w-4 h-4 text-accentBlue" aria-hidden="true" />
              <span className="font-hand text-xl font-bold leading-none">Winter look</span>
            </div>
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-paper2 border border-ink/25 text-ink">
              {isWinter ? 'Active' : 'Paper'}
            </span>
          </div>

          {/* Snowfall Intensity Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <label htmlFor="winter-snowfall-slider" className="text-ink">
                Snowfall
              </label>
              <span className="font-mono text-accentBlue font-bold">
                {prefersReducedMotion
                  ? 'Reduced motion'
                  : !snowEnabled || snowIntensity === 0
                  ? 'Off'
                  : snowIntensity >= 95
                  ? 'Full'
                  : `${snowIntensity}%`}
              </span>
            </div>
            <input
              id="winter-snowfall-slider"
              type="range"
              min={0}
              max={100}
              step={10}
              disabled={prefersReducedMotion}
              value={snowEnabled ? snowIntensity : 0}
              onChange={(e) => setSnowIntensity(Number(e.target.value))}
              className="w-full h-2 rounded-full bg-paper3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <p className="text-[11px] text-dim leading-snug">
              {prefersReducedMotion
                ? 'Disabled because Reduced Motion is enabled in your OS settings.'
                : 'Below Full it snows in showers, with rests in between. Lower is lighter on a phone.'}
            </p>
          </div>

          {/* Primary Freeze / Switch Off Button (Photo 2 & 3 style) */}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              triggerWinterTransition('toggle', true);
            }}
            className="winter-snowcap w-full py-2 px-3 rounded-lg border-2 border-ink bg-ink text-paper font-bold text-xs sm:text-sm hover:opacity-95 transition-opacity"
          >
            {isWinter ? 'Switch the look off' : 'Freeze page & switch look on'}
          </button>

          {/* Quick Theme Mode Strip */}
          <div className="flex items-center justify-between gap-1 pt-1 border-t border-dashed border-ink/20">
            <span className="font-mono text-[11px] uppercase tracking-wider text-dim font-bold">
              Mode
            </span>
            <div className="inline-flex items-center gap-1 rounded-md border border-ink/25 bg-paper2 p-0.5">
              {QUICK_THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setThemePref(opt.value)}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors ${
                    themePref === opt.value
                      ? 'bg-ink text-paper'
                      : 'text-dim hover:text-ink hover:bg-paper3'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
