import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { siteConfig, whatsappLink, phoneLink, emailLink } from '../config/siteConfig.js'

export default function Contact() {
  const cards = [
    { icon: Phone, label: 'Call us', value: siteConfig.phone.display, href: phoneLink },
    {
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      value: siteConfig.whatsapp.display,
      href: whatsappLink(),
      external: true,
      accent: true,
    },
    { icon: Mail, label: 'Email us', value: siteConfig.email, href: emailLink },
    { icon: MapPin, label: 'Location', value: siteConfig.location.display, detail: siteConfig.location.detail },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title={`Talk to ${siteConfig.companyName}`}
          intro="Have a question about solar for your home or business? Reach out on whichever channel suits you best — our team is happy to help."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {cards.map(({ icon: Icon, label, value, detail, href, external, accent }, i) => {
              const inner = (
                <>
                  <span
                    className={`grid size-12 place-items-center rounded-2xl transition ${
                      accent ? 'bg-whatsapp text-white' : 'bg-navy text-gold group-hover:bg-gold group-hover:text-navy'
                    }`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="mt-6 block text-xs font-bold tracking-[0.16em] text-slate-500 uppercase">{label}</span>
                  <span className="mt-1.5 block text-lg font-bold break-words text-navy">{value}</span>
                  {detail && <span className="mt-1 block text-sm text-slate-500">{detail}</span>}
                  {href && (
                    <ArrowRight
                      className="absolute top-7 right-7 size-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-gold-deep"
                      aria-hidden="true"
                    />
                  )}
                </>
              )
              const cls =
                'group relative block h-full rounded-3xl border border-slate-200/80 bg-slate-50/60 p-7 transition duration-500 ease-out-soft'
              return (
                <li key={label} className="reveal" style={{ '--reveal-delay': `${i * 70}ms` }}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={`${cls} hover:-translate-y-1 hover:border-gold/50 hover:bg-white hover:shadow-[0_24px_50px_-30px_rgb(11_27_51_/_0.4)]`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="reveal flex flex-col rounded-3xl bg-navy p-8 text-white lg:col-span-4">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-gold">
              <Clock className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xs font-bold tracking-[0.16em] text-white/60 uppercase">Business hours</h3>
            <dl className="mt-4 divide-y divide-white/10">
              {siteConfig.businessHours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-white/70">{h.days}</dt>
                  <dd className="text-right font-semibold">{h.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-white/60">WhatsApp messages are welcome any time — we reply during business hours.</p>
          </div>
        </div>

        {/* Prominent contact CTA */}
        <div className="reveal relative mt-16 overflow-hidden rounded-[32px] bg-gold px-8 py-12 sm:px-14 sm:py-14">
          <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -top-20 -right-16 size-80 text-navy/[0.07]">
            <circle cx="100" cy="100" r="40" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="10" strokeLinecap="round">
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={i} x1="100" y1="22" x2="100" y2="44" transform={`rotate(${i * 30} 100 100)`} />
              ))}
            </g>
          </svg>
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="text-3xl leading-tight font-extrabold text-navy sm:text-4xl">
                Start saving with solar — request your free quote today.
              </h3>
              <p className="mt-3 text-lg text-navy/75">
                Speak to {siteConfig.companyName} about the right system for your home or business.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href="/#quote" className="btn-dark px-7 py-4">
                Get a Free Quote <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-white px-7 py-4 text-navy hover:-translate-y-0.5 hover:bg-gold-soft">
                <WhatsAppIcon className="size-5 text-whatsapp-deep" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
