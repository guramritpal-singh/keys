// Edit business details here. Phone, email and service area are PLACEHOLDERS.
export const business = {
  name: 'Jesse’s Lock and Key',
  phone: '(555) 010-0123',
  email: 'service@example.com',
  area: 'Your city and surrounding areas',
  hours: 'Open 24 hours, 7 days a week',
  // Add your profile links to make the footer icons clickable.
  social: { facebook: '', linkedin: '', yelp: '' },
}

export const services = [
  {
    id: 'residential',
    title: 'Residential',
    intro: 'Help for houses, apartments and condos.',
    items: ['Home lockouts', 'Lock rekeying', 'Deadbolt installation', 'Smart lock setup'],
  },
  {
    id: 'commercial',
    title: 'Commercial',
    intro: 'Security for shops, offices and rental properties.',
    items: ['Business lockouts', 'Master key systems', 'Access control', 'Panic bar hardware'],
  },
  {
    id: 'automotive',
    title: 'Automotive',
    intro: 'Roadside help when your keys let you down.',
    items: ['Car lockouts', 'Key and fob replacement', 'Transponder programming', 'Ignition repair'],
  },
]

export const telHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`
