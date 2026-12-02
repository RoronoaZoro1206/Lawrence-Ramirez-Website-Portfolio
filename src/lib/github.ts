import type { Project } from '../data/portfolio.ts';
import { safeWebUrl } from './links.ts';

export const GITHUB_USERNAME = 'RoronoaZoro1206';
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
export const GITHUB_REPOS_ENDPOINT = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`;

const SESSION_CACHE_KEY = 'portfolio-github-repos-v2';
const DEFAULT_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_REPO_LIMIT = 100;

const SELF_REPO_SLUGS = new Set([
  'website-portfolio',
  'lawrence-ramirez-website-portfolio',
  'programming-portfolio',
]);

const SELF_PORTFOLIO_HOSTS = new Set(['lawrence-ramirez-website-portfolio.vercel.app']);

const KNOWN_ACRONYMS: Record<string, string> = {
  ai: 'AI',
  api: 'API',
  apis: 'APIs',
  cli: 'CLI',
  cms: 'CMS',
  crud: 'CRUD',
  csp: 'CSP',
  css: 'CSS',
  css3: 'CSS3',
  ctu: 'CTU',
  db: 'DB',
  erp: 'ERP',
  gis: 'GIS',
  gui: 'GUI',
  html: 'HTML',
  html5: 'HTML5',
  http: 'HTTP',
  https: 'HTTPS',
  iot: 'IoT',
  js: 'JavaScript',
  jwt: 'JWT',
  llm: 'LLM',
  ml: 'ML',
  mvc: 'MVC',
  ncip: 'NCIP',
  nlp: 'NLP',
  nodejs: 'Node.js',
  oauth: 'OAuth',
  ocr: 'OCR',
  orm: 'ORM',
  php: 'PHP',
  pos: 'POS',
  postgres: 'PostgreSQL',
  postgresql: 'PostgreSQL',
  pwa: 'PWA',
  rbac: 'RBAC',
  rest: 'REST',
  sdk: 'SDK',
  spa: 'SPA',
  ssg: 'SSG',
  ts: 'TypeScript',
  ui: 'UI',
  ux: 'UX',
  wcag: 'WCAG',
};

export interface GitHubRepoItem {
  id: number;
  name: string;
  fullName: string;
  description: string;
  url: string;
  homepageUrl?: string;
  language: string | null;
  topics: string[];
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

function normalizeSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function stripForkSuffix(slug: string): string {
  return slug.replace(/-fork$/i, '');
}

/**
 * Extracts normalized `{ fullKey: "owner/repo", repoSlug: "repo" }` from a GitHub HTTPS URL.
 */
export function extractGitHubRepoIdentity(
  url: string | undefined,
): { fullKey: string; repoSlug: string } | null {
  const safe = safeWebUrl(url);
  if (!safe) return null;
  try {
    const parsed = new URL(safe);
    if (parsed.protocol !== 'https:' || parsed.hostname.toLowerCase() !== 'github.com') {
      return null;
    }
    const parts = parsed.pathname
      .split('/')
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length < 2) return null;
    const owner = parts[0].toLowerCase();
    const repo = parts[1].toLowerCase().replace(/\.git$/i, '');
    if (!owner || !repo) return null;
    return {
      fullKey: `${owner}/${repo}`,
      repoSlug: stripForkSuffix(normalizeSlug(repo)),
    };
  } catch {
    return null;
  }
}

function isPortfolioSelfRepo(name: string, homepageUrl?: string): boolean {
  const slug = stripForkSuffix(normalizeSlug(name));
  if (SELF_REPO_SLUGS.has(slug)) return true;

  if (homepageUrl) {
    try {
      const host = new URL(homepageUrl).hostname.toLowerCase();
      if (SELF_PORTFOLIO_HOSTS.has(host)) return true;
    } catch {
      // ignore invalid URL
    }
  }
  return false;
}

/**
 * Formats a GitHub repository slug (kebab-case, snake_case, or camelCase) into a readable title.
 */
export function formatRepoTitle(rawName: string): string {
  const cleaned = rawName.trim();
  if (!cleaned) return 'GitHub Repository';

  const spaced = cleaned
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();

  return spaced
    .split(' ')
    .map((word) => {
      const lower = word.toLowerCase();
      if (KNOWN_ACRONYMS[lower]) return KNOWN_ACRONYMS[lower];
      if (/^[A-Z0-9]{2,}$/.test(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function formatTopicTag(topic: string): string {
  const cleaned = cleanText(topic, 36);
  if (!cleaned) return '';
  const lower = cleaned.toLowerCase();
  if (KNOWN_ACRONYMS[lower]) return KNOWN_ACRONYMS[lower];
  return cleaned
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => {
      const pLower = part.toLowerCase();
      if (KNOWN_ACRONYMS[pLower]) return KNOWN_ACRONYMS[pLower];
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(' ');
}

function inferProjectCategory(repo: GitHubRepoItem): string {
  const corpus = [repo.name, repo.description, repo.language ?? '', ...repo.topics]
    .join(' ')
    .toLowerCase();

  if (/\b(vision|yolo|opencv|pytorch|ai|ml|inference|edge)\b/.test(corpus)) {
    return 'Edge AI & Computer Vision';
  }
  if (/\b(biometric|fingerprint|arduino|hardware|iot|inventory|tracker|resource)\b/.test(corpus)) {
    return 'Biometrics & Resource Systems';
  }
  if (/\b(civic|government|municipal|public|barangay|portal)\b/.test(corpus)) {
    return 'Civic Tech & Public Services';
  }
  return 'Frontend & Web Architecture';
}

function inferProjectArtwork(repo: GitHubRepoItem): Project['artwork'] {
  const lang = (repo.language ?? '').toLowerCase();
  if (['python', 'c++', 'c#', 'c', 'rust', 'go'].includes(lang)) {
    return 'systems';
  }
  if (['php', 'java', 'kotlin', 'ruby'].includes(lang)) {
    return 'structure';
  }
  return 'interface';
}

/**
 * Validates, sanitizes, sorts, and bounds raw GitHub REST API repository items.
 * Rejects forks, archived, disabled, private, self-portfolio, and unsafe URLs.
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

    if (
      rec.fork === true ||
      rec.archived === true ||
      rec.disabled === true ||
      rec.private === true
    ) {
      continue;
    }

    const id = typeof rec.id === 'number' && Number.isFinite(rec.id) ? rec.id : undefined;
    const name = cleanText(rec.name, 100);
    const identity = extractGitHubRepoIdentity(
      typeof rec.html_url === 'string' ? rec.html_url : undefined,
    );
    const safeRepoUrl = safeWebUrl(typeof rec.html_url === 'string' ? rec.html_url : undefined);
    if (id === undefined || !name || !identity || !safeRepoUrl) continue;

    const rawHomepage = typeof rec.homepage === 'string' ? rec.homepage.trim() : '';
    const safeHomepage = rawHomepage ? safeWebUrl(rawHomepage) : undefined;

    if (isPortfolioSelfRepo(name, safeHomepage)) continue;

    const description =
      cleanText(rec.description, 260) ||
      `Public software repository maintained on GitHub (@${GITHUB_USERNAME}).`;
    const language = cleanText(rec.language, 40) || null;

    const rawTopics = Array.isArray(rec.topics) ? rec.topics : [];
    const topics: string[] = [];
    const seenTopics = new Set<string>();
    for (const rawTopic of rawTopics) {
      const formatted = formatTopicTag(typeof rawTopic === 'string' ? rawTopic : '');
      if (!formatted) continue;
      const key = formatted.toLowerCase();
      if (!seenTopics.has(key)) {
        seenTopics.add(key);
        topics.push(formatted);
      }
      if (topics.length >= 6) break;
    }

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
      fullName: identity.fullKey,
      description,
      url: safeRepoUrl,
      ...(safeHomepage ? { homepageUrl: safeHomepage } : {}),
      language,
      topics,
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

/**
 * Deduplicates normalized GitHub repositories against curated portfolio projects
 * (matching both full `owner/repo` keys and cross-owner canonical repo slugs such as
 * `BlackShark404/BananaVision`) and converts newly discovered repositories into `Project` entries.
 */
export function mapGitHubReposToProjects(
  repos: GitHubRepoItem[],
  curatedProjects: readonly Project[],
): Project[] {
  const curatedFullKeys = new Set<string>();
  const curatedRepoSlugs = new Set<string>();

  for (const project of curatedProjects) {
    for (const candidateUrl of [project.sourceUrl, project.url]) {
      const identity = extractGitHubRepoIdentity(candidateUrl);
      if (identity) {
        curatedFullKeys.add(identity.fullKey);
        curatedRepoSlugs.add(identity.repoSlug);
      }
    }
  }

  const seenNewKeys = new Set<string>();
  const syncedProjects: Project[] = [];

  for (const repo of repos) {
    if (isPortfolioSelfRepo(repo.name, repo.homepageUrl)) continue;

    const identity = extractGitHubRepoIdentity(repo.url);
    if (!identity) continue;

    if (curatedFullKeys.has(identity.fullKey) || curatedRepoSlugs.has(identity.repoSlug)) {
      continue;
    }
    if (seenNewKeys.has(identity.fullKey)) continue;
    seenNewKeys.add(identity.fullKey);

    const safeSource = safeWebUrl(repo.url);
    if (!safeSource) continue;
    const safeDestination = safeWebUrl(repo.homepageUrl) ?? safeSource;

    const techSet = new Map<string, string>();
    if (repo.language) {
      techSet.set(repo.language.toLowerCase(), repo.language);
    }
    for (const topic of repo.topics) {
      const key = topic.toLowerCase();
      if (!techSet.has(key)) {
        techSet.set(key, topic);
      }
    }
    const technologies =
      techSet.size > 0 ? Array.from(techSet.values()).slice(0, 8) : ['GitHub Repository'];

    syncedProjects.push({
      id: `github-repo-${repo.id}`,
      title: formatRepoTitle(repo.name),
      description: repo.description,
      category: inferProjectCategory(repo),
      technologies,
      highlights: [],
      artwork: inferProjectArtwork(repo),
      url: safeDestination,
      sourceUrl: safeSource,
      syncedFromGitHub: true,
      updatedAtLabel: formatRepoUpdatedDate(repo.updatedAt),
    });
  }

  return syncedProjects;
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
        Boolean(extractGitHubRepoIdentity(item.url)),
    );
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
      message: 'Live GitHub repository sync is unavailable in this environment.',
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
          'GitHub API rate limit reached for unauthenticated requests. Showing curated repositories.',
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        reason: 'network',
        message: `GitHub API returned HTTP ${response.status}. Showing curated repositories.`,
      };
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      return {
        ok: false,
        reason: 'invalid_payload',
        message: 'Received an unexpected response from GitHub. Showing curated repositories.',
      };
    }

    const repos = normalizeGitHubRepos(payload, limit);
    writeSessionCache(now, repos);
    return { ok: true, repos, fromCache: false };
  } catch {
    return {
      ok: false,
      reason: 'network',
      message:
        'Unable to reach the live GitHub API right now. Showing curated portfolio repositories.',
    };
  }
}
