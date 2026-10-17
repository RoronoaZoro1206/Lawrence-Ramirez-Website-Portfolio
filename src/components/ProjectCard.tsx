import { motion, useReducedMotion } from 'motion/react';
import type { Project } from '../data/portfolio';
import { safeWebUrl } from '../lib/links';
import { Icon, type IconName } from './Icon';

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
        <div className="floating-code">
          <Icon name="code" size={13} />
          <span>FORM MEETS FUNCTION</span>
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
        <span className="art-small-label">LAYERS OF POSSIBILITY</span>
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
      <span className="art-small-label">CONNECTING THE DOTS</span>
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
    case 'project-06':
      return 'code';
    default:
      return 'sparkles';
  }
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const destination = safeWebUrl(project.url);
  const source = safeWebUrl(project.sourceUrl);
  const shouldReduceMotion = useReducedMotion();
  const categoryIcon = getProjectIcon(project.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      className={`project-card ${index === 0 ? 'project-featured' : ''}`}
      aria-labelledby={`${project.id}-title`}
      onMouseMove={handleMouseMove}
      initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.42,
        delay: shouldReduceMotion ? 0 : Math.min((index % 2) * 0.08, 0.16),
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5, transition: { duration: 0.22 } }}
    >
      <div className={`project-media media-${project.artwork}`}>
        <ProjectArtwork kind={project.artwork} />
        {project.placeholder && <span className="placeholder-badge">Placeholder project</span>}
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
        <ul className="tags" aria-label="Project technologies">
          {project.technologies.map((tag, i) => (
            <motion.li
              key={`${tag}-${i}`}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -1 }}
              transition={{ duration: 0.15 }}
            >
              {tag}
            </motion.li>
          ))}
        </ul>
        {source && (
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
        )}
      </div>
    </motion.article>
  );
}
