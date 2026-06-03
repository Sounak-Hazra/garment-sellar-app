"use client"
import NavBar from "@/components/navBars/NavBar"
import Footer from "@/components/Footer"
import Cart from "@/components/cart/Cart"
import { useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
import { useCart } from "@/app/context/CartContext"
import FullScreenLoader from "@/components/Loader"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingCart, Loader2 } from "lucide-react"
import Category from "@/components/category/CategoryComponent"
import { useParams } from "next/navigation"
import Noproduct from "@/components/Noproduct"
import ProductCard from "@/components/card/Card"
import { useGetCategorizeProducts } from "@/app/hooks/useProducts"
import { useState } from "react"

const page = () => {
  const searchParams = useSearchParams()
  let skip = Number(searchParams.get('skip')) || 0
  let limit = Number(searchParams.get('limit')) || 10
  let priceRange = searchParams.get('priceRanges')
  let sizes = searchParams.get('sizes')
  let colors = searchParams.get('colors')
  let startDate = searchParams.get('startDate') || null
  let endDate = searchParams.get('endDate') || null

  const { category } = useParams()

  const [filters, setFilters] = useState({
    skip, limit, priceRange, sizes, colors, startDate, endDate, category
  })

  const { cart, setCart, open, setOpen, totalPrice, setLoading } = useCart()

  const {
    data: rawProducts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: productsLoading,
  } = useGetCategorizeProducts(filters)

  const products = rawProducts?.products ?? []
  const loaderRef = useRef(null)

  useEffect(() => {
    if (!hasNextPage || !loaderRef.current) return
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) fetchNextPage() },
      { rootMargin: "200px", threshold: 0.1 }
    )
    observer.observe(loaderRef.current)
    return () => observer.disconnect()
  }, [hasNextPage, fetchNextPage])

  useEffect(() => {
    setFilters({ skip, limit, priceRange, sizes, colors, startDate, endDate, category })
  }, [skip, limit, priceRange, sizes, colors, category, startDate, endDate])

  const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0)

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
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

        {/* Subcategory strip */}
        <Category categoryFor={category} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          {productsLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="animate-spin w-6 h-6 text-[var(--text-muted)]" />
            </div>
          ) : products?.length === 0 ? (
            <Noproduct />
          ) : (
            products.map((product, index) => {
              if (!product?.items?.length) return null
              const items = product.items
              const label = product._id
                ? product._id.charAt(0).toUpperCase() + product._id.slice(1)
                : ""

              return (
                <section key={`${product._id}-${index}`} className="mb-12">

                  {/* ── Section heading ── */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center gap-4 mb-6"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold capitalize tracking-tight text-[var(--text-main)] shrink-0">
                      {label}
                    </h2>
                    {/* Decorative rule that fills remaining space */}
                    <div className="h-px flex-1 bg-gradient-to-r from-[var(--border-mid)] to-transparent" />
                    <span className="text-xs text-[var(--text-muted)] font-medium shrink-0">
                      {items.length} item{items.length !== 1 ? "s" : ""}
                    </span>
                  </motion.div>

                  {/* ── Product grid ── */}
                  <div className="grid-for-products">
                    {items.map((item, i) => (
                      <motion.div
                        key={`${item._id}-${i}`}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                      >
                        <ProductCard item={item} className="h-full" />
                      </motion.div>
                    ))}
                  </div>
                </section>
              )
            })
          )}

          {/* Infinite scroll trigger */}
          {hasNextPage && (
            <div ref={loaderRef} className="w-full flex justify-center py-8">
              {isFetchingNextPage && (
                <Loader2 className="animate-spin w-5 h-5 text-[var(--text-muted)]" />
              )}
            </div>
          )}

          {/* End of results */}
          {!hasNextPage && products?.length > 0 && (
            <p className="py-8 text-center text-xs text-[var(--text-muted)] tracking-widest uppercase">
              — End of results —
            </p>
          )}

        </div>
      </main>

      <Footer />

      {/* Floating cart FAB */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        aria-label={`Open cart, ${cartCount} items`}
        className="fixed bottom-6 right-6 bg-[var(--text-main)] text-[var(--bg-main)] w-13 h-13 p-3.5 rounded-full shadow-2xl z-40 flex items-center justify-center"
      >
        <ShoppingCart size={20} />
        <AnimatePresence>
          {cartCount > 0 && (
            <motion.span
              key="badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1.5 -right-1.5 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
            >
              {cartCount > 9 ? "9+" : cartCount}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}

export default page