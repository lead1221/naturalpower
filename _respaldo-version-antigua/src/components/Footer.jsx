import { FORM_URL, INSTAGRAM_URL, SPOTIFY_URL, TIKTOK_URL, WHATSAPP_NUMBER, whatsappLink } from '../config.js'
import { Logo } from './Navbar.jsx'
import { GrecaDivider, InstagramIcon, SpotifyIcon, TikTokIcon, WhatsAppIcon } from './icons.jsx'

const formattedPhone = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5, 8)} ${WHATSAPP_NUMBER.slice(8)}`

export default function Footer() {
  const socials = [
    { href: whatsappLink(), label: 'WhatsApp', Icon: WhatsAppIcon },
    { href: SPOTIFY_URL, label: 'Spotify', Icon: SpotifyIcon },
    INSTAGRAM_URL && { href: INSTAGRAM_URL, label: 'Instagram', Icon: InstagramIcon },
    TIKTOK_URL && { href: TIKTOK_URL, label: 'TikTok', Icon: TikTokIcon },
  ].filter(Boolean)

  return (
    <footer className="bg-carbon text-bone">
      <GrecaDivider className="h-4 w-full text-gold/30" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo light />
          <p className="mt-6 max-w-sm font-serif text-2xl italic leading-snug text-bone/80">
            Fuerza ancestral, ritmo y agua.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/50">
            Hoy, coaching online. Mañana, una cadena de gimnasios ecosustentables con piscinas, energía limpia y conciencia
            ambiental. Esto apenas comienza.
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="text-[0.7rem] font-semibold uppercase tracking-label text-gold">Explora</p>
          <ul className="mt-5 space-y-3 text-sm text-bone/70">
            <li><a href="#quien-soy" className="transition hover:text-gold">Quién soy</a></li>
            <li><a href="#metodo" className="transition hover:text-gold">Método</a></li>
            <li><a href="#planes" className="transition hover:text-gold">Planes</a></li>
            <li><a href="#preguntas" className="transition hover:text-gold">Preguntas</a></li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="text-[0.7rem] font-semibold uppercase tracking-label text-gold">Contacto</p>
          <ul className="mt-5 space-y-3 text-sm text-bone/70">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold">
                WhatsApp {formattedPhone}
              </a>
            </li>
            <li>
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold">
                Formulario de inicio
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone/70 transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-bone/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-bone/40 sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Natural Power CO. Todos los derechos reservados.</p>
          <p>Hecho con raíz colombiana 🇨🇴</p>
        </div>
      </div>
    </footer>
  )
}
