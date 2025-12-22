import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LayoutWrapper } from '@/components/layout-wrapper'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e97341' },
    { media: '(prefers-color-scheme: dark)', color: '#d85a2a' },
  ],
}

export const metadata: Metadata = {
  title: 'Boutique Local - Tu Tienda de Ropa en Provincia',
  description: 'Tienda de ropa minorista en provincia de Buenos Aires. Moda accesible y de calidad para toda la familia. Envíos a domicilio y atención personalizada.',
  keywords: [
    'tienda de ropa',
    'ropa provincia',
    'moda accesible',
    'ropa familia',
    'boutique',
    'buenos aires',
    'argentina',
    'comprar ropa online'
  ],
  authors: [{ name: 'Boutique Local' }],
  creator: 'Boutique Local',
  publisher: 'Boutique Local',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Boutique Local - Tu Tienda de Ropa en Provincia',
    description: 'Tienda de ropa minorista en provincia de Buenos Aires. Moda accesible y de calidad para toda la familia.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: 'Boutique Local',
    images: [
      {
        url: '/logo.svg',
        width: 1200,
        height: 630,
        alt: 'Boutique Local Logo',
      },
    ],
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boutique Local - Tu Tienda de Ropa en Provincia',
    description: 'Moda accesible y de calidad para toda la familia en provincia de Buenos Aires.',
    images: ['/logo.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'tu-google-verification-code',
  },
  category: 'ecommerce',
  classification: 'Tienda de Ropa',
  referrer: 'origin-when-cross-origin',
  icons: {
    icon: [
      { url: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '16x16 32x32', type: 'image/x-icon' },
    ],
    apple: [
      { url: '/favicon.svg', sizes: '180x180', type: 'image/svg+xml' },
    ],
  },
  other: {
    'msapplication-TileColor': '#e97341',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  )
}