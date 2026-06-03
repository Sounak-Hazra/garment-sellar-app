"use client";
import FullScreenLoader from "@/components/Loader";
import NavBar2 from "@/components/navBars/NavBar2";
import Footer from "@/components/Footer";


export default function Userlayout({ children }) {
    return (
        <>
            <NavBar2 />
            {children}
            <FullScreenLoader />
            <Footer />
        </>
    );
}
