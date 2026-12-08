import Photo from "@/components/home/Photo";
import Reveal from "@/components/site/Reveal";
import { cn } from "@/lib/utils";
import MenuItemRow from "./MenuItemRow";

export default function MenuCategory({ category, index }) {
  return (
    <section
      id={category.id}
      className="scroll-mt-[124px] px-5 py-9 sm:px-8 lg:px-14 lg:py-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="flex items-baseline justify-between gap-6 border-b border-[#183B27]/20 pb-3">
          <h2 className="font-display text-[clamp(1.6rem,6.2vw,2.9rem)] font-light leading-none tracking-[-0.02em] text-[#183B27]">
            {category.label}
          </h2>
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#183B27]/35">
            {String(index + 1).padStart(2, "0")}
          </span>
        </Reveal>

        {category.note ? (
          <p className="mt-2.5 text-[10px] italic tracking-[0.02em] text-[#183B27]/50">
            {category.note}
          </p>
        ) : null}

        <div className="mt-7 grid gap-x-16 gap-y-6 lg:grid-cols-2">
          {category.items.map((item) => (
            <MenuItemRow key={item.id} item={item} />
          ))}
        </div>

        {category.photo ? (
          <Reveal className="mt-9 grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Photo
                src={category.photo.src}
                alt={category.photo.label}
                className={cn("w-full", category.photo.ratio)}
              />
            </div>
            <p className="text-[11px] italic leading-relaxed text-[#183B27]/50 lg:col-span-4 lg:col-start-9 lg:pb-2">
              {category.photo.caption}
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}