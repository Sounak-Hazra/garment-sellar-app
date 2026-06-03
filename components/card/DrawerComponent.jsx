"use client"

import * as React from "react"
import { useState } from "react"
import { useMediaQuery } from "react-responsive"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"

export function DrawerComponent({ children, image }) {
    const [open, setOpen] = useState(false)

    // ✅ Valid media query
    const isDesktop = useMediaQuery({ query: "(min-width: 768px)" })

    return isDesktop ? (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="" className="w-full h-full">
                    {children}
                </Button>
            </DialogTrigger>
            <DialogContent className="p-0 overflow-hidden ">
                <DrawerHeader className="text-left !hidden">
                    <DrawerTitle>Edit profile</DrawerTitle>
                </DrawerHeader>
                <div className="relative w-full  my-auto object-contain !aspect-[3/4]">
                    <Image
                        src={image}
                        alt="profile"
                        fill
                        className="rounded-lg !w-full !h-fit"
                    />
                </div>
            </DialogContent>
        </Dialog>
    ) : (
        <Drawer open={open} onOpenChange={setOpen} className="p-0 pb-10">
            <DrawerTrigger asChild>
                {children}
            </DrawerTrigger>
            <DrawerContent  className={"!p-0 !mt-0 bg-transparent mx-12"}>
                <button className="w-full h-full" onClick={() => setOpen(false)}>
                    <DrawerHeader className="text-left !hidden !h-0">
                        <DrawerTitle className={"!hidden"}>Edit profile</DrawerTitle>
                    </DrawerHeader>
                    <div className="relative w-full aspect-[3/5] h-fit">
                        <Image
                            src={image}
                            alt="profile"
                            fill
                            className="object-cover !h-auto rounded-lg"
                        />
                    </div>
                </button>
            </DrawerContent>
        </Drawer>
    )
}
