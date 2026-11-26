import { LayoutGroup } from 'motion/react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ProjectCard } from '../components/ui/ProjectCard'
import { ProjectDialog } from '../components/ui/ProjectDialog'
import { Reveal } from '../components/ui/Reveal'
import { projects, type Project } from '../data/projects'
import { profile } from '../data/profile'
import GitHubActivity from '../components/ui/GitHubActivity'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotionPreference(update: () => void) {
  const query = window.matchMedia(reducedMotionQuery)
  query.addEventListener('change', update)
  return () => query.removeEventListener('change', update)
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches
}

export function Projects() {
  const reduced = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion)
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const origin = useRef<{ trigger: HTMLButtonElement; x: number; y: number } | null>(null)

  useEffect(() => {
    function keepBackgroundPosition(event: Event) {
      if (event.target !== document) return
      const position = origin.current
      if (position && (window.scrollX !== position.x || window.scrollY !== position.y)) {
        window.scrollTo({ left: position.x, top: position.y, behavior: 'instant' })
      }
    }

    // Some browsers can still scroll the root when focus moves inside a modal.
    window.addEventListener('scroll', keepBackgroundPosition, { capture: true, passive: true })
    return () => {
      window.removeEventListener('scroll', keepBackgroundPosition, true)
      if (origin.current) document.documentElement.classList.remove('project-dialog-open')
    }
  }, [])

  function open(project: Project, trigger: HTMLButtonElement) {
    const shell = dialog.current
    if (!shell || shell.open) return
    const position = { trigger, x: window.scrollX, y: window.scrollY }
    origin.current = position
    document.documentElement.classList.add('project-dialog-open')
    shell.showModal()
    window.scrollTo({ left: position.x, top: position.y, behavior: 'instant' })
    setSelected(project)
  }

  function finishClose() {
    const previous = origin.current
    origin.current = null
    dialog.current?.close()
    document.documentElement.classList.remove('project-dialog-open')
    if (previous) {
      previous.trigger.focus({ preventScroll: true })
      window.scrollTo({ left: previous.x, top: previous.y, behavior: 'instant' })
    }
  }

  return (
    <LayoutGroup id="project-gallery">
      <section className="container content-section" aria-labelledby="projects-heading">
        <Reveal><h2 id="projects-heading">Selected projects</h2></Reveal>
        <div className="project-list" data-count={projects.length}>
          {projects.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} reduced={reduced} onOpen={open} />
            </Reveal>
          ))}
        </div>
        {profile.github && <GitHubActivity profileUrl={profile.github} />}
      </section>
      <ProjectDialog
        dialog={dialog}
        project={selected}
        reduced={reduced}
        onClose={() => setSelected(null)}
        onExitComplete={finishClose}
      />
    </LayoutGroup>
  )
}
