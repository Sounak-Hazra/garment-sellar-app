'use client';

import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section className="bg-gradient-to-r from-[var(--brand-gold)] to-[var(--brand-gold-dark)] py-8 md:py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
        <div className="grid lg:grid-cols-2 items-center gap-6 lg:gap-8">

          {/* LEFT */}
          <div className="text-[var(--color-white)]">

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold italic leading-snug mb-3">
              Join Our Exclusive Community
            </h2>

            <p className="text-sm md:text-base opacity-90 leading-relaxed max-w-md mb-6">
              Get 10% off your first order — plus early access to new collections,
              special offers, and style inspiration.
            </p>

            <form onSubmit={handleSubmit} className="mb-3">
              <div className="flex flex-col sm:flex-row gap-2.5">

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-2.5 rounded-md bg-[var(--color-white)] text-[var(--input-text)] placeholder-[var(--input-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--color-white)]/40"
                />

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md font-semibold text-sm bg-[var(--bg-inverse)] text-[var(--color-white)] hover:bg-[var(--color-black)] transition-colors"
                >
                  Subscribe Now
                </button>

              </div>
            </form>

            <div className="flex items-center gap-1.5 text-xs opacity-80">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 14.2l-4.3-4.3 1.3-1.3L10 13.6l7-7 1.3 1.3-8.3 8.3z" />
              </svg>
              <span>No spam • unsubscribe anytime</span>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="hidden lg:block">
            <div className="aspect-[4/3] rounded-xl bg-[var(--color-white)]/10 flex items-center justify-center">
              <div className="text-center p-6">

                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-[var(--color-white)]/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[var(--color-white)]/60" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.6 0 3-1.3 3-3s-1.4-3-3-3-3 1.3-3 3 1.4 3 3 3zm-8 0c1.6 0 3-1.3 3-3S9.6 5 8 5 5 6.3 5 8s1.4 3 3 3zm0 2c-2.2 0-6.5 1.1-6.5 3.2V18H14v-1.8C14 14.1 9.8 13 8 13zm8 0c-.3 0-.6 0-.9.1 1 0.7 1.7 1.7 1.7 2.9V18h5v-1.8C21 14.1 17.2 13 16 13z" />
                  </svg>
                </div>

                <p className="text-[var(--color-white)]/60 text-xs">
                  Newsletter Image
                </p>

                <p className="text-[var(--color-white)]/40 text-[10px] mt-0.5">
                  400 × 300px
                </p>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Newsletter;
