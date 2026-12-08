import Photo from "../Photo";

export default function Course04({ course }) {
  return (
    <article className="relative mt-11 border-t border-[#183B27]/12 pt-7 lg:mt-14 lg:pt-12">
      <p className="text-[8px] uppercase tracking-[0.36em] text-[#183B27]/45">
        {course.n} — {course.label}
      </p>
      <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-10">
        <h3 className="mt-3.5 font-display text-[clamp(2rem,9.5vw,3.4rem)] font-light leading-[0.92] tracking-[-0.03em] text-[#183B27] lg:col-span-7">
          {course.name}
        </h3>
        <p className="mt-2.5 max-w-[34ch] text-[13px] leading-[1.85] text-[#183B27]/70 lg:col-span-4 lg:col-start-9 lg:pb-2">
          {course.desc}
        </p>
      </div>

      <div className="relative mt-7 lg:mt-8">
        <Photo src={course.src} alt={course.alt} className="aspect-[16/10] w-full" />
        <span className="font-hand absolute -top-4 right-3 rotate-[-4deg] bg-[#F5F0E5] px-3 py-1 text-[15px] leading-tight text-[#183B27]/70">
          {course.note}
        </span>
      </div>
    </article>
  );
}