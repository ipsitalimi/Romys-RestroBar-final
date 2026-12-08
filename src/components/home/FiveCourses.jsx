import { Link } from "@tanstack/react-router";
import Kicker from "./Kicker";
import Reveal from "@/components/site/Reveal";
import CourseEntry from "./courses/CourseEntry";
import { courses } from "@/data/tasting";

export default function FiveCourses() {
  return (
    <section className="relative px-6 pb-14 pt-10 sm:px-10 lg:px-16 lg:pb-20 lg:pt-14">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Kicker>02 — This week at Romy's</Kicker>
        </Reveal>

        <div className="mt-5 grid gap-5 lg:mt-7 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal delay={0.05} className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.8rem,13vw,7rem)] font-light leading-[0.88] tracking-[-0.04em] text-[#183B27]">
              Five courses.
              <br />
              One very good week.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[36ch] text-[13.5px] leading-[1.7] text-[#183B27]/75">
              Every week, our kitchen puts together five courses for the occasion. Thoughtful
              combinations, seasonal favourites and a few unexpected pleasures. A little
              something different, every week.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 flex items-center justify-between border-y border-[#183B27]/15 py-3">
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#183B27]/60">
            This week's line-up
          </span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#183B27]/60">
            Five courses · Weekly special
          </span>
        </div>

        <div className="mt-1">
          {courses.map((course, index) => (
            <CourseEntry key={course.n} course={course} index={index} />
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-9 flex flex-col gap-3 border-t border-[#183B27]/15 pt-5 sm:flex-row sm:items-center">
            <Link
              to="/menu"
              className="inline-flex min-h-12 items-center justify-center bg-[#183B27] px-6 text-[10px] uppercase tracking-[0.22em] text-[#F5F0E5] transition-colors hover:bg-[#294C35]"
            >
              Explore the menu
            </Link>
            <Link
              to="/"
              hash="reservations"
              className="inline-flex min-h-12 items-center justify-center border border-[#183B27]/45 px-6 text-[10px] uppercase tracking-[0.22em] text-[#183B27] transition-colors hover:bg-[#183B27]/5"
            >
              Book a table
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}