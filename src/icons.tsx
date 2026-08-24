type IconProps = { className?: string }

export function BoltIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 48" aria-hidden="true">
      <path d="M18 1 2 25h11L8 47l22-29H18l8-17Z" fill="currentColor" />
    </svg>
  )
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 34 24" aria-hidden="true">
      <path d="m4 3 9 9-9 9M17 3l9 9-9 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  )
}

export function CrownIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path d="m8 19 14 10 10-18 10 18 14-10-5 30H13L8 19Z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <path d="M14 54h36" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
