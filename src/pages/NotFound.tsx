import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="container-site flex min-h-[55vh] flex-col items-start justify-center py-20">
      <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-blue">404</p>
      <h1 className="mt-3 font-heading text-[42px] font-bold text-navy">Page not found</h1>
      <p className="mt-3 max-w-md text-gray-600">Choose a path below to continue.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">
          Home
        </Link>
        <Link to="/jobs" className="btn-navy">
          Gulf Jobs
        </Link>
        <Link to="/hiring" className="btn-navy">
          Hiring
        </Link>
      </div>
    </section>
  )
}
