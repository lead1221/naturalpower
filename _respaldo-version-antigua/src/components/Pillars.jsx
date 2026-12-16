import { PHOTOS } from '../config.js'
import PhotoSlot from './PhotoSlot.jsx'
import Reveal from './Reveal.jsx'
import { JaguarIcon, LeafIcon, SunMoonIcon, WaterIcon } from './icons.jsx'

const PILLARS = [
  {
    n: '01',
    title: 'Fuerza Primitiva',
    spirit: 'Jaguar & Gorila',
    text: 'Entrenamiento inteligente de fuerza e hipertrofia. Progresión real, técnica impecable y la potencia física de un cuerpo que se siente capaz de todo.',
    Icon: JaguarIcon,
    photo: PHOTOS.pillarStrength,
    span: 'lg:col-span-4 lg:row-span-2',
    aspect: 'aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[34rem]',
  },
  {
    n: '02',
    title: 'Fluidez & Adaptación',
    spirit: 'Agua & Anaconda',
    text: 'Movilidad, respiración y conexión cuerpo‑mente. Moverte con soltura, sin dolor, como el agua que siempre encuentra su camino.',
    Icon: WaterIcon,
    photo: PHOTOS.pillarFlow,
    span: 'lg:col-span-2',
    aspect: 'aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[16.5rem]',
  },
  {
    n: '03',
    title: 'Nutrición Consciente',
    spirit: 'La tierra que te nutre',
    text: 'Alimentación flexible, sin dietas extremas ni culpas. Comida real, adaptada a tu vida, tus gustos y tu bolsillo.',
    Icon: LeafIcon,
    photo: PHOTOS.pillarNutrition,
    span: 'lg:col-span-2',
    aspect: 'aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[16.5rem]',
  },
  {
    n: '04',
    title: 'Equilibrio Holístico',
    spirit: 'Sol, luna y descanso',
    text: 'Hábitos sostenibles, sueño reparador y bienestar integral. Porque un cuerpo fuerte necesita una mente en paz para sostener el cambio.',
    Icon: SunMoonIcon,
    photo: PHOTOS.pillarHolistic,
    span: 'lg:col-span-6',
    aspect: 'aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/8]',
  },
]

function PillarCard({ p, delay }) {
  const { Icon } = p
  return (
    <Reveal delay={delay} className={`${p.span}`}>
      <article
        className={`group relative h-full overflow-hidden rounded-4xl border border-bone/10 transition duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ${p.aspect}`}
      >
        <PhotoSlot
          photo={p.photo}
          className="!absolute inset-0 h-full w-full"
          overlay={<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-jungle via-jungle/55 to-transparent" />}
        />
        <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-jungle/60 text-gold backdrop-blur transition duration-700 group-hover:rotate-[20deg]">
              <Icon className="h-6 w-6" />
            </span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-label text-gold">
              {p.n} · {p.spirit}
            </span>
          </div>
          <h3 className="mt-5 font-serif text-3xl leading-tight text-bone sm:text-4xl">{p.title}</h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-bone/75">{p.text}</p>
        </div>
      </article>
    </Reveal>
  )
}

export default function Pillars() {
  return (
    <section id="metodo" className="grain relative overflow-hidden bg-jungle py-24 text-bone sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">El método</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
                Los cuatro pilares
                <em className="block font-normal italic text-gold">Natural Power</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-bone/70">
              Cada pilar nace de la naturaleza y de la sabiduría de nuestros ancestros. Juntos construyen un cuerpo fuerte,
              una mente tranquila y una vida que puedes sostener sin sacrificar lo que amas.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-6 lg:grid-rows-[auto_auto_auto]">
          {PILLARS.map((p, i) => (
            <PillarCard key={p.n} p={p} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  )
}
