import Kicker from "./Kicker";
import Photo from "./Photo";
import Reveal from "@/components/site/Reveal";
import { PHOTOS } from "@/lib/photos";

export default function ThePlace() {
  return (
    <section className="relative px-6 pb-16 pt-14 sm:px-10 lg:px-16 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <Kicker>04 — The place itself</Kicker>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-[clamp(2.8rem,13vw,7.4rem)] font-light leading-[0.84] tracking-[-0.035em] text-[#183B27]">
                Your table
                <br />
                is <em className="italic text-[#78846A]">waiting.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="mt-5 lg:col-span-5 lg:mt-0 lg:pb-5">
            <p className="max-w-[32ch] text-[13.5px] leading-[1.95] text-[#183B27]/70">
              Bougainvillea at the door, brass at the bar, low light and long tables. Come for one
              drink, stay for the second seating.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-8 pb-20 sm:pb-24 lg:mt-10">
          <Reveal>
            <Photo
              src={PHOTOS.room}
              alt="The dining room at seven, candlelit, with green banquettes and pink chairs"
              className="aspect-[16/10] w-full"
            />
          </Reveal>
          <Photo
            src={PHOTOS.entrance}
            alt="Romy's green door framed by bougainvillea"
            className="absolute bottom-0 left-0 aspect-[3/4] w-[44%] rotate-[-2deg] sm:w-[34%]"
          />
          <Photo
            src={PHOTOS.corner}
            alt="A corner table with brass cutlery, linen and a single rose"
            className="absolute bottom-4 right-0 hidden aspect-square w-[26%] rotate-[2.5deg] sm:block"
          />
        </div>
      </div>
    </section>
  );
}