const starterFeatures = ['Plateforme complète', 'Analytics avancés', 'Gestion des stocks']
const proFeatures = ['Plateforme complète', 'Agents IA opérationnels', 'Automations complètes', 'Support prioritaire']

export default function PricingSection() {
  return (
    <section id="tarifs" className="bg-[#fafafa] py-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-xs font-semibold text-[#FF8400] uppercase tracking-[2px]">// TARIFS</p>
          <h2 className="font-oswald text-4xl font-bold text-[#1a1a1a] max-w-2xl leading-[1.15]">
            Un investissement qui se rentabilise dès le premier mois.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
          {/* Starter */}
          <div className="bg-[#f0f0f0] rounded-2xl flex flex-col overflow-hidden">
            <div className="px-8 pt-8 pb-6 border-b border-[#2E2E2E]/10">
              <p className="font-mono text-sm font-semibold text-[#666666] mb-2">Starter</p>
              <div className="flex items-baseline gap-1">
                <span className="font-oswald text-4xl font-bold text-[#1a1a1a]">89€</span>
                <span className="font-geist text-sm text-[#666666]">/mois</span>
              </div>
            </div>
            <div className="px-8 py-8 flex flex-col gap-4 flex-1">
              {starterFeatures.map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#1a1a1a] flex-shrink-0">✓</span>
                  <span className="font-geist text-sm text-[#666666]">{f}</span>
                </div>
              ))}
            </div>
            <div className="px-8 pb-8">
              <a
                href="#demo"
                className="flex items-center justify-center h-12 rounded-2xl bg-white border border-[#2E2E2E] font-mono text-sm font-semibold text-[#1a1a1a] hover:bg-gray-50 transition-colors"
              >
                Commencer
              </a>
            </div>
          </div>

          {/* Pro */}
          <div className="bg-[#f0f0f0] rounded-2xl border-2 border-[#FF8400] flex flex-col overflow-hidden relative">
            <div className="px-8 pt-8 pb-6 border-b border-[#2E2E2E]/10">
              <div className="inline-flex items-center bg-[#FF8400] text-white font-mono text-xs font-bold px-3 py-1 rounded-full mb-2">
                Recommandé
              </div>
              <p className="font-mono text-sm font-semibold text-[#FF8400] mb-2">Pro</p>
              <div className="flex items-baseline gap-1">
                <span className="font-oswald text-4xl font-bold text-[#1a1a1a]">119€</span>
                <span className="font-geist text-sm text-[#666666]">/mois</span>
              </div>
            </div>
            <div className="px-8 py-8 flex flex-col gap-4 flex-1">
              {proFeatures.map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#FF8400] flex-shrink-0">✓</span>
                  <span className="font-geist text-sm text-[#666666]">{f}</span>
                </div>
              ))}
            </div>
            <div className="px-8 pb-8">
              <a
                href="#demo"
                className="flex items-center justify-center h-12 rounded-2xl bg-[#FF8400] font-mono text-sm font-semibold text-white hover:bg-[#e67600] transition-colors"
              >
                Demander une démo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
