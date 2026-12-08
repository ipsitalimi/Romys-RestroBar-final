import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart-store";

const NAV = [
  { label: "Home", to: "/" },
  { label: "The menu", to: "/menu" },
  { label: "Book a table", to: "/", hash: "reservations" },
  { label: "Visit", to: "/", hash: "visit" },
];

export default function HomeNav() {
  const { count, openCart } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const goTo = (item) => {
    setOpen(false);
    if (item.to === "/menu") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    if (item.hash && window.location.pathname === "/") {
      window.setTimeout(
        () => document.getElementById(item.hash)?.scrollIntoView({ behavior: "smooth", block: "start" }),
        60
      );
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="flex items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="group flex h-10 w-10 flex-col items-start justify-center gap-[6px] text-[#183B27]"
          >
            <span className="block h-px w-6 bg-current transition-all duration-300 group-hover:w-4" />
            <span className="block h-px w-4 bg-current transition-all duration-300 group-hover:w-6" />
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open your basket, ${count} ${count === 1 ? "item" : "items"}`}
            className="flex items-baseline gap-1.5 text-[#183B27]"
          >
            <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.2} aria-hidden="true" />
            <span className="text-[9px] tabular-nums tracking-[0.1em]">{count}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-[#183B27] text-[#F5F0E5]"
          >
            <div className="flex h-full flex-col px-6 py-5 sm:px-10">
              <div className="flex items-center justify-between">
                <span className="text-[8px] uppercase tracking-[0.42em] text-[#F5F0E5]/45">
                  Romy's Restro Bar
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center text-[#F5F0E5]"
                >
                  <X className="h-5 w-5" strokeWidth={1.2} />
                </button>
              </div>

              <nav className="my-auto flex flex-col gap-1">
                {NAV.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    hash={item.hash}
                    onClick={() => goTo(item)}
                    className="border-b border-[#F5F0E5]/15 py-4 font-display text-[clamp(2rem,9vw,3.6rem)] font-light leading-none tracking-[-0.02em] text-[#F5F0E5] transition-colors hover:text-[#E3A9B7]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-1 pb-2 text-[9px] uppercase leading-[2.1] tracking-[0.32em] text-[#F5F0E5]/45">
                <span>Mediterranean kitchen &amp; bar</span>
                <span>Heritage quarter, Mumbai</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}