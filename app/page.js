"use client"
import Image from "next/image";
import HomePage from "@/components/landingPage/LandingPage";
import { useQuery } from "@tanstack/react-query";
import { getSideBarData } from "./lib/api/uiData/getSideBarData";
import { getCategorys } from "./lib/api/uiData/getCategoris";
import { getBannars } from "./lib/api/uiData/getBannars";
import { useProducts } from "./hooks/useProducts";
import { useState } from "react";
import { useCart } from "./context/CartContext";
import { Suspense } from "react";


export default function Home() {



  const [filters, setFilters] = useState({
    limit: 10,
  });

  const { data: sideBarData, isLoading: sideBarDataLoading } = useQuery({
    queryKey: ["sideBarData"],
    queryFn: getSideBarData,
    staleTime: 1000 * 60 * 20
  })
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategorys,
    staleTime: 1000 * 60 * 20
  })
  const { data: banners, isLoading: bannersLoading } = useQuery({
    queryKey: ["banners"],
    queryFn: getBannars,
    staleTime: 1000 * 60 * 20
  })

  const {
    data: products,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useProducts(filters);

  const { cart, setCart, open, setOpen, totalPrice, setTotalPrice, setLoading } = useCart()





  return (
    <>
      <Suspense>
        <HomePage
          sideBarData={sideBarData}
          categories={categories}
          banners={banners}
          products={products?.pages?.flatMap(page => page?.products) ?? []}
          fetchNextPage={fetchNextPage}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          setFilters={setFilters}
          cart={cart}
          setCart={setCart}
          open={open}
          setOpen={setOpen}
          totalPrice={totalPrice}
          setTotalPrice={setTotalPrice}
          setLoading={setLoading}
        />
      </Suspense>
    </>
  );
}


// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyBPGGFqWwkHONV5lEkeD10RZA0uw_AhI1c",
//   authDomain: "loginwithphone-9afd3.firebaseapp.com",
//   projectId: "loginwithphone-9afd3",
//   storageBucket: "loginwithphone-9afd3.firebasestorage.app",
//   messagingSenderId: "557011166494",
//   appId: "1:557011166494:web:cf7a85aac8af99651b150f",
//   measurementId: "G-50P6WR9DLM"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);