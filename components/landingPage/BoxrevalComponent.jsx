"use client";
import { Button } from "@/components/ui/button";
import { BoxReveal } from "../magicui/box-reveal";
import Image from "next/image";
import Link from "next/link";

export function VideoCardBoxReveal() {
  return (
    <div className="hidden sm:block relative z-10 w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[400px] px-4 sm:px-5 py-6 sm:py-7 text-center sm:bg-white/5 rounded-2xl backdrop-blur-sm shadow-lg mx-auto">
      <BoxReveal boxColor={"#ffffff"} duration={0.5}>
        <Image
          src="/logos/soulstichLogo.webp"
          alt="Soul Stich Logo"
          width={80}
          height={20}
          className="mx-auto mb-1 sm:mb-2 object-contain w-[80px] sm:w-[100px]"
        />
      </BoxReveal>

      <BoxReveal boxColor={"#ffffff"} duration={0.5}>
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white px-2 sm:px-0">
          Express Delivery
        </h2>
      </BoxReveal>

      <BoxReveal boxColor={"#ffffff"} duration={0.5}>
        <p className="mt-2 sm:mt-3 text-xs sm:text-[0.9rem] leading-tight font-medium text-black max-w-[90%] mx-auto">
          Fast tracked 24–48hr delivery for Soul Stich tees - never wait long.
        </p>
      </BoxReveal>

      <BoxReveal boxColor={"#ffffff"} duration={0.5}>
        <Link href="/buy?skip=1&limit=50">
          <Button className="mt-4 sm:mt-5 bg-gray-800/90 hover:bg-gray-700 text-white font-medium text-xs sm:text-sm rounded-full px-5 sm:px-6 py-2 sm:py-2.5 transition-all duration-200 shadow-sm">
            Shop Now
          </Button>
        </Link>
      </BoxReveal>
    </div>
  );
}
