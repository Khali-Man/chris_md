/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG
 * ─────────────────────────────────────────────────────────────
 *  Central place for business details. Update the values below —
 *  every component (Navbar, Hero, Contact, Footer, etc.) reads
 *  from this file, so a change here updates the whole site.
 *
 *  TODO: Replace PHONE and EMAIL with real details.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  businessName: "Chris's Mobile Car Detailing Services",
  shortName: 'CMD',
  tagline: 'Premium mobile detailing, brought to your door.',

  // TODO: replace with real phone number
  phone: {
    display: '0475 775 392',
    href: 'tel:+61475775392',
  },

  // TODO: replace with real email address
  email: 'hello@cmdetailing.com.au',

  address: {
    line1: '12 Cameray St',
    suburb: 'East Devonport',
    state: 'TAS',
    postcode: '7310',
    country: 'Australia',
    full: '12 Cameray St, East Devonport TAS 7310, Australia',
  },

  serviceArea: {
    headline: 'North-West Tasmania',
    description:
      "Based in East Devonport, Chris travels across North-West Tasmania — from Wynyard and Burnie to Latrobe, Devonport and Port Sorell — bringing the full detailing studio experience straight to your driveway.",
    towns: ['Devonport', 'East Devonport', 'Latrobe', 'Port Sorell', 'Burnie', 'Wynyard', 'Ulverstone', 'Spreyton'],
  },

  hours: [
    { day: 'Monday – Friday', time: '7:30 AM – 5:30 PM' },
    { day: 'Saturday', time: '8:00 AM – 4:00 PM' },
    { day: 'Sunday', time: 'By appointment' },
  ],

  social: {
    facebook: '#',
    instagram: '#',
  },

  // Embedded Google Map (place query based on the business address)
  mapEmbedSrc:
    'https://www.google.com/maps?q=Chris%27s+car+mobile+detailing+services,+12+Cameray+St,+East+Devonport+TAS+7310,+Australia&output=embed',

  mapLink: 'https://maps.app.goo.gl/FauBSSWwV2pR87tx6',

  rating: {
    value: 5.0,
    count: 5,
  },
}
