import { Image } from "@/components/ui/image";
import { PHOTOS } from "@/lib/photos";

export default function Course05({ course }) {
  return (
    <article className="relative mt-11 border-t border-[#183B27]/12 pt-7 text-center lg:mt-14 lg:pt-10">
      <span className="font-display text-[1.7rem] font-light leading-none text-[#E3A9B7]">
        {course.n}
      </span>
      <p className="mt-2.5 text-[8px] uppercase tracking-[0.36em] text-[#183B27]/45">
        {course.label}
      </p>
      <h3 className="mx-auto mt-2.5 max-w-[16ch] font-display text-[clamp(1.6rem,7vw,2.4rem)] font-light leading-[1.05] tracking-[-0.02em] text-[#183B27]">
        {course.name}
      </h3>
      <p className="mx-auto mt-2.5 max-w-[28ch] text-[13px] leading-[1.85] text-[#183B27]/70">
        {course.desc}
      </p>
      <div className="mx-auto mt-6 w-full max-w-[620px]">
        <Image
          src={PHOTOS.dessertCoffee}
          alt="A tiramisu-style dessert, pistachio ice cream and espresso on vintage floral china, framed in ivory"
          fittingType="fit"
          originWidth={1408}
          originHeight={1024}
          className="block h-auto w-full"
        />
      </div>
    </article>
  );
}
