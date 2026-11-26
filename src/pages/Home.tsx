import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import {
  advantages,
  company,
  landingPaths,
  processSteps,
  services,
  stats,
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
      <section className="relative min-h-screen overflow-hidden text-white">
        <img
          src="/images/hero-skyline.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover animate-ken"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/40" />

        <div className="relative container-site flex min-h-screen flex-col justify-center pb-16 pt-28 md:pb-24 md:pt-32">
          <div className="animate-rise mb-5 h-1 w-14 rounded-full bg-gold" />
          <h1 className="animate-rise delay-1 max-w-4xl font-heading text-[44px] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] md:text-[68px] lg:text-[76px]">
            <span className="block text-white">Your Trusted</span>
            <span className="block text-gold">Recruitment</span>
            <span className="block text-white">Partner</span>
            <span className="mt-1 block text-white">
              OEP <span className="text-gold">#{company.licenceShort}</span>
            </span>
          </h1>
          <p className="animate-rise delay-2 mt-6 max-w-xl text-[16px] leading-relaxed text-white/85 md:text-[18px]">
            Government-licensed workforce solutions across the Gulf — fast manpower, 50+ trade test
            centers across Pakistan, and end-to-end deployment support.
          </p>

          <div className="animate-rise delay-3 mt-9 flex flex-wrap gap-3">
            <Link to="/hiring" className="btn-primary !min-w-[170px]">
              Hire Workers →
            </Link>
            <Link to="/jobs" className="btn-outline !min-w-[150px]">
              Find a Job
            </Link>
            <Link
              to="/training"
              className="inline-flex min-w-[170px] items-center justify-center rounded-full border-2 border-gold/70 px-7 py-3.5 text-[15px] font-semibold text-gold transition hover:-translate-y-[2px] hover:bg-gold/10"
            >
              Training Centers
            </Link>
          </div>

          <div className="animate-rise delay-4 mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-white/75">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Govt. Licensed OEP #{company.licenceShort}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              50+ Trade Test Centers
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Fast Gulf Deployment
            </span>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-10 md:-mt-14">
        <div className="container-site grid gap-4 md:grid-cols-3">
          {landingPaths.map((path, index) => (
            <Link
              key={path.to}
              to={path.to}
              className="group overflow-hidden rounded-[var(--radius-lg)] bg-white shadow-[var(--shadow-card-hover)] transition hover:-translate-y-1"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={path.image}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy/35" />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                  0{index + 1} · {path.subtitle}
                </span>
              </div>
              <div className="p-5">
                <h2 className="font-heading text-[22px] font-extrabold uppercase tracking-tight text-navy">
                  {path.title}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-600">{path.description}</p>
                <span className="mt-4 inline-flex text-[14px] font-bold text-blue group-hover:text-navy">
                  {path.cta} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="container-site grid grid-cols-2 gap-6 py-12 md:grid-cols-4 md:gap-8">
          {stats.map((item) => (
            <div key={item.label}>
              <p className="font-heading text-[36px] font-extrabold text-gold md:text-[44px]">{item.value}</p>
              <p className="mt-1 text-[13px] uppercase tracking-[0.08em] text-white/65">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-blue">Why Hira</p>
            <h2 className="mt-3 font-heading text-[34px] font-extrabold uppercase leading-tight tracking-tight text-navy md:text-[44px]">
              Reliable & <span className="text-gold">Fast</span> Manpower From Pakistan
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-gray-600">{company.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/hiring" className="btn-primary">
                Hire Workers →
              </Link>
              <Link to="/about" className="btn-navy">
                About Our Licence
              </Link>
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
                  <h3 className="font-heading text-[18px] font-bold uppercase tracking-tight text-navy">
                    {service.title}
                  </h3>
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
                <h3 className="mt-2 font-heading text-[20px] font-bold uppercase tracking-tight text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-600">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
                <h3 className="font-heading text-[18px] font-bold uppercase tracking-tight text-navy">
                  {item.title}
                </h3>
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
            <Link to="/jobs" className="text-[14px] font-bold text-blue hover:underline">
              View all jobs →
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {jobs.map((job) => (
              <article
                key={job.id}
                className="flex items-center justify-between gap-4 rounded-[var(--radius-md)] bg-white p-5 shadow-[var(--shadow-card)]"
              >
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-gray-400">
                    {job.sector} · {job.country}
                  </p>
                  <h3 className="mt-1 font-heading text-[18px] font-bold text-navy">{job.title}</h3>
                  <p className="mt-1 text-[14px] font-semibold text-blue">{job.salary}</p>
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
        <div className="relative container-site max-w-[860px] text-center text-white">
          <h2 className="font-heading text-[36px] font-extrabold uppercase leading-tight tracking-tight md:text-[52px]">
            Ready to Build Your <span className="text-gold">Workforce?</span>
          </h2>
          <p className="mt-4 text-[16px] text-white/75">
            Employers hire manpower. Candidates find Gulf jobs. Partners access trade testing.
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
