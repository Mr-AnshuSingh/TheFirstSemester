'use client';

import React, { useEffect, useState } from 'react';

const svgCache = new Map<string, string>();

interface ThemedNotesSvgProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Loads local static note SVGs inline so CSS theme tokens (--ink, --paper, --red, --teal)
 * recolor diagrams smoothly in Winter & Paper without editing source files.
 */
export const ThemedNotesSvg: React.FC<ThemedNotesSvgProps> = ({
  src,
  alt,
  className = 'w-full h-auto block mx-auto rounded',
}) => {
  const [svgMarkup, setSvgMarkup] = useState<string | null>(() => svgCache.get(src) || null);

  useEffect(() => {
    let active = true;
    const cached = svgCache.get(src);
    if (cached) {
      setSvgMarkup(cached);
      return;
    }
    if (!src.startsWith('/notes/diagrams/') || !src.endsWith('.svg')) return;

    fetch(src)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('SVG fetch failed'))))
      .then((raw) => {
        const trimmed = raw.trim();
        if (!trimmed.startsWith('<svg') && !trimmed.includes('<svg')) return;
        const clean = trimmed.replace(/^<\?xml[^>]*>\s*/i, '');
        svgCache.set(src, clean);
        if (active) setSvgMarkup(clean);
      })
      .catch(() => {
        // Fallback smoothly to <img>
      });

    return () => {
      active = false;
    };
  }, [src]);

  if (svgMarkup) {
    return (
      <div
        role="img"
        aria-label={alt || 'Engineering diagram'}
        className={`midsem-diagram-svg [&_svg]:w-full [&_svg]:h-auto [&_svg]:block [&_svg]:mx-auto [&_svg]:rounded ${className}`}
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt || 'Engineering diagram'} className={className} />
  );
};
