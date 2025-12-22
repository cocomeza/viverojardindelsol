import Link from 'next/link'
import { Star, ShoppingCart, Truck, Shield, Users, Heart } from 'lucide-react'
import { CategoryGrid } from '@/components/CategoryGrid'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f8eff0]">
      {/* Promo Banner - Mejorado */}
      <div className="relative bg-gradient-to-r from-[#c82757] via-[#c82757] to-[#b0234d] text-white py-4 sm:py-5 overflow-hidden">
        {/* Efecto de brillo animado */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
        
        <div className="relative container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/25 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <span className="text-lg sm:text-xl">🎉</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
                <p className="text-base sm:text-lg md:text-xl font-bold">
                  ¡Envío gratis en compras mayores a $15.000!
                </p>
                <span className="hidden sm:inline text-white/80">•</span>
                <p className="text-sm sm:text-base text-white/90">
                  Aprovechá nuestras ofertas de temporada
                </p>
              </div>
            </div>
            <Link href="/productos">
              <button className="bg-white text-gray-900 px-5 sm:px-7 py-2 sm:py-2.5 rounded-full font-bold hover:bg-gray-50 transition-all hover:scale-105 shadow-lg text-sm sm:text-base whitespace-nowrap">
                Ver Ofertas
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern - Rosa elegante */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-600 via-rose-600 to-pink-700"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        
        <div className="relative container mx-auto px-4 py-16 sm:py-20 md:py-24 lg:py-32 text-center">
          <div className="animate-fadeInUp">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 sm:mb-6 leading-tight text-white">
              Boutique
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#f8eff0] to-[#e87eb2]">
                Local
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 max-w-3xl mx-auto text-white/95 font-medium px-4">
              Tu Tienda de Ropa en Provincia
            </p>
            <p className="text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto text-white/90 px-4">
              Moda accesible y de calidad para toda la familia. 
              Envíos a domicilio y atención personalizada.
            </p>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 sm:p-6 mb-8 sm:mb-12 max-w-2xl mx-auto mx-4 border border-white/20">
              <p className="text-white font-semibold text-base sm:text-lg mb-2">
                👗 Moda para Toda la Familia
              </p>
              <p className="text-white/95 text-sm sm:text-base">
                Descubrí nuestra colección de ropa para todas las edades. Precios accesibles sin perder calidad.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 px-4">
              <Link href="/productos">
                <button className="bg-white text-pink-600 hover:bg-pink-50 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 flex items-center gap-2 sm:gap-3 w-full sm:w-auto rounded-lg font-bold shadow-lg transition-all hover:scale-105">
                  <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
                  Ver Catálogo
                </button>
              </Link>
              <Link href="/auth/login">
                <button className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-all w-full sm:w-auto">
                  Iniciar Sesión
                </button>
              </Link>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 lg:gap-8 text-white/90 px-4">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 fill-yellow-300" />
                <span className="font-medium text-sm sm:text-base">+500 Productos</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 fill-yellow-300" />
                <span className="font-medium text-sm sm:text-base">Envío a Domicilio</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 fill-yellow-300" />
                <span className="font-medium text-sm sm:text-base">Atención Personalizada</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <CategoryGrid />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 bg-[#f8eff0]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-lg sm:text-xl text-gray-700">
              Tu tienda de confianza en provincia de Buenos Aires
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-[#c82757] to-[#b0234d] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-lg sm:text-xl md:text-2xl">💰</span>
              </div>
              <h3 className="font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 text-gray-900">Precios Accesibles</h3>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base">
                Ropa de calidad a precios justos para toda la familia
              </p>
            </div>
            
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-[#e87eb2] to-[#d16a9e] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-lg sm:text-xl md:text-2xl">🛒</span>
              </div>
              <h3 className="font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 text-gray-900">Compra Online</h3>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base">
                Compra desde tu casa y recibe en tu domicilio
              </p>
            </div>
            
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-primary-300 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-lg sm:text-xl md:text-2xl">❤️</span>
              </div>
              <h3 className="font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 text-gray-900">Lista de Favoritos</h3>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base">
                Guarda tus prendas favoritas para comprar después
              </p>
            </div>
            
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-[#e87eb2] to-[#c82757] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-lg sm:text-xl md:text-2xl">📱</span>
              </div>
              <h3 className="font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 text-gray-900">Atención WhatsApp</h3>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base">
                Consultas y pedidos por WhatsApp, te respondemos rápido
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <Link href="/productos">
              <button className="bg-gradient-to-r from-[#c82757] to-[#b0234d] text-white hover:from-[#b0234d] hover:to-[#981f43] text-lg sm:text-xl px-8 sm:px-12 py-3 sm:py-4 rounded-lg font-bold shadow-lg transition-all hover:scale-105">
                Ver Catálogo Completo
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
              ¿Qué nos hace diferentes?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Somos una tienda local que entiende tus necesidades
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-[#c82757] to-[#b0234d] w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Truck className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4 text-gray-900">Envíos Rápidos</h3>
              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed">
                Enviamos a toda la provincia en 24-48hs. 
                Envío gratis en compras mayores a $15.000.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-[#e87eb2] to-[#d16a9e] w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4 text-gray-900">Calidad Garantizada</h3>
              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed">
                Seleccionamos cada prenda pensando en calidad y durabilidad. 
                Ropa que perdura en el tiempo.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-pink-500 to-pink-700 w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Users className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4 text-gray-900">Atención Personal</h3>
              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed">
                Te ayudamos a encontrar lo que buscas. 
                Asesoramiento personalizado cuando lo necesites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#f8eff0]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-black text-[#c82757] mb-2">500+</div>
              <div className="text-gray-700 font-medium">Productos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-[#e87eb2] mb-2">1000+</div>
              <div className="text-gray-700 font-medium">Clientes Felices</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-[#c82757] mb-2">24hs</div>
              <div className="text-gray-700 font-medium">Despacho</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-[#e87eb2] mb-2">5★</div>
              <div className="text-gray-700 font-medium">Calificación</div>
            </div>
          </div>
        </div>
      </section>

      {/* Información de Contacto */}
      <section className="relative py-12 sm:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#c82757] via-[#b0234d] to-[#981f43]"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        
        <div className="relative container mx-auto px-4 text-center text-white pb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">
            ¿Tenés alguna consulta?
          </h2>
          <p className="text-lg sm:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto opacity-95">
            Estamos acá para ayudarte. Contactanos por WhatsApp o visitanos
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/20">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">💳 Métodos de Pago</h3>
              <p className="text-white/95 mb-3 sm:mb-4 text-sm sm:text-base">
                Aceptamos múltiples formas de pago
              </p>
              <p className="text-xs sm:text-sm text-white/90">
                • Efectivo<br />
                • Transferencia bancaria<br />
                • MercadoPago<br />
                • Tarjetas de crédito y débito
              </p>
            </div>
            
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/20">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">📦 Envíos</h3>
              <p className="text-white/95 mb-3 sm:mb-4 text-sm sm:text-base">
                Enviamos a toda la provincia y capital
              </p>
              <p className="text-xs sm:text-sm text-white/90">
                • Envío en 24-48hs<br />
                • Envío gratis desde $15.000<br />
                • Seguimiento de tu pedido<br />
                • Retiro en tienda sin costo
              </p>
            </div>
            
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/20">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">📍 Ubicación</h3>
              <p className="text-white/95 mb-3 sm:mb-4 text-sm sm:text-base">
                Visitanos en nuestro local
              </p>
              <p className="text-xs sm:text-sm text-white/90">
                Provincia de Buenos Aires<br />
                Lunes a Sábado: 9:00 - 19:00<br />
                Domingos: 10:00 - 14:00<br />
                WhatsApp: 24/7
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
