import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/format";

export default function MenuItemRow({ item }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const add = () => {
    addItem(item);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="group border-b border-[#183B27]/12 pb-4">
      <div className="flex items-baseline gap-2">
        <h3 className="font-display text-[17px] leading-snug text-[#183B27]">
          {item.name}
          {item.diet ? (
            <span className="ml-2 align-[2px] text-[8px] tracking-[0.18em] text-[#78846A]">
              {item.diet}
            </span>
          ) : null}
        </h3>
        <span className="mb-1 flex-1 border-b border-dotted border-[#183B27]/25" />
        <span className="text-[12px] tabular-nums text-[#183B27]/80">{formatINR(item.price)}</span>
      </div>
      <p className="mt-1 max-w-[46ch] text-[13px] leading-[1.7] text-[#183B27]/70">{item.desc}</p>
      <button
        type="button"
        onClick={add}
        aria-label={`Add ${item.name} to your order`}
        className="mt-2.5 inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.28em] text-[#183B27]/55 transition-colors duration-300 hover:text-[#183B27]"
      >
        {added ? "Added" : "Add"}
        <span aria-hidden="true" className="text-[11px] leading-none">
          {added ? "✓" : "+"}
        </span>
      </button>
    </div>
  );
}