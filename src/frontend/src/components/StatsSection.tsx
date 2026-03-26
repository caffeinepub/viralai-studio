import { motion } from "motion/react";

const stats = [
  { label: "Reels Generated", display: "2.4M+" },
  { label: "Creators", display: "180K+" },
  { label: "Font Styles", display: "24" },
  { label: "Free Forever", display: "100%" },
];

export function StatsSection() {
  return (
    <section className="relative py-20 px-4" data-ocid="stats.section">
      <div className="max-w-5xl mx-auto">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 rounded-3xl p-8"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.14 0.03 290 / 0.6), oklch(0.12 0.025 280 / 0.5))",
            border: "1px solid oklch(0.3 0.06 290 / 0.3)",
            backdropFilter: "blur(20px)",
            boxShadow:
              "0 0 60px oklch(0.55 0.3 290 / 0.1), inset 0 1px 0 oklch(1 0 0 / 0.05)",
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
              data-ocid={`stats.item.${i + 1}`}
            >
              <div
                className="font-display font-extrabold text-3xl sm:text-4xl mb-1"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.85 0.2 280), oklch(0.75 0.3 305))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.display}
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
