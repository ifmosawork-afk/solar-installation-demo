# Solar Installation Company — Demo Website

A premium, conversion-focused website for a solar panel installation company in Kenya. It's built as a **reusable sales demo**: every company-specific detail is the placeholder **YOUR COMPANY NAME** and placeholder contact details, all controlled from one configuration file, so you can rebrand it for a prospect in minutes.

## What's on the site

A single, long-scroll business website with:

- Sticky header with a responsive mobile menu, a WhatsApp button and a "Get a Free Quote" call to action
- Full-width hero photo with headline, calls to action and trust indicators
- About / trust introduction with three feature cards
- Six Solar Solutions cards (residential, commercial, battery storage, hybrid, maintenance, water heating), each with a "Learn More" detail dialog that can pre-fill the quote form
- "Why Choose Us" section, a four-step installation process and a filterable project gallery with a lightbox
- Demo testimonials, clearly labelled as demo content
- A free quotation form with validation and a success message, using **Netlify Forms**
- Contact section, footer, a floating WhatsApp button on every page and a branded 404 page
- SEO title and description, Open Graph and Twitter tags, LocalBusiness structured data, a favicon, `robots.txt` and `sitemap.xml`

## Tech stack

- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Lucide icons
- Netlify: hosting, Netlify Forms (quote enquiries) and Netlify Image CDN (resized WebP photos)

## Customising for a company

1. **`src/config/siteConfig.js`** holds the company name, tagline, logo, phone, WhatsApp number and pre-filled message, email, location, business hours, social links, brand colours, site URL and SEO text. Every section, every WhatsApp link and the HTML `<head>` tags read from it.
2. **`src/content/siteContent.js`** holds the solution cards, gallery items, process steps, "why choose us" points and testimonials.
3. **Photos** are in `public/img/`. Replace a file with one of the same name, or change the filename in `siteContent.js`.
4. **Logo**: put a file in `public/` and set `logo.src` in the config, or leave it as `null` to use the built-in logo. To change the browser tab icon, replace `public/favicon.svg`.
5. **Testimonials**: replace the entries in `siteContent.js` with real reviews and set `isDemo = false` in `src/components/Testimonials.jsx` to remove the demo labels.

## Running locally

```bash
npm install
netlify dev        # recommended: serves the Image CDN and Forms like production
# or
npm run dev        # plain Vite (photos served via /.netlify/images won't load)
```

Deploying to Netlify works with no extra setup: `netlify.toml` sets the build command (`npm run build`) and the publish directory (`dist`). Quote requests appear in the Netlify dashboard under Forms → `quote-request`.
