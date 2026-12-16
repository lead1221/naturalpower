import { FORM_URL, PHOTOS, whatsappLink } from '../config.js'
import Reveal from './Reveal.jsx'
import { ArrowIcon, Totem, WhatsAppIcon } from './icons.jsx'

const STEPS = [
  { n: '1', title: 'Cuéntame de ti', text: 'Llena el formulario corto (2 minutos).' },
  { n: '2', title: 'Charlamos', text: 'Una llamada sin compromiso para conocer tus metas.' },
  { n: '3', title: 'Empezamos', text: 'Diseño tu plan y arrancamos juntas.' },
]

export default function FinalCta() {
  return (
    <section id="hablemos" className="totem-host relative overflow-hidden bg-deep text-bone">
      {/* Fondo de agua: cuando tengas la foto, pon su ruta en PHOTOS.closing (config.js) */}
      {PHOTOS.closing.src && (
        <img
          src={PHOTOS.closing.src}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-deep/70 via-deep/90 to-carbon" />

      {/* Ola que separa la sección anterior */}
      <svg className="absolute inset-x-0 top-0 h-16 w-full" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H1440 V20 C1200 60 960 10 720 30 C480 50 240 10 0 34 Z" fill="#F7F5F0" />
        <path d="M0 34 C240 10 480 50 720 30 C960 10 1200 60 1440 20" fill="none" stroke="#C5A059" strokeOpacity=".5" />
      </svg>

      {/* Silueta geométrica de alas abiertas */}
      <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-center">
        <Totem id="t-condor" className="breathe static h-[260px] w-[520px] md:h-[360px] md:w-[720px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 pb-24 pt-36 text-center md:px-10 md:pb-32 md:pt-44">
        <Reveal>
          <p className="tag eyebrow justify-center">Da el primer paso</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="display mx-auto mt-7 max-w-3xl text-5xl font-bold md:text-7xl lg:text-[5.5rem]">
            Hablemos de ti,<span className="block text-gold">sin compromiso.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-bone/75">
            Una charla para conocer tus metas, tu rutina y lo que te ha frenado hasta ahora. Sin ventas raras, sin presión. Si
            sentimos que hacemos clic, armamos tu plan; si no, igual te llevas ideas para empezar.
          </p>
        </Reveal>

        <Reveal delay={300} className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* ⚠️ FORM_URL (config.js): usa el link de Google Forms → Enviar → enlace (no el de /edit) */}
          <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full sm:w-auto">
            Inicia tu transformación
            <ArrowIcon className="h-4 w-4" />
          </a>
          <a
            href={whatsappLink('Hola Lau! Vengo de tu página y quiero saber más de Natural Power 🌿')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line w-full border-bone/40 text-bone hover:border-[#25D366] hover:bg-[#25D366] hover:text-carbon sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Escríbeme por WhatsApp
          </a>
        </Reveal>

        <Reveal delay={400} className="mx-auto mt-16 grid max-w-3xl gap-px overflow-hidden rounded-3xl border border-bone/10 bg-bone/10 text-left sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="bg-deep/80 p-6 backdrop-blur">
              <span className="display text-4xl font-bold text-gold">{s.n}</span>
              <p className="mt-2 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-bone/60">{s.text}</p>
            </div>
          ))}
        </Reveal>

        <Reveal>
          <p className="mt-10 text-sm text-bone/50">Te respondo personalmente, normalmente el mismo día. 🌿</p>
        </Reveal>
      </div>
    </section>
  )
}
