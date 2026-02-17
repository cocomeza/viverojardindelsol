'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChevronDown, ChevronUp, X } from 'lucide-react'

interface FilterProps {
  products: any[]
  onFilterChange: (filters: any) => void
  categories: any[]
  availableColors?: string[]
  availableSizes?: string[]
}

export function ProductFilters({ products, onFilterChange, categories, availableColors, availableSizes }: FilterProps) {
  const [filters, setFilters] = useState({
    category: '',
    colors: [] as string[],
    sizes: [] as string[],
    priceMin: '',
    priceMax: '',
    search: '',
    sortBy: 'name',
    sortOrder: 'asc'
  })

  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    colors: false,
    sizes: false,
    price: false,
    sort: false
  })

  // Extraer opciones únicas de los productos
  const productColors = [...new Set(products.flatMap(p => p.colors || []))]
  
  // Combinar colores de productos con colores disponibles (de custom_colors)
  const allColors = [...new Set([
    ...productColors,
    ...(availableColors || [])
  ])].sort()
  
  // Combinar tamaños de productos con tamaños disponibles (custom_sizes y product_variants)
  const productSizes = [...new Set(products.flatMap(p => p.sizes || []))]
  const allSizes = [...new Set([
    ...productSizes,
    ...(availableSizes || [])
  ])].sort()

  // Validar que categories sea un array válido
  const validCategoriesArray = Array.isArray(categories) ? categories : []
  
  // Todas las categorías (mostrar todas sin importar group_type)
  const allCategories = validCategoriesArray
    .filter(cat => cat && cat.id && cat.name) // Filtrar categorías válidas
    .sort((a, b) => {
      // Ordenar primero por display_order si existe, luego por nombre
      const orderA = a.display_order || 999
      const orderB = b.display_order || 999
      if (orderA !== orderB) return orderA - orderB
      return (a.name || '').localeCompare(b.name || '')
    })
  
  // Contar productos por categoría
  const getCategoryCount = (categoryId: string) => 
    products.filter(p => p && p.category_id === categoryId).length
  
  // Log para depuración
  if (typeof window !== 'undefined') {
    console.log('🔍 ProductFilters - Categorías recibidas:', categories.length)
    console.log('🔍 ProductFilters - Categorías raw:', categories)
    console.log('🔍 ProductFilters - Todas las categorías filtradas:', allCategories.length)
    if (allCategories.length > 0) {
      console.log('🔍 ProductFilters - Primeras 5 categorías:', allCategories.slice(0, 5).map(c => ({ name: c.name, id: c.id, group_type: c.group_type })))
    } else {
      console.warn('⚠️ ProductFilters - No hay categorías para mostrar')
      console.warn('⚠️ ProductFilters - categories prop:', categories)
    }
  }
  

  // Contar productos por filtro
  const getColorCount = (color: string) => 
    products.filter(p => p.colors?.includes(color)).length

  const getSizeCount = (size: string) => 
    products.filter(p => p.sizes?.includes(size)).length

  // Función para convertir nombres de colores a códigos hex
  const getColorHex = (colorName: string) => {
    const colorMap: { [key: string]: string } = {
      'negro': '#000000',
      'blanco': '#FFFFFF',
      'rojo': '#FF0000',
      'azul': '#0000FF',
      'azul marino': '#000080',
      'verde': '#008000',
      'amarillo': '#FFFF00',
      'rosa': '#FFC0CB',
      'gris': '#808080',
      'marrón': '#A52A2A',
      'naranja': '#FFA500',
      'morado': '#800080',
      'celeste': '#87CEEB',
      'aqua': '#00FFFF',
      'acqua': '#00FFFF',
      'oliva': '#808000',
      'manteca': '#F5F5DC',
      'natural': '#F5F5DC',
      'beige': '#F5F5DC',
      'crema': '#FFF8DC',
      'turquesa': '#40E0D0',
      'coral': '#FF7F50',
      'lila': '#C8A2C8',
      'bordo': '#800020',
      'borravino': '#800020',
      'violeta': '#8A2BE2',
      'dorado': '#FFD700',
      'plateado': '#C0C0C0',
      'terracota': '#E2725B',
      'tostado': '#D2B48C',
      'fucsia': '#FF00FF',
      'batik': '#8B4513'
    }
    
    return colorMap[colorName.toLowerCase()] || '#CCCCCC'
  }

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleArrayFilterChange = (key: string, value: string) => {
    const currentArray = filters[key as keyof typeof filters] as string[]
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value]
    
    const newFilters = { ...filters, [key]: newArray }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const clearedFilters = {
      category: '',
      colors: [] as string[],
      sizes: [] as string[],
      priceMin: '',
      priceMax: '',
      search: '',
      sortBy: 'name',
      sortOrder: 'asc'
    }
    setFilters(clearedFilters)
    onFilterChange(clearedFilters)
  }

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const activeFiltersCount = 
    (filters.category ? 1 : 0) +
    filters.colors.length +
    filters.sizes.length +
    (filters.priceMin || filters.priceMax ? 1 : 0)

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500 hover:text-[#2E6A4B] text-xs h-8">
            <X className="w-3 h-3 mr-1" />
            Limpiar
          </Button>
        )}
      </div>

      <div>
        <Button
          variant="ghost"
          className="w-full justify-between py-2 px-0 h-auto font-semibold text-gray-900 text-sm"
          onClick={() => toggleSection('categories')}
        >
          Categorías
          {expandedSections.categories ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>
        {expandedSections.categories && (
          <div className="space-y-0.5 mt-2 max-h-64 overflow-y-auto">
            {allCategories.length === 0 ? (
              <p className="text-sm text-gray-500 py-2">No hay categorías</p>
            ) : (
              <>
                <button
                  type="button"
                  className={`w-full text-left py-2 px-2 rounded-lg text-sm font-medium transition-colors ${
                    filters.category === '' ? 'bg-[#f0fdf4] text-[#2E6A4B]' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => {
                    setFilters({ ...filters, category: '' })
                    onFilterChange({ ...filters, category: '' })
                  }}
                >
                  Todos
                </button>
                {allCategories.map((category) => {
                  const isSelected = filters.category === category.id
                  const count = getCategoryCount(category.id)
                  return (
                    <button
                      key={category.id}
                      type="button"
                      className={`w-full text-left py-2 px-2 rounded-lg text-sm flex items-center justify-between transition-colors ${
                        isSelected ? 'bg-[#f0fdf4] text-[#2E6A4B] font-medium' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                      onClick={() => {
                        const next = isSelected ? '' : category.id
                        const updated = { ...filters, category: next }
                        setFilters(updated)
                        onFilterChange(updated)
                      }}
                    >
                      <span>{category.name}</span>
                      {count > 0 && <span className="text-xs text-gray-400">{count}</span>}
                    </button>
                  )
                })}
              </>
            )}
          </div>
        )}
      </div>

      {allColors.length > 0 && (
        <div>
          <Button variant="ghost" className="w-full justify-between py-2 px-0 h-auto font-semibold text-gray-900 text-sm" onClick={() => toggleSection('colors')}>
            Color {expandedSections.colors ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
          {expandedSections.colors && (
            <div className="mt-2 space-y-0.5 max-h-48 overflow-y-auto">
              {allColors.map((color) => (
                <div
                  key={color}
                  className={`flex items-center justify-between py-2 px-2 rounded-lg cursor-pointer text-sm ${
                    filters.colors.includes(color) ? 'bg-[#f0fdf4] text-[#2E6A4B]' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  onClick={() => handleArrayFilterChange('colors', color)}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-200" style={{ backgroundColor: getColorHex(color) }} />
                    <span>{color}</span>
                  </div>
                  {getColorCount(color) > 0 && <span className="text-xs text-gray-400">{getColorCount(color)}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {allSizes.length > 0 && (
        <div>
          <Button variant="ghost" className="w-full justify-between py-2 px-0 h-auto font-semibold text-gray-900 text-sm" onClick={() => toggleSection('sizes')}>
            Tamaño {expandedSections.sizes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
          {expandedSections.sizes && (
            <div className="mt-2 space-y-0.5 max-h-48 overflow-y-auto">
              {allSizes.map((size) => (
                <div
                  key={size}
                  className={`flex items-center justify-between py-2 px-2 rounded-lg cursor-pointer text-sm ${
                    filters.sizes.includes(size) ? 'bg-[#f0fdf4] text-[#2E6A4B]' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  onClick={() => handleArrayFilterChange('sizes', size)}
                >
                  <span>{size}</span>
                  {getSizeCount(size) > 0 && <span className="text-xs text-gray-400">{getSizeCount(size)}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div>
        <Button variant="ghost" className="w-full justify-between py-2 px-0 h-auto font-semibold text-gray-900 text-sm" onClick={() => toggleSection('price')}>
          Precio {expandedSections.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>
        {expandedSections.price && (
          <div className="mt-2 space-y-2">
            <div className="flex gap-2">
              <Input
                placeholder="Mín"
                type="number"
                value={filters.priceMin}
                onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                className="h-9 text-sm border border-gray-200 rounded-lg focus:border-[#2E6A4B]"
              />
              <Input
                placeholder="Máx"
                type="number"
                value={filters.priceMax}
                onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                className="h-9 text-sm border border-gray-200 rounded-lg focus:border-[#2E6A4B]"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
