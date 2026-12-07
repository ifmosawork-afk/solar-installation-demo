import { ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { iconMap } from './Icons.jsx'
import { processSteps } from '../content/siteContent.js'

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-white py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="process-title"
          eyebrow="Our Installation Process"
          title="Going solar in four clear steps"
          intro="A straightforward process from the first conversation to the day your system starts generating power."
          align="center"
        />

        <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {/* Connecting line (desktop) */}
          <span
            aria-hidden="true"
            className="absolute top-10 right-[12.5%] left-[12.5%] hidden h-px bg-[repeating-linear-gradient(90deg,var(--color-gold)_0_8px,transparent_8px_16px)] lg:block"
          />
          {processSteps.map((step, i) => {
            const Icon = iconMap[step.icon]
            const last = i === processSteps.length - 1
            return (
              <li
                key={step.number}
                className="reveal group relative flex flex-col items-center px-6 text-center"
                style={{ '--reveal-delay': `${i * 110}ms` }}
              >
                <span
                  className={`relative z-10 grid size-20 place-items-center rounded-full ring-8 ring-white transition duration-500 ease-out-soft group-hover:scale-105 ${
                    last ? 'bg-gold text-navy' : 'bg-navy text-gold'
                  }`}
                >
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <span className="mt-7 text-sm font-extrabold tracking-[0.2em] text-gold-deep">{step.number}</span>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 max-w-[16rem] leading-relaxed text-slate-600">{step.text}</p>
              </li>
            )
          })}
        </ol>

        <div className="reveal mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gold-soft px-8 py-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-lg font-bold text-navy">Step one starts with a free conversation.</p>
            <p className="mt-1 text-slate-600">Tell us about your property and we&rsquo;ll take it from there.</p>
          </div>
          <a href="/#quote" className="btn-dark shrink-0">
            Start My Consultation <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
