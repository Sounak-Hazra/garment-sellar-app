import { apiCall } from "../../apiCall";



const getReviews = async (productId,limit) => {
    try {


        const response = await apiCall(
            `/api/reviews/getreviews?productId=${productId}&limit=${limit}`,
            {
                method: "GET",
            }
        );
        return response?.reviews;
    } catch (error) {
        console.error("Error fetching reviews:", error);
        throw error;
    }
}

export default getReviews;