import Kicker from "./Kicker";
import Reveal from "@/components/site/Reveal";
import CourseEntry from "./courses/CourseEntry";
import { courses } from "@/data/tasting";

export default function FiveCourses() {
  return (
    <section className="relative px-6 pb-16 pt-12 sm:px-10 lg:px-16 lg:pb-24 lg:pt-16">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Kicker>02 — The five-course evening</Kicker>
        </Reveal>

        <div className="mt-7 lg:mt-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal delay={0.05} className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.6rem,12.5vw,6.8rem)] font-light leading-[0.85] tracking-[-0.035em] text-[#183B27]">
              Five courses.
              <br />
              <em className="italic text-[#78846A]">A very good evening.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-7 lg:col-span-4 lg:mt-0 lg:pb-3">
            <p className="max-w-[34ch] text-[13.5px] leading-[1.95] text-[#183B27]/70">
              One menu, five movements. It arrives at its own pace — a bite, something cold, the
              sea, the long braise, and one small, sweet full stop.
            </p>
          </Reveal>
        </div>

        <div className="mt-2 lg:mt-5">
          {courses.map((course, index) => (
            <CourseEntry key={course.n} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}