"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useAnimationFrame,
} from "framer-motion";
import Link from "next/link";
import MenuItemCard, { MenuItem } from "../menu/MenuCard";
import MenuItemSkeleton from "../loading/skeletons/MenuItemSkeleton";

const DURATION = 40;

type TopDishesCarouselProps = {
  dishes?: MenuItem[];
  loading?: boolean;
};

export default function TopDishesCarousel({
  dishes = [],
  loading = false,
}: TopDishesCarouselProps) {
  const paused = useRef(false);
  const progress = useMotionValue(0);
  const x = useTransform(progress, [0, 1], ["-50%", "0%"]);

  useAnimationFrame((_, delta) => {
    if (paused.current || loading) return; // don't animate while loading
    let next = progress.get() + delta / (DURATION * 1000);
    if (next >= 1) next -= 1;
    progress.set(next);
  });

  const items = [...dishes, ...dishes];

  return (
    <section className="py-12">
      {/* Header (unchanged) */}
      <motion.div
        className="mb-8 flex items-end justify-between"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p className="mb-1 text-sm font-medium text-primary">
            Customer Favorites
          </p>
          <h2 className="text-2xl font-bold text-text sm:text-3xl">
            Top Dishes
          </h2>
        </div>
        <Link
          href="/menu"
          className="hidden text-sm font-medium text-primary transition hover:text-primary-hover sm:block"
        >
          View All
        </Link>
      </motion.div>

      {/* Carousel */}
      <div
        className="-my-4 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onTouchStart={() => (paused.current = true)}
        onTouchEnd={() => (paused.current = false)}
      >
        {loading ? (
          <div className="flex w-max">
            {Array.from({ length: 6 }).map((_, i) => (
              <MenuItemSkeleton
                key={i}
                className="mr-5 w-64 shrink-0 sm:w-72"
              />
            ))}
          </div>
        ) : (
          <motion.div className="flex w-max" style={{ x }}>
            {items.map((dish, i) => (
              <MenuItemCard
                key={`${dish.name}-${i}`}
                dish={dish}
                hidden={i >= dishes.length}
                className="mr-5 shrink-0"
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
