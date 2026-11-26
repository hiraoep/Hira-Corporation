import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import {
  advantages,
  company,
  jobs,
  processSteps,
  services,
  stats,
  trustBadges,
} from '../data/content'

export function Home() {
  return (
    <>
      <section className="relative overflow-hidden hero-mesh text-sand">
        <div className="absolute inset-0 hero-grid opacity-70" aria-hidden="true" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-bright/20 blur-3xl animate-drift" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="animate-rise text-xs font-medium uppercase tracking-[0.24em] text-gold">
              Hira Corporation · OEP #{company.licenceShort}
            </p>
            <h1 className="animate-rise delay-1 mt-5 max-w-xl font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-6xl xl:text-7xl">
              Hire skilled Pakistani workers with confidence
            </h1>
            <p className="animate-rise delay-2 mt-6 max-w-lg text-base leading-relaxed text-sand/75 md:text-lg">
              Government-licensed overseas employment promoter helping employers recruit verified
              manpower — and helping Pakistani workers find legal overseas jobs.
            </p>
            <div className="animate-rise delay-3 mt-10 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-sm bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-[#d4b03a]"
              >
                Request workers
              </Link>
              <Link
                to="/jobs"
                className="rounded-sm border border-sand/30 px-5 py-3 text-sm font-medium text-sand transition hover:border-sand/60"
              >
                Browse open jobs
              </Link>
            </div>
            <div className="animate-rise delay-4 mt-10 flex flex-wrap gap-2">
              {trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-sm border border-sand/20 bg-white/5 px-3 py-1.5 text-xs text-sand/85"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <aside className="animate-fade delay-2 border border-sand/15 bg-ink/35 p-6 backdrop-blur-sm md:p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Licence snapshot</p>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-4 border-b border-sand/10 pb-3">
                <dt className="text-sand/60">Licence title</dt>
                <dd className="font-medium">{company.name}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-sand/10 pb-3">
                <dt className="text-sand/60">Licence no.</dt>
                <dd className="font-medium">{company.licenceNo}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-sand/10 pb-3">
                <dt className="text-sand/60">Proprietor</dt>
                <dd className="font-medium">{company.proprietor}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-sand/10 pb-3">
                <dt className="text-sand/60">Status</dt>
                <dd className="font-medium text-brand-bright">{company.licenceStatus}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-sand/60">Expiry</dt>
                <dd className="font-medium">{company.licenceExpiry}</dd>
              </div>
            </dl>
            <a
              href={company.beoeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex text-sm font-medium text-gold underline-offset-4 hover:underline"
            >
              Verify on BEOE website →
            </a>
          </aside>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4 md:px-8">
          {stats.map((item) => (
            <div key={item.label}>
              <p className="font-display text-3xl font-semibold text-brand md:text-4xl">{item.value}</p>
              <p className="mt-1 text-sm text-stone">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="About Hira"
            title="Licensed overseas recruitment from Rawalpindi"
            description={`${company.description} Our head office is at ${company.address}.`}
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/about" className="text-sm font-medium text-brand underline-offset-4 hover:underline">
              Learn more about us →
            </Link>
            <Link to="/services" className="text-sm font-medium text-brand underline-offset-4 hover:underline">
              View services →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="Services"
            title="Comprehensive recruitment solutions"
            description="From industrial manpower to domestic staffing, visa processing, and document attestation — we support every step of overseas employment."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <article key={service.id} className="border border-line p-6 md:p-7">
                <p className="text-xs uppercase tracking-[0.18em] text-gold">0{index + 1}</p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{service.summary}</p>
                <p className="mt-5 text-sm font-medium text-brand">{service.highlight}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-sand">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeading
            light
            eyebrow="Process"
            title="Our recruitment process"
            description="A clear pipeline from requirement to deployment — built for employers and workers."
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.step} className="border-t border-sand/15 pt-5">
                <p className="text-sm font-medium text-gold">{step.step}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/65">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="Why Hira"
            title="The Hira Corporation advantage"
            description="Compliance-first overseas employment support under a valid BEOE licence."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => (
              <article key={item.title} className="border border-line bg-white p-6">
                <h3 className="font-display text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Jobs"
              title="Current openings"
              description="Sample Gulf vacancies. Contact us to apply or ask for the latest demand list."
            />
            <Link to="/jobs" className="text-sm font-medium text-brand underline-offset-4 hover:underline">
              View all jobs →
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {jobs.slice(0, 4).map((job) => (
              <article key={job.id} className="flex items-start justify-between gap-4 border border-line p-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-stone">
                    {job.sector} · {job.country}
                  </p>
                  <h3 className="mt-2 text-lg font-medium text-ink">{job.title}</h3>
                  <p className="mt-2 text-sm text-brand">{job.salary}</p>
                </div>
                <span className="shrink-0 rounded-sm bg-mist px-2 py-1 text-xs text-ink">{job.type}</span>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/submit-cv"
              className="inline-flex rounded-sm bg-ink px-5 py-3 text-sm font-medium text-sand transition hover:bg-ink-soft"
            >
              Submit your CV
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-brand text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Ready to build your workforce?
            </h2>
            <p className="mt-4 text-white/80">
              Employers: tell us the roles and destination. Candidates: share your trade and documents.
              We respond during business hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-sm bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-[#d4b03a]"
            >
              Contact Hira
            </Link>
            <a
              href={`tel:${company.phoneTel}`}
              className="rounded-sm border border-white/30 px-5 py-3 text-sm font-medium transition hover:border-white"
            >
              Call {company.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
