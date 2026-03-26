export type Category =
  | "T-Shirts"
  | "Shirts"
  | "Tops"
  | "Bodycon Dresses"
  | "Mini Dresses"
  | "Full Length Dresses"
  | "Maxi Dresses";

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  gradient: string;
  badge?: string;
}

export const products: Product[] = [
  // T-Shirts
  {
    id: 1,
    name: "Classic White Tee",
    category: "T-Shirts",
    price: 10,
    gradient: "linear-gradient(145deg, #f8f8f4, #e8e4dc)",
    badge: "BESTSELLER",
  },
  {
    id: 2,
    name: "Graphic Print Tee",
    category: "T-Shirts",
    price: 25,
    gradient: "linear-gradient(145deg, #f97316, #ea580c)",
  },
  {
    id: 3,
    name: "Striped Crop Tee",
    category: "T-Shirts",
    price: 35,
    gradient: "linear-gradient(145deg, #0ea5e9, #0284c7)",
  },
  {
    id: 4,
    name: "Oversized Black Tee",
    category: "T-Shirts",
    price: 45,
    gradient: "linear-gradient(145deg, #27272a, #18181b)",
  },
  {
    id: 5,
    name: "Floral Printed Tee",
    category: "T-Shirts",
    price: 55,
    gradient: "linear-gradient(145deg, #f472b6, #ec4899)",
  },
  {
    id: 6,
    name: "Tie-Dye Tee",
    category: "T-Shirts",
    price: 65,
    gradient: "linear-gradient(145deg, #a78bfa, #7c3aed)",
    badge: "TRENDING",
  },

  // Shirts
  {
    id: 7,
    name: "Floral Button Shirt",
    category: "Shirts",
    price: 70,
    gradient: "linear-gradient(145deg, #86efac, #4ade80)",
  },
  {
    id: 8,
    name: "Linen White Shirt",
    category: "Shirts",
    price: 85,
    gradient: "linear-gradient(145deg, #fde68a, #fbbf24)",
  },
  {
    id: 9,
    name: "Plaid Flannel Shirt",
    category: "Shirts",
    price: 95,
    gradient: "linear-gradient(145deg, #fca5a5, #f87171)",
  },
  {
    id: 10,
    name: "Satin Silk Shirt",
    category: "Shirts",
    price: 120,
    gradient: "linear-gradient(145deg, #c4b5fd, #a78bfa)",
    badge: "PREMIUM",
  },
  {
    id: 11,
    name: "Denim Shirt",
    category: "Shirts",
    price: 130,
    gradient: "linear-gradient(145deg, #60a5fa, #3b82f6)",
  },

  // Tops
  {
    id: 12,
    name: "Ruffle Off-Shoulder Top",
    category: "Tops",
    price: 40,
    gradient: "linear-gradient(145deg, #f9a8d4, #f472b6)",
  },
  {
    id: 13,
    name: "Spaghetti Strap Top",
    category: "Tops",
    price: 30,
    gradient: "linear-gradient(145deg, #6ee7b7, #34d399)",
  },
  {
    id: 14,
    name: "Peplum Blouse",
    category: "Tops",
    price: 75,
    gradient: "linear-gradient(145deg, #fde68a, #f59e0b)",
    badge: "NEW",
  },
  {
    id: 15,
    name: "Wrap Front Top",
    category: "Tops",
    price: 90,
    gradient: "linear-gradient(145deg, #a5b4fc, #818cf8)",
  },

  // Bodycon Dresses
  {
    id: 16,
    name: "Black Bodycon Dress",
    category: "Bodycon Dresses",
    price: 150,
    gradient: "linear-gradient(145deg, #292524, #1c1917)",
    badge: "HOT",
  },
  {
    id: 17,
    name: "Red Sequin Bodycon",
    category: "Bodycon Dresses",
    price: 200,
    gradient: "linear-gradient(145deg, #ef4444, #dc2626)",
    badge: "GLAM",
  },
  {
    id: 18,
    name: "Velvet Bodycon Dress",
    category: "Bodycon Dresses",
    price: 180,
    gradient: "linear-gradient(145deg, #7c3aed, #6d28d9)",
  },

  // Mini Dresses
  {
    id: 19,
    name: "Floral Mini Dress",
    category: "Mini Dresses",
    price: 110,
    gradient: "linear-gradient(145deg, #fb7185, #f43f5e)",
  },
  {
    id: 20,
    name: "Denim Mini Dress",
    category: "Mini Dresses",
    price: 140,
    gradient: "linear-gradient(145deg, #38bdf8, #0ea5e9)",
  },
  {
    id: 21,
    name: "Lace Mini Dress",
    category: "Mini Dresses",
    price: 175,
    gradient: "linear-gradient(145deg, #fdf2f8, #fce7f3)",
    badge: "ELEGANT",
  },
  {
    id: 22,
    name: "Printed Mini Dress",
    category: "Mini Dresses",
    price: 130,
    gradient: "linear-gradient(145deg, #fdba74, #fb923c)",
  },

  // Full Length Dresses
  {
    id: 23,
    name: "Flowy Maxi Dress",
    category: "Full Length Dresses",
    price: 220,
    gradient: "linear-gradient(145deg, #818cf8, #6366f1)",
    badge: "LUXE",
  },
  {
    id: 24,
    name: "Pleated Floor Dress",
    category: "Full Length Dresses",
    price: 195,
    gradient: "linear-gradient(145deg, #34d399, #10b981)",
  },
  {
    id: 25,
    name: "Formal Gown Dress",
    category: "Full Length Dresses",
    price: 250,
    gradient: "linear-gradient(145deg, #1e1b4b, #312e81)",
    badge: "EXCLUSIVE",
  },

  // Maxi Dresses
  {
    id: 26,
    name: "Boho Print Maxi",
    category: "Maxi Dresses",
    price: 185,
    gradient: "linear-gradient(145deg, #fbbf24, #d97706)",
  },
  {
    id: 27,
    name: "Solid Maxi Dress",
    category: "Maxi Dresses",
    price: 160,
    gradient: "linear-gradient(145deg, #0f766e, #0d9488)",
  },
  {
    id: 28,
    name: "Floral Maxi Dress",
    category: "Maxi Dresses",
    price: 210,
    gradient: "linear-gradient(145deg, #ec4899, #db2777)",
    badge: "NEW",
  },
];

export const categories: Category[] = [
  "T-Shirts",
  "Shirts",
  "Tops",
  "Bodycon Dresses",
  "Mini Dresses",
  "Full Length Dresses",
  "Maxi Dresses",
];
