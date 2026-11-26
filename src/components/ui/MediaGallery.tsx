import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { PortfolioImage } from '../../data/media'

export default function MediaGallery({ images, label }: { images: PortfolioImage[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const origin = useRef<{ button: HTMLButtonElement; x: number; y: number } | null>(null)
  const labelId = useId()
  const current = index === null ? undefined : images[index]

  useEffect(() => {
    const modal = dialog.current
    if (current && modal && !modal.open) modal.showModal()
  }, [current])

  function move(direction: number) {
    setIndex((i) => i === null ? null : (i + direction + images.length) % images.length)
  }

  function restoreFocus() {
    const previous = origin.current
    origin.current = null
    setIndex(null)
    if (previous?.button.isConnected) {
      previous.button.focus({ preventScroll: true })
      if (window.scrollX !== previous.x || window.scrollY !== previous.y) {
        window.scrollTo({ left: previous.x, top: previous.y, behavior: 'instant' })
      }
    }
  }

  return (
    <>
      <div className="project-previews">
        {images.map((image, position) => (
          <figure key={image.src}>
            <button className="project-preview" type="button" aria-haspopup="dialog" aria-label={`Enlarge: ${image.alt}`} onClick={(event) => {
              origin.current = { button: event.currentTarget, x: window.scrollX, y: window.scrollY }
              setIndex(position)
            }}>
              <img src={image.previewSrc ?? image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
              <span aria-hidden="true"><Maximize2 size={16} /></span>
            </button>
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
      {createPortal(
        <dialog
          className="media-dialog"
          ref={dialog}
          aria-labelledby={labelId}
          onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
          onCancel={(event) => { event.stopPropagation(); event.preventDefault(); event.currentTarget.close() }}
          onClose={(event) => { event.stopPropagation(); restoreFocus() }}
          onKeyDown={(event) => {
            event.stopPropagation()
            if (images.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
            event.preventDefault()
            move(event.key === 'ArrowLeft' ? -1 : 1)
          }}
        >
          {current && (
            <div className="media-frame">
              <div className="media-toolbar">
                <h3 id={labelId}>{label}</h3>
                <button className="project-dialog-close" type="button" aria-label="Close image" autoFocus onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button>
              </div>
              <figure>
                <img src={current.src} alt={current.alt} width={current.width} height={current.height} decoding="async" />
                <figcaption aria-live="polite">
                  {images.length > 1 && <span>{(index ?? 0) + 1} / {images.length}</span>}
                  {current.caption ?? current.alt}
                </figcaption>
              </figure>
              {images.length > 1 && <div className="media-actions">
                <button className="button button-secondary" type="button" onClick={() => move(-1)}><ChevronLeft size={17} aria-hidden="true" /> Previous</button>
                <button className="button button-secondary" type="button" onClick={() => move(1)}>Next <ChevronRight size={17} aria-hidden="true" /></button>
              </div>}
            </div>
          )}
        </dialog>,
        document.body,
      )}
    </>
  )
}
