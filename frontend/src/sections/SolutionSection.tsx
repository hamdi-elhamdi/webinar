import { TrendingUp, Brain, Package, CalendarCheck, Search, type LucideProps } from 'lucide-react'
import type { ForwardRefExoticComponent, RefAttributes } from 'react'

type LucideIcon = ForwardRefExoticComponent<Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>>

const features: { Icon: LucideIcon; label: string }[] = [
  { Icon: TrendingUp, label: 'Analyse vos ventes' },
  { Icon: Brain, label: 'Anticipe la demande' },
  { Icon: Package, label: 'Optimise vos stocks' },
  { Icon: CalendarCheck, label: 'Automatise les plannings' },
  { Icon: Search, label: 'Détecte le gaspillage' },
]

export default function SolutionSection() {
  return (
    <section id="solution" className="bg-[#fafafa] py-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-12">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-xs font-semibold text-[#FF8400] uppercase tracking-[2px]">// SOLUTION</p>
          <h2 className="font-oswald text-4xl sm:text-5xl font-bold text-[#1a1a1a] max-w-3xl leading-[1.15]">
            Un directeur opérationnel IA pour votre restaurant.
          </h2>
          <p className="font-geist text-base text-[#666666] max-w-2xl leading-relaxed">
            Un système d&apos;intelligence artificielle conçu pour piloter les opérations d&apos;un restaurant en temps réel.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
          {features.map(({ Icon, label }) => (
            <div key={label} className="bg-[#f0f0f0] rounded-2xl p-7 flex flex-col items-center gap-4">
              <Icon size={32} color="#FF8400" />
              <p className="font-mono text-sm font-semibold text-[#1a1a1a] text-center">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
