import { createFileRoute } from "@tanstack/react-router";
import { SAGE_TEXTURE } from "@/lib/assets";
import HomeNav from "@/components/home/HomeNav";
import Hero from "@/components/home/Hero";
import AboutRomy from "@/components/home/AboutRomy";
import FiveCourses from "@/components/home/FiveCourses";
import BehindBar from "@/components/home/BehindBar";
import ThePlace from "@/components/home/ThePlace";
import VisitRomy from "@/components/home/VisitRomy";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Romy's Restro Bar — Good food. Good drinks. All day." },
      {
        name: "description",
        content:
          "A lively Mediterranean-inspired restro bar in the heritage quarter. Five courses, three cocktails, and a table for every kind of day.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen text-[#183B27]">
      {/* The supplied sage texture: one fixed canvas for the whole page. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${SAGE_TEXTURE})` }}
      />

      <HomeNav />

      <main className="relative z-10">
        <Hero />
        <AboutRomy />
        <FiveCourses />
        <BehindBar />
        <ThePlace />
        <VisitRomy />
      </main>
    </div>
  );
}