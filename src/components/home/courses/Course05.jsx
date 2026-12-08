import Photo from "../Photo";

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
        <Photo
          src={course.src}
          alt={course.alt}
          className="aspect-[4/3] w-full"
        />
      </div>
    </article>
  );
}
