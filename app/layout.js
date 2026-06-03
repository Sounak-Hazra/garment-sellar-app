import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { CartProvider } from "./context/CartContext";
import QueryProvider from "./provider/query";
import { Atkinson_Hyperlegible } from "next/font/google";
import { Suspense } from "react";


const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["700"],   // choose only what you need
  variable: "--font-atkinson",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "SoulStich™ | Buy Premium T-Shirts Online in India – 100% Cotton Tees",
  description: "Shop stylish and comfortable 100% cotton t-shirts online at SoulStich. Explore men's and women's premium tees in modern fits, minimal designs, and streetwear styles. Free shipping, easy returns, and secure checkout at soulstich.store.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "SoulStich™ | Premium Cotton T-Shirts",
    description: "Explore men’s and women’s cotton t-shirts in minimal & streetwear styles.",
    url: "https://soulstich.store",
    siteName: "SoulStich",
    images: [
      {
        url: "https://soulstich.store/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SoulStich Premium Tees",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SoulStich® | Premium Cotton T-Shirts",
    description: "Buy 100% cotton t-shirts online at SoulStich.",
    images: ["https://soulstich.store/og-image.jpg"],
  },
};



export default function RootLayout({ children }) {
  return (
    <html lang="en" className={atkinson.variable} nighteye="disabled">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <QueryProvider>
           <Suspense>
          <CartProvider>
            {children}
          </CartProvider>
          <Toaster
            position="top-center"
            expand
            closeButton
            richColors
            toastOptions={{
              className: "text-sm font-medium",
            }}
          />
          </Suspense>
        </QueryProvider>
      </body>
    </html>
  );
}
