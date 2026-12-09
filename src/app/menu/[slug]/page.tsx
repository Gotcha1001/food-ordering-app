import FrontendLayout from "@/components/layouts/FrontendLayout";
import AddToCartButton from "@/components/menu/AddToCartButton";
import { getPublicMenuItem } from "@/server-actions/menu/getPublicMenuItem";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiClock, FiMapPin } from "react-icons/fi";

type DishPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DishPage({ params }: DishPageProps) {
  const { slug } = await params;

  const result = await getPublicMenuItem(slug);

  if (!result.success || !result.menuItem) {
    return notFound();
  }

  const dish = result.menuItem;
  return (
    <FrontendLayout>
      <main className="min-h-screen pb-16">
        {/* Breadcrumb */}
        <section className="mx-auto max-w-7xl pt-8 md:px-16">
          <Link
            href={"/menu"}
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
          >
            <FiArrowLeft size={15} />
            Menu
          </Link>
        </section>
        {/* Dish details */}
        <section className="mx-auto mt-6 max-w-7xl md:px-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Image */}
            <div className="overflow-hidden rounded-2xl bg-white aspect-square relative">
              <Image
                src={dish.image}
                alt={dish.name}
                className="object-cover"
                fill
              />
            </div>
            {/* Details */}
            <div className="flex flex-col justify-center">
              <p className="text-sm font-medium text-primary">
                {dish.category}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
                {dish.name}
              </h1>
              <div className="mt-4 flex items-center gap-3">
                {/* <span className="text-sm text-muted">
                  {dish.restaurant.}+ Reviews
                </span> */}
              </div>

              {/* Price */}
              <p className="mt-6 text-3xl font-bold text-primary">
                ${dish.price.toFixed(2)}
              </p>

              {/* Description */}
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                {dish.description}
              </p>

              {/* Restaurant details */}
              <div className="mt-6 rounded-xl border border-border bg-white p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-muted">
                  Retaurant
                </p>
                <Link
                  href={`/restaurants/${dish.restaurant.slug}`}
                  className="mt-2 block font-semibold text-text transition hover:text-primary"
                >
                  {dish.restaurant.name}
                </Link>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="flex items-center gap-1.5">
                    <FiClock size={15} />
                    {dish.restaurant.deliveryTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiMapPin size={15} />
                    {dish.restaurant.location}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  Delivery Fee: {dish.restaurant.deliveryFee}
                </p>
              </div>
              <AddToCartButton
                id={dish.id}
                name={dish.name}
                image={dish.image}
                price={dish.price}
              />
            </div>
          </div>
        </section>
      </main>
    </FrontendLayout>
  );
}
