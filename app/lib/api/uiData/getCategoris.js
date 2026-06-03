export const getCategorys = async () => {
    try {
        const res = await fetch('/api/getSubCategory?category=' + "women", {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await res.json();
        return data.subcategories || [];
    } catch (error) {
        console.error('Error fetching categories:', error);
    }
}

