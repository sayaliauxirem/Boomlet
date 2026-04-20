import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        yellow: { DEFAULT: '#FACC15', 400: '#fbbf24', 500: '#FACC15', 600: '#ca8a04' },
        obsidian: { DEFAULT: '#111827', light: '#1f2937', lighter: '#374151' },
        pearl: '#FFFFFF',
        green: { DEFAULT: '#22C55E', light: '#86efac', dark: '#16a34a' },
        grey: { light: '#F3F4F6', mid: '#9ca3af', dark: '#6b7280' },
        brand: {
          yellow: '#FACC15',
          black: '#111827',
          white: '#FFFFFF',
          green: '#22C55E',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      clipPath: {
        'poly-btn': 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
        'poly-card': 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)',
        'poly-hero': 'polygon(0 0, 100% 0, 100% 85%, 95% 100%, 0 100%)',
        'poly-header': 'polygon(0 0, 100% 0, 100% 80%, 97% 100%, 0 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'counter': 'counter 2s ease-out forwards',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-in-up': 'slideInUp 0.4s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideInRight: {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        slideInUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
      boxShadow: {
        'float': '0 8px 32px rgba(0,0,0,0.12)',
        'float-lg': '0 16px 48px rgba(0,0,0,0.16)',
        'yellow': '0 4px 24px rgba(250,204,21,0.4)',
        'card': '0 4px 20px rgba(17,24,39,0.08)',
      },
    },
  },
  plugins: [
    function ({ addUtilities }: { addUtilities: (utilities: Record<string, Record<string, string>>) => void }) {
      addUtilities({
        '.clip-poly-btn': {
          'clip-path': 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
        },
        '.clip-poly-card': {
          'clip-path': 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)',
        },
        '.clip-poly-hero': {
          'clip-path': 'polygon(0 0, 100% 0, 100% 88%, 96% 100%, 0 100%)',
        },
        '.clip-poly-header': {
          'clip-path': 'polygon(0 0, 100% 0, 100% 75%, 94% 100%, 0 100%)',
        },
        '.clip-slant-r': {
          'clip-path': 'polygon(0 0, 100% 0, 100% 100%, 12px 100%)',
        },
        '.font-heading': { 'font-family': 'Montserrat, sans-serif' },
        '.font-body': { 'font-family': 'Inter, sans-serif' },
        '.font-price': { 'font-family': 'JetBrains Mono, monospace' },
        '.glass': {
          'background': 'rgba(255,255,255,0.1)',
          'backdrop-filter': 'blur(12px)',
          '-webkit-backdrop-filter': 'blur(12px)',
          'border': '1px solid rgba(255,255,255,0.2)',
        },
        '.glass-dark': {
          'background': 'rgba(17,24,39,0.8)',
          'backdrop-filter': 'blur(12px)',
          '-webkit-backdrop-filter': 'blur(12px)',
          'border': '1px solid rgba(255,255,255,0.1)',
        },
      });
    },
  ],
}

export default config
