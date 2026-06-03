"use client";

import { useEffect, useRef } from "react";
import ProductCard from "../card/Card";
import { motion, AnimatePresence } from "framer-motion";
import { PackageSearch, RotateCcw } from "lucide-react";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show:  { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

/* ── Skeleton card shown while initial load ── */
const SkeletonCard = () => (
  <div className="w-full animate-pulse">
    <div className="aspect-[3/4] rounded-xl bg-[var(--bg-tertiary)]" />
    <div className="mt-2 space-y-1.5 px-0.5">
      <div className="h-3 w-3/4 rounded-full bg-[var(--bg-tertiary)]" />
      <div className="h-3 w-1/2 rounded-full bg-[var(--bg-tertiary)]" />
      <div className="h-3 w-1/3 rounded-full bg-[var(--bg-tertiary)]" />
    </div>
  </div>
);

/* ── Spinner dots ── */
const LoadingDots = () => (
  <div className="flex items-center gap-1.5">
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="block w-1.5 h-1.5 rounded-full bg-[var(--brand-gold)]"
        animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }}
      />
    ))}
  </div>
);

export default function ProductGrid({
  products = [],
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
  setFilters,
}) {
  const loaderRef = useRef(null);

  /* ── Infinite scroll observer ── */
  useEffect(() => {
    if (!hasNextPage || !loaderRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) fetchNextPage(); },
      { rootMargin: "200px", threshold: 0.1 }
    );

    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  const showSkeletons = isFetchingNextPage && products.length === 0;

  return (
    <section className="w-full bg-[var(--bg-main)] pb-12">

      {/* ── Results meta bar ── */}
      <AnimatePresence>
        {products.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between
                       px-3 sm:px-4 lg:px-5 py-3
                       border-b border-[var(--border-light)]"
          >
            <p className="text-xs font-medium text-[var(--text-muted)]">
              Showing{" "}
              <span className="font-bold text-[var(--text-main)]">
                {products.length}
              </span>{" "}
              products
            </p>

            {/* Subtle divider dot */}
            <span className="w-1 h-1 rounded-full bg-[var(--border-mid)]" />

            <p className="text-[10px] tracking-wide text-[var(--text-muted)] uppercase font-semibold">
              {hasNextPage ? "Scroll for more" : "All results loaded"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Product grid ── */}
      {(products.length > 0 || showSkeletons) && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4
                     gap-x-[6px] gap-y-3
                     sm:gap-x-3 sm:gap-y-5
                     px-0 sm:px-3 lg:px-4
                     pt-3 sm:pt-4"
        >
          {/* Real product cards */}
          {products.map((item) => (
            <motion.div key={item._id} variants={cardVariants} className="w-full h-full">
              <ProductCard item={item} />
            </motion.div>
          ))}

          {/* Skeleton placeholders while fetching next page */}
          {isFetchingNextPage &&
            Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={`skeleton-${i}`} />
            ))
          }
        </motion.div>
      )}

      {/* ── Infinite scroll sentinel ── */}
      {hasNextPage && (
        <div ref={loaderRef} className="w-full flex flex-col items-center gap-2 py-8">
          {isFetchingNextPage && (
            <>
              <LoadingDots />
              <span className="text-[11px] text-[var(--text-muted)] tracking-wide">
                Loading more products…
              </span>
            </>
          )}
        </div>
      )}

      {/* ── End of results ── */}
      {!hasNextPage && products.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-2 py-10"
        >
          {/* Decorative line + dot */}
          <div className="flex items-center gap-3 mb-1">
            <span className="h-px w-12 bg-[var(--border-mid)]" />
            <span className="text-[var(--brand-gold)] text-xs">✦</span>
            <span className="h-px w-12 bg-[var(--border-mid)]" />
          </div>
          <p className="text-xs font-semibold text-[var(--text-secondary)] tracking-wide">
            You've seen it all
          </p>
          <p className="text-[11px] text-[var(--text-muted)]">
            {products.length} products displayed
          </p>
        </motion.div>
      )}

      {/* ── Empty state ── */}
      <AnimatePresence>
        {!products.length && !isFetchingNextPage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center
                       py-16 px-6 text-center"
          >
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-[var(--bg-secondary)]
                            border border-[var(--border-light)]
                            flex items-center justify-center mb-4 shadow-sm">
              <PackageSearch size={28} className="text-[var(--text-muted)]" />
            </div>

            <h3 className="text-base font-bold text-[var(--text-main)] mb-1">
              No products found
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-xs leading-relaxed mb-5">
              We couldn't find anything matching your filters. Try adjusting or clearing them.
            </p>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setFilters((prev) => ({ ...prev, skip: 0 }))}
              className="inline-flex items-center gap-2
                         px-5 py-2.5 rounded-xl
                         bg-[var(--btn-bg)] text-[var(--btn-text)]
                         hover:bg-[var(--btn-hover-bg)]
                         text-xs font-bold tracking-widest uppercase
                         border border-[var(--border-light)]
                         shadow-sm transition-colors duration-200"
            >
              <RotateCcw size={13} />
              Reset Filters
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}