import { Button } from "@/components/ui/button";
import { Menu, Video, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Fonts", href: "#fonts" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "nav-glass" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2" data-ocid="nav.link">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.6 0.32 290), oklch(0.65 0.28 320))",
              }}
            >
              <Video className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-display font-bold text-xl"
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
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{
                background: "oklch(0.25 0.05 160 / 0.4)",
                border: "1px solid oklch(0.55 0.2 160 / 0.5)",
                color: "oklch(0.75 0.2 160)",
              }}
            >
              \u2713 Free Forever
            </span>
            <a href="#generator" data-ocid="nav.primary_button">
              <Button className="text-white font-semibold px-5 py-2 rounded-full text-sm border-0 gradient-btn">
                Try Free Now
              </Button>
            </a>
          </div>

          <button
            type="button"
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden pb-4 glass-card rounded-xl mt-2 p-4"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
                className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#generator"
              className="block mt-3"
              data-ocid="nav.primary_button"
            >
              <Button className="gradient-btn w-full text-white font-semibold rounded-full border-0">
                Try Free Now
              </Button>
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
