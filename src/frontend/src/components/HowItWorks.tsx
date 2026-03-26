import { Download, Link2, Sliders } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Link2,
    title: "Paste Link",
    desc: "Paste any YouTube or Instagram URL. Our AI instantly analyzes the video to find the most-watched segments.",
  },
  {
    icon: Sliders,
    title: "Customize Reel",
    desc: "Choose your duration (15s\u201390s), pick from 24 caption fonts, set colors, size, and position.",
  },
  {
    icon: Download,
    title: "Download & Share",
    desc: "Your reel is rendered with captions synced. Download instantly and share to any platform.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 px-4"
      data-ocid="how-it-works.section"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-4">
            How It{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.82 0.22 280), oklch(0.72 0.32 305))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Works
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Three steps to a viral reel
          </p>
        </motion.div>

        <div className="relative flex flex-col lg:flex-row gap-8 items-start">
          <div className="hidden lg:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 step-connector opacity-40" />

          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex-1 flex flex-col items-center text-center"
              data-ocid={`how-it-works.item.${i + 1}`}
            >
              <div className="relative mb-6">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center relative"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.55 0.3 290 / 0.2), oklch(0.6 0.28 320 / 0.1))",
                    border: "1px solid oklch(0.55 0.3 290 / 0.4)",
                    boxShadow: "0 0 30px oklch(0.55 0.3 290 / 0.2)",
                  }}
                >
                  <s.icon
                    className="w-8 h-8"
                    style={{ color: "oklch(0.75 0.28 295)" }}
                  />
                  <span
                    className="absolute -top-3 -right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.6 0.32 290), oklch(0.65 0.28 320))",
                      color: "white",
                      boxShadow: "0 0 10px oklch(0.55 0.3 290 / 0.5)",
                    }}
                  >
                    {i + 1}
                  </span>
                </div>
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-3">
                {s.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
