// ─────────────────────────────────────────────────────────────
// CENTRAL CONTACT CONFIGURATION
// Change every contact-related value for the whole site from here.
// Any value left as '[...]' is treated as "not set yet" and is
// simply hidden on the website (visitors never see a placeholder).
// ─────────────────────────────────────────────────────────────

const contact = {
  companyName: 'Bdayet Khir',
  companyNameArabic: 'بداية الخير',

  phone: '01091919849',
  phoneDisplay: '+20 109 191 9849',

  email: 'bdayetkhir@gmail.com',

  // WhatsApp wants the number in international format, digits only:
  // Egyptian mobile 01091919849  ->  20 + 1091919849
  whatsapp: '201091919849',
  whatsappMessage: {
    en: 'Hello Bdayet Khir, I am interested in your landscaping services and would like to discuss a project.',
    ar: 'مرحبًا بداية الخير، أرغب في الاستفسار عن خدمات اللاندسكيب ومناقشة مشروع.',
  },

  // [DATA REQUIRED] Fill these in when available — until then they stay hidden.
  address: { en: 'Al Qanatir Al Khayriyah - Qalyubia', ar: 'عزبة طه سليمان-القناطر الخيرية-القليوبية' },
  workingHours: { en: '8 AM -6 PM', ar: '8 AM -6 PM' },
  googleMapsEmbedUrl: '[GOOGLE_MAPS_EMBED_URL]', // the src="" of Google Maps → Share → Embed a map
  googleMapsDirectionsUrl: '[GOOGLE_MAPS_DIRECTIONS_URL]', // Google Maps → Share → copy link

  socialLinks: {
    facebook: 'https://www.facebook.com/profile.php?id=61579364038658',
    instagram: '[INSTAGRAM_URL]',
    linkedin: '[LINKEDIN_URL]',
  },

  yearsOfExperience: 6,

  // ── CONTACT FORM (Formspree) ─────────────────────────────────
  // 1. Create a free account at https://formspree.io
  // 2. Create a form and set the destination email to bdayetkhir@gmail.com
  // 3. Paste the endpoint (looks like https://formspree.io/f/xxxxxxx) below.
  FORM_ENDPOINT: 'https://formspree.io/f/xoewyoby',
}

/** True when a config value has been filled in (not a '[PLACEHOLDER]'). */
export const isSet = (value) => {
  const v = typeof value === 'string' ? value : value?.en
  return Boolean(v) && !v.trim().startsWith('[')
}

/** Builds a wa.me link with a pre-filled message. */
export const whatsappUrl = (message) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`

export default contact
