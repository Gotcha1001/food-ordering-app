import MenuMarquee, { MenuItem } from "@/components/home/MenuMarquee";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import { menuCategories } from "@/constants/menuCategories";
import { getPublicMenuItems } from "@/server-actions/menu/getPublicMenuItems";
import Link from "next/link";

export const dynamic = "force-dynamic";

type MenuItemProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function MenuPage({ searchParams }: MenuItemProps) {
  const { category } = await searchParams;

  const selectedCategory = category ?? "all";

  const result = await getPublicMenuItems(
    selectedCategory === "all" ? undefined : selectedCategory,
  );

  const menuItems = result.menuItems;

  const selectedCategoryLabel =
    selectedCategory === "all"
      ? "All Dishes"
      : (menuCategories.find((item) => item.slug === selectedCategory)?.label ??
        "All Dishes");

  return (
    <FrontendLayout>
      <main className="min-h-screen pb-16">
        {/* Header */}
        <section className="mx-auto max-w-3xl px-6 pt-10 text-center">
          <p className="text-sm font-medium text-primary">Explore our menu</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
            Delicious food for every craving
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Browse our selection of delicious meals, desserts and drinks from
            restaurants near you.
          </p>
        </section>

        {/* Categories */}
        <section className="mx-auto mt-8 max-w-7xl px-6 md:px-16 lg:px-24 xl:px-32">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Link
              href={"/menu"}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                selectedCategory === "all"
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-border bg-white text-muted hover:border-primary hover:text-primary"
              }`}
            >
              All
            </Link>
            {menuCategories.map((item) => {
              const isActive = item.slug === selectedCategory;

              return (
                <Link
                  href={`/menu?category=${item.slug}`}
                  key={item.slug}
                  aria-current={isActive ? "page" : undefined}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "border-orange-500 bg-orange-500 text-white"
                      : "border-border bg-white text-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Menu */}
        <section className="mx-auto mt-8 max-w-7xl px-6">
          <p className="text-sm text-muted">
            {menuItems.length} Delicious Meals
          </p>
          <h2 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
            {selectedCategoryLabel}
          </h2>
          <MenuMarquee menuItems={menuItems} />
        </section>
      </main>
    </FrontendLayout>
  );
}
