'use client'

import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <nav
        className="max-w-7xl mx-auto px-20 flex items-center justify-between h-[72px]"
        aria-label="Navigation principale"
      >
        {/* Logo */}
        <a href="#" className="font-oswald text-2xl font-semibold text-[#1a1a1a] tracking-wide">
          restoAI
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#fonctionnalites" className="font-geist text-sm text-[#666666] hover:text-[#1a1a1a] transition-colors">
            Fonctionnalités
          </a>
          <a href="#tarifs" className="font-geist text-sm text-[#666666] hover:text-[#1a1a1a] transition-colors">
            Tarifs
          </a>
          <a href="#resultats" className="font-geist text-sm text-[#666666] hover:text-[#1a1a1a] transition-colors">
            Résultats
          </a>
          <a
            href="#demo"
            className="font-mono text-sm font-medium bg-[#FF8400] text-white px-4 py-2.5 rounded-full hover:bg-[#e67600] transition-colors"
          >
            Demander une démo
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          <a href="#fonctionnalites" className="font-geist text-sm text-[#666666]" onClick={() => setMenuOpen(false)}>Fonctionnalités</a>
          <a href="#tarifs" className="font-geist text-sm text-[#666666]" onClick={() => setMenuOpen(false)}>Tarifs</a>
          <a href="#resultats" className="font-geist text-sm text-[#666666]" onClick={() => setMenuOpen(false)}>Résultats</a>
          <a href="#demo" className="font-mono text-sm font-medium bg-[#FF8400] text-white px-4 py-2.5 rounded-full text-center" onClick={() => setMenuOpen(false)}>
            Demander une démo
          </a>
        </div>
      )}
    </header>
  )
}
