// =====================================================
// BOUTIQUE LOCAL - CONFIGURACIÓN DE MARCA Y ESTILOS
// Tienda de ropa minorista - Estilo provincia de Buenos Aires
// =====================================================

export const brandColors = {
  // Colores principales - Paleta Custom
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
  
  background: {
    light: '#f8eff0', // Dawn Pink
    DEFAULT: '#ffffff',
    dark: '#f5e0e3',
  },
  
  // Colores funcionales
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  
  // Colores neutros
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  
  // WhatsApp verde
  whatsapp: '#25D366',
  
  // Colores específicos para productos
  product: {
    category1: '#c82757',    // Maroon Flush
    category2: '#e87eb2',     // Carissma
    category3: '#f8eff0',     // Dawn Pink
    category4: '#19222d',     // Mirage
  },
  
  // Colores para estados de pedidos
  orderStatus: {
    pendiente: '#f59e0b',
    confirmado: '#3b82f6',
    preparando: '#8b5cf6',
    enviado: '#06b6d4',
    entregado: '#22c55e',
    cancelado: '#ef4444',
  },
  
  // Colores para stock
  stock: {
    high: '#22c55e',    // Verde - stock alto
    medium: '#f59e0b',  // Amarillo - stock medio
    low: '#ef4444',     // Rojo - stock bajo
    out: '#6b7280',     // Gris - sin stock
  }
};

// Configuración de tipografías
export const brandFonts = {
  primary: {
    family: 'Inter, system-ui, -apple-system, sans-serif',
    weights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    }
  },
  
  mono: {
    family: '"Fira Code", "Monaco", "Consolas", monospace',
  }
};

// Configuración de espaciado
export const brandSpacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
  '4xl': '6rem',   // 96px
};

// Configuración de bordes redondeados
export const brandRadius = {
  none: '0',
  sm: '0.125rem',   // 2px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px',
};

// Configuración de sombras
export const brandShadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
};

// Configuración de animaciones
export const brandAnimations = {
  transition: {
    fast: '150ms ease-in-out',
    normal: '300ms ease-in-out',
    slow: '500ms ease-in-out',
  },
  
  bounce: 'bounce 1s infinite',
  pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  spin: 'spin 1s linear infinite',
  
  fadeIn: 'fadeIn 0.5s ease-in-out',
  slideUp: 'slideUp 0.3s ease-out',
  slideDown: 'slideDown 0.3s ease-out',
};

// Configuración de breakpoints
export const brandBreakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Configuración de z-index
export const brandZIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modal: 1040,
  popover: 1050,
  tooltip: 1060,
  toast: 1070,
};

// Configuración específica para componentes
export const brandComponents = {
  header: {
    height: '4rem', // 64px
    backgroundColor: brandColors.primary[600],
    textColor: '#ffffff',
  },
  
  sidebar: {
    width: '16rem', // 256px
    backgroundColor: brandColors.gray[50],
    borderColor: brandColors.gray[200],
  },
  
  card: {
    backgroundColor: '#ffffff',
    borderColor: brandColors.gray[200],
    borderRadius: brandRadius.lg,
    shadow: brandShadows.md,
    padding: brandSpacing.lg,
  },
  
  button: {
    primary: {
      backgroundColor: brandColors.primary[600],
      textColor: '#ffffff',
      hoverColor: brandColors.primary[700],
    },
    secondary: {
      backgroundColor: brandColors.secondary[500],
      textColor: '#ffffff',
      hoverColor: brandColors.secondary[600],
    },
    accent: {
      backgroundColor: brandColors.accent[500],
      textColor: '#ffffff',
      hoverColor: brandColors.accent[600],
    },
  },
  
  input: {
    borderColor: brandColors.gray[300],
    focusBorderColor: brandColors.primary[500],
    errorBorderColor: brandColors.error,
    borderRadius: brandRadius.md,
  },
  
  productCard: {
    backgroundColor: '#ffffff',
    borderColor: brandColors.gray[200],
    borderRadius: brandRadius.lg,
    shadow: brandShadows.sm,
    hoverShadow: brandShadows.lg,
  },
  
  statusBadge: {
    borderRadius: brandRadius.full,
    padding: `${brandSpacing.sm} ${brandSpacing.md}`,
    fontSize: '0.875rem',
    fontWeight: brandFonts.primary.weights.medium,
  },
};

// Configuración de temas
export const brandThemes = {
  light: {
    background: '#ffffff',
    surface: brandColors.gray[50],
    text: brandColors.gray[900],
    textSecondary: brandColors.gray[600],
    border: brandColors.gray[200],
  },
  
  dark: {
    background: brandColors.gray[900],
    surface: brandColors.gray[800],
    text: brandColors.gray[100],
    textSecondary: brandColors.gray[400],
    border: brandColors.gray[700],
  },
};

// Configuración de la marca
export const brandInfo = {
  name: 'Boutique Local',
  tagline: 'Tu tienda de ropa en provincia',
  description: 'Tienda de ropa minorista en provincia de Buenos Aires. Moda accesible y de calidad para toda la familia',
  website: 'https://boutiquelocal.com',
  email: 'contacto@boutiquelocal.com',
  phone: '0340 753-2790',
  whatsapp: '543407532790',
  address: 'Provincia de Buenos Aires, Argentina',
  
  // Configuración de redes sociales
  social: {
    instagram: '@boutiquelocal',
    facebook: 'BoutiqueLocal',
    tiktok: '@boutiquelocal',
  },
  
  // Configuración de horarios
  hours: {
    monday: '9:00-18:00',
    tuesday: '9:00-18:00',
    wednesday: '9:00-18:00',
    thursday: '9:00-18:00',
    friday: '9:00-18:00',
    saturday: '9:00-13:00',
    sunday: 'Cerrado',
  },
  
  // Configuración de métodos de pago
  paymentMethods: [
    'Transferencia bancaria',
    'Efectivo',
    'MercadoPago',
    'Tarjeta de crédito',
  ],
  
  // Configuración de envío
  shipping: {
    cost: 0,
    freeThreshold: 50000,
    estimatedDays: '3-5 días hábiles',
  },
  
  // Configuración de compras
  retail: {
    minOrderAmount: 0,
    freeShippingThreshold: 15000, // Envío gratis desde $15.000
    discountPercentage: 0, // Sin descuentos por defecto en minorista
  },
};

export default {
  colors: brandColors,
  fonts: brandFonts,
  spacing: brandSpacing,
  radius: brandRadius,
  shadows: brandShadows,
  animations: brandAnimations,
  breakpoints: brandBreakpoints,
  zIndex: brandZIndex,
  components: brandComponents,
  themes: brandThemes,
  brand: brandInfo,
};

