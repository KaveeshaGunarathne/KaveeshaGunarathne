import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()

  return (
    <m.div
      className="reveal"
      initial={reduced ? false : { opacity: 0.2, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : 0.4, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  )
}
