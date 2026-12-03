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
const mockShuttleReadmeBase64 = Buffer.from(
  [
    '# Campus Shuttle Tracker',
    '',
    '[![CI](https://img.shields.io/badge/ci-pass-green)](https://github.com)',
    '',
    'Real-time campus shuttle route telemetry and student ETA web dashboard built with React, TypeScript, and FastAPI.',
    '',
    '## Key Features',
    '- Live WebSocket shuttle GPS telemetry across campus stops',
    '- Automated stop-by-stop arrival predictions backed by PostgreSQL',
    '- Role-based dispatcher console for route schedule management',
  ].join('\n'),
  'utf8',
).toString('base64');

const mockGitHubRepos = [
  {
    id: 900,
    name: 'RoronoaZoro1206',
    description: 'Profile',
    html_url: 'https://github.com/RoronoaZoro1206/RoronoaZoro1206',
    language: null,
    size: 29,
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-02T15:00:00Z',
    fork: false,
    archived: false,
  },
  {
    id: 901,
    name: 'Website-Portfolio',
    description: 'Self-portfolio repo (must be excluded from auto-sync).',
    html_url: 'https://github.com/RoronoaZoro1206/Website-Portfolio',
    language: 'TypeScript',
    size: 22222,
    stargazers_count: 2,
    forks_count: 0,
    pushed_at: '2026-12-01T10:00:00Z',
    fork: false,
    archived: false,
  },
  {
    id: 902,
    name: 'monthsary',
    description: 'Curated project-08 (must be deduplicated).',
    html_url: 'https://github.com/RoronoaZoro1206/monthsary',
    language: 'TypeScript',
    size: 1400,
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-11-29T12:00:00Z',
    fork: false,
    archived: false,
  },
  {
    id: 903,
    name: 'BananaVision-fork',
    description: 'Cross-owner match against BlackShark404/BananaVision (must be deduplicated).',
    html_url: 'https://github.com/RoronoaZoro1206/BananaVision-fork',
    language: 'Python',
    size: 4800,
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-11-28T09:00:00Z',
    fork: false,
    archived: false,
  },
  {
    id: 904,
    name: 'Forked-Demo',
    description: 'Forked repo (must be excluded).',
    html_url: 'https://github.com/RoronoaZoro1206/Forked-Demo',
    language: 'JavaScript',
    size: 320,
    fork: true,
    archived: false,
  },
  {
    id: 905,
    name: 'Archived-Prototype',
    description: 'Archived repo (must be excluded).',
    html_url: 'https://github.com/RoronoaZoro1206/Archived-Prototype',
    language: 'JavaScript',
    size: 210,
    fork: false,
    archived: true,
  },
  {
    id: 908,
    name: 'DBMS',
    description: null,
    html_url: 'https://github.com/RoronoaZoro1206/DBMS',
    language: 'Python',
    topics: [],
    size: 497,
    default_branch: 'main',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-02T10:00:00Z',
    fork: false,
    archived: false,
  },
  {
    id: 909,
    name: 'campus-shuttle-tracker',
    description: null,
    html_url: 'https://github.com/RoronoaZoro1206/campus-shuttle-tracker',
    homepage: 'https://shuttle-demo.vercel.app',
    language: 'TypeScript',
    topics: ['gis'],
    size: 840,
    default_branch: 'main',
    license: { spdx_id: 'MIT' },
    stargazers_count: 4,
    forks_count: 0,
    pushed_at: '2026-12-02T14:00:00Z',
    fork: false,
    archived: false,
  },
];
await page.route('https://api.github.com/users/RoronoaZoro1206/repos*', async (route) => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify(mockGitHubRepos),
  });
});
await page.route('https://api.github.com/repos/**', async (route) => {
  const url = route.request().url().toLowerCase();
  if (url.endsWith('/dbms/languages')) {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ Python: 93830, PLpgSQL: 15658 }),
    });
    return;
  }
  if (url.endsWith('/dbms/contents')) {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { name: 'Phase-2-RBAC.sql' },
        { name: 'helpdesk.py' },
        { name: 'helpdesk_dump.sql' },
        { name: 'update_student_procedure.txt' },
      ]),
    });
    return;
  }
  if (url.endsWith('/campus-shuttle-tracker/languages')) {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ TypeScript: 64000, Python: 28000, CSS: 8000 }),
    });
    return;
  }
  if (url.endsWith('/campus-shuttle-tracker/contents')) {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ name: 'README.md' }, { name: 'src' }]),
    });
    return;
  }
  if (url.endsWith('/campus-shuttle-tracker/readme')) {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ encoding: 'base64', content: mockShuttleReadmeBase64 }),
    });
    return;
  }
  await route.fulfill({
    status: 404,
    contentType: 'application/json',
    body: '{"message":"Not Found"}',
  });
});
const report = {
  url: baseURL,
  widths: [],
  accessibility: [],
  navigation: [],
  isolatedTabsVerified: false,
  ctaNavigationVerified: false,
  historyNavigationVerified: false,
  themePersistenceVerified: false,
  cursorFollowerVerified: false,
  githubReposVerified: false,
  contactSuccessVerified: false,
  reducedMotion: false,
  zoomReflow: false,
};
await mkdir('artifacts', { recursive: true });
await mkdir('docs/screenshots', { recursive: true });
try {
  // 1. Default root load -> Home tab isolated & CursorFollower initial hidden -> smooth track
  const response = await page.goto(baseURL);
  assert.equal(response.status(), 200);
  await page.getByRole('heading', { level: 1 }).waitFor();
  assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
  assert.equal(await page.locator('main > section').count(), 1);
  assert.equal(await page.locator('section#home').count(), 1);
  assert.equal(await page.locator('section#portfolio').count(), 0);
  assert.equal(await page.locator('section#education').count(), 0);
  assert.equal(await page.locator('a[href="#"], a[href^="javascript:"]').count(), 0);

  // 1b. CursorFollower starts hidden at load, centers on pointermove, accents on interactive hover, hides on mouseleave
  const cursorFollower = page.locator('.cursor-follower');
  const cursorRing = page.locator('.cursor-follower-ring');
  assert.equal(await cursorFollower.count(), 1, 'Desktop fine-pointer should mount CursorFollower');
  assert.equal(await cursorFollower.getAttribute('aria-hidden'), 'true');
  assert.equal(
    await cursorFollower.evaluate((el) => getComputedStyle(el).pointerEvents),
    'none',
    'CursorFollower must never block pointer events',
  );
  assert.notEqual(
    await page.evaluate(() => getComputedStyle(document.body).cursor),
    'none',
    'Native browser cursor must remain visible',
  );
  assert.equal(
    await cursorFollower.evaluate((el) => el.classList.contains('is-visible')),
    false,
    'CursorFollower must stay hidden before first pointer movement',
  );
  assert.equal(await cursorRing.evaluate((el) => getComputedStyle(el).opacity), '0');

  // Verify 1:1 zero-delay pointer tracking (no sluggish lerp tail)
  await page.mouse.move(260, 220);
  await page.mouse.move(520, 340, { steps: 1 });
  assert.equal(
    await cursorFollower.evaluate((el) => el.classList.contains('is-visible')),
    true,
    'CursorFollower must become visible immediately on pointer movement',
  );
  const ringBox = await cursorRing.boundingBox();
  assert.ok(ringBox, 'CursorFollower ring must have a bounding box');
  assert.ok(
    Math.abs(ringBox.x + ringBox.width / 2 - 520) <= 1 &&
      Math.abs(ringBox.y + ringBox.height / 2 - 340) <= 1,
    `Cursor ring center must align 1:1 with pointer (520, 340) without lag, got ${JSON.stringify(ringBox)}`,
  );
  await page.waitForTimeout(200); // allow opacity CSS fade-in for screenshot
  const lightRingColor = await cursorRing.evaluate((el) => getComputedStyle(el).borderTopColor);
  await page.screenshot({
    path: 'artifacts/cursor-ring-light.png',
    clip: { x: 420, y: 240, width: 200, height: 200 },
  });

  const ctaBox = await page.getByRole('link', { name: 'Explore selected work' }).boundingBox();
  assert.ok(ctaBox);
  await page.mouse.move(ctaBox.x + ctaBox.width / 2, ctaBox.y + ctaBox.height / 2, { steps: 5 });
  await page.waitForTimeout(220);
  assert.equal(
    await cursorFollower.evaluate((el) => el.classList.contains('is-interactive')),
    true,
    'CursorFollower should enter interactive state over links/buttons',
  );
  await page.screenshot({
    path: 'artifacts/cursor-ring-hover-light.png',
    clip: {
      x: Math.max(0, Math.floor(ctaBox.x - 24)),
      y: Math.max(0, Math.floor(ctaBox.y - 24)),
      width: Math.ceil(ctaBox.width + 48),
      height: Math.ceil(ctaBox.height + 48),
    },
  });

  await page.evaluate(() => {
    document.documentElement.dispatchEvent(new MouseEvent('mouseleave'));
  });
  assert.equal(
    await cursorFollower.evaluate((el) => el.classList.contains('is-visible')),
    false,
    'CursorFollower must hide when pointer leaves the window',
  );

  // 2. Responsive widths & Axe accessibility across Home and tabs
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
      await page.waitForTimeout(300);
      const accessibility = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
        .analyze();
      report.accessibility.push({ width, tab: 'home', violations: accessibility.violations });
    }
  }

  // 3. Mobile menu closes upon tab selection at 375px
  await page.setViewportSize({ width: 375, height: 1000 });
  const menuBtn = page.locator('.mobile-menu-toggle');
  await menuBtn.click();
  assert.equal(await menuBtn.getAttribute('aria-expanded'), 'true');
  await page.getByRole('navigation').getByRole('link', { name: 'Education', exact: true }).click();
  assert.equal(await menuBtn.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('section#education').count(), 1);
  assert.equal(await page.locator('section#home').count(), 0);

  // 4. Desktop keyboard skip link & isolated tab-page navigation
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(baseURL);
  await page.getByRole('heading', { level: 1 }).waitFor();
  await page.bringToFront();
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').innerText(), 'Skip to content');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'main');

  // 4a. Skip link and back-to-top must stay on the current tab page (no reset to Home)
  await page.goto(`${baseURL}/#portfolio`);
  await page.reload(); // hash-only navigation keeps focus on <main>; reload resets the tab order
  await page.locator('section#portfolio').waitFor();
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').innerText(), 'Skip to content');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
  assert.equal(
    await page.locator('section#portfolio').count(),
    1,
    'Skip link must keep the Portfolio tab active',
  );
  assert.equal(await page.locator('section#home').count(), 0);
  assert.equal(new URL(page.url()).hash, '#portfolio');

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const backToTop = page.locator('.back-to-top-button.is-visible');
  await backToTop.waitFor();
  assert.equal(await backToTop.getAttribute('href'), '#portfolio');
  await backToTop.click();
  await page.waitForFunction(() => window.scrollY === 0);
  assert.equal(new URL(page.url()).hash, '#portfolio', 'Back to top must not rewrite the tab URL');
  assert.equal(await page.locator('section#portfolio').count(), 1);

  // 4a-2. Back/Forward to a history entry whose hash is not a tab route restores that entry's tab
  await page.goto('about:blank'); // a fresh document load, not a same-page fragment change
  await page.goto(`${baseURL}/#main`);
  await page.locator('section#home').waitFor();
  await page.getByRole('navigation').getByRole('link', { name: 'Portfolio', exact: true }).click();
  await page.locator('section#portfolio').waitFor();
  await page.goBack();
  await page.waitForFunction(() => location.hash === '#main');
  assert.equal(
    await page.locator('section#home').count(),
    1,
    'Back to /#main must show the Home tab recorded on that entry',
  );
  assert.equal(
    await page.title(),
    'Lawrence Ramirez — BSIT Student & Aspiring Full-Stack / AI Systems Engineer',
  );
  await page.goForward();
  await page.waitForFunction(() => location.hash === '#portfolio');
  assert.equal(await page.locator('section#portfolio').count(), 1);
  await page.goto(`${baseURL}/#portfolio`);
  await page.locator('section#portfolio').waitFor();

  // 4b. Switching tabs from a scrolled position must start the new page at the top immediately
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForFunction(() => window.scrollY > 240);
  await page.getByRole('navigation').getByRole('link', { name: 'Experience', exact: true }).click();
  assert.equal(await page.locator('section#experience').count(), 1);
  assert.equal(
    await page.evaluate(() => window.scrollY),
    0,
    'Tab switches must jump to the top instantly instead of smooth-scrolling through the new page',
  );

  for (const [label, hash, sectionId] of [
    ['Portfolio', '#portfolio', 'portfolio'],
    ['Experience', '#experience', 'experience'],
    ['Skills', '#skills', 'skills'],
    ['Education', '#education', 'education'],
    ['Contacts', '#contacts', 'contacts'],
    ['Home', '#home', 'home'],
  ]) {
    const navLink = page.getByRole('navigation').getByRole('link', { name: label, exact: true });
    await navLink.click();
    assert.equal(new URL(page.url()).hash, hash);
    assert.equal(await navLink.getAttribute('aria-current'), 'page');
    assert.equal(await page.locator('main > section').count(), 1);
    assert.equal(await page.locator(`section#${sectionId}`).count(), 1);
    assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
    const scrollY = await page.evaluate(() => window.scrollY);
    assert.equal(scrollY, 0, `Expected scrollY=0 after switching to ${label}`);
    assert.equal(
      await page.title(),
      sectionId === 'home'
        ? 'Lawrence Ramirez — BSIT Student & Aspiring Full-Stack / AI Systems Engineer'
        : `${label} — Lawrence Ramirez`,
      `Expected a dedicated document title on the ${label} tab`,
    );

    if (sectionId === 'experience') {
      assert.equal(
        await page.locator('section#experience .placeholder-badge').count(),
        0,
        'Experience tab must not contain mock placeholder badges',
      );
      assert.equal(
        await page.locator('section#experience .experience-card').count(),
        0,
        'Experience tab must not render filler employment cards when experiences is empty',
      );
      assert.equal(
        await page.locator('section#experience .experience-empty-card').count(),
        1,
        'Experience tab must render the student early-career status card',
      );
      assert.equal(
        await page.locator('section#experience h2#experience-empty-heading').innerText(),
        'Formal Work Experience: Not Yet Available — Currently a Student',
      );
      const expText = await page.locator('section#experience').innerText();
      assert.equal(expText.includes('Timeline coming soon'), false);
      assert.equal(expText.includes('Details coming soon'), false);
      assert.ok(expText.includes('Bachelor of Science in Information Technology (BSIT)'));
      assert.ok(expText.includes('Cebu Technological University – Main Campus (2023 – 2027)'));
      assert.ok(
        expText.includes(
          'OJT / internships, junior software roles, and collaborative engineering projects',
        ),
      );
      assert.equal(await page.locator('section#experience a[href="#portfolio"]').count(), 1);
      assert.equal(await page.locator('section#experience a[href="#education"]').count(), 1);
      assert.equal(await page.locator('section#experience a[href="#contacts"]').count(), 1);
      await page.screenshot({ path: 'artifacts/experience-light.png', fullPage: true });
    }

    if (sectionId === 'portfolio') {
      const shuttleCard = page.locator('article[aria-labelledby="github-repo-909-title"]');
      const dbmsCard = page.locator('article[aria-labelledby="github-repo-908-title"]');
      await shuttleCard.waitFor();
      await dbmsCard.waitFor();
      assert.equal(
        await page.getByRole('article').count(),
        10,
        'Portfolio must render 8 curated projects + 2 enriched auto-synced GitHub projects',
      );
      const portfolioText = await page.locator('section#portfolio').innerText();
      assert.ok(portfolioText.includes('CebuCare Medical Center'));
      assert.ok(portfolioText.includes('PELEC2 Midterm'));
      assert.ok(portfolioText.includes('Monthsary'));
      assert.ok(portfolioText.includes('Campus Shuttle Tracker'));
      assert.equal(portfolioText.includes('Website Portfolio'), false);
      assert.equal(portfolioText.includes('Forked Demo'), false);
      assert.equal(portfolioText.includes('Archived Prototype'), false);
      assert.equal(
        portfolioText.includes('Roronoa Zoro1206'),
        false,
        'Profile repo must be hidden',
      );
      assert.equal(portfolioText.includes('GitHub Repository'), false);
      assert.equal(
        portfolioText.includes('Public software repository maintained on GitHub'),
        false,
        'Synced cards must not use the generic placeholder description',
      );
      assert.equal(
        await page.locator('section#portfolio .project-live-sync-badge').count(),
        2,
        'Auto-synced GitHub projects must display the GitHub Live Sync badge',
      );

      // DBMS: README-less repo enriched from /languages + /contents, categorized correctly
      const dbmsText = await dbmsCard.innerText();
      assert.match(dbmsText, /Database Systems & Backend/i);
      assert.equal(/Civic Tech/i.test(dbmsText), false, 'DBMS must never be Civic Tech');
      assert.ok(dbmsText.includes('PostgreSQL'));
      assert.ok(dbmsText.includes('PL/pgSQL'));
      assert.equal(await dbmsCard.locator('.repo-spec-preview').count(), 1);
      assert.equal(await dbmsCard.locator('.repo-spec-segment').count(), 2);
      assert.equal(await dbmsCard.locator('.highlights-list li').count(), 3);

      // Campus Shuttle Tracker: README-backed summary + highlights
      const shuttleText = await shuttleCard.innerText();
      assert.ok(shuttleText.includes('Real-time campus shuttle route telemetry'));
      assert.ok(shuttleText.includes('Live WebSocket shuttle GPS telemetry'));
      assert.equal(await shuttleCard.locator('.repo-spec-preview').count(), 1);
      assert.equal(await shuttleCard.locator('.highlights-list li').count(), 3);
      assert.equal(
        await shuttleCard.getByRole('link', { name: /Open live deployment/ }).count(),
        1,
      );

      const projectImages = page.locator('section#portfolio img.project-image');
      assert.equal(await projectImages.count(), 8);
      // Cards 2-8 load lazily, so bring each into view before waiting for it
      for (let i = 0; i < 8; i += 1) {
        await projectImages.nth(i).scrollIntoViewIfNeeded();
      }
      await page.waitForFunction(() =>
        [...document.querySelectorAll('img.project-image')].every(
          (img) => img.complete && img.naturalWidth > 0,
        ),
      );
      const sources = await projectImages.evaluateAll((imgs) => imgs.map((img) => img.currentSrc));
      for (const src of sources) {
        assert.ok(src.endsWith('.webp'), `Project screenshot must load as WebP: ${src}`);
      }
      // Capture visual proof of enriched auto-synced cards (desktop light + 375px mobile)
      await dbmsCard.scrollIntoViewIfNeeded();
      await dbmsCard.screenshot({ path: 'artifacts/github-enriched-light.png' });
      await page.setViewportSize({ width: 375, height: 1000 });
      await dbmsCard.scrollIntoViewIfNeeded();
      const mobileGeometry = await page.evaluate(() => ({
        client: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
      }));
      assert.ok(
        mobileGeometry.scroll <= mobileGeometry.client + 1,
        `Synced cards overflow at 375px: ${JSON.stringify(mobileGeometry)}`,
      );
      const specClip = await dbmsCard
        .locator('.repo-spec-preview')
        .evaluate((el) => el.scrollHeight > el.clientHeight + 1);
      assert.equal(specClip, false, 'Repository Spec Preview must not clip at 375px');
      await dbmsCard.screenshot({ path: 'artifacts/github-enriched-mobile.png' });
      await page.setViewportSize({ width: 1440, height: 1000 });
      report.githubReposVerified = true;
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    }

    if (sectionId === 'skills') {
      assert.equal(
        await page.locator('section#skills .about-copy .engineering-ledger').count(),
        1,
        'Skills tab must keep the left column and STACK & METHODOLOGIES ledger intact',
      );
      assert.equal(
        await page.locator('section#skills .skills-panel .skill-group').count(),
        4,
        'The toolkit panel must display 4 summarized skill groups',
      );
      const groupLabels = await page
        .locator('section#skills .skills-panel .skill-group h3')
        .allInnerTexts();
      assert.deepEqual(groupLabels, [
        'Frontend',
        'Backend & Databases',
        'Mobile, AI & IoT',
        'Tools & Practices',
      ]);
      const groupIndices = await page
        .locator('section#skills .skills-panel .skill-group-index')
        .allInnerTexts();
      assert.deepEqual(groupIndices, ['01', '02', '03', '04']);
      const toolkitText = await page.locator('section#skills .skills-panel').innerText();
      assert.equal(toolkitText.includes('Methodologies & Architecture'), false);
      assert.equal(toolkitText.includes('Radix UI'), false);
      assert.equal(toolkitText.includes('SQLAlchemy'), false);
      assert.equal(toolkitText.includes('Entity Framework Core'), false);
      assert.equal(toolkitText.includes('PHP, Go'), false);
      assert.ok(toolkitText.includes('HTML5, CSS3, JavaScript, TypeScript'));
      assert.ok(toolkitText.includes('Python, FastAPI'));
      assert.ok(toolkitText.includes('React Native, Expo'));
      assert.ok(toolkitText.includes('REST APIs & Biometric SDKs'));
      await page.screenshot({ path: 'artifacts/skills-light.png', fullPage: true });
    }

    if (sectionId === 'education') {
      assert.equal(
        await page.locator('section#education .placeholder-badge').count(),
        0,
        'Education tab must not contain mock placeholder badges',
      );
      const eduText = await page.locator('section#education').innerText();
      // Cebu Technological University - Main Campus assertions
      assert.ok(eduText.includes('Cebu Technological University - Main Campus'));
      assert.ok(eduText.includes('2023 – 2027'));
      assert.ok(eduText.includes('1.48'));
      assert.ok(eduText.includes('CHED TDP-TES Scholar'));
      assert.ok(
        eduText.includes('production software systems and AI builds showcased in this portfolio'),
      );
      // Don Vicente Rama Memorial National High School assertions
      assert.ok(eduText.includes('Don Vicente Rama Memorial National High School'));
      assert.ok(eduText.includes('2017 – 2023'));
      assert.ok(eduText.includes('STEM'));
      assert.ok(eduText.includes('SPFL'));
      assert.ok(eduText.includes('Special Program in Foreign Language'));
      assert.ok(eduText.includes('Spanish Language'));
      assert.ok(eduText.includes('2017 – 2020'));
      assert.ok(eduText.includes('97.3'));
      assert.ok(eduText.includes('96.5'));
      assert.ok(eduText.includes('High Honors'));
      assert.ok(eduText.includes('Life Science Category Research Presentation'));
      assert.ok(eduText.includes('Consistent Honor Student'));

      // Verify Google Maps links on both educational institutions
      const ctuMapLink = page.getByRole('link', {
        name: 'Open Cebu Technological University - Main Campus on Google Maps',
      });
      assert.equal(await ctuMapLink.isVisible(), true);
      assert.match(await ctuMapLink.getAttribute('href'), /^https:\/\/www\.google\.com\/maps\//);
      assert.equal(await ctuMapLink.getAttribute('target'), '_blank');
      assert.equal(await ctuMapLink.getAttribute('rel'), 'noopener noreferrer');

      const dvrmnhsMapLink = page.getByRole('link', {
        name: 'Open Don Vicente Rama Memorial National High School on Google Maps',
      });
      assert.equal(await dvrmnhsMapLink.isVisible(), true);
      assert.match(
        await dvrmnhsMapLink.getAttribute('href'),
        /^https:\/\/www\.google\.com\/maps\//,
      );
      assert.equal(await dvrmnhsMapLink.getAttribute('target'), '_blank');
      assert.equal(await dvrmnhsMapLink.getAttribute('rel'), 'noopener noreferrer');

      const sealImgs = page.locator('section#education img.education-logo-img');
      assert.equal(await sealImgs.count(), 2);

      const ctuSeal = sealImgs.nth(0);
      assert.equal(await ctuSeal.isVisible(), true);
      assert.equal(
        await ctuSeal.getAttribute('alt'),
        'Cebu Technological University Official Seal',
      );
      assert.equal(
        await ctuSeal.evaluate((el) => el.complete && el.naturalWidth > 0),
        true,
        'CTU seal image must load with naturalWidth > 0',
      );

      const dvrmnhsSeal = sealImgs.nth(1);
      assert.equal(await dvrmnhsSeal.isVisible(), true);
      assert.equal(
        await dvrmnhsSeal.getAttribute('alt'),
        'Don Vicente Rama Memorial National High School Official Seal',
      );
      assert.equal(
        await dvrmnhsSeal.evaluate((el) => el.complete && el.naturalWidth > 0),
        true,
        'DVRMNHS seal image must load with naturalWidth > 0',
      );

      // Cisco Introduction to Cybersecurity certification assertions
      assert.ok(eduText.includes('Introduction to Cybersecurity'));
      assert.ok(eduText.includes('Cisco Networking Academy'));
      assert.ok(eduText.includes('05 May 2026'));
      assert.ok(eduText.includes('fda401a8-5c7c-4dc7-adc1-81a9ca5eea90'));
      assert.ok(eduText.includes('Lynn Bloomer'));

      const certImg = page.locator('section#education img.certification-img').first();
      assert.equal(await certImg.isVisible(), true);
      assert.equal(
        await certImg.evaluate((el) => el.complete && el.naturalWidth > 0),
        true,
        'Cisco certificate preview image must load with naturalWidth > 0',
      );
      await page.screenshot({ path: 'artifacts/education-light.png', fullPage: true });

      // Certificate modal: focus moves in, stays in, and returns to the trigger on close
      const inspectBtn = page.getByRole('button', { name: /Inspect full certificate/i }).first();
      await inspectBtn.click();
      const certDialog = page.getByRole('dialog');
      await certDialog.waitFor();
      assert.equal(
        await page.evaluate(() => document.activeElement?.className),
        'certificate-modal-close',
        'Opening the certificate modal must move focus to its Close button',
      );
      await page.keyboard.press('Tab');
      assert.equal(
        await page.evaluate(() => !!document.activeElement?.closest('.certificate-modal-dialog')),
        true,
        'Tab must keep focus inside the certificate modal',
      );
      await page.keyboard.press('Shift+Tab');
      assert.equal(
        await page.evaluate(() => !!document.activeElement?.closest('.certificate-modal-dialog')),
        true,
        'Shift+Tab must keep focus inside the certificate modal',
      );
      await page.keyboard.press('Escape');
      await certDialog.waitFor({ state: 'detached' });
      assert.equal(
        await inspectBtn.evaluate((el) => el === document.activeElement),
        true,
        'Closing the certificate modal must return focus to the Inspect button',
      );
    }

    const tabAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
      .analyze();
    report.accessibility.push({ width: 1440, tab: sectionId, violations: tabAxe.violations });
    report.navigation.push({ label, hash });
  }
  report.isolatedTabsVerified = true;

  // 5. Internal CTA navigation (Home -> Portfolio, Experience CTAs -> Portfolio/Education/Contacts, Brand logo -> Home, Home -> Contacts)
  await page.getByRole('link', { name: 'Explore selected work' }).click();
  assert.equal(new URL(page.url()).hash, '#portfolio');
  assert.equal(await page.locator('section#portfolio').count(), 1);
  assert.equal(await page.locator('section#home').count(), 0);

  await page.getByRole('navigation').getByRole('link', { name: 'Experience', exact: true }).click();
  assert.equal(await page.locator('section#experience').count(), 1);
  await page.locator('section#experience a[href="#portfolio"]').click();
  assert.equal(new URL(page.url()).hash, '#portfolio');
  assert.equal(await page.locator('section#portfolio').count(), 1);
  assert.equal(await page.locator('section#experience').count(), 0);

  await page.getByRole('navigation').getByRole('link', { name: 'Experience', exact: true }).click();
  await page.locator('section#experience a[href="#education"]').click();
  assert.equal(new URL(page.url()).hash, '#education');
  assert.equal(await page.locator('section#education').count(), 1);

  await page.getByRole('navigation').getByRole('link', { name: 'Experience', exact: true }).click();
  await page.locator('section#experience a[href="#contacts"]').click();
  assert.equal(new URL(page.url()).hash, '#contacts');
  assert.equal(await page.locator('section#contacts').count(), 1);

  await page.locator('.wordmark').click();
  assert.equal(new URL(page.url()).hash, '#home');
  assert.equal(await page.locator('section#home').count(), 1);

  await page.getByRole('link', { name: 'Get in touch' }).click();
  assert.equal(new URL(page.url()).hash, '#contacts');
  assert.equal(await page.locator('section#contacts').count(), 1);
  report.ctaNavigationVerified = true;

  // 6. Contact Me form validation and mailto safety inside Contacts tab
  if ((await page.locator('a[href^="mailto:"]').count()) > 0) {
    const mailto = await page.locator('a[href^="mailto:"]').first().getAttribute('href');
    assert.match(mailto, /^mailto:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
  }
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  assert.equal(await page.locator('#contact-name-error').isVisible(), true);
  assert.equal(await page.locator('#contact-email-error').isVisible(), true);
  assert.equal(await page.locator('#contact-message-error').isVisible(), true);

  // Valid Contact submission displays clear role="status" confirmation banner
  await page.locator('#contact-name').fill('Mata Reviewer');
  await page.locator('#contact-email').fill('reviewer@matatechnologies.example.com');
  await page
    .locator('#contact-message')
    .fill('Reviewing your Web Development Intern Skills Showcase Challenge submission.');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  const successStatus = page.locator('.contact-form-status.is-success[role="status"]');
  await successStatus.waitFor();
  assert.equal(await successStatus.isVisible(), true);
  report.contactSuccessVerified = true;

  // 7. Browser Back / Forward navigation & direct URL hash load
  await page.goBack();
  assert.equal(new URL(page.url()).hash, '#home');
  assert.equal(await page.locator('section#home').count(), 1);
  await page.goForward();
  assert.equal(new URL(page.url()).hash, '#contacts');
  assert.equal(await page.locator('section#contacts').count(), 1);

  await page.goto(`${baseURL}/#education`);
  await page.getByRole('heading', { level: 1 }).waitFor();
  assert.equal(await page.locator('section#education').count(), 1);
  assert.equal(await page.locator('section#home').count(), 0);
  report.historyNavigationVerified = true;

  // 8. Theme toggle persistence across tab switches
  const initialTheme = await page.evaluate(() =>
    document.documentElement.getAttribute('data-theme'),
  );
  await page.locator('.theme-toggle').click();
  const toggledTheme = await page.evaluate(() =>
    document.documentElement.getAttribute('data-theme'),
  );
  assert.notEqual(toggledTheme, initialTheme);

  // Verify CursorFollower ring color adapts immediately in Dark mode
  await page.mouse.move(520, 260, { steps: 5 });
  await page.waitForTimeout(240);
  const darkRingColor = await page
    .locator('.cursor-follower-ring')
    .evaluate((el) => getComputedStyle(el).borderTopColor);
  assert.notEqual(
    darkRingColor,
    lightRingColor,
    `Cursor ring color must adapt between themes (light=${lightRingColor}, dark=${darkRingColor})`,
  );
  await page.screenshot({
    path: 'artifacts/cursor-ring-dark.png',
    clip: { x: 420, y: 160, width: 200, height: 200 },
  });
  await page.screenshot({ path: 'artifacts/education-dark.png', fullPage: true });

  // Dark-mode enriched GitHub card proof + Axe audit of Portfolio in dark theme
  await page.getByRole('navigation').getByRole('link', { name: 'Portfolio', exact: true }).click();
  const darkDbmsCard = page.locator('article[aria-labelledby="github-repo-908-title"]');
  await darkDbmsCard.waitFor();
  await darkDbmsCard.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await darkDbmsCard.screenshot({ path: 'artifacts/github-enriched-dark.png' });
  const darkPortfolioAxe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
    .analyze();
  report.accessibility.push({
    width: 1440,
    tab: 'portfolio-dark',
    violations: darkPortfolioAxe.violations,
  });
  await page.getByRole('navigation').getByRole('link', { name: 'Education', exact: true }).click();
  await page.locator('section#education').waitFor();
  const darkEduAxe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
    .analyze();
  report.accessibility.push({
    width: 1440,
    tab: 'education-dark',
    violations: darkEduAxe.violations,
  });
  await page.getByRole('navigation').getByRole('link', { name: 'Experience', exact: true }).click();
  assert.equal(await page.locator('section#experience').count(), 1);
  await page.screenshot({ path: 'artifacts/experience-dark.png', fullPage: true });
  const darkExpAxe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
    .analyze();
  report.accessibility.push({
    width: 1440,
    tab: 'experience-dark',
    violations: darkExpAxe.violations,
  });
  await page.getByRole('navigation').getByRole('link', { name: 'Skills', exact: true }).click();
  assert.equal(await page.locator('section#skills').count(), 1);
  assert.equal(
    await page.evaluate(() => document.documentElement.getAttribute('data-theme')),
    toggledTheme,
  );
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'artifacts/skills-dark.png', fullPage: true });
  const darkSkillsAxe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
    .analyze();
  report.accessibility.push({
    width: 1440,
    tab: 'skills-dark',
    violations: darkSkillsAxe.violations,
  });
  report.themePersistenceVerified = true;

  // Clicking a grouped skill pill filters Portfolio cleanly
  await page.getByRole('button', { name: 'View projects built with PostgreSQL, Firebase' }).click();
  await page.locator('section#portfolio').waitFor();
  assert.equal(new URL(page.url()).hash, '#portfolio');
  const filterBannerText = await page.locator('.active-filter-banner').innerText();
  assert.ok(filterBannerText.includes('PostgreSQL, Firebase'));
  assert.ok((await page.getByRole('article').count()) >= 6);

  // 8b. Certificate modal at a 200%-zoom-sized viewport: the scrollable body is keyboard reachable
  await page.setViewportSize({ width: 640, height: 360 });
  await page.goto(`${baseURL}/#education`);
  await page.locator('section#education').waitFor();
  const zoomInspect = page.getByRole('button', { name: /Inspect full certificate/i }).first();
  await zoomInspect.click();
  await page.getByRole('dialog').waitFor();
  await page.keyboard.press('Tab');
  assert.equal(
    await page.evaluate(() => document.activeElement?.classList.contains('certificate-modal-body')),
    true,
    'Tab from Close must reach the scrollable certificate body',
  );
  const scrollBefore = await page.evaluate(
    () => document.querySelector('.certificate-modal-body').scrollTop,
  );
  await page.keyboard.press('PageDown');
  await page.waitForTimeout(300);
  assert.ok(
    (await page.evaluate(() => document.querySelector('.certificate-modal-body').scrollTop)) >
      scrollBefore,
    'Keyboard scrolling must move the certificate body, not the page behind the modal',
  );
  const modalAxe = await new AxeBuilder({ page })
    .include('.certificate-modal-dialog')
    .withRules(['scrollable-region-focusable'])
    .analyze();
  assert.equal(modalAxe.violations.length, 0, 'Certificate body must be a focusable scroll region');
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.setViewportSize({ width: 1440, height: 1000 });

  // 9. Reduced motion, touch-device suppression & 200% CSS zoom reflow
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.cursor-follower').waitFor({ state: 'detached', timeout: 5000 });
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
    'auto',
  );
  assert.equal(
    await page.locator('.cursor-follower').count(),
    0,
    'CursorFollower must disable/unmount when prefers-reduced-motion: reduce is active',
  );
  report.reducedMotion = true;

  const touchContext = await browser.newContext({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
  });
  try {
    const touchPage = await touchContext.newPage();
    await touchPage.route('https://api.github.com/users/RoronoaZoro1206/repos*', async (route) => {
      await route.fulfill({
        status: 403,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'API rate limit exceeded' }),
      });
    });
    await touchPage.goto(baseURL);
    await touchPage.getByRole('heading', { level: 1 }).waitFor();
    assert.equal(
      await touchPage.locator('.cursor-follower').count(),
      0,
      'Touch/mobile devices must never mount a stuck CursorFollower ring',
    );
    await touchPage.goto(`${baseURL}/#portfolio`);
    await touchPage.locator('.github-sync-bar.is-fallback').waitFor();
    assert.equal(
      await touchPage.getByRole('article').count(),
      8,
      'All 8 curated projects must remain intact when GitHub API is rate-limited',
    );
    assert.equal(
      await touchPage.locator('.github-sync-bar.is-fallback').isVisible(),
      true,
      'Work tab must display graceful fallback status bar under API rate limiting',
    );
  } finally {
    await touchContext.close();
  }
  report.cursorFollowerVerified = true;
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

  // 10. Capture clean desktop README preview screenshots (Light & Dark Home)
  const previewContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  try {
    const previewPage = await previewContext.newPage();
    await previewPage.goto(baseURL);
    await previewPage.getByRole('heading', { level: 1 }).waitFor();
    await previewPage.waitForTimeout(450);
    await previewPage.screenshot({ path: 'docs/screenshots/portfolio-home-light.png' });
    await previewPage.locator('.theme-toggle').click();
    await previewPage.waitForTimeout(250);
    await previewPage.screenshot({ path: 'docs/screenshots/portfolio-home-dark.png' });
  } finally {
    await previewContext.close();
  }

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
    'PASS: 6 isolated tab pages, 5 responsive widths, 200% CSS zoom, desktop/mobile accessibility across all tabs, CTA & history navigation, theme persistence, Contact form validation, reduced motion, no browser errors.',
  );
} finally {
  await writeFile('artifacts/ui-verification.json', JSON.stringify(report, null, 2));
  await browser.close();
}
