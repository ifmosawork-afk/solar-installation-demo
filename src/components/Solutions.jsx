import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { iconMap, WhatsAppIcon } from './Icons.jsx'
import { solutions } from '../content/siteContent.js'
import { whatsappLink } from '../config/siteConfig.js'
import { cdn, srcSet } from '../lib/image.js'

export default function Solutions({ onRequestQuote }) {
  const [selected, setSelected] = useState(null)

  return (
    <section id="solutions" aria-labelledby="solutions-title" className="bg-slate-50 py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="solutions-title"
            eyebrow="Solar Solutions"
            title="Solar systems designed around the way you use power"
            intro="Whether you want lower bills, backup during outages or full energy independence, we design and install the right system for your home or business."
          />
          <a href="/#quote" className="reveal btn-dark shrink-0 self-start lg:self-auto">
            Get a Free Quote <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <li
                key={s.id}
                className="reveal group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgb(15_23_42_/_0.06)] ring-1 ring-slate-200/70 transition duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(11_27_51_/_0.45)]"
                style={{ '--reveal-delay': `${(i % 3) * 90}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={cdn(s.image, 768)}
                    srcSet={srcSet(s.image, 1080)}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    alt={s.title}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="896"
                    className="aspect-[16/11] w-full object-cover transition duration-700 ease-out-soft group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-xl bg-white/95 text-navy shadow-md backdrop-blur">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate-600">{s.short}</p>
                  <button
                    type="button"
                    onClick={() => setSelected(s)}
                    className="mt-6 inline-flex items-center gap-2 self-start text-sm font-bold text-navy after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-4"
                    aria-haspopup="dialog"
                  >
                    <span className="border-b-2 border-gold pb-0.5">Learn More</span>
                    <span className="sr-only"> about {s.title}</span>
                    <ArrowUpRight
                      className="size-4 text-gold-deep transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <SolutionDialog
        solution={selected}
        onClose={() => setSelected(null)}
        onRequestQuote={(title) => {
          onRequestQuote(title)
          setSelected(null)
          // Wait for the dialog to close before scrolling.
          requestAnimationFrame(() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' }))
        }}
      />
    </section>
  )
}

function SolutionDialog({ solution, onClose, onRequestQuote }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (solution && !dialog.open) dialog.showModal()
    if (!solution && dialog.open) dialog.close()
  }, [solution])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="solution-dialog-title"
      className="m-auto w-[min(920px,calc(100%-2rem))] max-h-[calc(100dvh-2rem)] overflow-hidden rounded-3xl bg-white p-0 text-slate-600 shadow-2xl"
    >
      {solution && (
        <div className="grid max-h-[calc(100dvh-2rem)] overflow-y-auto md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-56 md:min-h-full">
            <img
              src={cdn(solution.image, 900)}
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent md:hidden" aria-hidden="true" />
          </div>
          <div className="p-7 sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow">Solar Solution</p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="-mt-2 -mr-2 grid size-10 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-navy"
              >
                <X className="size-5" />
              </button>
            </div>
            <h3 id="solution-dialog-title" className="mt-3 text-2xl font-extrabold sm:text-3xl">
              {solution.title}
            </h3>
            <p className="mt-4 leading-relaxed">{solution.short}</p>
            <p className="mt-6 rounded-2xl bg-gold-soft px-4 py-3 text-sm text-navy">
              <strong className="font-bold">Ideal for:</strong> {solution.idealFor}
            </p>
            <h4 className="mt-7 text-sm font-bold tracking-wide uppercase">What&rsquo;s included</h4>
            <ul className="mt-4 space-y-3">
              {solution.includes.map((item) => (
                <li key={item} className="flex gap-3 text-[15px]">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-navy text-gold">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onRequestQuote(solution.title)} className="btn-primary">
                Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <a
                href={whatsappLink(`Hello, I am interested in ${solution.title.toLowerCase()}. Could I get a quotation?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-slate-200 text-navy hover:border-whatsapp hover:text-whatsapp-deep"
              >
                <WhatsAppIcon className="size-4" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
