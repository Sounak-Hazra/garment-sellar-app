'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ProductCategoriesMenu from './categorysHoverCard';
import { useSidebar } from '../ui/sidebar';
import { RiMenuUnfoldLine } from 'react-icons/ri';
import { ShoppingCart, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'New In', href: '/buy' },
  { label: 'Men', href: '/buy/men?skip=0&limit=10' },
  { label: 'Women', href: '/buy/women?skip=0&limit=10' },
];

const Header = ({ categorysData, setOpen }) => {
  const { toggleSidebar } = useSidebar();
  const [scrolled, setScrolled] = useState(false);

  /* Shrink header slightly on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 bg-[var(--header-colour)] backdrop-blur-md
                  border-b border-[var(--border-light)]
                  transition-shadow duration-300
                  ${scrolled ? 'shadow-md' : 'shadow-none'}`}
    >
      {/* ── Slim announcement bar ── */}
      <div className="hidden sm:flex items-center justify-center gap-2 bg-[var(--brand-gold)] py-1.5 px-4">
        <Sparkles size={11} className="text-white opacity-80" />
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white">
          Free shipping on orders above ₹999 &nbsp;·&nbsp; New arrivals every Friday
        </p>
        <Sparkles size={11} className="text-white opacity-80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300
                      ${scrolled ? 'h-14' : 'h-16 md:h-20'}`}
        >

          {/* ── Left: hamburger (mobile) + logo ── */}
          <div className="flex items-center gap-3">
            {/* Mobile sidebar toggle */}
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={toggleSidebar}
              aria-label="Toggle Sidebar"
              className="sm:hidden p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors"
            >
              <RiMenuUnfoldLine className="w-5 h-5 text-[var(--text-main)]" />
            </motion.button>

            {/* Logo */}
            <Link href="/" className="shrink-0">
              <Image
                src="/logos/soulstichLogo.webp"
                alt="Soul Stich"
                width={110}
                height={80}
                quality={100}
                priority
                unoptimized
                className="object-contain"
              />
            </Link>
          </div>

          {/* ── Centre: nav links (desktop) ── */}
          <nav className="hidden lg:flex items-center gap-8">
            <ProductCategoriesMenu groups={categorysData} />

            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative text-sm font-semibold tracking-wide text-[var(--text-secondary)]
                           hover:text-[var(--text-main)] transition-colors duration-200 group"
              >
                {link.label}
                {/* animated underline */}
                <span
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-[var(--brand-gold)]
                             group-hover:w-full transition-all duration-300 rounded-full"
                />
              </Link>
            ))}
          </nav>

          {/* ── Right: CTA + cart ── */}
          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} className="hidden md:block">
              <Link
                href="/buy"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                           font-semibold text-xs tracking-widest uppercase
                           bg-[var(--btn-bg)] text-[var(--btn-text)]
                           hover:bg-[var(--btn-hover-bg)]
                           border border-[var(--border-light)]
                           transition-colors duration-200 shadow-sm"
              >
                Shop Now
              </Link>
            </motion.div>

            {/* Cart button — mobile */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Open cart"
              className="relative flex md:hidden items-center justify-center
                         w-9 h-9 rounded-xl
                         bg-[var(--bg-main)] border border-[var(--border-light)]
                         shadow-sm active:scale-95 transition"
            >
              <ShoppingCart size={17} className="text-[var(--text-secondary)]" />
            </motion.button>
          </div>

        </div>
      </div>

      {/* ── Bottom accent line ── */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--brand-gold)] to-transparent opacity-30" />
    </header>
  );
};

export default Header;