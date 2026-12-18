import { business } from '../../data/business.js'
import './Brand.css'

export default function Brand() {
  return (
    <a className="brand" href="#top">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        <circle cx="18" cy="18" r="16" />
        <circle cx="15" cy="15" r="5" />
        <path d="M19 19l10 10M24 24l-3 3" />
      </svg>
      <span>{business.name}</span>
    </a>
  )
}
