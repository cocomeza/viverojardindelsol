import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CategoryGrid } from '@/components/CategoryGrid'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      {/* Hero - Layout split como referencia: izquierda texto, derecha imagen */}
      <section className="min-h-[85vh] flex flex-col lg:flex-row">
        <div className="flex-1 flex flex-col justify-center px-4 py-12 lg:py-20 lg:pl-8 xl:pl-16 bg-[#F8F8F8]">
          <p className="font-serif text-[#333] text-lg sm:text-xl mb-1">
            Bienvenido a
          </p>
          <h1 className="font-script text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#2E6A4B] leading-tight mb-6">
            Jardín del Sol
          </h1>
          <p className="text-gray-600 max-w-lg text-base sm:text-lg mb-8">
            Catálogo digital con pedidos automáticos por WhatsApp. Explorá nuestras plantas de interior y exterior, elegí y pedí desde tu casa.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/productos"
              className="inline-flex items-center gap-2 bg-[#2E6A4B] hover:bg-[#166534] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Ver Tienda
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/lo-nuevo"
              className="text-gray-600 hover:text-[#2E6A4B] font-medium transition-colors"
            >
              Lo nuevo
            </Link>
          </div>
        </div>
        <div className="flex-1 min-h-[40vh] lg:min-h-[85vh] bg-[#F0EAD6] relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80")`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F8F8]/20 to-transparent" />
        </div>
      </section>

      {/* Categorías */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-semibold text-[#2E6A4B] mb-8 font-serif">
            Nuestras categorías
          </h2>
          <CategoryGrid />
        </div>
      </section>
    </div>
  )
}
