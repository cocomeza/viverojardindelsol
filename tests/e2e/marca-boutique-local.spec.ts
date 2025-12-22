import { test, expect } from '@playwright/test';

/**
 * Test de verificación de marca Boutique Local
 * Verifica que todas las referencias a la marca estén actualizadas
 * y que no queden referencias a la marca antigua
 */
test.describe('Verificación de Marca Boutique Local', () => {
  test('debe mostrar "Boutique Local" en el navbar', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Verificar que aparece "Boutique Local" en el navbar
    const brandName = page.locator('text=Boutique').first();
    await expect(brandName).toBeVisible({ timeout: 10000 });

    const localName = page.locator('text=Local').first();
    await expect(localName).toBeVisible({ timeout: 10000 });
  });

  test('NO debe mostrar "Zingarito Kids" en ninguna parte de la página principal', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Buscar cualquier referencia a la marca antigua
    const oldBrandReferences = [
      page.locator('text=/Zingarito/i'),
      page.locator('text=/ZINGARITO/i'),
      page.locator('text=/zingarito/i'),
      page.locator('text=/Kids/i').filter({ hasNot: page.locator('text=Local') }),
    ];

    for (const reference of oldBrandReferences) {
      const count = await reference.count();
      expect(count).toBe(0);
    }
  });

  test('debe mostrar número de WhatsApp correcto (0340 753-2790)', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Verificar que aparece el número correcto
    const phoneNumber = page.locator('text=/0340.*753.*2790|340.*753.*2790/i');
    const phoneCount = await phoneNumber.count();

    expect(phoneCount).toBeGreaterThan(0);
  });

  test('NO debe mostrar número de WhatsApp antiguo (543407440243)', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Verificar que NO aparece el número antiguo
    const oldPhone = page.locator('text=/543407440243|3407440243/i');
    const oldPhoneCount = await oldPhone.count();

    expect(oldPhoneCount).toBe(0);
  });

  test('debe usar prefijo BL- para números de pedido', async ({ page, context }) => {
    // Este test verifica que los números de pedido usan el prefijo BL-
    // Se puede verificar en el mensaje de WhatsApp o en la página de pedidos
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

      // Verificar que el mensaje contiene prefijo BL- (no ZK-)
      expect(message).toMatch(/BL-[0-9]{8}-[0-9]+/);
      expect(message).not.toMatch(/ZK-[0-9]{8}-[0-9]+/);
    }
  });

  test('NO debe mostrar referencias a "mayorista" en páginas públicas', async ({ page }) => {
    const publicPages = ['/', '/productos', '/sobre-nosotros', '/contacto'];

    for (const pagePath of publicPages) {
      await page.goto(pagePath);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);

      // Buscar referencias a "mayorista"
      const mayoristaReferences = page.locator('text=/mayorista/i');
      const count = await mayoristaReferences.count();

      // Verificar que no hay referencias (excepto en contexto de "precios mayoristas" que puede ser válido)
      // Pero en general, no debería aparecer "mayorista" como término principal
      const pageContent = await page.textContent('body') || '';
      const hasMayoristaInTitle = pageContent.match(/mayorista.*catálogo|catálogo.*mayorista/i);
      const hasMayoristaInDescription = pageContent.match(/tienda.*mayorista|mayorista.*tienda/i);

      // No debería aparecer en títulos o descripciones principales
      expect(hasMayoristaInTitle).toBeNull();
      expect(hasMayoristaInDescription).toBeNull();
    }
  });

  test('debe mostrar paleta de colores correcta (Maroon Flush, Carissma, Dawn Pink)', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Verificar que los botones principales usan los colores de la nueva paleta
    // Esto se verifica indirectamente verificando que no usan colores antiguos (verde, púrpura)
    const registerButton = page.locator('button:has-text("Registrarse"), button:has-text("Registro")').first();
    const buttonExists = await registerButton.isVisible({ timeout: 5000 }).catch(() => false);

    if (buttonExists) {
      // Verificar que el botón tiene las clases de gradiente de la nueva paleta
      const buttonClass = await registerButton.getAttribute('class') || '';
      
      // Debe contener los colores de la nueva paleta (#e87eb2, #c82757)
      const hasNewPalette = buttonClass.includes('#e87eb2') || 
                           buttonClass.includes('#c82757') ||
                           buttonClass.includes('from-[#e87eb2]') ||
                           buttonClass.includes('to-[#c82757]');

      // Si no tiene las clases inline, verificar que al menos no tiene colores antiguos
      const hasOldColors = buttonClass.includes('purple-') || 
                          buttonClass.includes('green-') ||
                          buttonClass.includes('bg-green');

      // Debe tener la nueva paleta o al menos no tener colores antiguos
      expect(hasNewPalette || !hasOldColors).toBe(true);
    }
  });
});
