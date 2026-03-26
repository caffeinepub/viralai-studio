import { Toaster } from "@/components/ui/sonner";
import { CartSidebar } from "./components/CartSidebar";
import { FeaturedBanner } from "./components/FeaturedBanner";
import { HeroSection } from "./components/HeroSection";
import { ProductSection } from "./components/ProductSection";
import { StoreFooter } from "./components/StoreFooter";
import { StoreNavbar } from "./components/StoreNavbar";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <StoreNavbar />
        <main>
          <HeroSection />
          <FeaturedBanner />
          <ProductSection />
        </main>
        <StoreFooter />
        <CartSidebar />
        <Toaster />
      </div>
    </CartProvider>
  );
}
