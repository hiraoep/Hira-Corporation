import { Link } from 'react-router-dom'
import { leadership, vision } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { VerifiedName } from './VerifiedName'

export function VisionSection({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <section className={dark ? 'bg-navy py-16 text-white md:py-24' : 'bg-white py-16 md:py-24'}>
      <div className="container-site">
        <SectionHeading
          eyebrow={vision.eyebrow}
          title={vision.title}
          description={vision.lead}
          light={dark}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {vision.points.map((point, index) => (
            <article
              key={point.title}
              className={
                dark
                  ? 'border-t border-gold/40 pt-5'
                  : 'border-t border-navy/15 pt-5'
              }
            >
              <p className={`text-[12px] font-bold tracking-[0.16em] ${dark ? 'text-gold' : 'text-blue'}`}>
                0{index + 1}
              </p>
              <h3 className={`mt-3 font-heading text-[20px] font-semibold ${dark ? 'text-white' : 'text-navy'}`}>
                {point.title}
              </h3>
              <p className={`mt-3 text-[14px] leading-relaxed ${dark ? 'text-white/70' : 'text-gray-600'}`}>
                {point.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MessageSection({
  person,
  reverse = false,
}: {
  person: typeof leadership.owner | typeof leadership.ceo | typeof leadership.technical
  reverse?: boolean
}) {
  return (
    <section className="py-16 md:py-20">
      <div
        className={`container-site grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] ${
          reverse ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-gold/30 via-transparent to-navy/10" />
          <img
            src={person.image}
            alt={`${person.name}, ${person.role}`}
            className="relative aspect-[3/4] w-full rounded-[24px] object-cover object-top shadow-[var(--shadow-card-hover)]"
          />
        </div>
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-blue">{person.messageTitle}</p>
          <VerifiedName
            name={person.name}
            as="h2"
            className="mt-3 font-heading text-[32px] font-bold leading-tight text-navy md:text-[40px]"
            badgeClassName="h-[0.55em] w-[0.55em]"
          />
          <p className="mt-2 text-[15px] font-medium text-gold-hover">{person.role}</p>
          <blockquote className="mt-6 border-l-4 border-gold pl-5 text-[18px] font-medium leading-relaxed text-navy md:text-[20px]">
            “{person.quote}”
          </blockquote>
          <p className="mt-5 text-[15px] leading-relaxed text-gray-600">{person.body}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${person.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2.5 text-[13px] font-semibold text-navy transition hover:border-gold hover:text-gold-hover"
            >
              Call {person.phone}
            </a>
            <a
              href={person.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:brightness-95"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TeamSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="Our team"
          title="Leadership that stands behind every placement"
          description="Licensed ownership, operations leadership, and technical trade-test coordination — one accountable team for Gulf manpower."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {leadership.team.map((member) => (
            <article key={member.name} className="overflow-hidden rounded-[var(--radius-lg)] bg-white shadow-[var(--shadow-card)]">
              <div className="aspect-[4/3] overflow-hidden bg-navy">
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6 md:p-7">
                <VerifiedName
                  name={member.name}
                  as="h3"
                  className="font-heading text-[24px] font-bold text-navy"
                  badgeClassName="h-[0.75em] w-[0.75em]"
                />
                <p className="mt-1 text-[14px] font-semibold text-blue">{member.role}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-gray-600">{member.focus}</p>
                <a
                  href={`tel:${member.phoneTel}`}
                  className="mt-4 inline-block text-[14px] font-semibold text-navy hover:text-blue hover:underline"
                >
                  {member.phone}
                </a>
              </div>
            </article>
          ))}
        </div>
        {showLink && (
          <div className="mt-10 text-center">
            <Link to="/leadership" className="text-[14px] font-semibold text-blue hover:underline">
              Read full leadership messages →
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
