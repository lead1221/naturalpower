const WORDS = ['Fuerza primitiva', 'Agua', 'Ritmo', 'Raíz', 'Jaguar', 'Respira', 'Anaconda', 'Calma', 'Puma', 'Fluye', 'Gorila', 'Natural Power']

export default function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="relative overflow-hidden border-y border-gold/20 bg-jungle py-6" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className={`font-serif text-3xl sm:text-4xl ${i % 2 ? 'italic text-gold' : 'text-bone/90'}`}>{w}</span>
            <span className="h-2 w-2 rotate-45 border border-gold/70" />
          </span>
        ))}
      </div>
    </div>
  )
}
