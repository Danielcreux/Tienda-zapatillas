# SportStep

Ecommerce responsive de zapatillas desarrollado con HTML, CSS y JavaScript modular. Su identidad visual premium combina blanco roto, beige, piedra, taupe y gris carbón con una composición arquitectónica minimalista. Incluye un catálogo de 24 modelos con imágenes locales optimizadas, filtros, búsqueda, carrito persistente y un flujo de pago de demostración.

> El checkout es una simulación de interfaz: no procesa pagos reales ni envía pedidos a un servidor.

[![Demo en Vivo](https://img.shields.io/badge/Demo-Ver%20Sitio%20Web-brightgreen?style=for-the-badge&logo=githubpages)](https://danielcreux.github.io/Tienda-zapatillas/)

## Vista previa

### Escritorio

![Portada de SportStep en escritorio](docs/screenshots/home-desktop.webp)

### Catálogo

![Catálogo, filtros y tarjetas de producto](docs/screenshots/catalog.webp)

### Móvil

<p align="center">
  <img src="docs/screenshots/home-mobile.webp" width="430" alt="Portada responsive de SportStep en móvil">
</p>

## Funcionalidades

### Catálogo

- 24 zapatillas con fotografías específicas del modelo y la marca.
- Imágenes locales WebP de 900 × 900 px con carga diferida.
- Filtros por categoría: running, basketball, lifestyle y training.
- Filtros para Nike, Adidas, Jordan, Puma, New Balance, Converse, Vans, Reebok, ASICS, Under Armour y Balenciaga.
- Búsqueda instantánea por producto, marca o categoría.
- Rango de precio configurable entre $0 y $1000.
- Ordenación por destacados, precio, popularidad y novedades.
- Carga progresiva de productos en bloques de ocho.
- Estado vacío cuando una combinación de filtros no devuelve resultados.
- Filtros y tarjetas convertidos en listas compactas en pantallas móviles.

### Producto

- Vista rápida mediante modal.
- Precio actual, precio anterior, descuento, valoración y reseñas.
- Selector de color, talla y cantidad.
- Previsualización del color desde la tarjeta sin abrir el modal de producto.
- Guía de tallas US/EU.
- Información de stock, envío y garantía.
- Navegación de galería preparada para productos con varias imágenes.

### Compra

- Añadir productos desde la tarjeta o desde el modal.
- Carrito lateral con cantidades editables y eliminación de artículos.
- Cálculo automático de subtotal, envío y total.
- Envío gratuito para pedidos superiores a $50.
- Carrito conservado en `localStorage` entre sesiones.
- Checkout demostrativo con tarjeta, PayPal, Google Pay y Apple Pay.
- Validación y formato de los campos de tarjeta.
- Pantalla de confirmación con número de pedido simulado.
- Notificaciones toast para acciones y validaciones.

### Interfaz y accesibilidad

- Diseño responsive para escritorio, tablet y móvil.
- Hero editorial 45/55 con producto protagonista, pedestal y banda de beneficios.
- Tema claro y oscuro, con la identidad neutral premium como apariencia inicial.
- Preferencia visual almacenada localmente.
- Navegación mediante teclado y cierre de modales con `Escape`.
- Nombres accesibles para botones, enlaces, filtros y formularios.
- Estados de foco visibles y compatibilidad con `prefers-reduced-motion`.
- Metadatos básicos para SEO y color de interfaz del navegador.


## Estructura del proyecto

```text
Tienda-zapatillas-main/
├── assets/
│   └── products/              # 24 imágenes WebP y registro de fuentes
├── css/
│   ├── polish.css             # Acabado visual y responsive
│   └── tokens.css             # Paleta, espaciado, sombras y temas
├── docs/
│   └── screenshots/           # Capturas utilizadas por este README
├── js/
│   ├── components/
│   │   └── product-card.js    # Renderizado de tarjetas y valoraciones
│   ├── core/
│   │   ├── catalog.js         # Búsqueda, filtros y ordenación
│   │   └── storage.js         # Persistencia segura
│   ├── data/
│   │   └── product-images.js  # Relación producto-imagen
│   └── ui/
│       └── theme.js           # Tema claro y oscuro
├── index.html                 # Estructura de la aplicación
├── script.js                  # Estado y coordinación principal
└── style.css                  # Estilos base y componentes
```


## Tecnologías

- HTML5 semántico.
- CSS moderno con variables, Grid, Flexbox y `color-mix()`.
- JavaScript ES Modules sin frameworks.
- Font Awesome para iconografía.
- Google Fonts: Inter y Poppins.
- WebP para las fotografías del catálogo y las capturas.
- Recurso original del hero generado para SportStep y optimizado localmente a WebP.
