#!/usr/bin/env node
/**
 * Script para subir directamente los archivos CSV a Supabase
 * 
 * Requiere: npm install @supabase/supabase-js csv-parse
 * 
 * Uso:
 *   node scripts/upload_csv_to_supabase.js
 * 
 * O con variables de entorno:
 *   SUPABASE_URL=https://... SUPABASE_KEY=... node scripts/upload_csv_to_supabase.js
 */

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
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
 * Convierte string separado por espacios en array
 */
function parseArray(str) {
  if (!str || str.trim() === '' || str === '<category_id>' || str === '<product_id>') {
    return null;
  }
  const parts = str.split(/\s+/).filter(p => p.trim());
  return parts.length > 0 ? parts.map(p => p.trim()) : null;
}

/**
 * Convierte boolean
 */
function parseBoolean(value) {
  if (value === null || value === undefined || value === '') {
    return true;
  }
  const str = String(value).toLowerCase().trim();
  return str === 'true' || str === '1' || str === 'yes' || str === 'si';
}

/**
 * Convierte número
 */
function parseNumber(value) {
  if (value === null || value === undefined || value === '' || value === '<category_id>' || value === '<product_id>') {
    return null;
  }
  const num = parseFloat(String(value).replace(/[^\d.-]/g, ''));
  return isNaN(num) ? null : num;
}

/**
 * Convierte entero
 */
function parseInteger(value) {
  if (value === null || value === undefined || value === '' || value === '<category_id>' || value === '<product_id>') {
    return null;
  }
  const num = parseInt(String(value).replace(/[^\d-]/g, ''), 10);
  return isNaN(num) ? null : num;
}

/**
 * Migra categorías
 */
async function migrateCategories(supabase, categories) {
  console.log('📋 Migrando categorías...');
  const categoryMap = {};
  
  for (const cat of categories) {
    try {
      const data = {
        name: cat.name || '',
        description: cat.description || null,
        parent_id: cat.parent_id && cat.parent_id.trim() ? cat.parent_id : null,
        group_type: cat.group_type && cat.group_type.trim() ? cat.group_type : null,
        age_range: cat.age_range && cat.age_range.trim() ? cat.age_range : null,
        display_order: parseInteger(cat.display_order) || 0,
        active: parseBoolean(cat.active),
      };
      
      const { data: result, error } = await supabase
        .from('categories')
        .insert(data)
        .select()
        .single();
      
      if (error) {
        // Si es error de duplicado, intentar obtener el existente
        if (error.code === '23505') {
          const { data: existing } = await supabase
            .from('categories')
            .select('id')
            .eq('name', data.name)
            .single();
          
          if (existing) {
            categoryMap[cat.name] = existing.id;
            console.log(`  ✅ Categoría ya existe: ${cat.name}`);
          }
        } else {
          console.error(`  ❌ Error al migrar categoría ${cat.name}:`, error.message);
        }
      } else if (result) {
        categoryMap[cat.name] = result.id;
        console.log(`  ✅ Categoría creada: ${cat.name} (ID: ${result.id})`);
      }
    } catch (error) {
      console.error(`  ❌ Error al migrar categoría ${cat.name}:`, error.message);
    }
  }
  
  return categoryMap;
}

/**
 * Migra productos
 */
async function migrateProducts(supabase, products, categoryMap) {
  console.log('\n📦 Migrando productos...');
  const productMap = {};
  
  for (const prod of products) {
    try {
      // Resolver category_id
      let categoryId = null;
      if (prod.category_id && prod.category_id.trim() && prod.category_id !== '<category_id>') {
        const categoryName = prod.category_id.trim();
        if (categoryMap[categoryName]) {
          categoryId = categoryMap[categoryName];
        } else {
          // Buscar por nombre parcial
          const found = Object.keys(categoryMap).find(key => 
            key.toLowerCase().includes(categoryName.toLowerCase()) ||
            categoryName.toLowerCase().includes(key.toLowerCase())
          );
          if (found) {
            categoryId = categoryMap[found];
          } else {
            console.warn(`  ⚠️  Categoría no encontrada para producto ${prod.name}: ${categoryName}`);
          }
        }
      }
      
      const data = {
        name: prod.name || '',
        description: prod.description || null,
        sku: prod.sku && prod.sku.trim() ? prod.sku : null,
        price: parseNumber(prod.price) || 0,
        wholesale_price: prod.wholesale_price && prod.wholesale_price.trim() ? parseNumber(prod.wholesale_price) : null,
        stock: parseInteger(prod.stock) || 0,
        low_stock_threshold: parseInteger(prod.low_stock_threshold) || 10,
        category_id: categoryId,
        sizes: parseArray(prod.sizes),
        colors: parseArray(prod.colors),
        images: parseArray(prod.images),
        active: parseBoolean(prod.active),
      };
      
      const { data: result, error } = await supabase
        .from('products')
        .upsert(data, { onConflict: 'sku' })
        .select()
        .single();
      
      if (error) {
        console.error(`  ❌ Error al migrar producto ${prod.name}:`, error.message);
      } else if (result) {
        if (prod.sku) {
          productMap[prod.sku] = result.id;
        }
        console.log(`  ✅ Producto creado/actualizado: ${prod.name} (SKU: ${prod.sku})`);
      }
    } catch (error) {
      console.error(`  ❌ Error al migrar producto ${prod.name}:`, error.message);
    }
  }
  
  return productMap;
}

/**
 * Migra variantes
 */
async function migrateVariants(supabase, variants, productMap) {
  console.log('\n🔀 Migrando variantes...');
  
  // Primero obtener todos los productos con sus SKUs
  const { data: allProducts } = await supabase
    .from('products')
    .select('id, sku');
  
  const skuToIdMap = {};
  if (allProducts) {
    allProducts.forEach(p => {
      if (p.sku) {
        skuToIdMap[p.sku] = p.id;
      }
    });
  }
  
  for (const variant of variants) {
    try {
      // Resolver product_id desde SKU
      let productId = null;
      
      if (variant.product_id && variant.product_id.trim() && variant.product_id !== '<product_id>') {
        const productSku = variant.product_id.trim();
        if (skuToIdMap[productSku]) {
          productId = skuToIdMap[productSku];
        } else {
          // Intentar extraer SKU base del SKU de la variante
          // Ejemplo: REMRIVER-ROJ-4 -> buscar REMRIVER-001
          const variantSku = variant.sku || '';
          const baseSku = variantSku.split('-').slice(0, 2).join('-') + '-001';
          if (skuToIdMap[baseSku]) {
            productId = skuToIdMap[baseSku];
          } else {
            console.warn(`  ⚠️  Producto no encontrado para variante ${variant.sku}`);
            continue;
          }
        }
      } else if (variant.sku) {
        // Intentar extraer SKU base
        const variantSku = variant.sku.trim();
        const baseSku = variantSku.split('-').slice(0, 2).join('-') + '-001';
        if (skuToIdMap[baseSku]) {
          productId = skuToIdMap[baseSku];
        }
      }
      
      if (!productId) {
        console.warn(`  ⚠️  No se pudo resolver product_id para variante ${variant.sku}`);
        continue;
      }
      
      const data = {
        product_id: productId,
        sku: variant.sku && variant.sku.trim() ? variant.sku : null,
        size: variant.size && variant.size.trim() ? variant.size : null,
        color: variant.color && variant.color.trim() ? variant.color : null,
        stock: parseInteger(variant.stock) || 0,
        price_override: variant.price_override && variant.price_override.trim() ? parseNumber(variant.price_override) : null,
        wholesale_price_override: variant.wholesale_price_override && variant.wholesale_price_override.trim() ? parseNumber(variant.wholesale_price_override) : null,
        active: parseBoolean(variant.active),
        images: parseArray(variant.images),
      };
      
      const { data: result, error } = await supabase
        .from('product_variants')
        .upsert(data, { onConflict: 'sku' })
        .select()
        .single();
      
      if (error) {
        console.error(`  ❌ Error al migrar variante ${variant.sku}:`, error.message);
      } else if (result) {
        console.log(`  ✅ Variante creada/actualizada: ${variant.sku} (Talla: ${variant.size}, Color: ${variant.color})`);
      }
    } catch (error) {
      console.error(`  ❌ Error al migrar variante ${variant.sku}:`, error.message);
    }
  }
}

/**
 * Función principal
 */
async function main() {
  const args = process.argv.slice(2);
  
  // Parsear argumentos
  let categoriesPath = DEFAULT_PATHS.categories;
  let productsPath = DEFAULT_PATHS.products;
  let variantsPath = DEFAULT_PATHS.variants;
  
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
    }
  }
  
  // Validar credenciales de Supabase
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Error: Debes configurar SUPABASE_URL y SUPABASE_ANON_KEY');
    console.error('   Opción 1: Variables de entorno');
    console.error('   Opción 2: Archivo .env');
    console.error('   Opción 3: Usar script generate_sql_from_csv.js para generar SQL');
    process.exit(1);
  }
  
  const supabase = createClient(supabaseUrl, supabaseKey);
  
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
    
    // Migrar en orden
    const categoryMap = await migrateCategories(supabase, categories);
    const productMap = await migrateProducts(supabase, products, categoryMap);
    await migrateVariants(supabase, variants, productMap);
    
    console.log('\n✅ Migración completada exitosamente!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Ejecutar si es llamado directamente
if (require.main === module) {
  main();
}

module.exports = { migrateCategories, migrateProducts, migrateVariants };

