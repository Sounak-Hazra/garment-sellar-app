"use client"
import NavBar from "@/components/navBars/NavBar"
import Footer from "@/components/Footer"
import Cart from "@/components/cart/Cart"
import { useCallback, useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useCart } from "@/app/context/CartContext"
import FullScreenLoader from "@/components/Loader"
import { motion } from "framer-motion"
import { FiShoppingCart } from "react-icons/fi"
import Category from "@/components/category/CategoryComponent"
import { useParams } from "next/navigation"
import { CarouselSize } from "@/components/card/HorizontalCards"
import CreativeProductSlider from "@/components/card/AnimatedCardsShowing"
import MasonryProductGrid from "@/components/card/UnspecficGrid"
import { SparklesText } from "@/components/magicui/sparkles-text"
import { BoxReveal } from "@/components/magicui/box-reveal"
import Noproduct from "@/components/Noproduct"
import { PaginationComponent } from "@/components/Pagination"
import ProductCard from "@/components/card/Card"
import { useGetCategorizeProducts } from "@/app/hooks/useProducts"
import { Loader2 } from "lucide-react"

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
    skip,
    limit,
    priceRange,
    sizes,
    colors,
    startDate,
    endDate,
    category
  })

  // const [products, setProducts] = useState([{
  //   title: "Loading...",
  //   images: [],
  //   price: 0,
  //   colors: ["#000000", "#FFFFFF"],
  //   sizes: ["S", "M", "L", "XL"]
  // }])

  const { cart, setCart, open, setOpen, totalPrice, setTotalPrice, setLoading } = useCart()


  // const getProducts = useCallback(async () => {
  //   try {
  //     setLoading(true)
  //     const res = await fetch(`/api/getCatogorizedProducts?limit=${limit}${skip ? `&skip=${skip - 1}` : ""}${priceRange ? `&priceRanges=${priceRange}` : ""}${sizes ? `&sizes=${sizes}` : ""}${colors ? `&colors=${colors}` : ""}&category=${category}${startDate ? `&startDate=${startDate}` : ""}${endDate ? `&endDate=${endDate}` : ""} `)
  //     if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
  //     const data = await res.json()
  //     console.log(data)
  //     if (!data.success) throw new Error(data.error)
  //     setProducts(() => data.products.sort((a, b) => b.items.length - a.items.length))
  //     console.log("here is previous data", data.products.sort((a, b) => b.items.length - a.items.length))
  //   } catch (error) {
  //     console.error("Error fetching products:", error.message)
  //   } finally {
  //     setLoading(false)
  //   }
  // }, [skip, limit, priceRange, sizes, colors, category, startDate, endDate])

  const {
    data: rawProducts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: productsLoading,
  } = useGetCategorizeProducts(filters)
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

  return (
    <div className="min-h-screen bg-gradient-to-b bg-[var(--bg-main)] overflow-hidden font-sans text-gray-800">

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

        <Category categoryFor={category} />

        <div className="md:px-8 py-6 min-h-screen ">
          <div className="max-w-7xl mx-auto">
            {products?.length === 0 && (
              <Noproduct />
            )}

            {
              products?.length > 0 &&
              products.map((product, index) => {
                if (product?.items?.length === 0) return null;
                const items = product.items
                return (
                  <div key={`${product._id}-${index}`} className="mb-10">
                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mb-6 px-4 sm:px-0"
                    >
                      <BoxReveal boxColor={"#1a1a1a"} duration={0.5}>
                        <div className="inline-block relative after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[4px] after:w-2/4 after:bg-[var(--text-main)] after:rounded-full">
                          <SparklesText sparklesCount={5} className="text-5xl capitalize">
                            {product._id && product._id.charAt(0).toUpperCase() + product._id.slice(1)}
                          </SparklesText>
                        </div>
                      </BoxReveal>
                    </motion.h2>


                    {/* <MasonryProductGrid items={items ? items : []} /> */}

                    <div className="max-w-7xl mx-auto">
                      <motion.div
                        // variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        className="grid-for-products relative"
                      >
                        {items?.length !== 0 &&
                          items?.map((item, index) => (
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


                      {/* <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-16"
                  >
                    <PaginationComponent />
                  </motion.div> */}
                    </div>

                    {/* {index % 3 === 0 && (
                      <MasonryProductGrid items={items ? items : []} />
                    )} */}

                    {/* {index % 3 === 1 && (
                      <div className="max-w-7xl">
                        <CreativeProductSlider items={items} />


                      </div>
                    )}

                    {index % 3 === 2 && (
                      <CarouselSize items={items} />
                    )} */}

                  </div>

                );
              })
            }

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


            {/* Pagination - shown once at the bottom */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-16"
            >
              <PaginationComponent limit={50} />
            </motion.div> */}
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
                   text-[var(--text-main)]
                   z-40 rounded-full shadow-medium flex items-center justify-center"
        onClick={() => setOpen(true)}
      >
        <FiShoppingCart className="text-2xl" />
        {cart.length > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-xs flex items-center justify-center shadow-sm"
          >
            {cart.length}
          </motion.span>
        )}
      </motion.button>
    </div>
  )
}

export default page
