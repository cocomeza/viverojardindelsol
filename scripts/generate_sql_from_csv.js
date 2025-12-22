#!/usr/bin/env node
/**
 * Script para generar SQL INSERT desde los archivos CSV
 * 
 * Uso:
 *   node scripts/generate_sql_from_csv.js
 * 
 * O con rutas personalizadas:
 *   node scripts/generate_sql_from_csv.js --categories CATEGORIES.csv --products PRODUCTS.csv --variants PRODUCT_VARIANTS.csv
 */

const fs = require('fs');
const path = require('path');

/**
 * Parsea CSV simple (maneja comas básicas, no comillas complejas)
 */
function parseCSV(content) {
  const lines = content.split('\n').filter(l => l.trim() && !l.startsWith('#'));
  if (lines.length === 0) return [];
  
  // Parsear headers
  const headers = lines[0].split(',').map(h => h.trim());
  
  // Parsear filas
  const results = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Parsear valores (maneja comas dentro de comillas)
    const values = [];
    let current = '';
    let inQuotes = false;
    
    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim()); // Último valor
    
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = values[idx] || '';
    });
    results.push(obj);
  }
  
  return results;
}

// Configuración
const DEFAULT_PATHS = {
  categories: path.join(__dirname, '../docs/estructura-base-datos-excel/CATEGORIES.csv'),
  products: path.join(__dirname, '../docs/estructura-base-datos-excel/PRODUCTS.csv'),
  variants: path.join(__dirname, '../docs/estructura-base-datos-excel/PRODUCT_VARIANTS.csv'),
};

/**
 * Escapa strings para SQL
 */
function escapeSql(str) {
  if (str === null || str === undefined || str === '') {
    return 'NULL';
  }
  return `'${String(str).replace(/'/g, "''")}'`;
}

/**
 * Convierte string separado por espacios en array SQL
 */
function parseArray(str) {
  if (!str || str.trim() === '' || str === '<category_id>' || str === '<product_id>') {
    return 'NULL';
  }
  const parts = str.split(/\s+/).filter(p => p.trim());
  if (parts.length === 0) {
    return 'NULL';
  }
  return `ARRAY[${parts.map(p => escapeSql(p.trim())).join(', ')}]`;
}

/**
 * Convierte boolean a SQL
 */
function parseBoolean(value) {
  if (value === null || value === undefined || value === '') {
    return 'true';
  }
  const str = String(value).toLowerCase().trim();
  return str === 'true' || str === '1' || str === 'yes' || str === 'si' ? 'true' : 'false';
}

/**
 * Convierte número a SQL
 */
function parseNumber(value) {
  if (value === null || value === undefined || value === '' || value === '<category_id>' || value === '<product_id>') {
    return 'NULL';
  }
  const num = parseFloat(String(value).replace(/[^\d.-]/g, ''));
  return isNaN(num) ? 'NULL' : num.toString();
}

/**
 * Convierte entero a SQL
 */
function parseInteger(value) {
  if (value === null || value === undefined || value === '' || value === '<category_id>' || value === '<product_id>') {
    return 'NULL';
  }
  const num = parseInt(String(value).replace(/[^\d-]/g, ''), 10);
  return isNaN(num) ? 'NULL' : num.toString();
}

/**
 * Lee y parsea un archivo CSV
 */
function readCSV(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Archivo no encontrado: ${filePath}`);
  }
  
  const content = fs.readFileSync(filePath, 'utf-8');
  return parseCSV(content);
}

/**
 * Genera SQL INSERT para categorías
 */
function generateCategoriesSQL(categories) {
  const inserts = [];
  
  inserts.push('-- =====================================================');
  inserts.push('-- INSERTAR CATEGORÍAS');
  inserts.push('-- =====================================================\n');
  
  categories.forEach((cat, index) => {
    const name = escapeSql(cat.name || '');
    const description = cat.description ? escapeSql(cat.description) : 'NULL';
    const parentId = cat.parent_id && cat.parent_id.trim() ? escapeSql(cat.parent_id) : 'NULL';
    const groupType = cat.group_type && cat.group_type.trim() ? escapeSql(cat.group_type) : 'NULL';
    const ageRange = cat.age_range && cat.age_range.trim() ? escapeSql(cat.age_range) : 'NULL';
    const displayOrder = parseInteger(cat.display_order) || '0';
    const active = parseBoolean(cat.active);
    
    inserts.push(`INSERT INTO categories (name, description, parent_id, group_type, age_range, display_order, active)`);
    inserts.push(`VALUES (${name}, ${description}, ${parentId}, ${groupType}, ${ageRange}, ${displayOrder}, ${active})`);
    inserts.push(`ON CONFLICT DO NOTHING;`);
    
    if (index < categories.length - 1) {
      inserts.push('');
    }
  });
  
  return inserts.join('\n');
}

/**
 * Genera SQL INSERT para productos
 * Resuelve los <category_id> usando el nombre de la categoría
 */
function generateProductsSQL(products, categoryMap) {
  const inserts = [];
  
  inserts.push('-- =====================================================');
  inserts.push('-- INSERTAR PRODUCTOS');
  inserts.push('-- =====================================================');
  inserts.push('-- NOTA: Los <category_id> se resuelven automáticamente por nombre de categoría\n');
  
  products.forEach((prod, index) => {
    const name = escapeSql(prod.name || '');
    const description = prod.description ? escapeSql(prod.description) : 'NULL';
    const sku = prod.sku && prod.sku.trim() ? escapeSql(prod.sku) : 'NULL';
    const price = parseNumber(prod.price) || '0';
    const wholesalePrice = prod.wholesale_price && prod.wholesale_price.trim() ? parseNumber(prod.wholesale_price) : 'NULL';
    const stock = parseInteger(prod.stock) || '0';
    const lowStockThreshold = parseInteger(prod.low_stock_threshold) || '10';
    
    // Resolver category_id
    let categoryId = 'NULL';
    if (prod.category_id && prod.category_id.trim() && prod.category_id !== '<category_id>') {
      const categoryName = prod.category_id.trim();
      if (categoryMap[categoryName]) {
        categoryId = escapeSql(categoryMap[categoryName]);
      } else {
        // Intentar buscar por nombre parcial
        const found = Object.keys(categoryMap).find(key => 
          key.toLowerCase().includes(categoryName.toLowerCase()) ||
          categoryName.toLowerCase().includes(key.toLowerCase())
        );
        if (found) {
          categoryId = escapeSql(categoryMap[found]);
        } else {
          console.warn(`⚠️  Categoría no encontrada para producto ${prod.name}: ${categoryName}`);
        }
      }
    }
    
    const sizes = parseArray(prod.sizes);
    const colors = parseArray(prod.colors);
    const images = parseArray(prod.images);
    const active = parseBoolean(prod.active);
    
    inserts.push(`INSERT INTO products (name, description, sku, price, wholesale_price, stock, low_stock_threshold, category_id, sizes, colors, images, active)`);
    inserts.push(`VALUES (${name}, ${description}, ${sku}, ${price}, ${wholesalePrice}, ${stock}, ${lowStockThreshold}, ${categoryId}, ${sizes}, ${colors}, ${images}, ${active})`);
    inserts.push(`ON CONFLICT (sku) DO UPDATE SET`);
    inserts.push(`  name = EXCLUDED.name,`);
    inserts.push(`  description = EXCLUDED.description,`);
    inserts.push(`  price = EXCLUDED.price,`);
    inserts.push(`  wholesale_price = EXCLUDED.wholesale_price,`);
    inserts.push(`  stock = EXCLUDED.stock,`);
    inserts.push(`  category_id = EXCLUDED.category_id,`);
    inserts.push(`  sizes = EXCLUDED.sizes,`);
    inserts.push(`  colors = EXCLUDED.colors,`);
    inserts.push(`  images = EXCLUDED.images,`);
    inserts.push(`  active = EXCLUDED.active;`);
    
    if (index < products.length - 1) {
      inserts.push('');
    }
  });
  
  return inserts.join('\n');
}

/**
 * Genera SQL INSERT para variantes
 * Resuelve los <product_id> usando el SKU del producto
 */
function generateVariantsSQL(variants, productMap) {
  const inserts = [];
  
  inserts.push('-- =====================================================');
  inserts.push('-- INSERTAR VARIANTES DE PRODUCTOS');
  inserts.push('-- =====================================================');
  inserts.push('-- NOTA: Los <product_id> se resuelven automáticamente por SKU del producto\n');
  
  // Primero necesitamos obtener los IDs de productos desde la base de datos
  // Por ahora usamos una subconsulta por SKU
  inserts.push('-- Función auxiliar para obtener product_id por SKU');
  inserts.push('DO $$');
  inserts.push('DECLARE');
  inserts.push('  product_record RECORD;');
  inserts.push('BEGIN');
  inserts.push('  -- Crear tabla temporal para mapear SKUs a IDs');
  inserts.push('  CREATE TEMP TABLE IF NOT EXISTS product_sku_map (sku TEXT, product_id UUID);');
  inserts.push('  DELETE FROM product_sku_map;');
  inserts.push('  ');
  inserts.push('  -- Llenar tabla temporal');
  inserts.push('  FOR product_record IN SELECT id, sku FROM products WHERE sku IS NOT NULL LOOP');
  inserts.push('    INSERT INTO product_sku_map VALUES (product_record.sku, product_record.id);');
  inserts.push('  END LOOP;');
  inserts.push('END $$;\n');
  
  variants.forEach((variant, index) => {
    // Extraer SKU del producto desde el SKU de la variante o desde product_id
    let productSku = null;
    
    if (variant.product_id && variant.product_id.trim() && variant.product_id !== '<product_id>') {
      // Si product_id tiene un SKU, usarlo
      productSku = variant.product_id.trim();
    } else if (variant.sku && variant.sku.trim()) {
      // Intentar extraer el SKU base del SKU de la variante
      // Ejemplo: REMRIVER-ROJ-4 -> REMRIVER-001
      const variantSku = variant.sku.trim();
      // Buscar el producto que tenga un SKU que coincida con el inicio del SKU de la variante
      // Esto es una heurística, puede necesitar ajustes
      productSku = variantSku.split('-').slice(0, 2).join('-') + '-001';
    }
    
    const sku = variant.sku && variant.sku.trim() ? escapeSql(variant.sku) : 'NULL';
    const size = variant.size && variant.size.trim() ? escapeSql(variant.size) : 'NULL';
    const color = variant.color && variant.color.trim() ? escapeSql(variant.color) : 'NULL';
    const stock = parseInteger(variant.stock) || '0';
    const priceOverride = variant.price_override && variant.price_override.trim() ? parseNumber(variant.price_override) : 'NULL';
    const wholesalePriceOverride = variant.wholesale_price_override && variant.wholesale_price_override.trim() ? parseNumber(variant.wholesale_price_override) : 'NULL';
    const active = parseBoolean(variant.active);
    const images = parseArray(variant.images);
    
    if (productSku) {
      inserts.push(`INSERT INTO product_variants (product_id, sku, size, color, stock, price_override, wholesale_price_override, active, images)`);
      inserts.push(`SELECT product_id, ${sku}, ${size}, ${color}, ${stock}, ${priceOverride}, ${wholesalePriceOverride}, ${active}, ${images}`);
      inserts.push(`FROM product_sku_map`);
      inserts.push(`WHERE sku = ${escapeSql(productSku)}`);
      inserts.push(`ON CONFLICT (sku) DO UPDATE SET`);
      inserts.push(`  size = EXCLUDED.size,`);
      inserts.push(`  color = EXCLUDED.color,`);
      inserts.push(`  stock = EXCLUDED.stock,`);
      inserts.push(`  price_override = EXCLUDED.price_override,`);
      inserts.push(`  wholesale_price_override = EXCLUDED.wholesale_price_override,`);
      inserts.push(`  active = EXCLUDED.active,`);
      inserts.push(`  images = EXCLUDED.images;`);
    } else {
      // Si no se puede resolver, usar una subconsulta directa
      inserts.push(`-- ⚠️  Variante sin product_id claro: ${variant.sku || 'sin SKU'}`);
      inserts.push(`-- INSERT INTO product_variants (product_id, sku, size, color, stock, price_override, wholesale_price_override, active, images)`);
      inserts.push(`-- VALUES (NULL, ${sku}, ${size}, ${color}, ${stock}, ${priceOverride}, ${wholesalePriceOverride}, ${active}, ${images});`);
    }
    
    if (index < variants.length - 1) {
      inserts.push('');
    }
  });
  
  inserts.push('\n-- Limpiar tabla temporal');
  inserts.push('DROP TABLE IF EXISTS product_sku_map;');
  
  return inserts.join('\n');
}

/**
 * Función principal
 */
function main() {
  const args = process.argv.slice(2);
  
  // Parsear argumentos
  let categoriesPath = DEFAULT_PATHS.categories;
  let productsPath = DEFAULT_PATHS.products;
  let variantsPath = DEFAULT_PATHS.variants;
  let outputPath = path.join(__dirname, '../migration_output.sql');
  
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--categories' && args[i + 1]) {
      categoriesPath = args[i + 1];
      i++;
    } else if (args[i] === '--products' && args[i + 1]) {
      productsPath = args[i + 1];
      i++;
    } else if (args[i] === '--variants' && args[i + 1]) {
      variantsPath = args[i + 1];
      i++;
    } else if (args[i] === '--output' && args[i + 1]) {
      outputPath = args[i + 1];
      i++;
    }
  }
  
  console.log('📂 Leyendo archivos CSV...');
  console.log(`  - Categorías: ${categoriesPath}`);
  console.log(`  - Productos: ${productsPath}`);
  console.log(`  - Variantes: ${variantsPath}\n`);
  
  try {
    // Leer archivos CSV
    const categories = readCSV(categoriesPath);
    const products = readCSV(productsPath);
    const variants = readCSV(variantsPath);
    
    console.log(`✅ Archivos leídos:`);
    console.log(`  - ${categories.length} categorías`);
    console.log(`  - ${products.length} productos`);
    console.log(`  - ${variants.length} variantes\n`);
    
    // Crear mapa de categorías (nombre -> será UUID después de insertar)
    // Por ahora usamos el nombre como clave
    const categoryMap = {};
    categories.forEach(cat => {
      if (cat.name) {
        categoryMap[cat.name.trim()] = cat.name.trim(); // Temporal, se actualizará después
      }
    });
    
    // Crear mapa de productos (SKU -> será UUID después de insertar)
    const productMap = {};
    products.forEach(prod => {
      if (prod.sku) {
        productMap[prod.sku.trim()] = prod.sku.trim(); // Temporal
      }
    });
    
    // Generar SQL
    console.log('🔨 Generando SQL...\n');
    
    const sqlParts = [];
    
    sqlParts.push('-- =====================================================');
    sqlParts.push('-- MIGRACIÓN DE PRODUCTOS DESDE CSV');
    sqlParts.push('-- Generado automáticamente');
    sqlParts.push(`-- Fecha: ${new Date().toLocaleString('es-AR')}`);
    sqlParts.push('-- =====================================================\n');
    
    sqlParts.push(generateCategoriesSQL(categories));
    sqlParts.push('\n');
    
    // Actualizar categoryMap con los IDs reales después de insertar
    sqlParts.push('-- Crear tabla temporal para mapear nombres de categorías a IDs');
    sqlParts.push('DO $$');
    sqlParts.push('DECLARE');
    sqlParts.push('  cat_record RECORD;');
    sqlParts.push('BEGIN');
    sqlParts.push('  CREATE TEMP TABLE IF NOT EXISTS category_name_map (name TEXT, category_id UUID);');
    sqlParts.push('  DELETE FROM category_name_map;');
    sqlParts.push('  ');
    sqlParts.push('  FOR cat_record IN SELECT id, name FROM categories LOOP');
    sqlParts.push('    INSERT INTO category_name_map VALUES (cat_record.name, cat_record.id);');
    sqlParts.push('  END LOOP;');
    sqlParts.push('END $$;\n');
    
    sqlParts.push(generateProductsSQL(products, categoryMap));
    sqlParts.push('\n');
    
    sqlParts.push(generateVariantsSQL(variants, productMap));
    
    // Escribir archivo SQL
    const sql = sqlParts.join('\n');
    fs.writeFileSync(outputPath, sql, 'utf-8');
    
    console.log(`✅ SQL generado exitosamente!`);
    console.log(`📄 Archivo: ${outputPath}\n`);
    console.log('📋 Próximos pasos:');
    console.log('  1. Abrí Supabase Dashboard');
    console.log('  2. Andá a SQL Editor');
    console.log('  3. Copiá y pegá el contenido del archivo SQL generado');
    console.log('  4. Ejecutá el script\n');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Ejecutar si es llamado directamente
if (require.main === module) {
  main();
}

module.exports = { generateCategoriesSQL, generateProductsSQL, generateVariantsSQL };

