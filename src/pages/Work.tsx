import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { workItems } from '../data/content'

export function Work() {
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-forest">
            Work
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            Selected engagements and results.
          </h1>
          <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Sample case studies for the site launch. Replace these with your real portfolio clients and metrics when ready.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-6 lg:grid-cols-2">
            {workItems.map((item, index) => (
              <article key={item.name} className="flex flex-col border border-line p-7 md:p-9">
                <div className="mb-8 h-40 overflow-hidden bg-ink">
                  <div
                    className="h-full w-full opacity-90"
                    style={{
                      background: `linear-gradient(${120 + index * 25}deg, #0a1210 0%, #1f5c48 45%, #3d8b6e 100%)`,
                    }}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-stone">{item.sector}</p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-ink">{item.name}</h2>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-stone md:text-base">
                  {item.outcome}
                </p>
                <p className="mt-6 border-t border-line pt-5 text-sm font-medium text-forest">
                  {item.metric}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <SectionHeading
            eyebrow="Next"
            title="Have a challenge that looks familiar?"
            description="If you are rebuilding operations, launching a platform, or preparing a company to scale, we should talk."
          />
          <Link
            to="/contact"
            className="mt-10 inline-flex rounded-sm bg-ink px-5 py-3 text-sm font-medium text-mint transition hover:bg-ink-soft"
          >
            Start a conversation
          </Link>
        </div>
      </section>
    </>
  )
}
