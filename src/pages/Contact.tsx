import { ContactForm } from '../components/ContactForm'
import { company } from '../data/content'

export function Contact() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-blue">Contact</p>
          <h1 className="mt-4 font-heading text-[42px] font-bold text-navy md:text-[52px]">
            Get in touch with Hira Corporation
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-gray-600">
            Employers, candidates, and training partners are welcome. We respond during office hours.
          </p>
          <div className="mt-10 space-y-6 text-[14px]">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gray-400">Head office</p>
              <p className="mt-2 text-navy">{company.address}</p>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gray-400">WhatsApp / Mobile</p>
              <a href={`tel:${company.whatsapp}`} className="mt-2 block font-semibold text-blue">
                {company.whatsappDisplay}
              </a>
              <a
                href={company.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex rounded-full bg-[#25D366] px-4 py-2 text-[13px] font-semibold text-white hover:brightness-110"
              >
                Chat on WhatsApp
              </a>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gray-400">Office phone</p>
              <a href={`tel:${company.phoneTel}`} className="mt-2 inline-block font-semibold text-blue">
                {company.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gray-400">Email</p>
              <a href={`mailto:${company.email}`} className="mt-2 inline-block font-semibold text-blue">
                {company.email}
              </a>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gray-400">Hours</p>
              <p className="mt-2 text-navy">{company.hours.weekdays}</p>
              <p className="mt-1 text-navy">{company.hours.friday}</p>
              <p className="mt-1 text-gray-600">{company.hours.sunday}</p>
            </div>
          </div>
        </div>
        <div className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
          <h2 className="font-heading text-[28px] font-semibold text-navy">Send a message</h2>
          <p className="mt-2 text-[14px] text-gray-600">For employers requesting manpower.</p>
          <div className="mt-6">
            <ContactForm variant="employer" />
          </div>
        </div>
      </div>
    </section>
  )
}
