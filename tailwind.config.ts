import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'slate-blue': {
          50:  '#EEF2F5',
          100: '#D4E0E8',
          200: '#A9C2D1',
          300: '#7EA3BA',
          400: '#5385A3',
          500: '#3D5A6E',
          600: '#304858',
          700: '#233642',
          800: '#16242C',
          900: '#091216',
        },
        sage: {
          50:  '#F2F6F1',
          100: '#DCE9D9',
          200: '#B9D3B3',
          300: '#96BC8D',
          400: '#7AA674',
          500: '#6B9A65',
          600: '#547A50',
          700: '#3D5A3A',
          800: '#263A24',
          900: '#0F1A0E',
        },
        sand: {
          50:  '#FAF8F2',
          100: '#F2ECDB',
          200: '#E5D9B7',
          300: '#D8C693',
          400: '#CBB36F',
          500: '#BEA05C',
          600: '#977F49',
          700: '#705F37',
          800: '#4A3F24',
          900: '#231F12',
        },
        'warm-white': '#FAFAF8',
        charcoal:    '#2C2C2C',
        'light-stone': '#F0EDE6',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'Georgia', 'serif'],
        inter:     ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      animation: {
        'fade-in-up':    'fadeInUp 0.7s ease-out forwards',
        'fade-in':       'fadeIn 0.5s ease-out forwards',
        'mode-enter':    'modeEnter 0.45s cubic-bezier(0.22,1,0.36,1) forwards',
        'gentle-float':  'gentleFloat 4s ease-in-out infinite',
        'pulse-slow':    'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        modeEnter: {
          '0%':   { opacity: '0', transform: 'scale(0.96) translateY(12px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        gentleFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}

export default config
