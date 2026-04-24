const category1Flavors = [
  "Cheesecake Yogurt Griego", "Maíz sin harinas y con queso", "Maracuyá", "Maracuyá coco",
  "Choco Maracuyá", "Limón arándanos y semillas de amapola", "Chocolate y pistachos",
  "Limón Coco", "Red Velvet", "Banano con crema blanca", "Banano con queso",
  "Banano Chocolate y pistachos", "Zanahoria, piña y coco", "Coco Piña", "Piña y nueces",
  "Yogurt Griego y frutos secos", "Chocolate hershey's en leche de coco", "Frutos amarillos"
];

const category2Flavors = [
  "Manzana, nueces y jengibre", "Coco Vainilla", "Zanahoria y arándanos", "Zanahoria y naranja",
  "Zanahoria y coco", "Naranja y Arándanos con macadamia", "Café y macadamia", "Milo",
  "Veteada de vainilla y chocolate", "Chocolate blanco fundido con pistachos",
  "Chocolate Hersheys", "Galleta oreo"
];

const category1Pricing = {
    standard: { sizes: [{ name: "1lb", price: 90000 }, { name: "1/2lb", price: 80000 }] },
    integral: { sizes: [{ name: "1lb", price: 80000 }, { name: "1/2lb", price: 70000 }, { name: "1/4lb", price: 45000 }] }
};

const category2Pricing = {
    standard: { sizes: [{ name: "1lb", price: 85000 }, { name: "1/2lb", price: 75000 }] },
    integral: { sizes: [{ name: "1lb", price: 75000 }, { name: "1/2lb", price: 65000 }, { name: "1/4lb", price: 40000 }] }
};

const imagePlaceholders = [
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=80",
    "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&q=80",
    "https://images.unsplash.com/photo-1519869325930-281384150729?w=800&q=80",
    "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80"
];

export const products = [
  ...category1Flavors.map((flavor, i) => ({
    id: `c1-${i}`,
    name: flavor,
    category: "Por mi Madre",
    image: imagePlaceholders[i % imagePlaceholders.length],
    lines: ["Vegana", "Gluten Free", "Stevia", "Integral"],
    pricing: category1Pricing
  })),
  ...category2Flavors.map((flavor, i) => ({
    id: `c2-${i}`,
    name: flavor,
    category: "Amor de Madre",
    image: imagePlaceholders[(i + 3) % imagePlaceholders.length],
    lines: ["Vegana", "Gluten Free", "Stevia", "Integral"],
    pricing: category2Pricing
  }))
];
