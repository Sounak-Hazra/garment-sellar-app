/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
        remotePatterns: [new URL('https://res.cloudinary.com/**')],
  },
  env: {
    RESORPAY_KEY_ID: process.env.RESORPAY_KEY_ID,
    RESOR_SECRET: process.env.RESOR_SECRET,
  }
};

export default nextConfig;
