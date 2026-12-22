'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ChevronRight, Snowflake, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export const WINTER_HINT_STORAGE_KEY = 'thefirstsemester.xmasHint.v1';

interface WinterDirectButtonProps {
  compact?: boolean;
}

/**
 * Single 36x36 navbar snowflake button matching reanime.cz:
 * - When OFF: 1 click triggers Freeze & Shatter reveal into Winter Look + Snowfall
 *   (plus a dismissible 2.5s "WINTER LOOK / Try it >" hint callout on first visit).
 * - When ON: subtle frost halo; click opens compact 272px popover with
 *   Snowfall intensity slider (Off / % / Full) and "Switch the look off".
 */
export const WinterDirectButton: React.FC<WinterDirectButtonProps> = ({ compact = false }) => {
  const {
    resolvedTheme,
    snowEnabled,
    snowIntensity,
    setSnowIntensity,
    prefersReducedMotion,
    transitionPhase,
    triggerWinterTransition,
  } = useTheme();

  const [popOpen, setPopOpen] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [panelPos, setPanelPos] = useState<{ top: number; left: number; beakLeft: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const sliderId = useId();

  const computePanelPos = useCallback((panelWidth: number) => {
    if (typeof window === 'undefined') return null;
    const rect = btnRef.current?.getBoundingClientRect() ?? wrapRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const margin = 12;
    const w = Math.min(panelWidth, window.innerWidth - margin * 2);
    const left = Math.round(
      Math.max(margin, Math.min(rect.right - w, window.innerWidth - w - margin))
    );
    const top = Math.round(rect.bottom + 10);
    const btnCenter = rect.left + rect.width / 2;
    const beakLeft = Math.round(Math.max(14, Math.min(w - 26, btnCenter - left - 6)));
    return { top, left, beakLeft };
  }, []);

  useEffect(() => {
    if ((!popOpen && !showTip) || typeof window === 'undefined') return;
    const width = popOpen ? 272 : 254;
    const sync = () => setPanelPos(computePanelPos(width));
    sync();
    window.addEventListener('resize', sync, { passive: true });
    window.addEventListener('scroll', sync, { passive: true });
    return () => {
      window.removeEventListener('resize', sync);
      window.removeEventListener('scroll', sync);
    };
  }, [popOpen, showTip, computePanelPos]);

  const isWinter = resolvedTheme === 'winter';
  const isBusy = transitionPhase !== 'idle';

  const markHintSeen = useCallback(() => {
    setShowTip(false);
    try {
      localStorage.setItem(WINTER_HINT_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('thefirstsemester:xmas-hint-seen'));
    }
  }, []);

  // Show promo tooltip once after 2500ms if starting in Paper look
  useEffect(() => {
    if (isWinter || isBusy || compact) {
      setShowTip(false);
      return;
    }

    let seen = false;
    try {
      seen = localStorage.getItem(WINTER_HINT_STORAGE_KEY) === '1';
    } catch {
      seen = false;
    }
    if (seen) return;

    const timer = window.setTimeout(() => {
      setShowTip(true);
    }, 2500);

    const onSeen = () => setShowTip(false);
    window.addEventListener('thefirstsemester:xmas-hint-seen', onSeen);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('thefirstsemester:xmas-hint-seen', onSeen);
    };
  }, [isWinter, isBusy, compact]);

  // Close popover when leaving Winter look
  useEffect(() => {
    if (!isWinter) {
      setPopOpen(false);
    }
  }, [isWinter]);

  // Outside click and Escape handling for popover
  useEffect(() => {
    if (!popOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setPopOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPopOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [popOpen]);

  const getClickOrigin = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return undefined;
    return {
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
    };
  };

  const handleMainClick = () => {
    if (isBusy) return;
    if (!isWinter) {
      markHintSeen();
      triggerWinterTransition('winter', true, getClickOrigin());
      return;
    }
    setPanelPos(computePanelPos(272));
    setPopOpen((prev) => !prev);
  };

  const handleTryIt = () => {
    if (isBusy || isWinter) return;
    markHintSeen();
    triggerWinterTransition('winter', true, getClickOrigin());
  };

  const handleSwitchOff = () => {
    if (isBusy) return;
    setPopOpen(false);
    triggerWinterTransition('paper', true, getClickOrigin());
  };

  const displayIntensity = snowEnabled ? snowIntensity : 0;
  const readout =
    displayIntensity <= 0 ? 'Off' : displayIntensity >= 100 ? 'Full' : `${displayIntensity}%`;

  return (
    <div
      ref={wrapRef}
      className={['xt-wrap', compact ? 'xt-compact' : ''].filter(Boolean).join(' ')}
    >
      <button
        ref={btnRef}
        type="button"
        data-testid="winter-direct-btn"
        onClick={handleMainClick}
        aria-pressed={isWinter}
        aria-expanded={isWinter ? popOpen : undefined}
        aria-haspopup={isWinter ? 'dialog' : undefined}
        aria-busy={isBusy}
        aria-label={
          isWinter
            ? 'Winter look is active — open snowfall and look controls'
            : 'Apply Winter look and freeze the page'
        }
        title={isWinter ? 'Winter look (click to adjust or switch off)' : 'Try Winter look'}
        className={['xt', isWinter ? 'xt-on' : ''].filter(Boolean).join(' ')}
      >
        {isWinter && <span aria-hidden="true" className="xt-halo" />}
        <Snowflake
          className="xt-svg"
          size={compact ? 16 : 18}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </button>

      {showTip && !isWinter && !isBusy && panelPos && (
        <div
          role="status"
          data-testid="winter-promo-tip"
          className="xt-tip"
          style={
            {
              top: `${panelPos.top}px`,
              left: `${panelPos.left}px`,
              '--xt-beak-left': `${panelPos.beakLeft}px`,
            } as React.CSSProperties
          }
        >
          <div aria-hidden="true" className="xt-tip-beak" />
          <div className="xt-tip-sheet">
            <div className="xt-tip-row">
              <span className="xt-tip-tag">WINTER LOOK</span>
              <button type="button" onClick={handleTryIt} className="xt-tip-try">
                <span>Try it</span>
                <ChevronRight size={13} strokeWidth={2.4} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={markHintSeen}
                aria-label="Dismiss Winter look hint"
                className="xt-tip-close"
              >
                <X size={13} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
            <p className="xt-tip-msg">Freeze the page and let it snow.</p>
          </div>
        </div>
      )}

      {popOpen && isWinter && panelPos && (
        <div
          role="dialog"
          aria-label="Winter look settings"
          data-testid="winter-popover-menu"
          className="xt-pop"
          style={{
            top: `${panelPos.top}px`,
            left: `${panelPos.left}px`,
          }}
        >
          <div className="xt-pop-head">
            <span className="xt-pop-head-title">
              <Snowflake className="xt-pop-icon" size={18} strokeWidth={2.1} aria-hidden="true" />
              <span className="xt-pop-title">Winter look</span>
            </span>
          </div>

          <div className="xt-pop-block">
            <div className="xt-pop-row">
              <label htmlFor={sliderId} className="xt-pop-label">
                Snowfall
              </label>
              <span data-testid="winter-snowfall-readout" className="xt-pop-val">
                {readout}
              </span>
            </div>

            <input
              id={sliderId}
              data-testid="winter-snowfall-slider"
              type="range"
              min={0}
              max={100}
              step={5}
              value={displayIntensity}
              disabled={prefersReducedMotion}
              onChange={(e) => setSnowIntensity(Number(e.target.value))}
              aria-label="Snowfall intensity"
              className="xt-range"
              style={{ '--xt-fill': `${displayIntensity}%` } as React.CSSProperties}
            />

            <p className="xt-pop-note">
              {prefersReducedMotion
                ? 'Reduced motion is active on your device, so snowfall animation is paused.'
                : 'Below Full it snows in showers, with rests in between. Lower is lighter on a phone.'}
            </p>
          </div>

          <button
            type="button"
            data-testid="winter-switch-off-btn"
            onClick={handleSwitchOff}
            className="xt-off-btn"
          >
            Switch the look off
          </button>
        </div>
      )}
    </div>
  );
};
