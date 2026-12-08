import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/format";

export default function BasketBar() {
  const { count, total, openCart } = useCart();

  if (count === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-4 lg:hidden">
      <button
        type="button"
        onClick={openCart}
        className="flex w-full items-center justify-between gap-4 bg-[#183B27] px-5 py-4 text-[#F5F0E5] shadow-[0_-8px_30px_rgba(24,59,39,0.25)]"
      >
        <span className="text-[9px] uppercase tracking-[0.3em]">
          {count} {count === 1 ? "item" : "items"}
        </span>
        <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.3em]">
          View basket · {formatINR(total)}
          <span aria-hidden="true">→</span>
        </span>
      </button>
    </div>
  );
}