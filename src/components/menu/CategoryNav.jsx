import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export default function CategoryNav({ categories }) {
  const [active, setActive] = useState(categories[0]?.id);
  const stripRef = useRef(null);

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-130px 0px -55% 0px", threshold: [0, 0.15, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories]);

  useEffect(() => {
    const strip = stripRef.current;
    const target = strip?.querySelector(`[data-cat="${active}"]`);
    if (!strip || !target) return;
    strip.scrollTo({
      left: target.offsetLeft - strip.clientWidth / 2 + target.clientWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-[52px] z-30 border-y border-[#183B27]/15 bg-[#F5F0E5]/95 backdrop-blur-md"
    >
      <div
        ref={stripRef}
        className="no-scrollbar mx-auto flex max-w-[1240px] gap-7 overflow-x-auto px-5 py-4 sm:px-8 lg:gap-10 lg:px-14"
      >
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            data-cat={category.id}
            onClick={() => jump(category.id)}
            className={cn(
              "shrink-0 whitespace-nowrap text-[9px] uppercase tracking-[0.28em] transition-colors duration-300",
              active === category.id
                ? "text-[#183B27]"
                : "text-[#183B27]/40 hover:text-[#183B27]/70"
            )}
          >
            {category.label}
          </button>
        ))}
      </div>
    </nav>
  );
}