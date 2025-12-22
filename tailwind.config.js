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
      // Colores personalizados - Paleta Custom
      colors: {
        // Primary - Maroon Flush (#c82757)
        primary: {
          50: '#f8eff0', // Dawn Pink
          100: '#f5e0e3',
          200: '#ecc0c7',
          300: '#e0a0ab',
          400: '#d4607a',
          500: '#c82757', // Maroon Flush - Principal
          600: '#b0234d',
          700: '#981f43',
          800: '#801b39',
          900: '#68172f',
        },
        
        // Secondary - Carissma (#e87eb2)
        secondary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#f5cfe6',
          300: '#f0b7d9',
          400: '#ec9fcc',
          500: '#e87eb2', // Carissma - Secundario
          600: '#d16a9e',
          700: '#ba568a',
          800: '#a34276',
          900: '#8c2e62',
        },
        
        // Accent - Mirage (#19222d)
        accent: {
          50: '#e8eaed',
          100: '#d1d5db',
          200: '#a3abb7',
          300: '#758193',
          400: '#47576f',
          500: '#19222d', // Mirage - Acento oscuro
          600: '#141b24',
          700: '#0f141b',
          800: '#0a0d12',
          900: '#050609',
        },
        
        // Background - Dawn Pink (#f8eff0)
        background: {
          light: '#f8eff0', // Dawn Pink
          DEFAULT: '#ffffff',
          dark: '#f5e0e3',
        },
        
        // Colores específicos para productos
        product: {
          category1: '#c82757',    // Maroon Flush
          category2: '#e87eb2',     // Carissma
          category3: '#f8eff0',     // Dawn Pink
          category4: '#19222d',     // Mirage
        },
        
        // Colores para estados de pedidos
        order: {
          pendiente: '#f59e0b',
          confirmado: '#3b82f6',
          preparando: '#8b5cf6',
          enviado: '#06b6d4',
          entregado: '#10b981',
          cancelado: '#ef4444',
        },
        
        // Colores para stock
        stock: {
          high: '#10b981',    // Verde - stock alto
          medium: '#f59e0b',  // Amarillo - stock medio
          low: '#ef4444',     // Rojo - stock bajo
          out: '#6b7280',     // Gris - sin stock
        },
        
        // WhatsApp verde
        whatsapp: '#25D366',
      },
      
      // Fuentes personalizadas
      fontFamily: {
        'brand': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'mono': ['Fira Code', 'Monaco', 'Consolas', 'monospace'],
      },
      
      // Espaciado personalizado
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      // Bordes redondeados personalizados
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      
      // Sombras personalizadas
      boxShadow: {
        'brand': '0 4px 20px -2px rgba(200, 39, 87, 0.3)',
        'brand-lg': '0 10px 40px -4px rgba(200, 39, 87, 0.4)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 8px 25px rgba(0, 0, 0, 0.15)',
      },
      
      // Animaciones personalizadas
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-x': 'gradient-x 15s ease infinite',
        'gradient-y': 'gradient-y 15s ease infinite',
        'gradient-xy': 'gradient-xy 15s ease infinite',
      },
      
      // Keyframes para animaciones
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        'gradient-y': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'center top'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'center bottom'
          },
        },
        'gradient-xy': {
          '0%, 100%': {
            'background-size': '400% 400%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '400% 400%',
            'background-position': 'right center'
          },
        },
      },
      
      // Configuración de gradientes
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-brand': 'linear-gradient(135deg, #c82757 0%, #e87eb2 50%, #c82757 100%)',
        'gradient-brand-horizontal': 'linear-gradient(90deg, #c82757 0%, #e87eb2 50%, #c82757 100%)',
      },
      
      // Configuración de contenedores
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
      
      // Configuración de z-index
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      
      // Configuración de screens
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
      
      // Configuración de aspect ratio
      aspectRatio: {
        '4/3': '4 / 3',
        '3/2': '3 / 2',
        '2/3': '2 / 3',
        '9/16': '9 / 16',
      },
      
      // Configuración de backdrop blur
      backdropBlur: {
        xs: '2px',
      },
      
      // Configuración de scrollbar (para navegadores webkit)
      scrollbar: {
        thin: 'thin',
        none: 'none',
      },
    },
  },
  plugins: [
    // Plugin para scrollbar personalizada
    function({ addUtilities }) {
      const newUtilities = {
        '.scrollbar-thin': {
          scrollbarWidth: 'thin',
          scrollbarColor: '#3b82f6 #f1f1f1',
        },
        '.scrollbar-none': {
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
        '.scrollbar-webkit': {
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: '#f1f1f1',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: '#ec4899',
            borderRadius: '4px',
            '&:hover': {
              background: '#db2777',
            },
          },
        },
      }
      addUtilities(newUtilities)
    },
    
    // Plugin para utilidades adicionales
    function({ addUtilities, theme }) {
      const newUtilities = {
        '.text-gradient': {
          background: 'linear-gradient(135deg, #e97341 0%, #d85a2a 50%, #b84822 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        '.text-gradient-horizontal': {
          background: 'linear-gradient(90deg, #e97341 0%, #d85a2a 50%, #b84822 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        '.bg-gradient-brand': {
          background: 'linear-gradient(135deg, #e97341 0%, #d85a2a 50%, #b84822 100%)',
        },
        '.bg-gradient-brand-horizontal': {
          background: 'linear-gradient(90deg, #e97341 0%, #d85a2a 50%, #b84822 100%)',
        },
        '.shadow-brand': {
          boxShadow: '0 4px 20px -2px rgba(233, 115, 65, 0.3)',
        },
        '.shadow-brand-lg': {
          boxShadow: '0 10px 40px -4px rgba(233, 115, 65, 0.4)',
        },
        '.card-hover': {
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
          },
        },
        '.btn-primary': {
          backgroundColor: theme('colors.primary.500'),
          color: '#ffffff',
          '&:hover': {
            backgroundColor: theme('colors.primary.600'),
          },
        },
        '.btn-secondary': {
          backgroundColor: theme('colors.secondary.500'),
          color: '#ffffff',
          '&:hover': {
            backgroundColor: theme('colors.secondary.600'),
          },
        },
        '.btn-accent': {
          backgroundColor: theme('colors.accent.500'),
          color: '#000000',
          '&:hover': {
            backgroundColor: theme('colors.accent.600'),
          },
        },
      }
      addUtilities(newUtilities)
    },
  ],
}
