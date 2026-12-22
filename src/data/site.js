// Central site configuration.
// Visible brand: VENTURA. Legal name: Ventura Exports (footer / legal / contact).

export const site = {
  name: 'Ventura',
  legalName: 'Ventura Exports',
  domain: 'venturaexports.in',
  url: 'https://www.venturaexports.in',
  tagline: 'Indian Textile Sourcing. Global Supply.',
  label: '5+ years · Indian sourcing · Global supply',
  experience: '5+ years',
  descriptionShort:
    'Ventura Exports is an India-based textile supply and export company specialising in cotton yarn, polyester yarn, blended yarn, fabrics and precision weaving accessories for international markets.',
  positioning: 'Ventura Exports — Indian Textile Sourcing. Global Supply.',
  summary:
    'An India-based textile sourcing and export business connecting international buyers with Indian manufacturers.',
}

export const contact = {
  email: 'tanish@venturaexports.in',
  whatsappHref: 'https://wa.me/918160959023',
  location: 'Gujarat, India',
  website: 'venturaexports.in',
  hours: 'Monday–Saturday, 10:00–19:00 IST',
}

export const nav = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Yarns', to: '/yarns' },
  { label: 'Fabrics', to: '/fabrics' },
  { label: 'Weaving Accessories', to: '/weaving-accessories' },
  { label: 'Contact', to: '/contact' },
]

export const footerNav = [
  {
    heading: 'Products',
    links: [
      { label: 'Cotton Yarn', to: '/yarns' },
      { label: 'Polyester Yarn', to: '/yarns' },
      { label: 'Blended Yarn', to: '/yarns' },
      { label: 'Speciality Yarns', to: '/yarns' },
      { label: 'Fabrics', to: '/fabrics' },
      { label: 'Weaving Accessories', to: '/weaving-accessories' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Quality & Packaging', to: '/quality-packaging' },
      { label: 'Our Approach', to: '/quality-packaging', state: { scrollTo: 'approach' } },
      { label: 'Contact', to: '/contact' },
    ],
  },
]
