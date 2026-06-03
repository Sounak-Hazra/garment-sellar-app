"use client";
import React from "react";
import { useSidebar } from "../ui/sidebar";
import { CgProfile } from "react-icons/cg";
import { RiMenuFoldLine, RiMenuUnfoldLine } from "react-icons/ri";
import { motion } from "framer-motion";

const SmallBar = React.memo(() => {
  const { toggleSidebar, open } = useSidebar();

  return (
    <div
      className="w-10 h-screen !sticky top-0 left-0 flex-col hidden md:flex items-center
                 bg-[var(--bg-secondary)] border-r border-[var(--border-light)]
                 z-30"
    >
      {/* ── Toggle Button ── */}
      <motion.button
        onClick={toggleSidebar}
        aria-label="Toggle Sidebar"
        whileTap={{ scale: 0.88 }}
        className="group relative mt-5 p-1.5 rounded-lg
                   hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
      >
        {/* Animated icon swap based on sidebar state */}
        <AnimatedMenuIcon open={open} />

        {/* Tooltip */}
        <span
          className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2
                     bg-[var(--bg-tertiary)] text-[var(--text-main)] text-[10px] font-medium
                     tracking-wide whitespace-nowrap px-2 py-1 rounded-md border border-[var(--border-light)]
                     shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50"
        >
          {open ? "Collapse" : "Expand"}
        </span>
      </motion.button>

      {/* ── Thin decorative divider ── */}
      <div className="mt-4 w-4 h-px bg-[var(--border-light)] rounded-full" />

      {/* ── Profile Button (bottom) ── */}
      <div className="mt-auto mb-4 flex flex-col items-center">
        {/* Subtle pulse indicator dot */}
        <span className="mb-2 h-1.5 w-1.5 rounded-full bg-[var(--brand-gold)] opacity-80
                          animate-pulse" />

        <motion.button
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Profile"
          className="group relative p-1.5 rounded-lg
                     hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
        >
          <CgProfile
            className="text-[var(--text-main)] hover:text-[var(--text-hover)]
                       w-5 h-5 transition-colors duration-200"
          />

          {/* Tooltip */}
          <span
            className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2
                       bg-[var(--bg-tertiary)] text-[var(--text-main)] text-[10px] font-medium
                       tracking-wide whitespace-nowrap px-2 py-1 rounded-md border border-[var(--border-light)]
                       shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50"
          >
            My Profile
          </span>
        </motion.button>
      </div>
    </div>
  );
});

/* ── Animated icon that swaps between fold/unfold ── */
const AnimatedMenuIcon = ({ open }) => (
  <motion.span
    key={open ? "fold" : "unfold"}
    initial={{ opacity: 0, rotate: -15 }}
    animate={{ opacity: 1, rotate: 0 }}
    exit={{ opacity: 0, rotate: 15 }}
    transition={{ duration: 0.2 }}
    className="block"
  >
    {open ? (
      <RiMenuFoldLine className="text-[var(--text-main)] w-5 h-5" />
    ) : (
      <RiMenuUnfoldLine className="text-[var(--text-main)] w-5 h-5" />
    )}
  </motion.span>
);

SmallBar.displayName = "SmallBar";
export default SmallBar;