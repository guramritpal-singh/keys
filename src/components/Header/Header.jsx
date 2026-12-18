import Brand from '../Brand'
import { navLinks } from '../../data/navigation.js'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <Brand />
      <nav className="header__nav" aria-label="Main">
        {navLinks.map(({ id, title }) => (
          <a key={id} href={`#${id}`}>
            {title}
          </a>
        ))}
      </nav>
    </header>
  )
}
