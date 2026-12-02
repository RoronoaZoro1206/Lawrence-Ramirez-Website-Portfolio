import { useCallback, useEffect, useMemo, useState } from 'react';
import { type Project, projects } from '../data/portfolio';
import { fetchSyncedGitHubProjects, GITHUB_PROFILE_URL, GITHUB_USERNAME } from '../lib/github';
import { safeWebUrl } from '../lib/links';
import { getPillar, type PillarCategory } from '../lib/pillars';
import { Icon, type IconName } from './Icon';
import { ProjectCard } from './ProjectCard';
import { ScrollReveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type FilterCategory = 'all' | 'ai' | 'biometrics' | 'civic' | 'frontend';
type PillarFilter = 'all' | PillarCategory;

type SyncStatus =
  | { state: 'loading' }
  | { state: 'synced'; addedCount: number }
  | { state: 'fallback'; message: string };

interface CategoryOption {
  id: FilterCategory;
  label: string;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'ai', label: 'Edge AI & Vision' },
  { id: 'biometrics', label: 'Biometrics & Systems' },
  { id: 'civic', label: 'Civic Tech & Public Sector' },
  { id: 'frontend', label: 'Frontend Architecture' },
];

const PILLAR_OPTIONS: { id: PillarFilter; label: string; icon: IconName }[] = [
  { id: 'all', label: 'All Pillars', icon: 'code' },
  { id: 'language', label: 'Languages', icon: 'terminal' },
  { id: 'framework', label: 'Frameworks & Libraries', icon: 'layers' },
  { id: 'database', label: 'Databases', icon: 'database' },
  { id: 'concept', label: 'Methodologies & Concepts', icon: 'cpu' },
];

function matchesCategory(category: FilterCategory, projectCategory: string): boolean {
  if (category === 'all') return true;
  const lower = projectCategory.toLowerCase();
  if (category === 'ai')
    return lower.includes('vision') || lower.includes('edge') || lower.includes('ai');
  if (category === 'biometrics')
    return (
      lower.includes('biometric') ||
      lower.includes('resource') ||
      lower.includes('inventory') ||
      lower.includes('hardware') ||
      lower.includes('database') ||
      lower.includes('backend')
    );
  if (category === 'civic')
    return lower.includes('civic') || lower.includes('government') || lower.includes('public');
  if (category === 'frontend')
    return lower.includes('frontend') || lower.includes('design') || lower.includes('web');
  return true;
}

function matchesPillar(pillar: PillarFilter, technologies: string[]): boolean {
  if (pillar === 'all') return true;
  return technologies.some((t) => getPillar(t).category === pillar);
}

export function Work({
  searchQuery: externalQuery,
  onSearchQueryChange,
}: {
  searchQuery?: string;
  onSearchQueryChange?: (q: string) => void;
} = {}) {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [selectedPillar, setSelectedPillar] = useState<PillarFilter>('all');
  const [internalQuery, setInternalQuery] = useState('');
  const [syncedProjects, setSyncedProjects] = useState<Project[]>([]);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({ state: 'loading' });

  const searchQuery = externalQuery !== undefined ? externalQuery : internalQuery;
  const setSearchQuery = onSearchQueryChange || setInternalQuery;
  const githubProfileHref = safeWebUrl(GITHUB_PROFILE_URL);

  const syncRepositories = useCallback(async (bypassCache = false, signal?: AbortSignal) => {
    setSyncStatus({ state: 'loading' });
    const result = await fetchSyncedGitHubProjects(projects, { bypassCache, signal });
    if (signal?.aborted) return;

    if (result.ok) {
      setSyncedProjects(result.projects);
      setSyncStatus({ state: 'synced', addedCount: result.projects.length });
    } else {
      setSyncStatus({ state: 'fallback', message: result.message });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void syncRepositories(false, controller.signal);
    return () => controller.abort();
  }, [syncRepositories]);

  const allProjects = useMemo(() => [...projects, ...syncedProjects], [syncedProjects]);

  const filteredProjects = useMemo(() => {
    return allProjects.filter((project) => {
      const matchCat = matchesCategory(selectedCategory, project.category);
      if (!matchCat) return false;

      const matchPil = matchesPillar(selectedPillar, project.technologies);
      if (!matchPil) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const inTitle = project.title.toLowerCase().includes(q);
      const inDesc = project.description.toLowerCase().includes(q);
      const inCategory = project.category.toLowerCase().includes(q);
      const inTech = project.technologies.some((t) => t.toLowerCase().includes(q));
      const inHighlights = project.highlights?.some((h) => h.toLowerCase().includes(q)) ?? false;

      return inTitle || inDesc || inCategory || inTech || inHighlights;
    });
  }, [allProjects, selectedCategory, selectedPillar, searchQuery]);

  const handleTagClick = (tag: string) => {
    if (searchQuery.toLowerCase() === tag.toLowerCase()) {
      setSearchQuery('');
    } else {
      setSearchQuery(tag);
      setSelectedCategory('all');
      setSelectedPillar('all');
    }
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSelectedPillar('all');
    setSearchQuery('');
  };

  const activePillarInfo = searchQuery ? getPillar(searchQuery) : null;

  return (
    <section
      id="portfolio"
      className="work-section section container"
      aria-labelledby="portfolio-heading"
    >
      <span id="work" className="section-anchor" aria-hidden="true" />
      <SectionHeading
        id="portfolio-heading"
        number="01"
        label="PORTFOLIO // SELECTED WORK"
        title="Engineered systems & case studies."
        description="End-to-end software repositories spanning edge computer vision, biometric hardware integration, and public-sector web infrastructure—automatically synced with new public GitHub builds."
      />

      <div className="work-controls">
        <div className="filter-bars-group">
          <div
            className="category-filter-bar"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {CATEGORY_OPTIONS.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = allProjects.filter((p) => matchesCategory(cat.id, p.category)).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`category-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span className="tab-text">{cat.label}</span>
                  <span className="category-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div
            className="pillar-filter-bar"
            role="tablist"
            aria-label="Filter projects by engineering pillar"
          >
            {PILLAR_OPTIONS.map((pil) => {
              const isSelected = selectedPillar === pil.id;
              const count = allProjects.filter((p) => matchesPillar(pil.id, p.technologies)).length;
              return (
                <button
                  key={pil.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`pillar-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedPillar(pil.id)}
                  title={`Filter projects by ${pil.label}`}
                >
                  <Icon name={pil.icon} size={12} />
                  <span className="tab-text">{pil.label}</span>
                  <span className="category-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="search-filter-wrapper">
          <div className="search-input-box">
            <Icon name="search" size={14} className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by stack or keyword (e.g. PostgreSQL, C#)..."
              aria-label="Filter projects by technology or keyword"
              className="search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search input"
                title="Clear search"
              >
                <Icon name="x" size={13} />
              </button>
            )}
          </div>
          {(selectedCategory !== 'all' || selectedPillar !== 'all' || searchQuery) && (
            <button
              type="button"
              className="filter-reset-btn"
              onClick={handleClearFilters}
              title="Reset all filters"
            >
              <Icon name="x" size={12} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {searchQuery && (
        <div className="active-filter-banner" aria-live="polite">
          <div className="banner-info">
            {activePillarInfo && (
              <span className="banner-pillar-chip">
                <Icon name={activePillarInfo.icon} size={11} />
                <span>{activePillarInfo.label}</span>
              </span>
            )}
            <span className="banner-text">
              Active filter: <strong>"{searchQuery}"</strong> ({filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'system match' : 'systems match'})
            </span>
          </div>
          <button type="button" onClick={() => setSearchQuery('')} className="banner-clear-btn">
            <Icon name="x" size={12} />
            <span>Clear filter</span>
          </button>
        </div>
      )}

      {filteredProjects.length > 0 ? (
        <div className="projects-grid projects-ledger">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={Math.min(index * 0.03, 0.12)}>
              <ProjectCard
                project={project}
                index={index}
                onTagClick={handleTagClick}
                activeTag={searchQuery}
              />
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <div className="no-projects-found">
          <Icon name="code" size={28} />
          <p>
            No systems match the active filter <strong>"{searchQuery}"</strong>.
          </p>
          <button type="button" className="button button-primary" onClick={handleClearFilters}>
            Show all {allProjects.length} systems
          </button>
        </div>
      )}

      <div
        className={`github-sync-bar ${syncStatus.state === 'fallback' ? 'is-fallback' : ''}`}
        role="status"
        aria-live="polite"
      >
        <div className="github-sync-info">
          {syncStatus.state === 'loading' && (
            <>
              <Icon name="loader" size={14} className="icon-spin" />
              <span>
                Checking <code>@{GITHUB_USERNAME}</code> on GitHub for newly published
                repositories...
              </span>
            </>
          )}
          {syncStatus.state === 'synced' && (
            <>
              <span className="status-dot" aria-hidden="true" />
              <span>
                {syncStatus.addedCount > 0 ? (
                  <>
                    Auto-synced <strong>{syncStatus.addedCount}</strong> new public{' '}
                    {syncStatus.addedCount === 1 ? 'repository' : 'repositories'} from{' '}
                    <code>@{GITHUB_USERNAME}</code> alongside {projects.length} curated case
                    studies.
                  </>
                ) : (
                  <>
                    Live GitHub sync active — all public repositories on{' '}
                    <code>@{GITHUB_USERNAME}</code> are represented in the {projects.length}{' '}
                    featured systems above.
                  </>
                )}
              </span>
            </>
          )}
          {syncStatus.state === 'fallback' && (
            <>
              <Icon name="github" size={14} />
              <span>{syncStatus.message}</span>
            </>
          )}
        </div>

        <div className="github-sync-actions">
          {syncStatus.state === 'fallback' && (
            <button
              type="button"
              className="copy-repo-btn github-retry-btn"
              onClick={() => void syncRepositories(true)}
            >
              <Icon name="refresh" size={12} />
              <span>Retry sync</span>
            </button>
          )}
          {githubProfileHref && (
            <a
              className="text-link github-sync-profile-link"
              href={githubProfileHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" size={14} />
              <span>@{GITHUB_USERNAME}</span>
              <Icon name="arrow-up-right" size={13} />
            </a>
          )}
        </div>
      </div>

      <p className="content-note">
        <span className="note-dot" aria-hidden="true" />
        <span>
          Select any technology tag above—or from the specification matrix in the Skills tab—to
          filter related repositories.
        </span>
      </p>
    </section>
  );
}
