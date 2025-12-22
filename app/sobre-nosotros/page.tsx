'use client'

import Link from 'next/link'
import { Heart, Users, Trophy, TrendingUp, Shield, Truck, MessageCircle, Store } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function SobreNosotrosPage() {
  const valores = [
    {
      icon: Heart,
      titulo: 'Calidad',
      descripcion: 'Seleccionamos cuidadosamente cada prenda para ofrecerte lo mejor en moda y calidad.',
    },
    {
      icon: Shield,
      titulo: 'Confianza',
      descripcion: 'Años de experiencia atendiendo a nuestros clientes con honestidad y transparencia.',
    },
    {
      icon: Users,
      titulo: 'Atención Personalizada',
      descripcion: 'Te ayudamos a encontrar lo que buscas con atención cercana y dedicada.',
    },
    {
      icon: Trophy,
      titulo: 'Excelencia',
      descripcion: 'Buscamos la excelencia en cada detalle, desde la selección hasta la entrega.',
    },
  ]

  const estadisticas = [
    { numero: '500+', texto: 'Productos Disponibles' },
    { numero: '1000+', texto: 'Clientes Felices' },
    { numero: '24hs', texto: 'Tiempo de Despacho' },
    { numero: '5★', texto: 'Calificación Promedio' },
  ]

  const beneficios = [
    {
      icon: Truck,
      titulo: 'Envíos a Domicilio',
      descripcion: 'Enviamos a toda la provincia y capital. Envío gratis en compras mayores a $15.000.',
    },
    {
      icon: TrendingUp,
      titulo: 'Precios Accesibles',
      descripcion: 'Ropa de calidad a precios justos. Moda accesible para toda la familia.',
    },
    {
      icon: MessageCircle,
      titulo: 'Atención WhatsApp',
      descripcion: 'Contactanos por WhatsApp y te respondemos rápido. Estamos acá para ayudarte.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-3 sm:mb-4 text-xs sm:text-sm bg-white/20 text-white border-white/30">
              Sobre Nosotros
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              Boutique Local
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl opacity-95 leading-relaxed px-4">
              Tu tienda de ropa en provincia de Buenos Aires. 
              Moda accesible y de calidad para toda la familia.
            </p>
          </div>
        </div>
      </div>

      {/* Nuestra Historia */}
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Nuestra Historia
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6 px-4">
              Boutique Local nació con el sueño de acercar moda accesible y de calidad a las familias 
              de provincia de Buenos Aires. Somos una tienda local que entiende las necesidades de 
              nuestros vecinos y clientes.
            </p>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6 px-4">
              Nos dedicamos a seleccionar cuidadosamente cada prenda, pensando en calidad, estilo y 
              precio justo. Creemos que vestir bien no tiene que ser caro, y que cada persona merece 
              sentirse cómoda y a gusto con su ropa.
            </p>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed px-4">
              Hoy seguimos creciendo día a día, siempre con el mismo compromiso: ofrecerte la mejor 
              atención, productos de calidad y precios accesibles. Tu satisfacción es nuestra prioridad.
            </p>
          </div>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="bg-primary-600 text-white py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {estadisticas.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2">
                  {stat.numero}
                </div>
                <div className="text-xs sm:text-sm md:text-base opacity-95">
                  {stat.texto}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nuestros Valores */}
      <div className="container mx-auto px-4 py-12 sm:py-16 bg-white">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Nuestros Valores
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Los principios que guían cada una de nuestras acciones
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {valores.map((valor, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="bg-primary-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <valor.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  {valor.titulo}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {valor.descripcion}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Por Qué Elegirnos */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              ¿Por Qué Elegirnos?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
              Las razones que nos convierten en tu tienda de confianza
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {beneficios.map((beneficio, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-br from-primary-500 to-primary-700 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg">
                  <beneficio.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                  {beneficio.titulo}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {beneficio.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Misión y Visión */}
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {/* Misión */}
          <Card className="bg-primary-50 border-primary-200">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="bg-primary-600 text-white p-2 sm:p-3 rounded-lg">
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Misión</h3>
              </div>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                Ofrecer moda accesible y de calidad para toda la familia en provincia de Buenos Aires. 
                Nos comprometemos a brindar atención personalizada, productos seleccionados con cuidado 
                y precios justos, siempre pensando en la satisfacción de nuestros clientes.
              </p>
            </CardContent>
          </Card>

          {/* Visión */}
          <Card className="bg-accent-50 border-accent-200">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="bg-accent-600 text-white p-2 sm:p-3 rounded-lg">
                  <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Visión</h3>
              </div>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                Ser la tienda de ropa de referencia en provincia de Buenos Aires, reconocida por nuestra 
                calidad, atención al cliente y precios accesibles. Queremos seguir creciendo manteniendo 
                nuestros valores de cercanía, honestidad y compromiso con la comunidad.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Nuestro Local */}
      <div className="bg-white py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Visitanos
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
              Estamos en provincia de Buenos Aires
            </p>
          </div>

          <Card className="max-w-3xl mx-auto">
            <CardContent className="p-6 sm:p-8 text-center">
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
                <Store className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                Tu Tienda Local
              </h3>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                Estamos en provincia de Buenos Aires, atendiendo a nuestros vecinos con dedicación. 
                También podés comprar desde nuestra tienda online y recibir tu pedido en casa.
              </p>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                Horarios: Lunes a Sábado 9:00 - 19:00 | Domingos 10:00 - 14:00<br />
                WhatsApp disponible las 24hs para consultas y pedidos
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Final */}
      <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-12 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
            ¿Listo para comprar con nosotros?
          </h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 opacity-95 max-w-2xl mx-auto px-4">
            Descubrí nuestra colección de ropa para toda la familia
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/productos">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto bg-white text-primary-600 hover:bg-gray-100">
                Ver Catálogo
              </Button>
            </Link>
            <Link href="/contacto">
              <Button size="lg" className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 w-full sm:w-auto">
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Contactanos
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
