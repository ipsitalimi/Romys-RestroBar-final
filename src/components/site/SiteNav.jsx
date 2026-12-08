import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

const linkBase =
  "text-[9px] uppercase tracking-[0.3em] text-[#183B27]/65 transition-colors duration-300 hover:text-[#183B27] data-[status=active]:text-[#183B27]";

export default function SiteNav() {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToReservations = () => {
    if (window.location.pathname === "/") {
      document.getElementById("reservations")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-500",
        scrolled ? "bg-[#F5F0E5]/85 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-14">
        <div className="flex items-center gap-6 sm:gap-9">
          <Link to="/" className={linkBase}>
            Home
          </Link>
          <Link to="/menu" className={linkBase}>
            Menu
          </Link>
        </div>
        <div className="flex items-center gap-6 sm:gap-9">
          <Link
            to="/"
            hash="reservations"
            onClick={scrollToReservations}
            className={cn(linkBase, "hidden sm:inline")}
          >
            Reservations
          </Link>
          <Link
            to="/"
            hash="reservations"
            onClick={scrollToReservations}
            className={cn(linkBase, "sm:hidden")}
          >
            Reserve
          </Link>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open your basket, ${count} ${count === 1 ? "item" : "items"}`}
            className={cn(linkBase, "flex items-center gap-1.5")}
          >
            <span>Order</span>
            <span className="tabular-nums">({count})</span>
          </button>
        </div>
      </nav>
    </header>
  );
}