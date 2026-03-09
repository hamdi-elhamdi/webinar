const steps = [
  {
    number: '01',
    title: 'Gestion intelligente des stocks',
    description: "Le système analyse vos ventes historiques, la météo, la saisonnalité et les tendances pour générer des commandes optimisées. Moins de pertes, moins de ruptures.",
    placeholder: '[ stocks_dashboard.view ]',
    imageRight: true,
  },
  {
    number: '02',
    title: 'Détection automatique du gaspillage',
    description: "Vos équipes prennent en photo les déchets alimentaires. L'IA analyse le type de produit, les quantités et les causes probables, puis recommande des ajustements de portions et de menus.",
    placeholder: '[ waste_detection.ai ]',
    imageRight: false,
  },
  {
    number: '03',
    title: 'Planning automatique des équipes',
    description: "L'IA prédit l'affluence, analyse les ventes passées et croise les disponibilités des salariés pour générer le planning optimal automatiquement.",
    placeholder: '[ schedule_planner.view ]',
    imageRight: true,
  },
  {
    number: '04',
    title: 'Agents IA opérationnels',
    description: "Parlez directement à l'IA par chat ou par voix. Exemples : « Crée le planning de la semaine prochaine », « Génère un contrat pour un serveur », « Donne-moi le rapport de marge du mois ».",
    placeholder: '[ ai_agent.chat ]',
    imageRight: false,
  },
]

export default function HowItWorksSection() {
  return (
    <section id="comment-ca-marche" className="bg-white py-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-xs font-semibold text-[#FF8400] uppercase tracking-[2px]">// COMMENT ÇA MARCHE</p>
          <h2 className="font-oswald text-4xl sm:text-5xl font-bold text-[#1a1a1a] max-w-3xl leading-[1.15]">
            4 modules IA qui travaillent pour vous.
          </h2>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-16">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`flex flex-col lg:flex-row items-center gap-12 ${!step.imageRight ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Text */}
              <div className="flex-1 flex flex-col gap-5">
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FF8400]">
                  <span className="font-mono text-lg font-bold text-[#111111]">{step.number}</span>
                </div>
                <h3 className="font-oswald text-3xl font-semibold text-[#1a1a1a] leading-[1.2]">{step.title}</h3>
                <p className="font-geist text-[15px] text-[#666666] leading-relaxed">{step.description}</p>
              </div>

              {/* Placeholder image */}
              <div className="flex-1 w-full h-60 rounded-2xl bg-[#f0f0f0] flex items-center justify-center">
                <span className="font-mono text-sm text-[#3D3D3D]">{step.placeholder}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
