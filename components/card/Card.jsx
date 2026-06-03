"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { addToCart } from "@/hooks/useUpdateCart";
import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio"
import imageLoader from "@/lib/image/imageLoader";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import InformationButton from "./InformationButton";
import { useCart } from "@/app/context/CartContext";
import { flushSync } from "react-dom";
import FavoriteButton from "../addToFavourit/AddToFavourit";

export default function ProductCard({ item, showFavourit = true, }) {
  console.log("Rendering ProductCard for item:", item);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedImage, setSelectedImage] = useState(item?.images[0]);

  const { cart, setCart, setLoading, totalPrice } = useCart();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentRoute = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;

  const changeSelectedColor = (color) => {
    if (item?.images?.length > 0) {
      item.images.forEach(e => {

        e.split("-")[1]?.replace("_", "#") === color ? setSelectedImage(e) : null
      })
      setSelectedColor(color);
    }
  }

  const callAddToCart = () => {
    let color = selectedColor;
    let size = selectedSize;

    if (item?.colors?.length === 1) {
      color = item.colors[0];
      setSelectedColor(item.colors[0]);
    }
    if (item?.sizes?.length === 1) {
      size = item.sizes[0];
      setSelectedSize(item.sizes[0]);
    }
    if (item.isSizeRequired && !size) {
      toast.error("Please select a size");
      return;
    }
    if (item.isColorRequired && !color) {
      toast.error("Please select a color");
      return;
    }

    const updatedCart = addToCart(cart, item, setCart, selectedSize, selectedColor);
    setCart(updatedCart);
    toast.success("Added to cart");
  };

  const directBuy = async () => {
    let color = selectedColor;
    let size = selectedSize;

    if (item?.colors?.length === 1) {
      color = item.colors[0];
      setSelectedColor(item.colors[0]);
    }
    if (item?.sizes?.length === 1) {
      size = item.sizes[0];
      setSelectedSize(item.sizes[0]);
    }
    if (item.isSizeRequired && !size) {
      toast.error("Please select a size");
      return;
    }
    if (item.isColorRequired && !color) {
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
        router.push(`/login?redirect=${encodeURIComponent(currentRoute)}`);
        return;
      }

      const updatedCart = addToCart(cart, item, setCart, selectedSize, selectedColor);
      const orderData = {
        products: updatedCart,
        userId: userData.user.id,
        phone: userData.user.number,
        totalAmount: item.price,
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

  return (
    item?.images?.length > 0 && (
  <Card
    className="
      group relative w-full
      rounded-none sm:rounded-sm
      h-full
      pt-0
      pb-1 sm:pb-2  
      border-none
      bg-[var(--bg-secondary)]
      transition-all duration-300
      hover:shadow-medium
      sm:hover:-translate-y-[3px]
    "
  >
    {showFavourit && <FavoriteButton productId={item._id} />}

    <Link href={`/productPage/${item._id}`} className="relative block h-full">

      {/* IMAGE */}
      <AspectRatio
        ratio={4 / 5}
        className="relative w-full bg-[var(--bg-tertiary)]"
      >
        <Image
          loader={imageLoader}
          src={selectedImage || item?.images[0]}
          alt={item?.title}
          fill
          sizes="(max-width: 768px) 95vw, 33vw"
          quality={50}
          className="
            object-cover
            transition-transform duration-500
            group-hover:scale-[1.03]
            sm:group-hover:scale-[1.05]
          "
        />

        {/* TITLE OVERLAY */}
        <div
          className="
            absolute inset-x-0 bottom-0
            block sm:hidden
            w-full
            bg-gradient-to-t
            from-[var(--overlay-dark)]
            via-[var(--overlay-dark)]/25
            to-transparent
          "
        >
          <div
            className="
              bg-[var(--color-white)]/30
              backdrop-blur-[2px]
              h-10 sm:h-12
              w-full
              px-2 sm:px-3
              py-1.5 sm:py-2
              shadow-[var(--shadow-soft)]
            "
          >
            <p
              className="
                text-[11px] sm:text-[13px] lg:text-sm
                font-semibold leading-tight
                text-[var(--text-main)]
                line-clamp-2
              "
            >
              {item?.title}
            </p>
          </div>
        </div>
      </AspectRatio>


      {/* CONTENT */}
      <CardContent
        className="
          px-2 sm:px-3 lg:px-4 sm:py-2
          space-y-1 sm:space-y-1.5
        "
          >
            
            <div
            className=" sm:h-12
              w-full
              hidden sm:block
            "
          >
            <p
              className="
                text-[11px] sm:text-[13px] lg:text-sm
                font-semibold leading-tight
                text-[var(--text-main)]
                line-clamp-2
              "
            >
              {item?.title}
            </p>
          </div>

        {/* PRICE ROW */}
        <div className="flex flex-col gap-0.5 mt-2 sm:mt-1.5">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">

            <span className="text-[10px] sm:text-xs font-medium text-[var(--text-muted)] line-through">
              ₹{item?.mrp}
            </span>

            <span className="text-[10px] sm:text-xs text-[var(--success)] bg-[var(--bg-overlay)] px-1.5 py-0.5 rounded-full">
              {item?.off}% OFF
            </span>

            <span className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
              ₹{item?.price}
            </span>

          </div>
        </div>


        {/* COLORS + SIZES (ROW) */}
        <div className="flex items-start justify-between gap-2 mt-2 sm:mt-1.5">

          {/* COLORS */}
          <div className="flex flex-wrap gap-1.5">
            {item?.colors?.map((color, i) => {
              const swatch = color.startsWith("#")
                ? color
                : color.replace("-", "#");

              return (
                <button
                  key={i}
                  onClick={(e) => {
                    e.preventDefault();
                    changeSelectedColor(color);
                  }}
                  className={`
                    h-4.5 w-4.5 sm:h-5 sm:w-5
                    rounded-full border
                    transition
                    ${
                      selectedColor === color
                        ? "border-[var(--brand-gold)] ring-1 ring-[var(--brand-gold-soft)]"
                        : "border-[var(--border-mid)] hover:border-[var(--border-heavy)]"
                    }
                  `}
                  style={{ backgroundColor: swatch }}
                />
              );
            })}
          </div>


          {/* SIZES */}
          <div className="flex flex-wrap gap-1.5 justify-end">
            {item?.sizes?.map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedSize(size);
                }}
                className={`
                  px-1.5 py-0.5 sm:px-2 sm:py-0.5
                  rounded
                  text-[10px] sm:text-[11px]
                  font-semibold transition
                  ${
                    selectedSize === size
                      ? "bg-[var(--brand-gold)] text-[var(--color-white)]"
                      : "bg-[var(--bg-tertiary)] text-[var(--text-muted)] hover:bg-[var(--brand-gold-soft)]"
                  }
                `}
              >
                {size}
              </button>
            ))}
          </div>

        </div>


        {/* ACTION BUTTONS */}
        <div className="flex items-center my-2 sm:mt-2">

          {/* ADD */}
          <button
            onClick={(e) => {
              e.preventDefault();
              callAddToCart();
            }}
            className="
              flex-1
              border border-[var(--border-mid)]
              bg-[var(--bg-tertiary)]
              text-[11px] sm:text-[12px]
              font-semibold
              py-1 sm:py-1.5
              transition
              hover:bg-[var(--brand-gold-soft)]
              hover:border-[var(--brand-gold)]
              active:scale-[0.99] sm:active:scale-[0.985]
            "
          >
            Add
          </button>

          {/* BUY */}
          <button
            onClick={(e) => {
              e.preventDefault();
              directBuy();
            }}
            className="
              flex-1
              bg-[var(--brand-gold)]
              text-[var(--color-white)]
              text-[11px] sm:text-[12px]
              font-semibold
              py-1 sm:py-1.5
              transition
              hover:bg-[var(--brand-gold-dark)]
              shadow-sm
              active:scale-[0.99] sm:active:scale-[0.985]
            "
          >
            Buy
          </button>

        </div>

      </CardContent>
    </Link>
  </Card>
)
  );
}
