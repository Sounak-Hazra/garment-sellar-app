import React from 'react';

const badges = [
  {
    id: 1,
    icon: 'shipping',
    title: 'Free Shipping',
    description: 'On all orders above ₹2,999 across India',
  },
  {
    id: 2,
    icon: 'returns',
    title: 'Easy Returns',
    description: '7-day hassle-free return & exchange policy',
  },
  {
    id: 3,
    icon: 'secure',
    title: 'Secure Payments',
    description: '100% secure & encrypted payment gateway',
  },
];

const ShippingIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M4 6h11v3h3l2 3v6h-2c0 1.3-1 2.3-2.3 2.3S13 19.3 13 18H9c0 1.3-1 2.3-2.3 2.3S4.3 19.3 4.3 18H2V8c0-1.1.9-2 2-2z" />
  </svg>
);

const ReturnsIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 4V1L6 6l6 5V8c3.1 0 5.6 2.5 5.6 5.6S15.1 19.2 12 19.2 6.4 16.7 6.4 13.6H4.5c0 4 3.4 7.1 7.5 7.1s7.5-3.2 7.5-7.1S16 4 12 4z" />
  </svg>
);

const SecureIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C9.3 2 7 4.3 7 7v2H6c-.9 0-1.6.7-1.6 1.6v9.2c0 .9.7 1.6 1.6 1.6h12c.9 0 1.6-.7 1.6-1.6V10.6c0-.9-.7-1.6-1.6-1.6h-1V7c0-2.7-2.3-5-5-5zm0 13.6c-1 0-1.8-.8-1.8-1.8S11 12 12 12s1.8.8 1.8 1.8S13 15.6 12 15.6z" />
  </svg>
);

const TrustBadges = () => {
  const getIcon = (name) =>
    name === 'returns' ? <ReturnsIcon /> :
    name === 'secure' ? <SecureIcon /> :
    <ShippingIcon />;

  return (
    <section className="bg-[var(--bg-main)] py-8 md:py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-main)] mb-2">
            Your Trust is Our Priority
          </h2>

          <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            Shop with confidence knowing you get premium quality & reliable service
          </p>
        </div>

        {/* Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {badges.map((b) => (
            <div
              key={b.id}
              className="bg-[var(--color-white)] rounded-xl p-5 text-center shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-shadow"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[var(--brand-gold)] flex items-center justify-center text-[var(--color-white)]">
                {getIcon(b.icon)}
              </div>

              <h3 className="text-base md:text-lg font-bold text-[var(--text-main)] mb-1">
                {b.title}
              </h3>

              <p className="text-xs md:text-sm leading-relaxed text-[var(--text-secondary)]">
                {b.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustBadges;
