import { SHOW_PHOTO_GUIDES } from '../config.js'

/**
 * Espacio para foto.
 * - Si la foto tiene src, la muestra con tono cálido (photo-warm).
 * - Si src está vacío, muestra el marcador "📸 Foto pendiente" con la indicación
 *   de "guide" (se oculta el texto con SHOW_PHOTO_GUIDES = false).
 * - imgClassName: clases extra para <img> (p. ej. aspect ratio).
 */
export default function PhotoSlot({ photo, className = '', imgClassName = '', priority = false }) {
  if (!photo.src) {
    return (
      <div className={`ph ${className}`}>
        {SHOW_PHOTO_GUIDES && (
          <span className="ph-label">
            <b>📸 Foto pendiente</b>
            <br />
            {photo.guide}
          </span>
        )}
      </div>
    )
  }
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : undefined}
      decoding="async"
      style={{ objectPosition: photo.position || '50% 50%' }}
      className={`photo-warm object-cover ${className} ${imgClassName}`}
    />
  )
}
