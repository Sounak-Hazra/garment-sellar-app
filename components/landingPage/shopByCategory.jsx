import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show:  { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const ShopByCategory = ({ categories }) => {
  if (!categories || !Array.isArray(categories) || categories.length === 0) return null;

  return (
    <section id="categories" className="bg-[var(--bg-main)] py-8 md:py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 md:mb-10 gap-2"
        >
          <div>
            {/* eyebrow */}
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--brand-gold)] mb-1.5">
              Collections
            </p>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
              Shop by Category
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-sm leading-relaxed">
              From daily elegance to grand celebrations
            </p>
          </div>

          {/* View all — desktop */}
          <Link
            href="/buy"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold
                       text-[var(--text-secondary)] hover:text-[var(--text-main)]
                       transition-colors group"
          >
            View all
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </motion.div>

        {/* ════════════════════════════════
            DESKTOP GRID
        ════════════════════════════════ */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/buy/${category?.category}/${category?.alias}?skip=0&limit=10`}
              className="block"
            >
              <motion.div
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl
                           border border-[var(--border-light)]
                           shadow-sm hover:shadow-lg cursor-pointer
                           transition-shadow duration-300 bg-[var(--bg-secondary)]"
              >
                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden">
                  <Image
                    src={category.image || '/placeholder-category.png'}
                    alt={category.name}
                    width={600}
                    height={800}
                    className="w-full h-full object-cover
                               scale-[1.02] group-hover:scale-[1.07]
                               transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t
                                from-black/70 via-black/20 to-transparent
                                opacity-80 group-hover:opacity-90
                                transition-opacity duration-300" />

                {/* Text panel */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  {/* Category pill */}
                  <span className="inline-block mb-2 px-2 py-0.5 rounded-full
                                   bg-[var(--brand-gold)]/90 backdrop-blur-sm
                                   text-[9px] font-bold tracking-[0.15em] uppercase text-white">
                    {category.category}
                  </span>

                  <h3 className="text-base md:text-lg font-extrabold text-white leading-tight mb-1">
                    {category?.name?.toUpperCase()}
                  </h3>

                  <p className="text-[11px] text-white/75 leading-snug mb-3 line-clamp-2">
                    {category.description}
                  </p>

                  <span
                    className="inline-flex items-center gap-1.5
                               px-3.5 py-1.5 rounded-full
                               bg-white text-[var(--text-main)]
                               text-xs font-bold tracking-wide
                               group-hover:bg-[var(--brand-gold)] group-hover:text-white
                               transition-colors duration-200 shadow-sm"
                  >
                    Explore
                    <ArrowRight size={11} />
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* ════════════════════════════════
            MOBILE GRID  (2-col, tighter)
        ════════════════════════════════ */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-2.5 sm:hidden"
        >
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/buy/${category?.category}/${category?.alias}?skip=0&limit=10`}
              className="block"
            >
              <motion.div
                variants={cardVariants}
                className="group relative overflow-hidden rounded-xl
                           border border-[var(--border-light)] shadow-sm"
              >
                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={600}
                    height={800}
                    className="w-full h-full object-cover
                               group-active:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t
                                from-black/65 via-black/10 to-transparent" />

                {/* Text panel */}
                <div className="absolute bottom-0 left-0 right-0 px-2.5 py-2.5">
                  <h3 className="text-[12px] font-extrabold text-white leading-tight tracking-wide">
                    {category.name}
                  </h3>

                  <p className="text-[10px] text-white/65 truncate mt-0.5 mb-2">
                    {category.description}
                  </p>

                  <span
                    className="inline-flex items-center gap-1
                               px-2.5 py-1 rounded-full
                               bg-white/90 backdrop-blur-sm
                               text-[10px] font-bold text-[var(--text-main)]"
                  >
                    Explore
                    <ArrowRight size={9} />
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* View all — mobile */}
        <div className="mt-5 flex justify-center sm:hidden">
          <Link
            href="/buy"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                       border border-[var(--border-mid)]
                       text-sm font-semibold text-[var(--text-main)]
                       hover:bg-[var(--bg-secondary)] transition-colors"
          >
            View all categories
            <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ShopByCategory;