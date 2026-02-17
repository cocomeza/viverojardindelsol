'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface Category {
  id: string
  name: string
  group_type?: string | null
  age_range?: string | null
}

export function CategoryGrid() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name, group_type, age_range')
        .eq('active', true)
        .order('name')
        .limit(6) // Mostrar solo las primeras 6 categorías

      if (error) {
        console.error('Error cargando categorías:', error)
        return
      }

      setCategories(data || [])
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Categorías por defecto para el vivero cuando no hay ninguna en la base de datos
  const DEFAULT_CATEGORIES: Category[] = [
    { id: '', name: 'Plantas de interior' },
    { id: '', name: 'Plantas de exterior' },
    { id: '', name: 'Cactus y suculentas' },
    { id: '', name: 'Flores' },
    { id: '', name: 'Macetas y accesorios' },
    { id: '', name: 'Sustratos y fertilizantes' },
  ]

  const displayCategories = categories.length > 0 ? categories : DEFAULT_CATEGORIES

  // Iconos por tipo de categoría - Plantas
  const getCategoryIcon = (category: Category) => {
    const name = category.name.toLowerCase()
    if (name.includes('interior') || name.includes('interiores')) return '🪴'
    if (name.includes('exterior') || name.includes('exteriores')) return '🌿'
    if (name.includes('cactus')) return '🌵'
    if (name.includes('suculent') || name.includes('suculenta')) return '🪷'
    if (name.includes('semilla') || name.includes('seeds')) return '🌱'
    if (name.includes('fertilizante') || name.includes('abono')) return '🧪'
    if (name.includes('herramienta') || name.includes('maceta')) return '🪴'
    if (name.includes('flor') || name.includes('flores')) return '🌸'
    if (name.includes('arbusto') || name.includes('árbol')) return '🌳'
    return '🌿'
  }

  // Colores por categoría - Paleta verde Jardin del Sol
  const getCategoryColor = (index: number) => {
    const colors = [
      'from-[#16a34a] to-[#15803d]',
      'from-[#2d8a5e] to-[#256f4a]',
      'from-[#16a34a] to-[#2d8a5e]',
      'from-[#1a3d21] to-[#16a34a]',
      'from-[#2d8a5e] to-[#16a34a]',
      'from-[#16a34a] to-[#166534]',
    ]
    return colors[index % colors.length]
  }

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-32 bg-gray-200 animate-pulse rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Categorías
        </h2>
        <Link
          href="/productos"
          className="flex items-center gap-2 text-[#2E6A4B] hover:text-[#166534] font-semibold text-sm sm:text-base transition-colors"
        >
          Ver todas
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
        {displayCategories.map((category, index) => (
          <Link
            key={category.id || `default-${index}`}
            href={category.id ? `/productos?categoria=${category.id}` : '/productos'}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${getCategoryColor(index)} rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer h-32 sm:h-40 flex flex-col items-center justify-center text-center group`}
            >
              <div className="text-4xl sm:text-5xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
                {getCategoryIcon(category)}
              </div>
              <h3 className="font-bold text-sm sm:text-base md:text-lg leading-tight">
                {category.name}
              </h3>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  )
}
