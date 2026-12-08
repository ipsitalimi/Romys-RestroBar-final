import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const TIMES = ["12:30", "13:00", "13:30", "14:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];
const GUESTS = ["1", "2", "3", "4", "5", "6", "7", "8", "9+"];
const SEATING = ["Inside", "Courtyard", "Bar", "Outdoor"];

const fieldClass =
  "w-full appearance-none border-0 border-b border-[#183B27]/25 bg-transparent px-0 py-3 font-body text-[15px] text-[#183B27] outline-none transition-colors focus:border-[#183B27]";

function Label({ children, error }) {
  return (
    <span className="flex items-baseline justify-between gap-3">
      <span className="text-annotation text-[#183B27]/50">{children}</span>
      {error ? <span className="text-[10px] italic text-[#9c3b3b]">{error}</span> : null}
    </span>
  );
}

export default function ReservationForm() {
  const [form, setForm] = useState({ date: "", time: "", guests: "2", seating: "Inside", requests: "" });
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(null);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    setMinDate(iso);
  }, []);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.date) next.date = "choose a date";
    else if (minDate && form.date < minDate) next.date = "that date has passed";
    if (!form.time) next.time = "choose a time";
    if (!form.seating) next.seating = "choose a seat";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setConfirmed({
      ...form,
      pretty: new Date(`${form.date}T12:00:00`).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
    });
  };

  if (confirmed) {
    return (
      <div className="border border-[#183B27]/25 bg-[#F5F0E5]/60 p-7 sm:p-9">
        <p className="text-annotation text-[#183B27]/45">Table requested</p>
        <p className="mt-5 font-display text-[clamp(1.6rem,5vw,2.2rem)] font-light leading-tight text-[#183B27]">
          {confirmed.pretty}
          <br />
          {confirmed.time} · {confirmed.guests} {confirmed.guests === "1" ? "guest" : "guests"}
        </p>
        <p className="mt-4 text-[13px] leading-relaxed text-[#183B27]/70">
          {confirmed.seating} seating
          {confirmed.requests ? ` — “${confirmed.requests}”` : ""}
        </p>
        <p className="mt-6 border-t border-[#183B27]/15 pt-4 text-[11px] italic leading-relaxed text-[#183B27]/50">
          This is a demonstration request. It has not been sent to the restaurant and no table is
          held.
        </p>
        <button
          type="button"
          onClick={() => setConfirmed(null)}
          className="mt-6 text-[9px] uppercase tracking-[0.3em] text-[#183B27] underline decoration-[#183B27]/30 underline-offset-4 transition-colors hover:decoration-[#183B27]"
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <Label error={errors.date}>Date</Label>
          <input
            type="date"
            value={form.date}
            min={minDate || undefined}
            onChange={(event) => update("date", event.target.value)}
            className={cn(fieldClass, "mt-1")}
          />
        </label>
        <label className="block">
          <Label error={errors.time}>Time</Label>
          <select
            value={form.time}
            onChange={(event) => update("time", event.target.value)}
            className={cn(fieldClass, "mt-1")}
          >
            <option value="">Select a time</option>
            {TIMES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <Label>Guests</Label>
        <select
          value={form.guests}
          onChange={(event) => update("guests", event.target.value)}
          className={cn(fieldClass, "mt-1")}
        >
          {GUESTS.map((guest) => (
            <option key={guest} value={guest}>
              {guest} {guest === "1" ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </label>

      <div>
        <Label error={errors.seating}>Seating preference</Label>
        <div className="mt-3 flex flex-wrap gap-2">
          {SEATING.map((seat) => (
            <button
              key={seat}
              type="button"
              onClick={() => update("seating", seat)}
              className={cn(
                "border px-4 py-2.5 text-[9px] uppercase tracking-[0.26em] transition-colors",
                form.seating === seat
                  ? "border-[#183B27] bg-[#183B27] text-[#F5F0E5]"
                  : "border-[#183B27]/25 text-[#183B27]/70 hover:border-[#183B27]/60"
              )}
            >
              {seat}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <Label>Special requests (optional)</Label>
        <textarea
          rows={2}
          value={form.requests}
          maxLength={220}
          onChange={(event) => update("requests", event.target.value)}
          placeholder="Birthday, allergies, a quiet corner…"
          className={cn(fieldClass, "mt-1 resize-none placeholder:text-[#183B27]/30")}
        />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-3 bg-[#183B27] px-7 py-4 text-[9px] uppercase tracking-[0.32em] text-[#F5F0E5] transition-colors hover:bg-[#245136]"
        >
          Request a table
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
        <p className="max-w-[24ch] text-[10px] italic leading-relaxed text-[#183B27]/45">
          Demonstration only — no request leaves this page.
        </p>
      </div>
    </form>
  );
}