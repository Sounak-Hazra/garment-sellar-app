"use client"
import NavBar from "@/components/navBars/NavBar"
import Footer from "@/components/Footer"
import ProductCard from "@/components/card/Card"
import Cart from "@/components/cart/Cart"
import { useCallback, useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useCart } from "@/app/context/CartContext"
import FullScreenLoader from "@/components/Loader"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ShoppingCart, Loader2 } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { CarouselSize } from "@/components/card/HorizontalCards"
import Noproduct from "@/components/Noproduct"
import { useProducts } from "@/app/hooks/useProducts"

const page = () => {
  const searchParams = useSearchParams()
  const skip = Number(searchParams.get('skip')) || 0
  const limit = Number(searchParams.get('limit')) || 20
  const priceRange = searchParams.get('priceRanges')
  const sizes = searchParams.get('sizes')
  const colors = searchParams.get('colors')

  const router = useRouter()
  const { subcategory, category } = useParams()

  const [productSuggestions, setProductSuggestions] = useState([])

  const [filters, setFilters] = useState({
    limit, skip, priceRanges: priceRange, sizes, colors, subcategory
  })

  const {
    data: rawProducts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: productsLoading,
  } = useProducts(filters)

  const products = rawProducts?.products ?? []
  const { cart, setCart, open, setOpen, totalPrice, setLoading } = useCart()
  const loaderRef = useRef(null)

  // Infinite scroll
  useEffect(() => {
    if (!hasNextPage || !loaderRef.current) return
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) fetchNextPage() },
      { rootMargin: "200px", threshold: 0.1 }
    )
    observer.observe(loaderRef.current)
    return () => observer.disconnect()
  }, [hasNextPage, fetchNextPage])

  const getSuggestions = useCallback(async () => {
    try {
      const res = await fetch(`/api/getProducts?limit=${limit}&category=${category}`)
      if (!res.ok) throw new Error(`Failed: ${res.status}`)
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setProductSuggestions(data.products ?? [])
    } catch (error) {
      console.error("Error fetching suggestions:", error.message)
    }
  }, [limit, category])

  useEffect(() => { getSuggestions() }, [])

  useEffect(() => {
    setFilters({ limit, skip, priceRanges: priceRange, sizes, colors, subcategory })
  }, [skip, limit, priceRange, sizes, colors, subcategory])

  const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0)

  const pageTitle = subcategory
    ? subcategory.charAt(0).toUpperCase() + subcategory.slice(1)
    : ""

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

      <main className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Top bar: back + title ── */}
          <div className="pt-5 pb-4 flex items-center gap-4 border-b border-[var(--border-light)]">
            <button
              onClick={() => router.back()}
              className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors duration-200 group shrink-0"
            >
              <ArrowLeft
                size={15}
                className="group-hover:-translate-x-0.5 transition-transform duration-200"
              />
              Back
            </button>

            {/* Divider dot */}
            <span className="w-1 h-1 rounded-full bg-[var(--border-mid)] shrink-0" />

            <motion.h1
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-xl sm:text-2xl font-bold capitalize tracking-tight text-[var(--text-main)] truncate"
            >
              {pageTitle}
            </motion.h1>

            {/* Item count — shows once loaded */}
            {!productsLoading && products.length > 0 && (
              <span className="ml-auto shrink-0 text-xs text-[var(--text-muted)] font-medium">
                {products.length}{hasNextPage ? "+" : ""} items
              </span>
            )}
          </div>

          {/* ── Product grid ── */}
          <div className="py-6">
            {productsLoading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="animate-spin w-6 h-6 text-[var(--text-muted)]" />
              </div>
            ) : products.length === 0 ? (
              <Noproduct />
            ) : (
              <motion.div
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.04, ease: "easeOut" },
                  },
                }}
                className="grid-for-products"
              >
                {products.map((item) => (
                  <motion.div
                    key={item._id}
                    variants={{
                      hidden: { opacity: 0, y: 8 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.18, ease: "easeOut" } },
                    }}
                  >
                    <ProductCard item={item} className="h-full" />
                  </motion.div>
                ))}
              </motion.div>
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
            {!hasNextPage && products.length > 0 && (
              <p className="py-8 text-center text-xs text-[var(--text-muted)] tracking-widest uppercase">
                — End of results —
              </p>
            )}
          </div>

          {/* ── You might also like ── */}
          {productSuggestions.length > 0 && (
            <section className="pb-12 border-t border-[var(--border-light)] pt-8">
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-lg font-bold uppercase tracking-wider text-[var(--text-main)] shrink-0">
                  You might also like
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-[var(--border-mid)] to-transparent" />
              </div>
              <CarouselSize items={productSuggestions} />
            </section>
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
        className="fixed bottom-6 right-6 bg-[var(--text-main)] text-[var(--bg-main)] p-3.5 rounded-full shadow-2xl z-40 flex items-center justify-center"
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