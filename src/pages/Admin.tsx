import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { company } from '../data/content'
import {
  createJobId,
  deleteJob,
  exportJobsJson,
  isAdminAuthed,
  loadJobsAsync,
  setAdminAuthed,
  upsertJob,
  type Job,
} from '../lib/jobsStore'

const emptyForm = {
  title: '',
  country: 'Saudi Arabia',
  countryCode: 'sa',
  sector: '',
  salary: '',
  type: 'Free recruitment',
  description: '',
  active: true,
}

export function Admin() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [jobs, setJobs] = useState<Job[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    setAuthed(isAdminAuthed())
    void loadJobsAsync().then(setJobs)
  }, [])

  function login(event: FormEvent) {
    event.preventDefault()
    if (password === company.adminPassword) {
      setAdminAuthed(true)
      setAuthed(true)
      setError('')
      setPassword('')
    } else {
      setError('Incorrect password.')
    }
  }

  function logout() {
    setAdminAuthed(false)
    setAuthed(false)
  }

  function onSave(event: FormEvent) {
    event.preventDefault()
    if (!form.title.trim() || !form.sector.trim()) {
      setError('Title and sector are required.')
      return
    }
    const job: Job = {
      id: editingId || createJobId(form.title),
      title: form.title.trim(),
      country: form.country.trim(),
      countryCode: form.countryCode.trim().toLowerCase() || 'sa',
      sector: form.sector.trim(),
      salary: form.salary.trim() || 'Negotiable',
      type: form.type.trim() || 'Open',
      description: form.description.trim() || 'Contact Hira Corporation for details.',
      active: form.active,
      createdAt: new Date().toISOString(),
    }
    setJobs(upsertJob(job))
    setForm(emptyForm)
    setEditingId(null)
    setError('')
  }

  function onEdit(job: Job) {
    setEditingId(job.id)
    setForm({
      title: job.title,
      country: job.country,
      countryCode: job.countryCode,
      sector: job.sector,
      salary: job.salary,
      type: job.type,
      description: job.description,
      active: job.active,
    })
  }

  function onDelete(id: string) {
    if (!confirm('Delete this job?')) return
    setJobs(deleteJob(id))
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-5">
        <form onSubmit={login} className="w-full max-w-md rounded-[var(--radius-lg)] bg-white p-8 shadow-[var(--shadow-card)]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-blue">Admin portal</p>
          <h1 className="mt-3 font-heading text-[28px] font-bold text-navy">Post & manage jobs</h1>
          <p className="mt-2 text-[14px] text-gray-600">
            Sign in to publish Gulf openings. Apply buttons open the Google Form.
          </p>
          <label className="mt-6 block">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-gray-600">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-[var(--radius-sm)] border border-gray-200 px-4 py-3 outline-none focus:border-gold"
              placeholder="Admin password"
            />
          </label>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <button type="submit" className="btn-primary mt-5 w-full">
            Sign in
          </button>
          <Link to="/" className="mt-4 block text-center text-[13px] text-blue hover:underline">
            ← Back to website
          </Link>
        </form>
      </div>
    )
  }

  const field =
    'w-full rounded-[var(--radius-sm)] border border-gray-200 px-3 py-2.5 text-[14px] outline-none focus:border-gold'

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="container-site flex items-center justify-between py-4">
          <div>
            <p className="font-heading text-[20px] font-bold text-navy">Hira Admin</p>
            <p className="text-[12px] text-gray-600">Job portal manager</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/jobs" className="text-[13px] font-semibold text-blue hover:underline">
              View public jobs
            </Link>
            <button type="button" onClick={logout} className="btn-navy !min-w-0 !px-4 !py-2 text-[13px]">
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="container-site grid gap-8 py-8 lg:grid-cols-[1fr_1.1fr]">
        <form onSubmit={onSave} className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="font-heading text-[22px] font-semibold text-navy">
            {editingId ? 'Edit job' : 'Post new job'}
          </h2>
          <div className="mt-5 grid gap-3">
            <input className={field} placeholder="Job title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={field} placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
              <input className={field} placeholder="Flag code (sa, ae, qa)" value={form.countryCode} onChange={(e) => setForm({ ...form, countryCode: e.target.value })} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={field} placeholder="Sector" value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} />
              <input className={field} placeholder="Salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
            </div>
            <input className={field} placeholder="Type (Free recruitment, Company visa…)" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
            <textarea className={field} rows={4} placeholder="Short description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <label className="flex items-center gap-2 text-[14px] text-navy">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
              Active on public jobs page
            </label>
          </div>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary">
              {editingId ? 'Update job' : 'Publish job'}
            </button>
            <button type="button" className="btn-navy" onClick={() => exportJobsJson(jobs)}>
              Export jobs.json
            </button>
            {editingId && (
              <button
                type="button"
                className="rounded-full border border-gray-200 px-4 py-2 text-[13px] font-semibold"
                onClick={() => {
                  setEditingId(null)
                  setForm(emptyForm)
                }}
              >
                Cancel edit
              </button>
            )}
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-gray-400">
            Apply buttons always open: {company.applyFormUrl}. Jobs save in this browser. To show
            updates to everyone on Cloudflare, export jobs.json, replace <code>public/jobs.json</code>,
            and redeploy.
          </p>
        </form>

        <div className="space-y-3">
          <h2 className="font-heading text-[22px] font-semibold text-navy">Published jobs ({jobs.length})</h2>
          {jobs.map((job) => (
            <article key={job.id} className="rounded-[var(--radius-md)] bg-white p-4 shadow-[var(--shadow-card)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.12em] text-gray-400">
                    {job.sector} · {job.country} · {job.active ? 'Active' : 'Hidden'}
                  </p>
                  <h3 className="mt-1 font-heading text-[18px] font-semibold text-navy">{job.title}</h3>
                  <p className="mt-1 text-[13px] text-blue">{job.salary}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => onEdit(job)} className="rounded-full border border-gray-200 px-3 py-1 text-[12px] font-semibold">
                    Edit
                  </button>
                  <button type="button" onClick={() => onDelete(job.id)} className="rounded-full border border-red-200 px-3 py-1 text-[12px] font-semibold text-red-600">
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
