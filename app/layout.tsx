import type { Metadata, Viewport } from 'next'
import dynamic from 'next/dynamic'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

// Carga dinámica para reducir el chunk inicial y evitar ChunkLoadError (timeout)
const LayoutWrapper = dynamic(
  () => import('@/components/layout-wrapper').then((m) => ({ default: m.LayoutWrapper })),
  {
    ssr: true,
    loading: () => (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8]" aria-hidden="true">
        <span className="text-[#2E6A4B] font-medium">Cargando...</span>
      </div>
    ),
  }
)

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#2E6A4B' },
    { media: '(prefers-color-scheme: dark)', color: '#166534' },
  ],
}

export const metadata: Metadata = {
  title: 'Jardin del Sol - Vivero de Plantas en Villa Ramallo',
  description: 'Vivero de plantas en Villa Ramallo, provincia de Buenos Aires. Plantas de interior, exterior, cactus, suculentas y más. Asesoramiento personalizado y envíos a domicilio.',
  keywords: [
    'vivero',
    'plantas',
    'villa ramallo',
    'plantas de interior',
    'cactus',
    'suculentas',
    'buenos aires',
    'argentina',
    'comprar plantas online',
    'jardin del sol'
  ],
  authors: [{ name: 'Jardin del Sol' }],
  creator: 'Jardin del Sol',
  publisher: 'Jardin del Sol',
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
    title: 'Jardin del Sol - Vivero de Plantas en Villa Ramallo',
    description: 'Vivero de plantas en Villa Ramallo, provincia de Buenos Aires. Plantas de interior, exterior, cactus y suculentas. Asesoramiento personalizado.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: 'Jardin del Sol',
    images: [
      {
        url: '/logo.svg',
        width: 1200,
        height: 630,
        alt: 'Jardin del Sol - Vivero de Plantas',
      },
    ],
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jardin del Sol - Vivero de Plantas en Villa Ramallo',
    description: 'Plantas de interior, exterior, cactus y suculentas en Villa Ramallo, provincia de Buenos Aires.',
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
  classification: 'Vivero de Plantas',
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
    'msapplication-TileColor': '#2E6A4B',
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
        <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=Dancing+Script:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={`${inter.variable} ${inter.className} antialiased`}>
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  )
}