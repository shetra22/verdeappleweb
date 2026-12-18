import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'verde-emerald': '#0B2419',
        'verde-forest': '#123D2B',
        'verde-apple': '#78B957',
        'verde-gold': '#C9A45C',
        'verde-ivory': '#F5F3E9',
        'verde-black': '#050806',
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'verde-radial':
          'radial-gradient(circle at 50% 35%, rgba(120, 185, 87, 0.16) 0%, rgba(18, 61, 43, 0.32) 38%, rgba(5, 8, 6, 0.98) 78%)',
        'verde-hero':
          'linear-gradient(180deg, #050806 0%, #0B2419 45%, #050806 100%)',
        'verde-gold-sheen':
          'linear-gradient(120deg, #C9A45C 0%, #F5F3E9 48%, #78B957 100%)',
      },
      boxShadow: {
        'verde-glow': '0 0 60px -12px rgba(120, 185, 87, 0.35)',
        'verde-gold': '0 0 40px -10px rgba(201, 164, 92, 0.35)',
      },
      animation: {
        'float-slow': 'verdeFloat 7s ease-in-out infinite',
        'pulse-soft': 'verdePulseSoft 4s ease-in-out infinite',
        shimmer: 'verdeShimmer 3.2s linear infinite',
      },
      keyframes: {
        verdeFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        verdePulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
        verdeShimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
