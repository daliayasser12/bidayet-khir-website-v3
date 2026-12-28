import { ArrowRight } from 'lucide-react'

/** Arrow that mirrors automatically in right-to-left (Arabic) layouts. */
export default function Arrow({ size = 15, className = '' }) {
  return <ArrowRight size={size} className={`arrow-flip ${className}`.trim()} aria-hidden="true" />
}
