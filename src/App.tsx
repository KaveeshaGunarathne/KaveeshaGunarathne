import { LazyMotion, domMax, useScroll } from 'motion/react'
import { useRef } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { StickyLayer } from './components/layout/StickyLayer'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Experience } from './sections/Experience'
import { Contact } from './sections/Contact'

export function App() {
  const { scrollY } = useScroll()
  const hero = useRef<HTMLDivElement>(null)
  const about = useRef<HTMLDivElement>(null)
  const projects = useRef<HTMLDivElement>(null)
  const skills = useRef<HTMLDivElement>(null)
  const experience = useRef<HTMLDivElement>(null)
  const contact = useRef<HTMLDivElement>(null)

  return (
    <>
      <div id="top" tabIndex={-1} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <LazyMotion features={domMax} strict>
          <div className="section-stack">
            <div ref={hero} className="stack-anchor" />
            <StickyLayer scrollY={scrollY} start={hero} next={about} tone="hero"><Hero scrollY={scrollY} /></StickyLayer>
            <div ref={about} id="about" className="stack-anchor" tabIndex={-1} />
            <StickyLayer scrollY={scrollY} start={about} next={projects} tone="about"><About /></StickyLayer>
            <div ref={projects} id="projects" className="stack-anchor" tabIndex={-1} />
            <StickyLayer scrollY={scrollY} start={projects} next={skills} tone="projects"><Projects /></StickyLayer>
            <div ref={skills} id="skills" className="stack-anchor" tabIndex={-1} />
            <StickyLayer scrollY={scrollY} start={skills} next={experience} tone="skills"><Skills /></StickyLayer>
            <div ref={experience} id="experience" className="stack-anchor" tabIndex={-1} />
            <StickyLayer scrollY={scrollY} start={experience} next={contact} tone="experience"><Experience /></StickyLayer>
            <div ref={contact} id="contact" className="stack-anchor" tabIndex={-1} />
            <div className="stack-layer stack-contact"><Contact /></div>
          </div>
        </LazyMotion>
      </main>
      <Footer />
    </>
  )
}
