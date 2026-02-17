'use client'

import { MapPin, Clock, Phone, Mail, Instagram } from 'lucide-react'
import { SocialLinks } from '@/components/ui/social-links'
import { brandInfo } from '@/lib/brand-config'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>
      
      {/* Main Footer Content */}
      <div className="relative">
        {/* Main Footer */}
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-4">
                <div className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#86efac] to-[#22c55e]">
                  Jardín
                </div>
                <span className="ml-2 text-xl sm:text-2xl font-extrabold text-[#4ade80]">del Sol</span>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6 text-sm sm:text-base">
                Vivero de plantas en Villa Ramallo, provincia de Buenos Aires. 
                Plantas de interior, exterior, cactus y suculentas.
              </p>
              
              {/* Social Links */}
              <SocialLinks size="sm" showWhatsApp={true} />
            </div>

            {/* Contacto */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4 sm:mb-6">Contacto</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#4ade80] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300 text-sm sm:text-base">{brandInfo.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#4ade80] flex-shrink-0" />
                  <a 
                    href={`tel:${brandInfo.phone.replace(/\s/g, '')}`}
                    className="text-gray-300 hover:text-[#4ade80] transition-colors text-sm sm:text-base"
                  >
                    {brandInfo.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#4ade80] flex-shrink-0" />
                  <a 
                    href={`mailto:${brandInfo.email}`}
                    className="text-gray-300 hover:text-[#4ade80] transition-colors text-sm sm:text-base"
                  >
                    {brandInfo.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-[#4ade80] flex-shrink-0" />
                  <a 
                    href={`https://www.instagram.com/${brandInfo.social.instagram.replace('@', '')}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#4ade80] transition-colors text-sm sm:text-base"
                  >
                    {brandInfo.social.instagram}
                  </a>
                </li>
              </ul>
            </div>

            {/* Horarios */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4 sm:mb-6">Horarios</h3>
              <div className="flex items-start gap-3 mb-4">
                <Clock className="w-5 h-5 text-[#4ade80] mt-0.5 flex-shrink-0" />
                <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
                  <li><span className="font-semibold">Lunes a Viernes:</span> {brandInfo.hours.monday}</li>
                  <li><span className="font-semibold">Sábado:</span> {brandInfo.hours.saturday}</li>
                  <li><span className="font-semibold">Domingo:</span> {brandInfo.hours.sunday}</li>
                  <li className="text-[#4ade80] font-semibold mt-2">WhatsApp: 24/7</li>
                </ul>
              </div>
            </div>

            {/* Enlaces Rápidos */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4 sm:mb-6">Enlaces</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <Link href="/" className="text-gray-300 hover:text-[#4ade80] transition-colors text-sm sm:text-base">
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link href="/productos" className="text-gray-300 hover:text-[#4ade80] transition-colors text-sm sm:text-base">
                    Productos
                  </Link>
                </li>
                <li>
                  <Link href="/sobre-nosotros" className="text-gray-300 hover:text-[#4ade80] transition-colors text-sm sm:text-base">
                    Sobre Nosotros
                  </Link>
                </li>
                <li>
                  <Link href="/contacto" className="text-gray-300 hover:text-[#4ade80] transition-colors text-sm sm:text-base">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700/50 bg-black/20">
          <div className="container mx-auto px-4 py-6 sm:py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
                <p className="text-gray-300 text-xs sm:text-sm text-center md:text-left">
                  © {new Date().getFullYear()} Jardin del Sol. Todos los derechos reservados.
                </p>
              </div>
              
              <div className="flex items-center">
                <p className="text-xs sm:text-sm text-gray-400 text-center">
                  Desarrollado por{' '}
                  <a 
                    href="https://botoncreativo.onrender.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] to-[#22c55e] hover:from-[#22c55e] hover:to-[#16a34a] transition-all duration-300 font-semibold"
                  >
                    Botón Creativo
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}