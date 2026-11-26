type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light,
}: Props) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p
          className={`text-[12px] font-semibold uppercase tracking-[0.18em] ${
            light ? 'text-gold' : 'text-blue'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 font-heading text-[32px] font-extrabold uppercase leading-tight tracking-tight md:text-[42px] ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[15px] leading-relaxed md:text-[17px] ${
            light ? 'text-white/70' : 'text-gray-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
