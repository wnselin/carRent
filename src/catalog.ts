import { CARS, GEARBOX_NAME, carName, formatPrice, type Category } from "./data/cars";

const list = document.getElementById("car-list") as HTMLUListElement;
const countEl = document.getElementById("result-count") as HTMLSpanElement;
const emptyEl = document.getElementById("empty-state") as HTMLParagraphElement;
const form = document.getElementById("filters") as HTMLFormElement;
const sortSel = document.getElementById("sort") as HTMLSelectElement;
const searchInput = document.getElementById("search") as HTMLInputElement;
const priceInput = form.elements.namedItem("price") as HTMLInputElement;
const priceOut = document.getElementById("price-out") as HTMLOutputElement;

const params = new URLSearchParams(location.search);
const initialCat = params.get("cat");
if (initialCat) {
  const radio = form.querySelector<HTMLInputElement>(`input[name="cat"][value="${CSS.escape(initialCat)}"]`);
  if (radio) radio.checked = true;
}

function cardHTML(id: string): string {
  const c = CARS.find((x) => x.id === id)!;
  return `<li class="car-card">
  <a class="car-card-link" href="car.html?id=${c.id}">
    <div class="thumb"><img src="thumbs/${c.asset}.webp" alt="${carName(c)} ${c.year}, фото автомобиля" width="560" height="360" loading="lazy" decoding="async"></div>
    <div class="car-card-body">
      <h3>${carName(c)}</h3>
      <p class="car-meta">${c.year} · ${GEARBOX_NAME[c.gearbox]} · ${c.seats} мест</p>
      <p class="car-price"><strong>${formatPrice(c.dayPrice)}</strong><span>/сутки</span></p>
      <p class="car-price-month">${formatPrice(c.monthPrice)}/месяц</p>
    </div>
  </a>
</li>`;
}

function apply(): void {
  const cat = (form.elements.namedItem("cat") as RadioNodeList).value as Category | "";
  const gearbox = (form.elements.namedItem("gearbox") as RadioNodeList).value;
  const maxPrice = Number(priceInput.value);
  const q = searchInput.value.trim().toLowerCase();

  const rows = CARS.filter(
    (c) =>
      (!cat || c.category === cat) &&
      (!gearbox || c.gearbox === gearbox) &&
      c.dayPrice <= maxPrice &&
      (!q || carName(c).toLowerCase().includes(q)),
  ).sort((a, b) =>
    sortSel.value === "price-asc" ? a.dayPrice - b.dayPrice
    : sortSel.value === "price-desc" ? b.dayPrice - a.dayPrice
    : sortSel.value === "year-desc" ? b.year - a.year
    : carName(a).localeCompare(carName(b), "ru"),
  );

  list.innerHTML = rows.map((c) => cardHTML(c.id)).join("");
  countEl.textContent = String(rows.length);
  emptyEl.hidden = rows.length > 0;
  list.hidden = rows.length === 0;

  const url = new URL(location.href);
  url.search = "";
  if (cat) url.searchParams.set("cat", cat);
  history.replaceState(null, "", url);
}

form.addEventListener("change", apply);
searchInput.addEventListener("input", apply);
sortSel.addEventListener("change", apply);
form.addEventListener("reset", () => requestAnimationFrame(() => {
  priceOut.textContent = formatPrice(Number(priceInput.value));
  apply();
}));
priceInput.addEventListener("input", () => {
  priceOut.textContent = formatPrice(Number(priceInput.value));
});

apply();