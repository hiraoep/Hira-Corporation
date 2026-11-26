type Props = {
  eyebrow?: string
  title: string
  description?: string
  light?: boolean
}

export function SectionHeading({ eyebrow, title, description, light }: Props) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p
          className={`text-xs font-medium uppercase tracking-[0.22em] ${
            light ? 'text-moss' : 'text-forest'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl ${
          light ? 'text-mint' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${
            light ? 'text-mint/75' : 'text-stone'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
