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
        // Nova Solidum Color Palette - Regra 60/30/10
        // 60% - Cor predominante (Navy)
        navy: {
          DEFAULT: '#1a2744',
          dark: '#0f1721',
          light: '#243552',
        },
        // 30% - Cor secundária (Branco/Cinza)
        gray: {
          DEFAULT: '#6b7280',
          light: '#f9fafb',
          lighter: '#f3f4f6',
          dark: '#374151',
          darker: '#1f2937',
        },
        // 10% - Cor de destaque (Vermelho - apenas CTAs)
        red: {
          DEFAULT: '#dc2626',
          dark: '#b91c1c',
          light: '#ef4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      spacing: {
        'xs': '0.5rem',
        'sm': '1rem',
        'md': '2rem',
        'lg': '3rem',
        'xl': '4rem',
        '2xl': '6rem',
      },
      borderRadius: {
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'red': '0 4px 14px 0 rgba(220, 38, 38, 0.15)',
        'red-lg': '0 10px 30px 0 rgba(220, 38, 38, 0.2)',
      },
    },
  },
  plugins: [],
}
export default config
