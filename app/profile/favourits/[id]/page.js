"use client"
import { HomePageCarousel } from "@/components/HomePageCrousel"
import NavBar from "@/components/navBars/NavBar"
import { PaginationComponent } from "@/components/Pagination"
import Footer from "@/components/Footer"
import ProductCard from "@/components/card/Card"
import Cart from "@/components/cart/Cart"
import { useCallback, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useCart } from "@/app/context/CartContext"
import FullScreenLoader from "@/components/Loader"
import { motion } from "framer-motion"
import { FiArrowRight, FiShoppingCart } from "react-icons/fi"
import { Suspense } from 'react'
import { useParams } from "next/navigation"
import SmallProductCard from "@/components/card/ProductCardSmall"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { CarouselSize } from "@/components/card/HorizontalCards"
import { BoxReveal } from "@/components/magicui/box-reveal"
import { SparklesText } from "@/components/magicui/sparkles-text"
import Noproduct from "@/components/Noproduct"

const page = () => {

    const router = useRouter()
    const { id } = useParams()
        const { cart, setCart, open, setOpen, totalPrice, setTotalPrice, setLoading } = useCart()
    

    const [products, setProducts] = useState([{
        title: "Loading...",
        images: [],
        price: 0,
        colors: ["#000000", "#FFFFFF"],
        sizes: ["S", "M", "L", "XL"]
    }])

    
    const getProducts = useCallback(async () => {
        try {
            setLoading(true)
            const res = await fetch(`/api/user/getFavourits?userId=${id}`)
            if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
            const data = await res.json()
            if (!data.success) throw new Error(data.error)
            setProducts(data.favourites || [])
        } catch (error) {
            console.error("Error fetching products:", error.message)
        } finally {
            setLoading(false)
        }
    }, []
    )

    

    useEffect(() => {
        getProducts()
    }, [])

    const containerVariants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    }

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

            {/* <NavBar setOpen={setOpen} /> */}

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

                <div className="w-full px-4 md:px-8 pt-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mb-6"
                    >
                        <BoxReveal boxColor={"#1a1a1a"} duration={0.5}>
                            <div className="inline-block relative after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[4px] after:w-2/4 after:bg-[var(--text-main)] after:rounded-full">
                                <SparklesText sparklesCount={5} className="text-5xl capitalize">
                                    Favourits
                                </SparklesText>
                            </div>
                        </BoxReveal>
                    </motion.h2>
                </div>
                {/* Products Grid */}
                <div className="px-4 md:px-8  py-6 sm:py-9 md:py-16 lg:py-20">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            className="grid-for-products"
                        >
                            {products.length === 0 ? (
                                <Noproduct/>
                            ) : (
                                products.map((item, index) => (
                                    <motion.div
                                        key={`${item._id}-${index}`}
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        variants={itemVariants}
                                        className="transition"
                                    >
                                        <ProductCard
                                            item={item}
                                            showFavourit = {false}
                                            className="h-full"
                                        />
                                    </motion.div>
                                ))
                            )}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-16"
                        >
                            <PaginationComponent />
                        </motion.div>
                    </div>
                </div>

            </main>

            {/* Floating Cart Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-8 right-8 w-14 h-14 bg-[#1f2937] text-white z-40 rounded-xl shadow-lg flex items-center justify-center"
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
