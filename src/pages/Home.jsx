import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Img from '../components/Img.jsx'
import Arrow from '../components/Arrow.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ServicesShowcase from '../components/ServicesShowcase.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Process from '../components/Process.jsx'
import ContactCTA from '../components/ContactCTA.jsx'
import useCountUp from '../hooks/useCountUp.js'
import { useLang } from '../context/LanguageContext.jsx'
import images from '../data/images.js'
import projects from '../data/projects.js'
import services from '../data/services.js'
import contact from '../data/contact.js'
import copy from '../data/copy.js'

function Stat({ end, suffix = '', label }) {
  const { ref, value } = useCountUp(end)
  return (
    <div className="stat" ref={ref}>
      <div className="stat-number"><bdi dir="ltr">{value}{suffix}</bdi></div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

const featuredIds = ['water-park-landscape', 'atrium-bonsai-feature', 'granite-steps-and-palm']

export default function Home() {
  const { t } = useLang()
  const heroRef = useRef(null)
  const featured = featuredIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean)

  // Gentle parallax on the hero photos (skipped when the visitor prefers reduced motion).
  useEffect(() => {
    const el = heroRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => el.style.setProperty('--py', Math.min(window.scrollY, 900)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <Seo title={copy.seo.home.title} description={copy.seo.home.desc} />

      {/* HERO */}
      <section className="hero" ref={heroRef} aria-labelledby="hero-title">
        <div className="hero-mobile-bg" style={{ backgroundImage: `url(${images.topiaryGarden.src})` }} aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">{t(copy.hero.eyebrow)}</p>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-line">{t(copy.hero.line1)}</span>
              <span className="hero-line hero-line-2">{t(copy.hero.line2)}</span>
            </h1>
            <p className="hero-sub">{t(copy.hero.sub)}</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-light">{t(copy.hero.ctaProjects)}</Link>
              <Link to="/services" className="btn btn-ghost">{t(copy.hero.ctaServices)}</Link>
            </div>
            <ul className="hero-badges">
              <li><strong><bdi dir="ltr">{contact.yearsOfExperience}+</bdi></strong> {t(copy.hero.badgeYears)}</li>
              <li><strong>{t(copy.stats.projectsValue)}</strong> {t({ en: 'of projects', ar: 'من المشاريع' })}</li>
            </ul>
          </div>

          <div className="hero-collage">
            <figure className="hc hc-a"><Img image={images.topiaryGarden} eager sizes="30vw" /></figure>
            <figure className="hc hc-b"><Img image={images.steppingStoneLawn} eager sizes="25vw" /></figure>
            <figure className="hc hc-c"><Img image={images.tropicalPlanting} eager sizes="25vw" /></figure>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span>{t(copy.hero.scroll)}</span>
          <i />
        </div>
      </section>

      {/* INTRO + STATS */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container grid-2">
          <Reveal className="intro-media">
            <Img image={images.atriumBonsai} sizes="(max-width: 860px) 100vw, 50vw" />
          </Reveal>
          <div>
            <Reveal as="p" className="eyebrow">{t(copy.intro.eyebrow)}</Reveal>
            <Reveal delay={80}><h2 id="intro-title" className="section-title">{t(copy.intro.title)}</h2></Reveal>
            <Reveal delay={160} as="p" className="section-sub">{t(copy.intro.text)}</Reveal>
            <Reveal delay={240} className="intro-link">
              <Link to="/about" className="text-link">{t(copy.intro.link)} <Arrow size={14} /></Link>
            </Reveal>
          </div>
        </div>

        <div className="container stats-grid">
          <Stat end={contact.yearsOfExperience} suffix="+" label={t(copy.stats.years)} />
          <div className="stat">
            <div className="stat-number">{t(copy.stats.projectsValue)}</div>
            <div className="stat-label">{t(copy.stats.projects)}</div>
          </div>
          <Stat end={services.length} label={t(copy.stats.services)} />
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section-white" aria-labelledby="services-title">
        <div className="container">
          <SectionTitle id="services-title" eyebrow={t(copy.services.eyebrow)} title={t(copy.services.title)} />
          <ServicesShowcase />
          <Reveal className="section-foot">
            <Link to="/services" className="text-link">{t(copy.services.all)} <Arrow size={14} /></Link>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <SectionTitle id="featured-title" eyebrow={t(copy.projects.eyebrow)} title={t(copy.projects.title)} />
          <div className="featured-grid">
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} delay={i * 100} sizes="(max-width: 860px) 100vw, 33vw" />
            ))}
          </div>
          <Reveal className="section-foot center">
            <Link to="/projects" className="btn">{t(copy.projects.viewAll)}</Link>
          </Reveal>
        </div>
      </section>

      <Process dark />

      {/* WHY US */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <SectionTitle id="why-title" eyebrow={t(copy.why.eyebrow)} title={t(copy.why.title)} />
          <ul className="why-grid">
            {copy.why.items.map((item, i) => (
              <Reveal as="li" key={i} delay={i * 80} className="why-card">
                <span className="why-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t(item.title)}</h3>
                <p>{t(item.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
