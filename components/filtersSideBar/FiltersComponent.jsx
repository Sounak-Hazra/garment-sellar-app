"use client";
import React, { useState, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaTimes } from "react-icons/fa";
import { FiCheck, FiSliders } from "react-icons/fi";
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
  { id: "249-500", label: "₹249 – ₹500", min: 249, max: 500 },
  { id: "500-1000", label: "₹500 – ₹1,000", min: 500, max: 1000 },
  { id: "1000-2000", label: "₹1,000 – ₹2,000", min: 1000, max: 2000 },
];

const sizes = ["S", "M", "L", "XL", "XXL", "XXXL"];

const colorOptions = [
  { name: "Red", class: "bg-red-500" },
  { name: "Blue", class: "bg-blue-500" },
  { name: "Green", class: "bg-green-500" },
  { name: "Black", class: "bg-gray-900" },
  { name: "White", class: "bg-white border border-gray-200" },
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

/* ─── Reusable Section Wrapper ─── */
const FilterSection = ({ label, sectionKey, expanded, onToggle, children }) => (
  <SidebarGroup className="rounded-xl border border-[var(--border-light)] bg-[var(--bg-tertiary)] overflow-hidden">
    <button
      onClick={() => onToggle(sectionKey)}
      className="flex justify-between items-center w-full px-4 py-3 group"
    >
      <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-main)]">
        {label}
      </span>
      <motion.span
        animate={{ rotate: expanded ? 180 : 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors"
      >
        <FaChevronDown size={11} />
      </motion.span>
    </button>

    <AnimatePresence initial={false}>
      {expanded && (
        <motion.div
          key="content"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="px-4 pb-4 pt-1 border-t border-[var(--border-light)]">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </SidebarGroup>
);

/* ─── Active filter count badge ─── */
const ActiveBadge = ({ count }) =>
  count > 0 ? (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="ml-auto mr-2 inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full
                 bg-[var(--brand-gold)] text-[var(--color-white)] text-[10px] font-bold"
    >
      {count}
    </motion.span>
  ) : null;

/* ─── Main Component ─── */
const FilterSidebar = ({ filtersProps }) => {
  const normalizedFilters = React.useMemo(
    () =>
      Array.isArray(filtersProps)
        ? filtersProps
        : filtersProps
        ? [filtersProps]
        : [],
    [filtersProps]
  );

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

  const totalActive =
    filters.priceRanges.length + filters.sizes.length + filters.colors.length;

  const toggleFilter = useCallback((category, value) => {
    setFilters((prev) => {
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
      params.set("colors", filters.colors.map((e) => e.toLowerCase()).join(","));
    router.push(`?${params.toString()}`);
  }, [filters, searchParams, router]);

  const toggleSection = useCallback((section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Sidebar className="w-full md:w-64 !bg-[var(--bg-secondary)] border-r border-[var(--border-light)] shadow-none outline-none">

        {/* ── Header ── */}
        <SidebarHeader className="px-5 py-4 bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FiSliders size={15} className="text-[var(--brand-gold)]" />
              <h2 className="text-sm font-bold tracking-wider uppercase text-[var(--text-main)]">
                Filters
              </h2>
              <ActiveBadge count={totalActive} />
            </div>

            <AnimatePresence>
              {totalActive > 0 && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider
                             text-[var(--error)] hover:opacity-70 transition-opacity"
                >
                  <FaTimes size={9} />
                  Clear all
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </SidebarHeader>

        {/* ── Body ── */}
        <SidebarContent className="flex flex-col gap-2 p-3 overflow-y-auto bg-[var(--bg-secondary)] scrollbar-thin">

          {/* ── Categories ── */}
          <FilterSection
            label="Categories"
            sectionKey="categories"
            expanded={expandedSections.categories}
            onToggle={toggleSection}
          >
            <div className="space-y-4 pt-1">
              {normalizedFilters.map((categoryGroup) => (
                <div key={categoryGroup.category}>
                  {/* Top-level category label */}
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[var(--brand-gold)] mb-2">
                    {categoryGroup.category}
                  </p>

                  <div className="space-y-1">
                    {(categoryGroup.groups || []).map(({ group, items = [] }) => {
                      const groupKey = `group-${categoryGroup.category}-${group}`;
                      const isGroupExpanded = expandedSections[groupKey] || false;

                      return (
                        <div key={groupKey}>
                          {/* Group row */}
                          <div className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-[var(--bg-main)] transition-colors">
                            <Link
                              href={`/buy/${categoryGroup.category}/${group}?skip=0&limit=10`}
                              className="capitalize text-sm text-[var(--text-secondary)] hover:text-[var(--info)] transition-colors font-medium flex-1"
                            >
                              {group}
                            </Link>
                            {items.length > 0 && (
                              <button
                                onClick={() => toggleSection(groupKey)}
                                className="ml-2 p-0.5 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
                              >
                                <motion.span
                                  animate={{ rotate: isGroupExpanded ? 180 : 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="block"
                                >
                                  <FaChevronDown size={9} />
                                </motion.span>
                              </button>
                            )}
                          </div>

                          {/* Sub-items */}
                          <AnimatePresence>
                            {isGroupExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden pl-3 mt-0.5 space-y-0.5"
                              >
                                {items.map((item) => (
                                  <Link
                                    key={item._id}
                                    href={`/buy/${categoryGroup.category}/${item.alias}?skip=0&limit=10`}
                                    className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-xs text-[var(--text-secondary)]
                                               hover:bg-[var(--bg-main)] hover:text-[var(--info)] transition-colors"
                                  >
                                    <Image
                                      src={item.image}
                                      alt={item.name}
                                      width={20}
                                      height={20}
                                      quality={10}
                                      className="h-5 w-5 rounded-md object-cover border border-[var(--border-light)] shrink-0"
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
                </div>
              ))}
            </div>
          </FilterSection>

          {/* ── Price Range ── */}
          <FilterSection
            label="Price Range"
            sectionKey="price"
            expanded={expandedSections.price}
            onToggle={toggleSection}
          >
            <div className="space-y-1 pt-1">
              {priceRanges.map((range) => {
                const checked = filters.priceRanges.includes(range.id);
                return (
                  <label
                    key={range.id}
                    className={`flex items-center gap-3 px-2 py-2 rounded-lg cursor-pointer transition-colors
                                ${checked ? "bg-[var(--bg-main)]" : "hover:bg-[var(--bg-main)]"}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFilter("priceRanges", range.id)}
                      className="sr-only"
                    />
                    {/* Custom checkbox */}
                    <div
                      className={`h-4 w-4 rounded border-2 flex items-center justify-center shrink-0 transition-all
                                  ${checked
                                    ? "bg-[var(--brand-gold)] border-[var(--brand-gold)]"
                                    : "border-[var(--border-mid)] bg-transparent"
                                  }`}
                    >
                      {checked && <FiCheck size={9} className="text-white" strokeWidth={3} />}
                    </div>
                    <span className={`text-xs transition-colors ${checked ? "text-[var(--text-main)] font-medium" : "text-[var(--text-secondary)]"}`}>
                      {range.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </FilterSection>

          {/* ── Sizes ── */}
          <FilterSection
            label="Size"
            sectionKey="sizes"
            expanded={expandedSections.sizes}
            onToggle={toggleSection}
          >
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {sizes.map((size) => {
                const selected = filters.sizes.includes(size);
                return (
                  <label key={size} className="cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleFilter("sizes", size)}
                      className="sr-only"
                    />
                    <motion.div
                      whileTap={{ scale: 0.93 }}
                      className={`flex items-center justify-center h-8 rounded-lg border text-xs font-semibold transition-all
                                  ${selected
                                    ? "bg-[var(--brand-gold)] border-[var(--brand-gold)] text-white shadow-sm"
                                    : "border-[var(--border-mid)] text-[var(--text-secondary)] hover:border-[var(--brand-gold)] hover:text-[var(--text-main)]"
                                  }`}
                    >
                      {size}
                    </motion.div>
                  </label>
                );
              })}
            </div>
          </FilterSection>

          {/* ── Colors ── */}
          <FilterSection
            label="Color"
            sectionKey="colors"
            expanded={expandedSections.colors}
            onToggle={toggleSection}
          >
            <div className="grid grid-cols-5 gap-2 pt-1">
              {colorOptions.map(({ name, class: bgClass }) => {
                const isSelected = filters.colors.includes(name);
                return (
                  <label key={name} title={name} className="cursor-pointer flex flex-col items-center gap-1">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleFilter("colors", name)}
                      className="sr-only"
                    />
                    <motion.div
                      whileTap={{ scale: 0.88 }}
                      className={`relative h-7 w-7 rounded-full ${bgClass} flex items-center justify-center transition-all
                                  ${isSelected ? "ring-2 ring-offset-1 ring-[var(--brand-gold)]" : "hover:scale-110"}`}
                    >
                      {isSelected && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        >
                          <FiCheck
                            size={11}
                            className={name === "White" || name === "Yellow" || name === "Lime" || name === "Cyan"
                              ? "text-gray-800"
                              : "text-white"
                            }
                            strokeWidth={3}
                          />
                        </motion.span>
                      )}
                    </motion.div>
                    <span className="text-[9px] text-[var(--text-muted)] truncate w-full text-center leading-none">
                      {name}
                    </span>
                  </label>
                );
              })}
            </div>
          </FilterSection>

          {/* ── Apply Button ── */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
            onClick={applyFilters}
            className="w-full mt-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest
                       bg-[var(--btn-bg)] hover:bg-[var(--btn-hover-bg)] text-[var(--btn-text)]
                       border border-[var(--border-light)] transition-colors shadow-sm"
          >
            Apply Filters
            {totalActive > 0 && (
              <span className="ml-2 opacity-70">({totalActive})</span>
            )}
          </motion.button>
        </SidebarContent>

        {/* ── Footer ── */}
        <SidebarFooter className="px-4 py-2.5 border-t border-[var(--border-light)] bg-[var(--bg-tertiary)]">
          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-[10px] text-center text-[var(--text-muted)]"
          >
            {userData?.phone
              ? <><span className="font-semibold text-[var(--text-main)]">+91 {userData.phone}</span></>
              : <span className="font-medium text-[var(--text-secondary)]">Personalized filtering ✨</span>
            }
          </motion.p>
        </SidebarFooter>
      </Sidebar>
    </motion.div>
  );
};

export default React.memo(FilterSidebar);