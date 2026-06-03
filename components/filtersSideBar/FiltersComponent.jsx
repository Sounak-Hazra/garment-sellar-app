"use client";
import React, { useState, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronUp, FaTimes } from "react-icons/fa";
import { FiCheck } from "react-icons/fi";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { useCart } from "@/app/context/CartContext";
import Link from "next/link";
import Image from "next/image";







const priceRanges = [
  { id: "249-500", label: "₹249 - ₹500", min: 249, max: 500 },
  { id: "500-1000", label: "₹500 - ₹1000", min: 500, max: 1000 },
  { id: "1000-2000", label: "₹1000 - ₹2000", min: 1000, max: 2000 },
];

const sizes = ["S", "M", "L", "XL", "XXL", "XXXL"];

const colorOptions = [
  { name: "Red", class: "bg-red-500" },
  { name: "Blue", class: "bg-blue-500" },
  { name: "Green", class: "bg-green-500" },
  { name: "Black", class: "bg-gray-900" },
  { name: "White", class: "bg-white border border-gray-300" },
  { name: "Yellow", class: "bg-yellow-400" },
  { name: "Purple", class: "bg-purple-500" },
  { name: "Orange", class: "bg-orange-500" },
  { name: "Pink", class: "bg-pink-400" },
  { name: "Brown", class: "bg-amber-800" },
  { name: "Teal", class: "bg-teal-500" },
  { name: "Indigo", class: "bg-indigo-500" },
  { name: "Cyan", class: "bg-cyan-400" },
  { name: "Lime", class: "bg-lime-400" },
  { name: "Gray", class: "bg-gray-400" },
  { name: "Sky", class: "bg-sky-400" },
];

const FilterSidebar = ({ filtersProps }) => {

  // 🔥 normalize API input (supports array OR single object)
  const normalizedFilters = React.useMemo(() => (
    Array.isArray(filtersProps)
      ? filtersProps
      : filtersProps
        ? [filtersProps]
        : []
  ), [filtersProps]);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { userData } = useCart();

  const [filters, setFilters] = useState({
    priceRanges: [],
    sizes: [],
    colors: [],
  });

  const [expandedSections, setExpandedSections] = useState({
    price: false,
    sizes: false,
    colors: false,
    categories: true,
  });

  

  

  

  const toggleFilter = useCallback((category, value) => {
    setFilters(prev => {
      const current = [...prev[category]];
      const index = current.indexOf(value);
      if (index === -1) current.push(value);
      else current.splice(index, 1);
      return { ...prev, [category]: current };
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({ priceRanges: [], sizes: [], colors: [] });

    const params = new URLSearchParams();
    const limit = searchParams.get("limit");
    const skip = searchParams.get("skip");
    if (limit) params.set("limit", limit);
    if (skip) params.set("skip", skip);

    router.push(`?${params.toString()}`);
  }, [searchParams, router]);

  const applyFilters = useCallback(() => {
    const params = new URLSearchParams();
    const limit = searchParams.get("limit");
    const skip = searchParams.get("skip");

    if (limit) params.set("limit", limit);
    if (skip) params.set("skip", skip);

    if (filters.priceRanges.length > 0)
      params.set("priceRanges", filters.priceRanges.join(","));

    if (filters.sizes.length > 0)
      params.set("sizes", filters.sizes.join(","));

    if (filters.colors.length > 0)
      params.set(
        "colors",
        filters.colors.map(e => e.toLowerCase()).join(",")
      );

    router.push(`?${params.toString()}`);
  }, [filters, searchParams, router]);

  const toggleSection = useCallback(section => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
      <Sidebar className="w-full md:w-64 !bg-[var(--bg-secondary)] backdrop-blur-md shadow-lg border hover:shadow-xl transition-shadow duration-300 outline-none border-none ">

        <SidebarHeader className="flex justify-between items-center bg-[var(--bg-secondary)] px-4 py-3 border-b border-[var(--border-light)]">
          <motion.h2 className="text-lg font-semibold text-[var(--text-main)]">
            Filters
          </motion.h2>

          {(filters.priceRanges.length > 0 ||
            filters.sizes.length > 0 ||
            filters.colors.length > 0) && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs font-medium text-[var(--error)]"
              >
                <FaTimes className="text-sm" />
                Clear
              </motion.button>
            )}
        </SidebarHeader>

        <SidebarContent className="p-4 space-y-4 overflow-y-auto bg-[var(--bg-secondary)] scrollbar-thin">

          {/* Categories */}
          {/* Categories */}
          <SidebarGroup className="bg-[var(--bg-tertiary)] rounded-md p-3 min-h-fit shadow-sm border border-[var(--border-light)]">

            <button
              onClick={() => toggleSection("categories")}
              className="flex justify-between items-center w-full"
            >
              <motion.span className="text-sm font-medium text-[var(--text-main)]">
                Categories
              </motion.span>

              <motion.span
                className="text-[var(--text-muted)] text-xs"
                animate={{ rotate: expandedSections.categories ? 180 : 0 }}
              >
                <FaChevronUp />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {expandedSections.categories && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 space-y-3"
                >

                  {normalizedFilters.map((categoryGroup) => (
                    <div key={categoryGroup.category} className="border-b border-[var(--border-light)] pb-2 last:border-0">
                      <div className="mb-2 text-base font-extrabold uppercase tracking-widest text-[var(--text-main)]">
                        {categoryGroup.category}
                      </div>
                      {(categoryGroup.groups || []).map(({ group, items = [] }) => {

                    const isGroupExpanded =
                      expandedSections[`group-${categoryGroup.category}-${group}`] || false;

                    return (
                      <div key={`${categoryGroup.category}-${group}`} className="border-b border-[var(--border-light)] pb-2 last:border-0">

                        {/* <button
                          onClick={() => toggleSection(`group-${group}`)}
                          className="flex justify-between items-center w-full text-[var(--text-secondary)] text-sm font-medium"
                        >
                          <span className="capitalize">{group}</span>

                          <motion.span
                            className="text-[var(--text-muted)]"
                            animate={{ rotate: isGroupExpanded ? 180 : 0 }}
                          >
                            <FaChevronUp />
                          </motion.span>
                        </button> */}

                        <div className="flex justify-between items-center w-full text-[var(--text-secondary)] text-sm font-medium">
                          <Link href={`/buy/${categoryGroup.category}/${group}?skip=0&limit=10`} className="capitalize">{group}</Link>
                          <button
                            onClick={() => toggleSection(`group-${categoryGroup.category}-${group}`)}
                            className=""
                          >

                            <motion.span
                              className="text-[var(--text-muted)]"
                              animate={{ rotate: isGroupExpanded ? 180 : 0 }}
                            >
                              <FaChevronUp />
                            </motion.span>
                          </button>

                        </div>

                        <AnimatePresence>
                          {isGroupExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-1 space-y-1 pl-3"
                            >
                              {items.map(item => (
                                <Link
                                  key={item._id}
                                  href={`/buy/${categoryGroup.category}/${item.alias}?skip=0&limit=10`}
                                  className="flex items-center gap-3 text-sm text-[var(--text-secondary)] hover:text-[var(--info)]"
                                >
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={24}
                                    height={24}
                                    quality={10}
                                    className="h-6 w-6 rounded object-cover border border-[var(--border-light)]"
                                  />
                                  <span className="truncate">{item.name}</span>
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    );
                  })}
                    </div>
                  ))}

                </motion.div>
              )}
            </AnimatePresence>
          </SidebarGroup>


          {/* Price */}
          <SidebarGroup className="bg-[var(--bg-tertiary)] rounded-md p-3 shadow-sm border border-[var(--border-light)]">
            <button
              onClick={() => toggleSection("price")}
              className="flex justify-between items-center w-full"
            >
              <motion.span className="text-sm font-medium text-[var(--text-main)]">
                Price Range
              </motion.span>

              <motion.span
                className="text-[var(--text-muted)] text-xs"
                animate={{ rotate: expandedSections.price ? 180 : 0 }}
              >
                <FaChevronUp />
              </motion.span>
            </button>

            <AnimatePresence>
              {expandedSections.price && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 space-y-2"
                >
                  {priceRanges.map(range => (
                    <motion.label
                      key={range.id}
                      className="flex items-center gap-2 text-xs cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.priceRanges.includes(range.id)}
                        onChange={() => toggleFilter("priceRanges", range.id)}
                        className="sr-only"
                      />

                      <div className="h-4 w-4 border border-[var(--border-mid)] rounded-sm flex items-center justify-center">
                        <div
                          className={`h-2.5 w-2.5 bg-[var(--info)] rounded-sm transition-all ${filters.priceRanges.includes(range.id)
                            ? "scale-100"
                            : "scale-0"
                            }`}
                        />
                      </div>

                      <span className="text-[var(--text-secondary)]">
                        {range.label}
                      </span>
                    </motion.label>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </SidebarGroup>

          {/* Sizes */}
          <SidebarGroup className="bg-[var(--bg-tertiary)] rounded-md p-3 shadow-sm border border-[var(--border-light)]">

            <button
              onClick={() => toggleSection("sizes")}
              className="flex justify-between items-center w-full"
            >
              <motion.span className="text-sm font-medium text-[var(--text-main)]">
                Sizes
              </motion.span>

              <motion.span
                className="text-[var(--text-muted)] text-xs"
                animate={{ rotate: expandedSections.sizes ? 180 : 0 }}
              >
                <FaChevronUp />
              </motion.span>
            </button>

            <AnimatePresence>
              {expandedSections.sizes && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 grid grid-cols-2 gap-2"
                >
                  {sizes.map(size => (
                    <motion.label
                      key={size}
                      className="relative flex items-center justify-center h-8 rounded-md border border-[var(--border-mid)] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.sizes.includes(size)}
                        onChange={() => toggleFilter("sizes", size)}
                        className="sr-only"
                      />
                      <span className="font-medium text-[var(--text-main)] text-xs">
                        {size}
                      </span>
                    </motion.label>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </SidebarGroup>

          {/* Colors */}
          <SidebarGroup className="bg-[var(--bg-tertiary)] rounded-md p-3 shadow-sm border border-[var(--border-light)]">

            <button
              onClick={() => toggleSection("colors")}
              className="flex justify-between items-center w-full"
            >
              <motion.span className="text-sm font-medium text-[var(--text-main)]">
                Colors
              </motion.span>

              <motion.span
                className="text-[var(--text-muted)] text-xs"
                animate={{ rotate: expandedSections.colors ? 180 : 0 }}
              >
                <FaChevronUp />
              </motion.span>
            </button>

            <AnimatePresence>
              {expandedSections.colors && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 grid grid-cols-4 gap-2"
                >
                  {colorOptions.map(({ name, class: bgClass }) => {
                    const isSelected = filters.colors.includes(name);

                    return (
                      <motion.label
                        key={name}
                        title={name}
                        className={`relative h-7 w-7 rounded-md cursor-pointer flex items-center justify-center ${bgClass}`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleFilter("colors", name)}
                          className="sr-only"
                        />

                        <div
                          className={`absolute inset-0 rounded-md border-2 transition-all ${isSelected
                            ? "border-[var(--border-inverse)] scale-95"
                            : "border-transparent"
                            }`}
                        />

                        {isSelected && (
                          <FiCheck className="text-[var(--color-white)] text-sm" />
                        )}
                      </motion.label>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </SidebarGroup>

          {/* Apply Button */}
          <motion.div className="pt-2">
            <button
              onClick={applyFilters}
              className="w-full bg-[var(--btn-bg)] hover:bg-[var(--btn-hover-bg)] text-[var(--btn-text)] font-medium px-4 py-2 rounded-lg border border-[var(--border-light)]"
            >
              Apply Filters
            </button>
          </motion.div>
        </SidebarContent>

        <SidebarFooter className="px-4 py-2 border-t border-[var(--border-light)] bg-[var(--bg-tertiary)] text-[var(--text-muted)] text-[0.65rem] flex justify-center">
          <motion.span animate={{ opacity: [0.8, 1, 0.8] }} transition={{ repeat: Infinity, duration: 2 }}>
            <span className="font-bold text-[var(--text-main)]">{userData?.phone ? "+91" : ""}</span>
            <span className="font-bold text-[var(--text-main)]">{userData?.phone || "Personalized filtering ✨"}</span>
          </motion.span>
        </SidebarFooter>
      </Sidebar>
    </motion.div>
  );
};

export default React.memo(FilterSidebar);
