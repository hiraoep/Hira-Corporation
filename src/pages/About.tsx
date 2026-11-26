import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { aboutMilestones, company, industries, trustBadges } from '../data/content'

export function About() {
  return (
    <>
      <section className="border-b border-line bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-brand">
            About
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            Hira Corporation — licensed OEP for overseas employment
          </h1>
          <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            {company.description}
          </p>
          <div className="animate-rise delay-3 mt-8 flex flex-wrap gap-2">
            {trustBadges.map((badge) => (
              <span key={badge} className="rounded-sm border border-line bg-white px-3 py-1.5 text-xs text-ink">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="BEOE record"
            title="Official licence details"
            description="These details match the public Overseas Employment Promoters list published by the Bureau of Emigration & Overseas Employment."
          />
          <div className="mt-12 overflow-hidden border border-line">
            <table className="w-full text-left text-sm">
              <tbody>
                {[
                  ['Licence title', company.name],
                  ['Licence number', company.licenceNo],
                  ['Proprietor', company.proprietor],
                  ['Status', company.licenceStatus],
                  ['Expiry date', company.licenceExpiry],
                  ['Protectorate', company.peOffice],
                  ['Head office', company.address],
                  ['Phone', company.phoneDisplay],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b border-line last:border-0">
                    <th className="w-[38%] bg-mist/60 px-4 py-3 font-medium text-ink md:px-5">{label}</th>
                    <td className="px-4 py-3 text-stone md:px-5">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a
            href={company.beoeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex text-sm font-medium text-brand underline-offset-4 hover:underline"
          >
            Open BEOE OEP list →
          </a>
        </div>
      </section>

      <section className="bg-ink text-sand">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeading light eyebrow="Who we are" title="Built around compliant placements" />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {aboutMilestones.map((item) => (
              <article key={item.title} className="border-t border-sand/15 pt-5">
                <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sand/70">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="Industries"
            title="Sectors we commonly serve"
            description="We help fill demand across trades and support roles for overseas projects and households."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {industries.map((item) => (
              <li key={item} className="border border-line bg-white px-4 py-3 text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-12 inline-flex rounded-sm bg-brand px-5 py-3 text-sm font-medium text-white transition hover:bg-brand-bright"
          >
            Talk to our team
          </Link>
        </div>
      </section>
    </>
  )
}
