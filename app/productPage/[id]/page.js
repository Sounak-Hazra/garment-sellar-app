"use client";
import React, { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import NavBar2 from "@/components/navBars/NavBar2";
import { useCart } from "@/app/context/CartContext";
import Cart from "@/components/cart/Cart";
import { addToCart } from "@/hooks/useUpdateCart";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import FullScreenLoader from "@/components/Loader";
import { ArrowLeft, Check, ShoppingCart, Truck, ZoomIn } from "lucide-react";
import Footer from "@/components/Footer";
import Image from "next/image";
import imageLoader from "@/lib/image/imageLoader";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CarouselSize } from "@/components/card/HorizontalCards";
import { DrawerComponent } from "@/components/card/DrawerComponent";
import Reviews from "@/components/reviews/ReviewsComonent";
import postReviewApi from "@/app/lib/api/reviews/postReview.api";
import { useQuery } from "@tanstack/react-query";
import getReviews from "@/app/lib/api/reviews/getReviews.api";
import ReviewSummary from "@/components/reviews/ReviewsSummary";

const ProductPage = () => {
  const { id } = useParams();
  const { cart, setCart, open, setOpen, totalPrice, setLoading } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [products, setProducts] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [productSuggestions, setProductSuggestions] = useState([]);
  const [reviewsLimit, setreviewsLimit] = useState(10);
  const [pageLoading, setPageLoading] = useState(true);

  const router = useRouter();

  const getProducts = useCallback(async () => {
    setPageLoading(true);
    try {
      const res = await fetch(`/api/singleProduct`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id || "" }),
      });
      if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setProducts(data.product);
      setSelectedImage(data.product.images?.[0] || "/images/placeholder.png");
    } catch (error) {
      console.error("Error fetching products:", error.message);
    } finally {
      setPageLoading(false);
    }
  }, [id]);

  const getProductSuggestions = useCallback(async () => {
    if (!products) return;
    try {
      const res = await fetch(
        `/api/getProducts?limit=20&category=${products?.category}&subcategory=${products?.subcategory}`,
        { method: "GET", headers: { "Content-Type": "application/json" } }
      );
      if (!res.ok) throw new Error(`Failed to fetch product suggestions: ${res.status}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setProductSuggestions(data.products);
    } catch (error) {
      console.error("Error fetching product suggestions:", error.message);
    }
  }, [id, products]);

  useEffect(() => { getProducts(); }, [getProducts]);
  useEffect(() => { getProductSuggestions(); }, [products, getProductSuggestions]);

  const callAddToCart = () => {
    let color = selectedColor;
    let size = selectedSize;
    if (products?.colors?.length === 1) { color = products.colors[0]; setSelectedColor(products.colors[0]); }
    if (products?.sizes?.length === 1) { size = products.sizes[0]; setSelectedSize(products.sizes[0]); }
    if (products?.isSizeRequired && size === "") { toast.error("Please select a size"); return; }
    if (products?.isColorRequired && color === "") { toast.error("Please select a color"); return; }
    const updatedCart = addToCart(cart, products, setCart, size, color);
    setCart(updatedCart);
    toast.success("Added to cart");
  };

  const changeSelectedColor = (color) => {
    if (products?.images?.length > 0) {
      products.images.forEach(e => e.split("-")[1]?.replace("_", "#") === color ? setSelectedImage(e) : null);
      setSelectedColor(color);
    }
  };

  const directBuy = async () => {
    let color = selectedColor;
    let size = selectedSize;
    if (products?.colors?.length === 1) { color = products.colors[0]; setSelectedColor(products.colors[0]); }
    if (products?.sizes?.length === 1) { size = products.sizes[0]; setSelectedSize(products.sizes[0]); }
    if (products?.isSizeRequired && size === "") { toast.error("Please select a size"); return; }
    if (products?.isColorRequired && color === "") { toast.error("Please select a color"); return; }
    setLoading(true);
    try {
      const user = await fetch('/api/getUserData', { method: 'GET', headers: { 'Content-Type': 'application/json' } });
      const userData = await user.json();
      if (!userData.user) {
        toast.error(userData.message || "Please relogin to continue");
        router.push(`/login?redirect=${encodeURIComponent(`/productPage/${id}`)}`);
        return;
      }
      const updatedCart = addToCart(cart, products, setCart, size, color);
      const orderData = { products: updatedCart, userId: userData.user.id, phone: userData.user.number, totalAmount: products?.price };
      const order = await fetch('/api/createOrder', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(orderData) });
      if (!order.ok) { const errorResponse = await order.json(); toast.error(errorResponse.message); return; }
      const orderResponse = await order.json();
      if (!orderResponse.id) { toast.error("Failed to create order"); return; }
      router.push(`/orderAddress/${orderResponse.id}`);
    } catch (error) {
      toast.error("An error occurred while creating the order");
    } finally {
      setLoading(false);
    }
  };

  const postReview = async (productId, name, rating, text) => {
    try {
      await postReviewApi(productId, name, rating, text);
    } catch (error) {
      toast.error("Error posting review: " + error.message);
      throw error;
    }
  };

  const { data: reviewsdata, isLoading: reviewsLoading, refetch } = useQuery({
    queryKey: ["reviews", id, reviewsLimit],
    queryFn: () => getReviews(id, reviewsLimit),
    staleTime: 20 * 60 * 1000,
    keepPreviousData: true,
  });

  const cartItemCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  if (pageLoading) return <FullScreenLoader />;

  return (
    <>
      <Cart open={open} setOpen={setOpen} products={cart} setCart={setCart} totalPrice={totalPrice} setLoading={setLoading} />
      <NavBar2 />

      <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">

        {/* ── Back button ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors duration-200 group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
            Back to Shop
          </button>
        </div>

        {products === null ? (
          <div className="flex items-center justify-center h-96"><FullScreenLoader /></div>
        ) : (
          <>
            {/* ── Hero: Image + Details ── */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">

                {/* Left — Images */}
                <div className="space-y-4">
                  {/* Main image */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[var(--bg-secondary)] group"
                  >
                    <DrawerComponent image={selectedImage}>
                      <div className="relative h-full w-full">
                        <Image
                          loader={imageLoader}
                          fill
                          priority
                          quality={75}
                          src={selectedImage}
                          alt="Product image"
                          className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        {/* Zoom hint */}
                        <div className="absolute bottom-3 right-3 bg-black/50 text-white rounded-full px-2.5 py-1 text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                          <ZoomIn size={12} /> Zoom
                        </div>
                      </div>
                    </DrawerComponent>
                  </motion.div>

                  {/* Thumbnails */}
                  {products?.images?.length > 1 && (
                    <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide snap-x snap-mandatory">
                      {products.images.map((image, idx) => (
                        <motion.button
                          key={idx}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedImage(image)}
                          className={`relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden snap-start transition-all duration-200 border-2 ${
                            selectedImage === image
                              ? "border-[var(--text-main)] shadow-md"
                              : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                        >
                          <Image
                            fill
                            loader={imageLoader}
                            quality={20}
                            src={image}
                            alt={`View ${idx + 1}`}
                            className="object-cover"
                          />
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right — Product Info */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  className="space-y-4 lg:pt-0"
                >
                  {/* Title */}
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-medium">
                      {products.category}
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-bold leading-tight text-[var(--text-main)]">
                      {products.title}
                    </h1>
                    <ReviewSummary average={products.averageRating} totalReviews={products.numReviews} />
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="text-3xl font-extrabold tracking-tight text-[var(--text-main)]">
                      ₹{products.price}
                    </span>
                    <span className="text-base text-[var(--text-muted)] line-through">
                      ₹{products.mrp}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 dark:bg-green-950/40 px-2.5 py-1 rounded-full border border-green-200 dark:border-green-800">
                      {products.off}% OFF
                    </span>
                  </div>

                  {/* In stock badge */}
                  <div className="flex items-center gap-1.5 text-sm font-medium text-green-600">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    In Stock
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[var(--border-light)]" />

                  {/* Size selector */}
                  {products.isSizeRequired && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-main)]">
                          Size
                        </h3>
                        <button className="text-xs text-[var(--text-muted)] underline underline-offset-2 hover:text-[var(--text-main)] transition-colors">
                          Size Guide
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {products.sizes.map((size) => (
                          <motion.button
                            key={size}
                            whileTap={{ scale: 0.93 }}
                            onClick={() => setSelectedSize(size)}
                            className={`min-w-[44px] px-3 py-2 rounded-lg text-sm font-semibold border-2 transition-all duration-150 ${
                              selectedSize === size
                                ? "border-[var(--text-main)] bg-[var(--text-main)] text-[var(--bg-main)]"
                                : "border-[var(--border-mid)] text-[var(--text-secondary)] hover:border-[var(--text-main)]"
                            }`}
                          >
                            {size}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Color selector */}
                  {products.colors?.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-main)]">
                        Color
                        {selectedColor && (
                          <span className="ml-2 text-xs font-normal normal-case text-[var(--text-muted)]">
                            — {selectedColor}
                          </span>
                        )}
                      </h3>
                      <div className="flex gap-3 flex-wrap">
                        {products.colors.map((color, idx) => (
                          <motion.button
                            key={idx}
                            whileHover={{ scale: 1.12 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => changeSelectedColor(color)}
                            title={color}
                            className={`w-9 h-9 rounded-full relative transition-all duration-200 ${
                              selectedColor === color
                                ? "ring-2 ring-offset-2 ring-[var(--text-main)]"
                                : "ring-1 ring-[var(--border-light)] hover:ring-[var(--border-heavy)]"
                            }`}
                            style={{ backgroundColor: color }}
                          >
                            {selectedColor === color && (
                              <Check
                                size={14}
                                strokeWidth={3}
                                className="absolute inset-0 m-auto"
                                style={{ color: getContrastColor(color) }}
                              />
                            )}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CTA Buttons */}
                  <TooltipProvider>
                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <motion.div whileTap={{ scale: 0.97 }} className="flex-1">
                            <button
                              onClick={callAddToCart}
                              className="w-full py-3.5 px-6 rounded-xl text-sm font-bold uppercase tracking-wide border-2 border-[var(--text-main)] text-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] transition-all duration-200 flex items-center justify-center gap-2"
                            >
                              <ShoppingCart size={16} /> Add to Cart
                            </button>
                          </motion.div>
                        </TooltipTrigger>
                        <TooltipContent><p>Select size and color before adding!</p></TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <motion.div whileTap={{ scale: 0.97 }} className="flex-1">
                            <button
                              onClick={directBuy}
                              className="w-full py-3.5 px-6 rounded-xl text-sm font-bold uppercase tracking-wide bg-[var(--text-main)] text-[var(--bg-main)] hover:opacity-90 transition-opacity duration-200"
                            >
                              Buy Now
                            </button>
                          </motion.div>
                        </TooltipTrigger>
                        <TooltipContent><p>Select size and color before buying!</p></TooltipContent>
                      </Tooltip>
                    </div>
                  </TooltipProvider>

                  {/* Shipping note */}
                  <div className="flex items-center gap-2.5 text-sm text-[var(--text-muted)] pt-1">
                    <Truck size={15} />
                    <span>Free shipping on orders over ₹500 · Express available</span>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* ── Product Description ── */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 border-t border-[var(--border-light)]">
              <h2 className="text-lg font-bold mb-4 uppercase tracking-wider text-[var(--text-main)]">
                Product Details
              </h2>
              <div className="prose prose-sm max-w-none prose-headings:text-[var(--text-main)] prose-p:text-[var(--text-secondary)] prose-strong:text-[var(--text-main)] prose-li:text-[var(--text-secondary)]">
                <ReactMarkdown>{products.description}</ReactMarkdown>
              </div>
            </section>

            {/* ── Specs ── */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 border-t border-[var(--border-light)]">
              <h2 className="text-lg font-bold mb-4 uppercase tracking-wider text-[var(--text-main)]">
                Specifications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--border-light)] rounded-xl overflow-hidden">
                {[
                  { label: "Material", value: "Premium Cotton Blend" },
                  { label: "Care", value: "Machine Wash Cold" },
                  { label: "Origin", value: "Made in India" },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-[var(--bg-main)] px-5 py-4">
                    <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">{label}</p>
                    <p className="text-sm font-semibold text-[var(--text-main)]">{value}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── Reviews ── */}
            <section className="border-t border-[var(--border-light)]">
              <Reviews
                postReview={postReview}
                productId={id}
                reviewsData={reviewsdata}
                refetch={refetch}
                setLimit={setreviewsLimit}
              />
            </section>

            {/* ── You Might Also Like ── */}
            {productSuggestions?.length > 0 && (
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-[var(--border-light)]">
                <h2 className="text-xl font-bold mb-5 uppercase tracking-wider text-[var(--text-main)]">
                  You Might Also Like
                </h2>
                <CarouselSize items={productSuggestions} />
              </section>
            )}
          </>
        )}
      </main>

      {/* ── Floating Cart FAB ── */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-[var(--text-main)] text-[var(--bg-main)] p-3.5 rounded-full shadow-2xl z-50 flex items-center justify-center"
      >
        <ShoppingCart size={20} />
        <AnimatePresence>
          {cartItemCount > 0 && (
            <motion.span
              key="badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1.5 -right-1.5 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
            >
              {cartItemCount}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <Footer />
    </>
  );
};

/** Returns black or white depending on background brightness */
function getContrastColor(hex) {
  const color = hex.replace("#", "");
  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#000000" : "#ffffff";
}

export default ProductPage;