import { services } from './business.js'

export const navLinks = [
  ...services.map(({ id, title }) => ({ id, title })),
  { id: 'about', title: 'About Us' },
  { id: 'contact', title: 'Contact' },
]
