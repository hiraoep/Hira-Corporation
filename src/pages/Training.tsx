import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { company, tradeCenters } from '../data/content'

export function Training() {
  return (
    <>
      <section className="relative overflow-hidden text-white">
        <img src="/images/training.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="relative container-site py-20 md:py-28">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">
            Technical Training Centers
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-[42px] font-bold leading-tight md:text-[56px]">
            {tradeCenters.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] text-white/75 md:text-[18px]">{tradeCenters.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/hiring" className="btn-primary">
              Hire tested workers
            </Link>
            <Link to="/contact" className="btn-outline">
              Partner with us
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-navy py-12 text-white">
        <div className="container-site grid grid-cols-2 gap-6 md:grid-cols-4">
          <div>
            <p className="font-heading text-[40px] font-bold text-gold">{tradeCenters.countLabel}</p>
            <p className="text-[13px] text-white/65">Centers across Pakistan</p>
          </div>
          <div>
            <p className="font-heading text-[40px] font-bold text-gold">{tradeCenters.trades.length}+</p>
            <p className="text-[13px] text-white/65">Technical trades covered</p>
          </div>
          <div>
            <p className="font-heading text-[40px] font-bold text-gold">OEP</p>
            <p className="text-[13px] text-white/65">Licence #{company.licenceShort}</p>
          </div>
          <div>
            <p className="font-heading text-[40px] font-bold text-gold">Fast</p>
            <p className="text-[13px] text-white/65">Skill verification before travel</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Coverage"
            title="Regional partner network"
            description="Hira Corporation coordinates trade testing through partner technical centers in major cities and industrial hubs."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {tradeCenters.regions.map((region) => (
              <article key={region.region} className="rounded-[var(--radius-md)] border border-gray-100 p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-heading text-[22px] font-semibold text-navy">{region.region}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {region.cities.map((city) => (
                    <li key={city} className="rounded-full bg-gray-50 px-3 py-1.5 text-[13px] text-gray-600">
                      {city}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Trades"
            title="Technical categories we commonly test"
          />
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {tradeCenters.trades.map((trade) => (
              <li
                key={trade}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-[14px] font-medium text-navy shadow-[var(--shadow-card)]"
              >
                {trade}
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-14 max-w-3xl rounded-[var(--radius-lg)] bg-navy p-8 text-center text-white md:p-10">
            <h3 className="font-heading text-[28px] font-bold">Prove skill before deployment</h3>
            <p className="mt-3 text-[15px] text-white/70">
              Employers get confidence. Workers get a fair chance to demonstrate trade ability. That is
              how Hira stays a reliable and fast manpower provider.
            </p>
            <Link to="/contact" className="btn-primary mt-6 inline-flex">
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
