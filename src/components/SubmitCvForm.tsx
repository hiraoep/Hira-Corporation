import { useMemo, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { company, countries, jobFields } from '../data/content'

const experienceOptions = ['Fresher / 0–1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years']
const passportOptions = ['Valid passport ready', 'Passport in process', 'No passport yet']
const tradeTestOptions = ['Trade tested', 'Willing to take trade test', 'Not applicable']

const CV_MAX_BYTES = 2 * 1024 * 1024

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

/** On-site CV intake → Cloudflare D1 + file storage (max 2 MB). */
export function SubmitCvForm() {
  const [params] = useSearchParams()
  const jobTitle = params.get('job') || ''

  const [draft, setDraft] = useState<Draft>(() => ({
    ...empty,
    preferredCountry: params.get('country') || empty.preferredCountry,
    trade: params.get('trade') || empty.trade,
  }))
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [refId, setRefId] = useState('')

  const fileHint = useMemo(() => {
    if (!cvFile) return 'Required · PDF / Word / JPG / PNG · max 2 MB'
    const mb = (cvFile.size / (1024 * 1024)).toFixed(2)
    return `${cvFile.name} · ${mb} MB`
  }, [cvFile])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')

    if (!draft.fullName.trim() || !draft.phone.trim() || !draft.trade.trim() || !draft.city.trim()) {
      setError('Please fill name, phone, city, and trade.')
      return
    }
    if (!draft.consent) {
      setError('Please confirm consent to be contacted by Hira Corporation.')
      return
    }
    if (!cvFile) {
      setError('Please attach your CV (max 2 MB).')
      return
    }
    if (cvFile.size > CV_MAX_BYTES) {
      setError('CV must be 2 MB or smaller. Compress the file and try again.')
      return
    }

    setStatus('sending')
    const body = new FormData()
    body.set('fullName', draft.fullName.trim())
    body.set('fatherName', draft.fatherName.trim())
    body.set('phone', draft.phone.trim())
    body.set('whatsapp', draft.whatsapp.trim())
    body.set('email', draft.email.trim())
    body.set('city', draft.city.trim())
    body.set('trade', draft.trade.trim())
    body.set('experience', draft.experience)
    body.set('preferredCountry', draft.preferredCountry)
    body.set('passportStatus', draft.passport)
    body.set('tradeTest', draft.tradeTest)
    body.set('education', draft.education.trim())
    body.set('notes', draft.notes.trim())
    body.set('source', jobTitle ? 'job-apply' : 'submit-cv')
    body.set('jobTitle', jobTitle)
    body.set('cv', cvFile)

    try {
      const res = await fetch('/api/candidates', { method: 'POST', body, credentials: 'same-origin' })
      const data = (await res.json().catch(() => ({}))) as { error?: string; id?: string; message?: string }
      if (!res.ok) {
        setStatus('idle')
        setError(data.error || 'Could not submit. Please try again or WhatsApp the office.')
        return
      }
      setRefId(data.id || '')
      setStatus('sent')
      setDraft(empty)
      setCvFile(null)
    } catch {
      setStatus('idle')
      setError(`Network error. WhatsApp ${company.whatsappDisplay} or try again.`)
    }
  }

  const field =
    'w-full rounded-[var(--radius-sm)] border border-gray-200 bg-white px-4 py-3 text-[14px] outline-none transition focus:border-gold'

  if (status === 'sent') {
    return (
      <div className="rounded-[16px] border border-green-100 bg-green-50 p-6">
        <p className="font-heading text-[22px] font-bold text-navy">CV submitted successfully</p>
        <p className="mt-2 text-[14px] text-gray-600">
          Your profile is saved in Hira Corporation’s candidate desk. Recruiters review within 3
          business days.
        </p>
        {refId && (
          <p className="mt-3 text-[13px] font-medium text-navy">
            Reference: <span className="font-mono">{refId.slice(0, 8)}</span>
          </p>
        )}
        <button
          type="button"
          className="btn-primary mt-6"
          onClick={() => {
            setStatus('idle')
            setRefId('')
          }}
        >
          Submit another CV
        </button>
      </div>
    )
  }

  return (
    <form className="space-y-5" noValidate onSubmit={onSubmit}>
      {jobTitle && (
        <div className="rounded-[12px] border border-gold/30 bg-gold-light/40 px-4 py-3 text-[13px] text-navy">
          Applying for: <strong>{jobTitle}</strong>
        </div>
      )}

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
            />
          </label>
        </div>
      </div>

      <div>
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue">3 · Upload CV</p>
        <div className="mt-3 space-y-4">
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              CV file * (max 2 MB)
            </span>
            <input
              type="file"
              required
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,application/pdf"
              className={`${field} file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-3 file:py-1.5 file:text-[12px] file:font-semibold file:text-white`}
              onChange={(e) => {
                const file = e.target.files?.[0] || null
                if (file && file.size > CV_MAX_BYTES) {
                  setError('CV must be 2 MB or smaller.')
                  e.target.value = ''
                  setCvFile(null)
                  return
                }
                setError('')
                setCvFile(file)
              }}
            />
            <p className="mt-2 text-[12px] text-gray-500">{fileHint}</p>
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
              placeholder="Gulf experience, when you can travel…"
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
          {company.foundedYear}) storing my CV and contacting me about overseas jobs. Official
          channels only — no sub-agents.
        </span>
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button type="submit" className="btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Uploading…' : 'Submit CV on this website'}
      </button>
    </form>
  )
}
