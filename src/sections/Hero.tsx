import { FileText } from 'lucide-react'
import { stagger, useReducedMotion, type MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef } from 'react'
import { ProfileLinks } from '../components/ui/ProfileLinks'
import { BrandMark } from '../components/ui/BrandMark'
import { profile } from '../data/profile'

export function Hero({ scrollY }: { scrollY: MotionValue<number> }) {
  const section = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const entry = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.48, ease: 'easeOut' as const } },
  }

  useEffect(() => {
    const hero = section.current
    const next = document.getElementById('about')
    const header = document.querySelector('.site-header')
    if (!hero || !next || !header) return
    let visible = false
    let coverAt = 0
    const update = () => {
      const active = String(visible && scrollY.get() < coverAt && !document.hidden)
      if (hero.dataset.decorativeActive !== active) hero.dataset.decorativeActive = active
    }
    const measure = () => {
      coverAt = next.getBoundingClientRect().top + window.scrollY - header.getBoundingClientRect().bottom
      update()
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    const resize = new ResizeObserver(measure)
    resize.observe(hero)
    resize.observe(header)
    measure()
    observer.observe(hero)
    const unsubscribe = scrollY.on('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      resize.disconnect()
      unsubscribe()
      document.removeEventListener('visibilitychange', update)
    }
  }, [scrollY])

  return (
    <section className="hero" aria-labelledby="name" ref={section} data-decorative-active="false">
      <div className="hero-mesh" aria-hidden="true" />
      <svg className="hero-network" viewBox="0 0 680 560" aria-hidden="true">
        <path d="M68 186 192 101 338 154 464 66 601 139 641 302 549 433 399 491 265 398 128 466 70 339 68 186 239 251 338 154 462 288 601 139M192 101l47 150-169 88 195 59 134 93 63-203 179 14M239 251l26 147 197-110 87 145" />
        {[[68, 186], [192, 101], [338, 154], [464, 66], [601, 139], [641, 302], [549, 433], [399, 491], [265, 398], [128, 466], [70, 339], [239, 251], [462, 288]].map(([x, y], index) => (
          <circle key={x} cx={x} cy={y} r={index % 3 === 0 ? 4 : 2.7} />
        ))}
      </svg>
      <div className="container hero-layout">
        <m.div
          className="hero-copy reveal"
          initial={reduced ? false : 'hidden'}
          animate="visible"
          variants={{ visible: { transition: { delayChildren: reduced ? 0 : stagger(0.085) } } }}
        >
          <m.p className="eyebrow" variants={entry}>{profile.role}</m.p>
          <m.h1 id="name" variants={entry}>{profile.name}</m.h1>
          <m.p className="hero-intro" variants={entry}>{profile.introduction}</m.p>
          <m.div variants={entry}>
            <div className="flex flex-wrap items-center gap-3">
              <a className="button button-primary" href="#projects">View Projects</a>
              {profile.resume && <a className="button button-secondary" href={profile.resume}><FileText aria-hidden="true" size={17} />View Résumé</a>}
            </div>
            {(profile.github || profile.linkedin) && <ProfileLinks />}
          </m.div>
        </m.div>
        <div className="hero-mark" aria-hidden="true">
          <div className="hero-mark-ring" />
          <div className="hero-mark-core"><BrandMark /></div>
        </div>
      </div>
    </section>
  )
}
