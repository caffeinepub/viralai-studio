import {
  Captions,
  Clock,
  Cpu,
  Globe,
  LucideInfinity,
  Type,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Cpu,
    title: "AI Moment Detection",
    desc: "AI analyzes your video to find the most-watched, highest-engagement segments automatically.",
    bg: "oklch(0.65 0.3 290 / 0.12)",
    borderColor: "oklch(0.65 0.3 290 / 0.28)",
    color: "oklch(0.75 0.28 290)",
  },
  {
    icon: Type,
    title: "24 Caption Fonts",
    desc: "From bold impact to elegant script \u2014 24 Google Fonts to make your captions pop.",
    bg: "oklch(0.7 0.28 310 / 0.12)",
    borderColor: "oklch(0.7 0.28 310 / 0.28)",
    color: "oklch(0.78 0.25 310)",
  },
  {
    icon: Clock,
    title: "5 Duration Options",
    desc: "15s, 30s, 45s, 60s, or 90s reels tailored for every platform.",
    bg: "oklch(0.72 0.22 330 / 0.12)",
    borderColor: "oklch(0.72 0.22 330 / 0.28)",
    color: "oklch(0.78 0.22 330)",
  },
  {
    icon: Captions,
    title: "Auto Captions",
    desc: "AI transcribes and syncs captions to every word \u2014 no manual editing needed.",
    bg: "oklch(0.65 0.3 290 / 0.12)",
    borderColor: "oklch(0.65 0.3 290 / 0.28)",
    color: "oklch(0.75 0.28 290)",
  },
  {
    icon: Globe,
    title: "YouTube + Instagram",
    desc: "Works with any public YouTube video or Instagram Reel URL instantly.",
    bg: "oklch(0.7 0.28 310 / 0.12)",
    borderColor: "oklch(0.7 0.28 310 / 0.28)",
    color: "oklch(0.78 0.25 310)",
  },
  {
    icon: LucideInfinity,
    title: "100% Free Forever",
    desc: "No credit card. No paywalls. No limits. Generate as many reels as you want.",
    bg: "oklch(0.72 0.22 330 / 0.12)",
    borderColor: "oklch(0.72 0.22 330 / 0.28)",
    color: "oklch(0.78 0.22 330)",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-24 px-4"
      data-ocid="features.section"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-4">
            Everything You Need to Go{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.82 0.22 280), oklch(0.72 0.32 305))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Viral
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powerful AI tools, all completely free \u2014 no account required.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.13 0.025 280 / 0.8), oklch(0.11 0.018 280 / 0.6))",
                border: "1px solid oklch(0.22 0.04 280 / 0.4)",
                backdropFilter: "blur(12px)",
              }}
              data-ocid="features.card"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: f.bg,
                  border: `1px solid ${f.borderColor}`,
                }}
              >
                <f.icon className="w-6 h-6" style={{ color: f.color }} />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-2">
                {f.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
