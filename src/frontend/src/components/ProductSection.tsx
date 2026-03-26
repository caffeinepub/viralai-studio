import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { categories, products } from "../data/products";
import type { Category } from "../data/products";
import { ProductCard } from "./ProductCard";

type SortKey = "newest" | "price-asc" | "price-desc";

export function ProductSection() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState<SortKey>("newest");

  const filtered = useMemo(() => {
    let list =
      activeCategory === "All"
        ? products
        : products.filter((p) => p.category === activeCategory);
    if (sort === "price-asc")
      list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc")
      list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, sort]);

  return (
    <section id="products" className="py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div
            className="inline-block text-xs font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full mb-4"
            style={{
              background: "oklch(0.88 0.05 196)",
              color: "oklch(0.30 0.07 196)",
            }}
          >
            ✦ OUR COLLECTION
          </div>
          <h2 className="font-display font-black text-4xl lg:text-5xl text-foreground mb-2">
            Shop the Look
          </h2>
          <p className="text-muted-foreground text-lg">
            All prices from <strong className="text-teal-600">Rs. 10</strong> to{" "}
            <strong className="text-teal-600">Rs. 250</strong>
          </p>
        </motion.div>

        {/* Filter bar */}
        <div
          className="rounded-2xl p-3 mb-8 flex flex-wrap items-center gap-3"
          style={{
            background: "oklch(0.97 0.01 80)",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <div className="flex-1 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              data-ocid="filter.tab"
              className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide transition-all"
              style={{
                background:
                  activeCategory === "All"
                    ? "linear-gradient(135deg, #0f6e73, #1a7c7d)"
                    : "transparent",
                color:
                  activeCategory === "All" ? "white" : "oklch(0.40 0.04 170)",
                boxShadow:
                  activeCategory === "All"
                    ? "0 4px 12px rgba(15,110,115,0.3)"
                    : "none",
              }}
            >
              All ({products.length})
            </button>

            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  data-ocid="filter.tab"
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide transition-all whitespace-nowrap"
                  style={{
                    background:
                      activeCategory === cat
                        ? "linear-gradient(135deg, #0f6e73, #1a7c7d)"
                        : "transparent",
                    color:
                      activeCategory === cat ? "white" : "oklch(0.40 0.04 170)",
                    boxShadow:
                      activeCategory === cat
                        ? "0 4px 12px rgba(15,110,115,0.3)"
                        : "none",
                  }}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger
              data-ocid="filter.select"
              className="w-44 rounded-xl border text-xs font-semibold"
              style={{
                background: "white",
                borderColor: "oklch(0.82 0.05 170)",
              }}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div
            data-ocid="products.empty_state"
            className="text-center py-20 text-muted-foreground"
          >
            No products found.
          </div>
        )}
      </div>
    </section>
  );
}
