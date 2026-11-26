import { useState, type FormEvent } from 'react'
import { company } from '../data/content'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setStatus('sending')

    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const companyName = String(data.get('company') || '').trim()
    const message = String(data.get('message') || '').trim()

    if (!name || !email || !message) {
      setStatus('error')
      setError('Please fill in your name, email, and message.')
      return
    }

    // Static Cloudflare Pages friendly: open a drafted email with the inquiry.
    // Replace with Formspree / Workers later if you want inbox automation.
    const subject = encodeURIComponent(`Inquiry from ${name}${companyName ? ` — ${companyName}` : ''}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${companyName || '—'}\n\n${message}`,
    )

    try {
      window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
      await new Promise((r) => setTimeout(r, 400))
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
      setError('Something went wrong. Please email us directly.')
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-stone">
            Name
          </span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            className="w-full rounded-sm border border-line bg-white px-3 py-3 text-ink outline-none transition focus:border-forest"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-stone">
            Email
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full rounded-sm border border-line bg-white px-3 py-3 text-ink outline-none transition focus:border-forest"
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-stone">
          Company
        </span>
        <input
          name="company"
          type="text"
          autoComplete="organization"
          className="w-full rounded-sm border border-line bg-white px-3 py-3 text-ink outline-none transition focus:border-forest"
          placeholder="Company or project name"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-stone">
          How can we help?
        </span>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full resize-y rounded-sm border border-line bg-white px-3 py-3 text-ink outline-none transition focus:border-forest"
          placeholder="Tell us about the company, the challenge, and the outcome you want."
        />
      </label>

      {status === 'error' && (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      {status === 'sent' && (
        <p className="text-sm text-forest" role="status">
          Your email client should open with a draft. If it does not, write us at {company.email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center rounded-sm bg-ink px-5 py-3 text-sm font-medium text-mint transition hover:bg-ink-soft disabled:cursor-wait disabled:opacity-70"
      >
        {status === 'sending' ? 'Preparing…' : 'Send message'}
      </button>
    </form>
  )
}
