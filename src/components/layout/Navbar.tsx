import { Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'
import { BrandMark } from '../ui/BrandMark'

const sections = ['About', 'Projects', 'Skills', 'Experience', 'Contact']
const darkPreference = '(prefers-color-scheme: dark)'
const DeveloperTerminal = lazy(() => import('../ui/DeveloperTerminal'))

function isDark() {
  const theme = document.documentElement.dataset.theme
  return theme ? theme === 'dark' : window.matchMedia(darkPreference).matches
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [terminal, setTerminal] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [dark, setDark] = useState(isDark)
  const toggle = useRef<HTMLButtonElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const preference = window.matchMedia(darkPreference)
    const syncTheme = () => setDark(isDark())
    preference.addEventListener('change', syncTheme)
    return () => preference.removeEventListener('change', syncTheme)
  }, [])

  useEffect(() => {
    const anchors = sections.map(section => document.getElementById(section.toLowerCase())).reverse()
    let frame = 0

    function update() {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const scroll = Math.max(0, window.scrollY)
      const ratio = maxScroll > 0 ? Math.min(1, scroll / maxScroll) : 0
      if (progress.current) progress.current.style.scale = `${ratio} 1`

      const marker = Math.min(200, window.innerHeight * 0.35)
      const current = anchors.find(anchor => anchor && anchor.getBoundingClientRect().top <= marker)
      setActiveSection(ratio >= 0.999 ? 'contact' : current?.id ?? '')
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
          <button className="theme-toggle" type="button" aria-label="Open developer terminal" aria-haspopup="dialog" onClick={() => setTerminal(true)}><Terminal size={18} aria-hidden="true" /></button>
          <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={dark} onClick={switchTheme}>
            {dark ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {terminal && <Suspense><DeveloperTerminal onClose={() => setTerminal(false)} /></Suspense>}
    </header>
  )
}
