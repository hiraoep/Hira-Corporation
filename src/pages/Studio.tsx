import { type FormEvent, type ReactNode, useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { countries } from '../data/content'
import type { Job } from '../lib/jobsStore'

type SessionState = {
  authenticated: boolean
  user: string | null
  authConfigured: boolean
  store: boolean
  db?: boolean
  cvStorage?: boolean
}

type CandidateRow = {
  id: string
  fullName: string
  phone: string
  city: string
  trade: string
  preferredCountry: string
  experience: string
  jobTitle: string
  fileName: string
  fileSize: number
  createdAt: string
}

type JobForm = {
  title: string
  country: string
  countryCode: string
  sector: string
  trade: string
  salary: string
  vacancies: string
  type: string
  description: string
  closingDate: string
  active: boolean
}

const emptyForm: JobForm = {
  title: '',
  country: 'Saudi Arabia',
  countryCode: 'sa',
  sector: '',
  trade: '',
  salary: '',
  vacancies: '1',
  type: 'Free recruitment',
  description: '',
  closingDate: '',
  active: true,
}

async function api<T>(path: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: T }> {
  const res = await fetch(path, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
  })
  const data = (await res.json().catch(() => ({}))) as T
  return { ok: res.ok, status: res.status, data }
}

export function Studio() {
  const [session, setSession] = useState<SessionState | null>(null)
  const [jobs, setJobs] = useState<Job[]>([])
  const [candidates, setCandidates] = useState<CandidateRow[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [form, setForm] = useState<JobForm>(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [tab, setTab] = useState<'jobs' | 'candidates'>('jobs')

  const refreshSession = useCallback(async () => {
    const { data } = await api<SessionState>('/api/admin/session')
    setSession(data)
    return data
  }, [])

  const refreshJobs = useCallback(async () => {
    const { ok, data } = await api<{ jobs?: Job[]; error?: string }>('/api/admin/jobs')
    if (ok && data.jobs) setJobs(data.jobs)
  }, [])

  const refreshCandidates = useCallback(async () => {
    const { ok, data } = await api<{ candidates?: CandidateRow[]; error?: string }>('/api/admin/candidates')
    if (ok && data.candidates) setCandidates(data.candidates)
  }, [])

  useEffect(() => {
    void (async () => {
      setLoading(true)
      const s = await refreshSession()
      if (s.authenticated) {
        await Promise.all([refreshJobs(), refreshCandidates()])
      }
      setLoading(false)
    })()
  }, [refreshCandidates, refreshJobs, refreshSession])

  async function onLogin(e: FormEvent) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const { ok, data } = await api<{ error?: string; user?: string }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    })
    setBusy(false)
    if (!ok) {
      setError(data.error || 'Login failed')
      return
    }
    setPassword('')
    setNotice('Signed in. Jobs and candidate CVs are available in Studio.')
    await refreshSession()
    await Promise.all([refreshJobs(), refreshCandidates()])
  }

  async function onLogout() {
    setBusy(true)
    await api('/api/admin/logout', { method: 'POST', body: '{}' })
    setBusy(false)
    setJobs([])
    setCandidates([])
    setEditingId(null)
    setForm(emptyForm)
    setNotice('')
    await refreshSession()
  }

  function startEdit(job: Job) {
    setEditingId(job.id)
    setForm({
      title: job.title,
      country: job.country,
      countryCode: job.countryCode,
      sector: job.sector,
      trade: job.trade || job.sector,
      salary: job.salary,
      vacancies: String(job.vacancies || 1),
      type: job.type,
      description: job.description,
      closingDate: job.closingDate || '',
      active: job.active,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setEditingId(null)
    setForm(emptyForm)
  }

  async function onSave(e: FormEvent) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const payload = {
      ...form,
      vacancies: Number(form.vacancies) || 1,
      closingDate: form.closingDate || undefined,
    }
    const path = editingId ? `/api/admin/jobs/${encodeURIComponent(editingId)}` : '/api/admin/jobs'
    const { ok, data } = await api<{ error?: string; job?: Job }>(path, {
      method: editingId ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    })
    setBusy(false)
    if (!ok) {
      setError(data.error || 'Could not save job')
      return
    }
    setNotice(editingId ? 'Job updated — live on the website now.' : 'Job published — live on the website now.')
    resetForm()
    await refreshJobs()
  }

  async function toggleActive(job: Job) {
    setBusy(true)
    await api(`/api/admin/jobs/${encodeURIComponent(job.id)}`, {
      method: 'PUT',
      body: JSON.stringify({
        title: job.title,
        country: job.country,
        countryCode: job.countryCode,
        sector: job.sector,
        trade: job.trade || job.sector,
        salary: job.salary,
        vacancies: job.vacancies || 1,
        type: job.type,
        description: job.description,
        closingDate: job.closingDate || undefined,
        active: !job.active,
      }),
    })
    setBusy(false)
    await refreshJobs()
  }

  async function removeJob(job: Job) {
    if (!confirm(`Delete “${job.title}”? This cannot be undone.`)) return
    setBusy(true)
    await api(`/api/admin/jobs/${encodeURIComponent(job.id)}`, { method: 'DELETE' })
    setBusy(false)
    if (editingId === job.id) resetForm()
    await refreshJobs()
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-[14px] text-gray-600">Loading Job Studio…</p>
      </div>
    )
  }

  if (!session?.authenticated) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,187,3,0.18),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(48,90,150,0.35),transparent_40%)]" />
        <div className="relative container-site flex min-h-screen flex-col justify-center py-16">
          <div className="mb-10">
            <Logo light />
          </div>
          <div className="max-w-md rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-7 backdrop-blur">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold">Job Studio</p>
            <h1 className="mt-3 font-heading text-[32px] font-bold">Secure staff login</h1>
            <p className="mt-2 text-[14px] text-white/65">
              Publish Gulf jobs that appear instantly on the public website.
            </p>

            {!session?.store && (
              <div className="mt-5 rounded-[var(--radius-md)] border border-gold/30 bg-gold/10 p-4 text-[13px] text-gold-light">
                STORE KV is not bound yet. Bind variable <strong>STORE</strong> to namespace{' '}
                <strong>hira-jobs-store</strong> in Cloudflare Pages settings, then redeploy.
              </div>
            )}
            {session?.store && !session?.authConfigured && (
              <div className="mt-5 rounded-[var(--radius-md)] border border-gold/30 bg-gold/10 p-4 text-[13px] text-gold-light">
                Initializing secure studio login… Refresh in a few seconds after the latest deploy.
              </div>
            )}

            <form onSubmit={onLogin} className="mt-6 space-y-4">
              <label className="block text-[13px]">
                Username
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                  className="mt-1.5 w-full rounded-full border border-white/15 bg-white/10 px-4 py-3 text-white outline-none focus:border-gold"
                />
              </label>
              <label className="block text-[13px]">
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="mt-1.5 w-full rounded-full border border-white/15 bg-white/10 px-4 py-3 text-white outline-none focus:border-gold"
                />
              </label>
              {error && <p className="text-[13px] text-red-300">{error}</p>}
              <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
            <Link to="/" className="mt-6 inline-flex text-[13px] text-white/60 hover:text-gold">
              ← Back to website
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
              Job Studio
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[13px]">
            <span className="text-gray-600">Signed in as {session.user}</span>
            <Link to="/jobs" className="font-medium text-blue hover:underline" target="_blank">
              View live jobs
            </Link>
            <button type="button" onClick={() => void onLogout()} className="btn-navy !min-w-0 !px-4 !py-2 text-[13px]">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="container-site py-10">
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('jobs')}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold ${
              tab === 'jobs' ? 'bg-navy text-white' : 'border border-gray-200 bg-white text-navy'
            }`}
          >
            Jobs ({jobs.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('candidates')
              void refreshCandidates()
            }}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold ${
              tab === 'candidates' ? 'bg-navy text-white' : 'border border-gray-200 bg-white text-navy'
            }`}
          >
            Candidates / CVs ({candidates.length})
          </button>
        </div>

        {tab === 'candidates' ? (
          <section className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
            <h2 className="font-heading text-[24px] font-bold text-navy">Candidate databank</h2>
            <p className="mt-2 text-[14px] text-gray-600">
              CVs submitted on the website (max 2 MB) with searchable profile details.
              {!session.db || !session.cvStorage ? (
                <span className="mt-2 block text-amber-700">
                  Bindings needed: D1 `DB` + KV `CV_FILES` (already in wrangler.toml — redeploy if empty).
                </span>
              ) : null}
            </p>
            <div className="mt-6 space-y-3">
              {candidates.length === 0 ? (
                <p className="text-[14px] text-gray-600">No CVs yet. Candidates submit at /submit-cv.</p>
              ) : (
                candidates.map((c) => (
                  <article key={c.id} className="rounded-[var(--radius-md)] border border-gray-100 p-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">
                          {c.trade} · {c.preferredCountry || '—'} · {c.city}
                        </p>
                        <h3 className="mt-1 font-heading text-[18px] font-semibold text-navy">{c.fullName}</h3>
                        <p className="mt-1 text-[13px] text-gray-600">
                          {c.phone}
                          {c.experience ? ` · ${c.experience}` : ''}
                          {c.jobTitle ? ` · Applied: ${c.jobTitle}` : ''}
                        </p>
                        <p className="mt-1 text-[12px] text-gray-400">
                          {c.fileName} · {(c.fileSize / 1024).toFixed(0)} KB ·{' '}
                          {new Date(c.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <a
                        href={`/api/admin/candidates/${encodeURIComponent(c.id)}/file`}
                        className="btn-navy !min-w-0 shrink-0 !px-4 !py-2 text-[13px]"
                      >
                        Download CV
                      </a>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        ) : (
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
          <h2 className="font-heading text-[24px] font-bold text-navy">
            {editingId ? 'Edit job' : 'Publish a new job'}
          </h2>
          <p className="mt-2 text-[14px] text-gray-600">
            Saved jobs go live on <strong>/jobs</strong> immediately for candidates.
          </p>
          {notice && (
            <p className="mt-4 rounded-full bg-green-50 px-4 py-2 text-[13px] font-medium text-green-700">{notice}</p>
          )}
          {error && <p className="mt-4 text-[13px] text-red-600">{error}</p>}

          <form onSubmit={onSave} className="mt-6 grid gap-4">
            <Field label="Job title">
              <input
                required
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="field"
                placeholder="e.g. Mechanical Technician"
              />
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Country">
                <select
                  value={form.countryCode}
                  onChange={(e) => {
                    const code = e.target.value
                    const match = countries.find((c) => c.code === code)
                    setForm((f) => ({
                      ...f,
                      countryCode: code,
                      country: match?.name || f.country,
                    }))
                  }}
                  className="field"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Sector">
                <input
                  required
                  value={form.sector}
                  onChange={(e) => setForm((f) => ({ ...f, sector: e.target.value }))}
                  className="field"
                  placeholder="Industrial / Domestic / Transport"
                />
              </Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Trade">
                <input
                  required
                  value={form.trade}
                  onChange={(e) => setForm((f) => ({ ...f, trade: e.target.value }))}
                  className="field"
                  placeholder="Welding / Electrical / HVAC"
                />
              </Field>
              <Field label="Vacancies">
                <input
                  required
                  type="number"
                  min={1}
                  value={form.vacancies}
                  onChange={(e) => setForm((f) => ({ ...f, vacancies: e.target.value }))}
                  className="field"
                  placeholder="10"
                />
              </Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Salary">
                <input
                  required
                  value={form.salary}
                  onChange={(e) => setForm((f) => ({ ...f, salary: e.target.value }))}
                  className="field"
                  placeholder="SAR 1,800+"
                />
              </Field>
              <Field label="Type">
                <input
                  required
                  value={form.type}
                  onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                  className="field"
                  placeholder="Free recruitment"
                />
              </Field>
            </div>
            <Field label="Closing date (optional)">
              <input
                type="date"
                value={form.closingDate}
                onChange={(e) => setForm((f) => ({ ...f, closingDate: e.target.value }))}
                className="field"
              />
            </Field>
            <Field label="Description">
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className="field !rounded-[12px]"
                placeholder="Short role summary for candidates"
              />
            </Field>
            <label className="flex items-center gap-2 text-[14px] text-navy">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
              />
              Active (visible on public website)
            </label>
            <div className="flex flex-wrap gap-3 pt-2">
              <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">
                {busy ? 'Saving…' : editingId ? 'Update job' : 'Publish job'}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="btn-navy">
                  Cancel edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-[24px] font-bold text-navy">All jobs</h2>
            <span className="text-[13px] text-gray-500">{jobs.length} total</span>
          </div>
          <div className="mt-5 space-y-3">
            {jobs.length === 0 ? (
              <p className="text-[14px] text-gray-600">No jobs yet. Publish your first opening.</p>
            ) : (
              jobs.map((job) => (
                <article key={job.id} className="rounded-[var(--radius-md)] border border-gray-100 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">
                        {job.country} · {job.trade || job.sector}
                      </p>
                      <h3 className="mt-1 font-heading text-[18px] font-semibold text-navy">{job.title}</h3>
                      <p className="mt-1 text-[13px] text-gray-600">
                        {job.salary}
                        {job.vacancies ? ` · ${job.vacancies} vacancies` : ''}
                        {job.closingDate ? ` · closes ${job.closingDate}` : ''}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        job.active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {job.active ? 'Live' : 'Hidden'}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className="studio-chip" onClick={() => startEdit(job)}>
                      Edit
                    </button>
                    <button type="button" className="studio-chip" onClick={() => void toggleActive(job)}>
                      {job.active ? 'Hide' : 'Publish'}
                    </button>
                    <button
                      type="button"
                      className="studio-chip !text-red-600"
                      onClick={() => void removeJob(job)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
        )}
      </main>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-[13px] font-medium text-navy">
      {label}
      <div className="mt-1.5">{children}</div>
    </label>
  )
}
