'use client';

import React, { useEffect, useRef, useState } from 'react';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

function useRevealOnScroll(resetKey?: string | number) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (reduced || typeof IntersectionObserver === 'undefined' || !el) {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    const isNearOrAboveFold = rect.top <= window.innerHeight * 0.96;
    setRevealed(false);

    if (isNearOrAboveFold) {
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setRevealed(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (raf2) window.cancelAnimationFrame(raf2);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setRevealed(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -16px 0px', threshold: 0.01 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduced, resetKey]);

  return { ref, revealed: revealed || reduced };
}

interface ScrollRevealTextProps {
  text: string;
  resetKey?: string | number;
  className?: string;
}

/**
 * ReactBits-inspired ScrollReveal word-by-word text animation:
 * smoothly unblurs, brightens, and rises into place as the heading scrolls into view.
 */
export const ScrollRevealText: React.FC<ScrollRevealTextProps> = ({
  text,
  resetKey,
  className = '',
}) => {
  const { ref, revealed } = useRevealOnScroll(resetKey);
  const words = text.split(/(\s+)/);
  let wordCounter = 0;

  return (
    <span
      ref={ref as React.RefObject<HTMLSpanElement>}
      data-revealed={revealed ? 'true' : 'false'}
      className={`rb-scroll-reveal ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      {words.map((token, idx) => {
        if (/^\s+$/.test(token)) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }
        const delayMs = Math.min(wordCounter * 20, 180);
        wordCounter += 1;
        return (
          <span
            key={idx}
            className="rb-scroll-word"
            style={{ transitionDelay: revealed ? `${delayMs}ms` : '0ms' }}
          >
            {token}
          </span>
        );
      })}
    </span>
  );
};

interface ScrollRevealCardProps extends React.HTMLAttributes<HTMLDivElement> {
  resetKey?: string | number;
}

/**
 * ReactBits-inspired smooth card reveal wrapper on scroll for topic cards & exam blocks.
 */
export const ScrollRevealCard: React.FC<ScrollRevealCardProps> = ({
  resetKey,
  className = '',
  children,
  ...rest
}) => {
  const { ref, revealed } = useRevealOnScroll(resetKey);

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      className={`rb-scroll-card ${revealed ? 'is-revealed' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
