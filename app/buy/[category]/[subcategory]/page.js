"use client"
import { HomePageCarousel } from "@/components/HomePageCrousel"
import NavBar from "@/components/navBars/NavBar"
import { PaginationComponent } from "@/components/Pagination"
import Footer from "@/components/Footer"
import ProductCard from "@/components/card/Card"
import Cart from "@/components/cart/Cart"
import { useCallback, useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useCart } from "@/app/context/CartContext"
import FullScreenLoader from "@/components/Loader"
import { motion } from "framer-motion"
import { FiArrowRight, FiShoppingCart } from "react-icons/fi"
import { Suspense } from 'react'
import Category from "@/components/category/CategoryComponent"
import { useParams } from "next/navigation"
import SmallProductCard from "@/components/card/ProductCardSmall"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { ArrowLeft, Loader2 } from "lucide-react"
import { CarouselSize } from "@/components/card/HorizontalCards"
import { BoxReveal } from "@/components/magicui/box-reveal"
import { SparklesText } from "@/components/magicui/sparkles-text"
import Noproduct from "@/components/Noproduct"
import { useProducts } from "@/app/hooks/useProducts"

const page = () => {
    const searchParams = useSearchParams()
    let skip = Number(searchParams.get('skip')) || 0
    let limit = Number(searchParams.get('limit')) || 20
    let priceRange = searchParams.get('priceRanges')
    let sizes = searchParams.get('sizes')
    let colors = searchParams.get('colors')

    const router = useRouter()

    const { subcategory, category } = useParams()

    const [productSuggestions, setProductSuggestions] = useState([])
    // const [products, setProducts] = useState([{
    //     title: "Loading...",
    //     images: [],
    //     price: 0,
    //     colors: ["#000000", "#FFFFFF"],
    //     sizes: ["S", "M", "L", "XL"]
    // }])

    const [filters, setFilters] = useState({
        limit: limit,
        skip: skip,
        priceRanges: priceRange,
        sizes: sizes,
        colors: colors,
        subcategory: subcategory
    });

    const {
        data: rawProducts,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading: productsLoading,
    } = useProducts(filters);

    const products = rawProducts?.products ?? [];

    const { cart, setCart, open, setOpen, totalPrice, setTotalPrice, setLoading } = useCart()


    const loaderRef = useRef(null);

    // Infinite Scroll Observer
    useEffect(() => {
        if (!hasNextPage || !loaderRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {

                console.log("Comming")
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
    // const getProducts = useCallback(async () => {
    //     try {
    //         setLoading(true)
    //         const res = await fetch(`/api/getProducts?skip=${(skip - 1 < 0 ? 0 : skip - 1)}&limit=${limit}${priceRange ? `&priceRanges=${priceRange}` : ""}${sizes ? `&sizes=${sizes}` : ""}${colors ? `&colors=${colors}` : ""}&subcategory=${subcategory}`)
    //         if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
    //         const data = await res.json()
    //         if (!data.success) throw new Error(data.error)
    //         setProducts(data.products)
    //     } catch (error) {
    //         console.error("Error fetching products:", error.message)
    //     } finally {
    //         setLoading(false)
    //     }
    // }, [skip, limit, priceRange, sizes, colors, subcategory])

    const getSuggestions = useCallback(async () => {
        try {
            const res = await fetch(`/api/getProducts?limit=${limit}&category=${category}`)
            if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
            const data = await res.json()
            if (!data.success) throw new Error(data.error)
            setProductSuggestions(data.products ? data.products : [])
        } catch (error) {
            console.error("Error fetching products:", error.message)
        } finally {
        }
    }, [limit, subcategory]
    )

    useEffect(() => {
        // getProducts()
        // getUserData()
        getSuggestions()
    }, [])

    useEffect(() => {
        setFilters({
            limit: limit,
            skip: skip,
            priceRanges: priceRange,
            sizes: sizes,
            colors: colors,
            subcategory: subcategory
        })
    }, [skip, limit, priceRange, sizes, colors, subcategory])

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.04,
                ease: "easeOut",
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 8 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.18, ease: "easeOut" },
        },
    };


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
                <div className="absolute top-1 left-1 z-10">
                    <Button
                        onClick={router.back}
                        variant="ghost"
                        className="flex items-center gap-2 text-sm transition-all duration-300 ease-in-out hover:bg-[var(--btn-hover-bg)] sm:text-base text-[var(--text-secondary)] hover:text-[var(--btn-hover-text)]"
                    >
                        <ArrowLeft size={18} />
                        Back to Shop
                    </Button>
                </div>

                <div className="w-full px-4 md:px-8 pt-10 sm:pt-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mb-2 sm:mb-6"
                    >
                        <BoxReveal boxColor={"#1a1a1a"} duration={0.5}>
                            <div className="inline-block relative after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[4px] after:w-2/4 after:bg-[var(--text-main)] after:rounded-full">
                                <SparklesText sparklesCount={5} className=" text-3xl sm:text-5xl capitalize">
                                    {subcategory && subcategory.charAt(0).toUpperCase() + subcategory.slice(1)}
                                </SparklesText>
                            </div>
                        </BoxReveal>
                    </motion.h2>
                </div>
                {/* Products Grid */}
                <div className="py-4 sm:py-9 md:py-16 lg:py-20">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            className="grid-for-products relative"
                        >
                            {products.map((item) => (
                                <motion.div
                                    key={item._id}
                                    variants={itemVariants}
                                >
                                    <ProductCard item={item} className="h-full" />
                                </motion.div>
                            ))}
                        </motion.div>

                        {
                            products.length === 0 && (
                                <Noproduct />
                            )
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

                        {/* <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-16"
                        >
                            <PaginationComponent />
                        </motion.div> */}
                    </div>
                    {productSuggestions?.length > 0 && (
                        <section className="mt-10 md:mt-16">

                            {/* Section header */}
                            <div className="mb-4 md:mb-8 flex items-center gap-4">
                                <span className="h-px w-8 bg-[var(--brand-gold-soft)]" />
                                <h2 className="text-base md:text-xl font-medium tracking-wide text-[var(--text-main)]">
                                    You might also like
                                </h2>
                            </div>

                            {/* Carousel */}
                            <CarouselSize items={productSuggestions} />

                        </section>
                    )}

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
