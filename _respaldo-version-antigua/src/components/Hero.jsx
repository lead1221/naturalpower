import { PHOTOS } from '../config.js'
import PhotoSlot from './PhotoSlot.jsx'
import Reveal from './Reveal.jsx'
import { ArrowIcon, GrecaDivider } from './icons.jsx'

const ELEMENTS = ['Fuerza', 'Agua', 'Ritmo', 'Raíz']

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-bone pt-28 sm:pt-32 lg:pt-36">
      {/* halo dorado que "respira" detrás de la foto */}
      <div
        className="animate-breathe pointer-events-none absolute -right-40 top-10 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(197,160,89,0.28),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(44,76,84,0.14),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        {/* Texto */}
        <div className="lg:col-span-6 xl:col-span-6">
          <Reveal>
            <span className="eyebrow">Coaching online · Hecho en Colombia</span>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-7 font-serif text-[2.9rem] font-medium leading-[1.02] tracking-tight text-carbon sm:text-6xl lg:text-[4.6rem]">
              Fuerza que nace
              <br />
              de la raíz.{' '}
              <em className="font-normal italic text-deep">
                Calma que fluye
                <br className="hidden sm:block" /> como el agua.
              </em>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-carbon/70 sm:text-lg">
              Entrenamiento de fuerza, nutrición sin extremos y hábitos que sí se quedan. Coaching online 100% personalizado
              para que tu cuerpo se vuelva fuerte, tu mente encuentre su ritmo y tú vuelvas a sentirte en casa en tu piel.
            </p>
          </Reveal>

          <Reveal delay={360} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contacto" className="btn-primary">
              Inicia tu transformación
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a href="#metodo" className="btn-ghost text-carbon/80 hover:text-carbon">
              Conoce el método
            </a>
          </Reveal>

          <Reveal delay={480} className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
            {ELEMENTS.map((e, i) => (
              <span key={e} className="flex items-center gap-6 text-[0.7rem] font-semibold uppercase tracking-label text-carbon/55">
                {e}
                {i < ELEMENTS.length - 1 && <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden="true" />}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Foto editorial en arco */}
        <div className="relative lg:col-span-6 xl:col-span-6">
          <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-4">
            {/* anillo con texto girando */}
            <svg
              viewBox="0 0 200 200"
              className="animate-spin-slow absolute -left-10 -top-10 z-20 h-32 w-32 text-jungle sm:h-36 sm:w-36"
              aria-hidden="true"
            >
              <defs>
                <path id="circle-text" d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1 -144 0" />
              </defs>
              <circle cx="100" cy="100" r="56" fill="#F7F5F0" />
              <text fontSize="15" letterSpacing="5" fill="currentColor" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
                <textPath href="#circle-text">FUERZA ANCESTRAL · RITMO · AGUA ·</textPath>
              </text>
              <path d="M100 76l24 24-24 24-24-24z" fill="none" stroke="#C5A059" strokeWidth="2" />
              <path d="M100 90l10 10-10 10-10-10z" fill="#C5A059" />
            </svg>

            <div className="relative overflow-hidden rounded-t-full rounded-b-[2.75rem] border border-gold/40 p-2">
              <PhotoSlot photo={PHOTOS.hero} priority className="aspect-[3/4] rounded-t-full rounded-b-[2.3rem]" />
            </div>

            {/* foto pequeña flotante */}
            <div className="absolute -bottom-8 -left-6 hidden w-36 rotate-[-4deg] rounded-3xl bg-bone p-1.5 shadow-2xl shadow-carbon/20 transition duration-500 hover:rotate-0 sm:block lg:-left-16 lg:w-44">
              <PhotoSlot photo={PHOTOS.heroSecondary} className="aspect-square rounded-[1.25rem]" />
            </div>

            {/* tarjeta flotante */}
            <div className="absolute -right-3 bottom-16 rounded-2xl bg-jungle/95 px-5 py-4 text-bone shadow-xl backdrop-blur sm:-right-8">
              <p className="font-serif text-3xl leading-none">1 a 1</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.22em] text-bone/70">Acompañamiento real</p>
            </div>
          </Reveal>
        </div>
      </div>

      <GrecaDivider className="h-4 w-full text-gold/40" />
    </section>
  )
}
