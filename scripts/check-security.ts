import assert from 'node:assert/strict';
import { getReadableAuthError, sanitizeRedirectPath } from '../src/lib/authRedirect';
import { isTestAuthAllowed } from '../src/lib/auth';
import { progressSyncSchema } from '../src/lib/validations/progress';
import { tutorRequestSchema } from '../src/lib/validations/tutor';
import { renderRichMathHtml, renderSafeMarkdownAndMathHtml } from '../src/components/study/KatexRenderer';
import {
  SUBJECT_SLUG_BY_ID,
  getAllCanonicalStudyPaths,
  getStudyUrl,
  getSubjectBySlug,
  parseUnitSlug,
  resolveTopicSlug,
} from '../src/lib/routes';
import { SUBJECTS } from '../src/data/subjects';

function runSecurityAndRouteUnitChecks() {
  let count = 0;
  const check = (name: string, fn: () => void) => {
    fn();
    count += 1;
    console.log(`[PASS] ${name}`);
  };

  // 1. OAuth open-redirect protection
  check('sanitizeRedirectPath blocks external, protocol-relative, backslash & CRLF targets', () => {
    assert.equal(sanitizeRedirectPath('https://evil.com/phish'), '/');
    assert.equal(sanitizeRedirectPath('//evil.com'), '/');
    assert.equal(sanitizeRedirectPath('/\\evil.com'), '/');
    assert.equal(sanitizeRedirectPath('javascript:alert(1)'), '/');
    assert.equal(sanitizeRedirectPath('/study\r\nSet-Cookie: evil=1'), '/');
    assert.equal(
      sanitizeRedirectPath('/study/engineering-mathematics-i?unit=1&auth_error=oauth_denied'),
      '/study/engineering-mathematics-i?unit=1'
    );
    assert.ok(getReadableAuthError('oauth_denied').includes('OAuth provider'));
    assert.ok(getReadableAuthError('validation_failed', 'provider is not enabled').includes('disabled in Supabase'));
  });

  // 2. Production test-auth block
  check('isTestAuthAllowed rejects test headers in production Vercel / non-CI production', () => {
    const prevNodeEnv = process.env.NODE_ENV;
    const prevVercelEnv = process.env.VERCEL_ENV;
    const prevCi = process.env.CI;
    try {
      (process.env as Record<string, string | undefined>).VERCEL_ENV = 'production';
      (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
      assert.equal(isTestAuthAllowed(), false);

      delete (process.env as Record<string, string | undefined>).VERCEL_ENV;
      delete (process.env as Record<string, string | undefined>).CI;
      assert.equal(isTestAuthAllowed(), false);
    } finally {
      (process.env as Record<string, string | undefined>).NODE_ENV = prevNodeEnv;
      if (prevVercelEnv !== undefined) process.env.VERCEL_ENV = prevVercelEnv;
      else delete (process.env as Record<string, string | undefined>).VERCEL_ENV;
      if (prevCi !== undefined) process.env.CI = prevCi;
      else delete (process.env as Record<string, string | undefined>).CI;
    }
  });

  // 3. Progress API Zod key validation
  check('progressSyncSchema rejects malformed keys and invalid lab values', () => {
    assert.equal(progressSyncSchema.safeParse({ done: { 'math:0:1': 1 }, lab: 'G2' }).success, true);
    assert.equal(progressSyncSchema.safeParse({ done: { '<script>': 1 } }).success, false);
    assert.equal(progressSyncSchema.safeParse({ confidence: { 'unknown:0:0': 2 } }).success, false);
    assert.equal(progressSyncSchema.safeParse({ customNotes: { 'math:bad': 'note' } }).success, false);
    assert.equal(progressSyncSchema.safeParse({ lab: 'INVALID' }).success, false);
  });

  // 4. Tutor API MIME & payload hardening
  check('tutorRequestSchema enforces raster base64 image MIME allowlist', () => {
    assert.equal(
      tutorRequestSchema.safeParse({
        subjectId: 'math',
        unitIndex: 0,
        question: 'Find rank',
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVQI12NgAAIAAAUAAeImBZsAAAAASUVORK5CYII=',
      }).success,
      true
    );
    assert.equal(
      tutorRequestSchema.safeParse({
        subjectId: 'math',
        unitIndex: 0,
        question: 'Find rank',
        image: 'data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIi8+',
      }).success,
      false
    );
    assert.equal(
      tutorRequestSchema.safeParse({
        subjectId: 'math',
        unitIndex: 0,
        question: 'Find rank',
        image: 'raw-unprefixed-base64',
      }).success,
      false
    );
  });

  // 5. XSS sanitization in KaTeX renderers
  check('renderRichMathHtml & renderSafeMarkdownAndMathHtml escape script/event tags while preserving bold & math', () => {
    const rich = renderRichMathHtml('<b>Rank:</b> <img src=x onerror=alert(1)><script>alert(2)</script> $x^2$');
    assert.equal(rich.includes('<script'), false);
    assert.equal(rich.includes('<img'), false);
    assert.equal(rich.includes('&lt;img src=x onerror=alert(1)&gt;'), true);
    assert.equal(rich.includes('<b>Rank:</b>'), true);
    assert.equal(rich.includes('katex'), true);

    const attributed = renderRichMathHtml('<b onclick="alert(1)">bad</b>');
    assert.equal(attributed.includes('<b onclick'), false);

    const md = renderSafeMarkdownAndMathHtml('Cost $& test <img src=x onerror=alert(1)> $$a+b$$');
    assert.equal(md.includes('<img'), false);
    assert.equal(md.includes('katex'), true);
  });

  // 6. Canonical route round-trips across all 8 subjects, 43 units, 291 topics
  check('Systematic URL slug mapping is complete and collision-free (343 paths)', () => {
    const paths = getAllCanonicalStudyPaths();
    assert.equal(paths.length, 1 + 8 + 43 + 291);
    assert.equal(new Set(paths).size, paths.length);

    for (const sub of SUBJECTS) {
      assert.ok(SUBJECT_SLUG_BY_ID[sub.id]);
      const found = getSubjectBySlug(SUBJECT_SLUG_BY_ID[sub.id]);
      assert.equal(found?.subject.id, sub.id);
      for (let ui = 0; ui < sub.units.length; ui++) {
        const unitUrl = getStudyUrl(sub.id, ui);
        const unitSlug = unitUrl.split('/').pop()!;
        assert.equal(parseUnitSlug(unitSlug, sub.units.length), ui);
        for (let ti = 0; ti < sub.units[ui].topics.length; ti++) {
          const topicUrl = getStudyUrl(sub.id, ui, ti);
          const topicSlug = topicUrl.split('/').pop()!;
          assert.equal(resolveTopicSlug(sub.id, ui, topicSlug), ti);
        }
      }
    }
  });

  console.log(`\nAll ${count} security & routing unit checks passed!`);
}

runSecurityAndRouteUnitChecks();
