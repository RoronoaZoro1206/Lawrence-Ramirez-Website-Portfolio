import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { projects } from '../data/portfolio';
import { Icon } from './Icon';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

type FilterCategory = 'all' | 'ai' | 'biometrics' | 'civic' | 'frontend';

interface CategoryOption {
  id: FilterCategory;
  label: string;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'Edge AI & Vision' },
  { id: 'biometrics', label: 'Biometrics & Systems' },
  { id: 'civic', label: 'Civic Tech & Public Sector' },
  { id: 'frontend', label: 'Frontend Architecture' },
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

export function Work() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchCat = matchesCategory(selectedCategory, project.category);
      if (!matchCat) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const inTitle = project.title.toLowerCase().includes(q);
      const inDesc = project.description.toLowerCase().includes(q);
      const inCategory = project.category.toLowerCase().includes(q);
      const inTech = project.technologies.some((t) => t.toLowerCase().includes(q));
      const inHighlights = project.highlights?.some((h) => h.toLowerCase().includes(q)) ?? false;

      return inTitle || inDesc || inCategory || inTech || inHighlights;
    });
  }, [selectedCategory, searchQuery]);

  const handleTagClick = (tag: string) => {
    if (searchQuery.toLowerCase() === tag.toLowerCase()) {
      setSearchQuery('');
    } else {
      setSearchQuery(tag);
      setSelectedCategory('all');
    }
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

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
        <div className="category-filter-bar" role="tablist" aria-label="Filter projects by domain">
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
                <span>{cat.label}</span>
                <span className="category-count">{count}</span>
              </button>
            );
          })}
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
          {(selectedCategory !== 'all' || searchQuery) && (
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
          <span>
            Filtering by keyword: <strong>"{searchQuery}"</strong> ({filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'match' : 'matches'})
          </span>
          <button type="button" onClick={() => setSearchQuery('')} className="banner-clear-btn">
            Clear filter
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
            Show all 6 projects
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
        technology badge to filter related repositories.
      </motion.p>
    </section>
  );
}
