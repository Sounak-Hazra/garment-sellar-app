export const getBannars = async () => {
    try {
        const res = await fetch("/api/getBannars")
        if (!res.ok) throw new Error(`Failed to fetch banners: ${res.status}`)
        const data = await res.json()
        if (!data.success) throw new Error(data.message)
        return data?.bannars || []
    } catch (error) {
        console.error("Error fetching banners:", error.message)
    }
}