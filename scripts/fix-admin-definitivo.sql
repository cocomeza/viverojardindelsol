-- =====================================================
-- SCRIPT DEFINITIVO PARA ARREGLAR ADMIN
-- Ejecuta TODO este script de una vez en Supabase SQL Editor
-- =====================================================

-- PARTE 1: Crear función helper si no existe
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

-- PARTE 2: Eliminar TODAS las políticas de profiles para empezar limpio
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;
DROP POLICY IF EXISTS "Only admins can delete profiles" ON profiles;

-- PARTE 3: Recrear TODAS las políticas correctamente
-- Política: Usuarios pueden ver su propio perfil
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Política: Admins pueden ver todos los perfiles (sin recursión)
CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  USING (is_admin(auth.uid()));

-- Política: Usuarios pueden insertar su propio perfil
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Política: Usuarios pueden actualizar su propio perfil
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Política: Admins pueden actualizar todos los perfiles
CREATE POLICY "Admins can update all profiles"
  ON profiles FOR UPDATE
  USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));

-- Política: Solo admins pueden eliminar perfiles
CREATE POLICY "Only admins can delete profiles"
  ON profiles FOR DELETE
  USING (is_admin(auth.uid()));

-- PARTE 4: Asegurar que el perfil de admin existe y está correctamente configurado
-- Esto crea el perfil si no existe, o lo actualiza si ya existe
INSERT INTO profiles (id, email, full_name, is_admin, is_active, updated_at)
SELECT 
  id,
  email,
  'Administrador',
  true,
  true,
  now()
FROM auth.users
WHERE email = 'meza.maxi@yahoo.com'
ON CONFLICT (id) 
DO UPDATE SET 
  is_admin = true,
  is_active = true,
  updated_at = now(),
  email = EXCLUDED.email;

-- PARTE 5: Verificar resultado final
SELECT 
  p.id,
  p.email,
  p.full_name,
  p.is_admin as es_admin,
  p.is_active as esta_activo,
  CASE 
    WHEN p.is_admin = true THEN '✅ ES ADMIN - CORRECTO'
    ELSE '❌ NO ES ADMIN - REVISAR'
  END as estado_admin,
  CASE 
    WHEN u.id IS NOT NULL THEN '✅ Existe en auth.users'
    ELSE '❌ NO existe en auth.users'
  END as existe_en_auth
FROM profiles p
LEFT JOIN auth.users u ON u.id = p.id
WHERE p.email = 'meza.maxi@yahoo.com';

