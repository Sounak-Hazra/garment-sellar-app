import reviewsModels from "@/models/reviews.models";
import connectDb from "@/dbConnect/connect";
import userModels from "@/models/user.models";
import productModels from "@/models/product.models";
import { NextResponse } from "next/server";
import mongoose from "mongoose";


export async function GET(request) {
    try {
        await connectDb();

        const { searchParams } = new URL(request.url);

        const productId = searchParams.get("productId");
        const limit = parseInt(searchParams.get("limit")) || 10;

        if (!productId) {
            return NextResponse.json(
                { message: "Product ID is required" },
                { status: 400 }
            );
        }

        const product = await productModels.findById(new mongoose.Types.ObjectId(productId));
        if (!product) {
            return NextResponse.json(
                { message: "Product not found" },
                { status: 404 }
            );
        }

        const reviews = await reviewsModels
            .find({ productId })
            .sort({ rating: -1 })
            .limit(limit)

        return NextResponse.json(
            { reviews, message: "Reviews fetched successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error fetching reviews:", error);
        return NextResponse.json(
            { message: "Internal Server Error" },
            { status: 500 }
        );
    }
}