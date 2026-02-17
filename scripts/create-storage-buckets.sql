-- =====================================================
-- SCRIPT PARA CREAR STORAGE BUCKET DE PRODUCTOS
-- Ejecuta este script en: Supabase Dashboard > SQL Editor
-- =====================================================

-- ⚠️ IMPORTANTE: Primero debes crear el bucket MANUALMENTE desde Storage en el Dashboard:
--
-- 1. Ve a Storage en el menú lateral del Dashboard de Supabase
-- 2. Haz clic en "New bucket"
-- 3. Nombre: "products" (exactamente así, en minúsculas)
-- 4. Marca "Public bucket" ✅ (MUY IMPORTANTE: debe ser público para que las imágenes se vean)
-- 5. Haz clic en "Create bucket"
--
-- Si no creas el bucket primero, recibirás el error "Bucket not found"
-- Luego ejecuta este script para crear las políticas de acceso

-- Verificar que la función is_admin existe, si no, crearla
CREATE OR REPLACE FUNCTION public.is_admin(user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT is_admin FROM profiles WHERE id = user_id),
    false
  );
$$;

-- =====================================================
-- BUCKET: products (Público)
-- =====================================================

-- Política 1: Lectura pública (todos pueden ver las imágenes de productos)
DROP POLICY IF EXISTS "Public Access products" ON storage.objects;
CREATE POLICY "Public Access products"
ON storage.objects FOR SELECT
USING (bucket_id = 'products');

-- Política 2: Solo admins pueden subir imágenes
DROP POLICY IF EXISTS "Admins can upload products" ON storage.objects;
CREATE POLICY "Admins can upload products"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'products' AND
  is_admin(auth.uid())
);

-- Política 3: Solo admins pueden actualizar imágenes
DROP POLICY IF EXISTS "Admins can update products" ON storage.objects;
CREATE POLICY "Admins can update products"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'products' AND
  is_admin(auth.uid())
);

-- Política 4: Solo admins pueden eliminar imágenes
DROP POLICY IF EXISTS "Admins can delete products" ON storage.objects;
CREATE POLICY "Admins can delete products"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'products' AND
  is_admin(auth.uid())
);

-- =====================================================
-- LISTO ✅
-- =====================================================

-- Las políticas se han creado correctamente.
-- Ahora puedes subir imágenes de productos desde el panel de administración.
