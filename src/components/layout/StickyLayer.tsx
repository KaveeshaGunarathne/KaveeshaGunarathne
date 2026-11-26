import { useMotionValue, useTransform, type MotionStyle, type MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef, type ReactNode, type RefObject } from 'react'

interface StickyLayerProps {
  children: ReactNode
  scrollY: MotionValue<number>
  start: RefObject<HTMLDivElement | null>
  next: RefObject<HTMLDivElement | null>
  tone: 'hero' | 'about' | 'projects' | 'skills' | 'experience'
}

export function StickyLayer({ children, scrollY, start, next, tone }: StickyLayerProps) {
  const layer = useRef<HTMLDivElement>(null)
  const overlapStart = useMotionValue(0)
  const overlapEnd = useMotionValue(0)
  const progress = useTransform(() => {
    const position = scrollY.get()
    const start = overlapStart.get()
    const range = overlapEnd.get() - start
    return range > 0 ? Math.max(0, Math.min(1, (position - start) / range)) : 0
  })
  const scale = useTransform(progress, [0.12, 1], [1, 0.95])
  const mobileScale = useTransform(progress, [0.12, 1], [1, 0.98])
  const heading = useTransform(progress, [0.12, 1], ['0px', '-9px'])
  const detail = useTransform(progress, [0.12, 1], ['0px', '-22px'])

  useEffect(() => {
    const surface = layer.current
    const incoming = next.current
    const header = document.querySelector<HTMLElement>('.site-header')
    if (!surface || !incoming || !header) return

    const measure = () => {
      const height = surface.getBoundingClientRect().height
      const viewport = document.documentElement.clientHeight
      const headerHeight = header.offsetHeight
      // A tall layer pins at its bottom, after its content has scrolled past the header.
      const pinTop = Math.min(headerHeight, viewport - height)
      const boundary = incoming.getBoundingClientRect().top + window.scrollY
      const maxScroll = document.documentElement.scrollHeight - viewport
      surface.style.setProperty('--stack-pin', `${pinTop}px`)
      surface.style.setProperty('--stack-origin', height + headerHeight > viewport ? 'bottom' : 'top')
      // Read the incoming anchor in normal flow so any chapter spacing delays the handoff.
      overlapStart.set(Math.max(0, boundary - (pinTop + height)))
      overlapEnd.set(Math.min(boundary - headerHeight, maxScroll))
    }

    let frame = 0
    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        measure()
      })
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(surface)
    observer.observe(header)
    observer.observe(document.body)
    window.addEventListener('resize', schedule, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [next, overlapStart, overlapEnd])

  return (
    <div
      ref={layer}
      className={`stack-layer stack-${tone} stack-sticky`}
      onFocusCapture={(event) => {
        const surface = event.currentTarget
        const incoming = next.current
        const anchor = start.current
        const target = event.target
        const bounds = target.getBoundingClientRect()
        if (incoming && anchor && target.matches(':focus-visible')
          && getComputedStyle(surface).position === 'sticky'
          && bounds.bottom > incoming.getBoundingClientRect().top) {
          const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
          const offsetInLayer = bounds.top - surface.getBoundingClientRect().top
          const naturalTop = anchor.getBoundingClientRect().top + window.scrollY + offsetInLayer
          window.scrollTo({ top: naturalTop - headerHeight - 16, behavior: 'instant' })
        }
      }}
    >
      <m.div className="stack-motion" style={{
        '--stack-scale': scale,
        '--stack-mobile-scale': mobileScale,
        '--stack-heading': heading,
        '--stack-detail': detail,
      } as MotionStyle}>
        {children}
      </m.div>
    </div>
  )
}
