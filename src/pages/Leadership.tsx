import { Link } from 'react-router-dom'
import { VerifiedName } from '../components/VerifiedName'
import { company, leadership, vision } from '../data/content'

const jumpLinks = [
  { href: '#vision', label: 'Vision' },
  { href: '#owner', label: 'Owner' },
  { href: '#ceo', label: 'CEO' },
  { href: '#technical', label: 'Technical' },
  { href: '#team', label: 'Team' },
]

export function Leadership() {
  return (
    <>
      {/* Hero — one composition */}
      <section className="relative min-h-[72vh] overflow-hidden text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#03061f] via-navy to-navy-light" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(255,187,3,0.16),transparent_42%),radial-gradient(ellipse_at_90%_10%,rgba(48,90,150,0.28),transparent_38%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent" />

        <div className="relative container-site flex min-h-[72vh] flex-col justify-end pb-14 pt-24 md:pb-20 md:pt-28">
          <div className="animate-rise mb-5 h-1 w-14 rounded-full bg-gold" />
          <p className="animate-rise delay-1 text-[12px] font-semibold uppercase tracking-[0.22em] text-gold">
            Hira Corporation · Leadership
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-4xl font-heading text-[40px] font-extrabold uppercase leading-[0.96] tracking-[-0.02em] md:text-[60px] lg:text-[68px]">
            The people who
            <span className="block text-gold">stand behind every</span>
            <span className="block">Gulf placement</span>
          </h1>
          <p className="animate-rise delay-2 mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 md:text-[17px]">
            Licensed ownership, operational leadership, and technical trade-test coordination —
            one clear chain of accountability for employers and candidates.
          </p>

          <div className="animate-rise delay-3 mt-10 flex flex-wrap gap-2.5">
            {jumpLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm transition hover:border-gold/50 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Snapshot strip — who is who */}
      <section className="border-b border-gray-100 bg-white">
        <div className="container-site grid divide-y divide-gray-100 md:grid-cols-3 md:divide-x md:divide-y-0">
          {leadership.team.map((member) => (
            <a
              key={member.name}
              href={
                member.name === leadership.owner.name
                  ? '#owner'
                  : member.name === leadership.ceo.name
                    ? '#ceo'
                    : '#technical'
              }
              className="group flex items-center gap-4 px-1 py-7 transition hover:bg-gray-50 md:px-6"
            >
              <img
                src={member.image}
                alt=""
                className="h-16 w-16 rounded-full object-cover object-top ring-2 ring-gold/30 transition group-hover:ring-gold"
              />
              <span className="min-w-0">
                <span className="block font-heading text-[18px] font-bold text-navy">{member.name}</span>
                <span className="mt-0.5 block text-[12px] font-semibold uppercase tracking-[0.08em] text-blue">
                  {member.role}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="scroll-mt-28 bg-navy py-20 text-white md:py-28">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">{vision.eyebrow}</p>
              <h2 className="mt-4 max-w-2xl font-heading text-[36px] font-extrabold uppercase leading-[1.02] tracking-tight md:text-[48px]">
                {vision.title}
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-white/70 md:text-[16px] lg:justify-self-end">
              {vision.lead}
            </p>
          </div>

          <div className="mt-14 grid gap-0 border-t border-white/15 md:grid-cols-3">
            {vision.points.map((point, index) => (
              <article
                key={point.title}
                className="border-b border-white/15 px-0 py-8 md:border-b-0 md:border-r md:px-7 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <p className="font-heading text-[28px] font-bold text-gold/80">0{index + 1}</p>
                <h3 className="mt-4 font-heading text-[22px] font-semibold">{point.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/65">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Owner message */}
      <MessagePanel
        id="owner"
        person={leadership.owner}
        badge={`OEP Licence #${company.licenceShort}`}
      />

      {/* CEO message */}
      <MessagePanel
        id="ceo"
        person={leadership.ceo}
        reverse
        tone="muted"
        badge="Operations & growth"
      />

      {/* Technical leadership message — same prominence */}
      <MessagePanel
        id="technical"
        person={leadership.technical}
        badge="Trade testing · 50+ centers"
      />

      {/* Full team directory */}
      <section id="team" className="scroll-mt-28 bg-gray-50 py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-blue">Our team</p>
              <h2 className="mt-3 max-w-2xl font-heading text-[36px] font-extrabold uppercase leading-tight text-navy md:text-[46px]">
                Clear roles. Shared accountability.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-gray-600">
              From licence compliance to Gulf hiring and trade-test coordination — every function has an owner.
            </p>
          </div>

          <div className="mt-14 space-y-5">
            {leadership.team.map((member, index) => (
              <article
                key={member.name}
                className="group grid items-center gap-6 border border-gray-100 bg-gray-50/70 p-4 transition hover:border-gold/35 hover:bg-white hover:shadow-[var(--shadow-card)] md:grid-cols-[120px_1.1fr_1fr] md:gap-8 md:p-5"
              >
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  className="aspect-square w-full max-w-[120px] rounded-[18px] object-cover object-top md:max-w-none"
                />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-hover">
                    Role 0{index + 1}
                  </p>
                  <VerifiedName
                    name={member.name}
                    as="h3"
                    className="mt-2 font-heading text-[26px] font-bold text-navy"
                    badgeClassName="h-[0.7em] w-[0.7em]"
                  />
                  <p className="mt-1 text-[14px] font-semibold text-blue">{member.role}</p>
                  <a
                    href={`tel:${member.phoneTel}`}
                    className="mt-2 inline-block text-[14px] font-medium text-navy/70 hover:text-blue hover:underline"
                  >
                    {member.phone}
                  </a>
                </div>
                <div className="md:border-l md:border-gray-200 md:pl-8">
                  <p className="text-[15px] leading-relaxed text-gray-600">{member.focus}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`tel:${member.phoneTel}`}
                      className="text-[13px] font-semibold text-blue hover:underline"
                    >
                      Call
                    </a>
                    <span className="text-gray-300">·</span>
                    <a
                      href={member.whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[13px] font-semibold text-[#128C7E] hover:underline"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-muted" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,187,3,0.14),transparent_45%)]" />
        <div className="relative container-site grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div className="text-white">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">Partner with us</p>
            <h2 className="mt-4 font-heading text-[34px] font-extrabold uppercase leading-tight md:text-[44px]">
              Ready to work with a licensed, accountable team?
            </h2>
            <p className="mt-4 max-w-xl text-[15px] text-white/70">
              Licence #{company.licenceShort} · {company.peOffice} · WhatsApp {company.whatsappDisplay}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/hiring" className="btn-primary">
              Hire workers
            </Link>
            <Link to="/contact" className="btn-outline">
              Contact office
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function MessagePanel({
  id,
  person,
  reverse = false,
  tone = 'plain',
  badge,
}: {
  id: string
  person: typeof leadership.owner | typeof leadership.ceo | typeof leadership.technical
  reverse?: boolean
  tone?: 'plain' | 'muted'
  badge: string
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 py-20 md:py-28 ${tone === 'muted' ? 'bg-gray-50' : 'bg-white'}`}
    >
      <div
        className={`container-site grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] ${
          reverse ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
          <div className="absolute -left-3 -top-3 h-24 w-24 rounded-full bg-gold/20 blur-2xl" />
          <div className="absolute -bottom-4 -right-4 h-28 w-28 rounded-full bg-navy/10 blur-2xl" />
          <figure className="relative overflow-hidden rounded-[28px] bg-navy shadow-[0_24px_60px_rgba(5,10,48,0.18)]">
            <img
              src={person.image}
              alt={`${person.name}, ${person.role}`}
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/70 to-transparent px-5 pb-5 pt-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">{badge}</p>
              <VerifiedName
                name={person.name}
                as="p"
                className="mt-1 font-heading text-[20px] font-bold text-white"
                badgeClassName="h-[0.9em] w-[0.9em]"
              />
            </figcaption>
          </figure>
        </div>

        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-blue">{person.messageTitle}</p>
          <VerifiedName
            name={person.name}
            as="h2"
            className="mt-3 font-heading text-[34px] font-extrabold leading-tight text-navy md:text-[44px]"
            badgeClassName="h-[0.55em] w-[0.55em] md:h-[0.5em] md:w-[0.5em]"
          />
          <p className="mt-2 text-[15px] font-semibold text-navy/70">{person.role}</p>

          <blockquote className="relative mt-8">
            <span className="pointer-events-none absolute -left-1 -top-6 font-heading text-[72px] leading-none text-gold/35">
              “
            </span>
            <p className="relative text-[20px] font-medium leading-relaxed text-navy md:text-[24px]">
              {person.quote}
            </p>
          </blockquote>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-gray-600 md:text-[16px]">{person.body}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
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

          <div className="mt-8 flex items-center gap-4 border-t border-gray-200 pt-6">
            <img
              src={person.image}
              alt=""
              className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-gold/40"
            />
            <div>
              <VerifiedName
                name={person.name}
                as="p"
                className="font-heading text-[15px] font-bold text-navy"
                badgeClassName="h-[0.95em] w-[0.95em]"
              />
              <p className="text-[12px] uppercase tracking-[0.12em] text-gray-500">{person.role}</p>
              <a href={`tel:${person.phoneTel}`} className="mt-0.5 block text-[13px] font-medium text-blue hover:underline">
                {person.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
