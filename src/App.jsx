import { business, services } from './business.js'
import { KeyArt, Logo } from './Art.jsx'
import ServiceGrid from './ServiceGrid.jsx'
import WhyUs from './WhyUs.jsx'
import Footer from './Footer.jsx'

const links = [
  ...services.map(({ id, title }) => ({ id, title })),
  { id: 'about', title: 'About Us' },
  { id: 'contact', title: 'Contact' },
]

const telHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`

export default function App() {
  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">
          <Logo />
          <span>{business.name}</span>
        </a>
        <nav aria-label="Main">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.title}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <h1>{business.name}</h1>
          <KeyArt />
          <div className="hero-foot">
            <div>
              <h2>{business.name} 24/7</h2>
              <a className="button" href={telHref}>
                Call {business.phone}
              </a>
            </div>
            <p>Locked out or upgrading your security? We help at home, at work and on the road, day or night.</p>
          </div>
        </section>

        <ServiceGrid />
        <WhyUs />

        {services.map((service) => (
          <section key={service.id} id={service.id} className="band">
            <div>
              <h2>{service.title}</h2>
              <p>{service.intro}</p>
            </div>
            <ul>
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        <section id="about" className="band">
          <div>
            <h2>About Us</h2>
          </div>
          <p>
            {business.name} is a local locksmith serving homes, businesses and drivers. We explain the
            job and the price before we start.
          </p>
        </section>

        <section id="contact" className="band">
          <div>
            <h2>Contact</h2>
            <p>{business.hours}</p>
          </div>
          <address>
            <a href={telHref}>{business.phone}</a>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <span>{business.area}</span>
          </address>
        </section>
      </main>

      <Footer links={links} telHref={telHref} />
    </>
  )
}
