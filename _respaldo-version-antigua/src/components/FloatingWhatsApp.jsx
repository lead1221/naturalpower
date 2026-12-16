import { useEffect, useState } from 'react'
import { whatsappLink } from '../config.js'
import { WhatsAppIcon } from './icons.jsx'

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbeme por WhatsApp"
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-jungle py-3 pl-3 pr-3 text-bone shadow-2xl shadow-carbon/30 ring-1 ring-gold/40 transition-all duration-500 hover:pr-5 sm:bottom-8 sm:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-carbon">
        <WhatsAppIcon className="h-5 w-5" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-[10rem]">
        Hablemos
      </span>
    </a>
  )
}
