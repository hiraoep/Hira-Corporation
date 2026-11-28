import { Link } from 'react-router-dom'
import { MessageSection, TeamSection, VisionSection } from '../components/LeadershipBlocks'
import { company, leadership } from '../data/content'

export function Leadership() {
  return (
    <>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-light" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,187,3,0.18),transparent_40%)]" />
        <div className="relative container-site py-20 md:py-28">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">Leadership</p>
          <h1 className="mt-4 max-w-3xl font-heading text-[42px] font-extrabold uppercase leading-[0.98] md:text-[56px]">
            Trusted people behind <span className="text-gold">trusted manpower</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-white/75 md:text-[18px]">
            Meet the Owner and CEO guiding Hira Corporation — licensed overseas employment with a clear
            vision for the next generation of Gulf staffing.
          </p>
        </div>
      </section>

      <VisionSection />

      <div className="bg-white">
        <MessageSection person={leadership.owner} />
      </div>
      <div className="border-y border-gray-100 bg-gray-50">
        <MessageSection person={leadership.ceo} reverse />
      </div>

      <TeamSection showLink={false} />

      <section className="bg-navy py-16 text-white md:py-20">
        <div className="container-site flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-heading text-[32px] font-bold md:text-[40px]">Work with our leadership team</h2>
            <p className="mt-3 text-white/70">
              Licence #{company.licenceShort} · Rawalpindi head office · WhatsApp {company.whatsappDisplay}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/hiring" className="btn-primary">
              Hire workers
            </Link>
            <Link to="/contact" className="btn-outline">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
