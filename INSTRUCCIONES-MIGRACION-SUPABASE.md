# Instrucciones para Migrar Base de Datos a Nueva Cuenta de Supabase

Este documento explica cómo migrar toda la base de datos de Boutique Local a una nueva cuenta de Supabase.

## 📋 Requisitos Previos

1. Nueva cuenta de Supabase creada
2. Nuevo proyecto creado en Supabase
3. Acceso al SQL Editor de Supabase

## 🚀 Pasos para la Migración

### Paso 1: Crear el Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Inicia sesión o crea una cuenta nueva
3. Crea un nuevo proyecto:
   - Haz clic en "New Project"
   - Completa los datos del proyecto
   - Espera a que se cree (puede tardar unos minutos)

### Paso 2: Ejecutar el Script SQL Completo

1. En tu proyecto de Supabase, ve a **SQL Editor** (ícono de base de datos en el menú lateral)
2. Haz clic en **New Query**
3. Abre el archivo `database-completo-boutique-local.sql`
4. Copia TODO el contenido del archivo
5. Pégalo en el SQL Editor de Supabase
6. Haz clic en **Run** o presiona `Ctrl+Enter` (o `Cmd+Enter` en Mac)
7. Espera a que termine la ejecución (puede tardar 1-2 minutos)

### Paso 3: Crear Usuario Administrador

1. Ve a **Authentication** > **Users** en el menú lateral
2. Haz clic en **Add user** > **Create new user**
3. Completa los datos:
   - **Email**: Tu email de administrador (ej: `admin@boutiquelocal.com`)
   - **Password**: Una contraseña segura
   - **Auto Confirm User**: ✅ Marca esta casilla
4. Haz clic en **Create user**
5. Copia el **User UID** que se muestra (lo necesitarás en el siguiente paso)

### Paso 4: Asignar Permisos de Administrador

1. Ve de nuevo a **SQL Editor**
2. Ejecuta el siguiente comando (reemplaza `TU-EMAIL@ADMIN.COM` con el email que usaste):

```sql
UPDATE profiles 
SET is_admin = true 
WHERE email = 'TU-EMAIL@ADMIN.COM';
```

3. Verifica que se actualizó correctamente:

```sql
SELECT id, email, full_name, is_admin 
FROM profiles 
WHERE email = 'TU-EMAIL@ADMIN.COM';
```

Deberías ver `is_admin = true` en el resultado.

### Paso 5: Configurar Storage Buckets

1. Ve a **Storage** en el menú lateral
2. Crea los siguientes buckets:

#### Bucket: `products` (Público)
- Haz clic en **New bucket**
- Nombre: `products`
- Marca **Public bucket** ✅
- Haz clic en **Create bucket**

#### Bucket: `payment-proofs` (Privado)
- Haz clic en **New bucket**
- Nombre: `payment-proofs`
- **NO** marques Public bucket (debe ser privado)
- Haz clic en **Create bucket**

#### Bucket: `business` (Público)
- Haz clic en **New bucket**
- Nombre: `business`
- Marca **Public bucket** ✅
- Haz clic en **Create bucket**

### Paso 6: Configurar Políticas de Storage

Para cada bucket, configura las políticas de acceso:

#### Para `products` (Público):
1. Ve a **Storage** > **products** > **Policies**
2. Crea las siguientes políticas:

**Política 1: Lectura pública**
```sql
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'products');
```

**Política 2: Admins pueden subir**
```sql
CREATE POLICY "Admins can upload products"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'products' AND
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_admin = true
  )
);
```

**Política 3: Admins pueden eliminar**
```sql
CREATE POLICY "Admins can delete products"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'products' AND
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_admin = true
  )
);
```

#### Para `payment-proofs` (Privado):
1. Ve a **Storage** > **payment-proofs** > **Policies**
2. Crea las siguientes políticas:

**Política 1: Usuarios pueden ver sus propios comprobantes**
```sql
CREATE POLICY "Users can view own proofs"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'payment-proofs' AND
  (auth.uid()::text = (storage.foldername(name))[1] OR
   EXISTS (
     SELECT 1 FROM profiles 
     WHERE id = auth.uid() AND is_admin = true
   ))
);
```

**Política 2: Usuarios pueden subir sus comprobantes**
```sql
CREATE POLICY "Users can upload own proofs"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'payment-proofs' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
```

#### Para `business` (Público):
1. Ve a **Storage** > **business** > **Policies**
2. Crea las siguientes políticas:

**Política 1: Lectura pública**
```sql
CREATE POLICY "Public Access to business"
ON storage.objects FOR SELECT
USING (bucket_id = 'business');
```

**Política 2: Admins pueden gestionar**
```sql
CREATE POLICY "Admins can manage business assets"
ON storage.objects FOR ALL
USING (
  bucket_id = 'business' AND
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_admin = true
  )
);
```

### Paso 7: Obtener Credenciales de Supabase

1. Ve a **Settings** > **API** en el menú lateral
2. Copia las siguientes credenciales:
   - **Project URL** (ej: `https://xxxxx.supabase.co`)
   - **anon/public key** (la clave pública)
   - **service_role key** (la clave de servicio - mantenerla segura)

### Paso 8: Actualizar Variables de Entorno

Actualiza tu archivo `.env.local` con las nuevas credenciales:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-clave-publica-aqui
SUPABASE_SERVICE_ROLE_KEY=tu-clave-servicio-aqui
```

### Paso 9: Verificar la Migración

Ejecuta estas consultas en el SQL Editor para verificar que todo está correcto:

```sql
-- Verificar tablas creadas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_type = 'BASE TABLE'
ORDER BY table_name;

-- Verificar usuario admin
SELECT id, email, full_name, is_admin, is_active 
FROM profiles 
WHERE is_admin = true;

-- Verificar configuración del negocio
SELECT * FROM business_config;

-- Verificar funciones
SELECT routine_name 
FROM information_schema.routines 
WHERE routine_schema = 'public' 
AND routine_type = 'FUNCTION';
```

## ✅ Checklist de Verificación

- [ ] Script SQL ejecutado sin errores
- [ ] Usuario administrador creado
- [ ] Permisos de admin asignados (`is_admin = true`)
- [ ] Buckets de Storage creados (products, payment-proofs, business)
- [ ] Políticas de Storage configuradas
- [ ] Variables de entorno actualizadas
- [ ] Aplicación conectada y funcionando

## 🔧 Cambios Aplicados en la Migración

El script SQL consolidado incluye las siguientes actualizaciones:

- ✅ **Marca**: "Zingarito Kids" → "Boutique Local"
- ✅ **Prefijo de pedidos**: "ZK-" → "BL-"
- ✅ **WhatsApp**: `543407440243` → `543407532790`
- ✅ **Email**: `zingaritokids@gmail.com` → `contacto@boutiquelocal.com`
- ✅ **Cantidad mínima**: Eliminada (ahora es 0)
- ✅ **Todas las migraciones**: Consolidadas en un solo archivo

## 📝 Notas Importantes

1. **No hay datos de ejemplo**: El script solo crea la estructura. Deberás importar tus productos, categorías, etc. manualmente o desde un backup.

2. **Usuario Admin**: Asegúrate de crear el usuario admin ANTES de intentar acceder al panel de administración.

3. **Storage**: Los buckets deben crearse manualmente desde el Dashboard de Supabase.

4. **Backup**: Si tienes datos importantes en la base de datos anterior, haz un backup antes de migrar.

## 🆘 Solución de Problemas

### Error: "relation already exists"
- Algunas tablas ya existen. Esto es normal si ejecutaste el script antes.
- El script usa `CREATE TABLE IF NOT EXISTS`, así que es seguro ejecutarlo múltiples veces.

### Error: "permission denied"
- Verifica que estás usando el SQL Editor con permisos de administrador.
- Algunas operaciones requieren permisos de superusuario.

### No puedo crear el usuario admin
- Asegúrate de que el usuario fue creado en Authentication primero.
- Verifica que el email coincida exactamente (mayúsculas/minúsculas).

### Las políticas de Storage no funcionan
- Verifica que los buckets fueron creados correctamente.
- Asegúrate de que las políticas se crearon en el bucket correcto.
- Revisa que el usuario tiene `is_admin = true` en la tabla profiles.

## 📞 Soporte

Si encuentras problemas durante la migración, verifica:
1. Los logs en el SQL Editor de Supabase
2. La consola del navegador para errores de la aplicación
3. Los logs de Supabase en el Dashboard

---

**Última actualización**: Enero 2025
**Versión del script**: 1.0
