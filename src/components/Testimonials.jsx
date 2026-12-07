import { Info, Quote as QuoteIcon, Star } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { testimonials } from '../content/siteContent.js'

// Set to false once the entries in siteContent.js are genuine customer reviews.
const isDemo = true

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="bg-white py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            id="testimonials-title"
            eyebrow="Testimonials"
            title="What customers say about switching to solar"
            align="center"
          />
          {isDemo && (
            <p className="reveal mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft px-4 py-2 text-xs font-bold tracking-[0.14em] text-navy uppercase">
              <Info className="size-4 text-gold-deep" aria-hidden="true" />
              Demo testimonials · sample content for illustration only
            </p>
          )}
        </div>

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li
              key={i}
              className={`reveal relative flex flex-col rounded-3xl p-8 sm:p-9 ${
                i === 1 ? 'bg-navy text-white lg:-translate-y-4' : 'bg-slate-50 ring-1 ring-slate-200/80'
              }`}
              style={{ '--reveal-delay': `${i * 90}ms` }}
            >
              {isDemo && (
                <span
                  className={`absolute top-6 right-6 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${
                    i === 1 ? 'bg-white/10 text-white/70' : 'bg-white text-slate-500 ring-1 ring-slate-200'
                  }`}
                >
                  Demo
                </span>
              )}
              <QuoteIcon className={`size-9 ${i === 1 ? 'text-gold' : 'text-gold-deep'}`} aria-hidden="true" />
              <div className="mt-5 flex gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className={`mt-4 flex-1 text-[17px] leading-relaxed ${i === 1 ? 'text-white/85' : 'text-slate-700'}`}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <footer className={`mt-8 flex items-center gap-4 border-t pt-6 ${i === 1 ? 'border-white/10' : 'border-slate-200'}`}>
                <span
                  aria-hidden="true"
                  className={`grid size-12 place-items-center rounded-full text-sm font-extrabold ${
                    i === 1 ? 'bg-gold text-navy' : 'bg-navy text-gold'
                  }`}
                >
                  {t.name
                    .split(' ')
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join('')}
                </span>
                <span>
                  <span className={`block font-bold ${i === 1 ? 'text-white' : 'text-navy'}`}>{t.name}</span>
                  <span className={`text-sm ${i === 1 ? 'text-white/60' : 'text-slate-500'}`}>{t.role}</span>
                </span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
