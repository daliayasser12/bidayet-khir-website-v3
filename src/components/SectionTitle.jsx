import Reveal from './Reveal.jsx'

export default function SectionTitle({ eyebrow, title, subtitle, onDark = false, id }) {
  return (
    <div className="section-head">
      {eyebrow && <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>}
      <Reveal delay={80}>
        <h2 id={id} className={`section-title ${onDark ? 'on-dark' : ''}`}>{title}</h2>
      </Reveal>
      {subtitle && <Reveal delay={160} as="p" className="section-sub">{subtitle}</Reveal>}
    </div>
  )
}
