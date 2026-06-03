import React from 'react';
import Link from 'next/link';


const NAV_LINKS = {
  allArrivals: '/buy?skip=0&limit=10',
};

const NewInSeason = () => {


  return (
    <section id="new-in" className="bg-[var(--bg-main)] py-8 md:py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-main)] mb-2">
            New In This Season
          </h2>

          <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            Fresh designs curated for your wardrobe — contemporary & traditional styles
          </p>
        </div>

        {/* Product Cards */}

        {/* CTA */}
        <div className="text-center">
          <Link
            href={NAV_LINKS.allArrivals}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-md font-semibold text-sm tracking-wide bg-[var(--btn-bg)] text-[var(--btn-text)] hover:bg-[var(--btn-hover-bg)] transition-all"
          >
            View All New Arrivals
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default NewInSeason;
