import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company, navLinks } from '../data/content'

export function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <div className="bg-ink text-sand">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-2 text-xs md:px-8">
          <p>
            Govt. Licensed OEP <span className="font-medium text-gold">#{company.licenceShort}</span>
            <span className="mx-2 text-sand/40">·</span>
            BEOE · {company.licenceStatus} until {company.licenceExpiry}
          </p>
          <a href={`tel:${company.phoneTel}`} className="hover:text-gold">
            {company.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line/80 bg-[#f7f8f6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link to="/" className="flex min-w-0 items-baseline gap-2" aria-label="Hira Corporation home">
            <span className="font-display text-2xl font-semibold tracking-tight text-ink md:text-[1.75rem]">
              Hira
            </span>
            <span className="truncate text-[0.68rem] font-medium uppercase tracking-[0.2em] text-stone">
              Corporation · OEP
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm tracking-wide transition-colors ${
                    isActive ? 'text-brand' : 'text-ink/75 hover:text-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="rounded-sm bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-bright"
            >
              Hire workers
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-4 flex-col gap-1.5">
              <span className={`h-px bg-ink transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px bg-ink transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-px bg-ink transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>

        {open && (
          <div id="mobile-nav" className="border-t border-line px-5 py-5 lg:hidden">
            <nav className="flex flex-col gap-4" aria-label="Mobile">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `text-base ${isActive ? 'text-brand' : 'text-ink'}`}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-1 inline-flex w-fit rounded-sm bg-brand px-4 py-2 text-sm font-medium text-white"
              >
                Hire workers
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-ink text-sand">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
          <div>
            <p className="font-display text-3xl font-semibold">Hira Corporation</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-sand/70">{company.description}</p>
            <p className="mt-4 inline-flex rounded-sm border border-gold/40 px-3 py-1.5 text-xs font-medium text-gold">
              Licence #{company.licenceShort}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-sand/80">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-sand">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={company.beoeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sand"
                >
                  Verify on BEOE
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-sand/80">
              <li>
                <a href={`tel:${company.phoneTel}`} className="hover:text-sand">
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-sand">
                  {company.email}
                </a>
              </li>
              <li className="leading-relaxed">{company.address}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-sand/50 md:flex-row md:justify-between md:px-8">
            <p>© {new Date().getFullYear()} Hira Corporation. All rights reserved.</p>
            <p>
              Proprietor: {company.proprietor} · OEP #{company.licenceShort}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
