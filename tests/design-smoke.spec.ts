import { expect, test } from '@playwright/test';

const routes = [
  '/', '/services', '/services/ai-agents', '/services/chatbot', '/whatsapp-ai',
  '/sales-crm', '/web-apps', '/mvp-builder', '/openbot',
  '/industries/e-commerce', '/industries/fashion', '/industries/travel',
  '/auth', '/wizard', '/app/dashboard',
];

test.beforeEach(async ({ context }) => {
  // This is a frontend smoke suite, not a live integration test.
  // Block third-party requests, including all Supabase reads and writes.
  await context.route('**/*', route =>
    new URL(route.request().url()).origin === 'http://127.0.0.1:4181'
      ? route.continue() : route.abort()
  );
});

for (const width of [390, 768, 1024, 1440]) {
  for (const path of routes) {
    test(`${width}px ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const errors: string[] = [];
      const failedResponses: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => {
        if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1:4181/')) {
          failedResponses.push(response.url());
        }
      });
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      if (path === '/app/dashboard') await expect(page).toHaveURL(/\/auth(?:\?|$)/);
      if (path === '/auth' || path === '/app/dashboard') {
        await expect(page.getByRole('heading', { name: 'Sign in to your account' })).toBeVisible();
      } else {
        await expect(page.locator('h1').first()).toBeVisible();
      }
      await expect(page.getByText('Something went wrong', { exact: true })).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      expect(await page.evaluate(() => [...document.images]
        .filter(image => image.src.startsWith(location.origin) && image.complete && !image.naturalWidth)
        .map(image => image.src))).toEqual([]);
      expect(errors).toEqual([]);
      expect(failedResponses).toEqual([]);
    });
  }
}

test('tablet menu is keyboard-operable and closes on resize', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto('/services');
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await expect(toggle).toBeVisible();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('');
});

test('AI Agents calls to action navigate to capabilities and onboarding', async ({ page }) => {
  await page.goto('/services/ai-agents');
  await page.getByRole('link', { name: 'Explore Agent Capabilities' }).click();
  await expect(page).toHaveURL(/#agent-capabilities$/);
  await page.getByRole('link', { name: 'Build Your Agent System' }).click();
  await expect(page).toHaveURL(/\/wizard$/);
});

test('sign-in targets the intended Supabase project without live calls', async ({ page }) => {
  await page.goto('/auth');
  await page.route('**/auth/v1/token?**', route => route.fulfill({
    status: 400,
    contentType: 'application/json',
    body: JSON.stringify({ error: 'invalid_grant', error_description: 'Mocked sign-in rejection' }),
  }));
  await page.getByPlaceholder('you@company.com').fill('smoke-test@example.invalid');
  await page.getByPlaceholder('••••••••').fill('not-a-real-password');
  const request = page.waitForRequest(req => req.url().includes('/auth/v1/token'));
  await page.locator('button[type="submit"]').click();
  expect(new URL((await request).url()).hostname).toBe('icpzzsslayhywxoniekw.supabase.co');
});
