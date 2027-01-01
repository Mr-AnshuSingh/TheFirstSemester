'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

/**
 * Automatically upgrades key syllabus mathematical expressions in `k` and `WORKED`
 * (such as Rank, Gamma, Beta, curl/divergence, Maxwell's equations, Schrödinger, etc.)
 * into crisp KaTeX mathematical typography while preserving readable surrounding prose.
 */
const MATH_REPLACEMENTS: [RegExp, string][] = [
  [/\|A − λI\| = 0/g, '$\\det(A - \\lambda I) = 0$'],
  [/P⁻¹AP = D/g, '$P^{-1}AP = D$'],
  [/r\(A\) = r\(\[A\|B\]\)/g, '$\\text{Rank}(A) = \\text{Rank}([A\\,|\\,B])$'],
  [/\(uv\)ₙ = Σ ⁿCᵣ uₙ₋ᵣ vᵣ/g, '$(uv)_n = \\sum_{r=0}^{n} \\binom{n}{r} u_{n-r} v_r$'],
  [/f′\(c\) = \[f\(b\) − f\(a\)\]\/\(b − a\)/g, "$f'(c) = \\frac{f(b) - f(a)}{b - a}$"],
  [/κ = y₂ \/ \(1 \+ y₁²\)\^\(3\/2\)/g, '$\\kappa = \\frac{y_2}{(1 + y_1^2)^{3/2}}$'],
  [/x·fₓ \+ y·f_y = n·f/g, '$x\\frac{\\partial f}{\\partial x} + y\\frac{\\partial f}{\\partial y} = nf$'],
  [/x²fₓₓ \+ 2xy·fₓᵧ \+ y²f_yy = n\(n−1\)f/g, '$x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$'],
  [/rt − s²/g, '$rt - s^2$'],
  [/d\/dx ∫ₐ₍ₓ₎\^b₍ₓ₎ f\(x,t\)dt = ∫ ∂f\/∂x dt \+ f\(x,b\)·b′ − f\(x,a\)·a′/g, '$\\frac{d}{dx}\\int_{a(x)}^{b(x)} f(x,t)\\,dt = \\int_{a}^{b} \\frac{\\partial f}{\\partial x}\\,dt + f(x,b)b^\\prime - f(x,a)a^\\prime$'],
  [/dV = r² sinθ dr dθ dφ/g, '$dV = r^2 \\sin\\theta\\,dr\\,d\\theta\\,d\\phi$'],
  [/Γ\(n\+1\) = nΓ\(n\); Γ\(½\) = √π; Γ\(n\+1\) = n!/g, '$\\Gamma(n+1) = n\\Gamma(n),\\; \\Gamma(\\tfrac{1}{2}) = \\sqrt{\\pi},\\; \\Gamma(n+1) = n!$'],
  [/B\(m,n\) = Γ\(m\)Γ\(n\)\/Γ\(m\+n\) = 2∫₀\^\(π\/2\) sin\^\(2m−1\)θ cos\^\(2n−1\)θ dθ/g, '$B(m,n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)} = 2\\int_0^{\\pi/2} \\sin^{2m-1}\\theta\\cos^{2n-1}\\theta\\,d\\theta$'],
  [/∇·\(∇×F\) = 0 and ∇×\(∇φ\) = 0/g, '$\\nabla \\cdot (\\nabla \\times \\mathbf{F}) = 0 \\text{ and } \\nabla \\times (\\nabla \\phi) = \\mathbf{0}$'],
  [/∮\(P dx \+ Q dy\) = ∬\(∂Q\/∂x − ∂P\/∂y\) dA/g, '$\\oint_C (P\\,dx + Q\\,dy) = \\iint_R \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA$'],
  [/∮F·dr = ∬\(∇×F\)·n̂ dS/g, '$\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F})\\cdot \\hat{\\mathbf{n}}\\,dS$'],
  [/∯F·n̂ dS = ∭∇·F dV/g, '$\\oiint_S \\mathbf{F}\\cdot \\hat{\\mathbf{n}}\\,dS = \\iiint_V (\\nabla \\cdot \\mathbf{F})\\,dV$'],
  [/Dₙ² = 4nλR/g, '$D_n^2 = 4n\\lambda R$'],
  [/A₂₁\/B₂₁ = 8πhν³\/c³/g, '$\\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}$'],
  [/NA = √\(n₁² − n₂²\)/g, '$\\text{NA} = \\sqrt{n_1^2 - n_2^2}$'],
  [/∮E·dA = q\/ε₀; ∮B·dA = 0; ∮E·dl = −dΦB\/dt; ∮B·dl = μ₀\(I \+ ε₀ dΦE\/dt\)/g, '$\\oint \\mathbf{E}\\cdot d\\mathbf{A} = \\frac{q}{\\varepsilon_0},\\; \\oint \\mathbf{B}\\cdot d\\mathbf{A} = 0,\\; \\oint \\mathbf{E}\\cdot d\\mathbf{l} = -\\frac{d\\Phi_B}{dt},\\; \\oint \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0\\left(I + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)$'],
  [/Δx · Δp ≥ ħ\/2/g, '$\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}$'],
  [/Eₙ = n²h²\/\(8mL²\), ψₙ = √\(2\/L\) sin\(nπx\/L\)/g, '$E_n = \\frac{n^2 h^2}{8mL^2},\\; \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$'],
  [/E = 4\.44 f N Φm/g, '$E_{\\text{rms}} = 4.44\\,f\\,N\\,\\Phi_m$'],
  [/v_L = L \(di\/dt\)/g, '$v_L = L\\,\\frac{di}{dt}$'],
  [/i_C = C \(dv\/dt\)/g, '$i_C = C\\,\\frac{dv}{dt}$'],
  [/N_s = 120f\/P/g, '$N_s = \\frac{120f}{P}$'],
  [/s = \(N_s [−-] N\)\/N_s/g, '$s = \\frac{N_s - N}{N_s}$'],
  [/E_b = V [−-] I_aR_a/g, '$E_b = V - I_a R_a$'],
  [/\(V_no-load [−-] V_full-load\)\/V_no-load/g, '$\\frac{V_{\\text{no-load}} - V_{\\text{full-load}}}{V_{\\text{no-load}}}$'],
  [/f\(n\) = g\(n\) \+ h\(n\)/g, '$f(n) = g(n) + h(n)$'],
  [/P\(A\|B\) = P\(B\|A\)·P\(A\)\/P\(B\)/g, '$P(A\\mid B) = \\frac{P(B\\mid A)P(A)}{P(B)}$'],
];

const MATH_FUNCS_AND_UNITS = new Set([
  'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'sinh', 'cosh', 'tanh',
  'log', 'ln', 'exp', 'det', 'dim', 'ker', 'max', 'min', 'lim', 'sup', 'inf', 'gcd', 'lcm', 'deg', 'arg', 'rank', 'div', 'curl',
  'dx', 'dy', 'dz', 'dt', 'dr', 'ds', 'da', 'db', 'dc', 'dn', 'dp', 'dq', 'du', 'dv', 'dw',
  'const', 'var', 'cov', 'diag', 'sgn', 'span',
  'khz', 'mhz', 'ghz', 'ev', 'mev', 'gev', 'var', 'rms', 'opt'
]);

export function isPureMathFormula(str: string): boolean {
  if (!str || str.includes('$')) return false;
  if (!/(?:\\(?:frac|begin|boxed|quad|sqrt|int|sum|prod|partial|mathbf|vec|bmatrix|pmatrix|cases|left|right|text|lim|infty|approx|times|cdot|iff|implies|to|nabla|oint|iint|iiint))\b/.test(str)) {
    return false;
  }

  // Strip \text{...}, \mathbf{...}, \mathrm{...}, etc.
  let s = str;
  for (let i = 0; i < 3; i++) {
    s = s.replace(/\\(?:text|mathbf|mathrm|operatorname|mathit|mathsf|mathtt|mathbb|mathcal)\{[^{}]*\}/g, ' ');
  }
  // Strip LaTeX environment delimiters
  s = s.replace(/\\(?:begin|end)\{[a-zA-Z*]+\}/g, ' ');
  // Strip LaTeX command names
  s = s.replace(/\\[a-zA-Z]+/g, ' ');

  // Extract remaining alphabetical words of length >= 3
  const words = s.match(/[a-zA-Z]{3,}/g) || [];
  const nonMathWords = words.filter(w => !MATH_FUNCS_AND_UNITS.has(w.toLowerCase()));

  // Common short English prose words that indicate a sentence rather than a formula
  const hasCommonShortWords = /\b(is|in|on|at|of|by|as|if|or|an|we|so|do|up|no|to|the)\s+[a-zA-Z]/i.test(s);

  if (nonMathWords.length > 0 || hasCommonShortWords) {
    return false;
  }
  return true;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderRichMathHtml(rawText: string | null | undefined): string {
  if (!rawText) return '';
  let processed = String(rawText);

  const KATEX_OPTIONS_DISPLAY = {
    displayMode: true,
    throwOnError: false,
    trust: false,
    macros: { '\\oiint': '\\oint\\!\\oint' },
  };

  const KATEX_OPTIONS_INLINE = {
    displayMode: false,
    throwOnError: false,
    trust: false,
    macros: { '\\oiint': '\\oint\\!\\oint' },
  };

  // 0. If text contains raw LaTeX math commands without $ delimiters,
  // ONLY parse the entire expression directly if it is a pure mathematical formula.
  // Prose sentences with embedded LaTeX will fall through to inline token parsing.
  if (isPureMathFormula(processed)) {
    try {
      const rendered = katex.renderToString(processed.trim(), {
        displayMode: false,
        throwOnError: true,
        trust: false,
        macros: { '\\oiint': '\\oint\\!\\oint' },
      });
      return `<span class="katex-formula-wrapper inline-block overflow-x-auto max-w-full align-middle">${rendered}</span>`;
    } catch {
      // If full string cannot be rendered as a single KaTeX expression, continue to token replacement
    }
  }

  const placeholders: string[] = [];
  const stash = (html: string): string => {
    const id = `___RICH_PH_${placeholders.length}___`;
    placeholders.push(html);
    return id;
  };

  // 1. Display math $$...$$
  processed = processed.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    try {
      return stash(
        `<div class="katex-display my-2 overflow-x-auto text-center">${katex.renderToString(tex.trim(), KATEX_OPTIONS_DISPLAY)}</div>`
      );
    } catch {
      return stash(
        `<div class="font-mono text-sm my-2 text-ink/90 overflow-x-auto">${escapeHtml(tex)}</div>`
      );
    }
  });

  // 2. Syllabus math substitutions
  for (const [pattern, replacement] of MATH_REPLACEMENTS) {
    processed = processed.replace(pattern, replacement);
  }

  // 3. Inline math $...$
  processed = processed.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
    try {
      return stash(katex.renderToString(tex.trim(), KATEX_OPTIONS_INLINE));
    } catch {
      return `$${tex}$`;
    }
  });

  // 4. Any remaining unescaped LaTeX math fragments like \frac{...}{...} or \begin{matrix}
  if (
    /(?:\\(?:frac|begin|boxed|quad|sqrt|int|sum|prod|partial|mathbf|vec|bmatrix|pmatrix|left|right|text|lim|infty|approx|times|cdot|iff|implies|to|nabla|oint|iint|iiint))\b/.test(
      processed
    )
  ) {
    processed = processed.replace(/\\begin\{([a-zA-Z*]+)\}[\s\S]*?\\end\{\1\}/g, (match) => {
      try {
        return stash(katex.renderToString(match.trim(), KATEX_OPTIONS_DISPLAY));
      } catch {
        return match;
      }
    });
    processed = processed.replace(
      /\\frac\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g,
      (match) => {
        try {
          return stash(katex.renderToString(match.trim(), KATEX_OPTIONS_INLINE));
        } catch {
          return match;
        }
      }
    );
    processed = processed.replace(
      /\\(?:to|implies|iff|approx|cdot|times|pm|mp|le|ge|ne|equiv|sim|subset|subseteq|in|notin|cap|cup|land|lor|neg|forall|exists|partial|nabla|infty)\b/g,
      (match) => {
        try {
          return stash(katex.renderToString(match.trim(), KATEX_OPTIONS_INLINE));
        } catch {
          return match;
        }
      }
    );
  }

  // 5. Preserve only strict attribute-free inline formatting tags, then escape all remaining HTML
  processed = processed.replace(
    /<(\/?(?:b|strong|i|em|sub|sup|code)|br\s*\/?)>/gi,
    (_, inner: string) => {
      const lower = inner.toLowerCase();
      if (lower.startsWith('br')) {
        return stash('<br />');
      }
      return stash(`<${lower}>`);
    }
  );

  processed = escapeHtml(processed);

  for (let i = 0; i < placeholders.length; i++) {
    processed = processed.replaceAll(`___RICH_PH_${i}___`, () => placeholders[i]);
  }

  return processed;
}

/**
 * Safely parses markdown prose, syllabus KaTeX formulas, and prevents XSS.
 * Eliminates whitespace-pre-line KaTeX layout destruction.
 */
export function renderSafeMarkdownAndMathHtml(rawText: string | null | undefined): string {
  if (!rawText) return '';

  const mathPlaceholders: string[] = [];
  const placeholderPrefix = '___KATEX_PH_';

  const KATEX_OPTIONS_DISPLAY = {
    displayMode: true,
    throwOnError: false,
    macros: { '\\oiint': '\\oint\\!\\oint' },
  };

  const KATEX_OPTIONS_INLINE = {
    displayMode: false,
    throwOnError: false,
    macros: { '\\oiint': '\\oint\\!\\oint' },
  };

  let text = String(rawText);

  // 1. Extract Display Math $$...$$
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    try {
      const rendered = katex.renderToString(tex.trim(), KATEX_OPTIONS_DISPLAY);
      const id = `${placeholderPrefix}${mathPlaceholders.length}___`;
      mathPlaceholders.push(`<div class="katex-display my-3 overflow-x-auto text-center">${rendered}</div>`);
      return id;
    } catch {
      const id = `${placeholderPrefix}${mathPlaceholders.length}___`;
      mathPlaceholders.push(`<pre class="font-mono text-xs my-2 text-accentRed">${escapeHtml(tex)}</pre>`);
      return id;
    }
  });

  // 2. Extract Inline Math $...$
  text = text.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
    try {
      const rendered = katex.renderToString(tex.trim(), KATEX_OPTIONS_INLINE);
      const id = `${placeholderPrefix}${mathPlaceholders.length}___`;
      mathPlaceholders.push(rendered);
      return id;
    } catch {
      const id = `${placeholderPrefix}${mathPlaceholders.length}___`;
      mathPlaceholders.push(escapeHtml(tex));
      return id;
    }
  });

  // 3. Apply syllabus formula replacements if any raw syllabus notations are present
  for (const [pattern, replacement] of MATH_REPLACEMENTS) {
    text = text.replace(pattern, (match) => {
      try {
        const cleanTex = replacement.replace(/^\$|\$$/g, '');
        const rendered = katex.renderToString(cleanTex, KATEX_OPTIONS_INLINE);
        const id = `${placeholderPrefix}${mathPlaceholders.length}___`;
        mathPlaceholders.push(rendered);
        return id;
      } catch {
        return match;
      }
    });
  }

  // 3b. Extract unescaped LaTeX environments and equations
  if (
    /(?:\\(?:frac|begin|boxed|quad|sqrt|int|sum|prod|partial|mathbf|vec|bmatrix|pmatrix|cases|left|right|text|lim|infty|approx|times|cdot|iff|implies|to|nabla|oint|iint|iiint))\b/.test(
      text
    )
  ) {
    text = text.replace(/\\begin\{([a-zA-Z*]+)\}[\s\S]*?\\end\{\1\}/g, (tex) => {
      try {
        const rendered = katex.renderToString(tex.trim(), KATEX_OPTIONS_DISPLAY);
        const id = `${placeholderPrefix}${mathPlaceholders.length}___`;
        mathPlaceholders.push(`<div class="katex-display my-2 overflow-x-auto text-center">${rendered}</div>`);
        return id;
      } catch {
        return tex;
      }
    });
    text = text.replace(
      /\\frac\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g,
      (tex) => {
        try {
          const rendered = katex.renderToString(tex.trim(), KATEX_OPTIONS_INLINE);
          const id = `${placeholderPrefix}${mathPlaceholders.length}___`;
          mathPlaceholders.push(rendered);
          return id;
        } catch {
          return tex;
        }
      }
    );
  }

  // 4. Stash code blocks ```lang\ncode\n``` before HTML escaping & line splitting
  const htmlBlockPlaceholders: string[] = [];
  const stashHtmlBlock = (html: string): string => {
    const id = `___HTML_BLK_${htmlBlockPlaceholders.length}___`;
    htmlBlockPlaceholders.push(html);
    return id;
  };

  text = text.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const escapedCode = escapeHtml(code.trimEnd());
    const langLabel = lang
      ? `<div class="px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-dim border-b border-ink/15 bg-ink/5">${escapeHtml(lang)}</div>`
      : '';
    return `\n${stashHtmlBlock(
      `<div class="my-3 rounded-lg bg-paper2/90 border border-ink/25 overflow-hidden">${langLabel}<pre class="p-3 font-mono text-xs sm:text-[13px] overflow-x-auto text-ink leading-relaxed"><code>${escapedCode}</code></pre></div>`
    )}\n`;
  });

  // 5. Safe HTML escape on surrounding text
  text = escapeHtml(text);

  // 6. Inline code `code`
  text = text.replace(
    /`([^`\n]+)`/g,
    '<code class="px-1.5 py-0.5 rounded bg-ink/10 font-mono text-xs text-accentRed font-semibold">$1</code>'
  );

  // 7. Headings
  text = text.replace(/^### (.*$)/gim, '<h4 class="text-base font-bold font-hand text-accentRed mt-3.5 mb-1">$1</h4>');
  text = text.replace(/^## (.*$)/gim, '<h3 class="text-lg font-bold font-hand text-ink mt-4 mb-1.5 border-b border-dashed border-ink/20 pb-0.5">$1</h3>');
  text = text.replace(/^# (.*$)/gim, '<h2 class="text-xl font-bold font-hand text-ink mt-4 mb-2">$1</h2>');

  // 8. Horizontal rules
  text = text.replace(/^(?:---|\*\*\*)$/gim, '<hr class="my-3 border-t border-dashed border-ink/25" />');

  // 9. Blockquotes (escaped '>')
  text = text.replace(/^&gt;\s?(.*$)/gim, '<blockquote class="border-l-4 border-accentRed pl-3 py-1 my-2 bg-gold/10 text-ink/90 font-sans text-sm sm:text-[15px]">$1</blockquote>');

  // 10. Bold & Italic
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-ink">$1</strong>');
  text = text.replace(/\*([^*]+)\*/g, '<em class="italic text-ink/90">$1</em>');

  // Helper to parse table cell alignment & row cells
  const splitTableCells = (line: string): string[] => {
    const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
    return trimmed.split('|').map((c) => c.trim());
  };
  const isTableSeparator = (line: string): boolean =>
    /^\s*\|?(?:\s*:?-+:?\s*\|)+\s*(?::?-+:?\s*\|?)?\s*$/.test(line) && line.includes('-');

  // 11. Split lines to parse tables, unordered & ordered lists, vs paragraphs
  const lines = text.split('\n');
  const outLines: string[] = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      outLines.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      outLines.push('</ol>');
      inOl = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Markdown table detection: header row + separator row
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      closeLists();
      const headers = splitTableCells(line);
      const sepCells = splitTableCells(lines[i + 1]);
      const aligns = sepCells.map((cell) => {
        if (cell.startsWith(':') && cell.endsWith(':')) return 'text-center';
        if (cell.endsWith(':')) return 'text-right';
        return 'text-left';
      });

      const bodyRows: string[][] = [];
      let j = i + 2;
      while (j < lines.length && lines[j].trim().includes('|') && !lines[j].trim().startsWith('<')) {
        bodyRows.push(splitTableCells(lines[j]));
        j++;
      }

      const thHtml = headers
        .map(
          (h, idx) =>
            `<th class="px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink bg-paper2 border-b border-ink/25 ${aligns[idx] || 'text-left'}">${h}</th>`
        )
        .join('');

      const trHtml = bodyRows
        .map(
          (row, rIdx) =>
            `<tr class="${rIdx % 2 === 1 ? 'bg-paper2/40' : 'bg-paper/60'} border-b border-ink/15 last:border-b-0">${headers
              .map(
                (_, idx) =>
                  `<td class="px-3 py-2 text-sm text-ink/90 align-top break-words ${aligns[idx] || 'text-left'}">${row[idx] ?? ''}</td>`
              )
              .join('')}</tr>`
        )
        .join('');

      outLines.push(
        `<div class="my-3 w-full overflow-x-auto rounded-lg border border-ink/25 bg-paper shadow-sm"><table class="w-full border-collapse text-sm"><thead><tr>${thHtml}</tr></thead><tbody>${trHtml}</tbody></table></div>`
      );
      i = j - 1;
      continue;
    }

    const ulMatch = line.match(/^[\s]*[-*]\s+(.*)$/);
    const olMatch = line.match(/^[\s]*\d+\.\s+(.*)$/);

    if (ulMatch) {
      if (inOl) {
        outLines.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        outLines.push('<ul class="list-disc pl-5 my-2 space-y-1 font-sans text-sm sm:text-[15px]">');
        inUl = true;
      }
      outLines.push(`<li>${ulMatch[1]}</li>`);
    } else if (olMatch) {
      if (inUl) {
        outLines.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        outLines.push('<ol class="list-decimal pl-5 my-2 space-y-1 font-sans text-sm sm:text-[15px]">');
        inOl = true;
      }
      outLines.push(`<li>${olMatch[1]}</li>`);
    } else {
      closeLists();
      if (!line.trim()) {
        outLines.push('');
      } else if (
        line.startsWith('<h') ||
        line.startsWith('<hr') ||
        line.startsWith('<blockquote') ||
        line.startsWith('___HTML_BLK_')
      ) {
        outLines.push(line);
      } else {
        outLines.push(`<p class="my-1.5 leading-relaxed font-sans text-sm sm:text-[15px] text-ink/90">${line}</p>`);
      }
    }
  }

  closeLists();
  text = outLines.join('\n');

  // 12. Re-inject stashed HTML code blocks & KaTeX math placeholders safely
  for (let i = 0; i < htmlBlockPlaceholders.length; i++) {
    text = text.replaceAll(`___HTML_BLK_${i}___`, () => htmlBlockPlaceholders[i]);
  }
  for (let i = 0; i < mathPlaceholders.length; i++) {
    const placeholder = `${placeholderPrefix}${i}___`;
    text = text.replaceAll(placeholder, () => mathPlaceholders[i]);
  }

  return text;
}

export const KatexText: React.FC<{ htmlOrText: string | null | undefined; className?: string }> = ({
  htmlOrText,
  className,
}) => {
  const rendered = useMemo(() => renderRichMathHtml(htmlOrText), [htmlOrText]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: rendered }} />;
};

export const SafeMarkdownText: React.FC<{ content: string | null | undefined; className?: string }> = ({
  content,
  className,
}) => {
  const rendered = useMemo(() => renderSafeMarkdownAndMathHtml(content), [content]);
  return <div className={className} dangerouslySetInnerHTML={{ __html: rendered }} />;
};
