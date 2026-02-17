# Documentación necesaria del cliente para desarrollar la app web

Este documento lista **todo lo que debés pedirle a tu cliente** antes de arrancar (o durante) el desarrollo de la tienda web del vivero. Usalo como checklist y como base para un brief o reunión de arranque.

---

## 1. Datos del negocio (obligatorio)

| Dato | Ejemplo | Uso en la app |
|------|--------|----------------|
| **Nombre comercial** | Jardín del Sol | Header, footer, títulos, SEO |
| **Teléfono** | 0340 753-2790 | Contacto, WhatsApp, barra superior |
| **Número WhatsApp** (con código país, sin espacios) | 543407532790 | Botón flotante, envío de pedidos, contacto |
| **Email de contacto** | contacto@jardindelsol.com.ar | Página contacto, footer |
| **Dirección física** | Villa Ramallo, Pcia. de Bs As | Footer, contacto, “Visitanos” |
| **Horarios de atención** | Lun–Vie 9–18, Sáb 9–13, Dom cerrado | Footer, contacto, sobre nosotros |

**Dónde se configuran en el proyecto:** `lib/brand-config.ts` (objeto `brandInfo`).

---

## 2. Redes sociales (recomendado)

| Red | Usuario/URL | Uso |
|-----|-------------|-----|
| Instagram | @jardindelsol | Footer, contacto |
| Facebook | Nombre de página o URL | Footer |
| TikTok / otras | Si las usan | Footer |

**Formato sugerido:** que te pasen los @ o links exactos que usan en la bio.

---

## 3. Contenido de texto (recomendado para lanzar bien)

- **Sobre nosotros / Nuestra historia**  
  Párrafo o dos que quieran mostrar (origen del vivero, qué los diferencia). Si no lo tienen, se puede armar un texto genérico y que lo revisen.

- **Página Contacto**  
  Ya se arma con los datos del punto 1; si quieren un texto extra (“Escribinos para…”) que lo pasen.

- **Términos y condiciones / Política de privacidad**  
  Si tienen PDF o texto, mejor. Si no, avisar que se puede dejar un placeholder y redactar después con un abogado.

- **Política de envíos**  
  Zonas, costos, “envío gratis desde $X”, plazos aproximados. Con eso se configuran mensajes y textos (ej. en `brand-config`: `shipping`, `retail.freeShippingThreshold`).

---

## 4. Imágenes y marca (muy recomendado)

| Elemento | Formato sugerido | Uso |
|----------|------------------|-----|
| **Logo** | PNG o SVG, fondo transparente | Header, footer, favicon si es cuadrado |
| **Favicon** | .ico o .png 32x32 / 180x180 | Pestaña del navegador |
| **Imagen hero (home)** | JPG/PNG, buena resolución, horizontal | Foto principal de la home (plantas, vivero) |
| **Fotos de productos** | JPG/PNG, una o varias por producto | Catálogo (se suben desde el panel admin o por importación) |

**Opcional:** Si tienen guía de marca (colores en hex, tipografía), la podés usar para afinar `brand-config.ts` y `globals.css`. Si no, se usa la paleta verde ya definida.

---

## 5. Catálogo inicial (obligatorio para abrir la tienda)

Para cargar productos necesitás al menos:

- **Listado de productos** con: nombre, precio (y precio mayorista si aplica), categoría, stock opcional.
- **Categorías** que usen (ej. Interior, Exterior, Cactus, Suculentas, Macetas).
- **Fotos:** por producto, en carpeta ordenada o con nombre que identifique (ej. `monstera.jpg` → producto “Monstera Deliciosa”).

**Formato práctico:** planilla Excel/Google (columnas: nombre, descripción, precio, categoría, ruta o nombre de imagen). Con eso se puede importar CSV al panel admin o cargar manual.

Si prefieren cargar ellos: darles acceso de admin y un instructivo corto (crear categorías, crear producto, subir foto, precio).

---

## 6. Cuenta de administrador (obligatorio)

- **Email** que será el primer administrador (ej. dueño o responsable).
- **Contraseña** que quieran usar (o que la definan en el primer login / recuperación).

Con eso se crea el usuario en Supabase y se le asigna `is_admin = true` (según el flujo que uses en el proyecto). Sin esto no pueden usar el panel de pedidos, productos ni precios.

---

## 7. Base de datos y hosting (técnico – lo puede hacer el desarrollador)

No es “documentación del cliente”, pero sí decisiones:

- **Supabase:** lo crea el desarrollador; el cliente no tiene que “pedir” nada salvo si quieren acceso de lectura a reportes (opcional).
- **Dominio:** si ya tienen (ej. jardindelsol.com.ar), que pasen acceso al DNS o que agreguen los registros que indiques (para Vercel u otro hosting).
- **Hosting:** típicamente Vercel/Netlify; el desarrollador conecta el repo y las variables de entorno. El cliente solo necesita saber la URL final y que el dominio apunte ahí.

**Qué sí pedir al cliente (si aplica):** “¿Tienen ya dominio? ¿Quién lo administra?” para coordinar DNS.

---

## 8. Pagos y envíos (según lo que ofrezcan)

- **Métodos de pago:** efectivo, transferencia, MercadoPago, tarjeta, etc. Solo para mostrarlos en la web y en mensajes (ej. “Aceptamos…”). Si más adelante integran pasarela, ahí pedir datos de la cuenta (MercadoPago, etc.).
- **Envío gratis desde $X** y **costo de envío** si es fijo o por zona. Con eso se configuran `retail.freeShippingThreshold` y textos.

---

## 9. Checklist resumido para enviar al cliente

Podés copiar y pegar (o adaptar) esto y enviarlo por email/WhatsApp:

```
Para arrancar con la tienda web necesito:

1. Datos del negocio
   - Nombre del vivero
   - Teléfono y número de WhatsApp (con código de país)
   - Email de contacto
   - Dirección y horarios de atención

2. Redes sociales
   - Instagram, Facebook (usuario o link)

3. Contenido (opcional pero recomendado)
   - Breve historia o texto para “Sobre nosotros”
   - Política de envíos (zonas, costos, envío gratis desde $…)

4. Imágenes
   - Logo (PNG o SVG)
   - Una foto para la portada de la home (plantas / vivero)
   - (Después) Fotos de productos para el catálogo

5. Catálogo
   - Lista de productos con nombre, precio y categoría (puede ser en Excel o mensaje)
   - Categorías que usan (ej. Interior, Exterior, Cactus)

6. Cuenta administrador
   - Un email y contraseña para el primer usuario admin (dueño o responsable)

7. Dominio (si ya tienen)
   - Si tienen dominio, quién lo administra para configurar la web ahí
```

---

## 10. Dónde se usa cada cosa en este proyecto

| Lo que te pasan | Dónde se configura / usa |
|------------------|---------------------------|
| Nombre, teléfono, email, dirección, horarios, redes, envío | `lib/brand-config.ts` → `brandInfo` |
| Logo, favicon, imagen hero | `public/` y referencias en `app/layout.tsx`, `app/page.tsx` |
| Productos y categorías | Supabase (panel admin o CSV) |
| Usuario admin | Supabase Auth + `profiles.is_admin` |
| Textos “Sobre nosotros” / Contacto | `app/sobre-nosotros/page.tsx`, `app/contacto/ContactoClient.tsx` |

Con esta documentación y checklist tenés todo lo necesario para arrancar y desarrollar la app web del vivero de forma ordenada.
