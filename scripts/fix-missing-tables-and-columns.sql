-- =====================================================
-- SCRIPT PARA AGREGAR TABLAS Y COLUMNAS FALTANTES
-- Ejecuta este script en: Supabase Dashboard > SQL Editor
-- =====================================================

-- =====================================================
-- 1. AGREGAR COLUMNA cost_price A LA TABLA products
-- =====================================================

-- Agregar columna cost_price si no existe
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'products' AND column_name = 'cost_price'
  ) THEN
    ALTER TABLE products 
    ADD COLUMN cost_price numeric(10, 2) CHECK (cost_price >= 0);
    
    COMMENT ON COLUMN products.cost_price IS 'Precio de costo del producto (opcional)';
  END IF;
END $$;

-- =====================================================
-- 2. CREAR TABLA custom_colors (Colores Personalizados)
-- =====================================================

CREATE TABLE IF NOT EXISTS custom_colors (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text UNIQUE NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Índice para búsquedas rápidas
CREATE INDEX IF NOT EXISTS custom_colors_name_idx ON custom_colors(name);

-- Habilitar RLS
ALTER TABLE custom_colors ENABLE ROW LEVEL SECURITY;

-- Política: Todos pueden ver los colores personalizados
DROP POLICY IF EXISTS "Custom colors are viewable by everyone" ON custom_colors;
CREATE POLICY "Custom colors are viewable by everyone"
  ON custom_colors FOR SELECT
  USING (true);

-- Política: Solo admins pueden insertar colores
DROP POLICY IF EXISTS "Only admins can insert custom colors" ON custom_colors;
CREATE POLICY "Only admins can insert custom colors"
  ON custom_colors FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Política: Solo admins pueden actualizar colores
DROP POLICY IF EXISTS "Only admins can update custom colors" ON custom_colors;
CREATE POLICY "Only admins can update custom colors"
  ON custom_colors FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Política: Solo admins pueden eliminar colores
DROP POLICY IF EXISTS "Only admins can delete custom colors" ON custom_colors;
CREATE POLICY "Only admins can delete custom colors"
  ON custom_colors FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Trigger para updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_custom_colors_updated_at ON custom_colors;
CREATE TRIGGER update_custom_colors_updated_at
  BEFORE UPDATE ON custom_colors
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 3. CREAR TABLA custom_sizes (Tallas Personalizadas)
-- =====================================================

CREATE TABLE IF NOT EXISTS custom_sizes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text UNIQUE NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Índice para búsquedas rápidas
CREATE INDEX IF NOT EXISTS custom_sizes_name_idx ON custom_sizes(name);

-- Habilitar RLS
ALTER TABLE custom_sizes ENABLE ROW LEVEL SECURITY;

-- Política: Todos pueden ver las tallas personalizadas
DROP POLICY IF EXISTS "Custom sizes are viewable by everyone" ON custom_sizes;
CREATE POLICY "Custom sizes are viewable by everyone"
  ON custom_sizes FOR SELECT
  USING (true);

-- Política: Solo admins pueden insertar tallas
DROP POLICY IF EXISTS "Only admins can insert custom sizes" ON custom_sizes;
CREATE POLICY "Only admins can insert custom sizes"
  ON custom_sizes FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Política: Solo admins pueden actualizar tallas
DROP POLICY IF EXISTS "Only admins can update custom sizes" ON custom_sizes;
CREATE POLICY "Only admins can update custom sizes"
  ON custom_sizes FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Política: Solo admins pueden eliminar tallas
DROP POLICY IF EXISTS "Only admins can delete custom sizes" ON custom_sizes;
CREATE POLICY "Only admins can delete custom sizes"
  ON custom_sizes FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Trigger para updated_at
DROP TRIGGER IF EXISTS update_custom_sizes_updated_at ON custom_sizes;
CREATE TRIGGER update_custom_sizes_updated_at
  BEFORE UPDATE ON custom_sizes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- VERIFICACIÓN
-- =====================================================

-- Verificar que cost_price existe
SELECT 
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns
WHERE table_name = 'products' AND column_name = 'cost_price';

-- Verificar que las tablas existen
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('custom_colors', 'custom_sizes')
ORDER BY table_name;

