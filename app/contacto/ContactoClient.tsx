'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Phone, MapPin, Clock, MessageCircle, Truck, Leaf, Heart } from 'lucide-react'
import { brandInfo } from '@/lib/brand-config'

export default function ContactoClient() {
  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      {/* Hero */}
      <section className="bg-white border-b border-gray-200 py-12 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <p className="font-serif text-[#333] text-lg mb-2">Contacto</p>
          <h1 className="font-script text-4xl sm:text-5xl text-[#2E6A4B] mb-4">
            Contáctanos
          </h1>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Estamos para ayudarte con consultas, pedidos y cuidados de tus plantas
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 sm:py-14">
        {/* Información de contacto */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="border-gray-200 shadow-card overflow-hidden">
            <CardHeader className="bg-[#2E6A4B] text-white p-6">
              <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                <Phone className="w-5 h-5" />
                Información de contacto
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-5">
              <div className="flex items-start gap-4 p-4 bg-[#f0fdf4] rounded-xl">
                <div className="w-10 h-10 bg-[#2E6A4B] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Teléfono / WhatsApp</p>
                  <a href={`tel:+${brandInfo.whatsapp.replace(/\s/g, '')}`} className="text-[#2E6A4B] font-semibold hover:underline">
                    {brandInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-[#f0fdf4] rounded-xl">
                <div className="w-10 h-10 bg-[#2E6A4B] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Ubicación</p>
                  <p className="text-gray-700">{brandInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-[#f0fdf4] rounded-xl">
                <div className="w-10 h-10 bg-[#2E6A4B] rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Horarios</p>
                  <p className="text-gray-700 text-sm">
                    Lunes a viernes {brandInfo.hours.monday}<br />
                    Sábado {brandInfo.hours.saturday}<br />
                    Domingo {brandInfo.hours.sunday}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 shadow-card overflow-hidden">
            <CardHeader className="bg-[#2E6A4B] text-white p-6">
              <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                <Leaf className="w-5 h-5" />
                ¿Por qué elegirnos?
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3 p-3 bg-[#f0fdf4] rounded-xl">
                <div className="w-9 h-9 bg-[#2E6A4B] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Truck className="w-4 h-4 text-white" />
                </div>
                <p className="font-medium text-gray-800 text-sm">Envíos a domicilio en Villa Ramallo y zona</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-[#f0fdf4] rounded-xl">
                <div className="w-9 h-9 bg-[#2E6A4B] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-4 h-4 text-white" />
                </div>
                <p className="font-medium text-gray-800 text-sm">Plantas sanas y asesoramiento en cuidados</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-[#f0fdf4] rounded-xl">
                <div className="w-9 h-9 bg-[#2E6A4B] rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <p className="font-medium text-gray-800 text-sm">Respuesta rápida por WhatsApp</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-[#f0fdf4] rounded-xl">
                <div className="w-9 h-9 bg-[#2E6A4B] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <p className="font-medium text-gray-800 text-sm">Atención personalizada para elegir tu planta</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
