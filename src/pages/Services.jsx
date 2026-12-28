import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Img from '../components/Img.jsx'
import Arrow from '../components/Arrow.jsx'
import Reveal from '../components/Reveal.jsx'
import PageHero from '../components/PageHero.jsx'
import ContactCTA from '../components/ContactCTA.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import services from '../data/services.js'
import copy from '../data/copy.js'

export default function Services() {
  const { t } = useLang()
  return (
    <>
      <Seo title={copy.seo.services.title} description={copy.seo.services.desc} />
      <PageHero eyebrow={t(copy.services.eyebrow)} title={t(copy.services.pageTitle)} />

      <section className="section" aria-label={t(copy.services.eyebrow)}>
        <div className="container">
          {services.map((s) => (
            <article key={s.id} id={s.id} className="service-row">
              <Reveal className="service-row-media">
                <Img image={s.image} sizes="(max-width: 860px) 100vw, 45vw" />
              </Reveal>
              <Reveal delay={100} className="service-row-body">
                <span className="service-row-num" aria-hidden="true">{s.number}</span>
                <h2>{t(s.title)}</h2>
                <p>{t(s.description)}</p>
                <ul className="check-list">
                  {s.points.map((pt, i) => <li key={i}>{t(pt)}</li>)}
                </ul>
                <Link to="/contact" className="text-link">{t(copy.services.learnMore)} <Arrow size={14} /></Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <ContactCTA title={copy.services.ctaTitle} subtitle={copy.services.ctaSub} />
    </>
  )
}
