"use client"

import Link from "next/link"
import { useState } from "react"
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
import { ChevronDown, ChevronUp, MoveRight } from "lucide-react"


export default function ProductCategoriesMenu({ groups = {} }) {

    const [openMobileMenu, setOpenMobileMenu] = useState(false)

    const normalizedGroups = Array.isArray(groups)
        ? groups
        : groups?.groups
            ? [groups]
            : []

    const topLevel = normalizedGroups.flatMap((groupSet) =>
        (groupSet?.groups || []).map((group) => ({
            label: group.group,
            alias: group.group || group.items?.[0]?.alias || "/buy",
            image: group.items?.[0]?.image,
            category: groupSet.category,
        }))
    )

    return (
        <>
            {/* ================= DESKTOP NAV (Hover Enabled) ================= */}
            <div className="hidden md:block">
                <HoverCard openDelay={60} closeDelay={80}>
                    <HoverCardTrigger className="
            cursor-pointer 
            text-sm font-semibold tracking-wide
            text-[var(--text-secondary)]
            hover:text-[var(--text-hover)]
            transition-all duration-200
          ">
                        Product Categories
                    </HoverCardTrigger>

                    <HoverCardContent
                        className="
              w-88 rounded-2xl border
              bg-[var(--bg-secondary)]
              border-[var(--border-light)]
              shadow-[var(--shadow-medium)]
              p-3
            "
                    >
                        <div className="grid grid-cols-2 gap-2">
                            {topLevel?.map(cat => (
                                <Link
                                    key={`${cat.category}-${cat.alias}`}
                                    href={`/buy/${cat.category}/${cat.alias}`}
                                    className="
                    flex items-center gap-3
                    rounded-xl px-3 py-2
                    bg-[var(--bg-main)]
                    border border-[var(--border-light)]
                    hover:bg-[var(--brand-gold-soft)]
                    hover:border-[var(--border-mid)]
                    hover:shadow-[var(--shadow-soft)]
                    transition-all duration-150
                  "
                                >
                                    {cat.image && (
                                        <img
                                            src={cat.image}
                                            alt={cat.label}
                                            className="w-8 h-8 rounded-lg object-cover border border-[var(--border-mid)]"
                                        />
                                    )}

                                    <span className="text-[13px] font-semibold text-[var(--text-main)]">
                                        {cat.label.toUpperCase()}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </HoverCardContent>
                </HoverCard>
            </div>

            {/* ================= MOBILE NAV (Tap Dropdown) ================= */}
            <div className="md:hidden">
                <button
                    onClick={() => setOpenMobileMenu(prev => !prev)}
                    className="
      flex items-center gap-2
      text-sm font-semibold
      text-[var(--text-secondary)]
      active:scale-[0.97]
      transition
    "
                >
                    Product Categories

                    {openMobileMenu ? (
                        <ChevronUp size={18} className="text-[var(--text-main)]" />
                    ) : (
                        <ChevronDown size={18} className="text-[var(--text-main)]" />
                    )}
                </button>

                {openMobileMenu && (
                    <div
                        className="
        mt-2 rounded-2xl
        bg-[var(--bg-secondary)]
        border border-[var(--border-light)]
        shadow-[var(--shadow-soft)]
        p-2
      "
                    >
                        {topLevel?.map(cat => (
                            <Link
                                key={`${cat.category}-${cat.alias}`}
                                href={`/buy/${cat.category}/${cat.alias}`}
                                className="
            flex items-center gap-3
            px-3 py-2
            rounded-xl
            bg-[var(--bg-main)]
            border border-[var(--border-light)]
            mb-1
            hover:bg-[var(--brand-gold-soft)]
            transition
          "
                            >
                                {cat.image && (
                                    <img
                                        src={cat.image}
                                        alt={cat.label}
                                        className="w-7 h-7 rounded-lg object-cover"
                                    />
                                )}

                                <span className="text-[13px] font-semibold text-[var(--text-main)]">
                                    {cat.label}
                                </span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

        </>
    )
}
