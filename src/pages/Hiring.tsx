import { Link } from 'react-router-dom'
import { EmployerRfqForm } from '../components/EmployerRfqForm'
import { SectionHeading } from '../components/SectionHeading'
import { advantages, company, jobFields, processSteps } from '../data/content'

export function Hiring() {
  return (
    <>
      <section className="relative overflow-hidden text-white">
        <img src="/images/hiring.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="relative container-site py-20 md:py-28">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">Hiring</p>
          <h1 className="mt-4 max-w-3xl font-heading text-[42px] font-bold leading-tight md:text-[56px]">
            Hire skilled Pakistani workers — fast and compliant
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] text-white/75 md:text-[18px]">
            Tell us the roles and destination. Hira Corporation screens, trade-tests, and processes
            manpower under OEP licence #{company.licenceShort}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#request" className="btn-primary">
              Request manpower
            </a>
            <Link to="/training" className="btn-outline">
              See trade testing
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Job fields"
            title="Manpower categories for our clients"
            description="We supply verified workers across technical and support trades commonly demanded in the Gulf."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {jobFields.map((field) => (
              <li
                key={field}
                className="rounded-[var(--radius-md)] border border-gray-100 bg-gray-50 px-4 py-4 text-[14px] font-medium text-navy"
              >
                {field}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="From requirement to deployment"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.step} className="rounded-[var(--radius-md)] bg-white p-6 shadow-[var(--shadow-card)]">
                <p className="text-[13px] font-bold text-gold">{step.step}</p>
                <h3 className="mt-2 font-heading text-[18px] font-semibold">{step.title}</h3>
                <p className="mt-2 text-[14px] text-gray-600">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Reliability" title="Built for employers who need speed and proof" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {advantages.slice(0, 6).map((item) => (
              <article key={item.title} className="rounded-[var(--radius-md)] border border-gray-100 p-6">
                <h3 className="font-heading text-[18px] font-semibold">{item.title}</h3>
                <p className="mt-2 text-[14px] text-gray-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="request" className="bg-gray-50 py-16 md:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Employer RFQ"
              title="Send a structured manpower request"
              description={`Tell us roles, quantity, destination, and timeline. Submit on WhatsApp ${company.whatsappDisplay} or open an email draft — we respond during business hours.`}
            />
            <ul className="mt-8 space-y-3 text-[14px] text-gray-600">
              <li>· OEP #{company.licenceShort} · licensed since {company.foundedYear}</li>
              <li>· Musaned registered for domestic staffing</li>
              <li>· 50+ trade test centers across Pakistan</li>
              <li>
                · Or call{' '}
                <a href={`tel:${company.phoneTel}`} className="font-semibold text-blue hover:underline">
                  {company.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
            <EmployerRfqForm />
          </div>
        </div>
      </section>
    </>
  )
}
