import { Heart } from "lucide-react";

const SHOP_LINKS = [
  "T-Shirts",
  "Shirts",
  "Tops",
  "Bodycon Dresses",
  "Mini Dresses",
  "Maxi Dresses",
];
const HELP_LINKS = [
  "Size Guide",
  "Shipping Info",
  "Return Policy",
  "Contact Us",
  "FAQ",
];

export function StoreFooter() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="footer-dark text-white py-12 px-4 mt-8">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <h3
              className="font-display font-black text-2xl mb-3"
              style={{
                background: "linear-gradient(135deg, #00e5ff, #0f6e73)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              StyleVerse
            </h3>
            <p className="text-sm opacity-70 max-w-xs leading-relaxed">
              Discover fashion that speaks to your soul. T-shirts, dresses, tops
              &amp; more — starting at just Rs. 10.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-4 opacity-60">
              Shop
            </h4>
            <ul className="space-y-2">
              {SHOP_LINKS.map((item) => (
                <li key={item}>
                  <a
                    href="#products"
                    data-ocid="footer.link"
                    className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-4 opacity-60">
              Help
            </h4>
            <ul className="space-y-2">
              {HELP_LINKS.map((item) => (
                <li key={item}>
                  <span
                    data-ocid="footer.link"
                    className="text-sm opacity-70 cursor-default"
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p className="text-xs opacity-50">
            © {year}. Built with{" "}
            <Heart
              size={12}
              className="inline text-pink-400"
              fill="currentColor"
            />{" "}
            using{" "}
            <a
              href={caffeineUrl}
              className="opacity-80 hover:opacity-100 transition-opacity underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs opacity-40">
            All prices in Indian Rupees (Rs.)
          </p>
        </div>
      </div>
    </footer>
  );
}
