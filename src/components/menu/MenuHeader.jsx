import Reveal from "@/components/site/Reveal";
import { Image } from "@/components/ui/image";
import { PHOTOS } from "@/lib/photos";

export default function MenuHeader() {
  return (
    <header className="px-5 pb-9 pt-24 sm:px-8 lg:px-14 lg:pb-12 lg:pt-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <p className="text-annotation text-[#183B27]/45">Kitchen &amp; bar — all day</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 font-display text-[clamp(3.2rem,15vw,8.5rem)] font-light leading-[0.84] tracking-[-0.04em] text-[#183B27]">
            The good
            <br />
            <em className="italic text-[#78846A]">stuff.</em>
          </h1>
        </Reveal>
        <div className="mt-8 grid gap-6 border-t border-[#183B27]/20 pt-5 lg:grid-cols-12">
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-[34ch] text-[15px] leading-[1.95] text-[#183B27]/80">
              Made to be ordered, shared, passed around and remembered.
            </p>
          </Reveal>
          <Reveal delay={0.14} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[11px] italic leading-[1.9] text-[#183B27]/50">
              V vegetarian · VG vegan. Order for the table, or just for yourself — we won't tell.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="mt-7 lg:mt-9">
          <div className="ml-auto w-full max-w-[760px] lg:w-[68%]">
            <Image
              src={PHOTOS.menuSpecials}
              alt="Romy's vintage menu and handwritten evening specials beside a pink cocktail and candlelight"
              fittingType="fit"
              originWidth={1408}
              originHeight={1024}
              className="block h-auto w-full"
            />
          </div>
        </Reveal>
      </div>
    </header>
  );
}
