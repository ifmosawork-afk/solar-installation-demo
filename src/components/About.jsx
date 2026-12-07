import { HardHat, ShieldCheck, Users, ArrowRight } from 'lucide-react'
import { siteConfig } from '../config/siteConfig.js'
import { cdn, srcSet } from '../lib/image.js'

const features = [
  {
    icon: HardHat,
    title: 'Expert Installation',
    text: 'Professional solar installation tailored to your property and energy requirements.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Solar Solutions',
    text: 'Quality solar systems designed for dependable performance.',
  },
  {
    icon: Users,
    title: 'Customer-Focused Service',
    text: 'Guidance and support throughout your solar journey.',
  },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-white py-24 sm:py-32">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow reveal">About Us</p>
            <h2 id="about-title" className="reveal mt-4 text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-5xl">
              Your Trusted Solar Energy Partner
            </h2>
            <p className="reveal mt-6 text-lg leading-relaxed text-slate-600">
              At <strong className="font-bold text-navy">{siteConfig.companyName}</strong>, we help homeowners and
              businesses make the transition to reliable, affordable solar energy. From consultation and system design
              to professional installation, we make switching to solar simple.
            </p>
            <div className="reveal mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="/#quote" className="btn-dark">
                Book a Consultation <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a href="/#process" className="group inline-flex items-center gap-2 text-sm font-bold text-navy">
                See how it works
                <ArrowRight className="size-4 text-gold-deep transition group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="reveal relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] shadow-2xl shadow-navy/15">
              <img
                src={cdn('g1.png', 1080)}
                srcSet={srcSet('g1.png', 1440)}
                sizes="(min-width: 1024px) 45vw, 100vw"
                alt="Residential home with tilted solar panels on its flat roof"
                loading="lazy"
                decoding="async"
                width="1200"
                height="896"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 left-6 hidden max-w-[260px] rounded-2xl bg-navy p-5 text-white shadow-xl sm:block">
              <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase">From first call to switch-on</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                One team handles consultation, design, installation and aftercare.
              </p>
            </div>
            <div aria-hidden="true" className="absolute -top-5 -right-5 -z-10 hidden size-40 rounded-[28px] bg-gold-soft lg:block" />
          </div>
        </div>

        <ul className="mt-24 grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="reveal group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50/60 p-8 transition duration-500 ease-out-soft hover:-translate-y-1 hover:border-gold/50 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgb(11_27_51_/_0.35)]"
              style={{ '--reveal-delay': `${i * 80}ms` }}
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-navy text-gold transition duration-500 group-hover:bg-gold group-hover:text-navy">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-7 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              <span aria-hidden="true" className="absolute top-8 right-8 text-sm font-bold text-slate-300">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
