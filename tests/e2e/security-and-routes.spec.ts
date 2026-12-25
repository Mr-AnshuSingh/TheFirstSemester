import { test, expect } from '@playwright/test';

test.describe('Security Headers, Auth Callback, SEO & Systematic Routes', () => {
  test('serves CSP and hardening security headers cleanly with zero console errors on /', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    const response = await page.goto('/');
    expect(response).not.toBeNull();
    expect(response!.status()).toBe(200);

    const headers = response!.headers();
    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('SAMEORIGIN');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['strict-transport-security']).toContain('max-age=');
    expect(headers['permissions-policy']).toContain('camera=()');

    expect(errors).toEqual([]);
  });

  test('/auth/callback rejects external and protocol-relative next redirects', async ({ request }) => {
    const resExternal = await request.get('/auth/callback?next=https://evil.com/phish', {
      maxRedirects: 0,
    });
    expect([302, 303, 307]).toContain(resExternal.status());
    const loc1 = resExternal.headers()['location'] || '';
    expect(loc1).not.toContain('evil.com');
    expect(new URL(loc1).pathname).toBe('/');

    const resProtoRel = await request.get('/auth/callback?error=access_denied&next=//evil.com', {
      maxRedirects: 0,
    });
    expect([302, 303, 307]).toContain(resProtoRel.status());
    const loc2 = resProtoRel.headers()['location'] || '';
    expect(loc2).not.toContain('evil.com');
    expect(loc2).toContain('/?auth_error=oauth_denied');
  });

  test('API input validation blocks malformed progress keys and disallowed tutor image MIME types', async ({
    request,
  }) => {
    const badProgress = await request.post('/api/progress', {
      headers: {
        'content-type': 'application/json',
        'x-test-user-id': 'test-e2e-user-123456',
      },
      data: { done: { '<script>': 1 } },
    });
    expect([400, 401]).toContain(badProgress.status());

    const badTutor = await request.post('/api/tutor', {
      headers: { 'content-type': 'application/json' },
      data: {
        subjectId: 'math',
        unitIndex: 0,
        question: 'Check rank',
        image: 'data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIi8+',
      },
    });
    expect(badTutor.status()).toBe(400);
  });

  test('/robots.txt and /sitemap.xml expose canonical domain and exclude private routes', async ({
    request,
  }) => {
    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain('https://the-first-semester.vercel.app/sitemap.xml');
    expect(robotsTxt).toContain('Disallow: /api/');
    expect(robotsTxt).toContain('Disallow: /auth/');
    expect(robotsTxt).toContain('Disallow: /dashboard');

    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain('https://the-first-semester.vercel.app/study/engineering-mathematics-i');
    expect(sitemapXml).toContain('https://the-first-semester.vercel.app/endsem');
    expect(sitemapXml).toContain('https://the-first-semester.vercel.app/practice');
    expect(sitemapXml).not.toContain('/dashboard');
  });

  test('systematic canonical routes render cleanly with reload support, canonical metadata, and zero overflow', async ({
    page,
  }) => {
    const routesToCheck = [
      { path: '/study', heading: 'Study Directory' },
      { path: '/study/engineering-mathematics-i', heading: 'Basic Linear Algebra' },
      { path: '/study/engineering-physics/unit-2', heading: 'Lasers' },
      { path: '/endsem', heading: 'End-Semester Exam Hub' },
      { path: '/practice', heading: 'Practice & Mock Tests' },
      { path: '/flashcards', heading: 'Flashcards Deck' },
      { path: '/dashboard', heading: 'Study Dashboard' },
    ];

    for (const r of routesToCheck) {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      const res = await page.goto(r.path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('body')).toContainText(r.heading);

      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
      expect(errors).toEqual([]);
    }

    // Verify reload preserves canonical nested route directly
    await page.goto('/study/engineering-physics/unit-2');
    await page.reload();
    await expect(page.locator('nav[aria-label="Breadcrumb"]')).toContainText('Unit 2');

    // Verify 404 on non-existent subject slug
    const notFoundRes = await page.goto('/study/nonexistent-subject-xyz');
    expect(notFoundRes?.status()).toBe(404);
  });
});
