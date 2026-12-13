# AURÉA · Perfumería

[Probar la tienda](https://diego-santacruz-portafolio.ruralgull3.chatgpt.site/demos/aurea-perfumes/) · [Portafolio](https://diego-santacruz-portafolio.ruralgull3.chatgpt.site/#proyectos)

![Portada de la colección](public/img/coco.webp)

Explora 16 fragancias por marca, familia olfativa y precio. Elige el tamaño, guarda favoritos y completa una compra simulada. La versión local incluye sesiones, pedidos de invitados, control de stock por tamaño y un panel de gestión.

## Dos formas de probar el proyecto

La demo del portafolio funciona en el navegador. Usa una identidad ficticia, conserva los pedidos en la pestaña y permite restablecer la sesión en **Mi cuenta**. Se genera con `npm run demo` en `dist-demo/` para la ruta `/demos/aurea-perfumes/`.

La aplicación completa se ejecuta con Node.js y se encuentra en una rama independiente. Para descargar únicamente esa rama puedes usar el siguiente comando.

```sh
git clone --single-branch --branch aurea-perfumes https://github.com/Diego-242/LandigPage.git aurea-perfumes
cd aurea-perfumes
```

Tienda de demostración en español construida con React, Vite, Express y SQLite. Los pedidos de ejemplo se almacenan y descuentan existencias. No se realizan cargos, envíos físicos ni correos automáticos.

## Ejecutar

Usa Node.js 24 o posterior. En una terminal, dentro de la carpeta del proyecto, ejecuta lo siguiente.

```sh
npm ci
npm run build
npm start
```

La tienda se sirve en http://localhost:3000. Puedes cambiar PORT y la ruta DATABASE. El archivo predeterminado es store.db y debe permanecer en almacenamiento persistente, fuera de dist y public. Para desarrollo, npm run dev compila el sitio y arranca el servidor. Repite el paso después de los cambios.

## Probar la compra

1. Busca un perfume por nombre, marca o nota, selecciona los mililitros y añádelo a la bolsa.
2. Introduce datos ficticios como Cliente Demo, demo@example.com, 600000000, Calle Prueba 1, Madrid, 28001.
3. Confirma el pedido y guarda la referencia. La opción Mis pedidos en el pie permite buscarlo con esa referencia y el correo. Las compras de usuarios registrados se vinculan a la sesión.
4. El envío simulado cuesta 4,95 € y es gratis desde 80 €. La única modalidad de pago es contra reembolso.

## Gestión

Para habilitar el panel, define ADMIN_KEY en el entorno del servidor antes de arrancarlo. Usa una clave privada aleatoria. Por ejemplo, en una terminal Bash puedes crear una clave local y arrancar así.

```sh
umask 077
openssl rand -hex 20 > clave-demo.txt
export ADMIN_KEY="$(cat clave-demo.txt)"
npm start
```

Abre /#admin y pega la clave. La clave de la vista previa está separada del proyecto. No la reutilices para producción. El panel permite modificar las cantidades por tamaño, consultar los datos de entrega, cambiar el estado de los pedidos y cancelarlos. Los pedidos entregados o cancelados quedan cerrados. Las anulaciones reponen el inventario.

Edita catalog.js para cambiar los productos, precios, tamaños, descuentos y selección de portada. Conserva los identificadores de cada variante vendida. Las nuevas variantes parten de 20 unidades. Actualiza las imágenes correspondientes en public/img y vuelve a compilar y reiniciar. Los importes de compra se calculan en céntimos en el servidor.

## Pruebas

Ejecuta npm run build y npm test. Las pruebas crean una base temporal en memoria y usan el puerto 3982. Requieren Chromium en /usr/bin/chromium o la variable CHROMIUM con la ruta al ejecutable. Prueban catálogo, búsqueda, favoritos, compra, cuenta y panel en dos tamaños de pantalla, además de validaciones de inventario, precios y pedidos duplicados.

## Antes de vender

- Sustituye precios, ofertas, marcas y existencias por los del comercio. Los tres banners son imágenes de IA. Las fotos de producto proceden de https://fimgs.net/mdimg/perfume/375x500.{id}.jpg y se usan como referencias de demostración. Reemplázalas por material autorizado y revisa las fichas con el proveedor.
- Configura las condiciones de envío, el cobro contra reembolso con el transportista, los impuestos, los datos de contacto, la información del vendedor, la privacidad y las devoluciones según el negocio y el país. Si deseas tarjetas, integra un proveedor de pagos antes de ofrecerlas.
- Despliega con HTTPS, gestión segura de secretos y copias de seguridad. Usa una base limpia y una clave propia para producción. Revisa el control de acceso, los límites de solicitudes tras el proxy y la recuperación de cuentas. No hay integración de correo ni de transporte.
- LIVE=yes retira los avisos de demostración y etiqueta pedidos nuevos como reales. Este ajuste por sí solo no contrata servicios de logística ni activa pagos electrónicos.
