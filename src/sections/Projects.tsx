import { ProjectCard } from '../components/ui/ProjectCard'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="container content-section" tabIndex={-1} aria-labelledby="projects-heading">
      <h2 id="projects-heading">Selected projects</h2>
      <div className="project-list">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}
