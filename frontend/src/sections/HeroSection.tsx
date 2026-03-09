export default function HeroSection() {
  return (
    <section className="bg-white pt-[100px] pb-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#fafafa] border border-[#2E2E2E] rounded-full px-5 py-2">
          <span className="w-2 h-2 rounded-full bg-[#FF8400] flex-shrink-0" />
          <span className="font-mono text-xs font-medium text-[#666666]">
            Pour les restaurateurs qui veulent reprendre le contrôle de leur marge
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-oswald text-5xl sm:text-6xl font-bold text-[#1a1a1a] leading-[1.1] max-w-4xl">
          L&apos;IA qui augmente la rentabilité de votre restaurant.
        </h1>

        {/* Subline */}
        <p className="font-geist text-lg text-[#666666] max-w-2xl leading-relaxed">
          Réduisez le gaspillage alimentaire, optimisez les plannings et automatisez votre gestion opérationnelle grâce à un directeur opérationnel IA disponible 24h/24.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#demo"
            className="font-mono text-sm font-medium bg-[#FF8400] text-white px-6 py-3 rounded-full hover:bg-[#e67600] transition-colors w-full sm:w-auto text-center"
          >
            Demander une démo
          </a>
          <a
            href="#resultats"
            className="font-mono text-sm font-medium bg-white text-[#1a1a1a] border border-[#2E2E2E] px-6 py-3 rounded-full hover:bg-gray-50 transition-colors w-full sm:w-auto text-center"
          >
            Voir les résultats
          </a>
        </div>
      </div>
    </section>
  )
}
