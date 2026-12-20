// src/pages/Shop/types.js
const placeholder = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="320"><rect width="400" height="320" fill="#e6f3f5"/><circle cx="200" cy="140" r="65" fill="#a5d4dd"/><text x="200" y="260" text-anchor="middle" fill="#316779" font-family="sans-serif" font-size="24">Product preview</text></svg>')}`;
const tshirt = placeholder, hoodie = placeholder, hat = placeholder, bag = placeholder, polo = placeholder, blank = placeholder;

export const products = [
  {
    id: 1,
    name: "Premium Cotton T-Shirt",
    price: 25.99,
    image: tshirt,
    category: "clothing",
    rating: 4.5,
    colors: ["white", "black", "gray", "navy"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: 2,
    name: "Cozy Winter Hoodie",
    price: 55.99,
    image: hoodie,
    category: "clothing",
    rating: 4.8,
    colors: ["black", "gray", "burgundy", "forest"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "Classic Baseball Cap",
    price: 12.95,
    image: hat,
    category: "accessories",
    rating: 4.3,
    colors: ["black", "white", "navy", "red"],
    sizes: ["One Size"]
  },
  {
    id: 4,
    name: "Cool cup!",
    price: 5.00,
    image: bag,
    category: "accessories",
    rating: 4.6,
    colors: ["natural", "black", "navy", "olive"],
    sizes: ["One Size"]
  },
  {
    id: 5,
    name: "Business Polo Shirt",
    price: 39.95,
    image: polo,
    category: "clothing",
    rating: 4.4,
    colors: ["white", "black", "navy", "burgundy"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 6,
    name: "Minimalist Blank Notebook",
    price: 4.49,
    image: blank,
    category: "stationery",
    rating: 4.7,
    colors: ["white", "black", "kraft", "gray"],
    sizes: ["A5", "A4"]
  }
];

