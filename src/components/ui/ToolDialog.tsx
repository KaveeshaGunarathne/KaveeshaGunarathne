import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export function ToolDialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    if (!dialog) return
    dialog.showModal()
    dialog.querySelector<HTMLInputElement>('input')?.focus({ preventScroll: true })
    return () => {
      dialog.close()
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(
    <dialog
      ref={ref}
      className="tool-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab' || event.defaultPrevented) return
        const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, input, [tabindex="0"]')
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault()
          const target = event.shiftKey ? last : first
          target?.focus({ preventScroll: true })
        }
      }}
    >
      <div className="tool-dialog-inner">
        <header>
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="project-dialog-close" aria-label={`Close ${title.toLowerCase()}`} onClick={onClose}><X size={18} aria-hidden="true" /></button>
        </header>
        {children}
      </div>
    </dialog>,
    document.body,
  )
}
