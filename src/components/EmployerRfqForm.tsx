import { useMemo, useState, type FormEvent } from 'react'
import { company, countries } from '../data/content'

type Status = 'idle' | 'ready' | 'error'

const timelines = ['Urgent (7–14 days)', '2–4 weeks', '1–2 months', 'Flexible / ongoing']

/** Structured manpower RFQ with WhatsApp + email handoff. */
export function EmployerRfqForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [draft, setDraft] = useState({
    companyName: '',
    contactName: '',
    phone: '',
    email: '',
    destination: 'Saudi Arabia',
    roles: '',
    quantity: '',
    timeline: timelines[0]!,
    notes: '',
  })

  const message = useMemo(() => {
    return [
      'Hira Corporation — Manpower RFQ',
      `Company: ${draft.companyName || '—'}`,
      `Contact: ${draft.contactName || '—'}`,
      `Phone: ${draft.phone || '—'}`,
      `Email: ${draft.email || '—'}`,
      `Destination: ${draft.destination || '—'}`,
      `Roles / trades: ${draft.roles || '—'}`,
      `Quantity: ${draft.quantity || '—'}`,
      `Timeline: ${draft.timeline || '—'}`,
      draft.notes ? `Notes: ${draft.notes}` : '',
      `Licence: OEP #${company.licenceShort} · Since ${company.foundedYear}`,
    ]
      .filter(Boolean)
      .join('\n')
  }, [draft])

  const whatsappHref = `${company.whatsappLink}?text=${encodeURIComponent(message)}`
  const mailtoHref = `mailto:${company.email}?subject=${encodeURIComponent(
    `Manpower RFQ — ${draft.companyName || draft.contactName || 'Employer'}`,
  )}&body=${encodeURIComponent(message)}`

  function validate(): boolean {
    if (!draft.contactName.trim() || !draft.phone.trim() || !draft.roles.trim() || !draft.quantity.trim()) {
      setStatus('error')
      setError('Please fill contact name, phone, roles, and quantity.')
      return false
    }
    setError('')
    setStatus('ready')
    return true
  }

  function onWhatsApp(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    window.open(whatsappHref, '_blank', 'noopener,noreferrer')
  }

  function onEmail(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    window.location.href = mailtoHref
  }

  const field =
    'w-full rounded-[var(--radius-sm)] border border-gray-200 bg-white px-4 py-3 text-[14px] outline-none transition focus:border-gold'

  return (
    <form className="space-y-4" noValidate onSubmit={onWhatsApp}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            Company name
          </span>
          <input
            className={field}
            value={draft.companyName}
            onChange={(e) => setDraft((d) => ({ ...d, companyName: e.target.value }))}
            placeholder="Employer / agency name"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            Contact name *
          </span>
          <input
            required
            className={field}
            value={draft.contactName}
            onChange={(e) => setDraft((d) => ({ ...d, contactName: e.target.value }))}
            placeholder="Your full name"
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            Phone / WhatsApp *
          </span>
          <input
            required
            className={field}
            value={draft.phone}
            onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
            placeholder="+966 / +971 / 03XX…"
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
            placeholder="you@company.com"
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            Destination country *
          </span>
          <select
            className={field}
            value={draft.destination}
            onChange={(e) => setDraft((d) => ({ ...d, destination: e.target.value }))}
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
            Quantity (workers) *
          </span>
          <input
            required
            className={field}
            value={draft.quantity}
            onChange={(e) => setDraft((d) => ({ ...d, quantity: e.target.value }))}
            placeholder="e.g. 25"
            inputMode="numeric"
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
          Roles / trades needed *
        </span>
        <input
          required
          className={field}
          value={draft.roles}
          onChange={(e) => setDraft((d) => ({ ...d, roles: e.target.value }))}
          placeholder="e.g. Welders ×10, Electricians ×8, HVAC ×5"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
          Timeline
        </span>
        <select
          className={field}
          value={draft.timeline}
          onChange={(e) => setDraft((d) => ({ ...d, timeline: e.target.value }))}
        >
          {timelines.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
          Notes (salary, visa type, trade test, etc.)
        </span>
        <textarea
          rows={4}
          className={field}
          value={draft.notes}
          onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
          placeholder="Optional project details"
        />
      </label>

      {status === 'error' && <p className="text-sm text-red-600">{error}</p>}
      {status === 'ready' && (
        <p className="text-sm text-success">Draft ready — WhatsApp or email should open with your RFQ.</p>
      )}

      <div className="flex flex-wrap gap-3 pt-1">
        <button type="submit" className="btn-primary inline-flex items-center gap-2 bg-[#25D366] hover:brightness-95">
          Send on WhatsApp
        </button>
        <button type="button" onClick={onEmail} className="btn-navy">
          Open email draft
        </button>
        <a href={`tel:${company.phoneTel}`} className="inline-flex items-center text-[14px] font-semibold text-blue hover:underline">
          Call office {company.phoneDisplay}
        </a>
      </div>
    </form>
  )
}
