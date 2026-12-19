import * as fs from 'fs';
import * as path from 'path';

interface ExemptionRule {
  filePattern: RegExp;
  reason: string;
}

const TOKEN_FILES = new Set([
  'src/app/globals.css',
  'src/app/midsem/midsem.css',
  'tailwind.config.ts',
]);

const EXEMPTIONS: ExemptionRule[] = [
  {
    filePattern: /^src\/data\//,
    reason: 'Static curriculum data files (untouched per invariant; themed externally via CSS/runtime palette)',
  },
  {
    filePattern: /^src\/components\/theme\/ThemeProvider\.tsx$/,
    reason: 'Theme registry definitions & pre-hydration default palette values',
  },
  {
    filePattern: /^src\/components\/theme\/winterEffects\.ts$/,
    reason: 'Procedural ice-sheet, frost-fern, snow-sprite, and Catmull-Rom SVG snow-cap textures',
  },
  {
    filePattern: /^src\/components\/canvas\/Builder\.ts$/,
    reason: 'Semantic Paper COL dictionary & runtime resolveCanvasColor mapper',
  },
  {
    filePattern: /^src\/components\/auth\/AuthModal\.tsx$/,
    reason: 'Official Google Identity G-mark brand SVG colors',
  },
  {
    filePattern: /^src\/app\/layout\.tsx$/,
    reason: 'Initial static viewport meta default themeColor before inline pre-hydration script runs',
  },
];

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function main() {
  const root = path.resolve(__dirname, '..');
  const srcFiles = walk(path.join(root, 'src')).filter((f) => /\.(ts|tsx|css|js|jsx)$/.test(f));

  const colorRe = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]+\)/gi;
  const exemptedFindings: { file: string; count: number; reason: string; sample: string[] }[] = [];
  const unexpectedFindings: { file: string; count: number; sample: string[] }[] = [];

  for (const full of srcFiles) {
    const rel = path.relative(root, full).replace(/\\/g, '/');
    if (TOKEN_FILES.has(rel)) continue;

    const text = fs.readFileSync(full, 'utf8');
    // Ignore comments explaining theme fallbacks when scanning code
    const matches = text.match(colorRe) || [];
    if (matches.length === 0) continue;

    // Filter out localhost URLs or non-color hashes if any (#000 etc. still match)
    const unique = Array.from(new Set(matches.map((m) => m.toLowerCase())));

    // Check explicit exemption
    const ex = EXEMPTIONS.find((r) => r.filePattern.test(rel));
    if (ex) {
      exemptedFindings.push({
        file: rel,
        count: matches.length,
        reason: ex.reason,
        sample: unique.slice(0, 6),
      });
    } else {
      unexpectedFindings.push({
        file: rel,
        count: matches.length,
        sample: unique.slice(0, 8),
      });
    }
  }

  console.log('=== Theme Color Audit (scripts/audit-theme.ts) ===');
  console.log('\nExempted files with written reasons:');
  for (const item of exemptedFindings) {
    console.log(`  [EXEMPT] ${item.file} (${item.count} matches: ${item.sample.join(', ')}) -> ${item.reason}`);
  }

  if (unexpectedFindings.length > 0) {
    console.error('\nUnexpected hard-coded colors outside token/exempt files:');
    for (const item of unexpectedFindings) {
      console.error(`  [FAIL] ${item.file} (${item.count} matches): ${item.sample.join(', ')}`);
    }
    process.exit(1);
  }

  console.log('\nUnexpected hard-coded colors outside token/exempt files: 0');
  console.log('Theme audit PASSED!');
}

main();
