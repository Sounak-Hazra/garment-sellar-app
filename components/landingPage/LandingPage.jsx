import React from 'react';
// import Header from '@/components/Header';
// import Hero from '@/components/Hero';
// import ShopByCategory from '@/components/ShopByCategory';
// import NewInSeason from '@/components/NewInSeason';
// import TrustBadges from '@/components/TrustBadges';
// import Newsletter from '@/components/Newsletter';
// import Footer from '@/components/Footer';
import Header from './Header';
import Hero from './HeroSection';
import ShopByCategory from './shopByCategory';
import NewInSeason from './newSession';
import TrustBadges from './truseBadges';
import Newsletter from './newsLetter';
import Footer from '../Footer';
import { getSideBarData } from '@/app/lib/api/uiData/getSideBarData';
import { useQuery } from '@tanstack/react-query';
import { SidebarProvider } from '../ui/sidebar';
import FilterSidebar from '../filtersSideBar/FiltersComponent';
import SmallBar from '../filtersSideBar/SmallBar';
import ProductGrid from './productsGrid';
import Cart from '../cart/Cart';
import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';

export default function Home({ sideBarData, categories, banners, products, fetchNextPage, hasNextPage, isFetchingNextPage, setFilters, cart, setCart, open, setOpen, totalPrice, setTotalPrice, setLoading }) {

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
            <ProductGrid products={products} fetchNextPage={fetchNextPage} hasNextPage={hasNextPage} isFetchingNextPage={isFetchingNextPage} setFilters={setFilters} />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="fixed bottom-8 right-8 w-14 h-14 rounded-full 
                   bg-[var(--brand-gold)]
                   hover:bg-[var(--brand-gold-dark)]
                   text-[var(--color-white)]
                   z-40 shadow-medium flex items-center justify-center"
              onClick={() => setOpen(true)}
            >
              <FiShoppingCart className="text-2xl" />

              {cart.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 
                       bg-[var(--error)]
                       text-[var(--color-white)]
                       w-5 h-5 sm:w-6 sm:h-6 
                       rounded-full text-[10px] sm:text-xs 
                       flex items-center justify-center shadow-soft"
                >
                  {cart.length}
                </motion.span>
              )}
            </motion.button>
            <TrustBadges />
            <Footer />
          </div>
        </div>
      </SidebarProvider>
    </main>
  );
}