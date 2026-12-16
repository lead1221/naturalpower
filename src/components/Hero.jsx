import { PHOTOS } from '../config.js'
import PhotoSlot from './PhotoSlot.jsx'
import Reveal from './Reveal.jsx'
import { ArrowIcon, Totem } from './icons.jsx'

export default function Hero() {
  return (
    <section id="inicio" className="totem-host relative overflow-hidden bg-bone pt-24 sm:pt-28">
      {/* Halo dorado que respira detrás de la foto + reflejo de agua */}
      <div
        className="halo pointer-events-none absolute -right-40 top-10 h-[38rem] w-[38rem] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(197,160,89,.28), transparent 65%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(44,76,84,.14), transparent 65%)' }}
        aria-hidden="true"
      />
      <Totem id="t-jaguar" className="breathe deep -left-24 top-24 h-[34rem] w-[34rem]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-14 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pb-16">
        {/* Texto */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="tag eyebrow">Coaching online · Hecho en Colombia</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="display mt-5 text-[clamp(2rem,8.5vw,3.6rem)] font-bold leading-[.95] text-carbon lg:mt-6 lg:text-[clamp(3rem,4.4vw,4.2rem)]">
              <span className="block whitespace-nowrap">Cuerpo fuerte.</span>
              <span className="block whitespace-nowrap text-deep">Mente en calma.</span>
              <span className="block whitespace-nowrap">
                Espíritu <span className="italic text-gold">salvaje.</span>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-carbon/70 sm:text-lg lg:mt-6">
              Coaching online personalizado con la filosofía <strong className="font-semibold text-carbon">Natural Power</strong>:
              entrenamiento de fuerza inteligente, comida real y hábitos que disfrutes.{' '}
              <span className="hidden sm:inline">Conecta con tu poder natural, ese que llevas en las células, el que te permitirá alinearte con tu mejor versión.</span>
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-7 flex flex-row flex-wrap items-center gap-3 sm:gap-4">
            <a href="#hablemos" className="btn btn-gold btn-sm-mobile">
              Inicia tu transformación
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a href="#planes" className="btn btn-line btn-sm-mobile text-carbon/80 hover:text-carbon">
              Conoce los planes
            </a>
          </Reveal>
        </div>

        {/* Foto editorial en arco (su tamaño se ajusta a la altura de la pantalla) */}
        <div className="relative lg:col-span-5">
          <Reveal
            delay={200}
            className="relative mx-auto w-full lg:ml-auto lg:mr-4"
            style={{ maxWidth: 'min(26rem, calc((100svh - 10rem) * .75))' }}
          >
            {/* Sello giratorio (sólo rombos, sin palabras) */}
            <svg viewBox="0 0 200 200" className="spin-slow absolute -left-8 -top-8 z-20 h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
              <circle cx="100" cy="100" r="58" fill="#F7F5F0" />
              <circle cx="100" cy="100" r="80" fill="none" stroke="#C5A059" strokeWidth="1" strokeDasharray="2 8" />
              <circle cx="100" cy="100" r="68" fill="none" stroke="#182620" strokeOpacity=".25" strokeWidth="1" />
              <path d="M100 66l34 34-34 34-34-34z" fill="none" stroke="#C5A059" strokeWidth="2" />
              <path d="M100 84l16 16-16 16-16-16z" fill="#C5A059" />
              <path d="M100 20l6 6-6 6-6-6zM100 168l6 6-6 6-6-6zM20 100l6-6 6 6-6 6zM168 100l6-6 6 6-6 6z" fill="#182620" fillOpacity=".5" />
            </svg>

            {/* 🎬 Si luego tienes video, reemplaza este PhotoSlot por un <video autoPlay muted loop playsInline> */}
            <div className="zoom relative overflow-hidden rounded-b-[2.75rem] rounded-t-full border border-gold/40 p-2">
              <div className="overflow-hidden rounded-b-[2.3rem] rounded-t-full">
                <PhotoSlot photo={PHOTOS.hero} priority className="aspect-[3/4] w-full" />
              </div>
            </div>

            {/* Foto pequeña flotante */}
            <div className="zoom absolute -bottom-8 -left-6 hidden w-36 rotate-[-4deg] overflow-hidden rounded-3xl bg-bone p-1.5 shadow-2xl shadow-carbon/20 transition duration-500 hover:rotate-0 sm:block lg:-left-14">
              <div className="overflow-hidden rounded-[1.25rem]">
                <PhotoSlot photo={PHOTOS.heroSecondary} priority className="aspect-square w-full" />
              </div>
            </div>

            {/* Tarjeta flotante */}
            <div className="float absolute -right-3 bottom-16 rounded-2xl bg-jungle/95 px-5 py-4 text-bone shadow-xl backdrop-blur sm:-right-8">
              <p className="display text-4xl font-bold leading-none">1 a 1</p>
              <p className="tag mt-1 !text-[.62rem] text-bone/70">Acompañamiento real</p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="pattern-line w-full" />
    </section>
  )
}
