export type TabId = 'home' | 'portfolio' | 'experience' | 'skills' | 'education' | 'contacts';

export const TAB_IDS: readonly TabId[] = [
  'home',
  'portfolio',
  'experience',
  'skills',
  'education',
  'contacts',
] as const;

export const TAB_ITEMS: readonly { id: TabId; label: string; href: `#${TabId}` }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contacts', label: 'Contacts', href: '#contacts' },
] as const;

const TAB_ALIASES: Record<string, TabId> = {
  home: 'home',
  hero: 'home',
  top: 'home',
  portfolio: 'portfolio',
  work: 'portfolio',
  projects: 'portfolio',
  experience: 'experience',
  experiences: 'experience',
  skills: 'skills',
  about: 'skills',
  toolkit: 'skills',
  education: 'education',
  credentials: 'education',
  contacts: 'contacts',
  contact: 'contacts',
};

export function isValidTabId(value: string): value is TabId {
  return (TAB_IDS as readonly string[]).includes(value);
}

/**
 * Safely normalizes a route token (from a URL hash, pathname segment, or query param)
 * into a known TabId. Rejects control characters and unknown tokens.
 */
export function normalizeTabToken(raw?: string | null): TabId | undefined {
  if (!raw || /[\u0000-\u0020\u007f]/.test(raw)) {
    return undefined;
  }
  const cleaned = raw
    .trim()
    .replace(/^[#/]+/, '')
    .replace(/\/+$/, '')
    .toLowerCase();

  if (!cleaned) {
    return undefined;
  }

  return TAB_ALIASES[cleaned];
}

/**
 * Resolves the active TabId from a browser Location-like object.
 * Defaults to 'home' when visiting '/' with no matching hash, query, or path.
 */
export function resolveTabFromLocation(loc?: {
  pathname?: string;
  hash?: string;
  search?: string;
}): TabId {
  const target =
    loc ??
    (typeof window !== 'undefined' && window.location
      ? {
          pathname: window.location.pathname,
          hash: window.location.hash,
          search: window.location.search,
        }
      : {});

  if (target.hash) {
    const rawHash = target.hash.replace(/^#/, '');
    const fromHash = normalizeTabToken(rawHash);
    if (fromHash) {
      return fromHash;
    }
  }

  if (target.search) {
    try {
      const params = new URLSearchParams(target.search);
      const fromQuery = normalizeTabToken(params.get('tab'));
      if (fromQuery) {
        return fromQuery;
      }
    } catch {
      // Ignore malformed search strings
    }
  }

  if (target.pathname && target.pathname !== '/') {
    const firstSegment = target.pathname.split('/').filter(Boolean)[0];
    const fromPath = normalizeTabToken(firstSegment);
    if (fromPath) {
      return fromPath;
    }
  }

  return 'home';
}

const HOME_DOCUMENT_TITLE =
  'Lawrence Ramirez — BSIT Student & Aspiring Full-Stack / AI Systems Engineer';

/** Each isolated tab page gets its own document title (browser tab, history, screen readers). */
export function getTabDocumentTitle(tab: TabId): string {
  if (tab === 'home') return HOME_DOCUMENT_TITLE;
  const label = TAB_ITEMS.find((item) => item.id === tab)?.label ?? tab;
  return `${label} — Lawrence Ramirez`;
}

/**
 * True when a URL hash targets an in-page anchor (e.g. the `#main` skip-link target)
 * rather than a tab route. Such fragments must never change or reset the active tab.
 */
export function isInPageAnchorHash(hash?: string | null): boolean {
  const token = (hash ?? '').replace(/^#/, '');
  return token !== '' && normalizeTabToken(token) === undefined;
}

/** Reads the tab recorded on a history entry by this app (`{ tab }`), ignoring anything else. */
export function readHistoryTab(state: unknown): TabId | undefined {
  if (typeof state !== 'object' || state === null) return undefined;
  const tab = (state as { tab?: unknown }).tab;
  return typeof tab === 'string' && isValidTabId(tab) ? tab : undefined;
}

/**
 * Decides which tab to show after Back/Forward or a URL fragment change.
 * A tab recorded on the history entry wins, so returning to an entry such as `/#main`
 * restores the tab it showed. A fresh in-page fragment (no recorded tab) keeps the
 * current tab; otherwise the tab comes from the URL.
 */
export function resolveTabForHistoryEntry(
  entry: { state?: unknown; pathname?: string; hash?: string; search?: string },
  currentTab: TabId,
): TabId {
  const recorded = readHistoryTab(entry.state);
  if (recorded) return recorded;
  if (isInPageAnchorHash(entry.hash)) return currentTab;
  return resolveTabFromLocation({
    pathname: entry.pathname ?? '',
    hash: entry.hash ?? '',
    search: entry.search ?? '',
  });
}

export function getTabHref(tab: TabId): `#${TabId}` {
  return `#${tab}`;
}
