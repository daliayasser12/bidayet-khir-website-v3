import Seo from '../components/Seo.jsx'
import Img from '../components/Img.jsx'
import Reveal from '../components/Reveal.jsx'
import PageHero from '../components/PageHero.jsx'
import ContactCTA from '../components/ContactCTA.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import images from '../data/images.js'
import copy from '../data/copy.js'

export default function Sustainability() {
  const { t } = useLang()
  return (
    <>
      <Seo title={copy.seo.sustainability.title} description={copy.seo.sustainability.desc} />
      <PageHero eyebrow={t(copy.sustain.eyebrow)} title={t(copy.sustain.title)} />

      <section className="section" aria-labelledby="sus-title">
        <div className="container grid-2">
          <div>
            <Reveal><h2 id="sus-title" className="section-title">{t(copy.sustain.introTitle)}</h2></Reveal>
            <Reveal delay={100} as="p" className="section-sub">{t(copy.sustain.intro)}</Reveal>
          </div>
          <Reveal className="intro-media">
            <Img image={images.waterPark} sizes="(max-width: 860px) 100vw, 45vw" />
          </Reveal>
        </div>
      </section>

      <section className="section section-white" aria-label={t(copy.sustain.eyebrow)}>
        <div className="container">
          <ul className="why-grid">
            {copy.sustain.themes.map((th, i) => (
              <Reveal as="li" key={i} delay={(i % 3) * 80} className="why-card">
                <span className="why-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t(th.title)}</h3>
                <p>{t(th.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
