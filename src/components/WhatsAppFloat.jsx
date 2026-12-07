import { useEffect, useState } from 'react'
import { WhatsAppIcon } from './Icons.jsx'
import { whatsappLink } from '../config/siteConfig.js'

/** Floating WhatsApp button shown on every page. */
export default function WhatsAppFloat() {
  const [expanded, setExpanded] = useState(false)

  // Briefly show the "Chat with us" label once the visitor starts scrolling.
  useEffect(() => {
    let timer
    const onScroll = () => {
      if (window.scrollY > 500) {
        setExpanded(true)
        timer = setTimeout(() => setExpanded(false), 4500)
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(timer)
    }
  }, [])

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={() => setExpanded(false)}
      className="animate-wa-pulse group fixed right-5 bottom-24 z-[9999] flex h-14 items-center rounded-full bg-whatsapp pr-[15px] pl-[15px] text-white shadow-[0_14px_30px_-8px_rgb(37_211_102_/_0.6)] transition-colors hover:bg-whatsapp-deep sm:right-7 sm:bottom-24 sm:h-16 sm:pr-[18px] sm:pl-[18px]"
    >
      <WhatsAppIcon className="size-[26px] shrink-0 sm:size-7" />
      <span
        aria-hidden="true"
        className={`grid transition-[grid-template-columns,margin] duration-500 ease-out-soft ${
          expanded ? 'ml-2.5 grid-cols-[1fr]' : 'ml-0 grid-cols-[0fr]'
        }`}
      >
        <span className="overflow-hidden text-sm font-bold whitespace-nowrap">Chat with us</span>
      </span>
    </a>
  )
}
