import Head from 'next/head'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article' | 'product'
  author?: string
  publishedTime?: string
  modifiedTime?: string
  section?: string
  tags?: string[]
}

export function SEO({
  title = 'DistribuidoraBA - Sistema de Gestión Mayorista',
  description = 'Plataforma de gestión para distribuidoras mayoristas. Sistema completo de administración de inventario, pedidos y clientes.',
  keywords = ['distribuidora', 'mayorista', 'sistema de gestión', 'inventario', 'buenos aires'],
  image = '/og-image.jpg',
  url = 'https://distribuidoraba.com',
  type = 'website',
  author = 'DistribuidoraBA',
  publishedTime,
  modifiedTime,
  section,
  tags = [],
}: SEOProps) {
  const fullTitle = title.includes('DistribuidoraBA') ? title : `${title} | DistribuidoraBA`
  const fullUrl = url.startsWith('http') ? url : `https://distribuidoraba.com${url}`
  const fullImage = image.startsWith('http') ? image : `https://distribuidoraba.com${image}`

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="DistribuidoraBA" />
      <meta property="og:locale" content="es_AR" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#3b82f6" />
      <meta name="msapplication-TileColor" content="#3b82f6" />
      
      {/* Article specific */}
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === 'article' && section && (
        <meta property="article:section" content={section} />
      )}
      {type === 'article' && tags.length > 0 && (
        tags.map(tag => (
          <meta key={tag} property="article:tag" content={tag} />
        ))
      )}
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
      
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'DistribuidoraBA',
            description: 'Sistema de gestión mayorista profesional',
            url: 'https://distribuidoraba.com',
            logo: 'https://distribuidoraba.com/logo.svg',
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+54-11-1234-5678',
              contactType: 'customer service',
              availableLanguage: 'Spanish'
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Buenos Aires',
              addressRegion: 'Buenos Aires',
              addressCountry: 'AR'
            },
            sameAs: [
              'https://www.linkedin.com/company/distribuidoraba'
            ]
          })
        }}
      />
    </Head>
  )
}
