"use client";
import React from "react";
import Link from "next/link";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const FOOTER_LINKS = {
  shop: {
    newArrivals: "/buy?skip=0&limit=10",
    collections: "/buy?skip=0&limit=10",
    sale: "/buy?skip=0&limit=10",
  },
  company: {
    about: "/about",
    returns: "/refundpolicis",
    refund: "/refundpolicis",
  },
  social: {
    instagram: "https://www.instagram.com/soul_stich_ethnic?igsh=a24wczZvbnloemcy",
    facebook: "#",
    twitter: "#",
  },
};

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-inverse)] text-[var(--border-inverse)]">
      <div className="max-w-7xl mx-auto px-5 py-6 md:py-16">

        {/* Top */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">

          {/* Brand */}
          <div className="space-y-3 sm:col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-xl md:text-2xl font-semibold tracking-wide text-[var(--header-colour)]"
            >
              Soul Stich
            </Link>
            <p className="text-xs md:text-sm text-[var(--text-soft)] leading-relaxed">
              Thoughtfully crafted apparel rooted in tradition and soul.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-2 text-xs uppercase tracking-wider text-[var(--brand-gold-soft)]">
              Shop
            </h4>
            <ul className="space-y-2 text-xs md:text-sm text-[var(--text-soft)]">
              <li>
                <Link href={FOOTER_LINKS.shop.newArrivals} className="hover:text-[var(--brand-gold)]">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href={FOOTER_LINKS.shop.collections} className="hover:text-[var(--brand-gold)]">
                  Collections
                </Link>
              </li>
              <li>
                <Link href={FOOTER_LINKS.shop.sale} className="hover:text-[var(--brand-gold)]">
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-2 text-xs uppercase tracking-wider text-[var(--brand-gold-soft)]">
              Company
            </h4>
            <ul className="space-y-2 text-xs md:text-sm text-[var(--text-soft)]">
              <li>
                <Link href={FOOTER_LINKS.company.about} className="hover:text-[var(--brand-gold)]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={FOOTER_LINKS.company.returns} className="hover:text-[var(--brand-gold)]">
                  Returns & Exchange
                </Link>
              </li>
              <li>
                <Link href={FOOTER_LINKS.company.refund} className="hover:text-[var(--brand-gold)]">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 md:col-span-1">
            <h4 className="mb-2 text-xs uppercase tracking-wider text-[var(--brand-gold-soft)]">
              Stay Connected
            </h4>
            <p className="text-xs text-[var(--text-soft)] mb-3">
              Early access. No noise.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Email"
                className="w-full px-3 py-2 text-xs bg-[var(--input-bg)] text-[var(--input-text)] border border-[var(--input-border)] rounded-l-md focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium bg-[var(--btn-bg)] text-[var(--btn-text)] rounded-r-md hover:bg-[var(--btn-hover-bg)]"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Divider */}
        <div className="my-8 md:my-10 border-t border-[var(--border-heavy)] opacity-40" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-6 text-[10px] md:text-xs text-[var(--text-muted)]">

          <p>© 2025 Soul Stich. Crafted with care.</p>

          <div className="flex gap-5 text-base">
            <Link
              href={FOOTER_LINKS.social.instagram}
              target="_blank"
              className="hover:text-[var(--brand-gold)]"
            >
              <FaInstagram />
            </Link>
            <Link
              href={FOOTER_LINKS.social.facebook}
              target="_blank"
              className="hover:text-[var(--brand-gold)]"
            >
              <FaFacebookF />
            </Link>
            <Link
              href={FOOTER_LINKS.social.twitter}
              target="_blank"
              className="hover:text-[var(--brand-gold)]"
            >
              <FaTwitter />
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
