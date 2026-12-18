export function Logo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <circle cx="18" cy="18" r="16" />
      <circle cx="15" cy="15" r="5" />
      <path d="M19 19l10 10M24 24l-3 3" />
    </svg>
  )
}

export function KeyArt() {
  return (
    <svg className="key" viewBox="0 0 200 420" aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1c1" />
          <stop offset="0.5" stopColor="#d9a441" />
          <stop offset="1" stopColor="#8a5a17" />
        </linearGradient>
      </defs>
      <path
        fill="url(#brass)"
        fillRule="evenodd"
        d="M100 8a84 84 0 0 1 36 160l-10 8v24h-8v180l-18 28-18-22v-22l14-14-14-14v-18l18-16-18-18v-22l14-14-14-14v-34h-8v-24l-10-8A84 84 0 0 1 100 8zm0 34a28 28 0 1 0 0 56 28 28 0 0 0 0-56z"
      />
      <circle cx="100" cy="92" r="72" fill="none" stroke="#fff6d8" strokeOpacity="0.45" strokeWidth="3" />
      <path d="M106 212v158" stroke="#7a4d10" strokeOpacity="0.55" strokeWidth="6" />
    </svg>
  )
}
