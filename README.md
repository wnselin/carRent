# carent - car rental catalog demo (Sochi)

[![Deploy](https://github.com/wnselin/carRent/actions/workflows/deploy.yml/badge.svg)](https://github.com/wnselin/carRent/actions/workflows/deploy.yml)
[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-f69d09)](https://wnselin.github.io/carRent/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-realistic%20GLB-000000?logo=three.js&logoColor=white)](https://threejs.org/)
[![Bun](https://img.shields.io/badge/build-Bun-fbf0df?logo=bun&logoColor=black)](https://bun.sh/)
[![License: MIT](https://img.shields.io/badge/license-MIT-c99c6a)](LICENSE)

**English** | [Русский](README.ru.md) | [Español](README.es.md)

Demo catalog website for **carent**, a car rental service in Sochi, Russia. 90 cars in 9 categories - including three Mercedes-Maybach flagships (S 580, S 680, GLS 600) - daily and monthly rates, realistic 3D models for every listing. Dark theme matched to the brand emblem. All prices, contacts and terms are fictional demo data.

Live demo: **https://wnselin.github.io/carRent/**

## What is inside

- Landing page: brand emblem, service advantages, popular models, category index, rental terms, contacts, FAQ.
- Catalog: 90 listings with filters (category, gearbox, price), search and sorting; filters sync with the URL.
- Car page: interactive 3D model (drag to rotate), daily/monthly tariffs, specs, deposit, similar cars.
- Custom 404 page with navigation.
- WhatsApp and Telegram buttons are stubs: they show a demo notice instead of opening a messenger.

## Realistic 3D models

Every listing shows a real car model: 81 CC0-licensed GLB assets (from the mint.gg free library), matched to body style and color - sedans, hatchbacks, SUVs, minivans, muscle-car convertibles with open tops, supercars, stretch limousines and EVs. Assets are pipeline-processed with gltf-transform: Draco geometry compression and 768px WebP textures (~17MB total, ~200KB per model):

- catalog cards render thumbnails through a single shared WebGL context, cached per listing and lazy-loaded on scroll;
- the car page mounts a live viewer with inertia and idle auto-rotation, paused off-screen and disabled for `prefers-reduced-motion`;
- Three.js, GLTFLoader and the Draco decoder are code-split into lazy chunks, so pages that never show a 3D view do not download them.

Model credits: car models from [mint.gg free 3D models](https://mint.gg/free-3d-models/category/cars), CC0 1.0.

## SEO

Unique titles/descriptions, canonical URLs, Open Graph, JSON-LD (`AutoRental`, `ItemList`, `Product` with two `Offer`s, `FAQPage`, `BreadcrumbList`), generated `sitemap.xml` (92 URLs) and `robots.txt`, semantic HTML, `noindex` on 404.

## Stack

HTML, CSS, TypeScript, Three.js, Bun (bundler + build scripts), GitHub Actions, GitHub Pages. Font: Golos Text (self-hosted woff2 subsets).

## Development

```bash
bun install
bun run typecheck   # strict TS check
bun run build       # static site into dist/
python3 -m http.server -d dist 8000   # or any static server
```

The build script generates all pages from typed data (`src/data/cars.ts`), bundles TS with code splitting, minifies CSS and emits SEO files.

## Project layout

```
src/
  data/cars.ts        90 listings, categories, contacts
  three/              GLB scene, thumbnail renderer, viewer
  common.ts           nav, toast, lazy 3D thumbnails
  catalog.ts          filters, search, sorting
  car-page.ts         car page logic + JSON-LD
  styles.css          design system
scripts/build.ts      static site generator
public/               logo, favicon, fonts
.github/workflows/    Pages deployment
```

## Built with AI tooling

Developed end to end in [OpenCode](https://opencode.ai) with the **Qwen4 Max** model: codebase scaffolding, 3D asset pipeline, copywriting in three languages and CI setup were agent-driven, with a custom `no-ai-slop` skill (in `.opencode/skills/`) enforcing design and copy rules.

## License

MIT. The logo artwork is part of the demo and not covered for reuse.