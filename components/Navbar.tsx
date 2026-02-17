'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, MessageCircle, ShoppingCart, Search } from 'lucide-react'
import { Button } from './ui/button'
import { UserMenu } from '@/components/navigation/UserMenu'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { useAuth } from '@/lib/hooks/useAuth'
import { useAdmin } from '@/lib/hooks/useAdmin'
import { useCartStore } from '@/lib/stores/cart'
import { Badge } from './ui/badge'

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { isAuthenticated, signOut } = useAuth()
  const { isAdmin } = useAdmin()
  const { getTotalItems } = useCartStore()
  
  const totalCartItems = getTotalItems()
  
  // Evitar error de hidratación - solo renderizar el badge después de montar
  useEffect(() => {
    setMounted(true)
  }, [])

  const abrirWhatsApp = () => {
    const numero = '543407532790'
    const mensaje = encodeURIComponent('Hola! Me gustaría obtener más información sobre Jardin del Sol - plantas y vivero.')
    window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank')
  }

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto)
  }

  const cerrarMenu = () => {
    setMenuAbierto(false)
  }

  const handleCartClick = () => {
    setCartDrawerOpen(true)
  }

  const handleSignOut = async () => {
    await signOut()
    cerrarMenu()
  }


  const pathname = usePathname()
  const navLinks = [
    { href: '/', label: 'INICIO' },
    { href: '/productos', label: 'CATÁLOGO' },
    { href: '/lo-nuevo', label: 'LO NUEVO' },
    { href: '/sobre-nosotros', label: 'NOSOTROS' },
    { href: '/contacto', label: 'CONTACTO' },
  ]

  return (
    <>
      {/* Barra superior sutil - contacto */}
      <div className="bg-[#F8F8F8] border-b border-gray-200 text-gray-600 text-xs sm:text-sm py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 sm:gap-5">
              <a href="tel:+543407532790" className="flex items-center gap-1.5 hover:text-[#2E6A4B] transition-colors">
                <Phone className="w-3.5 h-3.5" />
                <span>0340 753-2790</span>
              </a>
              <div className="h-4 w-px bg-gray-300" />
              <button onClick={abrirWhatsApp} className="flex items-center gap-1.5 hover:text-[#2E6A4B] transition-colors">
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>
            <span className="hidden sm:inline text-gray-500">Villa Ramallo, Pcia. de Bs As</span>
          </div>
        </div>
      </div>

      {/* Navbar principal - estilo referencia */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16 lg:h-18">
            {/* Logo del vivero */}
            <Link href="/" className="flex items-center group" onClick={cerrarMenu}>
              <Image
                src="/logo.svg"
                alt="Jardín del Sol - Vivero"
                width={160}
                height={44}
                className="h-9 w-auto sm:h-10 object-contain"
                priority
              />
            </Link>

            {/* Links de navegación - Desktop */}
            <div className="hidden lg:flex items-center gap-1">
              {!isAdmin && (
                <>
                  {navLinks.map(({ href, label }) => {
                    const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href)
                    return (
                      <Link
                        key={href}
                        href={href}
                        className={`px-4 py-3 text-sm font-medium tracking-wide transition-colors ${
                          isActive
                            ? 'text-[#2E6A4B] border-b-2 border-[#2E6A4B]'
                            : 'text-gray-700 hover:text-[#2E6A4B]'
                        }`}
                      >
                        {label}
                      </Link>
                    )
                  })}
                </>
              )}
              
              {/* Links de Admin - Solo para administradores */}
              {isAdmin && (
                <>
                  <Link href="/admin" className="px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#2E6A4B]">Panel Admin</Link>
                  <Link href="/admin/productos" className="px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#2E6A4B]">Productos</Link>
                  <Link href="/admin/clientes" className="px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#2E6A4B]">Clientes</Link>
                  <Link href="/admin/precios" className="px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#2E6A4B]">Precios</Link>
                  <Link href="/admin/inventario" className="px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#2E6A4B]">Inventario</Link>
                </>
              )}
            </div>

            {/* Acciones - Desktop: búsqueda, carrito, usuario */}
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              {!isAdmin && (
                <Link
                  href="/productos"
                  className="p-2 text-gray-500 hover:text-[#2E6A4B] transition-colors rounded-full hover:bg-gray-100"
                  aria-label="Buscar"
                >
                  <Search className="w-5 h-5" />
                </Link>
              )}
              {!isAdmin && (
                <Button
                  variant="outline"
                  onClick={handleCartClick}
                  className="relative h-9 w-9 p-0 border border-gray-200 hover:border-[#2E6A4B] hover:bg-[#f0fdf4] transition-all"
                >
                  <ShoppingCart className="w-5 h-5 text-gray-600" />
                  {mounted && totalCartItems > 0 && (
                    <Badge className="absolute -top-1.5 -right-1.5 h-5 w-5 flex items-center justify-center p-0 bg-[#2E6A4B] border border-white text-white font-bold text-xs">
                      {totalCartItems}
                    </Badge>
                  )}
                </Button>
              )}
              
              {/* UserMenu Dropdown - Solo opciones de perfil para clientes autenticados */}
              {!isAdmin && isAuthenticated && (
                <UserMenu cartDrawerOpen={cartDrawerOpen} setCartDrawerOpen={setCartDrawerOpen} />
              )}
              
              {/* Botón Cerrar Sesión - Desktop directo, no en dropdown */}
              {isAuthenticated && (
                <Button onClick={handleSignOut} variant="outline" className="h-9 px-4 text-gray-600 border-gray-200 hover:bg-gray-50">
                  Cerrar Sesión
                </Button>
              )}
              
              {/* Botones para no autenticados */}
              {!isAuthenticated && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => window.location.href = '/auth/login'}
                    className="h-9 px-4 border-gray-200 text-gray-700 hover:border-[#2E6A4B] hover:text-[#2E6A4B]"
                  >
                    Iniciar Sesión
                  </Button>
                  <Button
                    onClick={() => window.location.href = '/auth/registro'}
                    className="h-9 px-4"
                  >
                    Registrarse
                  </Button>
                </>
              )}
            </div>

            {/* Acciones - Mobile */}
            <div className="flex md:hidden items-center gap-2">
              {!isAdmin && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCartClick}
                  className="relative h-9 w-9 p-0 border border-gray-200 hover:border-[#2E6A4B] hover:bg-[#f0fdf4]"
                >
                  <ShoppingCart className="w-5 h-5 text-gray-600" />
                  {mounted && totalCartItems > 0 && (
                    <Badge className="absolute -top-1.5 -right-1.5 h-5 w-5 flex items-center justify-center p-0 bg-[#2E6A4B] text-white font-bold text-xs">
                      {totalCartItems}
                    </Badge>
                  )}
                </Button>
              )}
              
              {/* Botón de menú móvil */}
              <button
                onClick={toggleMenu}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {menuAbierto ? (
                  <X className="w-6 h-6 text-gray-700" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Menú móvil */}
        {menuAbierto && (
          <div className="md:hidden border-t bg-white shadow-lg">
            <div className="container mx-auto px-4 py-6">
              {/* Header del menú móvil */}
              <div className="flex items-center justify-end mb-6">
                <button
                  onClick={cerrarMenu}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Cerrar menú"
                >
                  <X className="w-6 h-6 text-gray-700" />
                </button>
              </div>

              {/* Navegación principal - SIMPLIFICADA */}
              <div className="space-y-2">
                {/* Links para clientes y no autenticados */}
                {!isAdmin && !isAuthenticated && (
                  <>
                    <Link href="/" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Inicio</Link>
                    <Link href="/productos" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Catálogo</Link>
                    <Link href="/lo-nuevo" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Lo nuevo</Link>
                    <Link href="/sobre-nosotros" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Nosotros</Link>
                    <Link href="/contacto" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Contacto</Link>
                    <Link href="/auth/login" onClick={cerrarMenu} className="block py-3 px-4 text-center bg-[#2E6A4B] text-white font-semibold rounded-lg">Iniciar Sesión</Link>
                  </>
                )}
                
                {/* Links para clientes autenticados */}
                {!isAdmin && isAuthenticated && (
                  <>
                    <Link href="/productos" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Catálogo</Link>
                    <Link href="/lo-nuevo" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Lo nuevo</Link>
                    <Link href="/mis-pedidos" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Mis Pedidos</Link>
                    <Link href="/favoritos" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Favoritos</Link>
                    <Link href="/mi-perfil" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Mi Perfil</Link>
                  </>
                )}
                
                {/* Links de Admin - Solo para administradores */}
                {isAdmin && (
                  <>
                    <Link href="/admin" onClick={cerrarMenu} className="block py-3 px-4 text-[#2E6A4B] hover:bg-[#f0fdf4] font-semibold rounded-lg">Panel Admin</Link>
                    <Link href="/admin/productos" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Productos</Link>
                    <Link href="/admin/clientes" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Clientes</Link>
                    <Link href="/admin/precios" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Precios</Link>
                    <Link href="/admin/inventario" onClick={cerrarMenu} className="block py-3 px-4 text-gray-700 hover:text-[#2E6A4B] hover:bg-[#f0fdf4] font-medium rounded-lg">Inventario</Link>
                  </>
                )}
              </div>
              
              {/* Botón Cerrar Sesión - Solo para usuarios autenticados - DIRECTO */}
              {isAuthenticated && (
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <Button onClick={handleSignOut} variant="outline" className="w-full py-3 text-gray-600 border-gray-200">
                    Cerrar Sesión
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* CartDrawer - Disponible para todos los usuarios (excepto admin) */}
      {!isAdmin && (
        <CartDrawer isOpen={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
      )}
    </>
  )
}
