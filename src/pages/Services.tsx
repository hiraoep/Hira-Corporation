import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { countries, processSteps, services } from '../data/content'

export function Services() {
  return (
    <>
      <section className="border-b border-line bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-brand">
            Services
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            Recruitment, visa support, and documentation
          </h1>
          <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Four pillars of overseas employment — built for Gulf employers and Pakistani candidates seeking legal placement.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-16 md:px-8 md:py-24">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="grid gap-8 border-t border-line pt-12 lg:grid-cols-[0.9fr_1.1fr]"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold">0{index + 1}</p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-ink">{service.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-stone">{service.summary}</p>
                <p className="mt-4 text-sm font-medium text-brand">{service.highlight}</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.points.map((point) => (
                  <li key={point} className="border border-line bg-[#f7f8f6] px-4 py-4 text-sm text-ink">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-sand">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <SectionHeading
            light
            eyebrow="Process"
            title="End-to-end recruitment pipeline"
            description="A structured path from employer demand to worker deployment."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.step} className="border border-sand/15 p-5">
                <p className="text-sm text-gold">{step.step}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-sand/65">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <SectionHeading
            eyebrow="Destinations"
            title="Countries we commonly process"
            description="Destination availability depends on active demand, visa category, and BEOE permissions."
          />
          <ul className="mt-10 flex flex-wrap gap-3">
            {countries.map((country) => (
              <li key={country} className="rounded-sm border border-line bg-white px-4 py-2 text-sm text-ink">
                {country}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-12 inline-flex rounded-sm bg-brand px-5 py-3 text-sm font-medium text-white transition hover:bg-brand-bright"
          >
            Discuss your requirement
          </Link>
        </div>
      </section>
    </>
  )
}
