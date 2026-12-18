import { useRef, useState } from 'react'
import { business } from './business.js'
import { Logo } from './Art.jsx'

const policies = ['Accessibility Statement', 'Privacy Policy', 'Terms & Conditions']

const socials = [
  { name: 'Facebook', url: business.social.facebook, mark: <text x="20" y="31" fontSize="30">f</text> },
  { name: 'LinkedIn', url: business.social.linkedin, mark: <text x="20" y="28" fontSize="22">in</text> },
  {
    name: 'Yelp',
    url: business.social.yelp,
    mark: <path d="M20 9v9M20 22v9M10 15l8 4M30 15l-8 4M11 27l7-5M29 27l-7-5" stroke="#fff" strokeWidth="4" strokeLinecap="round" />,
  },
]

export default function Footer({ links, telHref }) {
  const dialog = useRef(null)
  const [policy, setPolicy] = useState('')

  const openPolicy = (title) => {
    setPolicy(title)
    dialog.current.showModal()
  }

  return (
    <footer className="footer">
      <div className="footer-brand">
        <a className="brand" href="#top">
          <Logo />
          <span>{business.name}</span>
        </a>
        <div className="follow">
          <span>Follow Us</span>
          {socials.map(({ name, url, mark }) => (
            // Icons become links once a profile URL is set in business.js.
            <a key={name} href={url || undefined} aria-label={name} title={name} target="_blank" rel="noreferrer">
              <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="20" r="20" />
                <g fill="#fff" fontWeight="700" textAnchor="middle">{mark}</g>
              </svg>
            </a>
          ))}
        </div>
      </div>

      <nav className="footer-col" aria-label="Footer">
        {links.map((link) => (
          <a key={link.id} href={`#${link.id}`}>
            {link.title}
          </a>
        ))}
      </nav>

      <div className="footer-col">
        {policies.map((title) => (
          <button key={title} type="button" onClick={() => openPolicy(title)}>
            {title}
          </button>
        ))}
      </div>

      <div className="footer-col">
        <span>Email</span>
        <a className="underline" href={`mailto:${business.email}`}>{business.email}</a>
      </div>

      <div className="footer-col">
        <span>Phone</span>
        <a className="underline" href={telHref}>{business.phone}</a>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} by {business.name}.
      </p>

      <dialog ref={dialog} aria-labelledby="policy-title">
        <h2 id="policy-title">{policy}</h2>
        <p>This page has not been written yet. Contact us at {business.email} with any questions.</p>
        <form method="dialog">
          <button type="submit">Close</button>
        </form>
      </dialog>
    </footer>
  )
}
