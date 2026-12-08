import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/lib/cart-store";
import BasketStep from "./BasketStep";
import CheckoutStep from "./CheckoutStep";
import OrderDone from "./OrderDone";

export default function CartDrawer() {
  const { open, closeCart, step, count } = useCart();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeCart]);

  const titles = {
    basket: `Your basket${count > 0 ? ` (${count})` : ""}`,
    checkout: "Checkout",
    done: "Order placed",
  };

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="Close basket"
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 h-full w-full cursor-default bg-[#183B27]/35 backdrop-blur-[2px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={titles[step]}
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-[#F5F0E5] shadow-[-20px_0_60px_rgba(24,59,39,0.15)]"
          >
            <div className="flex items-center justify-between border-b border-[#183B27]/15 px-5 py-4">
              <h2 className="text-[9px] uppercase tracking-[0.32em] text-[#183B27]">{titles[step]}</h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close basket"
                className="-mr-2 px-2 py-1 text-[15px] leading-none text-[#183B27]/50 transition-colors hover:text-[#183B27]"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {step === "basket" ? <BasketStep /> : null}
              {step === "checkout" ? <CheckoutStep /> : null}
              {step === "done" ? <OrderDone /> : null}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}