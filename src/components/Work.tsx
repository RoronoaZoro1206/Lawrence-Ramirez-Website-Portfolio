import { motion, useReducedMotion } from 'motion/react';
import { projects } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Work() {
  const shouldReduceMotion = useReducedMotion();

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
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.id} />
        ))}
      </div>
      <motion.p
        className="content-note"
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.1 }}
      >
        <span className="note-dot" /> Selected projects and open-source contributions. Explore
        source repositories for full commit histories and architecture details.
      </motion.p>
    </section>
  );
}
