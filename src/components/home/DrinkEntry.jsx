import { cn } from "@/lib/utils";
import Photo from "./Photo";

const LAYOUT = [
  {
    frame: "w-[68%] aspect-[3/4]",
    body: "mt-5 max-w-[26ch]",
    note: "right-[4%] top-[7%] rotate-[3deg]",
  },
  {
    frame: "ml-auto w-[58%] aspect-square",
    body: "mt-5 ml-auto max-w-[26ch] text-right",
    note: "left-[2%] top-[44%] rotate-[-3deg]",
  },
  {
    frame: "ml-[6%] w-[74%] aspect-[4/5]",
    body: "mt-5 max-w-[26ch]",
    note: "right-[0%] top-[12%] rotate-[-2deg]",
  },
];

export default function DrinkEntry({ drink, index }) {
  const layout = LAYOUT[index] ?? LAYOUT[0];

  return (
    <article className="relative">
      <div className="relative">
        <Photo src={drink.src} alt={drink.alt} className={layout.frame} />
        <span
          className={cn(
            "font-hand absolute w-[40%] text-[16px] leading-[1.35] text-[#183B27]/65",
            layout.note
          )}
        >
          {drink.note}
        </span>
      </div>
      <div className={layout.body}>
        <h3 className="font-display text-[clamp(1.5rem,6.4vw,2rem)] font-light leading-none tracking-[-0.02em] text-[#183B27]">
          {drink.name}
        </h3>
        <p className="mt-2 text-[12.5px] leading-[1.8] text-[#183B27]/65">{drink.desc}</p>
      </div>
    </article>
  );
}