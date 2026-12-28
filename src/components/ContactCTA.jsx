import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import contact, { whatsappUrl } from '../data/contact.js'
import copy from '../data/copy.js'

/** Reusable "talk to us" band: request a quote or open WhatsApp. */
export default function ContactCTA({ title = copy.cta.title, subtitle = copy.cta.sub, message }) {
  const { t } = useLang()
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container">
        <Reveal><h2 id="cta-title">{t(title)}</h2></Reveal>
        <Reveal delay={80} as="p">{t(subtitle)}</Reveal>
        <Reveal delay={160} className="cta-actions">
          <Link to="/contact" className="btn btn-light">{t(copy.nav.quote)}</Link>
          <a href={whatsappUrl(message ?? t(contact.whatsappMessage))} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
            <WhatsAppIcon size={18} /> {t(copy.whatsapp.label)}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
