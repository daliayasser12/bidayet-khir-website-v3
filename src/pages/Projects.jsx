import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ContactCTA from '../components/ContactCTA.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import projects, { categories } from '../data/projects.js'
import copy from '../data/copy.js'

export default function Projects() {
  const { t } = useLang()
  const [params, setParams] = useSearchParams()
  const requested = params.get('category') || 'all'
  const active = categories.some((c) => c.id === requested) ? requested : 'all'

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active],
  )

  const choose = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setParams(next, { replace: true })
  }

  return (
    <>
      <Seo title={copy.seo.projects.title} description={copy.seo.projects.desc} />
      <PageHero eyebrow={t(copy.projects.eyebrow)} title={t(copy.projects.pageTitle)} subtitle={t(copy.projects.pageSub)} />

      <section className="section projects-section">
        <div className="container">
          <div className="filters" role="group" aria-label={t(copy.projects.filter)}>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`filter-btn ${active === c.id ? 'active' : ''}`}
                aria-pressed={active === c.id}
                onClick={() => choose(c.id)}
              >
                {t(c.label)}
              </button>
            ))}
          </div>

          {active === 'concepts' && <p className="note">{t(copy.projects.conceptNote)}</p>}

          <h2 className="sr-only">{t(copy.projects.title)}</h2>
          <div className="masonry" key={active} aria-live="polite">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} delay={(i % 3) * 70} />
            ))}
          </div>
          {filtered.length === 0 && <p className="note">{t(copy.projects.empty)}</p>}
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
