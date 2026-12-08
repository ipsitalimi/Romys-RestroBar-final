import Photo from "../Photo";

export default function Course02({ course }) {
  return (
    <article className="relative mt-11 border-t border-[#183B27]/12 pt-7 lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-10 lg:pt-10">
      <div className="lg:col-span-5 lg:pt-12">
        <span className="font-display text-[1.7rem] font-light leading-none text-[#E3A9B7]">
          {course.n}
        </span>
        <p className="mt-3.5 text-[8px] uppercase tracking-[0.36em] text-[#183B27]/45">
          {course.label}
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.5rem,6.6vw,2.2rem)] font-light leading-[1.05] tracking-[-0.02em] text-[#183B27]">
          {course.name}
        </h3>
        <p className="mt-2.5 max-w-[28ch] text-[13px] leading-[1.85] text-[#183B27]/70">
          {course.desc}
        </p>
      </div>

      <div className="lg:col-span-7">
        <Photo
          src={course.src}
          alt={course.alt}
          className="mt-6 -mr-6 aspect-[3/2] w-[calc(100%+1.5rem)] sm:-mr-10 sm:w-[calc(100%+2.5rem)] lg:mr-0 lg:mt-0 lg:w-full"
        />
      </div>
    </article>
  );
}