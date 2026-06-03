import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import SmallProductCard from "./ProductCardSmall"
import { motion } from "framer-motion"

export function CarouselSize({ items }) {
  return (
    <section className="relative">

      {/* Soft rail background */}
      <div className="absolute inset-0 bg-[var(--bg-tertiary)] rounded-xl opacity-60" />

      <div className="relative py-6 md:py-8">
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent className="px-4 md:px-6">

            {items?.map((item, index) => (
              <CarouselItem
                key={index}
                className="basis-[70%] sm:basis-[45%] md:basis-[28%] lg:basis-[22%] px-2"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="
                    h-full
                    rounded-xl
                    border
                    border-[var(--border-light)]
                    bg-[var(--bg-secondary)]
                    shadow-[var(--shadow-soft)]
                    hover:shadow-[var(--shadow-medium)]
                    transition-shadow
                  "
                >
                  <SmallProductCard item={item} />
                </motion.div>
              </CarouselItem>
            ))}

          </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}
