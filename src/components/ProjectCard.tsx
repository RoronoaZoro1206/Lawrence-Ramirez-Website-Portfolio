import type { Project } from '../data/portfolio';
import { safeWebUrl } from '../lib/links';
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
          <Icon name="code" />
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
        <Icon name="asterisk" />
      </div>
      <span className="art-small-label">CONNECTING THE DOTS</span>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const destination = safeWebUrl(project.url);
  const source = safeWebUrl(project.sourceUrl);
  return (
    <article
      className={`project-card ${index === 0 ? 'project-featured' : ''}`}
      aria-labelledby={`${project.id}-title`}
    >
      <div className={`project-media media-${project.artwork}`}>
        <ProjectArtwork kind={project.artwork} />
        {project.placeholder && <span className="placeholder-badge">Placeholder project</span>}
        <span className="project-index" aria-hidden="true">
          0{index + 1}
        </span>
      </div>
      <div className="project-info">
        <p className="project-category">{project.category}</p>
        <h3 id={`${project.id}-title`}>
          {destination ? (
            <a href={destination} target="_blank" rel="noopener noreferrer">
              {project.title}
              <Icon name="arrow-up-right" />
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="project-description">{project.description}</p>
        <ul className="tags" aria-label="Project technologies">
          {project.technologies.map((tag, i) => (
            <li key={`${tag}-${i}`}>{tag}</li>
          ))}
        </ul>
        {source && (
          <a
            className="text-link source-link"
            href={source}
            target="_blank"
            rel="noopener noreferrer"
          >
            View source <Icon name="arrow-up-right" />
          </a>
        )}
      </div>
    </article>
  );
}
