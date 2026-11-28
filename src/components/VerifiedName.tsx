/** Facebook-style verified badge next to a leadership name. */
export function VerifiedBadge({ className = 'h-[1.05em] w-[1.05em]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`inline-block shrink-0 text-[#1877F2] ${className}`}
      aria-label="Verified"
      role="img"
    >
      <title>Verified</title>
      <path
        fill="currentColor"
        d="M12 2.04c-2.14 0-2.62.9-3.86 1.04C6.9 3.22 6.14 2.5 5.1 2.9 4.06 3.3 3.7 4.2 3.1 5.1c-.6.9-1.64 1.14-1.9 2.2-.26 1.06.4 1.86.4 3.9 0 2.04-.66 2.84-.4 3.9.26 1.06 1.3 1.3 1.9 2.2.6.9.96 1.8 2 2.2 1.04.4 1.8-.32 3.04-.18 1.24.14 1.72 1.04 3.86 1.04s2.62-.9 3.86-1.04c1.24-.14 2 .58 3.04.18 1.04-.4 1.4-1.3 2-2.2.6-.9 1.64-1.14 1.9-2.2.26-1.06-.4-1.86-.4-3.9 0-2.04.66-2.84.4-3.9-.26-1.06-1.3-1.3-1.9-2.2-.6-.9-.96-1.8-2-2.2-1.04-.4-1.8.32-3.04.18C14.62 2.94 14.14 2.04 12 2.04z"
      />
      <path
        fill="#fff"
        d="M10.12 15.66 6.7 12.24l1.4-1.4 2.02 2.02 5.06-5.06 1.4 1.4-6.46 6.46z"
      />
    </svg>
  )
}

export function VerifiedName({
  name,
  as: Tag = 'span',
  className = '',
  badgeClassName,
}: {
  name: string
  as?: 'span' | 'h2' | 'h3' | 'p'
  className?: string
  badgeClassName?: string
}) {
  return (
    <Tag className={`inline-flex items-center gap-1.5 ${className}`}>
      <span>{name}</span>
      <VerifiedBadge className={badgeClassName} />
    </Tag>
  )
}
