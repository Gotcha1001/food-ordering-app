import FrontendLayout from "@/components/layouts/FrontendLayout";
import MenuItemCard from "@/components/menu/MenuCard";
import { getSearchMenuItems } from "@/server-actions/menu/searchMenuItems";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;

  const searchQuery = q?.trim() ?? "";

  const result = await getSearchMenuItems(searchQuery);

  const results = result.menuItems;

  return (
    <FrontendLayout>
      <main className="min-h-screen pb-16">
        {/* Header */}
        <section className="mx-auto max-w-7xl pt-10">
          <p className="text-sm font-medium text-primary">Search results</p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text">
            Results for &quot;{searchQuery}&quot;
          </h1>

          <p className="mt-2 text-sm text-muted sm:text-base">
            Find delicious meals and dishes that match your search.
          </p>
        </section>

        {/* Results */}
        <section className="mx-auto mt-8 max-w-7xl">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-muted">
                {results.length} results found
              </p>
              <h2 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
                Food you&apos;ll love
              </h2>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="mt-6 rounded-xl border border-border bg-white">
              <h3 className="text-lg font-semibold text-text items-center flex-col text-center p-3">
                No results found
              </h3>
              <p className="mt-2 text-sm text-muted text-center p-2">
                Try searching for a different meal, dish, or category.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((item) => (
                <MenuItemCard dish={item} key={item.id} />
              ))}
            </div>
          )}
        </section>
      </main>
    </FrontendLayout>
  );
}
