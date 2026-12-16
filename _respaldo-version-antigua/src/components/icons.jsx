// Íconos de línea fina, inspirados en geometría precolombina (zenú, tayrona, muisca).
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const ArrowIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const CheckIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={1.8} {...p}>
    <path d="M4.5 12.5l4.5 4.5L19.5 7" />
  </svg>
)

export const PlusIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const CameraIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={1.8} {...p}>
    <path d="M3 8.5A1.5 1.5 0 014.5 7h2.3l1.5-2h7.4l1.5 2h2.3A1.5 1.5 0 0121 8.5v9a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
)

export const MenuIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 8h16M4 16h16" />
  </svg>
)

export const CloseIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

/* Fuerza primitiva: rombo escalonado con mirada felina (jaguar) */
export const JaguarIcon = (p) => (
  <svg viewBox="0 0 48 48" {...base} {...p}>
    <path d="M24 4l20 20-20 20L4 24z" />
    <path d="M24 12l12 12-12 12-12-12z" />
    <path d="M17 22.5c2 -1.5 4 -1.5 5 0M26 22.5c1 -1.5 3 -1.5 5 0" />
    <path d="M24 27v3" />
  </svg>
)

/* Fluidez: ondas de agua que se enroscan como anaconda */
export const WaterIcon = (p) => (
  <svg viewBox="0 0 48 48" {...base} {...p}>
    <path d="M4 18c5 0 5-5 10-5s5 5 10 5 5-5 10-5 5 5 10 5" />
    <path d="M4 26c5 0 5-5 10-5s5 5 10 5 5-5 10-5 5 5 10 5" />
    <path d="M4 34c5 0 5-5 10-5s5 5 10 5 5-5 10-5 5 5 10 5" />
  </svg>
)

/* Nutrición: hoja / semilla */
export const LeafIcon = (p) => (
  <svg viewBox="0 0 48 48" {...base} {...p}>
    <path d="M10 38C10 20 22 8 40 8c0 18-12 30-30 30z" />
    <path d="M10 38L30 18M18 30h7M22 26v-6" />
  </svg>
)

/* Equilibrio: sol y luna (ciclo, descanso) */
export const SunMoonIcon = (p) => (
  <svg viewBox="0 0 48 48" {...base} {...p}>
    <circle cx="24" cy="24" r="9" />
    <path d="M24 15a9 9 0 000 18" fill="currentColor" fillOpacity="0.18" />
    <path d="M24 4v5M24 39v5M4 24h5M39 24h5M9.9 9.9l3.5 3.5M34.6 34.6l3.5 3.5M9.9 38.1l3.5-3.5M34.6 13.4l3.5-3.5" />
  </svg>
)

export const WhatsAppIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0012.04 2zm0 18.15h-.01a8.23 8.23 0 01-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 01-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 018.24 8.25c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 00-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29z" />
  </svg>
)

export const SpotifyIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.59 14.42a.62.62 0 01-.86.21c-2.35-1.44-5.3-1.76-8.79-.96a.62.62 0 11-.28-1.22c3.81-.87 7.08-.5 9.72 1.11.3.18.39.57.21.86zm1.22-2.72a.78.78 0 01-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 01-.45-1.5c3.63-1.1 8.15-.57 11.24 1.33.37.23.48.71.25 1.08zm.1-2.83C14.69 8.95 9.37 8.78 6.3 9.71a.94.94 0 11-.54-1.8c3.53-1.07 9.39-.86 13.1 1.34a.94.94 0 01-.95 1.62z" />
  </svg>
)

export const FormIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={1.7} {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 8h6M9 12h6M9 16h3" />
  </svg>
)

export const InstagramIcon = (p) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={1.7} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

export const TikTokIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M16.6 5.82A4.28 4.28 0 0115.54 3h-3.09v12.4a2.59 2.59 0 01-2.59 2.5 2.6 2.6 0 01-2.6-2.6 2.6 2.6 0 013.37-2.48V9.66a5.7 5.7 0 00-.77-.05 5.69 5.69 0 105.69 5.69V9.01a7.35 7.35 0 004.3 1.38V7.3a4.3 4.3 0 01-3.25-1.48z" />
  </svg>
)

/* Divisor con greca escalonada precolombina */
export function GrecaDivider({ className = '' }) {
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern id="greca" width="28" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M0 13h4V3h10v6h-4V7M14 13h4V3h10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#greca)" />
    </svg>
  )
}

/* Ondas de agua animadas para separar secciones */
export function WaveBand({ className = '', color = 'currentColor' }) {
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <svg className="animate-drift absolute inset-y-0 left-0 h-full w-[110%]" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path
          d="M0 40c120-28 240-28 360 0s240 28 360 0 240-28 360 0 240 28 360 0v40H0z"
          fill={color}
          fillOpacity="0.35"
        />
      </svg>
      <svg className="animate-drift-slow absolute inset-y-0 left-0 h-full w-[110%]" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path d="M0 50c160-30 320-30 480 0s320 30 480 0 320-30 480 0v30H0z" fill={color} />
      </svg>
    </div>
  )
}
