import * as fs from 'fs';
import * as path from 'path';

type RGB = [number, number, number];

function parseColor(input: string): RGB | null {
  const s = input.trim().toLowerCase();
  if (s.startsWith('#')) {
    const hex = s.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length === 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
  }
  const rgbMatch = s.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  const channelMatch = s.match(/^(\d+)\s+(\d+)\s+(\d+)$/);
  if (channelMatch) {
    return [Number(channelMatch[1]), Number(channelMatch[2]), Number(channelMatch[3])];
  }
  return null;
}

function linearize(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function luminance([r, g, b]: RGB): number {
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function contrastRatio(fg: string, bg: string): number {
  const c1 = parseColor(fg);
  const c2 = parseColor(bg);
  if (!c1 || !c2) return 0;
  const l1 = luminance(c1);
  const l2 = luminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function extractCssVars(css: string, selectorStart: string): Record<string, string> {
  const idx = css.indexOf(selectorStart);
  if (idx === -1) return {};
  const open = css.indexOf('{', idx);
  const close = css.indexOf('}', open);
  const block = css.slice(open + 1, close);
  const vars: Record<string, string> = {};
  const re = /(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(block))) {
    vars[m[1]] = m[2].trim();
  }
  return vars;
}

interface PairSpec {
  label: string;
  fgVar: string;
  bgVar: string;
  minRatio: number; // 4.5 for normal text, 3.0 for large text / icons / borders
}

const PAIRS: PairSpec[] = [
  // Primary reading surfaces
  { label: 'ink on paper', fgVar: '--ink', bgVar: '--paper', minRatio: 4.5 },
  { label: 'ink on paper2', fgVar: '--ink', bgVar: '--paper2', minRatio: 4.5 },
  { label: 'ink on paper3', fgVar: '--ink', bgVar: '--paper3', minRatio: 4.5 },
  { label: 'dim on paper', fgVar: '--dim', bgVar: '--paper', minRatio: 4.5 },
  { label: 'dim on paper2', fgVar: '--dim', bgVar: '--paper2', minRatio: 4.5 },
  { label: 'dim on paper3', fgVar: '--dim', bgVar: '--paper3', minRatio: 4.5 },
  { label: 'tw-dim on paper', fgVar: '--tw-dim-rgb', bgVar: '--paper', minRatio: 4.5 },
  { label: 'tw-dim on paper2', fgVar: '--tw-dim-rgb', bgVar: '--paper2', minRatio: 4.5 },
  { label: 'step-sub-ink on paper', fgVar: '--step-sub-ink', bgVar: '--paper', minRatio: 4.5 },
  { label: 'step-sub-ink on paper2', fgVar: '--step-sub-ink', bgVar: '--paper2', minRatio: 4.5 },

  // Accents on light surfaces
  { label: 'red on paper', fgVar: '--red', bgVar: '--paper', minRatio: 4.5 },
  { label: 'red on paper2', fgVar: '--red', bgVar: '--paper2', minRatio: 4.5 },
  { label: 'red on paper3', fgVar: '--red', bgVar: '--paper3', minRatio: 4.5 },
  { label: 'red on surface-warn', fgVar: '--red', bgVar: '--surface-warn', minRatio: 4.5 },
  { label: 'trap-red on paper2', fgVar: '--trap-red', bgVar: '--paper2', minRatio: 4.5 },
  { label: 'teal on paper', fgVar: '--teal', bgVar: '--paper', minRatio: 4.5 },
  { label: 'teal on paper2', fgVar: '--teal', bgVar: '--paper2', minRatio: 4.5 },
  { label: 'midsem-teal on paper', fgVar: '--midsem-teal', bgVar: '--paper', minRatio: 4.5 },
  { label: 'midsem-teal on paper2', fgVar: '--midsem-teal', bgVar: '--paper2', minRatio: 4.5 },
  { label: 'midsem-teal on paper3', fgVar: '--midsem-teal', bgVar: '--paper3', minRatio: 4.5 },
  { label: 'blue on paper', fgVar: '--blue', bgVar: '--paper', minRatio: 4.5 },
  { label: 'green on paper', fgVar: '--green', bgVar: '--paper', minRatio: 4.5 },
  { label: 'gold border/large on paper', fgVar: '--gold', bgVar: '--paper', minRatio: 3.0 },
  { label: 'gold-text on paper', fgVar: '--gold-text', bgVar: '--paper', minRatio: 4.5 },
  { label: 'gold-text on paper3', fgVar: '--gold-text', bgVar: '--paper3', minRatio: 4.5 },
  { label: 'ink on gold-rgb fill', fgVar: '--ink', bgVar: '--gold-rgb', minRatio: 4.5 },

  // Specialized surfaces
  { label: 'ink on surface-note', fgVar: '--ink', bgVar: '--surface-note', minRatio: 4.5 },
  { label: 'ink on surface-card', fgVar: '--ink', bgVar: '--surface-card', minRatio: 4.5 },
  { label: 'ink on surface-callout', fgVar: '--ink', bgVar: '--surface-callout', minRatio: 4.5 },
  { label: 'ink on surface-warn', fgVar: '--ink', bgVar: '--surface-warn', minRatio: 4.5 },
  { label: 'ink on surface-highlight', fgVar: '--ink', bgVar: '--surface-highlight', minRatio: 4.5 },
  { label: 'ink on surface-diagram', fgVar: '--ink', bgVar: '--surface-diagram', minRatio: 4.5 },
  { label: 'ink on SVG fa-fill', fgVar: '--ink', bgVar: '--fa-fill', minRatio: 4.5 },

  // Inverse / filled buttons & dark code blocks
  { label: 'paper on ink', fgVar: '--paper', bgVar: '--ink', minRatio: 4.5 },
  { label: 'btn-red-ink on red', fgVar: '--btn-red-ink', bgVar: '--red', minRatio: 4.5 },
  { label: 'paper on teal', fgVar: '--paper', bgVar: '--teal', minRatio: 4.5 },
  { label: 'paper on midsem-teal', fgVar: '--paper', bgVar: '--midsem-teal', minRatio: 4.5 },
  { label: 'paper on blue', fgVar: '--paper', bgVar: '--blue', minRatio: 4.5 },
  { label: 'chip-active-num on ink', fgVar: '--chip-active-num', bgVar: '--ink', minRatio: 4.5 },
  { label: 'code-fg on code-bg', fgVar: '--code-fg', bgVar: '--code-bg', minRatio: 4.5 },
  { label: 'code-out-fg on code-out-bg', fgVar: '--code-out-fg', bgVar: '--code-out-bg', minRatio: 4.5 },

  // 3D Canvas stroke tokens on canvas-paper
  { label: 'canvas-ink on canvas-paper', fgVar: '--canvas-ink', bgVar: '--canvas-paper', minRatio: 4.5 },
  { label: 'canvas-red on canvas-paper', fgVar: '--canvas-red', bgVar: '--canvas-paper', minRatio: 3.0 },
  { label: 'canvas-teal on canvas-paper', fgVar: '--canvas-teal', bgVar: '--canvas-paper', minRatio: 4.5 },
  { label: 'canvas-blue on canvas-paper', fgVar: '--canvas-blue', bgVar: '--canvas-paper', minRatio: 4.5 },
  { label: 'canvas-gray on canvas-paper', fgVar: '--canvas-gray', bgVar: '--canvas-paper', minRatio: 3.5 },
];

function main() {
  const globalsPath = path.resolve(__dirname, '../src/app/globals.css');
  const css = fs.readFileSync(globalsPath, 'utf8');

  const paperVars = extractCssVars(css, ':root,\n[data-theme="paper"]');
  const winterVars = {
    ...paperVars,
    ...extractCssVars(css, '[data-theme="winter"]'),
  };

  let winterFailures = 0;

  for (const [themeName, vars] of [
    ['paper', paperVars],
    ['winter', winterVars],
  ] as const) {
    console.log(`\n=== WCAG AA Token Contrast Audit (${themeName.toUpperCase()}) ===`);
    for (const pair of PAIRS) {
      const fg = vars[pair.fgVar];
      const bg = vars[pair.bgVar];
      const ratio = fg && bg ? contrastRatio(fg, bg) : 0;
      const ok = ratio >= pair.minRatio;
      if (themeName === 'winter' && !ok) winterFailures++;
      const status = ok ? 'PASS' : themeName === 'paper' ? 'INFO' : 'FAIL';
      console.log(
        `[${status}] ${pair.label.padEnd(32)} ${ratio.toFixed(2)}:1 (req >= ${pair.minRatio.toFixed(1)}:1) [${fg} on ${bg}]`
      );
    }
  }

  if (winterFailures > 0) {
    console.error(`\nContrast audit FAILED: ${winterFailures} pair(s) below WCAG AA in Winter theme.`);
    process.exit(1);
  }
  console.log('\nAll Winter theme token pairs meet or exceed WCAG AA requirements!');
}

main();
