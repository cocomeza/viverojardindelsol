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

  // Iconos por tipo de categoría
  const getCategoryIcon = (category: Category) => {
    const name = category.name.toLowerCase()
    if (name.includes('mujer') || name.includes('dama')) return '👗'
    if (name.includes('hombre') || name.includes('caballero')) return '👔'
    if (name.includes('niño') || name.includes('niña') || name.includes('kids')) return '👶'
    if (name.includes('bebé') || name.includes('baby')) return '🍼'
    if (name.includes('accesorio')) return '👜'
    return '👕'
  }

  // Colores por categoría - Nueva paleta custom
  const getCategoryColor = (index: number) => {
    const colors = [
      'from-[#c82757] to-[#b0234d]', // Maroon Flush
      'from-[#e87eb2] to-[#d16a9e]', // Carissma
      'from-[#c82757] to-[#e87eb2]', // Maroon a Carissma
      'from-[#19222d] to-[#c82757]', // Mirage a Maroon
      'from-[#e87eb2] to-[#c82757]', // Carissma a Maroon
      'from-[#c82757] to-[#981f43]', // Maroon oscuro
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

  if (categories.length === 0) {
    return null
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Categorías
        </h2>
        <Link
          href="/productos"
          className="flex items-center gap-2 text-[#c82757] hover:text-[#b0234d] font-semibold text-sm sm:text-base transition-colors"
        >
          Ver todas
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
        {categories.map((category, index) => (
          <Link
            key={category.id}
            href={`/productos?categoria=${category.id}`}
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
