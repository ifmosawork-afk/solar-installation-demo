import { siteConfig } from '../config/siteConfig.js'

/** Built-in sun-over-panel mark, used when siteConfig.logo.src is not set. */
export function LogoMark({ className = 'size-10' }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect width="48" height="48" rx="13" className="fill-navy" />
      <circle cx="24" cy="19" r="6.2" className="fill-gold" />
      <g className="stroke-gold" strokeWidth="2.2" strokeLinecap="round">
        <path d="M24 7.5v2.6M13.2 12l1.9 1.8M34.8 12l-1.9 1.8M10.5 21h2.6M34.9 21h2.6" />
      </g>
      <path d="M11 39.5 15.2 29h17.6L37 39.5H11Z" fill="#fff" />
      <path
        d="M17.7 29l-1.4 10.5M24 29v10.5M30.3 29l1.4 10.5M13.2 34.2h21.6"
        className="stroke-navy"
        strokeWidth="1.6"
      />
    </svg>
  )
}

export default function Logo({ tone = 'dark', className = '' }) {
  const { logo, companyName, tagline } = siteConfig
  const text = tone === 'light' ? 'text-white' : 'text-navy'
  const sub = tone === 'light' ? 'text-white/60' : 'text-slate-500'

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      {logo?.src ? (
        <img src={logo.src} alt={logo.alt} className="h-10 w-auto" />
      ) : (
        <LogoMark className="size-10 shrink-0 drop-shadow-sm" />
      )}
      <span className="flex flex-col leading-none">
        <span className={`text-[13px] font-extrabold tracking-[0.06em] sm:text-[15px] ${text} transition-colors`}>
          {companyName}
        </span>
        <span className={`mt-1 hidden text-[10px] font-semibold min-[400px]:block tracking-[0.2em] uppercase ${sub} transition-colors`}>
          {tagline}
        </span>
      </span>
    </span>
  )
}
