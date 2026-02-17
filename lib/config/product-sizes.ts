// =====================================================
// CONFIGURACIÓN DE TAMAÑOS - Jardin del Sol
// =====================================================
// Tamaños disponibles para plantas (altura, maceta, etc.)
// Adaptado para vivero de plantas
// =====================================================

export const PRODUCT_SIZES = {
  // Altura de la planta (cm)
  ALTURA: [
    '20 cm',
    '30 cm',
    '40 cm',
    '50 cm',
    '60 cm',
    '70 cm',
    '80 cm',
    '90 cm',
    '100 cm',
    '120 cm',
    '150 cm',
  ],

  // Tamaño de maceta
  MACETA: [
    'S',
    'M',
    'L',
    'XL',
  ],

  // Maceta en litros (para plantas más grandes)
  MACETA_LITROS: [
    '1 L',
    '2 L',
    '3 L',
    '5 L',
    '10 L',
    '15 L',
    '20 L',
  ],

  // Para cactus y suculentas - tamaño
  CACTUS_SUCULENTAS: [
    'Mini',
    'Pequeño',
    'Mediano',
    'Grande',
  ],

  // Todas las opciones combinadas
  ALL: [
    '20 cm', '30 cm', '40 cm', '50 cm', '60 cm', '70 cm', '80 cm', '90 cm', '100 cm', '120 cm', '150 cm',
    'S', 'M', 'L', 'XL',
    '1 L', '2 L', '3 L', '5 L', '10 L', '15 L', '20 L',
    'Mini', 'Pequeño', 'Mediano', 'Grande',
  ]
} as const;

// Función helper para obtener tamaños por tipo
export function getSizesByType(type: 'ALTURA' | 'MACETA' | 'MACETA_LITROS' | 'CACTUS_SUCULENTAS' | 'ALL'): string[] {
  return PRODUCT_SIZES[type] || PRODUCT_SIZES.ALL;
}

// Función para validar si un tamaño es válido
export function isValidSize(size: string): boolean {
  return PRODUCT_SIZES.ALL.includes(size);
}

// Función para determinar el tipo de tamaño
export function getSizeType(size: string): 'ALTURA' | 'MACETA' | 'MACETA_LITROS' | 'CACTUS_SUCULENTAS' | 'UNKNOWN' {
  if (PRODUCT_SIZES.ALTURA.includes(size)) return 'ALTURA';
  if (PRODUCT_SIZES.MACETA.includes(size)) return 'MACETA';
  if (PRODUCT_SIZES.MACETA_LITROS.includes(size)) return 'MACETA_LITROS';
  if (PRODUCT_SIZES.CACTUS_SUCULENTAS.includes(size)) return 'CACTUS_SUCULENTAS';
  return 'UNKNOWN';
}
