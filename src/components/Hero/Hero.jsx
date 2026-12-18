import { business, telHref } from '../../data/business.js'
import KeyArt from './KeyArt.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="hero__title">{business.name}</h1>
      <KeyArt />
      <div className="hero__foot">
        <div>
          <h2>{business.name} 24/7</h2>
          <a className="hero__cta" href={telHref}>
            Call {business.phone}
          </a>
        </div>
        <p>Locked out or upgrading your security? We help at home, at work and on the road, day or night.</p>
      </div>
    </section>
  )
}
