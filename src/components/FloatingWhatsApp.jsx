import { whatsappLink } from '../config.js'
import { WhatsAppIcon } from './icons.jsx'

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink('Hola Lau! Vengo de tu página 🌿')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbele a Lau por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(20,20,20,.45)] transition hover:scale-110"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
