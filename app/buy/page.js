
"use client"
import NavBar from "@/components/navBars/NavBar"
import Footer from "@/components/Footer"
import Cart from "@/components/cart/Cart"
import { useEffect, useRef, useState } from "react"
import { useSearchParams, useParams } from "next/navigation"
import { useCart } from "@/app/context/CartContext"
import FullScreenLoader from "@/components/Loader"
import { motion } from "framer-motion"
import BannerComponent from "@/components/BannerComponent"
import { FiShoppingCart } from "react-icons/fi"
import Noproduct from "@/components/Noproduct"
import ProductCard from "@/components/card/Card"
import { Loader2 } from "lucide-react"
import { useProducts } from "../hooks/useProducts"

// --- Organize products into sections ---
const organizeProducts = (products, chunkSize = 10) => {
  const grouped = {}
  products.forEach((p) => {
    const key = `${p.category}${p.subcategory ? ` - ${p.subcategory}` : ""}`
    if (!grouped[key]) grouped[key] = []
    grouped[key].push(p)
  })

  const sections = []
  Object.entries(grouped).forEach(([heading, items]) => {
    for (let i = 0; i < items.length; i += chunkSize) {
      sections.push({
        heading,
        items: items.slice(i, i + chunkSize),
      })
    }
  })
  return sections
}

const page = () => {
  const searchParams = useSearchParams()
  const { category } = useParams()

  let skip = Number(searchParams.get("skip")) || 1
  let limit = Number(searchParams.get("limit")) || 100
  let priceRange = searchParams.get("priceRanges")
  let sizes = searchParams.get("sizes")
  let colors = searchParams.get("colors")
  let startDate = searchParams.get("startDate")
  let endDate = searchParams.get("endDate")

  // const [products, setProducts] = useState([])
  const [bannars, setBannars] = useState([])

  const { cart, setCart, open, setOpen, totalPrice, setTotalPrice, setLoading } = useCart()
  const [filters, setFilters] = useState({
    skip,
    limit,
    priceRange,
    sizes,
    colors,
    startDate,
    endDate,
    category
  })

  const getBannars = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/getBannars")
      if (!res.ok) throw new Error(`Failed to fetch banners: ${res.status}`)
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setBannars(data?.bannars)
    } catch (error) {
      console.error("Error fetching banners:", error.message)
    } finally {
      setLoading(false)
    }
  }


  const {
    data: rawProducts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: productsLoading,
  } = useProducts(filters)
  const products = rawProducts?.products ?? []

  const loaderRef = useRef(null);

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

  useEffect(() => {
    // getProducts()
    setFilters({
      skip,
      limit,
      priceRange,
      sizes,
      colors,
      startDate,
      endDate,
      category
    })
  }, [skip, limit, priceRange, sizes, colors, category, startDate, endDate])


  useEffect(() => {
    getBannars()
  }, [])
  const sections = organizeProducts(products, 10)

  return (
    <div className="min-h-screen bg-[var(--bg-main)] overflow-hidden font-sans text-[var(--text-main)]">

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

      <main className="relative min-h-[100vh] z-10">
        <div className="w-full  items-center justify-center">
          <BannerComponent banners={bannars?.length > 0 ? bannars : []} />
        </div>


        <div className="md:px-8 py-6 min-h-screen">
          <div className="max-w-7xl mx-auto">
            {products?.length === 0 && <Noproduct />}

            {sections.map((section, idx) => (
              <div key={idx} className="mb-16">

                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mb-6 px-4"
                >
                  <div className="inline-block relative after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[4px] after:w-2/4 after:bg-[var(--text-main)] after:rounded-full">
                    <h2 className="text-3xl md:text-4xl font-bold capitalize text-[var(--text-main)]">
                      {section.heading
                        .split(" ")
                        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                        .join(" ")}
                    </h2>
                  </div>
                </motion.h2>

                {/* <MasonryProductGrid items={section.items} /> */}

                <div className="mx-auto">
                  <motion.div
                    // variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid-for-products relative"
                  >
                    {section.items.length !== 0 &&
                      section.items.map((item, index) => (
                        <motion.div
                          key={`${item._id}-${index}`}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          // variants={itemVariants}
                          className="transition"
                        >
                          <ProductCard
                            item={item}
                            className="h-full"
                          />
                        </motion.div>
                      ))
                    }
                  </motion.div>

                  {
                    products.length === 0 && (
                      <Noproduct />
                    )
                  }

                </div>
              </div>
            ))}

            {hasNextPage && (
              <div
                ref={loaderRef}
                className="w-full flex justify-center py-6"
              >
                {isFetchingNextPage && (
                  <span className="text-xs text-[var(--text-muted)]">
                    <Loader2 className="animate-spin mr-2 h-4 w-4 inline-block" />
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

          </div>
        </div>


      </main>

      <Footer />

      {/* Floating Cart Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-14 h-14 
                   bg-[var(--brand-gold)]
                   hover:bg-[var(--brand-gold-dark)]
                   text-[var(--color-white)]
                   z-40 rounded-full shadow-medium flex items-center justify-center"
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
    </div>
  )
}

export default page

