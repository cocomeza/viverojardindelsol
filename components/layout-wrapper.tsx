'use client'

import dynamic from 'next/dynamic'
import { ErrorBoundary } from '@/components/ui/error-boundary'
import { Toaster } from 'sonner'

// Cargar componentes pesados en chunks separados para evitar ChunkLoadError (timeout) en layout
const Navbar = dynamic(() => import('@/components/Navbar'), { ssr: true })
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true })
const WhatsAppFloatButton = dynamic(
  () => import('@/components/WhatsAppFloatButton').then((m) => ({ default: m.WhatsAppFloatButton })),
  { ssr: true }
)

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
      <WhatsAppFloatButton />
      <Toaster 
        position="top-right"
        expand={true}
        richColors={true}
        closeButton={true}
        duration={4000}
      />
    </ErrorBoundary>
  )
}

