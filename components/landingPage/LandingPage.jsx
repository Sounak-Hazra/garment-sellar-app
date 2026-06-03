"use client";

import Header from './Header';
import Hero from './HeroSection';
import ShopByCategory from './shopByCategory';
import NewInSeason from './newSession';
import TrustBadges from './truseBadges';
import Newsletter from './newsLetter';
import Footer from '../Footer';
import { SidebarProvider } from '../ui/sidebar';
import FilterSidebar from '../filtersSideBar/FiltersComponent';
import SmallBar from '../filtersSideBar/SmallBar';
import ProductGrid from './productsGrid';
import Cart from '../cart/Cart';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';
import { ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Home({
  sideBarData, categories, banners,
  products, fetchNextPage, hasNextPage, isFetchingNextPage, setFilters,
  cart, setCart, open, setOpen,
  totalPrice, setTotalPrice, setLoading,
}) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  /* Show scroll-to-top after user scrolls 400px */
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <main className="min-h-screen bg-[var(--bg-main)]">
      <SidebarProvider>
        <div className="flex min-h-screen w-full">

          <FilterSidebar filtersProps={sideBarData} />
          <SmallBar />

          <div className="flex-1 overflow-hidden transition-all duration-300">
            <Cart
              products={cart}
              totalPrice={totalPrice}
              open={open}
              setOpen={setOpen}
              setCart={setCart}
              setLoading={setLoading}
            />

            <Header setOpen={setOpen} categorysData={sideBarData} />
            <Hero banners={banners} />
            <ShopByCategory categories={categories} />
            <NewInSeason />
            <ProductGrid
              products={products}
              fetchNextPage={fetchNextPage}
              hasNextPage={hasNextPage}
              isFetchingNextPage={isFetchingNextPage}
              setFilters={setFilters}
            />
            <TrustBadges />
            <Newsletter />
            <Footer />
          </div>
        </div>
      </SidebarProvider>

      {/* ═══════════════════════════════════════
          FLOATING ACTION BUTTONS
          Stack: [scroll-to-top] above [cart]
      ═══════════════════════════════════════ */}
      <div className="fixed bottom-6 right-5 sm:bottom-8 sm:right-7 z-50 flex flex-col items-center gap-3">

        {/* Scroll to top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              key="scroll-top"
              initial={{ opacity: 0, scale: 0.7, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 8 }}
              transition={{ type: 'spring', stiffness: 340, damping: 22 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full
                         bg-[var(--bg-secondary)] border border-[var(--border-mid)]
                         text-[var(--text-main)]
                         shadow-md hover:shadow-lg
                         flex items-center justify-center
                         transition-shadow duration-200"
            >
              <ArrowUp size={16} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Cart FAB */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.3 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setOpen(true)}
          aria-label="Open cart"
          className="relative w-13 h-13 sm:w-14 sm:h-14
                     w-[52px] h-[52px] sm:w-[56px] sm:h-[56px]
                     rounded-full
                     bg-[var(--brand-gold)] hover:bg-[var(--brand-gold-dark)]
                     text-white shadow-lg hover:shadow-xl
                     flex items-center justify-center
                     transition-colors duration-200"
        >
          <FiShoppingCart className="text-xl sm:text-2xl" />

          {/* Badge */}
          <AnimatePresence>
            {cart.length > 0 && (
              <motion.span
                key="cart-badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                className="absolute -top-1.5 -right-1.5
                           min-w-[20px] h-5 px-1
                           rounded-full
                           bg-[var(--error)] text-white
                           text-[10px] font-extrabold
                           flex items-center justify-center
                           shadow-sm border-2 border-[var(--bg-main)]"
              >
                {cart.length > 99 ? '99+' : cart.length}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

      </div>
    </main>
  );
} 