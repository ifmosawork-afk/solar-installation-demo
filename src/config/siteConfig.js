/**
 * ============================================================================
 *  SITE CONFIGURATION — edit this one file to rebrand the whole website.
 * ============================================================================
 *
 *  Everything business-specific lives here: company name, logo, contact
 *  details, WhatsApp, brand colours, social links and SEO text. Every section
 *  of the site (and the page <title>/meta tags in index.html + 404.html) reads
 *  from this object, so a full rebrand takes a few minutes.
 *
 *  ⚠️  All contact values below are PLACEHOLDERS. Replace them before going
 *      live for a real company.
 */

export const siteConfig = {
  // ---------------------------------------------------------------------------
  // Company
  // ---------------------------------------------------------------------------
  companyName: 'YOUR COMPANY NAME',
  tagline: 'Solar Installation Specialists',
  shortDescription:
    'Residential and commercial solar installations designed to cut electricity costs and give homes and businesses in Kenya reliable, independent power.',

  // Logo: set `src` to an image in /public (e.g. '/logo.svg') to use your own
  // logo. Leave it as null to use the built-in sun-and-panel logo mark.
  logo: {
    src: null,
    alt: 'YOUR COMPANY NAME logo',
  },

  // ---------------------------------------------------------------------------
  // Contact details (PLACEHOLDERS — replace for each company)
  // ---------------------------------------------------------------------------
  phone: {
    display: '+254 700 000 000', // shown on the page
    href: '+254700000000', // used in tel: links (no spaces)
  },
  whatsapp: {
    // International format, digits only, no "+" or spaces. e.g. 254712345678
    number: '254700000000',
    display: '+254 700 000 000',
    message: 'Hello, I am interested in getting a quotation for solar panel installation.',
  },
  email: 'info@yourcompany.co.ke',
  location: {
    display: 'Kenya',
    detail: 'Serving homes and businesses across Kenya',
  },
  businessHours: [
    { days: 'Monday – Friday', hours: '8:00 AM – 5:00 PM' },
    { days: 'Saturday', hours: '9:00 AM – 1:00 PM' },
    { days: 'Sunday & Public Holidays', hours: 'Closed' },
  ],

  // ---------------------------------------------------------------------------
  // Social media — remove an entry (or set url to '') to hide its icon.
  // ---------------------------------------------------------------------------
  social: [
    { name: 'Facebook', url: 'https://www.facebook.com/' },
    { name: 'Instagram', url: 'https://www.instagram.com/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { name: 'X', url: 'https://x.com/' },
  ],

  // ---------------------------------------------------------------------------
  // Brand colours — applied site-wide as CSS variables at startup.
  // ---------------------------------------------------------------------------
  colors: {
    navy: '#0b1b33', // dark sections, headings
    navyDeep: '#06111f', // footer, deepest backgrounds
    navySoft: '#16294a', // cards on dark backgrounds
    gold: '#f2b322', // primary accent (buttons, highlights)
    goldDeep: '#d99a0b', // hover state for accent
    goldSoft: '#fdf4dc', // pale accent tint
  },

  // ---------------------------------------------------------------------------
  // SEO / sharing
  // ---------------------------------------------------------------------------
  siteUrl: 'https://solar-installation-demo.netlify.app',
  seo: {
    title: 'YOUR COMPANY NAME | Solar Panel Installation in Kenya',
    description:
      'Residential and commercial solar panel installation, battery storage, hybrid systems, solar water heating and maintenance in Kenya. Request a free, tailored solar quotation.',
    ogImage: '/img/hero.png',
  },
}

/** Pre-filled WhatsApp chat link, built from the config above. */
export const whatsappLink = (message = siteConfig.whatsapp.message) =>
  `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`

export const phoneLink = `tel:${siteConfig.phone.href}`
export const emailLink = `mailto:${siteConfig.email}`
