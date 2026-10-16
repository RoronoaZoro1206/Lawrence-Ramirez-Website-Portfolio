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
        description="A space for the projects, experiments, and details that tell your story."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.id} />
        ))}
      </div>
      <p className="content-note">
        <span className="note-dot" /> Project previews are illustrative. Replace the labeled
        placeholders with your own work.
      </p>
    </section>
  );
}
