// =====================================================
// CONFIGURACIÓN DE COLORES - Jardin del Sol
// =====================================================
// Colores para macetas, flores y atributos de plantas
// Adaptado para vivero
// =====================================================

export const PRODUCT_COLORS = [
  // Colores de maceta
  'Blanco',
  'Negro',
  'Gris',
  'Terracota',
  'Beige',
  'Natural',
  'Crema',
  
  // Colores de flor/hoja
  'Verde',
  'Verde Oscuro',
  'Verde Claro',
  'Verde Variegado',
  'Rosa',
  'Rojo',
  'Amarillo',
  'Naranja',
  'Blanco',
  'Morado',
  'Violeta',
  'Celeste',
  
  // Especiales para plantas
  'Multicolor',
  'Variegado',
] as const;

// Colores básicos (para filtros rápidos)
export const BASIC_COLORS = [
  'Blanco',
  'Negro',
  'Verde',
  'Rosa',
  'Rojo',
  'Amarillo',
  'Terracota',
] as const;

// Función helper para obtener todos los colores (sin duplicados)
export function getAllColors(): string[] {
  return [...new Set(PRODUCT_COLORS)];
}

// Función para obtener colores básicos
export function getBasicColors(): string[] {
  return [...BASIC_COLORS];
}

// Función para validar si un color es válido
export function isValidColor(color: string): boolean {
  return (PRODUCT_COLORS as readonly string[]).includes(color);
}

// Función para normalizar nombres de colores (case-insensitive)
export function normalizeColorName(color: string): string | null {
  const normalized = color.trim();
  const found = (PRODUCT_COLORS as readonly string[]).find(
    c => c.toLowerCase() === normalized.toLowerCase()
  );
  return found || null;
}

// Mapeo de colores a códigos hex (para visualización)
export const COLOR_HEX_MAP: Record<string, string> = {
  'Blanco': '#FFFFFF',
  'Negro': '#000000',
  'Gris': '#808080',
  'Terracota': '#E2725B',
  'Beige': '#F5F5DC',
  'Natural': '#F5E6D3',
  'Crema': '#FFFDD0',
  'Verde': '#22c55e',
  'Verde Oscuro': '#166534',
  'Verde Claro': '#86efac',
  'Verde Variegado': '#4ade80',
  'Rosa': '#ec4899',
  'Rojo': '#ef4444',
  'Amarillo': '#eab308',
  'Naranja': '#f97316',
  'Morado': '#a855f7',
  'Violeta': '#8b5cf6',
  'Celeste': '#06b6d4',
  'Multicolor': '#22c55e',
  'Variegado': '#86efac',
};

// Función para obtener el código hex de un color
export function getColorHex(color: string): string {
  return COLOR_HEX_MAP[color] || '#22c55e';
}
