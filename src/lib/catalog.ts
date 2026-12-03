export type Product = {
  id: string;
  name: string;
  make: string;
  model: string;
  year: number;
  category: string;
  oem: string;
  price: number;
  image: string;
  grade: "A" | "B";
  condition: "Recycled OEM" | "Replacement";
  mileage: number | null;
  sponsored: boolean;
};
export const makes = [
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Toyota",
  "Honda",
  "Ford",
  "Chevrolet",
  "Hyundai",
  "Volkswagen",
  "Nissan",
  "Lexus",
  "Porsche",
];
export const models: Record<string, string[]> = {
  BMW: ["3 Series", "5 Series", "X5"],
  "Mercedes-Benz": ["C-Class", "E-Class", "GLC"],
  Audi: ["A4", "A6", "Q5"],
  Toyota: ["Camry", "Corolla", "RAV4"],
  Honda: ["Civic", "Accord", "CR-V"],
  Ford: ["F-150", "Mustang", "Focus"],
  Chevrolet: ["Silverado", "Camaro", "Malibu"],
  Hyundai: ["Elantra", "Tucson", "Sonata"],
  Volkswagen: ["Golf", "Passat", "Tiguan"],
  Nissan: ["Altima", "Sentra", "Rogue"],
  Lexus: ["IS", "ES", "RX"],
  Porsche: ["911", "Cayenne", "Panamera"],
};
export const categories = [
  {
    slug: "engines",
    name: "Engines & components",
    image: "/images/automotive-engine.jpg",
    short: "Engines",
  },
  {
    slug: "transmissions",
    name: "Transmissions",
    image: "/images/automotive-transmission.jpg",
    short: "Transmissions",
  },
  {
    slug: "brakes",
    name: "Braking systems",
    image: "/images/automotive-brakes.jpg",
    short: "Braking systems",
  },
  {
    slug: "lighting",
    name: "Headlights & taillights",
    image: "/images/automotive-lights.jpg",
    short: "Lighting",
  },
  {
    slug: "suspension",
    name: "Suspension & steering",
    image: "/images/automotive-workshop.jpg",
    short: "Suspension",
  },
  {
    slug: "body",
    name: "Body & exterior",
    image: "/images/automotive-lights.jpg",
    short: "Body & exterior",
  },
  {
    slug: "electrical",
    name: "Electrical components",
    image: "/images/automotive-engine.jpg",
    short: "Electrical",
  },
  {
    slug: "wheels",
    name: "Wheels & tyres",
    image: "/images/automotive-wheels.jpg",
    short: "Wheels & tyres",
  },
  {
    slug: "cooling",
    name: "Cooling systems",
    image: "/images/automotive-workshop.jpg",
    short: "Cooling",
  },
  {
    slug: "interior",
    name: "Interior components",
    image: "/images/automotive-transmission.jpg",
    short: "Interior",
  },
  {
    slug: "exhaust",
    name: "Exhaust systems",
    image: "/images/automotive-workshop.jpg",
    short: "Exhaust",
  },
  {
    slug: "fuel",
    name: "Fuel systems",
    image: "/images/automotive-engine.jpg",
    short: "Fuel systems",
  },
];
export const products: Product[] = [
  {
    id: "bmw-engine",
    name: "2.0L TwinPower Turbo Engine",
    make: "BMW",
    model: "3 Series",
    year: 2020,
    category: "engines",
    oem: "11002457679",
    price: 1450,
    image: "/images/automotive-engine.jpg",
    grade: "A",
    condition: "Recycled OEM",
    mileage: 34200,
    sponsored: true,
  },
  {
    id: "audi-transmission",
    name: "7-Speed S Tronic Transmission",
    make: "Audi",
    model: "A4",
    year: 2019,
    category: "transmissions",
    oem: "0CK300041T",
    price: 1890,
    image: "/images/automotive-transmission.jpg",
    grade: "A",
    condition: "Recycled OEM",
    mileage: 41850,
    sponsored: false,
  },
  {
    id: "mercedes-headlight",
    name: "LED Headlight Assembly · Left",
    make: "Mercedes-Benz",
    model: "C-Class",
    year: 2021,
    category: "lighting",
    oem: "A2059067904",
    price: 420,
    image: "/images/automotive-lights.jpg",
    grade: "A",
    condition: "Recycled OEM",
    mileage: null,
    sponsored: false,
  },
  {
    id: "porsche-brakes",
    name: "Performance Front Brake Assembly",
    make: "Porsche",
    model: "911",
    year: 2020,
    category: "brakes",
    oem: "99135140103",
    price: 685,
    image: "/images/automotive-brakes.jpg",
    grade: "A",
    condition: "Recycled OEM",
    mileage: null,
    sponsored: false,
  },
  {
    id: "bmw-wheel",
    name: "18” Double-Spoke Alloy Wheel",
    make: "BMW",
    model: "3 Series",
    year: 2020,
    category: "wheels",
    oem: "36116856068",
    price: 275,
    image: "/images/automotive-wheels.jpg",
    grade: "B",
    condition: "Recycled OEM",
    mileage: null,
    sponsored: false,
  },
  {
    id: "honda-engine",
    name: "2.0L DOHC Engine Assembly",
    make: "Honda",
    model: "Civic",
    year: 2020,
    category: "engines",
    oem: "100025BAA00",
    price: 1290,
    image: "/images/automotive-workshop.jpg",
    grade: "A",
    condition: "Recycled OEM",
    mileage: 38200,
    sponsored: true,
  },
  {
    id: "toyota-headlight",
    name: "LED Headlight Assembly · Right",
    make: "Toyota",
    model: "Camry",
    year: 2021,
    category: "lighting",
    oem: "8111006D70",
    price: 320,
    image: "/images/automotive-lights.jpg",
    grade: "B",
    condition: "Recycled OEM",
    mileage: null,
    sponsored: false,
  },
  {
    id: "ford-transmission",
    name: "10-Speed Automatic Transmission",
    make: "Ford",
    model: "F-150",
    year: 2019,
    category: "transmissions",
    oem: "JL3Z7000D",
    price: 1790,
    image: "/images/automotive-transmission.jpg",
    grade: "A",
    condition: "Recycled OEM",
    mileage: 52000,
    sponsored: false,
  },
  {
    id: "vw-brakes",
    name: "Front Brake Disc & Caliper Set",
    make: "Volkswagen",
    model: "Golf",
    year: 2022,
    category: "brakes",
    oem: "5Q0615301F",
    price: 245,
    image: "/images/automotive-brakes.jpg",
    grade: "A",
    condition: "Replacement",
    mileage: null,
    sponsored: false,
  },
  {
    id: "lexus-wheel",
    name: "19” OEM Alloy Wheel",
    make: "Lexus",
    model: "IS",
    year: 2021,
    category: "wheels",
    oem: "4261153B90",
    price: 345,
    image: "/images/automotive-wheels.jpg",
    grade: "A",
    condition: "Recycled OEM",
    mileage: null,
    sponsored: false,
  },
  {
    id: "nissan-engine",
    name: "2.5L Four-Cylinder Engine",
    make: "Nissan",
    model: "Altima",
    year: 2022,
    category: "engines",
    oem: "101023TA0A",
    price: 1180,
    image: "/images/automotive-engine.jpg",
    grade: "B",
    condition: "Recycled OEM",
    mileage: 44100,
    sponsored: false,
  },
  {
    id: "hyundai-light",
    name: "LED Front Headlight · Left",
    make: "Hyundai",
    model: "Tucson",
    year: 2022,
    category: "lighting",
    oem: "92101N9000",
    price: 295,
    image: "/images/automotive-lights.jpg",
    grade: "A",
    condition: "Replacement",
    mileage: null,
    sponsored: false,
  },
];
export type Filters = {
  q?: string;
  make?: string;
  model?: string;
  year?: string;
  category?: string;
  condition?: string;
  grade?: string;
  maxPrice?: number;
  sort?: string;
  trim?: string;
  engine?: string;
};
export function filterProducts(items: Product[], f: Filters) {
  const q = (f.q ?? "").toLowerCase().trim();
  const result = items.filter(
    (p) =>
      (!q || `${p.name} ${p.make} ${p.model} ${p.oem}`.toLowerCase().includes(q)) &&
      (!f.make || p.make === f.make) &&
      (!f.model || p.model === f.model) &&
      (!f.year || p.year === Number(f.year)) &&
      (!f.category || p.category === f.category) &&
      (!f.condition || p.condition === f.condition) &&
      (!f.grade || p.grade === f.grade) &&
      (!f.maxPrice || p.price <= f.maxPrice),
  );
  if (f.sort === "price-low") result.sort((a, b) => a.price - b.price);
  if (f.sort === "price-high") result.sort((a, b) => b.price - a.price);
  if (f.sort === "newest") result.sort((a, b) => b.year - a.year);
  return result;
}
export const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
export const seo = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Hollander Auto Parts` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Hollander Auto Parts` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
