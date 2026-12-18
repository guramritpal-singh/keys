export function SilverKeyArt() {
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f4f4" />
          <stop offset="0.5" stopColor="#b9bcc0" />
          <stop offset="1" stopColor="#4d5156" />
        </linearGradient>
      </defs>
      <g transform="rotate(45 150 150)">
        <path fill="url(#silver)" d="M112 30h76l22 70-18 34h-26v120l-16 24-16-20 12-16-12-14 12-16-12-14v-64h-26l-18-34z" />
        <rect x="134" y="48" width="32" height="24" rx="6" fill="#f1f1f1" />
        <path d="M156 140v108" stroke="#5c6065" strokeWidth="5" />
      </g>
    </svg>
  )
}

export function TagArt() {
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <circle cx="150" cy="115" r="82" fill="#222427" />
      <circle cx="150" cy="115" r="68" fill="none" stroke="#45484d" strokeWidth="3" />
      <circle cx="150" cy="70" r="16" fill="#f1f1f1" />
      <circle cx="150" cy="232" r="48" fill="none" stroke="#9a9da2" strokeWidth="9" />
      <rect x="138" y="190" width="24" height="24" rx="6" fill="#222427" />
    </svg>
  )
}

export function FobArt() {
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <rect x="80" y="30" width="140" height="240" rx="55" fill="#232427" />
      <rect x="90" y="40" width="120" height="220" rx="46" fill="none" stroke="#55585e" strokeWidth="2" strokeDasharray="6 5" />
      <rect x="112" y="100" width="76" height="130" rx="24" fill="#101113" stroke="#c9ccd0" strokeWidth="4" />
      <g fill="none" stroke="#e8e8e8" strokeWidth="4">
        <rect x="138" y="132" width="24" height="18" rx="3" />
        <path d="M142 132v-7a8 8 0 0 1 16 0v7" />
        <rect x="138" y="190" width="24" height="18" rx="3" />
        <path d="M142 190v-7a8 8 0 0 1 16 0" />
      </g>
    </svg>
  )
}
