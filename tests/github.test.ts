import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import {
  clearGitHubReposCache,
  fetchGitHubRepos,
  formatRepoUpdatedDate,
  GITHUB_PROFILE_URL,
  GITHUB_REPOS_ENDPOINT,
  normalizeGitHubRepos,
} from '../src/lib/github.ts';
import { safeWebUrl } from '../src/lib/links.ts';

test('GITHUB_PROFILE_URL and GITHUB_REPOS_ENDPOINT are valid HTTPS URLs', () => {
  assert.equal(safeWebUrl(GITHUB_PROFILE_URL), 'https://github.com/RoronoaZoro1206');
  assert.ok(safeWebUrl(GITHUB_REPOS_ENDPOINT)?.startsWith('https://api.github.com/users/'));
});

test('normalizeGitHubRepos filters unsafe/forked entries, sanitizes text, and sorts newest first', () => {
  assert.deepEqual(normalizeGitHubRepos(null), []);
  assert.deepEqual(normalizeGitHubRepos({ message: 'Not Found' }), []);

  const rawPayload = [
    {
      id: 1,
      name: 'Older-Repo',
      description: 'First description\r\nwith newline',
      html_url: 'https://github.com/RoronoaZoro1206/Older-Repo',
      homepage: 'https://older-demo.vercel.app',
      language: 'JavaScript',
      stargazers_count: 2,
      forks_count: 1,
      pushed_at: '2026-05-10T08:00:00Z',
      fork: false,
    },
    {
      id: 2,
      name: 'Newest-Repo',
      description: null,
      html_url: 'https://github.com/RoronoaZoro1206/Newest-Repo',
      homepage: 'javascript:alert(1)',
      language: 'TypeScript',
      stargazers_count: 5,
      forks_count: 0,
      pushed_at: '2026-11-29T12:00:00Z',
      fork: false,
    },
    {
      id: 3,
      name: 'Forked-Repo',
      description: 'Should be skipped',
      html_url: 'https://github.com/RoronoaZoro1206/Forked-Repo',
      fork: true,
    },
    {
      id: 4,
      name: 'Evil-Host-Repo',
      description: 'Non-GitHub host must be rejected',
      html_url: 'https://evil.example.com/RoronoaZoro1206/Evil-Host-Repo',
      fork: false,
    },
    {
      id: 5,
      name: 'Insecure-Http-Repo',
      description: 'Plain HTTP must be rejected',
      html_url: 'http://github.com/RoronoaZoro1206/Insecure-Http-Repo',
      fork: false,
    },
  ];

  const normalized = normalizeGitHubRepos(rawPayload, 6);
  assert.equal(normalized.length, 2);

  assert.equal(normalized[0].name, 'Newest-Repo');
  assert.equal(normalized[0].description, 'Public software engineering repository on GitHub.');
  assert.equal(normalized[0].homepageUrl, undefined);
  assert.equal(normalized[0].language, 'TypeScript');
  assert.equal(normalized[0].stars, 5);

  assert.equal(normalized[1].name, 'Older-Repo');
  assert.equal(normalized[1].description, 'First description with newline');
  assert.equal(normalized[1].homepageUrl, 'https://older-demo.vercel.app/');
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
      name: 'Website-Portfolio',
      description: 'Software engineering portfolio',
      html_url: 'https://github.com/RoronoaZoro1206/Website-Portfolio',
      language: 'TypeScript',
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
    assert.equal(first.repos[0].name, 'Website-Portfolio');
  }
  assert.equal(calls, 1);

  // Second call within TTL uses cache without hitting fetchImpl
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

  // Rate-limit response (HTTP 403)
  const rateLimited = await fetchGitHubRepos({
    bypassCache: true,
    fetchImpl: async () => new Response('{"message":"API rate limit exceeded"}', { status: 403 }),
  });
  assert.equal(rateLimited.ok, false);
  if (!rateLimited.ok) {
    assert.equal(rateLimited.reason, 'rate_limit');
  }

  // Non-array JSON response
  const invalidPayload = await fetchGitHubRepos({
    bypassCache: true,
    fetchImpl: async () => new Response('{"unexpected":true}', { status: 200 }),
  });
  assert.equal(invalidPayload.ok, false);
  if (!invalidPayload.ok) {
    assert.equal(invalidPayload.reason, 'invalid_payload');
  }

  // Network failure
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
