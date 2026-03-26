import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Flame, Video } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const NICHES = [
  {
    emoji: "💰",
    name: "Finance & Investing",
    desc: "Stocks, crypto, wealth tips",
    viralScore: 95,
    videosPerDay: 3,
    color: "cyan",
  },
  {
    emoji: "🧠",
    name: "Mind & Motivation",
    desc: "Daily inspiration, mindset",
    viralScore: 88,
    videosPerDay: 2,
    color: "violet",
  },
  {
    emoji: "📜",
    name: "History & Mysteries",
    desc: "Ancient secrets, lost civilizations",
    viralScore: 92,
    videosPerDay: 3,
    color: "pink",
  },
  {
    emoji: "🔪",
    name: "True Crime",
    desc: "Real stories, unsolved cases",
    viralScore: 97,
    videosPerDay: 4,
    color: "cyan",
  },
  {
    emoji: "🌍",
    name: "Amazing Facts",
    desc: "World records, mind-blowing stats",
    viralScore: 90,
    videosPerDay: 3,
    color: "violet",
  },
  {
    emoji: "🧘",
    name: "Meditation & Sleep",
    desc: "Guided relaxation, ASMR",
    viralScore: 85,
    videosPerDay: 2,
    color: "pink",
  },
  {
    emoji: "💪",
    name: "Fitness & Health",
    desc: "Workouts, nutrition tips",
    viralScore: 91,
    videosPerDay: 3,
    color: "cyan",
  },
  {
    emoji: "🍳",
    name: "Cooking ASMR",
    desc: "Satisfying food content",
    viralScore: 89,
    videosPerDay: 2,
    color: "violet",
  },
  {
    emoji: "✈️",
    name: "Travel & Explore",
    desc: "Hidden gems, world tours",
    viralScore: 87,
    videosPerDay: 2,
    color: "pink",
  },
  {
    emoji: "🤖",
    name: "Tech & AI News",
    desc: "Latest gadgets, AI trends",
    viralScore: 96,
    videosPerDay: 4,
    color: "cyan",
  },
  {
    emoji: "👻",
    name: "Horror Stories",
    desc: "Creepy tales, paranormal",
    viralScore: 93,
    videosPerDay: 3,
    color: "violet",
  },
  {
    emoji: "📖",
    name: "Kids Stories",
    desc: "Bedtime tales, education",
    viralScore: 82,
    videosPerDay: 2,
    color: "pink",
  },
  {
    emoji: "🪙",
    name: "Crypto & Web3",
    desc: "DeFi, NFTs, blockchain",
    viralScore: 94,
    videosPerDay: 4,
    color: "cyan",
  },
  {
    emoji: "🔬",
    name: "Science & Space",
    desc: "NASA discoveries, physics",
    viralScore: 90,
    videosPerDay: 3,
    color: "violet",
  },
  {
    emoji: "🎮",
    name: "Gaming Highlights",
    desc: "Epic moments, game news",
    viralScore: 95,
    videosPerDay: 4,
    color: "pink",
  },
  {
    emoji: "💎",
    name: "Luxury Lifestyle",
    desc: "Billionaire habits, dream life",
    viralScore: 91,
    videosPerDay: 3,
    color: "cyan",
  },
  {
    emoji: "❤️",
    name: "Relationship Advice",
    desc: "Dating tips, psychology",
    viralScore: 88,
    videosPerDay: 2,
    color: "violet",
  },
  {
    emoji: "🏆",
    name: "Sports Moments",
    desc: "Best plays, athlete stories",
    viralScore: 93,
    videosPerDay: 3,
    color: "pink",
  },
];

const colorMap: Record<string, string> = {
  cyan: "text-[oklch(0.80_0.20_200)]",
  violet: "text-[oklch(0.72_0.22_280)]",
  pink: "text-[oklch(0.72_0.22_330)]",
};

const progressColorMap: Record<string, string> = {
  cyan: "bg-[oklch(0.80_0.20_200)]",
  violet: "bg-[oklch(0.72_0.22_280)]",
  pink: "bg-[oklch(0.72_0.22_330)]",
};

function NicheCard({
  niche,
  index,
}: { niche: (typeof NICHES)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 6) * 0.07, duration: 0.5 }}
      className="glass-card rounded-2xl p-5 hover:border-border/60 hover:shadow-card-glow transition-all duration-300 group cursor-pointer"
      data-ocid={`niches.item.${index + 1}`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{niche.emoji}</span>
        <Badge
          variant="secondary"
          className="text-xs font-semibold flex items-center gap-1 bg-white/5 text-muted-foreground border-0"
        >
          <Video className="w-3 h-3" />+{niche.videosPerDay}/day
        </Badge>
      </div>
      <h3 className="font-display font-bold text-sm text-foreground mb-1 group-hover:gradient-text-cyan-violet transition-all">
        {niche.name}
      </h3>
      <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
        {niche.desc}
      </p>
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
            <Flame className={`w-3 h-3 ${colorMap[niche.color]}`} /> Viral Score
          </span>
          <span className={`text-xs font-bold ${colorMap[niche.color]}`}>
            {niche.viralScore}%
          </span>
        </div>
        <div className="h-1 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${niche.viralScore}%` } : {}}
            transition={{
              delay: (index % 6) * 0.07 + 0.3,
              duration: 0.8,
              ease: "easeOut",
            }}
            className={`h-full rounded-full ${progressColorMap[niche.color]}`}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function NichesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="niches"
      className="relative py-24 overflow-hidden"
      data-ocid="niches.section"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[oklch(0.50_0.20_280)] opacity-[0.05] blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 gradient-btn text-white border-0 px-4 py-1.5 text-xs font-bold rounded-full">
            18+ PROVEN NICHES
          </Badge>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-4">
            15+ Viral Niches.{" "}
            <span className="gradient-text">Proven to Grow.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our battle-tested categories that consistently rack up
            millions of views
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {NICHES.map((niche, index) => (
            <NicheCard key={niche.name} niche={niche} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
