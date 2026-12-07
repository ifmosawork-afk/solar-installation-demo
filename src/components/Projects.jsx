import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { gallery, galleryCategories } from '../content/siteContent.js'
import { cdn, srcSet } from '../lib/image.js'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null) // index into `items`
  const items = useMemo(
    () => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)),
    [filter],
  )

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-slate-50 py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="projects-title"
            eyebrow="Projects"
            title="Solar Projects & Installations"
            intro="A look at the types of systems we design and install — from family homes to commercial rooftops, battery storage and inverter equipment."
          />
          <div role="group" aria-label="Filter projects" className="reveal -mx-1 flex flex-wrap gap-2">
            {galleryCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                  filter === c
                    ? 'bg-navy text-white shadow-md'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-navy hover:ring-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid auto-rows-[240px] grid-cols-1 gap-4 sm:auto-rows-[260px] sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li
              key={item.image + filter}
              className={`group relative overflow-hidden rounded-3xl bg-navy ${
                item.wide && filter === 'All' ? 'sm:col-span-2' : ''
              }`}
              style={{ animation: `hero-in .6s var(--ease-out-soft) ${i * 50}ms both` }}
            >
              <img
                src={cdn(item.image, 1080)}
                srcSet={srcSet(item.image, 1440)}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition duration-700 ease-out-soft group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] text-gold uppercase">{item.category}</p>
                  <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  aria-label={`View larger: ${item.title}`}
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur transition after:absolute after:inset-0 after:content-[''] group-hover:bg-gold group-hover:text-navy"
                >
                  <Expand className="size-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-slate-400">
          Representative images of residential and commercial solar installations.
        </p>
      </div>

      <Lightbox items={items} index={lightbox} setIndex={setLightbox} />
    </section>
  )
}

function Lightbox({ items, index, setIndex }) {
  const ref = useRef(null)
  const open = index !== null
  const item = open ? items[index] : null

  const step = useCallback(
    (dir) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length, setIndex],
  )

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, step])

  return (
    <dialog
      ref={ref}
      onClose={() => setIndex(null)}
      onClick={(e) => e.target === ref.current && setIndex(null)}
      aria-label="Project image viewer"
      className="m-auto max-h-none w-full max-w-none bg-transparent p-4 sm:p-8"
    >
      {item && (
        <figure className="relative mx-auto max-w-6xl">
          <img
            src={cdn(item.image, 1920)}
            alt={item.title}
            className="max-h-[78dvh] w-full rounded-2xl object-contain"
          />
          <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
            <span>
              <span className="block text-[11px] font-bold tracking-[0.16em] text-gold uppercase">{item.category}</span>
              <span className="text-lg font-bold">{item.title}</span>
            </span>
            <span className="flex gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="grid size-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition hover:bg-white/20">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="grid size-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition hover:bg-white/20">
                <ChevronRight className="size-5" />
              </button>
              <button type="button" onClick={() => setIndex(null)} aria-label="Close image viewer" className="grid size-11 place-items-center rounded-full bg-gold text-navy transition hover:bg-gold-deep">
                <X className="size-5" />
              </button>
            </span>
          </figcaption>
        </figure>
      )}
    </dialog>
  )
}
