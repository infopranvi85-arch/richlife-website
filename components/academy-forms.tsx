'use client'

import { FormEvent, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'

type FormMode = 'enquiry' | 'admission'

function buildMessage(mode: FormMode, data: Record<string, string>) {
  const title = mode === 'enquiry' ? 'Website Enquiry' : 'Admission Request'
  return [
    `${title} — RichLife Academy`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : '',
    data.city ? `City: ${data.city}` : '',
    data.program ? `Program: ${data.program}` : '',
    data.age ? `Age: ${data.age}` : '',
    data.education ? `Education: ${data.education}` : '',
    data.guardian ? `Guardian: ${data.guardian}` : '',
    data.preferred ? `Preferred language: ${data.preferred}` : '',
    data.message ? `Message: ${data.message}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export function AcademyForms() {
  const { t, whatsappUrl, locale } = useLanguage()
  const [mode, setMode] = useState<FormMode>('enquiry')
  const [sent, setSent] = useState(false)

  const programs = [
    t.programOther,
    t.programConfidence,
    t.programPersonality,
    t.programStrengths,
    t.programGrowth,
    t.programPersonal,
    t.programJoyful,
  ]

  const languages = [
    { value: 'English', label: 'English' },
    { value: 'Hindi', label: 'हिंदी' },
    { value: 'Marathi', label: 'मराठी' },
  ]

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    const message = buildMessage(mode, values)
    setSent(true)
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
    window.setTimeout(() => setSent(false), 2500)
    form.reset()
  }

  return (
    <section className="inner-section forms-section" id="forms">
      <div className="forms-intro">
        <span className="eyebrow font-mono">{t.formsEyebrow}</span>
        <h2 className="font-serif">{t.formsTitle}</h2>
        <p>{t.formsBody}</p>
      </div>

      <div className="forms-panel">
        <div className="form-tabs" role="tablist" aria-label={t.formsTitle}>
          <button type="button" role="tab" aria-selected={mode === 'enquiry'} className={mode === 'enquiry' ? 'is-active' : ''} onClick={() => setMode('enquiry')}>
            {t.enquiryTab}
          </button>
          <button type="button" role="tab" aria-selected={mode === 'admission'} className={mode === 'admission' ? 'is-active' : ''} onClick={() => setMode('admission')}>
            {t.admissionTab}
          </button>
        </div>

        <form className="academy-form" onSubmit={handleSubmit} key={`${mode}-${locale}`}>
          <label>
            <span>{t.fieldName}</span>
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label>
            <span>{t.fieldPhone}</span>
            <input name="phone" type="tel" required autoComplete="tel" />
          </label>
          <label>
            <span>{t.fieldEmail}</span>
            <input name="email" type="email" autoComplete="email" />
          </label>
          <label>
            <span>{t.fieldCity}</span>
            <input name="city" type="text" autoComplete="address-level2" />
          </label>
          <label>
            <span>{t.fieldProgram}</span>
            <select name="program" required defaultValue="">
              <option value="" disabled>{t.selectProgram}</option>
              {programs.map((program) => (
                <option key={program} value={program}>{program}</option>
              ))}
            </select>
          </label>
          <label>
            <span>{t.fieldPreferred}</span>
            <select name="preferred" defaultValue={locale === 'hi' ? 'Hindi' : locale === 'mr' ? 'Marathi' : 'English'}>
              {languages.map((lang) => (
                <option key={lang.value} value={lang.value}>{lang.label}</option>
              ))}
            </select>
          </label>

          {mode === 'admission' && (
            <>
              <label>
                <span>{t.fieldAge}</span>
                <input name="age" type="number" min={5} max={100} />
              </label>
              <label>
                <span>{t.fieldEducation}</span>
                <input name="education" type="text" />
              </label>
              <label className="full-width">
                <span>{t.fieldGuardian}</span>
                <input name="guardian" type="text" />
              </label>
            </>
          )}

          <label className="full-width">
            <span>{t.fieldMessage}</span>
            <textarea name="message" rows={4} />
          </label>

          <div className="form-actions full-width">
            <button className="button button-primary" type="submit">
              {mode === 'enquiry' ? t.submitEnquiry : t.submitAdmission}
              <ArrowUpRight size={16} />
            </button>
            <p className="form-hint">{t.submitWhatsApp}</p>
            {sent && <p className="form-success" role="status">{t.formSuccess}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}

export function DownloadsSection() {
  const { t } = useLanguage()

  const items = [
    {
      title: t.downloadEnquiry,
      description: t.downloadEnquiryDesc,
      href: '/downloads/enquiry-form.html',
      file: 'richlife-enquiry-form.html',
    },
    {
      title: t.downloadAdmission,
      description: t.downloadAdmissionDesc,
      href: '/downloads/admission-form.html',
      file: 'richlife-admission-form.html',
    },
    {
      title: t.downloadBrochure,
      description: t.downloadBrochureDesc,
      href: '/downloads/brochure.html',
      file: 'richlife-academy-brochure.html',
    },
  ]

  return (
    <section className="inner-section downloads-section" id="downloads">
      <div className="forms-intro">
        <span className="eyebrow font-mono">{t.downloadsEyebrow}</span>
        <h2 className="font-serif">{t.downloadsTitle}</h2>
        <p>{t.downloadsBody}</p>
      </div>
      <div className="downloads-grid">
        {items.map((item) => (
          <article className="download-card" key={item.href}>
            <h3 className="font-serif">{item.title}</h3>
            <p>{item.description}</p>
            <a className="button button-outline" href={item.href} download={item.file}>
              {t.downloadCta} <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
