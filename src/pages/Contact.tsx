import { ContactForm } from '../components/ContactForm'
import { company } from '../data/content'

export function Contact() {
  return (
    <section className="bg-[#f7f8f6]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24">
        <div>
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-brand">
            Contact
          </p>
          <h1 className="animate-rise delay-1 mt-4 font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            Get in touch with Hira Corporation
          </h1>
          <p className="animate-rise delay-2 mt-6 text-base leading-relaxed text-stone md:text-lg">
            Employers and candidates are welcome. Tell us what you need — workforce, visa guidance,
            or job placement — and we will respond during office hours.
          </p>

          <div className="animate-rise delay-3 mt-10 space-y-6 border-t border-line pt-8 text-sm">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-stone">Head office</p>
              <p className="mt-2 leading-relaxed text-ink">{company.address}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-stone">Phone</p>
              <a href={`tel:${company.phoneTel}`} className="mt-2 inline-block text-brand hover:underline">
                {company.phoneDisplay}
              </a>
              <p className="mt-1 text-stone">Landline: {company.phone}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-stone">Email</p>
              <a href={`mailto:${company.email}`} className="mt-2 inline-block text-brand hover:underline">
                {company.email}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-stone">Business hours</p>
              <p className="mt-2 text-ink">{company.hours.weekdays}</p>
              <p className="mt-1 text-ink">{company.hours.friday}</p>
              <p className="mt-1 text-stone">{company.hours.sunday}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-stone">Licence</p>
              <p className="mt-2 text-ink">
                OEP #{company.licenceShort} · {company.proprietor} · {company.licenceStatus}
              </p>
            </div>
          </div>
        </div>

        <div className="animate-rise delay-2 border border-line bg-white p-6 md:p-8">
          <h2 className="font-display text-3xl font-semibold text-ink">Send a message</h2>
          <p className="mt-2 text-sm text-stone">For employers requesting manpower.</p>
          <div className="mt-6">
            <ContactForm variant="employer" />
          </div>
        </div>
      </div>
    </section>
  )
}
