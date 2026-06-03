import React from 'react';
import Link from 'next/link';

const shopLinks = [
  { label: 'New In', href: '#new-in' },
  { label: 'Sarees', href: '#sarees' },
  { label: 'Kurtis', href: '#kurtis' },
  { label: 'Suit Sets', href: '#suit-sets' },
  { label: 'Wedding Wear', href: '#wedding' },
  { label: 'Jewellery & Accessories', href: '#jewellery' },
];

const customerLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Shipping & Returns', href: '#shipping' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'My Account', href: '#account' },
  { label: 'Shopping Cart', href: '#cart' },
];

const socialLinks = [
  { icon: 'facebook', href: '#', label: 'Facebook' },
  { icon: 'instagram', href: '#', label: 'Instagram' },
  { icon: 'pinterest', href: '#', label: 'Pinterest' },
  { icon: 'whatsapp', href: '#', label: 'WhatsApp' },
];

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-inverse)] text-[var(--color-white)]">

      {/* Main */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-full bg-[var(--brand-gold)] flex items-center justify-center">
                <svg className="w-5 h-5 text-[var(--color-white)]" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M12 14c-6 0-8 3-8 5v2h16v-2c0-2-2-5-8-5z" />
                </svg>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em]">
                  Soul Stich
                </p>
                <p className="text-[10px] text-[var(--brand-gold)] uppercase tracking-[0.25em]">
                  Ethnic
                </p>
              </div>
            </div>

            <p className="text-xs md:text-sm text-[var(--color-white)]/70 leading-relaxed max-w-xs mb-4">
              Where heritage meets modern elegance — crafting premium ethnic wear with love and tradition.
            </p>

            <div className="flex gap-2.5">
              {socialLinks.map((s) => (
                <Link
                  key={s.icon}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-[var(--brand-gold)] flex items-center justify-center hover:bg-[var(--brand-gold-dark)] transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    {/* same svg icons as your version */}
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[var(--brand-gold)] font-bold text-sm uppercase tracking-wide mb-3">
              Shop
            </h3>

            <ul className="space-y-2">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-xs md:text-sm text-[var(--color-white)]/70 hover:text-[var(--color-white)] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer */}
          <div>
            <h3 className="text-[var(--brand-gold)] font-bold text-sm uppercase tracking-wide mb-3">
              Customer Service
            </h3>

            <ul className="space-y-2">
              {customerLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-xs md:text-sm text-[var(--color-white)]/70 hover:text-[var(--color-white)] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[var(--brand-gold)] font-bold text-sm uppercase tracking-wide mb-3">
              Contact
            </h3>

            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[var(--brand-gold)] mt-[2px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 6c0-1.1-.9-2-2-2H6a2 2 0 00-2 2v1l8 5 8-5V6z" />
                </svg>
                <div>
                  <p className="text-xs font-medium">Email</p>
                  <p className="text-xs text-[var(--color-white)]/70">
                    hello@soulstichethnic.com
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[var(--brand-gold)] mt-[2px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.6 5 6.5 6.5l2.1-2.1c.3-.3.7-.4 1-.3 1.1.4 2.3.6 3.5.6.5 0 1 .4 1 1V20c0 .5-.5 1-1 1-9.3 0-17-7.7-17-17 0-.5.5-1 1-1H6c.5 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.3 1l-2.1 2.1z" />
                </svg>
                <div>
                  <p className="text-xs font-medium">Phone</p>
                  <p className="text-xs text-[var(--color-white)]/70">
                    +91 123 456 7890
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[var(--brand-gold)] mt-[2px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 1022 12 10 10 0 0012 2zm1 15h-2v-5h2zm0-7h-2V8h2z" />
                </svg>
                <div>
                  <p className="text-xs font-medium">Hours</p>
                  <p className="text-xs text-[var(--color-white)]/70">
                    Mon – Sat • 10 AM – 7 PM
                  </p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Payments */}
        <div className="mt-8 pt-6 border-t border-[var(--color-white)]/10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3">
            <span className="text-xs text-[var(--color-white)]/70">
              We Accept:
            </span>

            <div className="flex gap-2.5">
              {['VISA','MC','AMEX','PayPal'].map(m => (
                <div
                  key={m}
                  className="w-10 h-7 rounded bg-[var(--color-white)]/10 flex items-center justify-center"
                >
                  <span className="text-[10px] font-medium">{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[var(--color-white)]/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">

            <p className="text-xs text-[var(--color-white)]/60">
              © 2026 Soul Stich Ethnic — All rights reserved
            </p>

            <div className="flex gap-4">
              <Link href="#privacy" className="text-xs text-[var(--color-white)]/60 hover:text-[var(--color-white)]">
                Privacy Policy
              </Link>
              <Link href="#terms" className="text-xs text-[var(--color-white)]/60 hover:text-[var(--color-white)]">
                Terms of Service
              </Link>
            </div>

          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
