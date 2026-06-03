import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const NAV_LINKS = {
  allArrivals: '/buy?skip=0&limit=10',
};

/* ── Infinite marquee tags ── */
const TAGS = [
  'Sarees', 'Kurtis', 'Lehengas', 'Anarkalis', 'Co-ords',
  'Dupattas', 'Sharara Sets', 'Palazzo Sets', 'Festive Wear', 'Wedding Edit',
];

const MarqueeTrack = ({ reverse = false }) => (
  <div className="overflow-hidden w-full">
    <motion.div
      animate={{ x: reverse ? ['0%', '50%'] : ['0%', '-50%'] }}
      transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      className="flex gap-3 w-max"
    >
      {/* Duplicate for seamless loop */}
      {[...TAGS, ...TAGS, ...TAGS, ...TAGS].map((tag, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-1.5 whitespace-nowrap
                     px-4 py-1.5 rounded-full border border-[var(--border-mid)]
                     bg-[var(--bg-secondary)] text-[var(--text-secondary)]
                     text-xs font-semibold tracking-wide
                     hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)]
                     transition-colors duration-200 cursor-default"
        >
          <span className="text-[var(--brand-gold)] text-[10px]">✦</span>
          {tag}
        </span>
      ))}
    </motion.div>
  </div>
);

const NewInSeason = () => {
  return (
    <section id="new-in" className="bg-[var(--bg-main)] py-10 md:py-12 lg:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 md:mb-10 gap-2"
        >
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--brand-gold)] mb-1.5">
              Just Arrived
            </p>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
              New In This Season
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-sm leading-relaxed">
              Fresh designs curated for your wardrobe — contemporary &amp; traditional styles
            </p>
          </div>

          <Link
            href={NAV_LINKS.allArrivals}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold
                       text-[var(--text-secondary)] hover:text-[var(--text-main)]
                       transition-colors group"
          >
            View all arrivals
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </Link>
        </motion.div>

        {/* ── Hero banner card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl mb-8
                     bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-tertiary)]
                     border border-[var(--border-light)] shadow-sm"
        >
          {/* Decorative gold orbs */}
          <div aria-hidden className="absolute -top-16 -right-16 w-56 h-56 rounded-full
                                      bg-[var(--brand-gold)] opacity-[0.08] blur-3xl" />
          <div aria-hidden className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full
                                      bg-[var(--brand-gold)] opacity-[0.06] blur-2xl" />

          <div className="relative px-6 py-10 md:px-12 md:py-14 flex flex-col md:flex-row
                          items-start md:items-center justify-between gap-6">
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-1.5 mb-3 px-3 py-1 rounded-full
                               bg-[var(--brand-gold)]/10 border border-[var(--brand-gold)]/20">
                <Sparkles size={11} className="text-[var(--brand-gold)]" />
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-[var(--brand-gold)]">
                  New Season Drop
                </span>
              </span>

              <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-main)] leading-tight mb-2">
                The Festive Edit is Here
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
                Handpicked pieces celebrating Indian craftsmanship — from everyday kurtis
                to show-stopping lehengas. New styles added every Friday.
              </p>
            </div>

            {/* Stats row */}
            <div className="flex gap-6 md:gap-8 shrink-0">
              {[
                { value: '200+', label: 'New Styles' },
                { value: 'Weekly', label: 'Fresh Drops' },
                { value: '₹249', label: 'Starting From' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-xl md:text-2xl font-extrabold text-[var(--brand-gold)]">
                    {value}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5 tracking-wide">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Marquee strip 1 ── */}
        <div className="mb-3">
          <MarqueeTrack />
        </div>

        {/* ── Marquee strip 2 (reverse) ── */}
        <div className="mb-10">
          <MarqueeTrack reverse />
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
            <Link
              href={NAV_LINKS.allArrivals}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl
                         font-bold text-sm tracking-widest uppercase
                         bg-[var(--btn-bg)] text-[var(--btn-text)]
                         hover:bg-[var(--btn-hover-bg)]
                         shadow-sm transition-colors duration-200"
            >
              Shop New Arrivals
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          <span className="text-xs text-[var(--text-muted)] hidden sm:block">
            Free shipping on orders above ₹999
          </span>
        </motion.div>

      </div>
    </section>
  );
};

export default NewInSeason;