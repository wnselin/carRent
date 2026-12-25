# carent - демо-каталог проката авто (Сочи)

[![Deploy](https://github.com/wnselin/carRent/actions/workflows/deploy.yml/badge.svg)](https://github.com/wnselin/carRent/actions/workflows/deploy.yml)
[![GitHub Pages](https://img.shields.io/badge/демо-GitHub%20Pages-f69d09)](https://wnselin.github.io/carRent/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-реалистичные%20GLB-000000?logo=three.js&logoColor=white)](https://threejs.org/)
[![Bun](https://img.shields.io/badge/сборка-Bun-fbf0df?logo=bun&logoColor=black)](https://bun.sh/)
[![License: MIT](https://img.shields.io/badge/лицензия-MIT-c99c6a)](LICENSE)

[English](README.md) | **Русский** | [Español](README.es.md)

Демо-сайт каталога сервиса проката автомобилей **carent** в Сочи. 90 автомобилей в 9 категориях, включая три флагмана Mercedes-Maybach (S 580, S 680, GLS 600), суточные и месячные тарифы, реалистичные 3D-модели в каждой карточке. Тёмная тема под эмблему бренда. Цены, контакты и условия вымышлены.

Демо: **https://wnselin.github.io/carRent/**

## Что внутри

- Главная: эмблема бренда, преимущества сервиса, популярные модели, категории, условия аренды, контакты, FAQ.
- Каталог: 90 позиций, фильтры по категории, коробке и цене, поиск и сортировка; фильтр категории живёт в URL.
- Страница автомобиля: интерактивная 3D-модель (вращение перетаскиванием), тарифы сутки/месяц, характеристики, залог, похожие машины.
- Собственная страница 404 с навигацией.
- Кнопки WhatsApp и Telegram - заглушки: показывают уведомление о демо-версии.

## Реалистичные 3D-модели

В каждой карточке настоящая модель автомобиля: 81 GLB-ассет под лицензией CC0 (свободная библиотека mint.gg), подобранных под тип кузова и цвет - седаны, хэтчбеки, кроссоверы, минивэны, маслкары-кабриолеты с открытым верхом, суперкары, лимузины и электрокары. Ассеты обработаны через gltf-transform: сжатие геометрии Draco и текстуры WebP 768px (~17 МБ всего, ~200 КБ на модель):

- карточки каталога получают снимки из одного общего WebGL-контекста, кэш по позиции, ленивая загрузка при скролле;
- на странице автомобиля работает живой viewer с инерцией и автоворотом, останавливается вне экрана и при `prefers-reduced-motion`;
- Three.js, GLTFLoader и Draco-декодер вынесены в ленивые чанки: страницы без 3D их не скачивают.

Кредиты: модели автомобилей - [mint.gg free 3D models](https://mint.gg/free-3d-models/category/cars), CC0 1.0.

## SEO

Уникальные title/description, canonical, Open Graph, JSON-LD (`AutoRental`, `ItemList`, `Product` с двумя `Offer`, `FAQPage`, `BreadcrumbList`), генерируемые `sitemap.xml` (92 URL) и `robots.txt`, семантическая вёрстка, `noindex` на 404.

## Стек

HTML, CSS, TypeScript, Three.js, Bun (сборка), GitHub Actions, GitHub Pages. Шрифт Golos Text (woff2-сабсеты, локально).

## Разработка

```bash
bun install
bun run typecheck   # строгая проверка типов
bun run build       # статический сайт в dist/
python3 -m http.server -d dist 8000
```

Скрипт сборки генерирует страницы из типизированных данных (`src/data/cars.ts`), собирает TS с code splitting, минифицирует CSS и создаёт SEO-файлы.

## Структура

```
src/
  data/cars.ts        90 позиций, категории, контакты
  three/              GLB-сцена, рендер превью, viewer
  common.ts           меню, тост, ленивые 3D-превью
  catalog.ts          фильтры, поиск, сортировка
  car-page.ts         логика страницы автомобиля + JSON-LD
  styles.css          дизайн-система
scripts/build.ts      генератор статического сайта
public/               логотип, фавикон, шрифты
.github/workflows/    деплой на Pages
```

## Инструменты разработки

Проект целиком разработан в [OpenCode](https://opencode.ai) на модели **Qwen4 Max**: каркас кодовой базы, пайплайн 3D-ассетов, тексты на трёх языках и настройка CI - работа агента под контролем собственного скилла `no-ai-slop` (лежит в `.opencode/skills/`), который запрещает шаблонный дизайн и пустые тексты.

## Лицензия

MIT. Логотип - часть демо, права на его использование не передаются.