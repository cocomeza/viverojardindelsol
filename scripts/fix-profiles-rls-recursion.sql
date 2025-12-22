-- =====================================================
-- FIX: Corregir recursión infinita en políticas RLS de profiles
-- Ejecuta este script en: Supabase Dashboard > SQL Editor
-- =====================================================

-- Paso 1: Crear función de seguridad para verificar admin sin recursión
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

-- Paso 2: Eliminar políticas problemáticas
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;
DROP POLICY IF EXISTS "Only admins can delete profiles" ON profiles;

-- Paso 3: Recrear políticas usando la función (sin recursión)
-- Política: Admins pueden ver todos los perfiles
CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  USING (
    auth.uid() = id OR
    is_admin(auth.uid())
  );

-- Política: Admins pueden actualizar todos los perfiles
CREATE POLICY "Admins can update all profiles"
  ON profiles FOR UPDATE
  USING (
    auth.uid() = id OR
    is_admin(auth.uid())
  )
  WITH CHECK (
    auth.uid() = id OR
    is_admin(auth.uid())
  );

-- Política: Solo admins pueden eliminar perfiles
CREATE POLICY "Only admins can delete profiles"
  ON profiles FOR DELETE
  USING (is_admin(auth.uid()));
