"use client";
import * as React from "react";
import { useState } from "react";
import { useMediaQuery } from "react-responsive";
import Image from "next/image";
import imageLoader from "@/lib/image/imageLoader";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

/**
 * On desktop: opens a Dialog lightbox.
 * On mobile: opens a bottom Drawer.
 * The trigger is whatever `children` you pass — no invisible Button wrapper.
 */
export function DrawerComponent({ children, image }) {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery({ query: "(min-width: 768px)" });

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {/* Wrap children in a div so DialogTrigger gets a single focusable child */}
          <div className="w-full h-full cursor-zoom-in">{children}</div>
        </DialogTrigger>
        <DialogContent className="p-0 overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-light)] max-w-lg rounded-2xl">
          <div className="relative w-full aspect-[3/4]">
            <Image
              loader={imageLoader}
              src={image}
              alt="Product full view"
              fill
              quality={90}
              className="object-contain p-4 rounded-2xl"
            />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <div className="w-full h-full">{children}</div>
      </DrawerTrigger>
      <DrawerContent className="bg-[var(--bg-secondary)] border-t border-[var(--border-light)] pb-safe mx-0 rounded-t-2xl">
        {/* Visually hidden header for accessibility */}
        <DrawerHeader className="sr-only">
          <DrawerTitle>Product image</DrawerTitle>
        </DrawerHeader>
        {/* Drag handle visual */}
        <div className="w-10 h-1 rounded-full bg-[var(--border-mid)] mx-auto mt-3 mb-2" />
        <button
          onClick={() => setOpen(false)}
          className="w-full"
          aria-label="Close image viewer"
        >
          <div className="relative w-full aspect-[3/4] max-h-[70vh]">
            <Image
              loader={imageLoader}
              src={image}
              alt="Product full view"
              fill
              quality={85}
              className="object-contain p-4"
            />
          </div>
        </button>
      </DrawerContent>
    </Drawer>
  );
}