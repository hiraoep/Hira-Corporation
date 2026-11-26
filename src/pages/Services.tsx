import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { services } from '../data/content'

export function Services() {
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-forest">
            Services
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            Capabilities that move from plan to operating reality.
          </h1>
          <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Engage Hira for a focused workstream or a full company-building mandate. Every engagement ends with systems your team can run.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="space-y-16">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className="grid gap-8 border-t border-line pt-12 lg:grid-cols-[0.9fr_1.1fr]"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-moss">0{index + 1}</p>
                  <h2 className="mt-3 font-display text-4xl font-semibold text-ink">{service.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-stone">{service.summary}</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="border border-line bg-mist px-4 py-4 text-sm text-ink"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-mint">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <SectionHeading
            light
            eyebrow="Engagement model"
            title="Clear scope. Weekly cadence. Measurable outcomes."
            description="We start with a discovery sprint, agree on ownership and success metrics, then run a structured operating rhythm until the work is embedded in your team."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Discover',
                body: 'Map the constraint, customers, and economics. Decide what not to do.',
              },
              {
                title: 'Build',
                body: 'Ship the product, process, or commercial system with your team in the loop.',
              },
              {
                title: 'Hand off',
                body: 'Document the operating system and transfer ownership with training, not a slide dump.',
              },
            ].map((step) => (
              <article key={step.title} className="border border-white/15 p-6">
                <h3 className="font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mint/70">{step.body}</p>
              </article>
            ))}
          </div>
          <Link
            to="/contact"
            className="mt-12 inline-flex rounded-sm bg-mint px-5 py-3 text-sm font-medium text-ink transition hover:bg-white"
          >
            Discuss an engagement
          </Link>
        </div>
      </section>
    </>
  )
}
