"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useCart } from "@/app/context/CartContext";

// Dynamically import Lottie with no SSR to avoid document access on server
const Lottie = dynamic(() => import("react-lottie"), { ssr: false });
import animationData from "@/assets/loader.json";

const FullScreenLoader = () => {
  const { loading } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || !loading) return null;

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="w-60 h-60">
        <Lottie options={defaultOptions} height="100%" width="100%" />
      </div>
    </div>
  );
};

export default FullScreenLoader;
