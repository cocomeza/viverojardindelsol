'use client'

import { MessageCircle } from 'lucide-react'
import { brandInfo } from '@/lib/brand-config'
import { motion } from 'framer-motion'

export function WhatsAppFloatButton() {
  const abrirWhatsApp = () => {
    const numero = brandInfo.whatsapp
    const mensaje = encodeURIComponent('Hola! Me gustaría obtener más información sobre Jardin del Sol - plantas y vivero.')
    window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank')
  }

  return (
    <motion.button
      onClick={abrirWhatsApp}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:shadow-[#16a34a]/50 group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 group-hover:rotate-12 transition-transform" />
      
      {/* Tooltip en hover (solo desktop) */}
      <span className="hidden lg:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm font-medium px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        ¿Consultas? Escribinos
        <span className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></span>
      </span>
      
      {/* Pulso animado */}
      <span className="absolute inset-0 rounded-full bg-[#22c55e] animate-ping opacity-20"></span>
    </motion.button>
  )
}
