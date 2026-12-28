import { useRef, useState } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import PageHero from '../components/PageHero.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import contact, { isSet, whatsappUrl } from '../data/contact.js'
import copy from '../data/copy.js'

const initialValues = { name: '', company: '', email: '', phone: '', projectType: '', location: '', message: '', _gotcha: '' }
const F = copy.contact.form

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = F.errors.name
  if (!v.email.trim()) e.email = F.errors.emailRequired
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = F.errors.emailInvalid
  const digits = v.phone.replace(/\D/g, '')
  if (!v.phone.trim()) e.phone = F.errors.phoneRequired
  else if (!/^[+]?[\d\s()-]+$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15) e.phone = F.errors.phoneInvalid
  if (!v.projectType) e.projectType = F.errors.type
  if (!v.message.trim()) e.message = F.errors.message
  return e
}

const endpointReady = () => isSet(contact.FORM_ENDPOINT)

export default function Contact() {
  const { t } = useLang()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error | notConnected
  const formRef = useRef(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }))
  }

  const waText = () => {
    const L = F.waLines
    const type = F.types.find((x) => x.value === values.projectType)
    return [
      t(contact.whatsappMessage),
      '',
      `${t(L.name)}: ${values.name}`,
      values.company ? `${t(L.company)}: ${values.company}` : null,
      `${t(L.phone)}: ${values.phone}`,
      type ? `${t(L.type)}: ${t(type.label)}` : null,
      values.location ? `${t(L.location)}: ${values.location}` : null,
      '',
      values.message,
    ]
      .filter((line) => line !== null)
      .join('\n')
  }

  // ── SUBMISSION ───────────────────────────────────────────────
  // Posts straight to Formspree (no backend). The endpoint is configured in
  // src/data/contact.js → FORM_ENDPOINT. Until it is set, nothing is sent and the
  // visitor is offered a pre-filled WhatsApp message instead.
  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus('idle')
      const first = Object.keys(found)[0]
      formRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    if (values._gotcha) return // spam trap filled in by bots

    if (!endpointReady()) {
      setStatus('notConnected')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch(contact.FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, _subject: 'New inquiry from the Bdayet Khir website' }),
      })
      if (res.ok) {
        setStatus('success')
        setValues(initialValues)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const field = (name, label, props = {}, optional = false) => (
    <div className={`field ${props.full ? 'full' : ''}`}>
      <label htmlFor={name}>
        {t(label)} {optional ? <span className="opt">{t(F.optional)}</span> : <span aria-hidden="true">*</span>}
      </label>
      {props.as === 'textarea' ? (
        <textarea id={name} name={name} rows={5} value={values[name]} onChange={onChange} required={!optional}
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-err` : undefined} />
      ) : props.as === 'select' ? (
        <select id={name} name={name} value={values[name]} onChange={onChange} required={!optional}
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-err` : undefined}>
          <option value="">{t(F.typePlaceholder)}</option>
          {F.types.map((x) => <option key={x.value} value={x.value}>{t(x.label)}</option>)}
        </select>
      ) : (
        <input id={name} name={name} type={props.type || 'text'} value={values[name]} onChange={onChange}
          autoComplete={props.autoComplete} inputMode={props.inputMode} required={!optional}
          dir={props.ltr ? 'ltr' : undefined}
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-err` : undefined} />
      )}
      {errors[name] && <span id={`${name}-err`} className="field-error">{t(errors[name])}</span>}
    </div>
  )

  const hasAddress = isSet(contact.address)
  const hasHours = isSet(contact.workingHours)
  const hasMap = isSet(contact.googleMapsEmbedUrl)
  const hasDirections = isSet(contact.googleMapsDirectionsUrl)

  return (
    <>
      <Seo title={copy.seo.contact.title} description={copy.seo.contact.desc} />
      <PageHero eyebrow={t(copy.contact.eyebrow)} title={t(copy.contact.title)} subtitle={t(copy.contact.sub)} />

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <h2 className="detail-h">{t(copy.contact.infoTitle)}</h2>

            <a className="wa-card" href={whatsappUrl(t(contact.whatsappMessage))} target="_blank" rel="noopener noreferrer">
              <span className="wa-card-icon"><WhatsAppIcon size={28} /></span>
              <span><strong>{t(copy.contact.waCta)}</strong><small>{t(copy.contact.waNote)}</small></span>
            </a>

            <ul className="info-list">
              <li><Phone size={20} aria-hidden="true" /><div><h3>{t(copy.contact.phone)}</h3><a href={`tel:${contact.phone}`}><bdi dir="ltr">{contact.phoneDisplay}</bdi></a></div></li>
              <li><Mail size={20} aria-hidden="true" /><div><h3>{t(copy.contact.email)}</h3><a href={`mailto:${contact.email}`}>{contact.email}</a></div></li>
              {hasAddress && <li><MapPin size={20} aria-hidden="true" /><div><h3>{t(copy.contact.address)}</h3><span>{t(contact.address)}</span></div></li>}
              {hasHours && <li><Clock size={20} aria-hidden="true" /><div><h3>{t(copy.contact.hours)}</h3><span>{t(contact.workingHours)}</span></div></li>}
            </ul>
          </Reveal>

          <Reveal delay={100} className="contact-form-wrap">
            <h2 className="detail-h">{t(copy.contact.formTitle)}</h2>
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="form-grid">
              {field('name', F.name, { autoComplete: 'name' })}
              {field('company', F.company, { autoComplete: 'organization' }, true)}
              {field('email', F.email, { type: 'email', autoComplete: 'email', ltr: true })}
              {field('phone', F.phone, { type: 'tel', autoComplete: 'tel', inputMode: 'tel', ltr: true })}
              {field('projectType', F.type, { as: 'select' })}
              {field('location', F.location, {}, true)}
              {field('message', F.message, { as: 'textarea', full: true })}

              {/* honeypot: hidden from people, bots fill it in */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="_gotcha">Leave empty</label>
                <input id="_gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" value={values._gotcha} onChange={onChange} />
              </div>

              <div className="field full">
                <button type="submit" className="btn btn-solid" disabled={status === 'submitting'}>
                  {status === 'submitting' ? t(F.sending) : t(F.send)}
                </button>
              </div>

              <div className="field full" role="status" aria-live="polite">
                {Object.keys(errors).some((k) => errors[k]) && <p className="form-status error">{t(F.errors.summary)}</p>}
                {status === 'success' && <p className="form-status">{t(F.success)}</p>}
                {status === 'error' && <p className="form-status error">{t(F.error)}</p>}
                {status === 'notConnected' && (
                  <div className="form-status warn">
                    <p>{t(F.notConnected)}</p>
                    <a className="btn btn-wa" href={whatsappUrl(waText())} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon size={18} /> {t(F.sendViaWa)}
                    </a>
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </div>

        {hasMap && (
          <div className="container map-block">
            <h2 className="detail-h">{t(copy.contact.find)}</h2>
            <iframe className="map-frame" src={contact.googleMapsEmbedUrl} title={t(copy.contact.mapTitle)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            {hasDirections && (
              <a href={contact.googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn">{t(copy.contact.directions)}</a>
            )}
          </div>
        )}
      </section>
    </>
  )
}
