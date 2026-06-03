"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SmallProductCard from "./ProductCardSmall";
import { motion } from "framer-motion";

export function CarouselSize({ items }) {
  return (
    <div className="relative">
      <Carousel
        opts={{ align: "start", dragFree: true }}
        className="w-full"
      >
        <CarouselContent className="-ml-3">
          {items?.map((item, index) => (
            <CarouselItem
              key={index}
              className="pl-3 basis-[72%] sm:basis-[44%] md:basis-[30%] lg:basis-[23%]"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.04 }}
                className="h-full rounded-2xl border border-[var(--border-light)] bg-[var(--bg-secondary)] overflow-hidden hover:border-[var(--border-mid)] hover:shadow-lg transition-all duration-200"
              >
                <SmallProductCard item={item} />
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation arrows — positioned outside the overflow */}
        <CarouselPrevious className="
          -left-4 top-1/2 -translate-y-1/2
          w-9 h-9 rounded-full
          bg-[var(--bg-main)] border-2 border-[var(--border-mid)]
          text-[var(--text-main)] shadow-md
          hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] hover:border-[var(--text-main)]
          transition-all duration-200
          disabled:opacity-30
        " />
        <CarouselNext className="
          -right-4 top-1/2 -translate-y-1/2
          w-9 h-9 rounded-full
          bg-[var(--bg-main)] border-2 border-[var(--border-mid)]
          text-[var(--text-main)] shadow-md
          hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] hover:border-[var(--text-main)]
          transition-all duration-200
          disabled:opacity-30
        " />
      </Carousel>
    </div>
  );
}