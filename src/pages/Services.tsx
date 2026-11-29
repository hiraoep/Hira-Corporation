import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { countries, processSteps, services } from '../data/content'

export function Services() {
  return (
    <>
      <section className="relative overflow-hidden text-white">
        <img src="/images/construction.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="relative container-site py-20 md:py-28">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">Services</p>
          <h1 className="mt-4 max-w-3xl font-heading text-[42px] font-bold md:text-[56px]">
            Recruitment, visa support, and trade testing
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] text-white/75 md:text-[18px]">
            End-to-end overseas employment solutions for Gulf employers and Pakistani workers.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.id} className="card-soft overflow-hidden">
              <img src={service.image} alt="" className="h-52 w-full object-cover" />
              <div className="p-7">
                <h2 className="font-heading text-[24px] font-semibold text-navy">{service.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{service.summary}</p>
                <p className="mt-4 text-[13px] font-semibold text-blue">{service.highlight}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container-site">
          <SectionHeading align="center" eyebrow="Process" title="End-to-end recruitment pipeline" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.step} className="rounded-[var(--radius-md)] bg-white p-6 shadow-[var(--shadow-card)]">
                <p className="text-[13px] font-bold text-gold">{step.step}</p>
                <h3 className="mt-2 font-heading text-[18px] font-semibold">{step.title}</h3>
                <p className="mt-2 text-[14px] text-gray-600">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Destinations"
            title="Countries with Pakistani overseas employment pathways"
            description="Gulf, Europe, Asia, Caucasus and more — destinations reflected in BEOE overseas employment records where Pakistani workers have been placed."
          />
          <ul className="mt-8 flex flex-wrap gap-3">
            {countries.map((c) => (
              <li
                key={c.code}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-[14px] shadow-[var(--shadow-card)]"
              >
                <img src={`https://flagcdn.com/w40/${c.code}.png`} alt="" className="h-4 w-6 object-cover" />
                {c.name}
              </li>
            ))}
          </ul>
          <Link to="/hiring" className="btn-primary mt-10 inline-flex">
            Discuss your requirement
          </Link>
        </div>
      </section>
    </>
  )
}
