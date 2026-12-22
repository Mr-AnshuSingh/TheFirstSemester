'use client';

import React, { useEffect } from 'react';
import { ResolvedTheme, TransitionPhase } from './ThemeProvider';
import { buildSnowCapDataUri } from './winterEffects';

interface SnowCapsControllerProps {
  resolvedTheme: ResolvedTheme;
  transitionPhase: TransitionPhase;
}

const EXCLUDED_SELECTOR =
  '.xo, .xs, .xt-wrap, .xf-cap, [data-no-snow], [role="tablist"], [role="menu"], [role="listbox"], #subs, video, iframe';
const EXCLUDED_ROLES = new Set([
  'tab',
  'switch',
  'checkbox',
  'radio',
  'menuitem',
  'option',
  'combobox',
]);

/**
 * Dynamically drapes procedural Catmull-Rom SVG snow caps (.xf-cap) onto
 * qualifying filled & outlined buttons/links when Winter look is active,
 * mirroring reanime.cz's startSnowCaps engine without breaking layout.
 */
export const SnowCapsController: React.FC<SnowCapsControllerProps> = ({
  resolvedTheme,
  transitionPhase,
}) => {
  useEffect(() => {
    const cleanAll = () => {
      document.querySelectorAll('.xf-cap').forEach((el) => el.remove());
      document.querySelectorAll<HTMLElement>('[data-xf-touched]').forEach((el) => {
        const origOverflow = el.getAttribute('data-xf-orig-overflow');
        const origPos = el.getAttribute('data-xf-orig-pos');
        if (origOverflow !== null) el.style.overflow = origOverflow;
        else el.style.removeProperty('overflow');
        if (origPos !== null) el.style.position = origPos;
        else el.style.removeProperty('position');
        el.removeAttribute('data-xf-touched');
        el.removeAttribute('data-xf-orig-overflow');
        el.removeAttribute('data-xf-orig-pos');
      });
    };

    if (resolvedTheme !== 'winter' || transitionPhase !== 'idle') {
      if (resolvedTheme !== 'winter') {
        cleanAll();
      }
      return;
    }

    let rafId = 0;

    const decorateAll = () => {
      const candidates = document.querySelectorAll<HTMLElement>('button, a[href], [role="button"]');
      candidates.forEach((el) => {
        if (el.closest(EXCLUDED_SELECTOR)) return;
        const role = el.getAttribute('role');
        if (role && EXCLUDED_ROLES.has(role)) return;
        if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') return;

        const rect = el.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        if (w < 42 || w > 640 || h < 28 || h > 72) return;

        const text = (el.textContent || '').trim();
        if (text.length > 42) return;
        // Skip numeric-only pager dots (e.g. step numbers 1 2 3)
        if (/^\d+$/.test(text)) return;

        const cs = getComputedStyle(el);
        const tlRadius = parseFloat(cs.borderTopLeftRadius) || 0;
        if (tlRadius >= h * 0.45 && w <= h * 1.45) return; // Skip circular buttons

        // Qualify button if it's clearly bordered or distinctly filled
        const parseAlpha = (color: string) => {
          if (!color || color === 'transparent') return 0;
          const m = color.match(/rgba?\(\s*[\d.]+[\s,]+[\d.]+[\s,]+[\d.]+(?:[\s,/]+([\d.]+))?/);
          return m ? (m[1] !== undefined ? parseFloat(m[1]) : 1) : 0;
        };
        const hasVisibleBorder =
          (parseFloat(cs.borderTopWidth) || 0) >= 1 &&
          cs.borderTopStyle !== 'none' &&
          parseAlpha(cs.borderTopColor) > 0.05;
        const bgAlpha = parseAlpha(cs.backgroundColor);
        const isFilled = bgAlpha >= 0.75;

        if (!hasVisibleBorder && !isFilled) return;

        const rise = Math.max(6, Math.min(11, Math.round(h * 0.24)));
        const existing = el.querySelector<HTMLElement>(':scope > .xf-cap');
        const roundW = Math.round(w);
        if (existing && Number(existing.getAttribute('data-xf-w')) === roundW) {
          return;
        }

        if (!el.hasAttribute('data-xf-touched')) {
          el.setAttribute('data-xf-touched', '1');
          if (cs.position === 'static') {
            el.setAttribute('data-xf-orig-pos', el.style.position || '');
            el.style.position = 'relative';
          }
          if (cs.overflow === 'hidden') {
            el.setAttribute('data-xf-orig-overflow', el.style.overflow || '');
            el.style.overflow = 'visible';
          }
        }

        if (existing) existing.remove();
        const cap = document.createElement('i');
        cap.className = 'xf-cap';
        cap.setAttribute('aria-hidden', 'true');
        cap.setAttribute('data-xf-w', String(roundW));
        const seedKey = `${text}|${el.getAttribute('aria-label') || ''}|${roundW}`;
        cap.style.top = `-${Math.round(rise * 0.72)}px`;
        cap.style.left = tlRadius > 8 ? '3px' : '-2px';
        cap.style.right = tlRadius > 8 ? '3px' : '-2px';
        cap.style.height = `${rise + 5}px`;
        cap.style.backgroundImage = buildSnowCapDataUri(w, rise, seedKey);
        el.appendChild(cap);
      });
    };

    const schedule = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(decorateAll);
    };

    schedule();
    const mo = new MutationObserver((mutations) => {
      const onlyCaps = mutations.every(
        (m) => m.target instanceof HTMLElement && m.target.classList.contains('xf-cap')
      );
      if (!onlyCaps) schedule();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      mo.disconnect();
      ro.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [resolvedTheme, transitionPhase]);

  return null;
};
