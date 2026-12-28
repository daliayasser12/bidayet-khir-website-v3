import { useLang } from '../context/LanguageContext.jsx'

/**
 * Renders a photo from src/data/images.js with its real width/height
 * (so the page never jumps while loading), lazy loading and bilingual alt text.
 * Pass decorative to hide a duplicate image from screen readers.
 */
export default function Img({ image, eager = false, decorative = false, className = '', alt, sizes, style }) {
  const { t } = useLang()
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={decorative ? '' : (alt ?? t(image.alt))}
      aria-hidden={decorative ? true : undefined}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      sizes={sizes}
      className={className}
      style={style}
    />
  )
}
