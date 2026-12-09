"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import MenuItemCard from "../menu/MenuCard";

export type MenuItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
};

// Seconds each dish takes to scroll past (keeps speed constant)
const SECONDS_PER_ITEM = 10;
// Minimum dishes in one half of the track, so wide screens never see a gap
const MIN_ITEMS_PER_HALF = 8;

export default function MenuMarquee({ menuItems }: { menuItems: MenuItem[] }) {
  const paused = useRef(false);
  const progress = useMotionValue(0);

  // Moves the track from -50% to 0% => content travels left to right
  const x = useTransform(progress, [0, 1], ["-50%", "0%"]);

  const hasItems = menuItems.length > 0;

  // Repeat the list until one half of the track is wide enough.
  // Guarded so an empty list never divides by zero (Array.from with
  // length Infinity throws a RangeError during render).
  const repeats = hasItems
    ? Math.max(1, Math.ceil(MIN_ITEMS_PER_HALF / menuItems.length))
    : 0;
  const half = Array.from({ length: repeats }, () => menuItems).flat();
  const items = [...half, ...half];
  const duration = half.length * SECONDS_PER_ITEM;

  useAnimationFrame((_, delta) => {
    if (paused.current || !hasItems) return;
    let next = progress.get() + delta / (duration * 1000);
    if (next >= 1) next -= 1; // seamless loop
    progress.set(next);
  });

  // Early return goes AFTER all hooks so the rules of hooks aren't broken
  // Early return goes AFTER all hooks so the rules of hooks aren't broken
  if (!hasItems) {
    return (
      <div className="mt-6 rounded-xl border border-border bg-white px-6 py-12 text-center">
        <p className="font-medium text-text">No dishes found</p>
        <p className="mt-1 text-sm text-muted">
          There are no dishes available in this category yet.
        </p>
      </div>
    );
  }

  return (
    <div
      className="mt-8 overflow-hidden py-2"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {items.map((dish, i) => (
          <MenuItemCard dish={dish} key={`${dish.id}-${i}`} />
        ))}
      </motion.div>
    </div>
  );
}
