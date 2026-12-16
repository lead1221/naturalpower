// Separador visual sin texto: ondas de agua en dorado y azul petróleo.
export default function Marquee() {
  return (
    <div className="relative h-20 overflow-hidden bg-jungle" aria-hidden="true">
      <svg className="wave absolute left-0 top-5 h-10 w-[200%]" viewBox="0 0 1600 40" preserveAspectRatio="none">
        <path
          d="M0 20 Q100 0 200 20 T400 20 T600 20 T800 20 T1000 20 T1200 20 T1400 20 T1600 20"
          fill="none"
          stroke="#C5A059"
          strokeOpacity=".45"
          strokeWidth="1.2"
        />
      </svg>
      <svg className="wave slow absolute left-0 top-9 h-10 w-[200%]" viewBox="0 0 1600 40" preserveAspectRatio="none">
        <path
          d="M0 20 Q50 34 100 20 T200 20 T300 20 T400 20 T500 20 T600 20 T700 20 T800 20 T900 20 T1000 20 T1100 20 T1200 20 T1300 20 T1400 20 T1500 20 T1600 20"
          fill="none"
          stroke="#2C4C54"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  )
}
