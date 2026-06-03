export default function Head() {
  return (
    <>
      <title>Shop All Products – Soulstich</title>
      <meta
        name="description"
        content="Browse all fashion products from Soulstich. Premium quality clothes for men and women."
      />
      <link rel="canonical" href="https://soulstich.store/buy" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:title" content="Soulstich Products" />
      <meta
        property="og:description"
        content="Explore stylish fashion from Soulstich."
      />
      <meta property="og:image" content="https://soulstich.store/og-products.png" />
      <meta property="og:url" content="https://soulstich.store/buy" />
    </>
  );
}
