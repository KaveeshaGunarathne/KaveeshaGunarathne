import { Menu, Moon, Search, Sun, Terminal, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { BrandMark } from '../ui/BrandMark'
import type { PaletteAction } from '../ui/CommandPalette'

const sections = ['About', 'Projects', 'Skills', 'Experience', 'Contact']
const darkPreference = '(prefers-color-scheme: dark)'
const DeveloperTerminal = lazy(() => import('../ui/DeveloperTerminal'))
const CommandPalette = lazy(() => import('../ui/CommandPalette'))

function goToSection(id: string) {
  const anchor = document.getElementById(id)
  if (!anchor) return
  if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`)
  anchor.focus({ preventScroll: true })
  anchor.scrollIntoView()
}

function isDark() {
  const theme = document.documentElement.dataset.theme
  return theme ? theme === 'dark' : window.matchMedia(darkPreference).matches
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [terminal, setTerminal] = useState(false)
  const [palette, setPalette] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [dark, setDark] = useState(isDark)
  const toggle = useRef<HTMLButtonElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function openPalette(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'k' || (!event.ctrlKey && !event.metaKey) || event.altKey || event.shiftKey) return
      if (document.querySelector('dialog:modal')) return
      event.preventDefault()
      setPalette(true)
    }
    window.addEventListener('keydown', openPalette)
    return () => window.removeEventListener('keydown', openPalette)
  }, [])

  useEffect(() => {
    const preference = window.matchMedia(darkPreference)
    const syncTheme = () => setDark(isDark())
    preference.addEventListener('change', syncTheme)
    return () => preference.removeEventListener('change', syncTheme)
  }, [])

  useEffect(() => {
    const anchors = sections.map(section => document.getElementById(section.toLowerCase())).reverse()
    let frame = 0
    let lastSection = ''

    function update() {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const scroll = Math.max(0, window.scrollY)
      const ratio = maxScroll > 0 ? Math.min(1, scroll / maxScroll) : 0
      if (progress.current) progress.current.style.scale = `${ratio} 1`

      const marker = Math.min(200, window.innerHeight * 0.35)
      const current = anchors.find(anchor => anchor && anchor.getBoundingClientRect().top <= marker)
      const section = ratio >= 0.999 ? 'contact' : current?.id ?? ''
      if (section !== lastSection) {
        lastSection = section
        setActiveSection(section)
      }
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [])

  function switchTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Keep the theme active for this page when storage is unavailable.
    }
  }

  const actions: PaletteAction[] = palette ? [
    { label: 'Home', detail: 'Section', execute: () => requestAnimationFrame(() => goToSection('top')) },
    ...sections.map((section) => ({
      label: section,
      detail: 'Section',
      keywords: section === 'Experience' ? 'Beyond the Code' : undefined,
      execute: () => requestAnimationFrame(() => goToSection(section.toLowerCase())),
    })),
    ...projects.map((project) => ({
      label: project.title,
      detail: 'Project case study',
      keywords: [project.subtitle, project.category, project.context, ...project.technologies].filter(Boolean).join(' '),
      execute: () => requestAnimationFrame(() => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' })
        const trigger = document.getElementById(`open-project-${project.id}`)
        trigger?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
        trigger?.click()
      }),
    })),
    ...(profile.github ? [{ label: 'GitHub', detail: 'Profile', execute: () => window.open(profile.github, '_blank', 'noopener,noreferrer') }] : []),
    ...(profile.linkedin ? [{ label: 'LinkedIn', detail: 'Profile', execute: () => window.open(profile.linkedin, '_blank', 'noopener,noreferrer') }] : []),
    { label: 'Email', detail: profile.email, execute: () => { location.href = `mailto:${profile.email}` } },
    { label: 'Phone', detail: profile.phone.label, execute: () => { location.href = profile.phone.href } },
    { label: dark ? 'Use light theme' : 'Use dark theme', detail: 'Appearance', keywords: 'toggle switch theme', execute: switchTheme },
    { label: 'Developer terminal', detail: 'Tool', execute: () => requestAnimationFrame(() => setTerminal(true)) },
    ...(profile.resume ? [{ label: 'View Résumé', detail: 'Document', keywords: 'resume cv', execute: () => window.open(profile.resume, '_blank', 'noopener,noreferrer') }] : []),
  ] : []

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open && toggle.current?.getClientRects().length) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div ref={progress} className="scroll-progress" aria-hidden="true" />
      <div className="container header-inner">
        <a className="monogram" href="#top" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
          <BrandMark />
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className="site-nav" data-open={open} aria-label="Main navigation">
          {sections.map((section) => {
            const id = section.toLowerCase()
            return <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined} onClick={() => setOpen(false)}>{section}</a>
          })}
        </nav>
        <div className="header-tools">
          <button className="theme-toggle" type="button" aria-label="Open command palette" aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" onClick={() => setPalette(true)}><Search size={18} aria-hidden="true" /></button>
          <button className="theme-toggle" type="button" aria-label="Open developer terminal" aria-haspopup="dialog" onClick={() => setTerminal(true)}><Terminal size={18} aria-hidden="true" /></button>
          <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={dark} onClick={switchTheme}>
            {dark ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {terminal && <Suspense><DeveloperTerminal onClose={() => setTerminal(false)} /></Suspense>}
      {palette && <Suspense><CommandPalette actions={actions} onClose={() => setPalette(false)} /></Suspense>}
    </header>
  )
}
