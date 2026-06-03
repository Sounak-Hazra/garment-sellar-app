import { toast } from "sonner";
import { apiCall } from "../../apiCall";


// const { userId, productId, name, rating, text }

const postReviewApi = async (productId,name,rating,text) => {


    try {

        const res = await apiCall(`/api/getUserData`, {
            method: "GET",
        });

        if (!res.user) {
            throw new Error(res.message || "User not authenticated");
        }
        const response = await apiCall("/api/reviews/addreview", {
            method: "POST",
            body: JSON.stringify({
                userId: res?.user?.id,
                productId,
                name,
                rating,
                text,
            }),
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!response.success) {
            throw new Error(response.message || "Failed to post review");
        }
        toast.success("Review posted successfully!");
        return response;
    } catch (error) {
        toast.error("Error posting review: " + error.message);
        console.error("Error posting review:", error);
        throw error;
    }
}

export default postReviewApi;



