import { ContactForm } from '../components/ContactForm'
import { company } from '../data/content'

export function SubmitCv() {
  return (
    <section className="bg-[#f7f8f6]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24">
        <div>
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.22em] text-brand">
            Submit CV
          </p>
          <h1 className="animate-rise delay-1 mt-4 font-display text-5xl font-semibold tracking-tight text-ink md:text-6xl">
            Register for overseas jobs
          </h1>
          <p className="animate-rise delay-2 mt-6 text-base leading-relaxed text-stone md:text-lg">
            No matching role right now? Share your details. Our team reviews profiles and contacts
            candidates when suitable demand opens.
          </p>
          <ul className="animate-rise delay-3 mt-8 space-y-3 text-sm text-ink">
            <li className="border-l-2 border-brand pl-4">Your inquiry is reviewed by Hira recruiters</li>
            <li className="border-l-2 border-brand pl-4">We contact you when a matching role opens</li>
            <li className="border-l-2 border-brand pl-4">
              Keep passport, CNIC, and experience documents ready
            </li>
          </ul>
          <p className="mt-8 text-sm text-stone">
            Or email documents to{' '}
            <a href={`mailto:${company.email}`} className="text-brand hover:underline">
              {company.email}
            </a>
          </p>
          <p className="mt-4 text-xs text-stone">
            By submitting, you consent to Hira Corporation (Govt. Licensed OEP #{company.licenceShort})
            contacting you about recruitment opportunities.
          </p>
        </div>
        <div className="animate-rise delay-2 border border-line bg-white p-6 md:p-8">
          <ContactForm variant="candidate" />
        </div>
      </div>
    </section>
  )
}
