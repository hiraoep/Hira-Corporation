import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { company, leadership, milestones, principles } from '../data/content'

export function About() {
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-forest">
            About Hira
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            A corporation built around operators who ship.
          </h1>
          <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            {company.description} We stay close to the work — strategy, product, and weekly execution —
            so companies leave with more than a deck.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            eyebrow="Story"
            title="From advisory roots to full company building."
            description="Hira started by helping founders install the operating habits that turn early traction into a real business. Over time we added product, engineering, and commercial teams so we could own more of the outcome."
          />
          <div className="mt-14 space-y-0">
            {milestones.map((item) => (
              <article
                key={item.year}
                className="grid gap-3 border-t border-line py-8 md:grid-cols-[140px_1fr] md:gap-10"
              >
                <p className="font-display text-3xl font-semibold text-forest">{item.year}</p>
                <div>
                  <h3 className="text-xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone md:text-base">
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-mint">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading light eyebrow="Beliefs" title="What guides every engagement." />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {principles.map((item) => (
              <article key={item.title} className="border-t border-white/15 pt-6">
                <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mint/70">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            eyebrow="Leadership"
            title="People who have lived the hard parts."
            description="Our leadership team has built, scaled, and turned around companies across technology and services. Placeholder profiles — update these with your real team."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {leadership.map((person) => (
              <article key={person.name} className="border border-line bg-white p-6">
                <div className="mb-6 h-36 bg-[linear-gradient(145deg,#14201c,#3d8b6e)]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-ink">{person.name}</h3>
                <p className="mt-1 text-sm text-forest">{person.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone">{person.bio}</p>
              </article>
            ))}
          </div>
          <div className="mt-14">
            <Link
              to="/contact"
              className="inline-flex rounded-sm bg-ink px-5 py-3 text-sm font-medium text-mint transition hover:bg-ink-soft"
            >
              Work with Hira
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
