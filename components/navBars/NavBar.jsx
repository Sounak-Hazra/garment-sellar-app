// "use client";
// import React from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useSidebar } from "./ui/sidebar";
// import { CATEGORYS,} from "@/constant";
// import { FaShoppingCart, FaHeart } from "react-icons/fa";
// import { FiSearch } from "react-icons/fi";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { DropdownMenuComponent } from "./navigationDropdown/Dropdown";


// const NavBar = ({ setOpen,category }) => {
//   const router = useRouter();
//   const { toggleSidebar, state } = useSidebar();

//   return (
//     <div className="sticky top-0 z-20 w-full bg-[var(--bg-secondary)] shadow-sm">
//       {/* Mobile Nav */}
//       <div className="flex flex-col sm:hidden">
//         {/* Top Bar */}
//         <div className="flex items-center justify-between h-14 px-4 border-b border-gray-200">
//           {/* Sidebar Toggle */}
//           <button onClick={toggleSidebar}>
//             <GiHamburgerMenu className="w-6 h-6 text-[var(--text-main)]" />
//           </button>

//           {/* Logo */}
//           <Link href="/buy" className="relative w-24 aspect-[5/2] invert">
//             <Image
//               src="/logos/soulstichLogo.webp"
//               alt="Logo"
//               fill
//               priority
//               quality={100}
//               className="object-contain invert"
//             />
//           </Link>

//           {/* Right Icons */}
//           <div className="flex items-center space-x-4">
//             <button onClick={() => setOpen(prev => !prev)}>
//               <FaShoppingCart className="w-5 h-5 text-[var(--text-main)]" />
//             </button>
//             <DropdownMenuComponent />
//           </div>
//         </div>

//         {/* Bottom Category Bar */}
//         <div className="flex justify-around text-xs font-semibold text-gray-800 border-b border-gray-200">
//           {CATEGORYS.map((cat) => (
//             <Link
//               key={cat}
//               href={`/buy/${cat.toLowerCase()}`}
//               className="flex-1 py-2 relative flex items-center justify-center text-[var(--text-main)]"
//             >
//               {cat.toLocaleUpperCase()}
//               {/* Simulated active tab underline */}
//               {/* Replace with dynamic check as needed */}
//               {cat === category && (
//                 <span className="absolute bottom-0 left-0 w-full h-[2px] bg-teal-600" />
//               )}
//             </Link>
//           ))}
//         </div>
//       </div>

//       {/* Desktop Nav */}
//       <div className="hidden sm:flex justify-between items-center h-16 px-6 md:px-10">
//         {/* Left: Logo */}
//         <Link
//           href="/buy"
//           className="relative w-28 md:w-32 lg:w-36 aspect-[5/2]"
//         >
//           <Image
//             src="/logos/soulstichLogo.webp"
//             alt="Logo"
//             fill
//             priority
//             quality={100}
//             className="object-contain"
//           />
//         </Link>

//         {/* Center: Categories */}
//         <div className="flex h-full">
//           {CATEGORYS.map((cat) => (
//             <Link
//               href={`/buy/${cat.toLowerCase()}?limit=10`}
//               key={cat}
//               // onClick={() => router.push(`/buy?category=${cat.toLowerCase()}`)}
//               className={`px-4 py-2 text-sm flex items-center justify-center font-bold transition-all duration-300 ease-in-out lg:px-6 lg:text-base ${
//                 cat === category
//                   ? "bg-white text-[var(--dark-text)] border border-[var(--border-heavy)]"
//                   : "bg-[var(--bg-tertiary)] hover:bg-[var(--btn-hover-bg)] text-[var(--text-main)] hover:text-[var(--dark-text)]"
//               }`}
//             >
//               {cat.toUpperCase()}
//             </Link>
//           ))}
//         </div>

//         {/* Right: Icons */}
//         <div className="flex items-center space-x-4 text-[var(--text-main)] text-xl">
//           <button onClick={() => setOpen(prev => !prev)}>
//             <FaShoppingCart className="text-lg sm:text-xl md:text-2xl lg:text-3xl" />

//           </button>
//           <DropdownMenuComponent />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NavBar;

"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../ui/sidebar";
import { CATEGORYS, HOME_PAGE } from "@/constant";
import { FaShoppingCart } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { FiChevronDown, FiShoppingCart } from "react-icons/fi";
import { DropdownMenuComponent } from "../navigationDropdown/Dropdown";
import { ShoppingCart } from "lucide-react";


const NAV_LINKS = {
  home: "/"
}

const NavBar = ({ setOpen }) => {
  const { toggleSidebar } = useSidebar();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setTimeout(() => setMobileNavOpen(false), 100);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  // const currentNavItem = NAV_ITEMS.find(item =>
  //   currentPath === item.href.split('?')[0] ||
  //   (item.href !== '/' && currentPath.startsWith(item.href.split('?')[0]))
  // ) || { name: 'Menu', href: '#' };

  return (
    <div className="sticky top-0 z-20 w-full bg-[var(--header-colour)] ">
      {/* Mobile Nav */}
      <div className="flex flex-col sm:hidden">
        <div className="flex items-center justify-between h-14 px-4 border-b ">
          <div className="flex items-center">
            <button onClick={toggleSidebar}>
              <GiHamburgerMenu className="w-6 h-6 text-[var(--text-main)] mr-2" />
            </button>

          </div>

          <Link href={NAV_LINKS.home} className="">
            {/* <Image
              src="/logos/soulstichLogo.webp"
              alt="Logo"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              // priority
              quality={100}
              className="object-contain invert"
            /> */}
            <Image
              src="/logos/soulstichLogo.webp"
              alt="Soul Stich Logo"
              width={100}
              height={70}
              quality={100}
              priority={true}
              unoptimized
              className="object-contain"
            />
          </Link>

          <div className="flex items-center space-x-2">
            {/* <button onClick={() => setOpen(prev => !prev)}>
              <FaShoppingCart className="w-5 h-5 text-[var(--text-main)]" />
            </button> */}

            {/* Cart */}
            <button
              className="
                  relative
                  w-fit h-fit 
                  flex items-center justify-center
                  active:scale-[0.96]
                  transition
                "
              onClick={() => setOpen(prev => !prev)}
            >
              <FiShoppingCart size={18} className="text-[var(--text-secondary)]" />
            </button>
            <DropdownMenuComponent />
          </div>
        </div>
      </div>

      {/* Desktop Nav */}
      <div className="hidden sm:flex justify-between items-center h-16 px-6 md:px-10">
        <Link
          href={NAV_LINKS.home}
          className=""
        >
          <Image
              src="/logos/soulstichLogo.webp"
              alt="Soul Stich Logo"
              width={120}
              height={90}
              quality={100}
              priority={true}
              unoptimized
              className="object-contain"
            />
        </Link>

        { /*//!Nav items means MEN WOMEN HOMW UINSEX PART COMMENTED AS INSTRUCTED */}
        {/* <div className="flex h-full">
          {NAV_ITEMS.map(item => {
            // const isActive =
            //   currentPath === currentPath.includes(item.href.split('?')[0]);
            const isActive =  (currentPath !== HOME_PAGE && item.href.split('?')[0] !== HOME_PAGE && currentPath.includes(item.href.split('?')[0])) || (currentPath === HOME_PAGE && item.href.split('?')[0] === HOME_PAGE) 
            // const isActive =
            //   currentPath === item.href.split('?')[0] ||
            //   (item.href !== '/buy' && currentPath.startsWith(item.href.split('?')[0]));

            return (
              <Link
                href={item.href}
                key={item.name}
                className={`px-4 py-2 text-sm flex items-center justify-center font-bold transition-all duration-300 ease-in-out lg:px-6 lg:text-base ${isActive
                  ? "bg-white text-[var(--dark-text)] border border-[var(--border-heavy)]"
                  : "bg-[var(--bg-tertiary)] hover:bg-[var(--btn-hover-bg)] text-[var(--text-main)] hover:text-[var(--dark-text)]"
                  }`}
              >
                {item.name.toUpperCase()}
              </Link>
            );
          })}
        </div> */}

        <div className="flex items-center space-x-4 text-[var(--text-main)] text-xl">
          <button onClick={() => setOpen(prev => !prev)}>
            <FiShoppingCart className="text-lg sm:text-xl md:text-2xl lg:text-3xl" />
          </button>
          <DropdownMenuComponent />
        </div>
      </div>

      { /*//!Nav items means MEN WOMEN HOMW UINSEX PART COMMENTED AS INSTRUCTED */}
      {/* <div className="flex sm:hidden justify-around pt-1">

        {NAV_ITEMS.map(item => {
          const isActive =  (currentPath !== HOME_PAGE && item.href.split('?')[0] !== HOME_PAGE && currentPath.includes(item.href.split('?')[0])) || (currentPath === HOME_PAGE && item.href.split('?')[0] === HOME_PAGE) 

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`!flex flex-col justify-between font-semibold gap-1 text-[var(--text-main)] text-sm items-center h-full w-full`}
            >
              <span>
                {item.name.toUpperCase()}
                </span>
              {isActive && (
                <div className="w-full h-0.5 bg-[var(--link-active)]">

                </div>
              )}
            </Link>
          );
        })}
      </div> */}
    </div>
  );
};

export default NavBar;
