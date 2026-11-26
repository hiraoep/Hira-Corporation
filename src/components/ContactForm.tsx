import { useState, type FormEvent } from 'react'
import { company } from '../data/content'

type Status = 'idle' | 'sending' | 'sent' | 'error'
type Variant = 'employer' | 'candidate'

type Props = {
  variant?: Variant
}

export function ContactForm({ variant = 'employer' }: Props) {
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
    const email = String(data.get('email') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const detail = String(data.get('detail') || '').trim()
    const trade = String(data.get('trade') || '').trim()

    if (!name || !phone || !detail) {
      setStatus('error')
      setError('Please fill in your name, phone, and message.')
      return
    }

    const subject = encodeURIComponent(
      isCandidate
        ? `CV / Job inquiry — ${name}${trade ? ` (${trade})` : ''}`
        : `Employer inquiry — ${name}`,
    )
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || '—'}`,
        isCandidate ? `Trade / Category: ${trade || '—'}` : null,
        '',
        detail,
      ]
        .filter(Boolean)
        .join('\n'),
    )

    try {
      window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
      await new Promise((r) => setTimeout(r, 400))
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
      setError(`Something went wrong. Call us at ${company.phoneDisplay}.`)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-stone">
            Name
          </span>
          <input
            name="name"
            required
            autoComplete="name"
            className="w-full rounded-sm border border-line bg-white px-3 py-3 outline-none focus:border-brand"
            placeholder={isCandidate ? 'Your full name' : 'Your name / company contact'}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-stone">
            Phone
          </span>
          <input
            name="phone"
            required
            autoComplete="tel"
            className="w-full rounded-sm border border-line bg-white px-3 py-3 outline-none focus:border-brand"
            placeholder="03XX XXXXXXX"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-stone">
            Email
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            className="w-full rounded-sm border border-line bg-white px-3 py-3 outline-none focus:border-brand"
            placeholder="you@email.com"
          />
        </label>
        {isCandidate ? (
          <label className="block">
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-stone">
              Trade / category
            </span>
            <input
              name="trade"
              className="w-full rounded-sm border border-line bg-white px-3 py-3 outline-none focus:border-brand"
              placeholder="e.g. Electrician, Driver, Welder"
            />
          </label>
        ) : (
          <label className="block">
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-stone">
              Company / country
            </span>
            <input
              name="trade"
              className="w-full rounded-sm border border-line bg-white px-3 py-3 outline-none focus:border-brand"
              placeholder="Employer name or destination"
            />
          </label>
        )}
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-stone">
          {isCandidate ? 'Experience & preferred country' : 'Workforce requirement'}
        </span>
        <textarea
          name="detail"
          required
          rows={6}
          className="w-full resize-y rounded-sm border border-line bg-white px-3 py-3 outline-none focus:border-brand"
          placeholder={
            isCandidate
              ? 'Years of experience, passport status, preferred country, and when you can travel.'
              : 'Roles needed, quantity, destination, and timeline.'
          }
        />
      </label>

      {status === 'error' && (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      {status === 'sent' && (
        <p className="text-sm text-brand" role="status">
          Your email draft should open. If not, write to {company.email} or call {company.phoneDisplay}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex rounded-sm bg-brand px-5 py-3 text-sm font-medium text-white transition hover:bg-brand-bright disabled:opacity-70"
      >
        {status === 'sending' ? 'Preparing…' : isCandidate ? 'Submit inquiry' : 'Send inquiry'}
      </button>
    </form>
  )
}
