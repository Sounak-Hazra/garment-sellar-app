  "use client";
  import React from "react";
  import { FaShoppingCart } from "react-icons/fa";
  import Link from "next/link";
  import { useRouter } from "next/navigation";
  // import { DropdownMenuComponent } from "./navigationDropdown/Dropdown";
  import { DropdownMenuComponent } from "../navigationDropdown/Dropdown";
  import Image from "next/image";

  const navLinks = {
    home: "/",
  }

  const NavBar2 = () => {

    return (
      <div className="flex justify-between items-center bg-[var(--bg-secondary)] shadow-sm sticky top-0 z-20 px-4 sm:px-6 md:px-10 h-14 sm:h-16 border-b border-gray-200">
        {/* Logo */}
        <div className="flex items-center">
          {/* <Link
            href={navLinks.home}
            className="relative block w-24 sm:w-28 md:w-32 aspect-[5/2]"
          >
            <Image
              src="/logos/soulstichLogo.webp"
              alt="Logo"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              quality={100}
              // priority
              className="object-contain"
            />
          </Link> */}

          <Link href={navLinks.home} className="">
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
        </div>

        {/* Navigation */}
        <nav className="flex items-center space-x-3 sm:space-x-6 md:space-x-8 text-[var(--text-main)]">
          <DropdownMenuComponent />
        </nav>
      </div>

    );
  };

  export default NavBar2;
