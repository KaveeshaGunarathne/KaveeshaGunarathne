import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import MediaGallery from './MediaGallery'

export default function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <>
      <section>
        <h3>The problem</h3>
        <p>{project.problem}</p>
      </section>
      {!!project.contributions?.length && (
        <section>
          <h3>My contributions</h3>
          <ul className="contributions">
            {project.contributions.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}
      <section>
        <h3>Technical implementation</h3>
        {project.implementation.map((item) => <p key={item}>{item}</p>)}
      </section>
      <section className="case-study-notes">
        <h3>Challenges, outcomes, and lessons</h3>
        <dl>
          <div><dt>Challenges</dt><dd>{project.challenges}</dd></div>
          <div><dt>Outcomes</dt><dd>{project.outcomes}</dd></div>
          <div><dt>Lessons learned</dt><dd>{project.lessons}</dd></div>
        </dl>
      </section>
      <section>
        <h3>Technology stack</h3>
        <ul className="technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </section>
      {!!project.images?.length && (
        <section>
          <h3>Screenshots and diagrams</h3>
          <MediaGallery images={project.images} label={`${project.title} project media`} />
        </section>
      )}
      {(project.demo || project.documentation) && (
        <div className="project-links">
          {project.demo && <a href={project.demo}>Live demo <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {project.documentation && <a href={project.documentation}>Documentation <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </div>
      )}
    </>
  )
}
