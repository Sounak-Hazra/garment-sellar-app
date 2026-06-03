import { NextResponse } from "next/server";
import Favourite from "@/models/fovourits.models";
import connectDb from "@/dbConnect/connect";


export async function POST(request) {
    try {
        const { userId, productId } = await request.json();
        if (!userId || !productId) {
            return NextResponse.json({ success: false, message: "User ID and Product ID are required" }, { status: 400 });
        }

        await connectDb();

        const existingFavourite = await Favourite.findOne({ userId, productId });
        if (existingFavourite) {
            return NextResponse.json({ success: false, message: "Product already in favourites" }, { status: 400 });
        }

        const newFavourite = new Favourite({ userId, productId });
        await newFavourite.save();

        return NextResponse.json({ success: true, message: "Product added to favourites" }, { status: 201 });

    } catch (error) {
        console.error("Error adding to favourites:", error);
        return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
    }
}