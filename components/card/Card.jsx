"use client";
import Image from "next/image";
import { addToCart } from "@/hooks/useUpdateCart";
import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import imageLoader from "@/lib/image/imageLoader";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import FavoriteButton from "../addToFavourit/AddToFavourit";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Zap } from "lucide-react";

export default function ProductCard({ item, showFavourit = true }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedImage, setSelectedImage] = useState(item?.images[0]);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuying, setIsBuying] = useState(false);

  const { cart, setCart, setLoading } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentRoute = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;

  const changeSelectedColor = (color) => {
    if (item?.images?.length > 0) {
      item.images.forEach((e) => {
        if (e.split("-")[1]?.replace("_", "#") === color) setSelectedImage(e);
      });
      setSelectedColor(color);
    }
  };

  const callAddToCart = () => {
    let color = selectedColor;
    let size = selectedSize;
    if (item?.colors?.length === 1) { color = item.colors[0]; setSelectedColor(item.colors[0]); }
    if (item?.sizes?.length === 1)  { size  = item.sizes[0];  setSelectedSize(item.sizes[0]);   }
    if (item.isSizeRequired  && !size)  { toast.error("Please select a size");  return; }
    if (item.isColorRequired && !color) { toast.error("Please select a color"); return; }

    setIsAddingToCart(true);
    const updatedCart = addToCart(cart, item, setCart, size, color);
    setCart(updatedCart);
    toast.success("Added to cart");
    setTimeout(() => setIsAddingToCart(false), 800);
  };

  const directBuy = async () => {
    let color = selectedColor;
    let size = selectedSize;
    if (item?.colors?.length === 1) { color = item.colors[0]; setSelectedColor(item.colors[0]); }
    if (item?.sizes?.length === 1)  { size  = item.sizes[0];  setSelectedSize(item.sizes[0]);   }
    if (item.isSizeRequired  && !size)  { toast.error("Please select a size");  return; }
    if (item.isColorRequired && !color) { toast.error("Please select a color"); return; }

    setIsBuying(true);
    setLoading(true);
    try {
      const user = await fetch("/api/getUserData", { method: "GET", headers: { "Content-Type": "application/json" } });
      const userData = await user.json();
      if (!userData.user) {
        toast.error(userData.message || "Please relogin to continue");
        router.push(`/login?redirect=${encodeURIComponent(currentRoute)}`);
        return;
      }
      const updatedCart = addToCart(cart, item, setCart, size, color);
      const orderData = { products: updatedCart, userId: userData.user.id, phone: userData.user.number, totalAmount: item.price };
      const order = await fetch("/api/createOrder", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(orderData) });
      if (!order.ok) { const err = await order.json(); toast.error(err.message); return; }
      const orderResponse = await order.json();
      if (!orderResponse.id) { toast.error("Failed to create order"); return; }
      router.push(`/orderAddress/${orderResponse.id}`);
    } catch {
      toast.error("An error occurred while creating the order");
    } finally {
      setLoading(false);
      setIsBuying(false);
    }
  };

  if (!item?.images?.length) return null;

  const discountBadge = item?.off > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group relative w-full h-full flex flex-col
                 bg-[var(--bg-secondary)]
                 rounded-none sm:rounded-xl
                 overflow-hidden
                 border-b border-[var(--border-light)] sm:border
                 sm:shadow-sm sm:hover:shadow-md
                 sm:hover:-translate-y-[2px]
                 transition-all duration-300"
    >
      {/* ── Favourite button ── */}
      {showFavourit && (
        <div className="absolute top-2 right-2 z-20">
          <FavoriteButton productId={item._id} />
        </div>
      )}

      {/* ── Discount badge ── */}
      {discountBadge && (
        <div className="absolute top-2 left-2 z-20
                        px-2 py-0.5 rounded-full
                        bg-[var(--brand-gold)] shadow-sm">
          <span className="text-[9px] sm:text-[10px] font-extrabold tracking-wide text-white">
            {item.off}% OFF
          </span>
        </div>
      )}

      {/* ── Image ── */}
      <Link href={`/productPage/${item._id}`} className="block relative shrink-0">
        <AspectRatio ratio={4 / 5} className="bg-[var(--bg-tertiary)] overflow-hidden">
          <Image
            loader={imageLoader}
            src={selectedImage || item?.images[0]}
            alt={item?.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            quality={55}
            className="object-cover transition-transform duration-500
                       group-hover:scale-[1.04] sm:group-hover:scale-[1.06]"
          />

          {/* Mobile title overlay */}
          <div className="absolute inset-x-0 bottom-0 sm:hidden
                          bg-gradient-to-t from-black/60 via-black/20 to-transparent
                          pt-6 pb-2 px-2">
            <p className="text-[11px] font-semibold leading-tight text-white line-clamp-2">
              {item?.title}
            </p>
          </div>
        </AspectRatio>
      </Link>

      {/* ── Content ── */}
      <div className="flex flex-col flex-1 px-2 sm:px-3 pt-2 pb-2 sm:pt-2.5 sm:pb-3 gap-1.5 sm:gap-2">

        {/* Title — desktop only */}
        <Link href={`/productPage/${item._id}`} className="hidden sm:block">
          <p className="text-[12px] sm:text-[13px] font-semibold leading-snug
                        text-[var(--text-main)] line-clamp-2
                        hover:text-[var(--brand-gold)] transition-colors duration-150">
            {item?.title}
          </p>
        </Link>

        {/* Price row */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <span className="text-xs sm:text-sm font-bold text-[var(--text-main)]">
            ₹{item?.price}
          </span>
          <span className="text-[10px] text-[var(--text-muted)] line-through">
            ₹{item?.mrp}
          </span>
          {/* savings chip — desktop */}
          {discountBadge && (
            <span className="hidden sm:inline-block text-[9px] font-bold px-1.5 py-0.5
                             rounded-full bg-[var(--brand-gold)]/10 text-[var(--brand-gold)]
                             border border-[var(--brand-gold)]/20">
              Save ₹{item.mrp - item.price}
            </span>
          )}
        </div>

        {/* Colors */}
        {item?.colors?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 items-center">
            {item.colors.map((color, i) => {
              const swatch = color.startsWith("#") ? color : color.replace("-", "#");
              const isSelected = selectedColor === color;
              return (
                <button
                  key={i}
                  onClick={(e) => { e.preventDefault(); changeSelectedColor(color); }}
                  title={color}
                  className={`h-4 w-4 sm:h-[18px] sm:w-[18px] rounded-full
                              border-2 transition-all duration-150
                              ${isSelected
                                ? "border-[var(--brand-gold)] scale-110 shadow-sm"
                                : "border-transparent hover:border-[var(--border-mid)] hover:scale-105"
                              }`}
                  style={{ backgroundColor: swatch }}
                />
              );
            })}
          </div>
        )}

        {/* Sizes */}
        {item?.sizes?.length > 0 && (
          <div className="flex flex-wrap gap-1 items-center">
            {item.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  onClick={(e) => { e.preventDefault(); setSelectedSize(size); }}
                  className={`px-1.5 py-0.5 rounded-md
                              text-[9px] sm:text-[10px] font-bold
                              border transition-all duration-150
                              ${isSelected
                                ? "bg-[var(--brand-gold)] text-white border-[var(--brand-gold)] shadow-sm"
                                : "bg-transparent text-[var(--text-muted)] border-[var(--border-light)] hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)]"
                              }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        )}

        {/* ── Action buttons ── */}
        <div className="flex gap-1.5 mt-auto pt-1">
          {/* Add to Cart */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={(e) => { e.preventDefault(); callAddToCart(); }}
            className={`flex-1 flex items-center justify-center gap-1
                        py-1.5 sm:py-2 rounded-lg sm:rounded-xl
                        border border-[var(--border-mid)]
                        text-[10px] sm:text-[11px] font-bold tracking-wide
                        transition-all duration-200
                        ${isAddingToCart
                          ? "bg-[var(--brand-gold)]/10 border-[var(--brand-gold)] text-[var(--brand-gold)]"
                          : "bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)] hover:bg-[var(--brand-gold)]/5"
                        }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isAddingToCart ? (
                <motion.span
                  key="added"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  className="text-[var(--brand-gold)]"
                >
                  ✓
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1"
                >
                  <ShoppingBag size={11} />
                  Add
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Buy Now */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={(e) => { e.preventDefault(); directBuy(); }}
            disabled={isBuying}
            className={`flex-1 flex items-center justify-center gap-1
                        py-1.5 sm:py-2 rounded-lg sm:rounded-xl
                        text-[10px] sm:text-[11px] font-bold tracking-wide
                        transition-all duration-200 shadow-sm
                        ${isBuying
                          ? "bg-[var(--brand-gold)]/70 text-white cursor-wait"
                          : "bg-[var(--brand-gold)] text-white hover:bg-[var(--brand-gold-dark)] active:scale-[0.98]"
                        }`}
          >
            {isBuying ? (
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              >
                •••
              </motion.span>
            ) : (
              <>
                <Zap size={11} />
                Buy
              </>
            )}
          </motion.button>
        </div>

      </div>
    </motion.div>
  );
}