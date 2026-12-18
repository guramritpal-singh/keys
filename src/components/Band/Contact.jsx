import Band from './Band.jsx'
import { business, telHref } from '../../data/business.js'

export default function Contact() {
  return (
    <Band id="contact" title="Contact" intro={business.hours}>
      <address>
        <a href={telHref}>{business.phone}</a>
        <a href={`mailto:${business.email}`}>{business.email}</a>
        <span>{business.area}</span>
      </address>
    </Band>
  )
}
