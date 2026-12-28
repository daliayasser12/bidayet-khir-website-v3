import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import contact, { whatsappUrl } from '../data/contact.js'
import copy from '../data/copy.js'

const links = [
  { to: '/', key: 'home' },
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/projects', key: 'projects' },
  { to: '/sustainability', key: 'sustainability' },
  { to: '/contact', key: 'contact' },
]

export default function Navbar() {
  const { t, toggle, lang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const closeRef = useRef(null)
  const burgerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        burgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const langButton = (
    <button type="button" className="lang-toggle" onClick={toggle} lang={lang === 'en' ? 'ar' : 'en'} aria-label={`${t(copy.nav.switchLang)} — ${t(copy.nav.switchLangLabel)}`}>
      {t(copy.nav.switchLang)}
    </button>
  )

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="navbar-logo" aria-label={t(copy.nav.home_aria)}>
            <Logo />
          </Link>

          <nav className="navbar-links" aria-label={t(copy.nav.primary)}>
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}>
                {t(copy.nav[l.key])}
              </NavLink>
            ))}
          </nav>

          <div className="navbar-actions">
            {langButton}
            <Link to="/contact" className="btn btn-solid navbar-cta">
              {t(copy.nav.quote)}
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="navbar-burger"
              onClick={() => setOpen(true)}
              aria-label={t(copy.nav.openMenu)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={26} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={t(copy.nav.menu)}
      >
        <button ref={closeRef} type="button" className="mobile-menu-close" onClick={() => setOpen(false)} aria-label={t(copy.nav.closeMenu)}>
          <X size={28} aria-hidden="true" />
        </button>
        <nav aria-label={t(copy.nav.menu)} className="mobile-menu-links">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}>
              {t(copy.nav[l.key])}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu-actions">
          <Link to="/contact" className="btn btn-light">
            {t(copy.nav.quote)}
          </Link>
          <a href={whatsappUrl(t(contact.whatsappMessage))} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
            <WhatsAppIcon size={18} /> {t(copy.whatsapp.label)}
          </a>
          {langButton}
        </div>
      </div>
    </>
  )
}
