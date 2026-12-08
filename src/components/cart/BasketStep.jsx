import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/format";

export default function BasketStep() {
  const {
    items,
    subtotal,
    increment,
    decrement,
    removeItem,
    setNote,
    setStep,
    closeCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-5 py-24 text-center">
        <p className="font-display text-[1.7rem] font-light text-[#183B27]">Nothing here yet.</p>
        <p className="max-w-[26ch] text-[13px] leading-relaxed text-[#183B27]/60">
          Add something from the menu and it will turn up here.
        </p>
        <Link
          to="/menu"
          onClick={closeCart}
          className="mt-2 border-b border-[#183B27]/40 pb-1 text-[9px] uppercase tracking-[0.3em] text-[#183B27] transition-colors hover:border-[#183B27]"
        >
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1">
        {items.map((line) => (
          <div key={line.id} className="border-b border-[#183B27]/12 py-4">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[15px] leading-snug text-[#183B27]">{line.name}</h3>
              <span className="shrink-0 text-[12px] tabular-nums text-[#183B27]/80">
                {formatINR(line.price * line.qty)}
              </span>
            </div>
            <input
              value={line.note}
              onChange={(event) => setNote(line.id, event.target.value)}
              placeholder="Add a note — no chilli, extra lemon…"
              maxLength={120}
              className="mt-2 w-full border-0 border-b border-transparent bg-transparent px-0 py-1 text-[11px] text-[#183B27]/80 outline-none transition-colors placeholder:text-[#183B27]/30 focus:border-[#183B27]/30"
            />
            <div className="mt-3 flex items-center gap-5">
              <div className="flex items-center border border-[#183B27]/25">
                <button
                  type="button"
                  onClick={() => decrement(line.id)}
                  aria-label={`One fewer ${line.name}`}
                  className="px-3 py-1.5 text-[13px] leading-none text-[#183B27]/70 transition-colors hover:text-[#183B27]"
                >
                  −
                </button>
                <span className="w-6 text-center text-[12px] tabular-nums text-[#183B27]">
                  {line.qty}
                </span>
                <button
                  type="button"
                  onClick={() => increment(line.id)}
                  aria-label={`One more ${line.name}`}
                  className="px-3 py-1.5 text-[13px] leading-none text-[#183B27]/70 transition-colors hover:text-[#183B27]"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeItem(line.id)}
                className="text-[9px] uppercase tracking-[0.24em] text-[#183B27]/40 transition-colors hover:text-[#183B27]"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#183B27]/20 pt-5">
        <div className="flex items-baseline justify-between">
          <span className="text-annotation text-[#183B27]/50">Subtotal</span>
          <span className="font-display text-[18px] text-[#183B27]">{formatINR(subtotal)}</span>
        </div>
        <p className="mt-2 text-[10px] italic text-[#183B27]/45">
          Delivery or takeaway is added at checkout.
        </p>
        <button
          type="button"
          onClick={() => setStep("checkout")}
          className="mt-5 w-full bg-[#183B27] py-4 text-[9px] uppercase tracking-[0.32em] text-[#F5F0E5] transition-colors hover:bg-[#245136]"
        >
          Continue to checkout
        </button>
      </div>
    </div>
  );
}