const credentials = [
  { value: '+1M EUR', label: "de chiffre d'affaires" },
  { value: '+40', label: 'restaurants clients' },
  { value: '2013', label: 'date de création' },
  { value: 'B&W', label: 'partenaire groupe' },
]

export default function ProofSection() {
  return (
    <section className="bg-white py-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-xs font-semibold text-[#FF8400] uppercase tracking-[2px]">// PREUVE</p>
          <h2 className="font-oswald text-4xl font-bold text-[#1a1a1a] max-w-2xl leading-[1.15]">
            Plus de 10 ans d&apos;expertise data dans la restauration.
          </h2>
          <p className="font-geist text-base text-[#666666] leading-relaxed">
            Notre technologie s&apos;appuie sur une expertise construite depuis 2013.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {credentials.map((cred) => (
            <div key={cred.value} className="bg-[#fafafa] rounded-2xl p-8 flex flex-col items-center gap-2">
              <p className="font-oswald text-4xl font-bold text-[#1a1a1a]">{cred.value}</p>
              <p className="font-mono text-xs font-medium text-[#666666] text-center">{cred.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
