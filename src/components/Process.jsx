import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import copy from '../data/copy.js'

/** The six-step way of working, as a numbered timeline. */
export default function Process({ eyebrow = copy.process.eyebrow, title = copy.process.title, dark = false }) {
  const { t } = useLang()
  return (
    <section className={`section ${dark ? 'section-dark' : ''}`} aria-labelledby="process-title">
      <div className="container">
        <SectionTitle id="process-title" eyebrow={t(eyebrow)} title={t(title)} onDark={dark} />
        <ol className="process">
          {copy.process.steps.map((s, i) => (
            <Reveal as="li" key={i} delay={i * 70} className="process-step">
              <span className="process-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t(s.title)}</h3>
              <p>{t(s.text)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
