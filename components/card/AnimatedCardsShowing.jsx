// components/CreativeProductSlider.jsx
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import SmallProductCard from './ProductCardSmall'


export default function CreativeProductSlider({ items }) {
    return (
        <div className="pb-2 px-4">
            <Swiper
                effect="coverflow"
                grabCursor
                centeredSlides
                loop
                slidesPerView="auto"
                spaceBetween={28}
                autoplay={{ delay: 3000 }}
                modules={[EffectCoverflow, Autoplay]}
                coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 180,
                    modifier: 2.5,
                    slideShadows: true,
                }}
                className="w-full max-w-7xl mx-auto"
            >
                {items.map((product, i) => (
                    <SwiperSlide key={i} className="!w-[230px] sm:!w-[260px] md:!w-[280px] lg:!w-[300px]">
                        <div className="relative group h-full overflow-hidden rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.03]">
                            {/* Glow Ring */}
                            <div className="absolute inset-0 rounded-2xl z-0 border-[1.5px] border-transparent group-hover:border-purple-500 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-500 pointer-events-none"></div>

                            {/* Product Content */}
                            <div className="relative z-10">
                                <SmallProductCard item={product} />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>

    )
}
