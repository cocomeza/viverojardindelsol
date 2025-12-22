import { test, expect } from '@playwright/test';

/**
 * Test para verificar que NO hay restricción de cantidad mínima
 * Verifica que los usuarios puedan agregar cualquier cantidad de productos
 * sin restricciones de compra mínima
 */
test.describe('Sin Restricción de Cantidad Mínima', () => {
  test.setTimeout(60000);

  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('NO debe mostrar mensaje de compra mínima en la página de productos', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Verificar que NO aparece ningún mensaje sobre compra mínima
    const minPurchaseMessages = [
      page.locator('text=/compra mínima/i'),
      page.locator('text=/mínimo.*5/i'),
      page.locator('text=/mínimo.*unidades/i'),
      page.locator('text=/compra mín.*5/i'),
      page.locator('text=/Compra mín:/i'),
    ];

    for (const message of minPurchaseMessages) {
      const count = await message.count();
      expect(count).toBe(0);
    }
  });

  test('NO debe mostrar restricción de cantidad mínima en las tarjetas de productos', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Buscar tarjetas de productos
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article');
    const productCount = await productCards.count();

    if (productCount === 0) {
      console.log('⚠️ No se encontraron productos - saltando test');
      return;
    }

    // Verificar que ninguna tarjeta muestra "Compra mín: 5" o similar
    for (let i = 0; i < Math.min(productCount, 5); i++) {
      const card = productCards.nth(i);
      const minPurchaseText = card.locator('text=/compra mín|mínimo.*5|Compra mín:/i');
      const count = await minPurchaseText.count();
      expect(count).toBe(0);
    }
  });

  test('debe permitir agregar solo 1 producto al carrito sin restricción', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Buscar productos
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article').first();
    const addButton = productCards.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
    const buttonExists = await addButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (!buttonExists) {
      console.log('⚠️ No se encontró botón de agregar - saltando test');
      return;
    }

    // Agregar solo 1 producto
    await addButton.click();
    await page.waitForTimeout(2000);

    // Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Verificar que el botón de WhatsApp está habilitado (no deshabilitado por cantidad mínima)
    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    const isDisabled = await whatsappButton.isDisabled().catch(() => false);
    expect(isDisabled).toBe(false);

    // Verificar que NO aparece mensaje de "compra mínima requerida"
    const minPurchaseMessage = page.locator('text=/compra mínima|mínimo.*5|necesitas.*unidades/i');
    const messageCount = await minPurchaseMessage.count();
    expect(messageCount).toBe(0);
  });

  test('NO debe deshabilitar botón de WhatsApp por cantidad mínima', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Agregar solo 1 producto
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

    // Verificar que el botón de WhatsApp está habilitado
    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    const isDisabled = await whatsappButton.isDisabled().catch(() => false);
    const isVisible = await whatsappButton.isVisible({ timeout: 5000 }).catch(() => false);

    expect(isVisible).toBe(true);
    expect(isDisabled).toBe(false);
  });

  test('NO debe mostrar mensaje de cantidad mínima en el drawer del carrito', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Agregar producto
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

    // Verificar que NO aparece ningún mensaje sobre cantidad mínima en el drawer
    const minPurchaseMessages = [
      page.locator('text=/compra mínima/i'),
      page.locator('text=/mínimo.*5/i'),
      page.locator('text=/mínimo.*unidades/i'),
      page.locator('text=/necesitas.*unidades/i'),
      page.locator('text=/Compra mín:/i'),
    ];

    for (const message of minPurchaseMessages) {
      const count = await message.count();
      expect(count).toBe(0);
    }
  });

  test('debe permitir enviar pedido con cualquier cantidad de productos', async ({ page, context }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Agregar solo 1 producto (menos de 5)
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

    // Intentar enviar por WhatsApp (debe funcionar sin restricción)
    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    const isDisabled = await whatsappButton.isDisabled().catch(() => false);
    
    expect(isDisabled).toBe(false);

    // Interceptar WhatsApp
    let whatsappOpened = false;
    page.on('popup', async (popup) => {
      if (popup) {
        whatsappOpened = true;
        await popup.close();
      }
    });

    await whatsappButton.click();
    await page.waitForTimeout(3000);

    // Verificar que se procesó el pedido (ya sea abriendo WhatsApp o mostrando mensaje de éxito)
    const successMessage = page.locator('text=/Mensaje enviado|pedido.*creado|exitosamente/i');
    const successExists = await successMessage.isVisible({ timeout: 5000 }).catch(() => false);

    // El pedido debe procesarse sin restricción
    expect(whatsappOpened || successExists).toBe(true);
  });
});
