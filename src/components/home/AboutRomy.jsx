import Kicker from "./Kicker";
import Photo from "./Photo";
import Reveal from "@/components/site/Reveal";
import { PHOTOS } from "@/lib/photos";

export default function AboutRomy() {
  return (
    <section className="relative px-6 pb-16 pt-20 sm:px-10 lg:px-16 lg:pb-24 lg:pt-24">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Kicker>01 — A little about Romy's</Kicker>
        </Reveal>

        <div className="mt-7 lg:mt-10 lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h2 className="font-display text-[clamp(2.9rem,13.5vw,7.4rem)] font-light leading-[0.85] tracking-[-0.035em] text-[#183B27]">
                Come
                <br />
                hungry.
                <br />
                <em className="italic text-[#78846A]">Stay a little</em>
                <br />
                longer.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-[31ch] text-[14.5px] leading-[1.95] text-[#183B27]/75 lg:mt-9 lg:ml-[26%]">
                Romy's is a lively, Mediterranean-inspired restro bar in the heritage quarter —
                where long lunches drift into evenings, the wine stays open, and good food is never
                once rushed.
              </p>
            </Reveal>
          </div>

          <div className="relative mt-10 lg:col-span-5 lg:-mt-10">
            <Reveal delay={0.15}>
              <Photo
                src={PHOTOS.dining}
                alt="A blush-pink banquette and a set table in late afternoon light"
                className="ml-[16%] aspect-[4/5] lg:ml-0"
              />
            </Reveal>
            <p className="font-hand absolute -left-1 bottom-10 w-[40%] rotate-[-2deg] text-[17px] leading-[1.35] text-[#183B27]/70 lg:-left-12 lg:bottom-14">
              lunch that forgets what time it is
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}