"use client";

import { useEffect, useRef } from "react";
import ProductCard from "../card/Card";

export default function ProductGrid({
    products = [],
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    setFilters
}) {

    const loaderRef = useRef(null);

    // Infinite Scroll Observer
    useEffect(() => {
        if (!hasNextPage || !loaderRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const first = entries[0];
                if (first.isIntersecting) {
                    fetchNextPage();
                }
            },
            {
                rootMargin: "200px",
                threshold: 0.1,
            }
        );

        observer.observe(loaderRef.current);
        return () => observer.disconnect();
    }, [hasNextPage, fetchNextPage]);

    return (
        <section className="w-full bg-[var(--bg-main)]">

            {/* Top meta / results text */}
            <div className="py-2 text-center">
                <p className="text-xs sm:text-sm text-[var(--text-soft)]">
                    Showing {products?.length} Products
                </p>
            </div>

            {/* RESPONSIVE AUTO-FILL GRID */}
            <div
                className="
          grid
          grid-cols-2
          sm:grid-cols-3
          lg:grid-cols-4
          sm:gap-x-3
          sm:gap-y-5
          sm:px-3 lg:px-4
        "
            >
                {products?.map((item) => (
                    <div key={item._id} className="w-full h-full">
                        <ProductCard item={item} />
                    </div>
                ))}
            </div>

            {/* Infinite Scroll Sentinel */}
            {hasNextPage && (
                <div
                    ref={loaderRef}
                    className="w-full flex justify-center py-6"
                >
                    {isFetchingNextPage && (
                        <span className="text-xs text-[var(--text-muted)]">
                            Loading more…
                        </span>
                    )}
                </div>
            )}

            {/* End-of-results state */}
            {!hasNextPage && products?.length > 0 && (
                <div className="py-6 text-center">
                    <span className="text-xs text-[var(--text-muted)]">
                        You’ve reached the end ✨
                    </span>
                </div>
            )}

            {/* Empty state */}
            {!products?.length && !isFetchingNextPage && (
                <div className="py-10 text-center">
                    <p className="text-sm text-[var(--text-secondary)] font-medium">
                        No products found
                    </p>
                    <button
                        onClick={() =>
                            setFilters((prev) => ({ ...prev, skip: 0 }))
                        }
                        className="
              mt-2 px-4 py-1.5 rounded-md
              bg-[var(--btn-bg)]
              hover:bg-[var(--btn-hover-bg)]
              text-[var(--btn-text)]
              text-xs font-semibold
            "
                    >
                        Reset Filters
                    </button>
                </div>
            )}
        </section>
    );
}
