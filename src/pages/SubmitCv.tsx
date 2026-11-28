import { Link } from 'react-router-dom'
import { SubmitCvForm } from '../components/SubmitCvForm'
import { company } from '../data/content'

const steps = [
  {
    title: 'Your profile enters our candidate desk',
    body: 'We log your trade, city, experience, and Gulf readiness — not just a file name.',
  },
  {
    title: 'Recruiters review within 3 business days',
    body: 'Matching happens against live employer demands and upcoming trade-test batches.',
  },
  {
    title: 'Trade test if the role needs proof',
    body: 'Through our 50+ partner centers across Pakistan before shortlisting for Gulf employers.',
  },
  {
    title: 'We contact you on WhatsApp / phone',
    body: 'Only from official Hira numbers when a role fits. No middlemen. No fake fee demands.',
  },
]

const documents = [
  'Updated CV (PDF or Word)',
  'CNIC copy',
  'Passport (if available)',
  'Experience / trade certificates',
  'Police character certificate (if ready)',
  'Trade test result (if already done)',
]

export function SubmitCv() {
  return (
    <>
      <section className="relative overflow-hidden text-white">
        <img src="/images/gulf.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy/88 to-navy/80" />
        <div className="relative container-site py-20 md:py-28">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">Candidates</p>
          <h1 className="mt-4 max-w-3xl font-heading text-[42px] font-extrabold uppercase leading-[0.98] md:text-[56px]">
            Submit your CV
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] text-white/75 md:text-[18px]">
            No matching role right now? Send a full candidate profile to Hira Corporation — licensed
            OEP #{company.licenceShort} since {company.foundedYear}, Musaned registered. We reach out
            when a Gulf opening fits.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#submit" className="btn-primary">
              Start CV form
            </a>
            <Link to="/jobs" className="btn-outline">
              Browse open jobs
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-amber-200 bg-amber-50 py-3">
        <div className="container-site text-[13px] text-navy/80 md:text-[14px]">
          <strong className="font-semibold text-navy">Official channels only:</strong> Submit through
          this page, WhatsApp {company.whatsappDisplay}, or our Rawalpindi office. Hira has{' '}
          <strong>no sub-agents</strong>. Verify licence #{company.licenceShort} on{' '}
          <a href={company.beoeUrl} target="_blank" rel="noreferrer" className="font-semibold text-blue underline">
            BEOE
          </a>
          .
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="container-site">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-blue">What happens next</p>
          <h2 className="mt-3 max-w-2xl font-heading text-[30px] font-bold text-navy md:text-[36px]">
            Clearer than a simple “upload and wait”
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, i) => (
              <article key={step.title} className="border-t border-gold/50 pt-5">
                <p className="text-[12px] font-bold tracking-[0.16em] text-gold">0{i + 1}</p>
                <h3 className="mt-3 font-heading text-[18px] font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-600">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="submit" className="scroll-mt-28 bg-gray-50 py-16 md:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
            <h2 className="font-heading text-[28px] font-bold text-navy">Candidate profile form</h2>
            <p className="mt-2 text-[14px] text-gray-600">
              Fill the details below, then send on WhatsApp (attach your CV in chat) or continue to our
              Google Form to upload documents.
            </p>
            <div className="mt-8">
              <SubmitCvForm />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[var(--radius-lg)] border border-gray-200 bg-white p-6 md:p-7">
              <h3 className="font-heading text-[22px] font-semibold text-navy">Documents to keep ready</h3>
              <ul className="mt-4 space-y-2.5">
                {documents.map((doc) => (
                  <li key={doc} className="flex gap-2 text-[14px] text-gray-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius-lg)] bg-navy p-6 text-white md:p-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">Prefer email?</p>
              <h3 className="mt-3 font-heading text-[22px] font-semibold">Send CV with documents</h3>
              <p className="mt-3 text-[14px] text-white/70">
                Email your CV and certificates to{' '}
                <a href={`mailto:${company.email}`} className="font-semibold text-gold hover:underline">
                  {company.email}
                </a>{' '}
                with subject <span className="text-white">Submit CV — your trade</span>.
              </p>
              <div className="mt-5 space-y-2 text-[14px] text-white/75">
                <p>
                  WhatsApp:{' '}
                  <a href={company.whatsappLink} className="text-white hover:text-gold">
                    {company.whatsappDisplay}
                  </a>
                </p>
                <p>
                  Office:{' '}
                  <a href={`tel:${company.phoneTel}`} className="text-white hover:text-gold">
                    {company.phoneDisplay}
                  </a>
                </p>
                <p className="leading-relaxed">{company.address}</p>
              </div>
              <Link to="/training" className="mt-6 inline-flex text-[14px] font-semibold text-gold hover:underline">
                See trade test network →
              </Link>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-gray-200 bg-white p-6 md:p-7">
              <h3 className="font-heading text-[20px] font-semibold text-navy">Already have a job in mind?</h3>
              <p className="mt-2 text-[14px] text-gray-600">
                Browse live Gulf openings first — then apply or submit your CV for the talent pool.
              </p>
              <Link to="/jobs" className="btn-primary mt-5 inline-flex">
                View Gulf jobs
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
