const flavors = [
  "Cheesecake Yogurt Griego", "Maíz sin harinas y con queso", "Maracuyá", "Maracuyá coco",
  "Choco Maracuyá", "Limón arándanos y semillas de amapola", "Chocolate y pistachos",
  "Limón Coco", "Red Velvet", "Banano con crema blanca", "Banano con queso",
  "Banano Chocolate y pistachos", "Zanahoria, piña y coco", "Coco Piña", "Piña y nueces",
  "Yogurt Griego y frutos secos", "Chocolate hershey's en leche de coco", "Frutos amarillos",
  "Manzana, nueces y jengibre", "Coco Vainilla", "Zanahoria y arándanos", "Zanahoria y naranja",
  "Zanahoria y coco", "Naranja y Arándanos con macadamia", "Café y macadamia", "Milo",
  "Veteada de vainilla y chocolate", "Chocolate blanco fundido con pistachos",
  "Chocolate Hersheys", "Galleta oreo"
];

const basePricing = {
  sizes: [
    { name: "1lb", price: 80000 },
    { name: "1/2lb", price: 70000 },
    { name: "1/4lb", price: 45000 }
  ]
};

const LINE_SURCHARGE = 10000;

const imagePlaceholders = [
  "/images/producto-01.jpeg",
  "/images/producto-02.jpeg",
  "/images/producto-03.jpeg",
  "/images/producto-04.jpeg",
  "/images/producto-05.jpeg",
  "/images/producto-06.jpeg",
];

export const products = flavors.map((flavor, i) => ({
  id: `p-${i}`,
  name: flavor,
  image: imagePlaceholders[i % imagePlaceholders.length],
  lines: ["Vegana", "Gluten Free", "Stevia"],
  pricing: basePricing
}));

export { LINE_SURCHARGE };
