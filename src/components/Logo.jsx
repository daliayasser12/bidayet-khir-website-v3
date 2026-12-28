import { useLang } from '../context/LanguageContext.jsx'
import contact from '../data/contact.js'

/** The brand mark (landscape arcs + rising leaves) taken from the supplied logo. */
export function LogoMark({ size = 44, className = '' }) {
  return (
    <svg
      className={`logo-mark ${className}`.trim()}
      width={size}
      height={size * 0.93}
      viewBox="0 -28 140 130"
      aria-hidden="true"
      focusable="false"
    >
      <path className="lm-arc-1" d="M 5 65 Q 70 105 135 65" fill="none" strokeWidth="6" strokeLinecap="round" />
      <path className="lm-arc-2" d="M 25 78 Q 70 100 115 78" fill="none" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
      <path className="lm-leaf-1" d="M 64 65 C 64 15 92 -8 110 -22 C 94 8 96 38 64 65 Z" />
      <path className="lm-leaf-2" d="M 76 65 C 76 22 52 4 36 -8 C 50 18 52 40 76 65 Z" />
    </svg>
  )
}

/** Mark + wordmark lockup used in the header and footer. */
export default function Logo({ className = '' }) {
  const { lang } = useLang()
  return (
    <span className={`logo ${className}`.trim()}>
      <LogoMark />
      <span className="logo-text">
        <span className="logo-name">{lang === 'ar' ? contact.companyNameArabic : contact.companyName.toUpperCase()}</span>{' '}
        <span className="logo-sub">{lang === 'ar' ? 'لاند سكيب' : 'LANDSCAPE'}</span>
      </span>
    </span>
  )
}
