"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import FilterSidebar from "@/components/filtersSideBar/FiltersComponent";
import SmallBar from "@/components/filtersSideBar/SmallBar";
import { Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import FullScreenLoader from "@/components/Loader";
import { getSideBarData } from "../lib/api/uiData/getSideBarData";


export default function RootLayout({ children }) {

    const { data: sideBarData, isLoading: sideBarDataLoading } = useQuery({
        queryKey: ["sideBarData"],
        queryFn: getSideBarData,
        staleTime: 1000 * 60 * 20
    })

    if (sideBarDataLoading) {
        return <FullScreenLoader />
    }

    console.log("sideBarData:", sideBarData)

    return (
        <Suspense >
            <div >
                <SidebarProvider>
                    <div className="flex min-h-screen w-full">
                        <FilterSidebar filtersProps={sideBarData} />
                        <SmallBar />
                        <div className="flex-1 overflow-hidden transition-all duration-300">
                            {children}
                        </div>
                    </div>
                </SidebarProvider>
            </div>
        </Suspense>
    );
}
