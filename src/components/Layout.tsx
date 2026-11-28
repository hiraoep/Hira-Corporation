import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company, navLinks } from '../data/content'
import { Analytics } from './Analytics'
import { Logo } from './Logo'
import { Seo } from './Seo'

export function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Seo />
      <Analytics />
      <div className="bg-navy text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-2 py-2 text-[12px] md:text-[13px]">
          <p>
            Govt. Licensed since 1990 · OEP{' '}
            <span className="font-semibold text-gold">#{company.licenceShort}</span>
            <span className="mx-2 opacity-40">·</span>
            Musaned · BEOE · 50+ Trade Test Centers
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={company.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
              aria-label="Hira Corporation on LinkedIn"
            >
              LinkedIn
            </a>
            <a href={`tel:${company.whatsapp}`} className="hover:text-gold">
              {company.whatsappDisplay}
            </a>
            <a
              href={company.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#25D366] px-2.5 py-0.5 text-[11px] font-semibold text-white hover:brightness-110"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-[var(--shadow-header)] backdrop-blur">
        <div className="container-site flex items-center justify-between gap-4 py-3 md:py-3.5">
          <Link to="/" className="min-w-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-[14px] font-medium transition ${
                    isActive ? 'text-navy' : 'text-gray-600 hover:text-navy'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/hiring" className="btn-primary !min-w-0 !px-5 !py-2.5 text-[13px]">
              Hire workers
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 xl:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-4 flex-col gap-1.5">
              <span className={`h-0.5 bg-navy transition ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
              <span className={`h-0.5 bg-navy transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 bg-navy transition ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>

        {open && (
          <div className="border-t border-gray-100 px-6 py-5 xl:hidden">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className="text-[15px] font-medium text-navy">
                  {link.label}
                </NavLink>
              ))}
              <a
                href={company.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[15px] font-medium text-navy"
              >
                LinkedIn
              </a>
              <Link to="/hiring" className="btn-primary mt-2 w-fit">
                Hire workers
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
            <Logo light />
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/65">{company.description}</p>
            <p className="mt-5 inline-flex rounded-full border border-gold/40 px-3 py-1.5 text-[12px] font-semibold text-gold">
              Since {company.foundedYear} · Licence #{company.licenceShort} · Musaned · Valid until{' '}
              {company.licenceExpiry}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={company.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-3 py-1.5 text-[12px] font-semibold text-white/80 hover:border-gold hover:text-gold"
              >
                LinkedIn
              </a>
              <a
                href={company.beoeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-3 py-1.5 text-[12px] font-semibold text-white/80 hover:border-gold hover:text-gold"
              >
                Verify on BEOE
              </a>
            </div>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">Explore</p>
            <ul className="mt-4 space-y-2 text-[14px] text-white/75">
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
                <a href={`tel:${company.whatsapp}`} className="hover:text-white">
                  {company.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={company.whatsappLink} target="_blank" rel="noreferrer" className="hover:text-white">
                  WhatsApp: {company.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`tel:${company.phoneTel}`} className="hover:text-white">
                  Office: {company.phoneDisplay}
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
