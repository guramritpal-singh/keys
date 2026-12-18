import './ServiceGrid.css'
import { FobArt, SilverKeyArt, TagArt } from './TileArt.jsx'

const tiles = [
  { title: '24/7 Emergency Lockout Service', text: 'Locked out of your home, business or car? Call any time, day or night.' },
  { Art: SilverKeyArt },
  { title: 'Automotive Services', text: 'Car lockouts, replacement keys and fobs, transponder programming and ignition repair.' },
  { title: 'Commercial & Residential Locks', text: 'Rekeying, new locks and master key systems for homes, shops and offices.' },
  { Art: TagArt },
  { title: 'Safes & Deadbolts', text: 'Deadbolt installation and upgrades, plus safe opening and combination changes.' },
  { Art: FobArt },
  { title: 'Security Systems', text: 'Smart locks, keypad entry and access control to keep your property secure.' },
]

export default function ServiceGrid() {
  return (
    <section className="tiles" aria-label="Our services">
      {tiles.map(({ title, text, Art }) =>
        Art ? (
          <div key={Art.name} className="tile tile-art">
            <Art />
          </div>
        ) : (
          <article key={title} className="tile">
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ),
      )}
    </section>
  )
}
