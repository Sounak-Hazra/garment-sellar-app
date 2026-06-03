"use client"
import Masonry from 'react-masonry-css';
import { Card } from '../ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { useMediaQuery } from 'react-responsive';
import { motion } from 'framer-motion';
import { SAMPLE_PRODUCT } from '@/constant';
import imageLoader from '@/lib/image/imageLoader';
import FavoriteButton from '../addToFavourit/AddToFavourit';
import { memo } from 'react';

const MasonryProductGrid = ({ items }) => {

  const breakpointColumnsObj = {
    default: 4,
    1280: 4,
    1024: 3,
    640: 2,
  };

  return (
    <Masonry
      breakpointCols={breakpointColumnsObj}
      className="flex -ml-4 w-auto"
      columnClassName="pl-4"
    >
      {items.map((item, index) => (

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          viewport={{ once: true, amount: 0.2 }}
          key={`${item._id}-${index}`}
          className="mb-6 relative"
        >

          <Card className="group overflow-hidden bg-[var(--bg-secondary)] border-none rounded-lg hover:shadow-soft transition-all duration-300 py-0">
            <Link href={`/productPage/${item._id}`} className="block relative">
              {/* Image container */}
              <div className="aspect-[3/4] relative overflow-hidden hover:overflow-auto">
                <Image
                  src={item?.images[0] || SAMPLE_PRODUCT}
                  loader={imageLoader}
                  alt={item?.title || "Product Image"}
                  fill
                  priority={index < 4}
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 33vw"
                  quality={60}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.5] hover:z-[10]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Product info */}
              <div className="p-4 bg-[var(--bg-secondary)]">
                <h2 className="text-sm font-medium line-clamp-2 mb-2 text-[var(--text-main)]">
                  {item?.title || "Product title"}
                </h2>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--text-main)]">
                    ₹{item?.price}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] line-through">
                    ₹{item?.mrp}
                  </span>
                  {item?.mrp && item?.price && (
                    <span className="text-xs bg-green-100/30 text-green-600 px-1.5 py-0.5 rounded-sm ml-auto">
                      {Math.round(((item.mrp - item.price) / item.mrp) * 100)}% off
                    </span>
                  )}
                </div>
              </div>
            </Link>

            {/* Favorite button positioned better */}
            <div className="absolute top-2 right-2 z-10">
              <FavoriteButton
                productId={item._id}
                className="bg-[var(--bg-secondary)]/80 backdrop-blur-sm shadow-sm rounded-full p-1.5"
              />
            </div>
          </Card>
        </motion.div>
      ))}
    </Masonry>
  );
};

export default memo(MasonryProductGrid);