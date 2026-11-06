import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { projects } from '../data/portfolio';
import { getPillar, type PillarCategory } from '../lib/pillars';
import { Icon, type IconName } from './Icon';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

type FilterCategory = 'all' | 'ai' | 'biometrics' | 'civic' | 'frontend';
type PillarFilter = 'all' | PillarCategory;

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
  { id: 'all', label: 'All Pillars', icon: 'sparkles' },
  { id: 'language', label: 'Languages', icon: 'terminal' },
  { id: 'framework', label: 'Frameworks & Libraries', icon: 'layers' },
  { id: 'database', label: 'Databases', icon: 'database' },
  { id: 'concept', label: 'Methodologies & Concepts', icon: 'sparkles' },
];

function matchesCategory(category: FilterCategory, projectCategory: string): boolean {
  if (category === 'all') return true;
  const lower = projectCategory.toLowerCase();
  if (category === 'ai') return lower.includes('vision') || lower.includes('edge');
  if (category === 'biometrics')
    return lower.includes('biometric') || lower.includes('resource') || lower.includes('inventory');
  if (category === 'civic')
    return lower.includes('civic') || lower.includes('government') || lower.includes('public');
  if (category === 'frontend') return lower.includes('frontend') || lower.includes('design');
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
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [selectedPillar, setSelectedPillar] = useState<PillarFilter>('all');
  const [internalQuery, setInternalQuery] = useState('');

  const searchQuery = externalQuery !== undefined ? externalQuery : internalQuery;
  const setSearchQuery = onSearchQueryChange || setInternalQuery;

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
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
  }, [selectedCategory, selectedPillar, searchQuery]);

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
    <section id="work" className="work-section section container" aria-label="Selected work">
      <motion.div
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <SectionHeading
          number="01"
          label="SELECTED WORK"
          title="Ideas, made tangible."
          description="Selected software projects, computer vision systems, and full-stack applications."
        />
      </motion.div>

      <div className="work-controls">
        <div className="filter-bars-group">
          <div
            className="category-filter-bar"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {CATEGORY_OPTIONS.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = projects.filter((p) => matchesCategory(cat.id, p.category)).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`category-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="categoryActiveIndicator"
                      className="tab-motion-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                    />
                  )}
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
              const count = projects.filter((p) => matchesPillar(pil.id, p.technologies)).length;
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
                  {isSelected && (
                    <motion.span
                      layoutId="pillarActiveIndicator"
                      className="tab-motion-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                    />
                  )}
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
            <Icon name="search" size={15} className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword (e.g. PostgreSQL, C#, SignalR)..."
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
                <Icon name="x" size={14} />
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
              <Icon name="x" size={13} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {searchQuery && (
        <div className="active-filter-banner" aria-live="polite">
          <div className="banner-info">
            {activePillarInfo && (
              <span className={`banner-pillar-chip chip-${activePillarInfo.category}`}>
                <Icon name={activePillarInfo.icon} size={11} />
                <span>{activePillarInfo.label}</span>
              </span>
            )}
            <span className="banner-text">
              Keyword filter: <strong>"{searchQuery}"</strong> ({filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project match' : 'projects match'})
            </span>
          </div>
          <button type="button" onClick={() => setSearchQuery('')} className="banner-clear-btn">
            <Icon name="x" size={13} />
            <span>Clear filter</span>
          </button>
        </div>
      )}

      {filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              project={project}
              index={index}
              key={project.id}
              onTagClick={handleTagClick}
              activeTag={searchQuery}
            />
          ))}
        </div>
      ) : (
        <div className="no-projects-found">
          <Icon name="code" size={32} />
          <p>
            No projects match your filter <strong>"{searchQuery}"</strong>.
          </p>
          <button type="button" className="button button-primary" onClick={handleClearFilters}>
            Show all 5 projects
          </button>
        </div>
      )}

      <motion.p
        className="content-note"
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.1 }}
      >
        <span className="note-dot" /> Selected projects and open-source contributions. Click any
        technology badge to filter related repositories across all four engineering pillars.
      </motion.p>
    </section>
  );
}
