import { motion } from "motion/react";

const SHOWCASE_FONTS = [
  { name: "Bebas Neue", family: "'Bebas Neue', sans-serif" },
  { name: "Oswald", family: "'Oswald', sans-serif" },
  { name: "Montserrat", family: "'Montserrat', sans-serif" },
  { name: "Playfair Display", family: "'Playfair Display', serif" },
  { name: "Dancing Script", family: "'Dancing Script', cursive" },
  { name: "Pacifico", family: "'Pacifico', cursive" },
  { name: "Anton", family: "'Anton', sans-serif" },
  { name: "Raleway", family: "'Raleway', sans-serif" },
  { name: "Lobster", family: "'Lobster', cursive" },
  { name: "Bangers", family: "'Bangers', sans-serif" },
  { name: "Poppins", family: "'Poppins', sans-serif" },
  { name: "Abril Fatface", family: "'Abril Fatface', serif" },
  { name: "Russo One", family: "'Russo One', sans-serif" },
  { name: "Permanent Marker", family: "'Permanent Marker', cursive" },
  { name: "Teko", family: "'Teko', sans-serif" },
  { name: "Righteous", family: "'Righteous', sans-serif" },
];

export function FontShowcase() {
  return (
    <section
      id="fonts"
      className="relative py-20 overflow-hidden"
      data-ocid="fonts.section"
    >
      <div className="max-w-6xl mx-auto px-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-4">
            24{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.82 0.22 280), oklch(0.72 0.32 305))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Caption Fonts
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Every style. Every mood. All free.
          </p>
        </motion.div>
      </div>

      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex marquee-track">
          {[...SHOWCASE_FONTS, ...SHOWCASE_FONTS].map((f, i) => (
            <div
              key={`${f.name}-${i}`}
              className="shrink-0 mx-4 px-6 py-4 rounded-xl"
              style={{
                background: "oklch(0.14 0.025 280 / 0.6)",
                border: "1px solid oklch(0.25 0.04 285 / 0.35)",
              }}
            >
              <span
                className="text-2xl whitespace-nowrap"
                style={{
                  fontFamily: f.family,
                  background:
                    "linear-gradient(135deg, oklch(0.82 0.22 280), oklch(0.72 0.3 305))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {f.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
