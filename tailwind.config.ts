import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        coral: '#ed6a5a',
        'coral-dark': '#d4503f',
        chiffon: '#f4f1bb',
        ash: '#9bc1bc',
        teal: '#5ca4a9',
        'teal-dark': '#4a8a8f',
        linen: '#e6ebe0',
        dark: '#1e3235',
        'dark-deep': '#152527',
        ink: '#1a1a1a',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 10vw, 9rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
      },
      spacing: {
        'section': '7rem',
        'section-sm': '4rem',
      },
      maxWidth: {
        'site': '1440px',
      },
    },
  },
  plugins: [],
}

export default config
