import { PHOTOS, SPOTIFY_EMBED, SPOTIFY_URL } from '../config.js'
import PhotoSlot from './PhotoSlot.jsx'
import Reveal from './Reveal.jsx'

const CHIPS = ['Enfoque', 'Vitalidad', 'Plenitud']

export default function Manifesto() {
  return (
    <section id="historia" className="relative bg-bone py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Collage de fotos */}
        <div className="relative lg:col-span-5">
          <Reveal className="zoom relative">
            <div className="overflow-hidden rounded-[2.75rem]">
              <PhotoSlot photo={PHOTOS.about} className="aspect-[4/5] w-full" />
            </div>
            <div className="absolute -bottom-10 -right-4 w-40 rounded-3xl bg-bone p-1.5 shadow-2xl shadow-carbon/15 sm:-right-10 sm:w-52">
              <div className="overflow-hidden rounded-[1.3rem]">
                <PhotoSlot photo={PHOTOS.aboutWater} className="aspect-[4/5] w-full" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Texto */}
        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="tag eyebrow">Un gusto, soy Lau</p>
          </Reveal>

          <Reveal delay={200} className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-carbon/75">

<p>
  Gracias por abrirte a explorar mis entrenamientos y permitirme acompañarte en este camino.
</p>

<p>Entrenando he tenido meses de constancia, pausas, retrocesos, pero, de una u otra manera, uno siempre vuelve donde es feliz, y yo disfruto de entrenar y de enseñarle a otros a disfrutarlo también.</p>

<p>
 Con el tiempo entendí que el movimiento era mucho más que fortalecer mi cuerpo. <strong className="font-semibold text-carbon"> Era una forma de reconectarme conmigo, recuperar mi energía, sentirme vital y experimentar esa sensación de plenitud.</strong> 
</p>

<p>
Hoy quiero compartir contigo parte de ese camino, recordándote que no se trata de hacerlo perfecto ni de avanzar siempre al mismo ritmo, sino de
<em className="text-carbon"> encontrar en el movimiento una forma de cuidarte, escucharte y volver a ti.</em>
</p>     
         
          </Reveal>
          <Reveal delay={200} className="mt-10 border-l-2 border-gold pl-6">
            <p className="text-2xl italic leading-snug text-jungle">“ En ti llevas la <strong className="font-semibold text-carbon">fuerza de la naturaleza</strong>: en cada respiración 🌬️ En cada gota de sudor 💧 En cada paso que das🌱 Y cada vez que eliges repetirlo 🔥.”</p>
            <p className="tag mt-3 text-carbon/50">— Lau · Fundadora de Natural Power</p>
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap gap-3">
            {CHIPS.map((c) => (
              <span key={c} className="tag rounded-full border border-carbon/15 px-4 py-2 text-carbon/70">
                {c}
              </span>
            ))}
            {/* ✏️ Opcional: agrega aquí tus certificaciones */}
          </Reveal>
        </div>
      </div>

      {/* Playlist */}
      <div className="mx-auto mt-24 max-w-7xl px-5 md:px-10">
        <Reveal className="grid items-center gap-8 overflow-hidden rounded-[2.75rem] bg-carbon p-6 text-bone sm:p-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="tag eyebrow">El ritmo con el que entreno</p>
            <h3 className="display mt-5 text-4xl font-bold sm:text-5xl">
              Mi playlist para <span className="text-gold">entrenar con todo</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-bone/60">
              Dale play mientras lees. Y si te gusta, guárdala para tu próximo entreno.
            </p>
            <a href={SPOTIFY_URL} target="_blank" rel="noopener noreferrer" className="tag mt-6 inline-flex items-center gap-2 text-gold transition hover:text-bone">
              Abrir en Spotify →
            </a>
          </div>
          <div className="lg:col-span-3">
            <iframe
              title="Playlist de entrenamiento de Lau en Spotify"
              src={SPOTIFY_EMBED}
              className="h-[352px] w-full rounded-2xl"
              style={{ border: 0 }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
