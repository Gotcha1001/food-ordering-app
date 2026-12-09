"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useAnimationFrame,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiClock, FiMapPin, FiStar } from "react-icons/fi";

export type MarqueeRestaurant = {
  id: string;
  name: string;
  image: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  location: string;
  isOpen: boolean;
  slug: string | null;
};

const DURATION = 40; // seconds for one full loop (lower = faster)
const MIN_ITEMS_PER_HALF = 6; // keeps the track wide enough to avoid gaps

export default function RestaurantMarquee({
  restaurants,
}: {
  restaurants: MarqueeRestaurant[];
}) {
  const paused = useRef(false);
  const progress = useMotionValue(0);

  // Moves the track from -50% to 0% => content travels left to right
  const x = useTransform(progress, [0, 1], ["-50%", "0%"]);

  useAnimationFrame((_, delta) => {
    if (paused.current) return;
    let next = progress.get() + delta / (DURATION * 1000);
    if (next >= 1) next -= 1; // seamless loop
    progress.set(next);
  });

  if (restaurants.length === 0) {
    return (
      <p className="mt-6 text-center text-sm text-muted">
        No restaurants available right now.
      </p>
    );
  }

  // Repeat the list until one "half" is wide enough, then duplicate that half
  // so the -50% -> 0% loop is seamless even with only a few restaurants.
  const half = Array.from(
    { length: Math.ceil(MIN_ITEMS_PER_HALF / restaurants.length) },
    () => restaurants,
  ).flat();
  const items = [...half, ...half];

  return (
    <div
      // py-4 / -my-4 leaves room for the hover lift + shadow
      className="-my-4 mt-6 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
      onTouchEnd={() => (paused.current = false)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {items.map((restaurant, i) => (
          <Link
            key={`${restaurant.id}-${i}`}
            href={`/restaurants/${restaurant.slug ?? restaurant.id}`}
            aria-hidden={i >= half.length}
            tabIndex={i >= half.length ? -1 : 0}
            className="group mr-6 w-72 shrink-0 overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg sm:w-80"
          >
            {/* Image */}
            <div className="relative aspect-16/10 overflow-hidden bg-background">
              <Image
                src={restaurant.image}
                alt={restaurant.name}
                fill
                sizes="320px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              {/* Status */}
              <div className="absolute left-3 top-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    restaurant.isOpen
                      ? "bg-white text-green-600"
                      : "bg-black/70 text-white"
                  }`}
                >
                  {restaurant.isOpen ? "Open" : "Closed"}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-text transition group-hover:text-primary">
                    {restaurant.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {restaurant.cuisine}
                  </p>
                </div>

                {/* Rating */}
                <div className="flex shrink-0 items-center gap-1 rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-600">
                  <FiStar size={12} className="fill-current text-orange-500" />
                  {restaurant.rating.toFixed(1)}
                </div>
              </div>

              {/* Restaurant Info */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                <div className="flex items-center gap-1.5">
                  <FiClock size={14} />
                  {restaurant.deliveryTime}
                </div>
                <div className="flex items-center gap-1.5">
                  <FiMapPin size={14} />
                  {restaurant.location}
                </div>
              </div>

              <div className="mt-4 border-t border-border pt-3 text-xs text-muted">
                Delivery Fee{" "}
                <span className="font-medium text-text">
                  ${restaurant.deliveryFee.toFixed(2)}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}
