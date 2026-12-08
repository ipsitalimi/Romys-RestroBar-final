import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/format";

export default function OrderDone() {
  const { lastOrder, closeCart } = useCart();
  if (!lastOrder) return null;

  const { reference, items, orderType, details, subtotal, deliveryFee, total } = lastOrder;

  return (
    <div className="pb-6">
      <p className="text-annotation text-[#183B27]/45">Order reference</p>
      <p className="mt-2 font-display text-[2rem] font-light tracking-[0.02em] text-[#183B27]">
        {reference}
      </p>

      <div className="mt-6 space-y-2 border-t border-[#183B27]/15 pt-4">
        {items.map((line) => (
          <div key={line.id} className="flex items-baseline justify-between gap-3 text-[12px]">
            <span className="text-[#183B27]/75">
              {line.qty} × {line.name}
              {line.note ? <em className="block text-[10px] text-[#183B27]/45">{line.note}</em> : null}
            </span>
            <span className="shrink-0 tabular-nums text-[#183B27]/70">
              {formatINR(line.price * line.qty)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-2 border-t border-[#183B27]/15 pt-4 text-[12px]">
        <div className="flex justify-between text-[#183B27]/60">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatINR(subtotal)}</span>
        </div>
        <div className="flex justify-between text-[#183B27]/60">
          <span>{orderType === "delivery" ? "Delivery" : "Takeaway"}</span>
          <span className="tabular-nums">{deliveryFee ? formatINR(deliveryFee) : "—"}</span>
        </div>
        <div className="flex items-baseline justify-between border-t border-[#183B27]/15 pt-2">
          <span className="text-annotation text-[#183B27]/50">Total</span>
          <span className="font-display text-[18px] text-[#183B27]">{formatINR(total)}</span>
        </div>
      </div>

      <div className="mt-5 border-t border-[#183B27]/15 pt-4 text-[12px] leading-[1.8] text-[#183B27]/70">
        <p>{details.name}</p>
        <p>{details.phone}</p>
        {orderType === "delivery" ? <p className="mt-1">{details.address}</p> : null}
        {details.notes ? <p className="mt-2 italic text-[#183B27]/50">“{details.notes}”</p> : null}
      </div>

      <p className="mt-5 border border-[#183B27]/20 p-4 text-[10px] italic leading-relaxed text-[#183B27]/55">
        This is a demonstration order. Nothing has been transmitted to the restaurant and no payment
        has been taken.
      </p>

      <button
        type="button"
        onClick={closeCart}
        className="mt-6 w-full bg-[#183B27] py-4 text-[9px] uppercase tracking-[0.32em] text-[#F5F0E5] transition-colors hover:bg-[#245136]"
      >
        Back to the menu
      </button>
    </div>
  );
}