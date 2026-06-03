"use client";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import imageLoader from "@/lib/image/imageLoader";
import { SAMPLE_PRODUCT } from "@/constant";

export default function SmallProductCard({ item }) {
  return (
    <Card
      className="
        group
        h-full
        overflow-hidden
        rounded-xl
        border
        border-[var(--border-light)]
        bg-[var(--bg-secondary)]
        shadow-[var(--shadow-soft)]
        hover:shadow-[var(--shadow-medium)]
        transition-shadow duration-300
        py-0
      "
    >
      <Link
        href={`/productPage/${item._id}`}
        className="flex h-full flex-col"
      >
        {/* Image */}
        <AspectRatio ratio={4 / 5} className="bg-[var(--bg-tertiary)]">
          {item.images?.[0] && (
            <Image
              loader={imageLoader}
              src={item.images?.[0] || SAMPLE_PRODUCT}
              alt={item?.title || "Product Image"}
              fill
              sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 25vw"
              quality={50}
              className="
                object-cover
                transition-all duration-500
                group-hover:scale-105
                group-hover:opacity-95
              "
            />
          )}
        </AspectRatio>

        {/* Content */}
        <CardContent className="flex flex-col gap-2 p-4">
          <h2 className="text-sm font-medium text-[var(--text-main)] line-clamp-1">
            {item?.title}
          </h2>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--text-muted)] line-through">
              ₹{item?.mrp}
            </span>
            <span className="text-sm font-semibold text-[var(--text-main)]">
              ₹{item?.price}
            </span>
          </div>

          {/* subtle accent */}
          <div className="mt-auto h-[1px] w-8 bg-[var(--brand-gold-soft)] opacity-70" />
        </CardContent>
      </Link>
    </Card>
  );
}
