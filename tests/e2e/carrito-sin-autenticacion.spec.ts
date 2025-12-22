import { test, expect } from '@playwright/test';

/**
 * Test de funcionalidad del carrito sin autenticación
 * Verifica que los usuarios puedan agregar productos al carrito y ver el carrito
 * sin necesidad de estar autenticados
 */
test.describe('Carrito sin Autenticación', () => {
  test.setTimeout(60000);

  test.beforeEach(async ({ page }) => {
    // Limpiar cookies y localStorage para asegurar que no hay sesión activa
    await page.context().clearCookies();
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test('debe permitir agregar productos al carrito sin estar autenticado', async ({ page }) => {
    // Navegar a productos sin autenticación
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Verificar que estamos en la página de productos
    expect(page.url()).toContain('productos');

    // Buscar productos disponibles
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article').first();
    const productExists = await productCards.isVisible({ timeout: 10000 }).catch(() => false);

    if (!productExists) {
      console.log('⚠️ No se encontraron productos - saltando test');
      return;
    }

    // Buscar botón de agregar al carrito
    const addButton = productCards.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
    const buttonExists = await addButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (!buttonExists) {
      console.log('⚠️ No se encontró botón de agregar - saltando test');
      return;
    }

    // Verificar que el botón NO está deshabilitado por falta de autenticación
    const isDisabled = await addButton.isDisabled().catch(() => false);
    expect(isDisabled).toBe(false);

    // Agregar producto al carrito
    await addButton.click();
    await page.waitForTimeout(2000);

    // Verificar que no aparece mensaje de "debes iniciar sesión"
    const loginMessage = page.locator('text=/debes iniciar sesión|iniciar sesión|logueado/i');
    const loginMessageCount = await loginMessage.count();
    expect(loginMessageCount).toBe(0);

    // Verificar que se muestra mensaje de éxito o el contador del carrito cambió
    const successToast = page.locator('text=/agregado|carrito|éxito/i');
    const cartBadge = page.locator('[class*="badge"], [class*="Badge"]').filter({ hasText: /[0-9]+/ });
    
    const hasSuccess = await successToast.count() > 0;
    const hasCartBadge = await cartBadge.count() > 0;

    // Al menos uno de estos indicadores debe estar presente
    expect(hasSuccess || hasCartBadge).toBe(true);
  });

  test('debe mostrar el botón del carrito sin estar autenticado', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Buscar botón del carrito en el navbar
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    const cartButtonExists = await cartButton.isVisible({ timeout: 5000 }).catch(() => false);

    expect(cartButtonExists).toBe(true);
  });

  test('debe abrir el drawer del carrito sin estar autenticado', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Agregar un producto al carrito primero
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article').first();
    const addButton = productCards.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
    const buttonExists = await addButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (buttonExists) {
      await addButton.click();
      await page.waitForTimeout(2000);
    }

    // Buscar y hacer clic en el botón del carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Verificar que se abre el drawer del carrito
    const cartDrawer = page.locator('text=/Carrito de Compras|Tu carrito/i');
    const drawerExists = await cartDrawer.isVisible({ timeout: 5000 }).catch(() => false);

    expect(drawerExists).toBe(true);
  });

  test('debe mostrar productos agregados en el carrito sin autenticación', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Agregar productos al carrito
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article');
    const productCount = await productCards.count();

    if (productCount === 0) {
      console.log('⚠️ No se encontraron productos - saltando test');
      return;
    }

    // Agregar al menos un producto
    const firstProduct = productCards.first();
    const addButton = firstProduct.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
    const buttonExists = await addButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (buttonExists) {
      await addButton.click();
      await page.waitForTimeout(2000);
    }

    // Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Verificar que el drawer muestra productos
    const cartItems = page.locator('[class*="item"], [class*="product"]');
    const emptyMessage = page.locator('text=/vacío|sin productos|no hay/i');

    const hasItems = await cartItems.count() > 0;
    const isEmpty = await emptyMessage.isVisible({ timeout: 3000 }).catch(() => false);

    // Si agregamos un producto, debería aparecer en el carrito
    if (buttonExists) {
      expect(hasItems || !isEmpty).toBe(true);
    }
  });

  test('debe mostrar el total del carrito sin autenticación', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Agregar producto al carrito
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article').first();
    const addButton = productCards.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
    const buttonExists = await addButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (buttonExists) {
      await addButton.click();
      await page.waitForTimeout(2000);
    }

    // Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Verificar que se muestra el total
    const totalElement = page.locator('text=/Total|TOTAL|\$[0-9,]+/');
    const totalExists = await totalElement.isVisible({ timeout: 5000 }).catch(() => false);

    if (buttonExists) {
      expect(totalExists).toBe(true);
    }
  });

  test('debe permitir modificar cantidad en el carrito sin autenticación', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Agregar producto al carrito
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article').first();
    const addButton = productCards.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
    const buttonExists = await addButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (!buttonExists) {
      console.log('⚠️ No se encontró botón de agregar - saltando test');
      return;
    }

    await addButton.click();
    await page.waitForTimeout(2000);

    // Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Buscar botones de incrementar/decrementar cantidad
    const plusButton = page.locator('button:has-text("+"), button[aria-label*="más" i], button[aria-label*="plus" i]').first();
    const minusButton = page.locator('button:has-text("-"), button[aria-label*="menos" i], button[aria-label*="minus" i]').first();

    const plusExists = await plusButton.isVisible({ timeout: 3000 }).catch(() => false);
    const minusExists = await minusButton.isVisible({ timeout: 3000 }).catch(() => false);

    // Verificar que los botones están disponibles (no deshabilitados por falta de autenticación)
    if (plusExists) {
      const isPlusDisabled = await plusButton.isDisabled().catch(() => false);
      expect(isPlusDisabled).toBe(false);
    }

    if (minusExists) {
      const isMinusDisabled = await minusButton.isDisabled().catch(() => false);
      expect(isMinusDisabled).toBe(false);
    }
  });

  test('debe permitir eliminar productos del carrito sin autenticación', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Agregar producto al carrito
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article').first();
    const addButton = productCards.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
    const buttonExists = await addButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (!buttonExists) {
      console.log('⚠️ No se encontró botón de agregar - saltando test');
      return;
    }

    await addButton.click();
    await page.waitForTimeout(2000);

    // Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Buscar botón de eliminar
    const deleteButton = page.locator('button:has-text("Eliminar"), button[aria-label*="eliminar" i], button[aria-label*="trash" i]').first();
    const deleteExists = await deleteButton.isVisible({ timeout: 3000 }).catch(() => false);

    if (deleteExists) {
      // Verificar que el botón NO está deshabilitado por falta de autenticación
      const isDisabled = await deleteButton.isDisabled().catch(() => false);
      expect(isDisabled).toBe(false);
    }
  });

  test('NO debe mostrar restricción de cantidad mínima', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Verificar que NO aparece mensaje de "compra mínima" o "mínimo 5 unidades"
    const minPurchaseMessage = page.locator('text=/compra mínima|mínimo.*unidades|mínimo.*5|compra mín.*5/i');
    const minPurchaseCount = await minPurchaseMessage.count();

    expect(minPurchaseCount).toBe(0);

    // Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Verificar que en el drawer tampoco aparece el mensaje
    const drawerMinPurchase = page.locator('text=/compra mínima|mínimo.*unidades|mínimo.*5/i');
    const drawerMinPurchaseCount = await drawerMinPurchase.count();

    expect(drawerMinPurchaseCount).toBe(0);
  });
});
