import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/sections/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: '#FF8400',
      },
      fontFamily: {
        oswald: ['var(--font-oswald)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
        geist: ['var(--font-geist)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
