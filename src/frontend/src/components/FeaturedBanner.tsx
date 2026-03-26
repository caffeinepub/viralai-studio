import { RotateCcw, Tag, Truck, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

const FEATURES: {
  icon: LucideIcon;
  label: string;
  sub: string;
  key: string;
}[] = [
  {
    icon: Tag,
    label: "Starting from Rs. 10",
    sub: "Unbeatable prices",
    key: "price",
  },
  { icon: Zap, label: "28+ Unique Styles", sub: "7 categories", key: "styles" },
  {
    icon: Truck,
    label: "Fast Delivery",
    sub: "Pan India shipping",
    key: "delivery",
  },
  {
    icon: RotateCcw,
    label: "Easy Returns",
    sub: "7-day return policy",
    key: "returns",
  },
];

export function FeaturedBanner() {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="featured-banner rounded-3xl overflow-hidden relative p-10 lg:p-16 text-white"
        >
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
              transform: "translate(30%, -30%)",
            }}
          />
          <div
            className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)",
              transform: "translateY(40%)",
            }}
          />

          <div className="relative z-10 max-w-2xl">
            <div
              className="inline-block text-xs font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full mb-6"
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              ✦ UNBEATABLE PRICES
            </div>
            <h2 className="font-display font-black text-4xl lg:text-6xl leading-none mb-6 uppercase">
              Fashion For
              <br />
              <span style={{ color: "#00e5ff" }}>Everyone</span>
            </h2>
            <p className="text-lg mb-8 opacity-85">
              Browse 28+ stunning styles — from casual tees to elegant gowns —
              all priced between <strong>Rs. 10</strong> and{" "}
              <strong>Rs. 250</strong>. Look amazing without breaking the bank.
            </p>
            <a
              href="#products"
              data-ocid="banner.primary_button"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-black uppercase tracking-wider text-sm"
              style={{ background: "white", color: "#0f6e73" }}
            >
              <Tag size={16} />
              Browse All Styles
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {FEATURES.map(({ icon: Icon, label, sub, key }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-4 rounded-2xl"
              style={{
                background: "oklch(0.97 0.01 80)",
                boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.88 0.06 196)" }}
              >
                <Icon size={18} style={{ color: "#0f6e73" }} />
              </div>
              <div>
                <div className="font-bold text-sm text-foreground">{label}</div>
                <div className="text-xs text-muted-foreground">{sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
