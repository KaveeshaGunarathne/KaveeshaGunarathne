import { ArrowUpRight, Cpu, Network, Layers3, Server, Store } from 'lucide-react'
import * as m from 'motion/react-m'
import type { Project } from '../../data/projects'
import { SocialIcon } from './SocialIcon'

const symbols = { indigo: Network, violet: Layers3, teal: Server, amber: Store, iris: Cpu }

interface ProjectCardProps {
  project: Project
  reduced: boolean
  onOpen: (project: Project, trigger: HTMLButtonElement) => void
}

export function ProjectCard({ project, reduced, onOpen }: ProjectCardProps) {
  const preview = project.images?.[0]
  const Symbol = symbols[project.accent ?? 'indigo']

  return (
    <m.article
      className="project-card project-accent"
      data-accent={project.accent}
      layoutId={reduced ? undefined : `project-${project.id}`}
      transition={{ layout: { duration: 0.32, ease: 'easeInOut' } }}
    >
      <div className="project-cover">
        {preview
          ? <img src={preview.previewSrc ?? preview.src} alt={preview.alt} width={preview.width} height={preview.height} loading="lazy" decoding="async" />
          : <span className="project-symbol" aria-hidden="true"><Symbol size={27} strokeWidth={1.55} /></span>}
      </div>
      <div className="project-card-body">
        <p className="project-category">{project.category}</p>
        <h3>
          <button id={`open-project-${project.id}`} type="button" aria-haspopup="dialog" onClick={(event) => onOpen(project, event.currentTarget)}>
            {project.title}
          </button>
        </h3>
        <p>{project.overview}</p>
        <ul className="technologies" aria-label="Main technologies">
          {project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-actions">
          <button className="project-explore" type="button" aria-haspopup="dialog" aria-label={`Explore ${project.title}`} onClick={(event) => onOpen(project, event.currentTarget)}>
            Explore Project <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          {project.repository && (
            <a className="project-repository" href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub (opens in a new tab)`}>
              <SocialIcon name="github" size={18} />
            </a>
          )}
        </div>
      </div>
    </m.article>
  )
}
