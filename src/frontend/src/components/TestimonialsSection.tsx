import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const testimonials = [
  {
    initials: "MK",
    name: "Marcus Kim",
    niche: "Finance & Crypto",
    stars: 5,
    quote:
      "I was skeptical but ViralAI grew my Finance channel from 0 to 180K subscribers in 4 months. Completely hands-free. The AI scripts are insanely good.",
    color: "oklch(0.80 0.20 200)",
  },
  {
    initials: "SR",
    name: "Sofia Rodriguez",
    niche: "True Crime",
    stars: 5,
    quote:
      "My True Crime channel makes $4,200/month in AdSense and I've never appeared on camera once. This platform is a goldmine for faceless content.",
    color: "oklch(0.72 0.22 280)",
  },
  {
    initials: "JT",
    name: "Jake Thompson",
    niche: "History & Mysteries",
    stars: 5,
    quote:
      "Running 3 channels simultaneously — History, Science, and Motivation. Each one grows daily without me doing anything. Best investment I've made.",
    color: "oklch(0.72 0.22 330)",
  },
  {
    initials: "AL",
    name: "Aisha Levi",
    niche: "Tech & AI",
    stars: 5,
    quote:
      "The AI keeps up with the latest tech news faster than I could manually. My Tech channel gets 500K views per month on complete autopilot.",
    color: "oklch(0.80 0.20 200)",
  },
];

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24" data-ocid="testimonials.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-4">
            Creators Are <span className="gradient-text">Going Viral</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Real results from real faceless channel creators
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="glass-card rounded-2xl p-6 border border-border/30"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="w-10 h-10">
                  <AvatarFallback
                    style={{
                      background: t.color.replace(")", " / 0.2)"),
                      color: t.color,
                    }}
                    className="font-bold text-sm"
                  >
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{t.niche}</div>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {STAR_KEYS.slice(0, t.stars).map((k) => (
                  <Star
                    key={k}
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                "{t.quote}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
