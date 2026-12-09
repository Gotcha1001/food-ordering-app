"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function SearchInput() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const search = query.trim();

    if (!search) return;

    const timeout = setTimeout(() => {
      router.push(`/search?q=${encodeURIComponent(search)}`);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [query, router]);

  return (
    <div className="hidee items-center gap-2 rounded-full border border-border bg-background px-4 lg:flex">
      <FiSearch className="text-muted" size={16} />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
        placeholder="Search food..."
        className="w-36 bg-transparent py-2 text-sm outline-none placeholder:text-muted"
      />
    </div>
  );
}
