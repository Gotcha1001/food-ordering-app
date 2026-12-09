import MenuMarquee, { MenuItem } from "@/components/home/MenuMarquee";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import RatingForm from "@/components/restaurant/RatingForm";
import { getPublicRestaurant } from "@/server-actions/restaurants/getPublicRestaurant";

import Image from "next/image";
import { notFound } from "next/navigation";
import { FiClock, FiMapPin, FiStar } from "react-icons/fi";

type RestaurantPageProps = {
  params: Promise<{
    restaurant: string;
  }>;
};

// Turns a date into "2 days ago", "1 week ago", etc.
function timeAgo(date: Date | string) {
  const seconds = Math.round((new Date(date).getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["week", 60 * 60 * 24 * 7],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
  ];

  for (const [unit, secondsInUnit] of units) {
    if (Math.abs(seconds) >= secondsInUnit) {
      return rtf.format(Math.round(seconds / secondsInUnit), unit);
    }
  }
  return "just now";
}

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const { restaurant: slug } = await params;

  const result = await getPublicRestaurant(slug);

  if (!result.success || !result.restaurant) {
    notFound();
  }

  const restaurant = result.restaurant;

  // Map DB menu items to the shape MenuMarquee expects.
  // Only show dishes that are currently available.
  const menuItems: MenuItem[] = restaurant.menuItems
    .filter((item) => item.available)
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      description: item.description ?? "",
      price: item.price,
      image: item.image || "/images/placeholder.jpg",
      category: item.category,
    }));

  const reviews = restaurant.reviews;

  return (
    <FrontendLayout>
      <main className="min-h-screen pb-16">
        {/* Restaurant Hero */}
        <section className="relative">
          <div className="relative h-56 overflow-hidden sm:h-72 md:h-80">
            <Image
              src={restaurant.image}
              alt={restaurant.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-0 mx-auto flex max-w-7xl items-end px-6 pb-8 md:px-16 lg:px-24 xl:px-32">
              <div className="text-white">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${restaurant.isOpen ? "bg-green-500" : "bg-black/70"}`}
                >
                  {restaurant.isOpen ? "Open Now" : "Closed"}
                </span>
                <h1 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
                  {restaurant.name}
                </h1>
                <p className="mt-2 text-sm text-white/80">
                  {restaurant.cuisine}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Restaurant Info */}
        <section className="border-b border-border bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between md:px-16 lg:px-24 xl:px-32">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
              <div className="flex items-center gap-2">
                <FiStar size={16} className="fill-current text-orange-500" />
                {reviews.length > 0 ? (
                  <>
                    <span className="font-medium text-text">
                      {restaurant.rating}
                    </span>
                    <span>
                      ({reviews.length}{" "}
                      {reviews.length === 1 ? "rating" : "ratings"})
                    </span>
                  </>
                ) : (
                  <span>No ratings yet</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <FiClock size={16} />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMapPin size={16} />
                <span>{restaurant.location}</span>
              </div>
              <span>
                Delivery fee{" "}
                <strong className="font-medium text-text">
                  ${restaurant.deliveryFee}
                </strong>
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              {restaurant.description}
            </p>
          </div>
        </section>

        {/* Menu */}
        <section className="mx-auto max-w-7xl pt-10 md:px-16 lg:px-24">
          <div>
            <p className="text-sm font-medium text-primary">
              {restaurant.name} Menu
            </p>
            <h2 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
              Explore our menu
            </h2>
          </div>

          {menuItems.length > 0 ? (
            <MenuMarquee menuItems={menuItems} />
          ) : (
            <p className="mt-8 text-sm text-muted">
              This restaurant hasn&apos;t added any menu items yet.
            </p>
          )}
        </section>

        {/* Leave a rating */}
        <RatingForm restaurantId={restaurant.id} />

        {/* Customer reviews */}
        {restaurant.reviews.length > 0 && (
          <div className="mx-auto mt-8 max-w-7xl pb-10 md:px-16 lg:px-24 xl:px-32">
            <div className="rounded-xl border border-border bg-white sm:p-8">
              <div>
                <p className="text-sm font-medium text-primary">
                  Customer Feedback
                </p>
                <h2 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
                  What customers are saying
                </h2>
                <p className="mt-2 text-sm text-muted">
                  See what other customers think about their experience with{" "}
                  {restaurant.name}.
                </p>
              </div>

              {reviews.length > 0 ? (
                <div className="mt-8 divide-y divide-border">
                  {reviews.map((review) => (
                    <div key={review.id} className="py-6 first:pt-0 last:pb-0">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h4 className="font-semibold text-text">
                            {review.user.name}
                          </h4>
                          <div className="mt-1 flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <FiStar
                                key={star}
                                size={15}
                                className={
                                  star <= review.rating
                                    ? "fill-current text-orange-500"
                                    : "text-gray-300"
                                }
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-muted">
                          {timeAgo(review.createdAt)}
                        </span>
                      </div>
                      {review.comment && (
                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-8 text-sm text-muted">
                  No reviews yet. Be the first to share your experience.
                </p>
              )}
            </div>
          </div>
        )}
      </main>
    </FrontendLayout>
  );
}
