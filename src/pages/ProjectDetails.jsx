import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import Img from '../components/Img.jsx'
import Reveal from '../components/Reveal.jsx'
import PageHero from '../components/PageHero.jsx'
import Lightbox from '../components/Lightbox.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import ContactCTA from '../components/ContactCTA.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import projects, { categories } from '../data/projects.js'
import services from '../data/services.js'
import contact, { isSet, whatsappUrl } from '../data/contact.js'
import copy from '../data/copy.js'

export default function ProjectDetails() {
  const { id } = useParams()
  const { t } = useLang()
  const [lightbox, setLightbox] = useState(null)
  const project = projects.find((p) => p.id === id)

  if (!project) return <Navigate to="/projects" replace />

  const category = categories.find((c) => c.id === project.category)
  const isConcept = project.type === 'concept'
  const others = projects.filter((p) => p.id !== project.id && p.type === project.type).slice(0, 3)
  const waMessage = t(copy.details.waAbout)(t(project.title))

  return (
    <>
      <Seo title={project.title} description={project.summary} />
      <PageHero eyebrow={t(category?.label)} title={t(project.title)} subtitle={t(project.summary)}>
        <Link to="/projects" className="back-link"><ArrowLeft size={15} className="arrow-flip" aria-hidden="true" /> {t(copy.details.back)}</Link>
      </PageHero>

      <section className="section detail-section">
        <div className="container detail-grid">
          <div className="detail-info">
            {isConcept && <p className="note concept-note"><span className="chip chip-inline">{t(copy.projects.concept)}</span> {t(copy.projects.conceptNote)}</p>}

            <Reveal as="h2" className="detail-h">{t(copy.details.overview)}</Reveal>
            <Reveal as="p" delay={60} className="detail-text">{t(project.description)}</Reveal>

            <dl className="facts">
              {isSet(project.location) && (<div><dt>{t(copy.details.location)}</dt><dd>{t(project.location)}</dd></div>)}
              {isSet(project.year) && (<div><dt>{t(copy.details.year)}</dt><dd>{project.year}</dd></div>)}
            </dl>

            <Reveal as="h2" className="detail-h">{t(copy.details.scope)}</Reveal>
            <ul className="tag-list">
              {project.scope.map((sid) => {
                const s = services.find((x) => x.id === sid)
                return s ? <li key={sid}>{t(s.title)}</li> : null
              })}
            </ul>

            <Reveal as="h2" className="detail-h">{t(copy.details.highlights)}</Reveal>
            <ul className="check-list">
              {project.highlights.map((h, i) => <li key={i}>{t(h)}</li>)}
            </ul>

            <div className="detail-actions">
              <Link to="/contact" className="btn btn-solid">{t(copy.nav.quote)}</Link>
              <a href={whatsappUrl(waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon size={18} /> {t(copy.whatsapp.label)}
              </a>
            </div>
          </div>

          <div className="detail-gallery">
            {project.images.map((image, i) => (
              <Reveal key={i} delay={i * 80}>
                <button type="button" className="gallery-btn" onClick={() => setLightbox(i)} aria-label={`${t(copy.details.openImage)} ${i + 1}: ${t(image.alt)}`}>
                  <Img image={image} eager={i === 0} sizes="(max-width: 860px) 100vw, 55vw" decorative />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section-white" aria-labelledby="more-title">
          <div className="container">
            <h2 id="more-title" className="section-title">{t(copy.details.more)}</h2>
            <div className="featured-grid">
              {others.map((p, i) => <ProjectCard key={p.id} project={p} delay={i * 80} sizes="(max-width: 860px) 100vw, 33vw" />)}
            </div>
          </div>
        </section>
      )}

      <ContactCTA title={copy.details.ctaTitle} subtitle={copy.details.ctaSub} message={waMessage} />

      {lightbox !== null && (
        <Lightbox images={project.images} index={lightbox} onChange={setLightbox} onClose={() => setLightbox(null)} />
      )}
    </>
  )
}
