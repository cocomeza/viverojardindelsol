/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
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
          forest: '#2E6A4B',
        },
        secondary: {
          50: '#f8faf8',
          100: '#e8eee9',
          200: '#d1ddd3',
          500: '#2d8a5e',
          600: '#256f4a',
        },
        background: {
          light: '#F8F8F8',
          DEFAULT: '#ffffff',
          warm: '#F5F5F5',
        },
        product: {
          coral: '#E07B5B',
          lavender: '#E6B3D9',
          cream: '#F0EAD6',
          mint: '#dcfce7',
        },
        order: {
          pendiente: '#f59e0b',
          confirmado: '#3b82f6',
          preparando: '#8b5cf6',
          enviado: '#06b6d4',
          entregado: '#22c55e',
          cancelado: '#ef4444',
        },
        stock: {
          high: '#22c55e',
          medium: '#f59e0b',
          low: '#ef4444',
          out: '#6b7280',
        },
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        script: ['Dancing Script', 'cursive'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem',
        },
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      screens: {
        xs: '475px',
        '3xl': '1600px',
      },
    },
  },
  plugins: [],
}
