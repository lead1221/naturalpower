import { FOUNDER_NAME, PHOTOS, SPOTIFY_EMBED, SPOTIFY_URL } from '../config.js'
import PhotoSlot from './PhotoSlot.jsx'
import Reveal from './Reveal.jsx'
import { SpotifyIcon } from './icons.jsx'

const UNIVERSE = [
  { title: 'Hierro', text: 'Fuerza e hipertrofia, con técnica y con cabeza.' },
  { title: 'Agua', text: 'Natación hoy; buceo y apnea en el camino.' },
  { title: 'Ritmo', text: 'Hard techno, acid, psytrance, rap y rock.' },
  { title: 'Raíz', text: 'Animales, naturaleza y terapias holísticas.' },
]

export default function Manifesto() {
  return (
    <section id="quien-soy" className="relative bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Collage de fotos */}
          <div className="relative lg:col-span-5">
            <Reveal className="relative">
              <PhotoSlot photo={PHOTOS.about} className="aspect-[4/5] rounded-5xl" />
              <div className="absolute -bottom-10 -right-4 w-40 rounded-3xl bg-bone p-1.5 shadow-2xl shadow-carbon/15 sm:-right-10 sm:w-52">
                <PhotoSlot photo={PHOTOS.aboutWater} className="aspect-[4/5] rounded-[1.3rem]" />
              </div>
            </Reveal>
          </div>

          {/* Historia */}
          <div className="lg:col-span-7 lg:pl-8">
            <Reveal>
              <span className="eyebrow">Manifiesto · Quién soy</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.08] text-carbon sm:text-5xl lg:text-6xl">
                No vine a darte una rutina.
                <em className="block font-normal italic text-deep">Vine a entrenar contigo.</em>
              </h2>
            </Reveal>

            <Reveal delay={200} className="mt-8 space-y-5 text-base leading-relaxed text-carbon/75 sm:text-lg">
              <p>
                Tengo 26 años, soy colombiana y el entrenamiento de fuerza me cambió la vida. No solo el cuerpo: la forma
                de pararme frente al espejo, de respirar cuando todo se pone pesado, de confiar en mí.
              </p>
              <p>
                Mi mundo se mueve entre el hierro y el agua. Entreno hipertrofia con la misma pasión con la que nado, y sueño
                con enseñar buceo y apnea, porque bajo el agua aprendí lo que ningún gimnasio me enseñó:{' '}
                <span className="text-carbon">la fuerza también es calma</span>.
              </p>
              <p>
                Me mueve la música que se siente en el pecho, los animales, la naturaleza y las terapias que sanan desde
                adentro. Todo eso es Natural Power CO: un método que une el entrenamiento de alto nivel con el equilibrio
                mental y la fuerza instintiva que ya vive en ti.
              </p>
              <p>
                Hoy te acompaño en línea, cerquita, como una amiga que sabe de lo que habla. Mañana, este sueño será una
                cadena de gimnasios ecosustentables, con piscinas y conciencia ambiental. Y quiero que estés desde el
                principio.
              </p>
            </Reveal>

            <Reveal delay={300} className="mt-10 border-l-2 border-gold pl-6">
              <blockquote className="font-serif text-2xl italic leading-snug text-jungle sm:text-3xl">
                “Entrena como el jaguar, respira como el agua y vive a tu propio ritmo.”
              </blockquote>
              <p className="mt-3 text-xs font-semibold uppercase tracking-label text-carbon/50">
                {FOUNDER_NAME} · Fundadora de Natural Power CO
              </p>
            </Reveal>

            <Reveal delay={350} className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-carbon/10 bg-carbon/10 sm:grid-cols-4">
              {UNIVERSE.map((u) => (
                <div key={u.title} className="bg-bone p-5 transition-colors duration-500 hover:bg-sand">
                  <p className="font-serif text-2xl text-jungle">{u.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-carbon/60">{u.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        {/* Música */}
        <Reveal className="mt-24 grid items-center gap-8 overflow-hidden rounded-5xl bg-carbon p-6 text-bone sm:p-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <span className="eyebrow">El ritmo con el que entreno</span>
            <h3 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
              Mi playlist para <em className="italic text-gold">entrar en trance</em> y levantar pesado.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-bone/60">
              Hard techno, acid y psytrance: BPM altos para la fuerza, capas hipnóticas para el foco. Dale play mientras
              lees.
            </p>
            <a
              href={SPOTIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-bone"
            >
              <SpotifyIcon className="h-5 w-5" /> Abrir en Spotify
            </a>
          </div>
          <div className="lg:col-span-3">
            <iframe
              title="Playlist de entrenamiento de Natural Power CO en Spotify"
              src={SPOTIFY_EMBED}
              className="h-[352px] w-full rounded-2xl"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
