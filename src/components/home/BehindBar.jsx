import Kicker from "./Kicker";
import Reveal from "@/components/site/Reveal";
import DrinkEntry from "./DrinkEntry";
import { drinks } from "@/data/tasting";

export default function BehindBar() {
  return (
    <section className="relative px-6 pb-16 pt-14 sm:px-10 lg:px-16 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <Kicker>03 — Behind the bar</Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-[clamp(3.4rem,18vw,8.5rem)] font-light leading-[0.78] tracking-[-0.04em] text-[#183B27]">
              One
              <br />
              <em className="italic text-[#78846A]">more?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-[26ch] text-[13.5px] leading-[1.95] text-[#183B27]/70">
              Shaken slowly, poured with intent. Three to start with — the rest are on the menu.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col gap-10 lg:col-span-7 lg:mt-0 lg:gap-14 lg:pt-4">
          {drinks.map((drink, index) => (
            <Reveal key={drink.name} delay={index * 0.04}>
              <DrinkEntry drink={drink} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}