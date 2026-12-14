import { test, expect } from '@playwright/test';

test('hero shows name and role immediately', async ({ page }) => {
  await page.goto('');
  await expect(page.getByRole('heading', { name: 'Rahul Devdas' })).toBeVisible();
  await expect(page.getByText(/Housekeeping Room Attendant/)).toBeVisible();
  await expect(page.getByRole('link', { name: /View Experience/ })).toBeVisible();
});

test('no CV download button while CV is unpublished', async ({ page }) => {
  await page.goto('');
  await expect(page.getByRole('link', { name: /Download CV/ })).toHaveCount(0);
  await page.getByRole('link', { name: /Recruiter quick view/ }).click();
  await expect(page.getByText(/not published here yet/)).toBeVisible();
});

test('language switch updates content and lang attribute', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'Language' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'bn');
  await expect(page.getByRole('heading', { name: 'পরিচিতি' })).toBeVisible();
});

test('project filter and dialog work with keyboard', async ({ page }) => {
  await page.goto('');
  await page.locator('#projects').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Android', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'GB Helper PRO' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Legends Bangla' })).toHaveCount(0);
  const details = page.getByRole('button', { name: 'View details' }).first();
  await details.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('dialog[open]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(details).toBeFocused();
});

test('no horizontal overflow at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('reduced motion renders static experience', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  await expect(page.getByRole('heading', { name: 'Rahul Devdas' })).toBeVisible();
  await expect(page.locator('.static-scene')).toBeVisible();
});

test('assets load under subpath without 404s', async ({ page }) => {
  const failures: string[] = [];
  page.on('response', (res) => {
    if (res.status() >= 400) failures.push(`${res.status()} ${res.url()}`);
  });
  await page.goto('');
  await page.waitForLoadState('networkidle');
  expect(failures).toEqual([]);
});
