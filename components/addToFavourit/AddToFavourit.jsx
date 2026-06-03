import { useEffect, useState } from "react";
import { Heart } from "lucide-react"; // optional: use heroicons or lucide
import { useCart } from "@/app/context/CartContext";
import addToFavourit from "@/hooks/addToFavourit";
import { toast } from "sonner";

export default function FavoriteButton({productId}) {

    const [liked, setLiked] = useState(false);
    const { userData } = useCart()
    const addFav = (e) => {
        e.stopPropagation()
        try {
            if (!userData) {
                toast("Please login/singup to add products in favourit.")
            }
            addToFavourit(userData._id, productId)
                .then((data) => {
                    toast.success(data.message || "Product added to favourit.")
                    setLiked(true)
                })
                .catch((er) => toast.error(er.message || "Unable to add in favourits."))
        } catch (error) {
            toast.error(error.message || "Unable to add in favourit.")
        }
    }

    return (
        <button
            onClick={(e) => addFav(e)}
            className={`p-1 rounded-full absolute z-20 right-1 top-1 transition ${liked ? "bg-pink-100" : "bg-gray-100"
                }`}
        >
            <Heart
                className={`w-4 h-4 transition ${liked ? "fill-pink-500 text-pink-500" : "text-gray-500"
                    }`}
            />
        </button>
    );
}
