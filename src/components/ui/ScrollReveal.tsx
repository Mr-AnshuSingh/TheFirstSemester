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

    const checkReveal = () => {
      const r = el.getBoundingClientRect();
      if (r.top <= window.innerHeight + 40) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkReveal()) {
      return;
    }

    setRevealed(false);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 40) {
            setRevealed(true);
            cleanup();
            break;
          }
        }
      },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.01 }
    );

    const onScroll = () => {
      if (checkReveal()) {
        cleanup();
      }
    };

    const cleanup = () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };

    io.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    return cleanup;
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
        const delayMs = Math.min(wordCounter * 12, 96);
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
