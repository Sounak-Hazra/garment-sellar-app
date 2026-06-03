import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MoveRight } from 'lucide-react';

// const categories = [
//   {
//     id: 1,
//     name: 'Sarees',
//     description: 'Cotton, Silk, Organza & More',
//     gradient: 'from-[var(--bg-tertiary)] to-[var(--border-mid)]',
//   },
//   {
//     id: 2,
//     name: 'Kurtis',
//     description: 'Comfortable Daily Elegance',
//     gradient: 'from-[var(--bg-secondary)] to-[var(--bg-tertiary)]',
//   },
//   {
//     id: 3,
//     name: 'Wedding Wear',
//     description: 'Bridal & Festive Collections',
//     gradient: 'from-[var(--border-light)] to-[var(--bg-tertiary)]',
//   },
//   {
//     id: 4,
//     name: 'Suit Sets',
//     description: 'Elegant Three-Piece Ensembles',
//     gradient: 'from-[var(--brand-gold-soft)] to-[var(--brand-gold)]',
//   },
// ];

const ShopByCategory = ({ categories }) => {



  if (!categories || !Array.isArray(categories) || categories.length === 0) {
    return null; // or some fallback UI
  }


  return (
    <section id="categories" className="bg-[var(--bg-main)] py-4 md:py-4 lg:py-5">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        {/* Section Header */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-main)] mb-2">
            Shop by Category
          </h2>

          <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            Explore curated collections from daily elegance to grand celebrations
          </p>
        </div>

        {/* Category Cards */}

        {/* GRID LAYOUT FOR PC SCREENS */}
        <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {categories.map(category => (
            <div
              key={category._id}
              className="
        group relative overflow-hidden
        bg-[var(--bg-secondary)]
        border border-[var(--border-light)]
        shadow-[var(--shadow-soft)]
        hover:shadow-[var(--shadow-medium)]
        transition-all duration-200
      "
            >

              {/* IMAGE */}
              <div className="aspect-[3/4] bg-[var(--bg-main)]">
                <Image
                  src={category.image || '/placeholder-category.png'}
                  alt={category.name}
                  width={600}
                  height={800}
                  className="
            w-full h-full 
            object-cover
            scale-[1.02]
            group-hover:scale-105
            transition-transform duration-300
          "
                />
              </div>

              {/* OVERLAY PANEL */}
              <div className="
        absolute bottom-0 left-0 right-0
        p-4 md:p-5
        bg-gradient-to-t
        from-[var(--bg-overlay)]
        to-transparent
      ">
                <div className="
          rounded-2xl px-4 py-3
          bg-[var(--bg-main)]/85
          border border-[var(--border-light)]
          shadow-[var(--shadow-soft)]
        ">

                  <h3 className="text-lg md:text-xl font-bold text-[var(--text-main)]">
                    {category?.name?.toUpperCase()}
                  </h3>
                  <p className="text-xs md:text-sm text-[var(--text-secondary)] mt-0.5 mb-2">
                    {category.description?.length > 40 ? category.description.slice(0, 40) + '...' : category.description}
                  </p>

                  <Link
                    href={`/buy/${category?.category}/${category?.alias}?skip=0&limit=10`}
                    className="
              inline-flex items-center gap-1.5
              px-3 py-1.5 rounded-full
              text-xs md:text-sm font-semibold
              bg-[var(--brand-gold)]
              text-white
              hover:bg-[var(--brand-gold-dark)]
              transition
            "
                  >
                    Explore
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>

                </div>
              </div>

            </div>
          ))}

        </div>


        {/* MOBILE GRID LAYOUT */}

        <div className="grid grid-cols-2 gap-x-[6px] gap-y-0 sm:hidden">

          {categories.map(category => (
            <div key={category._id} className="relative">

              {/* IMAGE FULL BLEED */}
              <div className="aspect-[3/4]">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={600}
                  height={800}
                  className="
            w-full h-full
            object-cover
            rounded-[6px]
            overflow-hidden
            transition-transform
            duration-300
            group-hover:scale-[1.03]
          "
                />
              </div>

              {/* TEXT PANEL — ON IMAGE */}
              <div className="
        absolute bottom-0 left-0 right-0
        bg-white/94
        px-2.5 py-2
      ">
                <h3 className="text-[12px] font-bold tracking-wide text-[var(--text-main)]">
                  {category.name}
                </h3>

                <p className="text-[11px] text-[var(--text-secondary)] truncate">
                  {category.description}
                </p>

                <div className="flex items-center justify-between mt-1">
                  <span className="text-[11px] font-semibold text-[var(--text-main)]">
                    Explore
                  </span>

                  <Link
                    href={`/buy/${category?.category}/${category?.alias}?skip=0&limit=10`}
                    className="
            w-6 h-6 rounded-full
            flex items-center justify-center
            border border-[var(--border-light)]
            bg-[var(--bg-main)]
            active:scale-[0.92]
            transition
          ">
                    <MoveRight size={16} />
                  </Link>
                </div>
              </div>

            </div>
          ))}

        </div>


      </div>
    </section>
  );
};

export default ShopByCategory;
