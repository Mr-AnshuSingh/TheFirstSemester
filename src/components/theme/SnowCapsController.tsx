'use client';

import React, { useEffect } from 'react';
import { ResolvedTheme, TransitionPhase } from './ThemeProvider';
import { buildSnowCapDataUri } from './winterEffects';

interface SnowCapsControllerProps {
  resolvedTheme: ResolvedTheme;
  transitionPhase: TransitionPhase;
}

const EXCLUDED_SELECTOR =
  '.xo, .xs, .xt-wrap, .xf-cap, .logo-snow-cap, .midsem-skip-link, .sr-only, [aria-hidden="true"], [data-no-snow], [role="tablist"], [role="menu"], [role="listbox"], [role="dialog"], [role="alertdialog"], #subs, #practical-tabs, #units, #stage, #live-dock, #tabbody, #modal, #nmodal, .topic-card, .fm, .wk, .hk, .midsem-shell main, [aria-label*="3-step"], [aria-label="Mobile quick actions"], [data-testid="next-sitting-card"], .midsem-shell [aria-expanded], video, iframe';

const EXCLUDED_ROLES = new Set([
  'tab',
  'switch',
  'checkbox',
  'radio',
  'menuitem',
  'option',
  'combobox',
]);

interface CapCandidate {
  el: HTMLElement;
  w: number;
  h: number;
  rise: number;
  insetPx: number;
  seedKey: string;
}

function parseCornerRadius(raw: string): number {
  const parts = raw.trim().split(/\s+/).map((v) => parseFloat(v) || 0);
  if (parts.length === 0) return 0;
  if (parts.length === 1) return parts[0];
  return Math.min(parts[0], parts[1]);
}

function parseAlpha(color: string): number {
  if (!color || color === 'transparent') return 0;
  const m = color.match(/rgba?\(\s*[\d.]+[\s,]+[\d.]+[\s,]+[\d.]+(?:[\s,/]+([\d.]+))?/);
  return m ? (m[1] !== undefined ? parseFloat(m[1]) : 1) : 0;
}

function hasScrollableOrFixedDockAncestor(el: HTMLElement): boolean {
  let cur = el.parentElement;
  while (cur && cur !== document.body) {
    const cs = getComputedStyle(cur);
    if (
      cs.overflowX === 'auto' ||
      cs.overflowX === 'scroll' ||
      cs.overflowY === 'auto' ||
      cs.overflowY === 'scroll'
    ) {
      return true;
    }
    if (cs.position === 'fixed') {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

/**
 * Dynamically drapes procedural Catmull-Rom SVG snow caps (.xf-cap) onto
 * qualifying standalone rectangular/soft-rounded buttons when Winter look is active.
 * Batches DOM reads before DOM writes (zero layout thrashing) and excludes
 * scroll strips, bottom bars, skip links, full-pill shapes, and wrapped neighbors.
 */
export const SnowCapsController: React.FC<SnowCapsControllerProps> = ({
  resolvedTheme,
  transitionPhase,
}) => {
  useEffect(() => {
    const cleanAll = () => {
      document.querySelectorAll('.xf-cap').forEach((el) => el.remove());
      document.querySelectorAll<HTMLElement>('[data-xf-touched]').forEach((el) => {
        const origPos = el.getAttribute('data-xf-orig-pos');
        if (origPos !== null) el.style.position = origPos;
        else el.style.removeProperty('position');
        el.removeAttribute('data-xf-touched');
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
    let debounceTimer: number | null = null;

    const decorateAll = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const raw = document.querySelectorAll<HTMLElement>('button, a[href], [role="button"]');

      // PASS 1 (Read-only): measure geometry & styles cleanly without mutating DOM
      const acceptedByParent = new Map<HTMLElement | null, DOMRect[]>();
      const validSet = new Set<HTMLElement>();
      const toApply: CapCandidate[] = [];

      raw.forEach((el) => {
        if (el.closest(EXCLUDED_SELECTOR)) return;
        const role = el.getAttribute('role');
        if (role && EXCLUDED_ROLES.has(role)) return;
        if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') return;

        const rect = el.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        if (w < 46 || w > 520 || h < 28 || h > 64) return;
        if (rect.left < 2 || rect.right > vw - 2 || rect.top < 10 || rect.bottom > vh) return;

        const text = (el.textContent || '').trim();
        if (text.length > 36) return;
        if (/^\d+$/.test(text)) return;

        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.25) {
          return;
        }
        // Do not alter overflow on elements that intentionally clip content
        if (cs.overflow === 'hidden' || cs.overflowX === 'hidden' || cs.overflowY === 'hidden') {
          return;
        }

        const tlRadius = parseCornerRadius(cs.borderTopLeftRadius);
        const trRadius = parseCornerRadius(cs.borderTopRightRadius);
        // Skip circles and full rounded-full pills where straight snow caps overhang rounded corners
        if (tlRadius > 14 || trRadius > 14 || (tlRadius >= h * 0.42 && w <= h * 1.5)) {
          return;
        }

        const hasVisibleBorder =
          (parseFloat(cs.borderTopWidth) || 0) >= 1 &&
          cs.borderTopStyle !== 'none' &&
          parseAlpha(cs.borderTopColor) > 0.05;
        const bgAlpha = parseAlpha(cs.backgroundColor);
        if (!hasVisibleBorder && bgAlpha < 0.75) return;

        if (hasScrollableOrFixedDockAncestor(el)) return;

        // Avoid stacked lower rows where cap would collide with button directly above
        const parent = el.parentElement;
        const siblings = acceptedByParent.get(parent) || [];
        const collidesAbove = siblings.some(
          (prev) =>
            prev.bottom > rect.top - 9 &&
            prev.left < rect.right &&
            prev.right > rect.left &&
            Math.abs(prev.top - rect.top) > 4
        );
        if (collidesAbove) return;

        // Avoid connected segmented button groups touching horizontally (gap <= 2px)
        const touchesSibling = siblings.some(
          (prev) =>
            Math.abs(prev.top - rect.top) <= 4 &&
            (Math.abs(rect.left - prev.right) <= 2 || Math.abs(prev.left - rect.right) <= 2)
        );
        if (touchesSibling) return;

        siblings.push(rect);
        acceptedByParent.set(parent, siblings);
        validSet.add(el);

        const rise = Math.max(5, Math.min(8, Math.round(h * 0.2)));
        const maxR = Math.max(tlRadius, trRadius);
        const insetPx = maxR >= 4 ? Math.max(1, Math.round(maxR * 0.55)) : 0;
        const seedKey = `${text}|${el.getAttribute('aria-label') || ''}|${Math.round(w)}`;

        toApply.push({ el, w, h, rise, insetPx, seedKey });
      });

      // PASS 2 (Write-only): remove stale caps no longer qualifying, apply missing/resized caps
      document.querySelectorAll<HTMLElement>('.xf-cap').forEach((cap) => {
        const p = cap.parentElement;
        if (!p || !validSet.has(p)) {
          cap.remove();
        }
      });

      for (const item of toApply) {
        const { el, w, rise, insetPx, seedKey } = item;
        const roundW = Math.round(w);
        const existing = el.querySelector<HTMLElement>(':scope > .xf-cap');
        if (existing && Number(existing.getAttribute('data-xf-w')) === roundW) {
          continue;
        }

        if (!el.hasAttribute('data-xf-touched')) {
          el.setAttribute('data-xf-touched', '1');
          const csPos = getComputedStyle(el).position;
          if (csPos === 'static') {
            el.setAttribute('data-xf-orig-pos', el.style.position || '');
            el.style.position = 'relative';
          }
        }

        if (existing) existing.remove();
        const cap = document.createElement('i');
        cap.className = 'xf-cap';
        cap.setAttribute('aria-hidden', 'true');
        cap.setAttribute('data-xf-w', String(roundW));
        cap.style.top = `-${Math.round(rise * 0.65)}px`;
        cap.style.left = `${insetPx}px`;
        cap.style.right = `${insetPx}px`;
        cap.style.height = `${rise + 4}px`;
        cap.style.backgroundImage = buildSnowCapDataUri(Math.max(24, w - insetPx * 2), rise, seedKey);
        el.appendChild(cap);
      }
    };

    const schedule = () => {
      if (debounceTimer !== null) {
        window.clearTimeout(debounceTimer);
      }
      debounceTimer = window.setTimeout(() => {
        debounceTimer = null;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(decorateAll);
      }, 110);
    };

    // Initial run immediately on frame 1
    rafId = requestAnimationFrame(decorateAll);

    const isCapNode = (node: Node) =>
      node instanceof HTMLElement && node.classList.contains('xf-cap');

    const mo = new MutationObserver((mutations) => {
      const onlyCaps = mutations.every((m) => {
        if (m.target instanceof HTMLElement && m.target.classList.contains('xf-cap')) {
          return true;
        }
        const addedAllCaps =
          m.addedNodes.length > 0 && Array.from(m.addedNodes).every(isCapNode);
        const removedAllCaps =
          m.removedNodes.length > 0 && Array.from(m.removedNodes).every(isCapNode);
        return (
          (addedAllCaps || m.addedNodes.length === 0) &&
          (removedAllCaps || m.removedNodes.length === 0) &&
          (addedAllCaps || removedAllCaps)
        );
      });
      if (!onlyCaps) schedule();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      if (rafId) cancelAnimationFrame(rafId);
      mo.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [resolvedTheme, transitionPhase]);

  return null;
};
