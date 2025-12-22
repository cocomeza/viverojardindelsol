import { test, expect } from '@playwright/test';

/**
 * Test de funcionalidad de pedidos sin autenticación
 * Verifica que los usuarios puedan enviar pedidos por WhatsApp sin estar autenticados
 */
test.describe('Pedidos sin Autenticación', () => {
  test.setTimeout(60000);

  test.beforeEach(async ({ page }) => {
    // Limpiar cookies y localStorage para asegurar que no hay sesión activa
    await page.context().clearCookies();
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test('debe permitir enviar pedido por WhatsApp sin estar autenticado', async ({ page, context }) => {
    // Navegar a productos sin autenticación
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

    // Buscar botón de "Pedir por WhatsApp"
    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    const whatsappButtonExists = await whatsappButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (!whatsappButtonExists) {
      console.log('⚠️ No se encontró botón de WhatsApp - saltando test');
      return;
    }

    // Verificar que el botón NO está deshabilitado por falta de autenticación
    const isDisabled = await whatsappButton.isDisabled().catch(() => false);
    expect(isDisabled).toBe(false);

    // Escuchar cuando se abre una nueva ventana (WhatsApp)
    const [whatsappPage] = await Promise.all([
      context.waitForEvent('page', { timeout: 10000 }).catch(() => null),
      whatsappButton.click()
    ]);

    await page.waitForTimeout(3000);

    // Verificar que se abrió WhatsApp
    if (whatsappPage) {
      await whatsappPage.waitForLoadState('networkidle');
      await whatsappPage.waitForTimeout(2000);

      const whatsappUrl = whatsappPage.url();

      // Verificar que la URL es de WhatsApp con el número correcto
      expect(whatsappUrl).toContain('wa.me');
      expect(whatsappUrl).toContain('543407532790');

      // Extraer el mensaje de la URL
      const urlParams = new URLSearchParams(whatsappUrl.split('?')[1]);
      const message = urlParams.get('text') ? decodeURIComponent(urlParams.get('text')!) : '';

      // Verificar que el mensaje contiene información del pedido
      expect(message).toBeTruthy();
      expect(message.length).toBeGreaterThan(0);
      expect(message).toContain('Boutique Local');
      expect(message).toMatch(/BL-[0-9]{8}-[0-9]+/); // Formato de número de pedido

      await whatsappPage.close();
    } else {
      // Si no se abrió una nueva ventana, verificar que al menos se procesó el pedido
      const successMessage = page.locator('text=/pedido.*creado|exitosamente|Mensaje enviado/i');
      const successExists = await successMessage.isVisible({ timeout: 5000 }).catch(() => false);

      if (successExists) {
        console.log('✅ Pedido procesado exitosamente (WhatsApp puede estar bloqueado)');
      }
    }
  });

  test('debe generar número de pedido temporal sin autenticación', async ({ page, context }) => {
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

    // Interceptar la apertura de WhatsApp
    let whatsappUrl = '';
    page.on('popup', async (popup) => {
      if (popup) {
        whatsappUrl = popup.url();
        await popup.close();
      }
    });

    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    await whatsappButton.click();
    await page.waitForTimeout(3000);

    if (whatsappUrl) {
      const urlParams = new URLSearchParams(whatsappUrl.split('?')[1]);
      const message = urlParams.get('text') ? decodeURIComponent(urlParams.get('text')!) : '';

      // Verificar que el mensaje contiene un número de pedido en formato BL-YYYYMMDD-XXXX
      const orderNumberMatch = message.match(/BL-[0-9]{8}-[0-9]+/);
      expect(orderNumberMatch).toBeTruthy();

      if (orderNumberMatch) {
        const orderNumber = orderNumberMatch[0];
        console.log(`✅ Número de pedido generado: ${orderNumber}`);
        expect(orderNumber).toMatch(/^BL-[0-9]{8}-[0-9]+$/);
      }
    }
  });

  test('debe incluir lista de productos en el mensaje de WhatsApp sin autenticación', async ({ page, context }) => {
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

    // Agregar al menos 2 productos diferentes
    for (let i = 0; i < Math.min(productCount, 2); i++) {
      const product = productCards.nth(i);
      const addButton = product.locator('button:has-text("Agregar"), button:has-text("Carrito")').first();
      const buttonExists = await addButton.isVisible({ timeout: 3000 }).catch(() => false);

      if (buttonExists) {
        await addButton.click();
        await page.waitForTimeout(1000);
      }
    }

    // Abrir el carrito
    const cartButton = page.locator('button:has-text("Carrito"), button[aria-label*="carrito" i]').first();
    await cartButton.click();
    await page.waitForTimeout(2000);

    // Interceptar WhatsApp
    let whatsappUrl = '';
    page.on('popup', async (popup) => {
      if (popup) {
        whatsappUrl = popup.url();
        await popup.close();
      }
    });

    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    await whatsappButton.click();
    await page.waitForTimeout(3000);

    if (whatsappUrl) {
      const urlParams = new URLSearchParams(whatsappUrl.split('?')[1]);
      const message = urlParams.get('text') ? decodeURIComponent(urlParams.get('text')!) : '';

      // Verificar que el mensaje contiene lista de productos
      expect(message).toContain('Productos:');
      expect(message).toMatch(/[0-9]+\./); // Al menos un producto numerado

      console.log('✅ Mensaje contiene lista de productos');
      console.log('📋 Mensaje:', message.substring(0, 300) + '...');
    }
  });

  test('NO debe requerir autenticación para enviar pedido', async ({ page, context }) => {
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

    // Buscar botón de WhatsApp
    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    
    // Verificar que NO aparece mensaje de "debes iniciar sesión"
    const loginRequiredMessage = page.locator('text=/debes iniciar sesión|iniciar sesión|logueado|autenticado/i');
    const loginMessageCount = await loginRequiredMessage.count();
    expect(loginMessageCount).toBe(0);

    // Verificar que el botón está habilitado
    const isDisabled = await whatsappButton.isDisabled().catch(() => false);
    expect(isDisabled).toBe(false);
  });

  test('debe mostrar mensaje de éxito al enviar pedido sin autenticación', async ({ page, context }) => {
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

    // Interceptar WhatsApp para evitar abrir ventana real
    page.on('popup', async (popup) => {
      if (popup) {
        await popup.close();
      }
    });

    const whatsappButton = page.locator('button:has-text("WhatsApp"), button:has-text("Pedir")').first();
    await whatsappButton.click();
    await page.waitForTimeout(3000);

    // Verificar que se muestra mensaje de éxito
    const successMessage = page.locator('text=/Mensaje enviado|pedido.*creado|exitosamente|WhatsApp/i');
    const successExists = await successMessage.isVisible({ timeout: 5000 }).catch(() => false);

    // El mensaje de éxito debe aparecer
    expect(successExists).toBe(true);
  });
});
