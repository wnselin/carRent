import { CARS, CATEGORY_NAME, GEARBOX_NAME, CONTACTS, carName, formatPrice } from "./data/cars";
import { showToast } from "./common";

const id = new URLSearchParams(location.search).get("id");
const car = CARS.find((c) => c.id === id);

if (!car) {
  document.getElementById("car-found")!.hidden = true;
  document.getElementById("car-missing")!.hidden = false;
  document.title = "Позиция не найдена - carent";
} else {
  const c = car;
  const name = `${carName(c)} ${c.year}`;
  document.title = `${name} - аренда в Сочи от ${formatPrice(c.dayPrice)}/сутки - carent`;
  document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content =
    `Аренда ${name} в Сочи: ${formatPrice(c.dayPrice)} за сутки, ${formatPrice(c.monthPrice)} за месяц. ${GEARBOX_NAME[c.gearbox]}, ${c.seats} мест, залог ${formatPrice(c.deposit)}. Подача в аэропорт Адлер.`;
  document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href =
    `https://wnselin.github.io/carRent/car.html?id=${c.id}`;

  const set = (sel: string, text: string): void => {
    const el = document.querySelector(sel);
    if (el) el.textContent = text;
  };
  set("#crumb-cat", CATEGORY_NAME[c.category]);
  set("#crumb-car", carName(c));
  set("#car-title", name);
  set("#car-cat", CATEGORY_NAME[c.category]);
  set("#price-day", formatPrice(c.dayPrice));
  set("#price-month", formatPrice(c.monthPrice));
  set("#spec-year", String(c.year));
  set("#spec-gearbox", GEARBOX_NAME[c.gearbox]);
  set("#spec-seats", String(c.seats));
  set("#spec-deposit", formatPrice(c.deposit));
  set("#spec-cat", CATEGORY_NAME[c.category]);

  const crumbCat = document.getElementById("crumb-cat-link") as HTMLAnchorElement;
  crumbCat.href = `catalog.html?cat=${c.category}`;

  const bookBtn = document.getElementById("book") as HTMLButtonElement;
  bookBtn.addEventListener("click", () => {
    showToast(`Демо: заявка на ${name}. В рабочем сайте здесь форма брони`);
  });

  const tel = document.getElementById("car-tel") as HTMLAnchorElement;
  tel.href = CONTACTS.phoneHref;
  tel.textContent = CONTACTS.phone;

  // JSON-LD Product
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description: `Аренда ${name} в Сочи. ${GEARBOX_NAME[c.gearbox]}, ${c.seats} мест.`,
    category: CATEGORY_NAME[c.category],
    brand: { "@type": "Brand", name: c.brand },
    offers: [
      {
        "@type": "Offer",
        name: "Суточный тариф",
        price: c.dayPrice,
        priceCurrency: "RUB",
        availability: "https://schema.org/InStock",
        url: `https://wnselin.github.io/carRent/car.html?id=${c.id}`,
      },
      {
        "@type": "Offer",
        name: "Месячный тариф",
        price: c.monthPrice,
        priceCurrency: "RUB",
        availability: "https://schema.org/InStock",
      },
    ],
  };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(ld);
  document.head.appendChild(script);

  const host = document.getElementById("viewer")!;
  const viewerIO = new IntersectionObserver(async ([entry]) => {
    if (!entry?.isIntersecting) return;
    viewerIO.disconnect();
    try {
      const { mountViewer } = await import("./three/viewer");
      await mountViewer(host, c);
      host.classList.add("viewer-live");
    } catch {
      const img = document.createElement("img");
      img.src = `thumbs/${c.asset}.webp`;
      img.alt = `${name}, фото автомобиля`;
      host.replaceChildren(img);
    }
  });
  viewerIO.observe(host);

  // Similar cars: same category, other ids, up to 3
  const similar = CARS.filter((x) => x.category === c.category && x.id !== c.id).slice(0, 3);
  const simList = document.getElementById("similar") as HTMLUListElement;
  simList.innerHTML = similar
    .map(
      (x) => `<li class="car-card">
  <a class="car-card-link" href="car.html?id=${x.id}">
    <div class="thumb"><img src="thumbs/${x.asset}.webp" alt="${carName(x)} ${x.year}, фото автомобиля" width="560" height="360" loading="lazy" decoding="async"></div>
    <div class="car-card-body">
      <h3>${carName(x)}</h3>
      <p class="car-meta">${x.year} · ${GEARBOX_NAME[x.gearbox]}</p>
      <p class="car-price"><strong>${formatPrice(x.dayPrice)}</strong><span>/сутки</span></p>
      <p class="car-price-month">${formatPrice(x.monthPrice)}/месяц</p>
    </div>
  </a>
</li>`,
    )
    .join("");

  document.getElementById("similar-section")!.hidden = false;
}