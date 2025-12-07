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
        'shuttle': {
          50: '#fef9e7',
          100: '#fdf0c3',
          200: '#fbe68a',
          300: '#f8d447',
          400: '#f4c014',
          500: '#e4a907',
          600: '#c58103',
          700: '#9d5b06',
          800: '#82470d',
          900: '#6e3b11',
        },
        'court': {
          50: '#edfcf4',
          100: '#d3f8e3',
          200: '#abefcc',
          300: '#74e0ae',
          400: '#3cc98b',
          500: '#18ae6f',
          600: '#0c8d5a',
          700: '#0a714a',
          800: '#0b593c',
          900: '#0a4933',
        },
        'feather': {
          50: '#f0f7ff',
          100: '#e0eefe',
          200: '#baddfd',
          300: '#7ec3fc',
          400: '#3aa4f8',
          500: '#1088e9',
          600: '#046bc7',
          700: '#0555a1',
          800: '#094985',
          900: '#0d3d6e',
        },
        'net': {
          50: '#fdf4f3',
          100: '#fce7e4',
          200: '#fad3cd',
          300: '#f5b4aa',
          400: '#ed8878',
          500: '#e15f4d',
          600: '#cd432f',
          700: '#ac3524',
          800: '#8e2f22',
          900: '#772c22',
        },
        'racket': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        'energy': {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        'victory': {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        }
      },
      fontFamily: {
        'display': ['Anybody', 'system-ui', 'sans-serif'],
        'body': ['DM Sans', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'shuttle-fly': 'shuttle-fly 0.5s ease-out',
        'card-shine': 'card-shine 3s ease-in-out infinite',
        'score-pop': 'score-pop 0.3s ease-out',
        'bounce-in': 'bounce-in 0.6s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(244, 192, 20, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(244, 192, 20, 0.8)' },
        },
        'shuttle-fly': {
          '0%': { transform: 'scale(0) rotate(-45deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        'card-shine': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'score-pop': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        'bounce-in': {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
          '70%': { transform: 'scale(0.9)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(244, 192, 20, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(244, 192, 20, 0.8), 0 0 60px rgba(24, 174, 111, 0.3)' },
        },
      },
      backgroundImage: {
        'court-lines': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg stroke='%2318ae6f' stroke-width='0.5' stroke-opacity='0.2'%3E%3Cpath d='M0 30h60M30 0v60'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
export default config

