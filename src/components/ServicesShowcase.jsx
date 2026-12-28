import { useState } from 'react'
import { Link } from 'react-router-dom'
import Img from './Img.jsx'
import Arrow from './Arrow.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import services from '../data/services.js'

/**
 * Interactive services list: hovering, focusing or tapping a service reveals
 * its description and swaps the photo. On phones every service shows its own photo.
 */
export default function ServicesShowcase() {
  const { t } = useLang()
  const [active, setActive] = useState(0)

  return (
    <div className="showcase">
      <ul className="showcase-list">
        {services.map((s, i) => {
          const isActive = i === active
          return (
            <li key={s.id} className={`showcase-item ${isActive ? 'active' : ''}`}>
              <button
                type="button"
                className="showcase-btn"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                aria-controls={`svc-${s.id}`}
              >
                <span className="showcase-num" aria-hidden="true">{s.number}</span>
                <span className="showcase-title">{t(s.title)}</span>
                <Arrow className="showcase-arrow" />
              </button>
              <div id={`svc-${s.id}`} className="showcase-body">
                <div className="showcase-inline-img">
                  <Img image={s.image} sizes="(max-width: 860px) 100vw, 0px" />
                </div>
                <p>{t(s.description)}</p>
                <Link to="/services" className="text-link">{t({ en: 'Learn more', ar: 'اعرف المزيد' })} <Arrow size={14} /></Link>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="showcase-stage" aria-hidden="false">
        {services.map((s, i) => (
          <div key={s.id} className={`showcase-photo ${i === active ? 'active' : ''}`}>
            <Img image={s.image} decorative={i !== active} sizes="(min-width: 861px) 45vw, 0px" />
          </div>
        ))}
      </div>
    </div>
  )
}
