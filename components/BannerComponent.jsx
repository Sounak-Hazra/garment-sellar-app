"use client";
import Image from 'next/image';
import Link from 'next/link';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";

export const BannerComponent = ({ banners, imageClass="object-cover md:object-contain", aspects="aspect-[3/2] sm:aspect-[5/3] lg:aspect-[3/1]" }) => {

    if (!banners || banners.length === 0) return null;
    const activeBanners = banners.filter((banner) => banner.isActive);

    if (activeBanners.length === 0) return null;

    return (
        <div className=" relative w-full ">
            <Carousel
                opts={{
                    align: "center",
                    loop: true,
                }}
                plugins={[
                    Autoplay({
                        delay: 5000,
                    }),
                ]}
                className="w-full overflow-hidden shadow-lg"
            >
                <CarouselContent className="-ml-2 sm:-ml-4 lg:-ml-6">
                    {activeBanners.map((banner) => (
                        <CarouselItem
                            key={banner._id}
                            className="basis-full pl-2 sm:pl-4 lg:pl-6"
                        >
                            <Link
                                href={banner.link}
                                className="group relative overflow-hidden rounded-none  block"
                            >
                                <div
                                    className={`relative w-full ${aspects}`}
                                    style={{
                                        background: `
                                        linear-gradient(
                                        to bottom,
                                        var(--header-colour) 0%,
                                        var(--bg-main) 100%
                                    )
                                    `
                                    }}
                                >

                                    <Image
                                        src={banner.image}
                                        alt={banner.title}
                                        fill
                                        className={`${imageClass} group-hover:scale-105 transition-transform duration-700 ease-in-out`}
                                        priority
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent opacity-90 group-hover:opacity-100 transition-all duration-500">
                                        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8 transform translate-y-0 group-hover:translate-y-[-5px] transition-transform duration-500">
                                            <h3 className="text-white text-base sm:text-xl lg:text-2xl font-semibold tracking-tight drop-shadow-lg max-w-lg">
                                                {banner.title}
                                            </h3>
                                            <div className="h-1 w-16 bg-white/70 mt-3 rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <div className="absolute z-10 bottom-4 left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-1.5">
                    {activeBanners.length > 1 && activeBanners.map((_, index) => (
                        <span
                            key={index}
                            className="w-2 h-2 bg-white/50 rounded-full"
                        />
                    ))}
                </div>

                <CarouselPrevious
                    className="absolute left-3 sm:left-5 lg:left-8 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg hover:bg-white/30 transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 border border-white/40"
                >
                    <svg
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </CarouselPrevious>
                <CarouselNext
                    className="absolute right-3 sm:right-5 lg:right-8 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg hover:bg-white/30 transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 border border-white/40"
                >
                    <svg
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </CarouselNext>
            </Carousel>
        </div>
    );
};

export default BannerComponent;