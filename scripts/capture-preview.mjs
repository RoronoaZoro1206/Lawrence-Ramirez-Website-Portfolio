import { chromium } from '@playwright/test';

const artifactDir =
  'C:/Users/Roronoa Zoro/.gemini/antigravity-ide/brain/d51de733-f678-45f6-ba6b-5eb6fe7e152b';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

await page.goto('http://127.0.0.1:3000');
await page.waitForTimeout(600);

// Scroll down and back up to trigger scroll reveals
await page.evaluate(async () => {
  const distance = 400;
  const delay = 50;
  while (
    document.scrollingElement.scrollTop + window.innerHeight <
    document.scrollingElement.scrollHeight
  ) {
    document.scrollingElement.scrollBy(0, distance);
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  await new Promise((resolve) => setTimeout(resolve, 200));
  window.scrollTo(0, 0);
});
await page.waitForTimeout(600);

// Capture Light Mode Full Page
await page.screenshot({ path: `${artifactDir}/portfolio-light-desktop.png`, fullPage: true });

// Toggle to Dark Mode
const themeButton = page.locator('.theme-toggle');
await themeButton.click();
await page.waitForTimeout(600);

// Capture Dark Mode Full Page
await page.screenshot({ path: `${artifactDir}/portfolio-dark-desktop.png`, fullPage: true });

// Capture Mobile Dark and Light
await page.setViewportSize({ width: 375, height: 812 });
await page.waitForTimeout(500);
await page.screenshot({ path: `${artifactDir}/portfolio-dark-mobile.png`, fullPage: true });

await themeButton.click();
await page.waitForTimeout(600);
await page.screenshot({ path: `${artifactDir}/portfolio-light-mobile.png`, fullPage: true });

await browser.close();
console.log('Screenshots captured successfully.');
