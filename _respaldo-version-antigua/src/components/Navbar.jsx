import { useEffect, useState } from 'react'
import { CloseIcon, MenuIcon } from './icons.jsx'

const LINKS = [
  { href: '#quien-soy', label: 'Quién soy' },
  { href: '#metodo', label: 'Método' },
  { href: '#planes', label: 'Planes' },
  { href: '#preguntas', label: 'Preguntas' },
]

export function Logo({ light = false }) {
  return (
    <a href="#inicio" className="group flex items-center gap-3" aria-label="Natural Power CO, inicio">
      <svg viewBox="0 0 40 40" className="h-8 w-8 text-gold transition-transform duration-700 group-hover:rotate-45" aria-hidden="true">
        <path d="M20 3l17 17-17 17L3 20z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 12l8 8-8 8-8-8z" fill="currentColor" />
      </svg>
      <span className={`font-serif text-xl leading-none tracking-wide ${light ? 'text-bone' : 'text-carbon'}`}>
        Natural Power <span className="italic text-gold">CO</span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-bone/85 shadow-[0_1px_0_rgba(20,20,20,0.06)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo />

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm text-carbon/75 transition hover:text-carbon after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contacto" className="hidden rounded-full bg-jungle px-5 py-2.5 text-xs font-semibold tracking-wide text-bone transition hover:bg-deep md:inline-flex">
          Hablemos
        </a>

        <button
          type="button"
          className="rounded-full p-2 text-carbon md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      <div className={`grid transition-[grid-template-rows] duration-500 md:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-5 pb-6">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-carbon/10 py-4 font-serif text-2xl">
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a href="#contacto" onClick={() => setOpen(false)} className="btn-primary w-full">
                Inicia tu transformación
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
