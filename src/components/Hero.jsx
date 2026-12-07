import { ArrowRight, Building2, House, ShieldCheck } from 'lucide-react'
import { siteConfig, whatsappLink } from '../config/siteConfig.js'
import { cdn, srcSet } from '../lib/image.js'
import { WhatsAppIcon } from './Icons.jsx'

const trust = [
  { icon: House, label: 'Residential Solar Solutions' },
  { icon: Building2, label: 'Commercial Solar Installations' },
  { icon: ShieldCheck, label: 'Professional Installation' },
]

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy">
      <img
        src={cdn('hero.png', 1920)}
        srcSet={srcSet('hero.png')}
        sizes="100vw"
        alt="Modern family home with black solar panels installed across its roof"
        fetchPriority="high"
        decoding="async"
        className="animate-hero-zoom absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      {/* Legibility scrims */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/90 via-navy/65 to-navy/5" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-navy-deep/60 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-navy-deep/80 to-transparent" />

      <div className="container-page flex min-h-[100svh] flex-col justify-end pt-32 pb-10 sm:pb-14 lg:min-h-[94vh]">
        <div className="max-w-2xl pb-10 lg:pb-16">
          <p className="animate-hero-in inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            {siteConfig.companyName} · Solar Installers in {siteConfig.location.display}
          </p>
          <h1
            id="hero-title"
            className="animate-hero-in mt-6 text-[2.6rem] leading-[1.04] font-extrabold text-white sm:text-6xl lg:text-[4.4rem]"
            style={{ animationDelay: '120ms' }}
          >
            Power Your Future With <span className="text-gold">Smarter Solar</span> Energy.
          </h1>
          <p
            className="animate-hero-in mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
            style={{ animationDelay: '240ms' }}
          >
            Reliable solar panel installations designed to reduce electricity costs, improve energy independence and
            power your home or business.
          </p>
          <div className="animate-hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '360ms' }}>
            <a href="/#quote" className="btn-primary px-7 py-4">
              Get a Free Quote <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="/#solutions" className="btn-ghost-light px-7 py-4">
              Explore Our Solutions
            </a>
          </div>
        </div>

        <div
          className="animate-hero-in flex flex-col gap-4 border-t border-white/15 pt-6 lg:flex-row lg:items-end lg:justify-between"
          style={{ animationDelay: '520ms' }}
        >
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6 lg:flex lg:gap-10">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm font-semibold text-white">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/30">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-3 rounded-2xl bg-white/10 p-3 pr-5 text-left text-white ring-1 ring-white/15 backdrop-blur-md transition hover:bg-white/15 lg:flex"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-whatsapp">
              <WhatsAppIcon className="size-5" />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-bold">Prefer to chat?</span>
              <span className="text-white/70">Message us on WhatsApp</span>
            </span>
            <ArrowRight className="size-4 text-gold transition group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
