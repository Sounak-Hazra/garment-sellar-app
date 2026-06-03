"use client";

import NavBar from "@/components/navBars/NavBar";
import Footer from "@/components/Footer";
import Cart from "@/components/cart/Cart";
import { useEffect, useRef, useState } from "react";
import { useSearchParams, useParams } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import FullScreenLoader from "@/components/Loader";
import { motion, AnimatePresence } from "framer-motion";
import BannerComponent from "@/components/BannerComponent";
import { FiShoppingCart } from "react-icons/fi";
import Noproduct from "@/components/Noproduct";
import ProductCard from "@/components/card/Card";
import { ArrowUp } from "lucide-react";
import { useProducts } from "../hooks/useProducts";

/* ─────────────────────────────────────────
   Helpers
───────────────────────────────────────── */
const organizeProducts = (products, chunkSize = 10) => {
  const grouped = {};
  products.forEach((p) => {
    const key = `${p.category}${p.subcategory ? ` - ${p.subcategory}` : ""}`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(p);
  });

  const sections = [];
  Object.entries(grouped).forEach(([heading, items]) => {
    for (let i = 0; i < items.length; i += chunkSize) {
      sections.push({ heading, items: items.slice(i, i + chunkSize) });
    }
  });
  return sections;
};

const toTitleCase = (str) =>
  str.split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

/* ─────────────────────────────────────────
   Skeleton card
───────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="animate-pulse w-full">
    <div className="aspect-[4/5] rounded-xl bg-[var(--bg-tertiary)]" />
    <div className="mt-2 space-y-1.5 px-0.5">
      <div className="h-2.5 w-3/4 rounded-full bg-[var(--bg-tertiary)]" />
      <div className="h-2.5 w-1/2 rounded-full bg-[var(--bg-tertiary)]" />
    </div>
  </div>
);

/* ─────────────────────────────────────────
   Loading dots
───────────────────────────────────────── */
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

/* ─────────────────────────────────────────
   Section heading
───────────────────────────────────────── */
const SectionHeading = ({ heading, count }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className="flex items-end justify-between mb-5 px-3 sm:px-0"
  >
    <div>
      <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--brand-gold)] mb-1">
        Collection
      </p>
      <h2 className="text-2xl md:text-3xl font-extrabold capitalize text-[var(--text-main)] leading-tight">
        {toTitleCase(heading)}
      </h2>
    </div>
    {count > 0 && (
      <span className="text-xs text-[var(--text-muted)] font-medium mb-1">
        {count} items
      </span>
    )}
  </motion.div>
);

/* ─────────────────────────────────────────
   Product grid for a section
───────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show:  { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const SectionGrid = ({ items }) => (
  <motion.div
    variants={containerVariants}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-40px" }}
    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5
               gap-x-[6px] gap-y-3 sm:gap-x-3 sm:gap-y-5"
  >
    {items.map((item, index) => (
      <motion.div key={`${item._id}-${index}`} variants={cardVariants}>
        <ProductCard item={item} className="h-full" />
      </motion.div>
    ))}
  </motion.div>
);

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
const Page = () => {
  const searchParams = useSearchParams();
  const { category } = useParams();

  const skip       = Number(searchParams.get("skip"))  || 1;
  const limit      = Number(searchParams.get("limit")) || 100;
  const priceRange = searchParams.get("priceRanges");
  const sizes      = searchParams.get("sizes");
  const colors     = searchParams.get("colors");
  const startDate  = searchParams.get("startDate");
  const endDate    = searchParams.get("endDate");

  const [banners, setBanners]           = useState([]);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { cart, setCart, open, setOpen, totalPrice, setLoading } = useCart();

  const [filters, setFilters] = useState({
    skip, limit, priceRange, sizes, colors, startDate, endDate, category,
  });

  /* Sync filters with URL params */
  useEffect(() => {
    setFilters({ skip, limit, priceRange, sizes, colors, startDate, endDate, category });
  }, [skip, limit, priceRange, sizes, colors, category, startDate, endDate]);

  /* Fetch banners */
  useEffect(() => {
    const getBanners = async () => {
      try {
        setLoading(true);
        const res  = await fetch("/api/getBannars");
        if (!res.ok) throw new Error(`Banner fetch failed: ${res.status}`);
        const data = await res.json();
        if (!data.success) throw new Error(data.message);
        setBanners(data?.bannars ?? []);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    getBanners();
  }, []);

  /* Scroll-to-top visibility */
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Infinite scroll */
  const loaderRef = useRef(null);
  const {
    data: rawProducts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: productsLoading,
  } = useProducts(filters);

  const products = rawProducts?.products ?? [];
  const sections = organizeProducts(products, 10);

  useEffect(() => {
    if (!hasNextPage || !loaderRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) fetchNextPage(); },
      { rootMargin: "200px", threshold: 0.1 }
    );
    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] font-sans text-[var(--text-main)]">
      <FullScreenLoader />

      <Cart
        products={cart}
        totalPrice={totalPrice}
        open={open}
        setOpen={setOpen}
        setCart={setCart}
        setLoading={setLoading}
      />

      <NavBar setOpen={setOpen} category={category} />

      <main className="relative min-h-screen">

        {/* ── Banner ── */}
        {banners.length > 0 && (
          <div className="w-full overflow-hidden">
            <BannerComponent banners={banners} />
          </div>
        )}

        {/* ── Category pill breadcrumb ── */}
        <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 pt-6 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.18em] uppercase
                             px-3 py-1 rounded-full
                             bg-[var(--brand-gold)]/10 border border-[var(--brand-gold)]/20
                             text-[var(--brand-gold)]">
              {toTitleCase(String(category ?? ""))}
            </span>
            {products.length > 0 && (
              <span className="text-xs text-[var(--text-muted)]">
                {products.length} products
              </span>
            )}
          </div>
        </div>

        {/* ── Sections ── */}
        <div className="max-w-7xl mx-auto px-0 sm:px-5 lg:px-8 py-4 sm:py-6 space-y-14">

          {/* Initial skeleton */}
          {productsLoading && products.length === 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5
                            gap-x-[6px] gap-y-3 sm:gap-x-3 sm:gap-y-5 px-3 sm:px-0">
              {Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* No results */}
          {!productsLoading && products.length === 0 && <Noproduct />}

          {/* Product sections */}
          {sections.map((section, idx) => (
            <div key={idx}>
              <SectionHeading heading={section.heading} count={section.items.length} />
              <SectionGrid items={section.items} />

              {/* Thin divider between sections */}
              {idx < sections.length - 1 && (
                <div className="mt-14 flex items-center gap-4">
                  <span className="flex-1 h-px bg-[var(--border-light)]" />
                  <span className="text-[var(--brand-gold)] text-xs">✦</span>
                  <span className="flex-1 h-px bg-[var(--border-light)]" />
                </div>
              )}
            </div>
          ))}

          {/* Infinite scroll sentinel + skeleton row */}
          {hasNextPage && (
            <div ref={loaderRef} className="flex flex-col items-center gap-3 py-8">
              {isFetchingNextPage && (
                <>
                  {/* Skeleton row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5
                                  gap-x-[6px] gap-y-3 sm:gap-x-3 sm:gap-y-5 w-full px-3 sm:px-0 mb-4">
                    {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
                  </div>
                  <LoadingDots />
                  <span className="text-[11px] text-[var(--text-muted)] tracking-wide">
                    Loading more…
                  </span>
                </>
              )}
            </div>
          )}

          {/* End of results */}
          {!hasNextPage && products.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2 py-10"
            >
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
        </div>
      </main>

      <Footer />

      {/* ═══════════════════════════════════
          FLOATING ACTION BUTTONS
      ═══════════════════════════════════ */}
      <div className="fixed bottom-6 right-5 sm:bottom-8 sm:right-7 z-50 flex flex-col items-center gap-3">

        {/* Scroll to top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              key="scroll-top"
              initial={{ opacity: 0, scale: 0.7, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 8 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll to top"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full
                         bg-[var(--bg-secondary)] border border-[var(--border-mid)]
                         text-[var(--text-main)] shadow-md hover:shadow-lg
                         flex items-center justify-center transition-shadow duration-200"
            >
              <ArrowUp size={15} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Cart FAB */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setOpen(true)}
          aria-label="Open cart"
          className="relative w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full
                     bg-[var(--brand-gold)] hover:bg-[var(--brand-gold-dark)]
                     text-white shadow-lg hover:shadow-xl
                     flex items-center justify-center
                     transition-colors duration-200"
        >
          <FiShoppingCart className="text-xl sm:text-2xl" />

          <AnimatePresence>
            {cart.length > 0 && (
              <motion.span
                key="badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="absolute -top-1.5 -right-1.5
                           min-w-[20px] h-5 px-1 rounded-full
                           bg-[var(--error)] text-white
                           text-[10px] font-extrabold
                           flex items-center justify-center
                           shadow-sm border-2 border-[var(--bg-main)]"
              >
                {cart.length > 99 ? "99+" : cart.length}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
};

export default Page;