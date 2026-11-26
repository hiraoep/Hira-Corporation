import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-start justify-center px-5 py-20 md:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-forest">404</p>
      <h1 className="mt-4 font-display text-5xl font-semibold text-ink">Page not found</h1>
      <p className="mt-4 max-w-md text-stone">
        That route does not exist. Head back to the homepage or contact us if you need help.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-sm bg-ink px-5 py-3 text-sm font-medium text-mint transition hover:bg-ink-soft"
      >
        Back to home
      </Link>
    </section>
  )
}
