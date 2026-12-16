import { SHOW_PHOTO_GUIDES } from '../config.js'
import { CameraIcon } from './icons.jsx'

/**
 * Espacio para foto.
 * - overlay: capa opcional (degradado) que va entre la foto y la etiqueta.
 * - Si la foto es de referencia (tiene "guide"), muestra una etiqueta discreta
 *   con la indicación de cómo tomarte la tuya. Se apaga con SHOW_PHOTO_GUIDES.
 */
export default function PhotoSlot({
  photo,
  className = '',
  imgClassName = '',
  overlay = null,
  guidePosition = 'top',
  priority = false,
  warm = true,
}) {
  const isReference = Boolean(photo.guide)
  const pos = guidePosition === 'bottom' ? 'bottom-4 left-4' : 'left-3 top-3'
  return (
    <div className={`group/photo relative overflow-hidden ${className}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition: photo.position || '50% 50%' }}
        className={`h-full w-full object-cover transition duration-[1.6s] ease-out group-hover/photo:scale-[1.04] ${
          warm && !isReference ? 'photo-warm' : ''
        } ${imgClassName}`}
      />
      {overlay}
      {isReference && SHOW_PHOTO_GUIDES && (
        <div className={`absolute z-10 max-w-[85%] sm:max-w-xs ${pos}`}>
          <div className="flex items-start gap-2 rounded-2xl bg-carbon/75 px-3 py-2 text-left text-[0.68rem] leading-snug text-bone backdrop-blur-md">
            <CameraIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
            <span>
              <strong className="font-semibold uppercase tracking-wider text-gold">Foto de referencia</strong>
              <span className="block opacity-90">Tómate una así: {photo.guide}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
