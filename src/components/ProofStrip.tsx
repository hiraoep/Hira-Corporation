import { Link } from 'react-router-dom'
import { company, proofStats } from '../data/content'

/** Trust / proof band: verified facts + BEOE + Google review CTA. */
export function ProofStrip() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#03061f] via-navy to-navy-light" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,187,3,0.14),transparent_45%)]" />

      <div className="relative container-site py-14 md:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl text-white">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">Proof & verification</p>
            <h2 className="mt-3 font-heading text-[28px] font-extrabold uppercase leading-tight md:text-[36px]">
              Licensed since {company.foundedYear} — check us before you hire
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-white/70 md:text-[15px]">
              OEP #{company.licenceShort} · Musaned registered · Proprietor {company.proprietor}. Verify the
              licence on the official BEOE register, then talk to our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={company.beoeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary !min-w-0"
            >
              Verify on BEOE →
            </a>
            <a
              href={company.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Google reviews
            </a>
            <Link to="/about" className="btn-outline">
              Licence details
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {proofStats.map((item) => (
            <div key={item.label} className="border-t border-white/15 pt-4">
              <p className="font-heading text-[28px] font-bold text-gold md:text-[34px]">{item.value}</p>
              <p className="mt-1 text-[13px] text-white/65">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
