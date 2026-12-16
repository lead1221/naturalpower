import { PHOTOS } from '../config.js'
import PhotoSlot from './PhotoSlot.jsx'
import Reveal from './Reveal.jsx'
import { Rombo, Totem } from './icons.jsx'

const CARD =
  'lift totem-host zoom group relative flex w-full flex-col overflow-hidden rounded-[2rem] border border-bone/10 hover:border-gold/40'

function Overlay({ wide = false }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-jungle via-jungle/55 to-transparent ${
        wide ? 'lg:bg-gradient-to-r lg:via-jungle/50' : ''
      }`}
    />
  )
}

export default function Pillars() {
  return (
    <section id="pilares" className="grain relative overflow-hidden bg-jungle py-24 text-bone md:py-32">
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="tag eyebrow">El método</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="display mt-6 text-5xl font-bold md:text-7xl">
                Los cuatro pilares
                <span className="block text-gold">Natural Power</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="lg:col-span-5">
            <p className="text-bone/70">
              Cuatro raíces que sostienen todo lo que hacemos juntas. Nada de extremos: sólo lo que funciona y se queda contigo.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-6">
          {/* 1 · Fuerza Primitiva (grande, con foto) */}
          <Reveal className="flex min-h-[30rem] lg:col-span-4 lg:row-span-2 lg:min-h-[36rem]">
            <article className={CARD}>
              <PhotoSlot photo={PHOTOS.pillarStrength} className="absolute inset-0 h-full w-full" />
              <Overlay />
              <Totem id="t-jaguar" className="right-4 top-4 h-56 w-56 md:h-72 md:w-72" />
              <div className="relative mt-auto p-7 md:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-jungle/60 text-gold backdrop-blur transition duration-700 group-hover:rotate-45">
                  <Rombo className="h-5 w-5" />
                </span>
                <span className="tag mt-4 block text-gold">01</span>
                <h3 className="display mt-2 text-5xl font-bold md:text-6xl">Fuerza Primitiva</h3>
                <p className="mt-4 max-w-md text-bone/80">
                  Entrenamiento inteligente y potencia física. Progresiones reales, técnica cuidada y la satisfacción de levantar
                  hoy lo que ayer te parecía imposible.
                </p>
              </div>
            </article>
          </Reveal>

          {/* 2 · Fluidez & Adaptación */}
          <Reveal delay={100} className="flex min-h-[18rem] lg:col-span-2">
            <article className={CARD}>
              <PhotoSlot photo={PHOTOS.pillarFlow} className="absolute inset-0 h-full w-full" />
              <Overlay />
              <Totem id="t-manta" className="right-2 top-10 h-36 w-36" />
              <div className="relative mt-auto p-7">
                <span className="tag text-gold">02</span>
                <h3 className="display mt-2 text-4xl font-bold">Fluidez &amp; Adaptación</h3>
                <p className="mt-3 text-sm text-bone/80">
                  Movilidad, respiración y conexión cuerpo-mente. Moverte como el agua: con fuerza, pero sin rigidez.
                </p>
              </div>
            </article>
          </Reveal>

          {/* 3 · Nutrición Consciente */}
          <Reveal delay={200} className="flex min-h-[18rem] lg:col-span-2">
            <article className={CARD}>
              <PhotoSlot photo={PHOTOS.pillarNutrition} className="absolute inset-0 h-full w-full" />
              <Overlay />
              <Totem id="t-colibri" className="right-2 top-10 h-36 w-36" />
              <div className="relative mt-auto p-7">
                <span className="tag text-gold">03</span>
                <h3 className="display mt-2 text-4xl font-bold">Nutrición Consciente</h3>
                <p className="mt-3 text-sm text-bone/80">
                  Alimentación flexible, sin dietas extremas ni “prohibidos”. Comida rica, adaptada a tu vida real (sí, con arepa).
                </p>
              </div>
            </article>
          </Reveal>

          {/* 4 · Equilibrio Holístico (ancho completo) */}
          <Reveal className="flex min-h-[20rem] lg:col-span-6 lg:aspect-[21/8] lg:min-h-0">
            <article className={CARD}>
              <PhotoSlot photo={PHOTOS.pillarHolistic} className="absolute inset-0 h-full w-full" />
              <Overlay wide />
              <Totem id="t-buho" className="right-8 top-8 h-56 w-56" />
              <div className="relative mt-auto p-7 md:p-10">
                <span className="tag text-gold">04</span>
                <h3 className="display mt-2 text-4xl font-bold md:text-5xl">Equilibrio Holístico</h3>
                <p className="mt-3 max-w-lg text-bone/80">
                  Hábitos sostenibles, descanso de verdad y bienestar integral. Porque un cuerpo fuerte también necesita una mente
                  en paz.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
