export type Category =
  | "economy"
  | "hatchback"
  | "comfort"
  | "business"
  | "suv"
  | "minivan"
  | "sport"
  | "luxury"
  | "electric";

export type Body = "sedan" | "hatch" | "suv" | "minivan" | "sport" | "cabrio" | "wagon";

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: Category;
  body: Body;
  gearbox: "AT" | "MT" | "CVT" | "Robot";
  seats: number;
  dayPrice: number;
  monthPrice: number;
  color: string;
  deposit: number;
}

export const CATEGORIES: { id: Category; name: string; hint: string }[] = [
  { id: "economy", name: "Эконом", hint: "от 2 300 ₽/сутки" },
  { id: "hatchback", name: "Хэтчбеки", hint: "от 2 500 ₽/сутки" },
  { id: "comfort", name: "Комфорт", hint: "от 3 500 ₽/сутки" },
  { id: "business", name: "Бизнес", hint: "от 6 000 ₽/сутки" },
  { id: "suv", name: "Кроссоверы и внедорожники", hint: "от 3 800 ₽/сутки" },
  { id: "minivan", name: "Минивэны", hint: "от 6 500 ₽/сутки" },
  { id: "sport", name: "Спорт и кабриолеты", hint: "от 10 000 ₽/сутки" },
  { id: "luxury", name: "Люкс", hint: "от 15 000 ₽/сутки" },
  { id: "electric", name: "Электро", hint: "от 4 500 ₽/сутки" },
];

export const CATEGORY_NAME: Record<Category, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.name]),
) as Record<Category, string>;

export const GEARBOX_NAME: Record<Car["gearbox"], string> = {
  AT: "Автомат",
  MT: "Механика",
  CVT: "Вариатор",
  Robot: "Робот",
};

const PALETTE = {
  white: "#e8e6e1",
  black: "#23211e",
  silver: "#b9bcbf",
  grey: "#6f7377",
  blue: "#2e4a68",
  red: "#8e2f2a",
  sand: "#c9a878",
  green: "#3d4f42",
};

function car(
  id: string,
  brand: string,
  model: string,
  year: number,
  category: Category,
  body: Body,
  gearbox: Car["gearbox"],
  seats: number,
  dayPrice: number,
  color: string,
): Car {
  return {
    id,
    brand,
    model,
    year,
    category,
    body,
    gearbox,
    seats,
    dayPrice,
    monthPrice: Math.round((dayPrice * 22) / 1000) * 1000,
    color,
    deposit: category === "luxury" || category === "sport" ? 50000 : dayPrice >= 6000 ? 30000 : 10000,
  };
}

export const CARS: Car[] = [
  // Эконом
  car("rio-2022", "Kia", "Rio", 2022, "economy", "sedan", "AT", 5, 2600, PALETTE.white),
  car("rio-2023", "Kia", "Rio", 2023, "economy", "sedan", "AT", 5, 2800, PALETTE.silver),
  car("solaris-2022", "Hyundai", "Solaris", 2022, "economy", "sedan", "AT", 5, 2600, PALETTE.blue),
  car("solaris-2023", "Hyundai", "Solaris", 2023, "economy", "sedan", "MT", 5, 2400, PALETTE.white),
  car("granta-2023", "Lada", "Granta", 2023, "economy", "sedan", "MT", 5, 2300, PALETTE.white),
  car("granta-2024", "Lada", "Granta", 2024, "economy", "sedan", "MT", 5, 2500, PALETTE.silver),
  car("vesta-2023", "Lada", "Vesta", 2023, "economy", "sedan", "MT", 5, 2700, PALETTE.grey),
  car("vesta-2024", "Lada", "Vesta", 2024, "economy", "sedan", "AT", 5, 3000, PALETTE.white),
  car("logan-2022", "Renault", "Logan", 2022, "economy", "sedan", "MT", 5, 2400, PALETTE.silver),
  car("polo-2022", "Volkswagen", "Polo", 2022, "economy", "sedan", "AT", 5, 2900, PALETTE.white),

  // Хэтчбеки
  car("i20-2022", "Hyundai", "i20", 2022, "hatchback", "hatch", "AT", 5, 2700, PALETTE.red),
  car("rio-x-2022", "Kia", "Rio X", 2022, "hatchback", "hatch", "AT", 5, 2800, PALETTE.sand),
  car("sandero-2022", "Renault", "Sandero", 2022, "hatchback", "hatch", "MT", 5, 2500, PALETTE.white),
  car("swift-2023", "Suzuki", "Swift", 2023, "hatchback", "hatch", "AT", 5, 2700, PALETTE.blue),
  car("polo-h-2022", "Volkswagen", "Polo", 2022, "hatchback", "hatch", "Robot", 5, 2900, PALETTE.silver),
  car("i30-2022", "Hyundai", "i30", 2022, "hatchback", "hatch", "AT", 5, 3100, PALETTE.grey),
  car("ceed-2022", "Kia", "Ceed", 2022, "hatchback", "hatch", "AT", 5, 3200, PALETTE.white),
  car("golf-2022", "Volkswagen", "Golf", 2022, "hatchback", "hatch", "Robot", 5, 3400, PALETTE.blue),
  car("focus-2021", "Ford", "Focus", 2021, "hatchback", "hatch", "AT", 5, 2800, PALETTE.silver),
  car("mini-2023", "MINI", "Cooper", 2023, "hatchback", "hatch", "AT", 4, 5500, PALETTE.green),

  // Комфорт
  car("cerato-2022", "Kia", "Cerato", 2022, "comfort", "sedan", "AT", 5, 3500, PALETTE.white),
  car("elantra-2023", "Hyundai", "Elantra", 2023, "comfort", "sedan", "AT", 5, 3700, PALETTE.silver),
  car("octavia-2022", "Skoda", "Octavia", 2022, "comfort", "sedan", "Robot", 5, 3800, PALETTE.grey),
  car("corolla-2022", "Toyota", "Corolla", 2022, "comfort", "sedan", "CVT", 5, 3900, PALETTE.white),
  car("k5-2023", "Kia", "K5", 2023, "comfort", "sedan", "AT", 5, 4500, PALETTE.black),
  car("sonata-2022", "Hyundai", "Sonata", 2022, "comfort", "sedan", "AT", 5, 4300, PALETTE.blue),
  car("camry-2022", "Toyota", "Camry", 2022, "comfort", "sedan", "AT", 5, 5000, PALETTE.black),
  car("camry-2024", "Toyota", "Camry", 2024, "comfort", "sedan", "AT", 5, 6000, PALETTE.white),
  car("mazda6-2022", "Mazda", "6", 2022, "comfort", "sedan", "AT", 5, 4200, PALETTE.red),
  car("changan-uni-v-2023", "Changan", "UNI-V", 2023, "comfort", "sedan", "Robot", 5, 3800, PALETTE.grey),

  // Бизнес
  car("genesis-g70-2022", "Genesis", "G70", 2022, "business", "sedan", "AT", 5, 6500, PALETTE.black),
  car("genesis-g80-2023", "Genesis", "G80", 2023, "business", "sedan", "AT", 5, 8500, PALETTE.black),
  car("bmw-520-2022", "BMW", "520i", 2022, "business", "sedan", "AT", 5, 8000, PALETTE.black),
  car("bmw-530-2023", "BMW", "530i", 2023, "business", "sedan", "AT", 5, 9500, PALETTE.blue),
  car("mb-e200-2022", "Mercedes-Benz", "E 200", 2022, "business", "sedan", "AT", 5, 9000, PALETTE.silver),
  car("mb-e300-2023", "Mercedes-Benz", "E 300", 2023, "business", "sedan", "AT", 5, 10500, PALETTE.black),
  car("audi-a6-2022", "Audi", "A6", 2022, "business", "sedan", "Robot", 5, 8500, PALETTE.grey),
  car("audi-a6-2023", "Audi", "A6", 2023, "business", "sedan", "Robot", 5, 9500, PALETTE.white),
  car("lexus-es-2022", "Lexus", "ES 250", 2022, "business", "sedan", "AT", 5, 8000, PALETTE.white),
  car("volvo-s90-2022", "Volvo", "S90", 2022, "business", "sedan", "AT", 5, 7500, PALETTE.blue),

  // Кроссоверы и внедорожники
  car("creta-2023", "Hyundai", "Creta", 2023, "suv", "suv", "AT", 5, 4000, PALETTE.white),
  car("creta-2024", "Hyundai", "Creta", 2024, "suv", "suv", "AT", 5, 4400, PALETTE.grey),
  car("duster-2022", "Renault", "Duster", 2022, "suv", "suv", "MT", 5, 3800, PALETTE.sand),
  car("rav4-2022", "Toyota", "RAV4", 2022, "suv", "suv", "CVT", 5, 5500, PALETTE.white),
  car("rav4-2024", "Toyota", "RAV4", 2024, "suv", "suv", "CVT", 5, 6500, PALETTE.green),
  car("sportage-2023", "Kia", "Sportage", 2023, "suv", "suv", "AT", 5, 5500, PALETTE.silver),
  car("tucson-2023", "Hyundai", "Tucson", 2023, "suv", "suv", "AT", 5, 5300, PALETTE.blue),
  car("xtrail-2022", "Nissan", "X-Trail", 2022, "suv", "suv", "CVT", 5, 5000, PALETTE.grey),
  car("prado-2022", "Toyota", "Land Cruiser Prado", 2022, "suv", "suv", "AT", 7, 9000, PALETTE.black),
  car("lc300-2023", "Toyota", "Land Cruiser 300", 2023, "suv", "suv", "AT", 7, 15000, PALETTE.white),

  // Минивэны
  car("carnival-2022", "Kia", "Carnival", 2022, "minivan", "minivan", "AT", 8, 7500, PALETTE.silver),
  car("carnival-2024", "Kia", "Carnival", 2024, "minivan", "minivan", "AT", 8, 9500, PALETTE.black),
  car("staria-2023", "Hyundai", "Staria", 2023, "minivan", "minivan", "AT", 9, 8500, PALETTE.white),
  car("alphard-2022", "Toyota", "Alphard", 2022, "minivan", "minivan", "AT", 7, 12000, PALETTE.black),
  car("alphard-2024", "Toyota", "Alphard", 2024, "minivan", "minivan", "AT", 7, 15000, PALETTE.white),
  car("sienna-2022", "Toyota", "Sienna", 2022, "minivan", "minivan", "CVT", 8, 9000, PALETTE.silver),
  car("odyssey-2022", "Honda", "Odyssey", 2022, "minivan", "minivan", "CVT", 7, 7000, PALETTE.grey),
  car("serena-2022", "Nissan", "Serena", 2022, "minivan", "minivan", "CVT", 8, 6500, PALETTE.white),
  car("vclass-2022", "Mercedes-Benz", "V-класс", 2022, "minivan", "minivan", "AT", 7, 13000, PALETTE.black),
  car("traveller-2023", "Peugeot", "Traveller", 2023, "minivan", "minivan", "AT", 8, 7000, PALETTE.silver),

  // Спорт и кабриолеты
  car("mustang-2022", "Ford", "Mustang", 2022, "sport", "sport", "AT", 4, 10000, PALETTE.red),
  car("mustang-cab-2022", "Ford", "Mustang Cabrio", 2022, "sport", "cabrio", "AT", 4, 11000, PALETTE.blue),
  car("camaro-2021", "Chevrolet", "Camaro", 2021, "sport", "sport", "AT", 4, 10500, PALETTE.sand),
  car("911-2022", "Porsche", "911 Carrera", 2022, "sport", "sport", "Robot", 4, 22000, PALETTE.silver),
  car("718-2022", "Porsche", "718 Boxster", 2022, "sport", "cabrio", "Robot", 2, 14000, PALETTE.white),
  car("z4-2022", "BMW", "Z4", 2022, "sport", "cabrio", "AT", 2, 12000, PALETTE.blue),
  car("cclass-cab-2022", "Mercedes-Benz", "C-класс Cabrio", 2022, "sport", "cabrio", "AT", 4, 11500, PALETTE.silver),
  car("430i-cab-2022", "BMW", "430i Cabrio", 2022, "sport", "cabrio", "AT", 4, 11000, PALETTE.white),
  car("supra-2022", "Toyota", "GR Supra", 2022, "sport", "sport", "AT", 2, 13000, PALETTE.red),
  car("m4-2023", "BMW", "M4", 2023, "sport", "sport", "AT", 4, 18000, PALETTE.green),

  // Люкс
  car("sclass-2022", "Mercedes-Benz", "S 450", 2022, "luxury", "sedan", "AT", 5, 18000, PALETTE.black),
  car("sclass-2024", "Mercedes-Benz", "S 500", 2024, "luxury", "sedan", "AT", 5, 24000, PALETTE.black),
  car("maybach-2023", "Mercedes-Maybach", "S 580", 2023, "luxury", "sedan", "AT", 4, 30000, PALETTE.black),
  car("maybach-s680-2024", "Mercedes-Maybach", "S 680", 2024, "luxury", "sedan", "AT", 4, 40000, PALETTE.black),
  car("maybach-gls600-2023", "Mercedes-Maybach", "GLS 600", 2023, "luxury", "suv", "AT", 5, 35000, PALETTE.black),
  car("7series-2022", "BMW", "740Li", 2022, "luxury", "sedan", "AT", 5, 16000, PALETTE.black),
  car("7series-2024", "BMW", "760i", 2024, "luxury", "sedan", "AT", 5, 22000, PALETTE.grey),
  car("a8-2022", "Audi", "A8 L", 2022, "luxury", "sedan", "AT", 5, 15000, PALETTE.black),
  car("panamera-2023", "Porsche", "Panamera", 2023, "luxury", "sedan", "Robot", 4, 17000, PALETTE.silver),
  car("rr-ghost-2022", "Rolls-Royce", "Ghost", 2022, "luxury", "sedan", "AT", 5, 60000, PALETTE.white),

  // Электро
  car("model3-2023", "Tesla", "Model 3", 2023, "electric", "sedan", "AT", 5, 7000, PALETTE.white),
  car("modely-2023", "Tesla", "Model Y", 2023, "electric", "suv", "AT", 5, 8000, PALETTE.blue),
  car("zeekr001-2024", "Zeekr", "001", 2024, "electric", "wagon", "AT", 5, 9000, PALETTE.grey),
  car("zeekr007-2024", "Zeekr", "007", 2024, "electric", "sedan", "AT", 5, 8000, PALETTE.silver),
  car("li-l7-2024", "Li", "L7", 2024, "electric", "suv", "AT", 5, 10000, PALETTE.green),
  car("li-l9-2024", "Li", "L9", 2024, "electric", "suv", "AT", 6, 13000, PALETTE.black),
  car("byd-han-2023", "BYD", "Han", 2023, "electric", "sedan", "AT", 5, 6500, PALETTE.red),
  car("byd-dolphin-2024", "BYD", "Dolphin", 2024, "electric", "hatch", "AT", 5, 5500, PALETTE.white),
  car("leaf-2022", "Nissan", "Leaf", 2022, "electric", "hatch", "AT", 5, 4500, PALETTE.silver),
  car("ioniq5-2023", "Hyundai", "Ioniq 5", 2023, "electric", "hatch", "AT", 5, 7500, PALETTE.grey),
];

export function carName(c: Car): string {
  return `${c.brand} ${c.model}`;
}

export function formatPrice(n: number): string {
  return n.toLocaleString("ru-RU").replace(/\u00a0/g, " ") + " ₽";
}

export const POPULAR_IDS = ["rio-2023", "creta-2024", "camry-2024", "carnival-2024", "maybach-2023", "mustang-cab-2022"];

export const CONTACTS = {
  phone: "+7 (800) 555-35-35",
  phoneHref: "tel:+78005553535",
  address: "Сочи, ул. Навагинская, 9",
  hours: "Ежедневно 08:00-22:00",
  airport: "Выдача в аэропорту Адлер - круглосуточно",
};