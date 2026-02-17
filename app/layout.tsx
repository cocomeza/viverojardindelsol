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
    { media: '(prefers-color-scheme: light)', color: '#16a34a' },
    { media: '(prefers-color-scheme: dark)', color: '#15803d' },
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
    'msapplication-TileColor': '#16a34a',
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