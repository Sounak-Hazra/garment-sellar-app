import React from 'react';
import Link from 'next/link';
import BannerComponent from '../BannerComponent';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const redirectLinks = {
  latestCollection: '/buy',
  weddingWear: '/buy/wedding',
};

/* ── stagger helpers ── */
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show:  { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const Hero = ({ banners }) => {
  return (
    <section className="relative bg-[var(--bg-main)] overflow-hidden pb-2 md:py-6 lg:py-10">

      {/* ── Subtle background texture / glow ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 w-[420px] h-[420px]
                   rounded-full bg-[var(--brand-gold)] opacity-[0.06] blur-[80px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 w-[300px] h-[300px]
                   rounded-full bg-[var(--brand-gold)] opacity-[0.05] blur-[60px]"
      />

      <div className="relative w-full sm:max-w-7xl mx-auto sm:px-5 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">

          {/* ════════════════════════════════
              LEFT — copy
          ════════════════════════════════ */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1 px-4 sm:px-2 lg:px-0"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                               bg-[var(--bg-secondary)] border border-[var(--border-light)]
                               mb-4">
                <span className="text-[var(--brand-gold)] text-xs">✨</span>
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-[var(--text-main)]">
                  New Collections Launched
                </span>
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight
                         text-[var(--text-main)] mb-4"
            >
              <span className="block">Where Heritage</span>
              <span className="block">Meets</span>
              <span className="relative inline-block text-[var(--brand-gold)]">
                Modern Elegance
                {/* decorative underline squiggle */}
                <svg
                  aria-hidden
                  viewBox="0 0 260 10"
                  className="absolute -bottom-2 left-0 w-full h-2.5 opacity-50"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 8 Q30 2 60 8 Q90 14 120 8 Q150 2 180 8 Q210 14 240 8 Q252 5 260 8"
                    fill="none"
                    stroke="var(--brand-gold)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Body copy */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base leading-relaxed max-w-md text-[var(--text-secondary)] mb-6"
            >
              Handcrafted ethnic wear celebrating Indian craftsmanship — premium sarees,
              kurtis and wedding collections for the modern woman who values tradition.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3 mb-5"
            >
              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href={redirectLinks.latestCollection}
                  className="inline-flex items-center justify-center gap-2
                             px-6 py-3 rounded-xl font-bold text-sm tracking-wide
                             bg-[var(--btn-bg)] text-[var(--btn-text)]
                             hover:bg-[var(--btn-hover-bg)]
                             shadow-sm transition-colors duration-200"
                >
                  Explore Collection
                  <ArrowRight size={15} />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href={redirectLinks.weddingWear}
                  className="inline-flex items-center justify-center
                             px-6 py-3 rounded-xl font-semibold text-sm tracking-wide
                             border border-[var(--border-mid)]
                             bg-transparent text-[var(--text-main)]
                             hover:bg-[var(--bg-secondary)]
                             transition-colors duration-200"
                >
                  Wedding Wear
                </Link>
              </motion.div>
            </motion.div>

            {/* Social proof strip */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 pt-3 border-t border-[var(--border-light)]"
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={11} className="fill-[var(--brand-gold)] text-[var(--brand-gold)]" />
                ))}
                <span className="ml-1.5 text-[11px] font-semibold text-[var(--text-main)]">4.9</span>
              </div>
              <span className="w-px h-4 bg-[var(--border-light)]" />
              <span className="text-[11px] text-[var(--text-secondary)]">
                2,400+ happy customers
              </span>
              <span className="w-px h-4 bg-[var(--border-light)]" />
              <span className="text-[11px] text-[var(--text-secondary)]">
                Free ship above ₹999
              </span>
            </motion.div>
          </motion.div>

          {/* ════════════════════════════════
              RIGHT — banner
          ════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="order-1 lg:order-2 relative"
          >
            {/* Outer glow ring */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-2xl bg-[var(--brand-gold)] opacity-10 blur-xl scale-105"
            />

            {/* Banner wrapper */}
            <div className="relative w-full overflow-hidden rounded-2xl
                            shadow-[0_8px_40px_rgba(0,0,0,0.12)]
                            border border-[var(--border-light)]">
              <BannerComponent
                banners={banners}
                imageClass="object-cover"
                aspects="aspect-[3/2] sm:aspect-[5/3] lg:aspect-[4/3]"
              />
            </div>

            {/* Floating badge — bottom right */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="absolute bottom-3 right-3 md:bottom-5 md:right-5
                         px-3.5 py-2.5 rounded-xl
                         bg-[var(--color-white)]/90 backdrop-blur-sm
                         border border-[var(--border-light)]
                         shadow-md max-w-[190px]"
            >
              <p className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <span className="text-[var(--brand-gold)]">✦</span>
                Premium Craftsmanship
              </p>
              <p className="text-[10px] mt-0.5 leading-snug text-[var(--text-secondary)]">
                Handpicked fabrics · Fine embroidery
              </p>
            </motion.div>

            {/* Floating badge — top left */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="absolute top-3 left-3 md:top-5 md:left-5
                         px-3 py-1.5 rounded-full
                         bg-[var(--brand-gold)] shadow-sm"
            >
              <p className="text-[10px] font-bold tracking-widest uppercase text-white">
                New Season
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;