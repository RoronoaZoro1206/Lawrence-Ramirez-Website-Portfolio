import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Project } from '../data/portfolio';
import { safeWebUrl } from '../lib/links';
import { getPillar } from '../lib/pillars';
import { Icon, type IconName } from './Icon';
import { ImageModal } from './ImageModal';

function ProjectArtwork({ kind }: { kind: Project['artwork'] }) {
  if (kind === 'interface')
    return (
      <div className="interface-art" aria-hidden="true">
        <div className="mock-window">
          <div className="art-scanline" aria-hidden="true" />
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
                  <span />
                  <span />
                </div>
                <div className="mock-ring" />
              </div>
              <div className="mock-lines">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
        <div className="floating-code float-bob">
          <Icon name="code" size={13} />
          <span>EDGE ARCHITECTURE</span>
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
        <span className="art-small-label">ENGINEERED RESILIENCE</span>
      </div>
    );
  return (
    <div className="systems-art" aria-hidden="true">
      <div className="system-track track-one" />
      <div className="system-track track-two" />
      <div className="system-node node-one" />
      <div className="system-node node-two" />
      <div className="system-node node-three" />
      <div className="system-center">
        <Icon name="asterisk" size={16} />
      </div>
      <span className="art-small-label">DISTRIBUTED TELEMETRY</span>
    </div>
  );
}

function getProjectIcon(id: string): IconName {
  switch (id) {
    case 'project-01':
      return 'eye';
    case 'project-02':
      return 'landmark';
    case 'project-03':
      return 'fingerprint';
    case 'project-04':
      return 'briefcase';
    case 'project-05':
      return 'database';
    default:
      return 'sparkles';
  }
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
  const shouldReduceMotion = useReducedMotion();
  const categoryIcon = getProjectIcon(project.id);
  const [copiedRepo, setCopiedRepo] = useState(false);
  const [isImagePreviewOpen, setIsImagePreviewOpen] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (-(y - centerY) / rect.height) * 6;
    const rotateY = ((x - centerX) / rect.width) * 6;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
    e.currentTarget.style.setProperty('--card-rotate-x', `${rotateX.toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--card-rotate-y', `${rotateY.toFixed(2)}deg`);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--card-rotate-x', '0deg');
    e.currentTarget.style.setProperty('--card-rotate-y', '0deg');
  };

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
      // fallback
    }
  };

  return (
    <motion.article
      className={`project-card ${index === 0 ? 'project-featured' : ''}`}
      aria-labelledby={`${project.id}-title`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{
        opacity: shouldReduceMotion ? 1 : 0,
        x: shouldReduceMotion ? 0 : index % 2 === 0 ? -18 : 18,
        y: shouldReduceMotion ? 0 : 20,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.48,
        ease: [0.16, 1, 0.3, 1],
        delay: shouldReduceMotion ? 0 : Math.min((index % 2) * 0.08, 0.16),
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5, transition: { duration: 0.22 } }}
    >
      <div className={`project-media media-${project.artwork}`}>
        {project.image ? (
          <button
            type="button"
            className="project-image-button"
            onClick={() => setIsImagePreviewOpen(true)}
            aria-label={`Preview image for ${project.title}`}
          >
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              className="project-image"
              loading="lazy"
            />
          </button>
        ) : (
          <ProjectArtwork kind={project.artwork} />
        )}
        <span className="project-index" aria-hidden="true">
          0{index + 1}
        </span>
      </div>
      <div className="project-info">
        <div className="project-category-header">
          <span className="project-category-icon">
            <Icon name={categoryIcon} size={14} />
          </span>
          <p className="project-category">{project.category}</p>
        </div>
        <h3 id={`${project.id}-title`}>
          {destination ? (
            <a href={destination} target="_blank" rel="noopener noreferrer">
              {project.title}
              <Icon name="arrow-up-right" size={18} />
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="project-description">{project.description}</p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="project-highlights">
            <span className="highlights-label">Architecture Highlights</span>
            <ul className="highlights-list">
              {project.highlights.map((item, hIdx) => (
                <li key={hIdx}>
                  <Icon name="check" size={13} className="highlight-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="project-tags-section">
          <span className="tags-label" id={`tags-label-${project.id}`}>
            Stack & Methodologies
          </span>
          <ul className="tags" aria-labelledby={`tags-label-${project.id}`}>
            {project.technologies.map((tag, i) => {
              const pillar = getPillar(tag);
              const isTagActive = activeTag?.toLowerCase() === tag.toLowerCase();
              return (
                <motion.li
                  key={`${tag}-${i}`}
                  className={`tag-item tag-pillar-${pillar.category} ${isTagActive ? 'tag-active' : ''}`}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -1 }}
                  transition={{ duration: 0.15 }}
                >
                  {onTagClick ? (
                    <button
                      type="button"
                      className="tag-btn"
                      onClick={() => onTagClick(tag)}
                      title={`Filter projects by ${tag} (${pillar.label})`}
                      aria-label={`Filter by ${tag}, ${pillar.label}`}
                    >
                      <span className="tag-pillar-icon" aria-hidden="true">
                        <Icon name={pillar.icon} size={11} />
                      </span>
                      <span className="tag-text">{tag}</span>
                    </button>
                  ) : (
                    <span className="tag-btn">
                      <span className="tag-pillar-icon" aria-hidden="true">
                        <Icon name={pillar.icon} size={11} />
                      </span>
                      <span className="tag-text">{tag}</span>
                    </span>
                  )}
                </motion.li>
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
              <span>View repository</span>
              <Icon name="arrow-up-right" size={14} />
            </a>
            <button
              type="button"
              className={`copy-repo-btn ${copiedRepo ? 'is-copied' : ''}`}
              onClick={handleCopyRepo}
              aria-label={`Copy repository URL for ${project.title}`}
              title={copiedRepo ? 'Repository link copied!' : 'Copy repository URL'}
            >
              <Icon name={copiedRepo ? 'check' : 'copy'} size={13} />
              <span>{copiedRepo ? 'Copied' : 'Copy link'}</span>
            </button>
          </div>
        )}
      </div>
      {project.image && (
        <ImageModal
          src={project.image}
          alt={project.imageAlt || project.title}
          isOpen={isImagePreviewOpen}
          onClose={() => setIsImagePreviewOpen(false)}
        />
      )}
    </motion.article>
  );
}
