import { whatsappLink } from '../config.js'
import Reveal from './Reveal.jsx'
import { ArrowIcon, CheckIcon, GrecaDivider } from './icons.jsx'

const PLANS = [
  {
    id: 'integral',
    featured: true,
    badge: 'El acompañamiento completo',
    name: 'Coaching Integral 1 a 1',
    tagline: 'Para quien quiere ir en serio y no caminar sola.',
    description:
      'Entrenamos juntas cada semana. Diseño tu plan, lo ajusto según cómo respondes y estoy ahí cuando la motivación flaquea.',
    features: [
      'Plan de entrenamiento 100% a tu medida',
      'Plan de alimentación flexible y personalizado',
      'Seguimiento semanal con revisión de progreso',
      'Ajustes continuos según tus resultados',
      'Chat directo conmigo para dudas y técnica',
      'Enfoque integral: sueño, estrés, hábitos y mente',
    ],
    cta: 'Quiero el Coaching Integral',
    message: 'Hola, vengo de la página de Natural Power CO y quiero información sobre el Coaching Integral 1 a 1.',
  },
  {
    id: 'personalizado',
    featured: false,
    badge: 'A tu ritmo',
    name: 'Planes Personalizados',
    tagline: 'Para quien ya tiene disciplina y necesita una guía clara.',
    description:
      'Recibes una rutina y una guía nutricional diseñadas para ti, y las llevas a tu propio ritmo con total autonomía.',
    features: [
      'Rutina de entrenamiento según tus objetivos y nivel',
      'Guía nutricional que respeta tus alergias y gustos',
      'Adaptado al tiempo real que tienes para entrenar',
      'Revisión inicial de tu punto de partida',
      'Videos y explicaciones de cada ejercicio',
    ],
    cta: 'Quiero mi Plan Personalizado',
    message: 'Hola, vengo de la página de Natural Power CO y quiero información sobre los Planes Personalizados.',
  },
]

function PlanCard({ plan, delay }) {
  const f = plan.featured
  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`relative flex h-full flex-col rounded-5xl p-8 transition duration-500 hover:-translate-y-1 sm:p-10 ${
          f
            ? 'bg-jungle text-bone shadow-[0_40px_80px_-40px_rgba(24,38,32,0.7)] ring-1 ring-gold/60'
            : 'border border-carbon/10 bg-white/60 text-carbon hover:shadow-[0_30px_60px_-35px_rgba(20,20,20,0.35)]'
        }`}
      >
        {f && (
          <span className="absolute -top-3.5 right-8 rounded-full bg-gold px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-carbon">
            Más completo
          </span>
        )}

        <span className={`text-[0.7rem] font-semibold uppercase tracking-label ${f ? 'text-gold' : 'text-deep'}`}>{plan.badge}</span>
        <h3 className="mt-4 font-serif text-4xl leading-tight">{plan.name}</h3>
        <p className={`mt-2 font-serif text-lg italic ${f ? 'text-bone/70' : 'text-carbon/60'}`}>{plan.tagline}</p>
        <p className={`mt-5 text-sm leading-relaxed ${f ? 'text-bone/75' : 'text-carbon/70'}`}>{plan.description}</p>

        <div className={`my-8 h-px ${f ? 'bg-bone/15' : 'bg-carbon/10'}`} />

        <ul className="flex-1 space-y-4">
          {plan.features.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  f ? 'bg-gold text-carbon' : 'bg-deep text-bone'
                }`}
              >
                <CheckIcon className="h-3 w-3" />
              </span>
              <span className={f ? 'text-bone/85' : 'text-carbon/80'}>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <p className={`mb-4 text-xs ${f ? 'text-bone/50' : 'text-carbon/50'}`}>Inversión: consulta tu plan por WhatsApp</p>
          <a
            href={whatsappLink(plan.message)}
            target="_blank"
            rel="noopener noreferrer"
            className={f ? 'btn-primary w-full' : 'btn-ghost w-full border-jungle text-jungle hover:bg-jungle hover:text-bone'}
          >
            {plan.cta}
            <ArrowIcon className="h-4 w-4" />
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export default function Plans() {
  return (
    <section id="planes" className="relative bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Modalidades de coaching</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl">
              Elige cómo quieres <em className="italic text-deep">caminar conmigo</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-base leading-relaxed text-carbon/70">
              Dos caminos, la misma filosofía. Si no sabes cuál es para ti, escríbeme y lo decidimos juntas.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {PLANS.map((p, i) => (
            <PlanCard key={p.id} plan={p} delay={i * 150} />
          ))}
        </div>
      </div>
      <GrecaDivider className="absolute inset-x-0 bottom-0 h-4 w-full text-deep/25" />
    </section>
  )
}
