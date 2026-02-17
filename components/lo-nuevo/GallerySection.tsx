'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=800&q=80',
    alt: 'Cañas de bambú',
  },
  {
    src: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80',
    alt: 'Bambú en jardín',
  },
  {
    src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    alt: 'Plantas y naturaleza',
  },
  {
    src: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=800&q=80',
    alt: 'Jardín con plantas',
  },
  {
    src: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80',
    alt: 'Macetas y plantas',
  },
  {
    src: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80',
    alt: 'Plantas de interior',
  },
]

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  return (
    <>
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2E6A4B] mb-8 text-center">
          Galería
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {GALLERY_IMAGES.map((img, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#2E6A4B] focus:ring-offset-2"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Ver imagen ampliada"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-4xl max-h-[85vh] w-full aspect-square"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={GALLERY_IMAGES[selectedIndex].src}
              alt={GALLERY_IMAGES[selectedIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  )
}
