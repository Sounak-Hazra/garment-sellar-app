'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ProductCategoriesMenu from './categorysHoverCard';
import { DropdownMenuComponent } from '../navigationDropdown/Dropdown';
import { useSidebar } from '../ui/sidebar';
import { GiHamburgerMenu } from 'react-icons/gi';
import { Heart, Search, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

const navLinks = [
  { label: 'New In', href: '/buy' },
  { label: 'Men', href: '/buy/men?skip=0&limit=10' },
  { label: 'Women', href: '/buy/women?skip=0&limit=10' },
];

const Header = ({ categorysData, setOpen }) => {

  const { toggleSidebar } = useSidebar()


  return (
    <header className="sticky top-0 z-10 bg-[var(--header-colour)] shadow-[var(--shadow-soft)]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full sm:hidden flex items-center justify-center">
              <button onClick={toggleSidebar}>
                <GiHamburgerMenu className="w-6 h-6 text-[var(--text-main)] mr-2" />
              </button>

            </div>

            <div className="hidden sm:block leading-tight">
              {/* <p className="text-base md:text-lg font-extrabold tracking-[0.08em] uppercase text-[var(--text-main)]">
                Soul Stich
              </p>
              <p className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-[var(--text-secondary)]">
                Ethnic Collection
              </p> */}
              <Link href="/" className="">
                <Image
                  src="/logos/soulstichLogo.webp"
                  alt="Soul Stich Logo"
                  width={120}
                  height={90}
                  quality={100}
                  priority={true}
                  unoptimized
                  className="object-contain"
                />
              </Link>

            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            <ProductCategoriesMenu groups={categorysData} />
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[var(--text-secondary)] text-sm font-semibold tracking-wide hover:text-[var(--text-hover)] transition-all duration-200 hover:scale-[1.02]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              href={navLinks[0].href}
              className="inline-flex items-center px-6 py-2.5 rounded-lg font-semibold text-sm tracking-wide bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover-bg)] transition-all duration-200 hover:-translate-y-[1px]"
            >
              Shop the Latest Collection
            </Link>
          </div>

          {/* MOBILE ACTION ICONS */}
          <div className="flex items-center gap-3 md:hidden">

            {/* Wishlist */}
            {/* <Link href="/wishlist"
              className="
      w-9 h-9 rounded-xl
      flex items-center justify-center
      bg-[var(--bg-main)]
      border border-[var(--border-light)]
      shadow-[var(--shadow-soft)]
      active:scale-[0.96]
      transition
    "
            >
              <Heart size={18} className="text-[var(--text-secondary)]" />
            </Link> */}

            {/* Cart */}
            <button
              onClick={() => setOpen((prev) => !prev)}
              className="
      relative
      w-9 h-9 rounded-xl
      flex items-center justify-center
      bg-[var(--bg-main)]
      border border-[var(--border-light)]
      shadow-[var(--shadow-soft)]
      active:scale-[0.96]
      transition
    "
            >
              <ShoppingCart  size={18} className="text-[var(--text-secondary)]" />
            </button>

          </div>


          {/* <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-[var(--text-main)]"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button> */}
        </div>

        {/* {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[var(--border-light)]">
            <nav className="flex flex-col gap-2">
              <ProductCategoriesMenu groups={categorysData} />
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-2 text-sm font-semibold tracking-wide text-[var(--text-secondary)] hover:text-[var(--text-hover)] transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="#shop"
                onClick={() => setIsMenuOpen(false)}
                className="mt-3 inline-flex items-center justify-center px-6 py-2.5 rounded-lg font-semibold text-sm tracking-wide bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover-bg)] transition-all duration-200"
              >
                Shop the Latest Collection
              </Link>
            </nav>
          </div>
        )} */}
      </div>
    </header>
  );
};

export default Header;
