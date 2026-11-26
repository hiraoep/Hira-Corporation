import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-6xl flex-col items-start justify-center px-5 py-20 md:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-brand">404</p>
      <h1 className="mt-4 font-display text-5xl font-semibold text-ink">Page not found</h1>
      <p className="mt-4 max-w-md text-stone">
        That page does not exist. Return home or browse current overseas job openings.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="rounded-sm bg-brand px-5 py-3 text-sm font-medium text-white">
          Back to home
        </Link>
        <Link to="/jobs" className="rounded-sm border border-line px-5 py-3 text-sm font-medium text-ink">
          View jobs
        </Link>
      </div>
    </section>
  )
}
