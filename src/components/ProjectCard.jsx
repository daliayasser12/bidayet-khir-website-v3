import { Link } from 'react-router-dom'
import Img from './Img.jsx'
import Reveal from './Reveal.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import copy from '../data/copy.js'
import { categories } from '../data/projects.js'

export default function ProjectCard({ project, delay = 0, sizes = '(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw' }) {
  const { t } = useLang()
  const category = categories.find((c) => c.id === project.category)
  return (
    <Reveal delay={delay} as="article" className="pcard">
      <Link to={`/projects/${project.id}`} className="pcard-link">
        <div className="pcard-media">
          <Img image={project.images[0]} sizes={sizes} />
          {project.type === 'concept' && <span className="chip">{t(copy.projects.concept)}</span>}
          {project.images.length > 1 && (
            <span className="chip chip-count">{project.images.length} {t(copy.projects.photos)}</span>
          )}
        </div>
        <div className="pcard-meta">
          <h3>{t(project.title)}</h3>
          <p>{t(category?.label)}</p>
        </div>
      </Link>
    </Reveal>
  )
}
