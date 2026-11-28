import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { TeamSection, VisionSection } from '../components/LeadershipBlocks'
import {
  advantages,
  company,
  landingPaths,
  processSteps,
  services,
  stats,
  trustBadges,
  trustPillars,
} from '../data/content'
import { loadJobsAsync, type Job } from '../lib/jobsStore'
import { useEffect, useState } from 'react'

export function Home() {
  const [jobs, setJobs] = useState<Job[]>([])

  useEffect(() => {
    void loadJobsAsync().then((all) => setJobs(all.filter((j) => j.active).slice(0, 4)))
  }, [])

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden text-white">
        <img
          src="/images/hero-workers.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover animate-ken"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/92 via-navy/78 to-navy/55" />
        <div className="relative container-site flex min-h-[88vh] flex-col justify-center py-16 md:py-20">
          <div className="animate-rise mb-4 h-1 w-12 rounded-full bg-gold" />
          <h1 className="animate-rise delay-1 max-w-4xl font-heading text-[40px] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] md:text-[60px] lg:text-[68px]">
            <span className="text-white">Your Trusted </span>
            <span className="text-gold">Recruitment</span>
            <span className="text-white"> Partner</span>
            <span className="mt-1 block text-white">
              For Gulf Manpower
            </span>
          </h1>
          <p className="animate-rise delay-2 mt-5 max-w-2xl text-[15px] leading-relaxed text-white/80 md:text-[17px]">
            Government-licensed since 1990 (OEP #{company.licenceShort}), Musaned registered, fast
            manpower supply, and 50+ technical trade test centers across Pakistan — for employers and
            job seekers.
          </p>

          <div className="animate-rise delay-3 mt-8 flex flex-wrap gap-3">
            <Link to="/hiring" className="btn-primary">
              Hire Workers →
            </Link>
            <Link to="/jobs" className="btn-outline">
              Find a Job
            </Link>
          </div>

          <div className="animate-rise delay-3 mt-6 flex flex-wrap gap-2">
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[12px] text-white/85"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="animate-rise delay-4 mt-10 grid gap-4 md:grid-cols-3">
            {landingPaths.map((path) => (
              <Link
                key={path.to}
                to={path.to}
                className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-white/15 bg-white/10 p-0 backdrop-blur-sm transition hover:-translate-y-1 hover:border-gold/50"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={path.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/45 to-navy/55" />
                  <p className="absolute left-4 top-4 rounded-full bg-navy/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
                    {path.subtitle}
                  </p>
                </div>
                <div className="p-5">
                  <h2 className="font-heading text-[20px] font-extrabold uppercase tracking-tight">
                    {path.title}
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/70">{path.description}</p>
                  <span className="mt-4 inline-flex text-[14px] font-semibold text-gold">
                    {path.cta} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="container-site grid grid-cols-2 gap-6 py-10 md:grid-cols-4 md:gap-8">
          {stats.map((item) => (
            <div key={item.label}>
              <p className="font-heading text-[34px] font-bold text-gold md:text-[40px]">{item.value}</p>
              <p className="mt-1 text-[13px] text-white/65">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white py-14 md:py-16">
        <div className="container-site">
          <SectionHeading
            eyebrow="Trust & compliance"
            title="Licensed since 1990 — Musaned, BEOE, and Gulf-ready"
            description="Every placement is backed by official OEP licensing, trade testing, and transparent communication."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {trustPillars.map((pillar) => {
              const external = pillar.href.startsWith('http')
              const className =
                'group rounded-[var(--radius-md)] border border-gray-100 bg-gray-50 p-5 transition hover:border-gold/40 hover:bg-white hover:shadow-[var(--shadow-card)]'
              const inner = (
                <>
                  <h3 className="font-heading text-[18px] font-semibold text-navy">{pillar.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-gray-600">{pillar.body}</p>
                  <span className="mt-4 inline-flex text-[13px] font-semibold text-blue group-hover:text-navy">
                    {pillar.cta} →
                  </span>
                </>
              )
              return external ? (
                <a key={pillar.title} href={pillar.href} target="_blank" rel="noreferrer" className={className}>
                  {inner}
                </a>
              ) : (
                <Link key={pillar.title} to={pillar.href} className={className}>
                  {inner}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Why Hira"
              title="Overseas manpower from Pakistan since 1990"
              description={company.description}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/hiring" className="btn-primary">
                Hire Workers →
              </Link>
              <Link to="/about" className="btn-navy">
                About our licence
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
          <div className="overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-card)]">
            <img src="/images/construction.jpg" alt="Industrial workforce" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Services"
            title="Comprehensive recruitment solutions"
            description="From industrial workforce to domestic staff, visa processing, and nationwide trade testing."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article key={service.id} className="card-soft overflow-hidden">
                <img src={service.image} alt="" className="h-40 w-full object-cover" />
                <div className="p-6">
                  <h3 className="font-heading text-[18px] font-semibold text-navy">{service.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-gray-600">{service.summary}</p>
                  <p className="mt-4 text-[13px] font-semibold text-blue">{service.highlight}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Process"
            title="Our recruitment process"
            description="A clear pipeline from requirement to deployment — built for speed and compliance."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.step} className="rounded-[var(--radius-md)] bg-white p-6 shadow-[var(--shadow-card)]">
                <p className="text-[13px] font-bold text-gold">{step.step}</p>
                <h3 className="mt-2 font-heading text-[20px] font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-600">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VisionSection tone="dark" />
      <TeamSection />

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Advantage"
            title="Why employers choose Hira Corporation"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => (
              <article key={item.title} className="rounded-[var(--radius-md)] border border-gray-100 p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-heading text-[18px] font-semibold text-navy">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-gray-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Gulf Jobs"
              title="Current job openings"
              description="Apply online — you will be redirected to our official Google application form."
            />
            <Link to="/jobs" className="text-[14px] font-semibold text-blue hover:underline">
              View all jobs →
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {jobs.map((job) => (
              <article key={job.id} className="flex items-center justify-between gap-4 rounded-[var(--radius-md)] bg-white p-5 shadow-[var(--shadow-card)]">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-gray-400">
                    {job.sector} · {job.country}
                  </p>
                  <h3 className="mt-1 font-heading text-[18px] font-semibold text-navy">{job.title}</h3>
                  <p className="mt-1 text-[14px] font-medium text-blue">{job.salary}</p>
                </div>
                <a
                  href={company.applyFormUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary !min-w-0 shrink-0 !px-4 !py-2.5 text-[13px]"
                >
                  Apply
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-navy-light" />
        <div className="relative container-site max-w-[800px] text-center text-white">
          <h2 className="font-heading text-[36px] font-extrabold uppercase tracking-tight md:text-[48px]">
            Ready to Build Your <span className="text-gold">Workforce?</span>
          </h2>
          <p className="mt-4 text-[16px] text-white/75">
            Employers can request manpower. Candidates can browse Gulf jobs. Training partners can explore our trade test network.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/hiring" className="btn-primary">
              Hire Workers →
            </Link>
            <Link to="/jobs" className="btn-outline">
              Find a Job
            </Link>
            <Link to="/training" className="btn-outline">
              Training Centers
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
