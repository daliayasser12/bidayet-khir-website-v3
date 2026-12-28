import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react'
import Logo from './Logo.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import contact, { isSet, whatsappUrl } from '../data/contact.js'
import copy from '../data/copy.js'
import { categories } from '../data/projects.js'

export default function Footer() {
  const { t, lang } = useLang()
  const year = new Date().getFullYear()
  const social = [
    { key: 'facebook', Icon: Facebook, label: 'Facebook' },
    { key: 'instagram', Icon: Instagram, label: 'Instagram' },
    { key: 'linkedin', Icon: Linkedin, label: 'LinkedIn' },
  ].filter((s) => isSet(contact.socialLinks[s.key]))

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>{t(copy.footer.tagline)}</p>
          </div>

          <nav aria-label={t(copy.footer.navigate)}>
            <h2 className="footer-h">{t(copy.footer.navigate)}</h2>
            <ul>
              <li><Link to="/about">{t(copy.nav.about)}</Link></li>
              <li><Link to="/services">{t(copy.nav.services)}</Link></li>
              <li><Link to="/sustainability">{t(copy.nav.sustainability)}</Link></li>
              <li><Link to="/contact">{t(copy.nav.contact)}</Link></li>
            </ul>
          </nav>

          <nav aria-label={t(copy.footer.work)}>
            <h2 className="footer-h">{t(copy.footer.work)}</h2>
            <ul>
              <li><Link to="/projects">{t(copy.projects.viewAll)}</Link></li>
              {categories.filter((c) => c.id !== 'all').map((c) => (
                <li key={c.id}><Link to={`/projects?category=${c.id}`}>{t(c.label)}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="footer-h">{t(copy.footer.reach)}</h2>
            <ul>
              <li><a href={`tel:${contact.phone}`}><Phone size={15} aria-hidden="true" /> <bdi dir="ltr">{contact.phoneDisplay}</bdi></a></li>
              <li><a href={`mailto:${contact.email}`}><Mail size={15} aria-hidden="true" /> {contact.email}</a></li>
              <li>
                <a href={whatsappUrl(t(contact.whatsappMessage))} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={15} /> {t(copy.whatsapp.label)}
                </a>
              </li>
              {social.length > 0 && (
                <li className="footer-social" aria-label={t(copy.footer.social)}>
                  {social.map(({ key, Icon, label }) => (
                    <a key={key} href={contact.socialLinks[key]} target="_blank" rel="noopener noreferrer" aria-label={label}>
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  ))}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {lang === 'ar' ? contact.companyNameArabic : contact.companyName}. {t(copy.footer.rights)}</span>
          <span aria-hidden="true">{lang === 'ar' ? contact.companyName : contact.companyNameArabic}</span>
        </div>
      </div>
    </footer>
  )
}
