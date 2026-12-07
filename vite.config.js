import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { siteConfig } from './src/config/siteConfig.js'

/**
 * Replaces {{TOKENS}} in index.html / 404.html with values from
 * src/config/siteConfig.js so SEO + Open Graph tags stay in sync with the
 * single configuration file.
 */
function siteConfigHtml() {
  const ogImage = `${siteConfig.siteUrl}/.netlify/images?url=${siteConfig.seo.ogImage}&w=1200&h=630&fit=cover&fm=jpg&q=80`
  const tokens = {
    COMPANY_NAME: siteConfig.companyName,
    SEO_TITLE: siteConfig.seo.title,
    SEO_DESCRIPTION: siteConfig.seo.description,
    SITE_URL: siteConfig.siteUrl,
    OG_IMAGE: ogImage,
    THEME_COLOR: siteConfig.colors.navy,
    PHONE: siteConfig.phone.href,
    EMAIL: siteConfig.email,
    LOCATION: siteConfig.location.display,
  }
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.companyName,
    description: siteConfig.seo.description,
    url: `${siteConfig.siteUrl}/`,
    telephone: siteConfig.phone.href,
    email: siteConfig.email,
    image: ogImage,
    areaServed: siteConfig.location.display,
    address: { '@type': 'PostalAddress', addressCountry: 'KE' },
  }).replace(/</g, '\\u003c')
  const escape = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return {
    name: 'site-config-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace('{{JSON_LD}}', jsonLd)
          .replace(/\{\{([A-Z_]+)\}\}/g, (m, key) => (key in tokens ? escape(tokens[key]) : m))
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteConfigHtml()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
})
