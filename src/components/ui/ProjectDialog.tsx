import { ArrowUpRight, X } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { createPortal } from 'react-dom'
import { lazy, Suspense, type RefObject } from 'react'
import type { Project } from '../../data/projects'
import { SocialIcon } from './SocialIcon'

const ProjectCaseStudy = lazy(() => import('./ProjectCaseStudy'))

interface ProjectDialogProps {
  dialog: RefObject<HTMLDialogElement | null>
  project: Project | null
  reduced: boolean
  onClose: () => void
  onExitComplete: () => void
}

export function ProjectDialog({ dialog, project, reduced, onClose, onExitComplete }: ProjectDialogProps) {
  return createPortal(
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]'))
        if (!controls.length) return
        const current = controls.findIndex((control) => control === document.activeElement)
        const next = current < 0 ? 0 : (current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length
        event.preventDefault()
        controls[next].focus({ preventScroll: true })
      }}
    >
      <m.div className="project-dialog-stage" layoutRoot>
        <AnimatePresence onExitComplete={onExitComplete}>
          {project && (
            <m.div
              key="backdrop"
              className="project-dialog-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.32 }}
              onClick={onClose}
            />
          )}
          {project && (
            <m.div
              key={project.id}
              className="project-dialog-panel project-accent"
              data-accent={project.accent}
              layoutId={reduced ? undefined : `project-${project.id}`}
              exit={{ opacity: 0 }}
              transition={{ layout: { duration: 0.32, ease: 'easeInOut' }, opacity: { duration: reduced ? 0 : 0.26 } }}
            >
              <div className="project-dialog-toolbar">
                <p className="project-category">{project.category}</p>
                <button
                  className="project-dialog-close"
                  type="button"
                  aria-label="Close project"
                  onClick={onClose}
                  ref={(button) => { button?.focus({ preventScroll: true }) }}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <m.div className="project-dialog-scroll" role="region" aria-label="Project details" tabIndex={0} layoutScroll>
                <m.div
                  className="project-dialog-content"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: reduced ? 0 : 0.24 }}
                >
                  <header className="project-dialog-intro">
                    <h2 id="project-dialog-title">{project.title}</h2>
                    {project.subtitle && <p className="project-dialog-subtitle">{project.subtitle}</p>}
                    {project.context && <p className="project-dialog-context">{project.context}</p>}
                    {project.role && <p><strong>My role</strong> · {project.role}</p>}
                    <p>{project.overview}</p>
                    {(project.repository || project.relatedRepository) && (
                      <div className="project-dialog-repositories">
                        {project.repository && (
                          <a className="button button-primary project-dialog-github" href={project.repository} target="_blank" rel="noopener noreferrer">
                            <SocialIcon name="github" /> View on GitHub <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        )}
                        {project.relatedRepository && (
                          <a className="button button-secondary" href={project.relatedRepository.url} target="_blank" rel="noopener noreferrer">
                            {project.relatedRepository.label} <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </header>
                  <Suspense fallback={<p role="status">Loading case study…</p>}>
                    <ProjectCaseStudy project={project} />
                  </Suspense>
                </m.div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </m.div>
    </dialog>,
    document.body,
  )
}
