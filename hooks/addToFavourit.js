async function addToFavourit(userId, productId) {
    try {
        if (!userId || !productId) {
            throw new Error("User ID and Product ID are required");
        }

        const response = await fetch('/api/user/addToFavourit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId, productId }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Failed to add to favourites");
        }

        const data = await response.json();
        if (!data.success) {
            throw new Error(data.message || "Failed to add to favourites");
        }

        return data.message || "Product added to favourites successfully";
    } catch (error) {
        throw new Error(`Error adding to favourites: ${error.message || "Internal Server Error"}`);
    }
}


export default addToFavourit;