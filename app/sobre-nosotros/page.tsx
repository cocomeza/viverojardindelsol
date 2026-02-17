'use client'

import Link from 'next/link'
import { Leaf, Users, Heart, Sprout, Truck, MessageCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { brandInfo } from '@/lib/brand-config'

export default function SobreNosotrosPage() {
  const valores = [
    { icon: Leaf, titulo: 'Plantas de calidad', descripcion: 'Selección cuidada para que lleguen sanas a tu casa.' },
    { icon: Heart, titulo: 'Pasión por lo natural', descripcion: 'Llevamos naturaleza a cada hogar.' },
    { icon: Users, titulo: 'Asesoramiento', descripcion: 'Te ayudamos a elegir según luz y cuidados.' },
    { icon: Sprout, titulo: 'Compromiso', descripcion: 'Responsabilidad con cada planta y con el ambiente.' },
  ]

  const estadisticas = [
    { numero: '150+', texto: 'Especies y variedades' },
    { numero: '1000+', texto: 'Clientes felices' },
    { numero: '24-48hs', texto: 'Despacho a domicilio' },
    { numero: '5★', texto: 'Calificación' },
  ]

  const beneficios = [
    { icon: Truck, titulo: 'Envíos a domicilio', descripcion: 'Villa Ramallo y zona. Envío gratis desde $15.000.' },
    { icon: Leaf, titulo: 'Plantas sanas', descripcion: 'Control y asesoramiento para que se adapten a tu espacio.' },
    { icon: MessageCircle, titulo: 'WhatsApp', descripcion: 'Pedidos y consultas, respuesta rápida.' },
  ]

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      {/* Hero */}
      <section className="bg-white border-b border-gray-200 py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-serif text-[#333] text-lg mb-2">Sobre nosotros</p>
            <h1 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#2E6A4B] mb-4">
              Jardín del Sol
            </h1>
            <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
              {brandInfo.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Nuestra historia */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2E6A4B] mb-6 text-center">
            Nuestra historia
          </h2>
          <div className="w-12 h-0.5 bg-[#2E6A4B] mx-auto mb-8" />
          <p className="text-gray-700 text-center leading-relaxed">
            Jardín del Sol es un vivero de Villa Ramallo. Nos dedicamos a plantas de interior y exterior, cactus, suculentas y más. Ofrecemos plantas sanas, asesoramiento y pedidos por WhatsApp a domicilio.
          </p>
        </div>
      </section>

      {/* Estadísticas */}
      <section className="bg-[#2E6A4B] text-white py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {estadisticas.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold mb-1">{stat.numero}</div>
                <div className="text-sm opacity-95">{stat.texto}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="container mx-auto px-4 py-12 sm:py-16 bg-white">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2E6A4B] mb-8 text-center">
          Nuestros valores
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valores.map((valor, index) => (
            <Card key={index} className="border-gray-200 shadow-card hover:shadow-card-hover transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#2E6A4B]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <valor.icon className="w-6 h-6 text-[#2E6A4B]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{valor.titulo}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{valor.descripcion}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="py-12 sm:py-16 bg-[#F8F8F8]">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2E6A4B] mb-8 text-center">
            ¿Por qué elegirnos?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {beneficios.map((beneficio, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 bg-[#2E6A4B] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <beneficio.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{beneficio.titulo}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{beneficio.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Misión y visión */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="border-gray-200 shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#2E6A4B] text-white rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-900">Misión</h3>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                Ofrecer plantas de calidad y asesoramiento en Villa Ramallo y zona, con envíos a domicilio y atención por WhatsApp.
              </p>
            </CardContent>
          </Card>
          <Card className="border-gray-200 shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#2E6A4B] text-white rounded-lg flex items-center justify-center">
                  <Sprout className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-900">Visión</h3>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                Ser el vivero de referencia en la región, con calidad, asesoramiento cercano y confianza de nuestros clientes.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2E6A4B] text-white py-12 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-6">
            ¿Listo para sumar plantas a tu hogar?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/productos">
              <Button size="lg" className="w-full sm:w-auto bg-white text-[#2E6A4B] hover:bg-gray-100 font-semibold">
                Ver catálogo
              </Button>
            </Link>
            <Link href="/contacto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contactanos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
