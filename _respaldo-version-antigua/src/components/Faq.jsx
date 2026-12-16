import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { PlusIcon } from './icons.jsx'

const FAQS = [
  {
    q: '¿Necesito ir al gym todos los días?',
    a: 'Para nada. Diseñamos tu plan según el tiempo que de verdad tienes: puede ser de 3 a 5 sesiones por semana. Lo importante no es entrenar todos los días, sino entrenar bien y con constancia. El descanso también es parte del progreso.',
  },
  {
    q: '¿Es una dieta estricta?',
    a: 'No. Aquí no hay dietas extremas, listas de alimentos prohibidos ni culpa. Trabajamos con nutrición flexible: comida real, adaptada a tus gustos, tus alergias, tu cultura y tu presupuesto, para que la puedas sostener toda la vida.',
  },
  {
    q: '¿Cómo funciona el seguimiento online?',
    a: 'Recibes tu plan en tu celular, con videos y explicaciones. En el Coaching Integral hacemos un check‑in semanal (fotos, medidas, sensaciones y rendimiento) y ajusto tu plan según tu respuesta. Además tienes chat directo conmigo para dudas de técnica, comida o motivación.',
  },
  {
    q: '¿Puedo empezar desde cero?',
    a: '¡Claro que sí! Muchas de las personas que acompaño empezaron sin haber pisado nunca un gimnasio. Partimos de tu nivel real, te enseño la técnica paso a paso y vamos subiendo la intensidad cuando tu cuerpo esté listo.',
  },
  {
    q: '¿Puedo entrenar en casa?',
    a: 'Sí. Adaptamos tu rutina al espacio y al equipo que tengas: gimnasio completo, unas mancuernas en casa o solo tu peso corporal y una banda elástica.',
  },
  {
    q: '¿En cuánto tiempo voy a ver resultados?',
    a: 'Normalmente empiezas a sentirte con más energía y fuerza en las primeras 3 a 4 semanas, y los cambios visibles llegan entre las 8 y 12 semanas con constancia. Cada cuerpo tiene su ritmo, y lo respetamos.',
  },
]

function Item({ item, open, onToggle, id }) {
  return (
    <div className={`border-b border-carbon/10 transition-colors ${open ? 'bg-white/50' : ''}`}>
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 px-2 py-6 text-left sm:px-4"
        >
          <span className="font-serif text-xl leading-snug text-carbon transition group-hover:text-deep sm:text-2xl">{item.q}</span>
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition duration-500 ${
              open ? 'rotate-45 border-gold bg-gold text-carbon' : 'border-carbon/20 text-carbon group-hover:border-gold'
            }`}
          >
            <PlusIcon className="h-4 w-4" />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl px-2 pb-7 text-sm leading-relaxed text-carbon/70 sm:px-4 sm:text-base">{item.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="preguntas" className="bg-bone py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="eyebrow">Preguntas frecuentes</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.08] sm:text-5xl">
                Lo que siempre <em className="italic text-deep">me preguntan</em>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-base leading-relaxed text-carbon/70">
                ¿Te queda alguna duda? Escríbeme sin pena: prefiero mil preguntas a que te quedes con las ganas.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={150} className="border-t border-carbon/10 lg:col-span-8">
          {FAQS.map((item, i) => (
            <Item key={item.q} id={`faq-${i}`} item={item} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
