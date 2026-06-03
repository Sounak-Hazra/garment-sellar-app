export const getProducts = async (filters) => {

    const { skip, limit, priceRange, sizes, colors, category, startDate, endDate, subcategory } = filters;
    
    try {
        const res = await fetch(
            `/api/getProducts?limit=${limit}${skip ? `&skip=${skip}` : ""}${priceRange ? `&priceRanges=${priceRange}` : ""
            }${sizes ? `&sizes=${sizes}` : ""}${colors ? `&colors=${colors}` : ""}${category ? `&category=${category}` : ""
            }${startDate ? `&startDate=${startDate}` : ""}${endDate ? `&endDate=${endDate}` : ""}${subcategory ? `&subcategory=${subcategory}` : ""}`
        )

        if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
        const data = await res.json()
        if (!data.success) throw new Error(data.error)
    
        return data || {}
    } catch (error) {
        console.error("Error fetching products:", error.message)
    } 
}