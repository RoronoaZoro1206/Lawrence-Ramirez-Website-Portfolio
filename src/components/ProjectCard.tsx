import { useState } from 'react';
import type { Project } from '../data/portfolio';
import { safeWebUrl } from '../lib/links';
import { getPillar } from '../lib/pillars';
import { Icon } from './Icon';

function ProjectArtwork({ kind }: { kind: Project['artwork'] }) {
  if (kind === 'interface')
    return (
      <div className="interface-art" aria-hidden="true">
        <div className="mock-window">
          <div className="mock-top">
            <span />
            <span />
            <span />
            <i />
          </div>
          <div className="mock-body">
            <div className="mock-sidebar">
              <b />
              <i />
              <i />
              <i />
            </div>
            <div className="mock-content">
              <div className="mock-title" />
              <div className="mock-subtitle" />
              <div className="mock-panels">
                <div className="mock-chart">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  if (kind === 'structure')
    return (
      <div className="structure-art" aria-hidden="true">
        <div className="structure-grid" />
        <div className="stacked-sheet sheet-back" />
        <div className="stacked-sheet sheet-middle" />
        <div className="stacked-sheet sheet-front">
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  return (
    <div className="systems-art" aria-hidden="true">
      <div className="system-track track-one" />
      <div className="system-track track-two" />
      <div className="system-center">
        <Icon name="cpu" size={18} />
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  index,
  onTagClick,
  activeTag,
}: {
  project: Project;
  index: number;
  onTagClick?: (tag: string) => void;
  activeTag?: string;
}) {
  const destination = safeWebUrl(project.url);
  const source = safeWebUrl(project.sourceUrl);
  const [copiedRepo, setCopiedRepo] = useState(false);

  const handleCopyRepo = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!source) return;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(source);
        setCopiedRepo(true);
        setTimeout(() => setCopiedRepo(false), 2000);
      }
    } catch {
      // fallback ignored
    }
  };

  return (
    <article
      className={`project-card project-row ${index === 0 ? 'project-featured' : ''}`}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="project-visual-col">
        <div className="project-meta-bar">
          <span className="project-index-code">{String(index + 1).padStart(2, '0')}</span>
          <span className="project-meta-sep" aria-hidden="true">
            /
          </span>
          <p className="project-category">{project.category}</p>
          {project.syncedFromGitHub && (
            <span
              className="project-live-sync-badge"
              title={
                project.updatedAtLabel
                  ? `Automatically synced from GitHub · Updated ${project.updatedAtLabel}`
                  : 'Automatically synced from GitHub'
              }
            >
              <Icon name="github" size={11} />
              <span>GitHub Live Sync</span>
            </span>
          )}
        </div>

        <div className={`project-media media-${project.artwork}`}>
          {project.image ? (
            <picture>
              {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
              <img
                src={project.image}
                alt={project.imageAlt || project.title}
                className="project-image"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </picture>
          ) : (
            <ProjectArtwork kind={project.artwork} />
          )}
        </div>
      </div>

      <div className="project-info">
        <h2 id={`${project.id}-title`}>
          {destination ? (
            <a href={destination} target="_blank" rel="noopener noreferrer">
              <span>{project.title}</span>
              <Icon name="arrow-up-right" size={18} className="project-title-arrow" />
            </a>
          ) : (
            project.title
          )}
        </h2>

        <p className="project-description">{project.description}</p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="project-highlights">
            <span className="highlights-label">Engineering Contributions</span>
            <ul className="highlights-list">
              {project.highlights.map((item, hIdx) => (
                <li key={hIdx}>
                  <span className="highlight-marker" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="project-tags-section">
          <span className="tags-label" id={`tags-label-${project.id}`}>
            Stack &amp; Methodologies
          </span>
          <ul className="tags" aria-labelledby={`tags-label-${project.id}`}>
            {project.technologies.map((tag, i) => {
              const pillar = getPillar(tag);
              const isTagActive = activeTag?.toLowerCase() === tag.toLowerCase();
              return (
                <li key={`${tag}-${i}`} className={`tag-item ${isTagActive ? 'tag-active' : ''}`}>
                  {onTagClick ? (
                    <button
                      type="button"
                      className="tag-btn"
                      onClick={() => onTagClick(tag)}
                      title={`Filter projects by ${tag} (${pillar.label})`}
                      aria-label={`Filter by ${tag}, ${pillar.label}`}
                    >
                      <span className="tag-text">{tag}</span>
                    </button>
                  ) : (
                    <span className="tag-btn">
                      <span className="tag-text">{tag}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {source && (
          <div className="project-actions-row">
            <a
              className="text-link source-link"
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${project.title}`}
            >
              <Icon name="github" size={15} />
              <span>Source repository</span>
              <Icon name="arrow-up-right" size={14} />
            </a>
            {destination && destination !== source && (
              <a
                className="text-link source-link"
                href={destination}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live deployment for ${project.title}`}
              >
                <Icon name="external" size={14} />
                <span>Live deployment</span>
                <Icon name="arrow-up-right" size={14} />
              </a>
            )}
            <button
              type="button"
              className={`copy-repo-btn ${copiedRepo ? 'is-copied' : ''}`}
              onClick={handleCopyRepo}
              aria-label={`Copy repository URL for ${project.title}`}
              title={copiedRepo ? 'Repository link copied!' : 'Copy repository URL'}
            >
              <Icon name={copiedRepo ? 'check' : 'copy'} size={13} />
              <span>{copiedRepo ? 'Copied' : 'Copy URL'}</span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
