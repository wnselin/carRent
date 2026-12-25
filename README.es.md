# carent - catálogo demo de alquiler de coches (Sochi)

[![Deploy](https://github.com/wnselin/carRent/actions/workflows/deploy.yml/badge.svg)](https://github.com/wnselin/carRent/actions/workflows/deploy.yml)
[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-f69d09)](https://wnselin.github.io/carRent/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-GLB%20realistas-000000?logo=three.js&logoColor=white)](https://threejs.org/)
[![Bun](https://img.shields.io/badge/build-Bun-fbf0df?logo=bun&logoColor=black)](https://bun.sh/)
[![License: MIT](https://img.shields.io/badge/licencia-MIT-c99c6a)](LICENSE)

[English](README.md) | [Русский](README.ru.md) | **Español**

Sitio demo del catálogo de **carent**, un servicio de alquiler de coches en Sochi, Rusia. 90 coches en 9 categorías - incluidos tres buques insignia Mercedes-Maybach (S 580, S 680, GLS 600) - tarifas diarias y mensuales, modelos 3D realistas en cada ficha. Tema oscuro a juego con el emblema de la marca. Todos los precios, contactos y condiciones son datos ficticios de demostración. El contenido del sitio está en ruso.

Demo en vivo: **https://wnselin.github.io/carRent/**

## Qué incluye

- Página principal: emblema de la marca, ventajas del servicio, modelos populares, categorías, condiciones de alquiler, contactos y FAQ.
- Catálogo: 90 fichas con filtros (categoría, cambio, precio), búsqueda y ordenación; el filtro de categoría se refleja en la URL.
- Ficha de coche: modelo 3D interactivo (arrastrar para girar), tarifas diaria/mensual, especificaciones, depósito y coches similares.
- Página 404 propia con navegación.
- Los botones de WhatsApp y Telegram son stubs: muestran un aviso de demo en lugar de abrir el mensajero.

## Modelos 3D realistas

Cada ficha muestra un modelo de coche real: 81 assets GLB con licencia CC0 (de la biblioteca libre mint.gg), elegidos por carrocería y color: sedanes, hatchbacks, SUV, monovolúmenes, muscle cars descapotables con techo abierto, superdeportivos, limusinas y eléctricos. Los assets se procesan con gltf-transform: geometría comprimida con Draco y texturas WebP de 768px (~17MB en total, ~200KB por modelo):

- las tarjetas del catálogo usan miniaturas renderizadas con un único contexto WebGL compartido, con caché por ficha y carga lazy al hacer scroll;
- la ficha monta un visor en vivo con inercia y rotación automática en reposo, pausado fuera de pantalla y con `prefers-reduced-motion`;
- Three.js, GLTFLoader y el decodificador Draco van en chunks lazy: las páginas sin 3D no los descargan.

Créditos: modelos de coches de [mint.gg free 3D models](https://mint.gg/free-3d-models/category/cars), CC0 1.0.

## SEO

Títulos y descripciones únicos, canonical, Open Graph, JSON-LD (`AutoRental`, `ItemList`, `Product` con dos `Offer`, `FAQPage`, `BreadcrumbList`), `sitemap.xml` generado (92 URLs) y `robots.txt`, HTML semántico, `noindex` en la 404.

## Stack

HTML, CSS, TypeScript, Three.js, Bun (bundler y scripts de build), GitHub Actions, GitHub Pages. Fuente: Golos Text (subsets woff2 autoalojados).

## Desarrollo

```bash
bun install
bun run typecheck   # comprobación estricta de tipos
bun run build       # sitio estático en dist/
python3 -m http.server -d dist 8000
```

El script de build genera las páginas desde datos tipados (`src/data/cars.ts`), empaqueta TS con code splitting, minifica el CSS y emite los archivos SEO.

## Estructura

```
src/
  data/cars.ts        90 fichas, categorías, contactos
  three/              escena GLB, render de miniaturas, visor
  common.ts           navegación, toast, miniaturas 3D lazy
  catalog.ts          filtros, búsqueda, ordenación
  car-page.ts         lógica de la ficha + JSON-LD
  styles.css          sistema de diseño
scripts/build.ts      generador del sitio estático
public/               logo, favicon, fuentes
.github/workflows/    despliegue en Pages
```

## Herramientas de desarrollo

Desarrollado íntegramente en [OpenCode](https://opencode.ai) con el modelo **Qwen4 Max**: andamiaje del código, pipeline de assets 3D, redacción en tres idiomas y configuración de CI fueron trabajo del agente, con un skill propio `no-ai-slop` (en `.opencode/skills/`) que impone reglas de diseño y redacción.

## Licencia

MIT. El logotipo forma parte de la demo y no se licencia para reutilización.