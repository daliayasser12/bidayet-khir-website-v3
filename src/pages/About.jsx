import Seo from '../components/Seo.jsx'
import Img from '../components/Img.jsx'
import Reveal from '../components/Reveal.jsx'
import PageHero from '../components/PageHero.jsx'
import Process from '../components/Process.jsx'
import ContactCTA from '../components/ContactCTA.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import images from '../data/images.js'
import contact from '../data/contact.js'
import copy from '../data/copy.js'

export default function About() {
  const { t } = useLang()
  return (
    <>
      <Seo title={copy.seo.about.title} description={copy.seo.about.desc} />
      <PageHero eyebrow={t(copy.about.eyebrow)} title={t(copy.about.title)} />

      <section className="section" aria-labelledby="who-title">
        <div className="container grid-2">
          <div>
            <Reveal as="p" className="eyebrow">{t(copy.about.whoTitle)}</Reveal>
            <Reveal delay={80}><h2 id="who-title" className="section-title">{t(copy.intro.title)}</h2></Reveal>
            <Reveal delay={160} as="p" className="section-sub">{t(copy.about.who)}</Reveal>
            <Reveal delay={220} as="p" className="section-sub">{t(copy.intro.text)}</Reveal>
          </div>
          <Reveal className="intro-media square">
            <Img image={images.tropicalPlanting} sizes="(max-width: 860px) 100vw, 50vw" />
          </Reveal>
        </div>
      </section>

      <section className="section section-white" aria-label={t(copy.about.eyebrow)}>
        <div className="container">
          <ul className="why-grid three">
            {copy.about.cards.map((c, i) => (
              <Reveal as="li" key={i} delay={i * 80} className="why-card">
                <span className="why-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t(c.title)}</h3>
                <p>{t(c.text)}</p>
              </Reveal>
            ))}
          </ul>
          <div className="stats-grid in-section">
            <div className="stat"><div className="stat-number"><bdi dir="ltr">{contact.yearsOfExperience}+</bdi></div><div className="stat-label">{t(copy.stats.years)}</div></div>
            <div className="stat"><div className="stat-number">{t(copy.stats.projectsValue)}</div><div className="stat-label">{t(copy.stats.projects)}</div></div>
          </div>
        </div>
      </section>

      <Process eyebrow={copy.about.approachEyebrow} dark />
      <ContactCTA />
    </>
  )
}
