import type { Project } from '../../data/projects'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project" aria-labelledby={`${project.id}-title`}>
      <div className="project-overview">
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        <p>{project.overview}</p>
        {project.images?.map((image) => (
          <img key={image.src} {...image} loading="lazy" decoding="async" />
        ))}
        {(project.repository || project.demo || project.documentation) && (
          <div className="project-links">
            {project.repository && <a href={project.repository}>Repository</a>}
            {project.demo && <a href={project.demo}>Live demo</a>}
            {project.documentation && <a href={project.documentation}>Documentation</a>}
          </div>
        )}
      </div>
      <div className="project-details">
        <h4>My contributions</h4>
        <ul className="contributions">
          {project.contributions.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h4>Technologies</h4>
        <ul className="technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </article>
  )
}
