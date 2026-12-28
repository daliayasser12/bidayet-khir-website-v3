import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Img from './Img.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import copy from '../data/copy.js'

/** Accessible full-screen image viewer: Esc closes, arrow keys navigate, focus is trapped. */
export default function Lightbox({ images, index, onClose, onChange }) {
  const { t, dir } = useLang()
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const count = images.length

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [])

  useEffect(() => {
    const go = (step) => onChange((index + step + count) % count)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // Arrow keys follow the reading direction.
      if (e.key === 'ArrowRight') go(dir === 'rtl' ? -1 : 1)
      if (e.key === 'ArrowLeft') go(dir === 'rtl' ? 1 : -1)
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, count, dir, onChange, onClose])

  const step = (s) => onChange((index + s + count) % count)

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={t(copy.lightbox.dialog)} ref={dialogRef} onClick={onClose}>
      <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={onClose} aria-label={t(copy.lightbox.close)}>
        <X size={26} aria-hidden="true" />
      </button>
      {count > 1 && (
        <>
          <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label={t(copy.lightbox.prev)}>
            <ChevronLeft size={30} aria-hidden="true" className="arrow-flip" />
          </button>
          <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label={t(copy.lightbox.next)}>
            <ChevronRight size={30} aria-hidden="true" className="arrow-flip" />
          </button>
        </>
      )}
      <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
        <Img image={images[index]} eager />
        <figcaption>
          <span>{t(images[index].alt)}</span>
          {count > 1 && <span className="lb-count">{index + 1} {t(copy.lightbox.of)} {count}</span>}
        </figcaption>
      </figure>
    </div>
  )
}
