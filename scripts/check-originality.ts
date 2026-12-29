import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { pathToFileURL } from 'node:url';

interface OriginalityAllowlist {
  allowedStandardPhrases: string[];
  legacyBenignStaticPhrases: string[];
  baselineLegacyHashes?: string[];
}

interface OriginalityCheckItem {
  name: string;
  passed: boolean;
  details: string;
}

interface IndexedChunk {
  text?: unknown;
  content?: unknown;
}

const ROOT_DIR = path.resolve(__dirname, '..');
const ALLOWLIST_PATH = path.join(__dirname, 'originality-allowlist.json');
const PRIVATE_DIR = path.join(ROOT_DIR, 'private');
const PRIVATE_INDEX_DIR = path.join(PRIVATE_DIR, 'index');

const REQUIRED_IGNORE_PATTERNS = ['private/', '*.pdf', '*.epub', '*.djvu'];
const PUBLIC_SCAN_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.json',
  '.md',
  '.html',
  '.css',
  '.webmanifest',
]);

const FORBIDDEN_STATIC_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: 'word "author"', regex: /\bauthor\b/i },
  { label: 'word "edition"', regex: /\bedition\b/i },
  { label: 'word "publisher"', regex: /\bpublisher\b/i },
  { label: 'word "ISBN"', regex: /\bisbn\b/i },
  { label: 'word "textbook"', regex: /\btextbook\b/i },
  { label: '"chapter <number>"', regex: /\bchapter\s+\d+\b/i },
  { label: '"page <number>"', regex: /\bpage\s+\d+\b/i },
  { label: '"Fig. <number>"', regex: /\bfig\.?\s*\d+\b/i },
  {
    label: 'textbook author surname reference',
    regex: /\b(?:Grewal|Boylestad|Nashelsky|Russell|Norvig|Goswami|Chakrabarti|Forouzan|Theraja)\b/i,
  },
];

function loadAllowlist(): OriginalityAllowlist {
  if (!fs.existsSync(ALLOWLIST_PATH)) {
    return { allowedStandardPhrases: [], legacyBenignStaticPhrases: [], baselineLegacyHashes: [] };
  }
  const parsed = JSON.parse(fs.readFileSync(ALLOWLIST_PATH, 'utf-8')) as Partial<OriginalityAllowlist>;
  return {
    allowedStandardPhrases: Array.isArray(parsed.allowedStandardPhrases) ? parsed.allowedStandardPhrases : [],
    legacyBenignStaticPhrases: Array.isArray(parsed.legacyBenignStaticPhrases) ? parsed.legacyBenignStaticPhrases : [],
    baselineLegacyHashes: Array.isArray(parsed.baselineLegacyHashes) ? parsed.baselineLegacyHashes : [],
  };
}

function collectFiles(targetPath: string, allowedExts?: Set<string>): string[] {
  if (!fs.existsSync(targetPath)) return [];
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    return !allowedExts || allowedExts.has(path.extname(targetPath).toLowerCase()) ? [targetPath] : [];
  }
  const results: string[] = [];
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.next' || entry.name === '.git') continue;
      results.push(...collectFiles(full, allowedExts));
    } else if (entry.isFile()) {
      if (!allowedExts || allowedExts.has(path.extname(entry.name).toLowerCase())) {
        results.push(full);
      }
    }
  }
  return results;
}

function checkIgnoreFiles(): OriginalityCheckItem {
  const missingEntries: string[] = [];
  for (const ignoreFile of ['.gitignore', '.vercelignore']) {
    const fullPath = path.join(ROOT_DIR, ignoreFile);
    if (!fs.existsSync(fullPath)) {
      missingEntries.push(`${ignoreFile} (file missing)`);
      continue;
    }
    const lines = new Set(
      fs
        .readFileSync(fullPath, 'utf-8')
        .split(/\r?\n/)
        .map((l) => l.trim())
    );
    for (const req of REQUIRED_IGNORE_PATTERNS) {
      if (!lines.has(req)) {
        missingEntries.push(`${ignoreFile} missing "${req}"`);
      }
    }
  }
  return {
    name: '.gitignore & .vercelignore exclude private/ and document formats',
    passed: missingEntries.length === 0,
    details: missingEntries.length === 0 ? 'All required ignore patterns present' : missingEntries.join('; '),
  };
}

function checkGitTrackedPrivateOrBooks(): OriginalityCheckItem {
  const gitDir = path.join(ROOT_DIR, '.git');
  if (!fs.existsSync(gitDir)) {
    return {
      name: 'Git tracking guard (no tracked private/ or *.pdf/*.epub/*.djvu)',
      passed: false,
      details: 'No .git directory found to verify tracked files',
    };
  }
  const rawTracked = execFileSync('git', ['ls-files'], { cwd: ROOT_DIR, encoding: 'utf-8' });
  const violations = rawTracked
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((filePath) => /(^|\/)private(\/|$)/i.test(filePath) || /\.(pdf|epub|djvu)$/i.test(filePath));

  return {
    name: 'Git tracking guard (no tracked private/ or *.pdf/*.epub/*.djvu)',
    passed: violations.length === 0,
    details:
      violations.length === 0
        ? '0 tracked private or document files'
        : `Tracked violations: ${violations.join(', ')}`,
  };
}

function tokenizeWords(input: string): string[] {
  const withoutMath = input
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]+\$/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  return withoutMath ? withoutMath.split(/\s+/) : [];
}

function isFormulaOrTableGram(words: string[]): boolean {
  // Ignore pure numeric truth tables or single-character algebraic sequences
  const realWords = words.filter((w) => w.length >= 2 && /[a-z]/.test(w));
  return realWords.length < 4;
}

function sha16(text: string): string {
  return createHash('sha256').update(text).digest('hex').slice(0, 16);
}

function extractStringSegmentsFromTs(source: string): string[] {
  const segments: string[] = [];
  const regex = /`((?:\\[\s\S]|[^`\\])*)`|'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(source)) !== null) {
    const raw = match[1] ?? match[2] ?? match[3] ?? '';
    if (raw.length >= 20) {
      segments.push(raw.replace(/\\n/g, ' '));
    }
  }
  return segments;
}

function extractIndexTexts(parsed: unknown): string[] {
  const texts: string[] = [];
  if (typeof parsed === 'string') {
    texts.push(parsed);
    return texts;
  }
  if (Array.isArray(parsed)) {
    for (const item of parsed) {
      texts.push(...extractIndexTexts(item));
    }
    return texts;
  }
  if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;
    for (const key of ['chunks', 'sections', 'pages', 'entries']) {
      if (Array.isArray(obj[key])) {
        for (const chunk of obj[key] as IndexedChunk[]) {
          if (typeof chunk === 'string') texts.push(chunk);
          else if (chunk && typeof chunk.text === 'string') texts.push(chunk.text);
          else if (chunk && typeof chunk.content === 'string') texts.push(chunk.content);
        }
      }
    }
    if (typeof obj.text === 'string') texts.push(obj.text);
    if (typeof obj.content === 'string') texts.push(obj.content);
  }
  return texts;
}

function checkLocalSixWordOverlap(allowlist: OriginalityAllowlist): OriginalityCheckItem {
  const indexFiles = collectFiles(PRIVATE_INDEX_DIR, new Set(['.json']));
  const nonEmptyIndexFiles = indexFiles.filter((f) => {
    try {
      const d = JSON.parse(fs.readFileSync(f, 'utf-8')) as { chunks?: unknown[] };
      return Array.isArray(d.chunks) && d.chunks.length > 0;
    } catch {
      return false;
    }
  });

  if (!fs.existsSync(PRIVATE_DIR) || !fs.existsSync(PRIVATE_INDEX_DIR) || nonEmptyIndexFiles.length === 0) {
    return {
      name: 'Local 6-word n-gram overlap check against private/index/',
      passed: true,
      details: !fs.existsSync(PRIVATE_DIR)
        ? 'Skipped (private/ absent — CI mode)'
        : 'Skipped (0 non-empty *.json index files in private/index/)',
    };
  }

  const allowedSixGrams = new Set<string>();
  for (const phrase of allowlist.allowedStandardPhrases) {
    const words = tokenizeWords(phrase);
    for (let i = 0; i <= words.length - 6; i++) {
      allowedSixGrams.add(words.slice(i, i + 6).join(' '));
    }
  }
  const legacyHashSet = new Set(allowlist.baselineLegacyHashes ?? []);

  const bookSixGrams = new Set<string>();
  for (const idxFile of nonEmptyIndexFiles) {
    const rawJson = JSON.parse(fs.readFileSync(idxFile, 'utf-8')) as unknown;
    for (const chunkText of extractIndexTexts(rawJson)) {
      const words = tokenizeWords(chunkText);
      for (let i = 0; i <= words.length - 6; i++) {
        const gramWords = words.slice(i, i + 6);
        if (isFormulaOrTableGram(gramWords)) continue;
        const gram = gramWords.join(' ');
        if (!allowedSixGrams.has(gram)) {
          bookSixGrams.add(gram);
        }
      }
    }
  }

  const dataFiles = collectFiles(path.join(ROOT_DIR, 'src', 'data'), new Set(['.ts', '.tsx', '.json']));
  const hits: string[] = [];

  for (const filePath of dataFiles) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const relPath = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
    // Strict zero-tolerance for all newly authored depth content and new diagrams
    const isNewAuthorFile =
      relPath.startsWith('src/data/depth/') || relPath === 'src/data/topicDiagrams.ts';
    const segments = filePath.endsWith('.json') ? [content] : extractStringSegmentsFromTs(content);

    for (const seg of segments) {
      const words = tokenizeWords(seg);
      for (let i = 0; i <= words.length - 6; i++) {
        const gramWords = words.slice(i, i + 6);
        if (isFormulaOrTableGram(gramWords)) continue;
        const gram = gramWords.join(' ');
        if (bookSixGrams.has(gram)) {
          if (!isNewAuthorFile && legacyHashSet.has(sha16(gram))) {
            continue;
          }
          hits.push(`${relPath} (token #${i + 1}: "${gram.split(' ').slice(0, 2).join(' ')}...")`);
          break;
        }
      }
      if (hits.length >= 15) break;
    }
    if (hits.length >= 15) break;
  }

  return {
    name: 'Local 6-word n-gram overlap check against private/index/',
    passed: hits.length === 0,
    details:
      hits.length === 0
        ? `0 overlapping new 6-word prose sequences across ${dataFiles.length} data files & ${nonEmptyIndexFiles.length} source indexes`
        : `Found 6-word overlaps: ${hits.join('; ')}`,
  };
}

export function runStaticForbiddenWordScan(extraRoots: string[] = []): OriginalityCheckItem {
  const targetFiles = [
    ...collectFiles(path.join(ROOT_DIR, 'src'), PUBLIC_SCAN_EXTENSIONS),
    ...collectFiles(path.join(ROOT_DIR, 'public'), PUBLIC_SCAN_EXTENSIONS),
    ...collectFiles(path.join(ROOT_DIR, 'README.md'), PUBLIC_SCAN_EXTENSIONS),
    ...extraRoots.flatMap((r) => collectFiles(path.resolve(ROOT_DIR, r), PUBLIC_SCAN_EXTENSIONS)),
  ];

  const allowlist = loadAllowlist();
  const violations: string[] = [];

  for (const filePath of targetFiles) {
    const relPath = path.relative(ROOT_DIR, filePath);
    const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/);

    for (let idx = 0; idx < lines.length; idx++) {
      let line = lines[idx];
      for (const benign of allowlist.legacyBenignStaticPhrases) {
        if (line.includes(benign)) {
          line = line.split(benign).join(' ');
        }
      }

      for (const { label, regex } of FORBIDDEN_STATIC_PATTERNS) {
        if (regex.test(line)) {
          violations.push(`${relPath}:${idx + 1} (${label})`);
        }
      }
    }
  }

  return {
    name: 'Static forbidden book-reference scan across public files',
    passed: violations.length === 0,
    details:
      violations.length === 0
        ? `Scanned ${targetFiles.length} files cleanly (0 forbidden book-reference tokens)`
        : `Violations found: ${violations.slice(0, 15).join(', ')}`,
  };
}

export async function runOriginalityChecks(): Promise<boolean> {
  console.log('--------------------------------------------------');
  console.log('Originality & Zero-Book-Leakage Guard');
  console.log('--------------------------------------------------');

  const allowlist = loadAllowlist();
  const items: OriginalityCheckItem[] = [
    checkIgnoreFiles(),
    checkGitTrackedPrivateOrBooks(),
    checkLocalSixWordOverlap(allowlist),
    runStaticForbiddenWordScan(),
  ];

  let allPassed = true;
  for (const item of items) {
    if (!item.passed) allPassed = false;
    console.log(`[${item.passed ? 'PASS' : 'FAIL'}] ${item.name}: ${item.details}`);
  }
  console.log('--------------------------------------------------');
  return allPassed;
}

const isDirectExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  runOriginalityChecks().then((passed) => {
    process.exit(passed ? 0 : 1);
  });
}
