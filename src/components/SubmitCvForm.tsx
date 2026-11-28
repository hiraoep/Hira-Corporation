import { useMemo, useState, type FormEvent } from 'react'
import { company, countries, jobFields } from '../data/content'

const experienceOptions = ['Fresher / 0–1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years']
const passportOptions = ['Valid passport ready', 'Passport in process', 'No passport yet']
const tradeTestOptions = ['Trade tested', 'Willing to take trade test', 'Not applicable']

type Draft = {
  fullName: string
  fatherName: string
  phone: string
  whatsapp: string
  email: string
  city: string
  trade: string
  experience: string
  preferredCountry: string
  passport: string
  tradeTest: string
  education: string
  notes: string
  consent: boolean
}

const empty: Draft = {
  fullName: '',
  fatherName: '',
  phone: '',
  whatsapp: '',
  email: '',
  city: '',
  trade: jobFields[0]!,
  experience: experienceOptions[1]!,
  preferredCountry: 'Saudi Arabia',
  passport: passportOptions[0]!,
  tradeTest: tradeTestOptions[1]!,
  education: '',
  notes: '',
  consent: false,
}

/** Richer candidate CV intake than a basic upload page — WhatsApp + Google Form paths. */
export function SubmitCvForm() {
  const [draft, setDraft] = useState<Draft>(empty)
  const [cvName, setCvName] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const message = useMemo(() => {
    return [
      'Hira Corporation — Submit CV / Candidate profile',
      `Name: ${draft.fullName || '—'}`,
      `Father: ${draft.fatherName || '—'}`,
      `Phone: ${draft.phone || '—'}`,
      `WhatsApp: ${draft.whatsapp || draft.phone || '—'}`,
      `Email: ${draft.email || '—'}`,
      `City: ${draft.city || '—'}`,
      `Trade: ${draft.trade || '—'}`,
      `Experience: ${draft.experience || '—'}`,
      `Preferred country: ${draft.preferredCountry || '—'}`,
      `Passport: ${draft.passport || '—'}`,
      `Trade test: ${draft.tradeTest || '—'}`,
      `Education: ${draft.education || '—'}`,
      draft.notes ? `Notes: ${draft.notes}` : '',
      cvName ? `CV file on phone: ${cvName} (please attach in WhatsApp)` : 'CV: will upload via Google Form / attach on WhatsApp',
      `Source: hiraoep.com/submit-cv · OEP #${company.licenceShort}`,
    ]
      .filter(Boolean)
      .join('\n')
  }, [cvName, draft])

  const whatsappHref = `${company.whatsappLink}?text=${encodeURIComponent(message)}`

  function validate(): boolean {
    if (!draft.fullName.trim() || !draft.phone.trim() || !draft.trade.trim() || !draft.city.trim()) {
      setError('Please fill name, phone, city, and trade.')
      return false
    }
    if (!draft.consent) {
      setError('Please confirm consent to be contacted by Hira Corporation.')
      return false
    }
    setError('')
    return true
  }

  function onWhatsApp(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSent(true)
    window.open(whatsappHref, '_blank', 'noopener,noreferrer')
  }

  function onGoogleForm(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSent(true)
    window.open(company.applyFormUrl, '_blank', 'noopener,noreferrer')
  }

  const field =
    'w-full rounded-[var(--radius-sm)] border border-gray-200 bg-white px-4 py-3 text-[14px] outline-none transition focus:border-gold'

  return (
    <form className="space-y-5" noValidate onSubmit={onWhatsApp}>
      <div>
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue">1 · Personal details</p>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Full name *
            </span>
            <input
              className={field}
              value={draft.fullName}
              onChange={(e) => setDraft((d) => ({ ...d, fullName: e.target.value }))}
              placeholder="As on CNIC / passport"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Father’s name
            </span>
            <input
              className={field}
              value={draft.fatherName}
              onChange={(e) => setDraft((d) => ({ ...d, fatherName: e.target.value }))}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Mobile *
            </span>
            <input
              className={field}
              value={draft.phone}
              onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
              placeholder="03XX XXXXXXX"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              WhatsApp (if different)
            </span>
            <input
              className={field}
              value={draft.whatsapp}
              onChange={(e) => setDraft((d) => ({ ...d, whatsapp: e.target.value }))}
              placeholder="Same as mobile if blank"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Email
            </span>
            <input
              type="email"
              className={field}
              value={draft.email}
              onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Current city *
            </span>
            <input
              className={field}
              value={draft.city}
              onChange={(e) => setDraft((d) => ({ ...d, city: e.target.value }))}
              placeholder="Rawalpindi, Lahore, Karachi…"
            />
          </label>
        </div>
      </div>

      <div>
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue">2 · Trade & Gulf readiness</p>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <label className="block md:col-span-2">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Primary trade *
            </span>
            <select
              className={field}
              value={draft.trade}
              onChange={(e) => setDraft((d) => ({ ...d, trade: e.target.value }))}
            >
              {jobFields.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Experience
            </span>
            <select
              className={field}
              value={draft.experience}
              onChange={(e) => setDraft((d) => ({ ...d, experience: e.target.value }))}
            >
              {experienceOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Preferred country
            </span>
            <select
              className={field}
              value={draft.preferredCountry}
              onChange={(e) => setDraft((d) => ({ ...d, preferredCountry: e.target.value }))}
            >
              {countries.map((c) => (
                <option key={c.code} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Passport status
            </span>
            <select
              className={field}
              value={draft.passport}
              onChange={(e) => setDraft((d) => ({ ...d, passport: e.target.value }))}
            >
              {passportOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Trade test
            </span>
            <select
              className={field}
              value={draft.tradeTest}
              onChange={(e) => setDraft((d) => ({ ...d, tradeTest: e.target.value }))}
            >
              {tradeTestOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>
          <label className="block md:col-span-2">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Education / certificates
            </span>
            <input
              className={field}
              value={draft.education}
              onChange={(e) => setDraft((d) => ({ ...d, education: e.target.value }))}
              placeholder="Matric, diploma, trade certificate…"
            />
          </label>
        </div>
      </div>

      <div>
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue">3 · CV & notes</p>
        <div className="mt-3 space-y-4">
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Select CV file (PDF / Word / image)
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,application/pdf"
              className={`${field} file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-3 file:py-1.5 file:text-[12px] file:font-semibold file:text-white`}
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) {
                  setCvName('')
                  return
                }
                if (file.size > 20 * 1024 * 1024) {
                  setError('CV must be under 20 MB.')
                  e.target.value = ''
                  setCvName('')
                  return
                }
                setError('')
                setCvName(file.name)
              }}
            />
            <p className="mt-2 text-[12px] text-gray-500">
              {cvName
                ? `Selected: ${cvName}. Attach this file in WhatsApp after the message opens, or upload it in the Google Form.`
                : 'Max 20 MB. WhatsApp path: attach the file after chat opens. Google Form path: upload inside the form.'}
            </p>
          </label>
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Extra notes
            </span>
            <textarea
              rows={3}
              className={field}
              value={draft.notes}
              onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
              placeholder="Gulf experience, visa history, when you can travel…"
            />
          </label>
        </div>
      </div>

      <label className="flex items-start gap-3 rounded-[12px] border border-gray-100 bg-gray-50 p-4 text-[13px] leading-relaxed text-gray-600">
        <input
          type="checkbox"
          className="mt-1"
          checked={draft.consent}
          onChange={(e) => setDraft((d) => ({ ...d, consent: e.target.checked }))}
        />
        <span>
          I consent to Hira Corporation (Govt. Licensed OEP #{company.licenceShort}, since{' '}
          {company.foundedYear}) contacting me about overseas recruitment opportunities. I understand
          there are no sub-agents — only official Hira channels.
        </span>
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {sent && !error && (
        <p className="text-sm text-success">
          Profile ready. Finish by sending on WhatsApp (attach CV) or completing the Google Form upload.
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn-primary inline-flex bg-[#25D366] hover:brightness-95">
          Send profile on WhatsApp
        </button>
        <button type="button" onClick={onGoogleForm} className="btn-navy">
          Continue on Google Form (upload CV)
        </button>
      </div>
    </form>
  )
}
