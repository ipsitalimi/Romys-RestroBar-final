import { motion, useReducedMotion } from "framer-motion";
import Photo from "../Photo";

export default function CourseEntry({ course, index }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 border-b border-[#183B27]/15 py-6 sm:grid-cols-[5rem_minmax(0,0.85fr)_minmax(0,1.15fr)] sm:items-center sm:gap-x-6 sm:py-8"
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, delay: index * 0.035, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="row-span-2 font-display text-[2.7rem] font-light leading-none tabular-nums text-[#D99CAF] sm:row-span-1 sm:text-[3.4rem]">
        {course.n}
      </span>

      <div className="self-center">
        <p className="text-[8px] uppercase tracking-[0.3em] text-[#183B27]/50">
          {course.label}
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.35rem,5.8vw,2.15rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#183B27]">
          {course.name}
        </h3>
        <p className="mt-2 max-w-[34ch] text-[12px] leading-[1.6] text-[#183B27]/70">
          {course.desc}
        </p>
      </div>

      <div className="relative col-span-2 sm:col-span-1">
        <Photo
          src={course.src}
          alt={course.alt}
          className="ml-auto aspect-[5/3] w-[88%] sm:w-full"
        />
        {course.note ? (
          <span className="absolute bottom-[8%] left-[7%] z-10 max-w-[75%] rounded-[2px] bg-[#F5F0E5]/68 px-2 py-1 text-[11px] italic leading-[1.35] text-[#183B27]/75 shadow-[0_1px_8px_rgba(24,59,39,0.06)] backdrop-blur-[3px]">
            {course.note}
          </span>
        ) : null}
      </div>
    </motion.article>
  );
}