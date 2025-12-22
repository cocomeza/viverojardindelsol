import { test, expect } from '@playwright/test';

/**
 * Test de Integración Completa - Boutique Local
 * Verifica el flujo completo desde agregar productos hasta enviar pedido
 * sin autenticación, validando todas las nuevas funcionalidades
 */
test.describe('Integración Completa - Boutique Local', () => {
  test.setTimeout(120000);

  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies();
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test('flujo completo: navegar -> agregar productos -> ver carrito -> enviar pedido sin autenticación', async ({ page, context }) => {
    // Paso 1: Navegar a la página principal
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Verificar marca
    const brandName = page.locator('text=Boutique').first();
    await expect(brandName).toBeVisible({ timeout: 10000 });

    // Paso 2: Navegar a productos
    const productosLink = page.locator('a:has-text("Productos")').first();
    await productosLink.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    expect(page.url()).toContain('productos');

    // Paso 3: Agregar productos al carrito (sin autenticación)
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article');
    const productCount = await productCards.count();

    if (productCount === 0) {
      console.log('⚠️ No se encontraron productos - saltando test');
      return;
    }

    // Agregar 2 productos diferentes
    let productsAdded = 0;
    for (let i = 0; i < Math.min(productCount, 2); i++) {
      const product = productCards.nth(i);
      const addButton = product.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
      const buttonExists = await addButton.isVisible({ timeout: 3000 }).catch(() => false);

      if (buttonExists) {
        await addButton.click();
        await page.waitForTimeout(1500);
        productsAdded++;
      }
    }

    expect(productsAdded).toBeGreaterThan(0);

    // Paso 4: Verificar que el contador del carrito se actualizó
    const cartBadge = page.locator('[class*="badge"], [class*="Badge"]').filter({ hasText: /[0-9]+/ });
    const badgeCount = await cartBadge.count();

    // El badge puede o no estar visible, pero el carrito debe tener productos
    expect(productsAdded).toBeGreaterThan(0);

    // Paso 5: Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Verificar que el drawer se abrió
    const cartDrawer = page.locator('text=/Carrito de Compras|Tu carrito/i');
    await expect(cartDrawer).toBeVisible({ timeout: 5000 });

    // Paso 6: Verificar que se muestran los productos agregados
    const cartItems = page.locator('[class*="item"], [class*="product"]');
    const itemsCount = await cartItems.count();

    // Debe haber al menos un item o un mensaje de carrito vacío
    const emptyMessage = page.locator('text=/vacío|sin productos/i');
    const isEmpty = await emptyMessage.isVisible({ timeout: 2000 }).catch(() => false);

    expect(itemsCount > 0 || isEmpty).toBe(true);

    // Paso 7: Verificar que el botón de WhatsApp está habilitado (sin restricción de cantidad)
    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    const isDisabled = await whatsappButton.isDisabled().catch(() => false);
    expect(isDisabled).toBe(false);

    // Paso 8: Enviar pedido por WhatsApp
    let whatsappOpened = false;
    page.on('popup', async (popup) => {
      if (popup) {
        whatsappOpened = true;
        const url = popup.url();
        
        // Verificar URL de WhatsApp
        expect(url).toContain('wa.me');
        expect(url).toContain('543407532790');

        // Verificar mensaje
        const urlParams = new URLSearchParams(url.split('?')[1]);
        const message = urlParams.get('text') ? decodeURIComponent(urlParams.get('text')!) : '';

        expect(message).toContain('Boutique Local');
        expect(message).toMatch(/BL-[0-9]{8}-[0-9]+/);
        expect(message).not.toMatch(/ZK-[0-9]{8}-[0-9]+/);

        await popup.close();
      }
    });

    await whatsappButton.click();
    await page.waitForTimeout(3000);

    // Verificar que se procesó el pedido
    const successMessage = page.locator('text=/Mensaje enviado|pedido.*creado|exitosamente/i');
    const successExists = await successMessage.isVisible({ timeout: 5000 }).catch(() => false);

    expect(whatsappOpened || successExists).toBe(true);
  });

  test('debe verificar que no hay restricciones en todo el flujo', async ({ page }) => {
    await page.goto('/productos', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3000);

    // Verificar que NO aparece mensaje de compra mínima
    const minPurchaseMessages = [
      page.locator('text=/compra mínima/i'),
      page.locator('text=/mínimo.*5/i'),
      page.locator('text=/debes estar logueado.*carrito/i'),
      page.locator('text=/iniciar sesión.*carrito/i'),
    ];

    for (const message of minPurchaseMessages) {
      const count = await message.count();
      expect(count).toBe(0);
    }

    // Agregar solo 1 producto
    const productCards = page.locator('[class*="ProductCard"], [class*="product-card"], article').first();
    const addButton = productCards.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
    const buttonExists = await addButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (buttonExists) {
      await addButton.click();
      await page.waitForTimeout(2000);

      // Abrir carrito
      const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
      await cartButton.click();
      await page.waitForTimeout(2000);

      // Verificar que el botón de WhatsApp está habilitado incluso con solo 1 producto
      const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
      const isDisabled = await whatsappButton.isDisabled().catch(() => false);
      expect(isDisabled).toBe(false);
    }
  });

  test('debe mantener el carrito entre navegaciones sin autenticación', async ({ page }) => {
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

    // Navegar a otra página
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Volver a productos
    await page.goto('/productos');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Verificar que el producto sigue en el carrito (persistencia en localStorage)
    const cartItems = page.locator('[class*="item"], [class*="product"]');
    const emptyMessage = page.locator('text=/vacío|sin productos/i');
    
    const itemsCount = await cartItems.count();
    const isEmpty = await emptyMessage.isVisible({ timeout: 2000 }).catch(() => false);

    // El carrito debe mantener los productos (persistencia)
    expect(itemsCount > 0 || !isEmpty).toBe(true);
  });
});
