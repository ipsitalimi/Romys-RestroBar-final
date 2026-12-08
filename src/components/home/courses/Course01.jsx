import Photo from "../Photo";

export default function Course01({ course }) {
  return (
    <article className="relative border-t border-[#183B27]/12 pt-7 lg:pt-10">
      <div className="flex items-start gap-4 lg:gap-8">
        <span className="font-display text-[clamp(2.4rem,12vw,4.4rem)] font-light leading-[0.8] text-[#E3A9B7]">
          {course.n}
        </span>
        <div className="pt-1">
          <p className="text-[8px] uppercase tracking-[0.36em] text-[#183B27]/45">
            {course.label}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.5rem,6.6vw,2.2rem)] font-light leading-[1.05] tracking-[-0.02em] text-[#183B27]">
            {course.name}
          </h3>
          <p className="mt-2.5 max-w-[30ch] text-[13px] leading-[1.85] text-[#183B27]/70">
            {course.desc}
          </p>
        </div>
      </div>
      <Photo
        src={course.src}
        alt={course.alt}
        className="ml-auto mt-6 aspect-[4/5] w-[80%] lg:mt-8 lg:w-[44%]"
      />
    </article>
  );
}