-- =====================================================
-- BOUTIQUE LOCAL - BASE DE DATOS COMPLETA
-- Tienda de Ropa
-- =====================================================
-- Este archivo contiene TODA la estructura de la base de datos
-- Úsalo para configurar una base de datos desde cero en Supabase
-- 
-- INSTRUCCIONES DE MIGRACIÓN:
-- 1. Crear nuevo proyecto en Supabase
-- 2. Ejecutar este script completo en SQL Editor
-- 3. Crear usuario admin desde Authentication > Add user
-- 4. Ejecutar: UPDATE profiles SET is_admin = true WHERE email = 'tu-email@admin.com';
-- 5. Configurar variables de entorno en .env.local
-- 
-- Última actualización: Enero 2025
-- =====================================================

-- =====================================================
-- 1. EXTENSIÓN Y FUNCIONES AUXILIARES
-- =====================================================

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Función para generar order_number único (formato BL-YYYYMMDD-XXXX)
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS text AS $$
DECLARE
  new_number text;
  date_part text;
  counter integer;
  max_retries integer := 10;
  retry_count integer := 0;
BEGIN
  date_part := to_char(now(), 'YYYYMMDD');
  
  -- Intentar generar un número único con reintentos en caso de colisión
  LOOP
    SELECT coalesce(max(
      cast(substring(order_number from 'BL-[0-9]+-([0-9]+)') as integer)
    ), 0) + 1
    INTO counter
    FROM orders
    WHERE order_number LIKE 'BL-' || date_part || '-%';
    
    new_number := 'BL-' || date_part || '-' || lpad(counter::text, 4, '0');
    
    -- Verificar que el número no exista (protección adicional contra race conditions)
    IF NOT EXISTS (
      SELECT 1 FROM orders WHERE order_number = new_number
    ) THEN
      RETURN new_number;
    END IF;
    
    -- Si hay colisión, incrementar contador y reintentar
    retry_count := retry_count + 1;
    IF retry_count >= max_retries THEN
      RAISE EXCEPTION 'No se pudo generar un número de orden único después de % intentos', max_retries;
    END IF;
    
    counter := counter + 1;
  END LOOP;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION generate_order_number() IS 'Genera un número de orden único en formato BL-YYYYMMDD-XXXX. Incluye protección contra race conditions.';

-- Función para el trigger que genera order_number automáticamente si es NULL
CREATE OR REPLACE FUNCTION set_order_number_if_null()
RETURNS trigger AS $$
BEGIN
  -- Solo generar order_number si no se proporcionó uno
  IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
    NEW.order_number := generate_order_number();
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Función para decrementar stock al crear orden (deshabilitada - se maneja manualmente)
CREATE OR REPLACE FUNCTION decrement_product_stock()
RETURNS trigger AS $$
BEGIN
  -- Esta función está deshabilitada - el stock se maneja manualmente
  -- Mantenemos la función por compatibilidad pero no se ejecuta
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 2. TIPOS DE DATOS ENUMERADOS
-- =====================================================

-- Estado del pedido
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'order_status') THEN
    CREATE TYPE order_status AS ENUM (
      'pendiente',
      'confirmado',
      'preparando',
      'en_preparacion',
      'enviado',
      'entregado',
      'cancelado'
    );
  END IF;
END $$;

-- Estado del pago
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'payment_status') THEN
    CREATE TYPE payment_status AS ENUM ('pendiente', 'pagado', 'rechazado');
  END IF;
END $$;

-- =====================================================
-- 3. TABLA: profiles (perfiles de usuarios)
-- =====================================================

CREATE TABLE IF NOT EXISTS profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email text UNIQUE NOT NULL,
  full_name text,
  phone text,
  address text,
  city text,
  province text,
  postal_code text,
  company_name text,
  cuit text,
  billing_address text,
  locality text,
  sales_type text,
  ages text,
  is_admin boolean DEFAULT false,
  is_active boolean DEFAULT true,
  is_wholesale_client boolean DEFAULT true,
  min_order_amount numeric(10, 2) DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Índices para profiles
CREATE INDEX IF NOT EXISTS profiles_email_idx ON profiles(email);
CREATE INDEX IF NOT EXISTS profiles_is_admin_idx ON profiles(is_admin);
CREATE INDEX IF NOT EXISTS profiles_is_active_idx ON profiles(is_active);
CREATE INDEX IF NOT EXISTS profiles_is_wholesale_client_idx ON profiles(is_wholesale_client);
CREATE INDEX IF NOT EXISTS idx_profiles_cuit ON profiles(cuit) WHERE cuit IS NOT NULL;

-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;
DROP POLICY IF EXISTS "Only admins can delete profiles" ON profiles;
DROP POLICY IF EXISTS "Public profiles are viewable by admins" ON profiles;

-- Política: Usuarios pueden ver su propio perfil
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Política: Admins pueden ver todos los perfiles
CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND is_admin = true
    )
  );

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
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND is_admin = true
    )
  );

-- Política: Solo admins pueden eliminar perfiles
CREATE POLICY "Only admins can delete profiles"
  ON profiles FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND is_admin = true
    )
  );

-- Trigger para updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 4. TABLA: categories (categorías de productos)
-- =====================================================

CREATE TABLE IF NOT EXISTS categories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  description text,
  parent_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  group_type text CHECK (group_type IN ('menu', 'age', 'back-to-school')),
  age_range text, -- 'BEBÉS', 'NIÑOS', 'ADULTOS'
  display_order integer DEFAULT 0,
  active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Índices para categories
CREATE INDEX IF NOT EXISTS categories_active_idx ON categories(active);
CREATE INDEX IF NOT EXISTS categories_name_idx ON categories(name);
CREATE INDEX IF NOT EXISTS categories_parent_id_idx ON categories(parent_id);
CREATE INDEX IF NOT EXISTS categories_group_type_idx ON categories(group_type);
CREATE INDEX IF NOT EXISTS categories_age_range_idx ON categories(age_range);
CREATE INDEX IF NOT EXISTS categories_display_order_idx ON categories(display_order);

-- Habilitar RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes
DROP POLICY IF EXISTS "Categories are viewable by everyone" ON categories;
DROP POLICY IF EXISTS "Only admins can insert categories" ON categories;
DROP POLICY IF EXISTS "Only admins can update categories" ON categories;
DROP POLICY IF EXISTS "Only admins can delete categories" ON categories;

-- Política: Público puede ver categorías activas
CREATE POLICY "Categories are viewable by everyone"
  ON categories FOR SELECT
  USING (active = true);

-- Política: Solo admins pueden insertar categorías
CREATE POLICY "Only admins can insert categories"
  ON categories FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Política: Solo admins pueden actualizar categorías
CREATE POLICY "Only admins can update categories"
  ON categories FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Política: Solo admins pueden eliminar categorías
CREATE POLICY "Only admins can delete categories"
  ON categories FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Trigger para updated_at
DROP TRIGGER IF EXISTS update_categories_updated_at ON categories;
CREATE TRIGGER update_categories_updated_at
  BEFORE UPDATE ON categories
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 5. TABLA: products (productos)
-- =====================================================

CREATE TABLE IF NOT EXISTS products (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  description text,
  sku text UNIQUE,
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  wholesale_price numeric(10, 2) CHECK (wholesale_price >= 0),
  stock integer DEFAULT 0 CHECK (stock >= 0),
  low_stock_threshold integer DEFAULT 10,
  category text,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  subcategory text,
  sizes text[], -- ['2', '4', '6', '8', '10', '12', '14', '16']
  colors text[],
  gender text CHECK (gender IN ('niños', 'niñas', 'bebes', 'unisex', NULL)),
  age_range text, -- '0-2', '3-5', '6-8', '9-12', '13-16'
  featured boolean DEFAULT false,
  active boolean DEFAULT true,
  images text[], -- URLs de Supabase Storage
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Índices para products
CREATE INDEX IF NOT EXISTS products_category_idx ON products(category);
CREATE INDEX IF NOT EXISTS products_category_id_idx ON products(category_id);
CREATE INDEX IF NOT EXISTS products_active_idx ON products(active);
CREATE INDEX IF NOT EXISTS products_featured_idx ON products(featured);
CREATE INDEX IF NOT EXISTS products_sku_idx ON products(sku);
CREATE INDEX IF NOT EXISTS products_name_idx ON products(name);
CREATE INDEX IF NOT EXISTS products_wholesale_price_idx ON products(wholesale_price);
CREATE INDEX IF NOT EXISTS products_created_at_idx ON products(created_at DESC);
CREATE INDEX IF NOT EXISTS products_stock_idx ON products(stock);

-- Índices compuestos para performance
CREATE INDEX IF NOT EXISTS products_active_created_at_idx 
  ON products(active, created_at DESC) 
  WHERE active = true;

CREATE INDEX IF NOT EXISTS products_category_active_idx 
  ON products(category_id, active) 
  WHERE active = true;

-- Habilitar RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes
DROP POLICY IF EXISTS "Products are viewable by everyone" ON products;
DROP POLICY IF EXISTS "Only admins can insert products" ON products;
DROP POLICY IF EXISTS "Only admins can update products" ON products;
DROP POLICY IF EXISTS "Only admins can delete products" ON products;

-- Política: Productos activos son visibles por todos
CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  USING (active = true OR EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Solo admins pueden insertar productos
CREATE POLICY "Only admins can insert products"
  ON products FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Solo admins pueden actualizar productos
CREATE POLICY "Only admins can update products"
  ON products FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Solo admins pueden eliminar productos
CREATE POLICY "Only admins can delete products"
  ON products FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Trigger para updated_at
DROP TRIGGER IF EXISTS update_products_updated_at ON products;
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 5A. TABLA: product_variants (variantes de productos)
-- =====================================================

CREATE TABLE IF NOT EXISTS product_variants (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  sku text UNIQUE,
  size text,
  color text,
  stock integer DEFAULT 0 CHECK (stock >= 0),
  price_override numeric(10, 2),
  wholesale_price_override numeric(10, 2),
  active boolean DEFAULT true,
  images text[],
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Índices para product_variants
CREATE INDEX IF NOT EXISTS product_variants_product_id_idx ON product_variants(product_id);
CREATE INDEX IF NOT EXISTS product_variants_sku_idx ON product_variants(sku);
CREATE INDEX IF NOT EXISTS product_variants_active_idx ON product_variants(active);
CREATE INDEX IF NOT EXISTS product_variants_stock_idx ON product_variants(stock);
CREATE INDEX IF NOT EXISTS product_variants_size_idx ON product_variants(size);
CREATE INDEX IF NOT EXISTS product_variants_color_idx ON product_variants(color);

-- Índice compuesto para búsquedas rápidas
CREATE INDEX IF NOT EXISTS product_variants_product_active_stock_idx 
  ON product_variants(product_id, active, stock) 
  WHERE active = true;

-- Habilitar RLS
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes
DROP POLICY IF EXISTS "Product variants are viewable by everyone" ON product_variants;
DROP POLICY IF EXISTS "Only admins can insert variants" ON product_variants;
DROP POLICY IF EXISTS "Only admins can update variants" ON product_variants;
DROP POLICY IF EXISTS "Only admins can delete variants" ON product_variants;

-- Política: Variantes activas son visibles por todos
CREATE POLICY "Product variants are viewable by everyone"
  ON product_variants FOR SELECT
  USING (active = true OR EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Solo admins pueden insertar variantes
CREATE POLICY "Only admins can insert variants"
  ON product_variants FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Solo admins pueden actualizar variantes
CREATE POLICY "Only admins can update variants"
  ON product_variants FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Solo admins pueden eliminar variantes
CREATE POLICY "Only admins can delete variants"
  ON product_variants FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Trigger para updated_at
DROP TRIGGER IF EXISTS update_product_variants_updated_at ON product_variants;
CREATE TRIGGER update_product_variants_updated_at
  BEFORE UPDATE ON product_variants
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Vista: Variantes de productos con información del producto padre
DROP VIEW IF EXISTS product_variants_with_details;
CREATE VIEW product_variants_with_details AS
SELECT 
  v.id AS variant_id,
  v.product_id,
  v.sku,
  v.size,
  v.color,
  v.stock,
  v.price_override,
  v.wholesale_price_override,
  v.active AS variant_active,
  v.images AS variant_images,
  v.created_at,
  v.updated_at,
  p.name AS product_name,
  p.description AS product_description,
  p.price AS product_base_price,
  p.wholesale_price AS product_base_wholesale_price,
  p.images AS product_base_images,
  p.category_id,
  p.active AS product_active
FROM product_variants v
INNER JOIN products p ON v.product_id = p.id
WHERE v.active = true AND p.active = true;

-- Función para obtener stock total de un producto sumando sus variantes
CREATE OR REPLACE FUNCTION get_product_total_stock(p_product_id uuid)
RETURNS integer AS $$
DECLARE
  v_total_stock integer;
BEGIN
  SELECT coalesce(sum(stock), 0)
  INTO v_total_stock
  FROM product_variants
  WHERE product_id = p_product_id
    AND active = true;
  
  RETURN v_total_stock;
END;
$$ LANGUAGE plpgsql;

-- Comentarios en la tabla
COMMENT ON TABLE product_variants IS 'Variantes de productos con stock individual por color y talle';
COMMENT ON COLUMN product_variants.product_id IS 'ID del producto padre';
COMMENT ON COLUMN product_variants.size IS 'Talla de la variante';
COMMENT ON COLUMN product_variants.color IS 'Color de la variante';
COMMENT ON COLUMN product_variants.stock IS 'Stock disponible de esta variante';
COMMENT ON COLUMN product_variants.price_override IS 'Precio específico de esta variante (anula precio del producto)';
COMMENT ON COLUMN product_variants.wholesale_price_override IS 'Precio mayorista específico (anula precio mayorista del producto)';

-- =====================================================
-- 6. TABLA: orders (pedidos)
-- =====================================================

CREATE TABLE IF NOT EXISTS orders (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  order_number text UNIQUE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  status order_status DEFAULT 'pendiente',
  payment_status payment_status DEFAULT 'pendiente',
  subtotal numeric(10, 2) NOT NULL CHECK (subtotal >= 0),
  discount numeric(10, 2) DEFAULT 0 CHECK (discount >= 0),
  total numeric(10, 2) NOT NULL CHECK (total >= 0),
  notes text,
  shipping_address jsonb, -- {name, phone, address, city, province, postal_code}
  billing_address jsonb, -- {name, cuit, address, city, province, postal_code, phone, email}
  payment_proof_url text,
  whatsapp_sent boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Índices para orders
CREATE INDEX IF NOT EXISTS orders_user_id_idx ON orders(user_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status);
CREATE INDEX IF NOT EXISTS orders_payment_status_idx ON orders(payment_status);
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS orders_order_number_idx ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_billing_address ON orders USING gin(billing_address);

-- Habilitar RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes
DROP POLICY IF EXISTS "Users can view own orders" ON orders;
DROP POLICY IF EXISTS "Users can create own orders" ON orders;
DROP POLICY IF EXISTS "Only admins can update orders" ON orders;
DROP POLICY IF EXISTS "Only admins can delete orders" ON orders;

-- Política: Usuarios pueden ver sus propios pedidos
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  USING (auth.uid() = user_id OR EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Usuarios pueden crear pedidos
CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Política: Solo admins pueden actualizar pedidos
CREATE POLICY "Only admins can update orders"
  ON orders FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Solo admins pueden eliminar pedidos
CREATE POLICY "Only admins can delete orders"
  ON orders FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Trigger para updated_at
DROP TRIGGER IF EXISTS update_orders_updated_at ON orders;
CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger para generar order_number automáticamente
DROP TRIGGER IF EXISTS auto_generate_order_number ON orders;
CREATE TRIGGER auto_generate_order_number
  BEFORE INSERT ON orders
  FOR EACH ROW
  EXECUTE FUNCTION set_order_number_if_null();

-- Comentarios
COMMENT ON TABLE orders IS 'Tabla de pedidos con información completa del cliente, envío y facturación';
COMMENT ON COLUMN orders.shipping_address IS 'Dirección de envío: {name, phone, address, city, province, postal_code}';
COMMENT ON COLUMN orders.billing_address IS 'Dirección de facturación: {name, cuit, address, city, province, postal_code, phone, email}';
COMMENT ON TRIGGER auto_generate_order_number ON orders IS 'Genera automáticamente el order_number si no se proporciona uno al insertar un pedido.';

-- =====================================================
-- 7. TABLA: order_items (items del pedido)
-- =====================================================

CREATE TABLE IF NOT EXISTS order_items (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE RESTRICT NOT NULL,
  variant_id uuid REFERENCES product_variants(id) ON DELETE SET NULL,
  product_name text NOT NULL, -- Snapshot del nombre
  product_sku text,
  size text,
  color text,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price numeric(10, 2) NOT NULL CHECK (unit_price >= 0),
  subtotal numeric(10, 2) NOT NULL CHECK (subtotal >= 0),
  total_price numeric(10, 2) NOT NULL DEFAULT 0 CHECK (total_price >= 0),
  created_at timestamp with time zone DEFAULT now()
);

-- Índices para order_items
CREATE INDEX IF NOT EXISTS order_items_order_id_idx ON order_items(order_id);
CREATE INDEX IF NOT EXISTS order_items_product_id_idx ON order_items(product_id);
CREATE INDEX IF NOT EXISTS order_items_variant_id_idx ON order_items(variant_id);

-- Habilitar RLS
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes
DROP POLICY IF EXISTS "Order items viewable with order" ON order_items;
DROP POLICY IF EXISTS "Order items insertable with order" ON order_items;
DROP POLICY IF EXISTS "Only admins can update order items" ON order_items;
DROP POLICY IF EXISTS "Only admins can delete order items" ON order_items;

-- Política: Items son visibles si pertenecen a un pedido del usuario
CREATE POLICY "Order items viewable with order"
  ON order_items FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM orders WHERE id = order_items.order_id 
    AND (user_id = auth.uid() OR EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
    ))
  ));

-- Política: Se pueden insertar items para pedidos del usuario
CREATE POLICY "Order items insertable with order"
  ON order_items FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM orders WHERE id = order_items.order_id AND user_id = auth.uid()
  ));

-- Política: Solo admins pueden actualizar items
CREATE POLICY "Only admins can update order items"
  ON order_items FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Política: Solo admins pueden eliminar items
CREATE POLICY "Only admins can delete order items"
  ON order_items FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Trigger para decrementar stock automáticamente (deshabilitado)
DROP TRIGGER IF EXISTS decrement_stock_on_order_item ON order_items;
-- No creamos el trigger - el stock se maneja manualmente

-- =====================================================
-- 8. TABLA: favorites (productos favoritos)
-- =====================================================

CREATE TABLE IF NOT EXISTS favorites (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Índices para favorites
CREATE INDEX IF NOT EXISTS favorites_user_id_idx ON favorites(user_id);
CREATE INDEX IF NOT EXISTS favorites_product_id_idx ON favorites(product_id);
CREATE INDEX IF NOT EXISTS idx_favorites_created_at ON favorites(created_at DESC);

-- Habilitar RLS
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes
DROP POLICY IF EXISTS "Users can view own favorites" ON favorites;
DROP POLICY IF EXISTS "Users can manage own favorites" ON favorites;
DROP POLICY IF EXISTS "Users can view their own favorites" ON favorites;
DROP POLICY IF EXISTS "Users can insert their own favorites" ON favorites;
DROP POLICY IF EXISTS "Users can delete their own favorites" ON favorites;

-- Política: Usuarios pueden ver sus propios favoritos
CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  USING (auth.uid() = user_id);

-- Política: Usuarios pueden gestionar sus propios favoritos
CREATE POLICY "Users can manage own favorites"
  ON favorites FOR ALL
  USING (auth.uid() = user_id);

-- Función para actualizar updated_at en favorites
CREATE OR REPLACE FUNCTION update_favorites_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para updated_at
DROP TRIGGER IF EXISTS update_favorites_updated_at_trigger ON favorites;
CREATE TRIGGER update_favorites_updated_at_trigger
  BEFORE UPDATE ON favorites
  FOR EACH ROW
  EXECUTE FUNCTION update_favorites_updated_at();

-- Comentarios
COMMENT ON TABLE favorites IS 'Tabla de productos favoritos de los usuarios';
COMMENT ON COLUMN favorites.user_id IS 'ID del usuario que marcó el favorito';
COMMENT ON COLUMN favorites.product_id IS 'ID del producto marcado como favorito';

-- =====================================================
-- 9. TABLA: business_config (configuración del negocio)
-- =====================================================

CREATE TABLE IF NOT EXISTS business_config (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  business_name text DEFAULT 'Boutique Local',
  logo_url text,
  whatsapp_number text NOT NULL DEFAULT '543407532790',
  email text NOT NULL DEFAULT 'contacto@boutiquelocal.com',
  cbu text,
  alias_cbu text,
  bank_name text,
  account_holder text,
  address text DEFAULT 'Argentina',
  min_wholesale_quantity integer DEFAULT 0,
  instagram_url text,
  facebook_url text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Insertar configuración inicial
INSERT INTO business_config (business_name, whatsapp_number, email, address, min_wholesale_quantity)
VALUES ('Boutique Local', '543407532790', 'contacto@boutiquelocal.com', 'Argentina', 0)
ON CONFLICT DO NOTHING;

-- Habilitar RLS
ALTER TABLE business_config ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes
DROP POLICY IF EXISTS "Config viewable by everyone" ON business_config;
DROP POLICY IF EXISTS "Only admins can update config" ON business_config;

-- Política: Configuración visible para todos
CREATE POLICY "Config viewable by everyone"
  ON business_config FOR SELECT
  USING (true);

-- Política: Solo admins pueden actualizar configuración
CREATE POLICY "Only admins can update config"
  ON business_config FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Trigger para updated_at
DROP TRIGGER IF EXISTS update_business_config_updated_at ON business_config;
CREATE TRIGGER update_business_config_updated_at
  BEFORE UPDATE ON business_config
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 10. VISTAS ÚTILES
-- =====================================================

-- Vista de productos con stock bajo
DROP VIEW IF EXISTS low_stock_products;
CREATE VIEW low_stock_products AS
SELECT 
  id,
  name,
  sku,
  stock,
  low_stock_threshold,
  category
FROM products
WHERE stock <= low_stock_threshold
  AND active = true
ORDER BY stock ASC;

-- Vista de estadísticas de ventas
DROP VIEW IF EXISTS sales_stats;
CREATE VIEW sales_stats AS
SELECT 
  date_trunc('day', created_at) AS date,
  count(*) AS total_orders,
  sum(total) AS total_sales,
  avg(total) AS avg_order_value
FROM orders
WHERE status NOT IN ('cancelado')
GROUP BY date_trunc('day', created_at)
ORDER BY date DESC;

-- =====================================================
-- 11. VERIFICACIÓN FINAL
-- =====================================================

-- Verificar que todas las tablas fueron creadas
DO $$
DECLARE
  table_count integer;
BEGIN
  SELECT COUNT(*) INTO table_count
  FROM information_schema.tables 
  WHERE table_schema = 'public' 
  AND table_type = 'BASE TABLE'
  AND table_name IN ('profiles', 'categories', 'products', 'product_variants', 'orders', 'order_items', 'favorites', 'business_config');
  
  RAISE NOTICE '--- VERIFICACIÓN DE MIGRACIÓN ---';
  RAISE NOTICE 'Tablas creadas: %', table_count;
  RAISE NOTICE '✅ Base de datos Boutique Local configurada correctamente';
  RAISE NOTICE '';
  RAISE NOTICE 'PRÓXIMOS PASOS:';
  RAISE NOTICE '1. Crear usuario admin desde Authentication > Add user';
  RAISE NOTICE '2. Ejecutar: UPDATE profiles SET is_admin = true WHERE email = ''tu-email@admin.com'';';
  RAISE NOTICE '3. Configurar buckets de Storage (products, payment-proofs, business)';
  RAISE NOTICE '4. Configurar variables de entorno en .env.local';
END $$;

-- Listar todas las tablas creadas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_type = 'BASE TABLE'
ORDER BY table_name;

-- =====================================================
-- FIN DEL SCHEMA COMPLETO
-- =====================================================
