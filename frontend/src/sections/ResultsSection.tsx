const stats = [
  { value: '-30%', label: 'de gaspillage alimentaire' },
  { value: '+5%', label: 'de marge supplémentaire' },
  { value: '10h', label: 'de gestion économisées / semaine' },
]

export default function ResultsSection() {
  return (
    <section id="resultats" className="bg-[#FF8400] py-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-16">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-xs font-semibold text-[#111111] uppercase tracking-[2px]">// RÉSULTATS</p>
          <h2 className="font-oswald text-4xl font-bold text-[#111111] max-w-2xl leading-[1.15]">
            Les restaurants qui utilisent restoAI constatent :
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full">
          {stats.map((stat) => (
            <div key={stat.value} className="bg-white rounded-2xl p-8 flex flex-col items-center gap-2">
              <p className="font-oswald text-5xl font-bold text-[#FF8400]">{stat.value}</p>
              <p className="font-mono text-sm font-medium text-[#1a1a1a] text-center">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
