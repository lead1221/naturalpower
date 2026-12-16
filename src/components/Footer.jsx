import { FORM_URL, INSTAGRAM_URL, SPOTIFY_URL, TIKTOK_URL, WHATSAPP_NUMBER, whatsappLink } from '../config.js'
import { Logo } from './Navbar.jsx'

const formattedPhone = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5, 8)} ${WHATSAPP_NUMBER.slice(8)}`

export default function Footer() {
  const contact = [
    { href: whatsappLink(), label: `WhatsApp ${formattedPhone}` },
    { href: SPOTIFY_URL, label: 'Mi playlist en Spotify' },
    { href: FORM_URL, label: 'Formulario de inicio' },
    INSTAGRAM_URL && { href: INSTAGRAM_URL, label: 'Instagram' },
    TIKTOK_URL && { href: TIKTOK_URL, label: 'TikTok' },
  ].filter(Boolean)

  return (
    <footer className="relative bg-carbon text-bone">
      <div className="pattern-line absolute left-0 top-0 w-full opacity-40" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6">
          <Logo light />
          <p className="mt-4 italic text-bone/80">Fuerza, agua y raíz.</p>
          <p className="mt-3 max-w-sm text-sm text-bone/50">
            Hoy, coaching online. Mañana, espacios para entrenar con esta misma energía. Esto apenas comienza.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="tag text-gold">Explora</p>
          <ul className="mt-4 space-y-2 text-sm text-bone/70">
            <li><a href="#historia" className="hover:text-bone">Mi historia</a></li>
            <li><a href="#pilares" className="hover:text-bone">Método</a></li>
            <li><a href="#planes" className="hover:text-bone">Planes</a></li>
            <li><a href="#faq" className="hover:text-bone">Preguntas</a></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="tag text-gold">Contacto</p>
          <ul className="mt-4 space-y-2 text-sm text-bone/70">
            {contact.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-bone/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-bone/40 md:px-10">
          © {new Date().getFullYear()} Natural Power by Lau. Hecho con fuerza y cariño.
        </p>
      </div>
    </footer>
  )
}
