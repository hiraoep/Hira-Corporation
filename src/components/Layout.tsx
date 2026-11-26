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
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-line/70 bg-mist/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
          <Link to="/" className="group flex items-baseline gap-2" aria-label="Hira Corporation home">
            <span className="font-display text-2xl font-semibold tracking-tight text-ink md:text-[1.7rem]">
              Hira
            </span>
            <span className="hidden text-[0.7rem] font-medium uppercase tracking-[0.22em] text-stone sm:inline">
              Corporation
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm tracking-wide transition-colors ${
                    isActive ? 'text-forest' : 'text-ink/75 hover:text-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="rounded-sm bg-ink px-4 py-2 text-sm font-medium text-mint transition hover:bg-ink-soft"
            >
              Start a conversation
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-1.5">
              <span className={`h-px bg-ink transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px bg-ink transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-px bg-ink transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>

        {open && (
          <div id="mobile-nav" className="border-t border-line bg-mist px-5 py-5 md:hidden">
            <nav className="flex flex-col gap-4" aria-label="Mobile">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-base ${isActive ? 'text-forest' : 'text-ink'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex w-fit rounded-sm bg-ink px-4 py-2 text-sm font-medium text-mint"
              >
                Start a conversation
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-ink text-mint">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight">Hira</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-mint/75">
              {company.description}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-moss">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-mint/85">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-mint">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-moss">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-mint/85">
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-mint">
                  {company.email}
                </a>
              </li>
              <li>{company.phone}</li>
              <li className="whitespace-pre-line">{company.address}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-mint/55 md:flex-row md:items-center md:justify-between md:px-8">
            <p>© {new Date().getFullYear()} Hira Corporation. All rights reserved.</p>
            <p>Built for Cloudflare Pages.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
