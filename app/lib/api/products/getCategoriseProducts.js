
export const getCatgorizedProducts = async (filters) => {
    try {
        const { skip, limit, priceRange, sizes, colors, category, startDate, endDate } = filters
        const res = await fetch(`/api/getCatogorizedProducts?limit=${limit}${skip ? `&skip=${skip}` : ""}${priceRange ? `&priceRanges=${priceRange}` : ""}${sizes ? `&sizes=${sizes}` : ""}${colors ? `&colors=${colors}` : ""}&category=${category}${startDate ? `&startDate=${startDate}` : ""}${endDate ? `&endDate=${endDate}` : ""} `)
        if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
        const data = await res.json()
        if (!data.success) throw new Error(data.error)
        
        return {
            hasMore: data.hasMore,
            products: data.products.sort((a, b) => b.items.length - a.items.length) 
        } 
    } catch (error) {
        console.error("Error fetching products:", error.message)
    }
}