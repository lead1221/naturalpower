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
//  Fotos (en /public/images)
//  - Si una foto tiene src: '' se muestra el marcador "📸 Foto pendiente"
//    con la indicación de "guide". Cuando la tengas, guárdala en
//    /public/images y pon aquí su ruta.
// ─────────────────────────────────────────────────────────────
export const PHOTOS = {
  hero: {
    src: `${import.meta.env.BASE_URL}images/lau-historia.jpg`, // DSC_0018, sonriendo (foto en arco)
    alt: 'Lau sonriendo en el gimnasio',
    position: '50% 18%',
  },
  heroSecondary: {
    src: `${import.meta.env.BASE_URL}images/cierre.jpg`, // DSC_0026 (foto pequeña flotante)
    alt: 'Lau mirando a cámara junto a la máquina de poleas',
    position: '50% 14%',
  },
  about: {
    src: `${import.meta.env.BASE_URL}images/fuerza.jpg`, // DSC_0017, entrenando con cuerda
    alt: 'Lau entrenando con cuerda en polea y sonriendo',
    position: '50% 22%',
  },
  aboutWater: {
    src: '',
    alt: 'Lau en el agua',
    guide: 'Tú en el agua',
  },
  pillarStrength: {
    src: `${import.meta.env.BASE_URL}images/hero.jpg`, // DSC_0021
    alt: 'Lau en el gimnasio, lista para entrenar',
    position: '60% 25%',
  },
  pillarFlow: {
    src: '',
    alt: 'Lau respirando junto al agua',
    guide: 'Respirando junto al agua',
  },
  pillarNutrition: {
    src: '',
    alt: 'Plato de comida real',
    guide: 'Tu plato real, desde arriba',
  },
  pillarHolistic: {
    src: '',
    alt: 'Lau en calma en la naturaleza',
    guide: 'Calma en la naturaleza (horizontal)',
  },
  closing: {
    src: '',
    alt: '',
    guide: 'Bajo el agua, luz desde la superficie',
  },
}
