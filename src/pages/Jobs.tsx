import { Link } from 'react-router-dom'
import { company, jobs } from '../data/content'

export function Jobs() {
  return (
    <>
      <section className="border-b border-line bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-brand">
            Jobs
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            Open jobs for overseas employment
          </h1>
          <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Browse sample openings. Demand changes frequently — call or submit your CV for the latest list from Hira Corporation.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="grid gap-4">
            {jobs.map((job) => (
              <article
                key={job.id}
                className="flex flex-col gap-4 border border-line p-5 md:flex-row md:items-center md:justify-between md:p-6"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-stone">
                    {job.sector} · {job.country} ({job.countryCode})
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-ink md:text-3xl">
                    {job.title}
                  </h2>
                  <p className="mt-2 text-sm text-brand">{job.salary}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-sm bg-mist px-3 py-1.5 text-xs text-ink">{job.type}</span>
                  <Link
                    to="/submit-cv"
                    className="rounded-sm bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-bright"
                  >
                    Apply / submit CV
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 border border-line bg-[#f7f8f6] p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold text-ink">How to apply</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone">
              Send your CV with passport copy, CNIC, experience certificates, and trade details to{' '}
              <a href={`mailto:${company.email}`} className="text-brand hover:underline">
                {company.email}
              </a>{' '}
              or visit our Rawalpindi office. You can also call{' '}
              <a href={`tel:${company.phoneTel}`} className="text-brand hover:underline">
                {company.phoneDisplay}
              </a>
              .
            </p>
            <Link
              to="/submit-cv"
              className="mt-6 inline-flex text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              Use the CV form →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
