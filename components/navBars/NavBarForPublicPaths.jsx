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


// const NavBarForPublicPaths = ({ setOpen,category }) => {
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

// export default NavBarForPublicPaths;

"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { CATEGORYS } from "@/constant";
import { FaShoppingCart } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { FiChevronDown } from "react-icons/fi";
import { ShoppingCart } from "lucide-react";

const NavBarForPublicPaths = ({ setOpen }) => {
  const currentPath = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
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

  const NAV_ITEMS = [
    { name: 'Home', href: '/' },
    ...CATEGORYS.map(cat => ({
      name: cat.toLocaleUpperCase(),
      href: `/buy/${cat.toLowerCase()}?limit=10`
    }))
  ];

  const currentNavItem = NAV_ITEMS.find(item =>
    currentPath === item.href.split('?')[0] ||
    (item.href !== '/' && currentPath.startsWith(item.href.split('?')[0]))
  ) || { name: 'Menu', href: '#' };

  return (
    <div className="sticky top-0 z-20 w-full bg-[var(--bg-secondary)] shadow-sm">
      {/* Mobile Nav */}
      <div className="flex flex-col sm:hidden">
        <div className="flex items-center justify-between h-14 px-4 border-b border-gray-200">
          <div className="flex items-center">

            {/* Mobile Dropdown */}
            <div className="relative !overflow-visible" ref={dropdownRef}>
              <button
                onClick={() => setMobileNavOpen(!mobileNavOpen)}
                className="flex items-center focus:outline-none"
              >
                <span className="text-[var(--text-main)] mx-2 font-medium">
                  {currentNavItem.name}
                </span>
                <FiChevronDown className={`text-[var(--text-main)] transition-transform ${mobileNavOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileNavOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 bg-black rounded-lg shadow-xl z-[9999] border border-gray-400 transform transition-all duration-200 ease-out overflow-hidden">
                  {NAV_ITEMS.map(item => {
                    const isActive =
                      currentPath === item.href.split('?')[0] ||
                      (item.href !== '/' && currentPath.startsWith(item.href.split('?')[0]));

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`block px-4 py-3 transition-colors duration-200 ease-in-out relative ${isActive
                          ? 'bg-gray-900 text-white font-medium'
                          : 'text-gray-200 hover:bg-gray-800'
                          }`}
                        onClick={() => setMobileNavOpen(false)}
                      >
                        <div className="flex items-center">
                          {/* Active indicator bar */}
                          {isActive && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-black"></div>
                          )}

                          <span className={`${isActive ? 'font-semibold' : 'font-normal'}`}>
                            {item.name}
                          </span>

                          {/* Chevron for active item */}
                          {isActive && (
                            <svg
                              className="ml-auto w-4 h-4 text-gray-100"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                          )}
                        </div>

                        {/* Divider */}
                        {item.name !== NAV_ITEMS[NAV_ITEMS.length - 1].name && (
                          <div className="absolute bottom-0 left-4 right-4 h-px bg-gray-800"></div>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <Link href="/buyskip=0&limit=50" className="relative w-24 aspect-[5/2] invert mx-auto">
            <Image
              src="/logos/soulstichLogo.webp"
              alt="Logo"
              fill
              // priority
              quality={100}
              className="object-contain invert"
            />
          </Link>

          <div className="flex items-center space-x-4">
            {/* <button onClick={() => setOpen(prev => !prev)}>
              <FaShoppingCart className="w-5 h-5 text-[var(--text-main)]" />
            </button> */}

            <button
              className="
                  relative
                  w-9 h-9 rounded-xl
                  flex items-center justify-center
                  bg-[var(--bg-main)]
                  border border-[var(--border-light)]
                  shadow-[var(--shadow-soft)]
                  active:scale-[0.96]
                  transition
                "
              onClick={() => setOpen(prev => !prev)}
            >
              <ShoppingCart size={18} className="text-[var(--text-secondary)]" />
            </button>
            {/* <DropdownMenuComponent /> */}
          </div>
        </div>
      </div>

      {/* Desktop Nav */}
      <div className="hidden sm:flex justify-between items-center h-16 px-6 md:px-10">
        <Link
          href="/buyskip=0&limit=50"
          className="relative w-28 md:w-32 lg:w-36 aspect-[5/2]"
        >
          <Image
            src="/logos/soulstichLogo.webp"
            alt="Logo"
            fill
            // priority
            quality={100}
            className="object-contain"
          />
        </Link>

        <div className="flex h-full">
          {NAV_ITEMS.map(item => {
            const isActive =
              currentPath === item.href.split('?')[0] ||
              (item.href !== '/' && currentPath.startsWith(item.href.split('?')[0]));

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
        </div>

        <div className="flex items-center space-x-4 text-[var(--text-main)] text-xl">
          <button onClick={() => setOpen(prev => !prev)}>
            <FaShoppingCart className="text-lg sm:text-xl md:text-2xl lg:text-3xl" />
          </button>
          {/* <DropdownMenuComponent /> */}
        </div>
      </div>
    </div>
  );
};

export default NavBarForPublicPaths;
