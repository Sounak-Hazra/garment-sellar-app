import { apiCall } from "../../apiCall";


export async function getSideBarData() {
    try {
        const data = await apiCall("/api/uiContent/sideBarData", { method: "GET" });

        if (!data?.success) {
            throw new Error(data?.message || "Failed to fetch sidebar data");
        }
        return data.data;
    } catch (error) {
        console.error("Error fetching sidebar data:", error);
        throw error;
    }
}