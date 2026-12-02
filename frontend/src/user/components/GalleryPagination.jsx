import React, { useEffect, useRef } from "react";
import { Loader2, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function GalleryPagination({
  hasMore = false,
  isLoading = false,
  onLoadMore,
  total = 0,
  loadedCount = 0,
  autoLoadOnScroll = false,
  className
}) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!autoLoadOnScroll || !hasMore || isLoading || !onLoadMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      { rootMargin: "250px" }
    );

    const el = sentinelRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [autoLoadOnScroll, hasMore, isLoading, onLoadMore]);

  const percentage = total > 0 ? Math.min(100, Math.round((loadedCount / total) * 100)) : 100;

  return (
    <div className={cn("mt-14 flex flex-col items-center justify-center space-y-4", className)}>
      <div className="flex flex-col items-center gap-2 max-w-xs w-full text-center">
        <span className="text-xs uppercase tracking-widest text-[#5a6061] font-mono font-medium">
          Showing {loadedCount} of {total} Masterpieces
        </span>
        <div className="w-full h-1 bg-neutral-200 rounded-sm overflow-hidden">
          <div
            className="h-full bg-amber-700 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div ref={sentinelRef} className="h-1 w-full" />

      {hasMore ? (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={isLoading}
          className="group relative inline-flex items-center gap-2.5 min-h-[44px] px-7 py-3 rounded-lg border border-neutral-300 bg-white text-xs uppercase tracking-widest font-mono font-medium text-[#2d3435] transition-colors hover:border-amber-700 hover:text-amber-800 disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-3.5 animate-spin text-amber-700" />
              <span>Loading Masterpieces...</span>
            </>
          ) : (
            <>
              <span>Load More Masterpieces</span>
              <ChevronDown className="size-3.5 text-amber-700" />
            </>
          )}
        </button>
      ) : (
        <div className="flex items-center gap-3 pt-4 text-[#8a9091]">
          <span className="h-px w-12 bg-neutral-300" />
          <span className="text-[11px] uppercase tracking-widest font-mono">
            AU · 916.6 · End of Collection
          </span>
          <span className="h-px w-12 bg-neutral-300" />
        </div>
      )}
    </div>
  );
}
