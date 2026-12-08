import Kicker from "./Kicker";
import Photo from "./Photo";
import Reveal from "@/components/site/Reveal";
import { PHOTOS } from "@/lib/photos";

export default function AboutRomy() {
  return (
    <section className="relative px-6 pb-12 pt-12 sm:px-10 lg:px-16 lg:pb-16 lg:pt-16">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Kicker>01 — A little about Romy's</Kicker>
        </Reveal>

        <div className="mt-5 lg:mt-7 lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h2 className="font-display text-[clamp(2.65rem,12.5vw,7.4rem)] font-light leading-[0.91] tracking-[-0.035em] text-[#183B27]">
                A table worth
                <br />
                losing track
                <br />
                of time at.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[34ch] text-[14px] leading-[1.65] text-[#183B27]/75 lg:mt-7 lg:ml-[26%]">
                Somewhere between the first drink and the last plate, the afternoon gets away
                from you. That's rather the point. Romy's is made for long lunches, spontaneous
                dinners and evenings that never quite go to plan.
              </p>
            </Reveal>
          </div>

          <div className="relative mt-6 lg:col-span-5 lg:-mt-8">
            <Reveal delay={0.15}>
              <Photo
                src={PHOTOS.dining}
                alt="A courtyard restaurant framed by flowers and warm afternoon light"
                className="ml-auto aspect-[4/5] w-[92%] lg:ml-0 lg:w-full"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
