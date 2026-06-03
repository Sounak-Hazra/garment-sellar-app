import React from 'react';
import Link from 'next/link';
import BannerComponent from '../BannerComponent';




const redireCtLinks = {
  letestCollection: '/buy',
  weddingWear: '/buy/wedding',
}

const Hero = ({ banners }) => {


  return (
    <section className="bg-[var(--bg-main)] pb-1.5 md:py-4 lg:py-5">
      <div className="w-full sm:max-w-7xl mx-0 sm:mx-auto sm:px-5 lg:px-6">

        <div className="grid lg:grid-cols-2 gap-5 lg:gap-8 items-center">

          {/* LEFT */}
          <div className="order-2 lg:order-1 px-4 sm:px-2 lg:px-4">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] mb-2.5">
              <span className="text-[var(--brand-gold)] text-sm">✨</span>
              <span className="text-[10px] md:text-xs font-semibold tracking-[0.12em] uppercase text-[var(--text-main)]">
                New Collections Launched
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-snug tracking-tight text-[var(--text-main)] mb-2">
              <span className="block">Where Heritage</span>
              <span className="block">Meets</span>
              <span className="block text-[var(--brand-gold)]">
                Modern Elegance
              </span>
            </h1>

            <p className="text-sm md:text-base leading-relaxed max-w-lg text-[var(--text-secondary)] mb-3.5">
              Handcrafted ethnic wear celebrating Indian craftsmanship — premium sarees,
              kurtis and wedding collections for the modern woman who values tradition.
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5 mb-3">
              <Link
                href={redireCtLinks.letestCollection}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md font-semibold text-sm tracking-wide bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover-bg)] transition-all"
              >
                Explore Latest Collection
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>

              <Link
                href={redireCtLinks.weddingWear}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-md font-semibold text-sm tracking-wide border bg-[var(--color-white)] text-[var(--text-main)] border-[var(--border-mid)] hover:bg-[var(--bg-secondary)] transition-all"
              >
                View Wedding Wear
              </Link>
            </div>

            <p className="text-xs italic text-[var(--text-muted)]">
              Free shipping above ₹2,999 • 7-day returns
            </p>
          </div>

          {/* RIGHT */}
          <div className="order-1 lg:order-2 relative">

            <div className="w-full overflow-hidden flex items-center justify-center">
              <BannerComponent banners={banners} imageClass='object-cover' aspects="aspect-[3/2] sm:aspect-[5/3] lg:aspect-[2/1]" />
            </div>

            <div className="absolute bottom-2.5 right-2.5 md:bottom-5 md:right-5 p-3 rounded-md shadow-[var(--shadow-medium)] bg-[var(--color-white)] max-w-[200px]">
              <p className="text-xs font-bold text-[var(--text-main)]">
                Premium Craftsmanship
              </p>
              <p className="text-[10px] mt-0.5 leading-snug text-[var(--text-secondary)]">
                Handpicked fabrics • Fine embroidery
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
