export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#1a6b4a" />
      <circle cx="18" cy="15" r="5" fill="white" fillOpacity="0.95" />
      <path
        d="M10 26c1.8 2.2 4.5 3.5 8 3.5s6.2-1.3 8-3.5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
    </svg>
  )
}
