import { Link } from 'react-router-dom'
import { MessageSection, TeamSection, VisionSection } from '../components/LeadershipBlocks'
import { SectionHeading } from '../components/SectionHeading'
import { company, leadership, trustBadges } from '../data/content'

export function About() {
  return (
    <>
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container-site">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-blue">About</p>
          <h1 className="mt-4 max-w-3xl font-heading text-[42px] font-bold leading-tight text-navy md:text-[56px]">
            Overseas employment promoter since 1990 — Rawalpindi
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-gray-600">{company.description}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {trustBadges.map((badge) => (
              <span key={badge} className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[12px] font-medium">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="BEOE record"
            title="Official licence details"
            description="Published on the Bureau of Emigration & Overseas Employment OEP list."
          />
          <div className="mt-10 overflow-hidden rounded-[var(--radius-md)] border border-gray-200">
            <table className="w-full text-left text-[14px]">
              <tbody>
                {[
                  ['Licence title', company.name],
                  ['Licence number', company.licenceNo],
                  ['Operating since', String(company.foundedYear)],
                  ['Proprietor', company.proprietor],
                  ['Status', company.licenceStatus],
                  ['Expiry', company.licenceExpiry],
                  ['Musaned', company.musaned ? 'Registered' : '—'],
                  ['Protectorate', company.peOffice],
                  ['Head office', company.address],
                  ['WhatsApp / Mobile', company.whatsappDisplay],
                  ['Office phone', company.phoneDisplay],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b border-gray-100 last:border-0">
                    <th className="w-[36%] bg-gray-50 px-4 py-3.5 font-semibold text-navy md:px-5">{label}</th>
                    <td className="px-4 py-3.5 text-gray-600 md:px-5">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={company.beoeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-[14px] font-semibold text-blue hover:underline"
            >
              Verify on BEOE website →
            </a>
            <a
              href={company.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-[14px] font-semibold text-blue hover:underline"
            >
              Hira Corporation on LinkedIn →
            </a>
          </div>
        </div>
      </section>

      <VisionSection tone="dark" />
      <div className="bg-white">
        <MessageSection person={leadership.owner} />
      </div>
      <div className="border-y border-gray-100 bg-gray-50">
        <MessageSection person={leadership.ceo} reverse />
      </div>
      <div className="bg-white">
        <MessageSection person={leadership.technical} />
      </div>
      <TeamSection />

      <section className="bg-navy py-16 text-white md:py-20">
        <div className="container-site flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-heading text-[32px] font-bold md:text-[40px]">Need manpower or a Gulf job?</h2>
            <p className="mt-3 text-white/70">Choose your path — hiring, jobs, or trade testing.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/hiring" className="btn-primary">
              Hiring
            </Link>
            <Link to="/jobs" className="btn-outline">
              Gulf Jobs
            </Link>
            <Link to="/leadership" className="btn-outline">
              Leadership
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
