import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { profile } from '../../data/profile'

const sections = ['About', 'Projects', 'Skills', 'Contact']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="container header-inner">
        <a className="monogram" href="#top" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
          {profile.initials}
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
          {sections.map((section) => (
            <a key={section} href={`#${section.toLowerCase()}`} onClick={() => setOpen(false)}>{section}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
