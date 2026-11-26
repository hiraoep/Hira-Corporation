import { useState, type FormEvent } from 'react'
import { company } from '../data/content'

type Status = 'idle' | 'sending' | 'sent' | 'error'
type Variant = 'employer' | 'candidate'

export function ContactForm({ variant = 'employer' }: { variant?: Variant }) {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const isCandidate = variant === 'candidate'

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setStatus('sending')
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const email = String(data.get('email') || '').trim()
    const detail = String(data.get('detail') || '').trim()
    const extra = String(data.get('extra') || '').trim()

    if (!name || !phone || !detail) {
      setStatus('error')
      setError('Please fill in name, phone, and message.')
      return
    }

    const subject = encodeURIComponent(
      isCandidate ? `Candidate inquiry — ${name}` : `Hiring inquiry — ${name}`,
    )
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email || '—'}\n${
        isCandidate ? 'Trade' : 'Company/Country'
      }: ${extra || '—'}\n\n${detail}`,
    )

    try {
      window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
      await new Promise((r) => setTimeout(r, 350))
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
      setError(`Please call ${company.phoneDisplay}`)
    }
  }

  const field =
    'w-full rounded-[var(--radius-sm)] border border-gray-200 bg-white px-4 py-3 text-[14px] outline-none transition focus:border-gold'

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            Name
          </span>
          <input name="name" required className={field} placeholder="Full name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            Phone
          </span>
          <input name="phone" required className={field} placeholder="03XX XXXXXXX" />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            Email
          </span>
          <input name="email" type="email" className={field} placeholder="you@email.com" />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            {isCandidate ? 'Trade / category' : 'Company / country'}
          </span>
          <input
            name="extra"
            className={field}
            placeholder={isCandidate ? 'Electrician, Driver…' : 'Company or destination'}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
          {isCandidate ? 'Experience & preferred country' : 'Workforce requirement'}
        </span>
        <textarea name="detail" required rows={5} className={field} />
      </label>
      {status === 'error' && <p className="text-sm text-red-600">{error}</p>}
      {status === 'sent' && (
        <p className="text-sm text-success">Email draft opened. Or call {company.phoneDisplay}.</p>
      )}
      <button type="submit" className="btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Preparing…' : 'Send message'}
      </button>
    </form>
  )
}
