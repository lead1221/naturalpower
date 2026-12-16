import { FORM_URL, PHOTOS, SPOTIFY_URL, whatsappLink } from '../config.js'
import PhotoSlot from './PhotoSlot.jsx'
import Reveal from './Reveal.jsx'
import { ArrowIcon, FormIcon, SpotifyIcon, WaveBand, WhatsAppIcon } from './icons.jsx'

const STEPS = [
  { n: '1', title: 'Cuéntame de ti', text: 'Llena el formulario corto (2 minutos).' },
  { n: '2', title: 'Charlamos', text: 'Una llamada sin compromiso para conocer tus metas.' },
  { n: '3', title: 'Empezamos', text: 'Diseño tu plan y arrancamos juntas.' },
]

export default function FinalCta() {
  return (
    <section id="contacto" className="relative overflow-hidden bg-deep text-bone">
      {/* fondo acuático */}
      <PhotoSlot
        photo={PHOTOS.closing}
        className="!absolute inset-0 h-full w-full"
        imgClassName="opacity-35 mix-blend-luminosity"
        guidePosition="bottom"
        overlay={<div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep/70 via-deep/85 to-carbon" />}
      />

      {/* ondas de agua que separan la sección anterior */}
      <WaveBand className="absolute inset-x-0 top-0 h-16 rotate-180" color="#F7F5F0" />

      <div className="relative mx-auto max-w-5xl px-5 pb-24 pt-36 text-center sm:px-8 sm:pb-32 sm:pt-44">
        <Reveal>
          <span className="eyebrow justify-center">Da el primer paso</span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mx-auto mt-7 max-w-3xl font-serif text-4xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl">
            Hablemos de ti,
            <em className="block font-normal italic text-gold">sin compromiso.</em>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
            Quiero conocer tus metas, tu historia y lo que te ha frenado. Sin presión y sin letra pequeña: solo una charla
            honesta para ver si somos el equipo que buscas.
          </p>
        </Reveal>

        <Reveal delay={300} className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto">
            <FormIcon className="h-5 w-5" />
            Inicia tu transformación
            <ArrowIcon className="h-4 w-4" />
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost w-full border-bone/40 text-bone hover:border-[#25D366] hover:bg-[#25D366] hover:text-carbon sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Escríbeme por WhatsApp
          </a>
        </Reveal>

        <Reveal delay={400} className="mx-auto mt-16 grid max-w-3xl gap-px overflow-hidden rounded-3xl border border-bone/10 bg-bone/10 text-left sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="bg-deep/80 p-6 backdrop-blur">
              <span className="font-serif text-4xl italic text-gold">{s.n}</span>
              <p className="mt-2 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-bone/60">{s.text}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={500}>
          <a
            href={SPOTIFY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-3 rounded-full border border-bone/15 px-5 py-3 text-sm text-bone/70 transition hover:border-[#1DB954] hover:text-bone"
          >
            <SpotifyIcon className="h-5 w-5 text-[#1DB954]" />
            Mientras tanto, entrena con mi playlist
          </a>
        </Reveal>
      </div>
    </section>
  )
}
