# AGENTS.md

## Project
A reusable demo website for a solar installation company in Kenya. All branding uses the placeholder "YOUR COMPANY NAME". It's a static React SPA (Vite + Tailwind v4) on Netlify, with no server code.

## Key files & directories
- `src/config/siteConfig.js`: **the single source of truth** for company details, contact info, the WhatsApp number and message, brand colours, social links and SEO. Don't hard-code company data anywhere else. Use `whatsappLink()`, `phoneLink` and `emailLink` from this file.
- `src/content/siteContent.js`: non-company content (nav links, solutions, gallery, process steps, why-choose-us points, demo testimonials). Icons are referenced by name and resolved through `iconMap` in `src/components/Icons.jsx`.
- `src/components/`: one component per page section, plus `Header`, `Footer`, `WhatsAppFloat`, `Logo`, `SectionHeading` and `NotFound`.
- `src/lib/image.js`: Netlify Image CDN URL and `srcSet` helpers. Always reference photos with `cdn()` or `srcSet()`, never `/img/...` directly.
- `src/lib/applyBrand.js`: copies `siteConfig.colors` into the CSS variables (`--color-navy`, `--color-gold`, …) at startup.
- `src/index.css`: Tailwind theme tokens (defaults mirror the config colours), button and eyebrow utilities, and the reveal animations.
- `index.html` / `404.html`: two Vite entry points (`src/main.jsx`, `src/not-found.jsx`). Their `{{TOKENS}}` are filled in from `siteConfig` by the `siteConfigHtml` plugin in `vite.config.js`.
- `public/__forms.html`: the static Netlify Forms definition for the React quote form. **If you change a field in `Quote.jsx`, update this file to match.**
- `public/img/`: original photos, generated for this demo.

## Conventions & non-obvious decisions
- Navigation uses hash anchors written as `/#section` so the links also work from the 404 page. Section ids are `home`, `about`, `solutions`, `process`, `projects`, `quote` and `contact`.
- Scroll reveals: add the `reveal` class. Stagger with `style={{ '--reveal-delay': '80ms' }}`. Reveals use a keyframe animation rather than a transition, so they don't conflict with hover transitions (Tailwind v4 hover uses the separate `translate` and `scale` properties).
- Custom Tailwind classes are defined with `@utility` (Tailwind v4), not `@layer components`.
- Eyebrow colour on dark backgrounds: `[--eyebrow-color:var(--color-gold)]`.
- The quote form POSTs URL-encoded data to `/__forms.html`. Netlify Forms doesn't accept JSON.
- Testimonials are deliberately labelled as demo content (`isDemo` in `Testimonials.jsx`). Don't present fictional reviews as real, and don't invent certifications, awards, statistics or addresses.
- Brand icons (WhatsApp and social) are inline SVGs in `Icons.jsx`, because this Lucide version has no brand icons.
