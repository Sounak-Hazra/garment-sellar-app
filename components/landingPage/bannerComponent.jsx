"use client";

import Image from "next/image";
import Link from "next/link";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export const BannerComponent = ({ banners }) => {

    if (!banners || banners.length === 0) return null;
    const activeBanners = banners.filter(b => b.isActive);
    if (!activeBanners.length) return null;

    return (
        <div className="max-w-7xl mx-auto px-2 sm:px-5 lg:px-6 py-4 sm:py-6 lg:py-8">

            <Carousel
                opts={{ align: "center", loop: true }}
                plugins={[Autoplay({ delay: 4500 })]}
                className="w-full rounded-xl overflow-hidden shadow-[var(--shadow-medium)]"
            >
                <CarouselContent>

                    {activeBanners.map(banner => (
                        <CarouselItem
                            key={banner._id}
                            className="basis-full"
                        >

                            {/* ================= MOBILE HERO STYLE ================= */}
                            <div className="
                block lg:hidden
                bg-[var(--bg-main)]
                rounded-xl overflow-hidden
                border border-[var(--border-light)]
              ">

                                {/* IMAGE */}
                                <div className="w-full aspect-[4/5] rounded-b-none overflow-hidden">
                                    <Image
                                        src={banner.image}
                                        alt={banner.title}
                                        width={900}
                                        height={1100}
                                        className="
                      w-full h-full object-cover
                      scale-[1.01]
                      transition-transform duration-500
                    "
                                    />
                                </div>

                                {/* TEXT BLOCK */}
                                <div className="px-3 py-3">

                                    {banner.badge && (
                                        <div className="
                      inline-flex items-center gap-2
                      px-3 py-1.5 rounded-full
                      bg-[var(--bg-secondary)]
                      mb-2
                    ">
                                            <span className="text-[var(--brand-gold)] text-sm">✨</span>
                                            <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--text-main)]">
                                                {banner.badge}
                                            </span>
                                        </div>
                                    )}

                                    <h2 className="text-xl font-extrabold tracking-tight text-[var(--text-main)] leading-snug">
                                        {banner.title}
                                    </h2>

                                    {banner.subtitle && (
                                        <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                                            {banner.subtitle}
                                        </p>
                                    )}

                                    <div className="flex gap-2 mt-3">
                                        {banner.ctaText && banner.ctaLink && (
                                            <Link
                                                href={banner.ctaLink}
                                                className="
                          flex-1 inline-flex justify-center items-center
                          px-4 py-2 rounded-md
                          font-semibold text-xs
                          bg-[var(--btn-bg)]
                          text-[var(--btn-text)]
                          hover:bg-[var(--btn-hover-bg)]
                          transition
                        "
                                            >
                                                {banner.ctaText}
                                            </Link>
                                        )}

                                        <Link
                                            href={banner.link || "#"}
                                            className="
                        flex-1 inline-flex justify-center items-center
                        px-4 py-2 rounded-md
                        border border-[var(--border-mid)]
                        bg-[var(--color-white)]
                        text-[var(--text-main)]
                        text-xs font-semibold
                        hover:bg-[var(--bg-secondary)]
                        transition
                      "
                                        >
                                            Learn More
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* ================= DESKTOP IMAGE BANNER ================= */}
                            <Link
                                href={banner.link}
                                className="
                  hidden lg:block relative
                  aspect-[2/1]
                  rounded-xl overflow-hidden
                "
                            >
                                <Image
                                    src={banner.image}
                                    alt={banner.title}
                                    fill
                                    className="object-cover"
                                />

                                <div className="
                  absolute inset-0
                  bg-gradient-to-b
                  from-transparent via-transparent to-black/60
                " />

                                <div className="absolute bottom-6 left-6">
                                    <h3 className="text-white text-2xl font-semibold">
                                        {banner.title}
                                    </h3>
                                </div>
                            </Link>

                        </CarouselItem>
                    ))}

                </CarouselContent>

                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
            </Carousel>
        </div>
    );
};

export default BannerComponent;
