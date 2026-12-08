import Photo from "../Photo";

export default function Course03({ course }) {
  return (
    <article className="relative mt-11 border-t border-[#183B27]/12 pt-7 lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-10 lg:pt-10">
      <div className="lg:col-span-5">
        <Photo
          src={course.src}
          alt={course.alt}
          className="aspect-square w-[48%] lg:ml-auto lg:w-[78%]"
        />
      </div>

      <div className="relative flex items-start gap-5 pt-5 lg:col-span-6 lg:col-start-7 lg:block lg:pt-2">
        <span className="font-display text-[1.7rem] font-light leading-none text-[#E3A9B7]">
          {course.n}
        </span>
        <div className="lg:mt-3">
          <p className="text-[8px] uppercase tracking-[0.36em] text-[#183B27]/45">
            {course.label}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.5rem,6.6vw,2.2rem)] font-light leading-[1.05] tracking-[-0.02em] text-[#183B27]">
            {course.name}
          </h3>
          <p className="mt-2.5 max-w-[30ch] text-[13px] leading-[1.85] text-[#183B27]/70">
            {course.desc}
          </p>
          <p className="font-hand mt-4 rotate-[-2deg] text-[16px] leading-tight text-[#183B27]/60">
            {course.note}
          </p>
        </div>
      </div>
    </article>
  );
}