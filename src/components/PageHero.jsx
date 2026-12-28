import Reveal from './Reveal.jsx'

/** Dark editorial header used at the top of every inner page. */
export default function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {subtitle && <Reveal as="p" className="page-hero-sub">{subtitle}</Reveal>}
        {children}
      </div>
    </section>
  )
}
