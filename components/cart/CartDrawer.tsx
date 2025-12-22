'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ShoppingCart, X, Plus, Minus, Trash2, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useCartStore } from '@/lib/stores/cart'
import { useAuth } from '@/lib/hooks/useAuth'
import { supabase } from '@/lib/supabase/client'
import { toast } from 'sonner'

export function CartButton() {
  const { getTotalItems } = useCartStore()
  const itemCount = getTotalItems()

  return (
    <Button variant="outline" className="relative">
      <ShoppingCart className="w-4 h-4 mr-2" />
      Carrito
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
          {itemCount}
        </span>
      )}
    </Button>
  )
}

interface CartDrawerProps {
  isOpen?: boolean
  onClose?: () => void
}

export function CartDrawer({ isOpen: externalIsOpen, onClose: externalOnClose }: CartDrawerProps = {}) {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const { items, updateQuantity, removeItem, clearCart, getTotalWholesalePrice, getTotalItems } = useCartStore()

  // Usar estado externo si está disponible, sino el interno
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen
  const handleClose = () => {
    if (externalOnClose) {
      externalOnClose()
    } else {
      setInternalIsOpen(false)
    }
  }

  const total = getTotalWholesalePrice()
  const totalItems = getTotalItems()

  const generateOrderNumber = async () => {
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '')
    
      const { data } = await supabase
        .from('orders')
        .select('order_number')
        .like('order_number', `BL-${datePart}-%`)
        .order('order_number', { ascending: false })
        .limit(1)
    
    let counter = 1
    if (data && data.length > 0) {
      const lastNumber = data[0].order_number.split('-')[2]
      counter = parseInt(lastNumber) + 1
    }
    
    return `BL-${datePart}-${counter.toString().padStart(4, '0')}`
  }

  const abrirWhatsApp = async () => {
    try {
      let orderNumber = ''
      
      // Si el usuario está autenticado, crear el pedido en la base de datos
      if (isAuthenticated && user) {
        // Cargar o crear perfil del usuario
        let { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()

        // Si el perfil no existe, crearlo
        if (profileError || !profileData) {
          console.log('⚠️ Perfil no encontrado, creando perfil para usuario:', user.id)
          const { data: newProfile, error: createError } = await supabase
            .from('profiles')
            .insert({
              id: user.id,
              email: user.email || '',
              full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || '',
              is_admin: false,
              is_active: true,
              is_wholesale_client: true
            })
            .select()
            .single()

          if (createError) {
            console.error('Error creando perfil:', createError)
            toast.error('Error al crear el perfil: ' + createError.message)
            return
          }
          profileData = newProfile
        }

        // Generar número de orden
        orderNumber = await generateOrderNumber()
        
        const subtotal = total
        const totalAmount = subtotal

        // Preparar datos de envío y facturación (siempre debe ser un objeto, nunca null)
        const shippingAddress = {
          name: profileData?.full_name || user.email || '',
          phone: profileData?.phone || '',
          address: profileData?.address || '',
          city: profileData?.city || '',
          province: profileData?.province || '',
          postal_code: profileData?.postal_code || ''
        }

        const billingAddress = {
          name: profileData?.full_name || user.email || '',
          cuit: profileData?.cuit || '',
          email: user.email || '',
          phone: profileData?.phone || '',
          address: profileData?.billing_address || profileData?.address || '',
          city: profileData?.city || '',
          province: profileData?.province || '',
          postal_code: profileData?.postal_code || ''
        }

        // Crear el pedido en la base de datos
        const { data: newOrder, error: orderError } = await supabase
          .from('orders')
          .insert({
            order_number: orderNumber,
            user_id: user.id,
            status: 'pendiente',
            payment_status: 'pendiente',
            subtotal: subtotal,
            total: totalAmount,
            notes: null,
            shipping_address: shippingAddress,
            billing_address: billingAddress
          })
          .select()
          .single()

        if (orderError) {
          console.error('Error creando pedido:', orderError)
          toast.error('Error al crear el pedido: ' + orderError.message)
          return
        }

        // Crear los items del pedido
        const orderItems = items.map(item => {
          const subtotal = Number(item.wholesale_price * item.quantity)
          const orderItem: any = {
            order_id: newOrder.id,
            product_id: item.productId,
            product_name: item.name,
            quantity: item.quantity,
            unit_price: Number(item.wholesale_price),
            subtotal: subtotal,
            total_price: subtotal // total_price es igual a subtotal
          }
          
          // Agregar campos opcionales solo si tienen valores
          if (item.size) {
            orderItem.size = item.size
          }
          if (item.color) {
            orderItem.color = item.color
          }
          
          return orderItem
        })

        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(orderItems)

        if (itemsError) {
          console.error('Error creando items del pedido:', itemsError)
          console.error('Items que se intentaron insertar:', orderItems)
          toast.error('Error al guardar los items del pedido: ' + (itemsError.message || 'Error desconocido'))
          return
        }
      } else {
        // Si no está autenticado, generar un número de pedido temporal
        const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '')
        const timestamp = Date.now().toString().slice(-6)
        orderNumber = `BL-${datePart}-${timestamp}`
      }

      // Generar lista de productos para el mensaje
      const productosList = items.map((item, index) => {
        let productoInfo = `${index + 1}. ${item.name}`
        if (item.size) productoInfo += ` - Talle: ${item.size}`
        if (item.color) productoInfo += ` - Color: ${item.color}`
        productoInfo += ` x${item.quantity}`
        productoInfo += ` - $${(item.wholesale_price * item.quantity).toLocaleString('es-AR')}`
        return productoInfo
      }).join('\n')

      // Generar mensaje de WhatsApp
      const mensaje = `Hola 👋, ¿cómo estás?

Acabo de armar mi carrito en Boutique Local.

${orderNumber ? `📦 Número de pedido: ${orderNumber}\n\n` : ''}🧸 Productos:
${productosList}

💵 Total del pedido: $${total.toLocaleString('es-AR')}

Por favor, ¿me confirmás si está todo correcto para proceder con el pago?

¡Gracias!`
      
      // Codificar mensaje para WhatsApp
      const encodeWhatsAppMessage = (text: string): string => {
        return encodeURIComponent(text)
      }
      
      const encodedMessage = encodeWhatsAppMessage(mensaje)
      
      // Abrir WhatsApp - usar wa.me que funciona en web y móvil
      const numero = '543407532790'
      const whatsappUrl = `https://wa.me/${numero}?text=${encodedMessage}`
      window.open(whatsappUrl, '_blank')
      
      // Mostrar mensaje de éxito
      if (isAuthenticated && user) {
        toast.success(`Pedido ${orderNumber} creado exitosamente`)
      } else {
        toast.success('Mensaje enviado por WhatsApp')
      }
      
      // Limpiar carrito después de enviar el pedido
      clearCart()
      
      // Cerrar el drawer
      handleClose()

    } catch (error) {
      console.error('Error general:', error)
      toast.error('Error inesperado al procesar el pedido')
    }
  }

  return (
    <>
      {/* Drawer con animación CSS pura */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/50 z-40 animate-in fade-in"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer */}
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
            <CardHeader className="flex flex-row items-center justify-between border-b">
              <CardTitle>Carrito de Compras</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
              >
                <X className="w-4 h-4" />
              </Button>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    Tu carrito está vacío
                  </h3>
                  <p className="text-gray-500">
                    Agregá productos para comenzar tu pedido
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors animate-in fade-in"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/placeholder.png'
                        }}
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{item.name}</h4>
                        {(item.size || item.color) && (
                          <p className="text-xs text-gray-500">
                            {item.size && <span>Talle: {item.size}</span>}
                            {item.size && item.color && <span className="mx-1">|</span>}
                            {item.color && <span>Color: {item.color}</span>}
                          </p>
                        )}
                        <p className="text-sm font-semibold text-[#c82757]">
                          ${(item.wholesale_price * item.quantity).toLocaleString('es-AR')}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 p-0"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>

            {items.length > 0 && (
              <div className="border-t p-4 space-y-4">
                <div className="bg-gradient-to-r from-[#f8eff0] to-[#f5e0e3] rounded-xl p-3 border border-[#e87eb2]/30 mb-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-semibold text-gray-700">Total:</span>
                    <span className="text-xl font-bold text-[#c82757]">
                      ${total.toLocaleString('es-AR')}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    onClick={clearCart}
                    variant="outline"
                    className="flex-1"
                  >
                    Vaciar Carrito
                  </Button>
                  <Button
                    onClick={abrirWhatsApp}
                    className="flex-1 h-11 font-bold transition-all duration-200 bg-gradient-to-r from-[#e87eb2] to-[#c82757] hover:from-[#d16a9e] hover:to-[#b0234d] text-white shadow-lg hover:shadow-xl"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Pedir por WhatsApp
                  </Button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </>
  )
}
