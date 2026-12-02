import { safeWebUrl } from './links.ts';

export const GITHUB_USERNAME = 'RoronoaZoro1206';
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
export const GITHUB_REPOS_ENDPOINT = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12&type=owner`;

const SESSION_CACHE_KEY = 'portfolio-github-repos-v1';
const DEFAULT_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_REPO_LIMIT = 6;

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string;
  url: string;
  homepageUrl?: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

export type GitHubFetchResult =
  | {
      ok: true;
      repos: GitHubRepoItem[];
      fromCache: boolean;
    }
  | {
      ok: false;
      reason: 'rate_limit' | 'network' | 'invalid_payload';
      message: string;
    };

interface CacheEnvelope {
  timestamp: number;
  repos: GitHubRepoItem[];
}

let memoryCache: CacheEnvelope | null = null;

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function isAllowedGitHubRepoUrl(candidate: string | undefined): candidate is string {
  if (!candidate) return false;
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === 'https:' && parsed.hostname.toLowerCase() === 'github.com';
  } catch {
    return false;
  }
}

/**
 * Validates, sanitizes, sorts, and bounds raw GitHub REST API repository items.
 * Rejects forks, disabled repositories, and any entry without a valid https://github.com URL.
 */
export function normalizeGitHubRepos(
  payload: unknown,
  limit = DEFAULT_REPO_LIMIT,
): GitHubRepoItem[] {
  if (!Array.isArray(payload)) return [];

  const normalized: GitHubRepoItem[] = [];

  for (const raw of payload) {
    if (!raw || typeof raw !== 'object') continue;
    const rec = raw as Record<string, unknown>;

    if (rec.fork === true || rec.disabled === true || rec.private === true) continue;

    const id = typeof rec.id === 'number' && Number.isFinite(rec.id) ? rec.id : undefined;
    const name = cleanText(rec.name, 100);
    const safeRepoUrl = safeWebUrl(typeof rec.html_url === 'string' ? rec.html_url : undefined);
    if (id === undefined || !name || !isAllowedGitHubRepoUrl(safeRepoUrl)) continue;

    const rawHomepage = typeof rec.homepage === 'string' ? rec.homepage.trim() : '';
    const safeHomepage = rawHomepage ? safeWebUrl(rawHomepage) : undefined;

    const description =
      cleanText(rec.description, 220) || 'Public software engineering repository on GitHub.';
    const language = cleanText(rec.language, 40) || null;

    const stars =
      typeof rec.stargazers_count === 'number' && Number.isFinite(rec.stargazers_count)
        ? Math.max(0, Math.floor(rec.stargazers_count))
        : 0;
    const forks =
      typeof rec.forks_count === 'number' && Number.isFinite(rec.forks_count)
        ? Math.max(0, Math.floor(rec.forks_count))
        : 0;

    const rawDate =
      typeof rec.pushed_at === 'string' && rec.pushed_at
        ? rec.pushed_at
        : typeof rec.updated_at === 'string'
          ? rec.updated_at
          : '';
    const parsedTime = Date.parse(rawDate);
    const updatedAt = Number.isFinite(parsedTime) ? new Date(parsedTime).toISOString() : '';

    normalized.push({
      id,
      name,
      description,
      url: safeRepoUrl,
      ...(safeHomepage ? { homepageUrl: safeHomepage } : {}),
      language,
      stars,
      forks,
      updatedAt,
    });
  }

  normalized.sort((a, b) => {
    const timeA = a.updatedAt ? Date.parse(a.updatedAt) : 0;
    const timeB = b.updatedAt ? Date.parse(b.updatedAt) : 0;
    return timeB - timeA;
  });

  return normalized.slice(0, Math.max(1, limit));
}

export function formatRepoUpdatedDate(isoDate: string): string {
  if (!isoDate) return 'Recently updated';
  const parsed = Date.parse(isoDate);
  if (!Number.isFinite(parsed)) return 'Recently updated';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(parsed));
  } catch {
    return 'Recently updated';
  }
}

function readSessionCache(now: number, ttlMs: number): GitHubRepoItem[] | null {
  if (memoryCache && now - memoryCache.timestamp < ttlMs) {
    return memoryCache.repos;
  }

  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    const raw = window.sessionStorage.getItem(SESSION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CacheEnvelope>;
    if (
      typeof parsed.timestamp !== 'number' ||
      now - parsed.timestamp >= ttlMs ||
      !Array.isArray(parsed.repos)
    ) {
      return null;
    }
    const revalidated = parsed.repos.filter(
      (item) =>
        item &&
        typeof item.id === 'number' &&
        typeof item.name === 'string' &&
        isAllowedGitHubRepoUrl(safeWebUrl(item.url)),
    );
    if (revalidated.length === 0) return null;
    memoryCache = { timestamp: parsed.timestamp, repos: revalidated };
    return revalidated;
  } catch {
    return null;
  }
}

function writeSessionCache(now: number, repos: GitHubRepoItem[]) {
  memoryCache = { timestamp: now, repos };
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify({ timestamp: now, repos }));
    }
  } catch {
    // sessionStorage quota or privacy mode ignored
  }
}

export function clearGitHubReposCache() {
  memoryCache = null;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.removeItem(SESSION_CACHE_KEY);
    }
  } catch {
    // ignored
  }
}

export async function fetchGitHubRepos(options?: {
  endpoint?: string;
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
  bypassCache?: boolean;
  cacheTtlMs?: number;
  now?: number;
  limit?: number;
}): Promise<GitHubFetchResult> {
  const now = options?.now ?? Date.now();
  const ttlMs = options?.cacheTtlMs ?? DEFAULT_CACHE_TTL_MS;
  const limit = options?.limit ?? DEFAULT_REPO_LIMIT;

  if (!options?.bypassCache) {
    const cached = readSessionCache(now, ttlMs);
    if (cached) {
      return { ok: true, repos: cached.slice(0, limit), fromCache: true };
    }
  }

  const endpoint = safeWebUrl(options?.endpoint ?? GITHUB_REPOS_ENDPOINT);
  const fetchFn = options?.fetchImpl ?? (typeof fetch !== 'undefined' ? fetch : undefined);

  if (!endpoint || !fetchFn) {
    return {
      ok: false,
      reason: 'network',
      message: 'Live GitHub repository feed is unavailable in this environment.',
    };
  }

  try {
    const response = await fetchFn(endpoint, {
      method: 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal: options?.signal,
    });

    if (response.status === 403 || response.status === 429) {
      return {
        ok: false,
        reason: 'rate_limit',
        message:
          'GitHub API rate limit reached for unauthenticated requests. Browse all repositories directly on GitHub.',
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        reason: 'network',
        message: `GitHub API returned HTTP ${response.status}. Browse all repositories directly on GitHub.`,
      };
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      return {
        ok: false,
        reason: 'invalid_payload',
        message: 'Received an unexpected response from GitHub. Browse repositories on GitHub.',
      };
    }

    const repos = normalizeGitHubRepos(payload, limit);
    if (repos.length > 0) {
      writeSessionCache(now, repos);
    }
    return { ok: true, repos, fromCache: false };
  } catch {
    return {
      ok: false,
      reason: 'network',
      message:
        'Unable to reach the live GitHub API right now. Browse all public repositories directly on GitHub.',
    };
  }
}
