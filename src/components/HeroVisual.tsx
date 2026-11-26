export function HeroVisual() {
  return (
    <div
      className="relative h-full min-h-[420px] w-full overflow-hidden bg-ink md:min-h-[560px] lg:min-h-screen"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,#1f5c48_0%,transparent_45%),radial-gradient(ellipse_at_80%_70%,#14201c_0%,#0a1210_55%)] animate-drift" />
      <div className="absolute inset-0 hero-grid opacity-60" />
      <div className="noise absolute inset-0" />

      <svg
        className="absolute inset-0 h-full w-full opacity-80"
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d4e5dc" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3d8b6e" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <rect x="120" y="140" width="280" height="520" fill="url(#glass)" stroke="#d4e5dc" strokeOpacity="0.2" />
        <rect x="430" y="220" width="220" height="440" fill="url(#glass)" stroke="#d4e5dc" strokeOpacity="0.18" />
        <rect x="680" y="110" width="340" height="550" fill="url(#glass)" stroke="#d4e5dc" strokeOpacity="0.25" />
        <line x1="120" y1="700" x2="1020" y2="700" stroke="#3d8b6e" strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="900" cy="220" r="56" fill="none" stroke="#d4e5dc" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="900" cy="220" r="18" fill="#3d8b6e" fillOpacity="0.7" />
      </svg>

      <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12">
        <p className="max-w-sm font-display text-2xl leading-snug text-mint/90 md:text-3xl">
          From first idea to operating company — with the systems to keep growing.
        </p>
      </div>
    </div>
  )
}
