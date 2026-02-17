// =====================================================
// JARDÍN DEL SOL - CONFIGURACIÓN DE MARCA Y ESTILOS
// Vivero de plantas - Villa Ramallo, Provincia de Buenos Aires
// =====================================================

export const brandColors = {
  // Colores principales - Paleta Verde Natural (referencia imágenes)
  primary: {
    50: '#f0fdf4', // Verde muy claro
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e', // Verde principal - Jardin del Sol
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  
  secondary: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#2d8a5e', // Verde teal - Secundario
    600: '#256f4a',
    700: '#1e5639',
    800: '#173d28',
    900: '#0f2518',
  },
  
  accent: {
    50: '#f8faf8',
    100: '#e8eee9',
    200: '#d1ddd3',
    300: '#a3bba7',
    400: '#75997b',
    500: '#1a3d21', // Verde oscuro - Acento
    600: '#153119',
    700: '#102611',
    800: '#0a1c0a',
    900: '#051104',
  },
  
  background: {
    light: '#f0fdf4', // Verde muy suave
    DEFAULT: '#ffffff',
    dark: '#ecfdf5',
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
  
  // Colores específicos para productos (plantas)
  product: {
    category1: '#22c55e',    // Verde principal
    category2: '#2d8a5e',    // Verde teal
    category3: '#f0fdf4',    // Verde claro
    category4: '#1a3d21',    // Verde oscuro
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
    focusBorderColor: brandColors.primary[600],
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
  name: 'Jardin del Sol',
  tagline: 'Traé la belleza de la naturaleza a tu hogar',
  description: 'Vivero de plantas en Villa Ramallo, provincia de Buenos Aires. Plantas de interior, exterior, cactus, suculentas y más. Asesoramiento personalizado.',
  website: 'https://jardindelsol.com.ar',
  email: 'contacto@jardindelsol.com.ar',
  phone: '0340 753-2790',
  whatsapp: '543407532790',
  address: 'Villa Ramallo, Provincia de Buenos Aires, Argentina',
  
  // Configuración de redes sociales
  social: {
    instagram: '@jardindelsol',
    facebook: 'JardinDelSol',
    tiktok: '@jardindelsol',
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
    discountPercentage: 0,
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

