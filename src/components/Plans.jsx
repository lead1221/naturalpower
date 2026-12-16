import Reveal from './Reveal.jsx'

const PLANS = [
  {
    id: 'integral',
    featured: true,
    badge: 'El acompañamiento completo',
    name: 'Coaching Integral 1 a 1',
    tagline: 'Para ti que quieres ir en serio y no caminar sola.',
    description:
      'Para ti que quieres a alguien a tu lado de verdad: que te escuche, te ajuste el plan cuando la vida pasa y celebre contigo cada avance.',
    features: [
      'Plan de entrenamiento a tu medida',
      'Plan de alimentación personalizado',
      'Seguimiento semanal conmigo',
      'Ajustes continuos según tu progreso',
      'Chat directo para dudas del día a día',
      'Enfoque integral: cuerpo, mente y hábitos',
    ],
    price: '[$ precio]', // ✏️ PRECIO
    per: '/ mes',
    cta: 'Quiero el 1 a 1',
  },
  {
    id: 'personalizado',
    featured: false,
    badge: 'A tu ritmo',
    name: 'Planes Personalizados',
    tagline: 'Para ti que ya tienes disciplina y necesitas una guía clara.',
    description: 'Recibes una rutina y una guía nutricional diseñadas para ti, y las llevas a tu propio ritmo con total autonomía.',
    features: [
      'Rutina diseñada según tus objetivos y nivel',
      'Guía nutricional adaptada a ti',
      'Tenemos en cuenta alergias, tiempo y gustos',
      'Revisión inicial para arrancar con buen pie',
    ],
    price: '[$ precio]', // ✏️ PRECIO
    per: '/ plan',
    cta: 'Quiero mi plan',
  },
]

const ROWS = [
  ['Entrenamiento a medida', true, true],
  ['Nutrición', 'Plan de alimentación completo', 'Guía nutricional'],
  ['Revisión inicial', true, true],
  ['Seguimiento semanal', true, false],
  ['Ajustes continuos', true, false],
  ['Chat directo conmigo', true, false],
  ['Ideal si…', 'quieres guía constante', 'prefieres ir por tu cuenta'],
]

function Cell({ value, color }) {
  if (value === true) return <td className={`p-5 ${color}`}>●</td>
  if (value === false) return <td className="p-5 text-carbon/30">—</td>
  return <td className="p-5">{value}</td>
}

function PlanCard({ plan, delay }) {
  const f = plan.featured
  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`lift relative flex h-full flex-col rounded-[2.75rem] p-8 sm:p-10 ${
          f
            ? 'bg-jungle text-bone shadow-[0_40px_80px_-40px_rgba(24,38,32,.7)] ring-1 ring-gold/60'
            : 'border border-carbon/10 bg-white/60 text-carbon hover:shadow-[0_30px_60px_-35px_rgba(20,20,20,.35)]'
        }`}
      >
        {f && (
          <span className="tag absolute -top-3.5 right-8 rounded-full bg-gold px-4 py-1.5 !text-[.68rem] text-carbon">Más completo</span>
        )}
        <span className={`tag ${f ? 'text-gold' : 'text-deep'}`}>{plan.badge}</span>
        <h3 className="display mt-4 text-5xl font-bold">{plan.name}</h3>
        <p className={`mt-2 italic ${f ? 'text-bone/70' : 'text-carbon/60'}`}>{plan.tagline}</p>
        <p className={`mt-5 text-sm leading-relaxed ${f ? 'text-bone/75' : 'text-carbon/70'}`}>{plan.description}</p>
        <div className={`my-8 h-px ${f ? 'bg-bone/15' : 'bg-carbon/10'}`} />
        <ul className={`flex-1 space-y-4 text-sm ${f ? '' : 'text-carbon/80'}`}>
          {plan.features.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${f ? 'bg-gold text-carbon' : 'bg-deep text-bone'}`}
              >
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <p className="display text-4xl font-bold">
            {plan.price}{' '}
            <span className={`font-body text-base normal-case tracking-normal ${f ? 'text-bone/50' : 'text-carbon/50'}`}>{plan.per}</span>
          </p>
          <a
            href="#hablemos"
            className={`btn mt-6 w-full ${f ? 'btn-gold' : 'btn-line text-jungle hover:bg-jungle hover:text-bone'}`}
          >
            {plan.cta}
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export default function Plans() {
  return (
    <section id="planes" className="relative bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="tag eyebrow justify-center">Modalidades de coaching</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="display mt-6 text-5xl font-bold md:text-7xl">
              Elige cómo quieres <span className="text-deep">caminar conmigo</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-carbon/70">
              Dos caminos, la misma filosofía. Si no sabes cuál es para ti, escríbeme y lo decidimos juntas.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {PLANS.map((p, i) => (
            <PlanCard key={p.id} plan={p} delay={i * 100} />
          ))}
        </div>

        {/* Comparativa */}
        <Reveal className="mt-16 overflow-x-auto rounded-[2rem] border border-carbon/10 bg-bone/60">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-carbon/10">
                <th className="tag p-5 text-carbon/50">Incluye</th>
                <th className="tag p-5 text-gold">Integral 1 a 1</th>
                <th className="tag p-5 text-deep">Personalizado</th>
              </tr>
            </thead>
            <tbody className="text-carbon/75">
              {ROWS.map(([label, a, b], i) => (
                <tr key={label} className={i < ROWS.length - 1 ? 'border-b border-carbon/5' : ''}>
                  <td className="p-5">{label}</td>
                  <Cell value={a} color="text-gold" />
                  <Cell value={b} color="text-deep" />
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
      <div className="pattern-line absolute inset-x-0 bottom-0 w-full opacity-30" />
    </section>
  )
}
