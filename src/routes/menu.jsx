import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { categories } from "@/data/menu";
import { GINGHAM } from "@/lib/photos";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import MenuHeader from "@/components/menu/MenuHeader";
import CategoryNav from "@/components/menu/CategoryNav";
import MenuCategory from "@/components/menu/MenuCategory";
import BasketBar from "@/components/menu/BasketBar";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "The Menu — Romy's Restro Bar" },
      {
        name: "description",
        content:
          "Brunch, small plates, mains, pasta, desserts and cocktails. Made to be ordered, shared, passed around and remembered.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div className="relative min-h-screen text-[#183B27]">
      {/* The gingham cloth: the printed menu's paper. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${GINGHAM})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#F5F0E5]/40"
      />

      <SiteNav />
      <main className="relative z-[2] pb-24 lg:pb-0">
        <MenuHeader />
        <CategoryNav categories={categories} />
        {categories.map((category, index) => (
          <MenuCategory key={category.id} category={category} index={index} />
        ))}
        <SiteFooter />
      </main>
      <BasketBar />
    </div>
  );
}