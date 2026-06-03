"use client";
import React, { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import NavBar from "@/components/navBars/NavBar";
import { useCart } from "@/app/context/CartContext";
import Cart from "@/components/cart/Cart";
import { addToCart } from "@/hooks/useUpdateCart";
import { toast } from "sonner";
import { motion } from "framer-motion";
import FullScreenLoader from "@/components/Loader";
import { ArrowLeft, Check, ShoppingCart, Truck } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/Footer";
import Image from "next/image";
import imageLoader from "@/lib/image/imageLoader";
import { useRouter } from "next/navigation";
import NavBar2 from "@/components/navBars/NavBar2";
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
  const [reviewsLimit, setreviewsLimit] = useState(10)

  const router = useRouter();

  const getProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/singleProduct`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id || "" }),
      });
      if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      console.log(data.product)
      setProducts(data.product);
      setSelectedImage(data.product.images?.[0] || "/images/placeholder.png");
    } catch (error) {
      console.error("Error fetching products:", error.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const getProductSuggestions = useCallback(async () => {
    try {
      const res = await fetch(`/api/getProducts?limit=20&category=${products?.category}&subcategory=${products?.subcategory}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error(`Failed to fetch product suggestions: ${res.status}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setProductSuggestions(data.products);
    } catch (error) {
      console.error("Error fetching product suggestions:", error.message);
    } finally {
    }
  }, [id, products]);

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  useEffect(() => {
    getProductSuggestions();
  }, [products, getProductSuggestions]);

  const callAddToCart = () => {
    let color = selectedColor;
    let size = selectedSize;

    if (products?.colors?.length === 1) {
      color = products.colors[0];
      setSelectedColor(products.colors[0]);
    }
    if (products?.sizes?.length === 1) {
      size = products.sizes[0];
      setSelectedSize(products.sizes[0]);
    }

    if (products?.isSizeRequired && size === "") {
      toast.error("Please select a size");
      return;
    }
    if (products?.isColorRequired && color === "") {
      toast.error("Please select a color");
      return;
    }

    const updatedCart = addToCart(cart, products, setCart, size, color);
    setCart(updatedCart);
    toast.success("Added to cart");
  };


  const changeSelectedColor = (color) => {
    if (products?.images?.length > 0) {
      products.images.forEach(e => e.split("-")[1]?.replace("_", "#") === color ? setSelectedImage(e) : null)
      setSelectedColor(color);
    }
  }

  const directBuy = async () => {

    let color = selectedColor;
    let size = selectedSize;

    if (products?.colors?.length === 1) {
      color = products.colors[0];
      setSelectedColor(products.colors[0]);
    }
    if (products?.sizes?.length === 1) {
      size = products.sizes[0];
      setSelectedSize(products.sizes[0]);
    }

    if (products?.isSizeRequired && size === "") {
      toast.error("Please select a size");
      return;
    }
    if (products?.isColorRequired && color === "") {
      toast.error("Please select a color");
      return;
    }

    setLoading(true)
    try {
      const user = await fetch('/api/getUserData', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const userData = await user.json();

      if (!userData.user) {
        toast.error(userData.message || "Please relogin to continue");
        router.push(`/login?redirect=${encodeURIComponent(`/productPage/${id}`)}`);
        return;
      }

      const updatedCart = addToCart(cart, products, setCart, size, color);
      const orderData = {
        products: updatedCart,
        userId: userData.user.id,
        phone: userData.user.number,
        totalAmount: products?.price,
      };
      const order = await fetch('/api/createOrder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      if (!order.ok) {
        const errorResponse = await order.json();
        toast.error(errorResponse.message);
        return;
      }
      const orderResponse = await order.json();

      if (!orderResponse.id) {
        toast.error("Failed to create order");
        return;
      }
      router.push(`/orderAddress/${orderResponse.id}`);
      return
    } catch (error) {
      toast.error("An error occurred while creating the order");
    } finally {
      setLoading(false);
    }

  }

  const postReview = async (productId, name, rating, text) => {
    try {
      await postReviewApi(productId, name, rating, text);
    } catch (error) {
      toast.error("Error posting review: " + error.message);
      console.error("Error posting review:", error);
      throw error;
    }
  }

  const { data: reviewsdata, isLoading, refetch } = useQuery({
    queryKey: ["reviews", id, reviewsLimit],
    queryFn: () => getReviews(id, reviewsLimit),
    staleTime: 20 * 60 * 1000, // 20 minutes
    keepPreviousData: true,
  })


  if (isLoading) {
    return <FullScreenLoader />;
  }



  return (
    <>
      <Cart open={open} setOpen={setOpen} products={cart} setCart={setCart} totalPrice={totalPrice} setLoading={setLoading} />
      <NavBar2 />
      <FullScreenLoader />

      <section className="w-full max-w-6x sm:px-6 lg:px-8 py-12 mx-auto relative bg-[var(--bg-main)] text-[var(--text-main)]">
        {products === null ? (
          <div className="flex items-center justify-center w-full h-96">
            <FullScreenLoader />
          </div>
        ) : (
          <div className=" grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-20">
            <div className="absolute -top-1 left-0 z-10">
              <Button
                onClick={router.back}
                variant="ghost"
                className="flex items-center gap-2 text-sm transition-all duration-300 ease-in-out hover:bg-[var(--btn-hover-bg)] sm:text-base text-[var(--text-secondary)] hover:text-[var(--btn-hover-text)]"
              >
                <ArrowLeft size={18} />
                Back to Shop
              </Button>
            </div>

            <motion.div className="space-y-8">

              {/* Main Product Image - Modern Glassmorphism Effect */}
              <div className="relative aspect-square w-full max-w-2xl mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-primary)/50] to-[var(--bg-secondary)/30] backdrop-blur-lg" />
                <DrawerComponent image={selectedImage}>
                  <div className="relative h-full w-full p-4">
                    <Image
                      loader={imageLoader}
                      fill
                      priority
                      quality={50}
                      src={selectedImage}
                      alt="Product image"
                      className="object-contain transform transition-transform duration-500 hover:scale-[1.02] cursor-zoom-in"
                      style={{ willChange: 'transform' }}
                    />
                  </div>
                </DrawerComponent>
              </div>


              <div className="px-2 py-1 max-w-4xl mx-auto md:hidden block">
                <div className="flex space-x-3 pb-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
                  {products?.images?.map((image, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative shrink-0 aspect-square w-20 h-20 cursor-pointer snap-center"
                      onClick={() => setSelectedImage(image)}
                    >
                      <div
                        className={`absolute inset-0 rounded-xl transition-all duration-300 ${selectedImage === image
                          ? "bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] p-1"
                          : "bg-[var(--bg-secondary)] p-0.5"
                          }`}
                      >
                        <div className="relative h-full w-full rounded-lg overflow-hidden bg-[var(--bg-primary)]">
                          <Image
                            fill
                            loader={imageLoader}
                            quality={20}
                            src={image}
                            alt={`Thumbnail ${idx + 1}`}
                            className="object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

            </motion.div>


            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-5 sm:space-y-6 px-2 md:px-0" // uniform spacing
            >
              <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                {products.title}
              </h1>

              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                <span className="text-sm sm:text-base font-normal text-[var(--text-muted)] line-through">
                  ₹{products.mrp}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[var(--success)] bg-[var(--bg-secondary)] px-2 py-0.5 rounded-full tracking-wide">
                  {products.off}% OFF
                </span>
                <span className="text-xl sm:text-2xl font-bold text-[var(--text-main)] tracking-tight">
                  ₹{products.price}
                </span>
                <span className="flex items-center text-xs sm:text-sm font-medium text-[var(--success)] bg-[var(--bg-secondary)] px-2.5 py-0.5 rounded-full">
                  <Check className="w-4 h-4 mr-1" /> In Stock
                </span>
                <ReviewSummary average={products.averageRating} totalReviews={products.numReviews} />
              </div>

              {products.isSizeRequired && (
                <div>
                  <h3 className="font-semibold text-base mb-2 text-[var(--text-main)]">Select Size</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {products.sizes.map((size) => (
                      <motion.button
                        key={size}
                        whileTap={{ scale: 0.95 }}
                        className={`px-3 py-1.5 rounded-lg border-2 font-medium text-sm transition-all ${selectedSize === size
                          ? "border-[var(--btn-text)] bg-[var(--border-mid)] text-[var(--btn-hover-bg)]"
                          : "border-[var(--border-mid)] hover:border-[var(--border-heavy)] text-[var(--text-secondary)]"
                          }`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {products.colors.length > 0 && (
                <div>
                  <h3 className="font-semibold text-base mb-2 text-[var(--text-main)]">Select Color</h3>
                  <div className="flex gap-2.5">
                    {products.colors.map((color, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`w-9 h-9 rounded-full border-2 relative ${selectedColor === color
                          ? "ring-2 ring-offset-1 ring-[var(--btn-text)]"
                          : "border-[var(--border-light)]"
                          }`}
                        style={{ backgroundColor: color }}
                        onClick={() => changeSelectedColor(color)}
                      >
                        {selectedColor === color && (
                          <Check className="w-4 h-4 text-black absolute inset-0 m-auto" />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              <div className="px-2 py-1 max-w-4xl mx-auto hidden md:block">
                <div className="flex space-x-3 pb-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
                  {products?.images?.map((image, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative shrink-0 aspect-square w-20 h-20 cursor-pointer snap-center"
                      onClick={() => setSelectedImage(image)}
                    >
                      <div
                        className={`absolute inset-0 rounded-xl transition-all duration-300 ${selectedImage === image
                          ? "bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] p-1"
                          : "bg-[var(--bg-secondary)] p-0.5"
                          }`}
                      >
                        <div className="relative h-full w-full rounded-lg overflow-hidden bg-[var(--bg-primary)]">
                          <Image
                            fill
                            loader={imageLoader}
                            quality={20}
                            src={image}
                            alt={`Thumbnail ${idx + 1}`}
                            className="object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <TooltipProvider>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <motion.div whileTap={{ scale: 0.97 }} className="flex-1">
                        <Button
                          onClick={callAddToCart}
                          className="w-full py-3 text-base font-semibold rounded-lg gap-2 bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover-bg)] hover:text-[var(--btn-hover-text)] border border-[var(--btn-border)] shadow-[var(--shadow-soft)]"
                        >
                          <ShoppingCart className="w-5 h-5" /> Add to Cart
                        </Button>
                      </motion.div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Select size and color before adding to cart!</p>
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <motion.div whileTap={{ scale: 0.97 }} className="flex-1">
                        <Button
                          onClick={directBuy}
                          className="w-full py-3 text-base font-semibold rounded-lg shadow text-[var(--btn-text)] bg-[var(--btn-bg)] hover:bg-[var(--btn-hover-bg)] hover:text-[var(--btn-text)]"
                        >
                          Buy Now
                        </Button>
                      </motion.div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Select size and color before buying!</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            </motion.div>



            {/* <CarouselSize /> */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="fixed bottom-8 right-8 bg-[var(--btn-text)] text-[var(--btn-bg)] p-4 rounded-full shadow-xl flex items-center gap-2 z-50"
              onClick={() => setOpen(true)}
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--error)] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
                  {cart.length}
                </span>
              )}
            </motion.button>
          </div>
        )}

        <div className="my-4 sm:my-5 md:my-6 lg:my-8 px-4 md:px-20">
          <h2 className="text-lg font-bold mb-3 text-[var(--text-main)]">
            Product Details
          </h2>

          <div className="
    prose
    prose-sm
    max-w-none
    prose-headings:text-[var(--text-main)]
    prose-p:text-[var(--text-secondary)]
    prose-strong:text-[var(--text-main)]
    prose-li:text-[var(--text-secondary)]
    prose-blockquote:text-[var(--text-main)]
    prose-blockquote:border-l-[var(--accent)]
  ">
            <ReactMarkdown>
              {products.description}
            </ReactMarkdown>
          </div>
        </div>

        <motion.div>
          <Reviews postReview={postReview} productId={id} reviewsData={reviewsdata} refetch={refetch} setLimit={setreviewsLimit} />
        </motion.div>

        {
          productSuggestions?.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-10 text-[var(--text-main)]">You might also like</h2>
              <CarouselSize items={productSuggestions} />
            </div>
          )
        }

        <motion.div className="my-6 md:my-10 lg:my-12">
          {/* Shipping Info Section */}
          <div className="bg-[var(--bg-secondary)] p-4 md:p-6 rounded-xl lg:rounded-2xl mb-6 md:mb-8">
            <div className="flex items-center gap-3 md:gap-5">
              <div className="bg-[var(--btn-text)] p-2 md:p-3 rounded-lg md:rounded-xl text-[var(--btn-bg)] shrink-0">
                <Truck className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base lg:text-lg text-[var(--text-main)] mb-1 md:mb-1.5">
                  Fast & Reliable Shipping
                </h3>
                <p className="text-[var(--text-secondary)] text-xs md:text-sm leading-snug">
                  Free shipping on orders over ₹500. Express options available.
                </p>
              </div>
            </div>
          </div>

          {/* Specifications Section */}
          <div className="space-y-4 md:space-y-6 px-2">
            <h2 className="text-base md:text-lg lg:text-xl font-bold text-[var(--text-main)]">
              Specifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 lg:gap-5 text-sm">
              {/* Specification Items */}
              <div className="flex justify-between items-center border-b border-[var(--border-light)] py-2 md:py-3">
                <span className="text-[var(--text-muted)] text-xs md:text-sm">Material</span>
                <span className="font-medium text-[var(--text-secondary)] text-sm md:text-base text-right">
                  Premium Cotton Blend
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-[var(--border-light)] py-2 md:py-3">
                <span className="text-[var(--text-muted)] text-xs md:text-sm">Care Instructions</span>
                <span className="font-medium text-[var(--text-secondary)] text-sm md:text-base text-right">
                  Machine Wash Cold
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-[var(--border-light)] py-2 md:py-3">
                <span className="text-[var(--text-muted)] text-xs md:text-sm">Origin</span>
                <span className="font-medium text-[var(--text-secondary)] text-sm md:text-base text-right">
                  Made in India
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </>

  );
};

export default ProductPage;

