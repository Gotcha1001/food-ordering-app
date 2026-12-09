export default function MenuItemSkeleton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border bg-white ${className}`}
    >
      <div className="aspect-4/3 animate-pulse bg-gray-100" />
      <div className="p-4">
        <div className="h-5 w-3/4 animate-pulse rounded bg-gray-100" />
        <div className="mt-3 h-4 w-full animate-pulse rounded bg-gray-100" />
        <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-gray-100" />
        <div className="mt-4 flex items-center justify-between">
          <div className="h-6 w-16 animate-pulse rounded bg-gray-100" />
          <div className="h-8 w-8 animate-pulse rounded-full bg-gray-100" />
        </div>
      </div>
    </div>
  );
}
