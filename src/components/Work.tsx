import { projects } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Work() {
  return (
    <section id="work" className="work-section section container" aria-label="Selected work">
      <SectionHeading
        number="01"
        label="SELECTED WORK"
        title="Ideas, made tangible."
        description="Selected software projects, computer vision systems, and full-stack applications."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.id} />
        ))}
      </div>
      <p className="content-note">
        <span className="note-dot" /> Selected projects and open-source contributions. Explore
        source repositories for full commit histories and architecture details.
      </p>
    </section>
  );
}
