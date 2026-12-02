import type { Project, RepoLanguageShare } from '../data/portfolio.ts';
import { safeWebUrl } from './links.ts';

export const GITHUB_USERNAME = 'RoronoaZoro1206';
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
export const GITHUB_REPOS_ENDPOINT = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`;

const REPOS_CACHE_KEY = 'portfolio-github-repos-v3';
const ENRICHMENT_CACHE_KEY = 'portfolio-github-enrichment-v1';
const DEFAULT_CACHE_TTL_MS = 45 * 60 * 1000; // 45 minutes
const DEFAULT_REPO_LIMIT = 100;
const MAX_ENRICHED_NEW_REPOS = 8;

const SELF_REPO_SLUGS = new Set([
  'website-portfolio',
  'lawrence-ramirez-website-portfolio',
  'programming-portfolio',
]);

const SELF_PORTFOLIO_HOSTS = new Set(['lawrence-ramirez-website-portfolio.vercel.app']);

const NON_PROJECT_SLUGS = new Set([
  'dotfiles',
  'config',
  'configs',
  'github-config',
  'profile',
  'readme',
]);

const GENERIC_DESCRIPTIONS = new Set([
  'profile',
  'my profile',
  'github profile',
  'readme',
  'config',
  'test',
  'testing',
]);

const KNOWN_ACRONYMS: Record<string, string> = {
  ai: 'AI',
  api: 'API',
  apis: 'APIs',
  aspnet: 'ASP.NET',
  cli: 'CLI',
  cms: 'CMS',
  crud: 'CRUD',
  csharp: 'C#',
  csp: 'CSP',
  css: 'CSS',
  css3: 'CSS3',
  ctu: 'CTU',
  db: 'DB',
  dbms: 'DBMS',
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
  plpgsql: 'PL/pgSQL',
  pos: 'POS',
  postgres: 'PostgreSQL',
  postgresql: 'PostgreSQL',
  pwa: 'PWA',
  rbac: 'RBAC',
  rest: 'REST',
  sdk: 'SDK',
  spa: 'SPA',
  sql: 'SQL',
  ssg: 'SSG',
  ts: 'TypeScript',
  ui: 'UI',
  ux: 'UX',
  wcag: 'WCAG',
};

const LANGUAGE_TO_TECH_TAGS: Record<string, string[]> = {
  TypeScript: ['TypeScript'],
  JavaScript: ['JavaScript'],
  Python: ['Python'],
  'C#': ['C#'],
  PHP: ['PHP'],
  HTML: ['HTML5'],
  CSS: ['CSS3'],
  SCSS: ['SCSS'],
  PLpgSQL: ['PostgreSQL', 'PL/pgSQL'],
  PLSQL: ['Oracle PL/SQL'],
  TSQL: ['SQL Server'],
  SQL: ['PostgreSQL'],
  'C++': ['C++'],
  C: ['C'],
  Java: ['Java'],
  Kotlin: ['Kotlin'],
  Go: ['Go'],
  Rust: ['Rust'],
  Shell: ['Shell Scripting'],
  Dockerfile: ['Docker'],
  Vue: ['Vue.js'],
  Svelte: ['Svelte'],
};

const README_FRAMEWORK_DETECTORS: Array<{ pattern: RegExp; tag: string }> = [
  { pattern: /\bfastapi\b/i, tag: 'FastAPI' },
  { pattern: /\bflask\b/i, tag: 'Flask' },
  { pattern: /\bdjango\b/i, tag: 'Django' },
  { pattern: /\breact(?:\.js|js|\s+1[89])?\b/i, tag: 'React' },
  { pattern: /\bnext(?:\.js|js)\b/i, tag: 'Next.js' },
  { pattern: /\bvue(?:\.js|js)?\b/i, tag: 'Vue.js' },
  { pattern: /\btailwind(?:\s*css)?\b/i, tag: 'Tailwind CSS' },
  { pattern: /\bbootstrap(?:\s*5)?\b/i, tag: 'Bootstrap 5' },
  { pattern: /\bvite\b/i, tag: 'Vite' },
  { pattern: /\bnode(?:\.js|js)\b/i, tag: 'Node.js' },
  { pattern: /\bexpress(?:\.js|js)?\b/i, tag: 'Express' },
  { pattern: /\basp\.net(?:\s+core)?\b/i, tag: 'ASP.NET Core' },
  { pattern: /\bpostgresql\b|\bpostgres\b|\bpsycopg2?\b|\bnpgsql\b/i, tag: 'PostgreSQL' },
  { pattern: /\bsqlalchemy\b/i, tag: 'SQLAlchemy' },
  { pattern: /\bprisma\b/i, tag: 'Prisma' },
  { pattern: /\bdocker\b/i, tag: 'Docker' },
  { pattern: /\bplaywright\b/i, tag: 'Playwright' },
  { pattern: /\bpytest\b/i, tag: 'Pytest' },
  { pattern: /\byolo(?:v?\d+)?\b/i, tag: 'YOLO' },
  { pattern: /\bopencv\b/i, tag: 'OpenCV' },
  { pattern: /\bpytorch\b/i, tag: 'PyTorch' },
  { pattern: /\bleaflet(?:\.js)?\b/i, tag: 'Leaflet.js' },
  {
    pattern: /\brole[- ]based access control\b|\brbac\b/i,
    tag: 'Role-Based Access Control (RBAC)',
  },
  { pattern: /\bstored procedures?\b/i, tag: 'Stored Procedures & Triggers' },
];

export interface GitHubRepoItem {
  id: number;
  name: string;
  owner: string;
  fullName: string;
  description: string | null;
  url: string;
  homepageUrl?: string;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  sizeKb: number;
  defaultBranch: string;
  license?: string;
  updatedAt: string;
}

export interface GitHubRepoEnrichment {
  cacheSignature: string;
  timestamp: number;
  languages: Record<string, number>;
  rootEntries: string[];
  readmeSummary: string | null;
  readmeHighlights: string[];
  detectedTech: string[];
}

export interface ParsedReadmeResult {
  title: string | null;
  summary: string | null;
  highlights: string[];
  detectedTech: string[];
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

type EnrichmentCacheMap = Record<string, GitHubRepoEnrichment>;

let memoryCache: CacheEnvelope | null = null;
let memoryEnrichmentCache: EnrichmentCacheMap = {};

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
 * Extracts normalized `{ owner, repo, fullKey: "owner/repo", repoSlug: "repo" }` from a GitHub HTTPS URL.
 */
export function extractGitHubRepoIdentity(
  url: string | undefined,
): { owner: string; repo: string; fullKey: string; repoSlug: string } | null {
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
      owner,
      repo,
      fullKey: `${owner}/${repo}`,
      repoSlug: stripForkSuffix(normalizeSlug(repo)),
    };
  } catch {
    return null;
  }
}

function isExcludedNonProjectRepo(
  name: string,
  owner: string,
  sizeKb: number,
  language: string | null,
  topics: string[],
  rawDescription: string,
  homepageUrl?: string,
): boolean {
  const lowerName = name.trim().toLowerCase();
  const lowerOwner = owner.trim().toLowerCase();

  // 1. GitHub profile README repository (e.g., RoronoaZoro1206/RoronoaZoro1206)
  if (lowerName === lowerOwner || lowerName === GITHUB_USERNAME.toLowerCase()) {
    return true;
  }

  // 2. Hidden / dotfile / config-only repositories
  if (lowerName.startsWith('.')) return true;
  const slug = stripForkSuffix(normalizeSlug(name));
  if (SELF_REPO_SLUGS.has(slug) || NON_PROJECT_SLUGS.has(slug)) {
    return true;
  }

  if (homepageUrl) {
    try {
      const host = new URL(homepageUrl).hostname.toLowerCase();
      if (SELF_PORTFOLIO_HOSTS.has(host)) return true;
    } catch {
      // ignore invalid URL
    }
  }

  // 3. Empty repositories or tiny markdown-only profile/config repos without code language
  if (sizeKb <= 0) return true;
  const descLower = rawDescription.trim().toLowerCase();
  if (!language && topics.length === 0 && (sizeKb < 50 || GENERIC_DESCRIPTIONS.has(descLower))) {
    return true;
  }

  return false;
}

/**
 * Formats a GitHub repository name into a clean human-readable title while preserving
 * technical acronyms (`DBMS`, `SQL`, `API`, `IoT`, `UI`, `UX`, `C#`, `ASP.NET`, etc.).
 */
export function formatRepoTitle(rawName: string): string {
  const cleaned = rawName.trim();
  if (!cleaned) return 'Software Project';

  const exactLower = cleaned.toLowerCase();
  if (KNOWN_ACRONYMS[exactLower]) {
    return KNOWN_ACRONYMS[exactLower];
  }

  const spaced = cleaned
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]{2,})([A-Z][a-z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();

  return spaced
    .split(' ')
    .map((word) => {
      const lower = word.toLowerCase();
      if (KNOWN_ACRONYMS[lower]) return KNOWN_ACRONYMS[lower];
      if (/^[A-Z0-9#+.]{2,}$/.test(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function formatTopicTag(topic: string): string {
  const cleaned = cleanText(topic, 36);
  if (!cleaned) return '';
  const lower = cleaned.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (KNOWN_ACRONYMS[lower]) return KNOWN_ACRONYMS[lower];
  if (KNOWN_ACRONYMS[cleaned.toLowerCase()]) return KNOWN_ACRONYMS[cleaned.toLowerCase()];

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

/**
 * Classifies a repository into an accurate engineering domain using only real repository signals
 * (never generic fallback text).
 */
export function inferProjectCategory(input: {
  name: string;
  description?: string | null;
  language?: string | null;
  languages?: Record<string, number>;
  topics?: string[];
  rootEntries?: string[];
  readmeSummary?: string | null;
}): string {
  const languageKeys = Object.keys(input.languages ?? {});
  const corpus = [
    input.name,
    input.description ?? '',
    input.language ?? '',
    ...languageKeys,
    ...(input.topics ?? []),
    ...(input.rootEntries ?? []),
    input.readmeSummary ?? '',
  ]
    .join(' ')
    .toLowerCase();

  if (
    /\b(computer vision|yolo\d*|opencv|pytorch|tensorflow|machine learning|deep learning|neural|cnn|llm|inference)\b/.test(
      corpus,
    )
  ) {
    return 'Computer Vision & AI Systems';
  }

  if (
    /\b(biometric|fingerprint|zkteco|arduino|esp32|raspberry|iot|sensor|telemetry|hardware)\b/.test(
      corpus,
    )
  ) {
    return 'Biometrics & Hardware Systems';
  }

  if (
    /\b(dbms|database|plpgsql|plsql|tsql|postgresql|postgres|sql|schema|rbac|procedure|migration|warehouse|etl)\b/.test(
      corpus,
    ) ||
    languageKeys.some((l) => ['PLpgSQL', 'PLSQL', 'TSQL', 'SQL'].includes(l))
  ) {
    return 'Database Systems & Backend';
  }

  if (/\b(civic|government|municipal|municipality|barangay|citizen|ordinance)\b/.test(corpus)) {
    return 'Civic Tech & Public Services';
  }

  if (
    /\b(react|vue|svelte|angular|nextjs|tailwind|bootstrap|frontend|ui|ux|design system|canvas|pwa|spa|web app|website)\b/.test(
      corpus,
    ) ||
    ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vue', 'Svelte'].includes(input.language ?? '')
  ) {
    return 'Frontend & Web Architecture';
  }

  if (
    /\b(fastapi|flask|django|express|aspnet|asp\.net|spring|api|backend|server|cli)\b/.test(
      corpus,
    ) ||
    ['Python', 'C#', 'PHP', 'Go', 'Rust', 'Java', 'Kotlin'].includes(input.language ?? '')
  ) {
    return 'Backend & Software Systems';
  }

  return 'Software Engineering';
}

function inferProjectArtwork(category: string, language: string | null): Project['artwork'] {
  const lowerCat = category.toLowerCase();
  if (lowerCat.includes('database') || lowerCat.includes('civic')) return 'structure';
  if (
    lowerCat.includes('vision') ||
    lowerCat.includes('biometric') ||
    lowerCat.includes('backend') ||
    ['Python', 'C++', 'C#', 'Rust', 'Go'].includes(language ?? '')
  ) {
    return 'systems';
  }
  return 'interface';
}

/**
 * Decodes GitHub REST API base64 file content cleanly as UTF-8 across browsers and Node.js.
 */
export function decodeBase64Utf8(base64Content: string): string {
  const cleaned = base64Content.replace(/\s+/g, '');
  if (!cleaned) return '';
  try {
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(cleaned, 'base64').toString('utf8');
    }
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder('utf-8').decode(bytes);
  } catch {
    return '';
  }
}

function stripInlineMarkdown(line: string): string {
  return line
    .replace(/!\[[^\]]*]\([^)]*\)/g, '') // remove inline images
    .replace(/\[!\[[^\]]*]\([^)]*\)]\([^)]*\)/g, '') // remove shield badges
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1') // convert [text](url) -> text
    .replace(/<[^>]+>/g, ' ') // strip inline HTML tags
    .replace(/`([^`]+)`/g, '$1') // unwrap inline code
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateCleanly(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen);
  const lastSentence = Math.max(sliced.lastIndexOf('. '), sliced.lastIndexOf('; '));
  if (lastSentence >= maxLen * 0.55) {
    return sliced.slice(0, lastSentence + 1).trim();
  }
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

/**
 * Parses raw Markdown from a repository's README.md to extract a clean prose summary,
 * up to 3 engineering contribution bullets, and explicitly mentioned frameworks/tools.
 */
export function parseReadmeContent(rawMarkdown: string): ParsedReadmeResult {
  if (!rawMarkdown || typeof rawMarkdown !== 'string') {
    return { title: null, summary: null, highlights: [], detectedTech: [] };
  }

  // Strip YAML frontmatter, HTML comments, and fenced code blocks
  const withoutBlocks = rawMarkdown
    .replace(/^---[\s\S]*?---\r?\n/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/```[\s\S]*?```/g, '\n')
    .replace(/~~~[\s\S]*?~~~/g, '\n');

  const detectedTech: string[] = [];
  for (const detector of README_FRAMEWORK_DETECTORS) {
    if (detector.pattern.test(withoutBlocks) && !detectedTech.includes(detector.tag)) {
      detectedTech.push(detector.tag);
    }
  }

  const lines = withoutBlocks.split(/\r?\n/);
  let title: string | null = null;
  let currentSection = '';
  const paragraphs: string[] = [];
  let paragraphBuffer: string[] = [];
  const prioritizedBullets: string[] = [];
  const generalBullets: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length === 0) return;
    const joined = stripInlineMarkdown(paragraphBuffer.join(' '));
    paragraphBuffer = [];
    if (
      joined.length >= 28 &&
      !/^(license|mit|apache|copyright|table of contents|installation|npm |git clone|http)/i.test(
        joined,
      )
    ) {
      paragraphs.push(joined);
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushParagraph();
      continue;
    }

    // Skip badge-only, table, horizontal-rule, or pure HTML container lines
    if (/^(\[!\[|!\[|<img|<p\b|<div\b|<\/p>|<\/div>|<br\b|---+$|\*\*\*+$|\|.*\|$)/i.test(trimmed)) {
      flushParagraph();
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      const headingText = stripInlineMarkdown(headingMatch[2]);
      if (headingMatch[1].length === 1 && !title && headingText) {
        title = headingText;
      }
      currentSection = headingText.toLowerCase();
      continue;
    }

    const bulletMatch = trimmed.match(/^(?:[-*+]|\d+\.)\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      if (/^(table of contents|contents|acknowledg|author|contact|license)/i.test(currentSection)) {
        continue;
      }
      const cleanedBullet = stripInlineMarkdown(bulletMatch[1]).replace(/^[-–—:]+\s*/, '');
      if (
        cleanedBullet.length >= 22 &&
        cleanedBullet.length <= 165 &&
        !/^(git clone|npm |pip |yarn |pnpm |cd |https?:\/\/)/i.test(cleanedBullet)
      ) {
        if (
          /(feature|highlight|capability|capabilities|architecture|overview|key|what it does|built|technical)/i.test(
            currentSection,
          )
        ) {
          prioritizedBullets.push(cleanedBullet);
        } else {
          generalBullets.push(cleanedBullet);
        }
      }
      continue;
    }

    if (trimmed.startsWith('>')) {
      flushParagraph();
      const quoteText = stripInlineMarkdown(trimmed.replace(/^>+\s*/, ''));
      if (quoteText.length >= 28) {
        paragraphs.push(quoteText);
      }
      continue;
    }

    paragraphBuffer.push(trimmed);
  }
  flushParagraph();

  const summary = paragraphs.length > 0 ? truncateCleanly(paragraphs[0], 260) : null;

  const combinedBullets: string[] = [];
  const seenBullets = new Set<string>();
  for (const candidate of [...prioritizedBullets, ...generalBullets]) {
    const norm = candidate.toLowerCase();
    if (!seenBullets.has(norm)) {
      seenBullets.add(norm);
      combinedBullets.push(truncateCleanly(candidate, 145));
    }
    if (combinedBullets.length >= 3) break;
  }

  return {
    title,
    summary,
    highlights: combinedBullets,
    detectedTech,
  };
}

/**
 * Computes sorted language byte shares and percentages (summing cleanly) from `/languages`.
 */
export function computeLanguageShares(
  languages: Record<string, number>,
  fallbackLanguage: string | null = null,
): RepoLanguageShare[] {
  const entries = Object.entries(languages).filter(
    ([name, bytes]) => Boolean(name.trim()) && typeof bytes === 'number' && bytes > 0,
  );

  if (entries.length === 0) {
    if (fallbackLanguage) {
      return [{ name: fallbackLanguage, bytes: 1, percentage: 100 }];
    }
    return [];
  }

  entries.sort((a, b) => b[1] - a[1]);
  const totalBytes = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (totalBytes <= 0) return [];

  return entries.slice(0, 4).map(([name, bytes]) => ({
    name: KNOWN_ACRONYMS[name.toLowerCase()] ?? name,
    bytes,
    percentage: Math.max(0.1, Math.round((bytes / totalBytes) * 1000) / 10),
  }));
}

function detectSignalsFromRootEntries(entries: string[]): {
  tech: string[];
  modulePhrases: string[];
  domainSubject: string | null;
} {
  const tech: string[] = [];
  const modulePhrases: string[] = [];
  let domainSubject: string | null = null;
  const joined = entries.join(' ');

  if (/rbac/i.test(joined)) {
    tech.push('Role-Based Access Control (RBAC)');
    modulePhrases.push('Role-Based Access Control (RBAC) SQL security policies');
  }
  if (/procedure/i.test(joined)) {
    tech.push('Stored Procedures & Triggers');
    modulePhrases.push('parameterized database stored procedures');
  }
  if (/dump|schema|\.sql\b/i.test(joined)) {
    modulePhrases.push('relational SQL schema definitions and backup scripts');
  }
  if (/helpdesk/i.test(joined)) {
    domainSubject = 'university helpdesk and database management';
  }
  if (/dockerfile|docker-compose/i.test(joined)) {
    tech.push('Docker');
    modulePhrases.push('containerized Docker runtime configuration');
  }
  if (/playwright/i.test(joined)) {
    tech.push('Playwright');
  }
  if (/pytest|tests?\b/i.test(joined)) {
    modulePhrases.push('automated test verification modules');
  }

  return { tech, modulePhrases, domainSubject };
}

/** Restores canonical casing for the portfolio owner (identities are stored lowercase). */
function displayOwner(owner: string): string {
  return owner === GITHUB_USERNAME.toLowerCase() ? GITHUB_USERNAME : owner;
}

function buildSynthesizedDescription(
  repo: GitHubRepoItem,
  title: string,
  category: string,
  langShares: RepoLanguageShare[],
  enrichment?: GitHubRepoEnrichment,
): string {
  const meaningfulRepoDesc =
    repo.description &&
    repo.description.length >= 22 &&
    !GENERIC_DESCRIPTIONS.has(repo.description.toLowerCase())
      ? repo.description
      : null;

  if (meaningfulRepoDesc) return meaningfulRepoDesc;
  if (enrichment?.readmeSummary) return enrichment.readmeSummary;

  const rootSignals = detectSignalsFromRootEntries(enrichment?.rootEntries ?? []);
  const langNames = langShares.map((l) => l.name);
  const stackPhrase =
    langNames.length >= 2
      ? `${langNames.slice(0, -1).join(', ')} and ${langNames[langNames.length - 1]}`
      : langNames[0] || repo.language || 'modern software tooling';

  if (rootSignals.domainSubject || rootSignals.modulePhrases.length > 0) {
    const subject = rootSignals.domainSubject ?? `${title} ${category.toLowerCase()}`;
    const details =
      rootSignals.modulePhrases.length > 0
        ? `, incorporating ${rootSignals.modulePhrases.slice(0, 2).join(' and ')}`
        : '';
    return `A ${subject} system engineered with ${stackPhrase}${details}.`;
  }

  return `${title} — ${category.toLowerCase()} project engineered with ${stackPhrase}, structured as a modular repository under @${displayOwner(repo.owner)}.`;
}

function buildSynthesizedHighlights(
  repo: GitHubRepoItem,
  langShares: RepoLanguageShare[],
  technologies: string[],
  enrichment?: GitHubRepoEnrichment,
): string[] {
  if (enrichment && enrichment.readmeHighlights.length >= 2) {
    return enrichment.readmeHighlights.slice(0, 3);
  }

  const bullets: string[] = [...(enrichment?.readmeHighlights ?? [])];
  const rootSignals = detectSignalsFromRootEntries(enrichment?.rootEntries ?? []);

  if (langShares.length > 0) {
    const totalBytes = Object.values(enrichment?.languages ?? {}).reduce((a, b) => a + b, 0);
    const breakdown = langShares.map((l) => `${l.name} (${l.percentage}%)`).join(' · ');
    const sizeNote =
      totalBytes >= 1024
        ? ` across ${(totalBytes / 1024).toFixed(1)} KB of source & schema code`
        : repo.sizeKb > 0
          ? ` (${repo.sizeKb} KB repository)`
          : '';
    bullets.push(`Engineered with ${breakdown}${sizeNote}`);
  }

  if (rootSignals.modulePhrases.length > 0) {
    const formatted = rootSignals.modulePhrases.join(', ');
    bullets.push(`Implements ${formatted}`);
  } else if (technologies.length > 1) {
    bullets.push(`Structured around ${technologies.slice(0, 4).join(', ')} modules and workflows`);
  }

  const metaParts: string[] = [`default branch ${repo.defaultBranch || 'main'}`];
  if (repo.homepageUrl) metaParts.push('live HTTPS deployment');
  if (repo.license) metaParts.push(`${repo.license} license`);
  if (repo.updatedAt) metaParts.push(`updated ${formatRepoUpdatedDate(repo.updatedAt)}`);
  bullets.push(`Maintained on GitHub (@${displayOwner(repo.owner)}) with ${metaParts.join(' · ')}`);

  return bullets.slice(0, 3);
}

function buildNormalizedTechnologies(
  repo: GitHubRepoItem,
  enrichment?: GitHubRepoEnrichment,
): string[] {
  const tags = new Map<string, string>();
  const addTag = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.toLowerCase() === 'github repository') return;
    const key = trimmed.toLowerCase();
    if (!tags.has(key)) tags.set(key, trimmed);
  };

  const mapLanguage = (lang: string) =>
    LANGUAGE_TO_TECH_TAGS[lang] ?? [KNOWN_ACRONYMS[lang.toLowerCase()] ?? lang];

  const langEntries = Object.entries(enrichment?.languages ?? {}).sort((a, b) => b[1] - a[1]);
  const totalLangBytes = langEntries.reduce((sum, [, bytes]) => sum + bytes, 0);
  // Primary languages: the top language plus any secondary language with >= 10% share
  const primaryLangs = langEntries.filter(
    ([, bytes], idx) => idx === 0 || (totalLangBytes > 0 && bytes / totalLangBytes >= 0.1),
  );
  const minorLangs = langEntries.filter((entry) => !primaryLangs.includes(entry));

  if (primaryLangs.length > 0) {
    for (const [lang] of primaryLangs) mapLanguage(lang).forEach(addTag);
  } else if (repo.language) {
    mapLanguage(repo.language).forEach(addTag);
  }

  // Frameworks explicitly named in the README take priority over minor languages
  for (const detected of enrichment?.detectedTech ?? []) {
    addTag(detected);
  }

  const rootSignals = detectSignalsFromRootEntries(enrichment?.rootEntries ?? []);
  for (const sigTag of rootSignals.tech) {
    addTag(sigTag);
  }

  for (const topic of repo.topics) {
    addTag(topic);
  }

  for (const [lang] of minorLangs) mapLanguage(lang).forEach(addTag);

  if (tags.size === 0) {
    addTag('Software Architecture');
  }

  return Array.from(tags.values()).slice(0, 6);
}

/**
 * Validates, sanitizes, sorts, and bounds raw GitHub REST API repository items.
 * Rejects forks, archived, disabled, private, profile README, empty/config-only, self-portfolio, and unsafe URLs.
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

    const language = cleanText(rec.language, 40) || null;
    const sizeKb =
      typeof rec.size === 'number' && Number.isFinite(rec.size)
        ? Math.max(0, Math.floor(rec.size))
        : 100;
    const rawDescription = cleanText(rec.description, 260);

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

    if (
      isExcludedNonProjectRepo(
        name,
        identity.owner,
        sizeKb,
        language,
        topics,
        rawDescription,
        safeHomepage,
      )
    ) {
      continue;
    }

    const description =
      rawDescription && !GENERIC_DESCRIPTIONS.has(rawDescription.toLowerCase())
        ? rawDescription
        : null;

    const stars =
      typeof rec.stargazers_count === 'number' && Number.isFinite(rec.stargazers_count)
        ? Math.max(0, Math.floor(rec.stargazers_count))
        : 0;
    const forks =
      typeof rec.forks_count === 'number' && Number.isFinite(rec.forks_count)
        ? Math.max(0, Math.floor(rec.forks_count))
        : 0;

    const defaultBranch = cleanText(rec.default_branch, 40) || 'main';
    const licenseObj =
      rec.license && typeof rec.license === 'object'
        ? (rec.license as Record<string, unknown>)
        : null;
    const rawLicense = cleanText(licenseObj?.spdx_id ?? licenseObj?.name, 24);
    const license = rawLicense && rawLicense !== 'NOASSERTION' ? rawLicense : undefined;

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
      owner: identity.owner,
      fullName: identity.fullKey,
      description,
      url: safeRepoUrl,
      ...(safeHomepage ? { homepageUrl: safeHomepage } : {}),
      language,
      topics,
      stars,
      forks,
      sizeKb,
      defaultBranch,
      ...(license ? { license } : {}),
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
 * Filters a normalized repo list down to newly discovered repositories not already in `curatedProjects`.
 */
export function filterUncuratedGitHubRepos(
  repos: GitHubRepoItem[],
  curatedProjects: readonly Project[],
): GitHubRepoItem[] {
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
  const uncurated: GitHubRepoItem[] = [];

  for (const repo of repos) {
    if (
      isExcludedNonProjectRepo(
        repo.name,
        repo.owner,
        repo.sizeKb,
        repo.language,
        repo.topics,
        repo.description ?? '',
        repo.homepageUrl,
      )
    ) {
      continue;
    }

    const identity = extractGitHubRepoIdentity(repo.url);
    if (!identity) continue;

    if (curatedFullKeys.has(identity.fullKey) || curatedRepoSlugs.has(identity.repoSlug)) {
      continue;
    }
    if (seenNewKeys.has(identity.fullKey)) continue;
    seenNewKeys.add(identity.fullKey);
    uncurated.push(repo);
  }

  return uncurated;
}

/**
 * Maps uncurated GitHub repositories (plus optional `/languages`, `/contents`, and `/readme`
 * enrichment) into complete, rich `Project` cards matching the curated portfolio schema.
 */
export function mapGitHubReposToProjects(
  repos: GitHubRepoItem[],
  curatedProjects: readonly Project[],
  enrichmentMap: Record<string, GitHubRepoEnrichment> = {},
): Project[] {
  const uncurated = filterUncuratedGitHubRepos(repos, curatedProjects);
  const syncedProjects: Project[] = [];

  for (const repo of uncurated) {
    const enrichment = enrichmentMap[repo.fullName];

    // If enrichment ran and confirmed 0 code languages and 0 topics, skip config/markdown-only repos
    if (
      enrichment &&
      Object.keys(enrichment.languages).length === 0 &&
      !repo.language &&
      repo.topics.length === 0
    ) {
      continue;
    }

    const safeSource = safeWebUrl(repo.url);
    if (!safeSource) continue;
    const safeDestination = safeWebUrl(repo.homepageUrl) ?? safeSource;

    const title = formatRepoTitle(repo.name);
    const category = inferProjectCategory({
      name: repo.name,
      description: repo.description,
      language: repo.language,
      languages: enrichment?.languages,
      topics: repo.topics,
      rootEntries: enrichment?.rootEntries,
      readmeSummary: enrichment?.readmeSummary,
    });

    const langShares = computeLanguageShares(enrichment?.languages ?? {}, repo.language);
    const technologies = buildNormalizedTechnologies(repo, enrichment);
    const description = buildSynthesizedDescription(repo, title, category, langShares, enrichment);
    const highlights = buildSynthesizedHighlights(repo, langShares, technologies, enrichment);
    const updatedLabel = formatRepoUpdatedDate(repo.updatedAt);

    syncedProjects.push({
      id: `github-repo-${repo.id}`,
      title,
      description,
      category,
      technologies,
      highlights,
      artwork: inferProjectArtwork(category, repo.language),
      url: safeDestination,
      sourceUrl: safeSource,
      syncedFromGitHub: true,
      updatedAtLabel: updatedLabel,
      repoPreview: {
        fullName: `${displayOwner(repo.owner)}/${repo.name}`,
        defaultBranch: repo.defaultBranch || 'main',
        updatedLabel,
        sizeKb: repo.sizeKb,
        stars: repo.stars,
        ...(repo.license ? { license: repo.license } : {}),
        languages: langShares,
      },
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

function getWebStorage(): Storage | null {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage ?? window.sessionStorage ?? null;
  } catch {
    return null;
  }
}

function readReposCache(now: number, ttlMs: number): GitHubRepoItem[] | null {
  if (memoryCache && now - memoryCache.timestamp < ttlMs) {
    return memoryCache.repos;
  }

  try {
    const storage = getWebStorage();
    if (!storage) return null;
    const raw = storage.getItem(REPOS_CACHE_KEY);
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
        typeof item.owner === 'string' &&
        Boolean(extractGitHubRepoIdentity(item.url)),
    );
    memoryCache = { timestamp: parsed.timestamp, repos: revalidated };
    return revalidated;
  } catch {
    return null;
  }
}

function writeReposCache(now: number, repos: GitHubRepoItem[]) {
  memoryCache = { timestamp: now, repos };
  try {
    const storage = getWebStorage();
    storage?.setItem(REPOS_CACHE_KEY, JSON.stringify({ timestamp: now, repos }));
  } catch {
    // storage quota or privacy mode ignored
  }
}

function readEnrichmentCache(): EnrichmentCacheMap {
  if (Object.keys(memoryEnrichmentCache).length > 0) {
    return memoryEnrichmentCache;
  }
  try {
    const storage = getWebStorage();
    if (!storage) return {};
    const raw = storage.getItem(ENRICHMENT_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    memoryEnrichmentCache = parsed as EnrichmentCacheMap;
    return memoryEnrichmentCache;
  } catch {
    return {};
  }
}

function writeEnrichmentCache(map: EnrichmentCacheMap) {
  memoryEnrichmentCache = map;
  try {
    const storage = getWebStorage();
    storage?.setItem(ENRICHMENT_CACHE_KEY, JSON.stringify(map));
  } catch {
    // storage quota or privacy mode ignored
  }
}

export function clearGitHubReposCache() {
  memoryCache = null;
  memoryEnrichmentCache = {};
  try {
    if (typeof window !== 'undefined') {
      window.localStorage?.removeItem(REPOS_CACHE_KEY);
      window.localStorage?.removeItem(ENRICHMENT_CACHE_KEY);
      window.sessionStorage?.removeItem(REPOS_CACHE_KEY);
      window.sessionStorage?.removeItem(ENRICHMENT_CACHE_KEY);
    }
  } catch {
    // ignored
  }
}

/**
 * Fetches `/languages`, root `/contents`, and (only when present) `/readme` for a single
 * uncurated repository, caching the enriched metadata by `fullName` + `updatedAt` signature.
 */
export async function enrichSingleGitHubRepo(
  repo: GitHubRepoItem,
  options?: {
    fetchImpl?: typeof fetch;
    signal?: AbortSignal;
    bypassCache?: boolean;
    cacheTtlMs?: number;
    now?: number;
  },
): Promise<GitHubRepoEnrichment | null> {
  const now = options?.now ?? Date.now();
  const ttlMs = options?.cacheTtlMs ?? DEFAULT_CACHE_TTL_MS;
  const signature = `${repo.fullName}@${repo.updatedAt || repo.sizeKb}`;

  if (!options?.bypassCache) {
    const cacheMap = readEnrichmentCache();
    const cached = cacheMap[repo.fullName];
    if (
      cached &&
      cached.cacheSignature === signature &&
      typeof cached.timestamp === 'number' &&
      now - cached.timestamp < ttlMs
    ) {
      return cached;
    }
  }

  const fetchFn = options?.fetchImpl ?? (typeof fetch !== 'undefined' ? fetch : undefined);
  const identity = extractGitHubRepoIdentity(repo.url);
  if (!fetchFn || !identity) return null;

  const baseApi = `https://api.github.com/repos/${encodeURIComponent(identity.owner)}/${encodeURIComponent(repo.name)}`;
  const languagesUrl = safeWebUrl(`${baseApi}/languages`);
  const contentsUrl = safeWebUrl(`${baseApi}/contents`);
  const readmeUrl = safeWebUrl(`${baseApi}/readme`);
  if (!languagesUrl || !contentsUrl || !readmeUrl) return null;

  const headers = { Accept: 'application/vnd.github+json' };

  let languages: Record<string, number> = {};
  let rootEntries: string[] = [];
  let hasReadmeInRoot: boolean | null = null;

  const [langRes, contentsRes] = await Promise.allSettled([
    fetchFn(languagesUrl, { method: 'GET', headers, signal: options?.signal }),
    fetchFn(contentsUrl, { method: 'GET', headers, signal: options?.signal }),
  ]);

  if (langRes.status === 'fulfilled' && langRes.value.ok) {
    try {
      const langJson: unknown = await langRes.value.json();
      if (langJson && typeof langJson === 'object' && !Array.isArray(langJson)) {
        for (const [k, v] of Object.entries(langJson as Record<string, unknown>)) {
          if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
            languages[cleanText(k, 40)] = Math.floor(v);
          }
        }
      }
    } catch {
      // ignore malformed JSON
    }
  }

  if (contentsRes.status === 'fulfilled' && contentsRes.value.ok) {
    try {
      const contentsJson: unknown = await contentsRes.value.json();
      if (Array.isArray(contentsJson)) {
        rootEntries = contentsJson
          .map((entry) =>
            entry && typeof entry === 'object'
              ? cleanText((entry as Record<string, unknown>).name, 80)
              : '',
          )
          .filter(Boolean);
        hasReadmeInRoot = rootEntries.some((name) => /^readme(\.[a-z0-9]+)?$/i.test(name));
      }
    } catch {
      // ignore malformed JSON
    }
  }

  let readmeSummary: string | null = null;
  let readmeHighlights: string[] = [];
  let detectedTech: string[] = [];

  // Only request /readme if /contents confirmed a README file exists (preventing 404 console noise
  // on README-less repos like DBMS) OR if /contents was not mocked/available.
  if (hasReadmeInRoot !== false) {
    try {
      const readmeRes = await fetchFn(readmeUrl, {
        method: 'GET',
        headers,
        signal: options?.signal,
      });
      if (readmeRes.ok) {
        const readmeJson = (await readmeRes.json()) as Record<string, unknown>;
        const rawContent = typeof readmeJson?.content === 'string' ? readmeJson.content : '';
        const encoding = typeof readmeJson?.encoding === 'string' ? readmeJson.encoding : 'base64';
        const decoded =
          encoding === 'base64' ? decodeBase64Utf8(rawContent) : cleanText(rawContent, 20000);
        const parsed = parseReadmeContent(decoded);
        readmeSummary = parsed.summary;
        readmeHighlights = parsed.highlights;
        detectedTech = parsed.detectedTech;
      }
    } catch {
      // graceful fallback on network/rate-limit error
    }
  }

  const enrichment: GitHubRepoEnrichment = {
    cacheSignature: signature,
    timestamp: now,
    languages,
    rootEntries,
    readmeSummary,
    readmeHighlights,
    detectedTech,
  };

  const nextCache = { ...readEnrichmentCache(), [repo.fullName]: enrichment };
  writeEnrichmentCache(nextCache);
  return enrichment;
}

/**
 * High-level orchestrator that fetches public `@RoronoaZoro1206` repositories, deduplicates
 * against curated projects, enriches only newly discovered repositories (`/languages`,
 * `/contents`, `/readme`), and returns `Project`-compatible cards ready for `Work.tsx`.
 */
export async function fetchSyncedGitHubProjects(
  curatedProjects: readonly Project[],
  options?: {
    endpoint?: string;
    fetchImpl?: typeof fetch;
    signal?: AbortSignal;
    bypassCache?: boolean;
    cacheTtlMs?: number;
    now?: number;
  },
): Promise<
  | { ok: true; projects: Project[]; fromCache: boolean }
  | { ok: false; reason: 'rate_limit' | 'network' | 'invalid_payload'; message: string }
> {
  const listResult = await fetchGitHubRepos(options);
  if (!listResult.ok) return listResult;

  const uncurated = filterUncuratedGitHubRepos(listResult.repos, curatedProjects).slice(
    0,
    MAX_ENRICHED_NEW_REPOS,
  );
  if (uncurated.length === 0) {
    return { ok: true, projects: [], fromCache: listResult.fromCache };
  }

  const enrichmentMap: Record<string, GitHubRepoEnrichment> = {};
  const enrichResults = await Promise.allSettled(
    uncurated.map((repo) => enrichSingleGitHubRepo(repo, options)),
  );

  uncurated.forEach((repo, idx) => {
    const settled = enrichResults[idx];
    if (settled.status === 'fulfilled' && settled.value) {
      enrichmentMap[repo.fullName] = settled.value;
    }
  });

  const projects = mapGitHubReposToProjects(uncurated, curatedProjects, enrichmentMap);
  return { ok: true, projects, fromCache: listResult.fromCache };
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
    const cached = readReposCache(now, ttlMs);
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
    writeReposCache(now, repos);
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
