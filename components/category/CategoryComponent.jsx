"use client"
import { CATEGORY_MEN } from "@/constant"
import Link from "next/link"
import Image from "next/image"
import imageLoader from "@/lib/image/imageLoader"
import { useEffect, useState } from "react"
import SeparatorCustomized from "../SepratorCustomized"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const Category = ({ categoryFor = CATEGORY_MEN }) => {
  const [callouts, setCallouts] = useState([])

  const getCategorys = async () => {
    try {
      const res = await fetch('/api/getSubCategory?category=' + categoryFor, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) { setCallouts([]); return }
      const data = await res.json()
      setCallouts(data.subcategories || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  useEffect(() => { getCategorys() }, [categoryFor])

  if (!callouts.length) return null

  return (
    <div className="bg-[var(--bg-main)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-5 pb-2">

        {/* ── Mobile: horizontal pill strip ── */}
        <div className="md:hidden overflow-x-auto scrollbar-hide pb-2">
          <div className="flex gap-2.5 px-0.5 w-max">
            {callouts.map((callout, index) => (
              <motion.div
                key={callout.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <Link
                  href={`/buy/${categoryFor}/${callout.alias}?skip=0&limit=10`}
                  className="group flex flex-col items-center gap-1.5 w-[80px]"
                >
                  {/* Circle image */}
                  <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-transparent group-active:ring-[var(--text-main)] transition-all duration-200 shrink-0">
                    <Image
                      alt={callout.name}
                      src={callout.image}
                      loader={imageLoader}
                      fill
                      quality={30}
                      sizes="64px"
                      className="object-cover group-active:scale-105 transition-transform duration-300"
                    />
                    {/* Subtle dark scrim */}
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-200" />
                  </div>
                  <span className="text-[11px] font-semibold text-center capitalize text-[var(--text-main)] leading-tight line-clamp-2 w-full">
                    {callout.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Desktop: card row ── */}
        <div className="hidden md:grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3 lg:gap-4">
          {callouts.map((callout, index) => (
            <motion.div
              key={callout.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link
                href={`/buy/${categoryFor}/${callout.alias}?skip=0&limit=10`}
                className="group block relative aspect-[3/4] rounded-2xl overflow-hidden bg-[var(--bg-secondary)]"
              >
                {/* Image */}
                <Image
                  alt={callout.name}
                  src={callout.image}
                  loader={imageLoader}
                  fill
                  quality={40}
                  sizes="(max-width: 1200px) 160px, 180px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Always-visible gradient + label at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-sm font-bold capitalize leading-tight">
                    {callout.name}
                  </p>
                  {/* Shop now — slides up on hover */}
                  <div className="flex items-center gap-1 overflow-hidden h-0 group-hover:h-5 transition-all duration-300 ease-out mt-0.5">
                    <span className="text-white/80 text-[11px] font-medium whitespace-nowrap">
                      Shop now
                    </span>
                    <ArrowRight size={10} className="text-white/80 shrink-0" />
                  </div>
                </div>

                {/* Top-right "NEW" badge — only on first 2 items as accent */}
                {index < 2 && (
                  <div className="absolute top-2.5 right-2.5 bg-[var(--text-main)] text-[var(--bg-main)] text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-sm">
                    New
                  </div>
                )}
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
      <SeparatorCustomized />
    </div>
  )
}

export default Category