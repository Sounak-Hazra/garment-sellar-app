"use client"
import { CATEGORY_MEN, CATEGORY_UNISEX, CATEGORY_WOMEN, SUBCATEGORY_MEN, SUBCATEGORY_UNISEX, SUBCATEGORY_WOMEN } from "@/constant";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import SeparatorCustomized from "../SepratorCustomized";
import { motion } from "framer-motion";

const Category = ({ categoryFor = CATEGORY_MEN }) => {
  const [callouts, setCallouts] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  const getCategorys = async () => {
    try {
      const res = await fetch('/api/getSubCategory?category=' + categoryFor, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!res.ok) {
        setCallouts([]);
        throw new Error('Network response was not ok');
      }
      const data = await res.json();
      setCallouts(data.subcategories || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }

  useEffect(() => {
    getCategorys();
    
    // Check if mobile on mount and when window resizes
    const checkIfMobile = () => setIsMobile(window.innerWidth < 768);
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    return () => window.removeEventListener('resize', checkIfMobile);
  }, [categoryFor]);

  return (
    <div className="bg-[var(--bg-main)]">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8 py-4 sm:py-12">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          {/* Mobile Category Slider */}
          <div className="md:hidden overflow-x-auto pb-4 my-3">
            <div className="flex space-x-3 px-2 min-w-full">
              {callouts && callouts.map((callout, index) => (
                <Link 
                  key={callout.name}
                  href={`/buy/${categoryFor}/${callout.alias}?skip=0&limit=10`} 
                  className="flex-shrink-0 w-[110px] group"
                >
                  <div className="relative aspect-[1/1.5] rounded-xl overflow-hidden">
                    <Image
                      alt={callout.name}
                      src={callout.image}
                      fill
                      quality={30}
                      sizes="(max-width: 768px) 110px, 150px"
                      className="object-cover transform transition-transform active:scale-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/70"></div>
                  </div>
                  <div className="mt-1.5 text-center">
                    <h3 className={`text-sm font-semibold capitalize ${
                      index % 2 === 0 ? 'text-cyan-500' : 'text-white'
                    }`}>
                      {callout.name}
                    </h3>
                    <p className="text-xs text-gray-300 line-clamp-1 mt-0.5">
                      {callout.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          
          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-5">
            {callouts && callouts.map((callout, index) => (
              <div
                key={callout.name}
                className={`
                  flex items-center justify-center group relative overflow-hidden 
                  w-full rounded-3xl transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
                  hover:shadow-2xl hover:z-10 hover:scale-[1.02]
                  active:scale-95
                  before:absolute before:inset-0 before:bg-gradient-to-b before:from-transparent before:via-black/40 before:to-black/70
                `}
              >
                <Link href={`/buy/${categoryFor}/${callout.alias}?skip=0&limit=10`} className="max-h-full relative aspect-[3/4] inline-block rounded-2xl w-full">
                  <Image
                    alt={callout.name}
                    src={callout.image}
                    fill
                    quality={30}
                    sizes="(max-width: 1200px) 200px, 20vw"
                    className="object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 text-white space-y-1">
                    <div className="overflow-hidden">
                      <h3 className={`
                        text-xl opacity-100 font-black translate-y-8 opacity-0 transition-all duration-500 
                        group-hover:translate-y-0 group-hover:opacity-100
                        ${index % 2 === 0
                          ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600'
                          : 'text-white'}
                      `}>
                        <span className="capitalize text-xl">
                          {callout.name}
                        </span>
                      </h3>
                    </div>

                    <div className="overflow-hidden">
                      <p className="text-sm translate-y-12 opacity-0 
                        group-hover:translate-y-0 group-hover:opacity-100 
                        transition-all duration-700 delay-100 font-medium">
                        {callout.description}
                      </p>
                    </div>

                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-2 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <div className="absolute top-0 left-0 w-16 h-16 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white/10 backdrop-blur-sm" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SeparatorCustomized />
    </div>
  )
}

export default Category