import { CARS, CATEGORIES, CONTACTS, GEARBOX_NAME, POPULAR_IDS, carName, formatPrice } from "../src/data/cars";
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from "fs";

const SITE = "https://wnselin.github.io/carRent";
const DIST = "dist";

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync("public", DIST, { recursive: true });

// JS bundles: shared chunk splitting keeps three.js in its own lazy chunk
const build = await Bun.build({
  entrypoints: ["src/common.ts", "src/catalog.ts", "src/car-page.ts"],
  outdir: `${DIST}/js`,
  target: "browser",
  minify: true,
  splitting: true,
  naming: "[name].[ext]",
});
if (!build.success) {
  console.error(build.logs);
  process.exit(1);
}

const css = readFileSync("src/styles.css", "utf8");
await Bun.write(`${DIST}/css/styles.css`, minifyCss(css));

function minifyCss(s: string): string {
  return s
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const waIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/><path d="M8.8 9.2c.3 2.6 3.4 5.7 6 6l1.4-1.4-2-1.3-1 .7c-.9-.5-1.9-1.5-2.4-2.4l.7-1-1.3-2-1.4 1.4Z"/></svg>`;
const tgIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 4 3 11l5.5 2L10 19l3-3.5 4.5 3L21 4Z"/><path d="m8.5 13 8-6.5-6 8"/></svg>`;

function header(active: "index" | "catalog"): string {
  const cur = (p: string): string => (p === active ? ' aria-current="page"' : "");
  return `<a class="skip-link" href="#main">К содержанию</a>
<header class="site-header">
  <div class="wrap header-row">
    <a class="brand" href="index.html"><img src="assets/logo-96.png" alt="Логотип carent" width="44" height="44">carent</a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav">Меню</button>
    <nav class="site-nav" id="nav" aria-label="Основная навигация">
      <a href="index.html"${cur("index")}>Главная</a>
      <a href="catalog.html"${cur("catalog")}>Каталог</a>
      <a href="index.html#terms">Условия</a>
      <a href="index.html#contacts">Контакты</a>
    </nav>
    <a class="header-phone" href="${CONTACTS.phoneHref}">${CONTACTS.phone}</a>
  </div>
</header>`;
}

function footer(): string {
  const catLinks = CATEGORIES.slice(0, 5)
    .map((c) => `<li><a href="catalog.html?cat=${c.id}">${c.name}</a></li>`)
    .join("");
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <div class="footer-brand"><img src="assets/logo-96.png" alt="" width="40" height="40">carent</div>
        <p class="footer-note">Прокат автомобилей в Сочи. Демо-сайт: данные, цены и контакты вымышлены.</p>
      </div>
      <div class="footer-col">
        <h3>Каталог</h3>
        <ul>${catLinks}<li><a href="catalog.html">Все 90 автомобилей</a></li></ul>
      </div>
      <div class="footer-col">
        <h3>Контакты</h3>
        <ul>
          <li><a href="${CONTACTS.phoneHref}">${CONTACTS.phone}</a></li>
          <li>${CONTACTS.address}</li>
          <li>${CONTACTS.hours}</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>carent, 2026. Демо-проект</span>
      <span>Сочи - Адлер - Красная Поляна</span>
      <span>by <a href="https://github.com/wnselin" rel="author">wnselin</a></span>
    </div>
  </div>
</footer>`;
}

interface PageOpts {
  file: string;
  title: string;
  description: string;
  canonical: string;
  body: string;
  scripts: string[];
  jsonLd?: object[];
  noindex?: boolean;
  ogImage?: string;
}

function page(o: PageOpts): void {
  const ld = (o.jsonLd ?? [])
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`)
    .join("\n");
  const scripts = o.scripts.map((s) => `<script type="module" src="js/${s}"></script>`).join("\n");
  const html = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
${o.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
<link rel="canonical" href="${o.canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="carent">
<meta property="og:locale" content="ru_RU">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${o.canonical}">
<meta property="og:image" content="${o.ogImage ?? `${SITE}/assets/icon-512.png`}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#171310">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="preload" href="fonts/golos-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/golos-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/styles.css">
${ld}
</head>
<body>
${o.body}
${scripts}
</body>
</html>
`;
  writeFileSync(`${DIST}/${o.file}`, html);
}

function carCard(id: string): string {
  const c = CARS.find((x) => x.id === id)!;
  return `<li class="car-card">
  <a class="car-card-link" href="car.html?id=${c.id}">
    <div class="thumb"><img src="thumbs/${c.asset}.webp" alt="${esc(carName(c))} ${c.year}, фото автомобиля" width="560" height="360" loading="lazy" decoding="async"></div>
    <div class="car-card-body">
      <h3>${esc(carName(c))}</h3>
      <p class="car-meta">${c.year} · ${GEARBOX_NAME[c.gearbox]} · ${c.seats} мест</p>
      <p class="car-price"><strong>${formatPrice(c.dayPrice)}</strong><span>/сутки</span></p>
      <p class="car-price-month">${formatPrice(c.monthPrice)}/месяц</p>
    </div>
  </a>
</li>`;
}

const businessLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  name: "carent",
  description: "Прокат автомобилей в Сочи: 90 автомобилей от эконома до люкса, суточная и месячная аренда, подача в аэропорт Адлер.",
  url: SITE + "/",
  telephone: "+70000000000",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Сочи",
    streetAddress: "ул. Навагинская, 9",
    addressCountry: "RU",
  },
  openingHours: "Mo-Su 08:00-22:00",
  priceRange: "2300-60000 RUB",
  areaServed: ["Сочи", "Адлер", "Красная Поляна"],
  image: `${SITE}/assets/icon-512.png`,
};

// ---------- index ----------
const popularCards = POPULAR_IDS.map(carCard).join("\n");
const catRows = CATEGORIES.map(
  (c) =>
    `<a href="catalog.html?cat=${c.id}"><span class="cat-name">${c.name}</span><span class="cat-hint">${CARS.filter((x) => x.category === c.id).length} авто · ${c.hint}</span></a>`,
).join("\n");

const indexBody = `${header("index")}
<main id="main">
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <h1>Прокат автомобилей в Сочи</h1>
      <p class="hero-lead">90 автомобилей в наличии: от Lada Granta за 2 300 ₽ до Rolls-Royce Ghost и трёх Maybach. Суточная и месячная аренда, подача в аэропорт Адлер за 20 минут.</p>
      <div class="hero-actions">
        <a class="btn" href="catalog.html">Выбрать автомобиль</a>
        <a class="btn btn-line" href="${CONTACTS.phoneHref}">Позвонить</a>
      </div>
      <p class="hero-note">Договор за 15 минут. Залог от 10 000 ₽, возвращается при сдаче.</p>
    </div>
    <img class="hero-logo" src="assets/logo-mark.png" alt="Эмблема carent: серпантин у моря на закате" width="320" height="320" fetchpriority="high">
  </div>
</section>

<section class="section section-rule" id="advantages">
  <div class="wrap">
    <div class="section-head"><h2>Почему carent</h2></div>
    <ul class="adv-list">
      <li>
        <h3>Подача за 20 минут</h3>
        <p>В аэропорту Адлер машина ждёт у терминала к моменту выхода с багажом. По Сочи и Сириусу доставляем по адресу в течение часа, ночью - по договорённости.</p>
      </li>
      <li>
        <h3>Цена в договоре окончательная</h3>
        <p>Страховка, мойка и сезонные шины включены в тариф. Доплата только за топливо и платные парковки.</p>
      </li>
      <li>
        <h3>Месяц выгоднее на 27%</h3>
        <p>Месячный тариф считается как 22 суточных. Kia Rio на месяц стоит 62 000 ₽ вместо 84 000 ₽ посуточно.</p>
      </li>
      <li>
        <h3>Серпантины и Красная Поляна</h3>
        <p>Кроссоверы и внедорожники обслужены к горным дорогам: проверенные тормоза, зимняя резина с ноября по апрель. Цепи выдаём бесплатно.</p>
      </li>
      <li>
        <h3>Замена при поломке</h3>
        <p>Если машина сломалась не по вине арендатора, привозим замену того же класса в течение двух часов по Большому Сочи.</p>
      </li>
      <li>
        <h3>Без скрытых лимитов</h3>
        <p>Пробег 300 км в сутки, сверх лимита 8 ₽/км. Для месячной аренды - 6 000 км без доплат. Второй водитель в договоре бесплатно.</p>
      </li>
    </ul>
  </div>
</section>

<section class="section section-rule" id="popular">
  <div class="wrap">
    <div class="section-head">
      <h2>Часто берут в Сочи</h2>
      <a class="section-link" href="catalog.html">Весь каталог - 90 авто</a>
    </div>
    <ul class="car-grid">
${popularCards}
    </ul>
  </div>
</section>

<section class="section section-rule" id="categories">
  <div class="wrap">
    <div class="section-head"><h2>Категории</h2></div>
    <div class="cat-table">
${catRows}
    </div>
  </div>
</section>

<section class="section section-rule" id="terms">
  <div class="wrap">
    <div class="section-head"><h2>Условия аренды</h2></div>
    <table class="terms">
      <tr><th scope="row">Документы</th><td>Паспорт и водительское удостоверение. Стаж от 2 лет, возраст от 21 года. Для спорта и люкса - стаж от 5 лет.</td></tr>
      <tr><th scope="row">Залог</th><td>10 000 ₽ для эконома и комфорта, 30 000 ₽ для бизнеса и минивэнов, 50 000 ₽ для спорта и люкса. Возврат в день сдачи.</td></tr>
      <tr><th scope="row">Пробег</th><td>300 км/сутки, далее 8 ₽/км. Месячный тариф - 6 000 км включено.</td></tr>
      <tr><th scope="row">Топливо</th><td>Выдаём с полным баком, принимать нужно тоже с полным.</td></tr>
      <tr><th scope="row">Границы поездок</th><td>Краснодарский край и Абхазия без доплат. Дальние поездки согласуются при бронировании.</td></tr>
      <tr><th scope="row">Оплата</th><td>Наличные, карта, перевод. Аренда оплачивается при получении, залог - отдельно.</td></tr>
    </table>
  </div>
</section>

<section class="section section-rule" id="contacts">
  <div class="wrap">
    <div class="section-head"><h2>Контакты</h2></div>
    <div class="contacts-grid">
      <div>
        <a class="contact-phone" href="${CONTACTS.phoneHref}">${CONTACTS.phone}</a>
        <p>Звоните с 08:00 до 22:00, заявки на выдачу в аэропорту принимаем круглосуточно.</p>
        <div class="messengers">
          <a class="msg-btn" href="#" data-stub>${waIcon}WhatsApp</a>
          <a class="msg-btn" href="#" data-stub>${tgIcon}Telegram</a>
        </div>
        <p class="hero-note">Кнопки мессенджеров в демо-версии не активны.</p>
      </div>
      <ul class="contact-facts">
        <li><strong>Офис:</strong> ${CONTACTS.address}</li>
        <li><strong>Часы:</strong> ${CONTACTS.hours.toLowerCase()}</li>
        <li><strong>Аэропорт:</strong> выдача в Адлере круглосуточно, встреча с табличкой</li>
        <li><strong>Зона подачи:</strong> Сочи, Адлер, Сириус, Красная Поляна</li>
      </ul>
    </div>
  </div>
</section>

<section class="section section-rule" id="faq">
  <div class="wrap">
    <div class="section-head"><h2>Вопросы об аренде</h2></div>
    <div class="faq">
      <details>
        <summary>Можно ли уехать в Абхазию?</summary>
        <p>Да, все автомобили допускаются в Абхазию без доплат. Сообщите маршрут при бронировании - подготовим документы для границы.</p>
      </details>
      <details>
        <summary>Что нужно для аренды на месяц?</summary>
        <p>Те же документы, что и посуточно. Месячный тариф оплачивается целиком при получении, залог не меняется. Обслуживание и мойка за наш счёт.</p>
      </details>
      <details>
        <summary>Выдаёте ли детские кресла?</summary>
        <p>Да, кресло или бустер - 200 ₽/сутки, бесплатно при аренде от недели. Укажите возраст ребёнка при заказе.</p>
      </details>
      <details>
        <summary>Работаете ли зимой в Красной Поляне?</summary>
        <p>С ноября по апрель все машины на зимней резине. Для подъёмников выдаём цепи противоскольжения без доплаты.</p>
      </details>
      <details>
        <summary>Что при ДТП?</summary>
        <p>Все машины застрахованы. Ответственность арендатора ограничена залогом, если он не был пьян и не нарушил условия договора.</p>
      </details>
    </div>
  </div>
</section>
</main>
${footer()}`;

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    ["Можно ли уехать в Абхазию?", "Да, все автомобили допускаются в Абхазию без доплат. Сообщите маршрут при бронировании - подготовим документы для границы."],
    ["Что нужно для аренды на месяц?", "Те же документы, что и посуточно. Месячный тариф оплачивается целиком при получении, залог не меняется."],
    ["Выдаёте ли детские кресла?", "Да, кресло или бустер - 200 ₽/сутки, бесплатно при аренде от недели."],
    ["Работаете ли зимой в Красной Поляне?", "С ноября по апрель все машины на зимней резине, цепи противоскольжения бесплатно."],
    ["Что при ДТП?", "Все машины застрахованы. Ответственность арендатора ограничена залогом при соблюдении условий договора."],
  ].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

page({
  file: "index.html",
  title: "carent - прокат автомобилей в Сочи, 90 авто от 2 300 ₽/сутки",
  description: "Аренда авто в Сочи без скрытых доплат: эконом, кроссоверы, минивэны, кабриолеты и люкс. Подача в аэропорт Адлер за 20 минут, месячные тарифы со скидкой 27%.",
  canonical: SITE + "/",
  body: indexBody,
  scripts: ["common.js"],
  jsonLd: [businessLd, faqLd],
});

// ---------- catalog ----------
const allCards = CARS.map((c) => carCard(c.id)).join("\n");
const catRadios = CATEGORIES.map(
  (c) => `<label><input type="radio" name="cat" value="${c.id}"> ${c.name}</label>`,
).join("\n");

const catalogBody = `${header("catalog")}
<main id="main">
<div class="wrap">
  <nav class="crumbs" aria-label="Хлебные крошки"><ol><li><a href="index.html">Главная</a></li><li aria-current="page">Каталог</li></ol></nav>
  <section class="section" style="padding-top:20px">
    <h1>Каталог автомобилей</h1>
    <p class="hero-lead">Все 90 машин парка carent. Цены за сутки и за месяц, залог указан на странице автомобиля.</p>
    <div class="catalog-layout">
      <form class="filters" id="filters" aria-label="Фильтры каталога">
        <fieldset>
          <legend>Поиск</legend>
          <input type="search" id="search" placeholder="Марка или модель" aria-label="Поиск по марке и модели">
        </fieldset>
        <fieldset>
          <legend>Категория</legend>
          <label><input type="radio" name="cat" value="" checked> Все</label>
${catRadios}
        </fieldset>
        <fieldset>
          <legend>Коробка</legend>
          <label><input type="radio" name="gearbox" value="" checked> Любая</label>
          <label><input type="radio" name="gearbox" value="AT"> Автомат</label>
          <label><input type="radio" name="gearbox" value="MT"> Механика</label>
          <label><input type="radio" name="gearbox" value="CVT"> Вариатор</label>
          <label><input type="radio" name="gearbox" value="Robot"> Робот</label>
        </fieldset>
        <fieldset>
          <legend>Цена до</legend>
          <input type="range" name="price" min="2300" max="60000" step="100" value="60000" aria-label="Максимальная цена за сутки">
          <output class="price-out" id="price-out">60 000 ₽</output>
        </fieldset>
        <button type="reset" class="btn btn-line">Сбросить фильтры</button>
      </form>
      <div>
        <div class="catalog-toolbar">
          <p class="result-line">Найдено: <span id="result-count">90</span></p>
          <label>Сортировка
            <select id="sort">
              <option value="name">По названию</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="year-desc">Сначала новее</option>
            </select>
          </label>
        </div>
        <p id="empty-state" hidden>По этим фильтрам машин нет. Сбросьте фильтры или позвоните - подберём замену.</p>
        <ul class="car-grid" id="car-list">
${allCards}
        </ul>
      </div>
    </div>
  </section>
</div>
</main>
${footer()}`;

const catalogLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Каталог автомобилей carent в Сочи",
  numberOfItems: CARS.length,
  itemListElement: CARS.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE}/car.html?id=${c.id}`,
    name: `${carName(c)} ${c.year}`,
  })),
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: SITE + "/" },
    { "@type": "ListItem", position: 2, name: "Каталог", item: `${SITE}/catalog.html` },
  ],
};

page({
  file: "catalog.html",
  title: "Каталог - 90 автомобилей в аренду в Сочи - carent",
  description: "Каталог проката carent: эконом от 2 300 ₽, кроссоверы, минивэны на 7-9 мест, кабриолеты, люкс и электромобили. Фильтры по цене, коробке и категории.",
  canonical: `${SITE}/catalog.html`,
  body: catalogBody,
  scripts: ["common.js", "catalog.js"],
  jsonLd: [catalogLd, breadcrumbLd, businessLd],
});

// ---------- car page (template filled client-side per ?id=) ----------
const carBody = `${header("catalog")}
<main id="main">
<div class="wrap">
  <div id="car-found">
    <nav class="crumbs" aria-label="Хлебные крошки"><ol>
      <li><a href="index.html">Главная</a></li>
      <li><a href="catalog.html" id="crumb-cat-link"><span id="crumb-cat">Каталог</span></a></li>
      <li aria-current="page"><span id="crumb-car"></span></li>
    </ol></nav>
    <div class="car-layout">
      <div>
        <div class="viewer" id="viewer">Загружаем 3D-модель</div>
        <p class="viewer-hint">Модель показывает класс автомобиля, а не точную комплектацию. Вращайте перетаскиванием; цвет уточняйте при бронировании.</p>
        <section class="section" style="padding:28px 0 0">
          <h2>Характеристики</h2>
          <table class="spec-table">
            <tr><th scope="row">Год выпуска</th><td id="spec-year"></td></tr>
            <tr><th scope="row">Коробка передач</th><td id="spec-gearbox"></td></tr>
            <tr><th scope="row">Мест</th><td id="spec-seats"></td></tr>
            <tr><th scope="row">Категория</th><td id="spec-cat"></td></tr>
            <tr><th scope="row">Залог</th><td id="spec-deposit"></td></tr>
          </table>
        </section>
      </div>
      <div>
        <h1 id="car-title" style="font-size:30px"></h1>
        <p class="car-meta" id="car-cat"></p>
        <div class="tariff-box">
          <div class="tariff-row"><span class="t-label">Сутки</span><span class="t-price"><span id="price-day"></span><small> /сутки</small></span></div>
          <div class="tariff-row"><span class="t-label">Месяц</span><span class="t-price"><span id="price-month"></span><small> /месяц</small></span></div>
          <div class="car-actions">
            <button class="btn" id="book">Забронировать</button>
            <a class="btn btn-line" id="car-tel" href="#">Позвонить</a>
          </div>
          <p class="hero-note" style="margin-bottom:0">В тариф включены страховка, мойка и сезонные шины. Пробег 300 км/сутки.</p>
        </div>
        <div class="messengers">
          <a class="msg-btn" href="#" data-stub>${waIcon}WhatsApp</a>
          <a class="msg-btn" href="#" data-stub>${tgIcon}Telegram</a>
        </div>
      </div>
    </div>
    <section class="section" id="similar-section" hidden>
      <div class="section-head"><h2>Похожие в этой категории</h2></div>
      <ul class="car-grid" id="similar"></ul>
    </section>
  </div>
  <div id="car-missing" hidden>
    <div class="notfound">
      <h1>Такой машины в парке нет</h1>
      <p>Возможно, позиция уже сдана или ссылка устарела. В каталоге 90 актуальных автомобилей.</p>
      <div class="notfound-links">
        <a class="btn" href="catalog.html">Открыть каталог</a>
        <a class="btn btn-line" href="index.html">На главную</a>
      </div>
    </div>
  </div>
</div>
</main>
${footer()}`;

page({
  file: "car.html",
  title: "Аренда автомобиля в Сочи - carent",
  description: "Страница автомобиля парка carent: суточный и месячный тариф, характеристики, залог, 3D-модель.",
  canonical: `${SITE}/car.html`,
  body: carBody,
  scripts: ["common.js", "car-page.js"],
  jsonLd: [breadcrumbLd],
});

// ---------- 404 ----------
const notFoundBody = `${header("index")}
<main id="main">
<div class="wrap">
  <div class="notfound">
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1>Страница не найдена</h1>
    <p>Адрес не существует или был перенесён. Каталог и контакты на месте:</p>
    <div class="notfound-links">
      <a class="btn" href="catalog.html">Каталог автомобилей</a>
      <a class="btn btn-line" href="index.html">Главная</a>
      <a class="btn btn-line" href="index.html#contacts">Контакты</a>
    </div>
  </div>
</div>
</main>
${footer()}`;

page({
  file: "404.html",
  title: "404 - страница не найдена - carent",
  description: "Страница не найдена. Вернитесь в каталог проката автомобилей carent в Сочи или на главную.",
  canonical: `${SITE}/404.html`,
  body: notFoundBody,
  scripts: ["common.js"],
  noindex: true,
});

// ---------- SEO files ----------
const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${SITE}/`, priority: "1.0" },
  { loc: `${SITE}/catalog.html`, priority: "0.9" },
  ...CARS.map((c) => ({ loc: `${SITE}/car.html?id=${c.id}`, priority: "0.7" })),
];
writeFileSync(
  `${DIST}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`)
    .join("\n")}\n</urlset>\n`,
);
writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(`${DIST}/.nojekyll`, "");

console.log(`built: ${CARS.length} cars, ${urls.length} sitemap urls`);