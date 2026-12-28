import WhatsAppIcon from './WhatsAppIcon.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import contact, { whatsappUrl } from '../data/contact.js'
import copy from '../data/copy.js'

/** Floating WhatsApp button — icon on phones, labelled pill on larger screens. */
export default function WhatsAppButton() {
  const { t } = useLang()
  return (
    <aside aria-label={t(copy.whatsapp.short)}>
      <a
        href={whatsappUrl(t(contact.whatsappMessage))}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-fab"
        aria-label={t(copy.whatsapp.aria)}
      >
        <span className="wa-fab-icon">
          <WhatsAppIcon size={28} />
        </span>
        <span className="wa-fab-label">{t(copy.whatsapp.label)}</span>
      </a>
    </aside>
  )
}
