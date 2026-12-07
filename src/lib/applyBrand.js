import { siteConfig } from '../config/siteConfig.js'

const map = {
  navy: '--color-navy',
  navyDeep: '--color-navy-deep',
  navySoft: '--color-navy-soft',
  gold: '--color-gold',
  goldDeep: '--color-gold-deep',
  goldSoft: '--color-gold-soft',
}

/** Push the brand colours from siteConfig into the CSS custom properties. */
export function applyBrand() {
  const root = document.documentElement
  Object.entries(map).forEach(([key, cssVar]) => {
    const value = siteConfig.colors?.[key]
    if (value) root.style.setProperty(cssVar, value)
  })
}
