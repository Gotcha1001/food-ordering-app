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

const categories = [
  { name: "Breakfast", slug: "breakfast", image: "/images/breakfast.png" },
  { name: "Dessert", slug: "dessert", image: "/images/dessert.png" },
  { name: "Ice Cream", slug: "ice-cream", image: "/images/ice-cream.png" },
  { name: "Noodles", slug: "noodles", image: "/images/noodles.png" },
  { name: "Pasta", slug: "pasta", image: "/images/pasta.png" },
  { name: "Rolls", slug: "rolls", image: "/images/rolls.png" },
  { name: "Vegetables", slug: "vegetables", image: "/images/vegetables.png" },
  { name: "Pizza", slug: "pizza", image: "/images/pizza.png" },
];

const DURATION = 30; // seconds for one full loop (lower = faster)

export default function CategorySection() {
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

  // Duplicate the list so the loop has no gap
  const items = [...categories, ...categories];

  return (
    <section className="py-12">
      {/* Section Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="mb-1 text-sm font-medium text-primary">
          Explore our menu
        </p>
        <h2 className="text-2xl font-bold text-text sm:text-3xl">
          Browse By Category
        </h2>
      </motion.div>

      {/* Carousel */}
      <div
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onTouchStart={() => (paused.current = true)}
        onTouchEnd={() => (paused.current = false)}
      >
        <motion.div className="flex w-max" style={{ x }}>
          {items.map((category, i) => (
            <Link
              key={`${category.name}-${i}`}
              href={`/menu?category=${category.slug}`}
              aria-hidden={i >= categories.length}
              tabIndex={i >= categories.length ? -1 : 0}
              className="group mr-6 flex shrink-0 flex-col items-center md:mr-8"
            >
              <motion.div
                whileHover={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative h-20 w-20 overflow-hidden rounded-full bg-background sm:h-24 sm:w-24"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  className="object-cover"
                  fill
                  sizes="96px"
                />
              </motion.div>
              {/* Category Name */}
              <span className="mt-3 text-center text-sm font-medium text-text transition group-hover:text-primary">
                {category.name}
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
