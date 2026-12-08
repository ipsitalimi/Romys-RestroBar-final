import { motion, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="relative"
      style={{ transformOrigin: "left center", transformPerspective: 1200 }}
      initial={reduce ? false : { opacity: 0, rotateY: 7, x: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, rotateY: 0, x: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 1.05, ease: [0.2, 0.7, 0.2, 1], delay: index * 0.08 }}
    >
      <div className="relative">
        <Photo src={drink.src} alt={drink.alt} className={layout.frame} />
        <span
          className={cn(
            "absolute z-10 w-[40%] rounded-[2px] bg-[#F5F0E5]/65 px-2 py-1 text-[12px] italic leading-[1.35] text-[#183B27]/75 shadow-[0_1px_8px_rgba(24,59,39,0.06)] backdrop-blur-[3px]",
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
        <p className="mt-2 text-[12.5px] leading-[1.6] text-[#183B27]/65">{drink.desc}</p>
      </div>
    </motion.article>
  );
}