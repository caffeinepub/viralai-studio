import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    desc: "Perfect to test the waters",
    features: [
      "1 niche channel",
      "1 video per day",
      "YouTube publishing",
      "Basic AI scripts",
      "720p video quality",
    ],
    cta: "Start Free",
    highlight: false,
    border: "border-border/30",
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    desc: "For serious creators",
    features: [
      "5 niche channels",
      "5 videos per day",
      "YouTube + Instagram",
      "Advanced AI scripts",
      "1080p video quality",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    highlight: true,
    badge: "Most Popular",
    border: "border-[oklch(0.72_0.22_280)]/50",
  },
  {
    name: "Empire",
    price: "$79",
    period: "/mo",
    desc: "For agencies & power users",
    features: [
      "Unlimited niches",
      "Unlimited videos/day",
      "All platforms",
      "Priority AI engine",
      "4K video quality",
      "White-label export",
      "Dedicated manager",
      "Custom branding",
    ],
    cta: "Go Empire",
    highlight: false,
    border: "border-border/30",
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="pricing"
      className="relative py-24"
      data-ocid="pricing.section"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-[oklch(0.60_0.25_280)] opacity-[0.07] blur-[120px]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-4">
            Start for Free.{" "}
            <span className="gradient-text">Scale as You Grow.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            No credit card required to get started.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`relative glass-card rounded-3xl p-8 border ${
                plan.highlight
                  ? "border-[oklch(0.72_0.22_280)]/50 shadow-glow-violet scale-105"
                  : plan.border
              }`}
              data-ocid={`pricing.item.${i + 1}`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="gradient-btn text-white border-0 px-4 py-1 text-xs font-bold rounded-full">
                    {plan.badge}
                  </Badge>
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-display font-bold text-lg text-foreground mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.desc}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-extrabold text-4xl text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {plan.period}
                  </span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-sm text-muted-foreground"
                  >
                    <Check className="w-4 h-4 text-[oklch(0.80_0.20_200)] flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              <a
                href="#signup"
                data-ocid={`pricing.${plan.name.toLowerCase()}.primary_button`}
              >
                <Button
                  className={`w-full rounded-full font-semibold ${
                    plan.highlight
                      ? "gradient-btn text-white border-0"
                      : "glass-card border border-border/40 text-foreground hover:bg-white/5"
                  }`}
                >
                  {plan.cta}
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
