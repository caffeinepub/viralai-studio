import { Heart, ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = () => {
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 600);
  };

  const getClothingShape = () => {
    switch (product.category) {
      case "T-Shirts":
        return (
          <svg
            viewBox="0 0 100 80"
            className="w-full h-full"
            fill="rgba(255,255,255,0.25)"
            aria-hidden="true"
          >
            <title>T-shirt silhouette</title>
            <path d="M20,10 L0,30 L15,35 L15,75 L85,75 L85,35 L100,30 L80,10 L65,20 Q50,28 35,20 Z" />
          </svg>
        );
      case "Shirts":
        return (
          <svg
            viewBox="0 0 100 90"
            className="w-full h-full"
            fill="rgba(255,255,255,0.25)"
            aria-hidden="true"
          >
            <title>Shirt silhouette</title>
            <path d="M25,5 L5,30 L18,35 L18,85 L82,85 L82,35 L95,30 L75,5 L62,15 Q50,22 38,15 Z" />
          </svg>
        );
      case "Tops":
        return (
          <svg
            viewBox="0 0 100 70"
            className="w-full h-full"
            fill="rgba(255,255,255,0.25)"
            aria-hidden="true"
          >
            <title>Top silhouette</title>
            <path d="M35,5 Q50,0 65,5 L80,15 L82,65 L18,65 L20,15 Z" />
          </svg>
        );
      default:
        return (
          <svg
            viewBox="0 0 80 110"
            className="w-full h-full"
            fill="rgba(255,255,255,0.25)"
            aria-hidden="true"
          >
            <title>Dress silhouette</title>
            <path d="M25,0 Q40,-5 55,0 L65,25 L75,110 L5,110 L15,25 Z" />
          </svg>
        );
    }
  };

  const isDress = product.category.includes("Dress");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      data-ocid={`products.item.${index + 1}`}
      className="card-hover rounded-3xl overflow-hidden"
      style={{
        background: "oklch(0.97 0.01 80)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{
          height: isDress ? "240px" : "200px",
          background: product.gradient,
        }}
      >
        <button
          type="button"
          onClick={() => setWishlisted(!wishlisted)}
          data-ocid={`products.toggle.${index + 1}`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10"
          style={{ background: "rgba(255,255,255,0.9)" }}
        >
          <Heart
            size={15}
            fill={wishlisted ? "#ec4899" : "none"}
            stroke={wishlisted ? "#ec4899" : "#666"}
          />
        </button>

        {product.badge && (
          <div
            className="absolute top-3 left-3 px-2 py-1 rounded-full text-white font-black uppercase"
            style={{
              fontSize: "9px",
              background: "rgba(0,0,0,0.55)",
              letterSpacing: "0.1em",
            }}
          >
            {product.badge}
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className={isDress ? "w-24 h-32" : "w-28 h-20"}>
            {getClothingShape()}
          </div>
        </div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)",
          }}
        />
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full"
            style={{
              background: "oklch(0.88 0.05 196)",
              color: "oklch(0.30 0.07 196)",
            }}
          >
            {product.category}
          </span>
          <div className="flex gap-0.5">
            {STAR_KEYS.map((k) => (
              <Star key={k} size={10} fill="#f59e0b" stroke="#f59e0b" />
            ))}
          </div>
        </div>

        <h3 className="font-bold text-sm mb-1 text-foreground leading-tight">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mt-3">
          <span
            className="font-black text-lg"
            style={{
              background: "linear-gradient(135deg, #0f6e73, #1a7c7d)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Rs. {product.price}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
            data-ocid={`products.primary_button.${index + 1}`}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl font-bold text-xs uppercase tracking-wide text-white transition-all"
            style={{
              background: adding
                ? "linear-gradient(135deg, #059669, #10b981)"
                : "linear-gradient(135deg, #0f6e73, #1a7c7d)",
              boxShadow: "0 4px 12px rgba(15,110,115,0.35)",
            }}
          >
            <ShoppingCart size={12} />
            {adding ? "Added!" : "Add"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
