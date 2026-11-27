type LogoProps = {
  className?: string
  markClassName?: string
  showText?: boolean
  light?: boolean
}

export function Logo({ className = '', markClassName = '', showText = true, light = false }: LogoProps) {
  const text = light ? 'text-white' : 'text-navy'
  const sub = light ? 'text-gold' : 'text-gray-600'

  return (
    <span className={`flex min-w-0 items-center gap-3 ${className}`}>
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy shadow-[0_6px_18px_rgba(5,10,48,0.25)] ${markClassName}`}
        aria-hidden
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="32" fill="#050a30" />
          <circle cx="32" cy="32" r="28" fill="none" stroke="#ffbb03" strokeWidth="1.5" opacity="0.55" />
          <path
            d="M18.5 43.5V20.5h6.8l8.9 14.2V20.5H42v23H35.2L26.3 29.3v14.2H18.5z"
            fill="#ffbb03"
          />
          <path d="M20 46.5h24" stroke="#ffbb03" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </svg>
      </span>
      {showText && (
        <span className="min-w-0">
          <span className={`block font-heading text-[17px] font-bold leading-tight md:text-[19px] ${text}`}>
            Hira Corporation
          </span>
          <span className={`block text-[11px] font-semibold uppercase tracking-[0.14em] ${sub}`}>
            OEP #1061/RWP
          </span>
        </span>
      )}
    </span>
  )
}
