import { ArrowRight, CircleCheck } from 'lucide-react'
import { siteConfig } from '../config/siteConfig.js'
import { whyChooseUs } from '../content/siteContent.js'
import { cdn, srcSet } from '../lib/image.js'

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-navy py-24 text-white sm:py-32">
      {/* Fine panel-grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(255 255 255 / 0.6) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.6) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 80% 20%, black, transparent 65%)',
        }}
      />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="reveal relative lg:col-span-5">
          <div className="overflow-hidden rounded-[28px] ring-1 ring-white/10">
            <img
              src={cdn('why.png', 1080)}
              srcSet={srcSet('why.png', 1080)}
              sizes="(min-width: 1024px) 38vw, 100vw"
              alt="Two solar installers mounting a panel onto roof rails"
              loading="lazy"
              decoding="async"
              width="928"
              height="1152"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute right-4 -bottom-6 left-4 rounded-2xl bg-white p-5 text-navy shadow-2xl sm:right-auto sm:-left-6 sm:max-w-xs">
            <p className="text-xs font-bold tracking-[0.16em] text-gold-deep uppercase">Homes &amp; businesses</p>
            <p className="mt-1.5 text-[15px] leading-snug font-semibold">
              Every installation is planned around your property, energy use and budget.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow reveal [--eyebrow-color:var(--color-gold)]">Why Choose Us</p>
          <h2 id="why-title" className="reveal mt-4 text-3xl leading-[1.1] font-extrabold text-white sm:text-4xl lg:text-5xl">
            Why Choose <span className="text-gold">{siteConfig.companyName}</span>?
          </h2>
          <p className="reveal mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Switching to solar is a long-term investment. We focus on doing it properly — the right design, careful
            installation and support you can count on.
          </p>

          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {whyChooseUs.map((item, i) => (
              <li key={item.title} className="reveal flex gap-4" style={{ '--reveal-delay': `${i * 60}ms` }}>
                <CircleCheck className="mt-0.5 size-6 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <a href="/#quote" className="reveal btn-primary mt-12">
            Request a Free Quote <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
