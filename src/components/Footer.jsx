import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo.jsx'
import { SocialIcon, WhatsAppIcon } from './Icons.jsx'
import { navLinks, solutions } from '../content/siteContent.js'
import { siteConfig, whatsappLink, phoneLink, emailLink } from '../config/siteConfig.js'

export default function Footer() {
  const year = new Date().getFullYear()
  const social = siteConfig.social.filter((s) => s.url)

  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="container-page grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <a href="/#home" aria-label={`${siteConfig.companyName} — back to top`}>
            <Logo tone="light" />
          </a>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{siteConfig.shortDescription}</p>
          {social.length > 0 && (
            <ul className="mt-7 flex gap-2.5">
              {social.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.companyName} on ${s.name}`}
                    className="grid size-10 place-items-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition hover:bg-gold hover:text-navy"
                  >
                    <SocialIcon name={s.name} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Company</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={l.href} className="transition hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/#quote" className="transition hover:text-gold">
                Free Quote
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Solar Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {solutions.map((s) => (
              <li key={s.id}>
                <a href="/#solutions" className="transition hover:text-gold">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={phoneLink} className="flex items-start gap-3 transition hover:text-gold">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" /> {siteConfig.phone.display}
              </a>
            </li>
            <li>
              <a href={emailLink} className="flex items-start gap-3 break-all transition hover:text-gold">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" /> {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" /> {siteConfig.location.display}
            </li>
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-7 px-5 py-3 text-xs"
          >
            <WhatsAppIcon className="size-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.companyName}. All rights reserved.
          </p>
          <p className="text-white/50">Solar installation services in {siteConfig.location.display}.</p>
        </div>
      </div>
    </footer>
  )
}
