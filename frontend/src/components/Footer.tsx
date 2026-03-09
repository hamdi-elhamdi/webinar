export default function Footer() {
  return (
    <footer className="bg-[#f5f5f5] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <span className="font-oswald text-xl font-semibold text-[#1a1a1a] tracking-wide">restoAI</span>
          <div className="flex flex-wrap gap-6">
            <a href="#fonctionnalites" className="font-geist text-sm text-[#666666] hover:text-[#1a1a1a] transition-colors">Fonctionnalités</a>
            <a href="#tarifs" className="font-geist text-sm text-[#666666] hover:text-[#1a1a1a] transition-colors">Tarifs</a>
            <a href="#demo" className="font-geist text-sm text-[#666666] hover:text-[#1a1a1a] transition-colors">Contact</a>
            <a href="#" className="font-geist text-sm text-[#666666] hover:text-[#1a1a1a] transition-colors">Mentions légales</a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#e8e8e8]" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="font-mono text-xs text-[#3D3D3D]">2026 restoAI. Tous droits réservés.</p>
          <p className="font-mono text-xs text-[#3D3D3D]">Fait avec IA à Paris</p>
        </div>
      </div>
    </footer>
  )
}
