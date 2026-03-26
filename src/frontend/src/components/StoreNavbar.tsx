import { Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const NAV_LINKS = ["NEW", "WOMEN", "MEN", "3D COLLECTIONS", "TRENDS", "SALE"];

export function StoreNavbar() {
  const { totalItems, setIsOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 nav-glass">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" data-ocid="nav.link" className="flex-shrink-0">
            <span
              className="font-display font-black text-xl tracking-tight"
              style={{
                background: "linear-gradient(135deg, #00e5ff, #0f6e73)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              StyleVerse
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#products"
                data-ocid="nav.link"
                className="text-xs font-bold uppercase tracking-widest transition-colors"
                style={{ color: "rgba(255,255,255,0.7)" }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#00e5ff";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color =
                    "rgba(255,255,255,0.7)";
                }}
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              data-ocid="nav.button"
              className="hidden sm:flex w-8 h-8 items-center justify-center rounded-full transition-colors"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              <Search size={16} />
            </button>

            <button
              type="button"
              data-ocid="nav.button"
              className="hidden sm:flex w-8 h-8 items-center justify-center rounded-full transition-colors"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              <User size={16} />
            </button>

            <button
              type="button"
              data-ocid="nav.button"
              className="hidden sm:flex w-8 h-8 items-center justify-center rounded-full transition-colors"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              <Heart size={16} />
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              data-ocid="nav.button"
              className="relative flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider text-white"
              style={{
                background: "linear-gradient(135deg, #0f6e73, #1a7c7d)",
                boxShadow: "0 4px 15px rgba(15,110,115,0.4)",
              }}
            >
              <ShoppingCart size={14} />
              <span className="hidden sm:inline">CART</span>
              {totalItems > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white font-black"
                  style={{ background: "#ec4899", fontSize: "10px" }}
                >
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              className="lg:hidden w-8 h-8 flex items-center justify-center"
              style={{ color: "rgba(255,255,255,0.8)" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="nav.button"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden pb-3"
            >
              <input
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search for styles..."
                data-ocid="search.search_input"
                className="w-full px-4 py-2 rounded-full text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden border-t"
            style={{
              background: "rgba(11,31,45,0.98)",
              borderColor: "rgba(255,255,255,0.1)",
            }}
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  type="button"
                  data-ocid="nav.button"
                  className="text-sm font-bold uppercase tracking-widest py-2 text-left"
                  style={{ color: "rgba(255,255,255,0.8)" }}
                  onClick={closeMobile}
                >
                  <a href="#products" style={{ color: "inherit" }}>
                    {link}
                  </a>
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
