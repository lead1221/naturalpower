import { useState } from 'react'
import { whatsappLink } from '../config.js'
import Reveal from './Reveal.jsx'

const FAQS = [
  {
    q: '¿Necesito ir al gym todos los días?',
    a: '¡Para nada! Diseñamos tu plan según el tiempo que de verdad tienes: puede ser 3, 4 o 5 días a la semana. Lo importante es la constancia, no matarte todos los días. Y si no tienes gym, también podemos trabajar en casa.',
  },
  {
    q: '¿Es una dieta estricta?',
    a: 'No. Aquí no hay alimentos prohibidos ni pasar hambre. Trabajamos con nutrición flexible: aprendes a comer rico, con lo que consigues en tu ciudad y respetando tus gustos, tu presupuesto y tu vida social. La idea es que lo puedas sostener para siempre, no por tres semanas.',
  },
  {
    q: '¿Cómo funciona el seguimiento online?',
    a: 'Empezamos con una evaluación inicial de tus objetivos, nivel, horarios y alimentación. Con eso armo tu plan. En el Coaching 1 a 1 hacemos un check-in cada semana (fotos, medidas, cómo te sentiste) y ajusto lo que haga falta; además tienes chat directo conmigo para dudas, videos de técnica o simplemente para contarme cómo vas.',
  },
  {
    q: '¿Puedo empezar desde cero?',
    a: '¡Claro que sí! Todas empezamos desde algún lado. Si nunca has entrenado, arrancamos con lo básico, te enseño la técnica paso a paso y avanzamos a tu ritmo. Nadie te va a juzgar aquí.',
  },
  {
    q: '¿Necesito equipo especial?',
    a: 'Depende de tus objetivos. Para ganar fuerza y masa muscular el gym es ideal, pero si entrenas en casa adaptamos todo a lo que tengas: mancuernas, bandas o incluso sólo tu peso corporal.',
  },
  {
    q: '¿En cuánto tiempo veo resultados?',
    a: 'La energía y el ánimo suelen cambiar en las primeras semanas. Los cambios visibles en el cuerpo toman algo más, normalmente entre 8 y 12 semanas de constancia. No te voy a prometer milagros, pero sí un proceso real que se queda contigo.',
  },
]

function Item({ item, open, onToggle, id }) {
  return (
    <div className={`border-b border-carbon/10 transition-colors ${open ? 'bg-white/70' : ''}`}>
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 px-2 py-6 text-left md:px-4"
        >
          <span className="display text-2xl font-semibold md:text-3xl">{item.q}</span>
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xl transition duration-500 ${
              open ? 'rotate-45 border-gold bg-gold text-carbon' : 'border-carbon/15 text-carbon/70'
            }`}
          >
            +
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
          <p className="px-2 pb-7 leading-relaxed text-carbon/70 md:px-4">{item.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(-1)
  return (
    <section id="faq" className="relative bg-bone py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <Reveal>
            <p className="tag eyebrow">Preguntas frecuentes</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="display mt-6 text-5xl font-bold md:text-6xl">
              Lo que siempre <span className="text-deep">me preguntan</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-carbon/70">
              ¿Te queda alguna duda? Escríbeme sin pena: prefiero mil preguntas a que te quedes con las ganas.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <a
              href={whatsappLink('Hola Lau! Tengo una pregunta sobre Natural Power 🌿')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line mt-8 text-carbon/80 hover:text-carbon"
            >
              Pregúntame por WhatsApp
            </a>
          </Reveal>
        </div>

        <Reveal delay={150} className="border-t border-carbon/10 md:col-span-8">
          {FAQS.map((item, i) => (
            <Item key={item.q} id={`faq-${i}`} item={item} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
