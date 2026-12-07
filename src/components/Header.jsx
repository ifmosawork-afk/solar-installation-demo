import { useEffect, useRef, useState } from 'react'
import { Menu, Phone, X, ArrowRight } from 'lucide-react'
import Logo from './Logo.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { navLinks } from '../content/siteContent.js'
import { siteConfig, whatsappLink, phoneLink } from '../config/siteConfig.js'

export default function Header({ solid = false }) {
  const [scrolled, setScrolled] = useState(solid)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggleRef = useRef(null)

  // Header turns solid once the page scrolls past the hero's top edge.
  useEffect(() => {
    if (solid) return
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [solid])

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    if (solid || !('IntersectionObserver' in window)) return
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [solid])

  // Mobile menu: lock scroll, close on Escape.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solidUi = scrolled || open
  const linkBase = 'relative rounded-full px-4 py-2 text-[13px] font-semibold transition-colors'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-soft ${
        solidUi
          ? 'bg-white/95 shadow-[0_1px_0_rgb(15_23_42_/_0.06),0_12px_30px_-18px_rgb(15_23_42_/_0.35)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className={`container-page flex items-center justify-between transition-all duration-500 ${solidUi ? 'h-[72px]' : 'h-[84px]'}`}>
        <a href="/#home" aria-label={`${siteConfig.companyName} — home`} onClick={() => setOpen(false)}>
          <Logo tone={solidUi ? 'dark' : 'light'} />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = !solid && active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`${linkBase} ${
                      solidUi
                        ? isActive
                          ? 'text-navy'
                          : 'text-slate-500 hover:text-navy'
                        : isActive
                          ? 'text-white'
                          : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-gold transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={phoneLink}
            className={`hidden items-center gap-2 px-3 text-[13px] font-semibold xl:flex ${solidUi ? 'text-navy' : 'text-white'}`}
          >
            <Phone className="size-4 text-gold" aria-hidden="true" />
            {siteConfig.phone.display}
          </a>
          <a href="/#quote" className="btn-primary hidden px-5 py-3 text-xs sm:inline-flex">
            Get a Free Quote
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="grid size-11 place-items-center rounded-full bg-whatsapp text-white shadow-md transition hover:bg-whatsapp-deep lg:hidden"
          >
            <WhatsAppIcon className="size-5" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`grid size-11 place-items-center rounded-full border transition lg:hidden ${
              solidUi ? 'border-slate-200 text-navy hover:bg-slate-50' : 'border-white/30 text-white hover:bg-white/10'
            }`}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-100 bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex min-h-full flex-col py-6">
          <ul className="divide-y divide-slate-100">
            {navLinks.map((link, i) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between py-4 text-xl font-bold text-navy"
                  style={{ animation: `hero-in .5s var(--ease-out-soft) ${i * 50}ms both` }}
                >
                  {link.label}
                  <ArrowRight className="size-5 text-gold transition group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full py-4 text-sm"
            >
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
            <a href="/#quote" onClick={() => setOpen(false)} className="btn-primary w-full py-4">
              Get a Free Quote
            </a>
            <a href={phoneLink} className="btn w-full border border-slate-200 py-4 text-navy">
              <Phone className="size-4" aria-hidden="true" /> Call {siteConfig.phone.display}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
