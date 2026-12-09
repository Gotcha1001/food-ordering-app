"use client";

import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { useCartStore } from "@/store/cartStore";

export type MenuItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

type MenuItemCardProps = {
  dish: MenuItem;
  /** Hide from screen readers / tab order (e.g. duplicated carousel items) */
  hidden?: boolean;
  /** Extra classes for layout in different contexts */
  className?: string;
};

export default function MenuItemCard({
  dish,
  hidden = false,
  className = "",
}: MenuItemCardProps) {
  const href = `/menu/${dish.slug}`;
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
    });
    toast.success(`${dish.name} added to cart`);
  };

  return (
    // The wrapper is a div (not the Link) so the add button is a sibling of
    // the link instead of a <button> nested inside an <a>, which is invalid HTML.
    <div
      aria-hidden={hidden}
      className={`group relative w-64 overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg sm:w-72 ${className}`}
    >
      <Link href={href} tabIndex={hidden ? -1 : 0} className="block">
        <div className="relative aspect-4/3 overflow-hidden">
          <Image
            src={dish.image}
            alt={dish.name}
            className="object-cover transition duration-300 group-hover:scale-105"
            fill
            sizes="288px"
          />
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold text-text transition group-hover:text-primary">
            {dish.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
            {dish.description}
          </p>
          <div className="mt-4 flex h-8 items-center">
            <span className="text-lg font-bold text-primary">
              ${dish.price.toFixed(2)}
            </span>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={handleAddToCart}
        tabIndex={hidden ? -1 : 0}
        aria-label={`Add ${dish.name} to cart`}
        className="absolute bottom-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-lg text-white transition hover:bg-primary-hover"
      >
        +
      </button>
    </div>
  );
}
