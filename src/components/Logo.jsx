/**
 * CMD Badge — the site's signature mark.
 *
 * A geometric monogram inspired by automotive emblems: an angular
 * shield/hex outline rendered in a brushed-chrome gradient, with the
 * "CMD" initials set in Space Grotesk. Used in the navbar, footer,
 * and as a quiet motif elsewhere on the site.
 */
export default function Logo({ variant = 'full', className = '' }) {
  const Badge = (
    <svg
      viewBox="0 0 48 48"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="cmd-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f4f5f6" />
          <stop offset="45%" stopColor="#a7adb6" />
          <stop offset="100%" stopColor="#c9cdd3" />
        </linearGradient>
      </defs>
      <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11" fill="#0f1013" />
      <rect
        x="0.75"
        y="0.75"
        width="46.5"
        height="46.5"
        rx="11"
        fill="none"
        stroke="url(#cmd-chrome)"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M14 16 L24 11 L34 16 L34 27 C34 35 29 40.5 24 42.5 C19 40.5 14 35 14 27 Z"
        fill="none"
        stroke="url(#cmd-chrome)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="29"
        fontFamily="'Space Grotesk', sans-serif"
        fontWeight="700"
        fontSize="11.5"
        letterSpacing="0.5"
        fill="url(#cmd-chrome)"
        textAnchor="middle"
      >
        CMD
      </text>
    </svg>
  )

  if (variant === 'mark') return <span className={className}>{Badge}</span>

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      {Badge}
      <span className="flex flex-col leading-tight">
        <span className="font-display text-sm sm:text-base font-semibold tracking-wide text-silver-100">
          Chris&rsquo;s Mobile
        </span>
        <span className="font-mono text-[10px] sm:text-[11px] tracking-widest2 uppercase text-silver-400">
          Car Detailing
        </span>
      </span>
    </span>
  )
}
