import { useEffect, useState } from 'react'
import { CloseIcon, MenuIcon, Rombo } from './icons.jsx'

const LINKS = [
  { href: '#historia', label: 'Mi historia' },
  { href: '#pilares', label: 'Método' },
  { href: '#planes', label: 'Planes' },
  { href: '#faq', label: 'Preguntas' },
]

export function Logo({ light = false }) {
  return (
    <a href="#inicio" className="flex items-center gap-2.5" aria-label="Natural Power by Lau, inicio">
      <Rombo className="h-5 w-5 text-gold" />
      <span className={`display text-2xl font-bold tracking-[.16em] ${light ? 'text-bone' : 'text-carbon'}`}>Natural Power</span>
      <span className="font-body text-sm italic text-gold">by Lau</span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled || open ? 'border-carbon/10 bg-bone/85 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <Logo />
        <nav className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="link-u tag text-carbon/70 hover:text-carbon">
              {l.label}
            </a>
          ))}
          <a href="#hablemos" className="btn bg-jungle !px-5 !py-2.5 text-sm text-bone">
            Hablemos
          </a>
        </nav>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-carbon/15 text-carbon md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-carbon/10 bg-bone/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-6 px-6 py-8">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="display text-3xl">
                {l.label}
              </a>
            ))}
            <a href="#hablemos" onClick={() => setOpen(false)} className="btn btn-gold mt-2 w-fit">
              Hablemos
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
