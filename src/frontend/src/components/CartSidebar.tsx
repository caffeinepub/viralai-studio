import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";

export function CartSidebar() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            style={{ background: "rgba(0,0,0,0.5)" }}
            onClick={() => setIsOpen(false)}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            data-ocid="cart.sheet"
            className="fixed right-0 top-0 h-full w-full sm:w-96 z-50 flex flex-col"
            style={{ background: "#faf8f5" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between p-5 border-b"
              style={{ borderColor: "oklch(0.82 0.05 170)" }}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} style={{ color: "#0f6e73" }} />
                <h2 className="font-black text-lg text-foreground">
                  Your Cart
                </h2>
                {totalItems > 0 && (
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white font-black text-xs"
                    style={{ background: "#0f6e73" }}
                  >
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                data-ocid="cart.close_button"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {items.length === 0 ? (
                <div
                  data-ocid="cart.empty_state"
                  className="flex-1 flex flex-col items-center justify-center gap-4 py-20"
                >
                  <ShoppingBag
                    size={48}
                    style={{ color: "oklch(0.70 0.04 170)" }}
                  />
                  <p className="text-muted-foreground font-semibold">
                    Your cart is empty
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    data-ocid="cart.primary_button"
                    className="teal-btn px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item, i) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    data-ocid={`cart.item.${i + 1}`}
                    className="flex gap-3 p-3 rounded-2xl"
                    style={{
                      background: "white",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    }}
                  >
                    <div
                      className="w-16 h-16 rounded-xl flex-shrink-0"
                      style={{ background: item.product.gradient }}
                    />

                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate text-foreground">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground mb-2">
                        {item.product.category}
                      </p>

                      <div className="flex items-center justify-between">
                        <div
                          className="flex items-center gap-1 rounded-lg overflow-hidden"
                          style={{ border: "1px solid oklch(0.82 0.05 170)" }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            data-ocid={`cart.secondary_button.${i + 1}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-7 text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            data-ocid={`cart.primary_button.${i + 1}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className="font-black text-sm"
                            style={{ color: "#0f6e73" }}
                          >
                            Rs. {item.product.price * item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            data-ocid={`cart.delete_button.${i + 1}`}
                            className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-destructive/10 transition-colors"
                            style={{ color: "#ef4444" }}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div
                className="p-5 border-t"
                style={{ borderColor: "oklch(0.82 0.05 170)" }}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-muted-foreground">
                    Total
                  </span>
                  <span
                    className="font-black text-2xl"
                    style={{ color: "#0f6e73" }}
                  >
                    Rs. {totalPrice}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    toast.success("Checkout coming soon! Stay tuned 🛍️")
                  }
                  data-ocid="cart.submit_button"
                  className="w-full teal-btn py-4 rounded-2xl font-black uppercase tracking-wider text-sm text-white"
                >
                  Checkout — Rs. {totalPrice}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
