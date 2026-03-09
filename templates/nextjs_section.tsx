/**
 * Template: Next.js Section Component (Server Component)
 * Usage: Copy, rename file to <Name>Section.tsx, replace <Name> and content.
 *
 * Rules:
 * - Server Component by default (no "use client" unless hooks/events needed)
 * - All text in French
 * - Mobile-first Tailwind classes
 * - Semantic HTML: <section> with id for anchor links
 */

// Remove this import if section has no interactivity
// "use client"  ← add at top of file if useState/useEffect/handlers needed

interface <Name>SectionProps {
  // Add props if needed, or remove interface for static sections
}

export default function <Name>Section({}: <Name>SectionProps) {
  return (
    <section
      id="<section-id>"  // e.g. "fonctionnalites", "tarifs"
      className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Titre de la section
          </h2>
          <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
            Sous-titre ou description courte de la section.
          </p>
        </div>

        {/* Section content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Card / item 1 */}
          <div className="rounded-xl border border-gray-200 p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
              {/* Icon */}
              <span className="text-orange-500 text-xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Titre de la carte
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Description de la carte. Courte, directe, orientée bénéfice.
            </p>
          </div>

          {/* Repeat cards as needed */}
        </div>

        {/* Optional CTA */}
        <div className="text-center mt-10">
          <a
            href="#demo"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Demander une démo
          </a>
        </div>

      </div>
    </section>
  );
}
