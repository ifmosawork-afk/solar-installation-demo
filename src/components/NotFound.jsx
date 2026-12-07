import { ArrowLeft, ArrowRight } from 'lucide-react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import WhatsAppFloat from './WhatsAppFloat.jsx'
import { navLinks } from '../content/siteContent.js'

export default function NotFound() {
  return (
    <>
      <Header solid />
      <main id="main" className="relative overflow-hidden bg-white pt-[72px]">
        <div className="container-page grid min-h-[78vh] items-center gap-12 py-20 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Error 404</p>
            <h1 className="mt-4 text-4xl leading-[1.05] font-extrabold sm:text-6xl">
              This page is in the shade.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">
              The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved. Let&rsquo;s get you back into
              the sunshine.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="/" className="btn-dark">
                <ArrowLeft className="size-4" aria-hidden="true" /> Back to Home
              </a>
              <a href="/#quote" className="btn-primary">
                Get a Free Quote <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <nav aria-label="Helpful links" className="mt-12">
              <p className="text-xs font-bold tracking-[0.16em] text-slate-400 uppercase">Popular pages</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {navLinks.slice(1).map((l) => (
                  <li key={l.id}>
                    <a href={l.href} className="inline-block rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-navy transition hover:bg-gold">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
            <svg viewBox="0 0 400 360" className="w-full">
              <circle cx="290" cy="110" r="56" className="fill-gold/25" />
              <circle cx="290" cy="110" r="38" className="fill-gold" />
              <path d="M60 330 120 170h220l-60 160H60Z" className="fill-navy" />
              <g className="stroke-white/25" strokeWidth="3">
                <path d="M175 170 145 330M230 170 205 330M285 170 262 330M100 223h220M80 277h220" />
              </g>
              <text x="200" y="268" textAnchor="middle" className="fill-gold" style={{ font: '800 64px var(--font-sans)' }}>
                404
              </text>
            </svg>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
