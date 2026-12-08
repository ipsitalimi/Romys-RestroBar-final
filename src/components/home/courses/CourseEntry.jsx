import Reveal from "@/components/site/Reveal";
import Course01 from "./Course01";
import Course02 from "./Course02";
import Course03 from "./Course03";
import Course04 from "./Course04";
import Course05 from "./Course05";

const LAYOUTS = [Course01, Course02, Course03, Course04, Course05];

export default function CourseEntry({ course, index }) {
  const Layout = LAYOUTS[index] ?? Course01;
  return (
    <Reveal>
      <Layout course={course} />
    </Reveal>
  );
}