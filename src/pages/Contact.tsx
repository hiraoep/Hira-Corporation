import { ContactForm } from '../components/ContactForm'
import { company } from '../data/content'

export function Contact() {
  return (
    <section className="bg-mist">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24">
        <div>
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-forest">
            Contact
          </p>
          <h1 className="animate-rise delay-1 mt-4 font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            Tell us what you are building.
          </h1>
          <p className="animate-rise delay-2 mt-6 text-base leading-relaxed text-stone md:text-lg">
            Share a short brief. We respond within two business days with next steps or an honest no-fit.
          </p>

          <div className="animate-rise delay-3 mt-10 space-y-6 border-t border-line pt-8 text-sm text-ink">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-stone">Email</p>
              <a href={`mailto:${company.email}`} className="mt-2 inline-block text-forest hover:underline">
                {company.email}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-stone">Phone</p>
              <p className="mt-2">{company.phone}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-stone">Office</p>
              <p className="mt-2 whitespace-pre-line">{company.address}</p>
            </div>
          </div>
        </div>

        <div className="animate-rise delay-2 border border-line bg-white p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
