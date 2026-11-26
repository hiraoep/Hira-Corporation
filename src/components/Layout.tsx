import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company, navLinks } from '../data/content'

export function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <header
        className={`sticky top-0 z-50 ${
          isHome
            ? 'absolute inset-x-0 top-0 border-b border-white/10 bg-navy/55 backdrop-blur-md'
            : 'border-b border-gray-100 bg-white/95 shadow-[var(--shadow-header)] backdrop-blur'
        }`}
      >
        <div className="container-site flex items-center justify-between gap-4 py-3.5 md:py-4">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <span className="font-heading text-[26px] font-extrabold tracking-tight md:text-[28px]">
              <span className={isHome ? 'text-white' : 'text-navy'}>hira</span>
              <span className="text-gold">corp</span>
            </span>
            <span
              className={`hidden rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] sm:inline ${
                isHome ? 'border-white/35 text-white/90' : 'border-gray-200 text-gray-600'
              }`}
            >
              Top recruitment agency in Pakistan
            </span>
          </Link>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative pb-1 text-[14px] font-semibold transition ${
                  isHome
                    ? isActive
                      ? 'text-gold'
                      : 'text-white/85 hover:text-white'
                    : isActive
                      ? 'text-gold'
                      : 'text-gray-600 hover:text-navy'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Home
                  {isActive && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gold" />}
                </>
              )}
            </NavLink>
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative pb-1 text-[14px] font-semibold transition ${
                    isHome
                      ? isActive
                        ? 'text-gold'
                        : 'text-white/85 hover:text-white'
                      : isActive
                        ? 'text-gold'
                        : 'text-gray-600 hover:text-navy'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gold" />}
                  </>
                )}
              </NavLink>
            ))}
            <Link to="/hiring" className="btn-primary !min-w-0 !px-5 !py-2.5 text-[13px]">
              Hire Workers
            </Link>
          </nav>

          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border xl:hidden ${
              isHome ? 'border-white/30' : 'border-gray-200'
            }`}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-4 flex-col gap-1.5">
              <span className={`h-0.5 transition ${isHome ? 'bg-white' : 'bg-navy'} ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
              <span className={`h-0.5 transition ${isHome ? 'bg-white' : 'bg-navy'} ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 transition ${isHome ? 'bg-white' : 'bg-navy'} ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>

        {open && (
          <div className={`border-t px-6 py-5 xl:hidden ${isHome ? 'border-white/10 bg-navy' : 'border-gray-100 bg-white'}`}>
            <nav className="flex flex-col gap-4">
              <NavLink to="/" end className={isHome ? 'text-white' : 'text-navy'}>
                Home
              </NavLink>
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={isHome ? 'text-white' : 'text-navy'}>
                  {link.label}
                </NavLink>
              ))}
              <Link to="/hiring" className="btn-primary mt-2 w-fit">
                Hire Workers
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-navy text-white">
        <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-heading text-[28px] font-extrabold tracking-tight">
              hira<span className="text-gold">corp</span>
            </p>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-white/65">{company.description}</p>
            <p className="mt-5 inline-flex rounded-full border border-gold/40 px-3 py-1.5 text-[12px] font-semibold text-gold">
              Licence #{company.licenceShort} · Valid until {company.licenceExpiry}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">Explore</p>
            <ul className="mt-4 space-y-2 text-[14px] text-white/75">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">Contact</p>
            <ul className="mt-4 space-y-2 text-[14px] text-white/75">
              <li>
                <a href={`tel:${company.phoneTel}`} className="hover:text-white">
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-white">
                  {company.email}
                </a>
              </li>
              <li className="leading-relaxed">{company.address}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-site flex flex-col gap-2 py-5 text-[12px] text-white/45 md:flex-row md:justify-between">
            <p>© {new Date().getFullYear()} Hira Corporation. All rights reserved.</p>
            <p>Proprietor: {company.proprietor} · BEOE OEP #{company.licenceShort}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
