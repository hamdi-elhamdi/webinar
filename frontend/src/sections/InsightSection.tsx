const habits = [
  "À l'intuition",
  "Sur des fichiers Excel",
  "Avec des outils fragmentés",
]

const consequences = [
  { text: "Stocks mal gérés", highlight: false },
  { text: "Gaspillage récurrent", highlight: false },
  { text: "Équipes mal dimensionnées", highlight: false },
  { text: "Marge qui fond.", highlight: true },
]

export default function InsightSection() {
  return (
    <section className="bg-white py-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-20">
        {/* Left */}
        <div className="flex-1 flex flex-col gap-6">
          <p className="font-mono text-xs font-semibold text-[#FF8400] uppercase tracking-[2px]">// CONSTAT</p>
          <h2 className="font-oswald text-4xl font-bold text-[#1a1a1a] leading-[1.15]">
            La majorité des restaurateurs prennent leurs décisions...
          </h2>
          <div className="flex flex-col gap-3">
            {habits.map((habit) => (
              <div key={habit} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-sm bg-[#FF8400] flex-shrink-0" />
                <span className="font-geist text-base text-[#666666] leading-relaxed">{habit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="flex-1 bg-[#fafafa] rounded-2xl p-10 flex flex-col gap-4">
          <p className="font-mono text-xs font-semibold text-[#FF8400] uppercase tracking-[2px]">// RÉSULTAT</p>
          <div className="flex flex-col gap-4">
            {consequences.map((c) => (
              <p
                key={c.text}
                className={`font-mono text-sm font-medium ${c.highlight ? 'text-[#FF8400] text-base font-bold' : 'text-[#1a1a1a]'}`}
              >
                {c.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
