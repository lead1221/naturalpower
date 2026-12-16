// ─────────────────────────────────────────────────────────────
//  Natural Power CO · Ajustes rápidos
//  Cambia aquí tus datos sin tocar el resto del código.
// ─────────────────────────────────────────────────────────────

// Tu nombre tal como quieres que aparezca en la firma de "Quién soy".
export const FOUNDER_NAME = 'Tu Nombre'

// Muestra las etiquetas "Referencia · tómate una así" sobre las fotos de ejemplo.
// Ponlo en false cuando ya tengas tus propias fotos o antes de publicar.
export const SHOW_PHOTO_GUIDES = true

export const WHATSAPP_NUMBER = '573505619232'

export const whatsappLink = (message = 'Hola, vengo de la página de Natural Power CO y quiero conocer el coaching.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

// Formulario de Google en modo "respuesta" (el enlace /edit solo lo puede abrir la dueña).
export const FORM_URL =
  'https://docs.google.com/forms/d/11J8c2DD1HknW9cIKugV2aGG8UNzNyeE-EfnFaJ2_utk/viewform'

export const SPOTIFY_URL = 'https://open.spotify.com/playlist/27nqJw0fH7pxBghdbQp701'
export const SPOTIFY_EMBED =
  'https://open.spotify.com/embed/playlist/27nqJw0fH7pxBghdbQp701?utm_source=generator&theme=0'

// Redes (déjalas vacías '' para ocultarlas).
export const INSTAGRAM_URL = ''
export const TIKTOK_URL = ''

// ─────────────────────────────────────────────────────────────
//  Fotos
//  - "mine": fotos tuyas (en /public/images).
//  - "ref": fotos de ejemplo de Unsplash para que sepas qué tomarte.
//    Cuando tengas la tuya, guárdala en /public/images y cambia src.
// ─────────────────────────────────────────────────────────────
const unsplash = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const PHOTOS = {
  hero: {
    src: '/images/foto-05.jpg',
    alt: 'Coach de Natural Power CO sonriendo en el gimnasio',
    position: '50% 22%',
  },
  heroSecondary: {
    src: '/images/foto-06.jpg',
    alt: 'Coach de Natural Power CO mirando a cámara junto a la máquina de poleas',
    position: '48% 30%',
  },
  about: {
    src: '/images/foto-04.jpg',
    alt: 'Coach de Natural Power CO entrenando con cuerda en polea y sonriendo',
    position: '50% 28%',
  },
  aboutDetail: {
    src: '/images/foto-03.jpg',
    alt: 'Coach de Natural Power CO durante una sesión de fuerza',
    position: '50% 25%',
  },
  aboutWater: {
    src: unsplash('photo-1480109866847-0b432ceb666a', 1000),
    alt: 'Mujer nadando bajo el agua con luz natural',
    position: '50% 50%',
    guide: 'Tú en el agua: nadando o en apnea, luz de día, agua azul clara. Plano abierto, cuerpo relajado.',
  },
  pillarStrength: {
    src: '/images/foto-07.jpg',
    alt: 'Coach de Natural Power CO en el gimnasio, lista para entrenar',
    position: '45% 30%',
  },
  pillarFlow: {
    src: unsplash('photo-1617391484407-e58218dee463', 1000),
    alt: 'Mujer sentada en un muelle de madera respirando frente al agua',
    position: '50% 50%',
    guide: 'Movilidad o respiración junto a agua (río, lago, mar). Ojos cerrados, luz suave de mañana.',
  },
  pillarNutrition: {
    src: unsplash('photo-1512621776951-a57141f2eefd', 1000),
    alt: 'Bowl de comida colorida con vegetales frescos',
    position: '50% 50%',
    guide: 'Tu comida real desde arriba: bowl colorido en mesa de madera, luz de ventana. Tus manos en el plano.',
  },
  pillarHolistic: {
    src: unsplash('photo-1625667484790-80012a3ac873', 1400),
    alt: 'Mujer sentada en una roca en medio de un río',
    position: '50% 45%',
    guide: 'Momento de calma en la naturaleza: sentada en una piedra, río o montaña, sonrisa tranquila.',
  },
  closing: {
    src: unsplash('photo-1545161212-04a71b1da17e', 1800),
    alt: 'Mujer bajo el agua con rayos de luz',
    position: '50% 40%',
    guide: 'Foto bajo el agua (apnea o buceo) para cerrar la página: luz entrando desde la superficie.',
  },
}
