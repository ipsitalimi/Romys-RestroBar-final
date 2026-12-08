import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

const fieldClass =
  "mt-1 w-full appearance-none border-0 border-b border-[#183B27]/25 bg-transparent px-0 py-2.5 font-body text-[14px] text-[#183B27] outline-none transition-colors placeholder:text-[#183B27]/30 focus:border-[#183B27]";

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-annotation text-[#183B27]/50">{label}</span>
        {error ? <span className="text-[10px] italic text-[#9c3b3b]">{error}</span> : null}
      </span>
      {children}
    </label>
  );
}

export default function CheckoutStep() {
  const {
    items,
    subtotal,
    deliveryFee,
    total,
    orderType,
    setOrderType,
    details,
    updateDetails,
    placeOrder,
    setStep,
  } = useCart();
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (details.name.trim().length < 2) next.name = "tell us your name";
    if (details.phone.replace(/\D/g, "").length < 10) next.phone = "a 10-digit number, please";
    if (orderType === "delivery" && details.address.trim().length < 12) {
      next.address = "we need a full address";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    if (items.length === 0) return;
    placeOrder();
  };

  const update = (key, value) => {
    updateDetails({ [key]: value });
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-7 pb-6">
      <div>
        <p className="text-annotation text-[#183B27]/50">Order type</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { key: "delivery", label: "Delivery" },
            { key: "takeaway", label: "Takeaway" },
          ].map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => setOrderType(option.key)}
              className={cn(
                "border px-4 py-3 text-[9px] uppercase tracking-[0.28em] transition-colors",
                orderType === option.key
                  ? "border-[#183B27] bg-[#183B27] text-[#F5F0E5]"
                  : "border-[#183B27]/25 text-[#183B27]/70 hover:border-[#183B27]/60"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <input
            value={details.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className={fieldClass}
          />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input
            value={details.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="10-digit number"
            inputMode="tel"
            autoComplete="tel"
            className={fieldClass}
          />
        </Field>
      </div>

      {orderType === "delivery" ? (
        <Field label="Delivery address" error={errors.address}>
          <textarea
            rows={2}
            value={details.address}
            onChange={(event) => update("address", event.target.value)}
            placeholder="Flat, building, street, area, landmark"
            autoComplete="street-address"
            className={cn(fieldClass, "resize-none")}
          />
        </Field>
      ) : null}

      <Field label="Notes for the kitchen (optional)">
        <textarea
          rows={2}
          value={details.notes}
          onChange={(event) => update("notes", event.target.value)}
          maxLength={200}
          placeholder="Anything we should know?"
          className={cn(fieldClass, "resize-none")}
        />
      </Field>

      <div className="border-t border-[#183B27]/15 pt-4">
        <p className="text-annotation text-[#183B27]/50">Your order</p>
        <ul className="mt-3 space-y-2">
          {items.map((line) => (
            <li key={line.id} className="flex items-baseline justify-between gap-3 text-[12px]">
              <span className="text-[#183B27]/75">
                {line.qty} × {line.name}
                {line.note ? <em className="block text-[10px] text-[#183B27]/45">{line.note}</em> : null}
              </span>
              <span className="shrink-0 tabular-nums text-[#183B27]/70">
                {formatINR(line.price * line.qty)}
              </span>
            </li>
          ))}
        </ul>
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
      </div>

      <div>
        <button
          type="submit"
          className="w-full bg-[#183B27] py-4 text-[9px] uppercase tracking-[0.32em] text-[#F5F0E5] transition-colors hover:bg-[#245136]"
        >
          Place order · {formatINR(total)}
        </button>
        <button
          type="button"
          onClick={() => setStep("basket")}
          className="mt-3 w-full text-[9px] uppercase tracking-[0.28em] text-[#183B27]/50 transition-colors hover:text-[#183B27]"
        >
          Back to basket
        </button>
        <p className="mt-4 text-[10px] italic leading-relaxed text-[#183B27]/45">
          Demonstration checkout — no payment is taken and no order is sent to the kitchen.
        </p>
      </div>
    </form>
  );
}