import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const baseURL = process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
const report = {
  url: baseURL,
  widths: [],
  accessibility: [],
  navigation: [],
  reducedMotion: false,
  zoomReflow: false,
};
await mkdir('artifacts', { recursive: true });
try {
  const response = await page.goto(baseURL);
  assert.equal(response.status(), 200);
  await page.getByRole('heading', { level: 1 }).waitFor();
  assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
  assert.equal(await page.getByRole('article').count(), 5);
  for (const sectionId of [
    '#home',
    '#portfolio',
    '#experience',
    '#skills',
    '#education',
    '#contacts',
  ]) {
    assert.equal(
      await page.locator(`section${sectionId}`).count(),
      1,
      `Missing section${sectionId}`,
    );
  }
  assert.equal(await page.locator('a[href="#"], a[href^="javascript:"]').count(), 0);
  if ((await page.locator('a[href^="mailto:"]').count()) > 0) {
    const mailto = await page.locator('a[href^="mailto:"]').first().getAttribute('href');
    assert.match(mailto, /^mailto:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
  }

  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const geometry = await page.evaluate(() => ({
      client: document.documentElement.clientWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    assert.ok(
      geometry.scroll <= geometry.client + 1,
      `Overflow at ${width}: ${JSON.stringify(geometry)}`,
    );
    report.widths.push({ width, ...geometry });
    if ([375, 1440].includes(width)) {
      await page.screenshot({ path: `artifacts/portfolio-${width}.png`, fullPage: true });
      await page.waitForTimeout(600);
      const accessibility = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
        .analyze();
      report.accessibility.push({ width, violations: accessibility.violations });
    }
  }

  await page.goto(baseURL);
  await page.getByRole('heading', { level: 1 }).waitFor();
  await page.bringToFront();
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').innerText(), 'Skip to content');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
  for (const [label, hash] of [
    ['Home', '#home'],
    ['Portfolio', '#portfolio'],
    ['Experience', '#experience'],
    ['Skills', '#skills'],
    ['Education', '#education'],
    ['Contacts', '#contacts'],
  ]) {
    await page.getByRole('navigation').getByRole('link', { name: label, exact: true }).click();
    assert.equal(new URL(page.url()).hash, hash);
    report.navigation.push({ label, hash });
  }
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  assert.equal(await page.locator('#contact-name-error').isVisible(), true);
  assert.equal(await page.locator('#contact-email-error').isVisible(), true);
  assert.equal(await page.locator('#contact-message-error').isVisible(), true);
  await page.getByRole('link', { name: 'Back to top', exact: true }).click();
  assert.equal(new URL(page.url()).hash, '#home');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
    'auto',
  );
  report.reducedMotion = true;
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => {
    document.documentElement.style.zoom = '2';
  });
  const zoomOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  assert.equal(zoomOverflow, false, 'Overflow with 200% CSS zoom');
  report.zoomReflow = true;
  await page.evaluate(() => {
    document.documentElement.style.zoom = '';
  });
  assert.deepEqual(errors, []);
  await writeFile('artifacts/ui-verification.json', JSON.stringify(report, null, 2));
  const violations = report.accessibility.flatMap((result) => result.violations);
  assert.equal(
    violations.length,
    0,
    JSON.stringify(
      violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => ({ target: n.target, failureSummary: n.failureSummary })),
      })),
      null,
      2,
    ),
  );
  console.log(
    'PASS: 5 responsive widths, 200% CSS zoom, desktop/mobile accessibility, keyboard skip link, navigation, reduced motion, no browser errors.',
  );
} finally {
  await writeFile('artifacts/ui-verification.json', JSON.stringify(report, null, 2));
  await browser.close();
}
