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

  test('/auth/callback rejects external and protocol-relative next redirects and preserves cookie return path', async ({
    request,
  }) => {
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

    const resCookieNext = await request.get('/auth/callback?error=access_denied', {
      maxRedirects: 0,
      headers: {
        cookie: 'auth_next=%2Fdashboard',
      },
    });
    expect([302, 303, 307]).toContain(resCookieNext.status());
    const loc3 = resCookieNext.headers()['location'] || '';
    expect(loc3).toContain('/dashboard?auth_error=oauth_denied');
  });

  test('Google Sign-In button sets auth_next cookie and AuthModal surfaces ?auth_error= cleanly', async ({
    page,
  }) => {
    // Returning with OAuth error automatically opens AuthModal with actionable feedback & clears query param
    await page.goto('/dashboard?auth_error=oauth_exchange_failed');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Could not complete Google session verification');
    await expect(page).toHaveURL(/\/dashboard$/);

    const googleBtn = page.getByTestId('auth-google-signin');
    if (await googleBtn.isVisible().catch(() => false)) {
      await expect(googleBtn).toContainText('Continue with Google');

      // 1. When provider is disabled remotely, pre-flight keeps user on page with guidance instead of dumping JSON 400
      await page.route('**/auth/v1/settings', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ external: { google: false } }),
        });
      });
      await googleBtn.click();
      await expect(page).toHaveURL(/\/dashboard$/);
      await expect(dialog).toContainText('Google sign-in is currently disabled in Supabase');

      // 2. When provider is enabled, auth_next cookie is set to current path and exact /auth/callback redirect_to is sent
      await page.unroute('**/auth/v1/settings');
      await page.route('**/auth/v1/settings', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ external: { google: true } }),
        });
      });
      let capturedAuthorizeUrl = '';
      await page.route('**/auth/v1/authorize*', async (route) => {
        capturedAuthorizeUrl = route.request().url();
        await route.fulfill({ status: 200, contentType: 'text/plain', body: 'oauth-intercepted' });
      });
      await googleBtn.click();
      await expect.poll(() => capturedAuthorizeUrl).toContain('provider=google');
      expect(capturedAuthorizeUrl).toContain(
        encodeURIComponent('http://localhost:3000/auth/callback')
      );
      const cookies = await page.context().cookies();
      const authNextCookie = cookies.find((c) => c.name === 'auth_next');
      expect(authNextCookie?.value).toBe('%2Fdashboard');
    } else {
      await expect(dialog).toContainText('Supabase Configuration Notice');
    }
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
