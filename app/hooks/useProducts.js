import { useInfiniteQuery } from "@tanstack/react-query";
import { getProducts } from "../lib/api/products/getProducts";
import { getCatgorizedProducts } from "../lib/api/products/getCategoriseProducts";
import { data } from "autoprefixer";

export function useProducts(filters) {
    return useInfiniteQuery({
        queryKey: ["products", filters],

        queryFn: ({ pageParam = 0 }) => {
            return getProducts({ ...filters, skip: pageParam });
        },

        getNextPageParam: (lastPage, pages) => {
            return lastPage?.hasMore ? pages.length : undefined;
        },

        select: (data) => ({
            ...data,
            products: data.pages.flatMap(page => page.products),
            totalCount: data.pages[0]?.totalCount ?? 0,
        }),

        staleTime: 1000 * 60 * 10,
    });
}


export function useGetCategorizeProducts(filters) {
    return useInfiniteQuery({
        queryKey: ["categorizedProducts", filters],
        queryFn: ({ pageParam = 0 }) => {
            return getCatgorizedProducts({ ...filters, skip: pageParam })
        },

        getNextPageParam: (lastPage, pages) => {
            return lastPage?.hasMore ? pages.length : undefined
        },

        select: (data) => {
            return {
                ...data,
                products: data?.pages?.flatMap(page => page?.products),
                totalCount: data?.pages[0]?.totalCount ?? 0
            }
        },

        staleTime: 1000 * 60 * 10,
    })
}



// 0 -> first 10 -> skip = 0
// 1 -> second 20 -> skip = 1


// on first fetch skip = 0, first 10, pages lenght = 1
// on second fetch skip = 2, third 30, page lenght = 2

