# UI Design Reference

## Brand

- **Name:** restoAI
- **Primary color:** `#F97316` (orange-500 in Tailwind)
- **Background:** white `#FFFFFF` and dark gray `#111827` (gray-900)
- **Accent text:** orange for highlighted stats and key info
- **Font:** Inter (sans-serif), loaded via next/font

---

## Color Palette

| Token         | Hex       | Usage                                 |
|---------------|-----------|---------------------------------------|
| primary       | #F97316   | CTAs, accents, highlights, badges     |
| primary-dark  | #EA6C00   | Hover state for CTA buttons           |
| background    | #FFFFFF   | Default page background               |
| surface       | #F9FAFB   | Cards, alternating sections           |
| text-base     | #111827   | Body text, headings                   |
| text-muted    | #6B7280   | Subtitles, captions                   |
| border        | #E5E7EB   | Card borders, dividers                |
| success       | #10B981   | Success states                        |
| error         | #EF4444   | Error messages                        |

---

## Typography

| Role         | Size       | Weight | Notes                          |
|--------------|------------|--------|--------------------------------|
| H1 (hero)    | 3xl–5xl    | 800    | Responsive, centered           |
| H2 (section) | 2xl–3xl    | 700    | Section headings               |
| H3 (card)    | lg–xl      | 600    | Card/feature titles            |
| Body         | base (16px)| 400    | Paragraph text, #6B7280 muted  |
| Badge/label  | xs–sm      | 500    | Uppercase tracking             |
| Stat         | 4xl–5xl    | 800    | Results numbers, orange color  |

---

## Button Styles

| Variant   | Classes                                                              |
|-----------|----------------------------------------------------------------------|
| Primary   | `bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold` |
| Outlined  | `border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-6 py-3 rounded-full font-semibold` |
| Ghost     | `text-gray-700 hover:text-orange-500 font-medium`                   |

---

## Navbar

- **Left:** `restoAI` logo (text or SVG, orange accent on "AI")
- **Center/Right nav links:** Fonctionnalités | Tarifs | Résultats
- **Right CTA:** Orange pill button "Demander une démo"
- **Mobile:** Hamburger menu, links stack vertically
- **Sticky** at top with white background and subtle shadow on scroll

---

## Section Layouts

### 1. Hero
- Full-width centered section, `py-24` padding
- Small pill badge above headline: e.g. "🚀 Nouveau — IA opérationnelle pour restaurants"
- **H1** (large, bold): "L'IA qui augmente la rentabilité de votre restaurant."
- Subheadline paragraph in gray-500
- Two CTAs side by side: Primary (filled orange) + Secondary (outlined orange)
- Background: white or very light gray

### 2. Problem Section
- Background: `#F9FAFB` (light gray)
- Section title centered
- **2-column grid** (md:grid-cols-2, lg:grid-cols-3) of 5 cards
- Each card: icon (emoji or SVG) + bold title + description text
- Pain points: Hausse des coûts | Pénurie de personnel | Gaspillage alimentaire | Plannings impossibles | Zéro visibilité

### 3. Insight Section
- Background: white
- **2-column layout** side by side (left + right)
- Left: 3 current bad habits (intuition / Excel / outils fragmentés)
- Right: 4 consequences — last consequence in orange text
- Each item has a small icon/bullet

### 4. Solution Section
- Background: dark (gray-900) or very dark section
- Centered heading + subheading
- **5 horizontal pills / icon-cards** in a row (flex wrap on mobile)
- Each pill: small icon + label (Analyser | Anticiper | Optimiser | Automatiser | Détecter)

### 5. How It Works Section
- Background: alternating white/light
- Section title + numbered modules 01–04
- **Alternating layout**: text left/screenshot right, then screenshot left/text right
- Each module: number badge (01, 02…) + feature title + description paragraph
- Right side: placeholder image/screenshot of feature

### 6. Results Section
- Background: **orange** (`bg-orange-500`)
- White text throughout
- **3 big stats** centered in a row:
  - `-30%` de gaspillage alimentaire
  - `+5%` de marge supplémentaire
  - `10h` économisées par semaine
- Each stat: huge number + label below

### 7. Social Proof Section
- Background: white or light gray
- Centered title: "Ils nous font confiance"
- **4 credential cards** in a row: 10 ans | +1M€ CA | +40 restaurants | Partenaire Black & White
- Each card: big number + description

### 8. Pricing Section
- Background: white
- Centered title "Des tarifs simples et transparents"
- **2 plan cards** side by side (stacked on mobile):
  - **Starter** (89€/mois): outlined border, lists features
  - **Pro** (119€/mois): orange fill OR orange border + "Recommandé" badge
- Both cards have "Demander une démo" CTA

### 9. Demo Form Section (Final CTA)
- Background: dark or orange
- Centered heading: "Prêt à reprendre le contrôle ?"
- Form with 4 fields: Nom | Email | Nom du restaurant | Téléphone
- Large orange submit button: "Demander une démo"
- 3 states: idle | loading (button disabled + spinner) | success message | error message in French

---

## Footer

- **2-column layout**: left (logo + tagline) + right (nav links)
- Links: Fonctionnalités | Tarifs | Résultats | Contact
- Copyright line: `© 2024 restoAI. Tous droits réservés.`
- Optional tagline: "Fait avec IA à Paris 🇫🇷"

---

## Mobile Responsiveness

- All sections use `px-4 md:px-8 lg:px-16` horizontal padding
- Grids collapse to single column on mobile
- Two-column layouts stack vertically on mobile
- Font sizes scale down: `text-3xl md:text-5xl` for headings
- Navbar collapses to hamburger on mobile

---

## Design Images Reference

The PNG mockups in `design/` show the complete visual layout:
- `design/image.png` — Hero + Navbar + Problem section
- `design/image copy.png` — Insight + Solution sections
- `design/image copy 2.png` — HowItWorks + Results sections
- `design/image copy 3.png` — Pricing + Footer sections

Frontend components must faithfully reproduce these layouts using Tailwind CSS.
