import type { Metadata } from 'next'
import { Oswald, JetBrains_Mono, Inter } from 'next/font/google'
import './globals.css'

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "restoAI — L'IA pour votre restaurant",
  description:
    "Réduisez le gaspillage, optimisez vos plannings et pilotez vos opérations avec un directeur opérationnel IA disponible 24h/24.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${oswald.variable} ${jetbrainsMono.variable} ${inter.variable} font-geist`}>
        {children}
      </body>
    </html>
  )
}
