import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { company } from '../data/content'
import { loadJobsAsync, type Job } from '../lib/jobsStore'

export function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('all')

  useEffect(() => {
    let alive = true
    void (async () => {
      setLoading(true)
      setError('')
      try {
        const all = await loadJobsAsync()
        if (alive) setJobs(all.filter((j) => j.active))
      } catch {
        if (alive) setError('Could not load jobs. Please refresh and try again.')
      } finally {
        if (alive) setLoading(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  const countries = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.country))).sort(),
    [jobs],
  )

  const filtered = jobs.filter((job) => {
    const q = query.toLowerCase()
    const matchesQuery =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.sector.toLowerCase().includes(q) ||
      job.country.toLowerCase().includes(q)
    const matchesCountry = country === 'all' || job.country === country
    return matchesQuery && matchesCountry
  })

  return (
    <>
      <section className="relative overflow-hidden text-white">
        <img src="/images/gulf.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="relative container-site py-20 md:py-28">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">Gulf Jobs</p>
          <h1 className="mt-4 max-w-3xl font-heading text-[42px] font-bold leading-tight md:text-[56px]">
            Open jobs across the Gulf
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] text-white/75 md:text-[18px]">
            Browse vacancies posted by Hira Corporation. Click Apply to open our official Google Form
            and submit your application.
          </p>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white py-6">
        <div className="container-site flex flex-col gap-3 md:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search job title, sector, country…"
            className="w-full rounded-full border border-gray-200 px-5 py-3 text-[14px] outline-none focus:border-gold md:flex-1"
          />
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="rounded-full border border-gray-200 px-5 py-3 text-[14px] outline-none focus:border-gold"
          >
            <option value="all">All countries</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="bg-gray-50 py-12 md:py-16">
        <div className="container-site">
          {loading ? (
            <div className="rounded-[var(--radius-lg)] bg-white p-10 text-center shadow-[var(--shadow-card)]">
              <p className="text-[14px] text-gray-600">Loading live openings…</p>
            </div>
          ) : error ? (
            <div className="rounded-[var(--radius-lg)] bg-white p-10 text-center shadow-[var(--shadow-card)]">
              <h2 className="font-heading text-[24px] font-semibold text-navy">Something went wrong</h2>
              <p className="mt-3 text-[14px] text-gray-600">{error}</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-[var(--radius-lg)] bg-white p-10 text-center shadow-[var(--shadow-card)]">
              <h2 className="font-heading text-[24px] font-semibold text-navy">No jobs match your filters</h2>
              <p className="mt-3 text-[14px] text-gray-600">
                Clear filters or submit your CV via the apply form for future openings.
              </p>
              <a
                href={company.applyFormUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-6 inline-flex"
              >
                Open application form
              </a>
            </div>
          ) : (
            <div className="grid gap-4">
              {filtered.map((job) => (
                <article
                  key={job.id}
                  className="flex flex-col gap-4 rounded-[var(--radius-md)] bg-white p-5 shadow-[var(--shadow-card)] md:flex-row md:items-center md:justify-between md:p-6"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={`https://flagcdn.com/w40/${job.countryCode}.png`}
                      alt=""
                      className="mt-1 h-6 w-8 rounded-sm object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-gray-400">
                        {job.sector} · {job.country}
                      </p>
                      <h2 className="mt-1 font-heading text-[22px] font-semibold text-navy">{job.title}</h2>
                      <p className="mt-2 text-[14px] text-gray-600">{job.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-gold-light px-3 py-1 text-[12px] font-semibold text-navy">
                          {job.salary}
                        </span>
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-[12px] font-medium text-gray-600">
                          {job.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={company.applyFormUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary shrink-0"
                  >
                    Apply now
                  </a>
                </article>
              ))}
            </div>
          )}

          <div className="mt-10 rounded-[var(--radius-lg)] border border-gray-200 bg-white p-6 md:p-8">
            <h3 className="font-heading text-[22px] font-semibold text-navy">How to apply</h3>
            <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-gray-600">
              Click <strong>Apply now</strong> on any job. You will be redirected to our Google Form
              ({company.applyFormUrl}). Keep passport, CNIC, experience certificates, and trade test
              records ready. Or WhatsApp {company.whatsappDisplay} / visit our Rawalpindi office.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={company.applyFormUrl} target="_blank" rel="noreferrer" className="btn-primary">
                Open Google Form
              </a>
              <Link to="/contact" className="btn-navy">
                Contact office
              </Link>
              <a
                href={company.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-gray-200 px-5 py-3 text-[14px] font-semibold text-navy hover:border-gold"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
