import { TrendingUp, Users, Trash2, Calendar, EyeOff, type LucideProps } from 'lucide-react'
import type { ForwardRefExoticComponent, RefAttributes } from 'react'

type LucideIcon = ForwardRefExoticComponent<Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>>

const row1: { Icon: LucideIcon; title: string; description: string }[] = [
  { Icon: TrendingUp, title: 'Hausse des coûts', description: "Matières premières, énergie, charges sociales... tout augmente." },
  { Icon: Users, title: 'Pénurie de personnel', description: "Recrutement difficile, turnover élevé, plannings complexes." },
  { Icon: Trash2, title: 'Gaspillage alimentaire', description: "Des tonnes de nourriture jetées chaque mois, sans visibilité." },
]
const row2: { Icon: LucideIcon; title: string; description: string }[] = [
  { Icon: Calendar, title: 'Plannings impossibles', description: "Gérer les disponibilités, le droit du travail et l'affluence en même temps." },
  { Icon: EyeOff, title: 'Zéro visibilité', description: "Décisions à l'aveugle, sans données fiables ni anticipation." },
]

function PainCard({ Icon, title, description }: { Icon: LucideIcon; title: string; description: string }) {
  return (
    <div className="bg-[#f0f0f0] rounded-2xl p-6 flex flex-col gap-3 flex-1">
      <Icon size={24} color="#FF8400" />
      <h3 className="font-mono text-sm font-semibold text-[#1a1a1a]">{title}</h3>
      <p className="font-geist text-sm text-[#666666] leading-relaxed">{description}</p>
    </div>
  )
}

export default function ProblemSection() {
  return (
    <section id="fonctionnalites" className="bg-[#fafafa] py-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-xs font-semibold text-[#FF8400] uppercase tracking-[2px]">// PROBLÈME</p>
          <h2 className="font-oswald text-4xl sm:text-5xl font-bold text-[#1a1a1a] max-w-3xl leading-[1.15]">
            Gérer un restaurant est devenu un cauchemar opérationnel.
          </h2>
        </div>

        {/* Row 1 — 3 cards */}
        <div className="flex flex-col md:flex-row gap-4">
          {row1.map((p) => <PainCard key={p.title} {...p} />)}
        </div>

        {/* Row 2 — 2 cards centered */}
        <div className="flex flex-col md:flex-row gap-4 md:px-[16.67%]">
          {row2.map((p) => <PainCard key={p.title} {...p} />)}
        </div>

        {/* Conclusion */}
        <div className="flex flex-col items-center gap-3 pt-8">
          <p className="font-oswald text-2xl font-semibold text-[#1a1a1a] text-center">
            La plupart des restaurants ne manquent pas de clients.
          </p>
          <p className="font-oswald text-2xl font-semibold text-[#FF8400] text-center">
            Ils manquent d&apos;un système intelligent pour piloter leur activité.
          </p>
        </div>
      </div>
    </section>
  )
}
