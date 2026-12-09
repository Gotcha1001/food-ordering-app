"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiSearch, FiShoppingBag, FiX } from "react-icons/fi";
import CartSidebar from "./CartSidebar";
import { useAuthModal } from "@/store/authModalStore";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import SearchInput from "./SearchInput";
import { useCartStore } from "@/store/cartStore";

export default function Navbar() {
  const { data: session } = authClient.useSession();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { openLogin } = useAuthModal();
  const totalItems = useCartStore((state) => state.getTotalItems());

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      return toast.error("Failed to logout");
    }
    router.refresh();
  };

  return (
    <>
      <nav className="relative z-40 bg-white">
        <div className="flex items-center justify-between px-y py-4 md:px-16 lg:px-24 xl:px-32">
          {/* Logo */}
          <Link href={"/"} className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <FiShoppingBag size={21} />
            </div>
            <span className="text-xl font-bold tracking-tight text-text">
              Next<span className="text-primary">Food</span>
            </span>
          </Link>
          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 sm:flex">
            <Link
              href={"/"}
              className="text-sm font-medium text-text transition hover:text-primary"
            >
              Home
            </Link>
            <Link
              href={"/restaurants"}
              className="text-sm font-medium text-text transition hover:text-primary"
            >
              Restaurants
            </Link>
            <Link
              href={"/menu"}
              className="text-sm font-medium text-text transition hover:text-primary"
            >
              Menu
            </Link>
            {session && (
              <Link
                href={"/orders"}
                className="text-sm font-medium text-text transition hover:text-primary"
              >
                Orders
              </Link>
            )}

            {/* Search Input */}
            <SearchInput />
            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative cursor-pointer"
              type="button"
            >
              <FiShoppingBag
                size={23}
                className="text-muted transition hover:text-primary"
              />

              {totalItems > 0 && (
                <span className="absolute -right-3 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-medium text-white">
                  {totalItems}
                </span>
              )}
            </button>
            {session ? (
              <button
                onClick={handleLogout}
                type="button"
                className="cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
              >
                Logout
              </button>
            ) : (
              <button
                type="button"
                onClick={openLogin}
                className="cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-primary sm:hidden"
            type="button"
          >
            {open ? <FiX size={23} /> : <FiMenu size={23} />}
          </button>

          {/* Modile Menu */}
          <div
            className={`absolute left-0 top-full w-full flex-col gap-5 border-b border-border bg-white px-6 py-6 shadow-md sm:hidden ${open ? "flex" : "hidden"}`}
          >
            <Link
              href={"/"}
              className="text-sm font-medium text-text transition hover:text-primary"
            >
              Home
            </Link>
            <Link
              href={"/restaurants"}
              className="text-sm font-medium text-text transition hover:text-primary"
            >
              Restaurants
            </Link>
            <Link
              href={"/menu"}
              className="text-sm font-medium text-text transition hover:text-primary"
            >
              Menu
            </Link>
            {session && (
              <Link
                href={"/orders"}
                className="text-sm font-medium text-text transition hover:text-primary"
              >
                Orders
              </Link>
            )}

            {/* Modile Search */}
            <div className="flex w-full items-center gap-2 rounded-full border border-border bg-background px-4">
              <FiSearch className="text-muted" size={16} />
              <input
                type="text"
                placeholder="Search Food..."
                className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted"
              />
            </div>
            <button
              onClick={() => setCartOpen(true)}
              type="button"
              className="flex items-center gap-3 text-sm font-medium text-text transition hover:text-primary"
            >
              <div className="relative">
                <FiShoppingBag size={21} />
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] text-white">
                  3
                </span>
              </div>
            </button>
            {/* Modile Login */}
            {session ? (
              <button
                onClick={handleLogout}
                type="button"
                className="w-full rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={openLogin}
                type="button"
                className="w-full rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>
      <CartSidebar onClose={() => setCartOpen(false)} open={cartOpen} />
    </>
  );
}
