import { Video } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="relative py-12 px-4" data-ocid="footer.section">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.45 0.2 290 / 0.4), transparent)",
        }}
      />
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.6 0.32 290), oklch(0.65 0.28 320))",
                }}
              >
                <Video className="w-4 h-4 text-white" />
              </div>
              <span
                className="font-display font-bold text-lg"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.85 0.2 280), oklch(0.75 0.28 310))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ReelAI
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Free Forever — No credit card required
            </p>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-xs text-muted-foreground">
              © {year}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
                style={{ color: "oklch(0.65 0.22 290)" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
