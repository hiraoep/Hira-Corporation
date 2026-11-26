import { Link } from 'react-router-dom'
import { HeroVisual } from '../components/HeroVisual'
import { SectionHeading } from '../components/SectionHeading'
import { company, principles, services, workItems } from '../data/content'

export function Home() {
  return (
    <>
      <section className="relative grid min-h-[calc(100vh-4.5rem)] lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center bg-mist px-5 py-16 md:px-10 lg:px-14 xl:px-20">
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.28em] text-forest">
            Hira Corporation
          </p>
          <h1 className="animate-rise delay-1 mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-ink md:text-6xl xl:text-7xl">
            {company.tagline}
          </h1>
          <div className="animate-draw delay-2 mt-6 h-px w-24 bg-moss" />
          <p className="animate-rise delay-2 mt-6 max-w-md text-base leading-relaxed text-stone md:text-lg">
            We build and operate technology-enabled companies — from first product to durable commercial systems.
          </p>
          <div className="animate-rise delay-3 mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="rounded-sm bg-ink px-5 py-3 text-sm font-medium text-mint transition hover:bg-ink-soft"
            >
              Talk with us
            </Link>
            <Link
              to="/services"
              className="rounded-sm border border-line px-5 py-3 text-sm font-medium text-ink transition hover:border-forest hover:text-forest"
            >
              Explore services
            </Link>
          </div>
        </div>
        <div className="animate-fade delay-1">
          <HeroVisual />
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            eyebrow="What we do"
            title="Four ways we partner with ambitious companies."
            description="Whether you are launching something new or strengthening what already works, Hira brings operators, builders, and commercial leaders into one engagement."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="border-t border-line pt-6"
                style={{ animationDelay: `${0.08 * index}s` }}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-moss">0{index + 1}</p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-stone md:text-base">
                  {service.summary}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12">
            <Link to="/services" className="text-sm font-medium text-forest underline-offset-4 hover:underline">
              See all services →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink text-mint">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            light
            eyebrow="How we work"
            title="Principles that keep the work honest."
          />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {principles.map((item) => (
              <article key={item.title}>
                <h3 className="font-display text-2xl font-semibold text-mint">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mint/70">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Selected work"
              title="Outcomes over theater."
              description="A sample of engagements where Hira helped teams ship systems, tighten operations, and grow with more control."
            />
            <Link
              to="/work"
              className="shrink-0 text-sm font-medium text-forest underline-offset-4 hover:underline"
            >
              View all work →
            </Link>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {workItems.slice(0, 2).map((item) => (
              <article key={item.name} className="border border-line bg-white p-7 md:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-stone">{item.sector}</p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-ink">{item.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-stone">{item.outcome}</p>
                <p className="mt-6 text-sm font-medium text-forest">{item.metric}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-8 md:py-24">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Ready to build something that lasts?
            </h2>
            <p className="mt-4 text-base text-stone">
              Share the company you are building and the outcome you need. We will tell you quickly whether Hira is the right partner.
            </p>
          </div>
          <Link
            to="/contact"
            className="rounded-sm bg-forest px-5 py-3 text-sm font-medium text-mint transition hover:bg-moss"
          >
            Contact Hira
          </Link>
        </div>
      </section>
    </>
  )
}
