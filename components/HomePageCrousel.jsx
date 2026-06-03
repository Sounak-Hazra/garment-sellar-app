"use client"

import React, { useEffect, useRef } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function HomePageCarousel() {
  const carouselRef = useRef(null)

  // Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        // Check if the carouselRef has the scrollToNext function or equivalent method
        const nextButton = carouselRef.current.querySelector('[data-carousel-next]')
        if (nextButton) {
          nextButton.click()
        }
      }
    }, 2000) // Every 4 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <Carousel className="w-full relative overflow-hidden rounded-md shadow-md">
      <CarouselContent className="max-h-[400px]">
        {Array.from({ length: 3 }).map((_, index) => (
          <CarouselItem key={index}>
            <div className="relative w-full h-[300px] aspect-auto">
              <img
                className="object-cover w-full h-full rounded-md"
                src={`./banners/Banner-${index + 1}.webp`}
                alt={`Banner ${index + 1}`}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Optional Manual Navigation */}
      <CarouselPrevious className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-500 p-2 rounded-full text-white" data-carousel-prev />
      <CarouselNext className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-gray-500 p-2 rounded-full text-white" data-carousel-next />
    </Carousel>
  )
}
