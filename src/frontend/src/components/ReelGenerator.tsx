import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  Check,
  ChevronRight,
  Download,
  Instagram,
  Share2,
  Smartphone,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type Platform = "youtube" | "instagram" | null;
type AnalysisState = "idle" | "analyzing" | "done";
type GenerationStep = "idle" | "extracting" | "captions" | "rendering" | "done";

interface ViralMoment {
  label: string;
  start: string;
  end: string;
  views: string;
}

interface Duration {
  seconds: number;
  label: string;
  platform: string;
  score: number;
  popular?: boolean;
}

interface FontOption {
  name: string;
  family: string;
  category: string;
}

const DURATIONS: Duration[] = [
  { seconds: 15, label: "15s", platform: "Best for TikTok", score: 72 },
  {
    seconds: 30,
    label: "30s",
    platform: "Best for Reels",
    score: 95,
    popular: true,
  },
  { seconds: 45, label: "45s", platform: "Best for YouTube Shorts", score: 88 },
  { seconds: 60, label: "60s", platform: "Best for LinkedIn", score: 80 },
  { seconds: 90, label: "90s", platform: "Best for Stories", score: 65 },
];

const FONTS: FontOption[] = [
  {
    name: "Bebas Neue",
    family: "'Bebas Neue', sans-serif",
    category: "Bold Impact",
  },
  { name: "Oswald", family: "'Oswald', sans-serif", category: "Modern Bold" },
  {
    name: "Montserrat",
    family: "'Montserrat', sans-serif",
    category: "Clean Modern",
  },
  {
    name: "Playfair Display",
    family: "'Playfair Display', serif",
    category: "Elegant Serif",
  },
  {
    name: "Dancing Script",
    family: "'Dancing Script', cursive",
    category: "Cursive Playful",
  },
  { name: "Pacifico", family: "'Pacifico', cursive", category: "Fun Rounded" },
  { name: "Anton", family: "'Anton', sans-serif", category: "Heavy Impact" },
  {
    name: "Raleway",
    family: "'Raleway', sans-serif",
    category: "Minimal Elegant",
  },
  { name: "Lobster", family: "'Lobster', cursive", category: "Retro Cursive" },
  {
    name: "Nunito",
    family: "'Nunito', sans-serif",
    category: "Friendly Round",
  },
  { name: "Poppins", family: "'Poppins', sans-serif", category: "Clean Sans" },
  {
    name: "Abril Fatface",
    family: "'Abril Fatface', serif",
    category: "Display Bold",
  },
  {
    name: "Righteous",
    family: "'Righteous', sans-serif",
    category: "Retro Modern",
  },
  { name: "Bangers", family: "'Bangers', sans-serif", category: "Comic Bold" },
  { name: "Lato", family: "'Lato', sans-serif", category: "Professional" },
  {
    name: "Merriweather",
    family: "'Merriweather', serif",
    category: "Classic Serif",
  },
  {
    name: "Fjalla One",
    family: "'Fjalla One', sans-serif",
    category: "Bold Narrow",
  },
  { name: "Exo 2", family: "'Exo 2', sans-serif", category: "Tech Modern" },
  {
    name: "Russo One",
    family: "'Russo One', sans-serif",
    category: "Strong Impact",
  },
  { name: "Satisfy", family: "'Satisfy', cursive", category: "Handwriting" },
  {
    name: "Permanent Marker",
    family: "'Permanent Marker', cursive",
    category: "Marker Style",
  },
  {
    name: "Alfa Slab One",
    family: "'Alfa Slab One', serif",
    category: "Slab Serif",
  },
  {
    name: "Black Han Sans",
    family: "'Black Han Sans', sans-serif",
    category: "K-Pop Bold",
  },
  { name: "Teko", family: "'Teko', sans-serif", category: "Condensed Impact" },
];

const CAPTION_COLORS = [
  { label: "White", value: "#ffffff" },
  { label: "Yellow", value: "#ffd700" },
  { label: "Cyan", value: "#00e5ff" },
  { label: "Red", value: "#ff4444" },
  { label: "Black", value: "#000000" },
];

function detectPlatform(url: string): Platform {
  if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
  if (url.includes("instagram.com")) return "instagram";
  return null;
}

function PlatformIcon({ platform }: { platform: Platform }) {
  if (platform === "youtube")
    return <Youtube className="w-5 h-5" style={{ color: "#ff4444" }} />;
  if (platform === "instagram")
    return <Instagram className="w-5 h-5" style={{ color: "#e040fb" }} />;
  return <span className="text-xl">🔗</span>;
}

export function ReelGenerator() {
  const [url, setUrl] = useState("");
  const [platform, setPlatform] = useState<Platform>(null);
  const [analysisState, setAnalysisState] = useState<AnalysisState>("idle");
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [viralMoments, setViralMoments] = useState<ViralMoment[]>([]);
  const [selectedMoment, setSelectedMoment] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState(30);
  const [selectedFont, setSelectedFont] = useState(0);
  const [captionColor, setCaptionColor] = useState("#ffffff");
  const [captionSize, setCaptionSize] = useState<
    "Small" | "Medium" | "Large" | "XL"
  >("Large");
  const [captionPosition, setCaptionPosition] = useState<
    "Top" | "Center" | "Bottom"
  >("Bottom");
  const [shadowEnabled, setShadowEnabled] = useState(true);
  const [outlineEnabled, setOutlineEnabled] = useState(true);
  const [generationStep, setGenerationStep] = useState<GenerationStep>("idle");
  const [genProgress, setGenProgress] = useState(0);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setPlatform(detectPlatform(url));
  }, [url]);

  const handleAnalyze = () => {
    if (!url.trim()) {
      toast.error("Please paste a YouTube or Instagram URL");
      return;
    }
    setAnalysisState("analyzing");
    setAnalysisProgress(0);
    setViralMoments([]);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setAnalysisProgress(100);
        setTimeout(() => {
          setAnalysisState("done");
          setViralMoments([
            {
              label: "Peak moment 1",
              start: "0:45",
              end: "1:00",
              views: "2.4M views",
            },
            {
              label: "Peak moment 2",
              start: "2:10",
              end: "2:25",
              views: "1.8M views",
            },
            {
              label: "Peak moment 3",
              start: "4:30",
              end: "4:45",
              views: "1.1M views",
            },
          ]);
          setSelectedMoment(0);
        }, 400);
      }
      setAnalysisProgress(Math.min(progress, 100));
    }, 200);
  };

  const handleGenerate = () => {
    if (analysisState !== "done") {
      toast.error("Please analyze a URL first");
      return;
    }
    setGenerationStep("extracting");
    setGenProgress(0);

    const steps: Array<{ step: GenerationStep; duration: number }> = [
      { step: "extracting", duration: 2000 },
      { step: "captions", duration: 2000 },
      { step: "rendering", duration: 2500 },
      { step: "done", duration: 0 },
    ];

    let stepIndex = 0;
    let prog = 0;

    if (progressRef.current) clearInterval(progressRef.current);

    progressRef.current = setInterval(() => {
      prog += 3;
      setGenProgress(Math.min(prog, 100));
      if (prog >= 100 && stepIndex < steps.length - 1) {
        stepIndex++;
        setGenerationStep(steps[stepIndex].step);
        prog = 0;
        setGenProgress(0);
        if (steps[stepIndex].step === "done") {
          if (progressRef.current) clearInterval(progressRef.current);
        }
      }
    }, 80);
  };

  const genStepLabel = {
    idle: "",
    extracting: "Extracting most-viewed segment...",
    captions: `Applying captions in ${FONTS[selectedFont].name}...`,
    rendering: "Rendering reel...",
    done: "Done! Your reel is ready. 🎉",
  }[generationStep];

  return (
    <section
      id="generator"
      className="relative py-24 px-4"
      data-ocid="generator.section"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 glass-card">
            <span>⚡</span>
            <span className="text-muted-foreground">AI Reel Generator</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-4">
            Create Your{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.82 0.22 280), oklch(0.72 0.32 305))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Viral Reel
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Paste any link and customize your reel in seconds
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Step 1: URL */}
          <StepCard step={1} title="Paste Your Video URL">
            <div
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{
                background: "oklch(0.11 0.02 280 / 0.9)",
                border: `1px solid ${platform ? "oklch(0.6 0.3 290 / 0.6)" : "oklch(0.25 0.04 280 / 0.6)"}`,
                boxShadow: platform
                  ? "0 0 20px oklch(0.55 0.3 290 / 0.2)"
                  : "none",
                transition: "all 0.3s ease",
              }}
            >
              <PlatformIcon platform={platform} />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                placeholder="Paste YouTube or Instagram URL..."
                className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm py-1"
                data-ocid="generator.input"
              />
              {platform && (
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-full"
                  style={{
                    background:
                      platform === "youtube"
                        ? "rgba(255,68,68,0.15)"
                        : "rgba(224,64,251,0.15)",
                    color: platform === "youtube" ? "#ff6666" : "#e040fb",
                    border: `1px solid ${platform === "youtube" ? "rgba(255,68,68,0.3)" : "rgba(224,64,251,0.3)"}`,
                  }}
                >
                  {platform === "youtube" ? "YouTube" : "Instagram"}
                </span>
              )}
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={analysisState === "analyzing"}
              className="mt-4 gradient-btn text-white font-bold px-8 py-3 rounded-xl border-0"
              data-ocid="generator.submit_button"
            >
              {analysisState === "analyzing" ? "Analyzing..." : "Analyze Video"}
              {analysisState !== "analyzing" && (
                <ChevronRight className="ml-2 w-4 h-4" />
              )}
            </Button>

            <AnimatePresence>
              {analysisState === "analyzing" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 space-y-2"
                  data-ocid="generator.loading_state"
                >
                  <p className="text-sm text-muted-foreground">
                    Analyzing most-viewed segments...
                  </p>
                  <Progress value={analysisProgress} className="h-2" />
                </motion.div>
              )}
              {analysisState === "done" && viralMoments.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4"
                  data-ocid="generator.success_state"
                >
                  <p
                    className="text-sm font-semibold mb-3"
                    style={{ color: "oklch(0.75 0.2 160)" }}
                  >
                    ✓ Found {viralMoments.length} viral moments
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {viralMoments.map((m, i) => (
                      <button
                        key={m.start}
                        type="button"
                        onClick={() => setSelectedMoment(i)}
                        data-ocid={`generator.item.${i + 1}`}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all",
                          selectedMoment === i
                            ? "text-white"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                        style={{
                          background:
                            selectedMoment === i
                              ? "linear-gradient(135deg, oklch(0.55 0.3 290), oklch(0.6 0.28 320))"
                              : "oklch(0.16 0.025 280 / 0.6)",
                          border: "1px solid oklch(0.3 0.05 290 / 0.4)",
                          boxShadow:
                            selectedMoment === i
                              ? "0 0 15px oklch(0.55 0.3 290 / 0.3)"
                              : "none",
                        }}
                      >
                        <span className="text-yellow-400">🔥</span>
                        <span>
                          {m.start}–{m.end}
                        </span>
                        <span className="opacity-60">{m.views}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </StepCard>

          {/* Step 2: Duration */}
          <StepCard step={2} title="Select Reel Duration">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {DURATIONS.map((d) => (
                <button
                  key={d.seconds}
                  type="button"
                  onClick={() => setSelectedDuration(d.seconds)}
                  data-ocid="generator.toggle"
                  className={cn(
                    "relative flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200",
                    selectedDuration === d.seconds
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  style={{
                    background:
                      selectedDuration === d.seconds
                        ? "linear-gradient(135deg, oklch(0.55 0.3 290 / 0.3), oklch(0.6 0.28 320 / 0.2))"
                        : "oklch(0.14 0.02 280 / 0.5)",
                    borderColor:
                      selectedDuration === d.seconds
                        ? "oklch(0.65 0.3 290 / 0.7)"
                        : "oklch(0.25 0.04 280 / 0.4)",
                    boxShadow:
                      selectedDuration === d.seconds
                        ? "0 0 20px oklch(0.55 0.3 290 / 0.25)"
                        : "none",
                  }}
                >
                  {d.popular && (
                    <span
                      className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.6 0.32 290), oklch(0.65 0.28 320))",
                        color: "white",
                      }}
                    >
                      Popular
                    </span>
                  )}
                  <span className="font-display font-bold text-xl">
                    {d.label}
                  </span>
                  <span className="text-xs opacity-70 text-center leading-tight">
                    {d.platform}
                  </span>
                  <div
                    className="w-full h-1 rounded-full overflow-hidden"
                    style={{ background: "oklch(0.2 0.03 280)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${d.score}%`,
                        background:
                          "linear-gradient(90deg, oklch(0.6 0.3 290), oklch(0.7 0.28 320))",
                      }}
                    />
                  </div>
                  <span className="text-xs opacity-50">
                    {d.score}% engagement
                  </span>
                </button>
              ))}
            </div>
          </StepCard>

          {/* Step 3: Font */}
          <StepCard step={3} title="Caption Font — 24 Styles" id="fonts">
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[520px] overflow-y-auto pr-1"
              style={{ scrollbarWidth: "thin" }}
            >
              {FONTS.map((font, i) => (
                <button
                  key={font.name}
                  type="button"
                  onClick={() => setSelectedFont(i)}
                  data-ocid={`generator.item.${i + 1}`}
                  className={cn(
                    "flex flex-col items-start gap-2 p-3 rounded-xl border transition-all duration-200 text-left",
                    selectedFont === i ? "" : "hover:border-opacity-60",
                  )}
                  style={{
                    background:
                      selectedFont === i
                        ? "linear-gradient(135deg, oklch(0.55 0.3 290 / 0.25), oklch(0.6 0.28 320 / 0.15))"
                        : "oklch(0.13 0.02 280 / 0.5)",
                    borderColor:
                      selectedFont === i
                        ? "oklch(0.65 0.3 290 / 0.7)"
                        : "oklch(0.22 0.04 280 / 0.4)",
                    boxShadow:
                      selectedFont === i
                        ? "0 0 15px oklch(0.55 0.3 290 / 0.2)"
                        : "none",
                  }}
                >
                  <div
                    className="text-lg font-bold leading-tight w-full truncate"
                    style={{
                      fontFamily: font.family,
                      color:
                        selectedFont === i ? "white" : "oklch(0.85 0.05 280)",
                    }}
                  >
                    Your Caption
                  </div>
                  <div className="text-xs font-semibold text-foreground truncate w-full">
                    {font.name}
                  </div>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: "oklch(0.55 0.3 290 / 0.15)",
                      color: "oklch(0.75 0.2 290)",
                      border: "1px solid oklch(0.55 0.3 290 / 0.25)",
                    }}
                  >
                    {font.category}
                  </span>
                </button>
              ))}
            </div>
          </StepCard>

          {/* Step 4: Caption Style */}
          <StepCard step={4} title="Caption Style">
            <div className="space-y-5">
              {/* Color */}
              <div>
                <span className="text-sm font-semibold text-muted-foreground mb-3 block">
                  Text Color
                </span>
                <div className="flex items-center gap-3 flex-wrap">
                  {CAPTION_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setCaptionColor(c.value)}
                      data-ocid="generator.toggle"
                      className="w-8 h-8 rounded-full transition-all duration-200 hover:scale-110"
                      style={{
                        background: c.value,
                        border:
                          captionColor === c.value
                            ? "3px solid oklch(0.75 0.28 290)"
                            : "2px solid oklch(0.3 0.04 280 / 0.5)",
                        boxShadow:
                          captionColor === c.value
                            ? `0 0 12px ${c.value}88`
                            : "none",
                      }}
                      title={c.label}
                    />
                  ))}
                  <label className="relative cursor-pointer">
                    <span className="text-xs text-muted-foreground">
                      Custom
                    </span>
                    <input
                      type="color"
                      value={captionColor}
                      onChange={(e) => setCaptionColor(e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      data-ocid="generator.input"
                    />
                  </label>
                </div>
              </div>

              {/* Size */}
              <div>
                <span className="text-sm font-semibold text-muted-foreground mb-3 block">
                  Text Size
                </span>
                <div className="flex gap-2">
                  {(["Small", "Medium", "Large", "XL"] as const).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setCaptionSize(size)}
                      data-ocid="generator.toggle"
                      className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                      style={{
                        background:
                          captionSize === size
                            ? "linear-gradient(135deg, oklch(0.55 0.3 290), oklch(0.6 0.28 320))"
                            : "oklch(0.16 0.025 280 / 0.6)",
                        border: `1px solid ${captionSize === size ? "oklch(0.65 0.3 290 / 0.6)" : "oklch(0.25 0.04 280 / 0.4)"}`,
                        color:
                          captionSize === size
                            ? "white"
                            : "oklch(0.6 0.03 280)",
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Position */}
              <div>
                <span className="text-sm font-semibold text-muted-foreground mb-3 block">
                  Caption Position
                </span>
                <div className="flex gap-2">
                  {(["Top", "Center", "Bottom"] as const).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setCaptionPosition(pos)}
                      data-ocid="generator.toggle"
                      className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                      style={{
                        background:
                          captionPosition === pos
                            ? "linear-gradient(135deg, oklch(0.55 0.3 290), oklch(0.6 0.28 320))"
                            : "oklch(0.16 0.025 280 / 0.6)",
                        border: `1px solid ${captionPosition === pos ? "oklch(0.65 0.3 290 / 0.6)" : "oklch(0.25 0.04 280 / 0.4)"}`,
                        color:
                          captionPosition === pos
                            ? "white"
                            : "oklch(0.6 0.03 280)",
                      }}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-6">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={shadowEnabled}
                    onCheckedChange={setShadowEnabled}
                    data-ocid="generator.switch"
                  />
                  <span className="text-sm text-muted-foreground">
                    Text Shadow
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={outlineEnabled}
                    onCheckedChange={setOutlineEnabled}
                    data-ocid="generator.switch"
                  />
                  <span className="text-sm text-muted-foreground">
                    Text Outline
                  </span>
                </div>
              </div>

              {/* Preview */}
              <div
                className="relative rounded-xl overflow-hidden"
                style={{
                  aspectRatio: "9/5",
                  background:
                    "linear-gradient(135deg, oklch(0.12 0.03 280), oklch(0.15 0.04 300))",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <Smartphone className="w-24 h-24 text-muted-foreground" />
                </div>
                <div
                  className="absolute left-0 right-0 px-4"
                  style={{
                    [captionPosition === "Top"
                      ? "top"
                      : captionPosition === "Bottom"
                        ? "bottom"
                        : "top"]: captionPosition === "Center" ? "50%" : "12px",
                    transform:
                      captionPosition === "Center"
                        ? "translateY(-50%)"
                        : undefined,
                    textAlign: "center",
                    fontFamily: FONTS[selectedFont].family,
                    color: captionColor,
                    fontSize: {
                      Small: "14px",
                      Medium: "18px",
                      Large: "22px",
                      XL: "28px",
                    }[captionSize],
                    fontWeight: "bold",
                    textShadow: shadowEnabled
                      ? "0 2px 8px rgba(0,0,0,0.8)"
                      : "none",
                    WebkitTextStroke: outlineEnabled
                      ? "1px rgba(0,0,0,0.8)"
                      : "none",
                  }}
                >
                  Your Caption Here
                </div>
              </div>
            </div>
          </StepCard>

          {/* Step 5: Generate */}
          <StepCard step={5} title="Generate Your Reel">
            <Button
              onClick={handleGenerate}
              disabled={generationStep !== "idle" && generationStep !== "done"}
              className="w-full shimmer-btn text-white font-bold py-5 rounded-xl border-0 text-lg"
              data-ocid="generator.primary_button"
            >
              {generationStep === "idle" && "Generate My Reel ✨"}
              {generationStep === "done" && "Generate New Reel ✨"}
              {generationStep !== "idle" &&
                generationStep !== "done" &&
                "Generating..."}
            </Button>

            <AnimatePresence>
              {generationStep !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-6 space-y-4"
                >
                  {/* Steps */}
                  <div className="space-y-3">
                    {(
                      [
                        {
                          key: "extracting",
                          label: "Extracting most-viewed segment",
                        },
                        {
                          key: "captions",
                          label: `Applying captions in ${FONTS[selectedFont].name}`,
                        },
                        { key: "rendering", label: "Rendering reel" },
                        { key: "done", label: "Done! Your reel is ready" },
                      ] as const
                    ).map((s, i) => {
                      const stepOrder = [
                        "extracting",
                        "captions",
                        "rendering",
                        "done",
                      ];
                      const currentIndex = stepOrder.indexOf(generationStep);
                      const sIndex = stepOrder.indexOf(s.key);
                      const isActive = currentIndex === sIndex;
                      const isDone = currentIndex > sIndex;

                      return (
                        <div key={s.key} className="flex items-center gap-3">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-300"
                            style={{
                              background: isDone
                                ? "oklch(0.6 0.2 160)"
                                : isActive
                                  ? "linear-gradient(135deg, oklch(0.6 0.32 290), oklch(0.65 0.28 320))"
                                  : "oklch(0.2 0.03 280)",
                              color:
                                isDone || isActive
                                  ? "white"
                                  : "oklch(0.45 0.03 280)",
                            }}
                          >
                            {isDone ? <Check className="w-3 h-3" /> : i + 1}
                          </div>
                          <span
                            className="text-sm transition-colors duration-300"
                            style={{
                              color: isDone
                                ? "oklch(0.75 0.2 160)"
                                : isActive
                                  ? "oklch(0.9 0.05 280)"
                                  : "oklch(0.4 0.03 280)",
                            }}
                          >
                            {s.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {generationStep !== "done" && (
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">
                        {genStepLabel}
                      </p>
                      <Progress
                        value={genProgress}
                        className="h-2"
                        data-ocid="generator.loading_state"
                      />
                    </div>
                  )}

                  {/* Done state */}
                  {generationStep === "done" && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4"
                      data-ocid="generator.success_state"
                    >
                      {/* Mockup phone */}
                      <div className="flex justify-center">
                        <div
                          className="relative w-36 rounded-3xl overflow-hidden float-anim"
                          style={{
                            aspectRatio: "9/16",
                            background:
                              "linear-gradient(135deg, oklch(0.18 0.04 290), oklch(0.22 0.06 310))",
                            border: "1px solid oklch(0.65 0.3 290 / 0.5)",
                            boxShadow: "0 0 40px oklch(0.55 0.3 290 / 0.4)",
                          }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div
                              className="w-12 h-12 rounded-full flex items-center justify-center"
                              style={{
                                background:
                                  "linear-gradient(135deg, oklch(0.6 0.32 290), oklch(0.65 0.28 320))",
                              }}
                            >
                              <span className="text-xl">▶</span>
                            </div>
                          </div>
                          <div
                            className="absolute bottom-4 left-2 right-2 text-center"
                            style={{
                              fontFamily: FONTS[selectedFont].family,
                              color: captionColor,
                              fontSize: "10px",
                              fontWeight: "bold",
                              textShadow: shadowEnabled
                                ? "0 1px 4px rgba(0,0,0,0.8)"
                                : "none",
                            }}
                          >
                            Your Caption Here
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3 justify-center flex-wrap">
                        <Button
                          onClick={() =>
                            toast.info(
                              "In full version, reel downloads instantly!",
                            )
                          }
                          className="gradient-btn text-white font-semibold rounded-xl border-0 flex items-center gap-2"
                          data-ocid="generator.secondary_button"
                        >
                          <Download className="w-4 h-4" /> Download Reel
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => toast.success("Share link copied!")}
                          className="rounded-xl flex items-center gap-2"
                          data-ocid="generator.secondary_button"
                        >
                          <Share2 className="w-4 h-4" /> Share
                        </Button>
                      </div>
                      <p className="text-center text-xs text-muted-foreground">
                        ✨ Reel generated with{" "}
                        <span
                          className="font-semibold"
                          style={{ color: "oklch(0.75 0.2 290)" }}
                        >
                          {FONTS[selectedFont].name}
                        </span>{" "}
                        font · {selectedDuration}s duration
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </StepCard>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  title,
  children,
  id,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-6 sm:p-8"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.13 0.025 280 / 0.9), oklch(0.11 0.018 280 / 0.8))",
        border: "1px solid oklch(0.25 0.045 285 / 0.4)",
        backdropFilter: "blur(16px)",
      }}
    >
      <div className="flex items-center gap-4 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-base shrink-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.6 0.32 290), oklch(0.65 0.28 320))",
            boxShadow: "0 0 20px oklch(0.55 0.3 290 / 0.4)",
            color: "white",
          }}
        >
          {step}
        </div>
        <h3 className="font-display font-bold text-xl text-foreground">
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  );
}
