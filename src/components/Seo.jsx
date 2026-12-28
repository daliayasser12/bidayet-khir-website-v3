import { useEffect } from 'react'
import { useLang } from '../context/LanguageContext.jsx'
import contact from '../data/contact.js'

/** Sets the page <title> and meta description in the active language. */
export default function Seo({ title, description }) {
  const { t, lang } = useLang()
  const pageTitle = t(title)
  const pageDesc = t(description)

  useEffect(() => {
    const brand = lang === 'ar' ? contact.companyNameArabic : contact.companyName
    document.title = pageTitle ? `${pageTitle} | ${brand}` : brand

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector)
      if (el && value) el.setAttribute(attr, value)
    }
    setMeta('meta[name="description"]', 'content', pageDesc)
    setMeta('meta[property="og:title"]', 'content', `${pageTitle} | ${brand}`)
    setMeta('meta[property="og:description"]', 'content', pageDesc)
  }, [pageTitle, pageDesc, lang])

  return null
}
