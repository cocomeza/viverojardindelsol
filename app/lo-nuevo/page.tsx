import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GallerySection } from '@/components/lo-nuevo/GallerySection'

export default function LoNuevoPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      {/* Hero */}
      <section className="bg-white border-b border-gray-200 py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 text-[#2E6A4B] font-medium mb-4">
              <Sparkles className="w-5 h-5" />
              <span>Novedades</span>
            </div>
            <h1 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#2E6A4B] mb-4">
              Lo nuevo
            </h1>
            <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
              Descubrí las últimas incorporaciones del vivero: cañas de bambú, accesorios y más para tu jardín y decoración.
            </p>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-card border border-gray-100">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#2E6A4B] mb-4">
              Cañas de bambú y más
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Sumamos cañas de bambú naturales para tutores, decoración y proyectos de jardín. Ideales para guiar plantas, cercos livianos o detalles en balcones y patios.
            </p>
            <p className="text-gray-600 leading-relaxed">
              También vamos incorporando otras novedades: accesorios, sustratos y especies nuevas. Consultá por WhatsApp qué tenemos disponible y te asesoramos.
            </p>
          </div>

          <GallerySection />

          <div className="text-center">
            <Link href="/productos">
              <Button className="bg-[#2E6A4B] hover:bg-[#166534] text-white font-semibold px-8 py-3 rounded-xl inline-flex items-center gap-2">
                Ver todo el catálogo
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
