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

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: Category;
  gearbox: "AT" | "MT" | "CVT" | "Robot";
  seats: number;
  dayPrice: number;
  monthPrice: number;
  deposit: number;
  /** GLB file name in models/ without extension */
  asset: string;
}

export const CATEGORIES: { id: Category; name: string; hint: string }[] = [
  { id: "economy", name: "Эконом", hint: "от 2 300 ₽/сутки" },
  { id: "hatchback", name: "Хэтчбеки", hint: "от 2 500 ₽/сутки" },
  { id: "comfort", name: "Комфорт", hint: "от 3 500 ₽/сутки" },
  { id: "business", name: "Бизнес", hint: "от 6 500 ₽/сутки" },
  { id: "suv", name: "Кроссоверы и внедорожники", hint: "от 3 800 ₽/сутки" },
  { id: "minivan", name: "Минивэны", hint: "от 6 500 ₽/сутки" },
  { id: "sport", name: "Спорт и кабриолеты", hint: "от 10 000 ₽/сутки" },
  { id: "luxury", name: "Люкс и лимузины", hint: "от 15 000 ₽/сутки" },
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

function car(
  id: string,
  brand: string,
  model: string,
  year: number,
  category: Category,
  gearbox: Car["gearbox"],
  seats: number,
  dayPrice: number,
  asset: string,
): Car {
  return {
    id,
    brand,
    model,
    year,
    category,
    gearbox,
    seats,
    dayPrice,
    monthPrice: Math.round((dayPrice * 22) / 1000) * 1000,
    deposit: category === "luxury" || category === "sport" ? 50000 : dayPrice >= 6000 ? 30000 : 10000,
    asset,
  };
}

export const CARS: Car[] = [
  // Эконом
  car("rio-2022", "Kia", "Rio", 2022, "economy", "AT", 5, 2600, "black-sedan-car"),
  car("rio-2023", "Kia", "Rio", 2023, "economy", "AT", 5, 2800, "silver-sedan-car"),
  car("solaris-2022", "Hyundai", "Solaris", 2022, "economy", "AT", 5, 2600, "blue-sedan-car"),
  car("solaris-2023", "Hyundai", "Solaris", 2023, "economy", "MT", 5, 2400, "beige-sedan-car"),
  car("granta-2023", "Lada", "Granta", 2023, "economy", "MT", 5, 2300, "teal-sedan-car"),
  car("granta-2024", "Lada", "Granta", 2024, "economy", "MT", 5, 2500, "green-sedan-car"),
  car("vesta-2023", "Lada", "Vesta", 2023, "economy", "MT", 5, 2700, "orange-sedan-car"),
  car("vesta-2024", "Lada", "Vesta", 2024, "economy", "AT", 5, 3000, "burgundy-sedan-car"),
  car("logan-2022", "Renault", "Logan", 2022, "economy", "MT", 5, 2400, "brown-sedan-car"),
  car("polo-2022", "Volkswagen", "Polo", 2022, "economy", "AT", 5, 2900, "gold-sedan-car"),

  // Хэтчбеки
  car("i20-2022", "Hyundai", "i20", 2022, "hatchback", "AT", 5, 2700, "beige-hatchback-car"),
  car("rio-x-2022", "Kia", "Rio X", 2022, "hatchback", "AT", 5, 2800, "blue-hatchback-car"),
  car("sandero-2022", "Renault", "Sandero", 2022, "hatchback", "MT", 5, 2500, "brown-hatchback-car"),
  car("swift-2023", "Suzuki", "Swift", 2023, "hatchback", "AT", 5, 2700, "burgundy-hatchback-car"),
  car("polo-h-2022", "Volkswagen", "Polo", 2022, "hatchback", "Robot", 5, 2900, "cream-hatchback-car"),
  car("i30-2022", "Hyundai", "i30", 2022, "hatchback", "AT", 5, 3100, "gold-hatchback-car"),
  car("ceed-2022", "Kia", "Ceed", 2022, "hatchback", "AT", 5, 3200, "red-hot-hatchback"),
  car("golf-2022", "Volkswagen", "Golf", 2022, "hatchback", "Robot", 5, 3400, "purple-hatchback-car"),
  car("focus-2021", "Ford", "Focus", 2021, "hatchback", "AT", 5, 2800, "teal-compact-hatchback"),
  car("mini-2023", "MINI", "Cooper", 2023, "hatchback", "AT", 4, 5500, "white-city-car"),

  // Комфорт
  car("cerato-2022", "Kia", "Cerato", 2022, "comfort", "AT", 5, 3500, "white-car"),
  car("elantra-2023", "Hyundai", "Elantra", 2023, "comfort", "AT", 5, 3700, "red-car"),
  car("octavia-2022", "Skoda", "Octavia", 2022, "comfort", "Robot", 5, 3800, "realistic-modern-car"),
  car("corolla-2022", "Toyota", "Corolla", 2022, "comfort", "CVT", 5, 3900, "four-door-fastback-sedan"),
  car("k5-2023", "Kia", "K5", 2023, "comfort", "AT", 5, 4500, "white-compact-coupe"),
  car("sonata-2022", "Hyundai", "Sonata", 2022, "comfort", "AT", 5, 4300, "burgundy-coupe-car"),
  car("camry-2022", "Toyota", "Camry", 2022, "comfort", "AT", 5, 5000, "copper-coupe-car"),
  car("camry-2024", "Toyota", "Camry", 2024, "comfort", "AT", 5, 6000, "orange-coupe-car"),
  car("mazda6-2022", "Mazda", "6", 2022, "comfort", "AT", 5, 4200, "purple-coupe-car"),
  car("changan-uni-v-2023", "Changan", "UNI-V", 2023, "comfort", "Robot", 5, 3800, "gray-station-wagon"),

  // Бизнес
  car("genesis-g70-2022", "Genesis", "G70", 2022, "business", "AT", 5, 6500, "black-luxury-car"),
  car("genesis-g80-2023", "Genesis", "G80", 2023, "business", "AT", 5, 8500, "navy-blue-luxury-sedan"),
  car("bmw-520-2022", "BMW", "520i", 2022, "business", "AT", 5, 8000, "champagne-luxury-sedan"),
  car("bmw-530-2023", "BMW", "530i", 2023, "business", "AT", 5, 9500, "luxury-coupe"),
  car("mb-e200-2022", "Mercedes-Benz", "E 200", 2022, "business", "AT", 5, 9000, "matte-black-coupe"),
  car("mb-e300-2023", "Mercedes-Benz", "E 300", 2023, "business", "AT", 5, 10500, "grand-tourer-coupe"),
  car("audi-a6-2022", "Audi", "A6", 2022, "business", "Robot", 5, 8500, "luxury-station-wagon"),
  car("audi-a6-2023", "Audi", "A6", 2023, "business", "Robot", 5, 9500, "shooting-brake-wagon"),
  car("lexus-es-2022", "Lexus", "ES 250", 2022, "business", "AT", 5, 8000, "black-coupe-suv"),
  car("volvo-s90-2022", "Volvo", "S90", 2022, "business", "AT", 5, 7500, "white-coupe-suv"),

  // Кроссоверы и внедорожники
  car("creta-2023", "Hyundai", "Creta", 2023, "suv", "AT", 5, 4000, "compact-suv"),
  car("creta-2024", "Hyundai", "Creta", 2024, "suv", "AT", 5, 4400, "blue-crossover-suv"),
  car("duster-2022", "Renault", "Duster", 2022, "suv", "MT", 5, 3800, "white-crossover-suv"),
  car("rav4-2022", "Toyota", "RAV4", 2022, "suv", "CVT", 5, 5500, "gray-crossover-suv"),
  car("rav4-2024", "Toyota", "RAV4", 2024, "suv", "CVT", 5, 6500, "green-crossover-suv"),
  car("sportage-2023", "Kia", "Sportage", 2023, "suv", "AT", 5, 5500, "red-crossover-suv"),
  car("tucson-2023", "Hyundai", "Tucson", 2023, "suv", "AT", 5, 5300, "silver-crossover-suv"),
  car("xtrail-2022", "Nissan", "X-Trail", 2022, "suv", "CVT", 5, 5000, "black-suv"),
  car("prado-2022", "Toyota", "Land Cruiser Prado", 2022, "suv", "AT", 7, 9000, "white-suv"),
  car("lc300-2023", "Toyota", "Land Cruiser 300", 2023, "suv", "AT", 7, 15000, "gold-suv"),

  // Минивэны
  car("carnival-2022", "Kia", "Carnival", 2022, "minivan", "AT", 8, 7500, "minivan"),
  car("carnival-2024", "Kia", "Carnival", 2024, "minivan", "AT", 8, 9500, "blue-minivan"),
  car("staria-2023", "Hyundai", "Staria", 2023, "minivan", "AT", 9, 8500, "electric-minivan"),
  car("alphard-2022", "Toyota", "Alphard", 2022, "minivan", "AT", 7, 12000, "orange-minivan"),
  car("alphard-2024", "Toyota", "Alphard", 2024, "minivan", "AT", 7, 15000, "yellow-minivan"),
  car("sienna-2022", "Toyota", "Sienna", 2022, "minivan", "CVT", 8, 9000, "compact-boxy-minivan"),
  car("odyssey-2022", "Honda", "Odyssey", 2022, "minivan", "CVT", 7, 7000, "small-camper-minivan"),
  car("serena-2022", "Nissan", "Serena", 2022, "minivan", "CVT", 8, 6500, "low-poly-minivan"),
  car("vclass-2022", "Mercedes-Benz", "V-класс", 2022, "minivan", "AT", 7, 13000, "blue-minivan"),
  car("traveller-2023", "Peugeot", "Traveller", 2023, "minivan", "AT", 8, 7000, "orange-minivan"),

  // Спорт и кабриолеты
  car("mustang-2022", "Ford", "Mustang", 2022, "sport", "AT", 4, 10000, "drag-racing-muscle-car"),
  car("mustang-cab-2022", "Ford", "Mustang Cabrio", 2022, "sport", "AT", 4, 11000, "muscle-car-convertible"),
  car("camaro-2021", "Chevrolet", "Camaro", 2021, "sport", "AT", 4, 10500, "black-sports-car"),
  car("911-2022", "Porsche", "911 Carrera", 2022, "sport", "Robot", 4, 22000, "silver-sports-car"),
  car("718-2022", "Porsche", "718 Boxster", 2022, "sport", "Robot", 2, 14000, "red-convertible-car"),
  car("z4-2022", "BMW", "Z4", 2022, "sport", "AT", 2, 12000, "electric-convertible"),
  car("cclass-cab-2022", "Mercedes-Benz", "C-класс Cabrio", 2022, "sport", "AT", 4, 11500, "four-door-convertible"),
  car("430i-cab-2022", "BMW", "430i Cabrio", 2022, "sport", "AT", 4, 11000, "luxury-convertible"),
  car("supra-2022", "Toyota", "GR Supra", 2022, "sport", "AT", 2, 13000, "jdm-tuner-sports-car"),
  car("m4-2023", "BMW", "M4", 2023, "sport", "AT", 4, 18000, "gray-sports-car"),

  // Люкс и лимузины
  car("sclass-2022", "Mercedes-Benz", "S 450", 2022, "luxury", "AT", 5, 18000, "black-luxury-car"),
  car("sclass-2024", "Mercedes-Benz", "S 500", 2024, "luxury", "AT", 5, 24000, "navy-blue-luxury-sedan"),
  car("maybach-2023", "Mercedes-Maybach", "S 580", 2023, "luxury", "AT", 4, 30000, "black-luxury-car"),
  car("maybach-s680-2024", "Mercedes-Maybach", "S 680", 2024, "luxury", "AT", 4, 40000, "champagne-luxury-sedan"),
  car("maybach-gls600-2023", "Mercedes-Maybach", "GLS 600", 2023, "luxury", "AT", 5, 35000, "white-luxury-suv"),
  car("7series-2022", "BMW", "740Li", 2022, "luxury", "AT", 5, 16000, "champagne-luxury-sedan"),
  car("7series-2024", "BMW", "760i", 2024, "luxury", "AT", 5, 22000, "navy-blue-luxury-sedan"),
  car("a8-2022", "Audi", "A8 L", 2022, "luxury", "AT", 5, 15000, "black-stretch-limousine"),
  car("panamera-2023", "Porsche", "Panamera", 2023, "luxury", "Robot", 4, 17000, "grand-tourer-coupe"),
  car("rr-ghost-2022", "Rolls-Royce", "Ghost", 2022, "luxury", "AT", 5, 60000, "white-stretch-limousine"),

  // Электро
  car("model3-2023", "Tesla", "Model 3", 2023, "electric", "AT", 5, 7000, "white-electric-car"),
  car("modely-2023", "Tesla", "Model Y", 2023, "electric", "AT", 5, 8000, "white-electric-suv"),
  car("zeekr001-2024", "Zeekr", "001", 2024, "electric", "AT", 5, 9000, "electric-station-wagon"),
  car("zeekr007-2024", "Zeekr", "007", 2024, "electric", "AT", 5, 8000, "electric-coupe"),
  car("li-l7-2024", "Li", "L7", 2024, "electric", "AT", 5, 10000, "black-electric-suv"),
  car("li-l9-2024", "Li", "L9", 2024, "electric", "AT", 6, 13000, "blue-electric-suv"),
  car("byd-han-2023", "BYD", "Han", 2023, "electric", "AT", 5, 6500, "silver-electric-suv"),
  car("byd-dolphin-2024", "BYD", "Dolphin", 2024, "electric", "AT", 5, 5500, "blue-electric-hatchback"),
  car("leaf-2022", "Nissan", "Leaf", 2022, "electric", "AT", 5, 4500, "white-electric-hatchback"),
  car("ioniq5-2023", "Hyundai", "Ioniq 5", 2023, "electric", "AT", 5, 7500, "green-electric-hatchback"),
];

export function carName(c: Car): string {
  return `${c.brand} ${c.model}`;
}

export function formatPrice(n: number): string {
  return n.toLocaleString("ru-RU").replace(/\u00a0/g, " ") + " ₽";
}

export const POPULAR_IDS = ["rio-2023", "creta-2024", "camry-2024", "carnival-2024", "maybach-2023", "mustang-cab-2022"];

export const CONTACTS = {
  phone: "+7 (000) 000-00-00",
  phoneHref: "tel:+70000000000",
  address: "Сочи, ул. Навагинская, 9",
  hours: "Ежедневно 08:00-22:00",
  airport: "Выдача в аэропорту Адлер - круглосуточно",
};