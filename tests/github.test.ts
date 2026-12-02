import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { projects } from '../src/data/portfolio.ts';
import {
  clearGitHubReposCache,
  computeLanguageShares,
  decodeBase64Utf8,
  extractGitHubRepoIdentity,
  fetchGitHubRepos,
  fetchSyncedGitHubProjects,
  formatRepoTitle,
  formatRepoUpdatedDate,
  GITHUB_PROFILE_URL,
  GITHUB_REPOS_ENDPOINT,
  inferProjectCategory,
  mapGitHubReposToProjects,
  normalizeGitHubRepos,
  parseReadmeContent,
} from '../src/lib/github.ts';
import { safeWebUrl } from '../src/lib/links.ts';

test('GITHUB_PROFILE_URL and GITHUB_REPOS_ENDPOINT are valid HTTPS URLs with per_page=100', () => {
  assert.equal(safeWebUrl(GITHUB_PROFILE_URL), 'https://github.com/RoronoaZoro1206');
  assert.ok(safeWebUrl(GITHUB_REPOS_ENDPOINT)?.startsWith('https://api.github.com/users/'));
  assert.ok(GITHUB_REPOS_ENDPOINT.includes('per_page=100'));
});

test('extractGitHubRepoIdentity and formatRepoTitle normalize slugs and preserve technical acronyms', () => {
  assert.deepEqual(extractGitHubRepoIdentity('https://github.com/BlackShark404/BananaVision'), {
    owner: 'blackshark404',
    repo: 'bananavision',
    fullKey: 'blackshark404/bananavision',
    repoSlug: 'bananavision',
  });
  assert.deepEqual(
    extractGitHubRepoIdentity('https://github.com/RoronoaZoro1206/BananaVision-fork'),
    {
      owner: 'roronoazoro1206',
      repo: 'bananavision-fork',
      fullKey: 'roronoazoro1206/bananavision-fork',
      repoSlug: 'bananavision',
    },
  );
  assert.equal(extractGitHubRepoIdentity('https://evil.example.com/owner/repo'), null);
  assert.equal(extractGitHubRepoIdentity('javascript:alert(1)'), null);

  assert.equal(formatRepoTitle('DBMS'), 'DBMS');
  assert.equal(formatRepoTitle('dbms'), 'DBMS');
  assert.equal(formatRepoTitle('campus-shuttle-tracker'), 'Campus Shuttle Tracker');
  assert.equal(formatRepoTitle('ctu_iot_rest_api'), 'CTU IoT REST API');
  assert.equal(formatRepoTitle('aspnet-rbac-sql-ui'), 'ASP.NET RBAC SQL UI');
  assert.equal(formatRepoTitle('csharp_ux_sdk'), 'C# UX SDK');
});

test('normalizeGitHubRepos excludes profile README repo, empty/config repos, forks, archived, self-portfolio, and unsafe URLs', () => {
  assert.deepEqual(normalizeGitHubRepos(null), []);
  assert.deepEqual(normalizeGitHubRepos({ message: 'Not Found' }), []);

  const rawPayload = [
    {
      id: 1,
      name: 'Older-Repo',
      description: 'First description\r\nwith newline and meaningful context',
      html_url: 'https://github.com/RoronoaZoro1206/Older-Repo',
      homepage: 'https://older-demo.vercel.app',
      language: 'JavaScript',
      topics: ['rest-api', 'postgresql'],
      size: 420,
      stargazers_count: 2,
      forks_count: 1,
      pushed_at: '2026-05-10T08:00:00Z',
      fork: false,
      archived: false,
    },
    {
      id: 2,
      name: 'DBMS',
      description: null,
      html_url: 'https://github.com/RoronoaZoro1206/DBMS',
      homepage: 'javascript:alert(1)',
      language: 'Python',
      topics: [],
      size: 497,
      stargazers_count: 5,
      forks_count: 0,
      default_branch: 'main',
      license: { spdx_id: 'MIT' },
      pushed_at: '2026-11-29T12:00:00Z',
      fork: false,
      archived: false,
    },
    {
      id: 3,
      name: 'RoronoaZoro1206',
      description: 'Profile',
      html_url: 'https://github.com/RoronoaZoro1206/RoronoaZoro1206',
      language: null,
      size: 29,
      fork: false,
      archived: false,
    },
    {
      id: 4,
      name: 'Empty-Repo',
      description: 'Empty repository',
      html_url: 'https://github.com/RoronoaZoro1206/Empty-Repo',
      language: 'TypeScript',
      size: 0,
      fork: false,
      archived: false,
    },
    {
      id: 5,
      name: '.github',
      description: 'Org config',
      html_url: 'https://github.com/RoronoaZoro1206/.github',
      language: null,
      size: 12,
      fork: false,
      archived: false,
    },
    {
      id: 6,
      name: 'dotfiles',
      description: 'Local shell config',
      html_url: 'https://github.com/RoronoaZoro1206/dotfiles',
      language: 'Shell',
      size: 80,
      fork: false,
      archived: false,
    },
    {
      id: 7,
      name: 'Tiny-Notes',
      description: 'readme',
      html_url: 'https://github.com/RoronoaZoro1206/Tiny-Notes',
      language: null,
      topics: [],
      size: 18,
      fork: false,
      archived: false,
    },
    {
      id: 8,
      name: 'Forked-Repo',
      html_url: 'https://github.com/RoronoaZoro1206/Forked-Repo',
      fork: true,
    },
    {
      id: 9,
      name: 'Archived-Repo',
      html_url: 'https://github.com/RoronoaZoro1206/Archived-Repo',
      fork: false,
      archived: true,
    },
    {
      id: 10,
      name: 'Lawrence-Ramirez-Website-Portfolio',
      html_url: 'https://github.com/RoronoaZoro1206/Lawrence-Ramirez-Website-Portfolio',
      language: 'TypeScript',
      size: 22222,
      fork: false,
      archived: false,
    },
    {
      id: 11,
      name: 'Custom-Self-Slug',
      html_url: 'https://github.com/RoronoaZoro1206/Custom-Self-Slug',
      homepage: 'https://lawrence-ramirez-website-portfolio.vercel.app/',
      language: 'TypeScript',
      size: 500,
      fork: false,
      archived: false,
    },
    {
      id: 12,
      name: 'Evil-Host-Repo',
      html_url: 'https://evil.example.com/RoronoaZoro1206/Evil-Host-Repo',
      fork: false,
    },
    {
      id: 13,
      name: 'Insecure-Http-Repo',
      html_url: 'http://github.com/RoronoaZoro1206/Insecure-Http-Repo',
      fork: false,
    },
  ];

  const normalized = normalizeGitHubRepos(rawPayload);
  assert.equal(normalized.length, 2);

  assert.equal(normalized[0].name, 'DBMS');
  assert.equal(normalized[0].description, null);
  assert.equal(normalized[0].homepageUrl, undefined);
  assert.equal(normalized[0].language, 'Python');
  assert.equal(normalized[0].license, 'MIT');
  assert.equal(normalized[0].sizeKb, 497);

  assert.equal(normalized[1].name, 'Older-Repo');
  assert.equal(normalized[1].description, 'First description with newline and meaningful context');
  assert.equal(normalized[1].homepageUrl, 'https://older-demo.vercel.app/');
  assert.deepEqual(normalized[1].topics, ['REST API', 'PostgreSQL']);
});

test('inferProjectCategory accurately classifies database, AI, hardware, web, civic, and neutral software repos', () => {
  assert.equal(
    inferProjectCategory({
      name: 'DBMS',
      description: null,
      language: 'Python',
      languages: { Python: 93830, PLpgSQL: 15658 },
    }),
    'Database Systems & Backend',
  );
  assert.notEqual(
    inferProjectCategory({ name: 'DBMS', description: null, language: 'Python' }),
    'Civic Tech & Public Services',
  );
  assert.equal(
    inferProjectCategory({
      name: 'leaf-yolo-detector',
      description: 'Real-time YOLOv8 and OpenCV plant disease inference pipeline',
      language: 'Python',
    }),
    'Computer Vision & AI Systems',
  );
  assert.equal(
    inferProjectCategory({
      name: 'esp32-rfid-gate',
      description: 'Hardware sensor telemetry controller',
      language: 'C++',
    }),
    'Biometrics & Hardware Systems',
  );
  assert.equal(
    inferProjectCategory({
      name: 'design-system-ui',
      description: 'Accessible React component primitives',
      language: 'TypeScript',
    }),
    'Frontend & Web Architecture',
  );
  assert.equal(
    inferProjectCategory({
      name: 'barangay-service-desk',
      description: 'Municipal citizen request portal',
      language: 'PHP',
    }),
    'Civic Tech & Public Services',
  );
  assert.equal(
    inferProjectCategory({
      name: 'algo-sandbox',
      description: null,
      language: null,
    }),
    'Software Engineering',
  );
});

test('decodeBase64Utf8, parseReadmeContent, and computeLanguageShares extract clean metadata', () => {
  const sampleReadme = [
    '---',
    'title: Ignored Frontmatter',
    '---',
    '<!-- internal comment -->',
    '# Campus Shuttle Tracker — CTU',
    '',
    '[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://example.com)',
    '<p align="center"><img src="banner.png" alt="banner" /></p>',
    '',
    'Real-time **GPS shuttle telemetry** and [route ETA](https://example.com) web platform built with `React` and `FastAPI` backed by PostgreSQL.',
    '',
    '## Key Features',
    '- **Live Vehicle Tracking**: Streams campus shuttle coordinates over WebSockets.',
    '- **Route Arrival Predictions**: Calculates stop-by-stop student ETAs dynamically.',
    '- **Role-Based Access Control**: Dispatcher console with RBAC route scheduling.',
    '',
    '## Installation',
    '```bash',
    'npm install && npm run dev',
    '```',
    '- npm run build',
  ].join('\n');

  const encoded = Buffer.from(sampleReadme, 'utf8')
    .toString('base64')
    .replace(/(.{60})/g, '$1\n');
  const decoded = decodeBase64Utf8(encoded);
  assert.equal(decoded, sampleReadme);

  const parsed = parseReadmeContent(decoded);
  assert.equal(parsed.title, 'Campus Shuttle Tracker — CTU');
  assert.equal(
    parsed.summary,
    'Real-time GPS shuttle telemetry and route ETA web platform built with React and FastAPI backed by PostgreSQL.',
  );
  assert.equal(parsed.highlights.length, 3);
  assert.match(parsed.highlights[0], /Live Vehicle Tracking/);
  assert.match(parsed.highlights[1], /Route Arrival Predictions/);
  assert.match(parsed.highlights[2], /Role-Based Access Control/);
  assert.ok(parsed.detectedTech.includes('React'));
  assert.ok(parsed.detectedTech.includes('FastAPI'));
  assert.ok(parsed.detectedTech.includes('PostgreSQL'));
  assert.ok(parsed.detectedTech.includes('Role-Based Access Control (RBAC)'));

  const shares = computeLanguageShares({ Python: 93830, PLpgSQL: 15658 });
  assert.deepEqual(shares, [
    { name: 'Python', bytes: 93830, percentage: 85.7 },
    { name: 'PL/pgSQL', bytes: 15658, percentage: 14.3 },
  ]);
});

test('fetchSyncedGitHubProjects enriches README-backed and README-less repos while skipping curated and profile repos', async () => {
  clearGitHubReposCache();

  const requestedUrls: string[] = [];
  const shuttleReadmeBase64 = Buffer.from(
    [
      '# Campus Shuttle Tracker',
      '',
      '[![CI](https://img.shields.io/badge/ci-pass-green)](https://github.com)',
      '',
      'Real-time campus shuttle GPS telemetry and student route ETA platform engineered with React, TypeScript, and FastAPI.',
      '',
      '## Engineering Highlights',
      '- Live WebSocket shuttle location streaming across campus stops',
      '- Automated stop-level ETA calculations with PostgreSQL spatial queries',
      '- Dispatcher schedule management console with role-based access control',
    ].join('\n'),
    'utf8',
  ).toString('base64');

  const mockList = [
    {
      id: 200,
      name: 'RoronoaZoro1206',
      description: 'Profile',
      html_url: 'https://github.com/RoronoaZoro1206/RoronoaZoro1206',
      language: null,
      size: 29,
      pushed_at: '2026-12-02T11:00:00Z',
      fork: false,
    },
    {
      id: 201,
      name: 'monthsary',
      description: 'Already curated project-08',
      html_url: 'https://github.com/RoronoaZoro1206/monthsary',
      language: 'TypeScript',
      size: 1200,
      pushed_at: '2026-11-29T12:00:00Z',
      fork: false,
    },
    {
      id: 202,
      name: 'BananaVision-fork',
      description: 'Cross-owner match against BlackShark404/BananaVision',
      html_url: 'https://github.com/RoronoaZoro1206/BananaVision-fork',
      language: 'Python',
      size: 3500,
      pushed_at: '2026-11-28T12:00:00Z',
      fork: false,
    },
    {
      id: 203,
      name: 'campus-shuttle-tracker',
      description: null,
      html_url: 'https://github.com/RoronoaZoro1206/campus-shuttle-tracker',
      homepage: 'https://shuttle-demo.vercel.app',
      language: 'TypeScript',
      topics: ['gis'],
      size: 840,
      stargazers_count: 4,
      default_branch: 'main',
      license: { spdx_id: 'MIT' },
      pushed_at: '2026-12-02T09:30:00Z',
      fork: false,
    },
    {
      id: 204,
      name: 'DBMS',
      description: null,
      html_url: 'https://github.com/RoronoaZoro1206/DBMS',
      language: 'Python',
      topics: [],
      size: 497,
      stargazers_count: 0,
      default_branch: 'main',
      pushed_at: '2026-12-01T08:00:00Z',
      fork: false,
    },
  ];

  const mockFetch: typeof fetch = async (input) => {
    const url = String(input);
    requestedUrls.push(url);

    if (url.includes('/users/RoronoaZoro1206/repos')) {
      return new Response(JSON.stringify(mockList), { status: 200 });
    }
    if (url.endsWith('/repos/roronoazoro1206/campus-shuttle-tracker/languages')) {
      return new Response(JSON.stringify({ TypeScript: 64000, Python: 28000, CSS: 8000 }), {
        status: 200,
      });
    }
    if (url.endsWith('/repos/roronoazoro1206/campus-shuttle-tracker/contents')) {
      return new Response(
        JSON.stringify([{ name: 'README.md' }, { name: 'src' }, { name: 'Dockerfile' }]),
        { status: 200 },
      );
    }
    if (url.endsWith('/repos/roronoazoro1206/campus-shuttle-tracker/readme')) {
      return new Response(JSON.stringify({ encoding: 'base64', content: shuttleReadmeBase64 }), {
        status: 200,
      });
    }
    if (url.endsWith('/repos/roronoazoro1206/DBMS/languages')) {
      return new Response(JSON.stringify({ Python: 93830, PLpgSQL: 15658 }), { status: 200 });
    }
    if (url.endsWith('/repos/roronoazoro1206/DBMS/contents')) {
      return new Response(
        JSON.stringify([
          { name: 'Phase-2-RBAC.sql' },
          { name: 'TOMS-CONTINUE-FINAL-CLEAN.sql' },
          { name: 'helpdesk.py' },
          { name: 'helpdesk_dump.sql' },
          { name: 'update_student_procedure.txt' },
        ]),
        { status: 200 },
      );
    }
    throw new Error(`Unexpected URL requested: ${url}`);
  };

  const result = await fetchSyncedGitHubProjects(projects, {
    now: 2_000_000,
    fetchImpl: mockFetch,
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.fromCache, false);
    assert.equal(result.projects.length, 2);

    // Ensure /readme was never called for README-less DBMS (avoiding 404 console noise)
    assert.equal(
      requestedUrls.some((u) => u.includes('/DBMS/readme')),
      false,
    );
    // Ensure curated/profile repos never triggered enrichment calls
    assert.equal(
      requestedUrls.some((u) => u.includes('monthsary') || u.includes('RoronoaZoro1206/languages')),
      false,
    );

    const [shuttle, dbms] = result.projects;
    assert.equal(shuttle.title, 'Campus Shuttle Tracker');
    assert.equal(shuttle.url, 'https://shuttle-demo.vercel.app/');
    assert.equal(
      shuttle.description,
      'Real-time campus shuttle GPS telemetry and student route ETA platform engineered with React, TypeScript, and FastAPI.',
    );
    assert.equal(shuttle.highlights?.length, 3);
    assert.ok(shuttle.technologies.includes('TypeScript'));
    assert.ok(shuttle.technologies.includes('React'));
    assert.ok(shuttle.technologies.includes('FastAPI'));
    assert.equal(shuttle.technologies.includes('GitHub Repository'), false);
    assert.equal(shuttle.repoPreview?.fullName, 'RoronoaZoro1206/campus-shuttle-tracker');
    assert.equal(shuttle.repoPreview?.license, 'MIT');

    assert.equal(dbms.title, 'DBMS');
    assert.equal(dbms.category, 'Database Systems & Backend');
    assert.match(dbms.description, /university helpdesk and database management system/i);
    assert.match(dbms.description, /Python and PL\/pgSQL/);
    assert.equal(dbms.highlights?.length, 3);
    assert.ok(dbms.highlights?.some((h) => h.startsWith('Implements Role-Based Access Control')));
    assert.ok(dbms.highlights?.some((h) => h.includes('(@RoronoaZoro1206)')));
    assert.ok(dbms.technologies.includes('Python'));
    assert.ok(dbms.technologies.includes('PostgreSQL'));
    assert.ok(dbms.technologies.includes('PL/pgSQL'));
    assert.ok(dbms.technologies.includes('Role-Based Access Control (RBAC)'));
    assert.ok(dbms.technologies.includes('Stored Procedures & Triggers'));
    assert.equal(dbms.technologies.includes('GitHub Repository'), false);
    assert.equal(dbms.repoPreview?.fullName, 'RoronoaZoro1206/DBMS');
    assert.deepEqual(dbms.repoPreview?.languages, [
      { name: 'Python', bytes: 93830, percentage: 85.7 },
      { name: 'PL/pgSQL', bytes: 15658, percentage: 14.3 },
    ]);
  }

  // Warm cache hit should make zero network calls
  const cachedResult = await fetchSyncedGitHubProjects(projects, {
    now: 2_005_000,
    fetchImpl: async () => {
      throw new Error('Network should not be hit when repo + enrichment caches are warm');
    },
  });
  assert.equal(cachedResult.ok, true);
  if (cachedResult.ok) {
    assert.equal(cachedResult.fromCache, true);
    assert.equal(cachedResult.projects.length, 2);
  }

  clearGitHubReposCache();
});

test('mapGitHubReposToProjects deduplicates curated and cross-owner repos even without enrichment payload', () => {
  const normalized = normalizeGitHubRepos([
    {
      id: 301,
      name: 'monthsary',
      description: 'Already curated project-08',
      html_url: 'https://github.com/RoronoaZoro1206/monthsary',
      language: 'TypeScript',
      size: 600,
      pushed_at: '2026-11-29T12:00:00Z',
      fork: false,
    },
    {
      id: 302,
      name: 'campus-shuttle-tracker',
      description: 'Real-time campus shuttle GPS tracker and route ETA dashboard.',
      html_url: 'https://github.com/RoronoaZoro1206/campus-shuttle-tracker',
      homepage: 'https://shuttle-demo.vercel.app',
      language: 'TypeScript',
      topics: ['react', 'postgresql', 'gis'],
      size: 512,
      pushed_at: '2026-12-02T09:30:00Z',
      fork: false,
    },
  ]);

  const synced = mapGitHubReposToProjects(normalized, projects);
  assert.equal(synced.length, 1);
  assert.equal(synced[0].title, 'Campus Shuttle Tracker');
  assert.equal(synced[0].syncedFromGitHub, true);
  assert.ok((synced[0].highlights?.length ?? 0) >= 2);
  assert.ok(synced[0].repoPreview);
  assert.equal(synced[0].updatedAtLabel, 'Dec 2, 2026');
});

test('formatRepoUpdatedDate formats valid ISO timestamps and handles invalid strings safely', () => {
  assert.equal(formatRepoUpdatedDate('2026-11-29T12:00:00Z'), 'Nov 29, 2026');
  assert.equal(formatRepoUpdatedDate(''), 'Recently updated');
  assert.equal(formatRepoUpdatedDate('not-a-date'), 'Recently updated');
});

test('fetchGitHubRepos caches valid responses and handles rate-limit, invalid payload, and network errors cleanly', async () => {
  clearGitHubReposCache();

  let calls = 0;
  const mockRepos = [
    {
      id: 101,
      name: 'Campus-Shuttle-Tracker',
      description: 'Campus shuttle tracker web dashboard with live stop ETAs',
      html_url: 'https://github.com/RoronoaZoro1206/Campus-Shuttle-Tracker',
      language: 'TypeScript',
      size: 340,
      stargazers_count: 3,
      forks_count: 0,
      pushed_at: '2026-12-01T10:00:00Z',
      fork: false,
    },
  ];

  const first = await fetchGitHubRepos({
    now: 1_000_000,
    fetchImpl: async () => {
      calls += 1;
      return new Response(JSON.stringify(mockRepos), { status: 200 });
    },
  });
  assert.equal(first.ok, true);
  if (first.ok) {
    assert.equal(first.fromCache, false);
    assert.equal(first.repos.length, 1);
    assert.equal(first.repos[0].name, 'Campus-Shuttle-Tracker');
  }
  assert.equal(calls, 1);

  const cached = await fetchGitHubRepos({
    now: 1_000_500,
    fetchImpl: async () => {
      calls += 1;
      throw new Error('Should not be called while cache is warm');
    },
  });
  assert.equal(cached.ok, true);
  if (cached.ok) {
    assert.equal(cached.fromCache, true);
    assert.equal(cached.repos.length, 1);
  }
  assert.equal(calls, 1);

  const rateLimited = await fetchGitHubRepos({
    bypassCache: true,
    fetchImpl: async () => new Response('{"message":"API rate limit exceeded"}', { status: 403 }),
  });
  assert.equal(rateLimited.ok, false);
  if (!rateLimited.ok) {
    assert.equal(rateLimited.reason, 'rate_limit');
  }

  const invalidPayload = await fetchGitHubRepos({
    bypassCache: true,
    fetchImpl: async () => new Response('{"unexpected":true}', { status: 200 }),
  });
  assert.equal(invalidPayload.ok, false);
  if (!invalidPayload.ok) {
    assert.equal(invalidPayload.reason, 'invalid_payload');
  }

  const offline = await fetchGitHubRepos({
    bypassCache: true,
    fetchImpl: async () => {
      throw new Error('Offline');
    },
  });
  assert.equal(offline.ok, false);
  if (!offline.ok) {
    assert.equal(offline.reason, 'network');
  }

  clearGitHubReposCache();
});

test('vercel.json Content-Security-Policy permits https://api.github.com in connect-src while preserving strict directives', () => {
  const rawVercel = readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8');
  const parsed = JSON.parse(rawVercel) as {
    headers?: Array<{ headers?: Array<{ key: string; value: string }> }>;
  };

  const allHeaders = (parsed.headers ?? []).flatMap((entry) => entry.headers ?? []);
  const cspHeader = allHeaders.find((h) => h.key === 'Content-Security-Policy');
  assert.ok(cspHeader, 'Content-Security-Policy header must exist in vercel.json');

  const directives = Object.fromEntries(
    cspHeader.value
      .split(';')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const [name, ...rest] = part.split(/\s+/);
        return [name, rest];
      }),
  );

  assert.deepEqual(directives['default-src'], ["'self'"]);
  assert.ok(
    directives['connect-src']?.includes('https://api.github.com'),
    'connect-src in vercel.json must allow https://api.github.com for live GitHub repo fetches',
  );
  assert.deepEqual(directives['frame-ancestors'], ["'none'"]);
  assert.deepEqual(directives['base-uri'], ["'self'"]);
  assert.deepEqual(directives['form-action'], ["'self'"]);
});
