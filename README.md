# 🌿 Jardin del Sol - Vivero de Plantas

Plataforma e-commerce moderna para Jardin del Sol, vivero de plantas en Villa Ramallo (Pcia. de Bs As) con catálogo completo, carrito de compras, pedidos por WhatsApp y panel administrativo.

[![Deploy](https://vercel.com/button)](https://vercel.com/new)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

## 📋 Documentación para el cliente

**Antes de arrancar el desarrollo**, necesitás reunir datos y contenido del cliente. En el archivo **[DOCUMENTACION-PARA-CLIENTE.md](./DOCUMENTACION-PARA-CLIENTE.md)** está el checklist completo: datos del negocio, redes, textos, imágenes, catálogo inicial, cuenta admin y dominio. Incluye un texto listo para copiar y enviar por WhatsApp o email.

---

## 🚀 Inicio Rápido

> **Demo**: Esta aplicación es una demostración de un e-commerce completo. Puede ser utilizada como base para proyectos reales, pero requiere configuración adicional para producción.

### 1. Instalación

```bash
git clone https://github.com/cocomeza/boutiquelocal-demo.git
cd boutiquelocal-demo
npm install
```

### 2. Configurar Variables de Entorno

Crea `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-clave-publica-aqui
SUPABASE_SERVICE_ROLE_KEY=tu-clave-servicio-aqui
```

### 3. Configurar Base de Datos

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ve a **SQL Editor** y ejecuta el archivo `database-completo-boutique-local.sql`
3. Crea un usuario administrador desde **Authentication > Add user**
4. Ejecuta en SQL Editor:
   ```sql
   UPDATE profiles SET is_admin = true WHERE email = 'tu-email@admin.com';
   ```
5. Configura los buckets de Storage (products, payment-proofs, business)

📖 **Guía completa**: Ver [INSTRUCCIONES-MIGRACION-SUPABASE.md](./INSTRUCCIONES-MIGRACION-SUPABASE.md)

### 4. Ejecutar

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Stack Tecnológico

| Categoría | Tecnología |
|-----------|-----------|
| **Frontend** | Next.js 15, React 18, TypeScript |
| **Estilos** | Tailwind CSS, Framer Motion |
| **Backend** | Supabase (PostgreSQL) |
| **Autenticación** | Supabase Auth |
| **Almacenamiento** | Supabase Storage |
| **Estado** | Zustand |
| **UI Components** | shadcn/ui |
| **Testing** | Playwright, Jest |

---

## ✨ Características

### 🌿 E-commerce Público
- ✅ Catálogo de plantas con filtros avanzados
- ✅ Filtrado por categorías, precios, colores y tamaños
- ✅ Carrito de compras persistente (sin necesidad de login)
- ✅ Sistema de favoritos (requiere login)
- ✅ Búsqueda en tiempo real
- ✅ Vista previa rápida de productos
- ✅ Agregar plantas al carrito sin autenticación
- ✅ Envío de pedidos por WhatsApp sin autenticación

### 📦 Sistema de Pedidos
- ✅ Creación de pedidos desde el carrito
- ✅ Envío de pedidos por WhatsApp (con o sin login)
- ✅ Números de orden únicos (BL-YYYYMMDD-XXXX)
- ✅ Gestión de estados de pedidos
- ✅ Estados: Pendiente, Confirmado, Preparando, Enviado, Entregado, Cancelado
- ✅ Estados de pago: Pendiente, Pagado, Rechazado
- ✅ Datos completos de cliente, envío y facturación
- ✅ Vista "Mis Pedidos" para clientes autenticados
- ✅ Panel de administración de pedidos completo

### 👥 Autenticación
- ✅ Registro y login de usuarios
- ✅ Registro con CUIT opcional
- ✅ Perfil de usuario personalizado
- ✅ Recuperación de contraseña
- ✅ Autenticación segura con Supabase
- ✅ Roles diferenciados (admin/cliente)

### 🔐 Panel Administrativo
- ✅ Gestión de productos
- ✅ Gestión de clientes
- ✅ Actualización masiva de precios
- ✅ Control de inventario
- ✅ Importación/Exportación CSV de productos
- ✅ Gestión completa de pedidos
- ✅ Sincronización de estados de pedidos
- ✅ Interfaz simplificada para administradores

---

## 📁 Estructura del Proyecto

```
boutiquelocal-demo/
├── app/                    # Next.js App Router
│   ├── (public)/          # Rutas públicas
│   ├── admin/             # Panel administrativo
│   ├── auth/              # Autenticación
│   ├── productos/         # Catálogo de productos
│   ├── contacto/          # Página de contacto
│   └── sobre-nosotros/    # Página sobre nosotros
├── components/            # Componentes React
│   ├── ui/               # UI components (shadcn/ui)
│   ├── productos/        # Componentes de productos
│   ├── cart/             # Componentes del carrito
│   └── navigation/        # Navegación
├── lib/                  # Utilidades
│   ├── supabase/         # Cliente de Supabase
│   ├── hooks/            # Custom hooks
│   ├── stores/           # Estado global (Zustand)
│   └── brand-config.ts   # Configuración de marca
├── database-completo-boutique-local.sql  # Script SQL completo
├── INSTRUCCIONES-MIGRACION-SUPABASE.md  # Guía de migración
├── scripts/              # Scripts de utilidad
└── tests/                # Tests automatizados
```

---

## 🔧 Comandos Principales

```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo

# Producción
npm run build            # Compilar para producción
npm start                # Servidor de producción

# Testing
npm run test:e2e         # Tests E2E con Playwright
npm run test:all         # Todos los tests

# Quality
npm run lint             # Verificar código
```

---

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Agrega las variables de entorno:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Deploy automático en cada push

### Configuración de Base de Datos

1. Crea un proyecto en Supabase
2. Ejecuta `database-completo-boutique-local.sql` en el SQL Editor
3. Crea usuario administrador desde Authentication
4. Configura buckets de Storage (products, payment-proofs, business)
5. Configura políticas de Storage

Ver [INSTRUCCIONES-MIGRACION-SUPABASE.md](./INSTRUCCIONES-MIGRACION-SUPABASE.md) para detalles completos.

---

## 🎨 Paleta de Colores

La aplicación utiliza una paleta verde natural:

- **Verde Principal**: `#16a34a` - Color principal
- **Verde Claro**: `#f0fdf4` - Fondo suave
- **Verde Oscuro**: `#1a3d21` - Acentos
- **Verde Teal**: `#2d8a5e` - Secundario

---

## 📱 Información de Contacto

- **WhatsApp**: 0340 753-2790
- **Email**: contacto@jardindelsol.com.ar
- **Ubicación**: Villa Ramallo, Provincia de Buenos Aires, Argentina

---

## 🔐 Seguridad

- ✅ Row Level Security (RLS) en Supabase
- ✅ Validación de datos
- ✅ Tokens JWT para autenticación
- ✅ Headers de seguridad configurados
- ✅ Autenticación separada para admin y clientes
- ✅ Verificación de permisos en servidor
- ✅ Protección contra acceso no autorizado
- ✅ Roles diferenciados (admin/cliente)

---

## 🧪 Testing

El proyecto incluye:
- ✅ Tests E2E con Playwright
- ✅ Tests de sincronización de pedidos
- ✅ Tests de autenticación
- ✅ Tests de filtros de categorías
- ✅ Tests de accesibilidad

---

## 📊 Performance

- ⚡ First Contentful Paint: < 1.5s
- 🎯 Largest Contentful Paint: < 2.5s
- 🔄 Code Splitting automático
- 💾 Cache inteligente
- 📱 100% Responsive

---

## 🆕 Características Recientes

### Versión Actual (2025)
- ✅ **Carrito sin restricciones**: Los usuarios pueden agregar plantas sin estar autenticados
- ✅ **Pedidos sin login**: Envío de pedidos por WhatsApp sin necesidad de cuenta
- ✅ **Paleta verde**: Paleta natural para vivero (verdes, teal, tonos tierra)
- ✅ **Jardin del Sol**: Vivero en Villa Ramallo, Pcia. de Bs As
- ✅ **Sin límites de compra**: Eliminada la restricción de cantidad mínima
- ✅ **Base de datos consolidada**: Script SQL único para migración fácil
- ✅ **Tests actualizados**: Suite completa de tests E2E actualizada y expandida (29+ tests)

---

## 📝 Licencia

Todos los derechos reservados © 2025 Jardin del Sol

---

## 👨‍💻 Desarrollado por

**Botón Creativo**
- 🌐 Website: [botoncreativo.onrender.com](https://botoncreativo.onrender.com/)





